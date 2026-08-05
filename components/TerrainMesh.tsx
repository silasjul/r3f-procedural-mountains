import { useEffect, useMemo } from 'react';
import { createTerrainMaterial, type HeightFunction } from '@/lib/terrainMaterial';
import { terrainUniforms } from '@/lib/terrain';
import { useTweakStore } from '@/stores/tweakStore';

type Props = {
  height: HeightFunction;
};

/**
 * The plane every technique shares. Only `height` changes between them, and only that
 * rebuilds a shader — every other value below is a uniform the GPU rereads each frame.
 */
export default function TerrainMesh({ height }: Props) {
  const { size, resolution, color, roughness } = useTweakStore((s) => s.terrain);
  const { skyIntensity } = useTweakStore((s) => s.light);
  const noise = useTweakStore((s) => s.noise);
  const fbm = useTweakStore((s) => s.fbm);
  const erosion = useTweakStore((s) => s.erosion);
  const terrace = useTweakStore((s) => s.terrace);
  const detail = useTweakStore((s) => s.detail);

  const material = useMemo(() => createTerrainMaterial(height), [height]);
  useEffect(() => () => material.dispose(), [material]);

  useEffect(() => {
    terrainUniforms.frequency.value = noise.frequency;
    terrainUniforms.amplitude.value = noise.amplitude;
    terrainUniforms.octaves.value = fbm.octaves;
    terrainUniforms.persistence.value = fbm.persistence;
    terrainUniforms.lacunarity.value = fbm.lacunarity;
    terrainUniforms.exponentiation.value = fbm.exponentiation;
    terrainUniforms.erosion.value = erosion.strength;
    terrainUniforms.steps.value = terrace.steps;
    terrainUniforms.rampSlope.value = terrace.rampSlope;
    terrainUniforms.detailFrequency.value = detail.frequency;
    terrainUniforms.detailStrength.value = detail.strength;

    // Measuring the slope across less than one quad would shade in detail the mesh
    // does not actually have.
    terrainUniforms.normalStep.value = size / resolution;
  }, [noise, fbm, erosion, terrace, detail, size, resolution]);

  return (
    <mesh rotation={[-Math.PI / 2, 0, 0]}>
      <planeGeometry args={[size, size, resolution, resolution]} />
      <primitive
        object={material}
        attach="material"
        color={color}
        roughness={roughness}
        envMapIntensity={skyIntensity}
      />
    </mesh>
  );
}
