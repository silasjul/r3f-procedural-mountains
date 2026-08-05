import TerrainMesh from '@/components/TerrainMesh';
import { fbm } from '@/lib/terrain';
import { useFbmShapingTweaks } from '@/hooks/tweaks/useFbmShapingTweaks';
import { useFbmTweaks } from '@/hooks/tweaks/useFbmTweaks';

/**
 * The same noise sampled again and again at shrinking amplitude and growing frequency.
 * Each octave adds detail the one before it was too coarse to hold.
 */
export default function FbmTerrain() {
  useFbmTweaks();
  useFbmShapingTweaks();

  return <TerrainMesh height={fbm} />;
}
