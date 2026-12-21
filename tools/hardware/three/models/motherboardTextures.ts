import * as THREE from 'three';
import { createCanvas } from '../canvas.js';
import { ATX24, CHIPSET, DIMM, EPS, HOLES, M2, PCIE1, PCIE16, SATA, SOCKET } from './motherboardLayout.js';
import { BOARD_DEPTH, BOARD_WIDTH, seeded } from './motherboardKit.js';

function finish(canvas: HTMLCanvasElement, anisotropy: number): THREE.CanvasTexture {
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = anisotropy;
  // The top of the canvas is the back of the board (small Z), as the UVs are set from X and Z
  tex.flipY = false;
  return tex;
}

type Point = [number, number];

/**
 * The top face of the board: solder mask with the copper routing showing through it, vias, test pads, the
 * printed white markings and the rings round the screw holes. It is drawn once, in board coordinates.
 */
export function makeBoardTexture(anisotropy: number): THREE.CanvasTexture {
  const W = 2432;
  const H = 1952;
  const { canvas, context: ctx } = createCanvas(W, H);
  const S = W / BOARD_WIDTH;
  const X = (x: number) => (x + BOARD_WIDTH / 2) * S;
  const Z = (z: number) => (z + BOARD_DEPTH / 2) * S;
  const rand = seeded(7);

  // Solder mask with a faint grain
  ctx.fillStyle = '#12171b';
  ctx.fillRect(0, 0, W, H);
  for (let i = 0; i < 14000; i++) {
    ctx.fillStyle = rand() > 0.5 ? 'rgba(255,255,255,0.03)' : 'rgba(0,0,0,0.12)';
    ctx.fillRect(rand() * W, rand() * H, 1 + rand() * 2, 1 + rand() * 2);
  }

  // Copper pours under the mask show as slightly lighter areas
  ctx.fillStyle = 'rgba(88,112,122,0.13)';
  const pours: Array<[number, number, number, number]> = [
    [-2.9, -2.65, -0.1, 0.4],
    [-1.9, -1.4, -0.4, 0.3],
    [0.3, -2.95, 1.7, -2.7],
    [1.7, 0.6, 3.0, 2.9],
    [-3.7, 1.2, -2.95, 2.95],
  ];
  for (const [x0, z0, x1, z1] of pours) ctx.fillRect(X(x0), Z(z0), X(x1) - X(x0), Z(z1) - Z(z0));

  // Routing: a bundle is several parallel lines, each shifted a little from the one before
  const bundle = (pts: Point[], n: number, dx: number, dz: number, lw = 2.4, alpha = 0.2) => {
    ctx.lineWidth = lw;
    ctx.lineJoin = 'round';
    ctx.lineCap = 'round';
    for (let k = 0; k < n; k++) {
      ctx.strokeStyle = `rgba(150,180,190,${alpha * (0.7 + rand() * 0.5)})`;
      ctx.beginPath();
      pts.forEach(([x, z], i) => {
        const px = X(x + k * dx);
        const pz = Z(z + k * dz);
        if (i === 0) ctx.moveTo(px, pz);
        else ctx.lineTo(px, pz);
      });
      ctx.stroke();
    }
  };

  // Memory buses from the socket out to the four slots
  bundle([[-0.5, -1.2], [-0.3, -1.2], [-0.15, -1.05], [0.42, -1.05]], 22, 0, 0.055);
  bundle([[-0.5, -1.18], [-0.35, -1.18], [-0.2, -0.9], [0.42, -0.9]], 10, 0, 0.05, 2, 0.15);
  // PCI Express lanes from the processor to the long slot and the first M.2 slot
  bundle([[-1.65, 0.22], [-1.65, 0.7], [-1.3, 1.05], [-1.3, 1.4]], 16, 0.045, 0);
  bundle([[-1.0, 0.22], [-1.0, 0.5], [-0.6, 0.5], [-0.6, 1.4]], 10, 0.04, 0);
  bundle([[-1.9, 0.2], [-1.9, 0.62]], 8, 0.04, 0);
  // The fast link between processor and chipset
  bundle([[-0.5, 0.15], [0.3, 0.15], [0.45, 0.3], [1.0, 0.3], [1.15, 0.85], [1.75, 0.85]], 14, 0, 0.045);
  // The chipset out to SATA, the M.2 slots and the front headers
  bundle([[2.85, 1.1], [2.95, 1.0], [2.95, 0.0]], 8, 0.035, 0);
  bundle([[2.1, 2.2], [2.1, 2.45], [1.6, 2.85]], 12, 0.04, 0);
  bundle([[2.6, 2.2], [2.6, 2.4], [3.2, 2.84]], 8, 0.04, 0);
  bundle([[1.75, 1.9], [1.5, 1.95], [-0.3, 1.95], [-0.5, 2.05]], 10, 0, 0.04);
  // Power from the regulators to the socket
  bundle([[-2.5, -1.9], [-2.5, -1.45], [-1.75, -1.4]], 6, 0.05, 0, 5, 0.22);
  bundle([[-2.2, -0.9], [-1.95, -0.9], [-1.9, -0.6]], 6, 0, 0.1, 5, 0.22);
  bundle([[-2.95, 1.45], [-2.4, 1.45], [-2.3, 1.6]], 8, 0, 0.05);
  // Short loose stubs fill the rest of the board
  ctx.lineWidth = 2;
  for (let i = 0; i < 260; i++) {
    const x = (rand() * 7 - 3.5) as number;
    const z = (rand() * 5.6 - 2.8) as number;
    const l = 0.08 + rand() * 0.22;
    const diag = rand() > 0.5;
    ctx.strokeStyle = `rgba(150,180,190,${0.07 + rand() * 0.1})`;
    ctx.beginPath();
    ctx.moveTo(X(x), Z(z));
    ctx.lineTo(X(x + l), Z(z + (diag ? l : 0)));
    ctx.lineTo(X(x + l + (diag ? 0 : l * 0.5)), Z(z + (diag ? l : l * 0.5)));
    ctx.stroke();
  }

  // Vias: tiny plated holes, dark with a pale ring
  for (let i = 0; i < 3400; i++) {
    const x = X(rand() * 7.4 - 3.7);
    const z = Z(rand() * 5.9 - 2.95);
    ctx.fillStyle = 'rgba(150,170,175,0.20)';
    ctx.beginPath();
    ctx.arc(x, z, 3.4, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#05070a';
    ctx.beginPath();
    ctx.arc(x, z, 1.7, 0, Math.PI * 2);
    ctx.fill();
  }

  // Exposed gold test points and the two alignment marks used by the assembly machines
  for (let i = 0; i < 70; i++) {
    ctx.fillStyle = '#b89a4c';
    ctx.beginPath();
    ctx.arc(X(rand() * 7.2 - 3.6), Z(rand() * 5.8 - 2.9), 4.2, 0, Math.PI * 2);
    ctx.fill();
  }
  for (const [fx, fz] of [[-3.7, -2.95], [3.7, 2.95]] as Point[]) {
    ctx.fillStyle = '#c8a95a';
    ctx.beginPath();
    ctx.arc(X(fx), Z(fz), 8, 0, Math.PI * 2);
    ctx.fill();
  }

  // Rings of gold round the screw holes
  for (const [hx, hz] of HOLES) {
    const grad = ctx.createRadialGradient(X(hx), Z(hz), 0.08 * S, X(hx), Z(hz), 0.13 * S);
    grad.addColorStop(0, '#b8963f');
    grad.addColorStop(1, '#7d6428');
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(X(hx), Z(hz), 0.13 * S, 0, Math.PI * 2);
    ctx.fill();
  }

  // --- Printed markings -------------------------------------------------------------------------------------
  const ink = 'rgba(232,238,240,0.88)';
  const sil = (text: string, x: number, z: number, size = 15, rot = 0, align: CanvasTextAlign = 'left') => {
    ctx.save();
    ctx.translate(X(x), Z(z));
    ctx.rotate((rot * Math.PI) / 180);
    ctx.fillStyle = ink;
    ctx.font = `600 ${size}px "IBM Plex Mono", monospace`;
    ctx.textAlign = align;
    ctx.fillText(text, 0, 0);
    ctx.restore();
  };
  const outline = (x0: number, z0: number, x1: number, z1: number, lw = 2.2) => {
    ctx.strokeStyle = ink;
    ctx.lineWidth = lw;
    ctx.strokeRect(X(x0), Z(z0), X(x1) - X(x0), Z(z1) - Z(z0));
  };
  const pin1 = (x: number, z: number) => {
    ctx.fillStyle = ink;
    ctx.beginPath();
    ctx.moveTo(X(x), Z(z));
    ctx.lineTo(X(x + 0.045), Z(z));
    ctx.lineTo(X(x), Z(z + 0.045));
    ctx.closePath();
    ctx.fill();
  };

  // Outlines of the big connectors
  outline(SOCKET.x - 0.72, SOCKET.z - 0.78, SOCKET.x + 0.72, SOCKET.z + 0.78, 3);
  DIMM.xs.forEach((x, i) => {
    outline(x - 0.14, DIMM.z - DIMM.len / 2 - 0.04, x + 0.14, DIMM.z + DIMM.len / 2 + 0.04, 1.6);
    sil(`DIMM_${i % 2 === 0 ? 'A' : 'B'}${i < 2 ? 1 : 2}`, x - 0.02, DIMM.z + DIMM.len / 2 + 0.17, 12, -90);
  });
  outline(PCIE16.x - PCIE16.len / 2 - 0.1, PCIE16.z - 0.2, PCIE16.x + PCIE16.len / 2 + 0.2, PCIE16.z + 0.2, 2);
  for (const p of PCIE1) outline(p.x - 0.36, p.z - 0.15, p.x + 0.36, p.z + 0.15, 1.8);
  for (const m of M2) outline(m.conn - 0.2, m.z - 0.32, m.conn + m.len + 0.1, m.z + 0.32, 1.8);
  outline(CHIPSET.x - CHIPSET.size / 2 - 0.06, CHIPSET.z - CHIPSET.size / 2 - 0.06, CHIPSET.x + CHIPSET.size / 2 + 0.06, CHIPSET.z + CHIPSET.size / 2 + 0.06, 2.4);
  outline(ATX24.x - 0.22, ATX24.z - ATX24.len / 2 - 0.05, ATX24.x + 0.22, ATX24.z + ATX24.len / 2 + 0.05, 2);
  for (const e of EPS) outline(e.x - e.len / 2 - 0.05, e.z - 0.2, e.x + e.len / 2 + 0.05, e.z + 0.2, 2);
  outline(SATA.x - 0.36, SATA.z0 - 0.24, SATA.x + 0.36, SATA.z0 + SATA.step * (SATA.count - 1) + 0.24, 1.8);

  // Names beside them
  sil('CPU', SOCKET.x - 0.2, SOCKET.z + 0.74, 16);
  sil('LGA1700', SOCKET.x + 0.28, SOCKET.z - 0.82, 13);
  pin1(SOCKET.x - 0.76, SOCKET.z + 0.64);
  sil('PCIEX16(G5)', PCIE16.x - PCIE16.len / 2, PCIE16.z - 0.25, 13);
  sil('PCIEX1_1', PCIE1[0].x - 0.3, PCIE1[0].z - 0.2, 11);
  sil('PCIEX1_2', PCIE1[1].x - 0.3, PCIE1[1].z - 0.2, 11);
  sil('M.2_1(G5)', M2[0].conn + 0.85, M2[0].z - 0.37, 12);
  sil('M.2_2(G4)', M2[1].conn + 0.85, M2[1].z - 0.37, 12);
  sil('PCH', CHIPSET.x - 0.14, CHIPSET.z - 0.63, 13);
  sil('SATA6G_1-6', SATA.x - 0.35, SATA.z0 - 0.3, 11);
  sil('ATX_PWR', ATX24.x + 0.28, ATX24.z + 0.5, 12, -90);
  sil('EATX12V_1', EPS[0].x - 0.34, EPS[0].z - 0.24, 11);
  sil('EATX12V_2', EPS[1].x - 0.34, EPS[1].z - 0.24, 11);
  sil('CPU_FAN', 0.02, -2.72, 10);
  sil('CPU_OPT', 0.72, -2.72, 10);
  sil('AIO_PUMP', 1.42, -2.72, 10);
  sil('CHA_FAN1', 2.12, -2.72, 10);
  sil('CHA_FAN2', 2.8, -2.72, 10);
  sil('AUDIO', -3.5, 1.35, 14);
  sil('LAN', -2.42, 1.9, 11);
  sil('WIFI', -3.12, 0.6, 11);
  sil('BIOS', 1.68, 2.37, 11);
  sil('BAT', 2.5, 2.3, 11);
  sil('AAFP', -3.5, 2.62, 10);
  sil('USB_1-2', -2.8, 2.62, 10);
  sil('USB_3-4', -2.15, 2.62, 10);
  sil('U32G1_E1', -1.55, 2.62, 10);
  sil('U32G2_C1', -0.78, 2.62, 10);
  sil('Q-CODE', 0.7, 2.64, 10);
  sil('PWR', 1.28, 2.65, 10);
  sil('RST', 1.52, 2.65, 10);
  sil('F_PANEL', 3.12, 2.64, 10);
  sil('CPU DRAM BOOT VGA', 0.1, 2.68, 8);
  sil('TPM', 2.78, -0.7, 10);
  sil('SIO', 2.12, -2.28, 10);
  sil('VRM', -1.4, -1.28, 11);

  // The name of the board, large, on the quiet area to the right of the memory slots
  ctx.save();
  ctx.translate(X(2.45), Z(-1.5));
  ctx.rotate(-Math.PI / 2);
  ctx.fillStyle = 'rgba(232,238,240,0.92)';
  ctx.font = '800 64px Manrope, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('NOVA Z790-E', 0, 0);
  ctx.font = '600 26px "IBM Plex Mono", monospace';
  ctx.fillText('GAMING WIFI', 0, 40);
  ctx.font = '500 16px "IBM Plex Mono", monospace';
  ctx.fillText('ATX 305 x 244 mm   REV 1.02   MADE IN EU', 0, 74);
  ctx.restore();
  // Small marks every board carries
  ctx.fillStyle = ink;
  ctx.font = '600 14px "IBM Plex Mono", monospace';
  ctx.fillText('94V-0   RoHS   CE   FCC   WEEE', X(-0.2), Z(-2.98));
  ctx.strokeStyle = ink;
  ctx.lineWidth = 2;
  ctx.strokeRect(X(3.12), Z(-2.1), 0.28 * S, 0.28 * S);
  for (let i = 0; i < 90; i++) {
    if (rand() > 0.45) ctx.fillRect(X(3.14) + (i % 9) * 6.4, Z(-2.08) + Math.floor(i / 9) * 6.4, 5, 5);
  }

  // Part numbers next to the little parts
  ctx.font = '500 9px "IBM Plex Mono", monospace';
  for (let i = 0; i < 260; i++) {
    ctx.fillStyle = 'rgba(232,238,240,0.45)';
    const tag = `${['C', 'R', 'L', 'D', 'Q'][Math.floor(rand() * 5)]}${Math.floor(rand() * 900 + 10)}`;
    ctx.fillText(tag, X(rand() * 7.2 - 3.6), Z(rand() * 5.8 - 2.9));
  }

  return finish(canvas, anisotropy);
}

/** The top of the rear armor: gunmetal with cut lines, and a separate glow map for the lit parts */
export function makeShroudTextures(anisotropy: number): { map: THREE.CanvasTexture; glow: THREE.CanvasTexture } {
  const W = 480;
  const H = 1920;
  const base = createCanvas(W, H);
  const glow = createCanvas(W, H);
  const rand = seeded(31);

  const g = base.context;
  const grad = g.createLinearGradient(0, 0, W, 0);
  grad.addColorStop(0, '#1b1e23');
  grad.addColorStop(0.5, '#2a2e35');
  grad.addColorStop(1, '#1b1e23');
  g.fillStyle = grad;
  g.fillRect(0, 0, W, H);
  // Brushed grain
  for (let i = 0; i < 2600; i++) {
    g.fillStyle = rand() > 0.5 ? 'rgba(255,255,255,0.04)' : 'rgba(0,0,0,0.12)';
    g.fillRect(rand() * W, rand() * H, 1, 20 + rand() * 120);
  }
  // Angled cut lines
  for (let i = 0; i < 14; i++) {
    g.strokeStyle = 'rgba(0,0,0,0.5)';
    g.lineWidth = 3 + rand() * 4;
    const y = 80 + i * 130;
    g.beginPath();
    g.moveTo(0, y + 90);
    g.lineTo(W, y - 60);
    g.stroke();
    g.strokeStyle = 'rgba(255,255,255,0.09)';
    g.lineWidth = 1.5;
    g.beginPath();
    g.moveTo(0, y + 94);
    g.lineTo(W, y - 56);
    g.stroke();
  }
  // Vertical logo and a row of small marks, readable from the front of the board
  g.save();
  g.translate(W / 2 + 6, H / 2);
  g.rotate(-Math.PI / 2);
  g.fillStyle = 'rgba(232,238,240,0.88)';
  g.font = '900 150px Manrope, sans-serif';
  g.textAlign = 'center';
  g.fillText('NOVA', 0, 40);
  g.font = '600 34px "IBM Plex Mono", monospace';
  g.fillText('Z790-E  GAMING', 0, 96);
  g.restore();

  const l = glow.context;
  l.fillStyle = '#000000';
  l.fillRect(0, 0, W, H);
  l.save();
  l.translate(W / 2 + 6, H / 2);
  l.rotate(-Math.PI / 2);
  l.fillStyle = '#35e0cf';
  l.font = '900 150px Manrope, sans-serif';
  l.textAlign = 'center';
  l.fillText('NOVA', 0, 40);
  l.restore();
  l.fillStyle = '#35e0cf';
  l.fillRect(34, 0, 7, H);
  l.fillRect(W - 41, 0, 7, H);

  return { map: finish(base.canvas, anisotropy), glow: finish(glow.canvas, anisotropy) };
}

/** A label plate for heatsink tops: dark brushed metal with engraved lines and a name */
export function makePlateTexture(title: string, sub: string, anisotropy: number, aspect = 2): THREE.CanvasTexture {
  const W = Math.round(256 * aspect);
  const H = 256;
  const fs = Math.min(1, W / 512);
  const { canvas, context: ctx } = createCanvas(W, H);
  const rand = seeded(title.length * 17 + 3);
  const grad = ctx.createLinearGradient(0, 0, 0, H);
  grad.addColorStop(0, '#2c3037');
  grad.addColorStop(1, '#1b1e23');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, W, H);
  for (let i = 0; i < 700; i++) {
    ctx.fillStyle = rand() > 0.5 ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.14)';
    ctx.fillRect(rand() * W, rand() * H, 30 + rand() * 120, 1);
  }
  ctx.strokeStyle = 'rgba(255,255,255,0.16)';
  ctx.lineWidth = 2;
  ctx.strokeRect(10, 10, W - 20, H - 20);
  ctx.beginPath();
  ctx.moveTo(10, H - 56);
  ctx.lineTo(W - 120, H - 56);
  ctx.lineTo(W - 90, H - 10);
  ctx.stroke();
  ctx.fillStyle = 'rgba(232,238,240,0.9)';
  ctx.textAlign = 'left';
  ctx.font = `800 ${Math.round(66 * fs * (aspect < 1.5 ? 1.5 : 1))}px Manrope, sans-serif`;
  ctx.fillText(title, 34 * fs, 108);
  ctx.font = `600 ${Math.round(24 * fs * (aspect < 1.5 ? 1.5 : 1))}px "IBM Plex Mono", monospace`;
  ctx.fillStyle = '#35e0cf';
  ctx.fillText(sub, 36 * fs, 150);
  return finish(canvas, anisotropy);
}

