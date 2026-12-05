// Using the mouse: its buttons click, the wheel presses and turns, by scrolling over it or by holding and
// dragging it, and the DPI button changes the sensitivity, whose colour the lights show for a moment

import * as THREE from 'three';
import { createTravel, makeControl, makeTarget, type Behaviour, type Control } from '../behaviour.js';
import type { BuiltComponentPart } from '../modelTypes.js';
import { createMouseLights } from './mouseLights.js';

const DPI_STAGES = [[400, 0xf4c20d], [800, 0x2fd67c], [1600, 0x29b6f6], [3200, 0xb56bff], [6400, 0xff4d5e]] as const;
/** One step of the 24 of the wheel */
const NOTCH = Math.PI / 12;
/** How far the pointer goes to turn the wheel by one radian */
const DRAG_PIXELS = 40;

type Name = 'left' | 'right' | 'wheel' | 'dpi' | 'forward' | 'back';

const NAMES: Record<Exclude<Name, 'dpi' | 'wheel'>, { bg: string; en: string }> = {
  left: { bg: 'Ляв бутон', en: 'Left button' },
  right: { bg: 'Десен бутон', en: 'Right button' },
  forward: { bg: 'Страничен бутон „Напред“', en: 'Thumb button "Forward"' },
  back: { bg: 'Страничен бутон „Назад“', en: 'Thumb button "Back"' },
};

export function mouseBehaviour(parts: BuiltComponentPart[]): Behaviour {
  const meshes = parts.flatMap(part => part.meshes);
  const named = (name: Name) => meshes.filter(mesh => mesh.userData.button === name);
  const wheel = parts.find(part => part.id === 'mouse-wheel');
  const hinges: THREE.Object3D[] = [];
  parts.find(part => part.id === 'mouse-buttons')?.group.traverse(object => { if (object.userData.hinge) hinges.push(object); });
  let spin: THREE.Object3D | undefined;
  wheel?.group.traverse(object => { if (object.userData.spins) spin = object; });
  const wheelPieces = (wheel?.group.children ?? []).map(object => ({ object, y: object.position.y }));
  const plungers = meshes.filter(mesh => mesh.userData.plunger).map(mesh => ({ mesh, y: mesh.position.y }));
  const paddles = meshes.filter(mesh => mesh.userData.button && mesh.userData.face)
    .map(mesh => ({ mesh, name: mesh.userData.button as Name, at: mesh.position.clone() }));
  const lights = createMouseLights(meshes.filter(mesh => mesh.userData.rgb));
  // An unseen shape over the top of the wheel makes it easier to take hold of
  const grip = wheel ? makeTarget(wheel.group, 0.24, 0.14, 0.46, 0, 0.23, 0) : null;
  if (grip) grip.userData.button = 'wheel';

  const travel: Record<Name, ReturnType<typeof createTravel>> = {
    left: createTravel(34), right: createTravel(34), wheel: createTravel(30),
    dpi: createTravel(30), forward: createTravel(30), back: createTravel(30),
  };
  const turn = createTravel(14);
  const held = new Set<Name>();
  let stage = 1;

  const dpi = () => DPI_STAGES[stage]?.[0] ?? 800;

  type Extra = { click?: () => void; end?: () => void; wheel?: Control['wheel']; drag?: Control['drag'] | undefined };
  function button(name: Name, label: Control['label'], lit: THREE.Mesh[], extra: Extra = {}): Control {
    return makeControl({
      label,
      lit,
      down: () => {
        held.add(name);
        travel[name].goal = 1;
      },
      up: done => {
        held.delete(name);
        if (done) extra.click?.();
        extra.end?.();
      },
      ...(extra.wheel ? { wheel: extra.wheel } : {}),
      ...(extra.drag ? { drag: extra.drag } : {}),
    });
  }

  const face = (name: Name) => named(name).filter(mesh => mesh.userData.face);
  const controls: Record<Name, Control> = {
    left: button('left', () => NAMES.left, face('left')),
    right: button('right', () => NAMES.right, face('right')),
    forward: button('forward', () => NAMES.forward, face('forward')),
    back: button('back', () => NAMES.back, face('back')),
    dpi: button('dpi', () => ({ bg: `Бутон DPI - сега ${dpi()}`, en: `DPI button - now ${dpi()}` }), face('dpi'), {
      click: () => {
        stage = (stage + 1) % DPI_STAGES.length;
        lights.flash(DPI_STAGES[stage]?.[1] ?? 0x2fd67c);
      },
    }),
    wheel: button('wheel', () => ({ bg: 'Колело - натиснете, въртете или задръжте и плъзнете', en: 'Wheel - press, scroll, or hold and drag' }),
      named('wheel').filter(mesh => !mesh.userData.rgb), {
        wheel: direction => { turn.goal += direction * NOTCH * 2; },
        drag: wheel ? {
          part: wheel.group,
          along: new THREE.Vector3(0, 0, -1),
          // The wheel comes up and follows the pointer: its top goes where the pointer goes
          move: pixels => {
            held.delete('wheel');
            travel.wheel.goal = 0;
            turn.goal -= pixels / DRAG_PIXELS;
          },
        } : undefined,
        // It comes to rest in one of its notches
        end: () => { turn.goal = Math.round(turn.goal / NOTCH) * NOTCH; },
      }),
  };

  return {
    targets: grip ? [grip] : [],
    find: hit => controls[hit.object.userData.button as Name] ?? null,
    shimmer: lights.flow,
    update(dt) {
      let moving = lights.step(dt);
      moving = turn.step(dt) || moving;
      for (const [name, value] of Object.entries(travel) as Array<[Name, ReturnType<typeof createTravel>]>) {
        const busy = value.step(dt);
        // A button comes up only after it has been seen going down
        if (!held.has(name) && value.goal === 1 && value.value > 0.9) value.goal = 0;
        moving = moving || busy || (value.goal === 0 && value.value > 0);
      }
      // The nose of a click button goes down around the hinge at its back
      for (const hinge of hinges) hinge.rotation.x = -0.05 * travel[hinge.userData.hinge as 'left' | 'right'].value;
      for (const { mesh, y } of plungers) mesh.position.y = y - 0.025 * travel[mesh.userData.plunger as 'left' | 'right'].value;
      for (const { mesh, name, at } of paddles) {
        if (name === 'dpi') mesh.position.y = at.y - 0.03 * travel.dpi.value;
        if (name === 'forward' || name === 'back') mesh.position.x = at.x + 0.035 * travel[name].value;
      }
      for (const { object, y } of wheelPieces) object.position.y = y - 0.045 * travel.wheel.value;
      if (spin) spin.rotation.x = turn.value;
      return moving;
    },
  };
}
