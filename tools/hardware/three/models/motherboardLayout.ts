/**
 * Where the big things stand on the board, shared by the 3D parts and by the printed markings on the board
 * texture, so the labels sit next to what they name. Board coordinates, see motherboardKit.ts.
 */

export const SOCKET = { x: -1.15, z: -0.55 };

export const DIMM = { xs: [0.55, 0.85, 1.15, 1.45], z: -1.0, len: 3.3 };

export const PCIE16 = { x: -0.55, z: 1.55, len: 2.25 };
export const PCIE1 = [
  { x: -2.45, z: 2.25 },
  { x: -1.65, z: 2.25 },
];

/** The M.2 slots: the connector end, the row and the length of the drive that fits */
export const M2 = [
  { conn: -1.82, z: 0.85, len: 2.0 },
  { conn: -0.55, z: 2.3, len: 2.0 },
];

export const CHIPSET = { x: 2.35, z: 1.6, size: 1.1 };

export const SATA = { x: 3.25, z0: -0.1, step: 0.42, count: 6 };

export const ATX24 = { x: 3.35, z: -1.7, len: 1.3 };
export const EPS = [
  { x: -0.7, z: -2.85, len: 0.5 },
  { x: -1.75, z: -2.85, len: 0.5 },
];

export const IO = { z: -0.92, len: 3.55 };

/** Screw holes for the standoffs */
export const HOLES: Array<[number, number]> = [
  [-3.55, 2.7],
  [-0.15, -1.3],
  [0.9, 0.98],
  [3.5, -2.85],
  [3.62, 2.45],
  [-1.1, 2.7],
];
