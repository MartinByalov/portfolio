// Pure math helpers and interactive labs for Number Theory, Algorithms, and Advanced Graph Theory

function gcdInt(a, b) {
  let x = Math.abs(Math.trunc(a));
  let y = Math.abs(Math.trunc(b));
  while (y !== 0) {
    const t = x % y;
    x = y;
    y = t;
  }
  return x;
}

function modPos(a, m) {
  return ((a % m) + m) % m;
}

function modPow(base, exp, mod) {
  let result = 1;
  let b = modPos(base, mod);
  let e = Math.max(0, Math.trunc(exp));
  while (e > 0) {
    if (e % 2 === 1) result = (result * b) % mod;
    b = (b * b) % mod;
    e = Math.floor(e / 2);
  }
  return result;
}

export function computeCrtSystem(aIn, mIn, bIn, nIn) {
  const m = Math.max(2, Math.min(9, Math.round(Number(mIn) || 3)));
  const n = Math.max(2, Math.min(9, Math.round(Number(nIn) || 5)));
  const a = modPos(Math.round(Number(aIn) || 0), m);
  const b = modPos(Math.round(Number(bIn) || 0), n);
  const g = gcdInt(m, n);
  const coprime = g === 1;
  const M = m * n;

  let solution = null;
  let invNModM = null;
  let invMModN = null;

  if (coprime) {
    for (let y = 1; y < m; y++) {
      if ((n * y) % m === 1) {
        invNModM = y;
        break;
      }
    }
    for (let y = 1; y < n; y++) {
      if ((m * y) % n === 1) {
        invMModN = y;
        break;
      }
    }
    solution = modPos(a * n * invNModM + b * m * invMModN, M);
  } else {
    for (let x = 0; x < M; x++) {
      if (x % m === a && x % n === b) {
        solution = x;
        break;
      }
    }
  }

  return {
    a,
    m,
    b,
    n,
    gcd: g,
    coprime,
    M,
    invNModM,
    invMModN,
    solution,
  };
}

export function computeFermatPowers(aIn, pIn) {
  const allowedPrimes = [3, 5, 7, 11, 13];
  const pRaw = Math.round(Number(pIn) || 7);
  const p = allowedPrimes.includes(pRaw) ? pRaw : 7;
  const aRaw = Math.round(Number(aIn) || 3);
  const a = Math.max(1, Math.min(p - 1, modPos(aRaw, p) || 1));

  const powers = [];
  let order = null;
  for (let k = 1; k <= p - 1; k++) {
    const val = modPow(a, k, p);
    powers.push({ exp: k, val });
    if (order === null && val === 1) order = k;
  }

  const fermatVal = powers[powers.length - 1].val;
  const inverse = modPow(a, p - 2, p);

  return {
    a,
    p,
    powers,
    order,
    fermatVal,
    fermatHolds: fermatVal === 1,
    inverse,
    inverseCheck: (a * inverse) % p === 1,
  };
}

export const BINARY_SEARCH_DATA = [2, 5, 8, 12, 16, 21, 23, 29, 34, 38, 45, 52, 56, 64, 72, 91];

export function computeBinarySearchTrace(targetIn, arrIn = BINARY_SEARCH_DATA) {
  const arr = Array.isArray(arrIn) && arrIn.length ? arrIn : BINARY_SEARCH_DATA;
  const target = Number.isFinite(Number(targetIn)) ? Number(targetIn) : 23;
  const steps = [];
  let low = 0;
  let high = arr.length - 1;
  let foundIndex = -1;

  while (low <= high) {
    const mid = Math.floor((low + high) / 2);
    const midVal = arr[mid];
    let decision = 'found';
    if (midVal === target) {
      decision = 'found';
      foundIndex = mid;
      steps.push({ step: steps.length + 1, low, high, mid, midVal, decision });
      break;
    } else if (midVal < target) {
      decision = 'go-right';
      steps.push({ step: steps.length + 1, low, high, mid, midVal, decision });
      low = mid + 1;
    } else {
      decision = 'go-left';
      steps.push({ step: steps.length + 1, low, high, mid, midVal, decision });
      high = mid - 1;
    }
  }

  const maxBound = Math.floor(Math.log2(arr.length)) + 1;
  const linearSteps = foundIndex >= 0 ? foundIndex + 1 : arr.length;

  return {
    arr,
    target,
    steps,
    foundIndex,
    comparisons: steps.length,
    maxBound,
    withinBound: steps.length <= maxBound,
    linearSteps,
  };
}

const COLORING_PRESETS = {
  cycle5: {
    vertices: [
      { id: 'A', x: 340, y: 38 },
      { id: 'B', x: 472, y: 102 },
      { id: 'C', x: 422, y: 212 },
      { id: 'D', x: 258, y: 212 },
      { id: 'E', x: 208, y: 102 },
    ],
    edges: [
      [0, 1],
      [1, 2],
      [2, 3],
      [3, 4],
      [4, 0],
    ],
    chromaticNumber: 3,
  },
  wheel5: {
    vertices: [
      { id: 'H', x: 340, y: 128 },
      { id: 'A', x: 340, y: 32 },
      { id: 'B', x: 478, y: 98 },
      { id: 'C', x: 424, y: 214 },
      { id: 'D', x: 256, y: 214 },
      { id: 'E', x: 202, y: 98 },
    ],
    edges: [
      [1, 2],
      [2, 3],
      [3, 4],
      [4, 5],
      [5, 1],
      [0, 1],
      [0, 2],
      [0, 3],
      [0, 4],
      [0, 5],
    ],
    chromaticNumber: 4,
  },
  house: {
    vertices: [
      { id: 'A', x: 340, y: 36 },
      { id: 'B', x: 462, y: 102 },
      { id: 'C', x: 462, y: 210 },
      { id: 'D', x: 218, y: 210 },
      { id: 'E', x: 218, y: 102 },
    ],
    edges: [
      [0, 1],
      [0, 4],
      [1, 4],
      [1, 2],
      [2, 3],
      [3, 4],
    ],
    chromaticNumber: 3,
  },
  cycle6: {
    vertices: [
      { id: 'A', x: 266, y: 44 },
      { id: 'B', x: 414, y: 44 },
      { id: 'C', x: 486, y: 128 },
      { id: 'D', x: 414, y: 212 },
      { id: 'E', x: 266, y: 212 },
      { id: 'F', x: 194, y: 128 },
    ],
    edges: [
      [0, 1],
      [1, 2],
      [2, 3],
      [3, 4],
      [4, 5],
      [5, 0],
    ],
    chromaticNumber: 2,
  },
};

