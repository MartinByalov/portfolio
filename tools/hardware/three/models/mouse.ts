import * as THREE from 'three';
import type { HardwareDeviceMeta } from '../../data/types.js';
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
import { mouseBehaviour } from './mouseUse.js';
import { buildButtonSeam, buildClickButton, buildThumbButton, buildTopCover, createMouseFinishes } from './mouseBody.js';
import { outline, topAt } from './mouseShape.js';

/** A flat plate in the shape of the mouse, optionally with the middle cut out */
function makeMouseContourSlabGeometry(scale: number, thickness: number, bevel = 0.014, hollowCenter = false): THREE.ExtrudeGeometry {
  const shape = new THREE.Shape(outline(scale));
  if (hollowCenter) shape.holes.push(new THREE.Path(outline(scale * 0.86).reverse()));
  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: Math.max(0.01, thickness - bevel * 2),
    bevelEnabled: bevel > 0,
    bevelSize: bevel,
    bevelThickness: bevel,
    bevelSegments: 2,
  });
  geo.rotateX(Math.PI / 2);
  // Only the height is centred: the outline keeps its place along the mouse
  geo.translate(0, thickness / 2 - bevel, 0);
  return geo;
}

/** The plunger and the hinge under a click button, both hanging from its inner side */
function addButtonUnderside(group: THREE.Group, side: -1 | 1, palette: MaterialPalette) {
  const ceiling = topAt(0.48, -0.96) - 0.05;
  const plunger = new THREE.Mesh(new THREE.BoxGeometry(0.08, ceiling - 0.2, 0.12), palette.slatePlastic);
  plunger.position.set(side * 0.48, (ceiling + 0.2) / 2, -0.96);
  const hinge = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.036, 0.14), palette.slatePlastic);
  hinge.position.set(side * 0.32, topAt(0.32, -0.28) - 0.07, -0.28);
  group.add(plunger, hinge);
}

/** Flush-seated precision M2 machine screw (pointing +Y upward into mounting boss). */
function makeUprightMachineScrew(palette: MaterialPalette): THREE.Group {
  const g = new THREE.Group();
  const head = new THREE.Mesh(
    new THREE.CylinderGeometry(0.056, 0.05, 0.02, 14),
    palette.matteBlackPlastic,
  );
  head.position.y = -0.01;
  g.add(head);

  const slotA = new THREE.Mesh(
    new THREE.BoxGeometry(0.064, 0.005, 0.013),
    palette.solderSilver,
  );
  slotA.position.y = -0.021;
  g.add(slotA);
  const slotB = new THREE.Mesh(
    new THREE.BoxGeometry(0.013, 0.005, 0.064),
    palette.solderSilver,
  );
  slotB.position.y = -0.021;
  g.add(slotB);

  const shaft = new THREE.Mesh(
    new THREE.CylinderGeometry(0.022, 0.018, 0.12, 10),
    palette.nickelSteel,
  );
  shaft.position.y = 0.06;
  g.add(shaft);

  return g;
}

/**
 * Builds a wired RGB gaming mouse in 16 parts: shell, wheel, click buttons, microswitches, board, sensor,
 * weights, USB cable, base, DPI and thumb buttons, chips, mid-frame, lens and screws.
 */
