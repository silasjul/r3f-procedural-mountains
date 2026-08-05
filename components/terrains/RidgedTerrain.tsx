import TerrainMesh from '@/components/TerrainMesh';
import { ridgedNoise } from '@/lib/noise';

/**
 * `1 - abs(noise)`. Folding the same noise around zero turns each smooth peak into a
 * crease — a one-line change with a completely different character.
 */
export default function RidgedTerrain() {
  return <TerrainMesh height={ridgedNoise} />;
}
