// Pure helpers, HTML renderers, and interactive lab binders for Completeness Batch 3
// Covers: Geometric transformations & isometries, Singular Value Decomposition (SVD),
// Catalan numbers & Dyck paths, Markov chains, Line integrals & Green's theorem,
// and Eulerian vs Hamiltonian paths.

// ============================================================================
// 1. Geometric Transformations & Isometries Lab (geometric-transformations-and-isometries)
// ============================================================================

const BASE_TRIANGLE = [
  { label: 'A', x: 1, y: 1 },
  { label: 'B', x: 3.4, y: 1 },
  { label: 'C', x: 1.7, y: 3.1 },
];

function triangleArea(pts) {
  const [a, b, c] = pts;
  return Math.abs((b.x - a.x) * (c.y - a.y) - (c.x - a.x) * (b.y - a.y)) / 2;
}

function triangleSignedArea(pts) {
  const [a, b, c] = pts;
  return ((b.x - a.x) * (c.y - a.y) - (c.x - a.x) * (b.y - a.y)) / 2;
}

function dist2D(p, q) {
  return Math.hypot(q.x - p.x, q.y - p.y);
}

export function computeIsometryTransform(modeIn, paramIn) {
  const validModes = ['translate', 'rotate', 'reflect', 'homothety'];
  const mode = validModes.includes(modeIn) ? modeIn : 'rotate';
  const rawParam = Number(paramIn);
  const param = Number.isFinite(rawParam) ? rawParam : mode === 'homothety' ? 1.5 : mode === 'translate' ? 2 : 90;

  let transformed;
  let effectiveParam = param;

  if (mode === 'translate') {
    const dx = Math.max(-4, Math.min(4, param));
    const dy = Math.round(dx * 0.4 * 10) / 10;
    effectiveParam = dx;
    transformed = BASE_TRIANGLE.map((p) => ({
      label: `${p.label}'`,
      x: Number((p.x + dx).toFixed(3)),
      y: Number((p.y + dy).toFixed(3)),
    }));
  } else if (mode === 'rotate') {
    const deg = Math.max(-180, Math.min(180, param));
    effectiveParam = deg;
    const rad = (deg * Math.PI) / 180;
    const c = Math.cos(rad);
    const s = Math.sin(rad);
    transformed = BASE_TRIANGLE.map((p) => ({
      label: `${p.label}'`,
      x: Number((p.x * c - p.y * s).toFixed(3)),
      y: Number((p.x * s + p.y * c).toFixed(3)),
    }));
  } else if (mode === 'reflect') {
    const deg = Math.max(0, Math.min(180, param));
    effectiveParam = deg;
    const rad = (deg * Math.PI) / 180;
    const c2 = Math.cos(2 * rad);
    const s2 = Math.sin(2 * rad);
    transformed = BASE_TRIANGLE.map((p) => ({
      label: `${p.label}'`,
      x: Number((p.x * c2 + p.y * s2).toFixed(3)),
      y: Number((p.x * s2 - p.y * c2).toFixed(3)),
    }));
  } else {
    let k = Math.max(-2, Math.min(2, param));
    if (Math.abs(k) < 0.25) k = k < 0 ? -0.5 : 0.5;
    effectiveParam = Number(k.toFixed(2));
    transformed = BASE_TRIANGLE.map((p) => ({
      label: `${p.label}'`,
      x: Number((p.x * effectiveParam).toFixed(3)),
      y: Number((p.y * effectiveParam).toFixed(3)),
    }));
  }

  const baseAB = dist2D(BASE_TRIANGLE[0], BASE_TRIANGLE[1]);
  const transAB = dist2D(transformed[0], transformed[1]);
  const baseArea = triangleArea(BASE_TRIANGLE);
  const transformedArea = triangleArea(transformed);
  const sideRatio = Number((transAB / baseAB).toFixed(4));
  const areaRatio = Number((transformedArea / baseArea).toFixed(4));
  const orientationPreserved = triangleSignedArea(BASE_TRIANGLE) * triangleSignedArea(transformed) > 0;
  const isIsometry = Math.abs(sideRatio - 1) < 1e-3;

  return {
    mode,
    param: effectiveParam,
    base: BASE_TRIANGLE,
    transformed,
    baseArea: Number(baseArea.toFixed(3)),
    transformedArea: Number(transformedArea.toFixed(3)),
    sideRatio,
    areaRatio,
    orientationPreserved,
    isIsometry,
  };
}

// ============================================================================
// 2. Singular Value Decomposition (SVD) 2x2 Ellipse Lab (svd-and-low-rank-approximation)
// ============================================================================

export function computeSvd2x2(aIn, bIn, cIn, dIn) {
  const a = Number.isFinite(Number(aIn)) ? Number(aIn) : 3;
  const b = Number.isFinite(Number(bIn)) ? Number(bIn) : 1;
  const c = Number.isFinite(Number(cIn)) ? Number(cIn) : 0;
  const d = Number.isFinite(Number(dIn)) ? Number(dIn) : 2;

  // Compute A^T A = [[p, r], [r, q]]
  const p = a * a + c * c;
  const q = b * b + d * d;
  const r = a * b + c * d;

  const tr = p + q;
  const disc = Math.sqrt((p - q) * (p - q) + 4 * r * r);
  const lam1 = Math.max(0, (tr + disc) / 2);
  const lam2 = Math.max(0, (tr - disc) / 2);

  const sigma1 = Math.sqrt(lam1);
  const sigma2 = Math.sqrt(lam2);

  // Right singular vectors v1, v2
  let v1x = 1;
  let v1y = 0;
  if (Math.abs(r) > 1e-9) {
    const vx = r;
    const vy = lam1 - p;
    const norm = Math.hypot(vx, vy) || 1;
    v1x = vx / norm;
    v1y = vy / norm;
  } else if (q > p) {
    v1x = 0;
    v1y = 1;
  }
  const v2x = -v1y;
  const v2y = v1x;

  // Image principal semi-axes w1 = A*v1, w2 = A*v2
  const w1 = { x: a * v1x + b * v1y, y: c * v1x + d * v1y };
  const w2 = { x: a * v2x + b * v2y, y: c * v2x + d * v2y };

  const rank = (sigma1 > 1e-6 ? 1 : 0) + (sigma2 > 1e-6 ? 1 : 0);
  const frobeniusNorm = Math.sqrt(lam1 + lam2);
  const rank1Error = sigma2;
  const energyRank1Pct = lam1 + lam2 > 1e-9 ? (100 * lam1) / (lam1 + lam2) : 100;
  const conditionNumber = sigma2 > 1e-6 ? sigma1 / sigma2 : Infinity;
  const det = a * d - b * c;

  return {
    a,
    b,
    c,
    d,
    sigma1: Number(sigma1.toFixed(4)),
    sigma2: Number(sigma2.toFixed(4)),
    rank,
    frobeniusNorm: Number(frobeniusNorm.toFixed(4)),
    rank1Error: Number(rank1Error.toFixed(4)),
    energyRank1Pct: Number(energyRank1Pct.toFixed(2)),
    conditionNumber: Number.isFinite(conditionNumber) ? Number(conditionNumber.toFixed(3)) : Infinity,
    det: Number(det.toFixed(4)),
    v1: { x: v1x, y: v1y },
    v2: { x: v2x, y: v2y },
    w1,
    w2,
  };
}

// ============================================================================
// 3. Catalan Numbers & Dyck Paths Lab (catalan-numbers-and-dyck-paths)
// ============================================================================

function binomialInt(n, k) {
  if (k < 0 || k > n) return 0;
  let r = 1;
  const m = Math.min(k, n - k);
  for (let i = 1; i <= m; i++) {
    r = (r * (n - m + i)) / i;
  }
  return Math.round(r);
}

function generateDyckPaths(n) {
  const results = [];
  function dfs(x, y, seq, pts) {
    if (x === n && y === n) {
      results.push({ seq, pts });
      return;
    }
    if (x < n) {
      dfs(x + 1, y, `${seq}(`, [...pts, { x: x + 1, y }]);
    }
    if (y < x) {
      dfs(x, y + 1, `${seq})`, [...pts, { x, y: y + 1 }]);
    }
  }
  dfs(0, 0, '', [{ x: 0, y: 0 }]);
  return results;
}

export function computeCatalanGrid(nIn) {
  const n = Math.max(1, Math.min(5, Math.round(Number(nIn) || 3)));
  const totalPaths = binomialInt(2 * n, n);
  const catalan = Math.round(totalPaths / (n + 1));
  const invalidPaths = totalPaths - catalan;
  const validPct = Number(((100 * catalan) / totalPaths).toFixed(2));
  const paths = generateDyckPaths(n);

  // Build one canonical invalid path (starts with U so it hits y = x + 1 immediately at (0,1))
  // and its reflected tail to (n - 1, n + 1)
  const badSteps = ['U'];
  for (let i = 0; i < n; i++) badSteps.push('R');
  for (let i = 1; i < n; i++) badSteps.push('U');
  const badPts = [{ x: 0, y: 0 }];
  const reflectedPts = [{ x: 0, y: 0 }, { x: 0, y: 1 }];
  let bx = 0;
  let by = 0;
  for (let i = 0; i < badSteps.length; i++) {
    if (badSteps[i] === 'R') bx += 1;
    else by += 1;
    badPts.push({ x: bx, y: by });
    if (i >= 1) {
      // Reflect remaining steps after first touch at (0,1): swap R and U
      const last = reflectedPts[reflectedPts.length - 1];
      if (badSteps[i] === 'R') reflectedPts.push({ x: last.x, y: last.y + 1 });
      else reflectedPts.push({ x: last.x + 1, y: last.y });
    }
  }

  return {
    n,
    totalPaths,
    catalan,
    invalidPaths,
    validPct,
    paths,
    badPts,
    reflectedPts,
  };
}

