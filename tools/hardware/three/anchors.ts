// Finds where each part can really be seen, so that a leader line never ends on another part
// The parts are drawn in flat colours into a small hidden picture, one colour for each part

import * as THREE from 'three';
import type { BuiltComponentPart, BuiltHardwareModel } from './modelTypes.js';

// A point on the part in its own coordinates, or null when the part is hidden behind others
export type Anchors = Map<string, THREE.Vector3 | null>;

export interface AnchorFinder {
  find: (model: BuiltHardwareModel, camera: THREE.Camera, aspect: number, seeThrough: (part: BuiltComponentPart) => boolean) => Anchors;
  dispose: () => void;
}

const WIDTH = 420;
const FEWEST_PIXELS = 5;

export function createAnchorFinder(renderer: THREE.WebGLRenderer): AnchorFinder {
  const target = new THREE.WebGLRenderTarget(WIDTH, 240);
  const colours: THREE.MeshBasicMaterial[] = [];
  const raycaster = new THREE.Raycaster();
  const stage = new THREE.Scene();

  function colour(index: number) {
    let material = colours[index];
    if (!material) {
      material = new THREE.MeshBasicMaterial({ toneMapped: false, side: THREE.DoubleSide });
      material.color.setRGB((index + 1) / 255, 0, 0);
      colours[index] = material;
    }
    return material;
  }

  return {
    find(model, camera, aspect, seeThrough) {
      const height = Math.max(60, Math.round(WIDTH / aspect));
      if (target.height !== height) target.setSize(WIDTH, height);

      model.root.updateMatrixWorld(true);
      const originals = new Map<THREE.Mesh, THREE.Material | THREE.Material[]>();
      const hidden: THREE.Object3D[] = [];
      model.parts.forEach((part, index) => {
        for (const mesh of part.meshes) {
          originals.set(mesh, mesh.material);
          mesh.material = colour(index);
        }
        if (seeThrough(part) && part.group.visible) {
          part.group.visible = false;
          hidden.push(part.group);
        }
      });
      model.root.traverse(object => {
        if ((object instanceof THREE.Line || object.userData.decoration) && object.visible) {
          object.visible = false;
          hidden.push(object);
        }
      });

      const parent = model.root.parent;
      const pixels = new Uint8Array(WIDTH * height * 4);
      const clear = renderer.getClearColor(new THREE.Color());
      const clearAlpha = renderer.getClearAlpha();
      try {
        stage.add(model.root);
        renderer.setRenderTarget(target);
        renderer.setClearColor(0x000000, 0);
        renderer.clear();
        renderer.render(stage, camera);
        renderer.readRenderTargetPixels(target, 0, 0, WIDTH, height, pixels);
      } finally {
        renderer.setRenderTarget(null);
        renderer.setClearColor(clear, clearAlpha);
        stage.remove(model.root);
        parent?.add(model.root);
        for (const [mesh, material] of originals) mesh.material = material;
        for (const object of hidden) object.visible = true;
      }

      const seen = model.parts.map(() => [] as number[]);
      for (let i = 0; i < WIDTH * height; i++) {
        const index = (pixels[i * 4] ?? 0) - 1;
        seen[index]?.push(i);
      }

      const anchors: Anchors = new Map();
      const wanted = new THREE.Vector3();
      const point = new THREE.Vector2();
      model.parts.forEach((part, index) => {
        if (seeThrough(part)) return;
        const own = seen[index] ?? [];
        if (own.length < FEWEST_PIXELS) {
          anchors.set(part.id, null);
          return;
        }
        const offset = part.meta.calloutOffset;
        part.group.localToWorld(wanted.set(offset.x, offset.y, offset.z)).project(camera);
        const wantedX = ((wanted.x + 1) / 2) * WIDTH;
        const wantedY = ((wanted.y + 1) / 2) * height;
        const inside = (i: number) => [-2, 2, -2 * WIDTH, 2 * WIDTH].every(step => pixels[(i + step) * 4] === index + 1);
        const solid = own.filter(inside);
        let best = own[0] ?? 0;
        let bestDistance = Infinity;
        for (const i of solid.length ? solid : own) {
          const distance = Math.hypot((i % WIDTH) - wantedX, Math.floor(i / WIDTH) - wantedY);
          if (distance < bestDistance) {
            best = i;
            bestDistance = distance;
          }
        }
        point.set((((best % WIDTH) + 0.5) / WIDTH) * 2 - 1, ((Math.floor(best / WIDTH) + 0.5) / height) * 2 - 1);
        raycaster.setFromCamera(point, camera);
        const hit = raycaster.intersectObjects(part.meshes, false)[0];
        if (hit) anchors.set(part.id, part.group.worldToLocal(hit.point.clone()));
      });
      return anchors;
    },
    dispose() {
      target.dispose();
      for (const material of colours) material.dispose();
    },
  };
}
