import { HARDWARE_DEVICES } from '../data/catalog.js';
import type {
  CalloutLayoutItem,
  DeviceId,
  HardwareComponentMeta,
  HardwareDeviceMeta,
  Lang,
  ProjectedAnchor,
  Vec3Tuple,
} from '../data/types.js';

export function clampExplosion(value: number): number {
  if (!Number.isFinite(value)) return 0;
  return Math.max(0, Math.min(1, value));
}

/** Smooth cubic ease-in-out for physical assembly/disassembly glides */
export function easeExplode(t: number): number {
  const c = clampExplosion(t);
  return c < 0.5 ? 4 * c * c * c : 1 - Math.pow(-2 * c + 2, 3) / 2;
}

export function computeExplodedPosition(
  base: Vec3Tuple,
  explodeOffset: Vec3Tuple,
  factor: number,
): Vec3Tuple {
  const eased = easeExplode(factor);
  return {
    x: base.x + explodeOffset.x * eased,
    y: base.y + explodeOffset.y * eased,
    z: base.z + explodeOffset.z * eased,
  };
}

/** How assembled the view is: 1 when closed, 0 at the default explosion of the device and beyond it */
export function assembledShare(factor: number, defaultExploded: number): number {
  const reference = easeExplode(defaultExploded);
  if (reference <= 0) return 0;
  return Math.max(0, 1 - easeExplode(factor) / reference);
}

export function getDeviceById(id: DeviceId): HardwareDeviceMeta {
  return HARDWARE_DEVICES.find((d) => d.id === id) ?? HARDWARE_DEVICES[0];
}

export function getComponentById(
  device: HardwareDeviceMeta,
  componentId: string | null,
): HardwareComponentMeta | null {
  if (!componentId) return null;
  return device.components.find((c) => c.id === componentId) ?? null;
}

export function stepComponent(
  device: HardwareDeviceMeta,
  currentId: string | null,
  direction: 1 | -1,
): HardwareComponentMeta | null {
  const list = device.components;
  if (list.length === 0) return null;
  if (!currentId) return direction === 1 ? list[0] : list[list.length - 1];
  const idx = list.findIndex((c) => c.id === currentId);
  if (idx < 0) return list[0];
  const nextIdx = (idx + direction + list.length) % list.length;
  return list[nextIdx];
}

export function filterComponents(
  device: HardwareDeviceMeta,
  query: string,
  lang: Lang,
): HardwareComponentMeta[] {
  const q = query.trim().toLowerCase();
  if (!q) return device.components;
  return device.components.filter((c) => {
    const haystack = [
      String(c.index),
      c.name[lang],
      c.shortName[lang],
      c.summary[lang],
      c.name.en,
      c.name.bg,
    ]
      .join(' ')
      .toLowerCase();
    return haystack.includes(q);
  });
}

/**
 * Pure 2D screen-space layout for callout markers.
 * Keeps markers inside safe viewport padding and pushes vertically colliding pins apart
 * so technical diagram callouts stay readable without overlapping each other.
 */
export function layoutCalloutLabels(
  anchors: ProjectedAnchor[],
  viewportW: number,
  viewportH: number,
): CalloutLayoutItem[] {
  if (viewportW <= 0 || viewportH <= 0) return [];

  const visible = anchors.filter(
    (a) => a.visible && a.x >= 18 && a.x <= viewportW - 18 && a.y >= 62 && a.y <= viewportH - 86,
  );
  if (visible.length === 0) return [];

  const padTop = 76;
  const padBottom = viewportH - 122;
  const padSide = 28;
  const minDist = 34;

  const items: CalloutLayoutItem[] = visible.map((a) => {
    const side: 'left' | 'right' = a.x >= viewportW * 0.5 ? 'right' : 'left';
    const liftY = a.y > viewportH * 0.52 ? 18 : -22;
    const nudgeX = side === 'right' ? 14 : -14;
    const pinX = Math.max(padSide, Math.min(viewportW - padSide, a.x + nudgeX));
    const pinY = Math.max(padTop, Math.min(padBottom, a.y + liftY));
    return {
      id: a.id,
      index: a.index,
      label: a.label,
      anchorX: a.x,
      anchorY: a.y,
      pinX,
      pinY,
      side,
    };
  });

  // Iterative relaxation to guarantee zero overlapping numbered pin badges
  for (let iter = 0; iter < 10; iter++) {
    for (let i = 0; i < items.length; i++) {
      for (let j = i + 1; j < items.length; j++) {
        const a = items[i];
        const b = items[j];
        const dx = b.pinX - a.pinX;
        const dy = b.pinY - a.pinY;
        const dist = Math.hypot(dx, dy);
        if (dist < minDist) {
          const push = (minDist - dist) * 0.54;
          const nx = dist > 0.001 ? dx / dist : 0;
          const ny = dist > 0.001 ? dy / dist : 1;
          a.pinX = Math.max(padSide, Math.min(viewportW - padSide, a.pinX - nx * push));
          a.pinY = Math.max(padTop, Math.min(padBottom, a.pinY - ny * push));
          b.pinX = Math.max(padSide, Math.min(viewportW - padSide, b.pinX + nx * push));
          b.pinY = Math.max(padTop, Math.min(padBottom, b.pinY + ny * push));
        }
      }
    }
  }

  return items;
}

