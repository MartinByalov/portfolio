// The main 3D stage: the whole device, its explosion, picking and the numbered callouts

import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import type { HardwareDeviceMeta, Lang, ProjectedAnchor } from '../data/types.js';
import { assembledShare, computeExplodedPosition, layoutCalloutLabels } from '../logic/hardware.js';
import { createAnchorFinder, type Anchors } from './anchors.js';
import { createAssemblyLines, type AssemblyLines } from './assemblyLines.js';
import type { Control, Drag } from './behaviour.js';
import { createCalloutLayer } from './callouts.js';
import { afterDraw, createRenderer, detectSoftwareGl } from './gl.js';
import { createMaterialPalette } from './materials.js';
import { buildHardwareModel } from './models/index.js';
import type { BuiltComponentPart, BuiltHardwareModel } from './modelTypes.js';
import { ComponentPreviewCapturer } from './previewCapture.js';

export interface ViewState {
  device: HardwareDeviceMeta;
  lang: Lang;
  exploded: number;
  selectedId: string | null;
  showLabels: boolean;
  xrayShell: boolean;
}

export interface ViewportEvents {
  select: (id: string | null) => void;
  contextLost: (lost: boolean) => void;
}

export interface Viewport {
  loadDevice: () => void;
  setExploded: (value: number) => void;
  sync: () => void;
  focusComponent: (id: string) => void;
  capturePreview: (id: string) => string | null;
  resetCamera: () => void;
  /** Presses or lets go a key of a device that has keys. Returns false when it has no such key. */
  key: (code: string, down: boolean, capsLock: boolean, numLock: boolean) => boolean;
  releaseAll: () => void;
}

/** Where the pointer was last, while it drags a part along a direction on the screen */
interface Pull {
  x: number;
  y: number;
  along: THREE.Vector2;
  turned: boolean;
}

// The orange of the site
const HIGHLIGHT = new THREE.Color(0xf17a3e);
const HOVER = new THREE.Color(0xd9a066);
const SEE_THROUGH = 0.16;
const ANCHOR_PAUSE = 140;

