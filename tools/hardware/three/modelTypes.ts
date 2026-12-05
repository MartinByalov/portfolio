import * as THREE from 'three';
import type { HardwareComponentMeta, HardwareDeviceMeta, Vec3Tuple } from '../data/types.js';
import type { Behaviour } from './behaviour.js';
import type { MaterialPalette } from './materials.js';

export interface BuiltComponentPart {
  id: string;
  meta: HardwareComponentMeta;
  group: THREE.Group;
  basePosition: Vec3Tuple;
  meshes: THREE.Mesh[];
}

/** A line of the exploded drawing that joins a place on one part to a place on another, both given for the closed device */
export interface AssemblyAxis {
  from: string;
  fromPoint: [number, number, number];
  to: string;
  toPoint: [number, number, number];
}

export interface BuiltHardwareModel {
  root: THREE.Group;
  parts: BuiltComponentPart[];
  axes?: AssemblyAxis[];
  behaviour?: Behaviour;
  dispose: () => void;
}

/** The catalog entry of a part that a model builds */
export function partMeta(device: HardwareDeviceMeta, id: string): HardwareComponentMeta {
  const meta = device.components.find((c) => c.id === id);
  if (!meta) throw new Error(`Unknown part: ${id}`);
  return meta;
}

/**
 * Registers every mesh inside a component group so raycasting resolves directly to componentId,
 * and clones materials per-part only when needed for independent hover/selection highlighting.
 */
export function registerComponentPart(
  root: THREE.Group,
  meta: HardwareComponentMeta,
  group: THREE.Group,
  basePosition: Vec3Tuple,
): BuiltComponentPart {
  group.name = `part:${meta.id}`;
  group.position.set(basePosition.x, basePosition.y, basePosition.z);

  const meshes: THREE.Mesh[] = [];
  group.traverse((obj) => {
    if (obj instanceof THREE.Mesh) {
      obj.userData.componentId = meta.id;
      obj.castShadow = true;
      obj.receiveShadow = true;
      // Clone material per mesh so independent selection/dimming/x-ray never mutates shared palette
      if (Array.isArray(obj.material)) {
        obj.material = obj.material.map((m) => m.clone());
      } else {
        obj.material = obj.material.clone();
      }
      obj.userData.baseEmissive = getMaterialEmissiveHex(obj.material);
      obj.userData.baseEmissiveIntensity = getMaterialEmissiveIntensity(obj.material);
      obj.userData.baseOpacity = getMaterialOpacity(obj.material);
      obj.userData.baseTransparent = getMaterialTransparent(obj.material);
      meshes.push(obj);
    }
  });

  root.add(group);
  return {
    id: meta.id,
    meta,
    group,
    basePosition,
    meshes,
  };
}

function getMaterialEmissiveHex(mat: THREE.Material | THREE.Material[]): number {
  const m = Array.isArray(mat) ? mat[0] : mat;
  if ('emissive' in m && m.emissive instanceof THREE.Color) {
    return m.emissive.getHex();
  }
  return 0x000000;
}

function getMaterialEmissiveIntensity(mat: THREE.Material | THREE.Material[]): number {
  const m = Array.isArray(mat) ? mat[0] : mat;
  if ('emissiveIntensity' in m && typeof m.emissiveIntensity === 'number') {
    return m.emissiveIntensity;
  }
  return 0;
}

function getMaterialOpacity(mat: THREE.Material | THREE.Material[]): number {
  const m = Array.isArray(mat) ? mat[0] : mat;
  return typeof m.opacity === 'number' ? m.opacity : 1;
}

function getMaterialTransparent(mat: THREE.Material | THREE.Material[]): boolean {
  const m = Array.isArray(mat) ? mat[0] : mat;
  return Boolean(m.transparent);
}