// ============================================================================
// 4. Markov Chains & Stationary Distribution Lab (markov-chains-and-stationary-distributions)
// ============================================================================

export function computeMarkovChain(pIn, qIn, v0In, stepsIn) {
  const p = Math.max(0.05, Math.min(0.95, Number.isFinite(Number(pIn)) ? Number(pIn) : 0.3));
  const q = Math.max(0.05, Math.min(0.95, Number.isFinite(Number(qIn)) ? Number(qIn) : 0.5));
  const v0 = Math.max(0, Math.min(1, Number.isFinite(Number(v0In)) ? Number(v0In) : 1));
  const steps = Math.max(1, Math.min(20, Math.round(Number(stepsIn) || 10)));

  const piA = q / (p + q);
  const piB = p / (p + q);
  const lambda2 = 1 - p - q;

  const history = [];
  let curA = v0;
  for (let t = 0; t <= steps; t++) {
    const curB = 1 - curA;
    history.push({
      t,
      pA: Number(curA.toFixed(5)),
      pB: Number(curB.toFixed(5)),
      err: Number(Math.abs(curA - piA).toFixed(5)),
    });
    curA = curA * (1 - p) + curB * q;
  }

  const last = history[history.length - 1];
  return {
    p: Number(p.toFixed(2)),
    q: Number(q.toFixed(2)),
    v0: Number(v0.toFixed(2)),
    steps,
    piA: Number(piA.toFixed(5)),
    piB: Number(piB.toFixed(5)),
    lambda2: Number(lambda2.toFixed(4)),
    history,
    finalPA: last.pA,
    finalPB: last.pB,
    finalError: last.err,
  };
}

// ============================================================================
// 5. Line Integrals & Green's Theorem Lab (line-integrals-and-greens-theorem)
// ============================================================================

export function computeGreenTheorem(aIn, bIn, wIn, hIn) {
  const a = Math.max(-4, Math.min(4, Number.isFinite(Number(aIn)) ? Number(aIn) : -1));
  const b = Math.max(-4, Math.min(4, Number.isFinite(Number(bIn)) ? Number(bIn) : 2));
  const w = Math.max(1, Math.min(6, Number.isFinite(Number(wIn)) ? Number(wIn) : 3));
  const h = Math.max(1, Math.min(6, Number.isFinite(Number(hIn)) ? Number(hIn) : 2));

  // F(x, y) = (a*y, b*x) on [0, w] x [0, h] oriented counterclockwise
  const bottom = 0;
  const right = Number((b * w * h).toFixed(4));
  const top = Number((-a * w * h).toFixed(4));
  const left = 0;
  const circulation = Number((bottom + right + top + left).toFixed(4));

  const curl = Number((b - a).toFixed(4));
  const area = Number((w * h).toFixed(4));
  const doubleIntegral = Number((curl * area).toFixed(4));
  const matches = Math.abs(circulation - doubleIntegral) < 1e-6;

  return {
    a,
    b,
    w,
    h,
    edges: { bottom, right, top, left },
    circulation,
    curl,
    area,
    doubleIntegral,
    matches,
  };
}

// ============================================================================
// 6. Eulerian & Hamiltonian Paths Lab (eulerian-and-hamiltonian-paths)
// ============================================================================

const GRAPH_PRESETS = {
  konigsberg: {
    nameBg: 'Мостовете на Кьонигсберг',
    nameEn: 'Bridges of Königsberg',
    nodes: [
      { id: 0, label: 'N', x: 340, y: 42 },
      { id: 1, label: 'I', x: 205, y: 112 },
      { id: 2, label: 'S', x: 340, y: 182 },
      { id: 3, label: 'E', x: 475, y: 112 },
    ],
    edges: [
      { u: 0, v: 1, curve: -22 },
      { u: 0, v: 1, curve: 18 },
      { u: 1, v: 2, curve: -22 },
      { u: 1, v: 2, curve: 18 },
      { u: 0, v: 3, curve: 0 },
      { u: 2, v: 3, curve: 0 },
      { u: 1, v: 3, curve: 0 },
    ],
    hasHamiltonCycle: false,
    hamiltonCycle: null,
    isSimple: false,
  },
  envelope: {
    nameBg: 'Къщичката (отворен плик)',
    nameEn: 'House / Open Envelope',
    nodes: [
      { id: 0, label: 'A', x: 250, y: 88 },
      { id: 1, label: 'B', x: 430, y: 88 },
      { id: 2, label: 'C', x: 430, y: 178 },
      { id: 3, label: 'D', x: 250, y: 178 },
      { id: 4, label: 'R', x: 340, y: 34 },
    ],
    edges: [
      { u: 0, v: 4, curve: 0 },
      { u: 1, v: 4, curve: 0 },
      { u: 0, v: 1, curve: 0 },
      { u: 1, v: 2, curve: 0 },
      { u: 2, v: 3, curve: 0 },
      { u: 3, v: 0, curve: 0 },
      { u: 0, v: 2, curve: 0 },
      { u: 1, v: 3, curve: 0 },
    ],
    hasHamiltonCycle: true,
    hamiltonCycle: [4, 0, 3, 2, 1, 4],
    isSimple: true,
  },
  k4: {
    nameBg: 'Пълен граф K₄',
    nameEn: 'Complete Graph K₄',
    nodes: [
      { id: 0, label: '1', x: 255, y: 52 },
      { id: 1, label: '2', x: 425, y: 52 },
      { id: 2, label: '3', x: 425, y: 172 },
      { id: 3, label: '4', x: 255, y: 172 },
    ],
    edges: [
      { u: 0, v: 1, curve: 0 },
      { u: 1, v: 2, curve: 0 },
      { u: 2, v: 3, curve: 0 },
      { u: 3, v: 0, curve: 0 },
      { u: 0, v: 2, curve: 0 },
      { u: 1, v: 3, curve: 0 },
    ],
    hasHamiltonCycle: true,
    hamiltonCycle: [0, 1, 2, 3, 0],
    isSimple: true,
  },
  octahedron: {
    nameBg: 'Граф на октаедъра',
    nameEn: 'Octahedron Graph',
    nodes: [
      { id: 0, label: '1', x: 340, y: 34 },
      { id: 1, label: '2', x: 465, y: 76 },
      { id: 2, label: '3', x: 465, y: 152 },
      { id: 3, label: '4', x: 340, y: 192 },
      { id: 4, label: '5', x: 215, y: 152 },
      { id: 5, label: '6', x: 215, y: 76 },
    ],
    edges: [
      { u: 0, v: 1, curve: 0 },
      { u: 1, v: 2, curve: 0 },
      { u: 2, v: 3, curve: 0 },
      { u: 3, v: 4, curve: 0 },
      { u: 4, v: 5, curve: 0 },
      { u: 5, v: 0, curve: 0 },
      { u: 0, v: 2, curve: 0 },
      { u: 2, v: 4, curve: 0 },
      { u: 4, v: 0, curve: 0 },
      { u: 1, v: 3, curve: 0 },
      { u: 3, v: 5, curve: 0 },
      { u: 5, v: 1, curve: 0 },
    ],
    hasHamiltonCycle: true,
    hamiltonCycle: [0, 1, 2, 3, 4, 5, 0],
    isSimple: true,
  },
  bowtie: {
    nameBg: 'Панделка (2 триъгълника)',
    nameEn: 'Bowtie (2 Triangles)',
    nodes: [
      { id: 0, label: 'A', x: 195, y: 58 },
      { id: 1, label: 'B', x: 195, y: 168 },
      { id: 2, label: 'C', x: 340, y: 113 },
      { id: 3, label: 'D', x: 485, y: 58 },
      { id: 4, label: 'E', x: 485, y: 168 },
    ],
    edges: [
      { u: 0, v: 1, curve: 0 },
      { u: 1, v: 2, curve: 0 },
      { u: 2, v: 0, curve: 0 },
      { u: 2, v: 3, curve: 0 },
      { u: 3, v: 4, curve: 0 },
      { u: 4, v: 2, curve: 0 },
    ],
    hasHamiltonCycle: false,
    hamiltonCycle: null,
    isSimple: true,
  },
};

export function computeEulerHamiltonCheck(presetIn) {
  const presetKey = GRAPH_PRESETS[presetIn] ? presetIn : 'envelope';
  const g = GRAPH_PRESETS[presetKey];
  const degrees = g.nodes.map(() => 0);
  for (const e of g.edges) {
    degrees[e.u] += 1;
    degrees[e.v] += 1;
  }
  const oddCount = degrees.filter((d) => d % 2 === 1).length;
  const eulerStatus = oddCount === 0 ? 'circuit' : oddCount === 2 ? 'trail' : 'none';
  const minDegree = Math.min(...degrees);
  const diracHolds = g.isSimple && g.nodes.length >= 3 && minDegree >= g.nodes.length / 2;

  return {
    preset: presetKey,
    nameBg: g.nameBg,
    nameEn: g.nameEn,
    nodes: g.nodes.map((n, idx) => ({ ...n, degree: degrees[idx] })),
    edges: g.edges,
    degrees,
    oddCount,
    eulerStatus,
    hasHamiltonCycle: g.hasHamiltonCycle,
    hamiltonCycle: g.hamiltonCycle,
    minDegree,
    diracHolds,
  };
}

