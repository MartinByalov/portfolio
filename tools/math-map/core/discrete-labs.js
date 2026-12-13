// Pure math helpers and interactive lab renderers/binders for Discrete Mathematics & Logic lessons

export function computeTruthTable(lawKeyIn) {
  const validLaws = ['demorgan-and', 'demorgan-or', 'implication', 'contrapositive'];
  const lawKey = validLaws.includes(lawKeyIn) ? lawKeyIn : 'demorgan-and';

  const meta = {
    'demorgan-and': {
      leftLatex: String.raw`\neg(P \land Q)`,
      rightLatex: String.raw`(\neg P) \lor (\neg Q)`,
      leftText: '¬(P ∧ Q)',
      rightText: '(¬P) ∨ (¬Q)',
      evalLeft: (p, q) => (p && q ? 0 : 1),
      evalRight: (p, q) => (!p || !q ? 1 : 0),
    },
    'demorgan-or': {
      leftLatex: String.raw`\neg(P \lor Q)`,
      rightLatex: String.raw`(\neg P) \land (\neg Q)`,
      leftText: '¬(P ∨ Q)',
      rightText: '(¬P) ∧ (¬Q)',
      evalLeft: (p, q) => (p || q ? 0 : 1),
      evalRight: (p, q) => (!p && !q ? 1 : 0),
    },
    implication: {
      leftLatex: String.raw`P \implies Q`,
      rightLatex: String.raw`(\neg P) \lor Q`,
      leftText: 'P ⇒ Q',
      rightText: '(¬P) ∨ Q',
      evalLeft: (p, q) => (!p || q ? 1 : 0),
      evalRight: (p, q) => (!p || q ? 1 : 0),
    },
    contrapositive: {
      leftLatex: String.raw`P \implies Q`,
      rightLatex: String.raw`\neg Q \implies \neg P`,
      leftText: 'P ⇒ Q',
      rightText: '¬Q ⇒ ¬P',
      evalLeft: (p, q) => (!p || q ? 1 : 0),
      evalRight: (p, q) => (q || !p ? 1 : 0),
    },
  }[lawKey];

  const pairs = [
    [1, 1],
    [1, 0],
    [0, 1],
    [0, 0],
  ];

  const rows = pairs.map(([p, q]) => {
    const left = meta.evalLeft(Boolean(p), Boolean(q));
    const right = meta.evalRight(Boolean(p), Boolean(q));
    return { p, q, left, right, equal: left === right };
  });

  return {
    lawKey,
    leftLatex: meta.leftLatex,
    rightLatex: meta.rightLatex,
    leftText: meta.leftText,
    rightText: meta.rightText,
    rows,
    allEqual: rows.every((r) => r.equal),
  };
}

export function computeSetOperations(setAIn, setBIn, universeIn = [1, 2, 3, 4, 5, 6, 7, 8]) {
  const uniqSort = (arr) =>
    Array.from(new Set((arr || []).map((v) => Number(v)).filter((v) => Number.isFinite(v)))).sort(
      (a, b) => a - b
    );
  const universe = uniqSort(universeIn);
  const uSet = new Set(universe);
  const A = uniqSort(setAIn).filter((x) => uSet.has(x));
  const B = uniqSort(setBIn).filter((x) => uSet.has(x));
  const aSet = new Set(A);
  const bSet = new Set(B);

  const union = universe.filter((x) => aSet.has(x) || bSet.has(x));
  const intersection = universe.filter((x) => aSet.has(x) && bSet.has(x));
  const diffAB = universe.filter((x) => aSet.has(x) && !bSet.has(x));
  const diffBA = universe.filter((x) => bSet.has(x) && !aSet.has(x));
  const symDiff = universe.filter((x) => aSet.has(x) !== bSet.has(x));
  const outside = universe.filter((x) => !aSet.has(x) && !bSet.has(x));
  const complementA = universe.filter((x) => !aSet.has(x));
  const ieValid = union.length === A.length + B.length - intersection.length;

  return {
    universe,
    A,
    B,
    union,
    intersection,
    diffAB,
    diffBA,
    symDiff,
    outside,
    complementA,
    ieValid,
  };
}

export function computeInductionStep(formulaKeyIn, nIn) {
  const validKeys = ['sum-n', 'sum-odd', 'sum-pow2'];
  const formulaKey = validKeys.includes(formulaKeyIn) ? formulaKeyIn : 'sum-n';
  const nRaw = Number(nIn);
  const n = Number.isFinite(nRaw) ? Math.max(1, Math.min(10, Math.round(nRaw))) : 5;

  const terms = [];
  for (let i = 1; i <= n; i++) {
    if (formulaKey === 'sum-n') terms.push(i);
    else if (formulaKey === 'sum-odd') terms.push(2 * i - 1);
    else terms.push(2 ** (i - 1));
  }

  const sum = terms.reduce((acc, v) => acc + v, 0);
  const addedTerm = terms[terms.length - 1];
  const prevSum = sum - addedTerm;
  const formulaVal =
    formulaKey === 'sum-n'
      ? (n * (n + 1)) / 2
      : formulaKey === 'sum-odd'
        ? n * n
        : 2 ** n - 1;
  const baseVal = 1;
  const baseOk = terms[0] === baseVal;
  const stepOk = sum === formulaVal;

  return {
    formulaKey,
    n,
    terms,
    sum,
    prevSum,
    addedTerm,
    formulaVal,
    baseOk,
    stepOk,
  };
}

export function computeGraphDegrees(vertexCountIn, edgesIn) {
  const n = Math.max(2, Math.min(10, Math.round(Number(vertexCountIn) || 5)));
  const seen = new Set();
  const edges = [];

  for (const raw of edgesIn || []) {
    if (!Array.isArray(raw) || raw.length < 2) continue;
    const a = Math.trunc(Number(raw[0]));
    const b = Math.trunc(Number(raw[1]));
    if (!Number.isInteger(a) || !Number.isInteger(b) || a === b) continue;
    if (a < 0 || a >= n || b < 0 || b >= n) continue;
    const u = Math.min(a, b);
    const v = Math.max(a, b);
    const key = `${u}-${v}`;
    if (seen.has(key)) continue;
    seen.add(key);
    edges.push([u, v]);
  }

  const degrees = new Array(n).fill(0);
  for (const [u, v] of edges) {
    degrees[u]++;
    degrees[v]++;
  }

  const degreeSum = degrees.reduce((acc, d) => acc + d, 0);
  const edgeCount = edges.length;
  const oddVertices = [];
  for (let i = 0; i < n; i++) {
    if (degrees[i] % 2 === 1) oddVertices.push(i);
  }

  return {
    vertexCount: n,
    edges,
    degrees,
    degreeSum,
    edgeCount,
    handshakingOk: degreeSum === 2 * edgeCount,
    oddVertices,
    oddCount: oddVertices.length,
    oddCountEven: oddVertices.length % 2 === 0,
    avgDegree: degreeSum / n,
  };
}

