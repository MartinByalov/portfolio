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
import { addPowerButton, makeScreen, monitorBehaviour } from './monitorPower.js';

/** Creates a rounded rectangular hollow frame centered on X/Y with depth along Z. */
function makeHollowRectFrame(
  outerW: number,
  outerH: number,
  innerW: number,
  innerH: number,
  depth: number,
  outerRadius = 0.08,
  bevel = 0.016,
  bottomExtra = 0,
  innerOffsetY = 0,
): THREE.ExtrudeGeometry {
  const hw = outerW / 2;
  const topY = outerH / 2;
  const botY = -outerH / 2 - bottomExtra;
  const r = Math.min(outerRadius, hw * 0.4, outerH * 0.4);

  const shape = new THREE.Shape();
  shape.moveTo(-hw + r, botY);
  shape.lineTo(hw - r, botY);
  shape.quadraticCurveTo(hw, botY, hw, botY + r);
  shape.lineTo(hw, topY - r);
  shape.quadraticCurveTo(hw, topY, hw - r, topY);
  shape.lineTo(-hw + r, topY);
  shape.quadraticCurveTo(-hw, topY, -hw, topY - r);
  shape.lineTo(-hw, botY + r);
  shape.quadraticCurveTo(-hw, botY, -hw + r, botY);

  const iw = innerW / 2;
  const ih = innerH / 2;
  const hole = new THREE.Path();
  hole.moveTo(-iw, -ih + innerOffsetY);
  hole.lineTo(-iw, ih + innerOffsetY);
  hole.lineTo(iw, ih + innerOffsetY);
  hole.lineTo(iw, -ih + innerOffsetY);
  hole.closePath();
  shape.holes.push(hole);

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: Math.max(0.01, depth - bevel * 2),
    bevelEnabled: bevel > 0,
    bevelSize: bevel,
    bevelThickness: bevel,
    bevelSegments: 2,
    curveSegments: 8,
  });
  geo.center();
  return geo;
}

/** Creates a contoured flat ribbon strip swept smoothly in X-Y and extruded along ribbon width. */
function makeRibbonCurveGeometry(
  points: Array<[number, number]>,
  thickness: number,
  ribbonWidth: number,
): THREE.ExtrudeGeometry {
  const curve = new THREE.CatmullRomCurve3(points.map(([x, y]) => new THREE.Vector3(x, y, 0)));
  const samples = 28;
  const pts = curve.getPoints(samples);
  const topSide: THREE.Vector2[] = [];
  const botSide: THREE.Vector2[] = [];
  const halfT = thickness * 0.5;

  for (let i = 0; i < pts.length; i++) {
    const prev = pts[Math.max(0, i - 1)];
    const next = pts[Math.min(pts.length - 1, i + 1)];
    const tx = next.x - prev.x;
    const ty = next.y - prev.y;
    const len = Math.hypot(tx, ty) || 1;
    const nx = -ty / len;
    const ny = tx / len;
    topSide.push(new THREE.Vector2(pts[i].x + nx * halfT, pts[i].y + ny * halfT));
    botSide.push(new THREE.Vector2(pts[i].x - nx * halfT, pts[i].y - ny * halfT));
  }

  const shape = new THREE.Shape();
  shape.moveTo(topSide[0].x, topSide[0].y);
  for (let i = 1; i < topSide.length; i++) shape.lineTo(topSide[i].x, topSide[i].y);
  for (let i = botSide.length - 1; i >= 0; i--) shape.lineTo(botSide[i].x, botSide[i].y);
  shape.closePath();

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: ribbonWidth,
    bevelEnabled: false,
    steps: 1,
  });
  geo.translate(0, 0, -ribbonWidth * 0.5);
  return geo;
}

/** Creates a contoured X-profile VESA 100x100 mount plate with central swivel bore & 4 corner holes. */
function makeVesaPlateGeometry(size: number, thickness: number): THREE.ExtrudeGeometry {
  const h = size * 0.5;
  const waist = size * 0.31;
  const ear = h * 0.88;
  const shape = new THREE.Shape();

  shape.moveTo(-ear, -h);
  shape.quadraticCurveTo(0, -waist * 1.15, ear, -h);
  shape.quadraticCurveTo(h, -h, h, -ear);
  shape.quadraticCurveTo(waist * 1.15, 0, h, ear);
  shape.quadraticCurveTo(h, h, ear, h);
  shape.quadraticCurveTo(0, waist * 1.15, -ear, h);
  shape.quadraticCurveTo(-h, h, -h, ear);
  shape.quadraticCurveTo(-waist * 1.15, 0, -h, -ear);
  shape.quadraticCurveTo(-h, -h, -ear, -h);

  const centerHole = new THREE.Path();
  centerHole.absarc(0, 0, size * 0.14, 0, Math.PI * 2, true);
  shape.holes.push(centerHole);

  for (const [hx, hy] of [
    [-0.46, -0.46],
    [0.46, -0.46],
    [-0.46, 0.46],
    [0.46, 0.46],
  ]) {
    const hole = new THREE.Path();
    hole.absarc(hx, hy, 0.038, 0, Math.PI * 2, true);
    shape.holes.push(hole);
  }

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: thickness,
    bevelEnabled: true,
    bevelSize: 0.012,
    bevelThickness: 0.012,
    bevelSegments: 2,
    curveSegments: 12,
  });
  geo.center();
  return geo;
}

/** Creates a tapered brushed aluminum stand column with an oval cable pass-through window. */
function makeStandNeckGeometry(): THREE.ExtrudeGeometry {
  const topW = 0.31;
  const botW = 0.42;
  const topY = 1.06;
  const botY = -1.04;
  const r = 0.05;

  const shape = new THREE.Shape();
  shape.moveTo(-botW * 0.5 + r, botY);
  shape.lineTo(botW * 0.5 - r, botY);
  shape.quadraticCurveTo(botW * 0.5, botY, botW * 0.5, botY + r);
  shape.lineTo(topW * 0.5, topY - r);
  shape.quadraticCurveTo(topW * 0.5, topY, topW * 0.5 - r, topY);
  shape.lineTo(-topW * 0.5 + r, topY);
  shape.quadraticCurveTo(-topW * 0.5, topY, -topW * 0.5, topY - r);
  shape.lineTo(-botW * 0.5, botY + r);
  shape.quadraticCurveTo(-botW * 0.5, botY, -botW * 0.5 + r, botY);

  const rx = 0.082;
  const ry = 0.21;
  const cy = -0.34;
  const hole = new THREE.Path();
  hole.moveTo(-rx, cy - ry + rx);
  hole.absarc(0, cy - ry + rx, rx, Math.PI, 0, false);
  hole.lineTo(rx, cy + ry - rx);
  hole.absarc(0, cy + ry - rx, rx, 0, Math.PI, false);
  hole.closePath();
  shape.holes.push(hole);

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: 0.14,
    bevelEnabled: true,
    bevelSize: 0.014,
    bevelThickness: 0.014,
    bevelSegments: 2,
    curveSegments: 10,
  });
  geo.center();
  return geo;
}