// ============================================================================
// HTML Markup Renderers
// ============================================================================

export function renderCompleteness3InteractiveMarkup(type, headerHtml, lang, ui, escapeHtml) {
  const isBg = lang !== 'en';

  if (type === 'isometry-homothety-lab') {
    const lblMode = isBg ? 'Преобразувание:' : 'Transformation:';
    const lblParam = isBg ? 'Параметър:' : 'Parameter:';
    const lblPresets = isBg ? 'Примери:' : 'Presets:';
    return `
      <div class="mm-lab" data-lab="isometry-homothety-lab">
        ${headerHtml}
        <div class="mm-lab-controls">
          <label class="mm-field">${escapeHtml(lblMode)}
            <select id="mm-iso-mode">
              <option value="translate">${escapeHtml(isBg ? 'Транслация T_v' : 'Translation T_v')}</option>
              <option value="rotate" selected>${escapeHtml(isBg ? 'Ротация R_θ' : 'Rotation R_θ')}</option>
              <option value="reflect">${escapeHtml(isBg ? 'Осева симетрия S_ℓ' : 'Reflection S_ℓ')}</option>
              <option value="homothety">${escapeHtml(isBg ? 'Хомотетия H_k' : 'Homothety H_k')}</option>
            </select>
          </label>
          <label class="mm-field" id="mm-iso-param-label">${escapeHtml(lblParam)}
            <input type="range" id="mm-iso-param" min="-180" max="180" step="15" value="90" />
            <span class="mm-range-val" id="mm-iso-param-val">90°</span>
          </label>
          <div class="mm-div-presets" role="group" aria-label="${escapeHtml(lblPresets)}">
            <span class="mm-div-presets-label">${escapeHtml(lblPresets)}</span>
            <button type="button" class="mm-preset-btn" data-iso="rotate,90">${escapeHtml(isBg ? 'Ротация 90°' : 'Rotate 90°')}</button>
            <button type="button" class="mm-preset-btn" data-iso="reflect,90">${escapeHtml(isBg ? 'Отражение в Oy' : 'Reflect in Oy')}</button>
            <button type="button" class="mm-preset-btn" data-iso="translate,2">${escapeHtml(isBg ? 'Пренос +2' : 'Shift +2')}</button>
            <button type="button" class="mm-preset-btn" data-iso="homothety,1.5">${escapeHtml(isBg ? 'Хомотетия k=1.5' : 'Scale k=1.5')}</button>
          </div>
        </div>
        <div class="mm-lab-display">
          <div id="mm-iso-formula"></div>
          <div class="mm-peano-note" id="mm-iso-note"></div>
          <div class="mm-geo-stage" id="mm-iso-svg-wrap"></div>
        </div>
      </div>
    `;
  }

  if (type === 'svd-ellipse-lab') {
    const lblPresets = isBg ? 'Матрици:' : 'Matrices:';
    return `
      <div class="mm-lab" data-lab="svd-ellipse-lab">
        ${headerHtml}
        <div class="mm-lab-controls">
          <label class="mm-field">a = <input type="number" id="mm-svd-a" value="3" min="-4" max="4" step="0.5" /></label>
          <label class="mm-field">b = <input type="number" id="mm-svd-b" value="1" min="-4" max="4" step="0.5" /></label>
          <label class="mm-field">c = <input type="number" id="mm-svd-c" value="0" min="-4" max="4" step="0.5" /></label>
          <label class="mm-field">d = <input type="number" id="mm-svd-d" value="2" min="-4" max="4" step="0.5" /></label>
          <div class="mm-div-presets" role="group" aria-label="${escapeHtml(lblPresets)}">
            <span class="mm-div-presets-label">${escapeHtml(lblPresets)}</span>
            <button type="button" class="mm-preset-btn" data-svd="3,1,0,2">${escapeHtml(isBg ? 'Срязване + разтягане' : 'Shear + stretch')}</button>
            <button type="button" class="mm-preset-btn" data-svd="3,0,0,0.5">${escapeHtml(isBg ? 'Почти ранг 1' : 'Near rank 1')}</button>
            <button type="button" class="mm-preset-btn" data-svd="2,2,1,1">${escapeHtml(isBg ? 'Точен ранг 1' : 'Exact rank 1')}</button>
            <button type="button" class="mm-preset-btn" data-svd="0,-2,2,0">${escapeHtml(isBg ? 'Ротация 2×' : '2× Rotation')}</button>
          </div>
        </div>
        <div class="mm-lab-display">
          <div id="mm-svd-formula"></div>
          <div class="mm-peano-note" id="mm-svd-note"></div>
          <div class="mm-geo-stage" id="mm-svd-svg-wrap"></div>
        </div>
      </div>
    `;
  }

  if (type === 'catalan-dyck-lab') {
    const lblN = isBg ? 'Размер на решетката n =' : 'Grid size n =';
    const lblIdx = isBg ? 'Път на Дик №' : 'Dyck path #';
    const lblView = isBg ? 'Режим:' : 'View:';
    return `
      <div class="mm-lab" data-lab="catalan-dyck-lab">
        ${headerHtml}
        <div class="mm-lab-controls">
          <label class="mm-field">${escapeHtml(lblN)}
            <select id="mm-cat-n">
              <option value="2">n = 2 (C₂ = 2)</option>
              <option value="3" selected>n = 3 (C₃ = 5)</option>
              <option value="4">n = 4 (C₄ = 14)</option>
              <option value="5">n = 5 (C₅ = 42)</option>
            </select>
          </label>
          <label class="mm-field">${escapeHtml(lblIdx)}
            <input type="range" id="mm-cat-idx" min="0" max="4" step="1" value="0" />
            <span class="mm-range-val" id="mm-cat-idx-val">1 / 5</span>
          </label>
          <label class="mm-field">${escapeHtml(lblView)}
            <select id="mm-cat-view">
              <option value="valid" selected>${escapeHtml(isBg ? 'Валиден път на Дик' : 'Valid Dyck path')}</option>
              <option value="reflect">${escapeHtml(isBg ? 'Отражение на Андре (невалиден)' : 'André reflection (invalid)')}</option>
            </select>
          </label>
        </div>
        <div class="mm-lab-display">
          <div id="mm-cat-formula"></div>
          <div class="mm-peano-note" id="mm-cat-note"></div>
          <div class="mm-geo-stage" id="mm-cat-svg-wrap"></div>
        </div>
      </div>
    `;
  }

  if (type === 'markov-chain-lab') {
    const lblP = 'p = P(A→B)';
    const lblQ = 'q = P(B→A)';
    const lblV0 = isBg ? 'Начално P₀(A)' : 'Initial P₀(A)';
    const lblPresets = isBg ? 'Примери:' : 'Presets:';
    return `
      <div class="mm-lab" data-lab="markov-chain-lab">
        ${headerHtml}
        <div class="mm-lab-controls">
          <label class="mm-field">${lblP}
            <input type="range" id="mm-mk-p" min="0.1" max="0.9" step="0.05" value="0.3" />
            <span class="mm-range-val" id="mm-mk-p-val">0.30</span>
          </label>
          <label class="mm-field">${lblQ}
            <input type="range" id="mm-mk-q" min="0.1" max="0.9" step="0.05" value="0.5" />
            <span class="mm-range-val" id="mm-mk-q-val">0.50</span>
          </label>
          <label class="mm-field">${escapeHtml(lblV0)}
            <input type="range" id="mm-mk-v0" min="0" max="1" step="0.1" value="1" />
            <span class="mm-range-val" id="mm-mk-v0-val">1.0</span>
          </label>
          <div class="mm-div-presets" role="group" aria-label="${escapeHtml(lblPresets)}">
            <span class="mm-div-presets-label">${escapeHtml(lblPresets)}</span>
            <button type="button" class="mm-preset-btn" data-mk="0.3,0.5,1">${escapeHtml(isBg ? 'Бързо сходима' : 'Fast mixing')}</button>
            <button type="button" class="mm-preset-btn" data-mk="0.1,0.1,1">${escapeHtml(isBg ? 'Лепкави състояния' : 'Sticky states')}</button>
            <button type="button" class="mm-preset-btn" data-mk="0.85,0.85,1">${escapeHtml(isBg ? 'Осцилираща' : 'Oscillating')}</button>
          </div>
        </div>
        <div class="mm-lab-display">
          <div id="mm-mk-formula"></div>
          <div class="mm-peano-note" id="mm-mk-note"></div>
          <div class="mm-geo-stage" id="mm-mk-svg-wrap"></div>
        </div>
      </div>
    `;
  }

  if (type === 'greens-theorem-lab') {
    const lblPresets = isBg ? 'Векторни полета:' : 'Vector fields:';
    return `
      <div class="mm-lab" data-lab="greens-theorem-lab">
        ${headerHtml}
        <div class="mm-lab-controls">
          <label class="mm-field">a (в P = a·y) = <input type="number" id="mm-gr-a" value="-1" min="-4" max="4" step="0.5" /></label>
          <label class="mm-field">b (в Q = b·x) = <input type="number" id="mm-gr-b" value="2" min="-4" max="4" step="0.5" /></label>
          <label class="mm-field">w = <input type="number" id="mm-gr-w" value="3" min="1" max="6" step="1" /></label>
          <label class="mm-field">h = <input type="number" id="mm-gr-h" value="2" min="1" max="6" step="1" /></label>
          <div class="mm-div-presets" role="group" aria-label="${escapeHtml(lblPresets)}">
            <span class="mm-div-presets-label">${escapeHtml(lblPresets)}</span>
            <button type="button" class="mm-preset-btn" data-gr="-1,1,3,2">${escapeHtml(isBg ? 'Чисто въртене (−y, x)' : 'Pure rotation (−y, x)')}</button>
            <button type="button" class="mm-preset-btn" data-gr="2,2,3,2">${escapeHtml(isBg ? 'Консервативно (rot=0)' : 'Conservative (curl=0)')}</button>
            <button type="button" class="mm-preset-btn" data-gr="1,-2,4,3">${escapeHtml(isBg ? 'Обратна циркулация' : 'Clockwise curl')}</button>
          </div>
        </div>
        <div class="mm-lab-display">
          <div id="mm-gr-formula"></div>
          <div class="mm-peano-note" id="mm-gr-note"></div>
          <div class="mm-geo-stage" id="mm-gr-svg-wrap"></div>
        </div>
      </div>
    `;
  }

  if (type === 'euler-hamilton-lab') {
    const lblGraph = isBg ? 'Избери граф:' : 'Choose graph:';
    return `
      <div class="mm-lab" data-lab="euler-hamilton-lab">
        ${headerHtml}
        <div class="mm-lab-controls">
          <label class="mm-field">${escapeHtml(lblGraph)}
            <select id="mm-eh-preset">
              <option value="konigsberg">${escapeHtml(isBg ? 'Мостовете на Кьонигсберг' : 'Bridges of Königsberg')}</option>
              <option value="envelope" selected>${escapeHtml(isBg ? 'Къщичката (отворен плик)' : 'House / Open Envelope')}</option>
              <option value="k4">${escapeHtml(isBg ? 'Пълен граф K₄' : 'Complete Graph K₄')}</option>
              <option value="octahedron">${escapeHtml(isBg ? 'Октаедър (6 върха)' : 'Octahedron (6 vertices)')}</option>
              <option value="bowtie">${escapeHtml(isBg ? 'Панделка (2 триъгълника)' : 'Bowtie (2 triangles)')}</option>
            </select>
          </label>
        </div>
        <div class="mm-lab-display">
          <div id="mm-eh-formula"></div>
          <div class="mm-peano-note" id="mm-eh-note"></div>
          <div class="mm-geo-stage" id="mm-eh-svg-wrap"></div>
        </div>
      </div>
    `;
  }

  return '';
}

