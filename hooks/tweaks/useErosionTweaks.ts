import { EROSION } from '@/configs/erosionConfig';
import { useParameters } from '@/hooks/useParameters';
import { useTweakStore } from '@/stores/tweakStore';

export function useErosionTweaks() {
  const sync = useTweakStore((s) => s.syncErosion);

  useParameters('Erosion', (group) => {
    group.add(EROSION, 'strength', 0, 6, 0.1).onChange(sync);
  });
}