/**
 * Flush-seated machine screw with Phillips drive cross-slot.
 * Origin sits cleanly at the underside of the head flange (z = 0) with the flat head on -Z
 * and the threaded shaft extending forward (+Z) into the mounting boss.
 */
function makeSeatedMachineScrew(
  headMat: THREE.Material,
  slotMat: THREE.Material,
  shaftMat: THREE.Material,
  scale = 1,
  withShaft = true,
): THREE.Group {
  const g = new THREE.Group();
  const headH = 0.014 * scale;
  const headR = 0.034 * scale;

  const head = new THREE.Mesh(
    new THREE.CylinderGeometry(headR * 0.92, headR, headH, 14),
    headMat,
  );
  head.rotation.x = Math.PI / 2;
  head.position.z = -headH * 0.5;
  g.add(head);

  // Phillips drive cross slot recessed slightly on the -Z face
  const slotA = new THREE.Mesh(
    new THREE.BoxGeometry(headR * 1.15, 0.009 * scale, 0.004 * scale),
    slotMat,
  );
  slotA.position.z = -headH - 0.001 * scale;
  g.add(slotA);

  const slotB = new THREE.Mesh(
    new THREE.BoxGeometry(0.009 * scale, headR * 1.15, 0.004 * scale),
    slotMat,
  );
  slotB.position.z = -headH - 0.001 * scale;
  g.add(slotB);

  if (withShaft) {
    const shaftLen = 0.052 * scale;
    const shaft = new THREE.Mesh(
      new THREE.CylinderGeometry(0.014 * scale, 0.012 * scale, shaftLen, 10),
      shaftMat,
    );
    shaft.rotation.x = Math.PI / 2;
    shaft.position.z = shaftLen * 0.5;
    g.add(shaft);
  }
  return g;
}

/**
 * Builds the 15-part 3D IPS LCD Monitor with realistic modern slim proportions,
 * clean interior packaging (zero protruding bolts when assembled), and strict
 * physical front-to-back disassembly order.
 */
