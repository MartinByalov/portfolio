// Fitting and taking out the parts that a board is sold without or that people swap: the processor, the memory
// and the solid state drive. A click on the part, its socket or what holds it starts the movement.

import * as THREE from 'three';
import { makeControl, meshesOf, type Behaviour, type Control } from '../behaviour.js';
import type { BuiltComponentPart } from '../modelTypes.js';

const smooth = (t: number) => {
  const c = Math.min(1, Math.max(0, t));
  return c * c * (3 - 2 * c);
};

/** One thing that can be fitted or taken out. `pose` places everything for `out`, 0 fitted and 1 taken out */
interface Job {
  key: string;
  seconds: number;
  fitted: { bg: string; en: string };
  taken: { bg: string; en: string };
  pose: (out: number) => void;
  out: number;
  goal: number;
}

export function motherboardBehaviour(parts: BuiltComponentPart[]): Behaviour {
  const movers = new Map<string, THREE.Object3D>();
  for (const part of parts) {
    part.group.traverse((o) => {
      const key = o.userData.mover as string | undefined;
      if (key) movers.set(key, o);
    });
  }
  const get = (key: string) => {
    const found = movers.get(key);
    if (!found) throw new Error(`Missing mover ${key}`);
    return found;
  };

  const jobs: Job[] = [];
  const add = (job: Omit<Job, 'out' | 'goal'>) => {
    const full: Job = { ...job, out: 0, goal: 0 };
    jobs.push(full);
    full.pose(0);
  };

  // Processor: the lever goes up, the load plate opens on its hinge and the processor lifts out
  const cpu = get('cpu');
  const lever = get('lever');
  const plate = get('plate');
  add({
    key: 'cpu',
    seconds: 3.4,
    fitted: { bg: 'Извади процесора', en: 'Take out the processor' },
    taken: { bg: 'Постави процесора', en: 'Fit the processor' },
    pose(out) {
      lever.rotation.z = -smooth(out / 0.22) * 1.4;
      plate.rotation.x = -smooth((out - 0.22) / 0.3) * 1.85;
      cpu.position.y = smooth((out - 0.55) / 0.45) * 1.7;
    },
  });

  // Memory: the latch at the end opens, then the module is pulled straight up
  for (let i = 0; i < 2; i++) {
    const module = get(`ram${i}`);
    const latch = get(`latch${i}`);
    add({
      key: `ram${i}`,
      seconds: 2.4,
      fitted: { bg: `Извади модула памет ${i === 0 ? 'A2' : 'B2'}`, en: `Take out memory module ${i === 0 ? 'A2' : 'B2'}` },
      taken: { bg: `Постави модула памет ${i === 0 ? 'A2' : 'B2'}`, en: `Fit memory module ${i === 0 ? 'A2' : 'B2'}` },
      pose(out) {
        latch.rotation.x = smooth(out / 0.3) * 0.75;
        module.position.y = smooth((out - 0.3) / 0.7) * 2.0;
      },
    });
  }

  // Drive: the heatsink lifts off, the drive springs up at an angle and slides out, the heatsink goes back
  const sink = get('sink0');
  const drive = get('ssd');
  const home = drive.position.clone();
  add({
    key: 'ssd',
    seconds: 3.6,
    fitted: { bg: 'Извади SSD диска', en: 'Take out the SSD' },
    taken: { bg: 'Постави SSD диска', en: 'Fit the SSD' },
    pose(out) {
      sink.position.y = (smooth(out / 0.22) - smooth((out - 0.72) / 0.24)) * 1.1;
      drive.rotation.z = smooth((out - 0.22) / 0.22) * 0.4;
      const away = smooth((out - 0.46) / 0.3);
      drive.position.x = home.x + away * 0.35;
      drive.position.y = home.y + away * 1.7;
    },
  });

  const controls = new Map<string, Control>();
  for (const job of jobs) {
    const lit = job.key === 'cpu' ? [cpu, lever, plate] : job.key === 'ssd' ? [drive, sink] : [get(job.key)];
    controls.set(
      job.key,
      makeControl({
        label: () => (job.goal === 0 ? job.fitted : job.taken),
        lit: lit.flatMap((o) => meshesOf(o)),
        up: (done) => {
          if (!done) return;
          job.goal = job.goal === 0 ? 1 : 0;
        },
      }),
    );
  }

  return {
    targets: [],
    find: (hit) => {
      const act = hit.object.userData.act as string | undefined;
      return act ? (controls.get(act) ?? null) : null;
    },
    update(dt) {
      let moving = false;
      for (const job of jobs) {
        if (job.out === job.goal) continue;
        const step = dt / job.seconds;
        job.out = job.goal > job.out ? Math.min(job.goal, job.out + step) : Math.max(job.goal, job.out - step);
        job.pose(job.out);
        moving = moving || job.out !== job.goal;
      }
      return moving;
    },
  };
}
