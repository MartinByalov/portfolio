// The outside of the ink tank printer: the base, the middle housing, the scanner unit and the two paper trays

import * as THREE from 'three';
import type { MaterialPalette } from '../materials.js';
import { makeTarget } from '../behaviour.js';
import { makeRoundedSlabGeometry } from '../modelTypes.js';
import { makeKit, makePrism, rectangle, type Corner, type Kit, type PrinterMaterials } from './printerKit.js';

// Seen from above the body is a rectangle without its front right corner, where the ink tanks stand
const OUTLINE: Corner[] = [[-2.4, -1.7], [2.4, -1.7], [2.4, 0.95, 0.08], [1.28, 0.95, 0.04], [1.28, 1.7, 0.1], [-2.4, 1.7]];
const INSIDE: Corner[] = [[-2.3, -1.6], [2.3, -1.6], [2.3, 0.85], [1.18, 0.85], [1.18, 1.6], [-2.3, 1.6]];
// The output slot in the front wall
const SLOT_LEFT = -1.55;
const SLOT_RIGHT = 0.95;

/** The walls with the gap of the output slot, as one outline that goes around and back */
const OPEN_WALLS: Corner[] = [
  [SLOT_LEFT, 1.7, 0.04], [-2.4, 1.7], [-2.4, -1.7], [2.4, -1.7], [2.4, 0.95, 0.08], [1.28, 0.95, 0.04], [1.28, 1.7, 0.1],
  [SLOT_RIGHT, 1.7, 0.04], [SLOT_RIGHT, 1.6, 0.03], [1.18, 1.6], [1.18, 0.85], [2.3, 0.85], [2.3, -1.6], [-2.3, -1.6],
  [-2.3, 1.6], [SLOT_LEFT, 1.6, 0.03],
];

/** The bottom of the printer with its air slits and rubber feet */
export function buildBase(palette: MaterialPalette, materials: PrinterMaterials): Kit {
  const kit = makeKit([0, -0.8, 0]);
  const { add, box, rod } = kit;
  add(makePrism(OUTLINE, 0.08, 0.22), materials.shell, 0, -1.0, 0);
  add(makePrism(OPEN_WALLS, 0.37, 0.22), materials.shell, 0, -0.92, 0);
  for (const side of [-1, 1]) {
    for (let i = 0; i < 12; i++) box(0.016, 0.23, 0.045, palette.matteBlackPlastic, side * 2.402, -0.73, -1.35 + i * 0.11);
    for (let i = 0; i < 12; i++) box(0.019, 0.012, 0.045, palette.slatePlastic, side * 2.402, -0.605, -1.35 + i * 0.11);
  }
  // Screw posts for the mechanism
  for (const [x, z] of [[-2.12, -1.45], [2.12, -1.45], [-1.2, 1.42], [0.7, 1.42]] as const) {
    rod(0.07, 0.2, 'y', materials.shell, x, -0.82, z);
    rod(0.03, 0.02, 'y', palette.nickelSteel, x, -0.71, z);
  }
  for (const [x, z] of [[-2.1, -1.4], [2.1, -1.4], [-2.1, 1.4], [1.0, 1.4]] as const) rod(0.12, 0.06, 'y', palette.rubberDark, x, -1.02, z);
  return kit;
}

/** The middle housing: the front with the output slot and the name, and the top with the opening over the mechanism */
export function buildBody(palette: MaterialPalette, materials: PrinterMaterials): Kit {
  const kit = makeKit([0, -0.08, 0]);
  const { add, box } = kit;
  add(makePrism(OPEN_WALLS, 0.26, 0.22), materials.shell, 0, -0.55, 0);
  add(makePrism(OUTLINE, 0.62, 0.22, INSIDE), materials.shell, 0, -0.29, 0);
  add(makePrism(OUTLINE, 0.05, 0.22, rectangle(-2.05, 1.9, -1.15, 0.55)), materials.shell, 0, 0.33, 0);
  const name = add(new THREE.PlaneGeometry(0.92, 0.2), materials.brand, -0.3, 0.02, 1.704);
  name.renderOrder = 1;
  // A thin line under the name and the status light
  box(3.3, 0.012, 0.01, palette.slatePlastic, -0.55, -0.19, 1.702);
  box(0.09, 0.035, 0.012, palette.ledGlowGreen, -2.0, 0.02, 1.703).userData.status = true;
  return kit;
}

