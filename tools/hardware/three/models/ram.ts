import * as THREE from 'three';
import type { HardwareDeviceMeta, LocalizedText } from '../../data/types.js';
import { makeControl, setGlow, type Behaviour, type Control } from '../behaviour.js';
import { createCanvas } from '../canvas.js';
import type { MaterialPalette } from '../materials.js';
import {
  buildSmdCapacitor,
  disposeHardwareModel,
  makeRoundedSlabGeometry,
  partMeta,
  registerComponentPart,
  type AssemblyAxis,
  type BuiltComponentPart,
  type BuiltHardwareModel,
} from '../modelTypes.js';

const PCB_WIDTH = 7.6;
const PCB_HEIGHT = 1.84;
const PCB_THICK = 0.08;
const KEY_NOTCH_X = 0.22;
const DRAM_X_POSITIONS = [-3.32, -2.54, -1.76, -0.98, 0.98, 1.76, 2.54, 3.32] as const;
const LED_X_POSITIONS = [-3.15, -2.25, -1.35, -0.45, 0.45, 1.35, 2.25, 3.15] as const;

type LightMode = 'rainbow' | 'pulse' | 'blue' | 'green' | 'off';

const LIGHT_MODES: Array<{ id: LightMode; label: LocalizedText }> = [
  { id: 'rainbow', label: { bg: 'Светлинна лента: Дъга (клик за смяна)', en: 'Light bar: Rainbow wave (click to switch)' } },
  { id: 'pulse', label: { bg: 'Светлинна лента: Импулс памет (клик за смяна)', en: 'Light bar: Memory pulse (click to switch)' } },
  { id: 'blue', label: { bg: 'Светлинна лента: Синьо (клик за смяна)', en: 'Light bar: Static blue (click to switch)' } },
  { id: 'green', label: { bg: 'Светлинна лента: Зелено (клик за смяна)', en: 'Light bar: Static green (click to switch)' } },
  { id: 'off', label: { bg: 'Светлинна лента: Изключена (клик за включване)', en: 'Light bar: Off (click to turn on)' } },
];

/** Normalizes planar X/Y coordinates of an extruded PCB silhouette to [0, 1] UVs. */
function normalizePlanarUvs(geometry: THREE.BufferGeometry, width: number, height: number): void {
  const pos = geometry.getAttribute('position');
  const uv = geometry.getAttribute('uv');
  if (!pos || !uv) return;
  for (let i = 0; i < pos.count; i++) {
    uv.setXY(i, (pos.getX(i) + width / 2) / width, (pos.getY(i) + height / 2) / height);
  }
  uv.needsUpdate = true;
}

/** Builds the 2D DIMM silhouette with offset DDR5 key notch and dual side lock cutouts. */
function buildRamPcbGeometry(width: number, height: number, thickness: number, keyX: number): THREE.ExtrudeGeometry {
  const hw = width / 2;
  const hh = height / 2;
  const chamfer = 0.06;
  const notchR = 0.1;
  const keyHalfW = 0.11;
  const keyDepth = 0.22;
  const lockTopY = 0.34;
  const lockBotY = -0.22;

  const shape = new THREE.Shape();
  shape.moveTo(-hw + chamfer, hh);
  shape.lineTo(hw - chamfer, hh);
  shape.lineTo(hw, hh - chamfer);

  // Right vertical edge descending through two semicircular retention notches
  shape.lineTo(hw, lockTopY + notchR);
  shape.absarc(hw, lockTopY, notchR, Math.PI / 2, Math.PI * 1.5, false);
  shape.lineTo(hw, lockBotY + notchR);
  shape.absarc(hw, lockBotY, notchR, Math.PI / 2, Math.PI * 1.5, false);
  shape.lineTo(hw, -hh);

  // Bottom edge split by the asymmetric DDR5 key cutout
  shape.lineTo(keyX + keyHalfW, -hh);
  shape.lineTo(keyX + keyHalfW, -hh + keyDepth - keyHalfW);
  shape.absarc(keyX, -hh + keyDepth - keyHalfW, keyHalfW, 0, Math.PI, false);
  shape.lineTo(keyX - keyHalfW, -hh);
  shape.lineTo(-hw, -hh);

  // Left vertical edge ascending through matching retention notches
  shape.lineTo(-hw, lockBotY - notchR);
  shape.absarc(-hw, lockBotY, notchR, -Math.PI / 2, Math.PI / 2, false);
  shape.lineTo(-hw, lockTopY - notchR);
  shape.absarc(-hw, lockTopY, notchR, -Math.PI / 2, Math.PI / 2, false);
  shape.lineTo(-hw, hh - chamfer);
  shape.lineTo(-hw + chamfer, hh);

  const innerDepth = Math.max(0.01, thickness - 0.012);
  const geometry = new THREE.ExtrudeGeometry(shape, {
    depth: innerDepth,
    bevelEnabled: true,
    bevelThickness: 0.006,
    bevelSize: 0.006,
    bevelSegments: 1,
    curveSegments: 12,
  });
  geometry.translate(0, 0, -innerDepth / 2);
  normalizePlanarUvs(geometry, width, height);
  return geometry;
}