export function computeGraphColoring(presetKeyIn, colorsIn) {
  const key = Object.prototype.hasOwnProperty.call(COLORING_PRESETS, presetKeyIn) ? presetKeyIn : 'wheel5';
  const preset = COLORING_PRESETS[key];
  const n = preset.vertices.length;
  const adj = Array.from({ length: n }, () => []);
  for (const [u, v] of preset.edges) {
    adj[u].push(v);
    adj[v].push(u);
  }
  const maxDegree = Math.max(...adj.map((nbrs) => nbrs.length));

  let colors;
  if (Array.isArray(colorsIn) && colorsIn.length === n) {
    colors = colorsIn.map((c) => Math.max(0, Math.min(3, Math.trunc(Number(c) || 0))));
  } else {
    colors = new Array(n).fill(-1);
    for (let u = 0; u < n; u++) {
      const used = new Set(adj[u].map((v) => colors[v]).filter((c) => c >= 0));
      let c = 0;
      while (used.has(c)) c++;
      colors[u] = c;
    }
  }

  const conflicts = preset.edges.filter(([u, v]) => colors[u] === colors[v]);
  const usedColorCount = new Set(colors).size;

  return {
    presetKey: key,
    vertices: preset.vertices,
    edges: preset.edges,
    colors,
    conflicts,
    isValid: conflicts.length === 0,
    usedColorCount,
    chromaticNumber: preset.chromaticNumber,
    maxDegree,
    greedyBound: maxDegree + 1,
  };
}

const BIPARTITE_PRESETS = {
  'complete-ok': {
    left: ['1', '2', '3', '4'],
    right: ['A', 'B', 'C', 'D'],
    edges: [
      [0, 0],
      [0, 2],
      [1, 1],
      [2, 0],
      [2, 1],
      [3, 2],
      [3, 3],
    ],
  },
  'hall-fail': {
    left: ['1', '2', '3', '4'],
    right: ['A', 'B', 'C', 'D'],
    edges: [
      [0, 0],
      [0, 1],
      [1, 0],
      [2, 1],
      [3, 1],
      [3, 2],
      [3, 3],
    ],
  },
  'regular-ok': {
    left: ['1', '2', '3', '4'],
    right: ['A', 'B', 'C', 'D'],
    edges: [
      [0, 0],
      [0, 1],
      [1, 1],
      [1, 2],
      [2, 2],
      [2, 3],
      [3, 3],
      [3, 0],
    ],
  },
};

export function computeBipartiteMatching(presetKeyIn) {
  const key = Object.prototype.hasOwnProperty.call(BIPARTITE_PRESETS, presetKeyIn) ? presetKeyIn : 'complete-ok';
  const preset = BIPARTITE_PRESETS[key];
  const nL = preset.left.length;
  const nR = preset.right.length;
  const adj = Array.from({ length: nL }, () => []);
  for (const [u, v] of preset.edges) adj[u].push(v);

  // Maximum bipartite matching via augmenting DFS
  const matchR = new Array(nR).fill(-1);
  const dfs = (u, visited) => {
    for (const v of adj[u]) {
      if (visited[v]) continue;
      visited[v] = true;
      if (matchR[v] === -1 || dfs(matchR[v], visited)) {
        matchR[v] = u;
        return true;
      }
    }
    return false;
  };

  for (let u = 0; u < nL; u++) {
    dfs(u, new Array(nR).fill(false));
  }

  const matching = [];
  for (let v = 0; v < nR; v++) {
    if (matchR[v] !== -1) matching.push([matchR[v], v]);
  }
  matching.sort((a, b) => a[0] - b[0]);

  // Exhaustively verify Hall's condition over all nonempty subsets S of X
  let violatingSubset = null;
  let violatingNeighbors = null;
  for (let mask = 1; mask < 1 << nL; mask++) {
    const subset = [];
    const nbrSet = new Set();
    for (let u = 0; u < nL; u++) {
      if ((mask & (1 << u)) !== 0) {
        subset.push(u);
        for (const v of adj[u]) nbrSet.add(v);
      }
    }
    if (nbrSet.size < subset.length) {
      if (!violatingSubset || subset.length < violatingSubset.length) {
        violatingSubset = subset;
        violatingNeighbors = Array.from(nbrSet).sort((a, b) => a - b);
      }
    }
  }

  const hallHolds = violatingSubset === null;

  return {
    presetKey: key,
    left: preset.left,
    right: preset.right,
    edges: preset.edges,
    matching,
    matchingSize: matching.length,
    isComplete: matching.length === nL,
    hallHolds,
    violatingSubset,
    violatingNeighbors,
  };
}

const DIJKSTRA_GRAPH = {
  vertices: [
    { id: 'A', x: 94, y: 124 },
    { id: 'B', x: 244, y: 46 },
    { id: 'C', x: 244, y: 202 },
    { id: 'D', x: 432, y: 46 },
    { id: 'E', x: 432, y: 202 },
    { id: 'F', x: 586, y: 124 },
  ],
  edges: [
    { u: 0, v: 1, w: 4 },
    { u: 0, v: 2, w: 2 },
    { u: 2, v: 1, w: 1 },
    { u: 1, v: 3, w: 5 },
    { u: 2, v: 4, w: 9 },
    { u: 1, v: 4, w: 10 },
    { u: 3, v: 4, w: 2 },
    { u: 3, v: 5, w: 6 },
    { u: 4, v: 5, w: 3 },
  ],
};

