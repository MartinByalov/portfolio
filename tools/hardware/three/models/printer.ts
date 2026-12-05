import * as THREE from 'three';
import type { HardwareDeviceMeta } from '../../data/types.js';
import type { MaterialPalette } from '../materials.js';
import {
  buildIcPackage,
  buildSmdCapacitor,
  disposeHardwareModel,
  partMeta,
  registerComponentPart,
  type AssemblyAxis,
  type BuiltComponentPart,
  type BuiltHardwareModel,
} from '../modelTypes.js';
import { buildBase, buildBody, buildOutputTray, buildRearTray, buildScannerUnit } from './printerCase.js';
import { makeKit, makePrinterMaterials, type Kit } from './printerKit.js';
import {
  buildBelt,
  buildCarriageMotor,
  buildEncoderStrip,
  buildFeedRollers,
  buildInkTanks,
  buildInkTubes,
  buildMaintenanceStation,
  buildPickupRoller,
  buildPrinthead,
  buildWastePad,
} from './printerMechanics.js';
import { printerBehaviour } from './printerWork.js';

/** Places a finished component, such as a chip, inside a part */
function mount(kit: Kit, piece: THREE.Group, x: number, y: number, z: number) {
  piece.position.set(x - kit.centre[0], y - kit.centre[1], z - kit.centre[2]);
  kit.group.add(piece);
}

/** The small board under the control panel: a button switch under every key and the cable to the mainboard */
function buildPanelBoard(palette: MaterialPalette): Kit {
  const kit = makeKit([-1.56, 0.43, 1.31]);
  const { box, rod, slab } = kit;
  slab(1.42, 0.44, 0.035, 0.05, palette.pcbGreen, -1.56, 0.41, 1.31);
  for (const [x, z] of [[-2.18, 1.23], [-2.18, 1.44], [-1.98, 1.44], [-1.08, 1.2], [-1.08, 1.42], [-0.92, 1.2], [-0.92, 1.42]] as const) {
    box(0.1, 0.035, 0.1, palette.nickelSteel, x, 0.445, z);
    rod(0.028, 0.025, 'y', palette.matteBlackPlastic, x, 0.47, z);
  }
  mount(kit, buildIcPackage(0.22, 0.05, 0.22, 7, 7, 'KEY', 'MCU', palette), -1.82, 0.455, 1.31);
  box(0.5, 0.05, 0.07, palette.whitePlastic, -1.46, 0.45, 1.18);
  box(0.16, 0.012, 0.34, palette.whitePlastic, -1.46, 0.435, 0.98);
  return kit;
}

/** The main board with the processor, the memory and the connectors of the mechanism */
function buildMainboard(palette: MaterialPalette): Kit {
  const kit = makeKit([-0.2, -0.84, -0.72]);
  const { box, rod, slab } = kit;
  slab(1.74, 1.16, 0.05, 0.06, palette.pcbGreen, -0.2, -0.85, -0.72);
  mount(kit, buildIcPackage(0.44, 0.08, 0.44, 12, 12, 'SoC', 'PRINT', palette), -0.3, -0.775, -0.72);
  mount(kit, buildIcPackage(0.36, 0.07, 0.24, 10, 0, 'RAM', '128 MB', palette), 0.22, -0.78, -0.92);
  mount(kit, buildIcPackage(0.26, 0.07, 0.2, 4, 0, 'FLASH', '', palette), 0.22, -0.78, -0.5);
  mount(kit, buildIcPackage(0.24, 0.07, 0.24, 6, 6, 'DRV', '', palette), -0.82, -0.78, -0.96);
  for (let i = 0; i < 6; i++) mount(kit, buildSmdCapacitor(0.11, 0.05, 0.065, palette), -0.7 + i * 0.15, -0.8, -0.34);
  for (const x of [-0.92, -0.76]) rod(0.062, 0.12, 'y', palette.brushedAluminum, x, -0.77, -0.45);
  for (const x of [-0.78, -0.36, 0.06, 0.46]) box(0.28, 0.075, 0.09, palette.whitePlastic, x, -0.79, -1.22);
  box(0.09, 0.075, 0.4, palette.whitePlastic, 0.58, -0.79, -0.55);
  box(0.4, 0.06, 0.07, palette.whitePlastic, 0.1, -0.795, -0.2);
  return kit;
}

/** The power supply in its perforated metal box */
function buildPowerSupply(palette: MaterialPalette): Kit {
  const kit = makeKit([-1.76, -0.68, -1.12]);
  const { box, slab } = kit;
  slab(0.74, 0.82, 0.44, 0.04, palette.brushedAluminum, -1.76, -0.69, -1.12);
  for (let i = 0; i < 4; i++) {
    for (let j = 0; j < 6; j++) box(0.075, 0.008, 0.045, palette.matteBlackPlastic, -1.99 + i * 0.15, -0.468, -1.43 + j * 0.095);
  }
  for (let i = 0; i < 5; i++) box(0.055, 0.2, 0.008, palette.matteBlackPlastic, -1.98 + i * 0.11, -0.67, -0.706);
  box(0.24, 0.006, 0.18, palette.psuSafetyYellow, -1.58, -0.466, -0.83);
  // The socket of the power cable
  box(0.3, 0.2, 0.05, palette.matteBlackPlastic, -1.76, -0.7, -1.545);
  for (const x of [-1.84, -1.68]) box(0.04, 0.07, 0.02, palette.nickelSteel, x, -0.7, -1.575);
  box(0.12, 0.08, 0.16, palette.whitePlastic, -1.36, -0.76, -0.95);
  return kit;
}

