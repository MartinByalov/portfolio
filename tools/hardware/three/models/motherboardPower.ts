import * as THREE from 'three';
import type { MaterialPalette } from '../materials.js';
import { makeRoundedSlabGeometry } from '../modelTypes.js';
import { ATX24, EPS, SOCKET } from './motherboardLayout.js';
import { box, cyl, cylX, instances, mover, planarUvs, plateSlab, screw, slab, tagAction } from './motherboardKit.js';
import type { BoardMaterials } from './motherboardMaterials.js';

/** Height of the load plate above the board when it is closed on a processor */
export const FRAME_Y = 0.088;

/** The cover over the rear ports and the corner of the board: gunmetal, with cut lines and a lit logo */
export function buildShroud(M: BoardMaterials, palette: MaterialPalette): THREE.Group {
  const g = new THREE.Group();
  const x0 = -3.75;
  const x1 = -2.95;
  const z0 = -2.82;
  const z1 = 0.95;
  const w = x1 - x0;
  const d = z1 - z0;
  const cx = (x0 + x1) / 2;
  const cz = (z0 + z1) / 2;

  // The top plate, with the printed logo texture on its upper face
  const geo = makeRoundedSlabGeometry(w, d, 0.12, 0.06, 0.02);
  planarUvs(geo, -w / 2, w / 2, -d / 2, d / 2);
  const top = new THREE.Mesh(geo, [M.shroud, M.gunmetal]);
  top.position.set(cx, 0.74, cz);
  g.add(top);

  // Uprights that carry it, behind the line of ports
  slab(g, M.gunmetal, 0.18, 0.68, d, x1 - 0.09, 0.06, cz, 0.04, 0.012);
  for (const z of [z0 + 0.06, z1 - 0.06]) box(g, M.gunmetal, 0.7, 0.68, 0.1, cx - 0.05, 0.06, z);

  // A second, higher block over the back corner where the processor power plugs in
  slab(g, M.gunmetal, 0.5, 0.16, 1.4, x1 - 0.25, 0.8, z0 + 0.8, 0.05, 0.015);
  box(g, M.glowTeal, 0.2, 0.006, 0.9, x1 - 0.25, 0.96, z0 + 0.8);

  // Slanted ribs on the top for the stepped look of gaming boards
  const ribGeo = new THREE.BoxGeometry(0.56, 0.02, 0.05);
  const ribs: Array<[number, number, number, number]> = [];
  for (let i = 0; i < 9; i++) ribs.push([cx - 0.12, 0.81, z0 + 0.3 + i * 0.4, 0]);
  instances(g, ribGeo, M.gunmetal, ribs);

  // Lit edge strip along the rear
  box(g, M.glowTeal, 0.012, 0.012, d - 0.3, x0 + 0.04, 0.76, cz);

  // Screws in the corners
  for (const [sx, sz] of [
    [x0 + 0.09, z0 + 0.1],
    [x0 + 0.09, z1 - 0.1],
  ]) {
    screw(g, palette.nickelSteel, 0.035, sx, 0.8, sz);
  }
  return g;
}

