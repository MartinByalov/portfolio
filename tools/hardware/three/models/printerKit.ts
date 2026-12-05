// Shared tools of the ink tank printer: building a part in the coordinates of the whole device,
// outlines with round corners, printed surfaces and the materials of the printer

import * as THREE from 'three';
import { createCanvas } from '../canvas.js';
import type { MaterialPalette } from '../materials.js';
import { makeRoundedSlabGeometry } from '../modelTypes.js';

export type Spot = [x: number, y: number, z: number];

/** A part being built. All places are given for the closed printer, and the group is centred on `centre`. */
export function makeKit(centre: Spot) {
  const group = new THREE.Group();
  const add = (geometry: THREE.BufferGeometry, material: THREE.Material, x: number, y: number, z: number) => {
    const mesh = new THREE.Mesh(geometry, material);
    mesh.position.set(x - centre[0], y - centre[1], z - centre[2]);
    group.add(mesh);
    return mesh;
  };
  const box = (w: number, h: number, d: number, material: THREE.Material, x: number, y: number, z: number) =>
    add(new THREE.BoxGeometry(w, h, d), material, x, y, z);
  const slab = (w: number, d: number, h: number, radius: number, material: THREE.Material, x: number, y: number, z: number) =>
    add(makeRoundedSlabGeometry(w, d, h, radius, 0.015), material, x, y, z);
  const rod = (radius: number, length: number, axis: 'x' | 'y' | 'z', material: THREE.Material, x: number, y: number, z: number, sides = 24) => {
    const mesh = add(new THREE.CylinderGeometry(radius, radius, length, sides), material, x, y, z);
    if (axis === 'x') mesh.rotation.z = Math.PI / 2;
    if (axis === 'z') mesh.rotation.x = Math.PI / 2;
    return mesh;
  };
  /** A group inside the part, for pieces that lean */
  const turned = (x: number, y: number, z: number, tilt: number) => {
    const inner = new THREE.Group();
    inner.position.set(x - centre[0], y - centre[1], z - centre[2]);
    inner.rotation.x = tilt;
    group.add(inner);
    return inner;
  };
  return { group, centre, add, box, slab, rod, turned };
}

export type Kit = ReturnType<typeof makeKit>;

/** A corner of an outline seen from above, with its own rounding if it differs from the rest */
export type Corner = [x: number, z: number, radius?: number];

function trace(path: THREE.Path, corners: Corner[], radius: number) {
  // The shape is drawn in X and -Z, so that it lies flat after the turn
  const points = corners.map(([x, z]) => new THREE.Vector2(x, -z));
  const count = points.length;
  corners.forEach((corner, i) => {
    const here = points[i];
    const before = points[(i + count - 1) % count];
    const after = points[(i + 1) % count];
    if (!here || !before || !after) return;
    const r = Math.min(corner[2] ?? radius, here.distanceTo(before) / 2.2, here.distanceTo(after) / 2.2);
    const from = before.clone().sub(here).setLength(r).add(here);
    const to = after.clone().sub(here).setLength(r).add(here);
    if (i === 0) path.moveTo(from.x, from.y);
    else path.lineTo(from.x, from.y);
    path.quadraticCurveTo(here.x, here.y, to.x, to.y);
  });
  path.closePath();
}

/** A body that stands on its outline: it starts at height 0 and may have an opening through it */
export function makePrism(outline: Corner[], height: number, radius: number, opening?: Corner[]): THREE.ExtrudeGeometry {
  const bevel = Math.min(0.015, height / 4);
  const shape = new THREE.Shape();
  trace(shape, outline, radius);
  if (opening) {
    const hole = new THREE.Path();
    trace(hole, opening, radius * 0.6);
    shape.holes.push(hole);
  }
  const geometry = new THREE.ExtrudeGeometry(shape, {
    depth: height - bevel * 2,
    bevelEnabled: true,
    bevelSize: bevel,
    bevelThickness: bevel,
    bevelOffset: -bevel,
    bevelSegments: 2,
    curveSegments: 12,
  });
  geometry.rotateX(-Math.PI / 2);
  geometry.translate(0, bevel, 0);
  return geometry;
}

export const rectangle = (left: number, right: number, back: number, front: number): Corner[] =>
  [[left, back], [right, back], [right, front], [left, front]];

export const INK_COLORS = [0x16171c, 0x0aa5d6, 0xd92a82, 0xf4c20d] as const;

function printed(width: number, height: number, draw: (ctx: CanvasRenderingContext2D) => void, glow = 0) {
  const { canvas, context } = createCanvas(width, height);
  draw(context);
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 8;
  const material = new THREE.MeshStandardMaterial({
    map: texture,
    transparent: true,
    roughness: 0.65,
    ...(glow ? { emissive: 0xffffff, emissiveMap: texture, emissiveIntensity: glow } : {}),
  });
  return { material, texture };
}

