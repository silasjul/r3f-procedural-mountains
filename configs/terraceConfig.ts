export type TerraceConfig = {
  /** How many plateaus the height range is split into. */
  steps: number;
  /** How steeply a plateau climbs to the next. At 1 there is no plateau left, only ramp. */
  rampSlope: number;
};

export const TERRACE: TerraceConfig = {
  steps: 8,
  rampSlope: 2,
};
