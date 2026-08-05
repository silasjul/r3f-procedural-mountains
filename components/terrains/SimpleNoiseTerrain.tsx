import TerrainMesh from '@/components/TerrainMesh';
import { valueNoise } from '@/lib/noise';

/**
 * The whole idea, at its smallest: one layer of cheap noise and nothing on top of it.
 * Smooth, simple, and not yet convincing — the thing every technique after this one is
 * measured against.
 */
export default function SimpleNoiseTerrain() {
  return <TerrainMesh height={valueNoise} />;
}
