import TerrainMesh from '@/components/TerrainMesh';
import { ridgedFbm } from '@/lib/terrain';
import { useFbmTweaks } from '@/hooks/tweaks/useFbmTweaks';

/**
 * fBM is not a kind of noise, it is a way of layering one. Point the same loop at the
 * ridged noise and creases pile up on creases, which reads as rock.
 */
export default function RidgedFbmTerrain() {
  useFbmTweaks();

  return <TerrainMesh height={ridgedFbm} />;
}
