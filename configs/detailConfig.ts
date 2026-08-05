export type DetailConfig = {
  /** The weathered layer laid over the terraces: how fine it is, and how far it lifts. */
  frequency: number;
  strength: number;
};

export const DETAIL: DetailConfig = {
  frequency: 4,
  strength: 0.3,
};
