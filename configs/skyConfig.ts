export type SkyConfig = {
  /** The two ends of the gradient. Everything else in the scene is lit from these. */
  upColor: string;
  horizonColor: string;
  sunColor: string;
  /** Where the sun sits, in degrees. The directional light is aimed from here too. */
  azimuth: number;
  elevation: number;
  /** How tight the sun's disc is and how bright — it is what the bloom catches. */
  focus: number;
  intensity: number;
  /** A broad warm wash around the sun, standing in for atmospheric scattering. */
  haze: number;
};

export const SKY: SkyConfig = {
  upColor: '#4c4a6b',
  horizonColor: '#c9a4a6',
  sunColor: '#ffd9ab',
  azimuth: -122,
  elevation: 12,
  focus: 350,
  intensity: 12,
  haze: 0.45,
};
