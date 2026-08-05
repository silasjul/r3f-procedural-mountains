import TerrainMesh from '@/components/TerrainMesh';
import { valueNoise } from '@/lib/noise';

/**
 * The whole idea, at its smallest: every vertex samples one layer of cheap value noise.
 * Smooth, simple, and not yet convincing.
 */
export default function ValueNoiseTerrain() {
  return <TerrainMesh height={valueNoise} />;
}
