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
import { FRONT, REAR, SIDE_ANGLE, angleAt, buildSkin, buildSkinLine, buttonEnd, ease, outline, slotAt, topAt } from './mouseShape.js';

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
  geo.center();
  return geo;
}

/** One of the two click buttons: the upper body from the nose to the seam, beside the wheel opening */
function buildClickButton(side: -1 | 1): THREE.BufferGeometry {
  return buildSkin((along, across) => {
    // How far the point is from the lower edge (0) towards the middle of the mouse (1)
    const inwards = side < 0 ? across : 1 - across;
    const z = FRONT + (buttonEnd(inwards) - FRONT) * ease(along * 0.82) / ease(0.82);
    const angle = THREE.MathUtils.lerp(SIDE_ANGLE, Math.max(SIDE_ANGLE, angleAt(slotAt(z), z)), inwards);
    return { z, angle: side < 0 ? angle : Math.PI - angle };
  });
}

/** The thin dark seams along the lower and the back edge of a click button */
function addButtonSeams(group: THREE.Group, side: -1 | 1, material: THREE.Material) {
  const turn = (angle: number) => (side < 0 ? angle : Math.PI - angle);
  const lower = buildSkinLine(share => ({ z: FRONT + 0.03 + (buttonEnd(0) - FRONT - 0.03) * share, angle: turn(SIDE_ANGLE) }), 0.008);
  const back = buildSkinLine(share => {
    const z = buttonEnd(share);
    return { z, angle: turn(THREE.MathUtils.lerp(SIDE_ANGLE, angleAt(slotAt(z), z), share)) };
  }, 0.008);
  group.add(new THREE.Mesh(lower, material), new THREE.Mesh(back, material));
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
 * Builds a flagship 17-part 3D Wired Esports Gaming Mouse with flush 0%-assembly fit
 * (zero protruding PCBs, switches, or screws) and monotonic 17-layer vertical separation.
 */
export function buildMouseModel(
  device: HardwareDeviceMeta,
  palette: MaterialPalette,
): BuiltHardwareModel {
  const root = new THREE.Group();

  const parts: BuiltComponentPart[] = [];

  // The smooth dark grey of the upper body. Each mesh takes its own copy, so the original is freed with the model.
  const body = palette.satinGraphite.clone();
  body.color.set(0x333842);
  body.roughness = 0.5;
  body.metalness = 0.12;

  // 1 and 2. The two click buttons with their seams, plungers and hinges
  for (const [id, side] of [['mouse-left-btn', -1], ['mouse-right-btn', 1]] as const) {
    const g = new THREE.Group();
    g.add(new THREE.Mesh(buildClickButton(side), body));
    addButtonSeams(g, side, palette.matteBlackPlastic);
    addButtonUnderside(g, side, palette);
    parts.push(registerComponentPart(root, partMeta(device, id), g, { x: 0, y: 0, z: 0 }));
  }

  // 3. Spoked Scroll Wheel & Middle Click Switch
  {
    const g = new THREE.Group();
    const tire = new THREE.Mesh(
      new THREE.CylinderGeometry(0.265, 0.265, 0.2, 28),
      palette.rubberDark,
    );
    tire.rotation.z = Math.PI / 2;
    g.add(tire);

    for (const s of [-1, 1]) {
      const rim = new THREE.Mesh(
        new THREE.CylinderGeometry(0.21, 0.21, 0.04, 24),
        palette.brushedAluminum,
      );
      rim.rotation.z = Math.PI / 2;
      rim.position.x = s * 0.09;
      g.add(rim);

      const glowRing = new THREE.Mesh(
        new THREE.TorusGeometry(0.17, 0.013, 8, 24),
        palette.ledGlowGreen,
      );
      glowRing.rotation.y = Math.PI / 2;
      glowRing.position.x = s * 0.11;
      g.add(glowRing);
    }

    for (let i = 0; i < 22; i++) {
      const a = (i / 22) * Math.PI * 2;
      const rib = new THREE.Mesh(
        new THREE.BoxGeometry(0.205, 0.022, 0.028),
        palette.slatePlastic,
      );
      rib.position.set(0, Math.cos(a) * 0.268, Math.sin(a) * 0.268);
      rib.rotation.x = a;
      g.add(rib);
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

    parts.push(
      registerComponentPart(root, partMeta(device, 'mouse-wheel'), g, {
        x: 0,
        y: 0.54,
        z: -0.84,
      }),
    );
  }

  // 4. Dedicated DPI Cycle Button Cap & Tactile Microswitch
  {
    const g = new THREE.Group();
    const cap = new THREE.Mesh(
      makeRoundedSlabGeometry(0.13, 0.22, 0.06, 0.04, 0.012),
      palette.accentTeal,
    );
    cap.position.set(0, topAt(0, -0.34) - 0.5 - 0.006, 0);
    cap.rotation.x = -0.16;
    g.add(cap);

    const stem = new THREE.Mesh(
      new THREE.CylinderGeometry(0.028, 0.028, 0.22, 10),
      palette.matteBlackPlastic,
    );
    stem.position.set(0, 0.22, 0);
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
        z: -0.34,
      }),
    );
  }

  // 5. The shell: the palm, both sides down to the base, the cradle under the wheel and the lit emblem
  {
    const g = new THREE.Group();
    const side = (mirrored: boolean) => buildSkin((along, across) => {
      const angle = across * SIDE_ANGLE;
      return { z: FRONT + (REAR - FRONT) * ease(along), angle: mirrored ? Math.PI - SIDE_ANGLE + angle : angle };
    }, 0.05, 0, 72, 8);
    g.add(new THREE.Mesh(side(false), palette.softGraphite), new THREE.Mesh(side(true), palette.softGraphite));

    const palm = buildSkin((along, across) => {
      const angle = THREE.MathUtils.lerp(SIDE_ANGLE, Math.PI - SIDE_ANGLE, across);
      const inwards = 1 - Math.abs(across - 0.5) * 2;
      const start = buttonEnd(inwards);
      // Starts evenly at the seam and gets denser towards the round tail
      const share = ease(0.18 + along * 0.82) - ease(0.18) * (1 - along);
      return { z: THREE.MathUtils.lerp(start, REAR, share), angle };
    }, 0.05, 0, 48, 40);
    g.add(new THREE.Mesh(palm, body));

    // A dark floor under the wheel which climbs back up to the palm
    const cradle = buildSkin((along, across) => {
      const z = THREE.MathUtils.lerp(-1.28, -0.08, along);
      const edge = angleAt(0.19, z);
      return { z, angle: THREE.MathUtils.lerp(edge, Math.PI - edge, across) };
    }, 0.03, -0.2, 28, 8);
    g.add(new THREE.Mesh(cradle, palette.matteBlackPlastic));

    // The glowing V-shaped emblem lies on the palm
    for (const mirrored of [false, true]) {
      const strip = buildSkinLine(share => {
        const z = THREE.MathUtils.lerp(0.72, 1.04, share);
        const angle = angleAt(0.17 * (1 - share) + 0.004, z);
        return { z, angle: mirrored ? Math.PI - angle : angle };
      }, 0.016, 0.004);
      g.add(new THREE.Mesh(strip, palette.ledGlowGreen));
    }

    // Internal frosted light diffuser tucked completely inside the rear arch
    const diffuser = new THREE.Mesh(makeRoundedSlabGeometry(0.46, 0.44, 0.028, 0.1, 0.008), palette.frostedClear);
    diffuser.position.set(0, 0.6, 0.88);
    diffuser.rotation.x = 0.32;
    diffuser.renderOrder = 2;
    g.add(diffuser);

    parts.push(registerComponentPart(root, partMeta(device, 'mouse-shell'), g, { x: 0, y: 0, z: 0 }));
  }

  // 6. Side Thumb Buttons & Compact Vertical Daughterboard Sub-PCB (PCB tucked cleanly inside!)
  {
    const g = new THREE.Group();
    const subPcb = new THREE.Mesh(
      new THREE.BoxGeometry(0.04, 0.22, 0.72),
      palette.pcbGreen,
    );
    g.add(subPcb);

    const base = { x: -0.6, y: 0.16, z: 0.12 };
    for (const [from, to] of [[-0.36, 0.06], [0.11, 0.53]] as const) {
      const sw = new THREE.Mesh(new THREE.BoxGeometry(0.075, 0.11, 0.14), palette.matteBlackPlastic);
      sw.position.set(-0.045, 0.06, (from + to) / 2 - base.z);
      g.add(sw);

      // A long thumb button with round ends which follows the curve of the flank
      const button = buildSkin((along, across) => {
        const round = Math.sqrt(Math.max(0, 1 - Math.pow(2 * along - 1, 4)));
        return { z: THREE.MathUtils.lerp(from, to, along), angle: 0.43 + (across - 0.5) * 0.24 * round };
      }, 0.07, 0.024, 24, 8);
      button.translate(-base.x, -base.y, -base.z);
      g.add(new THREE.Mesh(button, palette.slatePlastic));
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
      new THREE.BoxGeometry(0.13, 0.28, 0.26),
      palette.nickelSteel,
    );
    encBody.position.set(-0.29, 0.06, 0.04);
    g.add(encBody);

    const encCore = new THREE.Mesh(
      new THREE.CylinderGeometry(0.08, 0.08, 0.15, 12),
      palette.accentTeal,
    );
    encCore.rotation.z = Math.PI / 2;
    encCore.position.set(-0.29, 0.1, 0.04);
    g.add(encCore);

    for (const pz of [-0.08, 0.04, 0.16]) {
      const pin = new THREE.Mesh(
        new THREE.BoxGeometry(0.028, 0.11, 0.028),
        palette.solderSilver,
      );
      pin.position.set(-0.29, -0.12, pz);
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

    const jstHeader = new THREE.Mesh(
      new THREE.BoxGeometry(0.32, 0.1, 0.16),
      palette.whitePlastic,
    );
    jstHeader.position.set(0, 0.07, -0.96);
    g.add(jstHeader);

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

  // 11. Braided Paracord USB Cable, Coaxial Ferrite Choke, Strain Relief & Type-A Connector
  {
    const g = new THREE.Group();
    const jstPlug = new THREE.Mesh(
      new THREE.BoxGeometry(0.32, 0.11, 0.17),
      palette.whitePlastic,
    );
    jstPlug.position.set(0, -0.02, 0.46);
    g.add(jstPlug);

    // Molded angled rubber strain-relief boot emerging cleanly from front center nose (-1.72)
    const boot = new THREE.Mesh(
      new THREE.CylinderGeometry(0.068, 0.11, 0.34, 14),
      palette.rubberDark,
    );
    boot.rotation.x = Math.PI / 2 - 0.14;
    boot.position.set(0, 0.07, -0.36);
    g.add(boot);

    for (let r = 0; r < 3; r++) {
      const rib = new THREE.Mesh(
        new THREE.TorusGeometry(0.084 - r * 0.007, 0.013, 8, 16),
        palette.matteBlackPlastic,
      );
      rib.position.set(0, 0.06 - r * 0.01, -0.41 - r * 0.06);
      g.add(rib);
    }

    // Internal wire lead from JST to boot
    const innerLead = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, -0.02, 0.38),
      new THREE.Vector3(0, 0.07, -0.3),
    ]);
    g.add(
      new THREE.Mesh(
        new THREE.TubeGeometry(innerLead, 10, 0.042, 8, false),
        palette.matteBlackPlastic,
      ),
    );

    // Flexible paracord cable sweeping cleanly forward onto desk height
    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, 0.06, -0.45),
      new THREE.Vector3(0, -0.04, -0.8),
      new THREE.Vector3(-0.04, -0.28, -1.15),
      new THREE.Vector3(0.12, -0.29, -1.65),
      new THREE.Vector3(0.48, -0.29, -2.0),
    ]);
    g.add(
      new THREE.Mesh(
        new THREE.TubeGeometry(curve, 26, 0.048, 10, false),
        palette.matteBlackPlastic,
      ),
    );

    // Coaxial cylindrical EMI ferrite bead strictly aligned along the curve tangent!
    const ferriteT = 0.72;
    const fPos = curve.getPointAt(ferriteT);
    const fTan = curve.getTangentAt(ferriteT).normalize();
    const ferrite = new THREE.Mesh(
      new THREE.CylinderGeometry(0.095, 0.095, 0.28, 14),
      palette.matteBlackPlastic,
    );
    ferrite.position.copy(fPos);
    ferrite.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), fTan);
    g.add(ferrite);

    // Detailed USB Type-A Connector aligned along curve end tangent
    const endTan = curve.getTangentAt(1).normalize();
    const usbGroup = new THREE.Group();
    usbGroup.position.copy(curve.getPointAt(1));
    usbGroup.quaternion.setFromUnitVectors(new THREE.Vector3(0, 0, -1), endTan);

    const usbGrip = new THREE.Mesh(
      makeRoundedSlabGeometry(0.32, 0.4, 0.16, 0.045, 0.014),
      palette.matteBlackPlastic,
    );
    usbGrip.position.z = -0.18;
    usbGroup.add(usbGrip);

    const usbShield = new THREE.Mesh(
      new THREE.BoxGeometry(0.26, 0.1, 0.32),
      palette.nickelSteel,
    );
    usbShield.position.z = -0.52;
    usbGroup.add(usbShield);

    const usbTongue = new THREE.Mesh(
      new THREE.BoxGeometry(0.2, 0.042, 0.26),
      palette.accentBlue,
    );
    usbTongue.position.set(0, 0.016, -0.53);
    usbGroup.add(usbTongue);

    for (const px of [-0.07, -0.023, 0.023, 0.07]) {
      const contact = new THREE.Mesh(
        new THREE.BoxGeometry(0.025, 0.014, 0.2),
        palette.goldPin,
      );
      contact.position.set(px, -0.01, -0.54);
      usbGroup.add(contact);
    }

    g.add(usbGroup);

    parts.push(
      registerComponentPart(root, partMeta(device, 'mouse-cable'), g, {
        x: 0,
        y: -0.06,
        z: -1.42,
      }),
    );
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

  // 15. Modular Circular Metal Tuning Weight Puck (nested cleanly inside lower rear bay)
  {
    const g = new THREE.Group();
    const puck = new THREE.Mesh(
      new THREE.CylinderGeometry(0.3, 0.3, 0.075, 28),
      palette.brassWeight,
    );
    g.add(puck);

    const outerCollar = new THREE.Mesh(
      new THREE.TorusGeometry(0.3, 0.026, 10, 28),
      palette.rubberDark,
    );
    outerCollar.rotation.x = Math.PI / 2;
    g.add(outerCollar);

    const centerDisc = new THREE.Mesh(
      new THREE.CylinderGeometry(0.15, 0.15, 0.084, 20),
      palette.brushedAluminum,
    );
    g.add(centerDisc);

    const gripBar = new THREE.Mesh(
      new THREE.BoxGeometry(0.38, 0.024, 0.055),
      palette.slatePlastic,
    );
    gripBar.position.y = 0.04;
    g.add(gripBar);

    parts.push(
      registerComponentPart(root, partMeta(device, 'mouse-weight'), g, {
        x: 0,
        y: -0.24,
        z: 0.86,
      }),
    );
  }

  // 16. Contoured Lower Base Chassis & Virgin PTFE Teflon Skates
  {
    const g = new THREE.Group();

    const floor = new THREE.Mesh(
      makeMouseContourSlabGeometry(0.99, 0.1, 0.016, false),
      palette.matteBlackPlastic,
    );
    g.add(floor);

    // Contoured sidewall meeting sculpted upper shell flush at y = -0.10
    const wallRim = new THREE.Mesh(
      makeMouseContourSlabGeometry(0.985, 0.21, 0.014, true),
      palette.matteBlackPlastic,
    );
    wallRim.position.y = 0.105;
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

    const weightBay = new THREE.Mesh(
      new THREE.TorusGeometry(0.34, 0.03, 10, 26),
      palette.matteBlackPlastic,
    );
    weightBay.rotation.x = Math.PI / 2;
    weightBay.position.set(0, 0.055, 0.86);
    g.add(weightBay);

    const sliderTrack = new THREE.Mesh(
      new THREE.BoxGeometry(0.15, 0.018, 0.28),
      palette.rubberDark,
    );
    sliderTrack.position.set(0.45, -0.044, 0.14);
    g.add(sliderTrack);

    const sliderSwitch = new THREE.Mesh(
      new THREE.BoxGeometry(0.11, 0.024, 0.11),
      palette.accentTeal,
    );
    sliderSwitch.position.set(0.45, -0.052, 0.1);
    g.add(sliderSwitch);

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
  const screwed = ([[-0.5, -0.84, 'mouse-left-btn'], [0.5, -0.84, 'mouse-right-btn'], [-0.48, 0.88, 'mouse-shell'], [0.48, 0.88, 'mouse-shell']] as const)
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
    axes: [...screwed, ...mounted],
    dispose: () => {
      disposeHardwareModel({ root, parts, dispose: () => {} });
      body.dispose();
    },
  };
}


