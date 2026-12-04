// A viewer with three modes, for the three steps of the story:
//   dioramas  one finished diorama at a time, from its own package, with a camera that turns around it
//   cells     the globe of hexagonal cells with the outlines of the 196 zones
//   globe     the same globe, and the finished dioramas loaded onto it
// The cells, the loader of the packages, the lights and the mouse navigation of the globe are the files of the globe project
// (see scripts/make-globe-viewer-data.ts). Three.js r165 is the revision the packages were compiled with.

import { resolveMediaUrl } from '../utils/media.js';

const VENDOR_BASE = 'vendor/globe/';
const ASSET_BASE = 'blog/globe/runtime/';
const RADIUS = 260;
const SURFACE_RADIUS = RADIUS - 1.8 * (RADIUS / 205) * 0.82;
const OUTLINE_RADIUS = 260.38;
const ZONES = 10;
// The zone that is loaded first, the lightest package (1.6 MB).
const FIRST_ZONE = 7;

// mode: 'dioramas', 'cells' or 'globe'
export function globeViewerMarkup(mode: string) {
  const chip = (zone: any, label: string, pressed = false) => `<button type="button" class="gv-chip" data-zone="${zone}" aria-pressed="${pressed}">${label}</button>`;
  const zones = Array.from({ length: ZONES }, (_, index) => chip(index + 1, `Зона ${index + 1}`)).join('');
  const toggle = (layer: any, label: string, pressed: any) => `<button type="button" class="gv-chip gv-toggle" data-layer="${layer}" aria-pressed="${pressed}">${label}</button>`;
  const bars: Record<string, string> = {
    dioramas: zones,
    cells: `${toggle('grid', 'Мрежа', false)}${toggle('zones', 'Контури', true)}`,
    globe: zones
  };
  const labels: Record<string, string> = {
    dioramas: 'Диорама от пакета си',
    cells: '3D глобус от шестоъгълни клетки',
    globe: '3D глобус с диорамите на зоните'
  };
  return `<div class="gv" data-globe-viewer data-mode="${mode}">
              <div class="gv-stage">
                <canvas class="gv-canvas" tabindex="0" aria-label="${labels[mode]}"></canvas>
                ${mode === 'cells' ? `<div class="gv-overlay" role="group" aria-label="Слоеве">${toggle('grid', 'Мрежа', false)}${toggle('zones', 'Контури', true)}</div>` : ''}
                ${mode === 'globe' ? `<div class="gv-overlay" role="group" aria-label="Изглед">${chip(0, 'Глобус', true)}${toggle('zones', 'Контури', true)}</div>` : ''}
                <p class="gv-status" role="status" aria-live="polite" data-status>Зареждане, когато стигнеш до него.</p>
              </div>
              <div class="gv-bar" role="group" aria-label="Зони">${mode === 'cells' ? '' : bars[mode]}</div>
            </div>`;
}

const sphereDirection = (THREE: any, lat: any, lon: any) => {
  const p = THREE.MathUtils.degToRad(lat), l = THREE.MathUtils.degToRad(lon);
  return new THREE.Vector3(Math.cos(p) * Math.cos(l), Math.sin(p), -Math.cos(p) * Math.sin(l));
};

