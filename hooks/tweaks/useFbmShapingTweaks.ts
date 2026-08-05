import { FBM } from '@/configs/fbmConfig';
import { useParameters } from '@/hooks/useParameters';
import { useTweakStore } from '@/stores/tweakStore';

/**
 * Its own folder rather than a row in `fBM`, because only the techniques that recentre
 * fBM's output have a curve to reshape it with — the ridged and voronoi variants never
 * touch it, and an inert slider is worse than a missing one.
 */
export function useFbmShapingTweaks() {
  const sync = useTweakStore((s) => s.syncFbm);

  useParameters('fBM shaping', (group) => {
    group.add(FBM, 'exponentiation', 1, 8, 0.1).onChange(sync);
  });
}
