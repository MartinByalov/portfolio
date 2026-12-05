// Shapes and printed textures of the keyboard: the key caps, their legends and the lights

import * as THREE from 'three';
import { createCanvas } from '../canvas.js';
import { BOARD_UNITS_X, BOARD_UNITS_Y, type Key } from './keyboardLayout.js';

export const UNIT = 0.3;
const GAP = 0.03;
export const CAP_HEIGHT = 0.19;
/** Where the key caps begin: just above the rim of the case */
export const CAP_BOTTOM = 0.18;
const INSET_X = 0.03;
const INSET_Z = 0.035;
const DISH = 0.016;

export interface PlacedKey {
  key: Key;
  x: number;
  z: number;
  width: number;
  depth: number;
}

export function placeKey(key: Key): PlacedKey {
  return {
    key,
    x: (key.x + key.w / 2 - BOARD_UNITS_X / 2) * UNIT,
    z: (key.y - BOARD_UNITS_Y / 2) * UNIT,
    width: key.w * UNIT - GAP,
    depth: key.h * UNIT - GAP,
  };
}

/** The rows of a keyboard lean towards the middle of the hand */
const ROW_TILT = [0.1, 0.08, 0.04, 0, -0.04, -0.06];
/** Lifts a leaning row just enough for its lower edge to stay level with the others */
const ROW_LIFT = ROW_TILT.map(tilt => Math.abs(Math.sin(tilt)) * (UNIT - GAP) / 2);

export function keyMatrix(placed: PlacedKey): THREE.Matrix4 {
  const tall = placed.key.h > 1;
  const dummy = new THREE.Object3D();
  dummy.position.set(placed.x, tall ? 0 : ROW_LIFT[placed.key.row] ?? 0, placed.z);
  dummy.rotation.set(tall ? 0 : ROW_TILT[placed.key.row] ?? 0, 0, 0);
  dummy.updateMatrix();
  return dummy.matrix.clone();
}

const dishAt = (x: number, width: number) => {
  const across = (x / (width / 2)) * 0.9;
  return DISH * (1 - across * across);
};

/** A key cap with rounded corners, sloped sides and a dished top, centred on the origin */
export function makeKeycapGeometry(width: number, depth: number): THREE.BufferGeometry {
  const geometry = new THREE.BoxGeometry(width, CAP_HEIGHT, depth, 12, 3, 12);
  const position = geometry.attributes.position as THREE.BufferAttribute;
  const radius = 0.045;
  for (let i = 0; i < position.count; i++) {
    let x = position.getX(i);
    let y = position.getY(i);
    let z = position.getZ(i);
    const cornerX = Math.abs(x) - (width / 2 - radius);
    const cornerZ = Math.abs(z) - (depth / 2 - radius);
    if (cornerX > 0 && cornerZ > 0) {
      const length = Math.hypot(cornerX, cornerZ);
      const pull = Math.min(1, radius / length);
      x = Math.sign(x) * (width / 2 - radius + cornerX * pull);
      z = Math.sign(z) * (depth / 2 - radius + cornerZ * pull);
    }
    const height = Math.max(0, (y + CAP_HEIGHT / 2) / CAP_HEIGHT);
    const slope = Math.pow(height, 1.3);
    if (height > 0.99) y -= dishAt(position.getX(i), width);
    position.setXYZ(i, x * (1 - (2 * INSET_X * slope) / width), y, z * (1 - (2 * INSET_Z * slope) / depth));
  }
  geometry.computeVertexNormals();
  return geometry;
}

/** The colour of the light at a place across the board: a rainbow from left to right */
export function lightAt(x: number, z = 0): THREE.Color {
  const hue = ((x / (BOARD_UNITS_X * UNIT) + 0.5) * 0.82 + z * 0.05 + 1) % 1;
  return new THREE.Color().setHSL(hue, 0.95, 0.62, THREE.SRGBColorSpace);
}

interface Quads {
  positions: number[];
  colors: number[];
  uvs: number[];
  indices: number[];
}

const emptyQuads = (): Quads => ({ positions: [], colors: [], uvs: [], indices: [] });

function addQuad(quads: Quads, corners: THREE.Vector3[], color: THREE.Color, uvs: Array<[number, number]> = []) {
  const first = quads.positions.length / 3;
  corners.forEach((corner, i) => {
    quads.positions.push(corner.x, corner.y, corner.z);
    quads.colors.push(color.r, color.g, color.b);
    quads.uvs.push(...(uvs[i] ?? [0, 0]));
  });
  // Corners go: far left, near left, near right, far right
  quads.indices.push(first, first + 1, first + 3, first + 3, first + 1, first + 2);
}

function toGeometry(quads: Quads): THREE.BufferGeometry {
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(quads.positions, 3));
  geometry.setAttribute('color', new THREE.Float32BufferAttribute(quads.colors, 3));
  geometry.setAttribute('uv', new THREE.Float32BufferAttribute(quads.uvs, 2));
  geometry.setIndex(quads.indices);
  geometry.computeVertexNormals();
  return geometry;
}

