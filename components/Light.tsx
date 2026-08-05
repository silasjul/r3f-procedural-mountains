import { sunPosition } from '@/lib/sky';
import { useTweakStore } from '@/stores/tweakStore';

/**
 * One light. Everything the sun misses is lit by the environment map baked in `Sky`,
 * which is why there is no fill light here to drift out of agreement with the sky.
 */
export default function Light() {
  const { sunIntensity } = useTweakStore((s) => s.light);
  const { sunColor, azimuth, elevation } = useTweakStore((s) => s.sky);

  const position = sunPosition(azimuth, elevation).multiplyScalar(600);

  return <directionalLight position={position} intensity={sunIntensity} color={sunColor} />;
}