// Every hexagon is a fan of triangles from its centre to its boundary, each split once more and pushed onto the sphere.
function buildCells(THREE: any, data: any, include: any) {
  const positions: any[] = [];
  const colours: any[] = [];
  const a = new THREE.Vector3(), b = new THREE.Vector3(), c = new THREE.Vector3();
  const emit = (p: any, q: any, r: any, colour: any) => {
    a.copy(p); b.copy(q); c.copy(r);
    if (new THREE.Vector3().subVectors(b, a).cross(new THREE.Vector3().subVectors(c, a)).dot(a) < 0) [q, r] = [r, q];
    for (const point of [p, q, r]) {
      positions.push(point.x * SURFACE_RADIUS, point.y * SURFACE_RADIUS, point.z * SURFACE_RADIUS);
      colours.push(colour[0], colour[1], colour[2]);
    }
  };
  const split = (p: any, q: any, r: any, colour: any) => {
    const pq = p.clone().add(q).normalize(), qr = q.clone().add(r).normalize(), rp = r.clone().add(p).normalize();
    emit(p, pq, rp, colour); emit(pq, q, qr, colour); emit(rp, qr, r, colour); emit(pq, qr, rp, colour);
  };
  for (const cell of data.cells) {
    if (!include(cell[0])) continue;
    const centre = sphereDirection(THREE, cell[4], cell[5]);
    const boundary: any[] = [];
    for (let i = 6; i < cell.length; i += 2) boundary.push(sphereDirection(THREE, cell[i], cell[i + 1]));
    const colour = [cell[1] * 0.78, cell[2] * 0.78, cell[3] * 0.78];
    boundary.forEach((point, index) => split(centre, point, boundary[(index + 1) % boundary.length], colour));
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geometry.setAttribute('color', new THREE.Float32BufferAttribute(colours, 3));
  geometry.computeVertexNormals();
  geometry.computeBoundingSphere();
  return new THREE.Mesh(geometry, new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.98, metalness: 0, transparent: true, opacity: 0.88, side: THREE.DoubleSide }));
}