export function computeDijkstraSteps(stepIn) {
  const n = DIJKSTRA_GRAPH.vertices.length;
  const adj = Array.from({ length: n }, () => []);
  for (const e of DIJKSTRA_GRAPH.edges) {
    adj[e.u].push({ to: e.v, w: e.w });
    adj[e.v].push({ to: e.u, w: e.w });
  }

  const snapshots = [];
  const dist = new Array(n).fill(Infinity);
  const prev = new Array(n).fill(-1);
  const settled = [];
  const settledSet = new Set();
  dist[0] = 0;

  snapshots.push({
    step: 0,
    activeVertex: null,
    settled: [],
    dist: [...dist],
    prev: [...prev],
  });

  for (let iter = 1; iter <= n; iter++) {
    let best = -1;
    for (let i = 0; i < n; i++) {
      if (!settledSet.has(i) && (best === -1 || dist[i] < dist[best])) {
        best = i;
      }
    }
    if (best === -1 || dist[best] === Infinity) break;
    settledSet.add(best);
    settled.push(best);
    for (const { to, w } of adj[best]) {
      if (!settledSet.has(to) && dist[best] + w < dist[to]) {
        dist[to] = dist[best] + w;
        prev[to] = best;
      }
    }
    snapshots.push({
      step: iter,
      activeVertex: best,
      settled: [...settled],
      dist: [...dist],
      prev: [...prev],
    });
  }

  const maxSteps = snapshots.length - 1;
  const stepRaw = stepIn === undefined ? maxSteps : Number(stepIn);
  const step = Number.isFinite(stepRaw) ? Math.max(0, Math.min(maxSteps, Math.round(stepRaw))) : maxSteps;
  const cur = snapshots[step];

  // Reconstruct shortest path from A (0) to F (5)
  const pathToF = [];
  if (cur.dist[5] < Infinity) {
    let node = 5;
    while (node !== -1) {
      pathToF.unshift(node);
      node = cur.prev[node];
    }
  }

  return {
    step,
    maxSteps,
    activeVertex: cur.activeVertex,
    settled: cur.settled,
    dist: cur.dist,
    prev: cur.prev,
    pathToF,
    totalDistToF: cur.dist[5],
    vertices: DIJKSTRA_GRAPH.vertices,
    edges: DIJKSTRA_GRAPH.edges,
  };
}

// ============================================================================
// HTML Markup Renderers
// ============================================================================

export function renderDiscrete2InteractiveMarkup(type, headerHtml, lang, ui, escapeHtml) {
  const isBg = lang !== 'en';

  if (type === 'crt-system-lab') {
    const lblPresets = isBg ? 'Примери:' : 'Presets:';
    return `
      <div class="mm-lab" data-lab="crt-system-lab">
        ${headerHtml}
        <div class="mm-lab-controls">
          <label class="mm-field">a = <input type="number" id="mm-crt-a" value="2" min="0" max="8" /></label>
          <label class="mm-field">m = <input type="number" id="mm-crt-m" value="3" min="2" max="9" /></label>
          <label class="mm-field">b = <input type="number" id="mm-crt-b" value="3" min="0" max="8" /></label>
          <label class="mm-field">n = <input type="number" id="mm-crt-n" value="5" min="2" max="9" /></label>
          <div class="mm-div-presets" role="group" aria-label="${escapeHtml(lblPresets)}">
            <span class="mm-div-presets-label">${escapeHtml(lblPresets)}</span>
            <button type="button" class="mm-preset-btn" data-crt="2,3,3,5">${escapeHtml(isBg ? 'Сун Дзъ (3, 5)' : 'Sunzi (3, 5)')}</button>
            <button type="button" class="mm-preset-btn" data-crt="1,4,4,5">mod 4, 5</button>
            <button type="button" class="mm-preset-btn" data-crt="1,4,2,6">${escapeHtml(isBg ? 'Невъзможна (4, 6)' : 'Impossible (4, 6)')}</button>
          </div>
        </div>
        <div class="mm-lab-display">
          <div id="mm-crt-formula"></div>
          <div class="mm-peano-note" id="mm-crt-note"></div>
          <div class="mm-geo-stage" id="mm-crt-svg-wrap"></div>
        </div>
      </div>
    `;
  }

  if (type === 'fermat-mod-lab') {
    const lblPrime = isBg ? 'Просто p:' : 'Prime p:';
    const lblPresets = isBg ? 'Примери:' : 'Examples:';
    return `
      <div class="mm-lab" data-lab="fermat-mod-lab">
        ${headerHtml}
        <div class="mm-lab-controls">
          <label class="mm-field">a = <input type="number" id="mm-flt-a" value="3" min="1" max="12" /></label>
          <label class="mm-field">${escapeHtml(lblPrime)}
            <select id="mm-flt-p">
              <option value="5">5</option>
              <option value="7" selected>7</option>
              <option value="11">11</option>
              <option value="13">13</option>
            </select>
          </label>
          <div class="mm-div-presets" role="group" aria-label="${escapeHtml(lblPresets)}">
            <span class="mm-div-presets-label">${escapeHtml(lblPresets)}</span>
            <button type="button" class="mm-preset-btn" data-flt="3,7">3^k mod 7</button>
            <button type="button" class="mm-preset-btn" data-flt="2,11">2^k mod 11</button>
            <button type="button" class="mm-preset-btn" data-flt="5,13">5^k mod 13</button>
          </div>
        </div>
        <div class="mm-lab-display">
          <div id="mm-flt-formula"></div>
          <div class="mm-peano-note" id="mm-flt-note"></div>
          <div class="mm-geo-stage" id="mm-flt-svg-wrap"></div>
        </div>
      </div>
    `;
  }

  if (type === 'binary-search-lab') {
    const lblTarget = isBg ? 'Търсено число:' : 'Target value:';
    const lblPresets = isBg ? 'Примери:' : 'Targets:';
    return `
      <div class="mm-lab" data-lab="binary-search-lab">
        ${headerHtml}
        <div class="mm-lab-controls">
          <label class="mm-field">${escapeHtml(lblTarget)} <input type="number" id="mm-bs-target" value="23" min="0" max="99" /></label>
          <div class="mm-div-presets" role="group" aria-label="${escapeHtml(lblPresets)}">
            <span class="mm-div-presets-label">${escapeHtml(lblPresets)}</span>
            <button type="button" class="mm-preset-btn" data-bs="23">23</button>
            <button type="button" class="mm-preset-btn" data-bs="91">${escapeHtml(isBg ? '91 (край)' : '91 (end)')}</button>
            <button type="button" class="mm-preset-btn" data-bs="29">${escapeHtml(isBg ? '29 (среда)' : '29 (mid)')}</button>
            <button type="button" class="mm-preset-btn" data-bs="40">${escapeHtml(isBg ? '40 (липсва)' : '40 (missing)')}</button>
          </div>
        </div>
        <div class="mm-lab-display">
          <div id="mm-bs-formula"></div>
          <div class="mm-peano-note" id="mm-bs-note"></div>
          <div class="mm-geo-stage" id="mm-bs-svg-wrap"></div>
        </div>
      </div>
    `;
  }

  if (type === 'graph-coloring-lab') {
    const lblPresets = isBg ? 'Граф:' : 'Graph:';
    return `
      <div class="mm-lab" data-lab="graph-coloring-lab">
        ${headerHtml}
        <div class="mm-lab-controls">
          <div class="mm-div-presets" role="group" aria-label="${escapeHtml(lblPresets)}">
            <span class="mm-div-presets-label">${escapeHtml(lblPresets)}</span>
            <button type="button" class="mm-preset-btn" data-gcol="wheel5">${escapeHtml(isBg ? 'Колело W₅' : 'Wheel W₅')}</button>
            <button type="button" class="mm-preset-btn" data-gcol="cycle5">${escapeHtml(isBg ? 'Нечетен C₅' : 'Odd C₅')}</button>
            <button type="button" class="mm-preset-btn" data-gcol="cycle6">${escapeHtml(isBg ? 'Четен C₆' : 'Even C₆')}</button>
            <button type="button" class="mm-preset-btn" data-gcol="house">${escapeHtml(isBg ? 'Къща' : 'House')}</button>
          </div>
          <button type="button" class="mm-preset-btn" id="mm-gcol-greedy">${escapeHtml(isBg ? 'Алчно оцветяване' : 'Greedy coloring')}</button>
        </div>
        <div class="mm-lab-display">
          <div id="mm-gcol-formula"></div>
          <div class="mm-peano-note" id="mm-gcol-note"></div>
          <div class="mm-geo-stage" id="mm-gcol-svg-wrap"></div>
        </div>
      </div>
    `;
  }

  if (type === 'bipartite-matching-lab') {
    const lblPresets = isBg ? 'Сценарий:' : 'Scenario:';
    return `
      <div class="mm-lab" data-lab="bipartite-matching-lab">
        ${headerHtml}
        <div class="mm-lab-controls">
          <div class="mm-div-presets" role="group" aria-label="${escapeHtml(lblPresets)}">
            <span class="mm-div-presets-label">${escapeHtml(lblPresets)}</span>
            <button type="button" class="mm-preset-btn" data-bip="complete-ok">${escapeHtml(isBg ? 'Пълно сдвояване' : 'Complete matching')}</button>
            <button type="button" class="mm-preset-btn" data-bip="hall-fail">${escapeHtml(isBg ? 'Нарушен Хол' : 'Hall violated')}</button>
            <button type="button" class="mm-preset-btn" data-bip="regular-ok">${escapeHtml(isBg ? '2-регулярен граф' : '2-regular graph')}</button>
          </div>
        </div>
        <div class="mm-lab-display">
          <div id="mm-bip-formula"></div>
          <div class="mm-peano-note" id="mm-bip-note"></div>
          <div class="mm-geo-stage" id="mm-bip-svg-wrap"></div>
        </div>
      </div>
    `;
  }

  if (type === 'dijkstra-path-lab') {
    const lblStep = isBg ? 'Стъпка на Дейкстра:' : 'Dijkstra step:';
    const lblQuick = isBg ? 'Преход:' : 'Jump:';
    return `
      <div class="mm-lab" data-lab="dijkstra-path-lab">
        ${headerHtml}
        <div class="mm-lab-controls">
          <label class="mm-field">${escapeHtml(lblStep)} <input type="number" id="mm-dijk-step" value="6" min="0" max="6" step="1" /></label>
          <div class="mm-div-presets" role="group" aria-label="${escapeHtml(lblQuick)}">
            <span class="mm-div-presets-label">${escapeHtml(lblQuick)}</span>
            <button type="button" class="mm-preset-btn" data-dijk="0">${escapeHtml(isBg ? 'Начало' : 'Start')}</button>
            <button type="button" class="mm-preset-btn" data-dijk="3">${escapeHtml(isBg ? 'Стъпка 3' : 'Step 3')}</button>
            <button type="button" class="mm-preset-btn" data-dijk="6">${escapeHtml(isBg ? 'Край (A → F)' : 'Final (A → F)')}</button>
          </div>
        </div>
        <div class="mm-lab-display">
          <div id="mm-dijk-formula"></div>
          <div class="mm-peano-note" id="mm-dijk-note"></div>
          <div class="mm-geo-stage" id="mm-dijk-svg-wrap"></div>
        </div>
      </div>
    `;
  }

  return '';
}

