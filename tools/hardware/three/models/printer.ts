import * as THREE from 'three';
import type { HardwareDeviceMeta } from '../../data/types.js';
import type { MaterialPalette } from '../materials.js';
import {
  buildIcPackage,
  disposeHardwareModel,
  partMeta,
  makeRoundedSlabGeometry,
  registerComponentPart,
  type BuiltComponentPart,
  type BuiltHardwareModel,
} from '../modelTypes.js';
import { buildPaperCassette, buildPrinterCover } from './printerCase.js';

/**
 * Builds an 8-component 3D Laser Printer:
 * top housing & output tray, laser scanner unit (LSU with spinning polygon mirror),
 * toner cartridge, cyan-green OPC photoconductor drum, heated terracotta fuser assembly,
 * feed rollers & stepper motor drivetrain, formatter control PCB, and input paper tray.
 */
export function buildPrinterModel(
  device: HardwareDeviceMeta,
  palette: MaterialPalette,
): BuiltHardwareModel {
  const root = new THREE.Group();

  const parts: BuiltComponentPart[] = [];

  // 1. Top cover with the output tray, the control panel and the front door
  const cover = buildPrinterCover(palette);
  parts.push(registerComponentPart(root, partMeta(device, 'prn-top'), cover.group, { x: 0, y: 0.92, z: 0 }));

  // 2. Laser Scanner Unit (LSU: optical box, spinning hexagonal polygon mirror, laser diode & f-theta lens)
  {
    const g = new THREE.Group();
    const boxBase = new THREE.Mesh(
      makeRoundedSlabGeometry(2.2, 1.15, 0.16, 0.08, 0.02),
      palette.matteBlackPlastic,
    );
    g.add(boxBase);

    // Spinning hexagonal silver polygon mirror on brushless hub
    const polyMirror = new THREE.Mesh(
      new THREE.CylinderGeometry(0.26, 0.26, 0.14, 6),
      palette.nickelSteel,
    );
    polyMirror.position.set(0, 0.16, -0.15);
    g.add(polyMirror);

    const mirrorHub = new THREE.Mesh(
      new THREE.CylinderGeometry(0.11, 0.11, 0.2, 14),
      palette.brassWeight,
    );
    mirrorHub.position.set(0, 0.17, -0.15);
    g.add(mirrorHub);

    // Laser diode barrel aimed at polygon mirror
    const diode = new THREE.Mesh(
      new THREE.CylinderGeometry(0.08, 0.08, 0.34, 14),
      palette.copperCoil,
    );
    diode.rotation.z = Math.PI / 2;
    diode.position.set(-0.78, 0.16, -0.15);
    g.add(diode);

    // Curved f-theta optical focusing lens bar
    const fThetaLens = new THREE.Mesh(
      makeRoundedSlabGeometry(1.65, 0.18, 0.18, 0.06, 0.02),
      palette.opticalAcrylic,
    );
    fThetaLens.position.set(0, 0.16, 0.32);
    fThetaLens.renderOrder = 2;
    g.add(fThetaLens);

    parts.push(registerComponentPart(root, partMeta(device, 'prn-laser'), g, { x: 0, y: 0.42, z: -0.25 }));
  }

  // 3. Toner Cartridge & Magnetic Developer Roller
  {
    const g = new THREE.Group();
    const hopper = new THREE.Mesh(
      makeRoundedSlabGeometry(2.55, 0.72, 0.56, 0.16, 0.03),
      palette.matteBlackPlastic,
    );
    g.add(hopper);

    // Top pull handle
    const handle = new THREE.Mesh(
      makeRoundedSlabGeometry(1.1, 0.14, 0.1, 0.04, 0.01),
      palette.slatePlastic,
    );
    handle.position.set(0, 0.32, 0.16);
    g.add(handle);

    // Magnetic developer roller exposed along back edge
    const devRoller = new THREE.Mesh(
      new THREE.CylinderGeometry(0.13, 0.13, 2.38, 20),
      palette.nickelSteel,
    );
    devRoller.rotation.z = Math.PI / 2;
    devRoller.position.set(0, -0.06, -0.34);
    g.add(devRoller);

    // Side drive gear
    const gear = new THREE.Mesh(
      new THREE.CylinderGeometry(0.22, 0.22, 0.12, 16),
      palette.whitePlastic,
    );
    gear.rotation.z = Math.PI / 2;
    gear.position.set(-1.32, -0.02, -0.1);
    g.add(gear);

    parts.push(registerComponentPart(root, partMeta(device, 'prn-toner'), g, { x: 0, y: 0.08, z: 0.58 }));
  }

  // 4. OPC Photoconductor Drum (gleaming metallic teal/cyan-green cylinder)
  {
    const g = new THREE.Group();
    const drum = new THREE.Mesh(
      new THREE.CylinderGeometry(0.26, 0.26, 2.46, 28),
      palette.opcDrumCyan,
    );
    drum.rotation.z = Math.PI / 2;
    g.add(drum);

    // Helical end drive gears on both ends of the drum
    for (const s of [-1, 1]) {
      const endGear = new THREE.Mesh(
        new THREE.CylinderGeometry(0.28, 0.28, 0.14, 18),
        palette.whitePlastic,
      );
      endGear.rotation.z = Math.PI / 2;
      endGear.position.x = s * 1.28;
      g.add(endGear);
    }

    // Primary Charge Roller (PCR) running parallel on top-back
    const pcr = new THREE.Mesh(
      new THREE.CylinderGeometry(0.085, 0.085, 2.36, 16),
      palette.rubberDark,
    );
    pcr.rotation.z = Math.PI / 2;
    pcr.position.set(0, 0.26, -0.2);
    g.add(pcr);

    parts.push(registerComponentPart(root, partMeta(device, 'prn-drum'), g, { x: 0, y: -0.08, z: -0.05 }));
  }

  // 5. Heated Fuser Assembly (terracotta ceramic heat roller + pressure roller + shroud)
  {
    const g = new THREE.Group();
    const heatRoller = new THREE.Mesh(
      new THREE.CylinderGeometry(0.21, 0.21, 2.44, 24),
      palette.fuserOrange,
    );
    heatRoller.rotation.z = Math.PI / 2;
    heatRoller.position.set(0, 0.12, 0);
    g.add(heatRoller);

    const pressureRoller = new THREE.Mesh(
      new THREE.CylinderGeometry(0.19, 0.19, 2.44, 24),
      palette.rubberDark,
    );
    pressureRoller.rotation.z = Math.PI / 2;
    pressureRoller.position.set(0, -0.24, 0.04);
    g.add(pressureRoller);

    // Protective rear aluminum heat shield shroud
    const shroud = new THREE.Mesh(
      makeRoundedSlabGeometry(2.68, 0.42, 0.68, 0.08, 0.02),
      palette.matteBlackPlastic,
    );
    shroud.position.set(0, 0, -0.26);
    g.add(shroud);

    // Side metal end brackets
    for (const s of [-1, 1]) {
      const brk = new THREE.Mesh(
        new THREE.BoxGeometry(0.12, 0.72, 0.62),
        palette.nickelSteel,
      );
      brk.position.set(s * 1.32, -0.02, -0.04);
      g.add(brk);
    }

    parts.push(registerComponentPart(root, partMeta(device, 'prn-fuser'), g, { x: 0, y: 0.02, z: -1.06 }));
  }

  // 6. Paper Feed Rollers & Stepper Motor Drivetrain (left side)
  {
    const g = new THREE.Group();
    // Cylindrical brushed steel stepper motor
    const motor = new THREE.Mesh(
      new THREE.CylinderGeometry(0.36, 0.36, 0.56, 22),
      palette.brushedAluminum,
    );
    motor.rotation.z = Math.PI / 2;
    motor.position.set(-0.22, 0.15, -0.3);
    g.add(motor);

    // Meshing gear cluster
    const gearSpecs: Array<[number, number, number, THREE.Material]> = [
      [0.12, 0.15, -0.3, palette.brassWeight],
      [0.12, -0.18, 0.02, palette.whitePlastic],
      [0.12, 0.08, 0.38, palette.whitePlastic],
    ];
    for (const [gx, gy, gz, mat] of gearSpecs) {
      const gr = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.24, 0.1, 16), mat);
      gr.rotation.z = Math.PI / 2;
      gr.position.set(gx, gy, gz);
      g.add(gr);
    }

    // Paper feed shaft + rubber pickup rollers
    const shaft = new THREE.Mesh(
      new THREE.CylinderGeometry(0.05, 0.05, 1.3, 14),
      palette.nickelSteel,
    );
    shaft.rotation.z = Math.PI / 2;
    shaft.position.set(0.75, -0.32, 0.55);
    g.add(shaft);

    for (const rx of [0.45, 1.05]) {
      const roller = new THREE.Mesh(
        new THREE.CylinderGeometry(0.16, 0.16, 0.22, 18),
        palette.rubberDark,
      );
      roller.rotation.z = Math.PI / 2;
      roller.position.set(rx, -0.32, 0.55);
      g.add(roller);
    }

    parts.push(registerComponentPart(root, partMeta(device, 'prn-motor'), g, { x: -1.62, y: -0.12, z: 0.05 }));
  }

  // 7. Formatter & Engine Control PCB (right side vertical board)
  {
    const g = new THREE.Group();
    const board = new THREE.Mesh(
      new THREE.BoxGeometry(0.09, 1.45, 2.05),
      palette.pcbGreen,
    );
    g.add(board);

    const soc = buildIcPackage(0.56, 0.1, 0.56, 10, 10, 'ARM SoC', '800MHz', palette);
    soc.rotation.z = -Math.PI / 2;
    soc.position.set(0.08, 0.18, 0.25);
    g.add(soc);

    const dram = buildIcPackage(0.42, 0.08, 0.64, 0, 8, 'DDR3', '256MB', palette);
    dram.rotation.z = -Math.PI / 2;
    dram.position.set(0.08, 0.18, -0.48);
    g.add(dram);

    // Rear USB & Ethernet ports
    for (const pz of [-0.62, -0.22]) {
      const port = new THREE.Mesh(
        new THREE.BoxGeometry(0.22, 0.26, 0.28),
        palette.nickelSteel,
      );
      port.position.set(0.12, -0.45, pz);
      g.add(port);
    }

    parts.push(registerComponentPart(root, partMeta(device, 'prn-pcb'), g, { x: 1.66, y: 0.02, z: -0.05 }));
  }

  // 8. Input paper cassette and the bottom of the printer
  parts.push(registerComponentPart(root, partMeta(device, 'prn-tray'), buildPaperCassette(palette), { x: 0, y: -0.68, z: 0.05 }));

  // The four corners of the cassette lead up to the cover
  const corners: Array<[number, number]> = [[-2.15, -1.3], [2.15, -1.3], [-2.15, 1.35], [2.15, 1.35]];

  return {
    root,
    parts,
    axes: corners.map(([x, z]) => ({ from: 'prn-tray', fromPoint: [x, -0.66, z], to: 'prn-top', toPoint: [x, -0.56, z] })),
    dispose: () => {
      disposeHardwareModel({ root, parts, dispose: () => {} });
      cover.dispose();
    },
  };
}