export function computeKruskalMst(vertexCountIn, weightedEdgesIn, stepIn) {
  const n = Math.max(2, Math.round(Number(vertexCountIn) || 5));
  const sortedEdges = (weightedEdgesIn || [])
    .map((e, idx) => ({
      id: e.id || `${e.u}-${e.v}`,
      u: Number(e.u),
      v: Number(e.v),
      w: Number(e.w),
      origIdx: idx,
    }))
    .sort((a, b) => (a.w !== b.w ? a.w - b.w : a.origIdx - b.origIdx));

  const parent = Array.from({ length: n }, (_, i) => i);
  const find = (x) => {
    let r = x;
    while (parent[r] !== r) r = parent[r];
    let c = x;
    while (parent[c] !== r) {
      const next = parent[c];
      parent[c] = r;
      c = next;
    }
    return r;
  };

  const decisions = [];
  let acceptedCount = 0;
  for (const edge of sortedEdges) {
    const ru = find(edge.u);
    const rv = find(edge.v);
    if (ru !== rv && acceptedCount < n - 1) {
      parent[ru] = rv;
      acceptedCount++;
      decisions.push({ edge, status: 'accepted' });
    } else {
      decisions.push({ edge, status: 'rejected' });
    }
  }

  const maxSteps = decisions.length;
  const stepRaw = stepIn === undefined ? maxSteps : Number(stepIn);
  const step = Number.isFinite(stepRaw) ? Math.max(0, Math.min(maxSteps, Math.round(stepRaw))) : maxSteps;
  const activeDecisions = decisions.slice(0, step);
  const acceptedEdges = activeDecisions.filter((d) => d.status === 'accepted').map((d) => d.edge);
  const rejectedEdges = activeDecisions.filter((d) => d.status === 'rejected').map((d) => d.edge);
  const totalWeight = acceptedEdges.reduce((acc, e) => acc + e.w, 0);

  return {
    vertexCount: n,
    step,
    maxSteps,
    sortedEdges,
    decisions,
    activeDecisions,
    acceptedEdges,
    rejectedEdges,
    totalWeight,
    targetEdgeCount: n - 1,
    isComplete: acceptedEdges.length === n - 1,
  };
}

const PLANAR_PRESETS = {
  tree: {
    V: 5,
    E: 4,
    F: 1,
    vertices: [
      { id: 'A', x: 140, y: 120 },
      { id: 'B', x: 265, y: 120 },
      { id: 'C', x: 390, y: 120 },
      { id: 'D', x: 515, y: 66 },
      { id: 'E', x: 515, y: 174 },
    ],
    edges: [
      [0, 1],
      [1, 2],
      [2, 3],
      [2, 4],
    ],
    innerFaces: [],
  },
  tetrahedron: {
    V: 4,
    E: 6,
    F: 4,
    vertices: [
      { id: 'A', x: 340, y: 34 },
      { id: 'B', x: 184, y: 204 },
      { id: 'C', x: 496, y: 204 },
      { id: 'D', x: 340, y: 142 },
    ],
    edges: [
      [0, 1],
      [1, 2],
      [2, 0],
      [0, 3],
      [1, 3],
      [2, 3],
    ],
    innerFaces: [
      { label: 'F₁', pts: [0, 1, 3], cx: 288, cy: 128 },
      { label: 'F₂', pts: [0, 3, 2], cx: 392, cy: 128 },
      { label: 'F₃', pts: [1, 2, 3], cx: 340, cy: 184 },
    ],
  },
  pyramid: {
    V: 5,
    E: 8,
    F: 5,
    vertices: [
      { id: 'A', x: 208, y: 46 },
      { id: 'B', x: 472, y: 46 },
      { id: 'C', x: 472, y: 196 },
      { id: 'D', x: 208, y: 196 },
      { id: 'S', x: 340, y: 121 },
    ],
    edges: [
      [0, 1],
      [1, 2],
      [2, 3],
      [3, 0],
      [0, 4],
      [1, 4],
      [2, 4],
      [3, 4],
    ],
    innerFaces: [
      { label: 'F₁', pts: [0, 1, 4], cx: 340, cy: 74 },
      { label: 'F₂', pts: [1, 2, 4], cx: 422, cy: 121 },
      { label: 'F₃', pts: [2, 3, 4], cx: 340, cy: 168 },
      { label: 'F₄', pts: [3, 0, 4], cx: 258, cy: 121 },
    ],
  },
  cube: {
    V: 8,
    E: 12,
    F: 6,
    vertices: [
      { id: 'A', x: 194, y: 36 },
      { id: 'B', x: 486, y: 36 },
      { id: 'C', x: 486, y: 206 },
      { id: 'D', x: 194, y: 206 },
      { id: 'E', x: 278, y: 84 },
      { id: 'F', x: 402, y: 84 },
      { id: 'G', x: 402, y: 158 },
      { id: 'H', x: 278, y: 158 },
    ],
    edges: [
      [0, 1],
      [1, 2],
      [2, 3],
      [3, 0],
      [4, 5],
      [5, 6],
      [6, 7],
      [7, 4],
      [0, 4],
      [1, 5],
      [2, 6],
      [3, 7],
    ],
    innerFaces: [
      { label: 'F₁', pts: [4, 5, 6, 7], cx: 340, cy: 121 },
      { label: 'F₂', pts: [0, 1, 5, 4], cx: 340, cy: 60 },
      { label: 'F₃', pts: [1, 2, 6, 5], cx: 444, cy: 121 },
      { label: 'F₄', pts: [2, 3, 7, 6], cx: 340, cy: 182 },
      { label: 'F₅', pts: [3, 0, 4, 7], cx: 236, cy: 121 },
    ],
  },
  octahedron: {
    V: 6,
    E: 12,
    F: 8,
    vertices: [
      { id: 'A', x: 340, y: 26 },
      { id: 'B', x: 162, y: 210 },
      { id: 'C', x: 518, y: 210 },
      { id: 'D', x: 340, y: 166 },
      { id: 'E', x: 294, y: 118 },
      { id: 'F', x: 386, y: 118 },
    ],
    edges: [
      [0, 1],
      [1, 2],
      [2, 0],
      [3, 4],
      [4, 5],
      [5, 3],
      [0, 4],
      [0, 5],
      [1, 4],
      [1, 3],
      [2, 3],
      [2, 5],
    ],
    innerFaces: [
      { label: 'F₁', pts: [3, 4, 5], cx: 340, cy: 136 },
      { label: 'F₂', pts: [0, 4, 5], cx: 340, cy: 90 },
      { label: 'F₃', pts: [0, 1, 4], cx: 266, cy: 118 },
      { label: 'F₄', pts: [0, 5, 2], cx: 414, cy: 118 },
      { label: 'F₅', pts: [1, 4, 3], cx: 266, cy: 168 },
      { label: 'F₆', pts: [2, 3, 5], cx: 414, cy: 168 },
      { label: 'F₇', pts: [1, 2, 3], cx: 340, cy: 194 },
    ],
  },
};

