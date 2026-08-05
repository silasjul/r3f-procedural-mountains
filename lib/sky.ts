import { Color, MathUtils, Vector3 } from 'three/webgpu';
import { Fn, dot, mix, normalWorldGeometry, saturate, smoothstep, uniform } from 'three/tsl';
import type { Node } from 'three/webgpu';
import type { SkyConfig } from '@/configs/skyConfig';

export const skyUniforms = {
  upColor: uniform(new Color('#4c4a6b')),
  horizonColor: uniform(new Color('#c9a4a6')),
  sunColor: uniform(new Color('#ffd9ab')),
  sunDirection: uniform(new Vector3(0, 1, 0)),
  focus: uniform(350),
  intensity: uniform(12),
  haze: uniform(0.45),
};

const { upColor, horizonColor, sunColor, sunDirection: sun, focus, intensity, haze } = skyUniforms;

/**
 * A gradient, a sun, and a wash of haze around it — analytic, so any direction can be
 * sampled for free. The background renders it, the fog blends towards it, and the
 * environment map is baked from it, which is what keeps all three agreeing.
 */
export const skyColor = Fn(([direction]: [Node<'vec3'>]) => {
  const gradient = mix(horizonColor.rgb, upColor.rgb, smoothstep(-0.1, 0.5, direction.y));
  const alignment = saturate(dot(direction, sun)).toVar();
  const glow = alignment.pow(focus).mul(intensity).add(alignment.pow(6).mul(haze));

  return gradient.add(sunColor.rgb.mul(glow));
});

/** For `Scene.backgroundNode`, which renders on a unit sphere around the camera. */
export function skyBackground() {
  return skyColor(normalWorldGeometry);
}

/** Where the sun sits, from two angles in degrees. The directional light reuses this. */
export function sunPosition(azimuth: number, elevation: number) {
  return new Vector3().setFromSphericalCoords(
    1,
    MathUtils.degToRad(90 - elevation),
    MathUtils.degToRad(azimuth)
  );
}

/**
 * The one place the sky's uniforms are written. Baking the environment reads them back
 * immediately, so this cannot be left to an effect that runs a beat later.
 */
export function applySky(sky: SkyConfig) {
  upColor.value.set(sky.upColor);
  horizonColor.value.set(sky.horizonColor);
  sunColor.value.set(sky.sunColor);
  sun.value.copy(sunPosition(sky.azimuth, sky.elevation));
  focus.value = sky.focus;
  intensity.value = sky.intensity;
  haze.value = sky.haze;
}
