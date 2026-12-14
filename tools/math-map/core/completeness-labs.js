// Pure helpers, HTML renderers, and interactive lab binders for Geometry & Logic completeness lessons

// ============================================================================
// 1. Unit-Circle Trigonometric Equation Solver (inverse-trig-and-equations)
// ============================================================================

export function computeTrigEquationSolutions(fnIn, cIn) {
  const fn = fnIn === 'cos' || fnIn === 'tan' ? fnIn : 'sin';
  const c = Math.max(-3, Math.min(3, Math.round((Number(cIn) || 0) * 100) / 100));
  if ((fn === 'sin' || fn === 'cos') && Math.abs(c) > 1) {
    return {
      fn,
      c,
      solvable: false,
      principalRad: null,
      principalDeg: null,
      secondRad: null,
      secondDeg: null,
    };
  }
  const toDeg = (r) => Math.round(((r * 180) / Math.PI) * 10) / 10;
  let principalRad = 0;
  let secondRad = 0;
  if (fn === 'sin') {
    principalRad = Math.asin(c);
    secondRad = Math.PI - principalRad;
  } else if (fn === 'cos') {
    principalRad = Math.acos(c);
    secondRad = -principalRad;
  } else {
    principalRad = Math.atan(c);
    secondRad = principalRad + Math.PI;
  }
  return {
    fn,
    c,
    solvable: true,
    principalRad,
    principalDeg: toDeg(principalRad),
    secondRad,
    secondDeg: toDeg(secondRad),
  };
}

// ============================================================================
// 2. Interactive Sinusoid Wave Explorer (trigonometric-graphs-and-waves)
// ============================================================================

export function computeWaveParameters(aIn, bIn, phiDegIn) {
  const A = Math.max(-3, Math.min(3, Math.round((Number(aIn) || 1) * 10) / 10)) || 1;
  const B = Math.max(0.5, Math.min(4, Math.round((Number(bIn) || 1) * 10) / 10));
  const phiDeg = Math.max(-180, Math.min(180, Math.round(Number(phiDegIn) || 0)));
  const phiRad = (phiDeg * Math.PI) / 180;
  const amplitude = Math.abs(A);
  const period = (2 * Math.PI) / B;
  const phaseShift = -phiRad / B;
  const samplePoints = [];
  const steps = 120;
  const xMin = -2 * Math.PI;
  const xMax = 2 * Math.PI;
  for (let i = 0; i <= steps; i++) {
    const x = xMin + ((xMax - xMin) * i) / steps;
    const y = A * Math.sin(B * x + phiRad);
    samplePoints.push({ x, y });
  }
  return {
    A,
    amplitude,
    B,
    phiDeg,
    phiRad,
    period: Math.round(period * 1000) / 1000,
    phaseShift: Math.round(phaseShift * 1000) / 1000,
    minVal: -amplitude,
    maxVal: amplitude,
    samplePoints,
  };
}

// ============================================================================
// 3. Conic Sections & Eccentricity Explorer (conic-sections)
// ============================================================================

export function computeConicSection(eIn) {
  const raw = Number(eIn);
  const e = Number.isFinite(raw) ? Math.max(0, Math.min(2.4, Math.round(raw * 100) / 100)) : 0.6;
  const a = 3;
  if (Math.abs(e) < 0.005) {
    return { e: 0, kind: 'circle', a, b: a, c: 0, directrixX: null, foci: [[0, 0]] };
  }
  if (Math.abs(e - 1) < 0.005) {
    const p = 1.5;
    return { e: 1, kind: 'parabola', a: p, b: p, c: p, directrixX: -p, foci: [[p, 0]] };
  }
  if (e < 1) {
    const c = Math.round(a * e * 1000) / 1000;
    const b = Math.round(a * Math.sqrt(1 - e * e) * 1000) / 1000;
    const directrixX = Math.round((a / e) * 1000) / 1000;
    return {
      e,
      kind: 'ellipse',
      a,
      b,
      c,
      directrixX,
      foci: [[-c, 0], [c, 0]],
    };
  }
  const c = Math.round(a * e * 1000) / 1000;
  const b = Math.round(a * Math.sqrt(e * e - 1) * 1000) / 1000;
  const directrixX = Math.round((a / e) * 1000) / 1000;
  return {
    e,
    kind: 'hyperbola',
    a,
    b,
    c,
    directrixX,
    foci: [[-c, 0], [c, 0]],
  };
}

// ============================================================================
// 4. 3D Point-to-Plane Distance Explorer (analytic-geometry-3d)
// ============================================================================

export function computePointPlaneDistance3D(aIn, bIn, cIn, dIn, x0In, y0In, z0In) {
  let A = Math.round(Number(aIn) || 0);
  let B = Math.round(Number(bIn) || 0);
  let C = Math.round(Number(cIn) || 0);
  if (A === 0 && B === 0 && C === 0) C = 1;
  const D = Math.round(Number(dIn) || 0);
  const x0 = Math.round(Number(x0In) || 0);
  const y0 = Math.round(Number(y0In) || 0);
  const z0 = Math.round(Number(z0In) || 0);
  const normSq = A * A + B * B + C * C;
  const normalNorm = Math.sqrt(normSq);
  const signedNumerator = A * x0 + B * y0 + C * z0 + D;
  const distance = Math.abs(signedNumerator) / normalNorm;
  const t = signedNumerator / normSq;
  const foot = {
    x: Math.round((x0 - t * A) * 100) / 100,
    y: Math.round((y0 - t * B) * 100) / 100,
    z: Math.round((z0 - t * C) * 100) / 100,
  };
  return {
    A,
    B,
    C,
    D,
    point: { x: x0, y: y0, z: z0 },
    normSq,
    normalNorm: Math.round(normalNorm * 1000) / 1000,
    signedNumerator,
    distance: Math.round(distance * 1000) / 1000,
    foot,
    onPlane: signedNumerator === 0,
  };
}

// ============================================================================
// 5. Proof Strategy Comparator (proof-techniques-contradiction)
// ============================================================================

