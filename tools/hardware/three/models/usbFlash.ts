import * as THREE from 'three';
import type { HardwareDeviceMeta } from '../../data/types.js';
import { createTravel, makeControl, meshesOf, type Behaviour } from '../behaviour.js';
import { createCanvas } from '../canvas.js';
import type { MaterialPalette } from '../materials.js';
import {
  buildIcPackage,
  buildSmdCapacitor,
  disposeHardwareModel,
  partMeta,
  makeRoundedSlabGeometry,
  registerComponentPart,
  type BuiltComponentPart,
  type BuiltHardwareModel,
} from '../modelTypes.js';

/** The cap comes off the plug and is put aside, and goes back the same way */
function capBehaviour(slider: THREE.Group): Behaviour {
  const open = createTravel(5);
  let closedShare = 0;
  const control = makeControl({
    label: () => open.goal
      ? { bg: 'Затвори капачката', en: 'Put the cap on' }
      : { bg: 'Отвори капачката', en: 'Take the cap off' },
    lit: meshesOf(slider),
    up: done => { if (done) open.goal = open.goal ? 0 : 1; },
  });
  return {
    targets: [],
    // In the exploded view the cap is already away from the plug
    find: hit => (closedShare > 0.5 && hit.object.userData.componentId === 'usb-cap' ? control : null),
    update(dt, closed) {
      closedShare = closed;
      const moving = open.step(dt);
      const off = Math.min(1, open.value / 0.6);
      const aside = Math.max(0, (open.value - 0.6) / 0.4);
      slider.position.set(-1.55 * off * closed, -0.3 * aside * closed, 1.3 * aside * closed);
      slider.rotation.y = 0.35 * aside * closed;
      return moving;
    },
  };
}

// The white print on the top of the casing
function makeLabelTexture(): THREE.CanvasTexture {
  const { canvas, context } = createCanvas(512, 128);
  context.fillStyle = '#e8edf5';
  context.textBaseline = 'middle';
  context.font = '700 64px sans-serif';
  context.fillText('128 GB', 24, 66);
  context.font = '600 36px sans-serif';
  context.textAlign = 'right';
  context.fillText('USB 2.0', 488, 68);
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 8;
  return texture;
}

/**
 * Builds the 13-component 3D USB Flash Drive inspired directly by the two reference diagrams:
 * aluminum casing with a cap over the plug, nickel USB Type-A shield with locking cutouts,
 * white inner pin carrier, 4 gold-plated strips, TVS diodes, LDO regulator, MLCC cluster,
 * 12MHz quartz crystal, QFP controller SoC, TSOP NAND Flash die, activity LED, and FR-4 green PCB.
 */
