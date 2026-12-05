// The outside of the mouse: the two click buttons, the top cover with its side panels and lit frames, the
// glossy channel in the middle, the honeycomb grilles of the nose and the thumb buttons

import * as THREE from 'three';
import { createCanvas } from '../canvas.js';
import type { MaterialPalette } from '../materials.js';
import {
  FLOOR, FRONT, REAR, angleAt, angleOfHeight, buildSkin, buildSkinLine, curve, ease, halfWidthAt, topAt, type Profile,
} from './mouseShape.js';

const HALF_TURN = Math.PI;
const { lerp, clamp } = THREE.MathUtils;

/** The lower edge of the click buttons where they hang over the grilles */
const NOSE: Profile = [[FRONT, -0.02], [-1.41, 0.05], [-0.875, 0.13]];
/** The two edges of the lit frame around a side panel, as heights along the mouse */
const FRAME_START = -0.875;
const FRAME_END = 1.15;
const FRAME_TOP: Profile = [
  [FRAME_START, 0.13], [-0.62, 0.241], [-0.36, 0.345], [-0.1, 0.41], [0.125, 0.448], [0.33, 0.45], [0.52, 0.42],
  [0.685, 0.345], [0.815, 0.24], [0.945, 0.11], [1.06, -0.058], [FRAME_END, -0.235],
];
const FRAME_BOTTOM: Profile = [
  [FRAME_START, 0.13], [-0.77, 0.017], [-0.62, -0.11], [-0.45, -0.205], [-0.32, -0.245], [-0.135, -0.258],
  [0.6, -0.262], [0.95, -0.255], [FRAME_END, -0.235],
];
const TAIL: Profile = [[FRAME_END, -0.235], [1.41, -0.205], [1.62, -0.175], [REAR, -0.16]];

const nose = curve(NOSE);
const frameTop = curve(FRAME_TOP);
const frameBottom = curve(FRAME_BOTTOM);
const tail = curve(TAIL);

/** Where the top of the body meets what is under it */
const edgeAt = (z: number) => (z < FRAME_START ? nose(z) : z > FRAME_END ? tail(z) : frameTop(z));
const edgeAngle = (z: number) => angleOfHeight(edgeAt(z), z);

/** Half of the width of the glossy channel between the two buttons */
const channelAt = (z: number) => lerp(0.19, 0.215, clamp((z - FRONT) / 0.45, 0, 1));
const CHANNEL_END = 0.19;
/** The channel ends round at the back */
const channelHalf = (z: number) => (z <= 0 ? channelAt(z) : channelAt(0) * Math.sqrt(Math.max(0, 1 - Math.pow(z / CHANNEL_END, 2))));
const SLOT = 0.125;

/** Where a click button ends at the back: the seam runs further back down the sides than in the middle */
const buttonEnd = (inwards: number) => 0.34 * Math.pow(1 - inwards, 1.5);

/** The angle of a point of a click button, from its lower edge (0) to the channel (1) */
const buttonAngle = (inwards: number, z: number) => {
  const lower = edgeAngle(z);
  return lerp(lower, Math.max(lower, angleAt(channelAt(z), z)), inwards);
};

const mirror = (angle: number, mirrored: boolean) => (mirrored ? HALF_TURN - angle : angle);

/** One of the two click buttons: the upper body from the nose to the seam, beside the channel */
export function buildClickButton(side: -1 | 1): THREE.BufferGeometry {
  return buildSkin((along, across) => {
    const inwards = side < 0 ? across : 1 - across;
    const z = FRONT + (buttonEnd(inwards) - FRONT) * ease(along * 0.82) / ease(0.82);
    return { z, angle: mirror(buttonAngle(inwards, z), side > 0) };
  }, 0.05, 0, 72, 24);
}

/** The thin dark seam under the part of a click button which hangs over the nose */
export function buildButtonSeam(side: -1 | 1): THREE.BufferGeometry {
  return buildSkinLine(share => {
    const z = lerp(FRONT + 0.03, FRAME_START, share);
    return { z, angle: mirror(edgeAngle(z), side > 0) };
  }, 0.008);
}

export interface MouseFinishes {
  /** The matte top */
  body: THREE.MeshStandardMaterial;
  /** The rougher side panels */
  panel: THREE.MeshStandardMaterial;
  /** The shiny channel */
  gloss: THREE.MeshStandardMaterial;
  /** The shiny small buttons, lighter so that they stand out */
  key: THREE.MeshStandardMaterial;
  grille: THREE.MeshStandardMaterial;
  /** The dark inside of an opening */
  hollow: THREE.MeshStandardMaterial;
  dispose: () => void;
}

