import * as THREE from 'three';
import type { MaterialPalette } from '../materials.js';
import { CHIPSET, DIMM, M2, PCIE1, PCIE16, SATA } from './motherboardLayout.js';
import { RAM_SLOTS } from './motherboardModules.js';
import { box, cyl, instances, mover, plateSlab, screw, slab, tagAction } from './motherboardKit.js';
import type { BoardMaterials } from './motherboardMaterials.js';

/** Four memory slots: black body, a groove with two rows of gold contacts, one latch and steel end caps */
export function buildDimmSlots(M: BoardMaterials, palette: MaterialPalette): THREE.Group {
  const g = new THREE.Group();
  const len = DIMM.len;
  const z0 = DIMM.z - len / 2;
  const z1 = DIMM.z + len / 2;
  const contactGeo = new THREE.BoxGeometry(0.012, 0.006, 0.0115);
  const keyZ = DIMM.z - len / 2 + 1.3;

  DIMM.xs.forEach((x, i) => {
    const sg = new THREE.Group();
    g.add(sg);
    slab(sg, M.connectorBlack, 0.2, 0.2, len, x, 0, DIMM.z, 0.02, 0.01);
    // The groove the module edge slides into
    box(sg, M.mouthBlack, 0.08, 0.004, len - 0.2, x, 0.2, DIMM.z);

    // Rows of contacts down both sides of the groove
    const pins: Array<[number, number, number]> = [];
    const n = 120;
    for (let k = 0; k < n; k++) {
      const pz = z0 + 0.12 + (k * (len - 0.24)) / (n - 1);
      if (Math.abs(pz - keyZ) < 0.035) continue;
      pins.push([x - 0.034, 0.203, pz], [x + 0.034, 0.203, pz]);
    }
    instances(sg, contactGeo, palette.goldPin, pins);
    // The key that blocks the wrong generation of memory
    box(sg, M.connectorBlack, 0.09, 0.012, 0.034, x, 0.2, keyZ);

    // Steel end caps and the fixed end
    for (const z of [z0 + 0.04, z1 - 0.04]) box(sg, palette.nickelSteel, 0.24, 0.12, 0.07, x, 0, z);
    box(sg, M.connectorDark, 0.21, 0.15, 0.04, x, 0.0, z0 - 0.02);
    box(sg, M.connectorDark, 0.2, 0.1, 0.06, x, 0.0, z1 + 0.02);

    // The latch at the other end: a lever with a hook that opens outwards
    const latch = mover(sg, `latch${RAM_SLOTS.indexOf(i)}`, x, 0.02, z1 + 0.05);
    box(latch, M.connectorDark, 0.14, 0.28, 0.04, 0, 0, 0);
    box(latch, M.connectorDark, 0.14, 0.04, 0.07, 0, 0.22, -0.05);
    box(latch, M.mouthBlack, 0.1, 0.05, 0.012, 0, 0.1, -0.026);

    const slot = RAM_SLOTS.indexOf(i);
    if (slot >= 0) tagAction(sg, `ram${slot}`);
  });
  return g;
}

/** A PCI Express slot with a steel armor jacket. The jacket is for the long slot only */
function pcieSlot(g: THREE.Group, M: BoardMaterials, palette: MaterialPalette, cx: number, cz: number, len: number, armor: boolean) {
  slab(g, M.connectorBlack, len, 0.2, 0.26, cx, 0, cz, 0.02, 0.01);
  box(g, M.mouthBlack, len - 0.15, 0.004, 0.07, cx, 0.2, cz);

  // Gold contacts, split by the key notch
  const pins: Array<[number, number, number]> = [];
  const keyX = cx - len / 2 + len * 0.28;
  const n = Math.round(len * 38);
  for (let i = 0; i < n; i++) {
    const px = cx - len / 2 + 0.1 + (i * (len - 0.2)) / (n - 1);
    if (Math.abs(px - keyX) < 0.035) continue;
    pins.push([px, 0.203, cz - 0.034], [px, 0.203, cz + 0.034]);
  }
  instances(g, new THREE.BoxGeometry(0.011, 0.006, 0.014), palette.goldPin, pins);
  box(g, M.connectorBlack, 0.034, 0.012, 0.1, keyX, 0.2, cz);

  if (armor) {
    // The steel jacket: two long walls, end plates and a row of fixing legs
    box(g, palette.nickelSteel, len + 0.02, 0.16, 0.016, cx, 0.02, cz - 0.138);
    box(g, palette.nickelSteel, len + 0.02, 0.16, 0.016, cx, 0.02, cz + 0.138);
    box(g, palette.nickelSteel, len + 0.02, 0.012, 0.03, cx, 0.18, cz - 0.128);
    box(g, palette.nickelSteel, len + 0.02, 0.012, 0.03, cx, 0.18, cz + 0.128);
    for (const dx of [-len / 2 - 0.01, len / 2 + 0.01]) box(g, palette.nickelSteel, 0.014, 0.2, 0.26, cx + dx, 0, cz);
  }
}