export function computePlanarEuler(presetKeyIn) {
  const key = Object.prototype.hasOwnProperty.call(PLANAR_PRESETS, presetKeyIn) ? presetKeyIn : 'cube';
  const preset = PLANAR_PRESETS[key];
  const V = preset.V;
  const E = preset.E;
  const F = preset.F;
  const eulerChar = V - E + F;
  const maxPlanarEdges = V >= 3 ? 3 * V - 6 : Math.max(0, V - 1);
  return {
    presetKey: key,
    V,
    E,
    F,
    innerFaceCount: preset.innerFaces.length,
    eulerChar,
    maxPlanarEdges,
    edgesWithinBound: E <= maxPlanarEdges,
    vertices: preset.vertices,
    edges: preset.edges,
    innerFaces: preset.innerFaces,
  };
}

// ============================================================================
// HTML Markup Renderers
// ============================================================================

export function renderDiscreteInteractiveMarkup(type, headerHtml, lang, ui, escapeHtml) {
  const isBg = lang !== 'en';

  if (type === 'truth-table-lab') {
    const lblLaw = isBg ? 'Закон:' : 'Law:';
    const optDmAnd = isBg ? 'Де Морган (и): ¬(P ∧ Q)' : 'De Morgan (and): ¬(P ∧ Q)';
    const optDmOr = isBg ? 'Де Морган (или): ¬(P ∨ Q)' : 'De Morgan (or): ¬(P ∨ Q)';
    const optImp = isBg ? 'Импликация: P ⇒ Q' : 'Implication: P ⇒ Q';
    const optContra = isBg ? 'Контрапозиция: P ⇒ Q ≡ ¬Q ⇒ ¬P' : 'Contrapositive: P ⇒ Q ≡ ¬Q ⇒ ¬P';
    return `
      <div class="mm-lab" data-lab="truth-table-lab">
        ${headerHtml}
        <div class="mm-lab-controls">
          <label class="mm-field">${escapeHtml(lblLaw)}
            <select id="mm-tt-law">
              <option value="demorgan-and" selected>${escapeHtml(optDmAnd)}</option>
              <option value="demorgan-or">${escapeHtml(optDmOr)}</option>
              <option value="implication">${escapeHtml(optImp)}</option>
              <option value="contrapositive">${escapeHtml(optContra)}</option>
            </select>
          </label>
          <button type="button" class="mm-preset-btn" id="mm-tt-p" data-val="1">P = 1 (${escapeHtml(isBg ? 'Истина' : 'True')})</button>
          <button type="button" class="mm-preset-btn" id="mm-tt-q" data-val="0">Q = 0 (${escapeHtml(isBg ? 'Лъжа' : 'False')})</button>
        </div>
        <div class="mm-lab-display">
          <div id="mm-tt-formula"></div>
          <div class="mm-peano-note" id="mm-tt-note"></div>
          <div class="mm-geo-stage" id="mm-tt-svg-wrap"></div>
        </div>
      </div>
    `;
  }

  if (type === 'set-venn-lab') {
    const lblOp = isBg ? 'Операция:' : 'Operation:';
    const lblPresets = isBg ? 'Множества:' : 'Sets:';
    return `
      <div class="mm-lab" data-lab="set-venn-lab">
        ${headerHtml}
        <div class="mm-lab-controls">
          <label class="mm-field">${escapeHtml(lblOp)}
            <select id="mm-venn-op">
              <option value="union" selected>${escapeHtml(isBg ? 'Обединение A ∪ B' : 'Union A ∪ B')}</option>
              <option value="intersection">${escapeHtml(isBg ? 'Сечение A ∩ B' : 'Intersection A ∩ B')}</option>
              <option value="diffAB">${escapeHtml(isBg ? 'Разлика A \\ B' : 'Difference A \\ B')}</option>
              <option value="diffBA">${escapeHtml(isBg ? 'Разлика B \\ A' : 'Difference B \\ A')}</option>
              <option value="symDiff">${escapeHtml(isBg ? 'Симетрична разлика A △ B' : 'Symmetric difference A △ B')}</option>
            </select>
          </label>
          <div class="mm-div-presets" role="group" aria-label="${escapeHtml(lblPresets)}">
            <span class="mm-div-presets-label">${escapeHtml(lblPresets)}</span>
            <button type="button" class="mm-preset-btn" data-venn="1,2,3,4|3,4,5,6">${escapeHtml(isBg ? 'Застъпващи се' : 'Overlapping')}</button>
            <button type="button" class="mm-preset-btn" data-venn="1,2,3|5,6,7">${escapeHtml(isBg ? 'Непресичащи се' : 'Disjoint')}</button>
            <button type="button" class="mm-preset-btn" data-venn="2,4|1,2,3,4,6">${escapeHtml(isBg ? 'Подмножество A ⊆ B' : 'Subset A ⊆ B')}</button>
          </div>
        </div>
        <div class="mm-lab-display">
          <div id="mm-venn-formula"></div>
          <div class="mm-peano-note" id="mm-venn-note"></div>
          <div class="mm-geo-stage" id="mm-venn-svg-wrap"></div>
        </div>
      </div>
    `;
  }

  if (type === 'induction-domino-lab') {
    const lblFormula = isBg ? 'Твърдение P(n):' : 'Claim P(n):';
    const lblPresets = isBg ? 'Стъпка:' : 'Step:';
    return `
      <div class="mm-lab" data-lab="induction-domino-lab">
        ${headerHtml}
        <div class="mm-lab-controls">
          <label class="mm-field">${escapeHtml(lblFormula)}
            <select id="mm-ind-key">
              <option value="sum-n" selected>${escapeHtml(isBg ? '1 + 2 + … + n = n(n+1)/2' : '1 + 2 + … + n = n(n+1)/2')}</option>
              <option value="sum-odd">${escapeHtml(isBg ? '1 + 3 + … + (2n−1) = n²' : '1 + 3 + … + (2n−1) = n²')}</option>
              <option value="sum-pow2">${escapeHtml(isBg ? '1 + 2 + … + 2^(n−1) = 2^n − 1' : '1 + 2 + … + 2^(n−1) = 2^n − 1')}</option>
            </select>
          </label>
          <label class="mm-field">n = <input type="number" id="mm-ind-n" value="5" min="1" max="10" step="1" /></label>
          <div class="mm-div-presets" role="group" aria-label="${escapeHtml(lblPresets)}">
            <span class="mm-div-presets-label">${escapeHtml(lblPresets)}</span>
            <button type="button" class="mm-preset-btn" data-ind-n="1">${escapeHtml(isBg ? 'База n = 1' : 'Base n = 1')}</button>
            <button type="button" class="mm-preset-btn" data-ind-n="4">n = 4</button>
            <button type="button" class="mm-preset-btn" data-ind-n="7">n = 7</button>
          </div>
        </div>
        <div class="mm-lab-display">
          <div id="mm-ind-formula"></div>
          <div class="mm-peano-note" id="mm-ind-note"></div>
          <div class="mm-geo-stage" id="mm-ind-svg-wrap"></div>
        </div>
      </div>
    `;
  }

  if (type === 'graph-degree-lab') {
    const lblPresets = isBg ? 'Готови графи:' : 'Presets:';
    return `
      <div class="mm-lab" data-lab="graph-degree-lab">
        ${headerHtml}
        <div class="mm-lab-controls">
          <div class="mm-div-presets" role="group" aria-label="${escapeHtml(lblPresets)}">
            <span class="mm-div-presets-label">${escapeHtml(lblPresets)}</span>
            <button type="button" class="mm-preset-btn" data-gdeg="house">${escapeHtml(isBg ? 'Къща (5 върха)' : 'House (5 vertices)')}</button>
            <button type="button" class="mm-preset-btn" data-gdeg="cycle">${escapeHtml(isBg ? 'Цикъл C₅' : 'Cycle C₅')}</button>
            <button type="button" class="mm-preset-btn" data-gdeg="star">${escapeHtml(isBg ? 'Звезда S₅' : 'Star S₅')}</button>
            <button type="button" class="mm-preset-btn" data-gdeg="k5">${escapeHtml(isBg ? 'Пълен K₅' : 'Complete K₅')}</button>
          </div>
        </div>
        <div class="mm-lab-display">
          <div id="mm-gdeg-formula"></div>
          <div class="mm-peano-note" id="mm-gdeg-note"></div>
          <div class="mm-geo-stage" id="mm-gdeg-svg-wrap"></div>
        </div>
      </div>
    `;
  }

  if (type === 'spanning-tree-lab') {
    const lblStep = isBg ? 'Стъпка на Крускал:' : 'Kruskal step:';
    const lblNet = isBg ? 'Мрежа:' : 'Network:';
    return `
      <div class="mm-lab" data-lab="spanning-tree-lab">
        ${headerHtml}
        <div class="mm-lab-controls">
          <label class="mm-field">${escapeHtml(lblStep)} <input type="number" id="mm-mst-step" value="8" min="0" max="8" step="1" /></label>
          <div class="mm-div-presets" role="group" aria-label="${escapeHtml(lblNet)}">
            <span class="mm-div-presets-label">${escapeHtml(lblNet)}</span>
            <button type="button" class="mm-preset-btn" data-mst-step="0">${escapeHtml(isBg ? 'Начало' : 'Start')}</button>
            <button type="button" class="mm-preset-btn" data-mst-step="4">${escapeHtml(isBg ? 'Стъпка 4' : 'Step 4')}</button>
            <button type="button" class="mm-preset-btn" data-mst-step="8">${escapeHtml(isBg ? 'Пълно дърво' : 'Full MST')}</button>
          </div>
        </div>
        <div class="mm-lab-display">
          <div id="mm-mst-formula"></div>
          <div class="mm-peano-note" id="mm-mst-note"></div>
          <div class="mm-geo-stage" id="mm-mst-svg-wrap"></div>
        </div>
      </div>
    `;
  }

  if (type === 'planar-euler-lab') {
    const lblPresets = isBg ? 'Планарен граф:' : 'Planar graph:';
    return `
      <div class="mm-lab" data-lab="planar-euler-lab">
        ${headerHtml}
        <div class="mm-lab-controls">
          <div class="mm-div-presets" role="group" aria-label="${escapeHtml(lblPresets)}">
            <span class="mm-div-presets-label">${escapeHtml(lblPresets)}</span>
            <button type="button" class="mm-preset-btn" data-planar="tree">${escapeHtml(isBg ? 'Дърво' : 'Tree')}</button>
            <button type="button" class="mm-preset-btn" data-planar="tetrahedron">${escapeHtml(isBg ? 'Тетраедър (K₄)' : 'Tetrahedron (K₄)')}</button>
            <button type="button" class="mm-preset-btn" data-planar="pyramid">${escapeHtml(isBg ? 'Пирамида' : 'Pyramid')}</button>
            <button type="button" class="mm-preset-btn" data-planar="cube">${escapeHtml(isBg ? 'Куб' : 'Cube')}</button>
            <button type="button" class="mm-preset-btn" data-planar="octahedron">${escapeHtml(isBg ? 'Октаедър' : 'Octahedron')}</button>
          </div>
        </div>
        <div class="mm-lab-display">
          <div id="mm-planar-formula"></div>
          <div class="mm-peano-note" id="mm-planar-note"></div>
          <div class="mm-geo-stage" id="mm-planar-svg-wrap"></div>
        </div>
      </div>
    `;
  }

  return '';
}