/** The two finned heatsinks over the regulators, joined by a copper heat pipe */
export function buildVrmHeatsinks(M: BoardMaterials, palette: MaterialPalette): THREE.Group {
  const g = new THREE.Group();

  // --- Top block, over the row of power stages above the socket -------------------------------------------
  const ax = -1.5;
  const az = -1.97;
  slab(g, M.heatsink, 2.7, 0.1, 1.06, ax, 0.16, az, 0.05, 0.015);
  // Thermal pad strip under it, over the stages
  box(g, M.thermalPad, 2.5, 0.12, 0.17, ax, 0.04, -2.3);

  const finsA: Array<[number, number, number]> = [];
  for (let i = 0; i < 17; i++) finsA.push([ax - 1.2 + i * 0.15, 0.26 + 0.14, az - 0.02]);
  instances(g, new THREE.BoxGeometry(0.045, 0.28, 0.92), M.heatsink, finsA);
  plateSlab(g, M.plateVrm, M.heatsink, 1.5, 0.045, 0.78, ax - 0.2, 0.54, az - 0.02, 0.04, 0.01);
  // Cut a lit groove into the plate
  box(g, M.glowTeal, 1.1, 0.006, 0.022, ax - 0.2, 0.585, az + 0.3);

  // --- Left block, over the stages on the left of the socket -----------------------------------------------
  const bx = -2.4;
  const bz = -0.4;
  slab(g, M.heatsink, 0.9, 0.1, 1.8, bx, 0.16, bz, 0.05, 0.015);
  box(g, M.thermalPad, 0.17, 0.12, 1.6, -2.65, 0.04, bz);
  const finsB: Array<[number, number, number]> = [];
  for (let i = 0; i < 11; i++) finsB.push([bx, 0.26 + 0.12, bz - 0.78 + i * 0.156]);
  instances(g, new THREE.BoxGeometry(0.76, 0.24, 0.045), M.heatsink, finsB);
  plateSlab(g, M.plateVrm2, M.heatsink, 0.58, 0.045, 1.05, bx, 0.5, bz, 0.04, 0.01, true);

  // Heat pipe between the two blocks, laid in a gentle curve
  const curve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(-2.35, 0.22, -2.2),
    new THREE.Vector3(-2.35, 0.22, -1.6),
    new THREE.Vector3(-2.35, 0.22, -1.1),
    new THREE.Vector3(-2.35, 0.22, -0.3),
    new THREE.Vector3(-2.35, 0.22, 0.2),
  ]);
  const pipe = new THREE.Mesh(new THREE.TubeGeometry(curve, 40, 0.045, 14, false), M.copper);
  g.add(pipe);

  // Corner screws
  for (const [sx, sz] of [
    [-2.76, -2.42],
    [-0.24, -2.42],
    [-2.76, -1.52],
    [-0.24, -1.52],
    [-2.76, -1.18],
    [-2.04, -1.18],
    [-2.76, 0.4],
    [-2.04, 0.4],
  ]) {
    screw(g, palette.nickelSteel, 0.03, sx, 0.26, sz);
  }
  return g;
}