const flat = (left: number, right: number, far: number, near: number, y: number) => [
  new THREE.Vector3(left, y, far),
  new THREE.Vector3(left, y, near),
  new THREE.Vector3(right, y, near),
  new THREE.Vector3(right, y, far),
];

/** Light spilled on the plate around every switch */
export function makeGlowGeometry(keys: PlacedKey[], y: number): THREE.BufferGeometry {
  const quads = emptyQuads();
  const hole = 0.118;
  for (const { key, x, z } of keys) {
    const halfW = (key.w * UNIT) / 2 - 0.006;
    const halfD = (key.h * UNIT) / 2 - 0.006;
    const color = lightAt(x, z);
    addQuad(quads, flat(x - halfW, x + halfW, z - halfD, z - hole, y), color);
    addQuad(quads, flat(x - halfW, x + halfW, z + hole, z + halfD, y), color);
    addQuad(quads, flat(x - halfW, x - hole, z - hole, z + hole, y), color);
    addQuad(quads, flat(x + hole, x + halfW, z - hole, z + hole, y), color);
  }
  return toGeometry(quads);
}

/** The small light-emitting diode of every key on the board */
export function makeDiodeGeometry(keys: PlacedKey[], y: number): THREE.BufferGeometry {
  const quads = emptyQuads();
  for (const { x, z } of keys) addQuad(quads, flat(x - 0.035, x + 0.035, z - 0.1, z - 0.055, y), lightAt(x, z));
  return toGeometry(quads);
}

function drawLegend(ctx: CanvasRenderingContext2D, key: Key, w: number, h: number) {
  const font = (size: number) => `700 ${size}px "Segoe UI", Arial, sans-serif`;
  const write = (text: string, x: number, y: number, size: number, align: CanvasTextAlign, room = w - 12) => {
    ctx.font = font(size);
    ctx.textAlign = align;
    ctx.fillText(text, x, y, room);
  };
  ctx.fillStyle = '#ffffff';
  ctx.textBaseline = 'middle';
  if (key.kind === 'letter') {
    write(key.top, 10, 36, 68, 'left');
    write(key.cyrillic, w - 10, h - 34, 62, 'right');
  } else if (key.kind === 'symbol') {
    write(key.top, 12, 32, 52, 'left');
    write(key.bottom, 12, h - 32, 54, 'left');
    write(key.cyrillic, w - 10, h - 34, 62, 'right');
  } else if (key.kind === 'arrow') {
    write(key.top, w / 2, h / 2, 88, 'center');
  } else if (key.bottom) {
    write(key.top, 16, 36, 66, 'left');
    write(key.bottom, 16, h - 30, 38, 'left');
  } else if (key.kind === 'word') {
    const long = key.top.length > 1;
    write(key.top, long ? 11 : w / 2, long ? 40 : h / 2, long ? 44 : 70, long ? 'left' : 'center');
  }
}

/** All legends are drawn on one picture, and every key shows its own piece of it */
export function makeLegends(keys: PlacedKey[]): { geometry: THREE.BufferGeometry; texture: THREE.CanvasTexture } {
  const size = 2048;
  const pixels = 600;
  const { canvas, context } = createCanvas(size, size);
  const quads = emptyQuads();
  let penX = 2;
  let penY = 2;
  let shelf = 0;

  for (const placed of keys) {
    if (placed.key.kind === 'blank') continue;
    const topW = placed.width - 2 * INSET_X;
    const topD = placed.depth - 2 * INSET_Z;
    const w = Math.round(topW * pixels);
    const h = Math.round(topD * pixels);
    if (penX + w + 2 > size) {
      penX = 2;
      penY += shelf + 4;
      shelf = 0;
    }
    context.save();
    context.translate(penX, penY);
    drawLegend(context, placed.key, w, h);
    context.restore();

    const matrix = keyMatrix(placed);
    // The coloured caps keep a white print, the dark ones let the light through
    const color = placed.key.tone === 'accent'
      ? new THREE.Color(0xffffff)
      : lightAt(placed.x, placed.z).lerp(new THREE.Color(0xffffff), 0.45);
    const steps = 6;
    for (let i = 0; i < steps; i++) {
      const from = i / steps;
      const to = (i + 1) / steps;
      const corner = (share: number, near: number): THREE.Vector3 => {
        const x = -topW / 2 + topW * share;
        const unsloped = x / (1 - (2 * INSET_X) / placed.width);
        const y = CAP_HEIGHT / 2 - dishAt(unsloped, placed.width) + 0.004;
        return new THREE.Vector3(x, y, -topD / 2 + topD * near).applyMatrix4(matrix);
      };
      const uv = (share: number, near: number): [number, number] => [(penX + w * share) / size, 1 - (penY + h * near) / size];
      addQuad(quads, [corner(from, 0), corner(from, 1), corner(to, 1), corner(to, 0)], color,
        [uv(from, 0), uv(from, 1), uv(to, 1), uv(to, 0)]);
    }
    penX += w + 4;
    shelf = Math.max(shelf, h);
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 8;
  return { geometry: toGeometry(quads), texture };
}
