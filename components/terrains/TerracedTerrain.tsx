import TerrainMesh from '@/components/TerrainMesh';
import { steppedFbm } from '@/lib/terrain';
import { useFbmShapingTweaks } from '@/hooks/tweaks/useFbmShapingTweaks';
import { useFbmTweaks } from '@/hooks/tweaks/useFbmTweaks';
import { useTerraceTweaks } from '@/hooks/tweaks/useTerraceTweaks';

/**
 * Split the height range into steps, but keep a short ramp between each plateau. Broad
 * flat ground, without every transition becoming a vertical cliff.
 */
export default function TerracedTerrain() {
  useFbmTweaks();
  useFbmShapingTweaks();
  useTerraceTweaks();

  return <TerrainMesh height={steppedFbm} />;
}