/** Power stages, chokes, capacitors and the PWM chip under the heatsinks */
export function buildVrm(M: BoardMaterials, palette: MaterialPalette): THREE.Group {
  const g = new THREE.Group();

  // Stages: small dark packages. Top row first, then the left column
  const stageGeo = new THREE.BoxGeometry(0.14, 0.04, 0.14);
  const stages: Array<[number, number, number]> = [];
  for (let i = 0; i < 12; i++) stages.push([-2.6 + i * 0.2, 0.02, -2.3]);
  for (let i = 0; i < 8; i++) stages.push([-2.65, 0.02, -1.1 + i * 0.2]);
  instances(g, stageGeo, M.powerStage, stages);
  // A bright mark for pin 1 on every package
  const markGeo = new THREE.BoxGeometry(0.02, 0.004, 0.02);
  instances(
    g,
    markGeo,
    palette.solderSilver,
    stages.map(([x, y, z]) => [x - 0.05, y + 0.022, z - 0.05] as [number, number, number]),
  );

  // Chokes: moulded blocks with a groove across the top
  const chokeGeo = makeRoundedSlabGeometry(0.19, 0.19, 0.12, 0.03, 0.012);
  const chokes: Array<[number, number, number]> = [];
  for (let i = 0; i < 12; i++) chokes.push([-2.6 + i * 0.2, 0.06, -1.95]);
  for (let i = 0; i < 8; i++) chokes.push([-2.35, 0.06, -1.1 + i * 0.2]);
  instances(g, chokeGeo, M.choke, chokes);
  const grooveGeo = new THREE.BoxGeometry(0.17, 0.004, 0.022);
  instances(
    g,
    grooveGeo,
    M.mouthBlack,
    chokes.map(([x, y, z]) => [x, y + 0.062, z] as [number, number, number]),
  );

  // Polymer capacitors: a dark can with a bright top
  const capGeo = new THREE.CylinderGeometry(0.052, 0.052, 0.13, 20);
  const capTopGeo = new THREE.CylinderGeometry(0.046, 0.046, 0.006, 20);
  const caps: Array<[number, number, number]> = [];
  for (let i = 0; i < 9; i++) caps.push([-2.55 + i * 0.25, 0.065, -1.62]);
  for (let i = 0; i < 6; i++) caps.push([-2.1, 0.065, -0.95 + i * 0.25]);
  instances(g, capGeo, M.capBody, caps);
  instances(
    g,
    capTopGeo,
    M.capGold,
    caps.map(([x, y, z]) => [x, y + 0.066, z] as [number, number, number]),
  );

  // PWM controller, the brain that tells the stages when to switch
  const pwm = new THREE.Mesh(
    new THREE.BoxGeometry(0.22, 0.03, 0.22),
    [
      palette.siliconEpoxy,
      palette.siliconEpoxy,
      palette.createChipTop('PWM', '16-PH'),
      palette.siliconEpoxy,
      palette.siliconEpoxy,
      palette.siliconEpoxy,
    ],
  );
  pwm.position.set(-0.05, 0.015, -1.55);
  g.add(pwm);

  // The two 8-pin plugs that bring 12 volts from the supply to the regulators
  for (const e of EPS) powerPlug(g, M, palette, e.x, e.z, 4, true, 0.45);

  // Big filter capacitors near the processor power plugs
  for (const x of [-0.2, 0.05]) cyl(g, M.capBody, 0.09, 0.28, x, 0, -2.5, 24);
  for (const x of [-0.2, 0.05]) cyl(g, M.capGold, 0.082, 0.006, x, 0.28, -2.5, 24);
  return g;
}

/** The processor socket: plastic body, a field of gold contacts, a steel load plate on a hinge and its lever */
export function buildSocket(M: BoardMaterials, palette: MaterialPalette): THREE.Group {
  const g = new THREE.Group();
  const { x, z } = SOCKET;
  const steel = palette.nickelSteel;

  slab(g, M.socketBody, 1.16, 0.04, 1.02, x, 0, z, 0.03, 0.01);

  // Contacts on a regular grid with a hole in the middle, as on the real socket
  const pitch = 0.02;
  const cols = 44;
  const rows = 37;
  const pins: Array<[number, number, number]> = [];
  for (let i = 0; i < cols; i++) {
    for (let j = 0; j < rows; j++) {
      const px = x + (i - (cols - 1) / 2) * pitch;
      const pz = z + (j - (rows - 1) / 2) * pitch;
      const inCentre = Math.abs(px - x) < 0.1 && Math.abs(pz - z) < 0.09;
      const inNotch = Math.abs(px - x) < 0.05 && pz - z > 0.31;
      if (inCentre || inNotch) continue;
      pins.push([px, 0.049, pz]);
    }
  }
  instances(g, new THREE.BoxGeometry(0.013, 0.018, 0.013), palette.goldPin, pins);
  box(g, M.mouthBlack, 0.92, 0.002, 0.78, x, 0.04, z);

  const od = 1.02;
  const ow = 1.16;
  const iw = 0.9;
  const id = 0.8;
  const t = (ow - iw) / 2;
  const t2 = (od - id) / 2;

  // The load plate turns on a hinge along its back edge. Its parts are measured from that edge
  const hingeZ = z - od / 2;
  const plate = mover(g, 'plate', x, FRAME_Y, hingeZ);
  box(plate, steel, ow, 0.022, t2, 0, 0, t2 / 2);
  box(plate, steel, ow, 0.022, t2, 0, 0, od - t2 / 2);
  box(plate, steel, t, 0.022, id, -ow / 2 + t / 2, 0, od / 2);
  box(plate, steel, t, 0.022, id, ow / 2 - t / 2, 0, od / 2);
  // A raised lip round the window gives the plate its stiffness
  box(plate, steel, iw + 0.04, 0.018, 0.012, 0, 0.022, t2);
  box(plate, steel, iw + 0.04, 0.018, 0.012, 0, 0.022, od - t2);
  // The tongue at the front, under which the lever hooks
  box(plate, steel, 0.3, 0.014, 0.07, 0.3, 0.0, od + 0.03);
  tagAction(plate, 'cpu');

  // Hinge blocks at the back
  for (const hx of [x - 0.36, x + 0.36]) {
    box(g, steel, 0.1, 0.05, 0.05, hx, 0.04, hingeZ - 0.02);
    cylX(g, steel, 0.014, 0.12, hx, 0.085, hingeZ - 0.045, 10);
  }

  // The lever: a bent steel rod that turns about its arm on the right
  const rodZ = z + od / 2 + 0.04;
  const lever = mover(g, 'lever', x + 0.41, 0.1, rodZ - 0.17);
  const arm = new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.014, 0.34, 10), steel);
  arm.rotation.x = Math.PI / 2;
  lever.add(arm);
  cylX(lever, steel, 0.014, 0.82, -0.41, 0, 0.17, 10);
  const handle = new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.014, 0.3, 10), steel);
  handle.position.set(-0.82, 0.15, 0.17);
  lever.add(handle);
  cylX(lever, steel, 0.02, 0.1, -0.82, 0.3, 0.17, 10);
  tagAction(lever, 'cpu');
  // The catch the lever tucks under
  box(g, steel, 0.08, 0.06, 0.05, x + 0.46, 0.06, rodZ - 0.02);

  // The four corner screws of the retention bracket
  for (const [sx, sz] of [
    [x - 0.66, z - 0.56],
    [x + 0.66, z - 0.56],
    [x - 0.66, z + 0.56],
    [x + 0.66, z + 0.56],
  ]) {
    screw(g, steel, 0.04, sx, 0.0, sz);
  }
  return g;
}

