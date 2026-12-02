import { SceneDefinition, AnimationEvent } from '../types/lesson';

// Deep clone helper
function deepClone<T>(obj: T): T {
  if (obj === null || typeof obj !== 'object') return obj;
  return JSON.parse(JSON.stringify(obj));
}

// Linear interpolation helper
function lerp(start: number, end: number, t: number): number {
  return start + (end - start) * Math.max(0, Math.min(1, t));
}

// Ease out cubic
function easeOutCubic(t: number): number {
  return 1 - Math.pow(1 - Math.max(0, Math.min(1, t)), 3);
}

// Smooth spring/overshoot easing for playful math transitions
function easeOutBack(t: number): number {
  const c1 = 1.70158;
  const c3 = c1 + 1;
  const p = Math.max(0, Math.min(1, t)) - 1;
  return 1 + c3 * Math.pow(p, 3) + c1 * Math.pow(p, 2);
}

export interface EvaluatedSceneState {
  sceneId: string;
  sceneNumber: number;
  localTime: number;
  state: Record<string, any>;
  activeTransitions: Record<string, number>; // target -> progress
}

export function evaluateSceneState(
  scene: SceneDefinition,
  localTime: number
): EvaluatedSceneState {
  const state: Record<string, any> = deepClone(scene.initialState);
  const activeTransitions: Record<string, number> = {};

  if (!scene.events || scene.events.length === 0) {
    return {
      sceneId: scene.id,
      sceneNumber: scene.sceneNumber,
      localTime,
      state,
      activeTransitions
    };
  }

  const sortedEvents = [...scene.events].sort((a, b) => a.time - b.time);

  for (const event of sortedEvents) {
    if (event.time > localTime) {
      // Event has not started yet
      continue;
    }

    const duration = event.duration && event.duration > 0 ? event.duration : 0.001;
    const isCompleted = localTime >= event.time + duration;
    const rawProgress = Math.max(0, Math.min(1, (localTime - event.time) / duration));
    const progress = event.easing === 'spring' ? easeOutBack(rawProgress) : easeOutCubic(rawProgress);

    activeTransitions[event.target] = progress;

    applyEventToState(state, event, progress, isCompleted);
  }

  return {
    sceneId: scene.id,
    sceneNumber: scene.sceneNumber,
    localTime,
    state,
    activeTransitions
  };
}

function applyEventToState(
  state: Record<string, any>,
  event: AnimationEvent,
  progress: number,
  isCompleted: boolean
) {
  // Support nested dot targets like 'summaryCards.c1' or 'plate'
  const parts = event.target.split('.');
  let targetObj = state;
  for (let i = 0; i < parts.length - 1; i++) {
    if (!targetObj[parts[i]]) {
      targetObj[parts[i]] = {};
    }
    targetObj = targetObj[parts[i]];
  }
  const leafKey = parts[parts.length - 1];

  if (!targetObj[leafKey]) {
    targetObj[leafKey] = {};
  }

  const currentVal = targetObj[leafKey];

  switch (event.action) {
    case 'fadeIn':
    case 'reveal': {
      if (typeof currentVal === 'object') {
        currentVal.visible = true;
        currentVal.opacity = isCompleted ? 1 : progress;
        if (event.value) {
          Object.assign(currentVal, event.value);
        }
      } else {
        targetObj[leafKey] = true;
      }
      break;
    }

    case 'fadeOut':
    case 'hide': {
      if (typeof currentVal === 'object') {
        currentVal.opacity = isCompleted ? 0 : 1 - progress;
        if (isCompleted) {
          currentVal.visible = false;
        }
      } else {
        targetObj[leafKey] = !isCompleted;
      }
      break;
    }

    case 'draw': {
      if (typeof currentVal === 'object') {
        currentVal.visible = true;
        currentVal.opacity = isCompleted ? 1 : Math.max(0.2, progress);
        currentVal.drawProgress = isCompleted ? 1 : progress;
        if (event.value) {
          Object.assign(currentVal, event.value);
        }
      }
      break;
    }

    case 'move': {
      if (typeof currentVal === 'object' && event.value) {
        const startX = currentVal.startX ?? currentVal.x ?? 0;
        const startY = currentVal.startY ?? currentVal.y ?? 0;
        const targetX = event.value.x ?? startX;
        const targetY = event.value.y ?? startY;

        currentVal.x = isCompleted ? targetX : lerp(startX, targetX, progress);
        currentVal.y = isCompleted ? targetY : lerp(startY, targetY, progress);

        if (isCompleted) {
          currentVal.startX = targetX;
          currentVal.startY = targetY;
        }
      }
      break;
    }

    case 'tilt':
    case 'rotate': {
      if (typeof currentVal === 'object' && event.value) {
        const startAngle = currentVal.startTilt ?? currentVal.tilt ?? 0;
        const targetAngle = event.value.tilt ?? event.value.angle ?? 0;

        currentVal.tilt = isCompleted ? targetAngle : lerp(startAngle, targetAngle, progress);
        if (isCompleted) {
          currentVal.startTilt = targetAngle;
        }
      }
      break;
    }

    case 'highlight': {
      if (typeof currentVal === 'object') {
        currentVal.highlighted = true;
        currentVal.scale = isCompleted ? 1 : lerp(0.8, 1.15, progress);
        if (event.value) {
          Object.assign(currentVal, event.value);
        }
      }
      break;
    }

    case 'unhighlight': {
      if (typeof currentVal === 'object') {
        currentVal.highlighted = false;
      }
      break;
    }

    case 'setText': {
      if (typeof currentVal === 'object' && event.value) {
        currentVal.text = event.value.text;
        currentVal.opacity = isCompleted ? 1 : progress;
      }
      break;
    }

    case 'transform':
    default: {
      if (typeof currentVal === 'object' && event.value) {
        Object.assign(currentVal, event.value);
      }
      break;
    }
  }
}
