// Studio-grade Three.js 3D viewport helpers for Math Map interactive labs
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

const isSoftwareGl = (() => {
  try {
    const gl = document.createElement('canvas').getContext('webgl2');
    if (!gl) return true;
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param) || '');
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
  } catch {
    return true;
  }
})();

function makeAxisLabelSprite(text, colorHex, renderer) {
  const canvas = document.createElement('canvas');
  canvas.width = 128;
  canvas.height = 128;
  const ctx = canvas.getContext('2d');
  ctx.clearRect(0, 0, 128, 128);
  ctx.font = '700 66px "IBM Plex Mono", monospace';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = colorHex;
  ctx.fillText(text, 64, 68);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = renderer.capabilities.getMaxAnisotropy();
  const mat = new THREE.SpriteMaterial({ map: tex, transparent: true, depthTest: false });
  const sprite = new THREE.Sprite(mat);
  sprite.scale.set(0.42, 0.42, 1);
  return sprite;
}

function buildCartesianAxes3D(extent, renderer, labels = { x: 'x', y: 'z', z: 'y' }) {
  const group = new THREE.Group();
  const axisMat = new THREE.MeshStandardMaterial({ color: 0x3a4052, roughness: 0.45, metalness: 0.15 });
  const accentMat = new THREE.MeshStandardMaterial({ color: 0xe06d38, roughness: 0.35, metalness: 0.15 });

  const makeAxis = (dir, len, mat, labelText, labelColor) => {
    const rodGeo = new THREE.CylinderGeometry(0.018, 0.018, len * 2, 12);
    const rod = new THREE.Mesh(rodGeo, mat);
    const coneGeo = new THREE.ConeGeometry(0.068, 0.19, 16);
    const cone = new THREE.Mesh(coneGeo, mat);
    const axisObj = new THREE.Group();
    if (dir === 'x') {
      rod.rotation.z = -Math.PI / 2;
      cone.rotation.z = -Math.PI / 2;
      cone.position.set(len + 0.08, 0, 0);
    } else if (dir === 'y') {
      cone.position.set(0, len + 0.08, 0);
    } else {
      rod.rotation.x = Math.PI / 2;
      cone.rotation.x = Math.PI / 2;
      cone.position.set(0, 0, len + 0.08);
    }
    axisObj.add(rod, cone);
    const sp = makeAxisLabelSprite(labelText, labelColor, renderer);
    if (dir === 'x') sp.position.set(len + 0.34, 0.08, 0);
    if (dir === 'y') sp.position.set(0.14, len + 0.34, 0);
    if (dir === 'z') sp.position.set(0.08, 0.08, len + 0.34);
    axisObj.add(sp);
    return axisObj;
  };

  group.add(makeAxis('x', extent, axisMat, labels.x, '#1c1e2a'));
  group.add(makeAxis('y', extent * 0.85, accentMat, labels.y, '#c45624'));
  group.add(makeAxis('z', extent, axisMat, labels.z, '#1c1e2a'));

  const grid = new THREE.GridHelper(extent * 2, 10, 0xcfd3df, 0xe6e9f0);
  grid.position.y = -0.004;
  group.add(grid);

  return group;
}

