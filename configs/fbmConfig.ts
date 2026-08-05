export type FbmConfig = {
  /** How many times the noise is layered. */
  octaves: number;
  /** What each octave does to the one before it: quieter, and finer. */
  persistence: number;
  lacunarity: number;
  /** Reshapes the height range. Above 1 it flattens valleys and leaves peaks standing. */
  exponentiation: number;
};

export const FBM: FbmConfig = {
  octaves: 8,
  persistence: 0.5,
  lacunarity: 2,
  exponentiation: 3,
};
