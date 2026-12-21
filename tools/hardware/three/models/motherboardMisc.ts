import * as THREE from 'three';
import { buildIcPackage } from '../modelTypes.js';
import type { MaterialPalette } from '../materials.js';
import { ATX24, CHIPSET, DIMM, EPS, HOLES, IO, M2, PCIE16, SATA, SOCKET } from './motherboardLayout.js';
import { box, cyl, cylX, instances, seeded, slab } from './motherboardKit.js';
import type { BoardMaterials } from './motherboardMaterials.js';

/** The face of every rear port sits here, a little past the board edge */
const FRONT = -3.98;

type Mats = { M: BoardMaterials; palette: MaterialPalette };

/** A steel port housing with a black mouth cut into its front. Returns the centre height of the mouth */
function housing(g: THREE.Group, { M, palette }: Mats, z: number, y: number, w: number, h: number, depth: number, mw: number, mh: number) {
  box(g, palette.nickelSteel, depth, h, w, FRONT + depth / 2, y, z);
  box(g, M.mouthBlack, 0.006, mh, mw, FRONT + 0.001, y + (h - mh) / 2, z);
  return y + h / 2;
}

function usbA(g: THREE.Group, ctx: Mats, z: number, y: number, tongue: THREE.Material) {
  housing(g, ctx, z, y, 0.36, 0.15, 0.42, 0.3, 0.1);
  box(g, tongue, 0.2, 0.026, 0.25, FRONT + 0.12, y + 0.06, z);
  const pins: Array<[number, number, number]> = [];
  for (let i = 0; i < 4; i++) pins.push([FRONT + 0.05, y + 0.086, z - 0.09 + i * 0.06]);
  instances(g, new THREE.BoxGeometry(0.1, 0.004, 0.022), ctx.palette.goldPin, pins);
}

function usbC(g: THREE.Group, ctx: Mats, z: number, y: number) {
  const m = ctx.palette.nickelSteel;
  slab(g, m, 0.4, 0.1, 0.25, FRONT + 0.2, y, z, 0.04, 0.012);
  slab(g, ctx.M.mouthBlack, 0.01, 0.07, 0.21, FRONT + 0.004, y + 0.015, z, 0.03, 0.004);
  box(g, ctx.M.tongueBlack, 0.18, 0.018, 0.15, FRONT + 0.1, y + 0.041, z);
}

function hdmi(g: THREE.Group, ctx: Mats, z: number, y: number) {
  housing(g, ctx, z, y, 0.4, 0.14, 0.4, 0.34, 0.09);
  box(g, ctx.M.tongueBlack, 0.2, 0.024, 0.3, FRONT + 0.12, y + 0.05, z);
  const pins: Array<[number, number, number]> = [];
  for (let i = 0; i < 9; i++) pins.push([FRONT + 0.05, y + 0.074, z - 0.12 + i * 0.03]);
  instances(g, new THREE.BoxGeometry(0.1, 0.004, 0.014), ctx.palette.goldPin, pins);
}

function displayPort(g: THREE.Group, ctx: Mats, z: number, y: number) {
  housing(g, ctx, z, y, 0.46, 0.14, 0.4, 0.4, 0.09);
  box(g, ctx.M.tongueBlack, 0.2, 0.024, 0.36, FRONT + 0.12, y + 0.05, z);
  const pins: Array<[number, number, number]> = [];
  for (let i = 0; i < 10; i++) pins.push([FRONT + 0.05, y + 0.074, z - 0.135 + i * 0.03]);
  instances(g, new THREE.BoxGeometry(0.1, 0.004, 0.014), ctx.palette.goldPin, pins);
}

/** Network jack with its two indicator lights, with a USB-A port stacked on top */
function lanStack(g: THREE.Group, ctx: Mats, z: number) {
  const { M, palette } = ctx;
  housing(g, ctx, z, 0, 0.42, 0.38, 0.55, 0.32, 0.24);
  box(g, M.connectorDark, 0.3, 0.2, 0.28, FRONT + 0.2, 0.06, z);
  const pins: Array<[number, number, number]> = [];
  for (let i = 0; i < 8; i++) pins.push([FRONT + 0.06, 0.255, z - 0.105 + i * 0.03]);
  instances(g, new THREE.BoxGeometry(0.12, 0.004, 0.012), palette.goldPin, pins);
  box(g, M.ledGreen, 0.006, 0.026, 0.05, FRONT - 0.001, 0.325, z - 0.12);
  box(g, M.ledAmber, 0.006, 0.026, 0.05, FRONT - 0.001, 0.325, z + 0.12);
  usbA(g, ctx, z, 0.39, M.usbBlue);
}