function createStage(container, { cameraPos = [4.4, 3.3, 4.6], target = [0, 0.3, 0], height = 310 } = {}) {
  container.querySelectorAll('canvas').forEach((el) => el.remove());
  const width = Math.max(320, Math.round(container.clientWidth || 660));
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0xf7f8fb);

  const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 100);
  camera.position.set(...cameraPos);

  const renderer = new THREE.WebGLRenderer({
    antialias: !isSoftwareGl,
    powerPreference: 'high-performance',
  });
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.06;
  renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio || 1, 2));
  renderer.setSize(width, height);
  renderer.domElement.className = 'mm-3d-canvas';
  container.appendChild(renderer.domElement);

  const pmrem = new THREE.PMREMGenerator(renderer);
  const envTex = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  scene.environment = envTex;
  pmrem.dispose();

  const hemi = new THREE.HemisphereLight(0xf3f6ff, 0xe8e4dc, 0.9);
  scene.add(hemi);
  const key = new THREE.DirectionalLight(0xfff5e8, 1.35);
  key.position.set(5, 8, 6);
  scene.add(key);
  const rim = new THREE.DirectionalLight(0xcfe0ff, 0.55);
  rim.position.set(-6, 4, -5);
  scene.add(rim);

  const controls = new OrbitControls(camera, renderer.domElement);
  controls.target.set(...target);
  controls.enableDamping = !isSoftwareGl;
  controls.dampingFactor = 0.08;
  controls.enablePan = false;
  controls.minDistance = 2.4;
  controls.maxDistance = 13;
  controls.update();

  let disposed = false;
  let frameId = 0;
  let playing = false;
  let renderBusy = false;
  let renderDirty = false;
  let lastTime = performance.now();
  let elapsed = 0;
  let onFrameCb = null;

  function afterDraw(cb) {
    if (disposed) return;
    const gl = renderer.getContext();
    if (gl && typeof gl.fenceSync === 'function') {
      const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      gl.flush();
      const poll = () => {
        if (disposed) {
          if (sync) gl.deleteSync(sync);
          return;
        }
        const st = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
        if (st === gl.UNSIGNALED) {
          frameId = window.setTimeout(poll, 5);
        } else {
          if (sync) gl.deleteSync(sync);
          frameId = window.setTimeout(cb, 80);
        }
      };
      frameId = window.setTimeout(poll, 5);
    } else {
      frameId = window.setTimeout(cb, 80);
    }
  }

  function requestRender() {
    if (disposed || playing) return;
    if (renderBusy) {
      renderDirty = true;
      return;
    }
    renderBusy = true;
    frameId = requestAnimationFrame(() => {
      if (disposed) return;
      renderDirty = false;
      controls.update();
      renderer.render(scene, camera);
      const done = () => {
        renderBusy = false;
        if (renderDirty && !disposed && !playing) requestRender();
      };
      if (isSoftwareGl) afterDraw(done);
      else done();
    });
  }

  function tick() {
    if (disposed || !playing) return;
    const now = performance.now();
    const dt = Math.min(0.06, Math.max(0.001, (now - lastTime) / 1000));
    lastTime = now;
    elapsed += dt;
    if (onFrameCb) onFrameCb(dt, elapsed);
    controls.update();
    renderer.render(scene, camera);
    if (isSoftwareGl) afterDraw(tick);
    else frameId = requestAnimationFrame(tick);
  }

  controls.addEventListener('change', () => {
    if (!playing) requestRender();
  });

  const ro = typeof ResizeObserver !== 'undefined'
    ? new ResizeObserver(() => {
        if (disposed) return;
        const w = Math.max(300, Math.round(container.clientWidth || 660));
        camera.aspect = w / height;
        camera.updateProjectionMatrix();
        renderer.setSize(w, height);
        requestRender();
      })
    : null;
  ro?.observe(container);

  function setPlaying(next) {
    const val = Boolean(next);
    if (val === playing) return;
    playing = val;
    if (playing) {
      lastTime = performance.now();
      tick();
    } else {
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      requestRender();
    }
  }

  function disposeObject(obj) {
    obj.traverse((child) => {
      if (child.geometry) child.geometry.dispose();
      if (child.material) {
        const mats = Array.isArray(child.material) ? child.material : [child.material];
        mats.forEach((m) => {
          if (m.map) m.map.dispose();
          m.dispose();
        });
      }
    });
  }

  function dispose() {
    if (disposed) return;
    disposed = true;
    playing = false;
    cancelAnimationFrame(frameId);
    clearTimeout(frameId);
    ro?.disconnect();
    controls.dispose();
    disposeObject(scene);
    envTex.dispose();
    renderer.dispose();
  }

  return {
    scene,
    camera,
    renderer,
    controls,
    setOnFrame: (fn) => { onFrameCb = fn; },
    setPlaying,
    isPlaying: () => playing,
    requestRender,
    disposeObject,
    dispose,
  };
}

/**
 * 3D Surface Explorer: z = fn(x, y) with vertex height coloring, wireframe contours,
 * tangent plane, and 3D copper gradient vector arrow.
 */