/** The little two-digit debug display, lit orange on black */
export function makeDisplayTexture(text: string, anisotropy: number): THREE.CanvasTexture {
  const { canvas, context: ctx } = createCanvas(128, 64);
  ctx.fillStyle = '#060403';
  ctx.fillRect(0, 0, 128, 64);
  ctx.fillStyle = '#ff7a1e';
  ctx.shadowColor = '#ff5a00';
  ctx.shadowBlur = 8;
  ctx.font = '700 52px "IBM Plex Mono", monospace';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(text, 64, 36);
  return (() => {
    const tex = finish(canvas, anisotropy);
    tex.flipY = true;
    return tex;
  })();
}

/** The top of the processor lid: brushed nickel with the laser etched name and numbers */
export function makeIhsTexture(anisotropy: number): THREE.CanvasTexture {
  const W = 512;
  const H = 440;
  const { canvas, context: ctx } = createCanvas(W, H);
  const rand = seeded(5);
  const grad = ctx.createLinearGradient(0, 0, W, H);
  grad.addColorStop(0, '#b9bec4');
  grad.addColorStop(0.5, '#d9dde1');
  grad.addColorStop(1, '#a9aeb4');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, W, H);
  for (let i = 0; i < 1800; i++) {
    ctx.fillStyle = rand() > 0.5 ? 'rgba(255,255,255,0.18)' : 'rgba(0,0,0,0.10)';
    ctx.fillRect(rand() * W, rand() * H, 20 + rand() * 90, 1);
  }
  ctx.fillStyle = 'rgba(40,44,50,0.9)';
  ctx.textAlign = 'center';
  ctx.font = '800 64px Manrope, sans-serif';
  ctx.fillText('NOVA CORE', W / 2, 150);
  ctx.font = '700 36px "IBM Plex Mono", monospace';
  ctx.fillText('24 CORES  32 THREADS', W / 2, 215);
  ctx.font = '600 26px "IBM Plex Mono", monospace';
  ctx.fillText('5.8 GHZ  125 W  LGA1700', W / 2, 262);
  ctx.font = '500 20px "IBM Plex Mono", monospace';
  ctx.fillText('SRMBK  Q3D8  MALAYSIA  4310A', W / 2, 330);
  ctx.strokeStyle = 'rgba(40,44,50,0.55)';
  ctx.lineWidth = 3;
  ctx.strokeRect(24, 24, W - 48, H - 48);
  return finish(canvas, anisotropy);
}

