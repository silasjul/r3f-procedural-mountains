import { Fn, Loop, dot, float, floor, fract, min, uniform, vec2 } from 'three/tsl';
import type { Node } from 'three/webgpu';
import { ridgedNoise, valueNoise, valueNoiseWithDerivative, voronoi } from '@/lib/noise';

/**
 * The live values every height function reads. They are plain uniforms, so a slider
 * drag reaches the GPU without rebuilding the node graph — only swapping the technique
 * recompiles a shader.
 */
export const terrainUniforms = {
  frequency: uniform(0.02),
  amplitude: uniform(24),
  octaves: uniform(6),
  persistence: uniform(0.5),
  lacunarity: uniform(2),
  exponentiation: uniform(3),
  erosion: uniform(1),
  steps: uniform(8),
  rampSlope: uniform(2),
  detailFrequency: uniform(4),
  detailStrength: uniform(0.3),
  /** Spacing of the samples the surface normal is measured across. */
  normalStep: uniform(0.4),
};

const {
  octaves,
  persistence,
  lacunarity,
  exponentiation,
  erosion,
  steps,
  rampSlope,
  detailFrequency,
  detailStrength,
} = terrainUniforms;

/** Every layered function walks its octaves the same way. */
const octaveLoop = { start: 0, end: octaves.toInt(), type: 'int', condition: '<' } as const;

/**
 * Fractional brownian motion: the same noise sampled again and again at shrinking
 * amplitude and growing frequency, so each octave adds finer detail than the last.
 *
 * `exponentiation` reshapes the result before it is recentred — above 1 it flattens
 * valleys and leaves the peaks standing.
 */
export const fbm = Fn(([point]: [Node<'vec2'>]) => {
  const position = point.toVar();
  const value = float(0).toVar();
  const amplitude = float(0.5).toVar();

  Loop(octaveLoop, () => {
    value.addAssign(amplitude.mul(valueNoise(position)));
    amplitude.mulAssign(persistence);
    position.mulAssign(lacunarity);
  });

  return value.mul(0.5).add(0.5).saturate().pow(exponentiation).mul(2).sub(1);
});

/** fBM is a way of layering, not a kind of noise — the same loop over ridges reads as rock. */
export const ridgedFbm = Fn(([point]: [Node<'vec2'>]) => {
  const position = point.toVar();
  const value = float(0).toVar();
  const amplitude = float(0.5).toVar();

  Loop(octaveLoop, () => {
    value.addAssign(amplitude.mul(ridgedNoise(position)));
    amplitude.mulAssign(persistence);
    position.mulAssign(lacunarity);
  });

  return value;
});

/** And over Voronoi cells it reads as pockmarked. */
export const voronoiFbm = Fn(([point]: [Node<'vec2'>]) => {
  const position = point.toVar();
  const value = float(0).toVar();
  const amplitude = float(0.5).toVar();

  Loop(octaveLoop, () => {
    value.addAssign(amplitude.mul(voronoi(position)));
    amplitude.mulAssign(persistence);
    position.mulAssign(lacunarity);
  });

  return value;
});

/**
 * fBM that accumulates the slope of the octaves it has already laid down, and divides
 * the next octave by it. Steep ground stops collecting fine detail, which is what
 * weathered rock looks like.
 */
export const weatheredFbm = Fn(([point]: [Node<'vec2'>]) => {
  const position = point.toVar();
  const value = float(0).toVar();
  const amplitude = float(0.5).toVar();
  const derivative = vec2(0).toVar();

  Loop(octaveLoop, () => {
    const noise = valueNoiseWithDerivative(position).toVar();

    derivative.addAssign(noise.yz);
    value.addAssign(amplitude.mul(noise.x).div(float(1).add(erosion.mul(dot(derivative, derivative)))));
    amplitude.mulAssign(persistence);
    position.mulAssign(lacunarity);
  });

  return value;
});

/**
 * fBM snapped into plateaus. `rampSlope` compresses the climb between two levels into
 * the front of each band, so the plateaus stay broad without every transition becoming
 * a vertical cliff.
 */
export const steppedFbm = Fn(([point]: [Node<'vec2'>]) => {
  const band = fbm(point).mul(steps).toVar();
  const level = floor(band);
  const ramp = min(fract(band).mul(rampSlope), 1);

  return level.add(ramp).div(steps);
});

/** Low-frequency terraces for the large shapes, weathered fBM on top for the surface. */
export const terracedWeatheredFbm = Fn(([point]: [Node<'vec2'>]) =>
  steppedFbm(point).add(weatheredFbm(point.mul(detailFrequency)).mul(detailStrength))
);
