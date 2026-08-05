import {
  ACESFilmicToneMapping,
  AgXToneMapping,
  CineonToneMapping,
  LinearToneMapping,
  NeutralToneMapping,
  NoToneMapping,
  ReinhardToneMapping,
  RenderPipeline,
  SRGBColorSpace,
} from 'three/webgpu';
import type { Camera, Renderer, Scene, ToneMapping } from 'three/webgpu';
import { mix, pass, renderOutput, screenUV, smoothstep, uniform, vec4 } from 'three/tsl';
import { bloom } from 'three/addons/tsl/display/BloomNode.js';
import { film } from 'three/addons/tsl/display/FilmNode.js';

export type ToneMappingMode =
  | 'none'
  | 'linear'
  | 'reinhard'
  | 'cineon'
  | 'aces'
  | 'agx'
  | 'neutral';

/**
 * The curve that folds a render's open-ended brightness range down to what a screen can
 * actually show. `none` clips, and everything above it rolls off instead.
 */
const OPERATORS: Record<ToneMappingMode, ToneMapping> = {
  none: NoToneMapping,
  linear: LinearToneMapping,
  reinhard: ReinhardToneMapping,
  cineon: CineonToneMapping,
  aces: ACESFilmicToneMapping,
  agx: AgXToneMapping,
  neutral: NeutralToneMapping,
};

export const postProcessingUniforms = {
  exposure: uniform(1),
  bloomStrength: uniform(0.4),
  bloomRadius: uniform(0.7),
  bloomThreshold: uniform(0.8),
  vignette: uniform(0.55),
  grain: uniform(0.06),
};

/**
 * What a camera does to an image that a renderer does not, in the order a camera does
 * it: open the shutter, bleed the highlights, fall off towards the corners, lay down
 * grain, and only then answer for how brightness becomes a pixel.
 *
 * `bloom()` builds its own uniforms out of whatever numbers it is handed, so its three
 * are swapped for ours before the node is ever built — otherwise the panel would be
 * writing into uniforms nothing reads.
 */
export function createPostProcessing(
  renderer: Renderer,
  scene: Scene,
  camera: Camera,
  toneMapping: ToneMappingMode
) {
  const color = pass(scene, camera).getTextureNode();
  const exposed = vec4(color.rgb.mul(postProcessingUniforms.exposure), color.a);

  const bloomPass = bloom(exposed);
  bloomPass.strength = postProcessingUniforms.bloomStrength;
  bloomPass.radius = postProcessingUniforms.bloomRadius;
  bloomPass.threshold = postProcessingUniforms.bloomThreshold;

  const lit = exposed.add(bloomPass);
  const corner = screenUV.sub(0.5).length().mul(2);
  const shade = mix(1, smoothstep(1.4, 0.5, corner), postProcessingUniforms.vignette);

  const graded = film(vec4(lit.rgb.mul(shade), lit.a), postProcessingUniforms.grain);

  const pipeline = new RenderPipeline(renderer);

  // The pipeline's own transform would read the operator off the renderer. This one is
  // ours, so the panel can change it without reaching for the renderer at all.
  pipeline.outputColorTransform = false;
  pipeline.outputNode = renderOutput(graded, OPERATORS[toneMapping], SRGBColorSpace);

  return pipeline;
}
