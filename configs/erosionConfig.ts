export type ErosionConfig = {
  /** How hard the slope of the octaves already laid down suppresses the next one. */
  strength: number;
};

export const EROSION: ErosionConfig = {
  strength: 1,
};