/** The label on the side of a memory module's heat spreader. It is drawn for a plane, so it is upright with flipY */
export function makeRamLabelTexture(anisotropy: number): THREE.CanvasTexture {
  const W = 1024;
  const H = 160;
  const { canvas, context: ctx } = createCanvas(W, H);
  const grad = ctx.createLinearGradient(0, 0, 0, H);
  grad.addColorStop(0, '#30343b');
  grad.addColorStop(1, '#1d2025');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = 'rgba(232,238,240,0.92)';
  ctx.textAlign = 'left';
  ctx.font = '900 76px Manrope, sans-serif';
  ctx.fillText('NOVA', 40, 96);
  ctx.fillStyle = '#35e0cf';
  ctx.font = '700 30px "IBM Plex Mono", monospace';
  ctx.fillText('DDR5 6400  CL32', 330, 70);
  ctx.fillStyle = 'rgba(232,238,240,0.7)';
  ctx.font = '600 24px "IBM Plex Mono", monospace';
  ctx.fillText('16GB  1.35V  XMP 3.0', 330, 112);
  ctx.fillRect(760, 30, 3, 100);
  ctx.font = '500 20px "IBM Plex Mono", monospace';
  ctx.fillText('NV5R6400C32-16G', 790, 74);
  ctx.fillText('MADE IN TAIWAN', 790, 108);
  const tex = finish(canvas, anisotropy);
  tex.flipY = true;
  return tex;
}

/** The sticker on a solid state drive, to be laid flat like the plates */
export function makeSsdLabelTexture(anisotropy: number): THREE.CanvasTexture {
  const W = 512;
  const H = 256;
  const { canvas, context: ctx } = createCanvas(W, H);
  ctx.fillStyle = '#e9ecef';
  ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = '#16191d';
  ctx.fillRect(0, 0, W, 70);
  ctx.fillStyle = '#35e0cf';
  ctx.font = '900 46px Manrope, sans-serif';
  ctx.textAlign = 'left';
  ctx.fillText('NOVA N9 PRO', 26, 52);
  ctx.fillStyle = '#16191d';
  ctx.font = '800 56px Manrope, sans-serif';
  ctx.fillText('1 TB', 26, 138);
  ctx.font = '600 24px "IBM Plex Mono", monospace';
  ctx.fillText('PCIe 5.0 x4  NVMe 2.0', 26, 178);
  ctx.fillText('M.2 2280  3.3V', 26, 212);
  for (let i = 0; i < 28; i++) ctx.fillRect(330 + i * 6, 120, i % 3 === 0 ? 2 : 4, 90);
  return finish(canvas, anisotropy);
}
