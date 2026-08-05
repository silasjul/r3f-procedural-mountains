import { NOISE } from '@/configs/noiseConfig';
import { useParameters } from '@/hooks/useParameters';
import { useTweakStore } from '@/stores/tweakStore';

/**
 * The two knobs every technique reads, so they sit with the ones that come and go rather
 * than inside `Scene` — these are what you reach for while looking at the terrain.
 */
export function useNoiseTweaks() {
  const sync = useTweakStore((s) => s.syncNoise);

  useParameters('Noise', (group) => {
    group.add(NOISE, 'frequency', 0.002, 0.1, 0.002).onChange(sync);
    group.add(NOISE, 'amplitude', 0, 200, 1).onChange(sync);
  });
}