/** A coax antenna connector with a hex nut and gold centre pin */
function sma(g: THREE.Group, ctx: Mats, z: number, y: number) {
  const nut = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.075, 0.2, 6), ctx.palette.brassWeight);
  nut.rotation.z = Math.PI / 2;
  nut.position.set(FRONT + 0.0, y, z);
  g.add(nut);
  cylX(g, ctx.palette.nickelSteel, 0.045, 0.24, FRONT + 0.0, y, z, 16);
  cylX(g, ctx.palette.ptfeWhite, 0.026, 0.26, FRONT - 0.02, y, z, 12);
  cylX(g, ctx.palette.goldPin, 0.01, 0.3, FRONT - 0.04, y, z, 8);
}

function audioJacks(g: THREE.Group, ctx: Mats, z: number) {
  const { M, palette } = ctx;
  box(g, M.connectorBlack, 0.42, 0.62, 0.5, FRONT + 0.21, 0, z);
  const cols = [z - 0.12, z + 0.12];
  const ys = [0.11, 0.31, 0.51];
  const rings = [M.jackGreen, M.jackBlue, M.jackPink, M.jackOrange, M.jackBlack, M.jackGrey];
  let k = 0;
  for (const y of ys) {
    for (const cz of cols) {
      if (y === ys[2] && cz === cols[1]) {
        // The optical digital output: a square port with a dim red lens
        box(g, M.mouthBlack, 0.01, 0.1, 0.1, FRONT + 0.002, y - 0.05, cz);
        box(g, M.ledRed, 0.004, 0.036, 0.036, FRONT + 0.012, y - 0.018, cz);
        continue;
      }
      cylX(g, rings[k++], 0.078, 0.016, FRONT + 0.0, y, cz, 24);
      cylX(g, M.mouthBlack, 0.05, 0.02, FRONT + 0.0, y, cz, 20);
      cylX(g, palette.nickelSteel, 0.02, 0.03, FRONT + 0.01, y, cz, 12);
    }
  }
}

/** The rear port block: a steel plate and every port on it, from the buttons to the audio jacks */
export function buildIo(M: BoardMaterials, palette: MaterialPalette): THREE.Group {
  const g = new THREE.Group();
  const ctx: Mats = { M, palette };
  const z0 = IO.z - IO.len / 2;
  const z1 = IO.z + IO.len / 2;

  // The I/O shield: a stamped steel plate behind the ports
  box(g, palette.brushedAluminum, 0.03, 0.82, IO.len, FRONT - 0.001 + 0.015 + 0.0, 0, IO.z);
  box(g, M.heatsink, 0.012, 0.82, 0.03, FRONT - 0.001, 0, z0);
  box(g, M.heatsink, 0.012, 0.82, 0.03, FRONT - 0.001, 0, z1);

  // Two small buttons: clear CMOS and BIOS flashback
  for (const [dz, y, mat] of [
    [0.1, 0.1, M.buttonGrey],
    [0.1, 0.3, M.buttonRed],
  ] as Array<[number, number, THREE.Material]>) {
    box(g, M.connectorBlack, 0.14, 0.16, 0.16, FRONT + 0.07, y - 0.08, z0 + 0.1 + dz - 0.1);
    cylX(g, mat, 0.045, 0.03, FRONT - 0.005, y, z0 + 0.1 + dz - 0.1, 16);
  }
  sma(g, ctx, z0 + 0.4, 0.2);
  sma(g, ctx, z0 + 0.65, 0.2);
  hdmi(g, ctx, z0 + 1.0, 0.0);
  displayPort(g, ctx, z0 + 1.45, 0.0);
  usbC(g, ctx, z0 + 1.82, 0.0);
  usbA(g, ctx, z0 + 1.82, 0.17, M.usbBlue);
  usbC(g, ctx, z0 + 1.82, 0.34);
  usbA(g, ctx, z0 + 2.17, 0.0, M.usbBlue);
  usbA(g, ctx, z0 + 2.17, 0.17, M.usbBlue);
  usbA(g, ctx, z0 + 2.17, 0.34, M.usbRed);
  lanStack(g, ctx, z0 + 2.63);
  audioJacks(g, ctx, z1 - 0.28);
  return g;
}

