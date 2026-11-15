// A viewer with three modes, for the three steps of the story:
//   dioramas  one finished diorama at a time, from its own package, with a camera that turns around it
//   cells     the globe of hexagonal cells with the outlines of the 196 zones
//   globe     the same globe, and the finished dioramas loaded onto it
// The cells, the loader of the packages, the lights and the mouse navigation of the globe are the files of the globe project
// (see scripts/make-globe-viewer-data.mjs). Three.js r165 is the revision the packages were compiled with.

const BASE = 'materials/globe/runtime/';
const RADIUS = 260;
const SURFACE_RADIUS = RADIUS - 1.8 * (RADIUS / 205) * 0.82;
const OUTLINE_RADIUS = 260.38;
const ZONES = 10;
// The zone that is loaded first, the lightest package (1.6 MB).
const FIRST_ZONE = 7;

// mode: 'dioramas', 'cells' or 'globe'
export function globeViewerMarkup(mode) {
  const chip = (zone, label, pressed = false) => `<button type="button" class="gv-chip" data-zone="${zone}" aria-pressed="${pressed}">${label}</button>`;
  const zones = Array.from({ length: ZONES }, (_, index) => chip(index + 1, `Зона ${index + 1}`)).join('');
  const toggle = (layer, label, pressed) => `<button type="button" class="gv-chip gv-toggle" data-layer="${layer}" aria-pressed="${pressed}">${label}</button>`;
  const bars = {
    dioramas: zones,
    cells: `${toggle('grid', 'Мрежа', false)}${toggle('zones', 'Контури', true)}`,
    globe: `${chip(0, 'Глобус', true)}${zones}<span class="gv-gap"></span>${toggle('zones', 'Контури', true)}`
  };
  const labels = {
    dioramas: 'Диорама от пакета си',
    cells: '3D глобус от шестоъгълни клетки',
    globe: '3D глобус с диорамите на зоните'
  };
  return `<div class="gv" data-globe-viewer data-mode="${mode}">
              <div class="gv-stage">
                <canvas class="gv-canvas" tabindex="0" aria-label="${labels[mode]}"></canvas>
                <p class="gv-status" role="status" aria-live="polite" data-status>Зареждане, когато стигнеш до него.</p>
              </div>
              <div class="gv-bar" role="group" aria-label="Зони и слоеве">${bars[mode]}</div>
            </div>`;
}

const sphereDirection = (THREE, lat, lon) => {
  const p = THREE.MathUtils.degToRad(lat), l = THREE.MathUtils.degToRad(lon);
  return new THREE.Vector3(Math.cos(p) * Math.cos(l), Math.sin(p), -Math.cos(p) * Math.sin(l));
};