function paintHoneycomb(): THREE.CanvasTexture {
  const size = 256;
  const { canvas, context } = createCanvas(size, size);
  context.fillStyle = '#4a505a';
  context.fillRect(0, 0, size, size);
  const column = size / 12;
  const row = size / 14;
  const radius = row / 1.5;
  context.fillStyle = '#050608';
  for (let j = -1; j <= 14; j++) {
    for (let i = -1; i <= 12; i++) {
      const x = (i + (j % 2 === 0 ? 0 : 0.5)) * column;
      const y = j * row;
      context.beginPath();
      for (let corner = 0; corner < 6; corner++) {
        const angle = (corner / 6) * Math.PI * 2 + Math.PI / 6;
        context.lineTo(x + Math.cos(angle) * radius * 0.8, y + Math.sin(angle) * radius * 0.8);
      }
      context.fill();
    }
  }
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.wrapS = texture.wrapT = THREE.RepeatWrapping;
  texture.anisotropy = 8;
  return texture;
}

/** Each mesh takes its own copy of these, so the originals are freed together with the model */
export function createMouseFinishes(palette: MaterialPalette): MouseFinishes {
  const body = palette.satinGraphite.clone();
  body.color.set(0x24262b);
  body.roughness = 0.66;
  body.metalness = 0.06;
  const panel = body.clone();
  panel.color.set(0x1b1d21);
  panel.roughness = 0.8;
  const gloss = body.clone();
  gloss.color.set(0x0c0d10);
  gloss.roughness = 0.2;
  gloss.metalness = 0.25;
  const key = gloss.clone();
  key.color.set(0x3b4049);
  key.roughness = 0.24;
  key.metalness = 0.45;
  const honeycomb = paintHoneycomb();
  const grille = new THREE.MeshStandardMaterial({ map: honeycomb, roughness: 0.6, metalness: 0.2, side: THREE.DoubleSide });
  const hollow = new THREE.MeshStandardMaterial({ color: 0x030304, roughness: 1, metalness: 0, envMapIntensity: 0.1 });
  return {
    hollow,
    body,
    panel,
    gloss,
    key,
    grille,
    dispose: () => {
      for (const item of [body, panel, gloss, key, grille, hollow, honeycomb]) item.dispose();
    },
  };
}

/** The honeycomb front under the click buttons, set a little back from their edge */
function buildGrille(): THREE.BufferGeometry {
  const geometry = new THREE.PlaneGeometry(2, 1, 64, 8);
  const position = geometry.getAttribute('position') as THREE.BufferAttribute;
  const uv = geometry.getAttribute('uv') as THREE.BufferAttribute;
  for (let i = 0; i < position.count; i++) {
    const x = position.getX(i) * 0.862;
    const up = position.getY(i) + 0.5;
    const z = -1.53 + 0.27 * Math.pow(x / 0.862, 4);
    const top = Math.max(FLOOR + 0.02, Math.min(nose(z) + 0.015, topAt(x, z) - 0.025));
    const y = lerp(FLOOR, top, up);
    position.setXYZ(i, x, y, z);
    uv.setXY(i, x * 1.5, y * 1.5);
  }
  geometry.computeVertexNormals();
  return geometry;
}

/** The glossy strip down the middle with the opening for the wheel */
function addChannel(group: THREE.Group, finishes: MouseFinishes, dark: THREE.Material) {
  const start = FRONT + 0.18;
  for (const mirrored of [false, true]) {
    const rail = buildSkin((along, across) => {
      const z = lerp(start, CHANNEL_END, along);
      const outer = channelHalf(z);
      const inner = Math.min(SLOT, outer);
      const distance = Math.max(0.001, lerp(outer, inner, mirrored ? 1 - across : across));
      return { z, angle: mirror(angleAt(distance, z), mirrored) };
    }, 0.045, 0.006, 72, 4);
    group.add(new THREE.Mesh(rail, finishes.gloss));
    const edge = buildSkinLine(share => {
      const z = lerp(start, CHANNEL_END, Math.sin(share * Math.PI / 2));
      return { z, angle: mirror(angleAt(Math.max(0.001, channelHalf(z)), z), mirrored) };
    }, 0.008, 0.008);
    group.add(new THREE.Mesh(edge, dark));
  }
  // The pieces in front of the wheel and behind it
  for (const [from, to] of [[start, -1.3], [-0.66, CHANNEL_END]] as const) {
    const middle = buildSkin((along, across) => {
      const z = lerp(from, to, along);
      const angle = angleAt(Math.max(0.001, Math.min(SLOT, channelHalf(z))), z);
      return { z, angle: lerp(angle, HALF_TURN - angle, across) };
    }, 0.045, 0.006, 36, 8);
    group.add(new THREE.Mesh(middle, finishes.gloss));
  }
  // A dark floor deep under the wheel
  const cradle = buildSkin((along, across) => {
    const z = lerp(-1.5, -0.42, along);
    const angle = angleAt(0.33, z);
    return { z, angle: lerp(angle, HALF_TURN - angle, across) };
  }, 0.03, -0.22, 32, 12);
  group.add(new THREE.Mesh(cradle, finishes.hollow));
}