/** The firmware chip, soldered, with the empty pads for a spare one next to it */
export function buildBios(M: BoardMaterials, palette: MaterialPalette): THREE.Group {
  const g = new THREE.Group();
  const chip = buildIcPackage(0.3, 0.04, 0.22, 4, 0, 'W25Q256', 'BIOS 32MB', palette);
  chip.position.set(1.85, 0.036, 2.62);
  g.add(chip);
  // Empty footprint of the second chip: bare gold pads
  const pads: Array<[number, number, number]> = [];
  for (let i = 0; i < 4; i++) pads.push([2.0 + i * 0.075, 0.002, 2.5], [2.0 + i * 0.075, 0.002, 2.74]);
  instances(g, new THREE.BoxGeometry(0.03, 0.004, 0.06), palette.goldPin, pads);
  box(g, M.mouthBlack, 0.3, 0.001, 0.14, 2.15, 0.002, 2.62);
  return g;
}

/** The coin cell in its holder with a spring clip over the top */
export function buildCmos(M: BoardMaterials, palette: MaterialPalette): THREE.Group {
  const g = new THREE.Group();
  const cx = 2.65;
  const cz = 2.55;
  cyl(g, M.connectorBlack, 0.27, 0.05, cx, 0, cz, 36);
  const cell = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.24, 0.085, 40), [
    palette.nickelSteel,
    palette.createChipTop('CR2032', '3V  LITHIUM'),
    palette.nickelSteel,
  ]);
  cell.position.set(cx, 0.05 + 0.0425, cz);
  g.add(cell);
  // The steel clip: a post, an arm reaching over the cell and a small hook
  box(g, palette.nickelSteel, 0.03, 0.18, 0.2, cx + 0.28, 0, cz);
  box(g, palette.nickelSteel, 0.2, 0.014, 0.16, cx + 0.19, 0.17, cz);
  box(g, palette.nickelSteel, 0.014, 0.05, 0.12, cx + 0.1, 0.13, cz);
  // The pull tab on the opposite side
  box(g, M.connectorDark, 0.1, 0.06, 0.22, cx - 0.3, 0, cz);
  return g;
}

const P = 0.0635;

type HeaderOpts = {
  cx: number;
  cz: number;
  cols: number;
  rows: number;
  alongX?: boolean;
  mat: THREE.Material;
  shrouded?: boolean;
  skip?: number[];
};

/** A pin header, either bare or inside a plastic shroud with a key notch, with gold pins on a 2.54 mm pitch */
function pinHeader(g: THREE.Group, { palette }: Mats, o: HeaderOpts) {
  const alongX = o.alongX ?? true;
  const L = o.cols * P + 0.04;
  const Wd = o.rows * P + 0.04;
  const w = alongX ? L : Wd;
  const d = alongX ? Wd : L;
  const wall = 0.016;
  const h = 0.11;
  box(g, o.mat, w, 0.025, d, o.cx, 0, o.cz);
  if (o.shrouded) {
    // The four walls, the one facing +Z (or +X) is split by the key notch
    const notch = 0.09;
    if (alongX) {
      box(g, o.mat, w, h, wall, o.cx, 0, o.cz - d / 2 + wall / 2);
      box(g, o.mat, wall, h, d, o.cx - w / 2 + wall / 2, 0, o.cz);
      box(g, o.mat, wall, h, d, o.cx + w / 2 - wall / 2, 0, o.cz);
      const seg = (w - notch) / 2;
      box(g, o.mat, seg, h, wall, o.cx - w / 2 + seg / 2, 0, o.cz + d / 2 - wall / 2);
      box(g, o.mat, seg, h, wall, o.cx + w / 2 - seg / 2, 0, o.cz + d / 2 - wall / 2);
      box(g, o.mat, notch, 0.05, wall, o.cx, 0, o.cz + d / 2 - wall / 2);
    } else {
      box(g, o.mat, wall, h, d, o.cx - w / 2 + wall / 2, 0, o.cz);
      box(g, o.mat, w, h, wall, o.cx, 0, o.cz - d / 2 + wall / 2);
      box(g, o.mat, w, h, wall, o.cx, 0, o.cz + d / 2 - wall / 2);
      const seg = (d - notch) / 2;
      box(g, o.mat, wall, h, seg, o.cx + w / 2 - wall / 2, 0, o.cz - d / 2 + seg / 2);
      box(g, o.mat, wall, h, seg, o.cx + w / 2 - wall / 2, 0, o.cz + d / 2 - seg / 2);
      box(g, o.mat, wall, 0.05, notch, o.cx + w / 2 - wall / 2, 0, o.cz);
    }
  }
  const pins: Array<[number, number, number]> = [];
  let n = 0;
  for (let i = 0; i < o.cols; i++) {
    for (let r = 0; r < o.rows; r++) {
      const idx = n++;
      if (o.skip?.includes(idx)) continue;
      const a = (i - (o.cols - 1) / 2) * P;
      const b = (r - (o.rows - 1) / 2) * P;
      pins.push([o.cx + (alongX ? a : b), 0.062, o.cz + (alongX ? b : a)]);
    }
  }
  instances(g, new THREE.BoxGeometry(0.014, 0.075, 0.014), palette.goldPin, pins);
}

