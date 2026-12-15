import * as THREE from '../scripts/three/build/three.module.js';
import { GLTFLoader } from '../scripts/three/addons/loaders/GLTFLoader.js';
import { OrbitControls } from '../scripts/three/addons/controls/OrbitControls.js';

export function disposeModel(object: any) {
  const geometries = new Set<any>();
  const materials = new Set<any>();
  const textures = new Set<any>();
  const bitmaps = new Set<any>();
  object.traverse((node: any) => {
    if (node.geometry) geometries.add(node.geometry);
    for (const material of Array.isArray(node.material) ? node.material : [node.material]) {
      if (!material) continue;
      materials.add(material);
      for (const value of Object.values<any>(material)) {
        if (value?.isTexture) textures.add(value);
      }
    }
  });
  geometries.forEach(geometry => geometry.dispose());
  materials.forEach(material => material.dispose());
  textures.forEach(texture => {
    if (texture.source?.data?.close) bitmaps.add(texture.source.data);
    texture.dispose();
  });
  bitmaps.forEach(bitmap => bitmap.close());
}

export function measureModel(object: any) {
  let triangles = 0;
  let meshes = 0;
  const materials = new Set();
  object.traverse((node: any) => {
    if (!node.isMesh) return;
    meshes += 1;
    triangles += (node.geometry.index?.count ?? node.geometry.attributes.position.count) / 3;
    (Array.isArray(node.material) ? node.material : [node.material]).forEach((material: any) => materials.add(material));
  });
  return { triangles, meshes, materials: materials.size };
}

