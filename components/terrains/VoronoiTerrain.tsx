import TerrainMesh from '@/components/TerrainMesh';
import { voronoi } from '@/lib/noise';

/**
 * A different noise altogether: one scattered point per grid cell, and the distance to
 * the nearest of them. Cell centres become pits and the borders between them ridges.
 */
export default function VoronoiTerrain() {
  return <TerrainMesh height={voronoi} />;
}
