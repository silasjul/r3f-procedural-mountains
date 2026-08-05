/** One per technique, in the order they build on each other. */
export type TerrainTechnique =
  | 'simpleNoise'
  | 'fbm'
  | 'ridged'
  | 'voronoi'
  | 'ridgedFbm'
  | 'voronoiFbm'
  | 'weathered'
  | 'terraced'
  | 'terracedWeathered';

export type TerrainConfig = {
  technique: TerrainTechnique;
  /** Width of the plane in world units, and how many quads it is cut into per side. */
  size: number;
  resolution: number;
  color: string;
  roughness: number;
};

export const TERRAIN: TerrainConfig = {
  technique: 'terracedWeathered',
  size: 400,
  resolution: 512,
  color: '#cbbba4',
  roughness: 0.95,
};