export function createGlbViewer(root: HTMLElement, model: any) {
  const canvas = root.querySelector('canvas')!;
  const stage = root.querySelector('.blender-stage')!;
  const status = root.querySelector<HTMLElement>('[role="status"]')!;
  const events = new AbortController();
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: false });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.15;
  const scene = new THREE.Scene();
  scene.background = new THREE.Color('#151c2b');
  const camera = new THREE.PerspectiveCamera(38, 1, 0.01, 1000);
  const controls = new OrbitControls(camera, canvas);
  controls.enablePan = false;
  controls.enableDamping = false;
  controls.autoRotate = false;
  scene.add(new THREE.HemisphereLight(0xffffff, 0x646880, 2.6));
  const key = new THREE.DirectionalLight(0xffffff, 3.2);
  key.position.set(3, 5, 4);
  scene.add(key);
  const fill = new THREE.DirectionalLight(0xa8caff, 1.8);
  fill.position.set(-3, 2, -4);
  scene.add(fill);
  const loader = new GLTFLoader();
  const clock = new THREE.Clock();
  let current: any = null;
  let disposed = false;
  let requestId = 0;
  let visible = false;
  let frame = 0;
  let distance = 3;
  let wire = false;

  function draw() {
    if (!disposed && visible && !document.hidden) renderer.render(scene, camera);
  }

  function stop() {
    cancelAnimationFrame(frame);
    frame = 0;
    clock.stop();
  }

  function animate() {
    frame = 0;
    if (disposed || !visible || document.hidden || !controls.autoRotate) return;
    controls.update(Math.min(clock.getDelta(), 0.1));
    draw();
    frame = requestAnimationFrame(animate);
  }

  function updateLoop() {
    stop();
    draw();
    if (!disposed && visible && !document.hidden && controls.autoRotate) {
      clock.start();
      frame = requestAnimationFrame(animate);
    }
  }

  function resize() {
    const width = Math.max(stage.clientWidth, 1);
    const height = Math.max(stage.clientHeight, 1);
    renderer.setSize(width, height, false);
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
    draw();
  }

  function view() {
    camera.position.set(1.4, 1.05, 1.6).normalize().multiplyScalar(distance);
    controls.target.set(0, 0, 0);
    controls.update();
    draw();
  }

  function setWireframe() {
    current?.traverse((node: any) => {
      for (const material of Array.isArray(node.material) ? node.material : [node.material]) {
        if (material) material.wireframe = wire;
      }
    });
    draw();
  }

  async function load() {
    const token = ++requestId;
    if (current) {
      scene.remove(current);
      disposeModel(current);
      current = null;
    }
    status.hidden = false;
    status.textContent = `Зареждане: ${model.title}…`;
    stage.setAttribute('aria-busy', 'true');
    delete root.dataset.triangles;
    delete root.dataset.meshes;
    draw();
    try {
      const gltf = await loader.loadAsync(model.url);
      if (disposed || token !== requestId) {
        gltf.scenes.forEach(disposeModel);
        return;
      }
      const box = new THREE.Box3().setFromObject(gltf.scene);
      if (box.isEmpty()) throw new Error('Празен модел');
      const center = box.getCenter(new THREE.Vector3());
      const size = box.getSize(new THREE.Vector3());
      gltf.scene.position.sub(center);
      current = gltf.scene;
      scene.add(current);
      const radius = size.length() / 2;
      const halfFov = Math.min(camera.fov * Math.PI / 360, Math.atan(Math.tan(camera.fov * Math.PI / 360) * camera.aspect));
      distance = radius / Math.sin(halfFov) * 1.15;
      controls.minDistance = radius * 1.15;
      controls.maxDistance = distance * 5;
      camera.near = Math.max(radius / 100, 0.001);
      camera.far = distance * 20;
      camera.updateProjectionMatrix();
      const measured = measureModel(current);
      root.dataset.triangles = String(measured.triangles); // measured from the loaded model, kept for checks
      root.dataset.meshes = String(measured.meshes);
      setWireframe();
      view();
      status.hidden = true;
    } catch (error) {
      if (disposed || token !== requestId) return;
      status.hidden = false;
      status.textContent = 'Неуспешно зареждане. Опитай „Презареди“ или изтегли GLB файла.';
      console.error('GLB load:', error);
    } finally {
      if (!disposed && token === requestId) stage.setAttribute('aria-busy', 'false');
    }
  }

  root.addEventListener('click', (event: Event) => {
    const button = (event.target as Element).closest('button');
    if (!button) return;
    if (button.dataset.action === 'wire') {
      wire = !wire;
      button.setAttribute('aria-pressed', String(wire));
      setWireframe();
    } else if (button.dataset.action === 'rotate') {
      controls.autoRotate = !controls.autoRotate;
      button.setAttribute('aria-pressed', String(controls.autoRotate));
      updateLoop();
    } else if (button.dataset.action === 'retry') load();
  }, { signal: events.signal });

  canvas.addEventListener('keydown', (event: KeyboardEvent) => {
    if (!['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown', '+', '=', '-', 'Home'].includes(event.key)) return;
    event.preventDefault();
    if (event.key === 'Home') return view();
    const offset = camera.position.clone().sub(controls.target);
    const spherical = new THREE.Spherical().setFromVector3(offset);
    if (event.key === 'ArrowLeft') spherical.theta -= 0.12;
    if (event.key === 'ArrowRight') spherical.theta += 0.12;
    if (event.key === 'ArrowUp') spherical.phi -= 0.12;
    if (event.key === 'ArrowDown') spherical.phi += 0.12;
    if (['+', '='].includes(event.key)) spherical.radius *= 0.9;
    if (event.key === '-') spherical.radius *= 1.1;
    spherical.radius = THREE.MathUtils.clamp(spherical.radius, controls.minDistance, controls.maxDistance);
    spherical.makeSafe();
    camera.position.setFromSpherical(spherical).add(controls.target);
    controls.update();
    draw();
  }, { signal: events.signal });
  controls.addEventListener('change', draw);
  document.addEventListener('visibilitychange', updateLoop, { signal: events.signal });
  canvas.addEventListener('webglcontextlost', (event: Event) => {
    event.preventDefault();
    stop();
    status.hidden = false;
    status.textContent = 'Графичният контекст е прекъснат. Обнови страницата, за да възстановиш визуализатора.';
  }, { signal: events.signal });
  const observer = new IntersectionObserver(entries => {
    visible = entries[0].isIntersecting;
    updateLoop();
  });
  observer.observe(stage);
  const sizing = new ResizeObserver(resize);
  sizing.observe(stage);
  resize();
  view();
  load();

  return {
    dispose() {
      disposed = true;
      requestId += 1;
      stop();
      events.abort();
      observer.disconnect();
      sizing.disconnect();
      controls.removeEventListener('change', draw);
      controls.dispose();
      if (current) disposeModel(current);
      scene.clear();
      renderer.dispose();
      renderer.forceContextLoss();
    }
  };
}