/** The flatbed scanner with its lid and the control panel in front of it */
export function buildScannerUnit(palette: MaterialPalette, materials: PrinterMaterials): Kit & { target: THREE.Mesh } {
  const kit = makeKit([0, 0.6, -0.35]);
  const { add, box, rod, turned } = kit;
  add(makePrism(rectangle(-2.42, 2.42, -1.72, 1.0), 0.23, 0.2), materials.shell, 0, 0.38, 0);
  add(makePrism(rectangle(-2.34, 2.34, -1.64, 0.92), 0.04, 0.18), palette.matteBlackPlastic, 0, 0.605, 0);
  add(makePrism(rectangle(-2.4, 2.4, -1.7, 0.98), 0.18, 0.24), materials.lid, 0, 0.64, 0);
  const name = add(new THREE.PlaneGeometry(0.78, 0.17), materials.brand, 0, 0.822, 0.55);
  name.rotation.x = -Math.PI / 2;
  // The grip of the lid and the two hinges
  box(0.8, 0.035, 0.04, palette.slatePlastic, 0, 0.66, 0.99);
  for (const x of [-1.5, 1.5]) rod(0.07, 0.4, 'x', palette.matteBlackPlastic, x, 0.66, -1.72);

  // Control panel: a thin sloped cover with a display and buttons
  const panel = turned(-1.56, 0.545, 1.31, 0.13);
  const onPanel = (geometry: THREE.BufferGeometry, material: THREE.Material, x: number, y: number, z: number) => {
    const mesh = new THREE.Mesh(geometry, material);
    mesh.position.set(x, y, z);
    panel.add(mesh);
    return mesh;
  };
  onPanel(makeRoundedSlabGeometry(1.64, 0.64, 0.05, 0.08, 0.012), materials.lid, 0, 0, 0);
  const screen = onPanel(new THREE.PlaneGeometry(0.56, 0.3), materials.display, 0.05, 0.028, -0.01);
  screen.rotation.x = -Math.PI / 2;
  screen.userData.display = true;
  const button = (radius: number, material: THREE.Material, x: number, z: number) =>
    onPanel(new THREE.CylinderGeometry(radius, radius, 0.025, 20), material, x, 0.032, z);
  button(0.06, palette.whitePlastic, -0.68, -0.13);
  button(0.045, palette.accentTerracotta, -0.68, 0.12);
  button(0.026, palette.ledGlowGreen, -0.5, -0.17).userData.status = true;
  // The large print button with a little printer drawn on it
  const print = button(0.11, palette.accentBlue, -0.43, 0.07);
  const icon = [
    [0.1, 0.05, -0.43, 0.07], [0.058, 0.032, -0.43, 0.028], [0.058, 0.036, -0.43, 0.115],
  ].map(([w = 0, d = 0, x = 0, z = 0]) => onPanel(new THREE.BoxGeometry(w, 0.006, d), palette.whitePlastic, x, 0.047, z));
  const target = makeTarget(panel, 0.28, 0.12, 0.28, -0.43, 0.06, 0.07);
  for (const mesh of [print, ...icon, target]) mesh.userData.print = true;
  for (const x of [0.48, 0.66]) for (const z of [-0.11, 0.11]) button(0.05, palette.slatePlastic, x, z);
  box(1.62, 0.12, 0.04, materials.shell, -1.56, 0.43, 1.6);
  for (const x of [-2.36, -0.76]) box(0.04, 0.14, 0.6, materials.shell, x, 0.44, 1.31);
  return { ...kit, target };
}

/** The paper support at the back, leaning backwards, with a stack of sheets */
export function buildRearTray(palette: MaterialPalette, materials: PrinterMaterials): Kit {
  const kit = makeKit([0, 0.95, -1.95]);
  const back = kit.turned(0, 0.2, -1.78, -0.27);
  const place = (w: number, h: number, d: number, material: THREE.Material, x: number, y: number, z: number) => {
    const mesh = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), material);
    mesh.position.set(x, y, z);
    back.add(mesh);
    return mesh;
  };
  place(2.8, 1.35, 0.05, materials.shell, 0, 0.68, 0);
  place(1.5, 0.42, 0.04, materials.lid, 0, 1.54, 0);
  place(2.28, 1.5, 0.035, palette.paperWhite, 0, 0.9, 0.045);
  for (const side of [-1, 1]) place(0.09, 0.62, 0.11, materials.lid, side * 1.19, 0.46, 0.07);
  place(2.86, 0.1, 0.13, materials.lid, 0, 0.04, 0.03);
  // The sheet that is pulled in while the printer works
  place(2.28, 1.5, 0.008, palette.paperWhite, 0, 0.9, 0.068).userData.feed = true;
  return kit;
}

/** The tray that catches the printed pages, pulled out in front */
export function buildOutputTray(palette: MaterialPalette, materials: PrinterMaterials): Kit {
  const kit = makeKit([-0.3, -0.86, 1.7]);
  const { add, box, slab } = kit;
  slab(2.34, 1.9, 0.05, 0.09, materials.shell, -0.3, -0.875, 1.65);
  for (const side of [-1, 1]) box(0.06, 0.06, 1.8, materials.lid, -0.3 + side * 1.13, -0.83, 1.65);
  slab(1.3, 0.16, 0.08, 0.05, materials.lid, -0.3, -0.83, 2.55);
  const page = add(new THREE.PlaneGeometry(1.9, 1.56), materials.page, -0.3, -0.844, 1.7);
  page.rotation.x = -Math.PI / 2;
  const sheet = box(1.9, 0.004, 1.56, palette.paperWhite, -0.3, -0.848, 1.7);
  for (const mesh of [page, sheet]) mesh.userData.page = true;
  return kit;
}