export function mountSurface3D(container, initialConfig) {
  const stage = createStage(container, { cameraPos: [4.6, 3.6, 4.8], target: [0, 0.25, 0], height: 316 });
  const axes = buildCartesianAxes3D(2.4, stage.renderer, { x: 'x', y: 'z', z: 'y' });
  stage.scene.add(axes);

  const dynamicRoot = new THREE.Group();
  stage.scene.add(dynamicRoot);

  const colorLow = new THREE.Color(0x2b344d);
  const colorMid = new THREE.Color(0xdce2ee);
  const colorHigh = new THREE.Color(0xe06d38);
  const tmpColor = new THREE.Color();

  let currentCfg = initialConfig;

  function rebuild(cfg) {
    currentCfg = cfg;
    while (dynamicRoot.children.length > 0) {
      const c = dynamicRoot.children.pop();
      stage.disposeObject(c);
    }

    const { fn, grad, x0 = 0.8, y0 = 0.6, range = 2.0, zScale = 0.45, showGradient = true } = cfg;
    const segs = 36;
    const geo = new THREE.BufferGeometry();
    const verts = [];
    const colors = [];
    const indices = [];

    let zMin = Infinity;
    let zMax = -Infinity;
    const gridZ = [];
    for (let j = 0; j <= segs; j++) {
      const y = -range + (2 * range * j) / segs;
      for (let i = 0; i <= segs; i++) {
        const x = -range + (2 * range * i) / segs;
        const z = Math.max(-3.2, Math.min(3.2, fn(x, y) * zScale));
        gridZ.push(z);
        if (z < zMin) zMin = z;
        if (z > zMax) zMax = z;
      }
    }
    const span = Math.max(0.2, zMax - zMin);

    let idx = 0;
    for (let j = 0; j <= segs; j++) {
      const y = -range + (2 * range * j) / segs;
      for (let i = 0; i <= segs; i++) {
        const x = -range + (2 * range * i) / segs;
        const z = gridZ[idx++];
        // Three.js Y is vertical (math z), Three.js Z is math y
        verts.push(x, z, y);
        const t = (z - zMin) / span;
        if (t < 0.5) tmpColor.copy(colorLow).lerp(colorMid, t * 2);
        else tmpColor.copy(colorMid).lerp(colorHigh, (t - 0.5) * 2);
        colors.push(tmpColor.r, tmpColor.g, tmpColor.b);
      }
    }

    for (let j = 0; j < segs; j++) {
      for (let i = 0; i < segs; i++) {
        const a = j * (segs + 1) + i;
        const b = a + 1;
        const c = a + (segs + 1);
        const d = c + 1;
        indices.push(a, c, b, b, c, d);
      }
    }

    geo.setAttribute('position', new THREE.Float32BufferAttribute(verts, 3));
    geo.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
    geo.setIndex(indices);
    geo.computeVertexNormals();

    const surfMat = new THREE.MeshStandardMaterial({
      vertexColors: true,
      roughness: 0.42,
      metalness: 0.08,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.92,
    });
    const surfMesh = new THREE.Mesh(geo, surfMat);
    dynamicRoot.add(surfMesh);

    // Subtle contour wireframe
    const wireGeo = new THREE.WireframeGeometry(geo);
    const wireMat = new THREE.LineBasicMaterial({ color: 0x1c1e2a, transparent: true, opacity: 0.14 });
    dynamicRoot.add(new THREE.LineSegments(wireGeo, wireMat));

    if (showGradient && typeof grad === 'function') {
      const z0 = Math.max(-3.0, Math.min(3.0, fn(x0, y0) * zScale));
      const ptGeo = new THREE.SphereGeometry(0.085, 20, 20);
      const ptMat = new THREE.MeshStandardMaterial({ color: 0xe06d38, roughness: 0.25, metalness: 0.2 });
      const pt = new THREE.Mesh(ptGeo, ptMat);
      pt.position.set(x0, z0, y0);
      dynamicRoot.add(pt);

      // Vertical drop line to xy-plane
      const dropGeo = new THREE.BufferGeometry().setFromPoints([
        new THREE.Vector3(x0, 0, y0),
        new THREE.Vector3(x0, z0, y0),
      ]);
      const dropLine = new THREE.Line(
        dropGeo,
        new THREE.LineBasicMaterial({ color: 0x1c1e2a, transparent: true, opacity: 0.55 })
      );
      dynamicRoot.add(dropLine);

      // Gradient arrow in xy plane & tangent slope arrow on surface
      const g = grad(x0, y0);
      const gLen = Math.hypot(g.fx, g.fy);
      if (gLen > 0.04) {
        const normScale = Math.min(1.15, 0.35 + gLen * 0.22) / gLen;
        const dirPlane = new THREE.Vector3(g.fx, 0, g.fy).normalize();
        const arrowPlane = new THREE.ArrowHelper(dirPlane, new THREE.Vector3(x0, 0.02, y0), gLen * normScale, 0xe06d38, 0.22, 0.12);
        dynamicRoot.add(arrowPlane);

        const dz = (g.fx * g.fx + g.fy * g.fy) * zScale;
        const dirSurf = new THREE.Vector3(g.fx, dz, g.fy).normalize();
        const arrowSurf = new THREE.ArrowHelper(dirSurf, new THREE.Vector3(x0, z0, y0), 0.95, 0x1c1e2a, 0.22, 0.12);
        dynamicRoot.add(arrowSurf);
      }

      // Small translucent tangent plane patch at (x0, y0, z0)
      const normal = new THREE.Vector3(-g.fx * zScale, 1, -g.fy * zScale).normalize();
      const tGeo = new THREE.PlaneGeometry(0.9, 0.9);
      const tMat = new THREE.MeshStandardMaterial({
        color: 0xe06d38,
        transparent: true,
        opacity: 0.28,
        roughness: 0.4,
        side: THREE.DoubleSide,
        depthWrite: false,
      });
      const tPlane = new THREE.Mesh(tGeo, tMat);
      tPlane.position.set(x0, z0, y0);
      tPlane.quaternion.setFromUnitVectors(new THREE.Vector3(0, 0, 1), normal);
      dynamicRoot.add(tPlane);
    }

    stage.requestRender();
  }

  stage.setOnFrame((dt) => {
    dynamicRoot.rotation.y += dt * 0.45;
    axes.rotation.y += dt * 0.45;
  });

  rebuild(initialConfig);

  return {
    update: rebuild,
    setPlaying: stage.setPlaying,
    isPlaying: stage.isPlaying,
    dispose: stage.dispose,
  };
}