/** Builds a front-facing (+Z) IC package with laser-etched label and optional BGA solder balls or edge pads. */
function buildFrontIcPackage(
  width: number,
  height: number,
  depth: number,
  label: string,
  subLabel: string,
  palette: MaterialPalette,
  options: { bga?: boolean; leads?: number } = {},
): THREE.Group {
  const g = new THREE.Group();
  const frontMat = palette.createChipTop(label, subLabel);
  const mats = [
    palette.siliconEpoxy,
    palette.siliconEpoxy,
    palette.siliconEpoxy,
    palette.siliconEpoxy,
    frontMat,
    palette.siliconEpoxy,
  ];
  g.add(new THREE.Mesh(new THREE.BoxGeometry(width, height, depth), mats));

  if (options.bga) {
    const ballGeo = new THREE.CylinderGeometry(0.022, 0.022, 0.018, 8);
    ballGeo.rotateX(Math.PI / 2);
    const cols = 4;
    const rows = 5;
    for (let c = 0; c < cols; c++) {
      const bx = -width * 0.34 + (width * 0.68 * c) / (cols - 1);
      for (let r = 0; r < rows; r++) {
        const by = -height * 0.36 + (height * 0.72 * r) / (rows - 1);
        const ball = new THREE.Mesh(ballGeo, palette.solderSilver);
        ball.position.set(bx, by, -depth / 2 - 0.007);
        g.add(ball);
      }
    }
  }

  if (options.leads && options.leads > 0) {
    const leadGeo = new THREE.BoxGeometry(0.022, 0.055, 0.024);
    const span = width * 0.76;
    for (let i = 0; i < options.leads; i++) {
      const lx = options.leads === 1 ? 0 : -span / 2 + (span * i) / (options.leads - 1);
      for (const side of [-1, 1]) {
        const lead = new THREE.Mesh(leadGeo, palette.solderSilver);
        lead.position.set(lx, side * (height / 2 + 0.012), -depth * 0.3);
        g.add(lead);
      }
    }
  }

  return g;
}

function makeFrontHeatspreaderTexture(): THREE.CanvasTexture {
  const { canvas, context: ctx } = createCanvas(1024, 256);
  ctx.clearRect(0, 0, 1024, 256);

  // Clean understated industrial silkscreen
  ctx.fillStyle = '#e2e8f0';
  ctx.font = '700 44px sans-serif';
  ctx.textBaseline = 'middle';
  ctx.fillText('DDR5', 68, 128);

  ctx.fillStyle = '#f17a3e';
  ctx.fillRect(210, 108, 4, 40);

  ctx.fillStyle = '#94a3b8';
  ctx.font = '600 26px monospace';
  ctx.fillText('5600 MT/s  ·  CL46', 232, 129);

  ctx.textAlign = 'right';
  ctx.fillStyle = '#cbd5e1';
  ctx.font = '700 34px sans-serif';
  ctx.fillText('16 GB', 954, 128);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  return tex;
}

