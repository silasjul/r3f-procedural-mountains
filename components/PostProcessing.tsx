import { useEffect, useMemo } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { createPostProcessing, postProcessingUniforms } from '@/lib/postProcessing';
import { asWebGPURenderer } from '@/lib/webgpu';
import { useTweakStore } from '@/stores/tweakStore';

/**
 * Takes over drawing the frame. A `useFrame` with a priority above zero is R3F's own
 * signal to stop rendering the scene itself, which is what lets the pipeline do it.
 *
 * The tone mapping operator is a constructor argument rather than a uniform, so it is
 * the one row here that rebuilds the pipeline.
 */
export default function PostProcessing() {
  const renderer = useThree((s) => s.gl);
  const scene = useThree((s) => s.scene);
  const camera = useThree((s) => s.camera);
  const post = useTweakStore((s) => s.postProcessing);

  const pipeline = useMemo(
    () => createPostProcessing(asWebGPURenderer(renderer), scene, camera, post.toneMapping),
    [renderer, scene, camera, post.toneMapping]
  );

  useEffect(() => () => pipeline.dispose(), [pipeline]);

  useEffect(() => {
    postProcessingUniforms.exposure.value = post.exposure;
    postProcessingUniforms.bloomStrength.value = post.bloomStrength;
    postProcessingUniforms.bloomRadius.value = post.bloomRadius;
    postProcessingUniforms.bloomThreshold.value = post.bloomThreshold;
    postProcessingUniforms.vignette.value = post.vignette;
    postProcessingUniforms.grain.value = post.grain;
  }, [post]);

  useFrame(() => pipeline.render(), 1);

  return null;
}