/** The top cover: the palm, the side panels in their lit frames, the channel, the nose and the emblem */
export function buildTopCover(finishes: MouseFinishes, palette: MaterialPalette): THREE.Group {
  const group = new THREE.Group();

  const palm = buildSkin((along, across) => {
    const inwards = 1 - Math.abs(across - 0.5) * 2;
    // Starts where the buttons end: finds the place at which they have the same angle
    let start = 0;
    for (let i = 0; i < 8; i++) {
      const lower = edgeAngle(start);
      const room = Math.max(0.001, angleAt(channelAt(start), start) - lower);
      start = lerp(start, buttonEnd(clamp(inwards * (HALF_TURN / 2 - lower) / room, 0, 1)), 0.6);
    }
    // Starts evenly at the seam and gets denser towards the tail
    const share = ease(0.18 + along * 0.82) - ease(0.18) * (1 - along);
    const z = lerp(start, REAR, share);
    const lower = edgeAngle(z);
    return { z, angle: lerp(lower, HALF_TURN - lower, across) };
  }, 0.05, 0, 72, 56);
  group.add(new THREE.Mesh(palm, finishes.body));

  for (const mirrored of [false, true]) {
    // Everything under the buttons and the palm. Its front part is set in, so the buttons hang over it.
    for (const [from, to, lift] of [[-1.27, FRAME_START, -0.03], [FRAME_START, REAR, -0.008]] as const) {
      const flank = buildSkin((along, across) => {
        const z = lerp(from, to, along);
        return { z, angle: mirror(edgeAngle(z) * (mirrored ? 1 - across : across), mirrored) };
      }, 0.05, lift, 72, 14);
      group.add(new THREE.Mesh(flank, finishes.panel));
    }
    for (const [from, to, height] of [
      [FRAME_START, FRAME_END, frameTop], [FRAME_START, FRAME_END, frameBottom], [FRAME_END, 1.73, tail],
    ] as const) {
      const line = buildSkinLine(share => {
        const z = lerp(from, to, share);
        return { z, angle: mirror(angleOfHeight(height(z), z), mirrored) };
      }, 0.022, 0.002);
      const light = new THREE.Mesh(line, palette.ledGlowGreen);
      light.userData.rgb = true;
      group.add(light);
    }
  }

  addChannel(group, finishes, palette.matteBlackPlastic);

  group.add(new THREE.Mesh(buildGrille(), finishes.grille));
  const pillar = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.4, 0.07), finishes.gloss);
  pillar.position.set(0, -0.075, -1.545);
  group.add(pillar);

  // The glowing emblem on the palm: a rounded shield which points to the tail
  const emblem: Array<(share: number) => [number, number]> = [
    share => [lerp(-0.2, 0.2, share), 1.06 - 0.06 * Math.sin(share * Math.PI)],
    share => [-0.2 * (1 - share) - 0.001, lerp(1.06, 1.36, share)],
    share => [0.2 * (1 - share) + 0.001, lerp(1.06, 1.36, share)],
    share => [lerp(-0.075, 0.075, share), 1.1 + 0.12 * Math.sin(share * Math.PI)],
  ];
  for (const path of emblem) {
    const line = buildSkinLine(share => {
      const [x, z] = path(share);
      const angle = angleAt(Math.min(Math.abs(x), halfWidthAt(z)), z);
      return { z, angle: mirror(angle, x > 0) };
    }, 0.018, 0.004);
    const light = new THREE.Mesh(line, palette.ledGlowGreen);
    light.userData.rgb = true;
    group.add(light);
  }

  return group;
}

/** A long thumb button with round ends, which follows the curve of the side. Its middle height changes evenly. */
export function buildThumbButton(from: number, to: number, startHeight: number, endHeight: number, half: number): THREE.BufferGeometry {
  return buildSkin((along, across) => {
    const round = Math.sqrt(Math.max(0, 1 - Math.pow(2 * along - 1, 4)));
    const z = lerp(from, to, along);
    const y = lerp(startHeight, endHeight, Math.sin(along * Math.PI / 2)) + (across - 0.5) * 2 * half * round;
    return { z, angle: angleOfHeight(y, z) };
  }, 0.1, 0.055, 28, 10);
}
