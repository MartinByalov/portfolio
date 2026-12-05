// The ink system and the moving mechanism of the ink tank printer

import * as THREE from 'three';
import type { MaterialPalette } from '../materials.js';
import { INK_COLORS, makeKit, type Kit, type PrinterMaterials } from './printerKit.js';

const TANK_X = [1.495, 1.725, 1.955, 2.185];
const INK_LEVEL = [0.68, 0.5, 0.6, 0.54];

/** The four ink tanks at the front right, with their windows and caps */
export function buildInkTanks(palette: MaterialPalette, materials: PrinterMaterials): Kit {
  const kit = makeKit([1.84, -0.3, 1.34]);
  const { add, box, rod, slab } = kit;
  box(1.06, 1.32, 0.06, materials.shell, 1.84, -0.31, 1.01);
  slab(1.08, 0.74, 0.12, 0.06, materials.shell, 1.84, -0.92, 1.35);
  slab(1.08, 0.74, 0.06, 0.08, materials.lid, 1.84, 0.33, 1.35);
  for (const x of [1.335, 2.345]) box(0.07, 1.2, 0.72, materials.shell, x, -0.28, 1.35);
  box(1.06, 0.43, 0.05, materials.shell, 1.84, 0.085, 1.695);
  const label = add(new THREE.PlaneGeometry(0.62, 0.23), materials.tankLabel, 1.84, 0.1, 1.723);
  label.renderOrder = 1;
  box(1.06, 0.09, 0.05, materials.shell, 1.84, -0.815, 1.695);
  for (const x of [1.61, 1.84, 2.07]) box(0.035, 0.67, 0.05, materials.shell, x, -0.45, 1.695);

  TANK_X.forEach((x, i) => {
    const ink = materials.inks[i];
    const level = INK_LEVEL[i];
    if (!ink || level === undefined) return;
    box(0.165, level, 0.5, ink, x, -0.85 + level / 2, 1.39);
    box(0.19, 0.98, 0.54, materials.tankWall, x, -0.37, 1.39).renderOrder = 2;
    // The two lines of the highest and the lowest level
    for (const y of [-0.74, -0.15]) box(0.1, 0.012, 0.01, palette.whitePlastic, x, y, 1.665);
    rod(0.075, 0.1, 'y', ink, x, 0.17, 1.34);
    rod(0.05, 0.04, 'y', palette.matteBlackPlastic, x, 0.235, 1.34);
  });
  return kit;
}

/** The way of one tube from its tank to the printhead, which may stand `shift` away from its place */
export function tubeGeometry(i: number, centre: [number, number, number], shift = 0): THREE.TubeGeometry {
  const points = [
    [1.45 + i * 0.1, 0.06, 0.99],
    [1.47 + i * 0.09, 0.24, 0.74],
    [1.38 - i * 0.02 + shift * 0.15, 0.29, 0.24 + i * 0.075],
    [0.86 + shift * 0.5, 0.3, -0.12 + i * 0.075],
    [0.4 + i * 0.012 + shift * 0.92, 0.3, -0.1 + i * 0.012],
    [0.245 + i * 0.07 + shift, 0.235, -0.06],
  ].map(([x = 0, y = 0, z = 0]) => new THREE.Vector3(x - centre[0], y - centre[1], z - centre[2]));
  return new THREE.TubeGeometry(new THREE.CatmullRomCurve3(points), 64, 0.024, 10, false);
}

/** One flexible tube from every tank to the printhead */
export function buildInkTubes(palette: MaterialPalette, materials: PrinterMaterials): Kit {
  const kit = makeKit([1.0, 0.2, 0.35]);
  INK_COLORS.forEach((_, i) => {
    const ink = materials.inks[i];
    if (!ink) return;
    const tube = new THREE.Mesh(tubeGeometry(i, kit.centre), ink);
    tube.userData.tube = i;
    kit.group.add(tube);
  });
  // The clip that holds the tubes together
  kit.box(0.07, 0.09, 0.36, palette.whitePlastic, 1.12, 0.3, 0.11);
  kit.group.userData.centre = kit.centre;
  return kit;
}

/** The carriage with the printhead, the steel rail it slides on and its flat cable */
export function buildPrinthead(palette: MaterialPalette, materials: PrinterMaterials): Kit {
  const kit = makeKit([0.35, 0, -0.15]);
  const { box, rod, slab } = kit;
  // The rail and its ends stay where they are, all the rest is the carriage
  rod(0.045, 4.44, 'x', palette.nickelSteel, 0, -0.13, -0.14).userData.fixed = true;
  for (const x of [-2.2, 2.2]) box(0.1, 0.2, 0.18, palette.slatePlastic, x, -0.15, -0.14).userData.fixed = true;
  slab(0.7, 0.46, 0.28, 0.07, palette.softGraphite, 0.35, 0.02, -0.15);
  slab(0.54, 0.34, 0.05, 0.06, palette.slatePlastic, 0.35, 0.18, -0.15);
  materials.inks.forEach((ink, i) => rod(0.032, 0.05, 'y', ink, 0.245 + i * 0.07, 0.22, -0.06));
  box(0.52, 0.1, 0.18, palette.softGraphite, 0.35, -0.17, 0.05);
  box(0.4, 0.025, 0.13, palette.goldPin, 0.35, -0.23, 0.05);
  for (let i = 0; i < 4; i++) box(0.34, 0.006, 0.012, palette.matteBlackPlastic, 0.35, -0.244, 0.008 + i * 0.028);
  box(0.26, 0.012, 0.62, palette.whitePlastic, 0.56, 0.19, -0.66);
  box(0.26, 0.5, 0.012, palette.whitePlastic, 0.56, -0.05, -0.97);
  return kit;
}