// ============================================================================
// Interactive Lab Binders
// ============================================================================

export function bindCompleteness3InteractiveLab(type, lang, renderMath, renderLabNote = renderMath) {
  const isBg = lang !== 'en';

  // 1. Isometry & Homothety Lab
  if (type === 'isometry-homothety-lab') {
    const modeEl = document.getElementById('mm-iso-mode');
    const paramEl = document.getElementById('mm-iso-param');
    const paramValEl = document.getElementById('mm-iso-param-val');
    const formulaEl = document.getElementById('mm-iso-formula');
    const noteEl = document.getElementById('mm-iso-note');
    const svgWrap = document.getElementById('mm-iso-svg-wrap');

    const syncSliderRange = (mode, keepVal) => {
      if (!paramEl) return;
      if (mode === 'translate') {
        paramEl.min = '-3.5';
        paramEl.max = '3.5';
        paramEl.step = '0.5';
        if (!keepVal) paramEl.value = '2';
      } else if (mode === 'rotate') {
        paramEl.min = '-180';
        paramEl.max = '180';
        paramEl.step = '15';
        if (!keepVal) paramEl.value = '90';
      } else if (mode === 'reflect') {
        paramEl.min = '0';
        paramEl.max = '180';
        paramEl.step = '15';
        if (!keepVal) paramEl.value = '90';
      } else {
        paramEl.min = '-2';
        paramEl.max = '2';
        paramEl.step = '0.25';
        if (!keepVal) paramEl.value = '1.5';
      }
    };

    const update = () => {
      const mode = modeEl?.value || 'rotate';
      const res = computeIsometryTransform(mode, paramEl?.value);
      if (paramValEl) {
        paramValEl.textContent =
          mode === 'rotate' || mode === 'reflect'
            ? `${res.param}°`
            : mode === 'homothety'
              ? `k = ${res.param}`
              : `dx = ${res.param}`;
      }

      if (formulaEl) {
        const modeFormula =
          mode === 'translate'
            ? String.raw`T_{\vec{v}}(x,y) = (x + ${res.param},\; y + ${(res.param * 0.4).toFixed(1)})`
            : mode === 'rotate'
              ? String.raw`R_{${res.param}^\circ}(x,y) = (x\cos\theta - y\sin\theta,\; x\sin\theta + y\cos\theta)`
              : mode === 'reflect'
                ? String.raw`S_{${res.param}^\circ}: \text{отражение през права под ъгъл } ${res.param}^\circ`
                : String.raw`H_{${res.param}}(x,y) = (${res.param}x,\; ${res.param}y)`;
        const enReflect = String.raw`S_{${res.param}^\circ}: \text{reflection across line at } ${res.param}^\circ`;
        const expr = mode === 'reflect' && !isBg ? enReflect : modeFormula;
        formulaEl.innerHTML = renderMath(
          String.raw`$$${expr}, \quad \frac{A'B'}{AB} = ${res.sideRatio.toFixed(2)}, \quad \frac{S'}{S} = ${res.areaRatio.toFixed(2)}$$`,
        );
      }

      if (noteEl) {
        const kindBg = res.isIsometry
          ? res.orientationPreserved
            ? 'пряка изометрия (запазва дължини, лице и ориентация)'
            : 'обратна изометрия (запазва дължини и лице, обръща ориентацията)'
          : `подобие с коефициент $|k| = ${Math.abs(res.param)}$ (лицето се умножава по $k^2 = ${res.areaRatio.toFixed(2)}$)`;
        const kindEn = res.isIsometry
          ? res.orientationPreserved
            ? 'direct isometry (preserves lengths, area, and orientation)'
            : 'opposite isometry (preserves lengths and area, reverses orientation)'
          : `similarity with ratio $|k| = ${Math.abs(res.param)}$ (area scales by $k^2 = ${res.areaRatio.toFixed(2)}$)`;
        noteEl.innerHTML = renderLabNote(
          isBg
            ? String.raw`Това е **${kindBg}**. Началната площ е $S = ${res.baseArea.toFixed(2)}$, а новата е $S' = ${res.transformedArea.toFixed(2)}$.`
            : String.raw`This is a **${kindEn}**. Original area is $S = ${res.baseArea.toFixed(2)}$ and image area is $S' = ${res.transformedArea.toFixed(2)}$.`,
        );
      }

      if (svgWrap) {
        const cx = 340;
        const cy = 135;
        const scale = 22;
        const toSvg = (p) => ({ x: cx + p.x * scale, y: cy - p.y * scale });
        const bPts = res.base.map(toSvg);
        const tPts = res.transformed.map(toSvg);

        let auxSvg = '';
        if (mode === 'reflect') {
          const rad = (res.param * Math.PI) / 180;
          const dx = Math.cos(rad) * 180;
          const dy = Math.sin(rad) * 180;
          auxSvg = `<line x1="${cx - dx}" y1="${cy + dy}" x2="${cx + dx}" y2="${cy - dy}" stroke="#2d7a6e" stroke-width="2" stroke-dasharray="6,4" />`;
        } else if (mode === 'homothety') {
          auxSvg = res.base
            .map((_, idx) => `<line x1="${cx}" y1="${cy}" x2="${tPts[idx].x}" y2="${tPts[idx].y}" stroke="#cbd0dc" stroke-width="1.3" stroke-dasharray="4,3" />`)
            .join('');
        } else if (mode === 'translate') {
          auxSvg = `<line x1="${bPts[0].x}" y1="${bPts[0].y}" x2="${tPts[0].x}" y2="${tPts[0].y}" stroke="#2d7a6e" stroke-width="1.8" stroke-dasharray="4,3" />`;
        }

        const polyStr = (pts) => pts.map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' ');
        const baseLabels = bPts
          .map((p, i) => `<circle cx="${p.x}" cy="${p.y}" r="4" fill="#1c1e2a" /><text x="${p.x - 10}" y="${p.y - 7}" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="#1c1e2a">${res.base[i].label}</text>`)
          .join('');
        const transLabels = tPts
          .map((p, i) => `<circle cx="${p.x}" cy="${p.y}" r="4.5" fill="#e06d38" /><text x="${p.x + 8}" y="${p.y - 6}" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="#c45624">${res.transformed[i].label}</text>`)
          .join('');

        svgWrap.innerHTML = `
          <svg class="mm-geo-svg" viewBox="0 0 680 250" role="img" aria-label="${isBg ? 'Геометрично преобразувание на триъгълник' : 'Geometric transformation of a triangle'}">
            <rect x="0" y="0" width="680" height="250" rx="10" fill="#ffffff" />
            <line x1="36" y1="${cy}" x2="644" y2="${cy}" stroke="#e3e6ed" stroke-width="1.4" />
            <line x1="${cx}" y1="16" x2="${cx}" y2="234" stroke="#e3e6ed" stroke-width="1.4" />
            <circle cx="${cx}" cy="${cy}" r="3.5" fill="#626778" />
            <text x="${cx + 7}" y="${cy + 14}" font-family="IBM Plex Mono, monospace" font-size="10.5" fill="#626778">O</text>
            ${auxSvg}
            <polygon points="${polyStr(bPts)}" fill="rgba(28,30,42,0.10)" stroke="#1c1e2a" stroke-width="2.2" />
            <polygon points="${polyStr(tPts)}" fill="rgba(224,109,56,0.18)" stroke="#e06d38" stroke-width="2.4" />
            ${baseLabels}
            ${transLabels}
            <rect x="22" y="16" width="176" height="46" rx="8" fill="#f7f8fa" stroke="#e3e6ed" />
            <text x="34" y="35" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="#1c1e2a">■ ΔABC (${isBg ? 'оригинал' : 'original'})</text>
            <text x="34" y="53" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="#c45624">■ ΔA'B'C' (${isBg ? 'образ' : 'image'})</text>
          </svg>
        `;
      }
    };

    modeEl?.addEventListener('change', () => {
      syncSliderRange(modeEl.value, false);
      update();
    });
    paramEl?.addEventListener('input', update);
    document.querySelectorAll('[data-iso]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const [m, val] = btn.getAttribute('data-iso').split(',');
        if (modeEl) modeEl.value = m;
        syncSliderRange(m, true);
        if (paramEl) paramEl.value = val;
        update();
      });
    });
    update();
    return;
  }

  // 2. SVD 2x2 Ellipse Lab
  if (type === 'svd-ellipse-lab') {
    const aEl = document.getElementById('mm-svd-a');
    const bEl = document.getElementById('mm-svd-b');
    const cEl = document.getElementById('mm-svd-c');
    const dEl = document.getElementById('mm-svd-d');
    const formulaEl = document.getElementById('mm-svd-formula');
    const noteEl = document.getElementById('mm-svd-note');
    const svgWrap = document.getElementById('mm-svd-svg-wrap');

    const update = () => {
      const res = computeSvd2x2(aEl?.value, bEl?.value, cEl?.value, dEl?.value);
      const condStr = Number.isFinite(res.conditionNumber) ? res.conditionNumber.toFixed(2) : '\\infty';
      if (formulaEl) {
        formulaEl.innerHTML = renderMath(
          String.raw`$$A = \begin{pmatrix}${res.a} & ${res.b} \\ ${res.c} & ${res.d}\end{pmatrix}, \quad \sigma_1 = ${res.sigma1.toFixed(3)}, \quad \sigma_2 = ${res.sigma2.toFixed(3)}, \quad \kappa(A) = ${condStr}$$`,
        );
      }
      if (noteEl) {
        noteEl.innerHTML = renderLabNote(
          isBg
            ? String.raw`Апроксимацията от ранг 1 ($A_1 = \sigma_1 u_1 v_1^T$) улавя **${res.energyRank1Pct.toFixed(1)}%** от общата енергия $\|A\|_F^2$, а остатъчната грешка по Екарт-Янг е точно **$\sigma_2 = ${res.rank1Error.toFixed(3)}$**.`
            : String.raw`The rank-1 approximation ($A_1 = \sigma_1 u_1 v_1^T$) captures **${res.energyRank1Pct.toFixed(1)}%** of total energy $\|A\|_F^2$, with optimal Eckart-Young Frobenius error **$\sigma_2 = ${res.rank1Error.toFixed(3)}$**.`,
        );
      }
      if (svgWrap) {
        // Left panel: unit circle + v1, v2. Right panel: image ellipse + w1, w2
        const lcx = 165;
        const lcy = 128;
        const lScale = 64;

        const rcx = 495;
        const rcy = 128;
        const maxAxis = Math.max(2.2, res.sigma1, 1);
        const rScale = 82 / maxAxis;

        const ellipsePts = [];
        for (let i = 0; i <= 72; i++) {
          const th = (i / 72) * Math.PI * 2;
          const ux = Math.cos(th);
          const uy = Math.sin(th);
          const ex = res.a * ux + res.b * uy;
          const ey = res.c * ux + res.d * uy;
          ellipsePts.push(`${(rcx + ex * rScale).toFixed(1)},${(rcy - ey * rScale).toFixed(1)}`);
        }

        const v1x = lcx + res.v1.x * lScale;
        const v1y = lcy - res.v1.y * lScale;
        const v2x = lcx + res.v2.x * lScale;
        const v2y = lcy - res.v2.y * lScale;

        const w1x = rcx + res.w1.x * rScale;
        const w1y = rcy - res.w1.y * rScale;
        const w2x = rcx + res.w2.x * rScale;
        const w2y = rcy - res.w2.y * rScale;

        svgWrap.innerHTML = `
          <svg class="mm-geo-svg" viewBox="0 0 680 248" role="img" aria-label="${isBg ? 'Единична окръжност и образът ѝ като елипса чрез SVD' : 'Unit circle mapped to an ellipse by SVD'}">
            <rect x="0" y="0" width="680" height="248" rx="10" fill="#ffffff" />

            <!-- Left panel -->
            <rect x="20" y="16" width="290" height="216" rx="12" fill="#f7f8fa" stroke="#e3e6ed" />
            <text x="165" y="37" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-size="11.5" font-weight="700" fill="#1c1e2a">${isBg ? 'Единична окръжност (v₁ ⊥ v₂)' : 'Unit circle (v₁ ⊥ v₂)'}</text>
            <line x1="65" y1="${lcy}" x2="265" y2="${lcy}" stroke="#d5dae5" stroke-width="1.2" />
            <line x1="${lcx}" y1="48" x2="${lcx}" y2="212" stroke="#d5dae5" stroke-width="1.2" />
            <circle cx="${lcx}" cy="${lcy}" r="${lScale}" fill="rgba(28,30,42,0.06)" stroke="#1c1e2a" stroke-width="2" />
            <line x1="${lcx}" y1="${lcy}" x2="${v1x.toFixed(1)}" y2="${v1y.toFixed(1)}" stroke="#e06d38" stroke-width="3" />
            <circle cx="${v1x.toFixed(1)}" cy="${v1y.toFixed(1)}" r="4.5" fill="#e06d38" />
            <text x="${(v1x + 8).toFixed(1)}" y="${(v1y - 4).toFixed(1)}" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="#c45624">v₁</text>
            <line x1="${lcx}" y1="${lcy}" x2="${v2x.toFixed(1)}" y2="${v2y.toFixed(1)}" stroke="#2d7a6e" stroke-width="2.6" />
            <circle cx="${v2x.toFixed(1)}" cy="${v2y.toFixed(1)}" r="4.5" fill="#2d7a6e" />
            <text x="${(v2x + 8).toFixed(1)}" y="${(v2y - 4).toFixed(1)}" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="#2d7a6e">v₂</text>

            <!-- Arrow A -->
            <line x1="316" y1="126" x2="352" y2="126" stroke="#1c1e2a" stroke-width="2.2" />
            <polygon points="360,126 348,120 348,132" fill="#1c1e2a" />
            <text x="336" y="114" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#1c1e2a">A</text>

            <!-- Right panel -->
            <rect x="368" y="16" width="292" height="216" rx="12" fill="#f7f8fa" stroke="#e3e6ed" />
            <text x="514" y="37" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-size="11.5" font-weight="700" fill="#1c1e2a">${isBg ? 'Образ: елипса с полуоси σ₁, σ₂' : 'Image: ellipse with semi-axes σ₁, σ₂'}</text>
            <line x1="394" y1="${rcy}" x2="634" y2="${rcy}" stroke="#d5dae5" stroke-width="1.2" />
            <line x1="${rcx}" y1="48" x2="${rcx}" y2="212" stroke="#d5dae5" stroke-width="1.2" />
            <polygon points="${ellipsePts.join(' ')}" fill="rgba(224,109,56,0.12)" stroke="#1c1e2a" stroke-width="2" />
            <line x1="${rcx}" y1="${rcy}" x2="${w1x.toFixed(1)}" y2="${w1y.toFixed(1)}" stroke="#e06d38" stroke-width="3.2" />
            <circle cx="${w1x.toFixed(1)}" cy="${w1y.toFixed(1)}" r="4.5" fill="#e06d38" />
            <text x="${(w1x + 8).toFixed(1)}" y="${(w1y - 4).toFixed(1)}" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="#c45624">σ₁=${res.sigma1.toFixed(2)}</text>
            <line x1="${rcx}" y1="${rcy}" x2="${w2x.toFixed(1)}" y2="${w2y.toFixed(1)}" stroke="#2d7a6e" stroke-width="2.6" />
            <circle cx="${w2x.toFixed(1)}" cy="${w2y.toFixed(1)}" r="4.5" fill="#2d7a6e" />
            <text x="${(w2x + 8).toFixed(1)}" y="${(w2y + 12).toFixed(1)}" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="#2d7a6e">σ₂=${res.sigma2.toFixed(2)}</text>
          </svg>
        `;
      }
    };

    [aEl, bEl, cEl, dEl].forEach((el) => el?.addEventListener('input', update));
    document.querySelectorAll('[data-svd]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const [a, b, c, d] = btn.getAttribute('data-svd').split(',');
        if (aEl) aEl.value = a;
        if (bEl) bEl.value = b;
        if (cEl) cEl.value = c;
        if (dEl) dEl.value = d;
        update();
      });
    });
    update();
    return;
  }

  // 3. Catalan Numbers & Dyck Paths Lab
  if (type === 'catalan-dyck-lab') {
    const nEl = document.getElementById('mm-cat-n');
    const idxEl = document.getElementById('mm-cat-idx');
    const idxValEl = document.getElementById('mm-cat-idx-val');
    const viewEl = document.getElementById('mm-cat-view');
    const formulaEl = document.getElementById('mm-cat-formula');
    const noteEl = document.getElementById('mm-cat-note');
    const svgWrap = document.getElementById('mm-cat-svg-wrap');

    const update = () => {
      const res = computeCatalanGrid(nEl?.value);
      if (idxEl) {
        idxEl.max = String(res.catalan - 1);
        if (Number(idxEl.value) >= res.catalan) idxEl.value = '0';
      }
      const idx = Math.max(0, Math.min(res.catalan - 1, Number(idxEl?.value || 0)));
      if (idxValEl) idxValEl.textContent = `${idx + 1} / ${res.catalan}`;
      const viewMode = viewEl?.value || 'valid';
      const chosen = res.paths[idx];

      if (formulaEl) {
        formulaEl.innerHTML = renderMath(
          String.raw`$$C_{${res.n}} = \frac{1}{${res.n + 1}}\binom{${2 * res.n}}{${res.n}} = ${res.totalPaths} - ${res.invalidPaths} = ${res.catalan}$$`,
        );
      }
      if (noteEl) {
        noteEl.innerHTML = renderLabNote(
          viewMode === 'valid'
            ? isBg
              ? String.raw`Път №${idx + 1} от ${res.catalan} валидни пътя на Дик съответства на скобния израз **$${chosen.seq}$** и остава под диагонала $y \le x$. Само **${res.validPct}%** от всички ${res.totalPaths} решетъчни пътя са валидни.`
              : String.raw`Path #${idx + 1} of ${res.catalan} valid Dyck paths encodes the balanced bracket string **$${chosen.seq}$** and stays below $y \le x$. Only **${res.validPct}%** of all ${res.totalPaths} lattice paths stay valid.`
            : isBg
              ? String.raw`Принцип на отражението на Андре: всеки невалиден път пресича правата $y = x + 1$, а отразеното му продължение завършва точно в $(${res.n - 1}, ${res.n + 1})$, затова невалидните пътища са точно $\binom{${2 * res.n}}{${res.n - 1}} = ${res.invalidPaths}$.`
              : String.raw`André's reflection principle: every invalid path hits the line $y = x + 1$, and reflecting its tail lands exactly at $(${res.n - 1}, ${res.n + 1})$, so there are exactly $\binom{${2 * res.n}}{${res.n - 1}} = ${res.invalidPaths}$ invalid paths.`,
        );
      }

      if (svgWrap) {
        const n = res.n;
        const maxGridY = viewMode === 'reflect' ? n + 1 : n;
        const originX = 110;
        const originY = 216;
        const cell = Math.min(38, Math.floor(176 / maxGridY));
        const px = (x) => originX + x * cell;
        const py = (y) => originY - y * cell;

        let gridLines = '';
        for (let i = 0; i <= n; i++) {
          gridLines += `<line x1="${px(i)}" y1="${py(0)}" x2="${px(i)}" y2="${py(maxGridY)}" stroke="#e3e6ed" stroke-width="1.2" />`;
        }
        for (let j = 0; j <= maxGridY; j++) {
          gridLines += `<line x1="${px(0)}" y1="${py(j)}" x2="${px(n)}" y2="${py(j)}" stroke="#e3e6ed" stroke-width="1.2" />`;
        }

        const diagSvg = `<line x1="${px(0)}" y1="${py(0)}" x2="${px(n)}" y2="${py(n)}" stroke="#8b90a0" stroke-width="1.8" stroke-dasharray="5,4" />`;
        const forbSvg =
          viewMode === 'reflect'
            ? `<line x1="${px(0)}" y1="${py(1)}" x2="${px(n)}" y2="${py(n + 1)}" stroke="#c45624" stroke-width="1.8" stroke-dasharray="4,3" />`
            : '';

        const poly = (pts) => pts.map((pt) => `${px(pt.x)},${py(pt.y)}`).join(' ');

        let pathSvg = '';
        if (viewMode === 'valid') {
          pathSvg = `
            <polyline points="${poly(chosen.pts)}" fill="none" stroke="#2d7a6e" stroke-width="3.6" stroke-linejoin="round" stroke-linecap="round" />
            ${chosen.pts.map((pt) => `<circle cx="${px(pt.x)}" cy="${py(pt.y)}" r="3.6" fill="#2d7a6e" />`).join('')}
          `;
        } else {
          pathSvg = `
            <polyline points="${poly(res.badPts)}" fill="none" stroke="#c45624" stroke-width="3" stroke-linejoin="round" />
            <polyline points="${poly(res.reflectedPts)}" fill="none" stroke="#2c5aa0" stroke-width="3" stroke-dasharray="6,3" stroke-linejoin="round" />
            <circle cx="${px(0)}" cy="${py(1)}" r="5.5" fill="#c45624" />
            <circle cx="${px(n - 1)}" cy="${py(n + 1)}" r="5.5" fill="#2c5aa0" />
          `;
        }

        const rightX = 365;
        const bracketCard = `
          <rect x="${rightX}" y="30" width="290" height="190" rx="12" fill="#f7f8fa" stroke="#e3e6ed" />
          <text x="${rightX + 145}" y="58" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-size="12" font-weight="700" fill="#1c1e2a">${viewMode === 'valid' ? (isBg ? 'Биекция със скоби' : 'Bracket bijection') : isBg ? 'Отражение на Андре' : 'André Reflection'}</text>
          <rect x="${rightX + 22}" y="76" width="246" height="48" rx="8" fill="#1c1e2a" />
          <text x="${rightX + 145}" y="106" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="18" font-weight="700" fill="#ffffff">${viewMode === 'valid' ? chosen.seq : `(n−1, n+1) = (${n - 1}, ${n + 1})`}</text>
          <text x="${rightX + 145}" y="152" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#2d7a6e">${isBg ? `Валидни (C_${n}): ${res.catalan}` : `Valid (C_${n}): ${res.catalan}`}</text>
          <text x="${rightX + 145}" y="176" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#c45624">${isBg ? `Невалидни: ${res.invalidPaths}` : `Invalid: ${res.invalidPaths}`}</text>
          <text x="${rightX + 145}" y="200" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11" fill="#626778">${isBg ? `Общо: ${res.totalPaths} (${res.validPct}% валидни)` : `Total: ${res.totalPaths} (${res.validPct}% valid)`}</text>
        `;

        svgWrap.innerHTML = `
          <svg class="mm-geo-svg" viewBox="0 0 680 248" role="img" aria-label="${isBg ? 'Решетъчни пътища на Дик и числа на Каталан' : 'Dyck lattice paths and Catalan numbers'}">
            <rect x="0" y="0" width="680" height="248" rx="10" fill="#ffffff" />
            ${gridLines}
            ${diagSvg}
            ${forbSvg}
            ${pathSvg}
            <circle cx="${px(0)}" cy="${py(0)}" r="4.5" fill="#1c1e2a" />
            <circle cx="${px(n)}" cy="${py(n)}" r="4.5" fill="#1c1e2a" />
            <text x="${px(0) - 18}" y="${py(0) + 16}" font-family="IBM Plex Mono, monospace" font-size="10.5" fill="#626778">(0,0)</text>
            <text x="${px(n) + 6}" y="${py(n) + 4}" font-family="IBM Plex Mono, monospace" font-size="10.5" font-weight="700" fill="#1c1e2a">(${n},${n})</text>
            ${bracketCard}
          </svg>
        `;
      }
    };

    [nEl, idxEl, viewEl].forEach((el) => el?.addEventListener('input', update));
    [nEl, viewEl].forEach((el) => el?.addEventListener('change', update));
    update();
    return;
  }

  // 4. Markov Chain Lab
  if (type === 'markov-chain-lab') {
    const pEl = document.getElementById('mm-mk-p');
    const qEl = document.getElementById('mm-mk-q');
    const v0El = document.getElementById('mm-mk-v0');
    const pValEl = document.getElementById('mm-mk-p-val');
    const qValEl = document.getElementById('mm-mk-q-val');
    const v0ValEl = document.getElementById('mm-mk-v0-val');
    const formulaEl = document.getElementById('mm-mk-formula');
    const noteEl = document.getElementById('mm-mk-note');
    const svgWrap = document.getElementById('mm-mk-svg-wrap');

    const update = () => {
      const res = computeMarkovChain(pEl?.value, qEl?.value, v0El?.value, 12);
      if (pValEl) pValEl.textContent = res.p.toFixed(2);
      if (qValEl) qValEl.textContent = res.q.toFixed(2);
      if (v0ValEl) v0ValEl.textContent = res.v0.toFixed(1);

      if (formulaEl) {
        formulaEl.innerHTML = renderMath(
          String.raw`$$\pi = \left(\frac{q}{p+q},\; \frac{p}{p+q}\right) = (${res.piA.toFixed(3)},\; ${res.piB.toFixed(3)}), \quad \lambda_2 = 1 - p - q = ${res.lambda2.toFixed(2)}$$`,
        );
      }
      if (noteEl) {
        noteEl.innerHTML = renderLabNote(
          isBg
            ? String.raw`След 12 стъпки $P_{12}(A) = ${res.finalPA.toFixed(4)}$ се доближава до стационарната стойност **$\pi_A = ${res.piA.toFixed(4)}$** с грешка $|P_{12}(A) - \pi_A| = ${res.finalError.toFixed(4)}$ (скорост $|\lambda_2|^t = ${Math.abs(res.lambda2).toFixed(2)}^t$).`
            : String.raw`After 12 steps $P_{12}(A) = ${res.finalPA.toFixed(4)}$ approaches the stationary value **$\pi_A = ${res.piA.toFixed(4)}$** within error $|P_{12}(A) - \pi_A| = ${res.finalError.toFixed(4)}$ (rate $|\lambda_2|^t = ${Math.abs(res.lambda2).toFixed(2)}^t$).`,
        );
      }
      if (svgWrap) {
        // Left: 2-state graph, Right: convergence curve P_t(A) vs pi_A
        const gx0 = 335;
        const gy0 = 200;
        const gw = 310;
        const gh = 148;
        const tx = (t) => gx0 + (t / res.steps) * gw;
        const ty = (val) => gy0 - val * gh;
        const piY = ty(res.piA);
        const curvePts = res.history.map((h) => `${tx(h.t).toFixed(1)},${ty(h.pA).toFixed(1)}`).join(' ');
        const dots = res.history
          .map((h) => `<circle cx="${tx(h.t).toFixed(1)}" cy="${ty(h.pA).toFixed(1)}" r="3.4" fill="#e06d38" />`)
          .join('');

        svgWrap.innerHTML = `
          <svg class="mm-geo-svg" viewBox="0 0 680 244" role="img" aria-label="${isBg ? 'Граф на преходите и сходимост към стационарното разпределение' : 'Transition graph and convergence to stationary distribution'}">
            <rect x="0" y="0" width="680" height="244" rx="10" fill="#ffffff" />

            <!-- Left: 2-state Markov diagram -->
            <rect x="18" y="18" width="276" height="208" rx="12" fill="#f7f8fa" stroke="#e3e6ed" />
            <text x="156" y="40" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-size="11.5" font-weight="700" fill="#1c1e2a">${isBg ? 'Граф на преходите' : 'Transition graph'}</text>
            <path d="M 106 112 Q 156 76 206 112" fill="none" stroke="#e06d38" stroke-width="2.2" />
            <polygon points="210,115 198,113 204,104" fill="#e06d38" />
            <text x="156" y="84" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="#c45624">p = ${res.p.toFixed(2)}</text>

            <path d="M 206 142 Q 156 178 106 142" fill="none" stroke="#2d7a6e" stroke-width="2.2" />
            <polygon points="102,139 114,141 108,150" fill="#2d7a6e" />
            <text x="156" y="176" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="#2d7a6e">q = ${res.q.toFixed(2)}</text>

            <circle cx="82" cy="127" r="28" fill="#1c1e2a" />
            <text x="82" y="124" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="15" font-weight="700" fill="#ffffff">A</text>
            <text x="82" y="140" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="9.5" fill="#cfd3df">1−p=${(1 - res.p).toFixed(2)}</text>

            <circle cx="230" cy="127" r="28" fill="#ffffff" stroke="#1c1e2a" stroke-width="2.2" />
            <text x="230" y="124" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="15" font-weight="700" fill="#1c1e2a">B</text>
            <text x="230" y="140" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="9.5" fill="#626778">1−q=${(1 - res.q).toFixed(2)}</text>

            <text x="156" y="210" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="#1c1e2a">π = (${res.piA.toFixed(2)}, ${res.piB.toFixed(2)})</text>

            <!-- Right: Convergence plot -->
            <rect x="310" y="18" width="352" height="208" rx="12" fill="#f7f8fa" stroke="#e3e6ed" />
            <text x="486" y="40" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-size="11.5" font-weight="700" fill="#1c1e2a">${isBg ? 'Сходимост на Pₜ(A) към π_A' : 'Convergence of Pₜ(A) to π_A'}</text>
            <line x1="${gx0}" y1="${gy0}" x2="${gx0 + gw}" y2="${gy0}" stroke="#8b90a0" stroke-width="1.4" />
            <line x1="${gx0}" y1="${gy0}" x2="${gx0}" y2="${gy0 - gh}" stroke="#8b90a0" stroke-width="1.4" />
            <line x1="${gx0}" y1="${piY.toFixed(1)}" x2="${gx0 + gw}" y2="${piY.toFixed(1)}" stroke="#2d7a6e" stroke-width="2" stroke-dasharray="6,4" />
            <text x="${gx0 + gw - 4}" y="${(piY - 6).toFixed(1)}" text-anchor="end" font-family="IBM Plex Mono, monospace" font-size="10.5" font-weight="700" fill="#2d7a6e">π_A = ${res.piA.toFixed(3)}</text>
            <polyline points="${curvePts}" fill="none" stroke="#e06d38" stroke-width="2.6" />
            ${dots}
            <text x="${gx0 - 6}" y="${gy0 + 4}" text-anchor="end" font-family="IBM Plex Mono, monospace" font-size="10" fill="#626778">0</text>
            <text x="${gx0 - 6}" y="${gy0 - gh + 4}" text-anchor="end" font-family="IBM Plex Mono, monospace" font-size="10" fill="#626778">1</text>
            <text x="${gx0 + gw / 2}" y="${gy0 + 18}" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10" fill="#626778">t = 0 … ${res.steps}</text>
          </svg>
        `;
      }
    };

    [pEl, qEl, v0El].forEach((el) => el?.addEventListener('input', update));
    document.querySelectorAll('[data-mk]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const [p, q, v0] = btn.getAttribute('data-mk').split(',');
        if (pEl) pEl.value = p;
        if (qEl) qEl.value = q;
        if (v0El) v0El.value = v0;
        update();
      });
    });
    update();
    return;
  }

  // 5. Green's Theorem Lab
  if (type === 'greens-theorem-lab') {
    const aEl = document.getElementById('mm-gr-a');
    const bEl = document.getElementById('mm-gr-b');
    const wEl = document.getElementById('mm-gr-w');
    const hEl = document.getElementById('mm-gr-h');
    const formulaEl = document.getElementById('mm-gr-formula');
    const noteEl = document.getElementById('mm-gr-note');
    const svgWrap = document.getElementById('mm-gr-svg-wrap');

    const update = () => {
      const res = computeGreenTheorem(aEl?.value, bEl?.value, wEl?.value, hEl?.value);
      if (formulaEl) {
        formulaEl.innerHTML = renderMath(
          String.raw`$$\oint_{\partial D} (${res.a}y\,dx + ${res.b}x\,dy) = ${res.circulation} \;=\; \iint_D (${res.b} - (${res.a}))\,dA = (${res.curl})\cdot ${res.area} = ${res.doubleIntegral}$$`,
        );
      }
      if (noteEl) {
        noteEl.innerHTML = renderLabNote(
          isBg
            ? String.raw`Приносите по 4-те страни са: долу $0$, дясно $${res.edges.right}$, горе $${res.edges.top}$, ляво $0$. Сборът им е **$${res.circulation}$** и съвпада точно с ротора $\operatorname{rot}\vec{F} = ${res.curl}$, умножен по лицето $w \cdot h = ${res.area}$.`
            : String.raw`The 4 boundary edges contribute: bottom $0$, right $${res.edges.right}$, top $${res.edges.top}$, left $0$. Their sum **$${res.circulation}$** matches curl $\operatorname{rot}\vec{F} = ${res.curl}$ times area $w \cdot h = ${res.area}$ identically.`,
        );
      }
      if (svgWrap) {
        // Left: rectangle D with mini curl eddies & outer boundary arrows. Right: 4-edge ledger
        const rx = 74;
        const ry = 54;
        const rw = 220;
        const rh = 136;
        const cols = 4;
        const rows = 3;
        const curlColor = res.curl > 0 ? '#2d7a6e' : res.curl < 0 ? '#c45624' : '#8b90a0';
        const curlGlyph = res.curl > 0 ? '↺' : res.curl < 0 ? '↻' : '•';

        let eddies = '';
        for (let r = 0; r < rows; r++) {
          for (let c = 0; c < cols; c++) {
            const ex = rx + ((c + 0.5) * rw) / cols;
            const ey = ry + ((r + 0.5) * rh) / rows;
            eddies += `<circle cx="${ex.toFixed(1)}" cy="${ey.toFixed(1)}" r="15" fill="rgba(45,122,110,0.06)" stroke="${curlColor}" stroke-width="1.3" stroke-dasharray="3,2" />`;
            eddies += `<text x="${ex.toFixed(1)}" y="${(ey + 5).toFixed(1)}" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="14" font-weight="700" fill="${curlColor}">${curlGlyph}</text>`;
          }
        }

        svgWrap.innerHTML = `
          <svg class="mm-geo-svg" viewBox="0 0 680 242" role="img" aria-label="${isBg ? 'Теорема на Грийн върху правоъгълник D' : 'Green theorem on rectangle D'}">
            <rect x="0" y="0" width="680" height="242" rx="10" fill="#ffffff" />

            <!-- Left: Domain D -->
            <rect x="24" y="18" width="320" height="206" rx="12" fill="#f7f8fa" stroke="#e3e6ed" />
            <text x="184" y="38" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-size="11.5" font-weight="700" fill="#1c1e2a">D = [0, ${res.w}] × [0, ${res.h}]</text>
            <rect x="${rx}" y="${ry}" width="${rw}" height="${rh}" fill="#ffffff" stroke="#1c1e2a" stroke-width="2.5" />
            ${eddies}
            <!-- Boundary orientation arrows -->
            <polygon points="${rx + rw / 2 + 7},${ry + rh} ${rx + rw / 2 - 5},${ry + rh - 5} ${rx + rw / 2 - 5},${ry + rh + 5}" fill="#e06d38" />
            <polygon points="${rx + rw},${ry + rh / 2 - 7} ${rx + rw - 5},${ry + rh / 2 + 5} ${rx + rw + 5},${ry + rh / 2 + 5}" fill="#e06d38" />
            <polygon points="${rx + rw / 2 - 7},${ry} ${rx + rw / 2 + 5},${ry - 5} ${rx + rw / 2 + 5},${ry + 5}" fill="#e06d38" />
            <polygon points="${rx},${ry + rh / 2 + 7} ${rx - 5},${ry + rh / 2 - 5} ${rx + 5},${ry + rh / 2 - 5}" fill="#e06d38" />

            <text x="${rx + rw / 2}" y="${ry + rh + 18}" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10.5" font-weight="700" fill="#626778">I₁ = 0</text>
            <text x="${rx + rw + 10}" y="${ry + rh / 2 + 4}" font-family="IBM Plex Mono, monospace" font-size="10.5" font-weight="700" fill="#c45624">I₂ = ${res.edges.right}</text>
            <text x="${rx + rw / 2}" y="${ry - 7}" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10.5" font-weight="700" fill="#c45624">I₃ = ${res.edges.top}</text>
            <text x="${rx - 8}" y="${ry + rh / 2 + 4}" text-anchor="end" font-family="IBM Plex Mono, monospace" font-size="10.5" font-weight="700" fill="#626778">I₄ = 0</text>

            <!-- Right: Equality ledger -->
            <rect x="364" y="18" width="292" height="206" rx="12" fill="#f7f8fa" stroke="#e3e6ed" />
            <rect x="384" y="36" width="252" height="48" rx="8" fill="#ffffff" stroke="#e06d38" stroke-width="1.6" />
            <text x="510" y="56" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-size="11" font-weight="700" fill="#c45624">${isBg ? 'Циркулация по границата ∂D' : 'Boundary circulation ∂D'}</text>
            <text x="510" y="75" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12.5" font-weight="700" fill="#1c1e2a">0 + (${res.edges.right}) + (${res.edges.top}) + 0 = ${res.circulation}</text>

            <rect x="384" y="98" width="252" height="48" rx="8" fill="#ffffff" stroke="#2d7a6e" stroke-width="1.6" />
            <text x="510" y="118" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-size="11" font-weight="700" fill="#2d7a6e">${isBg ? 'Двоен интеграл на ротора в D' : 'Double integral of curl in D'}</text>
            <text x="510" y="137" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12.5" font-weight="700" fill="#1c1e2a">(${res.curl}) × (${res.w}·${res.h}) = ${res.doubleIntegral}</text>

            <rect x="384" y="160" width="252" height="44" rx="8" fill="#1c1e2a" />
            <text x="510" y="187" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12.5" font-weight="700" fill="#86e3d3">∮ F·dr = ∬ rot(F) dA = ${res.circulation}</text>
          </svg>
        `;
      }
    };

    [aEl, bEl, wEl, hEl].forEach((el) => el?.addEventListener('input', update));
    document.querySelectorAll('[data-gr]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const [a, b, w, h] = btn.getAttribute('data-gr').split(',');
        if (aEl) aEl.value = a;
        if (bEl) bEl.value = b;
        if (wEl) wEl.value = w;
        if (hEl) hEl.value = h;
        update();
      });
    });
    update();
    return;
  }

  // 6. Eulerian & Hamiltonian Paths Lab
  if (type === 'euler-hamilton-lab') {
    const presetEl = document.getElementById('mm-eh-preset');
    const formulaEl = document.getElementById('mm-eh-formula');
    const noteEl = document.getElementById('mm-eh-note');
    const svgWrap = document.getElementById('mm-eh-svg-wrap');

    const update = () => {
      const res = computeEulerHamiltonCheck(presetEl?.value);
      const degList = res.degrees.join(', ');

      if (formulaEl) {
        formulaEl.innerHTML = renderMath(
          String.raw`$$\deg(v) = (${degList}), \quad \#\{\text{нечетни}\} = ${res.oddCount}, \quad \delta(G) = ${res.minDegree}, \quad \frac{n}{2} = ${(res.nodes.length / 2).toFixed(1)}$$`,
        );
      }

      if (noteEl) {
        const eulerTextBg =
          res.eulerStatus === 'circuit'
            ? 'има **ойлеров цикъл** (0 нечетни върха)'
            : res.eulerStatus === 'trail'
              ? 'има **отворен ойлеров път** (точно 2 нечетни върха)'
              : `**няма ойлеров път** (${res.oddCount} нечетни върха)`;
        const eulerTextEn =
          res.eulerStatus === 'circuit'
            ? 'has an **Eulerian circuit** (0 odd vertices)'
            : res.eulerStatus === 'trail'
              ? 'has an **open Eulerian trail** (exactly 2 odd vertices)'
              : `has **no Eulerian trail** (${res.oddCount} odd vertices)`;
        const hamTextBg = res.hasHamiltonCycle
          ? `има **хамилтонов цикъл** (${res.diracHolds ? 'условието на Дирак е изпълнено' : 'въпреки че условието на Дирак не е изпълнено'})`
          : '**няма хамилтонов цикъл**';
        const hamTextEn = res.hasHamiltonCycle
          ? `has a **Hamiltonian cycle** (${res.diracHolds ? 'Dirac condition holds' : 'even though Dirac condition is not met'})`
          : 'has **no Hamiltonian cycle**';
        noteEl.innerHTML = renderLabNote(
          isBg
            ? `Графът „${res.nameBg}“ ${eulerTextBg} и ${hamTextBg}.`
            : `Graph "${res.nameEn}" ${eulerTextEn} and ${hamTextEn}.`,
        );
      }

      if (svgWrap) {
        const hamEdgeSet = new Set();
        if (res.hamiltonCycle) {
          for (let i = 0; i < res.hamiltonCycle.length - 1; i++) {
            const a = Math.min(res.hamiltonCycle[i], res.hamiltonCycle[i + 1]);
            const b = Math.max(res.hamiltonCycle[i], res.hamiltonCycle[i + 1]);
            hamEdgeSet.add(`${a}-${b}`);
          }
        }

        const edgesSvg = res.edges
          .map((e) => {
            const u = res.nodes[e.u];
            const v = res.nodes[e.v];
            const key = `${Math.min(e.u, e.v)}-${Math.max(e.u, e.v)}`;
            const isHam = hamEdgeSet.has(key);
            const stroke = isHam ? '#2d7a6e' : '#9aa0b2';
            const width = isHam ? 3.2 : 2;
            if (!e.curve) {
              return `<line x1="${u.x}" y1="${u.y}" x2="${v.x}" y2="${v.y}" stroke="${stroke}" stroke-width="${width}" />`;
            }
            const mx = (u.x + v.x) / 2;
            const my = (u.y + v.y) / 2;
            const dx = v.x - u.x;
            const dy = v.y - u.y;
            const len = Math.hypot(dx, dy) || 1;
            const cx = mx - (dy / len) * e.curve;
            const cy = my + (dx / len) * e.curve;
            return `<path d="M ${u.x} ${u.y} Q ${cx.toFixed(1)} ${cy.toFixed(1)} ${v.x} ${v.y}" fill="none" stroke="${stroke}" stroke-width="${width}" />`;
          })
          .join('');

        const nodesSvg = res.nodes
          .map((n) => {
            const odd = n.degree % 2 === 1;
            const fill = odd ? '#fef3ec' : '#e6f4f1';
            const stroke = odd ? '#e06d38' : '#2d7a6e';
            const fg = odd ? '#c45624' : '#1b5a50';
            return `
              <circle cx="${n.x}" cy="${n.y}" r="20" fill="${fill}" stroke="${stroke}" stroke-width="2.4" />
              <text x="${n.x}" y="${n.y - 1}" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="${fg}">${n.label}</text>
              <text x="${n.x}" y="${n.y + 12}" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="9.5" font-weight="700" fill="${fg}">d=${n.degree}</text>
            `;
          })
          .join('');

        svgWrap.innerHTML = `
          <svg class="mm-geo-svg" viewBox="0 0 680 232" role="img" aria-label="${isBg ? 'Проверка за ойлеров и хамилтонов път' : 'Eulerian and Hamiltonian path check'}">
            <rect x="0" y="0" width="680" height="232" rx="10" fill="#ffffff" />
            ${edgesSvg}
            ${nodesSvg}
            <rect x="20" y="182" width="170" height="34" rx="7" fill="#e6f4f1" stroke="#2d7a6e" />
            <text x="105" y="203" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-size="11" font-weight="700" fill="#1b5a50">${isBg ? 'Четна степен / Хам. цикъл' : 'Even degree / Ham. cycle'}</text>
            <rect x="490" y="182" width="170" height="34" rx="7" fill="#fef3ec" stroke="#e06d38" />
            <text x="575" y="203" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-size="11" font-weight="700" fill="#c45624">${isBg ? `Нечетна степен (${res.oddCount})` : `Odd degree (${res.oddCount})`}</text>
          </svg>
        `;
      }
    };

    presetEl?.addEventListener('change', update);
    update();
    return;
  }
}
