import TerrainMesh from '@/components/TerrainMesh';
import { weatheredFbm } from '@/lib/terrain';
import { useErosionTweaks } from '@/hooks/tweaks/useErosionTweaks';
import { useFbmTweaks } from '@/hooks/tweaks/useFbmTweaks';

/**
 * Noise derivatives tell you how steep the terrain already is. Feed that back in to
 * suppress the finer octaves on steep ground and plain fBM starts to look weathered —
 * erosion for the price of one dot product per octave.
 */
export default function WeatheredTerrain() {
  useFbmTweaks();
  useErosionTweaks();

  return <TerrainMesh height={weatheredFbm} />;
}