/** The toothed belt between its two pulleys */
export function buildBelt(palette: MaterialPalette): Kit {
  const kit = makeKit([0.025, 0.08, -0.55]);
  const { add, box, rod } = kit;
  const left = -1.85;
  const right = 1.9;
  const stadium = (path: THREE.Path, radius: number) => {
    path.moveTo(left, -radius);
    path.lineTo(right, -radius);
    path.absarc(right, 0, radius, -Math.PI / 2, Math.PI / 2, false);
    path.lineTo(left, radius);
    path.absarc(left, 0, radius, Math.PI / 2, Math.PI * 1.5, false);
  };
  const shape = new THREE.Shape();
  stadium(shape, 0.125);
  const inside = new THREE.Path();
  stadium(inside, 0.098);
  shape.holes.push(inside);
  const geometry = new THREE.ExtrudeGeometry(shape, { depth: 0.075, bevelEnabled: false, curveSegments: 16 });
  geometry.rotateX(-Math.PI / 2);
  add(geometry, palette.rubberDark, 0, 0.042, -0.55);
  // The teeth on the inner side
  for (let x = left + 0.06; x < right; x += 0.075) {
    for (const side of [-1, 1]) box(0.026, 0.066, 0.018, palette.rubberDark, x, 0.08, -0.55 + side * 0.091);
  }
  for (const x of [left, right]) {
    rod(0.082, 0.11, 'y', palette.nickelSteel, x, 0.08, -0.55);
    rod(0.025, 0.14, 'y', palette.brassWeight, x, 0.09, -0.55);
  }
  // The clamp that ties the carriage to the belt
  box(0.26, 0.11, 0.09, palette.slatePlastic, 0.35, 0.08, -0.42).userData.rides = true;
  return kit;
}

/** The motor that drives the belt */
export function buildCarriageMotor(palette: MaterialPalette): Kit {
  const kit = makeKit([-1.85, -0.12, -0.55]);
  const { box, rod, slab } = kit;
  rod(0.2, 0.26, 'y', palette.brushedAluminum, -1.85, -0.13, -0.55, 32);
  rod(0.14, 0.05, 'y', palette.nickelSteel, -1.85, -0.285, -0.55, 32);
  slab(0.48, 0.46, 0.035, 0.09, palette.nickelSteel, -1.85, 0.015, -0.55);
  rod(0.028, 0.05, 'y', palette.nickelSteel, -1.85, 0.05, -0.55);
  for (const x of [-2.04, -1.66]) rod(0.032, 0.025, 'y', palette.matteBlackPlastic, x, 0.04, -0.38);
  box(0.12, 0.09, 0.14, palette.whitePlastic, -1.6, -0.18, -0.55);
  return kit;
}

/** The clear strip with fine lines along which the printhead finds its place */
export function buildEncoderStrip(palette: MaterialPalette, materials: PrinterMaterials): Kit {
  const kit = makeKit([0, 0.2, -0.36]);
  const { box } = kit;
  box(4.3, 0.1, 0.012, materials.encoder, 0, 0.2, -0.36);
  for (const x of [-2.18, 2.18]) {
    box(0.09, 0.18, 0.09, palette.slatePlastic, x, 0.19, -0.36);
    box(0.03, 0.05, 0.1, palette.nickelSteel, x, 0.2, -0.36);
  }
  return kit;
}