function makeRearSpecStickerTexture(): THREE.CanvasTexture {
  const { canvas, context: ctx } = createCanvas(512, 192);
  ctx.fillStyle = '#e7ecef';
  ctx.fillRect(0, 0, 512, 192);

  ctx.strokeStyle = '#9aa6b2';
  ctx.lineWidth = 4;
  ctx.strokeRect(6, 6, 500, 180);

  ctx.fillStyle = '#182028';
  ctx.font = '700 30px monospace';
  ctx.fillText('16GB 1Rx8 PC5-5600B-UA0', 26, 48);

  ctx.fillStyle = '#334155';
  ctx.font = '600 22px monospace';
  ctx.fillText('VDD 1.1V · CL46-45-45-90', 26, 86);
  ctx.fillText('S/N: DDR5-2612-8A016G', 26, 118);

  // Decorative barcode bars
  ctx.fillStyle = '#111827';
  let bx = 28;
  for (let i = 0; i < 42; i++) {
    const bw = ((i * 7 + 3) % 4) * 2 + 2;
    ctx.fillRect(bx, 136, bw, 32);
    bx += bw + (((i * 5 + 1) % 3) * 2 + 3);
    if (bx > 482) break;
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  return tex;
}

/** Builds the sculpted silhouette of one aluminum heatspreader shell half. */
function buildHeatspreaderPlateGeometry(width: number, thickness: number): THREE.ExtrudeGeometry {
  const hw = width / 2;
  const botY = -0.78;
  const topHigh = 0.84;
  const topMid = 0.72;
  const centerTop = 0.88;
  const chamfer = 0.1;

  const shape = new THREE.Shape();
  // Bottom edge with crisp lower corner chamfers
  shape.moveTo(-hw + chamfer, botY);
  shape.lineTo(hw - chamfer, botY);
  shape.lineTo(hw, botY + chamfer);

  // Right vertical edge up to sculpted top shoulder
  shape.lineTo(hw, topHigh - 0.08);
  shape.lineTo(hw - 0.08, topHigh);
  shape.lineTo(2.45, topHigh);
  shape.lineTo(2.15, topMid);

  // Center raised trapezoid clasp cradling the lightbar
  shape.lineTo(0.72, topMid);
  shape.lineTo(0.56, centerTop);
  shape.lineTo(-0.56, centerTop);
  shape.lineTo(-0.72, topMid);

  // Left sculpted wing shoulder
  shape.lineTo(-2.15, topMid);
  shape.lineTo(-2.45, topHigh);
  shape.lineTo(-hw + 0.08, topHigh);
  shape.lineTo(-hw, topHigh - 0.08);
  shape.lineTo(-hw, botY + chamfer);
  shape.closePath();

  const innerDepth = Math.max(0.01, thickness - 0.02);
  const geom = new THREE.ExtrudeGeometry(shape, {
    depth: innerDepth,
    bevelEnabled: true,
    bevelThickness: 0.01,
    bevelSize: 0.01,
    bevelSegments: 2,
    curveSegments: 8,
  });
  geom.translate(0, 0, -innerDepth / 2);
  return geom;
}

/** Builds either the front (+1) or rear (-1) sculpted matte-graphite aluminum heatspreader plate. */
function buildHeatspreaderHalf(
  side: 1 | -1,
  palette: MaterialPalette,
  labelTex: THREE.CanvasTexture,
  trackDisposable: <T extends { dispose: () => void }>(item: T) => T,
): THREE.Group {
  const g = new THREE.Group();
  const plateW = 7.72;
  const plateD = 0.075;

  const mainPlate = new THREE.Mesh(
    buildHeatspreaderPlateGeometry(plateW, plateD),
    palette.satinGraphite,
  );
  g.add(mainPlate);

  // Sculpted stamped aluminum relief panels on left and right flanks
  for (const dir of [-1, 1] as const) {
    const wingShape = new THREE.Shape();
    const x0 = dir * 0.78;
    const x1 = dir * 3.35;
    const x2 = dir * 3.52;
    const x3 = dir * 0.98;
    if (dir === 1) {
      wingShape.moveTo(x0, -0.32);
      wingShape.lineTo(x1, -0.32);
      wingShape.lineTo(x2, 0.3);
      wingShape.lineTo(x3, 0.3);
    } else {
      wingShape.moveTo(x1, -0.32);
      wingShape.lineTo(x0, -0.32);
      wingShape.lineTo(x3, 0.3);
      wingShape.lineTo(x2, 0.3);
    }
    wingShape.closePath();
    const wingGeo = new THREE.ExtrudeGeometry(wingShape, {
      depth: 0.014,
      bevelEnabled: true,
      bevelThickness: 0.008,
      bevelSize: 0.008,
      bevelSegments: 2,
    });
    wingGeo.translate(0, 0, -0.007);
    const wing = new THREE.Mesh(wingGeo, palette.softGraphite);
    wing.position.set(0, 0.02, side * (plateD / 2 + 0.008));
    g.add(wing);
  }

  // Crisp machined brushed-aluminum horizontal accent line along the lower edge
  const accentBar = new THREE.Mesh(
    new THREE.BoxGeometry(plateW - 0.56, 0.036, 0.016),
    palette.brushedAluminum,
  );
  accentBar.position.set(0, -0.62, side * (plateD / 2 + 0.006));
  g.add(accentBar);

  // Subtle brushed-aluminum emblem bar on the raised center clasp
  const centerTrim = new THREE.Mesh(
    new THREE.BoxGeometry(0.92, 0.03, 0.016),
    palette.brushedAluminum,
  );
  centerTrim.position.set(0, 0.78, side * (plateD / 2 + 0.006));
  g.add(centerTrim);

  // Side wrap shoulders interlocking front and rear heatspreader halves
  const flangeGeo = new THREE.BoxGeometry(0.075, 1.38, 0.13);
  for (const endX of [-plateW / 2 + 0.038, plateW / 2 - 0.038]) {
    const flange = new THREE.Mesh(flangeGeo, palette.satinGraphite);
    flange.position.set(endX, 0.03, -side * 0.04);
    g.add(flange);
  }

  // Front print or rear specification sticker
  const decalW = side === 1 ? 6.6 : 2.35;
  const decalH = side === 1 ? 1.15 : 0.88;
  const decalMat = trackDisposable(
    new THREE.MeshStandardMaterial({
      map: labelTex,
      transparent: side === 1,
      depthWrite: side !== 1,
      roughness: side === 1 ? 0.38 : 0.55,
      metalness: side === 1 ? 0.2 : 0.05,
    }),
  );
  const decal = new THREE.Mesh(new THREE.PlaneGeometry(decalW, decalH), decalMat);
  decal.position.set(side === 1 ? 0 : -1.55, side === 1 ? 0.02 : 0.02, side * (plateD / 2 + 0.026));
  if (side === -1) decal.rotation.y = Math.PI;
  g.add(decal);

  return g;
}

function createRamLighting(coreMesh: THREE.Mesh, ledEmitters: THREE.Mesh[]): Behaviour {
  const posAttr = coreMesh.geometry.getAttribute('position');
  const vertColors = new THREE.Float32BufferAttribute(new Float32Array(posAttr.count * 3), 3);
  coreMesh.geometry.setAttribute('color', vertColors);

  const prevMats = Array.isArray(coreMesh.material) ? coreMesh.material : [coreMesh.material];
  for (const m of prevMats) m.dispose();
  coreMesh.material = new THREE.MeshBasicMaterial({ vertexColors: true, toneMapped: false });
  coreMesh.userData.baseOpacity = 1;
  coreMesh.userData.baseTransparent = false;

  const span = 7.46;
  const xNorm = Float32Array.from({ length: posAttr.count }, (_, i) => (posAttr.getX(i) + span / 2) / span);

  let modeIndex = 0;
  let elapsed = 0;
  let pulseUpdateNeeded = true;
  const tempColor = new THREE.Color();
  const diffuserWhite = new THREE.Color(0xf8fafc);
  const orange = new THREE.Color(0xf17a3e);
  const blue = new THREE.Color(0x2563eb);
  const green = new THREE.Color(0x059669);
  const offColor = new THREE.Color(0xdbe2ea);

  const sampleAt = (u: number, mode: LightMode, out: THREE.Color, milky = false) => {
    if (mode === 'rainbow') {
      const hue = THREE.MathUtils.euclideanModulo(u - elapsed * 0.22, 1);
      out.setHSL(hue, 0.9, 0.58, THREE.SRGBColorSpace);
      if (milky) out.lerp(diffuserWhite, 0.34);
    } else if (mode === 'pulse') {
      const wave = 0.42 + 0.58 * (0.5 + 0.5 * Math.sin((u * 2.4 - elapsed * 1.45) * Math.PI * 2));
      out.copy(orange).multiplyScalar(wave);
      if (milky) out.lerp(diffuserWhite, 0.24);
    } else if (mode === 'blue') {
      out.copy(blue);
      if (milky) out.lerp(diffuserWhite, 0.3);
    } else if (mode === 'green') {
      out.copy(green);
      if (milky) out.lerp(diffuserWhite, 0.3);
    } else {
      out.copy(offColor);
    }
  };

  const paint = () => {
    const mode = LIGHT_MODES[modeIndex]?.id ?? 'rainbow';
    for (let i = 0; i < posAttr.count; i++) {
      sampleAt(xNorm[i] ?? 0, mode, tempColor, true);
      vertColors.setXYZ(i, tempColor.r, tempColor.g, tempColor.b);
    }
    vertColors.needsUpdate = true;

    ledEmitters.forEach((led, idx) => {
      const u = idx / Math.max(1, ledEmitters.length - 1);
      sampleAt(u, mode, tempColor, false);
      const hex = tempColor.getHex();
      const intensity = mode === 'off' ? 0 : mode === 'pulse' ? 1.15 : 1.0;
      led.userData.baseEmissive = hex;
      led.userData.baseEmissiveIntensity = intensity;
      if (led.material instanceof THREE.MeshStandardMaterial) {
        led.material.emissive.setHex(hex);
        led.material.emissiveIntensity = intensity;
      }
    });
  };

  paint();

  const cycleMode = () => {
    modeIndex = (modeIndex + 1) % LIGHT_MODES.length;
    pulseUpdateNeeded = true;
    paint();
  };

  const control: Control = makeControl({
    label: () => LIGHT_MODES[modeIndex]?.label ?? LIGHT_MODES[0].label,
    lit: ledEmitters,
    up: (done) => {
      if (done) cycleMode();
    },
  });

  return {
    targets: [],
    find: (hit) => {
      const cid = hit.object.userData.componentId;
      return cid === 'ram-lightbar' || cid === 'ram-leds' ? control : null;
    },
    key: (code, down) => {
      if (code !== 'Space' && code !== 'Enter') return false;
      if (down) {
        setGlow(ledEmitters, 0xf17a3e, 1.4);
      } else {
        setGlow(ledEmitters, null);
        cycleMode();
      }
      return true;
    },
    shimmer: (dt) => {
      const mode = LIGHT_MODES[modeIndex]?.id ?? 'rainbow';
      if (mode !== 'rainbow' && mode !== 'pulse') return;
      elapsed += dt;
      paint();
    },
    update: () => {
      if (!pulseUpdateNeeded) return false;
      pulseUpdateNeeded = false;
      return true;
    },
  };
}

/**
 * Builds the 12-component 3D DDR5 Desktop RAM Module (UDIMM):
 * Front/rear anodized aluminum heatspreaders, optical frosted RGB lightbar, 8 addressable SMD LEDs,
 * silicone thermal pad, 8x FBGA DRAM dies, on-module PMIC + shielded power inductor, SPD Hub EEPROM,
 * MLCC decoupling capacitors & resistor arrays, 288 gold edge contacts, and 10-layer notched PCB.
 */
export function buildRamModel(
  device: HardwareDeviceMeta,
  palette: MaterialPalette,
): BuiltHardwareModel {
  const root = new THREE.Group();
  const parts: BuiltComponentPart[] = [];
  const extraDisposables: Array<{ dispose: () => void }> = [];
  const track = <T extends { dispose: () => void }>(item: T): T => {
    extraDisposables.push(item);
    return item;
  };

  const frontTex = track(makeFrontHeatspreaderTexture());
  const rearTex = track(makeRearSpecStickerTexture());

  // 1. Front Aluminum Heatspreader
  {
    const g = buildHeatspreaderHalf(1, palette, frontTex, track);
    parts.push(registerComponentPart(root, partMeta(device, 'ram-hs-front'), g, { x: 0, y: 0.14, z: 0.195 }));
  }

  // 2. Rear Aluminum Heatspreader
  {
    const g = buildHeatspreaderHalf(-1, palette, rearTex, track);
    parts.push(registerComponentPart(root, partMeta(device, 'ram-hs-rear'), g, { x: 0, y: 0.14, z: -0.105 }));
  }

  // 3. Optical RGB Light Diffuser Bar (solid milky-diffused sculpted prism seated between heatspreaders)
  let lightCoreMesh!: THREE.Mesh;
  {
    const g = new THREE.Group();

    // Solid full-width glowing diffuser prism (no hollow air gap)
    lightCoreMesh = new THREE.Mesh(
      new THREE.BoxGeometry(7.46, 0.22, 0.22, 48, 1, 1),
      palette.ledGlowWarm,
    );
    lightCoreMesh.userData.isLightCore = true;
    g.add(lightCoreMesh);

    // Flush dark-graphite end caps aligning seamlessly with the heatspreader ends
    for (const endX of [-3.79, 3.79]) {
      const endCap = new THREE.Mesh(
        new THREE.BoxGeometry(0.13, 0.23, 0.24),
        palette.satinGraphite,
      );
      endCap.position.x = endX;
      g.add(endCap);
    }

    const registered = registerComponentPart(root, partMeta(device, 'ram-lightbar'), g, { x: 0, y: 1.04, z: 0.045 });
    lightCoreMesh = registered.meshes.find((m) => m.userData.isLightCore) ?? registered.meshes[0];
    parts.push(registered);
  }

  // 4. Addressable SMD RGB LEDs along the top edge of the PCB
  const ledEmitters: THREE.Mesh[] = [];
  {
    const g = new THREE.Group();
    const baseGeo = new THREE.BoxGeometry(0.22, 0.055, 0.14);
    const padGeo = new THREE.BoxGeometry(0.045, 0.058, 0.145);
    const domeGeo = new THREE.BoxGeometry(0.14, 0.05, 0.1);

    for (const lx of LED_X_POSITIONS) {
      const base = new THREE.Mesh(baseGeo, palette.whitePlastic);
      base.position.set(lx, 0, 0.01);
      g.add(base);

      for (const sx of [-0.095, 0.095]) {
        const pad = new THREE.Mesh(padGeo, palette.solderSilver);
        pad.position.set(lx + sx, 0, 0.01);
        g.add(pad);
      }

      const dome = new THREE.Mesh(domeGeo, palette.ledGlowWarm);
      dome.position.set(lx, 0.042, 0.01);
      dome.userData.isEmitter = true;
      g.add(dome);
    }

    const registered = registerComponentPart(root, partMeta(device, 'ram-leds'), g, { x: 0, y: 0.94, z: 0 });
    for (const m of registered.meshes) {
      if (m.userData.isEmitter) ledEmitters.push(m);
    }
    parts.push(registered);
  }

  // 5. Silicone Thermal Interface Pad
  {
    const g = new THREE.Group();
    const padMat = track(
      new THREE.MeshStandardMaterial({
        color: 0x4b86b4,
        roughness: 0.72,
        metalness: 0.02,
      }),
    );

    const mainStrip = makeRoundedSlabGeometry(7.08, 0.84, 0.042, 0.05, 0.008);
    mainStrip.rotateX(Math.PI / 2);
    g.add(new THREE.Mesh(mainStrip, padMat));

    // Slightly raised central cushion over PMIC & inductor area
    const centerBridge = makeRoundedSlabGeometry(1.15, 0.62, 0.028, 0.04, 0.006);
    centerBridge.rotateX(Math.PI / 2);
    const bridgeMesh = new THREE.Mesh(centerBridge, padMat);
    bridgeMesh.position.set(0.02, 0.0, -0.012);
    g.add(bridgeMesh);

    parts.push(registerComponentPart(root, partMeta(device, 'ram-pad'), g, { x: 0, y: 0.04, z: 0.132 }));
  }

  // 6. Eight FBGA DDR5 DRAM Memory Chips
  {
    const g = new THREE.Group();
    for (const dx of DRAM_X_POSITIONS) {
      const chip = buildFrontIcPackage(0.62, 0.86, 0.068, 'DDR5', '16Gb', palette, { bga: true });
      chip.position.set(dx, 0, 0);
      g.add(chip);
    }
    parts.push(registerComponentPart(root, partMeta(device, 'ram-dram'), g, { x: 0, y: 0.04, z: 0.075 }));
  }

  // 7. On-Module PMIC Power Controller
  {
    const g = buildFrontIcPackage(0.42, 0.42, 0.065, 'PMIC', '1.1V', palette, { leads: 6 });
    parts.push(registerComponentPart(root, partMeta(device, 'ram-pmic'), g, { x: 0, y: 0.08, z: 0.072 }));
  }

  // 8. Shielded Ferrite Power Inductor
  {
    const g = new THREE.Group();
    const core = makeRoundedSlabGeometry(0.34, 0.34, 0.11, 0.04, 0.014);
    core.rotateX(Math.PI / 2);
    g.add(new THREE.Mesh(core, palette.softGraphite));

    const labelTop = palette.createChipTop('1R0', 'PWR');
    const face = new THREE.Mesh(new THREE.PlaneGeometry(0.24, 0.24), labelTop);
    face.position.z = 0.057;
    g.add(face);

    const terminalGeo = new THREE.BoxGeometry(0.075, 0.26, 0.116);
    for (const sx of [-0.145, 0.145]) {
      const pad = new THREE.Mesh(terminalGeo, palette.solderSilver);
      pad.position.x = sx;
      g.add(pad);
    }

    parts.push(registerComponentPart(root, partMeta(device, 'ram-inductor'), g, { x: 0.42, y: -0.14, z: 0.092 }));
  }

  // 9. SPD Hub EEPROM IC
  {
    const g = buildFrontIcPackage(0.3, 0.36, 0.055, 'SPD', 'I2C', palette, { leads: 4 });
    parts.push(registerComponentPart(root, partMeta(device, 'ram-spd'), g, { x: -0.4, y: 0.28, z: 0.068 }));
  }

  // 10. MLCC Ceramic Decoupling Capacitors & Termination Resistor Arrays
  {
    const g = new THREE.Group();

    // MLCC caps along top power bus above each DRAM bank + near PMIC
    for (const dx of DRAM_X_POSITIONS) {
      const cap = buildSmdCapacitor(0.16, 0.075, 0.06, palette);
      cap.rotation.x = Math.PI / 2;
      cap.position.set(dx, 0.62, 0);
      g.add(cap);
    }
    for (const [cx, cy] of [[-0.36, -0.22], [-0.18, -0.32], [0.02, -0.32], [-0.2, 0.42], [0.22, 0.38]] as const) {
      const cap = buildSmdCapacitor(0.14, 0.07, 0.055, palette);
      cap.rotation.x = Math.PI / 2;
      cap.position.set(cx, cy, 0);
      g.add(cap);
    }

    // Impedance termination resistor packs right above the gold edge connector banks
    const resBodyGeo = new THREE.BoxGeometry(0.16, 0.065, 0.042);
    const resEndGeo = new THREE.BoxGeometry(0.032, 0.068, 0.046);
    for (const rx of [-3.3, -2.75, -2.2, -1.65, -1.1, -0.55, 0.85, 1.4, 1.95, 2.5, 3.05, 3.45]) {
      const body = new THREE.Mesh(resBodyGeo, palette.siliconEpoxy);
      body.position.set(rx, -0.56, 0);
      g.add(body);
      for (const ex of [-0.068, 0.068]) {
        const end = new THREE.Mesh(resEndGeo, palette.solderSilver);
        end.position.set(rx + ex, -0.56, 0);
        g.add(end);
      }
    }

    parts.push(registerComponentPart(root, partMeta(device, 'ram-mlcc'), g, { x: 0, y: 0, z: 0.06 }));
  }

  // 11. 288 Gold-Plated Edge Contacts (dual front/back banks split by the DDR5 key notch)
  {
    const g = new THREE.Group();
    const fingerGeo = new THREE.BoxGeometry(0.05, 0.21, 0.012);
    const viaGeo = new THREE.BoxGeometry(0.022, 0.045, 0.008);

    const addBank = (startX: number, endX: number, count: number) => {
      for (let i = 0; i < count; i++) {
        const fx = startX + ((endX - startX) * i) / (count - 1);
        for (const side of [-1, 1] as const) {
          const finger = new THREE.Mesh(fingerGeo, palette.goldPin);
          finger.position.set(fx, 0, side * 0.044);
          g.add(finger);

          const via = new THREE.Mesh(viaGeo, palette.goldPin);
          via.position.set(fx, 0.12, side * 0.043);
          g.add(via);
        }
      }
    };

    addBank(-3.62, 0.02, 42);
    addBank(0.42, 3.62, 38);

    parts.push(registerComponentPart(root, partMeta(device, 'ram-pins'), g, { x: 0, y: -0.81, z: 0 }));
  }

  // 12. 10-Layer Notched FR-4 PCB
  {
    const g = new THREE.Group();
    const pcbMesh = new THREE.Mesh(
      buildRamPcbGeometry(PCB_WIDTH, PCB_HEIGHT, PCB_THICK, KEY_NOTCH_X),
      palette.pcbDark,
    );
    g.add(pcbMesh);

    // Gold test/ground corner mounting pads at upper corners
    const cornerPadGeo = new THREE.BoxGeometry(0.18, 0.14, PCB_THICK + 0.008);
    for (const cx of [-3.64, 3.64]) {
      const pad = new THREE.Mesh(cornerPadGeo, palette.goldPin);
      pad.position.set(cx, 0.76, 0);
      g.add(pad);
    }

    parts.push(registerComponentPart(root, partMeta(device, 'ram-pcb'), g, { x: 0, y: 0, z: 0 }));
  }

  // Dashed assembly axis lines back to the PCB
  const axes: AssemblyAxis[] = parts
    .filter((p) => p.id !== 'ram-pcb')
    .map((p) => ({
      from: 'ram-pcb',
      fromPoint: [
        THREE.MathUtils.clamp(p.basePosition.x, -3.2, 3.2),
        THREE.MathUtils.clamp(p.basePosition.y, -0.78, 0.88),
        0,
      ] as [number, number, number],
      to: p.id,
      toPoint: [p.basePosition.x, p.basePosition.y, p.basePosition.z] as [number, number, number],
    }));

  return {
    root,
    parts,
    axes,
    behaviour: createRamLighting(lightCoreMesh, ledEmitters),
    dispose: () => {
      disposeHardwareModel({ root, parts, dispose: () => {} });
      for (const item of extraDisposables) item.dispose();
    },
  };
}
