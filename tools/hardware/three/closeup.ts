// The large view of a single part, turned with the mouse

import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import type { HardwareComponentMeta, HardwareDeviceMeta } from '../data/types.js';
import { computePreviewCameraPlacement } from '../logic/hardware.js';
import { afterDraw, createRenderer, detectSoftwareGl } from './gl.js';
import { createMaterialPalette } from './materials.js';
import { buildHardwareModel } from './models/index.js';

export interface Closeup {
  load: (device: HardwareDeviceMeta, component: HardwareComponentMeta) => void;
  reset: () => void;
  dispose: () => void;
}

const FOV = 34;

function disposeTree(object: THREE.Object3D) {
  object.traverse(child => {
    if (child instanceof THREE.Mesh || child instanceof THREE.Line) {
      child.geometry.dispose();
      for (const material of Array.isArray(child.material) ? child.material : [child.material]) material.dispose();
    }
  });
}

export function createCloseup(container: HTMLElement): Closeup | null {
  const softwareGl = detectSoftwareGl();
  const created = createRenderer(softwareGl, 1.04);
  if (!created) return null;
  const renderer = created;
  const size = () => ({ w: Math.max(100, container.clientWidth || 880), h: Math.max(100, container.clientHeight || 520) });
  renderer.setSize(size().w, size().h);
  const canvas = renderer.domElement;
  container.appendChild(canvas);

  const scene = new THREE.Scene();
  const pmrem = new THREE.PMREMGenerator(renderer);
  const environment = pmrem.fromScene(new RoomEnvironment(), 0.04);
  scene.environment = environment.texture;
  pmrem.dispose();

  const camera = new THREE.PerspectiveCamera(FOV, size().w / size().h, 0.01, 150);
  const controls = new OrbitControls(camera, canvas);
  controls.enableDamping = !softwareGl;
  controls.dampingFactor = 0.08;
  controls.minPolarAngle = 0.06;
  controls.maxPolarAngle = Math.PI * 0.94;

  scene.add(new THREE.HemisphereLight(0xf4f8ff, 0xc4c9c5, 1.08));
  const keyLight = new THREE.DirectionalLight(0xfff7ec, 1.68);
  keyLight.position.set(5.5, 8.5, 6.5);
  if (!softwareGl) {
    keyLight.castShadow = true;
    keyLight.shadow.mapSize.set(1024, 1024);
    keyLight.shadow.bias = -0.0005;
    keyLight.shadow.normalBias = 0.02;
  }
  scene.add(keyLight);
  const rimLight = new THREE.DirectionalLight(0xdcebff, 0.8);
  rimLight.position.set(-6.5, 4.2, -5.5);
  scene.add(rimLight);
  const fillLight = new THREE.DirectionalLight(0xf6f8f5, 0.56);
  fillLight.position.set(-4.5, -2.5, 5.5);
  scene.add(fillLight);

  const palette = createMaterialPalette(softwareGl, renderer.capabilities.getMaxAnisotropy());
  const shadow = new THREE.Mesh(
    new THREE.PlaneGeometry(1, 1),
    new THREE.MeshBasicMaterial({ map: palette.contactShadowTex, transparent: true, depthWrite: false, opacity: 0.72 }),
  );
  shadow.rotation.x = -Math.PI / 2;
  shadow.renderOrder = -1;
  scene.add(shadow);

  const stage = new THREE.Group();
  scene.add(stage);
  const homePosition = new THREE.Vector3(2, 1.5, 3);
  const homeTarget = new THREE.Vector3();
  let disposed = false;
  let busy = false;
  let dirty = false;

  function requestRender() {
    if (disposed) return;
    if (busy) {
      dirty = true;
      return;
    }
    busy = true;
    requestAnimationFrame(() => {
      if (disposed) return;
      dirty = false;
      const moved = controls.update();
      renderer.render(scene, camera);
      const done = () => {
        busy = false;
        if (dirty || (moved && !softwareGl)) requestRender();
      };
      if (softwareGl) afterDraw(renderer, () => disposed, done);
      else done();
    });
  }

  function clearStage() {
    for (const child of [...stage.children]) {
      stage.remove(child);
      disposeTree(child);
    }
  }

  function reset() {
    camera.position.copy(homePosition);
    controls.target.copy(homeTarget);
    controls.update();
    requestRender();
  }

  function load(device: HardwareDeviceMeta, component: HardwareComponentMeta) {
    clearStage();
    const built = buildHardwareModel(device, palette);
    const part = built.parts.find(p => p.id === component.id);
    if (!part) {
      built.dispose();
      return;
    }
    // Only the requested part is kept from the assembly
    built.root.remove(part.group);
    built.dispose();
    for (const mesh of part.meshes) {
      if (mesh instanceof THREE.InstancedMesh && !mesh.boundingBox) mesh.computeBoundingBox();
    }
    part.group.position.set(0, 0, 0);
    stage.add(part.group);
    part.group.updateMatrixWorld(true);

    const box = new THREE.Box3().setFromObject(part.group);
    const center = box.getCenter(new THREE.Vector3());
    const extent = box.getSize(new THREE.Vector3());
    part.group.position.copy(center).negate();

    const { w, h } = size();
    const placement = computePreviewCameraPlacement({ x: 0, y: 0, z: 0 }, extent, w / h, FOV, component.previewAngle);
    homePosition.set(placement.position.x, placement.position.y, placement.position.z);
    homeTarget.set(placement.target.x, placement.target.y, placement.target.z);
    const largest = Math.max(extent.x, extent.y, extent.z, 0.2);
    controls.minDistance = Math.max(0.18, largest * 0.48);
    controls.maxDistance = Math.max(4, largest * 7.5);
    camera.aspect = w / h;
    camera.near = Math.max(0.01, homePosition.length() * 0.03);
    camera.far = Math.max(90, homePosition.length() * 10);
    camera.updateProjectionMatrix();
    shadow.scale.set(placement.shadowScale, placement.shadowScale, 1);
    shadow.position.set(0, -extent.y * 0.5 - Math.max(0.02, extent.y * 0.06), 0);
    reset();
  }

  controls.addEventListener('change', requestRender);
  const observer = new ResizeObserver(() => {
    const { w, h } = size();
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h);
    requestRender();
  });
  observer.observe(container);

  return {
    load,
    reset,
    dispose() {
      disposed = true;
      observer.disconnect();
      clearStage();
      controls.dispose();
      shadow.geometry.dispose();
      shadow.material.dispose();
      environment.dispose();
      palette.dispose();
      renderer.dispose();
      renderer.forceContextLoss();
      canvas.remove();
    },
  };
}