export function buildUsbFlashModel(
  device: HardwareDeviceMeta,
  palette: MaterialPalette,
): BuiltHardwareModel {
  const root = new THREE.Group();

  const parts: BuiltComponentPart[] = [];

  // The casing and the cap share one cross-section. Local X runs along the drive, the plug is at -X.
  const labelTexture = makeLabelTexture();
  const width = 1.8; // along Z
  const height = 0.82; // along Y
  const wall = 0.09;
  const corner = 0.26;
  const hollow = { w: width - wall * 2, h: height - wall * 2, r: 0.16 };
  // Adds solid or hollow profiles to a group, extruded along X from x0 to x1
  const profiles = (g: THREE.Group) => {

    const outline = (path: THREE.Path, w: number, h: number, r: number) => {
      path.moveTo(-w / 2 + r, -h / 2);
      path.lineTo(w / 2 - r, -h / 2);
      path.quadraticCurveTo(w / 2, -h / 2, w / 2, -h / 2 + r);
      path.lineTo(w / 2, h / 2 - r);
      path.quadraticCurveTo(w / 2, h / 2, w / 2 - r, h / 2);
      path.lineTo(-w / 2 + r, h / 2);
      path.quadraticCurveTo(-w / 2, h / 2, -w / 2, h / 2 - r);
      path.lineTo(-w / 2, -h / 2 + r);
      path.quadraticCurveTo(-w / 2, -h / 2, -w / 2 + r, -h / 2);
    };
    return (
      x0: number,
      x1: number,
      material: THREE.Material,
      hole: { w: number; h: number; r: number } | null,
      bevel = 0,
    ) => {
      const shape = new THREE.Shape();
      outline(shape, width - bevel * 2, height - bevel * 2, corner - bevel);
      if (hole) {
        const path = new THREE.Path();
        outline(path, hole.w, hole.h, hole.r);
        shape.holes.push(path);
      }
      const geometry = new THREE.ExtrudeGeometry(shape, {
        depth: x1 - x0 - bevel * 2,
        bevelEnabled: bevel > 0,
        bevelSize: bevel,
        bevelThickness: bevel,
        bevelSegments: 4,
        curveSegments: 14,
      });
      geometry.rotateY(Math.PI / 2);
      geometry.translate(x0 + bevel, 0, 0);
      const mesh = new THREE.Mesh(geometry, material);
      g.add(mesh);
    };
  };
  // A silver line along both sides
  const inlays = (g: THREE.Group, from: number, to: number) => {
    for (const side of [-1, 1]) {
      const inlay = new THREE.Mesh(new THREE.BoxGeometry(to - from, 0.07, 0.02), palette.nickelSteel);
      inlay.position.set((from + to) / 2, 0, side * (width / 2));
      g.add(inlay);
    }
  };

  // 1. Outer casing: an anodized aluminium body with a plug collar, a rounded end and a lanyard loop
  {
    const g = new THREE.Group();
    const section = profiles(g);
    section(-2.37, -2.23, palette.anodizedShell, { w: 1.3, h: 0.54, r: 0.04 }); // collar around the plug
    section(-2.23, 2.1, palette.anodizedShell, hollow); // body
    section(2.1, 2.14, palette.nickelSteel, hollow); // seam ring
    section(2.14, 2.36, palette.anodizedShell, null, 0.1); // rounded end

    const loop = new THREE.TorusGeometry(0.19, 0.045, 12, 32, Math.PI);
    loop.rotateX(Math.PI / 2);
    loop.rotateY(Math.PI / 2);
    const eyelet = new THREE.Mesh(loop, palette.nickelSteel);
    eyelet.position.set(2.35, 0, 0);
    g.add(eyelet);

    // The small window that the activity light shines through
    const lens = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.016, 0.2), palette.tintedCap);
    lens.position.set(1.63, height / 2, 0.02);
    g.add(lens);

    // Silver inlays along both sides and the printed capacity on top
    inlays(g, -2.01, 1.9);
    const label = new THREE.Mesh(
      new THREE.PlaneGeometry(2.4, 0.6),
      new THREE.MeshStandardMaterial({ map: labelTexture, transparent: true, depthWrite: false, roughness: 0.5 }),
    );
    label.rotation.x = -Math.PI / 2;
    label.position.set(-0.5, height / 2 + 0.004, 0);
    g.add(label);

    parts.push(registerComponentPart(root, partMeta(device, 'usb-shell'), g, { x: 1.32, y: 0.1, z: 0 }));
  }

  // 2. The cap that slides over the plug: open towards the casing, with a rounded closed end. Its pieces
  //    are in a group of their own, which comes off the plug when the cap is opened.
  const capSlider = new THREE.Group();
  {
    const g = capSlider;
    const section = profiles(g);
    section(-0.8, -0.62, palette.anodizedShell, null, 0.08);
    section(-0.62, 0.76, palette.anodizedShell, { w: 1.34, h: 0.58, r: 0.08 });
    section(0.76, 0.8, palette.nickelSteel, { w: 1.34, h: 0.58, r: 0.08 });
    inlays(g, -0.6, 0.74);
    const cap = new THREE.Group();
    cap.add(capSlider);
    parts.push(registerComponentPart(root, partMeta(device, 'usb-cap'), cap, { x: -1.85, y: 0.1, z: 0 }));
  }

  // 3. USB Type-A Metal Connector Shield (hollow nickel-plated steel box with dual square locking holes)
  {
    const g = new THREE.Group();
    const len = 1.42;
    const wid = 1.24;
    const hgt = 0.48;
    const wall = 0.048;

    // Top plate built with two rectangular locking windows!
    const topShape = new THREE.Shape();
    topShape.moveTo(-len / 2, -wid / 2);
    topShape.lineTo(len / 2, -wid / 2);
    topShape.lineTo(len / 2, wid / 2);
    topShape.lineTo(-len / 2, wid / 2);
    topShape.closePath();

    for (const wz of [-0.28, 0.28]) {
      const win = new THREE.Path();
      win.moveTo(-0.14, wz - 0.12);
      win.lineTo(0.14, wz - 0.12);
      win.lineTo(0.14, wz + 0.12);
      win.lineTo(-0.14, wz + 0.12);
      win.closePath();
      topShape.holes.push(win);
    }

    const plateGeo = new THREE.ExtrudeGeometry(topShape, {
      depth: wall,
      bevelEnabled: true,
      bevelThickness: 0.008,
      bevelSize: 0.008,
      bevelSegments: 2,
    });
    plateGeo.rotateX(Math.PI / 2);
    plateGeo.center();

    const topPlate = new THREE.Mesh(plateGeo, palette.nickelSteel);
    topPlate.position.y = hgt / 2 - wall / 2;
    g.add(topPlate);

    const botPlate = new THREE.Mesh(plateGeo, palette.nickelSteel);
    botPlate.position.y = -hgt / 2 + wall / 2;
    g.add(botPlate);

    const sideGeo = new THREE.BoxGeometry(len, hgt - wall * 1.4, wall);
    for (const s of [-1, 1]) {
      const side = new THREE.Mesh(sideGeo, palette.nickelSteel);
      side.position.z = s * (wid / 2 - wall / 2);
      g.add(side);
    }

    // Rear crimp flanges that solder to PCB ground pads
    for (const s of [-1, 1]) {
      const flange = new THREE.Mesh(
        new THREE.BoxGeometry(0.18, 0.14, 0.08),
        palette.nickelSteel,
      );
      flange.position.set(len / 2 + 0.06, -hgt * 0.26, s * (wid / 2 - 0.04));
      g.add(flange);
    }

    parts.push(registerComponentPart(root, partMeta(device, 'usb-shield'), g, { x: -1.65, y: 0.06, z: 0 }));
  }

  // 4. Inner Plastic Pin Holder (white precision-molded insulator block)
  {
    const g = new THREE.Group();
    const tongue = new THREE.Mesh(
      makeRoundedSlabGeometry(1.12, 1.06, 0.16, 0.06, 0.015),
      palette.whitePlastic,
    );
    tongue.position.set(-0.08, -0.05, 0);
    g.add(tongue);

    // Molded back wall collar with alignment keys
    const backCollar = new THREE.Mesh(
      makeRoundedSlabGeometry(0.24, 1.16, 0.4, 0.06, 0.02),
      palette.whitePlastic,
    );
    backCollar.position.set(0.52, 0.02, 0);
    g.add(backCollar);

    // Rib dividers between the 4 gold strips
    for (const z of [-0.36, -0.12, 0.12, 0.36]) {
      const rib = new THREE.Mesh(
        new THREE.BoxGeometry(0.95, 0.04, 0.03),
        palette.whitePlastic,
      );
      rib.position.set(-0.08, 0.04, z);
      g.add(rib);
    }

    parts.push(registerComponentPart(root, partMeta(device, 'usb-holder'), g, { x: -1.55, y: 0.04, z: 0 }));
  }

  // 5. Four Gold-Plated Contact Pins (VBUS, D-, D+, GND)
  {
    const g = new THREE.Group();
    const pinZPositions = [-0.35, -0.115, 0.115, 0.35];
    pinZPositions.forEach((pz, i) => {
      const isPowerPin = i === 0 || i === 3;
      const stripLen = isPowerPin ? 1.06 : 0.94;
      const strip = new THREE.Mesh(
        new THREE.BoxGeometry(stripLen, 0.032, 0.145),
        palette.goldPin,
      );
      strip.position.set(isPowerPin ? -0.04 : 0.02, 0.04, pz);
      g.add(strip);

      // Rear bent solder heel landing onto PCB pads
      const heel = new THREE.Mesh(
        new THREE.BoxGeometry(0.26, 0.03, 0.11),
        palette.solderSilver,
      );
      heel.position.set(0.56, 0.0, pz);
      heel.rotation.z = -0.22;
      g.add(heel);
    });

    parts.push(registerComponentPart(root, partMeta(device, 'usb-pins'), g, { x: -1.45, y: 0.06, z: 0 }));
  }

  // 6. TVS ESD Protection Diodes (pair of tiny black SOT-23/DFN surge arrestors near USB entry)
  {
    const g = new THREE.Group();
    for (const dz of [-0.26, 0.26]) {
      const diode = buildIcPackage(0.24, 0.1, 0.18, 2, 0, 'TVS', '', palette);
      diode.position.set(0, 0, dz);
      g.add(diode);
    }
    parts.push(registerComponentPart(root, partMeta(device, 'usb-tvs'), g, { x: -0.62, y: 0.08, z: 0.16 }));
  }

  // 7. LDO Voltage Regulator (SOT-23-5 / SOIC-8 chip stepping 5V -> 3.3V/1.2V)
  {
    const g = buildIcPackage(0.44, 0.13, 0.34, 4, 0, 'LDO', '3.3V', palette);
    parts.push(registerComponentPart(root, partMeta(device, 'usb-ldo'), g, { x: -0.35, y: 0.09, z: -0.24 }));
  }

  // 8. MLCC Ceramic Capacitors (cluster of tan ceramic decoupling caps with silver end-caps)
  {
    const g = new THREE.Group();
    const positions: Array<[number, number, number]> = [
      [-0.22, 0, 0.18],
      [-0.04, 0, 0.28],
      [0.14, 0, 0.18],
      [0.72, 0, 0.44],
      [0.88, 0, 0.44],
      [-0.1, 0, -0.42],
    ];
    for (const [cx, cy, cz] of positions) {
      const cap = buildSmdCapacitor(0.18, 0.085, 0.1, palette);
      cap.position.set(cx, cy, cz);
      g.add(cap);
    }
    parts.push(registerComponentPart(root, partMeta(device, 'usb-mlcc'), g, { x: -0.05, y: 0.07, z: 0.08 }));
  }

  // 9. 12MHz Quartz Crystal Oscillator (brushed metallic rounded-oval can on baseplate)
  {
    const g = new THREE.Group();
    const base = new THREE.Mesh(
      makeRoundedSlabGeometry(0.56, 0.28, 0.04, 0.11, 0.008),
      palette.solderSilver,
    );
    base.position.y = -0.04;
    g.add(base);

    const can = new THREE.Mesh(
      makeRoundedSlabGeometry(0.46, 0.21, 0.13, 0.09, 0.025),
      palette.brushedAluminum,
    );
    can.position.y = 0.04;
    g.add(can);

    parts.push(registerComponentPart(root, partMeta(device, 'usb-crystal'), g, { x: 0.42, y: 0.1, z: -0.44 }));
  }

  // 10. Flash Memory Controller SoC (LQFP-48 square package with 48 fine gull-wing pins)
  {
    const g = buildIcPackage(0.96, 0.15, 0.96, 12, 12, 'CTRL', 'SoC 32b', palette);
    parts.push(registerComponentPart(root, partMeta(device, 'usb-controller'), g, { x: 0.35, y: 0.11, z: 0.02 }));
  }

  // 11. NAND Flash Memory Die (large dark TSOP-48 storage chip)
  {
    const g = buildIcPackage(1.58, 0.17, 1.18, 22, 0, '3D NAND', '128 GB', palette);
    parts.push(registerComponentPart(root, partMeta(device, 'usb-nand'), g, { x: 1.85, y: 0.12, z: 0.0 }));
  }

  // 12. Activity Status LED (white 0603 SMD housing + glowing emitter dome)
  {
    const g = new THREE.Group();
    const housing = new THREE.Mesh(
      new THREE.BoxGeometry(0.24, 0.08, 0.18),
      palette.whitePlastic,
    );
    g.add(housing);
    const emitter = new THREE.Mesh(
      new THREE.CylinderGeometry(0.055, 0.065, 0.06, 16),
      palette.ledGlowGreen,
    );
    emitter.position.y = 0.055;
    g.add(emitter);
    for (const s of [-1, 1]) {
      const pad = new THREE.Mesh(
        new THREE.BoxGeometry(0.06, 0.084, 0.186),
        palette.solderSilver,
      );
      pad.position.x = s * 0.11;
      g.add(pad);
    }
    parts.push(registerComponentPart(root, partMeta(device, 'usb-led'), g, { x: 2.95, y: 0.08, z: 0.02 }));
  }

  // 13. Multi-Layer FR-4 Green PCB (chamfered fiberglass substrate with lanyard cutout & copper traces)
  {
    const g = new THREE.Group();
    const pcbLen = 4.36;
    const pcbWid = 1.48;
    const pcbThick = 0.11;

    const slab = new THREE.Mesh(
      makeRoundedSlabGeometry(pcbLen, pcbWid, pcbThick, 0.12, 0.014),
      palette.pcbGreen,
    );
    g.add(slab);

    // Four gold front solder landing pads where the USB contact heels mate
    for (const pz of [-0.35, -0.115, 0.115, 0.35]) {
      const pad = new THREE.Mesh(
        new THREE.BoxGeometry(0.32, 0.015, 0.13),
        palette.goldPin,
      );
      pad.position.set(-pcbLen / 2 + 0.15, pcbThick / 2 + 0.004, pz);
      g.add(pad);
    }

    // Gold mounting / test ring pads near the tail end (matching reference diagram)
    for (const tz of [-0.46, 0.46]) {
      const holeRing = new THREE.Mesh(
        new THREE.CylinderGeometry(0.11, 0.11, pcbThick + 0.012, 16),
        palette.goldPin,
      );
      holeRing.position.set(pcbLen / 2 - 0.32, 0, tz);
      g.add(holeRing);
    }

    parts.push(registerComponentPart(root, partMeta(device, 'usb-pcb'), g, { x: 1.195, y: -0.04, z: 0 }));
  }

  // Everything is joined to its place on the board, the board to the casing it comes out of, and the cap
  // to the front of the casing
  const joint: [number, number, number] = [-1.05, 0.1, 0];
  const bed: [number, number, number] = [1.2, -0.04, 0];
  const axes = [
    { from: 'usb-shell', fromPoint: joint, to: 'usb-cap', toPoint: joint },
    { from: 'usb-shell', fromPoint: bed, to: 'usb-pcb', toPoint: bed },
    ...parts.filter(part => part.id !== 'usb-pcb' && part.id !== 'usb-cap').map(({ id, basePosition: { x, y, z } }) => ({
      from: 'usb-pcb',
      fromPoint: [THREE.MathUtils.clamp(x, -0.9, 3.2), 0, z] as [number, number, number],
      to: id,
      toPoint: [x, y, z] as [number, number, number],
    })),
  ];

  return {
    root,
    parts,
    axes,
    behaviour: capBehaviour(capSlider),
    dispose: () => {
      disposeHardwareModel({ root, parts, dispose: () => {} });
      labelTexture.dispose();
    },
  };
}
