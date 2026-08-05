import { useLogButton } from '@/hooks/tweaks/useLogButton';
import { useNoiseTweaks } from '@/hooks/tweaks/useNoiseTweaks';
import { useParametersToggle } from '@/hooks/tweaks/useParametersToggle';
import { useSceneTweaks } from '@/hooks/tweaks/useSceneTweaks';
import { useTechniqueTweaks } from '@/hooks/tweaks/useTechniqueTweaks';

/**
 * The technique row and the folders that outlive any one technique, in the order they
 * appear. The ones that do not are declared by the terrain components in
 * `components/terrains`, so they come and go with the technique that has knobs for them —
 * and land below these, since a folder is appended when it is built.
 *
 * Must be inside the Canvas: `useParameters` reaches the Inspector through the renderer.
 */
export default function InspectorControls() {
  useTechniqueTweaks();
  useSceneTweaks();
  useNoiseTweaks();

  useParametersToggle();
  useLogButton();

  return null;
}