/** The headers along the front edge: front audio, two USB 2.0, one USB 3.2 and the USB-C one */
export function buildHeaders(M: BoardMaterials, palette: MaterialPalette): THREE.Group {
  const g = new THREE.Group();
  const ctx: Mats = { M, palette };
  const black = M.connectorBlack;
  pinHeader(g, ctx, { cx: -3.2, cz: 2.9, cols: 5, rows: 2, mat: black, shrouded: true, skip: [8] });
  pinHeader(g, ctx, { cx: -2.62, cz: 2.9, cols: 5, rows: 2, mat: black, shrouded: true, skip: [8] });
  pinHeader(g, ctx, { cx: -2.05, cz: 2.9, cols: 5, rows: 2, mat: black, shrouded: true, skip: [8] });
  pinHeader(g, ctx, { cx: -1.6, cz: 2.9, cols: 10, rows: 2, mat: M.headerBlue, shrouded: true, skip: [11] });
  pinHeader(g, ctx, { cx: -0.55, cz: 2.9, cols: 10, rows: 2, mat: M.connectorDark, shrouded: true });
  return g;
}

/** The five fan and pump headers along the back edge */
export function buildFanHeaders(M: BoardMaterials, palette: MaterialPalette): THREE.Group {
  const g = new THREE.Group();
  const ctx: Mats = { M, palette };
  for (const x of [0.02, 0.72, 1.42, 2.12, 2.8]) {
    pinHeader(g, ctx, { cx: x, cz: -2.88, cols: 4, rows: 1, mat: M.headerWhite, shrouded: true });
  }
  return g;
}

/** The audio corner: codec, op-amp, gold capacitors and the glowing line that separates it from the noise */
export function buildAudio(M: BoardMaterials, palette: MaterialPalette): THREE.Group {
  const g = new THREE.Group();
  const codec = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.03, 0.22), [
    palette.siliconEpoxy,
    palette.siliconEpoxy,
    palette.createChipTop('NOVA AUDIO', 'HD CODEC'),
    palette.siliconEpoxy,
    palette.siliconEpoxy,
    palette.siliconEpoxy,
  ]);
  codec.position.set(-3.4, 0.015, 1.7);
  g.add(codec);
  const amp = buildIcPackage(0.14, 0.028, 0.1, 4, 0, 'AMP', 'HP', palette);
  amp.position.set(-3.4, 0.032, 2.15);
  g.add(amp);
  const amp2 = buildIcPackage(0.14, 0.028, 0.1, 4, 0, 'OPA', 'DAC', palette);
  amp2.position.set(-3.4, 0.032, 2.4);
  g.add(amp2);

  // Gold electrolytic capacitors in a cluster
  const caps: Array<[number, number]> = [
    [-3.62, 1.55],
    [-3.62, 1.75],
    [-3.62, 1.95],
    [-3.2, 1.55],
    [-3.2, 1.8],
    [-3.6, 2.3],
    [-3.2, 2.2],
  ];
  const capGeo = new THREE.CylinderGeometry(0.06, 0.06, 0.14, 20);
  instances(
    g,
    capGeo,
    M.capGold,
    caps.map(([x, z]) => [x, 0.07, z] as [number, number, number]),
  );
  instances(
    g,
    new THREE.CylinderGeometry(0.052, 0.052, 0.006, 20),
    palette.brassWeight,
    caps.map(([x, z]) => [x, 0.143, z] as [number, number, number]),
  );

  // The lit line that cuts the audio section off from the rest of the board
  box(g, M.glowTeal, 0.016, 0.006, 1.48, -3.02, 0.0, 1.97);
  box(g, M.glowTeal, 0.76, 0.006, 0.016, -3.4, 0.0, 1.23);
  return g;
}