/** A shrouded power plug: a block with square holes on top and a latch step on one side */
function powerPlug(
  g: THREE.Group,
  M: BoardMaterials,
  palette: MaterialPalette,
  cx: number,
  cz: number,
  cols: number,
  alongX: boolean,
  height: number,
) {
  const pitch = 0.105;
  const L = cols * pitch + 0.04;
  const Wd = 2 * pitch + 0.04;
  const w = alongX ? L : Wd;
  const d = alongX ? Wd : L;
  box(g, M.connectorBlack, w, height, d, cx, 0, cz);
  // Latch ridge on one long side
  if (alongX) box(g, M.connectorDark, L * 0.5, height * 0.55, 0.035, cx, height * 0.2, cz + Wd / 2 + 0.017);
  else box(g, M.connectorDark, 0.035, height * 0.55, L * 0.5, cx + Wd / 2 + 0.017, height * 0.2, cz);

  const holes: Array<[number, number, number]> = [];
  const pins: Array<[number, number, number]> = [];
  for (let i = 0; i < cols; i++) {
    for (let r = 0; r < 2; r++) {
      const a = (i - (cols - 1) / 2) * pitch;
      const b = (r - 0.5) * pitch;
      const px = cx + (alongX ? a : b);
      const pz = cz + (alongX ? b : a);
      holes.push([px, height + 0.001, pz]);
      pins.push([px, height - 0.04, pz]);
    }
  }
  instances(g, new THREE.BoxGeometry(0.07, 0.003, 0.07), M.mouthBlack, holes);
  instances(g, new THREE.BoxGeometry(0.026, 0.045, 0.026), palette.goldPin, pins);
}

/** The 24-pin main plug, with its pins and latch */
export function buildPowerConnectors(M: BoardMaterials, palette: MaterialPalette): THREE.Group {
  const g = new THREE.Group();
  powerPlug(g, M, palette, ATX24.x, ATX24.z, 12, false, 0.5);
  return g;
}
