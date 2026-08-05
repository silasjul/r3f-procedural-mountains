import { MeshStandardNodeMaterial } from 'three/webgpu';
import { normalize, positionLocal, transformNormalToView, varying, vec2, vec3 } from 'three/tsl';
import type { Node } from 'three/webgpu';
import { terrainUniforms } from '@/lib/terrain';

/** A point on the plane in, a height out. Every technique in `lib/terrain` has this shape. */
export type HeightFunction = (point: Node<'vec2'>) => Node<'float'>;

/**
 * A tesselated plane whose vertices are lifted by `height` — the whole idea behind a
 * heightmap terrain.
 *
 * Displacing vertices leaves the mesh's own normals pointing straight up, so the surface
 * would light as if it were still flat. Sampling the height either side of each vertex
 * gives the real slope, and its cross product the real normal. `varying` keeps that in
 * the vertex shader, where it costs four extra samples per vertex rather than per pixel.
 */
export function createTerrainMaterial(height: HeightFunction) {
  const { frequency, amplitude, normalStep: step } = terrainUniforms;
  const point = positionLocal.xy;

  const heightAt = (offset: Node<'vec2'>) => height(point.add(offset).mul(frequency)).mul(amplitude);

  const west = heightAt(vec2(step.negate(), 0));
  const east = heightAt(vec2(step, 0));
  const south = heightAt(vec2(0, step.negate()));
  const north = heightAt(vec2(0, step));

  const material = new MeshStandardNodeMaterial();

  material.positionNode = positionLocal.add(vec3(0, 0, heightAt(vec2(0, 0))));
  material.normalNode = transformNormalToView(
    varying(normalize(vec3(west.sub(east), south.sub(north), step.mul(2))))
  );

  return material;
}
