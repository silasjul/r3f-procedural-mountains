import { create } from 'zustand';
import { DETAIL, type DetailConfig } from '@/configs/detailConfig';
import { EROSION, type ErosionConfig } from '@/configs/erosionConfig';
import { FBM, type FbmConfig } from '@/configs/fbmConfig';
import { FOG, type FogConfig } from '@/configs/fogConfig';
import { LIGHT, type LightConfig } from '@/configs/lightConfig';
import { NOISE, type NoiseConfig } from '@/configs/noiseConfig';
import { POST_PROCESSING, type PostProcessingConfig } from '@/configs/postProcessingConfig';
import { SKY, type SkyConfig } from '@/configs/skyConfig';
import { TERRACE, type TerraceConfig } from '@/configs/terraceConfig';
import { TERRAIN, type TerrainConfig } from '@/configs/terrainConfig';

/**
 * React's view of `configs/`. The Inspector writes into a config, the folder's `sync`
 * copies it here, and any component reads it with `useTweakStore((s) => s.terrain)`.
 */
interface TweakState {
  terrain: TerrainConfig;
  syncTerrain: () => void;
  noise: NoiseConfig;
  syncNoise: () => void;
  fbm: FbmConfig;
  syncFbm: () => void;
  erosion: ErosionConfig;
  syncErosion: () => void;
  terrace: TerraceConfig;
  syncTerrace: () => void;
  detail: DetailConfig;
  syncDetail: () => void;
  light: LightConfig;
  syncLight: () => void;
  sky: SkyConfig;
  syncSky: () => void;
  fog: FogConfig;
  syncFog: () => void;
  postProcessing: PostProcessingConfig;
  syncPostProcessing: () => void;
}

export const useTweakStore = create<TweakState>((set) => ({
  terrain: { ...TERRAIN },
  syncTerrain: () => set({ terrain: { ...TERRAIN } }),
  noise: { ...NOISE },
  syncNoise: () => set({ noise: { ...NOISE } }),
  fbm: { ...FBM },
  syncFbm: () => set({ fbm: { ...FBM } }),
  erosion: { ...EROSION },
  syncErosion: () => set({ erosion: { ...EROSION } }),
  terrace: { ...TERRACE },
  syncTerrace: () => set({ terrace: { ...TERRACE } }),
  detail: { ...DETAIL },
  syncDetail: () => set({ detail: { ...DETAIL } }),
  light: { ...LIGHT },
  syncLight: () => set({ light: { ...LIGHT } }),
  sky: { ...SKY },
  syncSky: () => set({ sky: { ...SKY } }),
  fog: { ...FOG },
  syncFog: () => set({ fog: { ...FOG } }),
  postProcessing: { ...POST_PROCESSING },
  syncPostProcessing: () => set({ postProcessing: { ...POST_PROCESSING } }),
}));