/** Creates an extruded rounded rectangle slab centered on X/Z with thickness along Y. */
export function makeRoundedSlabGeometry(
  width: number,
  depth: number,
  thickness: number,
  radius: number,
  bevel = 0.02,
): THREE.ExtrudeGeometry {
  const hw = width / 2;
  const hd = depth / 2;
  const r = Math.min(radius, hw * 0.45, hd * 0.45);
  const shape = new THREE.Shape();
  shape.moveTo(-hw + r, -hd);
  shape.lineTo(hw - r, -hd);
  shape.quadraticCurveTo(hw, -hd, hw, -hd + r);
  shape.lineTo(hw, hd - r);
  shape.quadraticCurveTo(hw, hd, hw - r, hd);
  shape.lineTo(-hw + r, hd);
  shape.quadraticCurveTo(-hw, hd, -hw, hd - r);
  shape.lineTo(-hw, -hd + r);
  shape.quadraticCurveTo(-hw, -hd, -hw + r, -hd);

  const geom = new THREE.ExtrudeGeometry(shape, {
    depth: Math.max(0.01, thickness - bevel * 2),
    bevelEnabled: bevel > 0,
    bevelSegments: 2,
    steps: 1,
    bevelSize: bevel,
    bevelThickness: bevel,
    curveSegments: 10,
  });
  geom.rotateX(Math.PI / 2);
  geom.center();
  return geom;
}

/** Builds a detailed QFP or TSOP IC chip with fine silver gull-wing pins and laser-etched top label. */
export function buildIcPackage(
  width: number,
  height: number,
  depth: number,
  pinsX: number,
  pinsZ: number,
  label: string,
  subLabel: string,
  palette: MaterialPalette,
): THREE.Group {
  const g = new THREE.Group();
  const topMat = palette.createChipTop(label, subLabel);
  const bodyMats = [
    palette.siliconEpoxy,
    palette.siliconEpoxy,
    topMat,
    palette.siliconEpoxy,
    palette.siliconEpoxy,
    palette.siliconEpoxy,
  ];
  const body = new THREE.Mesh(new THREE.BoxGeometry(width, height, depth), bodyMats);
  g.add(body);

  // Subtle top bevel rim
  const rim = new THREE.Mesh(
    new THREE.BoxGeometry(width * 0.96, height * 0.14, depth * 0.96),
    palette.siliconEpoxy,
  );
  rim.position.y = height * 0.46;
  g.add(rim);

  const pinLen = 0.095;
  const pinThick = 0.022;
  const pinW = 0.026;
  const pinGeoZ = new THREE.BoxGeometry(pinW, pinThick, pinLen);
  const pinGeoX = new THREE.BoxGeometry(pinLen, pinThick, pinW);

  if (pinsX > 0) {
    const span = width * 0.84;
    for (let i = 0; i < pinsX; i++) {
      const px = -span / 2 + (pinsX === 1 ? 0 : (span * i) / (pinsX - 1));
      for (const side of [-1, 1]) {
        const pin = new THREE.Mesh(pinGeoZ, palette.solderSilver);
        pin.position.set(px, -height * 0.34, side * (depth / 2 + pinLen * 0.42));
        g.add(pin);
      }
    }
  }

  if (pinsZ > 0) {
    const span = depth * 0.84;
    for (let i = 0; i < pinsZ; i++) {
      const pz = -span / 2 + (pinsZ === 1 ? 0 : (span * i) / (pinsZ - 1));
      for (const side of [-1, 1]) {
        const pin = new THREE.Mesh(pinGeoX, palette.solderSilver);
        pin.position.set(side * (width / 2 + pinLen * 0.42), -height * 0.34, pz);
        g.add(pin);
      }
    }
  }

  return g;
}

/** Builds a realistic surface-mount MLCC ceramic capacitor with silver solder terminations. */
export function buildSmdCapacitor(
  length: number,
  height: number,
  width: number,
  palette: MaterialPalette,
): THREE.Group {
  const g = new THREE.Group();
  const body = new THREE.Mesh(
    new THREE.BoxGeometry(length * 0.62, height, width),
    palette.ceramicCap,
  );
  g.add(body);

  const capGeo = new THREE.BoxGeometry(length * 0.22, height * 1.04, width * 1.04);
  for (const s of [-1, 1]) {
    const cap = new THREE.Mesh(capGeo, palette.solderSilver);
    cap.position.x = s * (length * 0.4);
    g.add(cap);
  }
  return g;
}

export function disposeHardwareModel(model: BuiltHardwareModel): void {
  model.root.traverse((obj) => {
    if (obj instanceof THREE.Mesh || obj instanceof THREE.Line) {
      obj.geometry.dispose();
      if (Array.isArray(obj.material)) {
        obj.material.forEach((m) => m.dispose());
      } else {
        obj.material.dispose();
      }
    }
  });
}
