import { FBM } from '@/configs/fbmConfig';
import { useParameters } from '@/hooks/useParameters';
import { useTweakStore } from '@/stores/tweakStore';

export function useFbmTweaks() {
  const sync = useTweakStore((s) => s.syncFbm);

  useParameters('fBM', (group) => {
    group.add(FBM, 'octaves', 1, 12, 1).onChange(sync);
    group.add(FBM, 'persistence', 0.1, 0.9, 0.05).onChange(sync);
    group.add(FBM, 'lacunarity', 1.2, 4, 0.1).onChange(sync);
  });
}