// Every hexagon is a fan of triangles from its centre to its boundary, each split once more and pushed onto the sphere.
function buildCells(THREE, data, include) {
  const positions = [];
  const colours = [];
  const a = new THREE.Vector3(), b = new THREE.Vector3(), c = new THREE.Vector3();
  const emit = (p, q, r, colour) => {
    a.copy(p); b.copy(q); c.copy(r);
    if (new THREE.Vector3().subVectors(b, a).cross(new THREE.Vector3().subVectors(c, a)).dot(a) < 0) [q, r] = [r, q];
    for (const point of [p, q, r]) {
      positions.push(point.x * SURFACE_RADIUS, point.y * SURFACE_RADIUS, point.z * SURFACE_RADIUS);
      colours.push(colour[0], colour[1], colour[2]);
    }
  };
  const split = (p, q, r, colour) => {
    const pq = p.clone().add(q).normalize(), qr = q.clone().add(r).normalize(), rp = r.clone().add(p).normalize();
    emit(p, pq, rp, colour); emit(pq, q, qr, colour); emit(rp, qr, r, colour); emit(pq, qr, rp, colour);
  };
  for (const cell of data.cells) {
    if (!include(cell[0])) continue;
    const centre = sphereDirection(THREE, cell[4], cell[5]);
    const boundary = [];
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
function buildEdges(THREE, data, group, onlyBorders, radius) {
  const key = (p, q) => { const x = `${p[0]},${p[1]}`, y = `${q[0]},${q[1]}`; return x < y ? `${x}|${y}` : `${y}|${x}`; };
  const edges = new Map();
  for (const cell of data.cells) {
    const zone = group(cell[0]);
    if (zone === null) continue;
    const points = [];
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

const megabytes = bytes => `${(bytes / 1e6).toFixed(1).replace('.', ',')} MB`;

// Starts the viewers of the page. Returns a function that stops them and frees the memory of the graphics.
export function initGlobeViewers(root = document) {
  const stops = [];
  for (const element of root.querySelectorAll('[data-globe-viewer]')) {
    let started = null;
    const observer = new IntersectionObserver(entries => {
      if (!entries.some(entry => entry.isIntersecting) || started) return;
      observer.disconnect();
      started = startViewer(element);
    }, { rootMargin: '300px 0px' });
    observer.observe(element);
    stops.push(() => { observer.disconnect(); started?.then(stop => stop?.()); });
  }
  return () => stops.forEach(stop => stop());
}

async function startViewer(element) {
  const mode = element.dataset.mode;
  const status = element.querySelector('[data-status]');
  const canvas = element.querySelector('canvas');
  const stage = element.querySelector('.gv-stage');
  const say = text => { status.textContent = text; status.hidden = !text; };
  say('Зареждане...');
  let THREE, TrackballControls, installFocusNavigation, loader, data;
  try {
    [THREE, { TrackballControls }, { installFocusNavigation }, loader, data] = await Promise.all([
      import(`../${BASE}three/three.module.js`),
      import(`../${BASE}three/TrackballControls.js`),
      import(`../${BASE}scripts/focus-navigation.js`),
      import(`../${BASE}scripts/runtime/globe-zone-loader.js`),
      fetch(`${BASE}cells.json`).then(response => { if (!response.ok) throw new Error(`cells.json: ${response.status}`); return response.json(); })
    ]);
  } catch (error) {
    say(`Viewer-ът не е достъпен (${error.message}).`);
    console.error('Globe viewer:', error);
    return null;
  }

  const hasGlobe = mode !== 'dioramas';
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x061016);
  scene.fog = new THREE.FogExp2(0x061016, 0.0008);
  const camera = new THREE.PerspectiveCamera(44, 1, 0.1, 2200);
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.25));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.06;
  scene.add(new THREE.HemisphereLight(0xdff7ff, 0x17222b, 1.48));
  const sun = new THREE.DirectionalLight(0xffefd5, 2.9); sun.position.set(-320, 420, 250); scene.add(sun);
  const fill = new THREE.DirectionalLight(0x79c7ef, 0.85); fill.position.set(260, 120, -300); scene.add(fill);
  scene.add(new THREE.AmbientLight(0x516b78, 0.28));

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
      cellMeshes.push(buildCells(THREE, data, zone => !realizedOf.has(zone)));
      for (const [zone, number] of realizedOf) {
        const mesh = buildCells(THREE, data, index => index === zone);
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
    outlines.add(new THREE.LineSegments(buildEdges(THREE, data, zone => zone, true, OUTLINE_RADIUS), new THREE.LineBasicMaterial({ color: 0x77b9c8, transparent: true, opacity: 0.32, depthWrite: false })));
    outlines.add(new THREE.LineSegments(buildEdges(THREE, data, zone => (realizedOf.has(zone) ? zone : null), true, OUTLINE_RADIUS + 0.2), new THREE.LineBasicMaterial({ color: 0xffd479, transparent: true, opacity: 0.9, depthWrite: false })));
    scene.add(outlines);
  }

  // The controls. On the globe they are the controls of the project: the left button turns the globe, the middle button tilts,
  // the right button orbits around the point in the centre of the view, the wheel zooms. A single diorama is turned around its centre.
  const controls = new TrackballControls(camera, canvas);
  controls.staticMoving = true;
  controls.rotateSpeed = 0.52;
  controls.zoomSpeed = 0.72;
  controls.panSpeed = 0.35;
  controls.noPan = hasGlobe;
  controls.minDistance = hasGlobe ? 285 : 8;
  controls.maxDistance = hasGlobe ? 980 : 700;
  const loaded = new Map();
  let navigation = null;
  if (hasGlobe) {
    navigation = installFocusNavigation(camera, controls, canvas, () => [...cellMeshes.filter(mesh => mesh.visible), ...Array.from(loaded.values(), zone => zone.root)]);
  }

  // Poses of the camera: the overview of the globe and a view of one zone.
  const average = new THREE.Vector3();
  for (const item of data.focus) average.add(new THREE.Vector3().fromArray(item.center).normalize());
  average.normalize();
  const northOf = direction => {
    const up = new THREE.Vector3(0, 1, 0).addScaledVector(direction, -direction.y);
    return up.lengthSq() < 0.04 ? new THREE.Vector3(1, 0, 0).addScaledVector(direction, -direction.x).normalize() : up.normalize();
  };
  const overview = { position: average.clone().multiplyScalar(610).add(new THREE.Vector3(55, 20, 40)), target: new THREE.Vector3(), up: new THREE.Vector3(0, 1, 0), minDistance: 285 };
  const poseOfZone = number => {
    const item = data.focus[number - 1];
    const centre = new THREE.Vector3().fromArray(item.center);
    const direction = centre.clone().normalize();
    const up = northOf(direction);
    const side = new THREE.Vector3().crossVectors(up, direction).normalize();
    const position = centre.clone().addScaledVector(direction, item.radius * 1.9).addScaledVector(side, item.radius * 0.6).addScaledVector(up, -item.radius * 0.45);
    return { position, target: centre, up, minDistance: hasGlobe ? 0.5 : 8 };
  };
  camera.position.copy(overview.position);
  camera.up.copy(overview.up);
  camera.lookAt(overview.target);
  controls.target.copy(overview.target);

  let flight = null;
  const flyTo = pose => {
    controls.minDistance = pose.minDistance;
    flight = { start: performance.now(), duration: 1000, from: { position: camera.position.clone(), target: controls.target.clone(), up: camera.up.clone() }, to: pose };
  };
  const stepFlight = now => {
    if (!flight) return;
    const k = Math.min(1, (now - flight.start) / flight.duration);
    const e = k * k * (3 - 2 * k);
    camera.position.lerpVectors(flight.from.position, flight.to.position, e);
    controls.target.lerpVectors(flight.from.target, flight.to.target, e);
    camera.up.lerpVectors(flight.from.up, flight.to.up, e).normalize();
    camera.lookAt(controls.target);
    if (k === 1) flight = null;
  };

  // Loading the compiled dioramas. A package is loaded once, a second click only flies to the zone.
  const timeUniforms = [];
  const buttons = [...element.querySelectorAll('[data-zone]')];
  const mark = number => buttons.forEach(button => button.setAttribute('aria-pressed', String(Number(button.dataset.zone) === number)));
  let busy = false;
  async function showZone(number) {
    if (number === 0) { mark(0); flyTo(overview); return; }
    if (busy) return;
    mark(number);
    if (!loaded.has(number)) {
      busy = true;
      const item = data.focus[number - 1];
      say(`Зареждане на зона ${number} (${megabytes(item.bytes)})...`);
      const started = performance.now();
      try {
        const zone = await loader.loadCompiledGlobeZone(item.id);
        // The authored light columns of the first zone are removed, as in the project.
        if (item.id === 'TZ-001') {
          const doomed = [];
          zone.root.traverse(object => { if ((object.name || '').toLowerCase().includes('godray')) doomed.push(object); });
          doomed.forEach(object => { object.visible = false; object.removeFromParent?.(); });
        }
        scene.add(zone.root);
        zone.root.traverse(object => { for (const material of Array.isArray(object.material) ? object.material : [object.material]) if (material?.uniforms?.uTime && !timeUniforms.includes(material.uniforms.uTime)) timeUniforms.push(material.uniforms.uTime); });
        loaded.set(number, zone);
        buttons.find(button => Number(button.dataset.zone) === number)?.classList.add('gv-loaded');
        say(`Зона ${number} е заредена за ${((performance.now() - started) / 1000).toFixed(1).replace('.', ',')} s.`);
        setTimeout(() => { if (!busy) say(''); }, 2500);
      } catch (error) {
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
    flyTo(poseOfZone(number));
  }
  for (const button of buttons.filter(item => item.dataset.zone !== undefined)) button.addEventListener('click', () => showZone(Number(button.dataset.zone)));
  const layers = { grid, zones: outlines };
  for (const toggle of element.querySelectorAll('[data-layer]')) {
    toggle.addEventListener('click', () => {
      const layer = layers[toggle.dataset.layer];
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
    controls.handleResize();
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
  const animate = now => {
    frame = requestAnimationFrame(animate);
    if (!onScreen || document.hidden) { last = 0; return; }
    const t = clock.getElapsedTime();
    const dt = last ? t - last : 0;
    last = t;
    stepFlight(now);
    for (const uniform of timeUniforms) uniform.value = t;
    for (const zone of loaded.values()) if (zone.root.visible) zone.exact.updateNative(dt, t);
    controls.update();
    renderer.render(scene, camera);
    // Numbers for the checks of the page: what was drawn in the last frame.
    if (++drawn % 20 === 0) { canvas.dataset.triangles = String(renderer.info.render.triangles); canvas.dataset.calls = String(renderer.info.render.calls); canvas.dataset.camera = camera.position.toArray().map(value => Math.round(value * 10) / 10).join(','); }
  };
  frame = requestAnimationFrame(animate);
  say('');
  canvas.dataset.ready = 'true';
  element.dataset.ready = 'true';
  // The modes with diorama start with the lightest one, so there is something to see.
  if (mode !== 'cells') showZone(FIRST_ZONE);

  return () => {
    cancelAnimationFrame(frame);
    resizer.disconnect();
    watcher.disconnect();
    controls.dispose();
    scene.traverse(object => {
      object.geometry?.dispose?.();
      for (const material of Array.isArray(object.material) ? object.material : [object.material]) {
        if (!material) continue;
        for (const value of Object.values(material)) if (value?.isTexture) value.dispose();
        material.dispose?.();
      }
    });
    renderer.dispose();
    renderer.forceContextLoss?.();
  };
}