export function buildMouseModel(
  device: HardwareDeviceMeta,
  palette: MaterialPalette,
): BuiltHardwareModel {
  const root = new THREE.Group();

  const parts: BuiltComponentPart[] = [];

  const finishes = createMouseFinishes(palette);

  // 3. The two click buttons with their seams, plungers and hinges. Each one rocks on its hinge.
  {
    const g = new THREE.Group();
    for (const [name, side] of [['left', -1], ['right', 1]] as const) {
      const button = new THREE.Group();
      const face = new THREE.Mesh(buildClickButton(side), finishes.body);
      face.userData.face = true;
      button.add(face);
      button.add(new THREE.Mesh(buildButtonSeam(side), palette.matteBlackPlastic));
      addButtonUnderside(button, side, palette);
      const hinge = new THREE.Vector3(0, topAt(0.32, -0.28) - 0.07, -0.28);
      for (const child of button.children) child.position.sub(hinge);
      button.position.copy(hinge);
      button.userData.hinge = name;
      button.traverse(child => { child.userData.button = name; });
      g.add(button);
    }
    parts.push(registerComponentPart(root, partMeta(device, 'mouse-buttons'), g, { x: 0, y: 0, z: 0 }));
  }

  // 3. Spoked Scroll Wheel & Middle Click Switch
  {
    const g = new THREE.Group();
    // Everything on the axle turns when the wheel is scrolled
    const spin = new THREE.Group();
    spin.userData.spins = true;
    g.add(spin);
    const tire = new THREE.Mesh(
      new THREE.CylinderGeometry(0.26, 0.26, 0.15, 32),
      palette.rubberDark,
    );
    tire.rotation.z = Math.PI / 2;
    spin.add(tire);

    for (const s of [-1, 1]) {
      // A lit ring on each side of the tyre, flattened along the axle
      const disc = new THREE.Mesh(
        new THREE.TorusGeometry(0.187, 0.048, 10, 48),
        palette.ledGlowGreen,
      );
      disc.rotation.y = Math.PI / 2;
      disc.scale.z = 0.32;
      disc.position.x = s * 0.09;
      disc.userData.rgb = true;
      disc.userData.ring = true;
      spin.add(disc);

      const hub = new THREE.Mesh(
        new THREE.CylinderGeometry(0.14, 0.14, 0.02, 24),
        palette.matteBlackPlastic,
      );
      hub.rotation.z = Math.PI / 2;
      hub.position.x = s * 0.112;
      spin.add(hub);
    }

    for (let i = 0; i < 20; i++) {
      const rib = new THREE.Group();
      rib.rotation.x = (i / 20) * Math.PI * 2;
      for (const s of [-1, 1]) {
        const half = new THREE.Mesh(
          new THREE.BoxGeometry(0.092, 0.018, 0.026),
          palette.slatePlastic,
        );
        half.position.set(s * 0.037, 0.262, 0);
        half.rotation.y = s * 0.55;
        rib.add(half);
      }
      spin.add(rib);
    }

    const axle = new THREE.Mesh(
      new THREE.CylinderGeometry(0.038, 0.038, 0.56, 6),
      palette.nickelSteel,
    );
    axle.rotation.z = Math.PI / 2;
    axle.position.x = -0.05;
    g.add(axle);

    const midSw = new THREE.Mesh(
      new THREE.BoxGeometry(0.18, 0.14, 0.18),
      palette.matteBlackPlastic,
    );
    midSw.position.set(0.2, -0.17, 0.02);
    g.add(midSw);

    const midDot = new THREE.Mesh(
      new THREE.CylinderGeometry(0.048, 0.048, 0.045, 12),
      palette.accentTerracotta,
    );
    midDot.position.set(0.2, -0.09, 0.02);
    g.add(midDot);

    g.traverse(child => { child.userData.button = 'wheel'; });
    parts.push(
      registerComponentPart(root, partMeta(device, 'mouse-wheel'), g, {
        x: 0,
        y: 0.28,
        z: -0.98,
      }),
    );
  }

  // 4. Dedicated DPI Cycle Button Cap & Tactile Microswitch
  {
    const g = new THREE.Group();
    // A flat pill: a capsule laid along the mouse
    const pill = new THREE.CapsuleGeometry(0.095, 0.16, 6, 20);
    pill.rotateX(Math.PI / 2);
    pill.scale(1, 0.36, 1);
    const cap = new THREE.Mesh(pill, finishes.key);
    cap.position.set(0, topAt(0, -0.11) - 0.5 + 0.006, 0);
    cap.rotation.x = -0.19;
    cap.userData.button = 'dpi';
    cap.userData.face = true;
    g.add(cap);

    const stem = new THREE.Mesh(
      new THREE.CylinderGeometry(0.028, 0.028, 0.17, 10),
      palette.matteBlackPlastic,
    );
    stem.position.set(0, 0.185, 0);
    g.add(stem);

    const dpiSw = new THREE.Mesh(
      new THREE.BoxGeometry(0.18, 0.11, 0.18),
      palette.nickelSteel,
    );
    dpiSw.position.set(0, 0.04, 0);
    g.add(dpiSw);

    const dpiBtn = new THREE.Mesh(
      new THREE.CylinderGeometry(0.042, 0.042, 0.04, 12),
      palette.matteBlackPlastic,
    );
    dpiBtn.position.set(0, 0.105, 0);
    g.add(dpiBtn);

    parts.push(
      registerComponentPart(root, partMeta(device, 'mouse-dpi'), g, {
        x: 0,
        y: 0.5,
        z: -0.11,
      }),
    );
  }

  // 5. The shell: the palm, both sides down to the bottom plate, the channel, the grilles and the lights
  {
    const g = buildTopCover(finishes, palette);

    // Internal frosted light diffuser tucked completely inside the rear arch
    const diffuser = new THREE.Mesh(makeRoundedSlabGeometry(0.46, 0.44, 0.028, 0.1, 0.008), palette.frostedClear);
    diffuser.position.set(0, 0.58, 0.82);
    diffuser.rotation.x = 0.32;
    diffuser.renderOrder = 2;
    g.add(diffuser);

    parts.push(registerComponentPart(root, partMeta(device, 'mouse-shell'), g, { x: 0, y: 0, z: 0 }));
  }

  // 6. Side Thumb Buttons & Compact Vertical Daughterboard Sub-PCB (PCB tucked cleanly inside!)
  {
    const g = new THREE.Group();
    const subPcb = new THREE.Mesh(
      new THREE.BoxGeometry(0.04, 0.22, 0.9),
      palette.pcbGreen,
    );
    subPcb.position.z = -0.12;
    g.add(subPcb);

    const base = { x: -0.6, y: 0.16, z: 0.12 };
    for (const [from, to, startHeight, endHeight, half, name] of [
      [-0.62, -0.13, 0.135, 0.265, 0.064, 'forward'],
      [-0.07, 0.43, 0.285, 0.325, 0.058, 'back'],
    ] as const) {
      const sw = new THREE.Mesh(new THREE.BoxGeometry(0.075, 0.11, 0.14), palette.matteBlackPlastic);
      sw.position.set(-0.045, 0.06, (from + to) / 2 - base.z);
      g.add(sw);

      const button = buildThumbButton(from, to, startHeight, endHeight, half);
      button.translate(-base.x, -base.y, -base.z);
      const paddle = new THREE.Mesh(button, finishes.key);
      paddle.userData.button = name;
      paddle.userData.face = true;
      g.add(paddle);
    }

    const jstHeader = new THREE.Mesh(
      new THREE.BoxGeometry(0.09, 0.07, 0.16),
      palette.whitePlastic,
    );
    jstHeader.position.set(0.045, -0.08, -0.06);
    g.add(jstHeader);

    parts.push(
      registerComponentPart(root, partMeta(device, 'mouse-side'), g, base),
    );
  }

  // 7. Primary L/R Microswitches & Rotary Scroll Encoder (seated directly on PCB, well below blades!)
  {
    const g = new THREE.Group();
    for (const side of [-1, 1]) {
      const sw = new THREE.Group();
      const body = new THREE.Mesh(
        new THREE.BoxGeometry(0.2, 0.18, 0.44),
        palette.matteBlackPlastic,
      );
      sw.add(body);
      const plunger = new THREE.Mesh(
        new THREE.BoxGeometry(0.075, 0.065, 0.095),
        palette.accentBlue,
      );
      plunger.position.set(0, 0.11, -0.11);
      plunger.userData.plunger = side < 0 ? 'left' : 'right';
      sw.add(plunger);
      for (const pz of [-0.14, 0, 0.14]) {
        const pin = new THREE.Mesh(
          new THREE.BoxGeometry(0.024, 0.11, 0.036),
          palette.solderSilver,
        );
        pin.position.set(0, -0.13, pz);
        sw.add(pin);
      }
      sw.position.set(side * 0.48, 0, -0.14);
      g.add(sw);
    }

    const encBody = new THREE.Mesh(
      new THREE.BoxGeometry(0.13, 0.3, 0.24),
      palette.nickelSteel,
    );
    encBody.position.set(-0.29, 0.13, -0.16);
    g.add(encBody);

    const encCore = new THREE.Mesh(
      new THREE.CylinderGeometry(0.08, 0.08, 0.15, 12),
      palette.accentTeal,
    );
    encCore.rotation.z = Math.PI / 2;
    encCore.position.set(-0.29, 0.23, -0.16);
    g.add(encCore);

    for (const pz of [-0.26, -0.16, -0.06]) {
      const pin = new THREE.Mesh(
        new THREE.BoxGeometry(0.028, 0.11, 0.028),
        palette.solderSilver,
      );
      pin.position.set(-0.29, -0.08, pz);
      g.add(pin);
    }

    parts.push(
      registerComponentPart(root, partMeta(device, 'mouse-switches'), g, {
        x: 0,
        y: 0.05,
        z: -0.82,
      }),
    );
  }

  // 8. 32-bit ARM USB Microcontroller (MCU)
  {
    const g = buildIcPackage(0.46, 0.085, 0.46, 8, 8, 'ARM M0+', '1000Hz', palette);
    parts.push(
      registerComponentPart(root, partMeta(device, 'mouse-mcu'), g, {
        x: 0,
        y: -0.02,
        z: 0.78,
      }),
    );
  }

  // 9. 24MHz Quartz Crystal Oscillator & 3.3V LDO Regulator
  {
    const g = new THREE.Group();
    const crystalCan = new THREE.Mesh(
      makeRoundedSlabGeometry(0.26, 0.16, 0.075, 0.035, 0.01),
      palette.brushedAluminum,
    );
    crystalCan.position.set(0, 0.015, 0);
    g.add(crystalCan);

    const ldo = buildIcPackage(0.22, 0.075, 0.18, 3, 0, 'LDO', '3.3V', palette);
    ldo.position.set(0.26, 0.01, 0.08);
    g.add(ldo);

    for (const cz of [-0.12, 0.14]) {
      const cap = buildSmdCapacitor(0.1, 0.04, 0.06, palette);
      cap.position.set(0.12, 0.01, cz);
      g.add(cap);
    }

    parts.push(
      registerComponentPart(root, partMeta(device, 'mouse-crystal'), g, {
        x: 0.3,
        y: -0.02,
        z: 0.62,
      }),
    );
  }

  // 10. Main High-Density Contoured Mouse PCB (compact footprint staying 100% inside shell!)
  {
    const g = new THREE.Group();
    const shape = new THREE.Shape();
    shape.moveTo(-0.62, -1.08);
    shape.lineTo(0.62, -1.08);
    shape.quadraticCurveTo(0.66, 0.14, 0.56, 1.04);
    shape.quadraticCurveTo(0, 1.24, -0.56, 1.04);
    shape.quadraticCurveTo(-0.66, 0.14, -0.62, -1.08);

    const aperture = new THREE.Path();
    aperture.absellipse(0, 0.1, 0.19, 0.22, 0, Math.PI * 2, false, 0);
    shape.holes.push(aperture);

    const pcbGeo = new THREE.ExtrudeGeometry(shape, {
      depth: 0.065,
      bevelEnabled: true,
      bevelSize: 0.008,
      bevelThickness: 0.008,
      bevelSegments: 2,
      curveSegments: 16,
    });
    pcbGeo.rotateX(Math.PI / 2);
    pcbGeo.center();
    const pcbMesh = new THREE.Mesh(pcbGeo, palette.pcbGreen);
    g.add(pcbMesh);

    const cableHeader = new THREE.Mesh(
      new THREE.BoxGeometry(0.28, 0.09, 0.12),
      palette.whitePlastic,
    );
    cableHeader.position.set(0, 0.065, -0.66);
    g.add(cableHeader);

    const sideHeader = new THREE.Mesh(
      new THREE.BoxGeometry(0.14, 0.085, 0.22),
      palette.whitePlastic,
    );
    sideHeader.position.set(-0.5, 0.07, -0.08);
    g.add(sideHeader);

    for (const [hx, hz] of [
      [-0.5, -0.84],
      [0.5, -0.84],
      [-0.48, 0.88],
      [0.48, 0.88],
    ]) {
      const ring = new THREE.Mesh(
        new THREE.CylinderGeometry(0.065, 0.065, 0.078, 14),
        palette.goldPin,
      );
      ring.position.set(hx, 0, hz);
      g.add(ring);
    }

    for (const [cx, cz] of [
      [-0.4, 0.28],
      [0.4, 0.28],
      [0.42, 0.48],
      [-0.36, -0.32],
      [0.36, -0.32],
      [-0.22, 0.92],
      [0.22, 0.92],
    ]) {
      const cap = buildSmdCapacitor(0.11, 0.046, 0.068, palette);
      cap.position.set(cx, 0.056, cz);
      g.add(cap);
    }

    for (const lx of [-0.26, 0, 0.26]) {
      const rgbLed = new THREE.Mesh(
        new THREE.BoxGeometry(0.075, 0.032, 0.075),
        palette.ledGlowGreen,
      );
      rgbLed.position.set(lx, 0.052, 1.02);
      rgbLed.userData.rgb = true;
      g.add(rgbLed);
    }

    parts.push(
      registerComponentPart(root, partMeta(device, 'mouse-pcb'), g, {
        x: 0,
        y: -0.09,
        z: 0.04,
      }),
    );
  }

  // 8. The USB cable: its plug on the board, four wires, the ribbed boot at the nose and the Type-A plug
  {
    const g = new THREE.Group();
    const socket = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.08, 0.1), palette.offWhiteShell);
    socket.position.set(0, 0.035, -0.62);
    g.add(socket);

    // They pass under the wheel to the nose
    for (const [x, material] of [[-0.09, palette.accentTerracotta], [-0.03, palette.whitePlastic], [0.03, palette.accentTeal], [0.09, palette.matteBlackPlastic]] as const) {
      const wire = new THREE.CatmullRomCurve3([
        new THREE.Vector3(x, 0.035, -0.67),
        new THREE.Vector3(x * 0.85, -0.022, -0.84),
        new THREE.Vector3(x * 0.5, -0.026, -1.15),
        new THREE.Vector3(x * 0.2, -0.055, -1.4),
      ]);
      g.add(new THREE.Mesh(new THREE.TubeGeometry(wire, 24, 0.014, 6, false), material));
    }

    const sleeve = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, 0.18, 14), palette.rubberDark);
    sleeve.rotation.x = Math.PI / 2;
    sleeve.position.set(0, -0.06, -1.45);
    g.add(sleeve);
    const boot = new THREE.Mesh(new THREE.CylinderGeometry(0.095, 0.062, 0.3, 18), palette.matteBlackPlastic);
    boot.rotation.x = Math.PI / 2;
    boot.position.set(0, -0.06, -1.65);
    g.add(boot);
    for (let i = 0; i < 3; i++) {
      const rib = new THREE.Mesh(new THREE.TorusGeometry(0.074 - i * 0.006, 0.012, 8, 20), palette.rubberDark);
      rib.position.set(0, -0.06, -1.69 - i * 0.045);
      g.add(rib);
    }

    // Down to the desk, round in a loop and to the plug
    const path = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, -0.06, -1.78),
      new THREE.Vector3(0, -0.12, -2.02),
      new THREE.Vector3(-0.04, -0.3, -2.36),
      new THREE.Vector3(0.1, -0.34, -2.8),
      new THREE.Vector3(0.52, -0.34, -3.08),
      new THREE.Vector3(1.02, -0.32, -2.98),
      new THREE.Vector3(1.3, -0.29, -2.62),
      new THREE.Vector3(1.34, -0.29, -2.36),
    ]);
    g.add(new THREE.Mesh(new THREE.TubeGeometry(path, 96, 0.045, 12, false), palette.rubberDark));

    const plug = new THREE.Group();
    plug.position.copy(path.getPointAt(1));
    plug.quaternion.setFromUnitVectors(new THREE.Vector3(0, 0, 1), path.getTangentAt(1));
    const tail = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.055, 0.14, 14), palette.matteBlackPlastic);
    tail.rotation.x = Math.PI / 2;
    tail.position.z = 0.04;
    plug.add(tail);
    const hold = new THREE.Mesh(makeRoundedSlabGeometry(0.38, 0.44, 0.19, 0.05, 0.016), palette.matteBlackPlastic);
    hold.position.z = 0.31;
    plug.add(hold);
    const shield = new THREE.Mesh(new THREE.BoxGeometry(0.31, 0.115, 0.27), palette.nickelSteel);
    shield.position.z = 0.665;
    plug.add(shield);
    for (const x of [-0.07, 0.07]) {
      const hole = new THREE.Mesh(new THREE.BoxGeometry(0.062, 0.006, 0.062), palette.matteBlackPlastic);
      hole.position.set(x, 0.059, 0.69);
      plug.add(hole);
    }
    const tongue = new THREE.Mesh(new THREE.BoxGeometry(0.27, 0.036, 0.012), palette.whitePlastic);
    tongue.position.set(0, 0.018, 0.801);
    plug.add(tongue);
    g.add(plug);

    parts.push(registerComponentPart(root, partMeta(device, 'mouse-cable'), g, { x: 0, y: 0, z: 0 }));
  }

  // 12. Internal Structural Mid-Frame Endoskeleton (contoured ribs, PCB bosses & prism bay)
  {
    const g = new THREE.Group();
    const frameRim = new THREE.Mesh(
      makeMouseContourSlabGeometry(0.8, 0.075, 0.01, true),
      palette.matteBlackPlastic,
    );
    g.add(frameRim);

    const centerDeck = new THREE.Mesh(
      makeRoundedSlabGeometry(1.06, 0.56, 0.042, 0.08, 0.008),
      palette.slatePlastic,
    );
    centerDeck.position.set(0, 0.01, 0.14);
    g.add(centerDeck);

    for (const [bx, bz] of [
      [-0.5, -0.84],
      [0.5, -0.84],
      [-0.48, 0.88],
      [0.48, 0.88],
    ]) {
      const boss = new THREE.Mesh(
        new THREE.CylinderGeometry(0.048, 0.056, 0.1, 12),
        palette.slatePlastic,
      );
      boss.position.set(bx, 0.045, bz);
      g.add(boss);
    }

    parts.push(
      registerComponentPart(root, partMeta(device, 'mouse-midframe'), g, {
        x: 0,
        y: -0.17,
        z: 0.04,
      }),
    );
  }

  // 13. Clear Optical Focusing Prism Lens Assembly
  {
    const g = new THREE.Group();
    const prism = new THREE.Mesh(
      makeRoundedSlabGeometry(0.64, 0.78, 0.14, 0.12, 0.016),
      palette.opticalAcrylic,
    );
    prism.renderOrder = 2;
    g.add(prism);

    const focusDome = new THREE.Mesh(
      new THREE.SphereGeometry(0.12, 16, 12),
      palette.opticalAcrylic,
    );
    focusDome.position.set(0, 0.035, 0);
    g.add(focusDome);

    const lightPipe = new THREE.Mesh(
      new THREE.CylinderGeometry(0.058, 0.068, 0.28, 12),
      palette.frostedClear,
    );
    lightPipe.rotation.z = Math.PI / 3;
    lightPipe.position.set(-0.28, 0.03, -0.06);
    g.add(lightPipe);

    parts.push(
      registerComponentPart(root, partMeta(device, 'mouse-lens'), g, {
        x: 0,
        y: -0.23,
        z: 0.14,
      }),
    );
  }

  // 14. Optical CMOS Tracking Sensor IC (PAW3395) & IR Emitter
  {
    const g = buildIcPackage(0.46, 0.14, 0.56, 0, 8, 'PAW3395', '26K DPI', palette);

    const sensorAperture = new THREE.Mesh(
      new THREE.CylinderGeometry(0.11, 0.11, 0.045, 16),
      palette.matteBlackPlastic,
    );
    sensorAperture.position.y = -0.085;
    g.add(sensorAperture);

    const irLed = new THREE.Mesh(
      new THREE.CylinderGeometry(0.048, 0.048, 0.14, 12),
      palette.fuserOrange,
    );
    irLed.rotation.z = Math.PI / 3;
    irLed.position.set(-0.28, -0.03, -0.06);
    g.add(irLed);

    parts.push(
      registerComponentPart(root, partMeta(device, 'mouse-sensor'), g, {
        x: 0,
        y: 0.01,
        z: 0.14,
      }),
    );
  }

  // 7. The optional weights in their small tray, at the back of the lower body
  {
    const g = new THREE.Group();
    g.add(new THREE.Mesh(makeRoundedSlabGeometry(0.8, 0.54, 0.026, 0.07, 0.006), palette.matteBlackPlastic));
    for (const x of [-0.25, 0, 0.25]) {
      for (const z of [-0.125, 0.125]) {
        const weight = new THREE.Mesh(new THREE.CylinderGeometry(0.105, 0.11, 0.062, 24), palette.brassWeight);
        weight.position.set(x, 0.043, z);
        g.add(weight);
        const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.062, 0.062, 0.068, 20), palette.brushedAluminum);
        cap.position.set(x, 0.045, z);
        g.add(cap);
      }
    }
    parts.push(registerComponentPart(root, partMeta(device, 'mouse-weight'), g, { x: 0, y: -0.245, z: 0.86 }));
  }

  // 16. Contoured Lower Base Chassis & Virgin PTFE Teflon Skates
  {
    const g = new THREE.Group();

    const floor = new THREE.Mesh(
      makeMouseContourSlabGeometry(0.935, 0.1, 0.016, false),
      palette.matteBlackPlastic,
    );
    g.add(floor);

    // The low wall inside the top cover
    const wallRim = new THREE.Mesh(
      makeMouseContourSlabGeometry(0.9, 0.17, 0.014, true),
      palette.matteBlackPlastic,
    );
    wallRim.position.y = 0.125;
    g.add(wallRim);

    for (const [sx, sz] of [
      [-0.5, -0.84],
      [0.5, -0.84],
      [-0.48, 0.88],
      [0.48, 0.88],
    ]) {
      const post = new THREE.Mesh(
        new THREE.CylinderGeometry(0.052, 0.065, 0.15, 12),
        palette.brassWeight,
      );
      post.position.set(sx, 0.1, sz);
      g.add(post);
    }

    // The rim around the tray of the weights
    for (const [w, d, x, z] of [[0.9, 0.035, 0, 0.56], [0.9, 0.035, 0, 1.16], [0.035, 0.6, -0.45, 0.86], [0.035, 0.6, 0.45, 0.86]] as const) {
      const rim = new THREE.Mesh(new THREE.BoxGeometry(w, 0.05, d), palette.slatePlastic);
      rim.position.set(x, 0.065, z);
      g.add(rim);
    }

    const frontSkate = new THREE.Mesh(
      makeRoundedSlabGeometry(1.14, 0.4, 0.036, 0.16, 0.008),
      palette.ptfeWhite,
    );
    frontSkate.position.set(0, -0.065, -1.16);
    g.add(frontSkate);

    const rearSkate = new THREE.Mesh(
      makeRoundedSlabGeometry(1.24, 0.44, 0.036, 0.18, 0.008),
      palette.ptfeWhite,
    );
    rearSkate.position.set(0, -0.065, 1.16);
    g.add(rearSkate);

    const sensorRing = new THREE.Mesh(
      new THREE.TorusGeometry(0.24, 0.036, 10, 24),
      palette.ptfeWhite,
    );
    sensorRing.rotation.x = Math.PI / 2;
    sensorRing.position.set(0, -0.065, 0.14);
    g.add(sensorRing);

    const apertureWell = new THREE.Mesh(
      new THREE.CylinderGeometry(0.145, 0.145, 0.016, 20),
      palette.rubberDark,
    );
    apertureWell.position.set(0, -0.048, 0.14);
    g.add(apertureWell);

    const apertureCollar = new THREE.Mesh(
      new THREE.TorusGeometry(0.088, 0.014, 8, 20),
      palette.brushedAluminum,
    );
    apertureCollar.rotation.x = Math.PI / 2;
    apertureCollar.position.set(0, -0.055, 0.14);
    g.add(apertureCollar);

    const opticalEye = new THREE.Mesh(
      new THREE.CylinderGeometry(0.066, 0.066, 0.012, 16),
      palette.fuserOrange,
    );
    opticalEye.position.set(0, -0.05, 0.14);
    g.add(opticalEye);

    parts.push(
      registerComponentPart(root, partMeta(device, 'mouse-base'), g, {
        x: 0,
        y: -0.31,
        z: 0.02,
      }),
    );
  }

  // 17. Internal M2 Machine Screws (completely recessed inside base pockets at 0%)
  {
    const g = new THREE.Group();
    for (const [sx, sz] of [
      [-0.5, -0.84],
      [0.5, -0.84],
      [-0.48, 0.88],
      [0.48, 0.88],
    ]) {
      const screw = makeUprightMachineScrew(palette);
      screw.position.set(sx, 0, sz);
      g.add(screw);
    }

    parts.push(
      registerComponentPart(root, partMeta(device, 'mouse-screws'), g, {
        x: 0,
        y: -0.255,
        z: 0.02,
      }),
    );
  }

  // The screws go up through the holes of the base, the base carries the buttons and the shell,
  // and the parts of the board sit on it
  type Spot = [number, number, number];
  const screwed = ([[-0.5, -0.84, 'mouse-buttons'], [0.5, -0.84, 'mouse-buttons'], [-0.48, 0.88, 'mouse-shell'], [0.48, 0.88, 'mouse-shell']] as const)
    .flatMap(([x, z, cover]) => [
      { from: 'mouse-screws', fromPoint: [x, -0.255, z] as Spot, to: 'mouse-base', toPoint: [x, -0.36, z] as Spot },
      { from: 'mouse-base', fromPoint: [x, -0.15, z] as Spot, to: cover, toPoint: [x, topAt(x, z) - 0.05, z] as Spot },
    ]);
  const mounted = parts
    .filter(part => ['mouse-wheel', 'mouse-dpi', 'mouse-switches', 'mouse-mcu', 'mouse-crystal', 'mouse-sensor'].includes(part.id))
    .map(({ id, basePosition: { x, y, z } }) => ({ from: 'mouse-pcb', fromPoint: [x, -0.06, z] as [number, number, number], to: id, toPoint: [x, y, z] as [number, number, number] }));

  return {
    root,
    parts,
    axes: [...screwed, ...mounted, { from: 'mouse-pcb', fromPoint: [0, -0.06, -0.62], to: 'mouse-cable', toPoint: [0, 0.035, -0.62] }],
    behaviour: mouseBehaviour(parts),
    dispose: () => {
      disposeHardwareModel({ root, parts, dispose: () => {} });
      finishes.dispose();
    },
  };
}


