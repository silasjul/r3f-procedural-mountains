import FbmTerrain from '@/components/terrains/FbmTerrain';
import RidgedFbmTerrain from '@/components/terrains/RidgedFbmTerrain';
import RidgedTerrain from '@/components/terrains/RidgedTerrain';
import SimpleNoiseTerrain from '@/components/terrains/SimpleNoiseTerrain';
import TerracedTerrain from '@/components/terrains/TerracedTerrain';
import TerracedWeatheredTerrain from '@/components/terrains/TerracedWeatheredTerrain';
import VoronoiFbmTerrain from '@/components/terrains/VoronoiFbmTerrain';
import VoronoiTerrain from '@/components/terrains/VoronoiTerrain';
import WeatheredTerrain from '@/components/terrains/WeatheredTerrain';
import { useTweakStore } from '@/stores/tweakStore';

/**
 * Swapping the technique swaps the component, and each one carries the Inspector folders
 * its technique actually has knobs for — a folder's lifetime follows its caller.
 */
export default function Terrain() {
  const { technique } = useTweakStore((s) => s.terrain);

  switch (technique) {
    case 'simpleNoise':
      return <SimpleNoiseTerrain />;
    case 'fbm':
      return <FbmTerrain />;
    case 'ridged':
      return <RidgedTerrain />;
    case 'voronoi':
      return <VoronoiTerrain />;
    case 'ridgedFbm':
      return <RidgedFbmTerrain />;
    case 'voronoiFbm':
      return <VoronoiFbmTerrain />;
    case 'weathered':
      return <WeatheredTerrain />;
    case 'terraced':
      return <TerracedTerrain />;
    case 'terracedWeathered':
      return <TerracedWeatheredTerrain />;
  }
}