// ============================================================================
// Interactive Lab Binders
// ============================================================================

export function bindDiscreteInteractiveLab(type, lang, renderMath, renderLabNote = renderMath) {
  const isBg = lang !== 'en';

  if (type === 'truth-table-lab') {
    const lawEl = document.getElementById('mm-tt-law');
    const pBtn = document.getElementById('mm-tt-p');
    const qBtn = document.getElementById('mm-tt-q');
    const formulaEl = document.getElementById('mm-tt-formula');
    const noteEl = document.getElementById('mm-tt-note');
    const svgWrap = document.getElementById('mm-tt-svg-wrap');

    let pVal = 1;
    let qVal = 0;

    const syncButtons = () => {
      if (pBtn) {
        pBtn.textContent = `P = ${pVal} (${pVal ? (isBg ? 'Истина' : 'True') : isBg ? 'Лъжа' : 'False'})`;
        pBtn.classList.toggle('is-active', pVal === 1);
      }
      if (qBtn) {
        qBtn.textContent = `Q = ${qVal} (${qVal ? (isBg ? 'Истина' : 'True') : isBg ? 'Лъжа' : 'False'})`;
        qBtn.classList.toggle('is-active', qVal === 1);
      }
    };

    const update = () => {
      const lawKey = lawEl?.value || 'demorgan-and';
      const data = computeTruthTable(lawKey);
      const activeRow = data.rows.find((r) => r.p === pVal && r.q === qVal) || data.rows[0];

      if (formulaEl) {
        formulaEl.innerHTML = renderMath(String.raw`$$${data.leftLatex} \equiv ${data.rightLatex}$$`);
      }
      if (noteEl) {
        const noteText = isBg
          ? String.raw`При $P = ${pVal}$ и $Q = ${qVal}$ двете формули дават една и съща стойност **$${activeRow.left}$** (${activeRow.left ? 'истина' : 'лъжа'}). Съвпадение във всички 4 реда потвърждава равносилността.`
          : String.raw`For $P = ${pVal}$ and $Q = ${qVal}$, both formulas evaluate to **$${activeRow.left}$** (${activeRow.left ? 'true' : 'false'}). Matching across all 4 rows confirms equivalence.`;
        noteEl.innerHTML = renderLabNote(noteText);
      }
      if (svgWrap) {
        const colX = [86, 174, 336, 514, 624];
        const rowY = [78, 118, 158, 198];
        const headers = ['P', 'Q', data.leftText, data.rightText, isBg ? 'Равни?' : 'Equal?'];

        const rowsSvg = data.rows
          .map((row, idx) => {
            const y = rowY[idx];
            const isActive = row.p === pVal && row.q === qVal;
            const bg = isActive ? '#fef3ec' : idx % 2 === 0 ? '#ffffff' : '#f7f8fa';
            const stroke = isActive ? '#e06d38' : '#e3e6ed';
            const valColor = (v) => (v ? '#1c1e2a' : '#7b8094');
            return `
              <rect x="28" y="${y - 24}" width="624" height="36" rx="7" fill="${bg}" stroke="${stroke}" stroke-width="${isActive ? 1.8 : 1}" />
              <text x="${colX[0]}" y="${y - 2}" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="13.5" font-weight="700" fill="${valColor(row.p)}">${row.p}</text>
              <text x="${colX[1]}" y="${y - 2}" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="13.5" font-weight="700" fill="${valColor(row.q)}">${row.q}</text>
              <text x="${colX[2]}" y="${y - 2}" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="14" font-weight="700" fill="${isActive ? '#c45624' : '#1c1e2a'}">${row.left}</text>
              <text x="${colX[3]}" y="${y - 2}" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="14" font-weight="700" fill="${isActive ? '#c45624' : '#1c1e2a'}">${row.right}</text>
              <text x="${colX[4]}" y="${y - 2}" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="13" font-weight="700" fill="#c45624">${row.equal ? '≡' : '≠'}</text>
            `;
          })
          .join('');

        svgWrap.innerHTML = `
          <svg class="mm-geo-svg" viewBox="0 0 680 232" role="img" aria-label="${isBg ? 'Таблица на истинност' : 'Truth table'}">
            <rect x="0" y="0" width="680" height="232" rx="10" fill="#ffffff" />
            <rect x="28" y="16" width="624" height="34" rx="8" fill="#1c1e2a" />
            ${headers
              .map(
                (h, i) =>
                  `<text x="${colX[i]}" y="38" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12.5" font-weight="700" fill="#ffffff">${h}</text>`
              )
              .join('')}
            ${rowsSvg}
          </svg>
        `;
      }
    };

    pBtn?.addEventListener('click', () => {
      pVal = pVal ? 0 : 1;
      syncButtons();
      update();
    });
    qBtn?.addEventListener('click', () => {
      qVal = qVal ? 0 : 1;
      syncButtons();
      update();
    });
    lawEl?.addEventListener('change', update);

    syncButtons();
    update();
    return;
  }

  if (type === 'set-venn-lab') {
    const opEl = document.getElementById('mm-venn-op');
    const formulaEl = document.getElementById('mm-venn-formula');
    const noteEl = document.getElementById('mm-venn-note');
    const svgWrap = document.getElementById('mm-venn-svg-wrap');

    let setA = [1, 2, 3, 4];
    let setB = [3, 4, 5, 6];
    const universe = [1, 2, 3, 4, 5, 6, 7, 8];

    const fmtSet = (arr) => (arr.length ? `\\{${arr.join(',\\ ')}\\}` : '\\emptyset');

    const update = () => {
      const op = opEl?.value || 'union';
      const data = computeSetOperations(setA, setB, universe);
      const opMap = {
        union: { sym: 'A \\cup B', res: data.union },
        intersection: { sym: 'A \\cap B', res: data.intersection },
        diffAB: { sym: 'A \\setminus B', res: data.diffAB },
        diffBA: { sym: 'B \\setminus A', res: data.diffBA },
        symDiff: { sym: 'A \\triangle B', res: data.symDiff },
      };
      const cur = opMap[op] || opMap.union;

      if (formulaEl) {
        formulaEl.innerHTML = renderMath(
          String.raw`$$${cur.sym} = ${fmtSet(cur.res)},\qquad |A \cup B| = ${data.A.length} + ${data.B.length} - ${data.intersection.length} = ${data.union.length}$$`
        );
      }
      if (noteEl) {
        const text = isBg
          ? String.raw`$A = ${fmtSet(data.A)}$ ($|A| = ${data.A.length}$), $B = ${fmtSet(data.B)}$ ($|B| = ${data.B.length}$). Резултатът има $|${cur.sym}| = ${cur.res.length}$ елемента.`
          : String.raw`$A = ${fmtSet(data.A)}$ ($|A| = ${data.A.length}$), $B = ${fmtSet(data.B)}$ ($|B| = ${data.B.length}$). The selected region contains $|${cur.sym}| = ${cur.res.length}$ elements.`;
        noteEl.innerHTML = renderLabNote(text);
      }

      if (svgWrap) {
        const resSet = new Set(cur.res);
        const shadeAOnly = op === 'union' || op === 'diffAB' || op === 'symDiff';
        const shadeBoth = op === 'union' || op === 'intersection';
        const shadeBOnly = op === 'union' || op === 'diffBA' || op === 'symDiff';

        const placeItems = (arr, x, yStart, stepY) =>
          arr
            .map((v, i) => {
              const inRes = resSet.has(v);
              const cy = yStart + i * stepY;
              return `
                <circle cx="${x}" cy="${cy}" r="13" fill="${inRes ? '#e06d38' : '#ffffff'}" stroke="${inRes ? '#c45624' : '#9aa1b4'}" stroke-width="1.5" />
                <text x="${x}" y="${cy + 4.5}" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="${inRes ? '#ffffff' : '#1c1e2a'}">${v}</text>
              `;
            })
            .join('');

        svgWrap.innerHTML = `
          <svg class="mm-geo-svg" viewBox="0 0 680 248" role="img" aria-label="${isBg ? 'Диаграма на Вен за множества A и B' : 'Venn diagram for sets A and B'}">
            <defs>
              <clipPath id="mm-venn-clip-a"><circle cx="272" cy="128" r="88" /></clipPath>
              <clipPath id="mm-venn-clip-b"><circle cx="388" cy="128" r="88" /></clipPath>
            </defs>
            <rect x="16" y="14" width="648" height="220" rx="12" fill="#f7f8fa" stroke="#e3e6ed" />
            <text x="34" y="38" font-family="IBM Plex Mono, monospace" font-size="12.5" font-weight="700" fill="#626778">U = {1, 2, …, 8}</text>

            <circle cx="272" cy="128" r="88" fill="${shadeAOnly ? '#fef3ec' : '#ffffff'}" />
            <circle cx="388" cy="128" r="88" fill="${shadeBOnly ? '#fef3ec' : '#ffffff'}" />
            <g clip-path="url(#mm-venn-clip-a)">
              <circle cx="388" cy="128" r="88" fill="${shadeBoth ? '#f8d8c6' : '#ffffff'}" />
            </g>

            <circle cx="272" cy="128" r="88" fill="none" stroke="#1c1e2a" stroke-width="2" />
            <circle cx="388" cy="128" r="88" fill="none" stroke="#c45624" stroke-width="2" />

            <text x="206" y="56" font-family="IBM Plex Mono, monospace" font-size="14" font-weight="700" fill="#1c1e2a">A</text>
            <text x="444" y="56" font-family="IBM Plex Mono, monospace" font-size="14" font-weight="700" fill="#c45624">B</text>

            ${placeItems(data.diffAB, 232, 94, 34)}
            ${placeItems(data.intersection, 330, 102, 34)}
            ${placeItems(data.diffBA, 428, 94, 34)}
            ${placeItems(data.outside, 594, 72, 34)}
            <text x="594" y="42" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-size="11" font-weight="600" fill="#626778">${isBg ? 'Извън A ∪ B' : 'Outside A ∪ B'}</text>
          </svg>
        `;
      }
    };

    opEl?.addEventListener('change', update);
    document.querySelectorAll('[data-venn]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const [aStr, bStr] = (btn.getAttribute('data-venn') || '').split('|');
        setA = aStr.split(',').map(Number);
        setB = bStr.split(',').map(Number);
        update();
      });
    });

    update();
    return;
  }

  if (type === 'induction-domino-lab') {
    const keyEl = document.getElementById('mm-ind-key');
    const nEl = document.getElementById('mm-ind-n');
    const formulaEl = document.getElementById('mm-ind-formula');
    const noteEl = document.getElementById('mm-ind-note');
    const svgWrap = document.getElementById('mm-ind-svg-wrap');

    const update = () => {
      const key = keyEl?.value || 'sum-n';
      const data = computeInductionStep(key, nEl?.value ?? 5);
      if (nEl) nEl.value = String(data.n);

      const rhsLatex =
        key === 'sum-n'
          ? String.raw`\frac{${data.n}(${data.n} + 1)}{2} = ${data.formulaVal}`
          : key === 'sum-odd'
            ? String.raw`${data.n}^2 = ${data.formulaVal}`
            : String.raw`2^{${data.n}} - 1 = ${data.formulaVal}`;

      if (formulaEl) {
        const lhs = data.terms.length <= 6 ? data.terms.join(' + ') : `${data.terms.slice(0, 3).join(' + ')} + \\dots + ${data.addedTerm}`;
        formulaEl.innerHTML = renderMath(String.raw`$$${lhs} = ${data.sum} = ${rhsLatex}$$`);
      }
      if (noteEl) {
        const stepDesc =
          data.n === 1
            ? isBg
              ? String.raw`**База $n = 1$**: лявата страна е $${data.sum}$, а формулата дава $${data.formulaVal}$. Първата плочка пада.`
              : String.raw`**Base case $n = 1$**: the left side is $${data.sum}$ and the formula gives $${data.formulaVal}$. The first domino falls.`
            : isBg
              ? String.raw`**Стъпка $k = ${data.n - 1} \to ${data.n}$**: от предположението $S_{${data.n - 1}} = ${data.prevSum}$ добавяме новото събираемо $${data.addedTerm}$ и получаваме $${data.prevSum} + ${data.addedTerm} = ${data.sum}$.`
              : String.raw`**Step $k = ${data.n - 1} \to ${data.n}$**: starting from $S_{${data.n - 1}} = ${data.prevSum}$, adding the new term $${data.addedTerm}$ gives $${data.prevSum} + ${data.addedTerm} = ${data.sum}$.`;
        noteEl.innerHTML = renderLabNote(stepDesc);
      }

      if (svgWrap) {
        const totalSlots = 10;
        const startX = 40;
        const stepX = 62;
        const tiles = Array.from({ length: totalSlots }, (_, idx) => {
          const i = idx + 1;
          const x = startX + idx * stepX;
          const isBase = i === 1;
          const isCurrent = i === data.n;
          const isFallen = i <= data.n;
          const fill = isCurrent ? '#e06d38' : isFallen ? '#1c1e2a' : '#f7f8fa';
          const textFill = isFallen ? '#ffffff' : '#9aa1b4';
          const stroke = isCurrent ? '#c45624' : isFallen ? '#1c1e2a' : '#d5d9e4';
          const rot = isFallen ? `rotate(12 ${x + 20} 154)` : '';
          const termVal = key === 'sum-n' ? i : key === 'sum-odd' ? 2 * i - 1 : 2 ** (i - 1);

          return `
            <g transform="${rot}">
              <rect x="${x}" y="68" width="40" height="86" rx="7" fill="${fill}" stroke="${stroke}" stroke-width="1.6" />
              <text x="${x + 20}" y="98" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="${textFill}">P(${i})</text>
              <line x1="${x + 8}" y1="109" x2="${x + 32}" y2="109" stroke="${isFallen ? 'rgba(255,255,255,0.28)' : '#e3e6ed'}" stroke-width="1" />
              <text x="${x + 20}" y="132" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10.5" font-weight="600" fill="${textFill}">+${termVal}</text>
            </g>
            ${
              isBase
                ? `<text x="${x + 20}" y="182" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-size="10.5" font-weight="700" fill="#1c1e2a">${isBg ? 'База' : 'Base'}</text>`
                : ''
            }
            ${
              isCurrent && !isBase
                ? `<text x="${x + 20}" y="182" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-size="10.5" font-weight="700" fill="#c45624">n = ${i}</text>`
                : ''
            }
          `;
        }).join('');

        svgWrap.innerHTML = `
          <svg class="mm-geo-svg" viewBox="0 0 680 202" role="img" aria-label="${isBg ? 'Верига на математическата индукция' : 'Mathematical induction domino chain'}">
            <rect x="0" y="0" width="680" height="202" rx="10" fill="#ffffff" />
            <text x="340" y="34" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-size="12.5" font-weight="700" fill="#1c1e2a">${
              isBg ? `Проверени твърдения от P(1) до P(${data.n})` : `Verified statements from P(1) through P(${data.n})`
            }</text>
            <line x1="28" y1="158" x2="652" y2="158" stroke="#e3e6ed" stroke-width="2" />
            ${tiles}
          </svg>
        `;
      }
    };

    keyEl?.addEventListener('change', update);
    nEl?.addEventListener('input', update);
    document.querySelectorAll('[data-ind-n]').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (nEl) nEl.value = btn.getAttribute('data-ind-n') || '5';
        update();
      });
    });

    update();
    return;
  }

  if (type === 'graph-degree-lab') {
    const formulaEl = document.getElementById('mm-gdeg-formula');
    const noteEl = document.getElementById('mm-gdeg-note');
    const svgWrap = document.getElementById('mm-gdeg-svg-wrap');

    const nodes = [
      { id: 'A', x: 340, y: 42 },
      { id: 'B', x: 492, y: 108 },
      { id: 'C', x: 434, y: 214 },
      { id: 'D', x: 246, y: 214 },
      { id: 'E', x: 188, y: 108 },
    ];

    const allPairs = [];
    for (let i = 0; i < 5; i++) {
      for (let j = i + 1; j < 5; j++) allPairs.push([i, j]);
    }

    const presets = {
      house: [
        [0, 1],
        [0, 4],
        [1, 4],
        [1, 2],
        [2, 3],
        [3, 4],
      ],
      cycle: [
        [0, 1],
        [1, 2],
        [2, 3],
        [3, 4],
        [4, 0],
      ],
      star: [
        [0, 1],
        [0, 2],
        [0, 3],
        [0, 4],
      ],
      k5: allPairs.map((p) => [...p]),
    };

    let activeEdges = presets.house.map((e) => [...e]);

    const toggleEdge = (u, v) => {
      const a = Math.min(u, v);
      const b = Math.max(u, v);
      const idx = activeEdges.findIndex(([x, y]) => x === a && y === b);
      if (idx >= 0) activeEdges.splice(idx, 1);
      else activeEdges.push([a, b]);
      update();
    };

    const update = () => {
      const data = computeGraphDegrees(5, activeEdges);
      const activeSet = new Set(data.edges.map(([u, v]) => `${u}-${v}`));

      if (formulaEl) {
        const sumTerms = data.degrees.join(' + ');
        formulaEl.innerHTML = renderMath(
          String.raw`$$\sum_{v \in V} \deg(v) = ${sumTerms} = ${data.degreeSum} = 2 \cdot ${data.edgeCount} = 2|E|$$`
        );
      }
      if (noteEl) {
        const oddNames = data.oddVertices.map((i) => nodes[i].id).join(', ');
        const msg = isBg
          ? String.raw`Върхове с **нечетна степен**: ${data.oddCount} (${oddNames || 'няма'}), винаги четно число. Щракни върху пунктирана или плътна линия, за да добавиш или махнеш ребро.`
          : String.raw`Vertices of **odd degree**: ${data.oddCount} (${oddNames || 'none'}), always an even count. Click any dashed or solid line to add or remove an edge.`;
        noteEl.innerHTML = renderLabNote(msg);
      }

      if (svgWrap) {
        const edgeLines = allPairs
          .map(([u, v]) => {
            const p1 = nodes[u];
            const p2 = nodes[v];
            const on = activeSet.has(`${u}-${v}`);
            return `
              <line x1="${p1.x}" y1="${p1.y}" x2="${p2.x}" y2="${p2.y}" stroke="${on ? '#1c1e2a' : '#d8dce6'}" stroke-width="${on ? 2.6 : 1.3}" stroke-dasharray="${on ? '' : '4 4'}" />
              <line x1="${p1.x}" y1="${p1.y}" x2="${p2.x}" y2="${p2.y}" stroke="transparent" stroke-width="14" style="cursor:pointer" data-gdeg-edge="${u}-${v}" />
            `;
          })
          .join('');

        const nodeSvg = nodes
          .map((n, i) => {
            const deg = data.degrees[i];
            const isOdd = deg % 2 === 1;
            return `
              <circle cx="${n.x}" cy="${n.y}" r="20" fill="${isOdd ? '#e06d38' : '#1c1e2a'}" stroke="#ffffff" stroke-width="2.5" />
              <text x="${n.x}" y="${n.y - 1}" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12.5" font-weight="700" fill="#ffffff">${n.id}</text>
              <text x="${n.x}" y="${n.y + 12}" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10" font-weight="600" fill="#f7f8fa">d=${deg}</text>
            `;
          })
          .join('');

        svgWrap.innerHTML = `
          <svg class="mm-geo-svg" viewBox="0 0 680 250" role="img" aria-label="${isBg ? 'Интерактивен граф със степени на върховете' : 'Interactive vertex-degree graph'}">
            <rect x="0" y="0" width="680" height="250" rx="10" fill="#ffffff" />
            ${edgeLines}
            ${nodeSvg}
            <rect x="22" y="18" width="136" height="50" rx="8" fill="#f7f8fa" stroke="#e3e6ed" />
            <circle cx="38" cy="34" r="6" fill="#e06d38" />
            <text x="50" y="38" font-family="IBM Plex Sans, sans-serif" font-size="11" font-weight="600" fill="#1c1e2a">${isBg ? 'Нечетна степен' : 'Odd degree'}</text>
            <circle cx="38" cy="54" r="6" fill="#1c1e2a" />
            <text x="50" y="58" font-family="IBM Plex Sans, sans-serif" font-size="11" font-weight="600" fill="#1c1e2a">${isBg ? 'Четна степен' : 'Even degree'}</text>
          </svg>
        `;

        svgWrap.querySelectorAll('[data-gdeg-edge]').forEach((line) => {
          line.addEventListener('click', () => {
            const [u, v] = (line.getAttribute('data-gdeg-edge') || '0-1').split('-').map(Number);
            toggleEdge(u, v);
          });
        });
      }
    };

    document.querySelectorAll('[data-gdeg]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const key = btn.getAttribute('data-gdeg') || 'house';
        activeEdges = (presets[key] || presets.house).map((e) => [...e]);
        update();
      });
    });

    update();
    return;
  }

  if (type === 'spanning-tree-lab') {
    const stepEl = document.getElementById('mm-mst-step');
    const formulaEl = document.getElementById('mm-mst-formula');
    const noteEl = document.getElementById('mm-mst-note');
    const svgWrap = document.getElementById('mm-mst-svg-wrap');

    const nodes = [
      { id: 'A', x: 112, y: 124 },
      { id: 'B', x: 256, y: 46 },
      { id: 'C', x: 256, y: 202 },
      { id: 'D', x: 424, y: 46 },
      { id: 'E', x: 424, y: 202 },
      { id: 'F', x: 568, y: 124 },
    ];

    const weightedEdges = [
      { id: 'AB', u: 0, v: 1, w: 4 },
      { id: 'AC', u: 0, v: 2, w: 2 },
      { id: 'BC', u: 1, v: 2, w: 5 },
      { id: 'BD', u: 1, v: 3, w: 3 },
      { id: 'CE', u: 2, v: 4, w: 6 },
      { id: 'BE', u: 1, v: 4, w: 1 },
      { id: 'DE', u: 3, v: 4, w: 7 },
      { id: 'DF', u: 3, v: 5, w: 4 },
      { id: 'EF', u: 4, v: 5, w: 8 },
    ];

    if (stepEl) {
      stepEl.max = String(weightedEdges.length);
      stepEl.value = String(weightedEdges.length);
    }

    const update = () => {
      const data = computeKruskalMst(nodes.length, weightedEdges, stepEl?.value ?? weightedEdges.length);
      if (stepEl) stepEl.value = String(data.step);

      if (formulaEl) {
        formulaEl.innerHTML = renderMath(
          String.raw`$$|V| = ${data.vertexCount},\quad |E(T)| = ${data.acceptedEdges.length} / ${data.targetEdgeCount},\quad w(T) = ${data.totalWeight}$$`
        );
      }

      if (noteEl) {
        const last = data.activeDecisions[data.activeDecisions.length - 1];
        let msg;
        if (!last) {
          msg = isBg
            ? String.raw`Начално състояние: **$0$** избрани ребра. Увеличавай стъпката, за да видиш как Крускал подрежда ребрата по тегло.`
            : String.raw`Initial state: **$0$** chosen edges. Increase the step to watch Kruskal inspect edges in ascending weight order.`;
        } else if (last.status === 'accepted') {
          msg = isBg
            ? String.raw`Стъпка **${data.step}**: ребро **${last.edge.id}** (тегло **${last.edge.w}**) е **прието**, защото не образува цикъл.${data.isComplete ? ' Покриващото дърво с 5 ребра е завършено.' : ''}`
            : String.raw`Step **${data.step}**: edge **${last.edge.id}** (weight **${last.edge.w}**) is **accepted** because it creates no cycle.${data.isComplete ? ' The 5-edge spanning tree is complete.' : ''}`;
        } else {
          msg = isBg
            ? String.raw`Стъпка **${data.step}**: ребро **${last.edge.id}** (тегло **${last.edge.w}**) е **отхвърлено**, защото затваря цикъл или дървото вече има $n - 1 = 5$ ребра.`
            : String.raw`Step **${data.step}**: edge **${last.edge.id}** (weight **${last.edge.w}**) is **rejected** because it closes a cycle or all $n - 1 = 5$ edges are chosen.`;
        }
        noteEl.innerHTML = renderLabNote(msg);
      }

      if (svgWrap) {
        const statusById = new Map(data.activeDecisions.map((d) => [d.edge.id, d.status]));
        const edgesSvg = weightedEdges
          .map((e) => {
            const p1 = nodes[e.u];
            const p2 = nodes[e.v];
            const st = statusById.get(e.id);
            const mx = (p1.x + p2.x) / 2;
            const my = (p1.y + p2.y) / 2;
            const stroke = st === 'accepted' ? '#e06d38' : st === 'rejected' ? '#b8becd' : '#cfd5e2';
            const width = st === 'accepted' ? 3.6 : 1.7;
            const dash = st === 'rejected' ? '5 4' : '';
            return `
              <line x1="${p1.x}" y1="${p1.y}" x2="${p2.x}" y2="${p2.y}" stroke="${stroke}" stroke-width="${width}" stroke-dasharray="${dash}" />
              <rect x="${mx - 12}" y="${my - 11}" width="24" height="20" rx="5" fill="${st === 'accepted' ? '#fef3ec' : '#ffffff'}" stroke="${st === 'accepted' ? '#e06d38' : '#e3e6ed'}" />
              <text x="${mx}" y="${my + 3.5}" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="${st === 'accepted' ? '#c45624' : '#626778'}">${e.w}</text>
            `;
          })
          .join('');

        const nodesSvg = nodes
          .map(
            (n) => `
              <circle cx="${n.x}" cy="${n.y}" r="18" fill="#1c1e2a" stroke="#ffffff" stroke-width="2.5" />
              <text x="${n.x}" y="${n.y + 4.5}" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="13" font-weight="700" fill="#ffffff">${n.id}</text>
            `
          )
          .join('');

        svgWrap.innerHTML = `
          <svg class="mm-geo-svg" viewBox="0 0 680 248" role="img" aria-label="${isBg ? 'Минимално покриващо дърво на Крускал' : 'Kruskal minimum spanning tree'}">
            <rect x="0" y="0" width="680" height="248" rx="10" fill="#ffffff" />
            ${edgesSvg}
            ${nodesSvg}
          </svg>
        `;
      }
    };

    stepEl?.addEventListener('input', update);
    document.querySelectorAll('[data-mst-step]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const val = btn.getAttribute('data-mst-step') || '9';
        if (stepEl) stepEl.value = val === '8' ? String(weightedEdges.length) : val;
        update();
      });
    });

    update();
    return;
  }

  if (type === 'planar-euler-lab') {
    const formulaEl = document.getElementById('mm-planar-formula');
    const noteEl = document.getElementById('mm-planar-note');
    const svgWrap = document.getElementById('mm-planar-svg-wrap');

    let currentPreset = 'cube';

    const update = () => {
      const data = computePlanarEuler(currentPreset);

      if (formulaEl) {
        formulaEl.innerHTML = renderMath(
          String.raw`$$V - E + F = ${data.V} - ${data.E} + ${data.F} = ${data.eulerChar}$$`
        );
      }
      if (noteEl) {
        const msg = isBg
          ? String.raw`Върхове $V = ${data.V}$, ребра $E = ${data.E}$, области $F = ${data.F}$ (${data.innerFaceCount} вътрешни + $1$ външна). Границата за планарност $E \le 3V - 6$ дава $${data.E} \le ${data.maxPlanarEdges}$.`
          : String.raw`Vertices $V = ${data.V}$, edges $E = ${data.E}$, faces $F = ${data.F}$ (${data.innerFaceCount} interior + $1$ outer). The planarity bound $E \le 3V - 6$ gives $${data.E} \le ${data.maxPlanarEdges}$.`;
        noteEl.innerHTML = renderLabNote(msg);
      }

      if (svgWrap) {
        const fills = ['#fef3ec', '#f3f6fb', '#fcf5ef', '#f5f7fb', '#fef6f0', '#f4f6fa', '#fdf2ea'];
        const facesSvg = data.innerFaces
          .map((face, idx) => {
            const pts = face.pts.map((i) => `${data.vertices[i].x},${data.vertices[i].y}`).join(' ');
            return `
              <polygon points="${pts}" fill="${fills[idx % fills.length]}" stroke="none" />
              <text x="${face.cx}" y="${face.cy + 4}" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#c45624">${face.label}</text>
            `;
          })
          .join('');

        const edgesSvg = data.edges
          .map(([u, v]) => {
            const p1 = data.vertices[u];
            const p2 = data.vertices[v];
            return `<line x1="${p1.x}" y1="${p1.y}" x2="${p2.x}" y2="${p2.y}" stroke="#1c1e2a" stroke-width="2.2" />`;
          })
          .join('');

        const nodesSvg = data.vertices
          .map(
            (v) => `
              <circle cx="${v.x}" cy="${v.y}" r="11" fill="#1c1e2a" stroke="#ffffff" stroke-width="2" />
              <text x="${v.x}" y="${v.y + 3.8}" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10" font-weight="700" fill="#ffffff">${v.id}</text>
            `
          )
          .join('');

        svgWrap.innerHTML = `
          <svg class="mm-geo-svg" viewBox="0 0 680 238" role="img" aria-label="${isBg ? 'Планарен чертеж и области по Ойлер' : 'Planar embedding and Euler faces'}">
            <rect x="12" y="10" width="656" height="218" rx="12" fill="#f7f8fa" stroke="#e3e6ed" />
            <text x="32" y="34" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#626778">${
              isBg ? `Външна област F${data.F}` : `Outer face F${data.F}`
            }</text>
            ${facesSvg}
            ${edgesSvg}
            ${nodesSvg}
          </svg>
        `;
      }
    };

    document.querySelectorAll('[data-planar]').forEach((btn) => {
      btn.addEventListener('click', () => {
        currentPreset = btn.getAttribute('data-planar') || 'cube';
        update();
      });
    });

    update();
    return;
  }
}
