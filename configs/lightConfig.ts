export type LightConfig = {
  /** The directional light. Its direction and colour come from the sun in `skyConfig`. */
  sunIntensity: number;
  /** How strongly the baked sky lights everything the sun does not reach directly. */
  skyIntensity: number;
};

export const LIGHT: LightConfig = {
  sunIntensity: 2.6,
  skyIntensity: 1.2,
};
