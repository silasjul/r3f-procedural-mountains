import TerrainMesh from '@/components/TerrainMesh';
import { terracedWeatheredFbm } from '@/lib/terrain';
import { useDetailTweaks } from '@/hooks/tweaks/useDetailTweaks';
import { useErosionTweaks } from '@/hooks/tweaks/useErosionTweaks';
import { useFbmShapingTweaks } from '@/hooks/tweaks/useFbmShapingTweaks';
import { useFbmTweaks } from '@/hooks/tweaks/useFbmTweaks';
import { useTerraceTweaks } from '@/hooks/tweaks/useTerraceTweaks';

/**
 * None of these techniques exclude each other. Low-frequency terraces carve the large
 * shapes, weathered fBM roughens the surface they leave behind.
 */
export default function TerracedWeatheredTerrain() {
  useFbmTweaks();
  useFbmShapingTweaks();
  useTerraceTweaks();
  useErosionTweaks();
  useDetailTweaks();

  return <TerrainMesh height={terracedWeatheredFbm} />;
}