/**
 * 3D Solid of Revolution around the x-axis (for Gabriel's Horn / Improper Integrals & Disk Method)
 */
export function mountRevolution3D(container, initialConfig) {
  const stage = createStage(container, { cameraPos: [4.6, 3.1, 5.9], target: [0.15, 0.05, 0], height: 300 });

  // Horizontal x-axis & vertical y-axis
  const axes = buildCartesianAxes3D(2.15, stage.renderer, { x: 'x', y: 'y', z: 'z' });
  stage.scene.add(axes);

  const root = new THREE.Group();
  stage.scene.add(root);

  function rebuild(cfg) {
    while (root.children.length > 0) {
      const c = root.children.pop();
      stage.disposeObject(c);
    }

    const {
      xMin = 1,
      xMax = 6,
      radiusAt,
      disks = 0,
      scaleX = 0.65,
      offsetX = -1.6,
      radiusScale = 1.15,
    } = cfg;

    // Translucent outer revolved surface using LatheGeometry rotated onto x-axis
    const samples = 48;
    const pts = [];
    for (let i = 0; i <= samples; i++) {
      const x = xMin + ((xMax - xMin) * i) / samples;
      const r = Math.max(0.015, radiusAt(x) * radiusScale);
      const lx = (x - xMin) * scaleX + offsetX;
      pts.push(new THREE.Vector2(r, lx));
    }
    const latheGeo = new THREE.LatheGeometry(pts, 40);
    latheGeo.rotateZ(-Math.PI / 2);
    const latheMat = new THREE.MeshStandardMaterial({
      color: 0xe06d38,
      roughness: 0.34,
      metalness: 0.14,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: disks > 0 ? 0.34 : 0.78,
    });
    const latheMesh = new THREE.Mesh(latheGeo, latheMat);
    root.add(latheMesh);

    // Highlight rim rings at xMin and xMax
    const addRim = (xVal, col) => {
      const r = Math.max(0.02, radiusAt(xVal) * radiusScale);
      const ringGeo = new THREE.TorusGeometry(r, 0.022, 12, 48);
      ringGeo.rotateY(Math.PI / 2);
      const ring = new THREE.Mesh(ringGeo, new THREE.MeshStandardMaterial({ color: col, roughness: 0.35 }));
      ring.position.x = (xVal - xMin) * scaleX + offsetX;
      root.add(ring);
    };
    addRim(xMin, 0x1c1e2a);
    addRim(xMax, 0xc45624);

    // Optional N stacked circular disks for Disk Method visualization
    if (disks > 0) {
      const dx = (xMax - xMin) / disks;
      const diskMatA = new THREE.MeshStandardMaterial({ color: 0xe06d38, roughness: 0.4, metalness: 0.1 });
      const diskMatB = new THREE.MeshStandardMaterial({ color: 0x262b3d, roughness: 0.45, metalness: 0.12 });
      for (let i = 0; i < disks; i++) {
        const xm = xMin + (i + 0.5) * dx;
        const r = Math.max(0.02, radiusAt(xm) * radiusScale);
        const thick = Math.max(0.02, dx * scaleX * 0.88);
        const cylGeo = new THREE.CylinderGeometry(r, r, thick, 28);
        cylGeo.rotateZ(-Math.PI / 2);
        const cyl = new THREE.Mesh(cylGeo, i % 2 === 0 ? diskMatA : diskMatB);
        cyl.position.x = (xm - xMin) * scaleX + offsetX;
        root.add(cyl);
      }
    }

    stage.requestRender();
  }

  stage.setOnFrame((dt) => {
    root.rotation.x += dt * 0.65;
  });

  rebuild(initialConfig);

  return {
    update: rebuild,
    setPlaying: stage.setPlaying,
    isPlaying: stage.isPlaying,
    dispose: stage.dispose,
  };
}

