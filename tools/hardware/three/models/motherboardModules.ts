import * as THREE from 'three';
import { buildIcPackage } from '../modelTypes.js';
import type { MaterialPalette } from '../materials.js';
import { DIMM, M2, SOCKET } from './motherboardLayout.js';
import { box, instances, mover, plateSlab, screw, slab, tagAction } from './motherboardKit.js';
import type { BoardMaterials } from './motherboardMaterials.js';

/** The two slots that hold the memory that comes with the board: the second of each channel */
export const RAM_SLOTS = [1, 3];

/** The processor: a green carrier with the nickel lid on it, lying in the closed socket */
export function buildCpu(M: BoardMaterials, palette: MaterialPalette): THREE.Group {
  const g = new THREE.Group();
  const m = mover(g, 'cpu', SOCKET.x, 0, SOCKET.z);
  const y = 0.058;
  slab(m, M.cpuBoard, 1.1, 0.03, 0.92, 0, y, 0, 0.03, 0.006);
  // Small capacitors on the carrier, round the lid
  const caps: Array<[number, number, number]> = [];
  for (let i = 0; i < 9; i++) {
    caps.push([-0.5, y + 0.03 + 0.008, -0.38 + i * 0.095], [0.5, y + 0.03 + 0.008, -0.38 + i * 0.095]);
  }
  instances(m, new THREE.BoxGeometry(0.05, 0.016, 0.03), M.mlccTan, caps);
  // The gold triangle that marks pin one
  box(m, palette.goldPin, 0.04, 0.002, 0.04, -0.5, y + 0.03, -0.41);
  // The lid: a nickel plate with the printed texture, resting on the carrier
  plateSlab(m, M.ihs, palette.nickelSteel, 0.86, 0.035, 0.74, 0, y + 0.03, 0, 0.04, 0.01);
  // Two notches in the carrier edge, so it only fits one way
  box(m, M.socketBody, 0.06, 0.032, 0.05, -0.27, y - 0.001, 0.47);
  box(m, M.socketBody, 0.06, 0.032, 0.05, 0.14, y - 0.001, 0.47);
  tagAction(m, 'cpu');
  return g;
}

/** One memory module standing in its slot: a dark board, two spreaders, a printed label and a lit top */
function ramModule(M: BoardMaterials, palette: MaterialPalette, index: number): THREE.Group {
  const root = new THREE.Group();
  const x = DIMM.xs[RAM_SLOTS[index]];
  const m = mover(root, `ram${index}`, x, 0, DIMM.z);
  const len = 3.33;
  const base = 0.09;
  // Board, with the gold contacts at the bottom edge
  box(m, M.ramBoard, 0.04, 0.78, len, 0, base, 0);
  box(m, palette.goldPin, 0.042, 0.1, len - 0.1, 0, base, 0);
  // Heat spreaders on both sides
  for (const s of [-1, 1]) {
    slab(m, M.heatsink, 0.034, 0.48, len - 0.15, s * 0.04, base + 0.3, 0, 0.02, 0.01);
    // Ridges along the outer side
    for (const dy of [0.06, 0.16, 0.26]) box(m, M.gunmetal, 0.01, 0.02, len - 0.4, s * 0.062, base + 0.3 + dy, 0);
  }
  // Label on the side that faces the viewer
  const label = new THREE.Mesh(new THREE.PlaneGeometry(len - 0.9, (len - 0.9) * (160 / 1024)), M.ramLabel);
  label.rotation.y = Math.PI / 2;
  label.position.set(0.0575, base + 0.43, 0);
  m.add(label);
  // Light bar along the top edge
  box(m, M.glowTeal, 0.1, 0.07, len - 0.3, 0, base + 0.78, 0);
  slab(m, M.gunmetal, 0.12, 0.016, len - 0.2, 0, base + 0.78 + 0.07, 0, 0.02, 0.006);
  tagAction(m, `ram${index}`);
  return root;
}

/** The two memory modules */
export function buildRam(M: BoardMaterials, palette: MaterialPalette): THREE.Group {
  const g = new THREE.Group();
  for (let i = 0; i < RAM_SLOTS.length; i++) g.add(ramModule(M, palette, i));
  return g;
}

/** The solid state drive on the first M.2 connector, under its heatsink */
export function buildSsd(M: BoardMaterials, palette: MaterialPalette): THREE.Group {
  const g = new THREE.Group();
  const slot = M2[0];
  // The drive turns about the connector end: its origin is the edge that goes into the connector
  const drive = mover(g, 'ssd', slot.conn, 0.1, slot.z);
  const len = slot.len;
  box(drive, M.ssdBoard, len, 0.03, 0.55, len / 2, 0, 0);
  box(drive, palette.goldPin, 0.1, 0.004, 0.5, 0.05, 0.03, 0);
  // Controller, memory chips and a cache chip along the board
  const controller = buildIcPackage(0.3, 0.04, 0.3, 0, 0, 'NOVA N9', 'CONTROLLER', palette);
  controller.position.set(0.42, 0.03 + 0.02, 0);
  drive.add(controller);
  const cache = buildIcPackage(0.2, 0.03, 0.18, 0, 0, 'DRAM', '2GB', palette);
  cache.position.set(0.78, 0.03 + 0.015, 0.1);
  drive.add(cache);
  const nand = buildIcPackage(0.36, 0.036, 0.3, 0, 0, 'NAND', '1TB 3D TLC', palette);
  nand.position.set(1.25, 0.03 + 0.018, 0);
  drive.add(nand);
  const nand2 = buildIcPackage(0.36, 0.036, 0.3, 0, 0, 'NAND', '1TB 3D TLC', palette);
  nand2.position.set(1.65, 0.03 + 0.018, 0.0);
  drive.add(nand2);
  // The sticker over both memory chips
  plateSlab(drive, M.ssdLabel, palette.whitePlastic, 0.82, 0.004, 0.36, 1.45, 0.03 + 0.037, 0, 0.01, 0.002);
  // Small parts and the screw at the far end
  const smd: Array<[number, number, number]> = [];
  for (let i = 0; i < 6; i++) smd.push([0.22 + i * 0.04, 0.03 + 0.008, 0.21]);
  instances(drive, new THREE.BoxGeometry(0.03, 0.016, 0.02), M.mlccTan, smd);
  screw(drive, palette.nickelSteel, 0.04, len - 0.02, 0.03, 0);
  tagAction(drive, 'ssd');
  return g;
}