/** The two long shafts that move the paper under the printhead */
export function buildFeedRollers(palette: MaterialPalette): Kit {
  const kit = makeKit([-0.15, -0.5, -0.05]);
  const { box, rod, turned } = kit;
  for (const z of [-0.42, 0.35]) {
    // Everything on a shaft turns with it
    const shaft = turned(-0.17, -0.5, z, 0);
    shaft.userData.spins = true;
    const onShaft = (mesh: THREE.Mesh) => {
      shaft.attach(mesh);
      return mesh;
    };
    onShaft(rod(0.035, 2.68, 'x', palette.nickelSteel, -0.17, -0.5, z));
    for (const x of [-1.02, -0.17, 0.68]) onShaft(rod(0.11, 0.46, 'x', palette.rubberDark, x, -0.5, z, 14));
    for (const x of [-0.6, 0.25]) {
      onShaft(rod(0.1, 0.06, 'x', palette.whitePlastic, x, -0.5, z, 12));
      onShaft(rod(0.055, 0.1, 'x', palette.slatePlastic, x, -0.5, z));
    }
    // The gear at the end of the shaft
    onShaft(rod(0.13, 0.07, 'x', palette.whitePlastic, -1.47, -0.5, z, 16));
    for (let i = 0; i < 16; i++) {
      const angle = (i / 16) * Math.PI * 2;
      const tooth = box(0.07, 0.045, 0.028, palette.whitePlastic, -1.47, -0.5 + Math.sin(angle) * 0.14, z + Math.cos(angle) * 0.14);
      tooth.rotation.x = -angle;
      onShaft(tooth);
    }
  }
  for (const x of [-1.33, 1.12]) {
    box(0.08, 0.1, 0.98, palette.whitePlastic, x, -0.61, -0.035);
    for (const z of [-0.42, 0.35]) box(0.1, 0.17, 0.13, palette.whitePlastic, x, -0.53, z);
  }
  return kit;
}

/** The roller that pulls one sheet from the stack at the back */
export function buildPickupRoller(palette: MaterialPalette): Kit {
  const kit = makeKit([0, -0.1, -1.1]);
  const { add, box, rod } = kit;
  rod(0.035, 2.8, 'x', palette.nickelSteel, 0, -0.1, -1.1);
  for (const x of [-0.5, 0.5]) {
    // The roller has one flat side, so it lets the sheet go after it has pulled it
    const shape = new THREE.Shape();
    shape.absarc(0, 0, 0.16, 0.55, Math.PI * 2 - 0.55, false);
    shape.closePath();
    const geometry = new THREE.ExtrudeGeometry(shape, { depth: 0.38, bevelEnabled: false, curveSegments: 28 });
    geometry.translate(0, 0, -0.19);
    geometry.rotateY(Math.PI / 2);
    add(geometry, palette.rubberDark, x, -0.1, -1.1);
    for (const side of [-1, 1]) rod(0.09, 0.05, 'x', palette.whitePlastic, x + side * 0.22, -0.1, -1.1);
  }
  rod(0.15, 0.08, 'x', palette.whitePlastic, 1.42, -0.1, -1.1, 18);
  for (const x of [-1.25, 1.22]) box(0.09, 0.24, 0.16, palette.whitePlastic, x, -0.14, -1.1);
  return kit;
}

/** The tray with the felt pad that soaks up the ink from cleaning */
export function buildWastePad(palette: MaterialPalette, materials: PrinterMaterials): Kit {
  const kit = makeKit([-1.9, -0.84, 0.55]);
  const { box, slab } = kit;
  slab(0.7, 1.36, 0.04, 0.07, palette.softGraphite, -1.9, -0.9, 0.55);
  for (const x of [-2.23, -1.57]) box(0.04, 0.15, 1.34, palette.softGraphite, x, -0.825, 0.55);
  for (const z of [-0.11, 1.21]) box(0.7, 0.15, 0.04, palette.softGraphite, -1.9, -0.825, z);
  slab(0.58, 1.2, 0.12, 0.06, materials.felt, -1.9, -0.82, 0.55);
  // Traces of ink on the felt
  const [, cyan, magenta] = materials.inks;
  if (cyan) box(0.12, 0.004, 0.18, cyan, -1.96, -0.757, 0.34);
  if (magenta) box(0.1, 0.004, 0.14, magenta, -1.82, -0.756, 0.5);
  return kit;
}

/** Where the printhead rests: the caps that close its nozzles, the wiper and the suction pump */
export function buildMaintenanceStation(palette: MaterialPalette, materials: PrinterMaterials): Kit {
  const kit = makeKit([1.75, -0.6, -0.1]);
  const { box, rod, slab } = kit;
  slab(0.84, 0.62, 0.28, 0.07, palette.softGraphite, 1.75, -0.76, -0.1);
  for (const x of [1.66, 1.96]) {
    slab(0.24, 0.4, 0.11, 0.05, palette.whitePlastic, x, -0.56, -0.08);
    box(0.17, 0.04, 0.3, palette.rubberDark, x, -0.49, -0.08);
    box(0.1, 0.012, 0.22, materials.felt, x, -0.465, -0.08);
  }
  box(0.035, 0.17, 0.4, palette.accentBlue, 1.42, -0.54, -0.08);
  rod(0.15, 0.2, 'z', palette.whitePlastic, 2.02, -0.76, 0.31);
  rod(0.06, 0.24, 'z', palette.nickelSteel, 2.02, -0.76, 0.32);
  rod(0.12, 0.07, 'x', palette.whitePlastic, 1.3, -0.74, 0.1, 14);
  rod(0.026, 0.5, 'x', palette.whitePlastic, 1.68, -0.84, 0.3);
  return kit;
}