export function buildMonitorModel(
  device: HardwareDeviceMeta,
  palette: MaterialPalette,
): BuiltHardwareModel {
  const root = new THREE.Group();

  const parts: BuiltComponentPart[] = [];

  const screenW = 4.4;
  const screenH = 2.65;
  const panelY = 0.56;
  const screen = makeScreen(screenW - 0.06, screenH - 0.06);
  const powerAt = new THREE.Vector3(screenW * 0.468, -screenH * 0.5 - 0.06, 0.045);

  // 1. Front Outer Frame (slim 3-sided modern bezel + lower chin with OSD tactile controls & logo badge)
  {
    const g = new THREE.Group();
    const bezelGeo = makeHollowRectFrame(
      screenW + 0.16,
      screenH + 0.16,
      screenW - 0.04,
      screenH - 0.04,
      0.08,
      0.055,
      0.012,
      0.09,
      0.045,
    );
    const bezel = new THREE.Mesh(bezelGeo, palette.matteBlackPlastic);
    g.add(bezel);

    // Recessed stepped inner aperture trim
    const innerTrim = new THREE.Mesh(
      makeHollowRectFrame(
        screenW + 0.01,
        screenH + 0.01,
        screenW - 0.06,
        screenH - 0.06,
        0.026,
        0.015,
        0.004,
      ),
      palette.slatePlastic,
    );
    innerTrim.position.set(0, 0.045, 0.024);
    g.add(innerTrim);

    // Subtle brushed-aluminum bottom chin brand plate
    const brandBar = new THREE.Mesh(
      new THREE.BoxGeometry(0.32, 0.026, 0.008),
      palette.nickelSteel,
    );
    brandBar.position.set(0, -screenH * 0.5 - 0.058, 0.042);
    g.add(brandBar);

    // Bottom-right power indicator LED & flush OSD micro-buttons
    const pwrLed = new THREE.Mesh(
      new THREE.BoxGeometry(0.048, 0.016, 0.012),
      palette.ledGlowGreen,
    );
    pwrLed.position.set(screenW * 0.425, -screenH * 0.5 - 0.06, 0.038);
    pwrLed.userData.powerLight = true;
    addPowerButton(g, powerAt.x, powerAt.y, palette.nickelSteel, palette.matteBlackPlastic);
    g.add(pwrLed);

    for (let i = 0; i < 4; i++) {
      const btn = new THREE.Mesh(
        new THREE.BoxGeometry(0.052, 0.016, 0.012),
        palette.slatePlastic,
      );
      btn.position.set(screenW * 0.24 + i * 0.11, -screenH * 0.5 - 0.06, 0.038);
      g.add(btn);
    }

    parts.push(
      registerComponentPart(root, partMeta(device, 'mon-bezel'), g, {
        x: 0,
        y: panelY - 0.045,
        z: 0.09,
      }),
    );
  }

  // 2. LCD Display Panel (obsidian anti-glare polarized glass + T-Con source PCB & 6 copper COF flex drivers)
  {
    const g = new THREE.Group();
    const panel = new THREE.Mesh(
      new THREE.BoxGeometry(screenW - 0.04, screenH - 0.04, 0.024),
      [
        palette.slatePlastic,
        palette.slatePlastic,
        palette.slatePlastic,
        palette.slatePlastic,
        palette.lcdDisplay,
        palette.matteBlackPlastic,
      ],
    );
    g.add(panel);
    screen.mesh.position.z = 0.0135;
    g.add(screen.mesh);

    const edgeRim = new THREE.Mesh(
      makeHollowRectFrame(screenW, screenH, screenW - 0.08, screenH - 0.08, 0.028, 0.015, 0.003),
      palette.nickelSteel,
    );
    g.add(edgeRim);

    // Bottom green source-driver PCB strip + decoupling MLCC caps + FFC bridge header
    const cofStrip = new THREE.Mesh(
      new THREE.BoxGeometry(screenW * 0.84, 0.095, 0.016),
      palette.pcbGreen,
    );
    cofStrip.position.set(0, -screenH * 0.5 - 0.025, -0.014);
    g.add(cofStrip);

    const tconSocket = new THREE.Mesh(
      new THREE.BoxGeometry(0.32, 0.042, 0.02),
      palette.whitePlastic,
    );
    tconSocket.position.set(0, -screenH * 0.5 - 0.028, -0.024);
    g.add(tconSocket);

    for (let i = -2.5; i <= 2.5; i += 1) {
      const ribbon = new THREE.Mesh(
        new THREE.BoxGeometry(0.15, 0.14, 0.008),
        palette.copperCoil,
      );
      ribbon.position.set(i * 0.62, -screenH * 0.5 + 0.01, -0.012);
      g.add(ribbon);

      const cofIc = new THREE.Mesh(
        new THREE.BoxGeometry(0.085, 0.034, 0.012),
        palette.siliconEpoxy,
      );
      cofIc.position.set(i * 0.62, -screenH * 0.5 - 0.008, -0.02);
      g.add(cofIc);

      const cap = buildSmdCapacitor(0.042, 0.018, 0.018, palette);
      cap.position.set(i * 0.62 + 0.18, -screenH * 0.5 - 0.025, -0.024);
      g.add(cap);
    }

    parts.push(
      registerComponentPart(root, partMeta(device, 'mon-lcd'), g, {
        x: 0,
        y: panelY,
        z: 0.042,
      }),
    );
  }

  // 3. Diffuser Sheets (dual stacked micro-prismatic optical films with registration alignment tabs)
  {
    const g = new THREE.Group();
    const befSheet = new THREE.Mesh(
      new THREE.BoxGeometry(screenW - 0.12, screenH - 0.12, 0.009),
      palette.diffuserSheet,
    );
    befSheet.position.z = 0.008;
    befSheet.renderOrder = 3;
    g.add(befSheet);

    const matteDiffuser = new THREE.Mesh(
      new THREE.BoxGeometry(screenW - 0.1, screenH - 0.1, 0.009),
      palette.diffuserSheet,
    );
    matteDiffuser.position.z = -0.008;
    matteDiffuser.renderOrder = 2;
    g.add(matteDiffuser);

    for (const tx of [-1.45, 1.45]) {
      const tab = new THREE.Mesh(
        new THREE.BoxGeometry(0.18, 0.055, 0.012),
        palette.whitePlastic,
      );
      tab.position.set(tx, (screenH - 0.1) * 0.5 + 0.02, 0);
      g.add(tab);
    }

    parts.push(
      registerComponentPart(root, partMeta(device, 'mon-diffuser'), g, {
        x: 0,
        y: panelY,
        z: 0.018,
      }),
    );
  }

  // 4. Light Guide Plate (PMMA optical acrylic slab with laser dot matrix & polished edge catchlight)
  {
    const g = new THREE.Group();
    const lgp = new THREE.Mesh(
      new THREE.BoxGeometry(screenW - 0.12, screenH - 0.12, 0.03),
      palette.lgpAcrylic,
    );
    lgp.renderOrder = 2;
    g.add(lgp);

    const edgeLip = new THREE.Mesh(
      makeHollowRectFrame(
        screenW - 0.1,
        screenH - 0.1,
        screenW - 0.16,
        screenH - 0.16,
        0.032,
        0.015,
        0.003,
      ),
      palette.frostedClear,
    );
    edgeLip.renderOrder = 2;
    g.add(edgeLip);

    parts.push(
      registerComponentPart(root, partMeta(device, 'mon-lgp'), g, {
        x: 0,
        y: panelY,
        z: -0.004,
      }),
    );
  }

  // 5. Reflector Film (high-reflectivity micro-voided white PET sheet with folded light-trap rim)
  {
    const g = new THREE.Group();
    const reflector = new THREE.Mesh(
      new THREE.BoxGeometry(screenW - 0.12, screenH - 0.12, 0.01),
      palette.reflectorFilm,
    );
    g.add(reflector);

    const borderRim = new THREE.Mesh(
      makeHollowRectFrame(
        screenW - 0.08,
        screenH - 0.08,
        screenW - 0.18,
        screenH - 0.18,
        0.012,
        0.012,
        0.003,
      ),
      palette.whitePlastic,
    );
    g.add(borderRim);

    parts.push(
      registerComponentPart(root, partMeta(device, 'mon-reflector'), g, {
        x: 0,
        y: panelY,
        z: -0.023,
      }),
    );
  }

  // 6. LED Backlight Strip (4-sided perimeter MCPCB ring + 38 SMD LED emitters + 2-pin JST header)
  {
    const g = new THREE.Group();
    const stripW = screenW - 0.06;
    const stripH = screenH - 0.06;
    const stripRing = new THREE.Mesh(
      makeHollowRectFrame(stripW, stripH, stripW - 0.18, stripH - 0.18, 0.022, 0.02, 0.003),
      palette.whitePlastic,
    );
    g.add(stripRing);

    const ledPositions: Array<{ x: number; y: number; rotZ: number }> = [];
    const topCols = 13;
    for (let i = 0; i < topCols; i++) {
      const lx = -stripW * 0.44 + (stripW * 0.88 * i) / (topCols - 1);
      ledPositions.push({ x: lx, y: stripH * 0.5 - 0.045, rotZ: 0 });
      ledPositions.push({ x: lx, y: -stripH * 0.5 + 0.045, rotZ: 0 });
    }
    const sideRows = 6;
    for (let j = 0; j < sideRows; j++) {
      const ly = -stripH * 0.36 + (stripH * 0.72 * j) / (sideRows - 1);
      ledPositions.push({ x: -stripW * 0.5 + 0.045, y: ly, rotZ: Math.PI / 2 });
      ledPositions.push({ x: stripW * 0.5 - 0.045, y: ly, rotZ: Math.PI / 2 });
    }

    const ledCarrierGeo = new THREE.BoxGeometry(0.085, 0.048, 0.016);
    const ledDieGeo = new THREE.BoxGeometry(0.058, 0.032, 0.02);
    const carrierInst = new THREE.InstancedMesh(ledCarrierGeo, palette.solderSilver, ledPositions.length);
    const dieInst = new THREE.InstancedMesh(ledDieGeo, palette.ledGlowWarm, ledPositions.length);

    const dummy = new THREE.Object3D();
    ledPositions.forEach((p, idx) => {
      dummy.position.set(p.x, p.y, 0.016);
      dummy.rotation.set(0, 0, p.rotZ);
      dummy.updateMatrix();
      carrierInst.setMatrixAt(idx, dummy.matrix);

      dummy.position.set(p.x, p.y, 0.019);
      dummy.updateMatrix();
      dieInst.setMatrixAt(idx, dummy.matrix);
    });
    carrierInst.instanceMatrix.needsUpdate = true;
    dieInst.instanceMatrix.needsUpdate = true;
    carrierInst.computeBoundingBox();
    carrierInst.computeBoundingSphere();
    dieInst.computeBoundingBox();
    dieInst.computeBoundingSphere();
    g.add(carrierInst);
    g.add(dieInst);

    // Backlight 2-pin power plug on lower-right corner
    const jstPlug = new THREE.Mesh(
      new THREE.BoxGeometry(0.11, 0.075, 0.035),
      palette.offWhiteShell,
    );
    jstPlug.position.set(stripW * 0.44, -stripH * 0.44, -0.018);
    g.add(jstPlug);

    parts.push(
      registerComponentPart(root, partMeta(device, 'mon-led-strip'), g, {
        x: 0,
        y: panelY,
        z: -0.038,
      }),
    );
  }

  // 7. Metal Shielding Chassis (stamped galvanized steel pan with cable windows, ribs & flush VESA nuts)
  {
    const g = new THREE.Group();
    const chassisW = screenW - 0.02;
    const chassisH = screenH - 0.02;

    const backplate = new THREE.Mesh(
      new THREE.BoxGeometry(chassisW - 0.06, chassisH - 0.06, 0.02),
      palette.brushedAluminum,
    );
    g.add(backplate);

    const flangeRim = new THREE.Mesh(
      makeHollowRectFrame(chassisW, chassisH, chassisW - 0.14, chassisH - 0.14, 0.068, 0.03, 0.006),
      palette.nickelSteel,
    );
    flangeRim.position.z = 0.018;
    g.add(flangeRim);

    // Embossed structural stamping ribs & EMI shielding pockets
    for (const rx of [-1.25, 0, 1.25]) {
      const rib = new THREE.Mesh(
        new THREE.BoxGeometry(0.14, chassisH * 0.72, 0.016),
        palette.nickelSteel,
      );
      rib.position.set(rx, 0, 0.01);
      g.add(rib);
    }
    for (const ry of [-0.65, 0.65]) {
      const hRib = new THREE.Mesh(
        new THREE.BoxGeometry(chassisW * 0.76, 0.11, 0.016),
        palette.nickelSteel,
      );
      hRib.position.set(0, ry, 0.01);
      g.add(hRib);
    }

    // Stamped pass-through cable-routing windows for eDP & LED harness
    for (const [wx, wy, ww, wh] of [
      [-0.25, 0.35, 0.48, 0.18],
      [0.75, -0.45, 0.36, 0.2],
    ]) {
      const cutout = new THREE.Mesh(
        new THREE.BoxGeometry(ww, wh, 0.024),
        palette.matteBlackPlastic,
      );
      cutout.position.set(wx, wy, 0);
      g.add(cutout);
    }

    // Rear VESA threaded brass clinch nuts (flush against backplate)
    for (const [vx, vy] of [
      [-0.45, -0.45],
      [0.45, -0.45],
      [-0.45, 0.45],
      [0.45, 0.45],
    ]) {
      const boss = new THREE.Mesh(
        new THREE.CylinderGeometry(0.052, 0.056, 0.032, 14),
        palette.brassWeight,
      );
      boss.rotation.x = Math.PI / 2;
      boss.position.set(vx, vy, -0.016);
      g.add(boss);
    }

    parts.push(
      registerComponentPart(root, partMeta(device, 'mon-chassis'), g, {
        x: 0,
        y: panelY,
        z: -0.058,
      }),
    );
  }

  // 8. Motherboard (Main Video Scaler & Logic PCB with gold corner mounting pads, heatsink & headers)
  {
    const g = new THREE.Group();
    const pcbW = 1.76;
    const pcbH = 1.42;
    const pcb = new THREE.Mesh(new THREE.BoxGeometry(pcbW, pcbH, 0.036), palette.pcbGreen);
    g.add(pcb);

    // 4 Corner gold PCB mounting pads
    for (const [mx, my] of [
      [-pcbW * 0.44, pcbH * 0.44],
      [pcbW * 0.44, pcbH * 0.44],
      [-pcbW * 0.44, -pcbH * 0.44],
      [pcbW * 0.44, -pcbH * 0.44],
    ]) {
      const pad = new THREE.Mesh(
        new THREE.CylinderGeometry(0.044, 0.044, 0.04, 14),
        palette.goldPin,
      );
      pad.rotation.x = Math.PI / 2;
      pad.position.set(mx, my, 0);
      g.add(pad);
    }

    // Main Video Scaler SoC IC + finned anodized heatsink on +Z face
    const scalerIc = buildIcPackage(0.44, 0.055, 0.44, 8, 8, 'SCALER', '4K 165Hz', palette);
    scalerIc.rotation.x = Math.PI / 2;
    scalerIc.position.set(-0.22, 0.18, 0.042);
    g.add(scalerIc);

    const hsBase = new THREE.Mesh(
      new THREE.BoxGeometry(0.46, 0.46, 0.025),
      palette.brushedAluminum,
    );
    hsBase.position.set(0.36, 0.24, 0.03);
    g.add(hsBase);
    for (let i = -3; i <= 3; i++) {
      const fin = new THREE.Mesh(
        new THREE.BoxGeometry(0.42, 0.022, 0.058),
        palette.brushedAluminum,
      );
      fin.position.set(0.36, 0.24 + i * 0.062, 0.056);
      g.add(fin);
    }

    // DDR frame-buffer IC & SPI Flash ROM
    const ddr = buildIcPackage(0.32, 0.04, 0.19, 6, 0, 'DDR4', '256MB', palette);
    ddr.rotation.x = Math.PI / 2;
    ddr.position.set(-0.24, -0.32, 0.036);
    g.add(ddr);

    const flash = buildIcPackage(0.18, 0.035, 0.18, 4, 4, 'SPI', 'BIOS', palette);
    flash.rotation.x = Math.PI / 2;
    flash.position.set(0.16, -0.22, 0.034);
    g.add(flash);

    // Shielded ferrite power inductors & solid polymer capacitors
    for (const [lx, ly] of [
      [-0.64, 0.44],
      [-0.64, 0.16],
      [0.66, -0.2],
    ]) {
      const choke = new THREE.Mesh(
        new THREE.BoxGeometry(0.17, 0.17, 0.055),
        palette.slatePlastic,
      );
      choke.position.set(lx, ly, 0.044);
      g.add(choke);
    }

    for (const [cx, cy] of [
      [-0.64, -0.18],
      [-0.64, -0.42],
      [0.44, -0.34],
      [0.44, -0.52],
    ]) {
      const cap = new THREE.Mesh(
        new THREE.CylinderGeometry(0.056, 0.056, 0.068, 14),
        palette.solderSilver,
      );
      cap.rotation.x = Math.PI / 2;
      cap.position.set(cx, cy, 0.048);
      g.add(cap);

      const capRing = new THREE.Mesh(
        new THREE.CylinderGeometry(0.058, 0.058, 0.018, 14),
        palette.accentBlue,
      );
      capRing.rotation.x = Math.PI / 2;
      capRing.position.set(cx, cy, 0.076);
      g.add(capRing);
    }

    // 27MHz Crystal & MLCC ceramic capacitors
    const xtal = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.08, 0.034), palette.nickelSteel);
    xtal.position.set(-0.22, 0.54, 0.032);
    g.add(xtal);

    for (let i = 0; i < 4; i++) {
      const mlcc = buildSmdCapacitor(0.08, 0.034, 0.036, palette);
      mlcc.position.set(-0.02 + i * 0.11, -0.52, 0.032);
      g.add(mlcc);
    }

    // White 30-pin eDP ribbon header + 14-pin PSU harness header
    const edpHeader = new THREE.Mesh(
      new THREE.BoxGeometry(0.46, 0.085, 0.05),
      palette.whitePlastic,
    );
    edpHeader.position.set(0.05, 0.6, 0.042);
    g.add(edpHeader);

    const pwrHeader = new THREE.Mesh(
      new THREE.BoxGeometry(0.1, 0.4, 0.055),
      palette.offWhiteShell,
    );
    pwrHeader.position.set(0.74, 0.2, 0.044);
    g.add(pwrHeader);

    // Rear copper EMI shield pad
    const backShield = new THREE.Mesh(
      new THREE.BoxGeometry(0.82, 0.72, 0.014),
      palette.nickelSteel,
    );
    backShield.position.set(-0.1, 0.06, -0.025);
    g.add(backShield);

    parts.push(
      registerComponentPart(root, partMeta(device, 'mon-motherboard'), g, {
        x: -0.44,
        y: panelY - 0.08,
        z: -0.145,
      }),
    );
  }

  // 9. Power Supply Unit (compact slim SMPS module with 7-blade cooling fan, wire grille, IEC & caution label)
  {
    const g = new THREE.Group();
    const boxW = 0.94;
    const boxH = 0.8;
    const boxD = 0.11;
    const frontZ = boxD * 0.5 + 0.012;

    const housing = new THREE.Mesh(
      makeRoundedSlabGeometry(boxW, boxD, boxH, 0.04, 0.012),
      palette.nickelSteel,
    );
    g.add(housing);

    // Recessed circular cooling fan cavity + 7 angled impeller blades + protective wire grille
    const fanPocket = new THREE.Mesh(
      new THREE.CylinderGeometry(0.26, 0.26, 0.014, 24),
      palette.matteBlackPlastic,
    );
    fanPocket.rotation.x = Math.PI / 2;
    fanPocket.position.set(-0.12, 0.04, frontZ + 0.002);
    g.add(fanPocket);

    for (let b = 0; b < 7; b++) {
      const ang = (b * Math.PI * 2) / 7;
      const bladePivot = new THREE.Group();
      bladePivot.position.set(-0.12, 0.04, frontZ + 0.008);
      bladePivot.rotation.z = ang;

      const blade = new THREE.Mesh(
        new THREE.BoxGeometry(0.06, 0.16, 0.006),
        palette.slatePlastic,
      );
      blade.position.set(0, 0.135, 0);
      blade.rotation.y = 0.42;
      bladePivot.add(blade);
      g.add(bladePivot);
    }

    const fanHub = new THREE.Mesh(
      new THREE.CylinderGeometry(0.068, 0.068, 0.02, 16),
      palette.slatePlastic,
    );
    fanHub.rotation.x = Math.PI / 2;
    fanHub.position.set(-0.12, 0.04, frontZ + 0.01);
    g.add(fanHub);

    for (const r of [0.11, 0.18, 0.245]) {
      const ring = new THREE.Mesh(
        new THREE.TorusGeometry(r, 0.008, 8, 28),
        palette.solderSilver,
      );
      ring.position.set(-0.12, 0.04, frontZ + 0.016);
      g.add(ring);
    }

    // IEC C14 AC mains socket on right side (+X / +Z corner)
    const iecBody = new THREE.Mesh(
      new THREE.BoxGeometry(0.21, 0.28, 0.058),
      palette.matteBlackPlastic,
    );
    iecBody.position.set(0.31, -0.14, frontZ - 0.004);
    g.add(iecBody);

    for (const [px, py] of [
      [-0.045, -0.04],
      [0.045, -0.04],
      [0, 0.045],
    ]) {
      const prong = new THREE.Mesh(
        new THREE.BoxGeometry(0.022, 0.04, 0.032),
        palette.brassWeight,
      );
      prong.position.set(0.31 + px, -0.14 + py, frontZ + 0.018);
      g.add(prong);
    }

    // Detailed high-voltage caution label on top-right edge
    const safetySticker = new THREE.Mesh(
      new THREE.BoxGeometry(0.2, 0.25, 0.01),
      palette.psuSafetyYellow,
    );
    safetySticker.position.set(0.31, 0.21, frontZ + 0.006);
    g.add(safetySticker);

    // DC output Molex header on left (-X) wall
    const dcHeader = new THREE.Mesh(
      new THREE.BoxGeometry(0.055, 0.26, 0.06),
      palette.whitePlastic,
    );
    dcHeader.position.set(-boxW * 0.5 - 0.015, -0.08, 0);
    g.add(dcHeader);

    // Side ventilation louvers on +X wall
    for (let i = -2; i <= 2; i++) {
      const slot = new THREE.Mesh(
        new THREE.BoxGeometry(0.016, 0.028, 0.072),
        palette.matteBlackPlastic,
      );
      slot.position.set(boxW * 0.5 + 0.013, i * 0.095, 0);
      g.add(slot);
    }

    // Rear (-Z) stamped cooling louver slots & mounting ear tabs so 360° modal rotation stays detailed
    const backZ = -(boxD * 0.5 + 0.012);
    for (let i = -2; i <= 2; i++) {
      const rearSlot = new THREE.Mesh(
        new THREE.BoxGeometry(0.42, 0.032, 0.01),
        palette.matteBlackPlastic,
      );
      rearSlot.position.set(-0.08, i * 0.11, backZ - 0.002);
      g.add(rearSlot);
    }
    for (const [fx, fy] of [
      [-boxW * 0.5 - 0.035, boxH * 0.34],
      [boxW * 0.5 + 0.035, -boxH * 0.34],
    ]) {
      const ear = new THREE.Mesh(
        new THREE.BoxGeometry(0.09, 0.14, 0.018),
        palette.nickelSteel,
      );
      ear.position.set(fx, fy, backZ + 0.012);
      g.add(ear);

      const earScrew = makeSeatedMachineScrew(
        palette.solderSilver,
        palette.slatePlastic,
        palette.nickelSteel,
        0.7,
        false,
      );
      earScrew.position.set(fx, fy, backZ + 0.002);
      g.add(earScrew);
    }

    parts.push(
      registerComponentPart(root, partMeta(device, 'mon-psu'), g, {
        x: 0.72,
        y: panelY + 0.14,
        z: -0.16,
      }),
    );
  }

  // 10. I/O Board (vertical green PCB with detailed HDMI, DisplayPort, USB 3.0, Audio & ZIF connectors)
  {
    const g = new THREE.Group();
    const ioPcb = new THREE.Mesh(new THREE.BoxGeometry(0.54, 1.32, 0.036), palette.pcbGreen);
    g.add(ioPcb);

    // Corner gold mounting rings
    for (const [mx, my] of [
      [-0.21, 0.58],
      [0.21, 0.58],
      [-0.21, -0.58],
      [0.21, -0.58],
    ]) {
      const pad = new THREE.Mesh(
        new THREE.CylinderGeometry(0.032, 0.032, 0.04, 12),
        palette.goldPin,
      );
      pad.rotation.x = Math.PI / 2;
      pad.position.set(mx, my, 0);
      g.add(pad);
    }

    // HDMI 2.1 cage + recessed dark interior slot
    const hdmi = new THREE.Mesh(
      new THREE.BoxGeometry(0.18, 0.23, 0.085),
      palette.nickelSteel,
    );
    hdmi.position.set(0.24, 0.36, 0.05);
    g.add(hdmi);
    const hdmiSlot = new THREE.Mesh(
      new THREE.BoxGeometry(0.04, 0.17, 0.045),
      palette.matteBlackPlastic,
    );
    hdmiSlot.position.set(0.315, 0.36, 0.05);
    g.add(hdmiSlot);

    // DisplayPort 1.4 cage + recessed slot
    const dp = new THREE.Mesh(
      new THREE.BoxGeometry(0.18, 0.25, 0.085),
      palette.nickelSteel,
    );
    dp.position.set(0.24, 0.04, 0.05);
    g.add(dp);
    const dpSlot = new THREE.Mesh(
      new THREE.BoxGeometry(0.04, 0.19, 0.045),
      palette.matteBlackPlastic,
    );
    dpSlot.position.set(0.315, 0.04, 0.05);
    g.add(dpSlot);

    // Stacked Dual USB 3.0 Type-A cage with blue SuperSpeed tongue
    const usbCage = new THREE.Mesh(
      new THREE.BoxGeometry(0.19, 0.22, 0.13),
      palette.nickelSteel,
    );
    usbCage.position.set(0.24, -0.28, 0.072);
    g.add(usbCage);

    const usbTongue = new THREE.Mesh(
      new THREE.BoxGeometry(0.04, 0.16, 0.032),
      palette.accentBlue,
    );
    usbTongue.position.set(0.32, -0.28, 0.072);
    g.add(usbTongue);

    // 3.5 mm Audio Line-Out jack with metallic sleeve
    const audioJack = new THREE.Mesh(
      new THREE.CylinderGeometry(0.052, 0.052, 0.15, 14),
      palette.accentTeal,
    );
    audioJack.rotation.z = Math.PI / 2;
    audioJack.position.set(0.25, -0.52, 0.052);
    g.add(audioJack);

    const audioCollar = new THREE.Mesh(
      new THREE.CylinderGeometry(0.036, 0.036, 0.04, 14),
      palette.solderSilver,
    );
    audioCollar.rotation.z = Math.PI / 2;
    audioCollar.position.set(0.33, -0.52, 0.052);
    g.add(audioCollar);

    // TMDS Redriver IC & ZIF ribbon connector
    const ioIc = buildIcPackage(0.2, 0.04, 0.2, 4, 4, 'TMDS', 'IO', palette);
    ioIc.rotation.x = Math.PI / 2;
    ioIc.position.set(-0.06, 0.12, 0.042);
    g.add(ioIc);

    const ffcSocket = new THREE.Mesh(
      new THREE.BoxGeometry(0.085, 0.34, 0.048),
      palette.whitePlastic,
    );
    ffcSocket.position.set(-0.18, -0.18, 0.042);
    g.add(ffcSocket);

    const pwrPlug = new THREE.Mesh(
      new THREE.BoxGeometry(0.13, 0.13, 0.058),
      palette.whitePlastic,
    );
    pwrPlug.position.set(-0.08, 0.48, 0.046);
    g.add(pwrPlug);

    parts.push(
      registerComponentPart(root, partMeta(device, 'mon-io-board'), g, {
        x: 0.78,
        y: panelY - 0.34,
        z: -0.158,
      }),
    );
  }

  // 11. Ribbon Cables & Internal Fasteners (compact internal FFC ribbons, JST loom & recessed M3 screws)
  {
    const g = new THREE.Group();

    const mainRibbonGeo = makeRibbonCurveGeometry(
      [
        [-0.45, 0.05],
        [-0.18, -0.18],
        [0.14, -0.26],
        [0.42, -0.05],
      ],
      0.018,
      0.16,
    );
    const mainRibbon = new THREE.Mesh(mainRibbonGeo, palette.matteBlackPlastic);
    g.add(mainRibbon);

    for (const [tx, ty, rot] of [
      [-0.45, 0.05, 0.5],
      [0.42, -0.05, -0.6],
    ]) {
      const tab = new THREE.Mesh(
        new THREE.BoxGeometry(0.08, 0.024, 0.168),
        palette.accentBlue,
      );
      tab.position.set(tx, ty, 0);
      tab.rotation.z = rot;
      g.add(tab);
    }

    const upperRibbonGeo = makeRibbonCurveGeometry(
      [
        [-0.36, 0.36],
        [-0.08, 0.45],
        [0.24, 0.38],
      ],
      0.015,
      0.11,
    );
    const upperRibbon = new THREE.Mesh(upperRibbonGeo, palette.offWhiteShell);
    upperRibbon.position.z = 0.025;
    g.add(upperRibbon);

    // Molded JST connector plugs on the PSU DC wire loom ends
    for (const [px, py, pz] of [
      [0.45, 0.4, -0.02],
      [0.14, 0.14, 0.06],
    ]) {
      const plug = new THREE.Mesh(
        new THREE.BoxGeometry(0.065, 0.09, 0.045),
        palette.whitePlastic,
      );
      plug.position.set(px, py, pz);
      g.add(plug);
    }

    const wireColors = [palette.accentTerracotta, palette.matteBlackPlastic, palette.psuSafetyYellow];
    wireColors.forEach((mat, idx) => {
      const curve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(0.44, 0.37 + idx * 0.024, -0.02),
        new THREE.Vector3(0.28, 0.24 + idx * 0.02, 0.03),
        new THREE.Vector3(0.15, 0.12 + idx * 0.02, 0.06),
      ]);
      const wire = new THREE.Mesh(new THREE.TubeGeometry(curve, 18, 0.015, 8, false), mat);
      g.add(wire);
    });

    // 4 Internal PCB M3 machine screws tucked completely INSIDE the rear housing (-0.175 -> -0.19)
    for (const [sx, sy] of [
      [-0.24, 0.42],
      [-0.24, -0.38],
      [0.36, 0.08],
      [0.36, -0.34],
    ]) {
      const screw = makeSeatedMachineScrew(
        palette.nickelSteel,
        palette.slatePlastic,
        palette.solderSilver,
        0.9,
      );
      screw.position.set(sx, sy, -0.015);
      g.add(screw);
    }

    parts.push(
      registerComponentPart(root, partMeta(device, 'mon-cables'), g, {
        x: 0.2,
        y: panelY - 0.1,
        z: -0.155,
      }),
    );
  }

  // 13. Rear Casing (slim modern outer rear shell + tapered central bulge + flush VESA pocket)
  {
    const g = new THREE.Group();
    const rearW = screenW + 0.16;
    const rearH = screenH + 0.16;

    // Slim outer perimeter shroud sealing cleanly against front bezel
    const shellRim = new THREE.Mesh(
      makeHollowRectFrame(rearW, rearH, rearW - 0.14, rearH - 0.14, 0.14, 0.055, 0.012, 0.09, 0.045),
      palette.matteBlackPlastic,
    );
    shellRim.position.set(0, -0.045, 0);
    g.add(shellRim);

    // Slim perimeter rear backing sheet enclosing the optical stack cleanly (no external corner bolts!)
    const backWall = new THREE.Mesh(
      makeRoundedSlabGeometry(rearW - 0.06, 0.032, rearH + 0.03, 0.05, 0.008),
      palette.matteBlackPlastic,
    );
    backWall.position.set(0, -0.045, -0.054);
    g.add(backWall);

    // Internal molded snap-hook posts (visible inside when exploded, 100% hidden when assembled)
    for (const [rx, ry] of [
      [-1.95, 1.15],
      [1.95, 1.15],
      [-1.95, -1.18],
      [1.95, -1.18],
    ]) {
      const boss = new THREE.Mesh(
        new THREE.CylinderGeometry(0.045, 0.052, 0.06, 12),
        palette.slatePlastic,
      );
      boss.rotation.x = Math.PI / 2;
      boss.position.set(rx, ry, -0.01);
      g.add(boss);
    }

    // Tapered central/lower electronics housing bulge (houses motherboard, PSU & I/O cleanly)
    const centerBulge = new THREE.Mesh(
      makeRoundedSlabGeometry(3.18, 0.15, 1.82, 0.12, 0.042),
      palette.matteBlackPlastic,
    );
    centerBulge.position.set(0, -0.14, -0.145);
    g.add(centerBulge);

    // Recessed VESA 100x100 mounting seat pad on the rear face of the bulge
    const vesaSeat = new THREE.Mesh(
      makeRoundedSlabGeometry(1.34, 0.02, 1.34, 0.08, 0.008),
      palette.slatePlastic,
    );
    vesaSeat.position.set(0, -0.08, -0.245);
    g.add(vesaSeat);

    // Upper horizontal cooling vent louver strip along the top shoulder of the electronics bulge
    const ventBar = new THREE.Mesh(
      new THREE.BoxGeometry(2.75, 0.12, 0.055),
      palette.slatePlastic,
    );
    ventBar.position.set(0, 0.72, -0.125);
    g.add(ventBar);

    for (let i = -6; i <= 6; i++) {
      const slat = new THREE.Mesh(
        new THREE.BoxGeometry(0.14, 0.075, 0.065),
        palette.matteBlackPlastic,
      );
      slat.position.set(i * 0.19, 0.72, -0.125);
      g.add(slat);
    }

    // Lower-right recessed I/O port bay pocket
    const ioBay = new THREE.Mesh(
      new THREE.BoxGeometry(1.05, 0.62, 0.055),
      palette.slatePlastic,
    );
    ioBay.position.set(0.8, -0.52, -0.22);
    g.add(ioBay);

    parts.push(
      registerComponentPart(root, partMeta(device, 'mon-rear'), g, {
        x: 0,
        y: panelY,
        z: -0.02,
      }),
    );
  }

  // 12. VESA Mount Plate (mounted on the REAR of Rear Casing, with flush dark-anodized M4 screws)
  {
    const g = new THREE.Group();
    const plate = new THREE.Mesh(
      makeVesaPlateGeometry(1.24, 0.028),
      palette.slatePlastic,
    );
    g.add(plate);

    // Central raised circular swivel collar ring
    const hubRing = new THREE.Mesh(
      new THREE.TorusGeometry(0.28, 0.032, 12, 28),
      palette.matteBlackPlastic,
    );
    hubRing.position.z = 0.012;
    g.add(hubRing);

    const rearCollar = new THREE.Mesh(
      new THREE.TorusGeometry(0.28, 0.032, 12, 28),
      palette.matteBlackPlastic,
    );
    rearCollar.position.z = -0.012;
    g.add(rearCollar);

    // 4 Flush-seated dark-anodized M4 mounting screws (zero protruding shafts!)
    for (const [vx, vy] of [
      [-0.46, -0.46],
      [0.46, -0.46],
      [-0.46, 0.46],
      [0.46, 0.46],
    ]) {
      const screw = makeSeatedMachineScrew(
        palette.matteBlackPlastic,
        palette.slatePlastic,
        palette.nickelSteel,
        0.92,
        false,
      );
      screw.position.set(vx, vy, -0.012);
      g.add(screw);
    }

    parts.push(
      registerComponentPart(root, partMeta(device, 'mon-vesa'), g, {
        x: 0,
        y: panelY - 0.08,
        z: -0.278,
      }),
    );
  }

  // 14. Stand Neck (brushed aluminum upright behind VESA plate + oval pass-through liner + silver deck)
  {
    const g = new THREE.Group();

    const neckCol = new THREE.Mesh(makeStandNeckGeometry(), palette.brushedAluminum);
    neckCol.position.set(0, 0.01, 0);
    g.add(neckCol);

    // Matte dark rubber/plastic cable pass-through grommet trim inside oval hole
    const grommet = new THREE.Mesh(
      new THREE.TorusGeometry(0.11, 0.016, 10, 20),
      palette.matteBlackPlastic,
    );
    grommet.scale.set(0.82, 1.85, 1.6);
    grommet.position.set(0, -0.34, 0);
    g.add(grommet);

    // Top VESA quick-release tilt head & brushed aluminum cap
    const topCap = new THREE.Mesh(
      makeRoundedSlabGeometry(0.32, 0.16, 0.12, 0.04, 0.012),
      palette.matteBlackPlastic,
    );
    topCap.position.set(0, 1.07, 0.01);
    g.add(topCap);

    // Quick-release button on rear of tilt head
    const releaseBtn = new THREE.Mesh(
      new THREE.BoxGeometry(0.16, 0.09, 0.025),
      palette.slatePlastic,
    );
    releaseBtn.position.set(0, 0.85, -0.078);
    g.add(releaseBtn);

    const vesaLatch = new THREE.Mesh(
      new THREE.BoxGeometry(0.46, 0.38, 0.08),
      palette.slatePlastic,
    );
    vesaLatch.position.set(0, 0.98, 0.072);
    g.add(vesaLatch);

    // Brushed silver aluminum top base deck plate permanently attached to the neck
    const baseDeck = new THREE.Mesh(
      makeRoundedSlabGeometry(2.16, 1.54, 0.11, 0.12, 0.022),
      palette.brushedAluminum,
    );
    baseDeck.position.set(0, -1.07, 0.27);
    g.add(baseDeck);

    // Neck-to-base circular collar seam
    const collar = new THREE.Mesh(
      new THREE.CylinderGeometry(0.28, 0.32, 0.05, 24),
      palette.nickelSteel,
    );
    collar.position.set(0, -1.01, 0.02);
    g.add(collar);

    parts.push(
      registerComponentPart(root, partMeta(device, 'mon-stand-neck'), g, {
        x: 0,
        y: -0.52,
        z: -0.37,
      }),
    );
  }

  // 15. Stand Base & Baseplate (matte-black lower structural tray directly below Stand Neck deck)
  {
    const g = new THREE.Group();
    const baseW = 2.16;
    const baseD = 1.54;

    const floor = new THREE.Mesh(
      makeRoundedSlabGeometry(baseW - 0.04, baseD - 0.04, 0.055, 0.1, 0.012),
      palette.matteBlackPlastic,
    );
    floor.position.y = -0.045;
    g.add(floor);

    const rimGeo = makeHollowRectFrame(
      baseW,
      baseD,
      baseW - 0.22,
      baseD - 0.22,
      0.13,
      0.11,
      0.014,
    );
    rimGeo.rotateX(Math.PI / 2);
    const rim = new THREE.Mesh(rimGeo, palette.matteBlackPlastic);
    rim.position.y = 0.01;
    g.add(rim);

    for (const rx of [-0.45, 0, 0.45]) {
      const rib = new THREE.Mesh(
        new THREE.BoxGeometry(0.055, 0.06, baseD - 0.28),
        palette.slatePlastic,
      );
      rib.position.set(rx, 0, 0);
      g.add(rib);
    }
    const crossRib = new THREE.Mesh(
      new THREE.BoxGeometry(baseW - 0.28, 0.06, 0.055),
      palette.slatePlastic,
    );
    crossRib.position.set(0, 0, 0);
    g.add(crossRib);

    for (const [bx, bz] of [
      [-0.86, -0.56],
      [0.86, -0.56],
      [-0.86, 0.56],
      [0.86, 0.56],
      [0, -0.56],
      [0, 0.56],
    ]) {
      const boss = new THREE.Mesh(
        new THREE.CylinderGeometry(0.045, 0.05, 0.085, 12),
        palette.brassWeight,
      );
      boss.position.set(bx, 0.01, bz);
      g.add(boss);

      const footPad = new THREE.Mesh(
        new THREE.CylinderGeometry(0.068, 0.072, 0.02, 12),
        palette.rubberDark,
      );
      footPad.position.set(bx, -0.08, bz);
      g.add(footPad);
    }

    parts.push(
      registerComponentPart(root, partMeta(device, 'mon-stand-base'), g, {
        x: 0,
        y: -1.73,
        z: -0.1,
      }),
    );
  }

  // The four corners of the panel, from the back cover to the front bezel
  const corners: Array<[number, number]> = [[-2.14, 1.24], [2.14, 1.24], [-2.14, -1.24], [2.14, -1.24]];

  return {
    root,
    parts,
    axes: corners.map(([x, y]) => ({ from: 'mon-rear', fromPoint: [x, panelY + y, 0], to: 'mon-bezel', toPoint: [x, panelY + y, 0] })),
    behaviour: monitorBehaviour(parts, powerAt),
    dispose: () => {
      disposeHardwareModel({ root, parts, dispose: () => {} });
      screen.dispose();
    },
  };
}
