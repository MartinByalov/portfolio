import * as THREE from 'three';
import type { MaterialPalette } from '../materials.js';
import {
  makeBoardTexture,
  makeDisplayTexture,
  makeIhsTexture,
  makePlateTexture,
  makeRamLabelTexture,
  makeShroudTextures,
  makeSsdLabelTexture,
} from './motherboardTextures.js';

/** The materials only this board needs, on top of the shared palette. Call dispose when the model is removed. */
export interface BoardMaterials {
  boardFace: THREE.MeshStandardMaterial;
  boardEdge: THREE.MeshStandardMaterial;
  shroud: THREE.MeshStandardMaterial;
  gunmetal: THREE.MeshStandardMaterial;
  heatsink: THREE.MeshStandardMaterial;
  copper: THREE.MeshStandardMaterial;
  thermalPad: THREE.MeshStandardMaterial;
  plateVrm: THREE.MeshStandardMaterial;
  plateVrm2: THREE.MeshStandardMaterial;
  plateM2: THREE.MeshStandardMaterial;
  plateM2b: THREE.MeshStandardMaterial;
  plateChipset: THREE.MeshStandardMaterial;
  ihs: THREE.MeshStandardMaterial;
  ramLabel: THREE.MeshStandardMaterial;
  ssdLabel: THREE.MeshStandardMaterial;
  ramBoard: THREE.MeshStandardMaterial;
  ssdBoard: THREE.MeshStandardMaterial;
  cpuBoard: THREE.MeshStandardMaterial;
  socketBody: THREE.MeshStandardMaterial;
  connectorBlack: THREE.MeshStandardMaterial;
  connectorDark: THREE.MeshStandardMaterial;
  mouthBlack: THREE.MeshStandardMaterial;
  usbBlue: THREE.MeshStandardMaterial;
  usbRed: THREE.MeshStandardMaterial;
  tongueBlack: THREE.MeshStandardMaterial;
  headerWhite: THREE.MeshStandardMaterial;
  headerBlue: THREE.MeshStandardMaterial;
  capBody: THREE.MeshStandardMaterial;
  capGold: THREE.MeshStandardMaterial;
  choke: THREE.MeshStandardMaterial;
  powerStage: THREE.MeshStandardMaterial;
  mlccTan: THREE.MeshStandardMaterial;
  resistorBlack: THREE.MeshStandardMaterial;
  glowTeal: THREE.MeshStandardMaterial;
  glowViolet: THREE.MeshStandardMaterial;
  ledRed: THREE.MeshStandardMaterial;
  ledAmber: THREE.MeshStandardMaterial;
  ledGreen: THREE.MeshStandardMaterial;
  ledWhite: THREE.MeshStandardMaterial;
  display: THREE.MeshStandardMaterial;
  cableBlack: THREE.MeshStandardMaterial;
  jackGreen: THREE.MeshStandardMaterial;
  jackBlue: THREE.MeshStandardMaterial;
  jackPink: THREE.MeshStandardMaterial;
  jackBlack: THREE.MeshStandardMaterial;
  jackOrange: THREE.MeshStandardMaterial;
  jackGrey: THREE.MeshStandardMaterial;
  buttonRed: THREE.MeshStandardMaterial;
  buttonGrey: THREE.MeshStandardMaterial;
  dispose: () => void;
}

