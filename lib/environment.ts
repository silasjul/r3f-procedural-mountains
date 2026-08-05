import { PMREMGenerator, Scene } from 'three/webgpu';
import type { Renderer } from 'three/webgpu';
import { skyBackground } from '@/lib/sky';

/**
 * Bakes the sky into a prefiltered environment map — six cube faces, then the roughness
 * mip chain a standard material samples for image-based lighting.
 *
 * A directional light alone leaves everything it misses lit by a flat ambient guess.
 * This is what puts the purple of the zenith on upward faces and the warm horizon on the
 * sides, without a second light or a downloaded HDR.
 */
export function renderSkyEnvironment(renderer: Renderer) {
  const sky = new Scene();
  sky.backgroundNode = skyBackground();

  const generator = new PMREMGenerator(renderer);
  const target = generator.fromScene(sky, 0, 0.1, 100, { size: 256 });
  generator.dispose();

  return target;
}