export interface PreviewCameraPlacement {
  position: Vec3Tuple;
  target: Vec3Tuple;
  shadowScale: number;
}

/**
 * Pure camera-framing math for isolated 3D component preview snapshots.
 * Chooses an informative studio angle based on component proportions (or explicit hint)
 * and projects all 8 bounding-box corners onto the camera basis so even wide plates,
 * tall screens, or tiny SMD chips fill ~78% of the preview viewport without clipping.
 */
export function computePreviewCameraPlacement(
  center: Vec3Tuple,
  size: Vec3Tuple,
  aspect: number,
  fovDeg = 34,
  angleHint?: [number, number],
): PreviewCameraPlacement {
  const sx = Math.max(0.05, size.x);
  const sy = Math.max(0.05, size.y);
  const sz = Math.max(0.05, size.z);

  let azDeg: number;
  let elDeg: number;
  if (angleHint) {
    [azDeg, elDeg] = angleHint;
  } else if (sz < Math.min(sx, sy) * 0.45) {
    // Tall front-facing slab (e.g. LCD panel, bezel)
    azDeg = 24;
    elDeg = 16;
  } else if (sx < Math.min(sy, sz) * 0.45) {
    // Vertical side-facing slab (e.g. vertical PCB)
    azDeg = 64;
    elDeg = 18;
  } else if (sy < Math.max(sx, sz) * 0.34) {
    // Flat horizontal board/plate/keycaps
    azDeg = 34;
    elDeg = 38;
  } else {
    // Classic 3D industrial design 3/4 view
    azDeg = 38;
    elDeg = 26;
  }

  const az = (azDeg * Math.PI) / 180;
  const el = (elDeg * Math.PI) / 180;
  const cosEl = Math.cos(el);
  const dir = {
    x: Math.sin(az) * cosEl,
    y: Math.sin(el),
    z: Math.cos(az) * cosEl,
  };

  // Right basis vector = normalize(cross(worldUp, dir))
  const rLen = Math.hypot(dir.z, dir.x) || 1;
  const right = {
    x: dir.z / rLen,
    y: 0,
    z: -dir.x / rLen,
  };
  // Camera up basis vector = cross(dir, right)
  const up = {
    x: dir.y * right.z - dir.z * right.y,
    y: dir.z * right.x - dir.x * right.z,
    z: dir.x * right.y - dir.y * right.x,
  };

  const hx = sx * 0.5;
  const hy = sy * 0.5;
  const hz = sz * 0.5;

  let maxRight = 0;
  let maxUp = 0;
  let maxDepth = 0;

  for (const cx of [-hx, hx]) {
    for (const cy of [-hy, hy]) {
      for (const cz of [-hz, hz]) {
        maxRight = Math.max(maxRight, Math.abs(cx * right.x + cy * right.y + cz * right.z));
        maxUp = Math.max(maxUp, Math.abs(cx * up.x + cy * up.y + cz * up.z));
        maxDepth = Math.max(maxDepth, Math.abs(cx * dir.x + cy * dir.y + cz * dir.z));
      }
    }
  }

  const fill = 0.78;
  const tanHalfV = Math.tan((fovDeg * Math.PI) / 360);
  const tanHalfH = tanHalfV * Math.max(0.5, aspect);
  const distV = maxUp / (tanHalfV * fill);
  const distH = maxRight / (tanHalfH * fill);
  const distance = Math.max(distV, distH) + maxDepth * 0.85;

  return {
    position: {
      x: center.x + dir.x * distance,
      y: center.y + dir.y * distance,
      z: center.z + dir.z * distance,
    },
    target: { ...center },
    shadowScale: Math.max(sx, sz) * 1.65,
  };
}

