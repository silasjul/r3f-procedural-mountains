import { TERRAIN } from '@/configs/terrainConfig';
import { useParameterRow } from '@/hooks/useParameters';
import { useTweakStore } from '@/stores/tweakStore';

/** Numbered the way the techniques build on each other, so the list reads as a progression. */
const TECHNIQUES = {
  '1 · simple noise': 'simpleNoise',
  '2 · fBM': 'fbm',
  '3 · ridged noise': 'ridged',
  '4 · voronoi noise': 'voronoi',
  '5 · ridged fBM': 'ridgedFbm',
  '6 · voronoi fBM': 'voronoiFbm',
  '7 · weathered fBM': 'weathered',
  '8 · terraces': 'terraced',
  '9 · terraces + weathering': 'terracedWeathered',
} as const;

/** The one row that sits outside every folder, because it decides which folders there are. */
export function useTechniqueTweaks() {
  const sync = useTweakStore((s) => s.syncTerrain);

  useParameterRow((row) => {
    row.add(TERRAIN, 'technique', TECHNIQUES).onChange(sync);
  });
}
