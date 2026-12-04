import * as THREE from 'three';
import { createCanvas } from './canvas.js';

export interface MaterialPalette {
  pcbGreen: THREE.MeshStandardMaterial;
  pcbDark: THREE.MeshStandardMaterial;
  pcbPsu: THREE.MeshStandardMaterial;
  brushedAluminum: THREE.MeshPhysicalMaterial;
  anodizedShell: THREE.MeshPhysicalMaterial;
  tintedCap: THREE.MeshPhysicalMaterial;
  nickelSteel: THREE.MeshPhysicalMaterial;
  goldPin: THREE.MeshPhysicalMaterial;
  solderSilver: THREE.MeshStandardMaterial;
  copperCoil: THREE.MeshStandardMaterial;
  brassWeight: THREE.MeshPhysicalMaterial;
  matteBlackPlastic: THREE.MeshStandardMaterial;
  softGraphite: THREE.MeshStandardMaterial;
  satinGraphite: THREE.MeshStandardMaterial;
  slatePlastic: THREE.MeshStandardMaterial;
  whitePlastic: THREE.MeshStandardMaterial;
  offWhiteShell: THREE.MeshStandardMaterial;
  frostedClear: THREE.MeshPhysicalMaterial;
  opticalAcrylic: THREE.MeshPhysicalMaterial;
  siliconEpoxy: THREE.MeshStandardMaterial;
  ceramicCap: THREE.MeshStandardMaterial;
  rubberDark: THREE.MeshStandardMaterial;
  ptfeWhite: THREE.MeshStandardMaterial;
  poronFoam: THREE.MeshStandardMaterial;
  opcDrumCyan: THREE.MeshPhysicalMaterial;
  fuserOrange: THREE.MeshStandardMaterial;
  ledGlowGreen: THREE.MeshStandardMaterial;
  ledGlowWarm: THREE.MeshStandardMaterial;
  lcdDisplay: THREE.MeshStandardMaterial;
  diffuserSheet: THREE.MeshStandardMaterial;
  lgpAcrylic: THREE.MeshPhysicalMaterial;
  reflectorFilm: THREE.MeshStandardMaterial;
  psuSafetyYellow: THREE.MeshStandardMaterial;
  paperWhite: THREE.MeshStandardMaterial;
  accentBlue: THREE.MeshStandardMaterial;
  accentTerracotta: THREE.MeshStandardMaterial;
  accentTeal: THREE.MeshStandardMaterial;
  createChipTop: (title: string, subtitle?: string) => THREE.MeshStandardMaterial;
  contactShadowTex: THREE.CanvasTexture;
  dispose: () => void;
}

function makeBrushedTexture(): THREE.CanvasTexture {
  const { canvas: c, context: ctx } = createCanvas(256, 256);
  ctx.fillStyle = '#808080';
  ctx.fillRect(0, 0, 256, 256);

  // Deterministic pseudo-random brushed streaks
  let seed = 1337;
  const rand = () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };
  for (let y = 0; y < 256; y++) {
    const v = Math.floor(110 + rand() * 40);
    ctx.fillStyle = `rgb(${v},${v},${v})`;
    ctx.fillRect(0, y, 256, 1);
  }
  for (let i = 0; i < 420; i++) {
    const x = rand() * 256;
    const y = rand() * 256;
    const w = 24 + rand() * 90;
    const v = rand() > 0.5 ? 165 : 92;
    ctx.fillStyle = `rgba(${v},${v},${v},0.35)`;
    ctx.fillRect(x, y, w, 1);
  }
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(2, 2);
  return tex;
}

