// The body of the mouse as one smooth surface. The buttons, the palm and the sides are pieces cut out of it,
// so they meet without steps and only a thin seam shows between them. Its measures are traced from photos of a
// real gaming mouse from above and from the side.

import * as THREE from 'three';

export const FRONT = -1.76;
export const REAR = 1.76;
/** Where the top body ends and the thin bottom plate shows under it */
export const FLOOR = -0.28;

/** Points of a line: the place along the mouse and the value there */
export type Profile = Array<[number, number]>;

/** A smooth curve through the points of a profile */
export function curve(table: Profile): (z: number) => number {
  const point = (n: number) => table[THREE.MathUtils.clamp(n, 0, table.length - 1)] ?? [0, 0];
  const slope = (n: number) => {
    const [z0, y0] = point(n - 1);
    const [z1, y1] = point(n + 1);
    return (y1 - y0) / (z1 - z0);
  };
  return z => {
    const at = THREE.MathUtils.clamp(z, point(0)[0], point(table.length - 1)[0]);
    let i = 0;
    while (i < table.length - 2 && at > point(i + 1)[0]) i++;
    const [z0, y0] = point(i);
    const [z1, y1] = point(i + 1);
    const span = z1 - z0;
    const s = (at - z0) / span;
    const s2 = s * s;
    const s3 = s2 * s;
    return (2 * s3 - 3 * s2 + 1) * y0 + (s3 - 2 * s2 + s) * span * slope(i)
      + (-2 * s3 + 3 * s2) * y1 + (s3 - s2) * span * slope(i + 1);
  };
}

/** Height of the middle line above the floor: a low flat nose, the highest point behind the middle, a sloping tail */
export const heightAt = curve([
  [FRONT, 0.36], [-1.61, 0.43], [-1.33, 0.59], [-1.05, 0.72], [-0.68, 0.89], [-0.3, 1.01], [0.07, 1.08],
  [0.26, 1.085], [0.63, 1.03], [1, 0.9], [1.19, 0.8], [1.375, 0.66], [1.56, 0.49], [1.66, 0.375], [REAR, 0.2],
]);

/** Half of the width seen from above: a broad nose, a waist under the fingers, a wide back and a pointed tail */
export const halfWidthAt = curve([
  [FRONT, 0.23], [-1.71, 0.33], [-1.62, 0.5], [-1.52, 0.63], [-1.43, 0.745], [-1.34, 0.83], [-1.24, 0.875],
  [-1.1, 0.893], [-0.87, 0.883], [-0.62, 0.866], [-0.4, 0.84], [-0.03, 0.805], [0.16, 0.815], [0.35, 0.845],
  [0.53, 0.878], [0.72, 0.9], [0.91, 0.902], [1.095, 0.852], [1.28, 0.72], [1.47, 0.533], [1.6, 0.385],
  [1.7, 0.22], [REAR, 0.05],
]);

/** 2 gives a round cross-section, higher numbers a more boxy one. The nose is flat and boxy. */
const roundnessAt = (z: number) => 2.5 + 2.2 * THREE.MathUtils.clamp((-0.9 - z) / 0.86, 0, 1);

/** A point of the cross-section at z. The angle runs from the left edge (0) over the top to the right edge (pi). */
function surfacePoint(z: number, angle: number): THREE.Vector3 {
  const cos = Math.cos(angle);
  const sin = Math.max(0, Math.sin(angle));
  const roundness = roundnessAt(z);
  return new THREE.Vector3(
    -Math.sign(cos) * Math.pow(Math.abs(cos), 2 / roundness) * halfWidthAt(z),
    FLOOR + Math.pow(sin, 2 / roundness) * heightAt(z),
    z,
  );
}

/** Height of the top surface at x, z */
export function topAt(x: number, z: number): number {
  const roundness = roundnessAt(z);
  const reach = Math.min(1, Math.abs(x) / Math.max(0.001, halfWidthAt(z)));
  return FLOOR + heightAt(z) * Math.pow(1 - Math.pow(reach, roundness), 1 / roundness);
}

/** The angle at which the cross-section is this far from the middle, on the left side */
export function angleAt(distance: number, z: number): number {
  return Math.acos(Math.pow(Math.min(1, distance / Math.max(0.001, halfWidthAt(z))), roundnessAt(z) / 2));
}