/** One long armored slot for the graphics card and two short ones */
export function buildPcieSlots(M: BoardMaterials, palette: MaterialPalette): THREE.Group {
  const g = new THREE.Group();
  pcieSlot(g, M, palette, PCIE16.x, PCIE16.z, PCIE16.len, true);
  // The release latch for the graphics card sits at the free end of the long slot
  const lx = PCIE16.x + PCIE16.len / 2 + 0.12;
  box(g, M.connectorDark, 0.22, 0.17, 0.25, lx, 0.0, PCIE16.z);
  box(g, M.connectorBlack, 0.08, 0.1, 0.22, lx + 0.08, 0.17, PCIE16.z);
  box(g, M.mouthBlack, 0.014, 0.06, 0.1, lx - 0.1, 0.1, PCIE16.z);
  for (const p of PCIE1) pcieSlot(g, M, palette, p.x, p.z, 0.72, false);
  return g;
}

/** The two M.2 connectors for solid state drives, each with its standoff and screw */
export function buildM2(M: BoardMaterials, palette: MaterialPalette): THREE.Group {
  const g = new THREE.Group();
  for (const m of M2) {
    // Connector: a low black housing with a row of gold contacts in the mouth
    // The patch of board under the drive, with its row of pads
    slab(g, M.ramBoard, m.len + 0.3, 0.008, 0.62, m.conn + m.len / 2 - 0.05, 0, m.z, 0.03, 0.002);
    slab(g, M.connectorBlack, 0.2, 0.1, 0.44, m.conn, 0, m.z, 0.015, 0.008);
    const pins: Array<[number, number, number]> = [];
    for (let i = 0; i < 38; i++) pins.push([m.conn + 0.08, 0.102, m.z - 0.18 + i * 0.0097]);
    instances(g, new THREE.BoxGeometry(0.03, 0.005, 0.0055), palette.goldPin, pins);
    box(g, M.mouthBlack, 0.08, 0.004, 0.37, m.conn + 0.08, 0.1, m.z);
    // Retaining standoff, where the far end of the drive is screwed down
    const sx = m.conn + m.len - 0.02;
    cyl(g, palette.brassWeight, 0.045, 0.1, sx, 0, m.z, 18);
    box(g, palette.goldPin, 0.014, 0.003, 0.014, sx, 0.1, m.z);
  }
  return g;
}

/** Heatsink plates over the two M.2 drives with a pad under each and a row of ridges on top */
export function buildM2Heatsinks(M: BoardMaterials, palette: MaterialPalette): THREE.Group {
  const g = new THREE.Group();
  M2.forEach((m, k) => {
    const cx = m.conn + m.len / 2 + 0.08;
    const mat = k === 0 ? M.plateM2 : M.plateM2b;
    // Each plate is one piece that can be lifted off, the first one covers the installed drive
    const sink = mover(g, `sink${k}`);
    // Pad hangs below the plate, where the drive would touch it
    box(sink, M.thermalPad, m.len - 0.3, 0.03, 0.44, cx, 0.13, m.z);
    slab(sink, M.heatsink, m.len + 0.1, 0.05, 0.6, cx, 0.16, m.z, 0.05, 0.012);
    // Upper plate carries the printed name, ridges sit round it
    plateSlab(sink, mat, M.heatsink, 1.0, 0.04, 0.4, cx - 0.35, 0.21, m.z, 0.04, 0.01);
    const ridges: Array<[number, number, number]> = [];
    for (let i = 0; i < 9; i++) ridges.push([cx + 0.28 + i * 0.07, 0.23, m.z]);
    instances(sink, new THREE.BoxGeometry(0.032, 0.04, 0.46), M.heatsink, ridges);
    for (const [sx, sz] of [
      [cx + m.len / 2, m.z - 0.2],
      [cx + m.len / 2, m.z + 0.2],
      [cx - m.len / 2 + 0.05, m.z - 0.2],
      [cx - m.len / 2 + 0.05, m.z + 0.2],
    ]) {
      screw(sink, palette.nickelSteel, 0.03, sx, 0.21, sz);
    }
    if (k === 0) tagAction(sink, 'ssd');
  });
  return g;
}