export function createBoardMaterials(palette: MaterialPalette, anisotropy: number): BoardMaterials {
  const items: Array<{ dispose: () => void }> = [];
  const track = <T extends { dispose: () => void }>(x: T): T => {
    items.push(x);
    return x;
  };
  const std = (color: number, roughness: number, metalness = 0, extra: THREE.MeshStandardMaterialParameters = {}) =>
    track(new THREE.MeshStandardMaterial({ color, roughness, metalness, ...extra }));
  const glow = (color: number, intensity = 2.2) =>
    std(0x050505, 0.4, 0, { emissive: color, emissiveIntensity: intensity });

  const boardTex = track(makeBoardTexture(anisotropy));
  const shroudTex = makeShroudTextures(anisotropy);
  track(shroudTex.map);
  track(shroudTex.glow);
  const displayTex = track(makeDisplayTexture('A0', anisotropy));

  const plate = (title: string, sub: string, aspect = 2) =>
    std(0xffffff, 0.42, 0.7, { map: track(makePlateTexture(title, sub, anisotropy, aspect)) });

  return {
    boardFace: std(0xffffff, 0.46, 0.12, { map: boardTex }),
    boardEdge: std(0x2b2a1e, 0.8, 0),
    shroud: std(0xb4b9c0, 0.46, 0.6, {
      map: shroudTex.map,
      emissiveMap: shroudTex.glow,
      emissive: 0xffffff,
      emissiveIntensity: 1.3,
    }),
    gunmetal: std(0x2a2e35, 0.38, 0.8),
    heatsink: std(0x23262c, 0.44, 0.85),
    copper: std(0xc5703f, 0.26, 0.95),
    thermalPad: std(0x6f8794, 0.92, 0),
    plateVrm: plate('NOVA', 'VRM ARMOR'),
    plateVrm2: plate('Z790', 'POWER'),
    plateM2: plate('M.2', 'GEN5 COOLING'),
    plateM2b: plate('M.2', 'GEN4 COOLING'),
    plateChipset: plate('Z790', 'CHIPSET', 1),
    ihs: std(0xffffff, 0.3, 0.85, { map: track(makeIhsTexture(anisotropy)) }),
    ramLabel: std(0xffffff, 0.4, 0.3, { map: track(makeRamLabelTexture(anisotropy)) }),
    ssdLabel: std(0xffffff, 0.5, 0.05, { map: track(makeSsdLabelTexture(anisotropy)) }),
    ramBoard: std(0x111418, 0.5, 0.1),
    ssdBoard: std(0x15181c, 0.5, 0.1),
    cpuBoard: std(0x1f5a3a, 0.5, 0.1),
    socketBody: std(0x17181b, 0.55, 0.1),
    connectorBlack: std(0x121316, 0.5, 0.05),
    connectorDark: std(0x24272c, 0.5, 0.05),
    mouthBlack: std(0x020203, 0.9, 0),
    usbBlue: std(0x2a5fd0, 0.45, 0),
    usbRed: std(0xb3262a, 0.45, 0),
    tongueBlack: std(0x1c1d20, 0.5, 0),
    headerWhite: std(0xe7e3d6, 0.55, 0),
    headerBlue: std(0x2a58c8, 0.5, 0),
    capBody: std(0x131417, 0.38, 0.55),
    capGold: std(0xb8892f, 0.34, 0.6),
    choke: std(0x2a2c30, 0.62, 0.35),
    powerStage: std(0x0b0c0e, 0.45, 0.1),
    mlccTan: std(0x8f7650, 0.55, 0.05),
    resistorBlack: std(0x0d0d0f, 0.5, 0.05),
    glowTeal: glow(0x35e0cf),
    glowViolet: glow(0x8a5cf5),
    ledRed: glow(0xff2a1a, 2.6),
    ledAmber: glow(0xffa11a, 2.6),
    ledGreen: glow(0x2aff6a, 2.6),
    ledWhite: glow(0xe9f4ff, 2.6),
    display: std(0x050505, 0.4, 0, { map: displayTex, emissiveMap: displayTex, emissive: 0xffffff, emissiveIntensity: 1.6 }),
    cableBlack: std(0x101113, 0.7, 0),
    jackGreen: std(0x3fae5a, 0.45, 0),
    jackBlue: std(0x3a74c9, 0.45, 0),
    jackPink: std(0xd85d98, 0.45, 0),
    jackBlack: std(0x16171a, 0.45, 0),
    jackOrange: std(0xe08a2e, 0.45, 0),
    jackGrey: std(0x9ea3a8, 0.45, 0.4),
    buttonRed: std(0xc0262b, 0.45, 0),
    buttonGrey: std(0x8e9399, 0.45, 0.2),
    dispose: () => items.forEach((i) => i.dispose()),
  };
}
