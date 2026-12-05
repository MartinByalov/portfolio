// What a device does when it is used: the buttons that can be pressed and the things that move.
// The stage offers it only while the labels are off.

import * as THREE from 'three';
import type { LocalizedText } from '../data/types.js';

/** Something on the device that can be pressed */
export interface Control {
  label: () => LocalizedText;
  press: () => void;
  /** `done` is false when the pointer was dragged away to turn the view */
  release: (done: boolean) => void;
  wheel?: (direction: 1 | -1) => void;
  /** Set when holding it and dragging works it, so the drag does not turn the view */
  drag?: Drag;
}

export interface Drag {
  /** The part that is dragged and the direction, in the space of the device, in which its surface is pushed */
  part: THREE.Object3D;
  along: THREE.Vector3;
  /** How far the pointer went along that direction on the screen, in pixels */
  move: (pixels: number) => void;
}

export interface Behaviour {
  /** Unseen shapes around small buttons, which make them easier to hit */
  targets: THREE.Object3D[];
  find: (hit: THREE.Intersection) => Control | null;
  /** A key of the real keyboard, by its `code`. Returns false when the device has no such key. */
  key?: (code: string, down: boolean, capsLock: boolean, numLock: boolean) => boolean;
  releaseAll?: () => void;
  /** Moves lights which change on their own all the time */
  shimmer?: (dt: number) => void;
  /** Moves what is moving, `closed` is 1 for the assembled device. Returns true while something still moves. */
  update: (dt: number, closed: number) => boolean;
}

/** A value that glides towards its goal */
export function createTravel(speed: number, start = 0) {
  let value = start;
  let goal = start;
  return {
    get value() { return value; },
    get goal() { return goal; },
    set goal(next: number) { goal = next; },
    step(dt: number) {
      value = THREE.MathUtils.damp(value, goal, speed, dt);
      if (Math.abs(value - goal) < 0.002) value = goal;
      return value !== goal;
    },
  };
}

export const meshesOf = (object: THREE.Object3D) => {
  const meshes: THREE.Mesh[] = [];
  object.traverse(child => { if (child instanceof THREE.Mesh) meshes.push(child); });
  return meshes;
};

/**
 * Changes the light that a registered mesh gives off. The stage adds the selection colour on top of these
 * values, so they are kept where the stage reads them.
 */
export function setGlow(meshes: THREE.Mesh[], color: number | null, intensity = 0) {
  for (const mesh of meshes) {
    const rest: [number, number] = mesh.userData.restGlow ??= [mesh.userData.baseEmissive ?? 0, mesh.userData.baseEmissiveIntensity ?? 0];
    mesh.userData.baseEmissive = color ?? rest[0];
    mesh.userData.baseEmissiveIntensity = color === null ? rest[1] : intensity;
  }
}

/** An unseen box that catches the pointer around a small button */
export function makeTarget(parent: THREE.Object3D, width: number, height: number, depth: number, x: number, y: number, z: number) {
  const box = new THREE.Mesh(new THREE.BoxGeometry(width, height, depth), new THREE.MeshBasicMaterial());
  box.position.set(x, y, z);
  box.visible = false;
  parent.add(box);
  return box;
}

// The orange of the site, which lights a button while it is held down
const HELD = 0xf17a3e;

/** A button: it lights up while held, and `up` learns whether it was really pressed */
export function makeControl(options: {
  label: Control['label'];
  lit?: THREE.Mesh[];
  down?: () => void;
  up: (done: boolean) => void;
  wheel?: Control['wheel'];
  drag?: Control['drag'];
}): Control {
  const lit = options.lit ?? [];
  return {
    label: options.label,
    press() {
      setGlow(lit, HELD, 0.55);
      options.down?.();
    },
    release(done) {
      setGlow(lit, null);
      options.up(done);
    },
    ...(options.wheel ? { wheel: options.wheel } : {}),
    ...(options.drag ? { drag: options.drag } : {}),
  };
}