/** The angle at which the cross-section is this high, on the left side */
export function angleOfHeight(y: number, z: number): number {
  const share = THREE.MathUtils.clamp((y - FLOOR) / heightAt(z), 0, 1);
  return Math.asin(Math.pow(share, roundnessAt(z) / 2));
}

/** The point on the surface, moved out (or in, with a negative offset) along the surface normal */
export function skinPoint(z: number, angle: number, offset = 0): THREE.Vector3 {
  const at = THREE.MathUtils.clamp(z, FRONT + 0.004, REAR - 0.004);
  const turn = THREE.MathUtils.clamp(angle, 0.002, Math.PI - 0.002);
  const point = surfacePoint(THREE.MathUtils.clamp(z, FRONT, REAR), angle);
  if (offset === 0) return point;
  const along = surfacePoint(at + 0.003, turn).sub(surfacePoint(at - 0.003, turn));
  const across = surfacePoint(at, turn + 0.002).sub(surfacePoint(at, turn - 0.002));
  const normal = along.cross(across).normalize();
  return point.addScaledVector(normal, offset);
}

/** Where a point of a piece lies: both shares run from 0 to 1, the second one in the direction of the angle */
export type Piece = (along: number, across: number) => { z: number; angle: number };

/** A piece of the body with a real thickness, closed along all its edges */
export function buildSkin(piece: Piece, thickness = 0.05, lift = 0, alongSteps = 56, acrossSteps = 28): THREE.BufferGeometry {
  const positions: number[] = [];
  const uvs: number[] = [];
  const indices: number[] = [];
  const grid = (offset: number) => {
    const rows: THREE.Vector3[][] = [];
    for (let i = 0; i <= alongSteps; i++) {
      const row: THREE.Vector3[] = [];
      for (let j = 0; j <= acrossSteps; j++) {
        const { z, angle } = piece(i / alongSteps, j / acrossSteps);
        row.push(skinPoint(z, angle, offset));
      }
      rows.push(row);
    }
    return rows;
  };
  const add = (rows: THREE.Vector3[][], reversed: boolean) => {
    const first = positions.length / 3;
    const width = rows[0]?.length ?? 0;
    for (const row of rows) {
      for (const p of row) {
        positions.push(p.x, p.y, p.z);
        uvs.push(p.x, p.z);
      }
    }
    for (let i = 0; i < rows.length - 1; i++) {
      for (let j = 0; j < width - 1; j++) {
        const a = first + i * width + j;
        const b = a + width;
        const d = a + 1;
        const e = b + 1;
        if (reversed) indices.push(a, d, b, d, e, b);
        else indices.push(a, b, d, d, b, e);
      }
    }
  };

  const outer = grid(lift);
  const inner = grid(lift - thickness);
  add(outer, false);
  add(inner, true);
  const column = (rows: THREE.Vector3[][], j: number) => rows.map(row => row[j] ?? new THREE.Vector3());
  add([column(outer, 0), column(inner, 0)], false);
  add([column(outer, acrossSteps), column(inner, acrossSteps)], true);
  add([outer[0] ?? [], inner[0] ?? []], true);
  add([outer[alongSteps] ?? [], inner[alongSteps] ?? []], false);

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geometry.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geometry.setIndex(indices);
  geometry.computeVertexNormals();
  return geometry;
}

/** A thin cord lying on the body, for seams and light strips */
export function buildSkinLine(path: (share: number) => { z: number; angle: number }, radius: number, lift = 0.002): THREE.BufferGeometry {
  const points = Array.from({ length: 81 }, (_, i) => {
    const { z, angle } = path(i / 80);
    return skinPoint(z, angle, lift);
  });
  return new THREE.TubeGeometry(new THREE.CatmullRomCurve3(points), 160, radius, 6, false);
}

/** More points near both ends, where the body curves the most */
export const ease = (share: number) => (1 - Math.cos(share * Math.PI)) / 2;

/** The outline of the mouse seen from above, for the flat inner parts and the bottom plate */
export function outline(scale: number, steps = 64): THREE.Vector2[] {
  // The bottom is a little shorter than the top, which hangs over it at both ends
  const from = FRONT + 0.17;
  const to = REAR - 0.1;
  const side = (sign: number) => Array.from({ length: steps + 1 }, (_, i) => {
    const z = from + (to - from) * ease(i / steps);
    return new THREE.Vector2(sign * halfWidthAt(z) * scale, z * scale);
  });
  return [...side(1), ...side(-1).reverse()];
}
