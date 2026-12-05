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
import { BOARD_UNITS_X, BOARD_UNITS_Y, buildKeyLayout } from './keyboardLayout.js';
import {
  CAP_BOTTOM,
  CAP_HEIGHT,
  UNIT,
  keyMatrix,
  makeDiodeGeometry,
  makeGlowGeometry,
  makeKeycapGeometry,
  makeLegends,
  placeKey,
  type PlacedKey,
} from './keyboardParts.js';
import { keyboardBehaviour } from './keyboardTyping.js';

const PLATE_WIDTH = BOARD_UNITS_X * UNIT + 0.1;
const PLATE_DEPTH = BOARD_UNITS_Y * UNIT + 0.1;

/**
 * Builds a full-size mechanical keyboard in 9 parts: printed key caps, stabilizers, switches,
 * the lit switch plate, foam, the board with its diodes, the controller, the USB-C board and the case.
 */
export function buildKeyboardModel(
  device: HardwareDeviceMeta,
  palette: MaterialPalette,
): BuiltHardwareModel {
  const root = new THREE.Group();
  const parts: BuiltComponentPart[] = [];
  const keys: PlacedKey[] = buildKeyLayout().map(placeKey);
  const legends = makeLegends(keys);

  // Each part takes its own copy of these, so the originals are freed together with the model
  const caseMetal = palette.brushedAluminum.clone();
  caseMetal.color.set(0x2b2f36);
  caseMetal.roughness = 0.42;
  const plateMetal = palette.brushedAluminum.clone();
  plateMetal.color.set(0x565d67);
  const modifier = palette.matteBlackPlastic.clone();
  modifier.color.set(0x333943);
  const light = new THREE.MeshBasicMaterial({ vertexColors: true, toneMapped: false });
  const glow = new THREE.MeshBasicMaterial({ vertexColors: true, toneMapped: false, transparent: true, opacity: 0.88 });
  const print = new THREE.MeshBasicMaterial({
    map: legends.texture,
    vertexColors: true,
    toneMapped: false,
    transparent: true,
    depthWrite: false,
  });

  // What moves when the keyboard is typed on
  const caps: THREE.InstancedMesh[] = [];
  const legendMesh = new THREE.Mesh(legends.geometry, print);
  const glowGeometry = makeGlowGeometry(keys, 0.019);
  const leds: THREE.Mesh[] = [];

  // 1. Key caps with their printed legends (one instanced mesh for the keys that share a colour and a size)
  {
    const g = new THREE.Group();
    const toneMats = {
      alpha: palette.matteBlackPlastic,
      mod: modifier,
      accent: palette.accentTerracotta,
    };
    const groups = new Map<string, PlacedKey[]>();
    for (const placed of keys) {
      const name = `${placed.key.tone} ${placed.width.toFixed(3)} ${placed.depth.toFixed(3)}`;
      groups.set(name, [...(groups.get(name) ?? []), placed]);
    }
    for (const group of groups.values()) {
      const first = group[0];
      if (!first) continue;
      const mesh = new THREE.InstancedMesh(makeKeycapGeometry(first.width, first.depth), toneMats[first.key.tone], group.length);
      group.forEach((placed, i) => {
        mesh.setMatrixAt(i, keyMatrix(placed));
        mesh.setColorAt(i, new THREE.Color(1, 1, 1));
      });
      mesh.instanceMatrix.needsUpdate = true;
      mesh.computeBoundingSphere();
      mesh.userData.keys = group.map(placed => keys.indexOf(placed));
      caps.push(mesh);
      g.add(mesh);
    }
    g.add(legendMesh);
    parts.push(registerComponentPart(root, partMeta(device, 'kb-keycaps'), g, { x: 0, y: CAP_BOTTOM + CAP_HEIGHT / 2, z: 0 }));
  }

  // 2. Stabilizers under the wide and the tall keys
  {
    const g = new THREE.Group();
    for (const { key, x, z } of keys) {
      if (key.w < 2 && key.h < 2) continue;
      const tall = key.h > 1;
      const span = key.w > 5 ? 1.5 : 0.36;
      const stabilizer = new THREE.Group();
      const wire = new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.014, span, 8), palette.nickelSteel);
      wire.rotation.z = Math.PI / 2;
      wire.position.set(0, 0.03, -0.1);
      stabilizer.add(wire);
      for (const side of [-1, 1]) {
        const housing = new THREE.Mesh(new THREE.BoxGeometry(0.085, 0.13, 0.19), palette.slatePlastic);
        housing.position.x = side * (span / 2);
        stabilizer.add(housing);
        const stem = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.07, 0.05), palette.accentTerracotta);
        stem.position.set(side * (span / 2), 0.09, 0);
        stabilizer.add(stem);
      }
      stabilizer.position.set(x, 0, z);
      if (tall) stabilizer.rotation.y = Math.PI / 2;
      g.add(stabilizer);
    }
    parts.push(registerComponentPart(root, partMeta(device, 'kb-stabs'), g, { x: 0, y: 0.2, z: 0 }));
  }

  // 3. Mechanical switches: dark housings, coloured stems and gold contact pins
  const stems = new THREE.InstancedMesh(new THREE.BoxGeometry(0.075, 0.1, 0.075), palette.accentTeal, keys.length);
  {
    const g = new THREE.Group();
    const housings = new THREE.InstancedMesh(new THREE.BoxGeometry(0.2, 0.14, 0.2), palette.matteBlackPlastic, keys.length);
    const pins = new THREE.InstancedMesh(new THREE.BoxGeometry(0.025, 0.1, 0.025), palette.goldPin, keys.length);
    const matrix = new THREE.Matrix4();
    keys.forEach(({ x, z }, i) => {
      housings.setMatrixAt(i, matrix.makeTranslation(x, 0, z));
      stems.setMatrixAt(i, matrix.makeTranslation(x, 0.09, z));
      pins.setMatrixAt(i, matrix.makeTranslation(x + 0.03, -0.12, z));
    });
    for (const mesh of [housings, stems, pins]) {
      mesh.instanceMatrix.needsUpdate = true;
      mesh.computeBoundingSphere();
      g.add(mesh);
    }
    parts.push(registerComponentPart(root, partMeta(device, 'kb-switches'), g, { x: 0, y: 0.205, z: 0 }));
  }

  // 4. Aluminum switch plate with one cutout for each switch, the backlight and the indicator lights
  {
    const g = new THREE.Group();
    const outer = new THREE.Shape();
    outer.moveTo(-PLATE_WIDTH / 2, -PLATE_DEPTH / 2);
    outer.lineTo(PLATE_WIDTH / 2, -PLATE_DEPTH / 2);
    outer.lineTo(PLATE_WIDTH / 2, PLATE_DEPTH / 2);
    outer.lineTo(-PLATE_WIDTH / 2, PLATE_DEPTH / 2);
    outer.closePath();
    // Shape Y maps to world Z after the rotateX below
    for (const { x, z } of keys) {
      const hole = new THREE.Path();
      const s = 0.105;
      hole.moveTo(x - s, z - s);
      hole.lineTo(x - s, z + s);
      hole.lineTo(x + s, z + s);
      hole.lineTo(x + s, z - s);
      hole.closePath();
      outer.holes.push(hole);
    }
    const plateGeometry = new THREE.ExtrudeGeometry(outer, { depth: 0.03, bevelEnabled: false });
    plateGeometry.rotateX(Math.PI / 2);
    plateGeometry.center();
    g.add(new THREE.Mesh(plateGeometry, plateMetal));
    g.add(new THREE.Mesh(glowGeometry, glow));

    // Num Lock, Caps Lock and Scroll Lock above the number pad
    const panelZ = (0.5 - BOARD_UNITS_Y / 2) * UNIT;
    const panel = new THREE.Mesh(makeRoundedSlabGeometry(1.16, 0.25, 0.115, 0.04, 0.012), palette.softGraphite);
    panel.position.set(2.775, 0.072, panelZ);
    g.add(panel);
    for (const offset of [-0.3, 0, 0.3]) {
      const led = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.016, 0.045), palette.ledGlowGreen);
      led.position.set(2.775 + offset, 0.134, panelZ);
      leds.push(led);
      g.add(led);
    }
    parts.push(registerComponentPart(root, partMeta(device, 'kb-plate'), g, { x: 0, y: 0.12, z: 0 }));
  }

  // 4. Poron Acoustic Dampening Foam
  {
    const g = new THREE.Group();
    const foam = new THREE.Mesh(
      makeRoundedSlabGeometry(PLATE_WIDTH - 0.06, PLATE_DEPTH - 0.06, 0.03, 0.06, 0.006),
      palette.poronFoam,
    );
    g.add(foam);
    parts.push(registerComponentPart(root, partMeta(device, 'kb-foam'), g, { x: 0, y: 0.085, z: 0 }));
  }

  // 5. Hot-Swap Diode-Matrix PCB
  {
    const g = new THREE.Group();
    const board = new THREE.Mesh(
      makeRoundedSlabGeometry(PLATE_WIDTH - 0.03, PLATE_DEPTH - 0.03, 0.04, 0.08, 0.008),
      palette.pcbDark,
    );
    g.add(board);

    // Hot-swap sockets under the board and a light-emitting diode on top of it for every key
    const sockGeo = new THREE.BoxGeometry(0.15, 0.025, 0.075);
    const sockets = new THREE.InstancedMesh(sockGeo, palette.goldPin, keys.length);
    const matrix = new THREE.Matrix4();
    keys.forEach(({ x, z }, i) => sockets.setMatrixAt(i, matrix.makeTranslation(x, -0.03, z)));
    sockets.instanceMatrix.needsUpdate = true;
    sockets.computeBoundingSphere();
    g.add(sockets);
    g.add(new THREE.Mesh(makeDiodeGeometry(keys, 0.023), light));

    parts.push(registerComponentPart(root, partMeta(device, 'kb-pcb'), g, { x: 0, y: 0.045, z: 0 }));
  }

  // 6. Keyboard ARM MCU Controller
  {
    const g = buildIcPackage(0.68, 0.04, 0.68, 10, 10, 'ARM M4', 'QMK 1kHz', palette);
    parts.push(registerComponentPart(root, partMeta(device, 'kb-mcu'), g, { x: -1.7, y: 0.085, z: -0.42 }));
  }

  // 7. USB-C Daughterboard
  {
    const g = new THREE.Group();
    const subPcb = new THREE.Mesh(
      makeRoundedSlabGeometry(0.92, 0.56, 0.03, 0.05, 0.006),
      palette.pcbGreen,
    );
    g.add(subPcb);

    const usbPort = new THREE.Mesh(
      makeRoundedSlabGeometry(0.38, 0.34, 0.085, 0.06, 0.012),
      palette.nickelSteel,
    );
    usbPort.position.set(0, 0.058, -0.18);
    g.add(usbPort);

    const mouth = new THREE.Mesh(new THREE.BoxGeometry(0.27, 0.042, 0.02), palette.matteBlackPlastic);
    mouth.position.set(0, 0.058, -0.352);
    g.add(mouth);

    const jst = new THREE.Mesh(
      new THREE.BoxGeometry(0.28, 0.055, 0.14),
      palette.whitePlastic,
    );
    jst.position.set(0, 0.04, 0.14);
    g.add(jst);

    parts.push(registerComponentPart(root, partMeta(device, 'kb-usbc'), g, { x: -2.1, y: 0.015, z: -0.725 }));
  }

  // 8. CNC Machined Aluminum Bottom Case with Brass Weight. It is a flat tray: its rim ends just above
  //    the switch plate and the key caps sit right over it, about as high as the case itself.
  {
    const g = new THREE.Group();
    const base = new THREE.Mesh(
      makeRoundedSlabGeometry(PLATE_WIDTH + 0.09, PLATE_DEPTH + 0.09, 0.035, 0.08, 0.006),
      caseMetal,
    );
    base.position.y = -0.0175;
    g.add(base);

    // The wall around the plate, the switches and the board
    const outline = (path: THREE.Path, w: number, d: number, r: number) => {
      path.moveTo(-w / 2 + r, -d / 2);
      path.lineTo(w / 2 - r, -d / 2);
      path.quadraticCurveTo(w / 2, -d / 2, w / 2, -d / 2 + r);
      path.lineTo(w / 2, d / 2 - r);
      path.quadraticCurveTo(w / 2, d / 2, w / 2 - r, d / 2);
      path.lineTo(-w / 2 + r, d / 2);
      path.quadraticCurveTo(-w / 2, d / 2, -w / 2, d / 2 - r);
      path.lineTo(-w / 2, -d / 2 + r);
      path.quadraticCurveTo(-w / 2, -d / 2, -w / 2 + r, -d / 2);
    };
    const ring = new THREE.Shape();
    outline(ring, PLATE_WIDTH + 0.14, PLATE_DEPTH + 0.14, 0.1);
    const inside = new THREE.Path();
    outline(inside, PLATE_WIDTH + 0.03, PLATE_DEPTH + 0.03, 0.05);
    ring.holes.push(inside);
    const wallGeo = new THREE.ExtrudeGeometry(ring, {
      depth: 0.175,
      bevelEnabled: true,
      bevelSize: 0.015,
      bevelThickness: 0.015,
      bevelSegments: 3,
      curveSegments: 12,
    });
    wallGeo.rotateX(-Math.PI / 2);
    const wall = new THREE.Mesh(wallGeo, caseMetal);
    wall.position.y = -0.02;
    g.add(wall);

    // Embedded brass acoustic weight strip on bottom
    const weight = new THREE.Mesh(
      makeRoundedSlabGeometry(3.6, 0.9, 0.04, 0.08, 0.01),
      palette.brassWeight,
    );
    weight.position.set(0, -0.019, 0);
    g.add(weight);

    parts.push(registerComponentPart(root, partMeta(device, 'kb-case'), g, { x: 0, y: 0, z: 0 }));
  }

  // The corners of the key caps sit over the corners of the case
  const corners: Array<[number, number]> = [[-3.36, -0.96], [3.36, -0.96], [-3.36, 0.96], [3.36, 0.96]];

  return {
    root,
    parts,
    behaviour: keyboardBehaviour({ keys, caps, stems, legends: legendMesh, glow: glowGeometry, leds }),
    axes: [
      ...corners.map(([x, z]) => ({ from: 'kb-case', fromPoint: [x, 0.02, z] as [number, number, number], to: 'kb-keycaps', toPoint: [x, CAP_BOTTOM + 0.02, z] as [number, number, number] })),
      { from: 'kb-pcb', fromPoint: [-1.7, 0.045, -0.42], to: 'kb-mcu', toPoint: [-1.7, 0.085, -0.42] },
      { from: 'kb-case', fromPoint: [-2.1, -0.02, -0.725], to: 'kb-usbc', toPoint: [-2.1, 0.015, -0.725] },
    ],
    dispose: () => {
      disposeHardwareModel({ root, parts, dispose: () => {} });
      for (const item of [caseMetal, plateMetal, modifier, light, glow, print, legends.texture]) item.dispose();
    },
  };
}