/** Wired network chip and the Wi-Fi card with its two antenna leads */
export function buildNetwork(M: BoardMaterials, palette: MaterialPalette): THREE.Group {
  const g = new THREE.Group();

  // 2.5 Gb Ethernet controller
  const lan = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.03, 0.3), [
    palette.siliconEpoxy,
    palette.siliconEpoxy,
    palette.createChipTop('NOVA 2.5G', 'LAN'),
    palette.siliconEpoxy,
    palette.siliconEpoxy,
    palette.siliconEpoxy,
  ]);
  lan.position.set(-2.45, 0.015, 1.6);
  g.add(lan);

  // The Wi-Fi card lies in an M.2 connector at its right end
  const cx = -2.52;
  const cz = 1.15;
  box(g, M.connectorBlack, 0.16, 0.1, 0.46, -2.12, 0, cz);
  box(g, palette.pcbGreen, 0.76, 0.014, 0.52, cx, 0.09, cz);
  slab(g, palette.nickelSteel, 0.3, 0.035, 0.26, cx + 0.05, 0.104, cz, 0.012, 0.006);
  box(g, palette.siliconEpoxy, 0.13, 0.02, 0.13, cx - 0.22, 0.104, cz - 0.1);
  box(g, palette.siliconEpoxy, 0.1, 0.02, 0.1, cx - 0.2, 0.104, cz + 0.12);
  // Small parts on the card
  const smd: Array<[number, number, number]> = [];
  for (let i = 0; i < 8; i++) smd.push([cx + 0.2 + (i % 4) * 0.05, 0.112, cz - 0.15 + Math.floor(i / 4) * 0.3]);
  instances(g, new THREE.BoxGeometry(0.04, 0.014, 0.022), M.mlccTan, smd);
  // Fixing screw
  cyl(g, palette.nickelSteel, 0.035, 0.03, cx - 0.37, 0.1, cz, 16);
  // Two U.FL sockets on the card edge
  for (const dz of [-0.2, 0.2]) cyl(g, palette.brassWeight, 0.024, 0.026, cx - 0.3, 0.104, cz + dz, 12);

  // Antenna leads: thin coax laid along the left side to the SMA connectors on the rear panel
  const z0 = IO.z - IO.len / 2;
  const lead = (startZ: number, endZ: number, x: number) => {
    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(cx - 0.3, 0.12, startZ),
      new THREE.Vector3(cx - 0.4, 0.1, startZ - 0.12),
      new THREE.Vector3(x, 0.07, startZ - 0.3),
      new THREE.Vector3(x, 0.07, endZ + 0.5),
      new THREE.Vector3(x - 0.1, 0.18, endZ + 0.15),
      new THREE.Vector3(-3.74, 0.2, endZ),
    ]);
    g.add(new THREE.Mesh(new THREE.TubeGeometry(curve, 80, 0.016, 8, false), M.cableBlack));
  };
  lead(cz - 0.2, z0 + 0.4, -3.32);
  lead(cz + 0.2, z0 + 0.65, -3.22);
  return g;
}