// Edges of the cells. With onlyBorders the edge is kept only when it belongs to one cell of the group, which is the outline of a zone.
function buildEdges(THREE: any, data: any, group: any, onlyBorders: any, radius: any) {
  const key = (p: any, q: any) => { const x = `${p[0]},${p[1]}`, y = `${q[0]},${q[1]}`; return x < y ? `${x}|${y}` : `${y}|${x}`; };
  const edges = new Map();
  for (const cell of data.cells) {
    const zone = group(cell[0]);
    if (zone === null) continue;
    const points: any[] = [];
    for (let i = 6; i < cell.length; i += 2) points.push([cell[i], cell[i + 1]]);
    points.forEach((point, index) => {
      const next = points[(index + 1) % points.length];
      const id = `${onlyBorders ? zone : ''}#${key(point, next)}`;
      const found = edges.get(id);
      if (found) found.count++; else edges.set(id, { a: point, b: next, count: 1 });
    });
  }
  const positions = [];
  for (const edge of edges.values()) {
    if (onlyBorders && edge.count !== 1) continue;
    const p = sphereDirection(THREE, edge.a[0], edge.a[1]).multiplyScalar(radius);
    const q = sphereDirection(THREE, edge.b[0], edge.b[1]).multiplyScalar(radius);
    positions.push(p.x, p.y, p.z, q.x, q.y, q.z);
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  return geometry;
}

const megabytes = (bytes: number) => `${(bytes / 1e6).toFixed(1).replace('.', ',')} MB`;

// Starts the viewers of the page. Returns a function that stops them and frees the memory of the graphics.
export function initGlobeViewers(root: ParentNode = document) {
  const stops: any[] = [];
  for (const element of root.querySelectorAll<HTMLElement>('[data-globe-viewer]')) {
    let started: any = null;
    const observer = new IntersectionObserver(entries => {
      if (!entries.some(entry => entry.isIntersecting) || started) return;
      observer.disconnect();
      started = startViewer(element);
    }, { rootMargin: '300px 0px' });
    observer.observe(element);
    stops.push(() => { observer.disconnect(); started?.then((stop: any) => stop?.()); });
  }
  return () => stops.forEach(stop => stop());
}

async function startViewer(element: HTMLElement) {
  const mode = element.dataset.mode;
  const status = element.querySelector<HTMLElement>('[data-status]')!;
  const canvas = element.querySelector('canvas')!;
  const stage = element.querySelector('.gv-stage')!;
  const say = (text: string) => { status.textContent = text; status.hidden = !text; };
  say('Зареждане...');
  let THREE, loader: any, data: any;
  try {
    [THREE, loader, data] = await Promise.all([
      import(`../${VENDOR_BASE}three/three.module.js`),
      import(`../${VENDOR_BASE}scripts/runtime/globe-zone-loader.js`),
      fetch(resolveMediaUrl(`${ASSET_BASE}cells.json`)).then(response => { if (!response.ok) throw new Error(`cells.json: ${response.status}`); return response.json(); })
    ]);
  } catch (error: any) {
    say(`Viewer-ът не е достъпен (${error.message}).`);
    console.error('Globe viewer:', error);
    return null;
  }

  const hasGlobe = mode !== 'dioramas';
  const scene = new THREE.Scene();
  const dioramaMode = mode === 'dioramas';
  scene.background = new THREE.Color(0x151c2b);
  scene.fog = dioramaMode ? null : new THREE.FogExp2(0x151c2b, 0.0008);
  const camera = new THREE.PerspectiveCamera(44, 1, 0.1, 2200);
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.25));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.06;
  scene.add(new THREE.HemisphereLight(0xdff7ff, 0x45515a, dioramaMode ? 2.1 : 1.48));
  const sun = new THREE.DirectionalLight(0xffefd5, dioramaMode ? 3.6 : 2.9); sun.position.set(-320, 420, 250); scene.add(sun);
  const fill = new THREE.DirectionalLight(0x79c7ef, dioramaMode ? 1.25 : 0.85); fill.position.set(260, 120, -300); scene.add(fill);
  scene.add(new THREE.AmbientLight(0x8095a0, dioramaMode ? 0.65 : 0.28));

  // The globe: a deep core, a thin atmosphere and the cells. In the mode with the dioramas the cells are one mesh for the unfinished
  // zones and one for each finished zone, so a zone can be hidden when its diorama is shown.
  const realizedOf = new Map(Object.entries(data.realized).map(([zone, number]) => [Number(zone), number]));
  const zoneCells = new Map();
  const cellMeshes = [];
  let grid = null;
  let outlines = null;
  if (hasGlobe) {
    scene.add(new THREE.Mesh(new THREE.SphereGeometry(194, 64, 40), new THREE.MeshStandardMaterial({ color: 0x0b2631, roughness: 0.97, metalness: 0 })));
    scene.add(new THREE.Mesh(new THREE.SphereGeometry(RADIUS + 4.2, 64, 40), new THREE.MeshBasicMaterial({ color: 0x6fcceb, transparent: true, opacity: 0.055, side: THREE.BackSide, depthWrite: false, blending: THREE.AdditiveBlending })));
    if (mode === 'cells') {
      cellMeshes.push(buildCells(THREE, data, () => true));
    } else {
      cellMeshes.push(buildCells(THREE, data, (zone: any) => !realizedOf.has(zone)));
      for (const [zone, number] of realizedOf) {
        const mesh = buildCells(THREE, data, (index: number) => index === zone);
        zoneCells.set(number, mesh);
        cellMeshes.push(mesh);
      }
    }
    cellMeshes.forEach(mesh => scene.add(mesh));
    if (mode === 'cells') {
      grid = new THREE.LineSegments(buildEdges(THREE, data, () => '', false, OUTLINE_RADIUS), new THREE.LineBasicMaterial({ color: 0xcfeaf2, transparent: true, opacity: 0.16, depthWrite: false }));
      grid.visible = false;
      scene.add(grid);
    }
    outlines = new THREE.Group();
    outlines.add(new THREE.LineSegments(buildEdges(THREE, data, (zone: any) => zone, true, OUTLINE_RADIUS), new THREE.LineBasicMaterial({ color: 0x77b9c8, transparent: true, opacity: 0.32, depthWrite: false })));
    outlines.add(new THREE.LineSegments(buildEdges(THREE, data, (zone: any) => (realizedOf.has(zone) ? zone : null), true, OUTLINE_RADIUS + 0.2), new THREE.LineBasicMaterial({ color: 0xffd479, transparent: true, opacity: 0.9, depthWrite: false })));
    scene.add(outlines);
  }

  // Poses of the camera: the overview of the globe and a view of one zone.
  const average = new THREE.Vector3();
  for (const item of data.focus) average.add(new THREE.Vector3().fromArray(item.center).normalize());
  average.normalize();
  const northOf = (direction: any) => {
    const up = new THREE.Vector3(0, 1, 0).addScaledVector(direction, -direction.y);
    return up.lengthSq() < 0.04 ? new THREE.Vector3(0, 0, -1).addScaledVector(direction, direction.z).normalize() : up.normalize();
  };
  const frameOf = (upAxis: any) => {
    const up = upAxis.clone().normalize();
    const north = northOf(up);
    const east = new THREE.Vector3().crossVectors(north, up).normalize();
    const south = new THREE.Vector3().crossVectors(up, east).normalize();
    return { east, up, south };
  };
  const overview = {
    position: average.clone().multiplyScalar(610).add(new THREE.Vector3(55, 20, 40)),
    target: new THREE.Vector3(),
    up: new THREE.Vector3(0, 1, 0),
    minDistance: 285,
    maxDistance: 980,
    minPhi: 0.08,
    maxPhi: Math.PI - 0.08
  };
  const poseOfZone = (number: any) => {
    const item = data.focus[number - 1];
    const centre = new THREE.Vector3().fromArray(item.center);
    const direction = centre.clone().normalize();
    const north = northOf(direction);
    const side = new THREE.Vector3().crossVectors(north, direction).normalize();
    const position = centre.clone().addScaledVector(direction, item.radius * 1.9).addScaledVector(side, item.radius * 0.6).addScaledVector(north, -item.radius * 0.45);
    return {
      position,
      target: centre,
      up: direction,
      minDistance: hasGlobe ? 4 : 8,
      maxDistance: hasGlobe ? 980 : 700,
      minPhi: 0.1,
      maxPhi: Math.PI * 0.46
    };
  };

  // Turntable orbit state around the current target and its local vertical axis (up).
  // Keeps the diorama horizon level (no 3D trackball roll/twist) and makes left/right rotation 100% symmetric.
  const getRotateSpeed = () => (mode === 'dioramas' ? 0.55 : (activeZone === 0 ? 0.20 : 0.25));
  const initialPose = mode === 'cells' ? overview : poseOfZone(FIRST_ZONE);
  const orbit = {
    target: initialPose.target.clone(),
    up: initialPose.up.clone(),
    minDistance: initialPose.minDistance,
    maxDistance: initialPose.maxDistance,
    minPhi: initialPose.minPhi,
    maxPhi: initialPose.maxPhi,
    radius: 100,
    phi: 0.4,
    theta: 0
  };
  const syncOrbitFromCamera = () => {
    const offset = camera.position.clone().sub(orbit.target);
    const { east, up, south } = frameOf(orbit.up);
    const s = new THREE.Spherical().setFromCartesianCoords(offset.dot(east), offset.dot(up), offset.dot(south));
    orbit.radius = THREE.MathUtils.clamp(s.radius || orbit.minDistance, orbit.minDistance, orbit.maxDistance);
    orbit.phi = THREE.MathUtils.clamp(s.phi, orbit.minPhi, orbit.maxPhi);
    orbit.theta = s.theta;
  };
  const applyOrbitToCamera = () => {
    const { east, up, south } = frameOf(orbit.up);
    const local = new THREE.Vector3().setFromSpherical(new THREE.Spherical(orbit.radius, orbit.phi, orbit.theta));
    camera.position.copy(orbit.target)
      .addScaledVector(east, local.x)
      .addScaledVector(up, local.y)
      .addScaledVector(south, local.z);
    camera.up.copy(up);
    camera.lookAt(orbit.target);
  };
  const applyPoseImmediate = (pose: any) => {
    orbit.target.copy(pose.target);
    orbit.up.copy(pose.up);
    orbit.minDistance = pose.minDistance;
    orbit.maxDistance = pose.maxDistance;
    orbit.minPhi = pose.minPhi;
    orbit.maxPhi = pose.maxPhi;
    camera.position.copy(pose.position);
    camera.up.copy(pose.up);
    camera.lookAt(pose.target);
    syncOrbitFromCamera();
    applyOrbitToCamera();
  };
  applyPoseImmediate(initialPose);

  let flight: any = null;
  const flyTo = (pose: any, immediate = false) => {
    if (immediate) {
      flight = null;
      applyPoseImmediate(pose);
      return;
    }
    const fromTarget = flight ? flight.currentTarget.clone() : orbit.target.clone();
    orbit.target.copy(pose.target);
    orbit.up.copy(pose.up);
    orbit.minDistance = pose.minDistance;
    orbit.maxDistance = pose.maxDistance;
    orbit.minPhi = pose.minPhi;
    orbit.maxPhi = pose.maxPhi;
    flight = {
      start: performance.now(),
      duration: 900,
      from: { position: camera.position.clone(), target: fromTarget, up: camera.up.clone() },
      currentTarget: fromTarget.clone(),
      to: pose
    };
  };
  const stepFlight = (now: any) => {
    if (!flight) return;
    const k = Math.min(1, (now - flight.start) / flight.duration);
    const e = k * k * (3 - 2 * k);
    camera.position.lerpVectors(flight.from.position, flight.to.position, e);
    flight.currentTarget.lerpVectors(flight.from.target, flight.to.target, e);
    camera.up.lerpVectors(flight.from.up, flight.to.up, e).normalize();
    camera.lookAt(flight.currentTarget);
    if (k === 1) {
      flight = null;
      syncOrbitFromCamera();
      applyOrbitToCamera();
    }
  };
  const cancelFlightForUser = () => {
    if (!flight) return;
    flight = null;
    syncOrbitFromCamera();
    applyOrbitToCamera();
  };

  // Pointer, wheel and keyboard navigation on the canvas.
  const pointers = new Map();
  let pinchDistance = 0;
  const onPointerDown = (event: PointerEvent) => {
    if (event.pointerType === 'mouse' && event.button !== 0 && event.button !== 1 && event.button !== 2) return;
    event.preventDefault();
    cancelFlightForUser();
    canvas.focus?.({ preventScroll: true });
    try { canvas.setPointerCapture(event.pointerId); } catch {}
    pointers.set(event.pointerId, { x: event.clientX, y: event.clientY, button: event.button });
    if (pointers.size === 2) {
      const [a, b] = [...pointers.values()];
      pinchDistance = Math.hypot(a.x - b.x, a.y - b.y);
    }
  };
  const onPointerMove = (event: PointerEvent) => {
    const prev = pointers.get(event.pointerId);
    if (!prev) return;
    event.preventDefault();
    const dx = event.clientX - prev.x;
    const dy = event.clientY - prev.y;
    prev.x = event.clientX;
    prev.y = event.clientY;
    if (pointers.size >= 2) {
      const [a, b] = [...pointers.values()];
      const dist = Math.hypot(a.x - b.x, a.y - b.y);
      if (pinchDistance > 0 && dist > 0) {
        orbit.radius = THREE.MathUtils.clamp(orbit.radius * (pinchDistance / dist), orbit.minDistance, orbit.maxDistance);
        applyOrbitToCamera();
      }
      pinchDistance = dist;
      return;
    }
    if (prev.button === 1) {
      orbit.radius = THREE.MathUtils.clamp(orbit.radius * Math.exp(dy * 0.005), orbit.minDistance, orbit.maxDistance);
      applyOrbitToCamera();
      return;
    }
    const scale = (2 * Math.PI / Math.max(canvas.clientHeight || stage.clientHeight || 360, 1)) * getRotateSpeed();
    orbit.theta -= dx * scale;
    orbit.phi = THREE.MathUtils.clamp(orbit.phi - dy * scale, orbit.minPhi, orbit.maxPhi);
    applyOrbitToCamera();
  };
  const onPointerUp = (event: PointerEvent) => {
    if (!pointers.has(event.pointerId)) return;
    pointers.delete(event.pointerId);
    try { if (canvas.hasPointerCapture(event.pointerId)) canvas.releasePointerCapture(event.pointerId); } catch {}
    if (pointers.size < 2) pinchDistance = 0;
  };
  const onWheel = (event: any) => {
    event.preventDefault();
    cancelFlightForUser();
    const delta = event.deltaMode === 1 ? event.deltaY * 16 : (event.deltaMode === 2 ? event.deltaY * 100 : event.deltaY);
    orbit.radius = THREE.MathUtils.clamp(orbit.radius * Math.exp(delta * 0.0011), orbit.minDistance, orbit.maxDistance);
    applyOrbitToCamera();
  };
  const onKeyDown = (event: KeyboardEvent) => {
    if (!['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown', '+', '=', '-', 'Home'].includes(event.key)) return;
    event.preventDefault();
    cancelFlightForUser();
    const keyStep = hasGlobe ? 0.045 : 0.09;
    if (event.key === 'Home') { applyPoseImmediate(activeZone > 0 ? poseOfZone(activeZone) : overview); return; }
    if (event.key === 'ArrowLeft') orbit.theta += keyStep;
    if (event.key === 'ArrowRight') orbit.theta -= keyStep;
    if (event.key === 'ArrowUp') orbit.phi = THREE.MathUtils.clamp(orbit.phi - keyStep, orbit.minPhi, orbit.maxPhi);
    if (event.key === 'ArrowDown') orbit.phi = THREE.MathUtils.clamp(orbit.phi + keyStep, orbit.minPhi, orbit.maxPhi);
    if (event.key === '+' || event.key === '=') orbit.radius = THREE.MathUtils.clamp(orbit.radius * 0.9, orbit.minDistance, orbit.maxDistance);
    if (event.key === '-') orbit.radius = THREE.MathUtils.clamp(orbit.radius * 1.1, orbit.minDistance, orbit.maxDistance);
    applyOrbitToCamera();
  };
  const onContextMenu = (event: Event) => event.preventDefault();
  canvas.addEventListener('pointerdown', onPointerDown);
  canvas.addEventListener('pointermove', onPointerMove);
  canvas.addEventListener('pointerup', onPointerUp);
  canvas.addEventListener('pointercancel', onPointerUp);
  canvas.addEventListener('wheel', onWheel, { passive: false });
  canvas.addEventListener('keydown', onKeyDown);
  canvas.addEventListener('contextmenu', onContextMenu);

  const loaded = new Map();
  let activeZone = mode === 'cells' ? 0 : FIRST_ZONE;

  // Loading the compiled dioramas. A package is loaded once, a second click only flies to the zone.
  const timeUniforms: any[] = [];
  const buttons = [...element.querySelectorAll<HTMLElement>('[data-zone]')];
  const mark = (number: any) => buttons.forEach(button => button.setAttribute('aria-pressed', String(Number(button.dataset.zone) === number)));
  let busy = false;
  async function showZone(number: any, immediate = false) {
    if (number === 0) { activeZone = 0; mark(0); flyTo(overview, immediate); return; }
    if (busy) return;
    activeZone = number;
    mark(number);
    if (!loaded.has(number)) {
      busy = true;
      const item = data.focus[number - 1];
      say(`Зареждане на зона ${number} (${megabytes(item.bytes)})...`);
      const started = performance.now();
      try {
        const zone = await loader.loadCompiledGlobeZone(item.id, resolveMediaUrl(ASSET_BASE));
        // The authored light columns of the first zone are removed, as in the project.
        if (item.id === 'TZ-001') {
          const doomed: any[] = [];
          zone.root.traverse((object: any) => { if ((object.name || '').toLowerCase().includes('godray')) doomed.push(object); });
          doomed.forEach(object => { object.visible = false; object.removeFromParent?.(); });
        }
        scene.add(zone.root);
        zone.root.traverse((object: any) => { for (const material of Array.isArray(object.material) ? object.material : [object.material]) if (material?.uniforms?.uTime && !timeUniforms.includes(material.uniforms.uTime)) timeUniforms.push(material.uniforms.uTime); });
        loaded.set(number, zone);
        say(`Зона ${number} е заредена за ${((performance.now() - started) / 1000).toFixed(1).replace('.', ',')} s.`);
        setTimeout(() => { if (!busy) say(''); }, 2500);
      } catch (error: any) {
        say(`Зона ${number} не се зареди (${error.message}).`);
        console.error('Globe viewer:', error);
        mark(mode === 'globe' ? 0 : -1);
        busy = false;
        return;
      }
      busy = false;
    }
    // One diorama at a time in the first mode. On the globe the cells of a finished zone give way to its diorama.
    for (const [other, zone] of loaded) zone.root.visible = mode === 'globe' || other === number;
    if (mode === 'globe') zoneCells.get(number).visible = false;
    flyTo(poseOfZone(number), immediate);
  }
  for (const button of buttons.filter(item => item.dataset.zone !== undefined)) {
    button.addEventListener('click', (event: Event) => {
      event.preventDefault();
      event.stopPropagation();
      showZone(Number(button.dataset.zone));
    });
  }
  const layers: Record<string, any> = { grid, zones: outlines };
  for (const toggle of element.querySelectorAll<HTMLElement>('[data-layer]')) {
    toggle.addEventListener('click', (event: Event) => {
      event.preventDefault();
      event.stopPropagation();
      const layer = layers[toggle.dataset.layer!];
      layer.visible = !layer.visible;
      toggle.setAttribute('aria-pressed', String(layer.visible));
    });
  }

  // The size follows the box, the drawing runs only while the viewer is on the screen.
  const resize = () => {
    const width = stage.clientWidth, height = stage.clientHeight;
    if (!width || !height) return;
    renderer.setSize(width, height, false);
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
  };
  const resizer = new ResizeObserver(resize);
  resizer.observe(stage);
  resize();
  let onScreen = true;
  const watcher = new IntersectionObserver(entries => { onScreen = entries.some(entry => entry.isIntersecting); });
  watcher.observe(element);
  const clock = new THREE.Clock();
  let frame = 0;
  let last = 0;
  let drawn = 0;
  const animate = (now: any) => {
    frame = requestAnimationFrame(animate);
    if (!onScreen || document.hidden) { last = 0; return; }
    const t = clock.getElapsedTime();
    const dt = last ? t - last : 0;
    last = t;
    stepFlight(now);
    for (const uniform of timeUniforms) uniform.value = t;
    for (const zone of loaded.values()) if (zone.root.visible) zone.exact.updateNative(dt, t);
    renderer.render(scene, camera);
    // Numbers for the checks of the page: what was drawn in the last frame.
    if (++drawn % 20 === 0) { canvas.dataset.triangles = String(renderer.info.render.triangles); canvas.dataset.calls = String(renderer.info.render.calls); canvas.dataset.camera = camera.position.toArray().map((value: any) => Math.round(value * 10) / 10).join(','); }
  };
  frame = requestAnimationFrame(animate);
  say('');
  canvas.dataset.ready = 'true';
  element.dataset.ready = 'true';
  // The modes with diorama start with the lightest one, so there is something to see.
  if (mode !== 'cells') showZone(FIRST_ZONE, true);

  return () => {
    cancelAnimationFrame(frame);
    resizer.disconnect();
    watcher.disconnect();
    canvas.removeEventListener('pointerdown', onPointerDown);
    canvas.removeEventListener('pointermove', onPointerMove);
    canvas.removeEventListener('pointerup', onPointerUp);
    canvas.removeEventListener('pointercancel', onPointerUp);
    canvas.removeEventListener('wheel', onWheel);
    canvas.removeEventListener('keydown', onKeyDown);
    canvas.removeEventListener('contextmenu', onContextMenu);
    scene.traverse((object: any) => {
      object.geometry?.dispose?.();
      for (const material of Array.isArray(object.material) ? object.material : [object.material]) {
        if (!material) continue;
        for (const value of Object.values<any>(material)) if (value?.isTexture) value.dispose();
        material.dispose?.();
      }
    });
    renderer.dispose();
    renderer.forceContextLoss?.();
  };
}