/** The small board with the USB socket and the wireless module */
function buildWifiBoard(palette: MaterialPalette): Kit {
  const kit = makeKit([1.65, -0.76, -1.27]);
  const { box, slab } = kit;
  slab(0.7, 0.5, 0.045, 0.04, palette.pcbDark, 1.65, -0.78, -1.27);
  slab(0.28, 0.24, 0.07, 0.03, palette.nickelSteel, 1.5, -0.725, -1.18);
  // The antenna drawn on the board
  for (let i = 0; i < 5; i++) {
    box(0.03, 0.008, 0.15, palette.goldPin, 1.74 + i * 0.055, -0.754, -1.1);
    if (i < 4) box(0.055, 0.008, 0.03, palette.goldPin, 1.767 + i * 0.055, -0.754, i % 2 === 0 ? -1.04 : -1.16);
  }
  slab(0.24, 0.24, 0.19, 0.03, palette.nickelSteel, 1.82, -0.66, -1.42);
  box(0.15, 0.11, 0.012, palette.matteBlackPlastic, 1.82, -0.66, -1.545);
  box(0.26, 0.07, 0.08, palette.whitePlastic, 1.46, -0.72, -1.43);
  return kit;
}

/**
 * Builds a multifunction ink tank printer in 19 parts: scanner unit, control panel board, ink tanks and tubes,
 * printhead, belt, motor and encoder strip, mainboard, power supply, rollers, waste ink pad, maintenance
 * station, base, USB and Wi-Fi board, the two paper trays and the middle housing.
 */
export function buildPrinterModel(
  device: HardwareDeviceMeta,
  palette: MaterialPalette,
): BuiltHardwareModel {
  const root = new THREE.Group();
  const parts: BuiltComponentPart[] = [];
  const materials = makePrinterMaterials(palette);

  const scanner = buildScannerUnit(palette, materials);
  const kits: Array<[string, Kit]> = [
    ['prn-scanner', scanner],
    ['prn-panel', buildPanelBoard(palette)],
    ['prn-tank', buildInkTanks(palette, materials)],
    ['prn-tubes', buildInkTubes(palette, materials)],
    ['prn-head', buildPrinthead(palette, materials)],
    ['prn-belt', buildBelt(palette)],
    ['prn-motor', buildCarriageMotor(palette)],
    ['prn-encoder', buildEncoderStrip(palette, materials)],
    ['prn-pcb', buildMainboard(palette)],
    ['prn-psu', buildPowerSupply(palette)],
    ['prn-feed', buildFeedRollers(palette)],
    ['prn-pickup', buildPickupRoller(palette)],
    ['prn-waste', buildWastePad(palette, materials)],
    ['prn-maint', buildMaintenanceStation(palette, materials)],
    ['prn-base', buildBase(palette, materials)],
    ['prn-wifi', buildWifiBoard(palette)],
    ['prn-rear', buildRearTray(palette, materials)],
    ['prn-out', buildOutputTray(palette, materials)],
    ['prn-body', buildBody(palette, materials)],
  ];
  for (const [id, { group, centre: [x, y, z] }] of kits) {
    parts.push(registerComponentPart(root, partMeta(device, id), group, { x, y, z }));
  }

  // The housing closes over the corners of the base, the scanner over the housing, and every
  // piece of the mechanism has its place straight above the base
  const stack = (from: string, to: string, y: number, spots: Array<[number, number]>): AssemblyAxis[] =>
    spots.map(([x, z]) => ({ from, fromPoint: [x, y, z], to, toPoint: [x, y, z] }));
  const corners: Array<[number, number]> = [[-2.3, -1.6], [2.3, -1.6], [-2.3, 1.6]];
  const onBase = ['prn-pcb', 'prn-psu', 'prn-feed', 'prn-pickup', 'prn-waste', 'prn-maint', 'prn-wifi', 'prn-motor', 'prn-head', 'prn-belt'];
  const axes: AssemblyAxis[] = [
    ...stack('prn-base', 'prn-body', -0.55, corners),
    ...stack('prn-body', 'prn-scanner', 0.38, corners),
    ...parts.filter(part => onBase.includes(part.id)).map(({ id, basePosition: { x, y, z } }) => ({
      from: 'prn-base',
      fromPoint: [x, -0.92, z] as [number, number, number],
      to: id,
      toPoint: [x, y, z] as [number, number, number],
    })),
  ];

  return {
    root,
    parts,
    axes,
    behaviour: printerBehaviour(parts, scanner.target, materials),
    dispose: () => {
      disposeHardwareModel({ root, parts, dispose: () => {} });
      materials.dispose();
    },
  };
}
