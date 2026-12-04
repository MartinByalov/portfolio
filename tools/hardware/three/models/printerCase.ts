// The outside of the laser printer: the top cover with the output tray and the control panel, and the paper cassette

import * as THREE from 'three';
import { createCanvas } from '../canvas.js';
import type { MaterialPalette } from '../materials.js';
import { makeRoundedSlabGeometry } from '../modelTypes.js';

const WIDTH = 4.62;
const DEPTH = 3.04;
const CORNER = 0.24;
const FRONT = DEPTH / 2;

type Textured = { material: THREE.MeshStandardMaterial; dispose: () => void };

function printedMaterial(width: number, height: number, draw: (ctx: CanvasRenderingContext2D) => void, glow = false): Textured {
  const { canvas, context } = createCanvas(width, height);
  draw(context);
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 8;
  const material = new THREE.MeshStandardMaterial({
    map: texture,
    transparent: true,
    roughness: 0.7,
    ...(glow ? { emissive: 0xffffff, emissiveMap: texture, emissiveIntensity: 0.55 } : {}),
  });
  return { material, dispose: () => { texture.dispose(); material.dispose(); } };
}

function printedPage() {
  return printedMaterial(512, 460, ctx => {
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, 512, 460);
    ctx.fillStyle = '#1f2937';
    ctx.font = '700 34px "Segoe UI", Arial, sans-serif';
    ctx.fillText('Тестова страница', 48, 74);
    ctx.fillStyle = '#9ca3af';
    for (let line = 0; line < 11; line++) ctx.fillRect(48, 112 + line * 28, line % 4 === 3 ? 240 : 416, 8);
  });
}

function nameBadge() {
  return printedMaterial(512, 96, ctx => {
    ctx.fillStyle = '#4b5563';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = '700 52px "Segoe UI", Arial, sans-serif';
    ctx.fillText('LASER 1200', 256, 48);
  });
}

function display() {
  return printedMaterial(256, 128, ctx => {
    ctx.fillStyle = '#12406e';
    ctx.fillRect(0, 0, 256, 128);
    ctx.fillStyle = '#d6ecff';
    ctx.font = '700 38px "Segoe UI", Arial, sans-serif';
    ctx.fillText('Готов', 20, 52);
    ctx.font = '600 28px "Segoe UI", Arial, sans-serif';
    ctx.fillText('A4  Тонер 82%', 20, 100);
  }, true);
}

function roundedPath(path: THREE.Path, w: number, d: number, r: number) {
  path.moveTo(-w / 2 + r, -d / 2);
  path.lineTo(w / 2 - r, -d / 2);
  path.quadraticCurveTo(w / 2, -d / 2, w / 2, -d / 2 + r);
  path.lineTo(w / 2, d / 2 - r);
  path.quadraticCurveTo(w / 2, d / 2, w / 2 - r, d / 2);
  path.lineTo(-w / 2 + r, d / 2);
  path.quadraticCurveTo(-w / 2, d / 2, -w / 2, d / 2 - r);
  path.lineTo(-w / 2, -d / 2 + r);
  path.quadraticCurveTo(-w / 2, -d / 2, -w / 2 + r, -d / 2);
}

/** The walls of the body: one piece with round corners, open at the top and at the bottom */
function wallsGeometry(height: number): THREE.ExtrudeGeometry {
  const ring = new THREE.Shape();
  roundedPath(ring, WIDTH - 0.04, DEPTH - 0.04, CORNER);
  const inside = new THREE.Path();
  roundedPath(inside, WIDTH - 0.22, DEPTH - 0.22, CORNER - 0.08);
  ring.holes.push(inside);
  const geometry = new THREE.ExtrudeGeometry(ring, { depth: height, bevelEnabled: true, bevelSize: 0.02, bevelThickness: 0.02, bevelSegments: 2, curveSegments: 14 });
  geometry.rotateX(-Math.PI / 2);
  return geometry;
}

function kit(group: THREE.Group) {
  const add = (geometry: THREE.BufferGeometry, material: THREE.Material, x: number, y: number, z: number) => {
    const mesh = new THREE.Mesh(geometry, material);
    mesh.position.set(x, y, z);
    group.add(mesh);
    return mesh;
  };
  return {
    add,
    box: (w: number, h: number, d: number, material: THREE.Material, x: number, y: number, z: number) =>
      add(new THREE.BoxGeometry(w, h, d), material, x, y, z),
    slab: (w: number, d: number, h: number, radius: number, material: THREE.Material, x: number, y: number, z: number) =>
      add(makeRoundedSlabGeometry(w, d, h, radius, 0.025), material, x, y, z),
  };
}