// ============================================================================
// Interactive Lab Binders
// ============================================================================

export function bindDiscrete2InteractiveLab(type, lang, renderMath, renderLabNote = renderMath) {
  const isBg = lang !== 'en';

  if (type === 'crt-system-lab') {
    const aEl = document.getElementById('mm-crt-a');
    const mEl = document.getElementById('mm-crt-m');
    const bEl = document.getElementById('mm-crt-b');
    const nEl = document.getElementById('mm-crt-n');
    const formulaEl = document.getElementById('mm-crt-formula');
    const noteEl = document.getElementById('mm-crt-note');
    const svgWrap = document.getElementById('mm-crt-svg-wrap');

    const update = () => {
      const data = computeCrtSystem(aEl?.value, mEl?.value, bEl?.value, nEl?.value);
      if (formulaEl) {
        const rhs =
          data.coprime
            ? String.raw`x \equiv ${data.solution} \pmod{${data.M}}`
            : data.solution !== null
              ? String.raw`x = ${data.solution}\ (\gcd = ${data.gcd})`
              : isBg
                ? String.raw`\text{няма решение}\ (\gcd(${data.m}, ${data.n}) = ${data.gcd} > 1)`
                : String.raw`\text{no solution}\ (\gcd(${data.m}, ${data.n}) = ${data.gcd} > 1)`;
        formulaEl.innerHTML = renderMath(
          String.raw`$$x \equiv ${data.a} \pmod{${data.m}},\quad x \equiv ${data.b} \pmod{${data.n}} \implies ${rhs}$$`
        );
      }
      if (noteEl) {
        const msg = data.coprime
          ? isBg
            ? String.raw`Понеже $\gcd(${data.m}, ${data.n}) = 1$, всяко число от $0$ до $${data.M - 1}$ заема уникална клетка $(x \bmod ${data.m},\ x \bmod ${data.n})$. Единственото решение е **$x = ${data.solution}$**.`
            : String.raw`Because $\gcd(${data.m}, ${data.n}) = 1$, each integer from $0$ to $${data.M - 1}$ fills a unique cell $(x \bmod ${data.m},\ x \bmod ${data.n})$. The unique solution is **$x = ${data.solution}$**.`
          : isBg
            ? String.raw`Модулите $${data.m}$ и $${data.n}$ имат общ делител $\gcd = ${data.gcd} > 1$, затова решетката има празни клетки и Китайската теорема не гарантира единствено решение.`
            : String.raw`Moduli $${data.m}$ and $${data.n}$ share common factor $\gcd = ${data.gcd} > 1$, leaving empty cells in the remainder grid.`;
        noteEl.innerHTML = renderLabNote(msg);
      }
      if (svgWrap) {
        const cellW = Math.min(76, Math.floor(480 / data.n));
        const cellH = Math.min(44, Math.floor(200 / data.m));
        const startX = Math.round((680 - data.n * cellW) / 2) + 22;
        const startY = 48;

        const gridVal = Array.from({ length: data.m }, () => new Array(data.n).fill(null));
        for (let x = 0; x < data.M; x++) {
          const r = x % data.m;
          const c = x % data.n;
          if (gridVal[r][c] === null) gridVal[r][c] = x;
        }

        const colHeaders = Array.from({ length: data.n }, (_, c) => {
          const cx = startX + c * cellW + cellW / 2;
          return `<text x="${cx}" y="34" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12.5" font-weight="700" fill="${c === data.b ? '#c45624' : '#626778'}">${c}</text>`;
        }).join('');

        const rowHeaders = Array.from({ length: data.m }, (_, r) => {
          const cy = startY + r * cellH + cellH / 2 + 4.5;
          return `<text x="${startX - 18}" y="${cy}" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12.5" font-weight="700" fill="${r === data.a ? '#c45624' : '#626778'}">${r}</text>`;
        }).join('');

        let cells = '';
        for (let r = 0; r < data.m; r++) {
          for (let c = 0; c < data.n; c++) {
            const x = startX + c * cellW;
            const y = startY + r * cellH;
            const v = gridVal[r][c];
            const isTarget = r === data.a && c === data.b;
            const inCross = r === data.a || c === data.b;
            const fill = isTarget
              ? v !== null
                ? '#e06d38'
                : '#1c1e2a'
              : inCross
                ? '#fef3ec'
                : v === null
                  ? '#f1f3f7'
                  : '#ffffff';
            const txtColor = isTarget ? '#ffffff' : v === null ? '#b0b6c6' : '#1c1e2a';
            cells += `
              <rect x="${x + 2.5}" y="${y + 2.5}" width="${cellW - 5}" height="${cellH - 5}" rx="6" fill="${fill}" stroke="${isTarget ? '#c45624' : '#e3e6ed'}" stroke-width="${isTarget ? 2 : 1}" />
              <text x="${x + cellW / 2}" y="${y + cellH / 2 + 4.5}" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="13" font-weight="700" fill="${txtColor}">${v === null ? '×' : v}</text>
            `;
          }
        }

        const svgH = startY + data.m * cellH + 22;
        svgWrap.innerHTML = `
          <svg class="mm-geo-svg" viewBox="0 0 680 ${svgH}" role="img" aria-label="${isBg ? 'Решетка на остатъците по модул m и n' : 'Remainder grid modulo m and n'}">
            <rect x="0" y="0" width="680" height="${svgH}" rx="10" fill="#ffffff" />
            <text x="${startX + (data.n * cellW) / 2}" y="17" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#626778">x mod ${data.n}</text>
            <text x="${startX - 54}" y="${startY + (data.m * cellH) / 2 + 4.5}" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#626778">mod ${data.m}</text>
            ${colHeaders}
            ${rowHeaders}
            ${cells}
          </svg>
        `;
      }
    };

    [aEl, mEl, bEl, nEl].forEach((el) => el?.addEventListener('input', update));
    document.querySelectorAll('[data-crt]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const [a, m, b, n] = (btn.getAttribute('data-crt') || '2,3,3,5').split(',');
        if (aEl) aEl.value = a;
        if (mEl) mEl.value = m;
        if (bEl) bEl.value = b;
        if (nEl) nEl.value = n;
        update();
      });
    });

    update();
    return;
  }

  if (type === 'fermat-mod-lab') {
    const aEl = document.getElementById('mm-flt-a');
    const pEl = document.getElementById('mm-flt-p');
    const formulaEl = document.getElementById('mm-flt-formula');
    const noteEl = document.getElementById('mm-flt-note');
    const svgWrap = document.getElementById('mm-flt-svg-wrap');

    const update = () => {
      const data = computeFermatPowers(aEl?.value, pEl?.value);
      if (aEl) aEl.value = String(data.a);

      if (formulaEl) {
        formulaEl.innerHTML = renderMath(
          String.raw`$$${data.a}^{${data.p - 1}} \equiv ${data.fermatVal} \pmod{${data.p}},\qquad ${data.a}^{-1} \equiv ${data.a}^{${data.p - 2}} \equiv ${data.inverse} \pmod{${data.p}}$$`
        );
      }
      if (noteEl) {
        const msg = isBg
          ? String.raw`Степените на $${data.a}$ по модул простото $${data.p}$ затварят цикъл с дължина **${data.order}** (делител на $p - 1 = ${data.p - 1}$), а при показател $p - 1 = ${data.p - 1}$ винаги получаваме **$1$**.`
          : String.raw`Powers of $${data.a}$ modulo prime $${data.p}$ form a cycle of length **${data.order}** (a divisor of $p - 1 = ${data.p - 1}$), always landing on **$1$** at exponent $p - 1 = ${data.p - 1}$.`;
        noteEl.innerHTML = renderLabNote(msg);
      }

      if (svgWrap) {
        const count = data.powers.length;
        const boxW = Math.min(48, Math.floor(600 / count));
        const gap = 6;
        const totalW = count * boxW + (count - 1) * gap;
        const startX = Math.round((680 - totalW) / 2);

        const boxes = data.powers
          .map((item, idx) => {
            const x = startX + idx * (boxW + gap);
            const isLast = item.exp === data.p - 1;
            const isOne = item.val === 1;
            const fill = isLast ? '#e06d38' : isOne ? '#fef3ec' : '#f7f8fa';
            const stroke = isLast || isOne ? '#e06d38' : '#e3e6ed';
            const valColor = isLast ? '#ffffff' : isOne ? '#c45624' : '#1c1e2a';
            const expColor = isLast ? '#fef3ec' : '#626778';
            return `
              <rect x="${x}" y="54" width="${boxW}" height="82" rx="8" fill="${fill}" stroke="${stroke}" stroke-width="${isLast ? 2 : 1.2}" />
              <text x="${x + boxW / 2}" y="78" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="600" fill="${expColor}">k=${item.exp}</text>
              <line x1="${x + 8}" y1="88" x2="${x + boxW - 8}" y2="88" stroke="${isLast ? 'rgba(255,255,255,0.3)' : '#e3e6ed'}" />
              <text x="${x + boxW / 2}" y="118" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="16" font-weight="700" fill="${valColor}">${item.val}</text>
            `;
          })
          .join('');

        svgWrap.innerHTML = `
          <svg class="mm-geo-svg" viewBox="0 0 680 170" role="img" aria-label="${isBg ? 'Степени по прост модул' : 'Powers modulo a prime'}">
            <rect x="0" y="0" width="680" height="170" rx="10" fill="#ffffff" />
            <text x="340" y="32" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12.5" font-weight="700" fill="#1c1e2a">${data.a}^k mod ${data.p}  (k = 1 … ${data.p - 1})</text>
            ${boxes}
          </svg>
        `;
      }
    };

    aEl?.addEventListener('input', update);
    pEl?.addEventListener('change', update);
    document.querySelectorAll('[data-flt]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const [a, p] = (btn.getAttribute('data-flt') || '3,7').split(',');
        if (aEl) aEl.value = a;
        if (pEl) pEl.value = p;
        update();
      });
    });

    update();
    return;
  }

  if (type === 'binary-search-lab') {
    const targetEl = document.getElementById('mm-bs-target');
    const formulaEl = document.getElementById('mm-bs-formula');
    const noteEl = document.getElementById('mm-bs-note');
    const svgWrap = document.getElementById('mm-bs-svg-wrap');

    const update = () => {
      const data = computeBinarySearchTrace(targetEl?.value ?? 23);

      if (formulaEl) {
        const stepsLbl = isBg ? 'стъпки' : 'steps';
        formulaEl.innerHTML = renderMath(
          String.raw`$$n = ${data.arr.length},\quad \text{${stepsLbl}} = ${data.comparisons} \le \lfloor \log_2 ${data.arr.length} \rfloor + 1 = ${data.maxBound}$$`
        );
      }
      if (noteEl) {
        const foundMsg =
          data.foundIndex >= 0
            ? isBg
              ? String.raw`Числото **$${data.target}$** е намерено на индекс **${data.foundIndex}** само за **${data.comparisons}** сравнения (линейното търсене би направило **${data.linearSteps}**).`
              : String.raw`Target **$${data.target}$** was found at index **${data.foundIndex}** in just **${data.comparisons}** comparisons (linear search would take **${data.linearSteps}**).`
            : isBg
              ? String.raw`Числото **$${data.target}$** не присъства в масива: това е установено за **${data.comparisons}** сравнения вместо **${data.arr.length}**.`
              : String.raw`Target **$${data.target}$** is absent from the array, proven in **${data.comparisons}** comparisons instead of **${data.arr.length}**.`;
        noteEl.innerHTML = renderLabNote(foundMsg);
      }

      if (svgWrap) {
        const n = data.arr.length;
        const cellW = 34;
        const gap = 3;
        const startX = 56;
        const rowH = 44;
        const topY = 32;

        const rowsSvg = data.steps
          .map((st, rIdx) => {
            const y = topY + rIdx * rowH;
            const cells = data.arr
              .map((val, i) => {
                const x = startX + i * (cellW + gap);
                const inRange = i >= st.low && i <= st.high;
                const isMid = i === st.mid;
                const isFound = isMid && st.decision === 'found';
                const fill = isFound ? '#e06d38' : isMid ? '#1c1e2a' : inRange ? '#ffffff' : '#f4f5f8';
                const stroke = isFound ? '#c45624' : isMid ? '#1c1e2a' : inRange ? '#cfd5e2' : '#eceef3';
                const txt = isFound || isMid ? '#ffffff' : inRange ? '#1c1e2a' : '#c0c5d2';
                return `
                  <rect x="${x}" y="${y}" width="${cellW}" height="30" rx="5" fill="${fill}" stroke="${stroke}" stroke-width="${isMid ? 1.6 : 1}" />
                  <text x="${x + cellW / 2}" y="${y + 19}" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="${txt}">${val}</text>
                `;
              })
              .join('');
            return `
              <text x="28" y="${y + 19}" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="#626778">#${st.step}</text>
              ${cells}
            `;
          })
          .join('');

        const svgH = topY + data.steps.length * rowH + 16;
        svgWrap.innerHTML = `
          <svg class="mm-geo-svg" viewBox="0 0 680 ${svgH}" role="img" aria-label="${isBg ? 'Стъпки на двоичното търсене' : 'Binary search trace'}">
            <rect x="0" y="0" width="680" height="${svgH}" rx="10" fill="#ffffff" />
            <text x="340" y="18" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-size="11" font-weight="600" fill="#626778">${
              isBg ? 'Активен интервал [L, R] и проверен среден елемент на всяка стъпка' : 'Active window [L, R] and inspected midpoint at each step'
            }</text>
            ${rowsSvg}
          </svg>
        `;
      }
    };

    targetEl?.addEventListener('input', update);
    document.querySelectorAll('[data-bs]').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (targetEl) targetEl.value = btn.getAttribute('data-bs') || '23';
        update();
      });
    });

    update();
    return;
  }

  if (type === 'graph-coloring-lab') {
    const formulaEl = document.getElementById('mm-gcol-formula');
    const noteEl = document.getElementById('mm-gcol-note');
    const svgWrap = document.getElementById('mm-gcol-svg-wrap');
    const greedyBtn = document.getElementById('mm-gcol-greedy');

    const palette = [
      { fill: '#1c1e2a', label: '1' },
      { fill: '#e06d38', label: '2' },
      { fill: '#2d7a6e', label: '3' },
      { fill: '#4a6491', label: '4' },
    ];

    let presetKey = 'wheel5';
    let currentColors = computeGraphColoring(presetKey).colors;

    const update = () => {
      const data = computeGraphColoring(presetKey, currentColors);
      currentColors = [...data.colors];

      if (formulaEl) {
        const colorsLbl = isBg ? 'използвани цветове' : 'colors used';
        formulaEl.innerHTML = renderMath(
          String.raw`$$\chi(G) = ${data.chromaticNumber},\qquad \text{${colorsLbl}} = ${data.usedColorCount},\qquad \Delta(G) + 1 = ${data.greedyBound}$$`
        );
      }
      if (noteEl) {
        const msg = data.isValid
          ? isBg
            ? String.raw`**Валидно оцветяване** без нито един конфликт по ребрата. Щракни върху връх, за да смениш цвета му (от $1$ до $4$).`
            : String.raw`**Valid proper coloring** with zero conflicting edges. Click any vertex to cycle its color ($1$ through $4$).`
          : isBg
            ? String.raw`Открити са **${data.conflicts.length}** конфликтни ребра (оцветени в червено), чиито два края имат един и същи цвят. Щракни върху връх, за да оправиш конфликта.`
            : String.raw`Found **${data.conflicts.length}** conflicting edge(s) highlighted in red where both endpoints share a color. Click a vertex to resolve.`;
        noteEl.innerHTML = renderLabNote(msg);
      }

      if (svgWrap) {
        const conflictKeys = new Set(data.conflicts.map(([u, v]) => `${u}-${v}`));
        const edgesSvg = data.edges
          .map(([u, v]) => {
            const p1 = data.vertices[u];
            const p2 = data.vertices[v];
            const bad = conflictKeys.has(`${u}-${v}`);
            return `<line x1="${p1.x}" y1="${p1.y}" x2="${p2.x}" y2="${p2.y}" stroke="${bad ? '#c92a2a' : '#9aa1b4'}" stroke-width="${bad ? 3.5 : 2.1}" stroke-dasharray="${bad ? '5 3' : ''}" />`;
          })
          .join('');

        const nodesSvg = data.vertices
          .map((v, i) => {
            const col = palette[data.colors[i] % palette.length];
            return `
              <g data-gcol-node="${i}" style="cursor:pointer">
                <circle cx="${v.x}" cy="${v.y}" r="20" fill="${col.fill}" stroke="#ffffff" stroke-width="2.5" />
                <text x="${v.x}" y="${v.y - 1}" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#ffffff">${v.id}</text>
                <text x="${v.x}" y="${v.y + 12}" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="9.5" font-weight="600" fill="#f7f8fa">c=${col.label}</text>
              </g>
            `;
          })
          .join('');

        svgWrap.innerHTML = `
          <svg class="mm-geo-svg" viewBox="0 0 680 248" role="img" aria-label="${isBg ? 'Интерактивно оцветяване на граф' : 'Interactive graph coloring'}">
            <rect x="0" y="0" width="680" height="248" rx="10" fill="#ffffff" />
            ${edgesSvg}
            ${nodesSvg}
          </svg>
        `;

        svgWrap.querySelectorAll('[data-gcol-node]').forEach((g) => {
          g.addEventListener('click', () => {
            const idx = Number(g.getAttribute('data-gcol-node'));
            currentColors[idx] = (currentColors[idx] + 1) % 4;
            update();
          });
        });
      }
    };

    document.querySelectorAll('[data-gcol]').forEach((btn) => {
      btn.addEventListener('click', () => {
        presetKey = btn.getAttribute('data-gcol') || 'wheel5';
        currentColors = computeGraphColoring(presetKey).colors;
        update();
      });
    });
    greedyBtn?.addEventListener('click', () => {
      currentColors = computeGraphColoring(presetKey).colors;
      update();
    });

    update();
    return;
  }

  if (type === 'bipartite-matching-lab') {
    const formulaEl = document.getElementById('mm-bip-formula');
    const noteEl = document.getElementById('mm-bip-note');
    const svgWrap = document.getElementById('mm-bip-svg-wrap');

    let presetKey = 'complete-ok';

    const update = () => {
      const data = computeBipartiteMatching(presetKey);

      if (formulaEl) {
        const hallLatex = data.hallHolds
          ? String.raw`\forall S \subseteq X:\ |N(S)| \ge |S| \implies |M_{\max}| = ${data.matchingSize} = |X|`
          : String.raw`S = \{${data.violatingSubset.map((i) => data.left[i]).join(',')}\},\quad |N(S)| = ${data.violatingNeighbors.length} < ${data.violatingSubset.length} = |S|`;
        formulaEl.innerHTML = renderMath(`$$${hallLatex}$$`);
      }

      if (noteEl) {
        const msg = data.hallHolds
          ? isBg
            ? String.raw`Условието на Хол е изпълнено за всички подмножества: **пълното сдвояване** (медните линии) покрива всички **${data.left.length}** върха от $X$.`
            : String.raw`Hall’s condition holds for every subset: the **complete matching** (copper edges) covers all **${data.left.length}** vertices in $X$.`
          : isBg
            ? String.raw`Подмножеството $S = \{${data.violatingSubset.map((i) => data.left[i]).join(', ')}\}$ има общо само **${data.violatingNeighbors.length}** съседа ($N(S) = \{${data.violatingNeighbors.map((i) => data.right[i]).join(', ')}\}$), затова пълно сдвояване **не съществува** (максимум **${data.matchingSize}** двойки).`
            : String.raw`Subset $S = \{${data.violatingSubset.map((i) => data.left[i]).join(', ')}\}$ reaches only **${data.violatingNeighbors.length}** neighbors ($N(S) = \{${data.violatingNeighbors.map((i) => data.right[i]).join(', ')}\}$), so no complete matching **exists** (maximum **${data.matchingSize}** pairs).`;
        noteEl.innerHTML = renderLabNote(msg);
      }

      if (svgWrap) {
        const leftX = 210;
        const rightX = 470;
        const yPos = [56, 108, 160, 212];
        const matchSet = new Set(data.matching.map(([u, v]) => `${u}-${v}`));
        const badS = new Set(data.violatingSubset || []);
        const badN = new Set(data.violatingNeighbors || []);

        const edgesSvg = data.edges
          .map(([u, v]) => {
            const isM = matchSet.has(`${u}-${v}`);
            return `<line x1="${leftX}" y1="${yPos[u]}" x2="${rightX}" y2="${yPos[v]}" stroke="${isM ? '#e06d38' : '#d5d9e4'}" stroke-width="${isM ? 3.4 : 1.7}" />`;
          })
          .join('');

        const leftSvg = data.left
          .map((lbl, i) => {
            const isBad = badS.has(i);
            return `
              <circle cx="${leftX}" cy="${yPos[i]}" r="17" fill="${isBad ? '#c92a2a' : '#1c1e2a'}" stroke="#ffffff" stroke-width="2.5" />
              <text x="${leftX}" y="${yPos[i] + 4.5}" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="13" font-weight="700" fill="#ffffff">${lbl}</text>
            `;
          })
          .join('');

        const rightSvg = data.right
          .map((lbl, i) => {
            const isBad = badN.has(i);
            return `
              <circle cx="${rightX}" cy="${yPos[i]}" r="17" fill="${isBad ? '#e06d38' : '#1c1e2a'}" stroke="#ffffff" stroke-width="2.5" />
              <text x="${rightX}" y="${yPos[i] + 4.5}" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="13" font-weight="700" fill="#ffffff">${lbl}</text>
            `;
          })
          .join('');

        svgWrap.innerHTML = `
          <svg class="mm-geo-svg" viewBox="0 0 680 248" role="img" aria-label="${isBg ? 'Двуделен граф и сдвояване по Хол' : 'Bipartite graph and Hall matching'}">
            <rect x="0" y="0" width="680" height="248" rx="10" fill="#ffffff" />
            <text x="${leftX}" y="26" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12.5" font-weight="700" fill="#1c1e2a">${isBg ? 'Група X' : 'Set X'}</text>
            <text x="${rightX}" y="26" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12.5" font-weight="700" fill="#1c1e2a">${isBg ? 'Група Y' : 'Set Y'}</text>
            ${edgesSvg}
            ${leftSvg}
            ${rightSvg}
          </svg>
        `;
      }
    };

    document.querySelectorAll('[data-bip]').forEach((btn) => {
      btn.addEventListener('click', () => {
        presetKey = btn.getAttribute('data-bip') || 'complete-ok';
        update();
      });
    });

    update();
    return;
  }

  if (type === 'dijkstra-path-lab') {
    const stepEl = document.getElementById('mm-dijk-step');
    const formulaEl = document.getElementById('mm-dijk-formula');
    const noteEl = document.getElementById('mm-dijk-note');
    const svgWrap = document.getElementById('mm-dijk-svg-wrap');

    const update = () => {
      const data = computeDijkstraSteps(stepEl?.value ?? 6);
      if (stepEl) stepEl.value = String(data.step);

      const pathStr = data.pathToF.length
        ? data.pathToF.map((i) => data.vertices[i].id).join(' \\to ')
        : '\\text{...}';
      const distF = data.totalDistToF < Infinity ? String(data.totalDistToF) : '\\infty';

      if (formulaEl) {
        formulaEl.innerHTML = renderMath(
          String.raw`$$S = \{${data.settled.map((i) => data.vertices[i].id).join(', ')}\},\qquad d[F] = ${distF},\qquad P^* : ${pathStr}$$`
        );
      }
      if (noteEl) {
        const msg =
          data.step === 0
            ? isBg
              ? String.raw`Начално състояние: $d[A] = 0$, а всички останали разстояния са $+\infty$. Увеличи стъпката, за да проследиш Дейкстра.`
              : String.raw`Initial state: $d[A] = 0$ and all other distances start at $+\infty$. Advance the step to trace Dijkstra.`
            : isBg
              ? String.raw`Стъпка **${data.step}**: окончателно фиксиран връх **${data.vertices[data.activeVertex].id}** с най-кратко разстояние **$d = ${data.dist[data.activeVertex]}$** и релаксирани изходящи ребра.`
              : String.raw`Step **${data.step}**: settled vertex **${data.vertices[data.activeVertex].id}** with finalized shortest distance **$d = ${data.dist[data.activeVertex]}$** and relaxed its neighbors.`;
        noteEl.innerHTML = renderLabNote(msg);
      }

      if (svgWrap) {
        const settledSet = new Set(data.settled);
        const pathEdgeSet = new Set();
        for (let i = 0; i < data.pathToF.length - 1; i++) {
          const a = Math.min(data.pathToF[i], data.pathToF[i + 1]);
          const b = Math.max(data.pathToF[i], data.pathToF[i + 1]);
          pathEdgeSet.add(`${a}-${b}`);
        }

        const edgesSvg = data.edges
          .map((e) => {
            const p1 = data.vertices[e.u];
            const p2 = data.vertices[e.v];
            const key = `${Math.min(e.u, e.v)}-${Math.max(e.u, e.v)}`;
            const onPath = pathEdgeSet.has(key);
            const mx = (p1.x + p2.x) / 2;
            const my = (p1.y + p2.y) / 2;
            return `
              <line x1="${p1.x}" y1="${p1.y}" x2="${p2.x}" y2="${p2.y}" stroke="${onPath ? '#e06d38' : '#cfd5e2'}" stroke-width="${onPath ? 3.6 : 1.9}" />
              <rect x="${mx - 12}" y="${my - 10}" width="24" height="20" rx="5" fill="${onPath ? '#fef3ec' : '#ffffff'}" stroke="${onPath ? '#e06d38' : '#e3e6ed'}" />
              <text x="${mx}" y="${my + 3.5}" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="${onPath ? '#c45624' : '#626778'}">${e.w}</text>
            `;
          })
          .join('');

        const nodesSvg = data.vertices
          .map((v, i) => {
            const isActive = i === data.activeVertex;
            const isSettled = settledSet.has(i);
            const fill = isActive ? '#e06d38' : isSettled ? '#1c1e2a' : '#f7f8fa';
            const stroke = isActive ? '#c45624' : isSettled ? '#1c1e2a' : '#9aa1b4';
            const txtColor = isActive || isSettled ? '#ffffff' : '#1c1e2a';
            const dStr = data.dist[i] < Infinity ? String(data.dist[i]) : '∞';
            return `
              <circle cx="${v.x}" cy="${v.y}" r="21" fill="${fill}" stroke="${stroke}" stroke-width="2" />
              <text x="${v.x}" y="${v.y - 1}" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12.5" font-weight="700" fill="${txtColor}">${v.id}</text>
              <text x="${v.x}" y="${v.y + 12}" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="9.5" font-weight="600" fill="${isActive || isSettled ? '#f7f8fa' : '#626778'}">d=${dStr}</text>
            `;
          })
          .join('');

        svgWrap.innerHTML = `
          <svg class="mm-geo-svg" viewBox="0 0 680 248" role="img" aria-label="${isBg ? 'Граф на алгоритъма на Дейкстра' : 'Dijkstra algorithm shortest path graph'}">
            <rect x="0" y="0" width="680" height="248" rx="10" fill="#ffffff" />
            ${edgesSvg}
            ${nodesSvg}
          </svg>
        `;
      }
    };

    stepEl?.addEventListener('input', update);
    document.querySelectorAll('[data-dijk]').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (stepEl) stepEl.value = btn.getAttribute('data-dijk') || '6';
        update();
      });
    });

    update();
    return;
  }
}
