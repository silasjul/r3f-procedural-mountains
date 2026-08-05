import { DETAIL } from '@/configs/detailConfig';
import { useParameters } from '@/hooks/useParameters';
import { useTweakStore } from '@/stores/tweakStore';

export function useDetailTweaks() {
  const sync = useTweakStore((s) => s.syncDetail);

  useParameters('Detail', (group) => {
    group.add(DETAIL, 'frequency', 1, 16, 0.5).onChange(sync);
    group.add(DETAIL, 'strength', 0, 1, 0.02).onChange(sync);
  });
}
