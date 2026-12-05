// Typing on the keyboard: a held key goes down with its switch and lights up, and the three indicator
// lights follow Num Lock, Caps Lock and Scroll Lock

import * as THREE from 'three';
import { createTravel, makeControl, setGlow, type Behaviour, type Control } from '../behaviour.js';
import { keyMatrix, type PlacedKey } from './keyboardParts.js';

const CAP_TRAVEL = 0.04;
const STEM_TRAVEL = 0.035;
const GLOW_CORNERS = 16;
const LEGEND_CORNERS = 24;
const LEGEND_TRIANGLES = 12;

interface Moving {
  keys: PlacedKey[];
  caps: THREE.InstancedMesh[];
  stems: THREE.InstancedMesh;
  legends: THREE.Mesh;
  glow: THREE.BufferGeometry;
  /** Num Lock, Caps Lock and Scroll Lock */
  leds: THREE.Mesh[];
}

export function keyboardBehaviour({ keys, caps, stems, legends, glow, leds }: Moving): Behaviour {
  const places = new Map<number, [THREE.InstancedMesh, number]>();
  for (const mesh of caps) (mesh.userData.keys as number[]).forEach((key, i) => places.set(key, [mesh, i]));
  // Only the keys with a print have their own piece of the legends
  const printed = keys.map((placed, i) => (placed.key.kind === 'blank' ? -1 : i)).filter(i => i >= 0);

  const legendAt = legends.geometry.getAttribute('position') as THREE.BufferAttribute;
  const legendColor = legends.geometry.getAttribute('color') as THREE.BufferAttribute;
  const glowColor = glow.getAttribute('color') as THREE.BufferAttribute;
  const restAt = legendAt.array.slice();
  const restLegend = legendColor.array.slice();
  const restGlow = glowColor.array.slice();

  const travel = keys.map(() => createTravel(30));
  const held = new Set<number>();
  // Keys that were let go before they could be seen going down
  const tapped = new Set<number>();
  const moving = new Set<number>();
  const locks = [true, false, false];
  const matrix = new THREE.Matrix4();
  const color = new THREE.Color();

  function showLocks() {
    leds.forEach((led, i) => {
      const on = locks[i] === true;
      setGlow([led], on ? null : 0x000000);
      (led.material as THREE.MeshStandardMaterial).color.set(on ? 0xb8ffd8 : 0x2c3a34);
    });
  }

  function paint(index: number, down: boolean) {
    const place = places.get(index);
    if (place) {
      const [mesh, i] = place;
      mesh.setColorAt(i, down ? color.setRGB(5, 2.2, 0.8) : color.setRGB(1, 1, 1));
      if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
    }
    for (let corner = index * GLOW_CORNERS; corner < (index + 1) * GLOW_CORNERS; corner++) {
      if (down) glowColor.setXYZ(corner, 1, 1, 1);
      else glowColor.setXYZ(corner, restGlow[corner * 3] ?? 0, restGlow[corner * 3 + 1] ?? 0, restGlow[corner * 3 + 2] ?? 0);
    }
    glowColor.needsUpdate = true;
    const shown = printed.indexOf(index);
    if (shown < 0) return;
    for (let corner = shown * LEGEND_CORNERS; corner < (shown + 1) * LEGEND_CORNERS; corner++) {
      if (down) legendColor.setXYZ(corner, 1, 1, 1);
      else legendColor.setXYZ(corner, restLegend[corner * 3] ?? 0, restLegend[corner * 3 + 1] ?? 0, restLegend[corner * 3 + 2] ?? 0);
    }
    legendColor.needsUpdate = true;
  }

  function move(index: number, share: number) {
    const placed = keys[index];
    if (!placed) return;
    const place = places.get(index);
    if (place) {
      const [mesh, i] = place;
      matrix.copy(keyMatrix(placed)).elements[13] -= CAP_TRAVEL * share;
      mesh.setMatrixAt(i, matrix);
      mesh.instanceMatrix.needsUpdate = true;
    }
    stems.setMatrixAt(index, matrix.makeTranslation(placed.x, 0.09 - STEM_TRAVEL * share, placed.z));
    stems.instanceMatrix.needsUpdate = true;
    const shown = printed.indexOf(index);
    if (shown < 0) return;
    for (let corner = shown * LEGEND_CORNERS; corner < (shown + 1) * LEGEND_CORNERS; corner++) {
      legendAt.setY(corner, (restAt[corner * 3 + 1] ?? 0) - CAP_TRAVEL * share);
    }
    legendAt.needsUpdate = true;
  }

  function set(index: number, down: boolean) {
    const key = travel[index];
    if (!key) return;
    if (down) {
      held.add(index);
      key.goal = 1;
      paint(index, true);
    } else {
      held.delete(index);
      if (key.value < 0.9) tapped.add(index);
      else key.goal = 0;
    }
    moving.add(index);
  }

  const lockOf = (code: string) => ['NumLock', 'CapsLock', 'ScrollLock'].indexOf(code);

  function control(index: number): Control | null {
    const placed = keys[index];
    if (!placed) return null;
    const { kind, top, bottom, code } = placed.key;
    const name = kind === 'blank' ? 'Space' : kind === 'symbol' ? bottom : top;
    return makeControl({
      label: () => ({ bg: `Клавиш ${name}`, en: `${name} key` }),
      down: () => set(index, true),
      up: done => {
        set(index, false);
        const lock = lockOf(code);
        if (done && lock >= 0) {
          locks[lock] = !locks[lock];
          showLocks();
        }
      },
    });
  }

  showLocks();

  return {
    targets: [],
    find(hit) {
      const indices = hit.object.userData.keys as number[] | undefined;
      if (indices && hit.instanceId !== undefined) return control(indices[hit.instanceId] ?? -1);
      if (hit.object === legends && hit.faceIndex != null) return control(printed[Math.floor(hit.faceIndex / LEGEND_TRIANGLES)] ?? -1);
      return null;
    },
    key(code, down, capsLock, numLock) {
      const index = keys.findIndex(placed => placed.key.code === code);
      if (index < 0) return false;
      // The Print Screen key only reports that it was let go
      if (code === 'PrintScreen' && !down) set(index, true);
      const repeated = down && held.has(index);
      set(index, down);
      locks[0] = numLock;
      locks[1] = capsLock;
      if (code === 'ScrollLock' && down && !repeated) locks[2] = !locks[2];
      showLocks();
      return true;
    },
    releaseAll() {
      for (const index of [...held]) set(index, false);
    },
    update(dt) {
      for (const index of moving) {
        const key = travel[index];
        if (!key) continue;
        const busy = key.step(dt);
        move(index, key.value);
        if (tapped.has(index) && key.value >= 0.9) {
          tapped.delete(index);
          key.goal = 0;
        } else if (!busy && !tapped.has(index)) {
          moving.delete(index);
          if (!held.has(index)) paint(index, false);
        }
      }
      return moving.size > 0;
    },
  };
}
