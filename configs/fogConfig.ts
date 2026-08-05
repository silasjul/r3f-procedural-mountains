import type { FogMode } from '@/lib/fog';

export type FogConfig = {
  mode: FogMode;
  /** Distance fog — where the blend towards the sky starts and finishes. */
  near: number;
  far: number;
  /** Height fog — the world height the layer sits at, and how fast it thins above it. */
  baseHeight: number;
  falloff: number;
  density: number;
  /** Scattering — what the fog takes out of the surface, and what it adds back as haze. */
  extinction: number;
  inScattering: number;
};

export const FOG: FogConfig = {
  mode: 'none',
  near: 80,
  far: 600,
  baseHeight: 0,
  falloff: 0.04,
  density: 0.02,
  extinction: 0.015,
  inScattering: 0.03,
};