export function buildPrinterCover(palette: MaterialPalette): { group: THREE.Group; dispose: () => void } {
  const group = new THREE.Group();
  const { add, box, slab } = kit(group);
  const page = printedPage();
  const badge = nameBadge();
  const screen = display();
  const shell = palette.offWhiteShell;
  const dark = palette.satinGraphite;
  const seam = palette.matteBlackPlastic;

  add(wallsGeometry(1.34), shell, 0, -1.48, 0);

  // The two sides of the top and the front edge between them
  for (const side of [-1, 1]) slab(1.14, DEPTH, 0.46, 0.2, shell, side * 1.74, 0.08, 0);
  slab(2.4, 0.24, 0.18, 0.08, shell, 0, -0.07, FRONT - 0.12);

  // The raised back with its air slits and the opening where the pages come out
  slab(WIDTH, 0.82, 0.5, 0.2, dark, 0, 0.13, -FRONT + 0.41);
  for (let i = -9; i <= 9; i++) box(0.045, 0.014, 0.4, seam, i * 0.17, 0.386, -FRONT + 0.4);
  box(2.2, 0.1, 0.03, seam, 0, 0.06, -FRONT + 0.83);

  // The sunk output tray with ribs, a printed page and the fold-out paper stop
  const tray = new THREE.Group();
  tray.position.set(0, -0.05, 0.18);
  tray.rotation.x = -0.09;
  group.add(tray);
  const inTray = kit(tray);
  inTray.box(2.34, 0.08, 2.16, dark, 0, 0, 0);
  for (const x of [-1.04, -0.78, 0.78, 1.04]) inTray.box(0.04, 0.035, 1.9, seam, x, 0.05, 0);
  const sheet = inTray.add(new THREE.PlaneGeometry(1.82, 1.64), page.material, 0, 0.075, -0.16);
  sheet.rotation.x = -Math.PI / 2;
  const stop = slab(1.2, 0.36, 0.05, 0.08, dark, 0, 0.13, FRONT - 0.2);
  stop.rotation.x = -0.5;

  // Control panel at the front of the right side: display, arrow buttons, power button and status light
  slab(0.84, 0.96, 0.05, 0.08, dark, 1.76, 0.325, 0.84);
  const lcd = add(new THREE.PlaneGeometry(0.62, 0.31), screen.material, 1.76, 0.356, 0.6);
  lcd.rotation.x = -Math.PI / 2;
  const button = (radius: number, material: THREE.Material, x: number, z: number) =>
    add(new THREE.CylinderGeometry(radius, radius, 0.028, 20), material, x, 0.36, z);
  for (const x of [1.5, 1.68, 1.86]) button(0.052, palette.slatePlastic, x, 0.9);
  button(0.075, palette.whitePlastic, 2.05, 0.9);
  button(0.052, palette.accentBlue, 1.5, 1.13);
  button(0.052, palette.accentTerracotta, 1.68, 1.13);
  button(0.026, palette.ledGlowGreen, 2.05, 1.13);

  // Front door: its seam, the grip at the top, the manual feed slot and the name
  const face = FRONT + 0.002;
  const line = palette.slatePlastic;
  for (const y of [-0.27, -1.36]) box(3.8, 0.012, 0.01, line, 0, y, face);
  for (const x of [-1.9, 1.9]) box(0.012, 1.09, 0.01, line, x, -0.815, face);
  box(0.8, 0.09, 0.014, seam, 0, -0.215, face);
  box(2.5, 0.11, 0.014, seam, 0, -0.94, face);
  slab(2.58, 0.13, 0.05, 0.05, shell, 0, -1.03, FRONT + 0.03);
  for (const x of [-0.95, 0.95]) box(0.07, 0.1, 0.05, dark, x, -0.945, FRONT + 0.012);
  add(new THREE.PlaneGeometry(1.28, 0.24), badge.material, 0, -0.57, face + 0.008);

  // Air slits on both sides
  for (const side of [-1, 1]) {
    for (let i = 0; i < 9; i++) box(0.014, 0.55, 0.05, seam, side * (WIDTH / 2 + 0.002), -0.78, -0.95 + i * 0.12);
  }

  return { group, dispose: () => { page.dispose(); badge.dispose(); screen.dispose(); } };
}

export function buildPaperCassette(palette: MaterialPalette): THREE.Group {
  const group = new THREE.Group();
  const { add, box, slab } = kit(group);
  const dark = palette.satinGraphite;

  slab(WIDTH - 0.02, DEPTH, 0.14, CORNER, dark, 0, -0.36, 0.03);
  box(WIDTH - 0.4, 0.4, 0.12, dark, 0, -0.16, -1.41);
  for (const side of [-1, 1]) {
    box(0.12, 0.4, DEPTH - 0.4, dark, side * 2.19, -0.16, 0.03);
    // The outer sides of the drawer are as light as the rest of the printer
    box(0.05, 0.46, DEPTH - 0.36, palette.offWhiteShell, side * 2.265, -0.17, 0.02);
  }

  // The front of the drawer with the hand grip and the window that shows how much paper is left
  slab(WIDTH, 0.2, 0.46, 0.09, palette.offWhiteShell, 0, -0.17, 1.52);
  box(1.3, 0.17, 0.016, palette.matteBlackPlastic, 0, -0.11, 1.622);
  box(1.3, 0.05, 0.07, dark, 0, -0.035, 1.64);
  box(0.12, 0.28, 0.016, palette.opticalAcrylic, 1.82, -0.17, 1.622);
  box(0.12, 0.1, 0.014, palette.paperWhite, 1.82, -0.25, 1.619);

  // A stack of A4 paper between the blue guides
  box(2.35, 0.24, 2.42, palette.paperWhite, 0, -0.2, 0.1);
  for (const side of [-1, 1]) box(0.09, 0.3, 0.9, palette.accentBlue, side * 1.24, -0.12, 0.16);
  box(1.4, 0.3, 0.09, palette.accentBlue, 0, -0.12, -1.16);

  for (const [x, z] of [[-2.0, -1.2], [2.0, -1.2], [-2.0, 1.3], [2.0, 1.3]] as const) {
    add(new THREE.CylinderGeometry(0.1, 0.12, 0.08, 16), palette.rubberDark, x, -0.47, z);
  }
  return group;
}
