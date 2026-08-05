import TerrainMesh from '@/components/TerrainMesh';
import { voronoiFbm } from '@/lib/terrain';
import { useFbmTweaks } from '@/hooks/tweaks/useFbmTweaks';

/**
 * The same layering over Voronoi noise. Pits inside pits, which reads as pockmarked.
 */
export default function VoronoiFbmTerrain() {
  useFbmTweaks();

  return <TerrainMesh height={voronoiFbm} />;
}
