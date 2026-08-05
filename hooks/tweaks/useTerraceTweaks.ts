import { TERRACE } from '@/configs/terraceConfig';
import { useParameters } from '@/hooks/useParameters';
import { useTweakStore } from '@/stores/tweakStore';

export function useTerraceTweaks() {
  const sync = useTweakStore((s) => s.syncTerrace);

  useParameters('Terraces', (group) => {
    group.add(TERRACE, 'steps', 2, 32, 1).onChange(sync);
    group.add(TERRACE, 'rampSlope', 1, 8, 0.1).onChange(sync).name('ramp slope');
  });
}