/**
 * 3D Archimedes Cone : Sphere : Cylinder (1 : 2 : 3) with animated Cavalieri slicing plane
 */
export function mountArchimedes3D(container, initialR = 3) {
  const stage = createStage(container, { cameraPos: [0.4, 2.8, 7.2], target: [0, 0.2, 0], height: 292 });

  const grid = new THREE.GridHelper(10, 14, 0xcfd3df, 0xe8ebf2);
  grid.position.y = -1.1;
  stage.scene.add(grid);

  const root = new THREE.Group();
  stage.scene.add(root);

  const glassMat = new THREE.MeshStandardMaterial({
    color: 0x1c1e2a,
    roughness: 0.32,
    metalness: 0.12,
    transparent: true,
    opacity: 0.24,
    side: THREE.DoubleSide,
    depthWrite: false,
  });
  const copperMat = new THREE.MeshStandardMaterial({
    color: 0xe06d38,
    roughness: 0.35,
    metalness: 0.15,
    transparent: true,
    opacity: 0.34,
    side: THREE.DoubleSide,
    depthWrite: false,
  });
  const wireMat = new THREE.LineBasicMaterial({ color: 0x1c1e2a, transparent: true, opacity: 0.4 });
  const wireCopper = new THREE.LineBasicMaterial({ color: 0xc45624, transparent: true, opacity: 0.65 });

  let slicePlane = null;
  let sliceDiskCone = null;
  let sliceDiskSphere = null;
  let sliceDiskCyl = null;
  let curR = 1.05;

  function buildSolids(rVal) {
    while (root.children.length > 0) {
      const c = root.children.pop();
      stage.disposeObject(c);
    }

    const r = 0.72 + Math.min(6, Math.max(1, rVal)) * 0.08;
    curR = r;
    const h = 2 * r;
    const baseY = -1.08;

    // 1. Cone (left, x = -2.4)
    const coneGeo = new THREE.ConeGeometry(r, h, 36);
    const cone = new THREE.Mesh(coneGeo, glassMat.clone());
    cone.position.set(-2.45, baseY + r, 0);
    root.add(cone);
    const coneWire = new THREE.LineSegments(new THREE.EdgesGeometry(coneGeo, 25), wireMat.clone());
    coneWire.position.copy(cone.position);
    root.add(coneWire);

    // 2. Sphere (center, x = 0)
    const sphGeo = new THREE.SphereGeometry(r, 32, 24);
    const sph = new THREE.Mesh(sphGeo, copperMat.clone());
    sph.position.set(0, baseY + r, 0);
    root.add(sph);
    const eqGeo = new THREE.TorusGeometry(r, 0.015, 10, 48);
    eqGeo.rotateX(Math.PI / 2);
    const eqRing = new THREE.Mesh(eqGeo, new THREE.MeshStandardMaterial({ color: 0xc45624, roughness: 0.3 }));
    eqRing.position.set(0, baseY + r, 0);
    root.add(eqRing);

    // 3. Cylinder (right, x = +2.45)
    const cylGeo = new THREE.CylinderGeometry(r, r, h, 36);
    const cyl = new THREE.Mesh(cylGeo, glassMat.clone());
    cyl.position.set(2.45, baseY + r, 0);
    root.add(cyl);
    const cylWire = new THREE.LineSegments(new THREE.EdgesGeometry(cylGeo, 25), wireMat.clone());
    cylWire.position.copy(cyl.position);
    root.add(cylWire);

    // Cavalieri horizontal translucent slice plane cutting all 3 solids
    const planeGeo = new THREE.PlaneGeometry(7.2, 2.6);
    planeGeo.rotateX(-Math.PI / 2);
    slicePlane = new THREE.Mesh(
      planeGeo,
      new THREE.MeshStandardMaterial({
        color: 0xe06d38,
        transparent: true,
        opacity: 0.14,
        side: THREE.DoubleSide,
        depthWrite: false,
      })
    );
    root.add(slicePlane);

    const diskMat = new THREE.MeshStandardMaterial({ color: 0xe06d38, roughness: 0.3, side: THREE.DoubleSide });
    const darkDiskMat = new THREE.MeshStandardMaterial({ color: 0x1c1e2a, roughness: 0.35, side: THREE.DoubleSide });

    sliceDiskCone = new THREE.Mesh(new THREE.CircleGeometry(1, 36), darkDiskMat);
    sliceDiskCone.rotation.x = -Math.PI / 2;
    sliceDiskSphere = new THREE.Mesh(new THREE.CircleGeometry(1, 36), diskMat);
    sliceDiskSphere.rotation.x = -Math.PI / 2;
    sliceDiskCyl = new THREE.Mesh(new THREE.CircleGeometry(1, 36), darkDiskMat.clone());
    sliceDiskCyl.rotation.x = -Math.PI / 2;

    root.add(sliceDiskCone, sliceDiskSphere, sliceDiskCyl);
    updateSliceHeight(0.62);
    stage.requestRender();
  }

  function updateSliceHeight(frac) {
    const f = Math.max(0.06, Math.min(0.94, frac));
    const baseY = -1.08;
    const yWorld = baseY + f * 2 * curR;
    const yFromCenter = yWorld - (baseY + curR);

    if (slicePlane) slicePlane.position.y = yWorld;

    const rCone = Math.max(0.02, curR * (1 - f));
    const rSph = Math.max(0.02, Math.sqrt(Math.max(0, curR * curR - yFromCenter * yFromCenter)));
    const rCyl = curR;

    if (sliceDiskCone) {
      sliceDiskCone.position.set(-2.45, yWorld + 0.004, 0);
      sliceDiskCone.scale.set(rCone, rCone, 1);
    }
    if (sliceDiskSphere) {
      sliceDiskSphere.position.set(0, yWorld + 0.004, 0);
      sliceDiskSphere.scale.set(rSph, rSph, 1);
    }
    if (sliceDiskCyl) {
      sliceDiskCyl.position.set(2.45, yWorld + 0.004, 0);
      sliceDiskCyl.scale.set(rCyl, rCyl, 1);
    }
  }

  stage.setOnFrame((dt, elapsed) => {
    root.rotation.y = Math.sin(elapsed * 0.45) * 0.35;
    updateSliceHeight(0.5 + 0.4 * Math.sin(elapsed * 1.15));
  });

  buildSolids(initialR);

  return {
    update: buildSolids,
    setPlaying: stage.setPlaying,
    isPlaying: stage.isPlaying,
    dispose: stage.dispose,
  };
}
