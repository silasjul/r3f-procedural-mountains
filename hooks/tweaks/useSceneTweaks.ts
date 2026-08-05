import { FOG } from '@/configs/fogConfig';
import { LIGHT } from '@/configs/lightConfig';
import { POST_PROCESSING } from '@/configs/postProcessingConfig';
import { SKY } from '@/configs/skyConfig';
import { TERRAIN } from '@/configs/terrainConfig';
import { closeFolder, colorRow, subFolder } from '@/lib/inspector';
import { useParameters } from '@/hooks/useParameters';
import { useTweakStore } from '@/stores/tweakStore';

const FOG_MODES = {
  none: 'none',
  'distance blend': 'distance',
  'height fog': 'height',
  'height fog, split': 'scattering',
} as const;

const TONE_MAPPINGS = {
  none: 'none',
  linear: 'linear',
  reinhard: 'reinhard',
  cineon: 'cineon',
  'aces filmic': 'aces',
  agx: 'agx',
  neutral: 'neutral',
} as const;

/**
 * The staging a change of technique leaves alone, gathered into the one folder above the
 * ones it does not. Sub-folders rather than panel folders, so swapping technique only
 * ever moves what sits below this.
 *
 * Frequency and amplitude are the exception, in `useNoiseTweaks` — they survive a change
 * of technique too, but they are tuned far too often to live two folders deep.
 */
export function useSceneTweaks() {
  const syncTerrain = useTweakStore((s) => s.syncTerrain);
  const syncSky = useTweakStore((s) => s.syncSky);
  const syncLight = useTweakStore((s) => s.syncLight);
  const syncFog = useTweakStore((s) => s.syncFog);
  const syncPost = useTweakStore((s) => s.syncPostProcessing);

  useParameters('Scene', (group) => {
    subFolder(group, 'terrain', (terrain) => {
      terrain.add(TERRAIN, 'size', 100, 1000, 20).onChange(syncTerrain);
      terrain.add(TERRAIN, 'resolution', [128, 256, 512, 1024]).onChange(syncTerrain);
      colorRow(terrain, TERRAIN, 'color', syncTerrain);
      terrain.add(TERRAIN, 'roughness', 0, 1, 0.05).onChange(syncTerrain);
    });

    subFolder(group, 'sky', (sky) => {
      colorRow(sky, SKY, 'upColor', syncSky).name('up color');
      colorRow(sky, SKY, 'horizonColor', syncSky).name('horizon color');
      colorRow(sky, SKY, 'sunColor', syncSky).name('sun color');
      sky.add(SKY, 'azimuth', -180, 180, 1).onChange(syncSky);
      sky.add(SKY, 'elevation', -10, 80, 1).onChange(syncSky);
      sky.add(SKY, 'focus', 20, 2000, 10).onChange(syncSky);
      sky.add(SKY, 'intensity', 0, 40, 0.5).onChange(syncSky);
      sky.add(SKY, 'haze', 0, 2, 0.05).onChange(syncSky);
    });

    subFolder(group, 'light', (light) => {
      light.add(LIGHT, 'sunIntensity', 0, 8, 0.1).onChange(syncLight).name('sun');
      light.add(LIGHT, 'skyIntensity', 0, 4, 0.05).onChange(syncLight).name('sky');
    });

    // `near` and `far` belong to the distance blend, the four after them to the height
    // fog — and the split model reads that same layer, plus the last two.
    subFolder(group, 'fog', (fog) => {
      fog.add(FOG, 'mode', FOG_MODES).onChange(syncFog);
      fog.add(FOG, 'near', 0, 800, 10).onChange(syncFog);
      fog.add(FOG, 'far', 0, 2000, 10).onChange(syncFog);
      fog.add(FOG, 'baseHeight', -100, 200, 5).onChange(syncFog).name('base height');
      fog.add(FOG, 'falloff', 0.001, 0.2, 0.001).onChange(syncFog);
      fog.add(FOG, 'density', 0, 0.2, 0.002).onChange(syncFog);
      fog.add(FOG, 'extinction', 0, 0.1, 0.001).onChange(syncFog);
      fog.add(FOG, 'inScattering', 0, 0.2, 0.002).onChange(syncFog).name('in-scattering');
    });

    subFolder(group, 'post processing', (post) => {
      post
        .add(POST_PROCESSING, 'toneMapping', TONE_MAPPINGS)
        .onChange(syncPost)
        .name('tone mapping');
      post.add(POST_PROCESSING, 'exposure', 0, 4, 0.05).onChange(syncPost);
      post.add(POST_PROCESSING, 'bloomStrength', 0, 2, 0.05).onChange(syncPost).name('bloom');
      post.add(POST_PROCESSING, 'bloomRadius', 0, 1, 0.05).onChange(syncPost).name('bloom radius');
      post
        .add(POST_PROCESSING, 'bloomThreshold', 0, 2, 0.05)
        .onChange(syncPost)
        .name('bloom threshold');
      post.add(POST_PROCESSING, 'vignette', 0, 1, 0.05).onChange(syncPost);
      post.add(POST_PROCESSING, 'grain', 0, 0.4, 0.01).onChange(syncPost);
    });

    closeFolder(group);
  });
}