const PROOF_THEOREMS = {
  'even-square': {
    id: 'even-square',
    bg: {
      P: 'n² е четно',
      Q: 'n е четно',
      notQ: 'n е нечетно (n = 2k + 1)',
      notP: 'n² = 4k² + 4k + 1 е нечетно',
      direct: 'Тръгването от n² = 2m изисква коренуване и е неудобно.',
      contrapositive: 'При n = 2k + 1 получаваме n² = 2(2k² + 2k) + 1 (нечетно), което веднага доказва ¬Q ⇒ ¬P.',
      contradiction: 'Допускаме n² четно и n = 2k + 1 нечетно; следва n² нечетно, което дава противоречие ⊥.',
      best: 'contrapositive',
    },
    en: {
      P: 'n² is even',
      Q: 'n is even',
      notQ: 'n is odd (n = 2k + 1)',
      notP: 'n² = 4k² + 4k + 1 is odd',
      direct: 'Starting from n² = 2m forces a square root and stalls.',
      contrapositive: 'Setting n = 2k + 1 gives n² = 2(2k² + 2k) + 1 (odd), proving ¬Q ⇒ ¬P in two lines.',
      contradiction: 'Assume n² is even and n = 2k + 1 is odd; then n² is odd too, yielding contradiction ⊥.',
      best: 'contrapositive',
    },
  },
  'sum-evens': {
    id: 'sum-evens',
    bg: {
      P: 'a и b са четни',
      Q: 'a + b е четно',
      notQ: 'a + b е нечетно',
      notP: 'поне едно от a, b е нечетно',
      direct: 'Полагаме a = 2k и b = 2m, тогава a + b = 2(k + m) е четно веднага.',
      contrapositive: 'Ако a + b е нечетно, двете не могат да са четни, иначе сборът им би бил 2(k + m).',
      contradiction: 'Допускаме a = 2k, b = 2m и a + b нечетно; получаваме 2(k + m) нечетно, противоречие ⊥.',
      best: 'direct',
    },
    en: {
      P: 'a and b are even',
      Q: 'a + b is even',
      notQ: 'a + b is odd',
      notP: 'at least one of a, b is odd',
      direct: 'Write a = 2k and b = 2m; then a + b = 2(k + m) is immediately even.',
      contrapositive: 'If a + b is odd, a and b cannot both be even since two evens always sum to 2(k + m).',
      contradiction: 'Assume a = 2k, b = 2m, and a + b odd; then 2(k + m) is odd, contradiction ⊥.',
      best: 'direct',
    },
  },
  'no-smallest-pos': {
    id: 'no-smallest-pos',
    bg: {
      P: 'r ∈ ℚ и r > 0',
      Q: 'няма най-малко положително r',
      notQ: 'съществува най-малко r > 0',
      notP: 'r/2 ∈ ℚ нарушава минималността',
      direct: 'За всяко r > 0 посочваме r/2, но за „несъществуване“ противоречието е най-ясно.',
      contrapositive: 'Контрапозицията се свежда до конструкцията на по-малко число r/2.',
      contradiction: 'Допускаме най-малко r > 0; тогава 0 < r/2 < r е по-малко положително рационално число (⊥).',
      best: 'contradiction',
    },
    en: {
      P: 'r ∈ ℚ and r > 0',
      Q: 'no smallest positive r exists',
      notQ: 'a smallest r > 0 exists',
      notP: 'r/2 ∈ ℚ violates minimality',
      direct: 'For any r > 0 we can exhibit r/2, though non-existence reads cleanest via contradiction.',
      contrapositive: 'Contraposition reduces to constructing the smaller rational r/2.',
      contradiction: 'Assume a smallest r > 0 exists; then 0 < r/2 < r is a smaller positive rational (⊥).',
      best: 'contradiction',
    },
  },
};

export function computeProofEquivalence(theoremKey) {
  const thm = PROOF_THEOREMS[theoremKey] || PROOF_THEOREMS['even-square'];
  const rows = [
    { p: true, q: true },
    { p: true, q: false },
    { p: false, q: true },
    { p: false, q: false },
  ].map(({ p, q }) => {
    const direct = !p || q;
    const contrapositive = q || !p;
    const contradiction = !(p && !q);
    const converse = !q || p;
    return { p, q, direct, contrapositive, contradiction, converse };
  });
  const allThreeEquivalent = rows.every(
    (r) => r.direct === r.contrapositive && r.direct === r.contradiction,
  );
  return { theorem: thm, rows, allThreeEquivalent };
}

// ============================================================================
// 6. Cantor Diagonal Table Explorer (countability-and-cantor-diagonal)
// ============================================================================

export function computeCantorDiagonal(gridIn) {
  const defaultGrid = [
    [0, 1, 0, 1, 1],
    [1, 1, 0, 0, 1],
    [0, 0, 1, 1, 0],
    [1, 0, 1, 0, 1],
    [0, 1, 1, 0, 0],
  ];
  const grid = Array.isArray(gridIn) && gridIn.length > 0 ? gridIn : defaultGrid;
  const n = grid.length;
  const diagonal = [];
  const antiDiagonal = [];
  const mismatchRows = [];
  for (let i = 0; i < n; i++) {
    const bit = grid[i][i] ? 1 : 0;
    const flipped = 1 - bit;
    diagonal.push(bit);
    antiDiagonal.push(flipped);
    mismatchRows.push({ row: i + 1, col: i + 1, rowBit: bit, antiBit: flipped });
  }
  const matchesAnyRow = grid.some((row) =>
    antiDiagonal.every((bit, idx) => (row[idx] ? 1 : 0) === bit),
  );
  return { n, grid, diagonal, antiDiagonal, mismatchRows, matchesAnyRow };
}

// ============================================================================
// HTML Markup Renderers
// ============================================================================

