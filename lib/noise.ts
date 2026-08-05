import { Fn, Loop, dot, float, floor, fract, length, min, mix, sin, vec2, vec3 } from 'three/tsl';
import type { Node } from 'three/webgpu';

/** One pseudo-random float per lattice point, in `[0, 1]`. */
const hash21 = Fn(([point]: [Node<'vec2'>]) =>
  fract(sin(dot(point, vec2(127.1, 311.7))).mul(43758.5453))
);

/** The same trick twice, giving a random point inside a Voronoi cell. */
const hash22 = Fn(([point]: [Node<'vec2'>]) =>
  fract(
    sin(vec2(dot(point, vec2(127.1, 311.7)), dot(point, vec2(269.5, 183.3)))).mul(43758.5453)
  )
);

/** `smoothstep`'s Hermite curve, written out because the TSL binding only accepts floats. */
const smoothCurve = Fn(([t]: [Node<'vec2'>]) => t.mul(t).mul(vec2(3).sub(t.mul(2))));

/**
 * Value noise: a random height per lattice point, smoothly interpolated between them.
 * Returns `[-1, 1]`.
 */
export const valueNoise = Fn(([point]: [Node<'vec2'>]) => {
  const cell = floor(point).toVar();
  const local = fract(point).toVar();
  const blend = smoothCurve(local).toVar();

  const a = hash21(cell);
  const b = hash21(cell.add(vec2(1, 0)));
  const c = hash21(cell.add(vec2(0, 1)));
  const d = hash21(cell.add(vec2(1, 1)));

  const bottom = mix(a, b, blend.x);
  const top = mix(c, d, blend.x);

  return mix(bottom, top, blend.y).mul(2).sub(1);
});

/**
 * Value noise plus its slope, as `vec3(value, dValue/dx, dValue/dy)`.
 *
 * Differentiating the interpolation by hand is what makes this exact — a finite
 * difference would need extra noise samples and still lag the real slope.
 */
export const valueNoiseWithDerivative = Fn(([point]: [Node<'vec2'>]) => {
  const cell = floor(point).toVar();
  const local = fract(point).toVar();

  const a = hash21(cell).toVar();
  const b = hash21(cell.add(vec2(1, 0))).toVar();
  const c = hash21(cell.add(vec2(0, 1))).toVar();
  const d = hash21(cell.add(vec2(1, 1))).toVar();

  const blend = smoothCurve(local).toVar();
  const blendSlope = local.mul(local.oneMinus()).mul(6).toVar();

  const corner = a.sub(b).sub(c).add(d).toVar();
  const value = a
    .add(b.sub(a).mul(blend.x))
    .add(c.sub(a).mul(blend.y))
    .add(corner.mul(blend.x).mul(blend.y));

  const dx = blendSlope.x.mul(b.sub(a).add(corner.mul(blend.y)));
  const dy = blendSlope.y.mul(c.sub(a).add(corner.mul(blend.x)));

  return vec3(value.mul(2).sub(1), dx.mul(2), dy.mul(2));
});

/** Folding value noise around zero turns its smooth peaks into sharp ridges. Returns `[0, 1]`. */
export const ridgedNoise = Fn(([point]: [Node<'vec2'>]) => valueNoise(point).abs().oneMinus());

/**
 * Voronoi noise: scatter one point per grid cell, then measure the distance to the
 * nearest of them. The 3×3 sweep is what makes a neighbouring cell's point win when it
 * happens to sit closer than this cell's own.
 */
export const voronoi = Fn(([point]: [Node<'vec2'>]) => {
  const cell = floor(point).toVar();
  const local = fract(point).toVar();
  const nearest = float(8).toVar();

  Loop(
    { start: 0, end: 3, type: 'int', condition: '<' },
    { start: 0, end: 3, type: 'int', condition: '<' },
    ({ i, j }) => {
      const neighbour = vec2(float(i).sub(1), float(j).sub(1)).toVar();
      const scattered = hash22(cell.add(neighbour));

      nearest.assign(min(nearest, length(neighbour.add(scattered).sub(local))));
    }
  );

  return nearest;
});
