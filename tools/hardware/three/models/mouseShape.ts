// The body of the mouse as one smooth surface. The buttons, the palm and the sides are pieces cut out of it,
// so they meet without steps and only a thin seam shows between them.

import * as THREE from 'three';

export const FRONT = -1.76;
export const REAR = 1.76;
/** Where the top body rests on the base */
export const FLOOR = -0.1;
const WIDEST = 0.3;
const HALF_WIDTH = 0.97;
/** 2 gives a round cross-section, higher numbers a more boxy one */
const ROUNDNESS = 2.35;
/** The angle of the cross-section where the sides end and the click buttons begin */
export const SIDE_ANGLE = 0.4;

/** Height of the middle line above the floor: a low nose, the highest point behind the middle, a round tail */
const SPINE: Array<[number, number]> = [
  [FRONT, 0.27], [-1.55, 0.5], [-1.2, 0.68], [-0.75, 0.84], [-0.2, 0.97],
  [0.35, 1.03], [0.85, 0.95], [1.3, 0.73], [1.6, 0.47], [REAR, 0.16],
];

export function heightAt(z: number): number {
  const at = THREE.MathUtils.clamp(z, FRONT, REAR);
  let i = 0;
  while (i < SPINE.length - 2 && at > (SPINE[i + 1]?.[0] ?? REAR)) i++;
  const point = (n: number) => SPINE[THREE.MathUtils.clamp(n, 0, SPINE.length - 1)] ?? [0, 0];
  const slope = (n: number) => {
    const [z0, y0] = point(n - 1);
    const [z1, y1] = point(n + 1);
    return (y1 - y0) / (z1 - z0);
  };
  const [z0, y0] = point(i);
  const [z1, y1] = point(i + 1);
  const span = z1 - z0;
  const s = (at - z0) / span;
  const s2 = s * s;
  const s3 = s2 * s;
  return (2 * s3 - 3 * s2 + 1) * y0 + (s3 - 2 * s2 + s) * span * slope(i)
    + (-2 * s3 + 3 * s2) * y1 + (s3 - s2) * span * slope(i + 1);
}

/** Half of the width seen from above: an oval that is widest a little behind the middle */
export function halfWidthAt(z: number): number {
  const front = z < WIDEST;
  const s = THREE.MathUtils.clamp(front ? (WIDEST - z) / (WIDEST - FRONT) : (z - WIDEST) / (REAR - WIDEST), 0, 1);
  const oval = HALF_WIDTH * Math.pow(1 - Math.pow(s, front ? 2.5 : 2.3), 0.46);
  const narrow = front ? 1 - 0.07 * s : 1;
  const waist = 1 - 0.045 * Math.exp(-Math.pow((z + 0.15) / 0.45, 2));
  return oval * narrow * waist;
}

/** A point of the cross-section at z. The angle runs from the left edge (0) over the top to the right edge (pi). */
function surfacePoint(z: number, angle: number): THREE.Vector3 {
  const cos = Math.cos(angle);
  const sin = Math.max(0, Math.sin(angle));
  return new THREE.Vector3(
    -Math.sign(cos) * Math.pow(Math.abs(cos), 2 / ROUNDNESS) * halfWidthAt(z),
    FLOOR + Math.pow(sin, 2 / ROUNDNESS) * heightAt(z),
    z,
  );
}

/** Height of the top surface at x, z */
export function topAt(x: number, z: number): number {
  const reach = Math.min(1, Math.abs(x) / Math.max(0.001, halfWidthAt(z)));
  return FLOOR + heightAt(z) * Math.pow(1 - Math.pow(reach, ROUNDNESS), 1 / ROUNDNESS);
}

/** The angle at which the cross-section is this far from the middle, on the left side */
export function angleAt(distance: number, z: number): number {
  return Math.acos(Math.pow(Math.min(1, distance / Math.max(0.001, halfWidthAt(z))), ROUNDNESS / 2));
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
    for (const row of rows) for (const p of row) positions.push(p.x, p.y, p.z);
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
  geometry.setIndex(indices);
  geometry.computeVertexNormals();
  return geometry;
}

/** A thin cord lying on the body, for seams and light strips */
export function buildSkinLine(path: (share: number) => { z: number; angle: number }, radius: number, lift = 0.002): THREE.BufferGeometry {
  const points = Array.from({ length: 49 }, (_, i) => {
    const { z, angle } = path(i / 48);
    return skinPoint(z, angle, lift);
  });
  return new THREE.TubeGeometry(new THREE.CatmullRomCurve3(points), 96, radius, 6, false);
}

/** More points near both ends, where the body curves the most */
export const ease = (share: number) => (1 - Math.cos(share * Math.PI)) / 2;

/** Half of the width of the opening for the scroll wheel and the button behind it */
export function slotAt(z: number): number {
  const opening = (middle: number, half: number, width: number) => {
    const s = Math.abs(z - middle) / half;
    return s >= 1 ? 0 : width * Math.sqrt(1 - Math.pow(s, 4));
  };
  return Math.max(0.007, opening(-0.84, 0.39, 0.15), opening(-0.34, 0.2, 0.095));
}

/** Where a click button ends at the back: the seam runs further back down the sides than in the middle */
export const buttonEnd = (inwards: number) => -0.1 + 0.32 * Math.pow(1 - inwards, 1.6);

/** The outline of the mouse seen from above, for the flat inner parts */
export function outline(scale: number, steps = 64): THREE.Vector2[] {
  const side = (sign: number) => Array.from({ length: steps + 1 }, (_, i) => {
    const z = FRONT + (REAR - FRONT) * ease(i / steps);
    return new THREE.Vector2(sign * halfWidthAt(z) * scale, z * scale);
  });
  return [...side(1), ...side(-1).reverse().slice(1, -1)];
}