export function renderCompletenessInteractiveMarkup(type, headerHtml, lang, ui, escapeHtml) {
  const isBg = lang !== 'en';

  if (type === 'trig-equations-lab') {
    const lblFn = isBg ? 'Функция:' : 'Function:';
    const lblC = isBg ? 'Стойност c =' : 'Value c =';
    const lblPresets = isBg ? 'Примери:' : 'Presets:';
    return `
      <div class="mm-lab" data-lab="trig-equations-lab">
        ${headerHtml}
        <div class="mm-lab-controls">
          <label class="mm-field">${escapeHtml(lblFn)}
            <select id="mm-teq-fn">
              <option value="sin" selected>sin x = c</option>
              <option value="cos">cos x = c</option>
              <option value="tan">tan x = c</option>
            </select>
          </label>
          <label class="mm-field">${escapeHtml(lblC)}
            <input type="number" id="mm-teq-c" value="0.5" min="-2" max="2" step="0.1" />
          </label>
          <div class="mm-div-presets" role="group" aria-label="${escapeHtml(lblPresets)}">
            <span class="mm-div-presets-label">${escapeHtml(lblPresets)}</span>
            <button type="button" class="mm-preset-btn" data-teq="sin,0.5">sin x = 0.5</button>
            <button type="button" class="mm-preset-btn" data-teq="cos,-0.5">cos x = −0.5</button>
            <button type="button" class="mm-preset-btn" data-teq="tan,1">tan x = 1</button>
            <button type="button" class="mm-preset-btn" data-teq="sin,1.4">${escapeHtml(isBg ? 'sin x = 1.4 (няма)' : 'sin x = 1.4 (none)')}</button>
          </div>
        </div>
        <div class="mm-lab-display">
          <div id="mm-teq-formula"></div>
          <div class="mm-peano-note" id="mm-teq-note"></div>
          <div class="mm-geo-stage" id="mm-teq-svg-wrap"></div>
        </div>
      </div>
    `;
  }

  if (type === 'trig-wave-lab') {
    const lblA = isBg ? 'Амплитуда A =' : 'Amplitude A =';
    const lblB = isBg ? 'Честота B =' : 'Frequency B =';
    const lblPhi = isBg ? 'Фаза φ (°) =' : 'Phase φ (°) =';
    const lblPresets = isBg ? 'Примери:' : 'Presets:';
    return `
      <div class="mm-lab" data-lab="trig-wave-lab">
        ${headerHtml}
        <div class="mm-lab-controls">
          <label class="mm-field">${escapeHtml(lblA)}
            <input type="number" id="mm-wav-a" value="2" min="-3" max="3" step="0.5" />
          </label>
          <label class="mm-field">${escapeHtml(lblB)}
            <input type="number" id="mm-wav-b" value="1" min="0.5" max="4" step="0.5" />
          </label>
          <label class="mm-field">${escapeHtml(lblPhi)}
            <input type="number" id="mm-wav-phi" value="0" min="-180" max="180" step="30" />
          </label>
          <div class="mm-div-presets" role="group" aria-label="${escapeHtml(lblPresets)}">
            <span class="mm-div-presets-label">${escapeHtml(lblPresets)}</span>
            <button type="button" class="mm-preset-btn" data-wav="1,1,0">sin x</button>
            <button type="button" class="mm-preset-btn" data-wav="2,2,0">2 sin(2x)</button>
            <button type="button" class="mm-preset-btn" data-wav="1,1,90">${escapeHtml(isBg ? 'sin(x + 90°) = cos x' : 'sin(x + 90°) = cos x')}</button>
          </div>
        </div>
        <div class="mm-lab-display">
          <div id="mm-wav-formula"></div>
          <div class="mm-peano-note" id="mm-wav-note"></div>
          <div class="mm-geo-stage" id="mm-wav-svg-wrap"></div>
        </div>
      </div>
    `;
  }

  if (type === 'conic-sections-lab') {
    const lblE = isBg ? 'Ексцентрицитет e =' : 'Eccentricity e =';
    const lblPresets = isBg ? 'Сечения:' : 'Conics:';
    return `
      <div class="mm-lab" data-lab="conic-sections-lab">
        ${headerHtml}
        <div class="mm-lab-controls">
          <label class="mm-field">${escapeHtml(lblE)}
            <input type="number" id="mm-con-e" value="0.6" min="0" max="2.2" step="0.1" />
          </label>
          <div class="mm-div-presets" role="group" aria-label="${escapeHtml(lblPresets)}">
            <span class="mm-div-presets-label">${escapeHtml(lblPresets)}</span>
            <button type="button" class="mm-preset-btn" data-con="0">${escapeHtml(isBg ? 'Окръжност (e = 0)' : 'Circle (e = 0)')}</button>
            <button type="button" class="mm-preset-btn" data-con="0.7">${escapeHtml(isBg ? 'Елипса (e = 0.7)' : 'Ellipse (e = 0.7)')}</button>
            <button type="button" class="mm-preset-btn" data-con="1">${escapeHtml(isBg ? 'Парабола (e = 1)' : 'Parabola (e = 1)')}</button>
            <button type="button" class="mm-preset-btn" data-con="1.5">${escapeHtml(isBg ? 'Хипербола (e = 1.5)' : 'Hyperbola (e = 1.5)')}</button>
          </div>
        </div>
        <div class="mm-lab-display">
          <div id="mm-con-formula"></div>
          <div class="mm-peano-note" id="mm-con-note"></div>
          <div class="mm-geo-stage" id="mm-con-svg-wrap"></div>
        </div>
      </div>
    `;
  }

  if (type === 'plane-distance-3d-lab') {
    const lblPresets = isBg ? 'Примери:' : 'Presets:';
    return `
      <div class="mm-lab" data-lab="plane-distance-3d-lab">
        ${headerHtml}
        <div class="mm-lab-controls">
          <label class="mm-field">x₀ = <input type="number" id="mm-p3d-x" value="3" min="-6" max="6" step="1" /></label>
          <label class="mm-field">y₀ = <input type="number" id="mm-p3d-y" value="-1" min="-6" max="6" step="1" /></label>
          <label class="mm-field">z₀ = <input type="number" id="mm-p3d-z" value="2" min="-6" max="6" step="1" /></label>
          <div class="mm-div-presets" role="group" aria-label="${escapeHtml(lblPresets)}">
            <span class="mm-div-presets-label">${escapeHtml(lblPresets)}</span>
            <button type="button" class="mm-preset-btn" data-p3d="2,-2,1,-4,3,-1,2">${escapeHtml(isBg ? 'd = 2 (класически)' : 'd = 2 (classic)')}</button>
            <button type="button" class="mm-preset-btn" data-p3d="2,1,-2,3,2,1,4">${escapeHtml(isBg ? 'd = 0 (в равнината)' : 'd = 0 (on plane)')}</button>
            <button type="button" class="mm-preset-btn" data-p3d="0,0,1,-1,2,3,5">${escapeHtml(isBg ? 'z = 1 (хоризонтална)' : 'z = 1 (horizontal)')}</button>
          </div>
        </div>
        <div class="mm-lab-display">
          <div id="mm-p3d-formula"></div>
          <div class="mm-peano-note" id="mm-p3d-note"></div>
          <div class="mm-geo-stage" id="mm-p3d-svg-wrap"></div>
        </div>
      </div>
    `;
  }

  if (type === 'proof-strategy-lab') {
    const lblThm = isBg ? 'Теорема:' : 'Theorem:';
    const lblMode = isBg ? 'Метод:' : 'Method:';
    return `
      <div class="mm-lab" data-lab="proof-strategy-lab">
        ${headerHtml}
        <div class="mm-lab-controls">
          <label class="mm-field">${escapeHtml(lblThm)}
            <select id="mm-prf-thm">
              <option value="even-square" selected>${escapeHtml(isBg ? 'n² четно ⇒ n четно' : 'n² even ⇒ n even')}</option>
              <option value="sum-evens">${escapeHtml(isBg ? 'a, b четни ⇒ a + b четно' : 'a, b even ⇒ a + b even')}</option>
              <option value="no-smallest-pos">${escapeHtml(isBg ? 'Няма най-малко r > 0 в ℚ' : 'No smallest r > 0 in ℚ')}</option>
            </select>
          </label>
          <div class="mm-div-presets" role="group" aria-label="${escapeHtml(lblMode)}">
            <span class="mm-div-presets-label">${escapeHtml(lblMode)}</span>
            <button type="button" class="mm-preset-btn" data-prf="direct">${escapeHtml(isBg ? 'Пряко (P ⇒ Q)' : 'Direct (P ⇒ Q)')}</button>
            <button type="button" class="mm-preset-btn" data-prf="contrapositive">${escapeHtml(isBg ? 'Контрапозиция (¬Q ⇒ ¬P)' : 'Contrapositive (¬Q ⇒ ¬P)')}</button>
            <button type="button" class="mm-preset-btn" data-prf="contradiction">${escapeHtml(isBg ? 'Противоречие (P ∧ ¬Q ⇒ ⊥)' : 'Contradiction (P ∧ ¬Q ⇒ ⊥)')}</button>
          </div>
        </div>
        <div class="mm-lab-display">
          <div id="mm-prf-formula"></div>
          <div class="mm-peano-note" id="mm-prf-note"></div>
          <div class="mm-geo-stage" id="mm-prf-svg-wrap"></div>
        </div>
      </div>
    `;
  }

  if (type === 'cantor-diagonal-lab') {
    const lblActions = isBg ? 'Диагонал:' : 'Diagonal:';
    return `
      <div class="mm-lab" data-lab="cantor-diagonal-lab">
        ${headerHtml}
        <div class="mm-lab-controls">
          <div class="mm-div-presets" role="group" aria-label="${escapeHtml(lblActions)}">
            <span class="mm-div-presets-label">${escapeHtml(lblActions)}</span>
            <button type="button" class="mm-preset-btn" data-cnt="flip-all">${escapeHtml(isBg ? 'Обърни диагонала' : 'Flip diagonal')}</button>
            <button type="button" class="mm-preset-btn" data-cnt="preset-1">${escapeHtml(isBg ? 'Таблица A' : 'Table A')}</button>
            <button type="button" class="mm-preset-btn" data-cnt="preset-2">${escapeHtml(isBg ? 'Таблица B' : 'Table B')}</button>
          </div>
        </div>
        <div class="mm-lab-display">
          <div id="mm-cnt-formula"></div>
          <div class="mm-peano-note" id="mm-cnt-note"></div>
          <div class="mm-geo-stage" id="mm-cnt-svg-wrap"></div>
        </div>
      </div>
    `;
  }

  return '';
}

