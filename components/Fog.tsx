import { useEffect, useMemo } from 'react';
import { fogNode, fogUniforms } from '@/lib/fog';
import { useTweakStore } from '@/stores/tweakStore';

/**
 * `Scene.fogNode` runs over the output of every material with fog enabled, so the mode
 * is the one value here that recompiles shaders — the rest are uniforms.
 *
 * Attaching rather than assigning means this has to stay a direct child of the Canvas,
 * the same way `<fogExp2 attach="fog" />` does.
 */
export default function Fog() {
  const fog = useTweakStore((s) => s.fog);
  const node = useMemo(() => fogNode(fog.mode), [fog.mode]);

  useEffect(() => {
    fogUniforms.near.value = fog.near;
    fogUniforms.far.value = fog.far;
    fogUniforms.baseHeight.value = fog.baseHeight;
    fogUniforms.falloff.value = fog.falloff;
    fogUniforms.density.value = fog.density;
    fogUniforms.extinction.value = fog.extinction;
    fogUniforms.inScattering.value = fog.inScattering;
  }, [fog]);

  if (!node) return null;

  return <primitive object={node} attach="fogNode" />;
}
