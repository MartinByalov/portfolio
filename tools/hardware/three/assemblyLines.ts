// The dashed lines of an exploded drawing. A model names the places that were joined, for example the screws
// and their holes. A part that slides away sideways gets a line back to its place in the closed device.

import * as THREE from 'three';
import type { BuiltComponentPart, BuiltHardwareModel } from './modelTypes.js';

export interface AssemblyLines {
  group: THREE.Group;
  update: () => void;
  dispose: () => void;
}

const SHORTEST = 0.2;

export function createAssemblyLines(model: BuiltHardwareModel): AssemblyLines {
  const group = new THREE.Group();
  const material = new THREE.LineDashedMaterial({
    color: 0x64748b,
    dashSize: 0.09,
    gapSize: 0.06,
    transparent: true,
    opacity: 0.75,
  });
  const box = new THREE.Box3();

  type End = () => THREE.Vector3;
  const find = (id: string) => {
    const part = model.parts.find(p => p.id === id);
    if (!part) throw new Error(`Unknown part: ${id}`);
    return part;
  };
  // How far a part has moved from its place in the closed device
  const moved = (part: BuiltComponentPart) =>
    part.group.position.clone().sub(new THREE.Vector3(part.basePosition.x, part.basePosition.y, part.basePosition.z));

  const ends: Array<[End, End]> = [];
  const joined = new Set<string>();
  for (const axis of model.axes ?? []) {
    const from = find(axis.from);
    const to = find(axis.to);
    joined.add(axis.from).add(axis.to);
    ends.push([
      () => moved(from).add(new THREE.Vector3(...axis.fromPoint)),
      () => moved(to).add(new THREE.Vector3(...axis.toPoint)),
    ]);
  }
  for (const part of model.parts) {
    const offset = part.meta.explodeOffset;
    const sideways = Math.abs(offset.x) + Math.abs(offset.z) >= Math.abs(offset.y);
    if (model.axes && (!sideways || joined.has(part.id))) continue;
    // The middle of the part, measured from its own origin
    part.group.updateWorldMatrix(true, true);
    const centre = box.setFromObject(part.group).getCenter(new THREE.Vector3());
    part.group.worldToLocal(centre);
    const home = new THREE.Vector3(part.basePosition.x, part.basePosition.y, part.basePosition.z).add(centre);
    ends.push([() => home.clone(), () => part.group.position.clone().add(centre)]);
  }

  const tracks = ends.map(([from, to]) => {
    const geometry = new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(), new THREE.Vector3()]);
    const line = new THREE.Line(geometry, material);
    line.frustumCulled = false;
    group.add(line);
    return { from, to, geometry, line };
  });
  // The length of a line in the closed device, where nothing has moved yet
  const closed = tracks.map(({ from, to }) => from().distanceTo(to()));

  return {
    group,
    update() {
      tracks.forEach(({ from, to, geometry, line }, i) => {
        const start = from();
        const end = to();
        line.visible = start.distanceTo(end) - (closed[i] ?? 0) > SHORTEST;
        if (!line.visible) return;
        geometry.setFromPoints([start, end]);
        line.computeLineDistances();
      });
    },
    dispose() {
      for (const track of tracks) track.geometry.dispose();
      material.dispose();
    },
  };
}