export function createViewport(container: HTMLElement, state: () => ViewState, events: ViewportEvents): Viewport | null {
  const softwareGl = detectSoftwareGl();
  const created = createRenderer(softwareGl, 0.98);
  if (!created) return null;
  const renderer = created;
  const size = () => ({ w: container.clientWidth || 1200, h: container.clientHeight || 640 });
  renderer.setSize(size().w, size().h);
  const canvas = renderer.domElement;
  container.appendChild(canvas);

  const callouts = createCalloutLayer(container, events.select);
  const tooltip = document.createElement('div');
  tooltip.className = 'hw-tooltip';
  tooltip.hidden = true;
  container.appendChild(tooltip);

  const scene = new THREE.Scene();
  // A procedural studio environment gives the metal and glass surfaces something to reflect
  const pmrem = new THREE.PMREMGenerator(renderer);
  scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  pmrem.dispose();

  const camera = new THREE.PerspectiveCamera(36, size().w / size().h, 0.1, 100);
  const controls = new OrbitControls(camera, canvas);
  controls.enableDamping = !softwareGl;
  controls.dampingFactor = 0.07;
  controls.minDistance = 2.6;
  controls.maxDistance = 24;
  controls.maxPolarAngle = Math.PI * 0.85;

  scene.add(new THREE.HemisphereLight(0xf2f7ff, 0xc3c8c4, 1.05));
  const keyLight = new THREE.DirectionalLight(0xfff7ec, 1.65);
  keyLight.position.set(6.5, 9.5, 7.0);
  if (!softwareGl) {
    keyLight.castShadow = true;
    keyLight.shadow.mapSize.set(1024, 1024);
    keyLight.shadow.camera.near = 1;
    keyLight.shadow.camera.far = 26;
    keyLight.shadow.camera.left = -6.5;
    keyLight.shadow.camera.right = 6.5;
    keyLight.shadow.camera.top = 6.5;
    keyLight.shadow.camera.bottom = -6.5;
    keyLight.shadow.bias = -0.0005;
    keyLight.shadow.normalBias = 0.02;
  }
  scene.add(keyLight);
  const rimLight = new THREE.DirectionalLight(0xdcebff, 0.72);
  rimLight.position.set(-7.5, 4.5, -6.5);
  scene.add(rimLight);
  const fillLight = new THREE.DirectionalLight(0xf6f8f5, 0.42);
  fillLight.position.set(-5.0, -3.5, 6.0);
  scene.add(fillLight);

  const palette = createMaterialPalette(softwareGl, renderer.capabilities.getMaxAnisotropy());
  // A soft contact shadow under the device
  const shadow = new THREE.Mesh(
    new THREE.PlaneGeometry(1, 1),
    new THREE.MeshBasicMaterial({ map: palette.contactShadowTex, transparent: true, depthWrite: false, opacity: 0.72 }),
  );
  shadow.rotation.x = -Math.PI / 2;
  shadow.renderOrder = -1;
  scene.add(shadow);

  const raycaster = new THREE.Raycaster();
  const pointer = new THREE.Vector2();
  const world = new THREE.Vector3();
  const goalPosition = new THREE.Vector3();
  const goalTarget = new THREE.Vector3();
  const capturer = new ComponentPreviewCapturer(softwareGl);
  const finder = createAnchorFinder(renderer);
  const previews = new Map<string, string>();

  let model: BuiltHardwareModel | null = null;
  let lines: AssemblyLines | null = null;
  let anchors: Anchors = new Map();
  let anchorTimer = 0;
  let lastAnchors = 0;
  // The selected part when others hide it: all the others then turn see-through
  let covered: BuiltComponentPart | null = null;
  let meshes: THREE.Mesh[] = [];
  // The control that is being held down, and where the pointer took hold of it
  let held: { control: Control; x: number; y: number; pull: Pull | null } | null = null;
  let currentExploded = state().exploded;
  let targetExploded = state().exploded;
  let hoveredId: string | null = null;
  let movingCamera = false;
  let busy = false;
  let dirty = false;
  let lastTime = performance.now();
  let zoom = 1;
  // Where the closed device has to move to sit where the exploded one does
  const closedShift = new THREE.Vector3();

  function placeParts(factor: number) {
    if (!model) return;
    for (const part of model.parts) {
      const pos = computeExplodedPosition(part.basePosition, part.meta.explodeOffset, factor);
      part.group.position.set(pos.x, pos.y, pos.z);
    }
  }

  function centreOfParts(factor: number): THREE.Vector3 {
    placeParts(factor);
    const box = new THREE.Box3();
    if (model) {
      model.root.updateMatrixWorld(true);
      for (const part of model.parts) box.expandByObject(part.group);
    }
    return box.getCenter(new THREE.Vector3());
  }

  const zoomAt = (factor: number) => {
    const { device } = state();
    return 1 + (device.assembledZoom - 1) * assembledShare(factor, device.defaultExploded);
  };

  function applyExplosion(factor: number) {
    if (!model) return;
    placeParts(factor);
    lines?.update();
    const closed = assembledShare(factor, state().device.defaultExploded);
    model.root.position.copy(closedShift).multiplyScalar(closed);
    shadow.position.y = state().device.shadowY + closedShift.y * closed;
    // The camera comes closer as the device closes, keeping the turn and the zoom the user chose
    const next = zoomAt(factor);
    camera.position.sub(controls.target).multiplyScalar(next / zoom).add(controls.target);
    zoom = next;
  }

  const isSeeThrough = (part: BuiltComponentPart) =>
    state().xrayShell && Boolean(part.meta.isShell) && state().selectedId !== part.id;
  const isFaded = (part: BuiltComponentPart) => isSeeThrough(part) || (covered !== null && covered !== part);

  // The selected and the pointed part glow, and the x-ray makes the outer shell see-through
  function applyLooks() {
    if (!model) return;
    const { selectedId } = state();
    for (const part of model.parts) {
      const selected = selectedId === part.id;
      const hovered = hoveredId === part.id && !selected;
      const seeThrough = isFaded(part);
      for (const mesh of part.meshes) {
        const baseEmissive: number = mesh.userData.baseEmissive ?? 0;
        const baseIntensity: number = mesh.userData.baseEmissiveIntensity ?? 0;
        const baseOpacity: number = mesh.userData.baseOpacity ?? 1;
        const baseTransparent: boolean = mesh.userData.baseTransparent ?? false;
        for (const material of Array.isArray(mesh.material) ? mesh.material : [mesh.material]) {
          if (material instanceof THREE.MeshStandardMaterial) {
            if (selected || hovered) {
              const tint = selected ? HIGHLIGHT : HOVER;
              if (baseEmissive !== 0) {
                material.emissive.setHex(baseEmissive).lerp(tint, 0.22);
                material.emissiveIntensity = Math.max(selected ? 0.45 : 0.35, baseIntensity * 1.12);
              } else {
                material.emissive.copy(tint);
                material.emissiveIntensity = selected ? 0.34 : 0.22;
              }
            } else {
              material.emissive.setHex(baseEmissive);
              material.emissiveIntensity = baseIntensity;
            }
          }
          const transparent = seeThrough || baseTransparent;
          // Switching between solid and see-through needs the shader of the material to be built again
          if (material.transparent !== transparent) {
            material.transparent = transparent;
            material.needsUpdate = true;
          }
          material.opacity = seeThrough ? Math.min(baseOpacity, SEE_THROUGH) : baseOpacity;
          material.depthWrite = !transparent;
        }
        mesh.castShadow = !seeThrough;
      }
    }
  }

  function projectCallouts() {
    const { showLabels, lang, selectedId } = state();
    if (!model || !showLabels) {
      callouts.clear();
      return;
    }
    const { w, h } = size();
    model.root.updateMatrixWorld(true);
    const points: ProjectedAnchor[] = model.parts.map(part => {
      const seen = anchors.get(part.id);
      const offset = part.meta.calloutOffset;
      if (part === covered) new THREE.Box3().setFromObject(part.group).getCenter(world);
      else part.group.localToWorld(seen ? world.copy(seen) : world.set(offset.x, offset.y, offset.z));
      world.project(camera);
      return {
        id: part.id,
        index: part.meta.index,
        label: part.meta.shortName[lang],
        x: ((world.x + 1) * 0.5) * w,
        y: ((-world.y + 1) * 0.5) * h,
        // A part that is hidden behind others gets no number, unless it is the selected one
        visible: world.z >= -1 && world.z <= 1 && (seen !== null || part.id === selectedId),
      };
    });
    callouts.show(layoutCalloutLabels(points, w, h), selectedId);
  }

  function cover(part: BuiltComponentPart | null) {
    if (part === covered) return;
    covered = part;
    applyLooks();
    requestRender();
  }

  function findAnchors() {
    window.clearTimeout(anchorTimer);
    if (!model) return;
    camera.updateMatrixWorld();
    anchors = finder.find(model, camera, camera.aspect, isSeeThrough);
    lastAnchors = performance.now();
    const { selectedId } = state();
    cover(model.parts.find(part => part.id === selectedId && anchors.get(part.id) === null) ?? null);
    projectCallouts();
  }

  function requestRender() {
    if (busy) {
      dirty = true;
      return;
    }
    busy = true;
    requestAnimationFrame(() => {
      dirty = false;
      const now = performance.now();
      const dt = Math.min(0.08, Math.max(0.001, (now - lastTime) / 1000));
      lastTime = now;
      let more = false;

      if (Math.abs(currentExploded - targetExploded) > 0.002) {
        if (softwareGl) {
          currentExploded = targetExploded;
        } else {
          currentExploded = THREE.MathUtils.damp(currentExploded, targetExploded, 8.5, dt);
          more = Math.abs(currentExploded - targetExploded) > 0.002;
        }
        applyExplosion(currentExploded);
      }

      if (movingCamera) {
        const alpha = softwareGl ? 1 : 1 - Math.exp(-7.5 * dt);
        camera.position.lerp(goalPosition, alpha);
        controls.target.lerp(goalTarget, alpha);
        if (camera.position.distanceTo(goalPosition) < 0.025 && controls.target.distanceTo(goalTarget) < 0.025) {
          camera.position.copy(goalPosition);
          controls.target.copy(goalTarget);
          movingCamera = false;
        } else {
          more = true;
        }
      }

      const { device } = state();
      if (model?.behaviour?.update(dt, assembledShare(currentExploded, device.defaultExploded))) {
        applyLooks();
        more = true;
      }

      if (controls.update() && !softwareGl) more = true;
      renderer.render(scene, camera);
      projectCallouts();
      window.clearTimeout(anchorTimer);
      if (!softwareGl && now - lastAnchors > ANCHOR_PAUSE) findAnchors();
      if (!more) anchorTimer = window.setTimeout(findAnchors, 80);

      const done = () => {
        busy = false;
        if (dirty || more) requestRender();
      };
      if (softwareGl) afterDraw(renderer, () => false, done);
      else done();
    });
  }

  function loadDevice() {
    const { device, exploded } = state();
    if (model) {
      scene.remove(model.root);
      if (lines) model.root.remove(lines.group);
      lines?.dispose();
      model.dispose();
    }
    hoveredId = null;
    held = null;
    covered = null;
    tooltip.hidden = true;
    callouts.clear();
    model = buildHardwareModel(device, palette);
    scene.add(model.root);
    lines = createAssemblyLines(model);
    model.root.add(lines.group);
    anchors = new Map();
    closedShift.copy(centreOfParts(device.defaultExploded)).sub(centreOfParts(0));
    meshes = model.parts.flatMap(part => part.meshes);

    shadow.scale.set(device.shadowScale[0], device.shadowScale[1], 1);
    shadow.position.set(0, device.shadowY, 0);

    camera.position.set(...device.defaultCamera.position);
    controls.target.set(...device.defaultCamera.target);
    zoom = 1;
    currentExploded = exploded;
    targetExploded = exploded;
    applyExplosion(currentExploded);
    applyLooks();
    controls.update();
    movingCamera = false;
    if (!softwareGl) renderer.compile(scene, camera);
    findAnchors();
    requestRender();
  }

  // Moves the view a little towards the part and keeps the whole device in sight
  function focusComponent(id: string) {
    const part = model?.parts.find(p => p.id === id);
    if (!part) return;
    const { device } = state();
    part.group.updateMatrixWorld(true);
    part.group.localToWorld(world.set(0, 0, 0));
    const home = new THREE.Vector3(...device.defaultCamera.target);
    const homeDistance = new THREE.Vector3(...device.defaultCamera.position).distanceTo(home);
    goalTarget.copy(home).lerp(world, 0.38);
    const offset = camera.position.clone().sub(controls.target);
    offset.setLength(Math.max(offset.length() || homeDistance, homeDistance * 0.9 * zoom));
    goalPosition.copy(goalTarget).add(offset);
    movingCamera = true;
    requestRender();
  }

  function aim(event: MouseEvent): boolean {
    const rect = canvas.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) return false;
    pointer.set(((event.clientX - rect.left) / rect.width) * 2 - 1, -((event.clientY - rect.top) / rect.height) * 2 + 1);
    raycaster.setFromCamera(pointer, camera);
    return true;
  }

  const isFadedId = (id: unknown) => Boolean(model?.parts.some(part => part.id === id && isFaded(part)));

  // With the labels off the device works: what lies under the pointer may be pressed
  function controlAt(event: MouseEvent): Control | null {
    const behaviour = model?.behaviour;
    if (!behaviour || state().showLabels || !aim(event)) return null;
    const hits = raycaster.intersectObjects([...meshes, ...behaviour.targets], false);
    // A button on a see-through shell can still be pressed, and so can one that is seen through the shell
    const [first] = hits;
    const solid = hits.find(found => !isFadedId(found.object.userData.componentId));
    return (first ? behaviour.find(first) : null) ?? (solid ? behaviour.find(solid) : null);
  }

  // Something on the device changed
  function touched() {
    applyLooks();
    requestRender();
  }

  function letGo(done: boolean) {
    if (!held) return;
    const { control } = held;
    if (held.pull) controls.enabled = true;
    held = null;
    control.release(done);
    touched();
  }

  // The direction on the screen in which a dragged part is pushed. Seen head-on it has none, so up is used.
  function onScreen({ part, along }: Drag): THREE.Vector2 {
    const { w, h } = size();
    model?.root.updateMatrixWorld(true);
    const from = part.getWorldPosition(new THREE.Vector3());
    const to = from.clone().add(along).project(camera);
    from.project(camera);
    const direction = new THREE.Vector2((to.x - from.x) * w, (from.y - to.y) * h);
    return direction.length() < 20 ? direction.set(0, -1) : direction.normalize();
  }

  // Works the held part with the movement of the pointer
  function drag(event: PointerEvent) {
    const pull = held?.pull;
    const moved = held?.control.drag;
    if (!held || !pull || !moved) return;
    // A small shake of the hand still counts as a press
    if (!pull.turned && Math.hypot(event.clientX - held.x, event.clientY - held.y) <= 6) return;
    pull.turned = true;
    moved.move((event.clientX - pull.x) * pull.along.x + (event.clientY - pull.y) * pull.along.y);
    pull.x = event.clientX;
    pull.y = event.clientY;
    tooltip.hidden = true;
    touched();
  }

  function pick(event: PointerEvent): string | null {
    if (!aim(event)) return null;
    const ids = raycaster.intersectObjects(meshes, false)
      .map(hit => hit.object.userData.componentId as unknown)
      .filter(id => typeof id === 'string');
    // Through a see-through shell the click reaches the part behind it
    const solid = ids.find(id => !isFadedId(id));
    return solid ?? ids[0] ?? null;
  }

  function hover(id: string | null) {
    if (id === hoveredId) return;
    hoveredId = id;
    applyLooks();
    requestRender();
  }

  // A click selects a part, a drag only turns the device
  let downX = 0;
  let downY = 0;
  let lastHover = 0;
  function showTooltip(event: MouseEvent, text: string) {
    const rect = container.getBoundingClientRect();
    tooltip.hidden = false;
    tooltip.textContent = text;
    tooltip.style.transform = `translate(${Math.round(event.clientX - rect.left + 14)}px, ${Math.round(event.clientY - rect.top - 12)}px)`;
  }

  function point(event: PointerEvent) {
    const control = controlAt(event);
    if (control) {
      hover(null);
      canvas.style.cursor = 'pointer';
      showTooltip(event, control.label()[state().lang]);
      return;
    }
    const id = pick(event);
    hover(id);
    canvas.style.cursor = id ? 'pointer' : 'grab';
    const { device, lang, selectedId } = state();
    const part = device.components.find(c => c.id === id);
    if (part && id !== selectedId) showTooltip(event, `${part.index}. ${part.shortName[lang]}`);
    else tooltip.hidden = true;
  }

  canvas.addEventListener('pointerdown', event => {
    downX = event.clientX;
    downY = event.clientY;
    tooltip.hidden = true;
    letGo(false);
    const control = controlAt(event);
    if (!control) return;
    const { clientX: x, clientY: y } = event;
    held = { control, x, y, pull: control.drag ? { x, y, along: onScreen(control.drag), turned: false } : null };
    // The view stays still while a part is being dragged
    if (held.pull) controls.enabled = false;
    control.press();
    touched();
  });
  canvas.addEventListener('pointerup', event => {
    const still = Math.hypot(event.clientX - downX, event.clientY - downY) <= 6;
    if (held) {
      letGo(still && !held.pull?.turned);
      point(event);
    } else if (event.button === 0 && still) {
      events.select(pick(event));
    }
  });
  window.addEventListener('pointerup', () => letGo(false));
  window.addEventListener('pointercancel', () => letGo(false));
  // Keeps the middle button from starting the scrolling of the page while it drags a part
  canvas.addEventListener('mousedown', event => {
    if (held?.pull && event.button === 1) event.preventDefault();
  });
  canvas.addEventListener('pointermove', event => {
    if (held?.pull) {
      drag(event);
      return;
    }
    // A drag turns the view instead of pressing
    if (held && Math.hypot(event.clientX - held.x, event.clientY - held.y) > 6) letGo(false);
    const now = performance.now();
    if (now - lastHover < 50) return;
    lastHover = now;
    point(event);
  });
  // Over a wheel of the device the scrolling turns that wheel and does not zoom
  container.addEventListener('wheel', event => {
    const control = controlAt(event);
    if (!control?.wheel || event.deltaY === 0) return;
    event.preventDefault();
    event.stopPropagation();
    control.wheel(event.deltaY > 0 ? 1 : -1);
    touched();
  }, { capture: true, passive: false });
  canvas.addEventListener('pointerleave', () => {
    tooltip.hidden = true;
    canvas.style.cursor = 'grab';
    hover(null);
  });
  canvas.addEventListener('webglcontextlost', event => {
    event.preventDefault();
    events.contextLost(true);
  });
  canvas.addEventListener('webglcontextrestored', () => {
    events.contextLost(false);
    requestRender();
  });
  canvas.style.cursor = 'grab';

  // Lights that change on their own are redrawn about thirty times a second, apart from the moves of the view
  const calm = window.matchMedia('(prefers-reduced-motion: reduce)');
  let shone = 0;
  function shine(now: number) {
    requestAnimationFrame(shine);
    if (!model?.behaviour?.shimmer || calm.matches || now - shone < 32) return;
    model.behaviour.shimmer(Math.min(0.1, (now - shone) / 1000));
    shone = now;
    if (!busy) renderer.render(scene, camera);
  }
  if (!softwareGl) requestAnimationFrame(shine);

  controls.addEventListener('start', () => { movingCamera = false; });
  controls.addEventListener('change', requestRender);

  new ResizeObserver(() => {
    const { w, h } = size();
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h);
    projectCallouts();
    requestRender();
  }).observe(container);

  loadDevice();

  return {
    loadDevice,
    setExploded(value) {
      targetExploded = value;
      requestRender();
    },
    sync() {
      applyLooks();
      findAnchors();
      requestRender();
    },
    focusComponent,
    capturePreview(id) {
      const key = `${state().device.id}:${id}`;
      const cached = previews.get(key);
      if (cached) return cached;
      const part = model?.parts.find(p => p.id === id);
      const url = part ? capturer.capturePart(part) : null;
      if (url) previews.set(key, url);
      return url;
    },
    key(code, down, capsLock, numLock) {
      const behaviour = model?.behaviour;
      if (!behaviour?.key || state().showLabels || !behaviour.key(code, down, capsLock, numLock)) return false;
      touched();
      return true;
    },
    releaseAll() {
      letGo(false);
      model?.behaviour?.releaseAll?.();
      touched();
    },
    resetCamera() {
      const { device } = state();
      goalTarget.set(...device.defaultCamera.target);
      goalPosition.set(...device.defaultCamera.position).sub(goalTarget).multiplyScalar(zoom).add(goalTarget);
      movingCamera = true;
      requestRender();
    },
  };
}