/** The chipset package: dark epoxy on a substrate with a ring of solder balls at the edge */
export function buildChipset(M: BoardMaterials, palette: MaterialPalette): THREE.Group {
  const g = new THREE.Group();
  const { x, z } = CHIPSET;
  const w = 0.7;
  const d = 0.62;
  box(g, palette.slatePlastic, w, 0.03, d, x, 0.02, z);
  const top = new THREE.Mesh(new THREE.BoxGeometry(w - 0.06, 0.018, d - 0.06), [
    palette.siliconEpoxy,
    palette.siliconEpoxy,
    palette.createChipTop('NOVA PCH', 'Z790'),
    palette.siliconEpoxy,
    palette.siliconEpoxy,
    palette.siliconEpoxy,
  ]);
  top.position.set(x, 0.05 + 0.009, z);
  g.add(top);

  // Rows of solder balls round the edge of the substrate, between it and the board
  const balls: Array<[number, number, number]> = [];
  for (let i = 0; i < 26; i++) {
    const px = x - w / 2 + 0.03 + (i * (w - 0.06)) / 25;
    balls.push([px, 0.01, z - d / 2 + 0.02], [px, 0.01, z + d / 2 - 0.02]);
  }
  for (let j = 0; j < 22; j++) {
    const pz = z - d / 2 + 0.03 + (j * (d - 0.06)) / 21;
    balls.push([x - w / 2 + 0.02, 0.01, pz], [x + w / 2 - 0.02, 0.01, pz]);
  }
  instances(g, new THREE.SphereGeometry(0.014, 8, 6), palette.solderSilver, balls);
  return g;
}

/** The finned heatsink on top of the chipset, held by four spring pins */
export function buildChipsetHeatsink(M: BoardMaterials, palette: MaterialPalette): THREE.Group {
  const g = new THREE.Group();
  const { x, z, size } = CHIPSET;
  const s = size - 0.06;
  box(g, M.thermalPad, 0.5, 0.02, 0.46, x, 0.06, z);
  slab(g, M.heatsink, s, 0.1, s, x, 0.08, z, 0.05, 0.012);
  plateSlab(g, M.plateChipset, M.heatsink, s - 0.1, 0.04, s - 0.1, x, 0.18, z, 0.04, 0.01);
  const ridges: Array<[number, number, number]> = [];
  for (let i = 0; i < 6; i++) ridges.push([x - s / 2 + 0.04 + i * 0.03, 0.2, z]);
  for (let i = 0; i < 6; i++) ridges.push([x + s / 2 - 0.04 - i * 0.03, 0.2, z]);
  instances(g, new THREE.BoxGeometry(0.014, 0.04, s - 0.04), M.heatsink, ridges);
  for (const [dx, dz] of [
    [-1, -1],
    [1, -1],
    [-1, 1],
    [1, 1],
  ]) {
    screw(g, palette.nickelSteel, 0.03, x + (dx * (s - 0.07)) / 2, 0.18, z + (dz * (s - 0.07)) / 2);
  }
  return g;
}

/** Six right-angle SATA ports in two groups of three, opening to the right */
export function buildSata(M: BoardMaterials, palette: MaterialPalette): THREE.Group {
  const g = new THREE.Group();
  for (let i = 0; i < SATA.count; i++) {
    const z = SATA.z0 + (i < 3 ? i * 0.4 : 1.25 + (i - 3) * 0.4);
    // Body, open towards +X
    box(g, M.connectorBlack, 0.5, 0.2, 0.3, SATA.x, 0, z);
    box(g, M.mouthBlack, 0.01, 0.12, 0.23, SATA.x + 0.25, 0.04, z);
    // The L shaped tongue with its seven contacts
    box(g, M.tongueBlack, 0.18, 0.06, 0.04, SATA.x + 0.2, 0.06, z + 0.07);
    box(g, M.tongueBlack, 0.18, 0.035, 0.2, SATA.x + 0.2, 0.045, z);
    const pins: Array<[number, number, number]> = [];
    for (let k = 0; k < 7; k++) pins.push([SATA.x + 0.2, 0.082, z - 0.09 + k * 0.03]);
    instances(g, new THREE.BoxGeometry(0.16, 0.004, 0.016), palette.goldPin, pins);
    // Retaining notch on the top
    box(g, M.connectorDark, 0.2, 0.01, 0.12, SATA.x - 0.04, 0.2, z);
  }
  return g;
}
