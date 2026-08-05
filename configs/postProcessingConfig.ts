import type { ToneMappingMode } from '@/lib/postProcessing';

export type PostProcessingConfig = {
  /** The curve brightness is folded through on its way to the screen. */
  toneMapping: ToneMappingMode;
  /** How far open the shutter is before any of the rest of it happens. */
  exposure: number;
  /** Bloom — how far bright pixels bleed, and how bright a pixel has to be to bleed. */
  bloomStrength: number;
  bloomRadius: number;
  bloomThreshold: number;
  vignette: number;
  grain: number;
};

export const POST_PROCESSING: PostProcessingConfig = {
  toneMapping: 'neutral',
  exposure: 1,
  bloomStrength: 0.4,
  bloomRadius: 0.7,
  bloomThreshold: 0.8,
  vignette: 0.55,
  grain: 0.06,
};