const font = (weight: number, size: number) => `${weight} ${size}px "Segoe UI", Arial, sans-serif`;

function brandPrint() {
  return printed(512, 112, ctx => {
    ctx.fillStyle = '#d5d9e0';
    ctx.font = font(700, 66);
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('InkTank', 256, 56);
  });
}

function tankLabelPrint() {
  return printed(384, 144, ctx => {
    ctx.fillStyle = '#eef1f5';
    ctx.fillRect(0, 0, 384, 144);
    ctx.fillStyle = '#111827';
    ctx.font = font(700, 54);
    ctx.textAlign = 'center';
    ctx.fillText('InkTank', 192, 68);
    ['#16171c', '#0aa5d6', '#d92a82', '#f4c20d'].forEach((color, i) => {
      ctx.fillStyle = color;
      ctx.fillRect(66 + i * 66, 90, 54, 28);
    });
  });
}

function displayPrint() {
  return printed(256, 128, ctx => {
    ctx.fillStyle = '#12406e';
    ctx.fillRect(0, 0, 256, 128);
    ctx.fillStyle = '#d6ecff';
    ctx.font = font(700, 38);
    ctx.fillText('Готов', 20, 52);
    ctx.font = font(600, 28);
    ctx.fillText('A4  Wi-Fi', 20, 100);
  }, 0.55);
}

function pagePrint() {
  return printed(512, 420, ctx => {
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, 512, 420);
    ctx.fillStyle = '#1f2937';
    ctx.font = font(700, 34);
    ctx.fillText('Тестова страница', 40, 60);
    ctx.fillStyle = '#9ca3af';
    for (let line = 0; line < 4; line++) ctx.fillRect(40, 90 + line * 26, line === 3 ? 220 : 432, 8);
    const bars: Array<[string, number]> = [['#0aa5d6', 410], ['#d92a82', 320], ['#f4c20d', 370], ['#16a34a', 240], ['#16171c', 290]];
    bars.forEach(([color, length], i) => {
      ctx.fillStyle = color;
      ctx.fillRect(40, 210 + i * 38, length, 24);
    });
  });
}

function busyPrint() {
  return printed(256, 128, ctx => {
    ctx.fillStyle = '#12406e';
    ctx.fillRect(0, 0, 256, 128);
    ctx.fillStyle = '#d6ecff';
    ctx.font = font(700, 36);
    ctx.fillText('Печат...', 20, 52);
    ctx.font = font(600, 28);
    ctx.fillText('Страница 1', 20, 100);
  }, 0.55);
}

/** The fine lines that the printhead counts while it moves */
function encoderPrint() {
  return printed(2048, 32, ctx => {
    ctx.fillStyle = 'rgba(122, 158, 196, 0.85)';
    ctx.fillRect(0, 0, 2048, 32);
    ctx.fillStyle = '#1f2937';
    for (let x = 0; x < 2048; x += 12) ctx.fillRect(x, 6, 4, 20);
  });
}

export function makePrinterMaterials(palette: MaterialPalette) {
  const copy = (source: THREE.MeshStandardMaterial, color: number, roughness: number) => {
    const material = source.clone();
    material.color.set(color);
    material.roughness = roughness;
    return material;
  };
  // The black plastic of the case, light enough to show its shape
  const shell = copy(palette.satinGraphite, 0x2b2e35, 0.5);
  const lid = copy(palette.satinGraphite, 0x24272d, 0.3);
  const felt = copy(palette.poronFoam, 0xe8dcc0, 0.95);
  const inks = INK_COLORS.map(color => new THREE.MeshStandardMaterial({ color, roughness: 0.28, metalness: 0.05 }));
  const tankWall = new THREE.MeshStandardMaterial({ color: 0xdbe7f3, roughness: 0.15, transparent: true, opacity: 0.26, depthWrite: false });
  const prints = { brand: brandPrint(), tankLabel: tankLabelPrint(), display: displayPrint(), busy: busyPrint(), page: pagePrint(), encoder: encoderPrint() };
  const all = [shell, lid, felt, tankWall, ...inks, ...Object.values(prints).flatMap(item => [item.material, item.texture])];
  return {
    shell,
    lid,
    felt,
    inks,
    tankWall,
    brand: prints.brand.material,
    tankLabel: prints.tankLabel.material,
    display: prints.display.material,
    busy: prints.busy.material,
    page: prints.page.material,
    encoder: prints.encoder.material,
    dispose: () => { for (const item of all) item.dispose(); },
  };
}

export type PrinterMaterials = ReturnType<typeof makePrinterMaterials>;
