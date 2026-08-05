import { useEffect, useMemo } from 'react';
import { useThree } from '@react-three/fiber';
import { renderSkyEnvironment } from '@/lib/environment';
import { applySky, skyBackground } from '@/lib/sky';
import { asWebGPURenderer } from '@/lib/webgpu';
import { useTweakStore } from '@/stores/tweakStore';

/**
 * The background, and the environment map baked from it. Both come out of the same
 * function, so a tweak to the sky reaches the terrain's lighting in the same frame —
 * which is also why the uniforms are written here rather than in an effect, since the
 * bake on the next line reads them straight back.
 */
export default function Sky() {
  const renderer = useThree((s) => s.gl);
  const sky = useTweakStore((s) => s.sky);

  const background = useMemo(() => skyBackground(), []);
  const environment = useMemo(() => {
    applySky(sky);

    return renderSkyEnvironment(asWebGPURenderer(renderer));
  }, [renderer, sky]);

  useEffect(() => () => environment.dispose(), [environment]);

  return (
    <>
      <primitive object={background} attach="backgroundNode" />
      <primitive object={environment.texture} attach="environment" />
    </>
  );
}