// ============================================================================
// Interactive Lab Binders
// ============================================================================

export function bindCompletenessInteractiveLab(type, lang, renderMath, renderLabNote = renderMath) {
  const isBg = lang !== 'en';

  // 1. Unit-circle trigonometric equation solver
  if (type === 'trig-equations-lab') {
    const fnEl = document.getElementById('mm-teq-fn');
    const cEl = document.getElementById('mm-teq-c');
    const formulaEl = document.getElementById('mm-teq-formula');
    const noteEl = document.getElementById('mm-teq-note');
    const svgWrap = document.getElementById('mm-teq-svg-wrap');

    const update = () => {
      const fn = fnEl?.value || 'sin';
      const cVal = Number(cEl?.value);
      const res = computeTrigEquationSolutions(fn, Number.isFinite(cVal) ? cVal : 0.5);

      const fnTex = res.fn === 'sin' ? '\\sin' : res.fn === 'cos' ? '\\cos' : '\\tan';
      if (!res.solvable) {
        if (formulaEl) {
          formulaEl.innerHTML = renderMath(
            String.raw`$$${fnTex} x = ${res.c} \implies x \in \varnothing \quad (|${res.c}| > 1)$$`,
          );
        }
        if (noteEl) {
          noteEl.innerHTML = renderLabNote(
            isBg
              ? String.raw`Няма реални решения: правата не пресича единичната окръжност, защото стойностите на $${fnTex} x$ лежат винаги в **$[-1, 1]$**.`
              : String.raw`No real solutions: the line misses the unit circle completely because $${fnTex} x$ always stays inside **$[-1, 1]$**.`,
          );
        }
      } else {
        const arcTex = res.fn === 'sin' ? '\\arcsin' : res.fn === 'cos' ? '\\arccos' : '\\arctan';
        const generalTex =
          res.fn === 'sin'
            ? String.raw`x_1 \approx ${res.principalDeg}^\circ + 360^\circ k,\quad x_2 \approx ${res.secondDeg}^\circ + 360^\circ k`
            : res.fn === 'cos'
              ? String.raw`x \approx \pm ${res.principalDeg}^\circ + 360^\circ k`
              : String.raw`x \approx ${res.principalDeg}^\circ + 180^\circ k`;
        if (formulaEl) {
          formulaEl.innerHTML = renderMath(
            String.raw`$$${fnTex} x = ${res.c} \implies ${arcTex}(${res.c}) \approx ${res.principalDeg}^\circ,\qquad ${generalTex}$$`,
          );
        }
        if (noteEl) {
          noteEl.innerHTML = renderLabNote(
            isBg
              ? String.raw`Главната стойност (медната точка) е **$${res.principalDeg}^\circ$**, а втората точка върху единичната окръжност (тъмната точка) е **$${res.secondDeg}^\circ$**.`
              : String.raw`The principal angle (copper dot) is **$${res.principalDeg}^\circ$**, and the second unit-circle solution (obsidian dot) lies at **$${res.secondDeg}^\circ$**.`,
          );
        }
      }

      if (svgWrap) {
        const cx = 340;
        const cy = 108;
        const r = 74;
        let lineSvg = '';
        let ptsSvg = '';
        if (res.fn === 'sin') {
          const ly = cy - res.c * r;
          if (ly >= 16 && ly <= 200) {
            lineSvg = `<line x1="210" y1="${ly.toFixed(1)}" x2="470" y2="${ly.toFixed(1)}" stroke="#e06d38" stroke-width="1.8" stroke-dasharray="5 3" />`;
          }
        } else if (res.fn === 'cos') {
          const lx = cx + res.c * r;
          if (lx >= 210 && lx <= 470) {
            lineSvg = `<line x1="${lx.toFixed(1)}" y1="18" x2="${lx.toFixed(1)}" y2="198" stroke="#e06d38" stroke-width="1.8" stroke-dasharray="5 3" />`;
          }
        } else {
          const dx = 92;
          const dy = -res.c * dx;
          const scale = Math.min(1, 90 / Math.max(1, Math.abs(dy)));
          const sx = dx * scale;
          const sy = dy * scale;
          lineSvg = `<line x1="${(cx - sx).toFixed(1)}" y1="${(cy - sy).toFixed(1)}" x2="${(cx + sx).toFixed(1)}" y2="${(cy + sy).toFixed(1)}" stroke="#e06d38" stroke-width="1.8" stroke-dasharray="5 3" />`;
        }
        if (res.solvable) {
          const x1 = cx + r * Math.cos(res.principalRad);
          const y1 = cy - r * Math.sin(res.principalRad);
          const x2 = cx + r * Math.cos(res.secondRad);
          const y2 = cy - r * Math.sin(res.secondRad);
          ptsSvg = `
            <line x1="${cx}" y1="${cy}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="#1c1e2a" stroke-width="1.8" />
            <line x1="${cx}" y1="${cy}" x2="${x1.toFixed(1)}" y2="${y1.toFixed(1)}" stroke="#e06d38" stroke-width="2.4" />
            <circle cx="${x2.toFixed(1)}" cy="${y2.toFixed(1)}" r="6" fill="#1c1e2a" />
            <circle cx="${x1.toFixed(1)}" cy="${y1.toFixed(1)}" r="7" fill="#e06d38" />
            <text x="118" y="88" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#c45624">${isBg ? 'Главна стойност' : 'Principal'}</text>
            <text x="118" y="108" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="13" font-weight="700" fill="#c45624">${res.principalDeg}°</text>
            <text x="562" y="88" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#1c1e2a">${isBg ? 'Второ решение' : 'Second angle'}</text>
            <text x="562" y="108" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="13" font-weight="700" fill="#1c1e2a">${res.secondDeg}°</text>
          `;
        } else {
          ptsSvg = `
            <rect x="492" y="80" width="166" height="52" rx="9" fill="#fef3ec" stroke="#e06d38" />
            <text x="575" y="103" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-size="11.5" font-weight="700" fill="#c45624">${isBg ? 'Няма пресичане' : 'No intersection'}</text>
            <text x="575" y="121" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11" fill="#626778">|c| = ${Math.abs(res.c)} &gt; 1</text>
          `;
        }

        svgWrap.innerHTML = `
          <svg class="mm-geo-svg" viewBox="0 0 680 216" role="img" aria-label="${isBg ? 'Единична окръжност и решения на тригонометрично уравнение' : 'Unit circle trigonometric equation solutions'}">
            <rect x="0" y="0" width="680" height="216" rx="10" fill="#ffffff" />
            <line x1="230" y1="${cy}" x2="450" y2="${cy}" stroke="#cbd0dc" stroke-width="1.4" />
            <line x1="${cx}" y1="18" x2="${cx}" y2="198" stroke="#cbd0dc" stroke-width="1.4" />
            <circle cx="${cx}" cy="${cy}" r="${r}" fill="#f7f8fa" stroke="#1c1e2a" stroke-width="2" />
            <text x="${cx + r + 8}" y="${cy + 14}" font-family="IBM Plex Mono, monospace" font-size="10.5" fill="#626778">1</text>
            <text x="${cx + 6}" y="${cy - r - 6}" font-family="IBM Plex Mono, monospace" font-size="10.5" fill="#626778">1</text>
            ${lineSvg}
            ${ptsSvg}
          </svg>
        `;
      }
    };

    fnEl?.addEventListener('change', update);
    cEl?.addEventListener('input', update);
    document.querySelectorAll('[data-teq]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const [f, c] = btn.getAttribute('data-teq').split(',');
        if (fnEl) fnEl.value = f;
        if (cEl) cEl.value = c;
        update();
      });
    });
    update();
    return;
  }

  // 2. Interactive Sinusoid Wave Explorer
  if (type === 'trig-wave-lab') {
    const aEl = document.getElementById('mm-wav-a');
    const bEl = document.getElementById('mm-wav-b');
    const phiEl = document.getElementById('mm-wav-phi');
    const formulaEl = document.getElementById('mm-wav-formula');
    const noteEl = document.getElementById('mm-wav-note');
    const svgWrap = document.getElementById('mm-wav-svg-wrap');

    const update = () => {
      const res = computeWaveParameters(aEl?.value, bEl?.value, phiEl?.value);
      const phiSign = res.phiDeg >= 0 ? '+' : '-';
      const phiAbs = Math.abs(res.phiDeg);
      const phiPart = phiAbs === 0 ? '' : ` ${phiSign} ${phiAbs}^\\circ`;
      if (formulaEl) {
        formulaEl.innerHTML = renderMath(
          String.raw`$$y = ${res.A}\sin(${res.B}x${phiPart}),\qquad |A| = ${res.amplitude},\qquad T = \frac{2\pi}{${res.B}} \approx ${res.period}$$`,
        );
      }
      if (noteEl) {
        noteEl.innerHTML = renderLabNote(
          isBg
            ? String.raw`Амплитудата е **$${res.amplitude}$** (стойности в $[${res.minVal}, ${res.maxVal}]$), периодът е **$T \approx ${res.period}$**, а сивата пунктирана крива показва базовата $y = \sin x$.`
            : String.raw`The amplitude is **$${res.amplitude}$** (range $[${res.minVal}, ${res.maxVal}]$), the period is **$T \approx ${res.period}$**, and the dashed gray curve shows the baseline $y = \sin x$.`,
        );
      }
      if (svgWrap) {
        const w = 680;
        const h = 216;
        const ox = 340;
        const oy = 108;
        const sx = 270 / (2 * Math.PI);
        const sy = 28;
        const mapX = (x) => ox + x * sx;
        const mapY = (y) => oy - y * sy;

        const basePts = res.samplePoints
          .map((p) => `${mapX(p.x).toFixed(1)},${mapY(Math.sin(p.x)).toFixed(1)}`)
          .join(' ');
        const wavePts = res.samplePoints
          .map((p) => `${mapX(p.x).toFixed(1)},${mapY(p.y).toFixed(1)}`)
          .join(' ');
        const periodEndX = mapX(res.phaseShift + res.period);
        const periodStartX = mapX(res.phaseShift);
        const showPeriodBar = periodStartX >= 40 && periodEndX <= 640;

        svgWrap.innerHTML = `
          <svg class="mm-geo-svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${isBg ? 'Графика на хармонична синусоида' : 'Harmonic sine wave graph'}">
            <rect x="0" y="0" width="${w}" height="${h}" rx="10" fill="#ffffff" />
            <line x1="44" y1="${oy}" x2="636" y2="${oy}" stroke="#cbd0dc" stroke-width="1.5" />
            <line x1="${ox}" y1="16" x2="${ox}" y2="200" stroke="#cbd0dc" stroke-width="1.5" />
            <line x1="44" y1="${mapY(res.amplitude).toFixed(1)}" x2="636" y2="${mapY(res.amplitude).toFixed(1)}" stroke="#f0d3c3" stroke-width="1.2" stroke-dasharray="4 4" />
            <line x1="44" y1="${mapY(-res.amplitude).toFixed(1)}" x2="636" y2="${mapY(-res.amplitude).toFixed(1)}" stroke="#f0d3c3" stroke-width="1.2" stroke-dasharray="4 4" />
            <polyline points="${basePts}" fill="none" stroke="#9aa1b4" stroke-width="1.6" stroke-dasharray="4 3" />
            <polyline points="${wavePts}" fill="none" stroke="#e06d38" stroke-width="2.8" />
            ${
              showPeriodBar
                ? `<line x1="${periodStartX.toFixed(1)}" y1="26" x2="${periodEndX.toFixed(1)}" y2="26" stroke="#1c1e2a" stroke-width="2" />
                   <circle cx="${periodStartX.toFixed(1)}" cy="26" r="3.5" fill="#1c1e2a" />
                   <circle cx="${periodEndX.toFixed(1)}" cy="26" r="3.5" fill="#1c1e2a" />
                   <text x="${((periodStartX + periodEndX) / 2).toFixed(1)}" y="19" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="#1c1e2a">T = ${res.period}</text>`
                : ''
            }
            <text x="${mapX(Math.PI).toFixed(1)}" y="${oy + 16}" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10.5" fill="#626778">π</text>
            <text x="${mapX(-Math.PI).toFixed(1)}" y="${oy + 16}" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10.5" fill="#626778">−π</text>
            <text x="${ox + 8}" y="${mapY(res.amplitude).toFixed(1) - 4}" font-family="IBM Plex Mono, monospace" font-size="10.5" font-weight="700" fill="#c45624">+${res.amplitude}</text>
          </svg>
        `;
      }
    };

    [aEl, bEl, phiEl].forEach((el) => el?.addEventListener('input', update));
    document.querySelectorAll('[data-wav]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const [a, b, p] = btn.getAttribute('data-wav').split(',');
        if (aEl) aEl.value = a;
        if (bEl) bEl.value = b;
        if (phiEl) phiEl.value = p;
        update();
      });
    });
    update();
    return;
  }

  // 3. Conic Sections & Eccentricity Explorer
  if (type === 'conic-sections-lab') {
    const eEl = document.getElementById('mm-con-e');
    const formulaEl = document.getElementById('mm-con-formula');
    const noteEl = document.getElementById('mm-con-note');
    const svgWrap = document.getElementById('mm-con-svg-wrap');

    const update = () => {
      const res = computeConicSection(eEl?.value);
      const kindName = {
        circle: isBg ? 'Окръжност' : 'Circle',
        ellipse: isBg ? 'Елипса' : 'Ellipse',
        parabola: isBg ? 'Парабола' : 'Parabola',
        hyperbola: isBg ? 'Хипербола' : 'Hyperbola',
      }[res.kind];

      let eqTex = '';
      if (res.kind === 'circle') {
        eqTex = String.raw`e = 0 \implies x^2 + y^2 = ${res.a}^2`;
      } else if (res.kind === 'ellipse') {
        eqTex = String.raw`e = ${res.e} < 1 \implies \frac{x^2}{${res.a}^2} + \frac{y^2}{${res.b.toFixed(2)}^2} = 1,\quad c = ${res.c.toFixed(2)}`;
      } else if (res.kind === 'parabola') {
        eqTex = String.raw`e = 1 \implies y^2 = 4(${res.a})x = 6x,\quad F(${res.a}, 0)`;
      } else {
        eqTex = String.raw`e = ${res.e} > 1 \implies \frac{x^2}{${res.a}^2} - \frac{y^2}{${res.b.toFixed(2)}^2} = 1,\quad c = ${res.c.toFixed(2)}`;
      }

      if (formulaEl) formulaEl.innerHTML = renderMath(`$$${eqTex}$$`);
      if (noteEl) {
        noteEl.innerHTML = renderLabNote(
          isBg
            ? String.raw`**${kindName}** ($e = ${res.e}$): тъмните точки показват фокусите, а прекъснатата линия показва директрисата или асимптотите.`
            : String.raw`**${kindName}** ($e = ${res.e}$): dark dots mark the foci, while dashed lines display the directrix or slant asymptotes.`,
        );
      }

      if (svgWrap) {
        const cx = 340;
        const cy = 112;
        const sc = 22;
        const mx = (x) => cx + x * sc;
        const my = (y) => cy - y * sc;

        let curveSvg = '';
        let auxSvg = '';
        if (res.kind === 'circle') {
          curveSvg = `<circle cx="${cx}" cy="${cy}" r="${(res.a * sc).toFixed(1)}" fill="#fef3ec" fill-opacity="0.35" stroke="#e06d38" stroke-width="2.6" />`;
        } else if (res.kind === 'ellipse') {
          curveSvg = `<ellipse cx="${cx}" cy="${cy}" rx="${(res.a * sc).toFixed(1)}" ry="${(res.b * sc).toFixed(1)}" fill="#fef3ec" fill-opacity="0.35" stroke="#e06d38" stroke-width="2.6" />`;
          const dx = mx(Math.min(11, res.directrixX));
          auxSvg = `<line x1="${dx.toFixed(1)}" y1="22" x2="${dx.toFixed(1)}" y2="202" stroke="#1c1e2a" stroke-width="1.4" stroke-dasharray="5 4" />`;
        } else if (res.kind === 'parabola') {
          const pts = [];
          for (let y = -4.0; y <= 4.01; y += 0.2) {
            const x = (y * y) / (4 * res.a);
            pts.push(`${mx(x).toFixed(1)},${my(y).toFixed(1)}`);
          }
          curveSvg = `<polyline points="${pts.join(' ')}" fill="none" stroke="#e06d38" stroke-width="2.6" />`;
          const dx = mx(res.directrixX);
          auxSvg = `<line x1="${dx.toFixed(1)}" y1="22" x2="${dx.toFixed(1)}" y2="202" stroke="#1c1e2a" stroke-width="1.6" stroke-dasharray="5 4" />`;
        } else {
          const leftPts = [];
          const rightPts = [];
          for (let t = -1.15; t <= 1.151; t += 0.08) {
            const rx = res.a * Math.cosh(t);
            const ry = res.b * Math.sinh(t);
            if (Math.abs(ry) <= 4.3 && rx <= 9.5) {
              rightPts.push(`${mx(rx).toFixed(1)},${my(ry).toFixed(1)}`);
              leftPts.push(`${mx(-rx).toFixed(1)},${my(ry).toFixed(1)}`);
            }
          }
          const slope = res.b / res.a;
          const xSpan = Math.min(9.5, 4.3 / Math.max(0.25, slope));
          auxSvg = `
            <line x1="${mx(-xSpan).toFixed(1)}" y1="${my(-slope * xSpan).toFixed(1)}" x2="${mx(xSpan).toFixed(1)}" y2="${my(slope * xSpan).toFixed(1)}" stroke="#8b90a0" stroke-width="1.4" stroke-dasharray="5 4" />
            <line x1="${mx(-xSpan).toFixed(1)}" y1="${my(slope * xSpan).toFixed(1)}" x2="${mx(xSpan).toFixed(1)}" y2="${my(-slope * xSpan).toFixed(1)}" stroke="#8b90a0" stroke-width="1.4" stroke-dasharray="5 4" />
          `;
          curveSvg = `
            <polyline points="${rightPts.join(' ')}" fill="none" stroke="#e06d38" stroke-width="2.6" />
            <polyline points="${leftPts.join(' ')}" fill="none" stroke="#e06d38" stroke-width="2.6" />
          `;
        }

        const fociSvg = res.foci
          .map(
            ([fx, fy], idx) => `
              <circle cx="${mx(fx).toFixed(1)}" cy="${my(fy).toFixed(1)}" r="5" fill="#1c1e2a" />
              <text x="${mx(fx).toFixed(1)}" y="${(my(fy) + 18).toFixed(1)}" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10.5" font-weight="700" fill="#1c1e2a">F${res.foci.length > 1 ? idx + 1 : ''}</text>
            `,
          )
          .join('');

        svgWrap.innerHTML = `
          <svg class="mm-geo-svg" viewBox="0 0 680 220" role="img" aria-label="${isBg ? 'Конично сечение според ексцентрицитета' : 'Conic section by eccentricity'}">
            <rect x="0" y="0" width="680" height="220" rx="10" fill="#ffffff" />
            <line x1="60" y1="${cy}" x2="620" y2="${cy}" stroke="#cbd0dc" stroke-width="1.4" />
            <line x1="${cx}" y1="18" x2="${cx}" y2="204" stroke="#cbd0dc" stroke-width="1.4" />
            ${auxSvg}
            ${curveSvg}
            ${fociSvg}
            <rect x="20" y="16" width="144" height="32" rx="8" fill="#1c1e2a" />
            <text x="92" y="36" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-size="11.5" font-weight="700" fill="#ffffff">${kindName} (e = ${res.e})</text>
          </svg>
        `;
      }
    };

    eEl?.addEventListener('input', update);
    document.querySelectorAll('[data-con]').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (eEl) eEl.value = btn.getAttribute('data-con');
        update();
      });
    });
    update();
    return;
  }

  // 4. 3D Point-to-Plane Distance Explorer
  if (type === 'plane-distance-3d-lab') {
    const xEl = document.getElementById('mm-p3d-x');
    const yEl = document.getElementById('mm-p3d-y');
    const zEl = document.getElementById('mm-p3d-z');
    const formulaEl = document.getElementById('mm-p3d-formula');
    const noteEl = document.getElementById('mm-p3d-note');
    const svgWrap = document.getElementById('mm-p3d-svg-wrap');
    let plane = { A: 2, B: -2, C: 1, D: -4 };

    const update = () => {
      const res = computePointPlaneDistance3D(
        plane.A,
        plane.B,
        plane.C,
        plane.D,
        xEl?.value,
        yEl?.value,
        zEl?.value,
      );
      const planeStr = `${res.A}x ${res.B >= 0 ? '+' : '-'} ${Math.abs(res.B)}y ${res.C >= 0 ? '+' : '-'} ${Math.abs(res.C)}z ${res.D >= 0 ? '+' : '-'} ${Math.abs(res.D)} = 0`;
      if (formulaEl) {
        formulaEl.innerHTML = renderMath(
          String.raw`$$\Pi:\ ${planeStr},\qquad d = \frac{|${res.signedNumerator}|}{\sqrt{${res.normSq}}} = ${res.distance}$$`,
        );
      }
      if (noteEl) {
        noteEl.innerHTML = renderLabNote(
          res.onPlane
            ? isBg
              ? String.raw`Точката **$P_0(${res.point.x}, ${res.point.y}, ${res.point.z})$** лежи точно в равнината $\Pi$, затова разстоянието е **$d = 0$**.`
              : String.raw`Point **$P_0(${res.point.x}, ${res.point.y}, ${res.point.z})$** lies directly on the plane $\Pi$, giving **$d = 0$**.`
            : isBg
              ? String.raw`Нормалата е $\vec{n} = (${res.A}, ${res.B}, ${res.C})$ с дължина $\|\vec{n}\| \approx ${res.normalNorm}$. Петата на перпендикуляра е **$H(${res.foot.x}, ${res.foot.y}, ${res.foot.z})$**.`
              : String.raw`Normal vector $\vec{n} = (${res.A}, ${res.B}, ${res.C})$ has length $\|\vec{n}\| \approx ${res.normalNorm}$. The orthogonal projection foot is **$H(${res.foot.x}, ${res.foot.y}, ${res.foot.z})$**.`,
        );
      }

      if (svgWrap) {
        // Isometric visual showing tilted plane, foot H, perpendicular segment of scaled height, point P0, and normal arrow
        const lift = Math.min(72, Math.max(0, res.distance * 18));
        const signDir = res.signedNumerator >= 0 ? -1 : 1;
        const hx = 340;
        const hy = 128;
        const px = hx;
        const py = hy + signDir * lift;
        svgWrap.innerHTML = `
          <svg class="mm-geo-svg" viewBox="0 0 680 218" role="img" aria-label="${isBg ? 'Перпендикулярно разстояние от точка до равнина в 3D' : '3D perpendicular distance from point to plane'}">
            <rect x="0" y="0" width="680" height="218" rx="10" fill="#ffffff" />
            <!-- Plane parallelogram -->
            <polygon points="150,152 290,94 530,94 390,152" fill="#f5f6f9" stroke="#1c1e2a" stroke-width="2" />
            <text x="206" y="142" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#1c1e2a">Π</text>
            <!-- Normal vector arrow from Q -->
            <line x1="250" y1="126" x2="250" y2="76" stroke="#2d7a6e" stroke-width="2.4" />
            <polygon points="250,68 245,80 255,80" fill="#2d7a6e" />
            <text x="234" y="96" text-anchor="end" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#2d7a6e">n = (${res.A},${res.B},${res.C})</text>
            <!-- Right-angle marker & perpendicular segment -->
            ${
              lift > 4
                ? `<rect x="${hx}" y="${signDir < 0 ? hy - 10 : hy}" width="10" height="10" fill="none" stroke="#e06d38" stroke-width="1.5" />
                   <line x1="${hx}" y1="${hy}" x2="${px}" y2="${py.toFixed(1)}" stroke="#e06d38" stroke-width="2.6" stroke-dasharray="5 3" />
                   <text x="${hx + 16}" y="${((hy + py) / 2 + 4).toFixed(1)}" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#c45624">d = ${res.distance}</text>`
                : ''
            }
            <!-- Foot H -->
            <circle cx="${hx}" cy="${hy}" r="5.5" fill="#1c1e2a" />
            <text x="${hx}" y="${hy + 22}" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="#1c1e2a">H(${res.foot.x}, ${res.foot.y}, ${res.foot.z})</text>
            <!-- Point P0 -->
            <circle cx="${px}" cy="${py.toFixed(1)}" r="6.5" fill="#e06d38" />
            <text x="${px}" y="${(py + (signDir < 0 ? -12 : 20)).toFixed(1)}" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#c45624">P₀(${res.point.x}, ${res.point.y}, ${res.point.z})</text>
          </svg>
        `;
      }
    };

    [xEl, yEl, zEl].forEach((el) => el?.addEventListener('input', update));
    document.querySelectorAll('[data-p3d]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const [A, B, C, D, x, y, z] = btn.getAttribute('data-p3d').split(',').map(Number);
        plane = { A, B, C, D };
        if (xEl) xEl.value = String(x);
        if (yEl) yEl.value = String(y);
        if (zEl) zEl.value = String(z);
        update();
      });
    });
    update();
    return;
  }

  // 5. Proof Strategy Comparator
  if (type === 'proof-strategy-lab') {
    const thmEl = document.getElementById('mm-prf-thm');
    const formulaEl = document.getElementById('mm-prf-formula');
    const noteEl = document.getElementById('mm-prf-note');
    const svgWrap = document.getElementById('mm-prf-svg-wrap');
    let mode = 'contrapositive';

    const update = () => {
      const { theorem, rows } = computeProofEquivalence(thmEl?.value);
      const copy = isBg ? theorem.bg : theorem.en;
      const modeTex =
        mode === 'direct'
          ? String.raw`P \implies Q`
          : mode === 'contrapositive'
            ? String.raw`\neg Q \implies \neg P \quad \equiv \quad (P \implies Q)`
            : String.raw`(P \land \neg Q \implies \bot) \quad \equiv \quad (P \implies Q)`;
      if (formulaEl) formulaEl.innerHTML = renderMath(`$$${modeTex}$$`);
      if (noteEl) {
        const detail = copy[mode];
        const recTag =
          mode === copy.best
            ? isBg
              ? ' **(най-естествен за тази теорема)**'
              : ' **(most natural for this theorem)**'
            : '';
        noteEl.innerHTML = renderLabNote(`${detail}${recTag}`);
      }

      if (svgWrap) {
        const headers = isBg
          ? ['P', 'Q', 'P ⇒ Q', '¬Q ⇒ ¬P', '¬(P ∧ ¬Q)', 'Q ⇒ P (обр.)']
          : ['P', 'Q', 'P ⇒ Q', '¬Q ⇒ ¬P', '¬(P ∧ ¬Q)', 'Q ⇒ P (conv.)'];
        const colX = [56, 118, 210, 326, 456, 594];
        const colW = [54, 54, 96, 112, 122, 120];
        const activeCol = mode === 'direct' ? 2 : mode === 'contrapositive' ? 3 : 4;
        const headSvg = headers
          .map(
            (h, i) => `
              <rect x="${colX[i] - colW[i] / 2}" y="22" width="${colW[i]}" height="30" rx="6" fill="${i === activeCol ? '#e06d38' : i === 5 ? '#f5f6f8' : '#1c1e2a'}" />
              <text x="${colX[i]}" y="41" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10.5" font-weight="700" fill="${i === 5 ? '#626778' : '#ffffff'}">${h}</text>
            `,
          )
          .join('');

        const rowsSvg = rows
          .map((r, ri) => {
            const y = 62 + ri * 34;
            const vals = [r.p, r.q, r.direct, r.contrapositive, r.contradiction, r.converse];
            return vals
              .map((v, ci) => {
                const isForbidden = ri === 1 && ci >= 2 && ci <= 4;
                const isMismatch = ci === 5 && v !== r.direct;
                const fill = isForbidden
                  ? '#fef3ec'
                  : isMismatch
                    ? '#fdecea'
                    : ci === activeCol
                      ? '#f0f4ff'
                      : '#ffffff';
                const stroke = isForbidden
                  ? '#e06d38'
                  : isMismatch
                    ? '#c6362b'
                    : '#e3e6ed';
                const txtColor = isMismatch ? '#c6362b' : v ? '#1c1e2a' : '#c45624';
                return `
                  <rect x="${colX[ci] - colW[ci] / 2}" y="${y}" width="${colW[ci]}" height="28" rx="6" fill="${fill}" stroke="${stroke}" />
                  <text x="${colX[ci]}" y="${y + 18}" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="${txtColor}">${v ? '1' : '0'}</text>
                `;
              })
              .join('');
          })
          .join('');

        svgWrap.innerHTML = `
          <svg class="mm-geo-svg" viewBox="0 0 680 206" role="img" aria-label="${isBg ? 'Таблица на равностойност на методите за доказателство' : 'Truth-table equivalence of proof methods'}">
            <rect x="0" y="0" width="680" height="206" rx="10" fill="#ffffff" />
            ${headSvg}
            ${rowsSvg}
          </svg>
        `;
      }
    };

    thmEl?.addEventListener('change', update);
    document.querySelectorAll('[data-prf]').forEach((btn) => {
      btn.addEventListener('click', () => {
        mode = btn.getAttribute('data-prf');
        update();
      });
    });
    update();
    return;
  }

  // 6. Cantor Diagonal Table Explorer
  if (type === 'cantor-diagonal-lab') {
    const formulaEl = document.getElementById('mm-cnt-formula');
    const noteEl = document.getElementById('mm-cnt-note');
    const svgWrap = document.getElementById('mm-cnt-svg-wrap');

    const presets = {
      'preset-1': [
        [0, 1, 0, 1, 1],
        [1, 1, 0, 0, 1],
        [0, 0, 1, 1, 0],
        [1, 0, 1, 0, 1],
        [0, 1, 1, 0, 0],
      ],
      'preset-2': [
        [1, 0, 1, 0, 0],
        [0, 0, 1, 1, 1],
        [1, 1, 0, 1, 0],
        [0, 1, 0, 1, 1],
        [1, 0, 0, 0, 1],
      ],
    };
    let grid = presets['preset-1'].map((r) => [...r]);

    const update = () => {
      const res = computeCantorDiagonal(grid);
      const diagStr = res.diagonal.join('');
      const antiStr = res.antiDiagonal.join('');
      if (formulaEl) {
        formulaEl.innerHTML = renderMath(
          String.raw`$$\text{diag} = (${res.diagonal.join(', ')}) \implies d = (${res.antiDiagonal.join(', ')},\dots) \notin \{s_1,\dots,s_5\}$$`,
        );
      }
      if (noteEl) {
        noteEl.innerHTML = renderLabNote(
          isBg
            ? String.raw`Диагоналът е **$0.${diagStr}\ldots$**, а обърнатата редица е **$d = 0.${antiStr}\ldots$** и се различава от всеки ред $s_k$ на позиция $k$ (кликни върху медна диагонална клетка, за да я смениш).`
            : String.raw`The main diagonal is **$0.${diagStr}\ldots$**, so the flipped sequence **$d = 0.${antiStr}\ldots$** disagrees with every row $s_k$ at position $k$ (click any copper diagonal cell to toggle it).`,
        );
      }

      if (svgWrap) {
        const cellW = 42;
        const cellH = 30;
        const startX = 112;
        const startY = 20;
        let cellsSvg = '';
        for (let r = 0; r < res.n; r++) {
          const y = startY + r * (cellH + 6);
          cellsSvg += `<text x="${startX - 16}" y="${y + 20}" text-anchor="end" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#1c1e2a">s${r + 1} =</text>`;
          for (let c = 0; c < res.n; c++) {
            const x = startX + c * (cellW + 6);
            const isDiag = r === c;
            cellsSvg += `
              <g data-cnt-cell="${r},${c}" style="${isDiag ? 'cursor:pointer' : ''}">
                <rect x="${x}" y="${y}" width="${cellW}" height="${cellH}" rx="6" fill="${isDiag ? '#fef3ec' : '#f7f8fa'}" stroke="${isDiag ? '#e06d38' : '#e3e6ed'}" stroke-width="${isDiag ? '2' : '1'}" />
                <text x="${x + cellW / 2}" y="${y + 20}" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="13" font-weight="700" fill="${isDiag ? '#c45624' : '#1c1e2a'}">${res.grid[r][c]}</text>
              </g>
            `;
          }
          const rightX = startX + res.n * (cellW + 6) + 18;
          cellsSvg += `<text x="${rightX}" y="${y + 20}" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="600" fill="#626778">d${r + 1} = ${res.antiDiagonal[r]} ≠ ${res.diagonal[r]}</text>`;
        }

        const antiY = startY + res.n * (cellH + 6) + 14;
        cellsSvg += `<text x="${startX - 16}" y="${antiY + 21}" text-anchor="end" font-family="IBM Plex Mono, monospace" font-size="12.5" font-weight="700" fill="#c45624">d =</text>`;
        for (let c = 0; c < res.n; c++) {
          const x = startX + c * (cellW + 6);
          cellsSvg += `
            <rect x="${x}" y="${antiY}" width="${cellW}" height="${cellH}" rx="6" fill="#1c1e2a" />
            <text x="${x + cellW / 2}" y="${antiY + 20}" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="13" font-weight="700" fill="#ffffff">${res.antiDiagonal[c]}</text>
          `;
        }
        const badgeX = startX + res.n * (cellW + 6) + 18;
        cellsSvg += `<text x="${badgeX}" y="${antiY + 20}" font-family="IBM Plex Sans, sans-serif" font-size="11.5" font-weight="700" fill="#c45624">${isBg ? 'липсва в списъка' : 'not in the list'}</text>`;

        svgWrap.innerHTML = `
          <svg class="mm-geo-svg" viewBox="0 0 680 256" role="img" aria-label="${isBg ? 'Диагонална таблица на Кантор' : 'Cantor diagonal binary table'}">
            <rect x="0" y="0" width="680" height="256" rx="10" fill="#ffffff" />
            ${cellsSvg}
          </svg>
        `;

        svgWrap.querySelectorAll('[data-cnt-cell]').forEach((g) => {
          const [r, c] = g.getAttribute('data-cnt-cell').split(',').map(Number);
          if (r === c) {
            g.addEventListener('click', () => {
              grid[r][c] = 1 - grid[r][c];
              update();
            });
          }
        });
      }
    };

    document.querySelectorAll('[data-cnt]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const action = btn.getAttribute('data-cnt');
        if (action === 'flip-all') {
          for (let i = 0; i < grid.length; i++) grid[i][i] = 1 - grid[i][i];
        } else if (presets[action]) {
          grid = presets[action].map((r) => [...r]);
        }
        update();
      });
    });
    update();
  }
}