/** The small controller chips spread over the board */
export function buildIcs(M: BoardMaterials, palette: MaterialPalette): THREE.Group {
  const g = new THREE.Group();
  const place = (grp: THREE.Group, x: number, y: number, z: number) => {
    grp.position.set(x, y, z);
    g.add(grp);
  };
  place(buildIcPackage(0.4, 0.05, 0.4, 12, 12, 'NCT6798D', 'SUPER I/O', palette), 2.3, 0.04, -2.55);
  place(buildIcPackage(0.22, 0.034, 0.22, 7, 7, 'EC', 'CTRL', palette), 1.7, 0.03, -2.5);
  place(buildIcPackage(0.2, 0.034, 0.2, 6, 6, 'HUB', 'USB 3.2', palette), 2.5, 0.03, -1.0);
  place(buildIcPackage(0.16, 0.03, 0.16, 5, 5, 'CLK', 'GEN', palette), 1.95, 0.028, -1.0);
  place(buildIcPackage(0.18, 0.03, 0.18, 5, 5, 'PCIe5', 'REDRIVER', palette), 1.95, 0.028, -1.55);
  place(buildIcPackage(0.18, 0.03, 0.14, 4, 0, 'TPM', 'SLB9672', palette), 2.9, 0.028, -0.95);

  // Crystal oscillators: silver cans with a pair of pads
  const xtal: Array<[number, number]> = [
    [1.95, -2.1],
    [2.6, -2.05],
    [2.2, -0.55],
  ];
  instances(
    g,
    new THREE.BoxGeometry(0.1, 0.03, 0.07),
    palette.solderSilver,
    xtal.map(([x, z]) => [x, 0.015, z] as [number, number, number]),
  );
  // The module header that goes with the security chip
  pinHeader(g, { M, palette }, { cx: 2.9, cz: -0.5, cols: 6, rows: 2, mat: M.connectorBlack, alongX: false });
  return g;
}

/** Hundreds of tiny surface mounted capacitors and resistors, laid on a grid and kept clear of the big parts */
export function buildSmd(M: BoardMaterials, palette: MaterialPalette): THREE.Group {
  const g = new THREE.Group();
  const rand = seeded(11);

  // Rectangles taken by the larger parts, as [x0, z0, x1, z1]
  const taken: Array<[number, number, number, number]> = [
    [SOCKET.x - 0.7, SOCKET.z - 0.65, SOCKET.x + 0.7, SOCKET.z + 0.65],
    [-2.9, -2.55, 0, -1.4],
    [-2.9, -1.35, -1.9, 0.55],
    [-3.95, -3.1, -2.9, 1.0],
    [-3.95, -3.1, -3.0, 1.0],
    [-0.4, -3.1, 0.2, -2.3],
    [DIMM.xs[0] - 0.15, DIMM.z - DIMM.len / 2 - 0.1, DIMM.xs[3] + 0.15, DIMM.z + DIMM.len / 2 + 0.1],
    [PCIE16.x - PCIE16.len / 2 - 0.15, PCIE16.z - 0.22, PCIE16.x + PCIE16.len / 2 + 0.4, PCIE16.z + 0.22],
    [M2[0].conn - 0.25, M2[0].z - 0.35, M2[0].conn + M2[0].len + 0.2, M2[0].z + 0.35],
    [M2[1].conn - 0.25, M2[1].z - 0.35, M2[1].conn + M2[1].len + 0.2, M2[1].z + 0.35],
    [CHIPSET.x - 0.6, CHIPSET.z - 0.6, CHIPSET.x + 0.6, CHIPSET.z + 0.6],
    [SATA.x - 0.35, SATA.z0 - 0.25, SATA.x + 0.4, SATA.z0 + 2.2],
    [ATX24.x - 0.3, ATX24.z - 0.75, ATX24.x + 0.3, ATX24.z + 0.75],
    [EPS[1].x - 0.4, -3.1, EPS[0].x + 0.4, -2.6],
    [-3.95, 1.0, -2.0, 1.75],
    [-3.95, 1.15, -3.0, 2.65],
    [-3.7, 2.7, 1.5, 3.05],
    [2.1, 2.2, 3.5, 3.05],
    [1.55, 2.4, 2.2, 2.85],
    [1.5, -2.85, 3.1, -0.3],
    [-0.4, 1.35, -0.2, 3.0],
    [2.7, -1.2, 3.1, -0.2],
    [2.9, -2.1, 3.4, -1.9],
  ];
  const holes = HOLES.map(([hx, hz]) => [hx - 0.2, hz - 0.2, hx + 0.2, hz + 0.2] as [number, number, number, number]);
  const free = (x: number, z: number) =>
    ![...taken, ...holes].some(([x0, z0, x1, z1]) => x >= x0 && x <= x1 && z >= z0 && z <= z1);

  const mlcc: Array<[number, number, number, number]> = [];
  const res: Array<[number, number, number, number]> = [];
  const regions: Array<[number, number, number, number, number]> = [
    // x0, z0, x1, z1, count
    [-0.45, -2.4, 0.4, 0.55, 150],
    [1.55, -2.6, 3.0, -1.9, 70],
    [1.55, -1.05, 3.0, 0.3, 90],
    [1.6, 0.3, 3.4, 1.0, 70],
    [-3.0, 1.35, -1.75, 2.1, 60],
    [-1.9, 0.3, -0.3, 0.55, 40],
    [-3.7, 1.25, -3.05, 2.65, 50],
    [0.6, 0.7, 1.7, 1.9, 60],
    [-1.3, 2.4, -0.5, 2.7, 25],
    [-1.9, 1.8, -0.7, 2.0, 25],
  ];
  const step = 0.075;
  for (const [x0, z0, x1, z1, count] of regions) {
    let placed = 0;
    let guard = 0;
    while (placed < count && guard++ < count * 40) {
      const x = x0 + Math.round((rand() * (x1 - x0)) / step) * step;
      const z = z0 + Math.round((rand() * (z1 - z0)) / step) * step;
      if (!free(x, z)) continue;
      const rot = rand() > 0.5 ? 0 : Math.PI / 2;
      (rand() > 0.38 ? mlcc : res).push([x, 0.0, z, rot]);
      placed++;
    }
  }
  // Components stack above y=0 by their own half height
  const lift = (items: Array<[number, number, number, number]>, h: number) =>
    items.map(([x, , z, r]) => [x, h / 2, z, r] as [number, number, number, number]);
  instances(g, new THREE.BoxGeometry(0.056, 0.02, 0.032), palette.solderSilver, lift(mlcc, 0.02));
  instances(g, new THREE.BoxGeometry(0.034, 0.024, 0.03), M.mlccTan, lift(mlcc, 0.024));
  instances(g, new THREE.BoxGeometry(0.05, 0.012, 0.028), palette.solderSilver, lift(res, 0.012));
  instances(g, new THREE.BoxGeometry(0.03, 0.014, 0.03), M.resistorBlack, lift(res, 0.014));

  // A few larger tantalum and ferrite parts add variety
  const bigGeo = new THREE.BoxGeometry(0.11, 0.05, 0.075);
  const big: Array<[number, number, number, number]> = [];
  for (let i = 0; i < 40; i++) {
    const x = -0.4 + rand() * 0.8;
    const z = -2.3 + rand() * 2.8;
    if (free(x, z)) big.push([x, 0.025, z, rand() > 0.5 ? 0 : Math.PI / 2]);
  }
  instances(g, bigGeo, M.capGold, big);
  return g;
}

