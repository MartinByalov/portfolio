import * as THREE from 'three';
import { makeRoundedSlabGeometry } from '../modelTypes.js';

/**
 * Small building blocks for the motherboard parts. Every part is built in board coordinates:
 * X to the right (the rear I/O is on the left edge), Z towards the viewer, Y up from the top face of
 * the PCB. One unit is about 40 mm, so the 305 x 244 mm board is 7.6 x 6.1.
 */

export type Mat = THREE.Material | THREE.Material[];

export const BOARD_WIDTH = 7.6;
export const BOARD_DEPTH = 6.1;
export const BOARD_THICK = 0.07;
export const BOARD_TOP = BOARD_THICK / 2;

/** A plain box whose bottom face sits at y */
export function box(g: THREE.Group, mat: Mat, w: number, h: number, d: number, x: number, y: number, z: number) {
  const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
  m.position.set(x, y + h / 2, z);
  g.add(m);
  return m;
}

/** A box with rounded corners (seen from above) and bevelled edges, bottom face at y */
export function slab(
  g: THREE.Group,
  mat: Mat,
  w: number,
  h: number,
  d: number,
  x: number,
  y: number,
  z: number,
  radius = 0.03,
  bevel = 0.012,
) {
  const b = Math.min(bevel, h / 3);
  const m = new THREE.Mesh(makeRoundedSlabGeometry(w, d, h, radius, b), mat);
  m.position.set(x, y + h / 2, z);
  g.add(m);
  return m;
}

/** An upright cylinder, bottom face at y */
export function cyl(g: THREE.Group, mat: Mat, r: number, h: number, x: number, y: number, z: number, seg = 20) {
  const m = new THREE.Mesh(new THREE.CylinderGeometry(r, r, h, seg), mat);
  m.position.set(x, y + h / 2, z);
  g.add(m);
  return m;
}

/** A cylinder lying along X, centred on y */
export function cylX(g: THREE.Group, mat: Mat, r: number, len: number, x: number, y: number, z: number, seg = 18) {
  const m = new THREE.Mesh(new THREE.CylinderGeometry(r, r, len, seg), mat);
  m.rotation.z = Math.PI / 2;
  m.position.set(x, y, z);
  g.add(m);
  return m;
}

/** Many copies of one geometry in a single draw call. Each item is [x, y, z] or [x, y, z, rotationY] */
export function instances(
  g: THREE.Group,
  geo: THREE.BufferGeometry,
  mat: Mat,
  items: Array<[number, number, number] | [number, number, number, number]>,
) {
  const mesh = new THREE.InstancedMesh(geo, mat as THREE.Material, items.length);
  const m = new THREE.Matrix4();
  const q = new THREE.Quaternion();
  const s = new THREE.Vector3(1, 1, 1);
  const up = new THREE.Vector3(0, 1, 0);
  items.forEach((it, i) => {
    q.setFromAxisAngle(up, it[3] ?? 0);
    m.compose(new THREE.Vector3(it[0], it[1], it[2]), q, s);
    mesh.setMatrixAt(i, m);
  });
  mesh.instanceMatrix.needsUpdate = true;
  g.add(mesh);
  return mesh;
}

/** A round screw head with a cross slot, sitting on y */
export function screw(g: THREE.Group, mat: Mat, r: number, x: number, y: number, z: number) {
  cyl(g, mat, r, 0.022, x, y, z, 16);
  box(g, mat, r * 1.5, 0.006, r * 0.3, x, y + 0.022, z);
  box(g, mat, r * 0.3, 0.006, r * 1.5, x, y + 0.022, z);
}

/** Deterministic pseudo random numbers, so a texture looks the same on every load */
export function seeded(seed: number) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

/** Sets the UVs of a flat shape from its X and Z so a texture covers the given area */
export function planarUvs(
  geometry: THREE.BufferGeometry,
  x0: number,
  x1: number,
  z0: number,
  z1: number,
  swap = false,
) {
  const pos = geometry.getAttribute('position');
  const uv = geometry.getAttribute('uv');
  for (let i = 0; i < pos.count; i++) {
    const u = (pos.getX(i) - x0) / (x1 - x0);
    const v = (pos.getZ(i) - z0) / (z1 - z0);
    if (swap) uv.setXY(i, v, u);
    else uv.setXY(i, u, v);
  }
  uv.needsUpdate = true;
}

/** A rounded slab with a printed top: the texture covers the top face, the sides use another material */
export function plateSlab(
  g: THREE.Group,
  face: THREE.Material,
  side: THREE.Material,
  w: number,
  h: number,
  d: number,
  x: number,
  y: number,
  z: number,
  radius = 0.03,
  bevel = 0.01,
  swap = false,
) {
  const b = Math.min(bevel, h / 3);
  const geo = makeRoundedSlabGeometry(w, d, h, radius, b);
  planarUvs(geo, -w / 2, w / 2, -d / 2, d / 2, swap);
  const m = new THREE.Mesh(geo, [face, side]);
  m.position.set(x, y + h / 2, z);
  g.add(m);
  return m;
}

/** Marks every mesh below `object` as belonging to an action that the stage can start with a click */
export function tagAction(object: THREE.Object3D, act: string) {
  object.traverse((o) => {
    if (o instanceof THREE.Mesh) o.userData.act = act;
  });
}

/** A group that the behaviour moves: it is found again by its key */
export function mover(parent: THREE.Object3D, key: string, x = 0, y = 0, z = 0) {
  const g = new THREE.Group();
  g.userData.mover = key;
  g.position.set(x, y, z);
  parent.add(g);
  return g;
}
