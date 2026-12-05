// Printing a test page: a sheet is pulled from the back, the printhead travels while the rollers turn,
// and the printed page comes out onto the tray in front

import * as THREE from 'three';
import { makeControl, setGlow, type Behaviour } from '../behaviour.js';
import type { BuiltComponentPart } from '../modelTypes.js';
import type { PrinterMaterials } from './printerKit.js';
import { tubeGeometry } from './printerMechanics.js';

/** Seconds: the sheet is pulled in, then the lines are printed */
const PULL = 1.1;
const PRINT = 5;
const PASSES = 6;
// The ends of the way of the printhead, measured from its resting place
const FAR_LEFT = -1.75;
const FAR_RIGHT = 0.55;
const PAGE_DEPTH = 1.56;
const FEED_LENGTH = 1.5;

export function printerBehaviour(parts: BuiltComponentPart[], target: THREE.Mesh, materials: PrinterMaterials): Behaviour {
  const meshesOfPart = (id: string) => parts.find(part => part.id === id)?.meshes ?? [];
  const all = parts.flatMap(part => part.meshes);
  const carriage = [
    ...meshesOfPart('prn-head').filter(mesh => !mesh.userData.fixed),
    ...meshesOfPart('prn-belt').filter(mesh => mesh.userData.rides),
  ].map(mesh => ({ mesh, x: mesh.position.x }));
  const tubes = meshesOfPart('prn-tubes').filter(mesh => typeof mesh.userData.tube === 'number');
  const centre = parts.find(part => part.id === 'prn-tubes')?.group.userData.centre as [number, number, number];
  const shafts: THREE.Object3D[] = [];
  parts.find(part => part.id === 'prn-feed')?.group.traverse(object => { if (object.userData.spins) shafts.push(object); });
  const pickup = meshesOfPart('prn-pickup').map(mesh => ({ mesh, rest: mesh.quaternion.clone(), at: mesh.position.clone() }));
  const page = all.filter(mesh => mesh.userData.page).map(mesh => ({ mesh, z: mesh.position.z }));
  const feed = all.find(mesh => mesh.userData.feed);
  const display = all.find(mesh => mesh.userData.display);
  const status = all.filter(mesh => mesh.userData.status);
  const button = all.filter(mesh => mesh.userData.print);

  // Seconds since the button was pressed, or null while the printer waits
  let time: number | null = null;
  let shift = 0;

  function moveCarriage(next: number) {
    if (Math.abs(next - shift) < 0.001) return;
    shift = next;
    for (const { mesh, x } of carriage) mesh.position.x = x + shift;
    for (const tube of tubes) {
      tube.geometry.dispose();
      tube.geometry = tubeGeometry(tube.userData.tube as number, centre, shift);
    }
  }

  /** `share` of the page is out, 1 when it lies on the tray */
  function movePage(share: number) {
    for (const { mesh, z } of page) {
      mesh.position.z = z - (1 - share) * PAGE_DEPTH;
      mesh.visible = share > 0.01;
    }
  }

  function moveFeed(share: number) {
    if (!feed) return;
    feed.visible = share > 0.01;
    feed.scale.y = Math.max(0.01, share);
    // The lower end stays where the sheet goes in
    feed.position.y = 0.15 + (FEED_LENGTH * share) / 2;
  }

  function turnRollers(angle: number) {
    for (const shaft of shafts) shaft.rotation.x = angle;
    const turn = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(1, 0, 0), angle);
    for (const { mesh, rest } of pickup) {
      // Only what sits on the shaft turns, not the two bearings that hold it
      if (mesh.geometry.type !== 'BoxGeometry') mesh.quaternion.copy(turn).multiply(rest);
    }
  }

  function showBusy(busy: boolean) {
    if (!display) return;
    const material = display.material as THREE.MeshStandardMaterial;
    const source = busy ? materials.busy : materials.display;
    material.map = source.map;
    material.emissiveMap = source.emissiveMap;
  }

  function finish() {
    time = null;
    moveCarriage(0);
    movePage(1);
    moveFeed(0);
    showBusy(false);
    setGlow(status, null);
  }

  const control = makeControl({
    label: () => time === null
      ? { bg: 'Отпечатай тестова страница', en: 'Print a test page' }
      : { bg: 'Принтерът печата...', en: 'Printing...' },
    lit: button,
    up: done => {
      if (!done || time !== null) return;
      time = 0;
      movePage(0);
      moveFeed(1);
      showBusy(true);
    },
  });

  moveFeed(0);

  return {
    targets: [target],
    find: hit => (hit.object.userData.print ? control : null),
    update(dt) {
      if (time === null) return false;
      time += dt;
      if (time >= PULL + PRINT) {
        finish();
        return true;
      }
      setGlow(status, Math.floor(time * 4) % 2 === 0 ? null : 0x000000);
      moveFeed(Math.max(0, 1 - time / PULL));
      const printed = Math.max(0, time - PULL) / PRINT;
      // The page moves on after every pass of the printhead
      const passes = printed * PASSES;
      const step = Math.floor(passes) + Math.min(1, Math.max(0, (passes % 1 - 0.75) * 4));
      movePage(step / PASSES);
      const across = (1 - Math.cos(passes * Math.PI)) / 2;
      const swing = THREE.MathUtils.lerp(FAR_RIGHT, FAR_LEFT, across);
      // Leaves its resting place smoothly and returns to it at the end
      const away = Math.min(1, printed * PASSES * 2, (1 - printed) * PASSES * 2);
      moveCarriage(swing * away);
      turnRollers(-(time * 2 + step * 5));
      return true;
    },
  };
}