/** Two digit code display, four status lights and the power and reset buttons on the front edge */
export function buildDebug(M: BoardMaterials, palette: MaterialPalette): THREE.Group {
  const g = new THREE.Group();
  // Status lights
  const leds = [M.ledRed, M.ledAmber, M.ledGreen, M.ledWhite];
  leds.forEach((m, i) => box(g, m, 0.055, 0.02, 0.055, 0.15 + i * 0.1, 0, 2.88));

  // Seven-segment display module with its printed face
  box(g, M.connectorBlack, 0.34, 0.05, 0.18, 0.85, 0, 2.86);
  const face = new THREE.Mesh(new THREE.PlaneGeometry(0.28, 0.12), M.display);
  face.rotation.x = -Math.PI / 2;
  face.position.set(0.85, 0.052, 2.86);
  g.add(face);

  // Buttons
  for (const [x, mat] of [
    [1.35, M.buttonRed],
    [1.62, M.buttonGrey],
  ] as Array<[number, THREE.Material]>) {
    box(g, palette.nickelSteel, 0.14, 0.04, 0.14, x, 0, 2.86);
    cyl(g, mat, 0.045, 0.06, x, 0.04, 2.86, 20);
  }

  // The front panel header, which takes the case buttons and lights, and the addressable RGB header
  const ctx: Mats = { M, palette };
  pinHeader(g, ctx, { cx: 3.35, cz: 2.88, cols: 5, rows: 2, mat: M.connectorBlack });
  pinHeader(g, ctx, { cx: 2.95, cz: 2.93, cols: 3, rows: 1, mat: M.headerWhite, shrouded: true });
  return g;
}
