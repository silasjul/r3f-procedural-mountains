import {
  Fn,
  If,
  abs,
  cameraPosition,
  exp,
  length,
  mix,
  normalize,
  output,
  positionWorld,
  smoothstep,
  uniform,
  vec4,
} from 'three/tsl';
import type { Node } from 'three/webgpu';
import { skyColor } from '@/lib/sky';

export type FogMode = 'none' | 'distance' | 'height' | 'scattering';

export const fogUniforms = {
  near: uniform(80),
  far: uniform(600),
  /** Height fog — the world height the fog layer sits at, and how fast it thins above it. */
  baseHeight: uniform(0),
  falloff: uniform(0.04),
  density: uniform(0.02),
  /** Scattering — how much light the fog swallows, and how much of the sky it adds back. */
  extinction: uniform(0.015),
  inScattering: uniform(0.03),
};

const { near, far, baseHeight, falloff, density, extinction, inScattering } = fogUniforms;

/** Blend towards the sky the further away a surface is. Cheap, and it looks it. */
const distanceFog = Fn(() => {
  const ray = positionWorld.sub(cameraPosition).toVar();

  return mix(output.rgb, skyColor(normalize(ray)), smoothstep(near, far, length(ray)));
});

/**
 * Crytek's 2006 height fog: how much fog the camera ray actually passed through, given a
 * layer that thins exponentially with height. Valleys fill up, peaks stay clear.
 *
 * The branch is a removable singularity — as the ray flattens out, `t` goes to zero and
 * `(1 - e^-t) / t` goes to one, but the division itself would blow up first.
 */
const fogDepth = Fn(([ray]: [Node<'vec3'>]) => {
  const viewerHeight = cameraPosition.y.sub(baseHeight);
  const depth = length(ray).mul(exp(falloff.negate().mul(viewerHeight))).toVar();
  const climb = falloff.mul(ray.y).toVar();

  If(abs(climb).greaterThan(0.01), () => {
    depth.mulAssign(exp(climb.negate()).oneMinus().div(climb));
  });

  return depth;
});

const heightFog = Fn(() => {
  const ray = positionWorld.sub(cameraPosition).toVar();
  const transmittance = exp(density.negate().mul(fogDepth(ray)));

  return mix(skyColor(normalize(ray)), output.rgb, transmittance);
});

/**
 * The same depth, but split in two. Extinction is what the fog takes out of the surface
 * behind it, in-scattering is the skylight it adds on its own account — so silhouettes
 * darken and the haze brightens instead of everything sliding towards one flat colour.
 */
const scatteringFog = Fn(() => {
  const ray = positionWorld.sub(cameraPosition).toVar();
  const depth = fogDepth(ray).toVar();

  const transmittance = exp(extinction.negate().mul(depth));
  const scattering = exp(inScattering.negate().mul(depth)).oneMinus();

  return output.rgb.mul(transmittance).add(skyColor(normalize(ray)).mul(scattering));
});

/** For `Scene.fogNode`, which every material with `fog` enabled runs over its output. */
export function fogNode(mode: FogMode): Node | null {
  switch (mode) {
    case 'none':
      return null;
    case 'distance':
      return vec4(distanceFog(), output.a);
    case 'height':
      return vec4(heightFog(), output.a);
    case 'scattering':
      return vec4(scatteringFog(), output.a);
  }
}