function makePcbTexture(
  baseHex: string,
  traceHex: string,
  padHex: string,
  anisotropy: number,
): THREE.CanvasTexture {
  const { canvas: c, context: ctx } = createCanvas(512, 512);

  ctx.fillStyle = baseHex;
  ctx.fillRect(0, 0, 512, 512);

  // Subtle fiberglass crosshatch weave
  ctx.strokeStyle = 'rgba(255,255,255,0.03)';
  ctx.lineWidth = 1;
  for (let i = 0; i < 512; i += 8) {
    ctx.beginPath();
    ctx.moveTo(i, 0);
    ctx.lineTo(i, 512);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(0, i);
    ctx.lineTo(512, i);
    ctx.stroke();
  }

  // Deterministic routed copper traces with 45-degree bends
  ctx.strokeStyle = traceHex;
  ctx.lineWidth = 3;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';

  for (let i = 0; i < 16; i++) {
    const y = 28 + i * 29;
    ctx.beginPath();
    ctx.moveTo(16, y);
    ctx.lineTo(130 + (i % 4) * 26, y);
    ctx.lineTo(160 + (i % 4) * 26, y + (i % 2 === 0 ? 18 : -18));
    ctx.lineTo(360 - (i % 3) * 20, y + (i % 2 === 0 ? 18 : -18));
    ctx.lineTo(392 - (i % 3) * 20, y);
    ctx.lineTo(496, y);
    ctx.stroke();
  }

  // Bus rails & vertical interconnects
  ctx.lineWidth = 4;
  for (let x = 64; x <= 448; x += 64) {
    ctx.beginPath();
    ctx.moveTo(x, 24);
    ctx.lineTo(x, 488);
    ctx.stroke();
  }

  // Gold ENIG vias and SMD test pads
  for (let gx = 40; gx < 480; gx += 44) {
    for (let gy = 36; gy < 480; gy += 58) {
      ctx.fillStyle = padHex;
      ctx.beginPath();
      ctx.arc(gx, gy, 5.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#182018';
      ctx.beginPath();
      ctx.arc(gx, gy, 2.3, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  // Crisp silkscreen markings
  ctx.strokeStyle = 'rgba(235, 245, 238, 0.55)';
  ctx.lineWidth = 1.5;
  ctx.strokeRect(10, 10, 492, 492);
  ctx.fillStyle = 'rgba(235, 245, 238, 0.65)';
  ctx.font = 'bold 13px monospace';
  ctx.fillText('REV 2.4  FR-4  94V-0', 22, 30);
  ctx.fillText('U1', 180, 120);
  ctx.fillText('U2', 320, 240);
  ctx.fillText('C1  C2  R1  Y1', 22, 494);

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = anisotropy;
  return tex;
}

function makeChipLabelTexture(
  title: string,
  subtitle: string,
  anisotropy: number,
): THREE.CanvasTexture {
  const { canvas: c, context: ctx } = createCanvas(256, 256);

  ctx.fillStyle = '#202427';
  ctx.fillRect(0, 0, 256, 256);

  // Subtle matte epoxy grain
  let s = 91;
  for (let i = 0; i < 900; i++) {
    s = (s * 48271) % 2147483647;
    const x = (s % 256);
    s = (s * 48271) % 2147483647;
    const y = (s % 256);
    ctx.fillStyle = i % 2 === 0 ? 'rgba(255,255,255,0.03)' : 'rgba(0,0,0,0.05)';
    ctx.fillRect(x, y, 2, 2);
  }

  // Pin-1 laser-etched dimple
  ctx.fillStyle = '#5c666e';
  ctx.beginPath();
  ctx.arc(32, 32, 9, 0, Math.PI * 2);
  ctx.fill();

  // Laser-etched silicon marking
  ctx.fillStyle = '#b9c4cc';
  ctx.textAlign = 'center';
  ctx.font = '700 26px monospace';
  ctx.fillText(title, 128, 122);

  if (subtitle) {
    ctx.fillStyle = '#8b97a0';
    ctx.font = '500 18px monospace';
    ctx.fillText(subtitle, 128, 156);
  }

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.ClampToEdgeWrapping;
  tex.wrapT = THREE.ClampToEdgeWrapping;
  tex.anisotropy = anisotropy;
  return tex;
}

function makeLcdDisplayTexture(anisotropy: number): THREE.CanvasTexture {
  const { canvas: c, context: ctx } = createCanvas(512, 320);

  // Sleek deep obsidian-charcoal polarized IPS glass with subtle studio diagonal sheen
  const grad = ctx.createLinearGradient(0, 0, 512, 320);
  grad.addColorStop(0, '#12161c');
  grad.addColorStop(0.45, '#1b222b');
  grad.addColorStop(0.75, '#171d24');
  grad.addColorStop(1, '#101419');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 512, 320);

  // Subtle anti-glare RGB subpixel micro-grid
  for (let x = 0; x < 512; x += 6) {
    ctx.fillStyle = 'rgba(255, 100, 100, 0.025)';
    ctx.fillRect(x, 0, 2, 320);
    ctx.fillStyle = 'rgba(100, 255, 140, 0.025)';
    ctx.fillRect(x + 2, 0, 2, 320);
    ctx.fillStyle = 'rgba(100, 175, 255, 0.025)';
    ctx.fillRect(x + 4, 0, 2, 320);
  }

  // Crisp active-area hairline perimeter margin
  ctx.strokeStyle = 'rgba(180, 200, 220, 0.14)';
  ctx.lineWidth = 2;
  ctx.strokeRect(8, 8, 496, 304);

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = anisotropy;
  return tex;
}

function makeOpticalDiffuserTexture(anisotropy: number, dotMode: boolean): THREE.CanvasTexture {
  const { canvas: c, context: ctx } = createCanvas(256, 256);

  ctx.fillStyle = dotMode ? '#dcecf5' : '#eef3f6';
  ctx.fillRect(0, 0, 256, 256);

  if (dotMode) {
    // Laser-etched LGP optical extraction dot grid
    ctx.fillStyle = 'rgba(105, 156, 186, 0.78)';
    for (let y = 6; y < 256; y += 10) {
      for (let x = 6; x < 256; x += 10) {
        ctx.beginPath();
        ctx.arc(x, y, 1.9, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  } else {
    // Micro-prism BEF optical film diamond crosshatch
    ctx.strokeStyle = 'rgba(138, 156, 170, 0.72)';
    ctx.lineWidth = 1.2;
    for (let i = -256; i < 512; i += 8) {
      ctx.beginPath();
      ctx.moveTo(i, 0);
      ctx.lineTo(i + 256, 256);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(i, 256);
      ctx.lineTo(i + 256, 0);
      ctx.stroke();
    }
  }

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(8, 5);
  tex.anisotropy = anisotropy;
  return tex;
}

function makeSafetyLabelTexture(anisotropy: number): THREE.CanvasTexture {
  const { canvas: c, context: ctx } = createCanvas(128, 160);

  ctx.fillStyle = '#e5b822';
  ctx.fillRect(0, 0, 128, 160);

  ctx.strokeStyle = '#1f2328';
  ctx.lineWidth = 5;
  ctx.strokeRect(7, 7, 114, 146);

  // Warning triangle
  ctx.fillStyle = '#1f2328';
  ctx.beginPath();
  ctx.moveTo(64, 24);
  ctx.lineTo(100, 82);
  ctx.lineTo(28, 82);
  ctx.closePath();
  ctx.fill();

  ctx.fillStyle = '#e5b822';
  ctx.beginPath();
  ctx.moveTo(64, 34);
  ctx.lineTo(90, 76);
  ctx.lineTo(38, 76);
  ctx.closePath();
  ctx.fill();

  // Lightning bolt inside triangle
  ctx.fillStyle = '#1f2328';
  ctx.beginPath();
  ctx.moveTo(66, 42);
  ctx.lineTo(56, 58);
  ctx.lineTo(64, 58);
  ctx.lineTo(59, 73);
  ctx.lineTo(72, 55);
  ctx.lineTo(64, 55);
  ctx.closePath();
  ctx.fill();

  ctx.fillStyle = '#1f2328';
  ctx.font = 'bold 13px monospace';
  ctx.textAlign = 'center';
  ctx.fillText('CAUTION', 64, 106);
  ctx.font = 'bold 10px monospace';
  ctx.fillText('HIGH VOLTAGE', 64, 124);
  ctx.fillText('100-240V AC', 64, 140);

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = anisotropy;
  return tex;
}

function makeContactShadowTexture(): THREE.CanvasTexture {
  const { canvas: c, context: ctx } = createCanvas(256, 256);
  const grad = ctx.createRadialGradient(128, 128, 12, 128, 128, 124);
  grad.addColorStop(0, 'rgba(28, 34, 30, 0.34)');
  grad.addColorStop(0.55, 'rgba(28, 34, 30, 0.14)');
  grad.addColorStop(1, 'rgba(28, 34, 30, 0.0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 256, 256);
  return new THREE.CanvasTexture(c);
}

export function createMaterialPalette(
  isSoftwareGl: boolean,
  maxAnisotropy: number,
): MaterialPalette {
  const anisotropy = Math.max(1, Math.min(8, maxAnisotropy));
  const disposables: Array<{ dispose: () => void }> = [];
  const track = <T extends { dispose: () => void }>(item: T): T => {
    disposables.push(item);
    return item;
  };

  const brushedTex = track(makeBrushedTexture());
  const pcbGreenTex = track(makePcbTexture('#26643a', '#398a52', '#d7b25a', anisotropy));
  const pcbDarkTex = track(makePcbTexture('#1b2a26', '#2c4840', '#d7b25a', anisotropy));
  const pcbPsuTex = track(makePcbTexture('#9c6e2f', '#ba8a44', '#d8dbe0', anisotropy));
  const lcdTex = track(makeLcdDisplayTexture(anisotropy));
  const diffuserTex = track(makeOpticalDiffuserTexture(anisotropy, false));
  const lgpTex = track(makeOpticalDiffuserTexture(anisotropy, true));
  const safetyLabelTex = track(makeSafetyLabelTexture(anisotropy));
  const contactShadowTex = track(makeContactShadowTexture());

  const pcbGreen = track(
    new THREE.MeshStandardMaterial({
      color: 0xffffff,
      map: pcbGreenTex,
      roughness: 0.42,
      metalness: 0.12,
    }),
  );

  const pcbDark = track(
    new THREE.MeshStandardMaterial({
      color: 0xffffff,
      map: pcbDarkTex,
      roughness: 0.4,
      metalness: 0.15,
    }),
  );

  const pcbPsu = track(
    new THREE.MeshStandardMaterial({
      color: 0xffffff,
      map: pcbPsuTex,
      roughness: 0.55,
      metalness: 0.08,
    }),
  );

  const brushedAluminum = track(
    new THREE.MeshPhysicalMaterial({
      color: 0xd3d8dc,
      metalness: 0.88,
      roughness: 0.28,
      bumpMap: brushedTex,
      bumpScale: 0.008,
      roughnessMap: brushedTex,
      clearcoat: 0.18,
    }),
  );

  const anodizedShell = track(
    new THREE.MeshPhysicalMaterial({
      color: 0x46536b,
      metalness: 0.72,
      roughness: 0.34,
      bumpMap: brushedTex,
      bumpScale: 0.006,
      clearcoat: 0.3,
    }),
  );

  const tintedCap = track(
    new THREE.MeshPhysicalMaterial({
      color: 0x2f74c0,
      metalness: 0.05,
      roughness: 0.26,
      clearcoat: 0.6,
      transparent: true,
      opacity: 0.84,
    }),
  );

  const nickelSteel = track(
    new THREE.MeshPhysicalMaterial({
      color: 0xc2c8ce,
      metalness: 0.92,
      roughness: 0.22,
      bumpMap: brushedTex,
      bumpScale: 0.006,
      clearcoat: 0.22,
    }),
  );

  const goldPin = track(
    new THREE.MeshPhysicalMaterial({
      color: 0xe6be53,
      metalness: 0.95,
      roughness: 0.18,
      clearcoat: 0.25,
    }),
  );

  const solderSilver = track(
    new THREE.MeshStandardMaterial({
      color: 0xdbe0e5,
      metalness: 0.9,
      roughness: 0.24,
    }),
  );

  const copperCoil = track(
    new THREE.MeshStandardMaterial({
      color: 0xc76b39,
      metalness: 0.88,
      roughness: 0.3,
    }),
  );

  const brassWeight = track(
    new THREE.MeshPhysicalMaterial({
      color: 0xc8a44e,
      metalness: 0.9,
      roughness: 0.26,
      bumpMap: brushedTex,
      bumpScale: 0.006,
    }),
  );

  const softGraphite = track(
    new THREE.MeshStandardMaterial({ color: 0x23272e, roughness: 0.62, metalness: 0.08 }),
  );

  const satinGraphite = track(
    new THREE.MeshStandardMaterial({ color: 0x3b424e, roughness: 0.34, metalness: 0.28 }),
  );

  const matteBlackPlastic = track(
    new THREE.MeshStandardMaterial({
      color: 0x24282c,
      roughness: 0.62,
      metalness: 0.06,
    }),
  );

  const slatePlastic = track(
    new THREE.MeshStandardMaterial({
      color: 0x454d54,
      roughness: 0.58,
      metalness: 0.08,
    }),
  );

  const whitePlastic = track(
    new THREE.MeshStandardMaterial({
      color: 0xf1f3f1,
      roughness: 0.48,
      metalness: 0.02,
    }),
  );

  const offWhiteShell = track(
    new THREE.MeshStandardMaterial({
      color: 0xd6dbd7,
      roughness: 0.56,
      metalness: 0.04,
    }),
  );

  const frostedClear = track(
    new THREE.MeshPhysicalMaterial({
      color: 0xe9eff2,
      metalness: 0.05,
      roughness: 0.22,
      transmission: isSoftwareGl ? 0 : 0.72,
      transparent: true,
      opacity: isSoftwareGl ? 0.52 : 0.88,
      ior: 1.49,
      thickness: 0.35,
      clearcoat: 0.8,
      depthWrite: false,
    }),
  );

  const opticalAcrylic = track(
    new THREE.MeshPhysicalMaterial({
      color: 0xdcf0f8,
      metalness: 0.02,
      roughness: 0.1,
      transmission: isSoftwareGl ? 0 : 0.85,
      transparent: true,
      opacity: isSoftwareGl ? 0.42 : 0.92,
      ior: 1.52,
      thickness: 0.4,
      clearcoat: 1.0,
      depthWrite: false,
    }),
  );

  const siliconEpoxy = track(
    new THREE.MeshStandardMaterial({
      color: 0x1e2226,
      roughness: 0.52,
      metalness: 0.1,
    }),
  );

  const ceramicCap = track(
    new THREE.MeshStandardMaterial({
      color: 0xb98d62,
      roughness: 0.44,
      metalness: 0.06,
    }),
  );

  const rubberDark = track(
    new THREE.MeshStandardMaterial({
      color: 0x1a1d20,
      roughness: 0.88,
      metalness: 0.02,
    }),
  );

  const ptfeWhite = track(
    new THREE.MeshStandardMaterial({
      color: 0xf7f9fa,
      roughness: 0.2,
      metalness: 0.02,
    }),
  );

  const poronFoam = track(
    new THREE.MeshStandardMaterial({
      color: 0x2d3236,
      roughness: 0.94,
      metalness: 0.0,
    }),
  );

  const opcDrumCyan = track(
    new THREE.MeshPhysicalMaterial({
      color: 0x1d8a7e,
      metalness: 0.72,
      roughness: 0.16,
      clearcoat: 0.85,
      clearcoatRoughness: 0.12,
    }),
  );

  const fuserOrange = track(
    new THREE.MeshStandardMaterial({
      color: 0xc9522e,
      roughness: 0.36,
      metalness: 0.12,
    }),
  );

  const ledGlowGreen = track(
    new THREE.MeshStandardMaterial({
      color: 0xb8ffd8,
      emissive: 0x2fd67c,
      emissiveIntensity: 1.3,
      roughness: 0.2,
    }),
  );

  const ledGlowWarm = track(
    new THREE.MeshStandardMaterial({
      color: 0xfff8e6,
      emissive: 0xffdf99,
      emissiveIntensity: 0.95,
      roughness: 0.25,
    }),
  );

  const lcdDisplay = track(
    new THREE.MeshStandardMaterial({
      color: 0xffffff,
      map: lcdTex,
      roughness: 0.22,
      metalness: 0.16,
    }),
  );

  const diffuserSheet = track(
    new THREE.MeshStandardMaterial({
      color: 0xffffff,
      map: diffuserTex,
      roughness: 0.4,
      metalness: 0.04,
      transparent: true,
      opacity: 0.56,
      depthWrite: false,
    }),
  );

  const lgpAcrylic = track(
    new THREE.MeshPhysicalMaterial({
      color: 0xaadbf2,
      map: lgpTex,
      metalness: 0.02,
      roughness: 0.1,
      transmission: isSoftwareGl ? 0 : 0.82,
      transparent: true,
      opacity: isSoftwareGl ? 0.45 : 0.78,
      ior: 1.52,
      thickness: 0.35,
      clearcoat: 0.95,
      depthWrite: false,
    }),
  );

  const reflectorFilm = track(
    new THREE.MeshStandardMaterial({
      color: 0xffffff,
      roughness: 0.32,
      metalness: 0.14,
    }),
  );

  const psuSafetyYellow = track(
    new THREE.MeshStandardMaterial({
      color: 0xffffff,
      map: safetyLabelTex,
      roughness: 0.42,
      metalness: 0.04,
    }),
  );

  const paperWhite = track(
    new THREE.MeshStandardMaterial({
      color: 0xf9faf8,
      roughness: 0.85,
      metalness: 0.0,
    }),
  );

  const accentBlue = track(
    new THREE.MeshStandardMaterial({
      color: 0x2a699c,
      roughness: 0.45,
      metalness: 0.1,
    }),
  );

  const accentTerracotta = track(
    new THREE.MeshStandardMaterial({
      color: 0xc75c3c,
      roughness: 0.5,
      metalness: 0.04,
    }),
  );

  const accentTeal = track(
    new THREE.MeshStandardMaterial({
      color: 0x247d64,
      roughness: 0.48,
      metalness: 0.05,
    }),
  );

  const createChipTop = (title: string, subtitle = '') => {
    const tex = track(makeChipLabelTexture(title, subtitle, anisotropy));
    return track(
      new THREE.MeshStandardMaterial({
        color: 0xffffff,
        map: tex,
        roughness: 0.48,
        metalness: 0.1,
      }),
    );
  };

  return {
    pcbGreen,
    pcbDark,
    pcbPsu,
    brushedAluminum,
    anodizedShell,
    tintedCap,
    nickelSteel,
    goldPin,
    solderSilver,
    copperCoil,
    brassWeight,
    matteBlackPlastic,
    softGraphite,
    satinGraphite,
    slatePlastic,
    whitePlastic,
    offWhiteShell,
    frostedClear,
    opticalAcrylic,
    siliconEpoxy,
    ceramicCap,
    rubberDark,
    ptfeWhite,
    poronFoam,
    opcDrumCyan,
    fuserOrange,
    ledGlowGreen,
    ledGlowWarm,
    lcdDisplay,
    diffuserSheet,
    lgpAcrylic,
    reflectorFilm,
    psuSafetyYellow,
    paperWhite,
    accentBlue,
    accentTerracotta,
    accentTeal,
    createChipTop,
    contactShadowTex,
    dispose: () => {
      for (const item of disposables) item.dispose();
    },
  };
}
