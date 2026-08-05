export type NoiseConfig = {
  /** How far the plane travels through the noise field — the xy scale of every sample. */
  frequency: number;
  /** How far a height of 1 lifts a vertex. */
  amplitude: number;
};

export const NOISE: NoiseConfig = {
  frequency: 0.02,
  amplitude: 60,
};
