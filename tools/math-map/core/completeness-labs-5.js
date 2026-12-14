// Pure helpers, HTML renderers, and interactive lab binders for Completeness Batch 5
// Covers: Completeness & Supremum, Hyperbolic Functions & Catenary, Ramsey Theory (K5/K6),
// Double Integrals & Fubini's Theorem, Predicate Logic & Quantifiers, and Gaussian Integers Z[i].

function isOrdinaryPrime(n) {
  const k = Math.abs(Math.trunc(n));
  if (k < 2) return false;
  if (k === 2) return true;
  if (k % 2 === 0) return false;
  for (let d = 3; d * d <= k; d += 2) {
    if (k % d === 0) return false;
  }
  return true;
}

function fmtGaussian(a, b) {
  if (b === 0) return `${a}`;
  if (a === 0) {
    if (b === 1) return 'i';
    if (b === -1) return '-i';
    return `${b}i`;
  }
  if (b === 1) return `${a} + i`;
  if (b === -1) return `${a} - i`;
  return b > 0 ? `${a} + ${b}i` : `${a} - ${Math.abs(b)}i`;
}

// ============================================================================
// 1. Completeness & Supremum Lab (supremum-completeness-lab)
// ============================================================================

export function computeSupremumAnalysis(setIdIn, epsIn) {
  const valid = ['harmonic', 'sqrt2', 'alternating', 'shifted'];
  const setId = valid.includes(setIdIn) ? setIdIn : 'harmonic';
  const epsRaw = Number(epsIn);
  const eps = Number.isFinite(epsRaw) ? Math.max(0.02, Math.min(0.6, Number(epsRaw.toFixed(2)))) : 0.15;

  let sup = 1;
  let inf = 0;
  let hasMax = false;
  let hasMin = true;
  let samples = [];
  let witnessValue = 0;
  let witnessLabel = '';
  let minRange = -0.2;
  let maxRange = 1.3;

  if (setId === 'harmonic') {
    sup = 1;
    inf = 0;
    hasMax = false;
    hasMin = true;
    for (let n = 1; n <= 24; n++) samples.push({ n, val: 1 - 1 / n });
    const witnessN = Math.floor(1 / eps) + 1;
    witnessValue = 1 - 1 / witnessN;
    witnessLabel = `n = ${witnessN}, a_n = ${(witnessValue).toFixed(4)}`;
    minRange = -0.15;
    maxRange = 1.25;
  } else if (setId === 'sqrt2') {
    sup = Math.SQRT2;
    inf = -Math.SQRT2;
    hasMax = false;
    hasMin = false;
    const rats = [-1.4, -1.25, -1.0, -0.5, 0, 0.5, 1.0, 1.2, 1.3, 1.35, 1.4, 1.41, 1.414];
    samples = rats.map((val, i) => ({ n: i + 1, val }));
    const denom = Math.max(2, Math.ceil(2 / eps));
    const num = Math.floor(Math.SQRT2 * denom);
    const q = num / denom;
    witnessValue = q * q < 2 ? q : (num - 1) / denom;
    witnessLabel = `q = ${Math.round(witnessValue * denom)}/${denom} = ${witnessValue.toFixed(4)}`;
    minRange = -1.65;
    maxRange = 1.75;
  } else if (setId === 'alternating') {
    sup = 1.5;
    inf = -1;
    hasMax = true;
    hasMin = false;
    for (let n = 1; n <= 18; n++) {
      samples.push({ n, val: (n % 2 === 0 ? 1 : -1) + 1 / n });
    }
    witnessValue = 1.5;
    witnessLabel = 'n = 2, a_2 = 1.5000';
    minRange = -1.3;
    maxRange = 1.85;
  } else {
    // shifted: {2 + 1/n}
    sup = 3;
    inf = 2;
    hasMax = true;
    hasMin = false;
    for (let n = 1; n <= 20; n++) samples.push({ n, val: 2 + 1 / n });
    witnessValue = 3;
    witnessLabel = 'n = 1, a_1 = 3.0000';
    minRange = 1.75;
    maxRange = 3.25;
  }

  return {
    setId,
    eps,
    sup: Number(sup.toFixed(4)),
    inf: Number(inf.toFixed(4)),
    hasMax,
    hasMin,
    bandLow: Number((sup - eps).toFixed(4)),
    witnessValue: Number(witnessValue.toFixed(4)),
    witnessLabel,
    samples,
    minRange,
    maxRange,
  };
}

// ============================================================================
// 2. Hyperbolic Functions & Catenary Lab (hyperbolic-catenary-lab)
// ============================================================================

export function computeHyperbolicValues(xIn, aIn) {
  const xRaw = Number(xIn);
  const aRaw = Number(aIn);
  const x = Number.isFinite(xRaw) ? Math.max(-2.4, Math.min(2.4, Number(xRaw.toFixed(2)))) : 1.0;
  const a = Number.isFinite(aRaw) ? Math.max(0.5, Math.min(3.0, Number(aRaw.toFixed(2)))) : 1.2;

  const coshX = Math.cosh(x);
  const sinhX = Math.sinh(x);
  const tanhX = Math.tanh(x);
  const expPos = Math.exp(x);
  const expNeg = Math.exp(-x);
  const identityDiff = coshX * coshX - sinhX * sinhX;
  const catenaryY = a * Math.cosh(x / a);
  const parabolaY = a + (x * x) / (2 * a);
  const arcLength = a * Math.sinh(Math.abs(x) / a);

  return {
    x,
    a,
    coshX: Number(coshX.toFixed(4)),
    sinhX: Number(sinhX.toFixed(4)),
    tanhX: Number(tanhX.toFixed(4)),
    expPos: Number(expPos.toFixed(4)),
    expNeg: Number(expNeg.toFixed(4)),
    identityDiff: Number(identityDiff.toFixed(6)),
    catenaryY: Number(catenaryY.toFixed(4)),
    parabolaY: Number(parabolaY.toFixed(4)),
    arcLength: Number(arcLength.toFixed(4)),
  };
}

// ============================================================================
// 3. Ramsey Theory K5/K6 Coloring Lab (ramsey-coloring-lab)
// ============================================================================

export function buildRamseyEdges(nIn) {
  const n = nIn === 5 ? 5 : 6;
  const edges = [];
  for (let i = 0; i < n; i++) {
    for (let j = i + 1; j < n; j++) {
      edges.push([i, j]);
    }
  }
  return edges;
}

export function defaultRamseyColors(nIn) {
  const n = nIn === 5 ? 5 : 6;
  const edges = buildRamseyEdges(n);
  if (n === 5) {
    // Classic C5 orange outer cycle, teal inner 5-star -> 0 monochromatic triangles!
    return edges.map(([u, v]) => {
      const diff = Math.min(v - u, n - (v - u));
      return diff === 1 ? 0 : 1;
    });
  }
  // K6: balanced coloring achieving the minimum possible 2 monochromatic triangles
  return edges.map(([u, v]) => {
    const diff = Math.min(v - u, n - (v - u));
    if (diff === 1) return 0;
    if (diff === 2) return 1;
    return u === 0 ? 0 : 1;
  });
}

export function computeRamseyTriangles(nIn, colorsIn) {
  const n = nIn === 5 ? 5 : 6;
  const edges = buildRamseyEdges(n);
  const fallback = defaultRamseyColors(n);
  const colors = Array.isArray(colorsIn) && colorsIn.length === edges.length
    ? colorsIn.map((c) => (c ? 1 : 0))
    : fallback;

  const colorMap = new Map();
  edges.forEach(([u, v], idx) => {
    colorMap.set(`${u}-${v}`, colors[idx]);
  });

  const orangeTriangles = [];
  const tealTriangles = [];
  for (let i = 0; i < n; i++) {
    for (let j = i + 1; j < n; j++) {
      for (let k = j + 1; k < n; k++) {
        const c1 = colorMap.get(`${i}-${j}`);
        const c2 = colorMap.get(`${j}-${k}`);
        const c3 = colorMap.get(`${i}-${k}`);
        if (c1 === c2 && c2 === c3) {
          if (c1 === 0) orangeTriangles.push([i, j, k]);
          else tealTriangles.push([i, j, k]);
        }
      }
    }
  }

  return {
    n,
    edges,
    colors,
    orangeTriangles,
    tealTriangles,
    totalMono: orangeTriangles.length + tealTriangles.length,
    orangeEdges: colors.filter((c) => c === 0).length,
    tealEdges: colors.filter((c) => c === 1).length,
  };
}

// ============================================================================
// 4. Double Integrals & Fubini Lab (double-integral-fubini-lab)
// ============================================================================

export function computeDoubleIntegralFubini(funcIdIn, aIn, bIn, gridNIn) {
  const valid = ['plane', 'paraboloid', 'bilinear', 'cubic'];
  const funcId = valid.includes(funcIdIn) ? funcIdIn : 'plane';
  const aRaw = Number(aIn);
  const bRaw = Number(bIn);
  const nRaw = Math.round(Number(gridNIn));
  const a = Number.isFinite(aRaw) ? Math.max(1, Math.min(4, Number(aRaw.toFixed(1)))) : 2;
  const b = Number.isFinite(bRaw) ? Math.max(1, Math.min(4, Number(bRaw.toFixed(1)))) : 2;
  const gridN = Number.isFinite(nRaw) ? Math.max(2, Math.min(10, nRaw)) : 4;

  const evalFn = (x, y) => {
    if (funcId === 'plane') return x + 2 * y;
    if (funcId === 'paraboloid') return x * x + y * y;
    if (funcId === 'bilinear') return 1 + x * y;
    return 3 * x * x + 2 * y;
  };

  let exactVolume = 0;
  if (funcId === 'plane') {
    exactVolume = (a * a * b) / 2 + a * b * b;
  } else if (funcId === 'paraboloid') {
    exactVolume = (a * a * a * b) / 3 + (a * b * b * b) / 3;
  } else if (funcId === 'bilinear') {
    exactVolume = a * b + (a * a * b * b) / 4;
  } else {
    exactVolume = a * a * a * b + a * b * b;
  }

  const dx = a / gridN;
  const dy = b / gridN;
  const cells = [];
  let riemannSum = 0;
  let maxVal = 0.001;
  for (let i = 0; i < gridN; i++) {
    for (let j = 0; j < gridN; j++) {
      const xm = (i + 0.5) * dx;
      const ym = (j + 0.5) * dy;
      const val = evalFn(xm, ym);
      maxVal = Math.max(maxVal, val);
      riemannSum += val * dx * dy;
      cells.push({ i, j, xm, ym, val });
    }
  }

  const absError = Math.abs(riemannSum - exactVolume);
  const avgHeight = exactVolume / (a * b);

  return {
    funcId,
    a,
    b,
    gridN,
    exactVolume: Number(exactVolume.toFixed(4)),
    riemannSum: Number(riemannSum.toFixed(4)),
    absError: Number(absError.toFixed(4)),
    avgHeight: Number(avgHeight.toFixed(4)),
    maxVal: Number(maxVal.toFixed(4)),
    cells,
  };
}

// ============================================================================
// 5. Predicate Logic & Quantifiers Lab (quantifier-truth-lab)
// ============================================================================

export function buildQuantifierPreset(presetId) {
  const grid = [];
  for (let x = 1; x <= 4; x++) {
    const row = [];
    for (let y = 1; y <= 4; y++) {
      if (presetId === 'eq') row.push(x === y);
      else if (presetId === 'le') row.push(x <= y);
      else if (presetId === 'lt') row.push(x < y);
      else if (presetId === 'div') row.push(y % x === 0);
      else row.push(true);
    }
    grid.push(row);
  }
  return grid;
}

export function computeQuantifierMatrix(gridIn) {
  const grid = Array.isArray(gridIn) && gridIn.length === 4
    ? gridIn.map((r) => (Array.isArray(r) && r.length === 4 ? r.map(Boolean) : [false, false, false, false]))
    : buildQuantifierPreset('eq');

  const rowHasTrue = grid.map((r) => r.some(Boolean));
  const rowAllTrue = grid.map((r) => r.every(Boolean));
  const colAllTrue = [0, 1, 2, 3].map((c) => grid.every((r) => r[c]));

  const allAll = rowAllTrue.every(Boolean);
  const allExists = rowHasTrue.every(Boolean);
  const existsAll = colAllTrue.some(Boolean);
  const existsExists = rowHasTrue.some(Boolean);

  const universalWitnessCol = colAllTrue.findIndex(Boolean);
  const failingRowForAllExists = rowHasTrue.findIndex((ok) => !ok);
  let trueCount = 0;
  for (let r = 0; r < 4; r++) {
    for (let c = 0; c < 4; c++) {
      if (grid[r][c]) trueCount++;
    }
  }

  return {
    grid,
    allAll,
    allExists,
    existsAll,
    existsExists,
    universalWitnessY: universalWitnessCol >= 0 ? universalWitnessCol + 1 : null,
    failingRowX: failingRowForAllExists >= 0 ? failingRowForAllExists + 1 : null,
    trueCount,
  };
}

// ============================================================================
// 6. Gaussian Integers Z[i] & UFD Lab (gaussian-integers-lab)
// ============================================================================

export function computeGaussianInteger(aIn, bIn, divAIn = 1, divBIn = 2) {
  const aRaw = Math.round(Number(aIn));
  const bRaw = Math.round(Number(bIn));
  const a = Number.isFinite(aRaw) ? Math.max(-20, Math.min(20, aRaw)) : 5;
  const b = Number.isFinite(bRaw) ? Math.max(-20, Math.min(20, bRaw)) : 0;

  let c = Math.round(Number(divAIn));
  let d = Math.round(Number(divBIn));
  if (!Number.isFinite(c) || !Number.isFinite(d) || (c === 0 && d === 0)) {
    c = 1;
    d = 2;
  }

  const norm = a * a + b * b;
  const isZero = a === 0 && b === 0;
  const isUnit = norm === 1;

  let isPrime = false;
  if (!isZero && !isUnit) {
    if (a === 0 || b === 0) {
      const m = Math.abs(a === 0 ? b : a);
      isPrime = isOrdinaryPrime(m) && m % 4 === 3;
    } else {
      isPrime = isOrdinaryPrime(norm);
    }
  }

  // Find a nontrivial factorization alpha = f1 * f2 if composite
  let factor1 = null;
  let factor2 = null;
  if (!isZero && !isUnit && !isPrime) {
    outer: for (let u = 1; u * u <= norm; u++) {
      for (let v = 0; u * u + v * v < norm; v++) {
        const nuv = u * u + v * v;
        if (nuv <= 1 || norm % nuv !== 0) continue;
        // Try both (u + vi) and (u - vi)
        const candidates = v === 0 ? [[u, 0]] : [[u, v], [u, -v]];
        for (const [cu, cv] of candidates) {
          const numRe = a * cu + b * cv;
          const numIm = b * cu - a * cv;
          if (numRe % nuv === 0 && numIm % nuv === 0) {
            factor1 = { a: cu, b: cv, label: fmtGaussian(cu, cv), norm: nuv };
            const qRe = numRe / nuv;
            const qIm = numIm / nuv;
            factor2 = { a: qRe, b: qIm, label: fmtGaussian(qRe, qIm), norm: qRe * qRe + qIm * qIm };
            break outer;
          }
        }
      }
    }
  }

  // Euclidean division alpha = beta * q + r
  const normBeta = c * c + d * d;
  const exactRe = (a * c + b * d) / normBeta;
  const exactIm = (b * c - a * d) / normBeta;
  const qRe = Math.round(exactRe);
  const qIm = Math.round(exactIm);
  const rRe = a - (c * qRe - d * qIm);
  const rIm = b - (c * qIm + d * qRe);
  const normR = rRe * rRe + rIm * rIm;

  return {
    a,
    b,
    label: fmtGaussian(a, b),
    norm,
    isZero,
    isUnit,
    isPrime,
    factor1,
    factor2,
    beta: { a: c, b: d, label: fmtGaussian(c, d), norm: normBeta },
    exactQuotient: { re: Number(exactRe.toFixed(2)), im: Number(exactIm.toFixed(2)) },
    quotient: { a: qRe, b: qIm, label: fmtGaussian(qRe, qIm) },
    remainder: { a: rRe, b: rIm, label: fmtGaussian(rRe, rIm), norm: normR },
  };
}

// ============================================================================
// Markup Renderer for Batch 5 Interactive Labs
// ============================================================================

export function renderCompleteness5InteractiveMarkup(type, headerHtml, lang, ui, escapeHtml) {
  const isBg = lang !== 'en';

  if (type === 'supremum-completeness-lab') {
    return `
      <div class="mm-interactive" data-interactive="supremum-completeness-lab">
        ${headerHtml}
        <div class="mm-lab-controls">
          <div class="mm-lab-presets" role="group" aria-label="${escapeHtml(ui.examples)}">
            <button type="button" class="mm-lab-preset is-active" data-sup-set="harmonic">1 − 1/n</button>
            <button type="button" class="mm-lab-preset" data-sup-set="sqrt2">q² &lt; 2 (ℚ)</button>
            <button type="button" class="mm-lab-preset" data-sup-set="alternating">(−1)ⁿ + 1/n</button>
            <button type="button" class="mm-lab-preset" data-sup-set="shifted">2 + 1/n</button>
          </div>
          <label class="mm-lab-field">
            <span>ε =</span>
            <input type="range" id="mm-sup-eps" min="0.04" max="0.50" step="0.02" value="0.16" />
            <span class="mm-lab-val" id="mm-sup-eps-val">0.16</span>
          </label>
        </div>
        <div class="mm-lab-result">
          <div class="mm-lab-formula" id="mm-sup-formula"></div>
          <div class="mm-lab-note" id="mm-sup-note"></div>
          <div id="mm-sup-svg"></div>
        </div>
      </div>
    `;
  }

  if (type === 'hyperbolic-catenary-lab') {
    return `
      <div class="mm-interactive" data-interactive="hyperbolic-catenary-lab">
        ${headerHtml}
        <div class="mm-lab-controls">
          <label class="mm-lab-field">
            <span>x =</span>
            <input type="range" id="mm-hyp-x" min="-2.0" max="2.0" step="0.1" value="1.0" />
            <span class="mm-lab-val" id="mm-hyp-x-val">1.0</span>
          </label>
          <label class="mm-lab-field">
            <span>a =</span>
            <input type="range" id="mm-hyp-a" min="0.6" max="2.4" step="0.2" value="1.2" />
            <span class="mm-lab-val" id="mm-hyp-a-val">1.2</span>
          </label>
          <div class="mm-lab-presets" role="group" aria-label="${escapeHtml(ui.examples)}">
            <button type="button" class="mm-lab-preset" data-hyp="0,1.2">x = 0</button>
            <button type="button" class="mm-lab-preset" data-hyp="0.7,1.2">x ≈ ln 2</button>
            <button type="button" class="mm-lab-preset" data-hyp="1.1,1.0">x ≈ ln 3</button>
            <button type="button" class="mm-lab-preset" data-hyp="-1.5,1.6">x = −1.5</button>
          </div>
        </div>
        <div class="mm-lab-result">
          <div class="mm-lab-formula" id="mm-hyp-formula"></div>
          <div class="mm-lab-note" id="mm-hyp-note"></div>
          <div id="mm-hyp-svg"></div>
        </div>
      </div>
    `;
  }

  if (type === 'ramsey-coloring-lab') {
    return `
      <div class="mm-interactive" data-interactive="ramsey-coloring-lab">
        ${headerHtml}
        <div class="mm-lab-controls">
          <div class="mm-lab-presets" role="group" aria-label="${escapeHtml(ui.examples)}">
            <button type="button" class="mm-lab-preset" data-ramsey-mode="k5">${isBg ? 'K₅ (0 триъгълника)' : 'K₅ (0 triangles)'}</button>
            <button type="button" class="mm-lab-preset is-active" data-ramsey-mode="k6">${isBg ? 'K₆ (минимум 2)' : 'K₆ (min 2)'}</button>
            <button type="button" class="mm-lab-preset" data-ramsey-mode="k6-alt">${isBg ? 'K₆ (редуващо)' : 'K₆ (alternating)'}</button>
            <button type="button" class="mm-lab-preset" data-ramsey-mode="k6-orange">${isBg ? 'K₆ (всички оранжеви)' : 'K₆ (all orange)'}</button>
          </div>
        </div>
        <div class="mm-lab-result">
          <div class="mm-lab-formula" id="mm-ram-formula"></div>
          <div class="mm-lab-note" id="mm-ram-note"></div>
          <div id="mm-ram-svg"></div>
        </div>
      </div>
    `;
  }

  if (type === 'double-integral-fubini-lab') {
    return `
      <div class="mm-interactive" data-interactive="double-integral-fubini-lab">
        ${headerHtml}
        <div class="mm-lab-controls">
          <div class="mm-lab-presets" role="group" aria-label="${escapeHtml(ui.examples)}">
            <button type="button" class="mm-lab-preset is-active" data-fub-fn="plane">x + 2y</button>
            <button type="button" class="mm-lab-preset" data-fub-fn="paraboloid">x² + y²</button>
            <button type="button" class="mm-lab-preset" data-fub-fn="bilinear">1 + xy</button>
            <button type="button" class="mm-lab-preset" data-fub-fn="cubic">3x² + 2y</button>
          </div>
          <label class="mm-lab-field">
            <span>a =</span>
            <input type="range" id="mm-fub-a" min="1" max="3" step="0.5" value="2" />
            <span class="mm-lab-val" id="mm-fub-a-val">2.0</span>
          </label>
          <label class="mm-lab-field">
            <span>b =</span>
            <input type="range" id="mm-fub-b" min="1" max="3" step="0.5" value="2" />
            <span class="mm-lab-val" id="mm-fub-b-val">2.0</span>
          </label>
          <label class="mm-lab-field">
            <span>${isBg ? 'Мрежа n×n =' : 'Grid n×n ='}</span>
            <input type="range" id="mm-fub-n" min="2" max="8" step="1" value="4" />
            <span class="mm-lab-val" id="mm-fub-n-val">4</span>
          </label>
        </div>
        <div class="mm-lab-result">
          <div class="mm-lab-formula" id="mm-fub-formula"></div>
          <div class="mm-lab-note" id="mm-fub-note"></div>
          <div id="mm-fub-svg"></div>
        </div>
      </div>
    `;
  }

  if (type === 'quantifier-truth-lab') {
    return `
      <div class="mm-interactive" data-interactive="quantifier-truth-lab">
        ${headerHtml}
        <div class="mm-lab-controls">
          <div class="mm-lab-presets" role="group" aria-label="${escapeHtml(ui.examples)}">
            <button type="button" class="mm-lab-preset is-active" data-quant-preset="eq">x = y</button>
            <button type="button" class="mm-lab-preset" data-quant-preset="le">x ≤ y</button>
            <button type="button" class="mm-lab-preset" data-quant-preset="lt">x &lt; y</button>
            <button type="button" class="mm-lab-preset" data-quant-preset="div">x | y</button>
            <button type="button" class="mm-lab-preset" data-quant-preset="all">${isBg ? 'Всички T' : 'All T'}</button>
          </div>
        </div>
        <div class="mm-lab-result">
          <div class="mm-lab-formula" id="mm-quant-formula"></div>
          <div class="mm-lab-note" id="mm-quant-note"></div>
          <div id="mm-quant-board"></div>
        </div>
      </div>
    `;
  }

  if (type === 'gaussian-integers-lab') {
    return `
      <div class="mm-interactive" data-interactive="gaussian-integers-lab">
        ${headerHtml}
        <div class="mm-lab-controls">
          <label class="mm-lab-field">
            <span>a =</span>
            <input type="range" id="mm-gauss-a" min="-6" max="8" step="1" value="5" />
            <span class="mm-lab-val" id="mm-gauss-a-val">5</span>
          </label>
          <label class="mm-lab-field">
            <span>b =</span>
            <input type="range" id="mm-gauss-b" min="-6" max="6" step="1" value="0" />
            <span class="mm-lab-val" id="mm-gauss-b-val">0</span>
          </label>
          <div class="mm-lab-presets" role="group" aria-label="${escapeHtml(ui.examples)}">
            <button type="button" class="mm-lab-preset" data-gauss="5,0">${isBg ? '5 (разлага се)' : '5 (splits)'}</button>
            <button type="button" class="mm-lab-preset" data-gauss="3,0">${isBg ? '3 (просто)' : '3 (prime)'}</button>
            <button type="button" class="mm-lab-preset" data-gauss="2,1">2 + i (N=5)</button>
            <button type="button" class="mm-lab-preset" data-gauss="3,2">3 + 2i (N=13)</button>
            <button type="button" class="mm-lab-preset" data-gauss="4,2">4 + 2i</button>
          </div>
        </div>
        <div class="mm-lab-result">
          <div class="mm-lab-formula" id="mm-gauss-formula"></div>
          <div class="mm-lab-note" id="mm-gauss-note"></div>
          <div id="mm-gauss-svg"></div>
        </div>
      </div>
    `;
  }

  return null;
}

// ============================================================================
// Interactive Lab Binders for Batch 5
// ============================================================================

export function bindCompleteness5InteractiveLab(type, lang, renderMath, renderLabNote) {
  const isBg = lang !== 'en';

  // 1. Supremum & Completeness Lab
  if (type === 'supremum-completeness-lab') {
    const epsEl = document.getElementById('mm-sup-eps');
    const epsValEl = document.getElementById('mm-sup-eps-val');
    const formulaEl = document.getElementById('mm-sup-formula');
    const noteEl = document.getElementById('mm-sup-note');
    const svgWrap = document.getElementById('mm-sup-svg');
    const btns = Array.from(document.querySelectorAll('[data-sup-set]'));
    let curSet = 'harmonic';

    const update = () => {
      const eps = Number(epsEl?.value || 0.16);
      if (epsValEl) epsValEl.textContent = eps.toFixed(2);
      const r = computeSupremumAnalysis(curSet, eps);

      if (formulaEl) {
        const supSym = curSet === 'sqrt2' ? '\\sqrt{2} \\approx 1.4142' : String(r.sup);
        const infSym = curSet === 'sqrt2' ? '-\\sqrt{2} \\approx -1.4142' : String(r.inf);
        formulaEl.innerHTML = renderMath(`$$\\inf A = ${infSym}, \\quad \\sup A = ${supSym}, \\quad \\sup A - \\varepsilon = ${r.bandLow}$$`);
      }
      if (noteEl) {
        const maxStrBg = r.hasMax ? 'достига се (има максимум)' : 'не принадлежи на $A$ (няма максимум)';
        const maxStrEn = r.hasMax ? 'attained (maximum exists)' : 'not in $A$ (no maximum)';
        const msgBg = `В $\\varepsilon$-ивицата $(${r.bandLow}, ${r.sup}]$ винаги попада елемент от $A$: например $${r.witnessLabel}$. Супремумът ${maxStrBg}.`;
        const msgEn = `Inside the $\\varepsilon$-band $(${r.bandLow}, ${r.sup}]$, we always find an element of $A$, such as $${r.witnessLabel}$. The supremum is ${maxStrEn}.`;
        noteEl.innerHTML = renderLabNote(isBg ? msgBg : msgEn);
      }

      if (svgWrap) {
        const x0 = 44;
        const x1 = 636;
        const toX = (v) => x0 + ((v - r.minRange) / (r.maxRange - r.minRange)) * (x1 - x0);
        const yLine = 98;
        const supX = toX(r.sup);
        const infX = toX(r.inf);
        const bandX = toX(r.bandLow);
        const witX = toX(r.witnessValue);

        const dots = r.samples.map((s) => {
          const sx = toX(s.val);
          return `<circle cx="${sx.toFixed(1)}" cy="${yLine}" r="4" fill="#2d7a6e" opacity="0.78" />`;
        }).join('');

        svgWrap.innerHTML = `
          <svg class="mm-proof-svg" viewBox="0 0 680 182" role="img" aria-label="${isBg ? 'Числовата права със супремум и епсилон-околност' : 'Number line with supremum and epsilon band'}">
            <rect x="0" y="0" width="680" height="182" rx="10" fill="#ffffff" />
            <!-- Epsilon shaded band -->
            <rect x="${bandX.toFixed(1)}" y="54" width="${Math.max(4, supX - bandX).toFixed(1)}" height="88" rx="4" fill="rgba(224,109,56,0.16)" stroke="#e06d38" stroke-dasharray="4 3" />
            <text x="${((bandX + supX) / 2).toFixed(1)}" y="46" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="#c45624">(sup − ε, sup]</text>

            <!-- Number line -->
            <line x1="28" y1="${yLine}" x2="652" y2="${yLine}" stroke="#1c1e2a" stroke-width="2" />
            <polygon points="658,${yLine} 648,${yLine - 4} 648,${yLine + 4}" fill="#1c1e2a" />

            <!-- Inf marker -->
            <line x1="${infX.toFixed(1)}" y1="${yLine - 18}" x2="${infX.toFixed(1)}" y2="${yLine + 18}" stroke="#2d7a6e" stroke-width="2.4" />
            <text x="${infX.toFixed(1)}" y="142" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#2d7a6e">inf = ${r.inf}</text>

            <!-- Sample points -->
            ${dots}

            <!-- Witness point -->
            <circle cx="${witX.toFixed(1)}" cy="${yLine}" r="7" fill="#e06d38" stroke="#ffffff" stroke-width="2" />
            <text x="${Math.min(590, Math.max(90, witX)).toFixed(1)}" y="164" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="#c45624">${isBg ? 'елемент в ивицата' : 'witness'}: ${r.witnessValue}</text>

            <!-- Sup marker -->
            <line x1="${supX.toFixed(1)}" y1="54" x2="${supX.toFixed(1)}" y2="142" stroke="#1c1e2a" stroke-width="2.6" />
            <circle cx="${supX.toFixed(1)}" cy="${yLine}" r="5.5" fill="${r.hasMax ? '#1c1e2a' : '#ffffff'}" stroke="#1c1e2a" stroke-width="2.2" />
            <text x="${Math.min(620, supX).toFixed(1)}" y="28" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#1c1e2a">sup A = ${r.sup}</text>
          </svg>
        `;
      }
    };

    btns.forEach((btn) => {
      btn.addEventListener('click', () => {
        curSet = btn.getAttribute('data-sup-set') || 'harmonic';
        btns.forEach((b) => b.classList.toggle('is-active', b === btn));
        update();
      });
    });
    epsEl?.addEventListener('input', update);
    update();
    return;
  }

  // 2. Hyperbolic Functions & Catenary Lab
  if (type === 'hyperbolic-catenary-lab') {
    const xEl = document.getElementById('mm-hyp-x');
    const aEl = document.getElementById('mm-hyp-a');
    const xVal = document.getElementById('mm-hyp-x-val');
    const aVal = document.getElementById('mm-hyp-a-val');
    const formulaEl = document.getElementById('mm-hyp-formula');
    const noteEl = document.getElementById('mm-hyp-note');
    const svgWrap = document.getElementById('mm-hyp-svg');

    const update = () => {
      const r = computeHyperbolicValues(xEl?.value, aEl?.value);
      if (xVal) xVal.textContent = r.x.toFixed(1);
      if (aVal) aVal.textContent = r.a.toFixed(1);

      if (formulaEl) {
        formulaEl.innerHTML = renderMath(
          `$$\\cosh(${r.x}) = ${r.coshX.toFixed(3)}, \\quad \\sinh(${r.x}) = ${r.sinhX.toFixed(3)}, \\quad \\cosh^2 x - \\sinh^2 x = ${r.identityDiff.toFixed(3)}$$`
        );
      }
      if (noteEl) {
        const msgBg = `Верижната линия $y = ${r.a}\\cosh(x/${r.a})$ при $x = ${r.x}$ има височина $${r.catenaryY.toFixed(3)}$ (срещу параболата $${r.parabolaY.toFixed(3)}$), а дължината на веригата от $0$ до $|x|$ е $L = ${r.arcLength.toFixed(3)}$.`;
        const msgEn = `The catenary $y = ${r.a}\\cosh(x/${r.a})$ at $x = ${r.x}$ has height $${r.catenaryY.toFixed(3)}$ (vs. parabola $${r.parabolaY.toFixed(3)}$), with arc length $L = ${r.arcLength.toFixed(3)}$ from $0$ to $|x|$.`;
        noteEl.innerHTML = renderLabNote(isBg ? msgBg : msgEn);
      }

      if (svgWrap) {
        // Left: unit hyperbola X^2 - Y^2 = 1; Right: catenary vs parabola
        const ox = 86;
        const oy = 114;
        const sc = 42;
        const hypPts = [];
        for (let t = -1.75; t <= 1.75; t += 0.08) {
          hypPts.push(`${(ox + Math.cosh(t) * sc).toFixed(1)},${(oy - Math.sinh(t) * sc).toFixed(1)}`);
        }
        const px = ox + r.coshX * sc;
        const py = oy - r.sinhX * sc;

        // Sector path from origin to (1,0) along hyperbola to (cosh x, sinh x)
        const secPts = [`M ${ox} ${oy}`, `L ${(ox + sc).toFixed(1)} ${oy}`];
        const steps = 20;
        for (let i = 1; i <= steps; i++) {
          const tt = (r.x * i) / steps;
          secPts.push(`L ${(ox + Math.cosh(tt) * sc).toFixed(1)} ${(oy - Math.sinh(tt) * sc).toFixed(1)}`);
        }
        secPts.push('Z');

        // Right panel: catenary vs parabola
        const cx0 = 510;
        const cyBase = 196;
        const sx = 64;
        const sy = 26;
        const catPts = [];
        const parPts = [];
        for (let u = -2.2; u <= 2.2; u += 0.1) {
          const yc = r.a * Math.cosh(u / r.a);
          const yp = r.a + (u * u) / (2 * r.a);
          catPts.push(`${(cx0 + u * sx).toFixed(1)},${(cyBase - yc * sy).toFixed(1)}`);
          parPts.push(`${(cx0 + u * sx).toFixed(1)},${(cyBase - yp * sy).toFixed(1)}`);
        }
        const curCatX = cx0 + r.x * sx;
        const curCatY = cyBase - r.catenaryY * sy;

        svgWrap.innerHTML = `
          <svg class="mm-proof-svg" viewBox="0 0 680 226" role="img" aria-label="${isBg ? 'Единична хипербола и верижна линия' : 'Unit hyperbola and catenary curve'}">
            <rect x="0" y="0" width="680" height="226" rx="10" fill="#ffffff" />
            <!-- Left card: hyperbola -->
            <rect x="14" y="12" width="318" height="202" rx="10" fill="#f7f8fa" stroke="#e3e6ed" />
            <text x="173" y="32" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-size="11.5" font-weight="700" fill="#1c1e2a">X² − Y² = 1</text>
            <line x1="36" y1="${oy}" x2="314" y2="${oy}" stroke="#cbd0dc" stroke-width="1.3" />
            <line x1="${ox}" y1="36" x2="${ox}" y2="196" stroke="#cbd0dc" stroke-width="1.3" />
            <!-- Asymptotes -->
            <line x1="${ox}" y1="${oy}" x2="${ox + 165}" y2="${oy - 165}" stroke="#d5dae4" stroke-dasharray="4 3" />
            <line x1="${ox}" y1="${oy}" x2="${ox + 165}" y2="${oy + 165}" stroke="#d5dae4" stroke-dasharray="4 3" />
            <path d="${secPts.join(' ')}" fill="rgba(224,109,56,0.22)" stroke="none" />
            <polyline points="${hypPts.join(' ')}" fill="none" stroke="#1c1e2a" stroke-width="2.4" />
            <line x1="${ox}" y1="${oy}" x2="${Math.min(315, px).toFixed(1)}" y2="${Math.max(24, Math.min(204, py)).toFixed(1)}" stroke="#e06d38" stroke-width="2" />
            <circle cx="${Math.min(315, px).toFixed(1)}" cy="${Math.max(24, Math.min(204, py)).toFixed(1)}" r="5.5" fill="#e06d38" stroke="#ffffff" stroke-width="1.8" />
            <text x="24" y="204" font-family="IBM Plex Mono, monospace" font-size="10.5" fill="#2d7a6e">${isBg ? 'Площ на сектора' : 'Sector area'} = |x|/2 = ${(Math.abs(r.x) / 2).toFixed(2)}</text>

            <!-- Right card: catenary vs parabola -->
            <rect x="348" y="12" width="318" height="202" rx="10" fill="#f7f8fa" stroke="#e3e6ed" />
            <text x="507" y="32" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-size="11.5" font-weight="700" fill="#1c1e2a">${isBg ? 'Верижна линия (оранжево) vs парабола' : 'Catenary (orange) vs parabola'}</text>
            <line x1="364" y1="${cyBase}" x2="654" y2="${cyBase}" stroke="#cbd0dc" stroke-width="1.3" />
            <line x1="${cx0}" y1="42" x2="${cx0}" y2="${cyBase}" stroke="#cbd0dc" stroke-width="1.3" />
            <polyline points="${parPts.join(' ')}" fill="none" stroke="#2d7a6e" stroke-width="2" stroke-dasharray="5 4" />
            <polyline points="${catPts.join(' ')}" fill="none" stroke="#e06d38" stroke-width="2.6" />
            <circle cx="${Math.max(364, Math.min(654, curCatX)).toFixed(1)}" cy="${Math.max(38, Math.min(200, curCatY)).toFixed(1)}" r="5.5" fill="#1c1e2a" stroke="#ffffff" stroke-width="1.8" />
            <text x="364" y="208" font-family="IBM Plex Mono, monospace" font-size="10.5" fill="#c45624">a·cosh(x/a) = ${r.catenaryY.toFixed(2)}</text>
            <text x="530" y="208" font-family="IBM Plex Mono, monospace" font-size="10.5" fill="#2d7a6e">a+x²/2a = ${r.parabolaY.toFixed(2)}</text>
          </svg>
        `;
      }
    };

    [xEl, aEl].forEach((el) => el?.addEventListener('input', update));
    document.querySelectorAll('[data-hyp]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const [xv, av] = (btn.getAttribute('data-hyp') || '1.0,1.2').split(',');
        if (xEl) xEl.value = xv;
        if (aEl) aEl.value = av;
        update();
      });
    });
    update();
    return;
  }

  // 3. Ramsey Coloring Lab (Interactive Edge Toggle)
  if (type === 'ramsey-coloring-lab') {
    const formulaEl = document.getElementById('mm-ram-formula');
    const noteEl = document.getElementById('mm-ram-note');
    const svgWrap = document.getElementById('mm-ram-svg');
    const modeBtns = Array.from(document.querySelectorAll('[data-ramsey-mode]'));

    let n = 6;
    let colors = defaultRamseyColors(6);

    const render = () => {
      const r = computeRamseyTriangles(n, colors);
      if (formulaEl) {
        formulaEl.innerHTML = renderMath(
          `$$K_${r.n}: \\quad \\text{${isBg ? 'Оранжеви' : 'Orange'}} \\; \\triangle = ${r.orangeTriangles.length}, \\quad \\text{${isBg ? 'Синьозелени' : 'Teal'}} \\; \\triangle = ${r.tealTriangles.length}, \\quad \\text{${isBg ? 'Общо' : 'Total'}} = ${r.totalMono}$$`
        );
      }
      if (noteEl) {
        const msgBg = r.totalMono === 0
          ? `Успех в $K_5$: няма нито един едноцветен триъгълник! Именно това доказва $R(3, 3) > 5$.`
          : (r.n === 6
            ? `В $K_6$ са открити $${r.totalMono}$ едноцветни триъгълника. Както и да преоцветиш ребрата (кликни върху всяко ребро!), винаги остават поне $2$.`
            : `В $K_5$ в момента има $${r.totalMono}$ едноцветни триъгълника. Опитай да ги сведеш до $0$ чрез кликане по ребрата!`);
        const msgEn = r.totalMono === 0
          ? `Success in $K_5$: zero monochromatic triangles! This counterexample proves $R(3, 3) > 5$.`
          : (r.n === 6
            ? `Found $${r.totalMono}$ monochromatic triangles in $K_6$. No matter how you flip edge colors, at least $2$ always remain.`
            : `Currently $${r.totalMono}$ monochromatic triangles in $K_5$. Click edges to try reducing the count to $0$!`);
        noteEl.innerHTML = renderLabNote(isBg ? msgBg : msgEn);
      }

      if (svgWrap) {
        const cx = 215;
        const cy = 104;
        const rad = 68;
        const verts = [];
        for (let i = 0; i < r.n; i++) {
          const ang = -Math.PI / 2 + (i * 2 * Math.PI) / r.n;
          verts.push({ x: cx + rad * Math.cos(ang), y: cy + rad * Math.sin(ang) });
        }

        // Highlight first monochromatic triangle lightly
        const firstTri = r.orangeTriangles[0] || r.tealTriangles[0] || null;
        const firstColor = r.orangeTriangles[0] ? 'rgba(224,109,56,0.16)' : 'rgba(45,122,110,0.16)';
        const triPoly = firstTri
          ? `<polygon points="${firstTri.map((v) => `${verts[v].x.toFixed(1)},${verts[v].y.toFixed(1)}`).join(' ')}" fill="${firstColor}" stroke="none" />`
          : '';

        const edgeSvg = r.edges.map(([u, v], idx) => {
          const col = r.colors[idx] === 0 ? '#e06d38' : '#2d7a6e';
          return `<line x1="${verts[u].x.toFixed(1)}" y1="${verts[u].y.toFixed(1)}" x2="${verts[v].x.toFixed(1)}" y2="${verts[v].y.toFixed(1)}" stroke="${col}" stroke-width="3.2" stroke-linecap="round" style="cursor:pointer" data-ram-edge="${idx}" role="button" tabindex="0" aria-label="Edge ${u + 1}-${v + 1}" />`;
        }).join('');

        const vertSvg = verts.map((pt, i) => `
          <circle cx="${pt.x.toFixed(1)}" cy="${pt.y.toFixed(1)}" r="13" fill="#1c1e2a" stroke="#ffffff" stroke-width="2" />
          <text x="${pt.x.toFixed(1)}" y="${(pt.y + 4).toFixed(1)}" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#ffffff">${i + 1}</text>
        `).join('');

        const triList = [
          ...r.orangeTriangles.slice(0, 4).map((t) => ({ t, col: '#e06d38', lbl: isBg ? 'Оранжев' : 'Orange' })),
          ...r.tealTriangles.slice(0, 4).map((t) => ({ t, col: '#2d7a6e', lbl: isBg ? 'Син' : 'Teal' })),
        ].slice(0, 5);

        const listSvg = triList.length === 0
          ? `<text x="530" y="132" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-size="12.5" font-weight="700" fill="#86e3d3">${isBg ? 'Няма едноцветен △!' : 'Zero monochromatic △!'}</text>`
          : triList.map((item, idx) => `
              <text x="414" y="${96 + idx * 24}" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="${item.col}">● △(${item.t.map((v) => v + 1).join(', ')}): ${item.lbl}</text>
            `).join('');

        svgWrap.innerHTML = `
          <svg class="mm-proof-svg" viewBox="0 0 680 244" role="img" aria-label="${isBg ? 'Интерактивен граф на Рамзи' : 'Interactive Ramsey graph'}">
            <rect x="0" y="0" width="680" height="244" rx="10" fill="#ffffff" />
            <rect x="14" y="12" width="368" height="220" rx="10" fill="#f7f8fa" stroke="#e3e6ed" />
            ${triPoly}
            ${edgeSvg}
            ${vertSvg}
            <text x="198" y="224" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-size="10.5" fill="#626778">${isBg ? 'Кликни върху ребро, за да смениш цвета му' : 'Click any edge to flip its color'}</text>

            <rect x="396" y="12" width="270" height="220" rx="10" fill="#1c1e2a" />
            <text x="531" y="42" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-size="12" font-weight="700" fill="#ffffff">${isBg ? `Едноцветни триъгълници (${r.totalMono})` : `Monochromatic triangles (${r.totalMono})`}</text>
            <text x="531" y="64" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10.5" fill="#c7cbd8">${isBg ? `Оранжеви ребра: ${r.orangeEdges} | Сини: ${r.tealEdges}` : `Orange edges: ${r.orangeEdges} | Teal: ${r.tealEdges}`}</text>
            ${listSvg}
          </svg>
        `;

        svgWrap.querySelectorAll('[data-ram-edge]').forEach((line) => {
          const toggle = () => {
            const idx = Number(line.getAttribute('data-ram-edge'));
            colors[idx] = colors[idx] === 0 ? 1 : 0;
            render();
          };
          line.addEventListener('click', toggle);
          line.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              toggle();
            }
          });
        });
      }
    };

    modeBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const mode = btn.getAttribute('data-ramsey-mode') || 'k6';
        modeBtns.forEach((b) => b.classList.toggle('is-active', b === btn));
        if (mode === 'k5') {
          n = 5;
          colors = defaultRamseyColors(5);
        } else if (mode === 'k6') {
          n = 6;
          colors = defaultRamseyColors(6);
        } else if (mode === 'k6-alt') {
          n = 6;
          colors = buildRamseyEdges(6).map((_, i) => i % 2);
        } else {
          n = 6;
          colors = buildRamseyEdges(6).map(() => 0);
        }
        render();
      });
    });

    render();
    return;
  }

  // 4. Double Integrals & Fubini Lab
  if (type === 'double-integral-fubini-lab') {
    const aEl = document.getElementById('mm-fub-a');
    const bEl = document.getElementById('mm-fub-b');
    const nEl = document.getElementById('mm-fub-n');
    const aVal = document.getElementById('mm-fub-a-val');
    const bVal = document.getElementById('mm-fub-b-val');
    const nVal = document.getElementById('mm-fub-n-val');
    const formulaEl = document.getElementById('mm-fub-formula');
    const noteEl = document.getElementById('mm-fub-note');
    const svgWrap = document.getElementById('mm-fub-svg');
    const fnBtns = Array.from(document.querySelectorAll('[data-fub-fn]'));
    let curFn = 'plane';

    const fnLabels = {
      plane: 'x + 2y',
      paraboloid: 'x^2 + y^2',
      bilinear: '1 + xy',
      cubic: '3x^2 + 2y',
    };

    const update = () => {
      const r = computeDoubleIntegralFubini(curFn, aEl?.value, bEl?.value, nEl?.value);
      if (aVal) aVal.textContent = r.a.toFixed(1);
      if (bVal) bVal.textContent = r.b.toFixed(1);
      if (nVal) nVal.textContent = String(r.gridN);

      if (formulaEl) {
        formulaEl.innerHTML = renderMath(
          `$$\\int_0^{${r.a}} \\!\\int_0^{${r.b}} (${fnLabels[r.funcId]})\\,dy\\,dx = ${r.exactVolume.toFixed(3)}, \\quad S_{${r.gridN}\\times${r.gridN}} = ${r.riemannSum.toFixed(3)}$$`
        );
      }
      if (noteEl) {
        const msgBg = `Точният обем по Фубини е $${r.exactVolume.toFixed(3)}$ (и в двата реда $dy\\,dx$ и $dx\\,dy$). Средната Риманова сума с $${r.gridN * r.gridN}$ клетки дава грешка $|\\Delta V| = ${r.absError.toFixed(4)}$, а средната височина е $\\bar{f} = ${r.avgHeight.toFixed(3)}$.`;
        const msgEn = `Exact Fubini volume is $${r.exactVolume.toFixed(3)}$ (matching in both $dy\\,dx$ and $dx\\,dy$ orders). The $${r.gridN * r.gridN}$-cell midpoint sum has error $|\\Delta V| = ${r.absError.toFixed(4)}$, with mean height $\\bar{f} = ${r.avgHeight.toFixed(3)}$.`;
        noteEl.innerHTML = renderLabNote(isBg ? msgBg : msgEn);
      }

      if (svgWrap) {
        const gx0 = 42;
        const gy0 = 30;
        const gSize = 176;
        const cellW = gSize / r.gridN;
        const cellH = gSize / r.gridN;

        const heatCells = r.cells.map((c) => {
          const ratio = Math.min(1, c.val / r.maxVal);
          const alpha = (0.12 + ratio * 0.78).toFixed(2);
          const rx = gx0 + c.i * cellW;
          const ry = gy0 + (r.gridN - 1 - c.j) * cellH;
          const label = r.gridN <= 5
            ? `<text x="${(rx + cellW / 2).toFixed(1)}" y="${(ry + cellH / 2 + 4).toFixed(1)}" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="${r.gridN <= 4 ? 10.5 : 9}" font-weight="700" fill="${ratio > 0.55 ? '#ffffff' : '#1c1e2a'}">${c.val.toFixed(1)}</text>`
            : '';
          return `<rect x="${rx.toFixed(1)}" y="${ry.toFixed(1)}" width="${cellW.toFixed(1)}" height="${cellH.toFixed(1)}" fill="rgba(224,109,56,${alpha})" stroke="#ffffff" stroke-width="1.2" />${label}`;
        }).join('');

        // Bar slices along x (Fubini slices A(x_i))
        const bx0 = 330;
        const byBase = 192;
        const bW = 290;
        const sliceW = bW / r.gridN;
        const sliceTotals = Array.from({ length: r.gridN }, (_, i) => {
          const sumY = r.cells.filter((c) => c.i === i).reduce((s, c) => s + c.val * (r.b / r.gridN), 0);
          return sumY;
        });
        const maxSlice = Math.max(0.01, ...sliceTotals);
        const barsSvg = sliceTotals.map((area, i) => {
          const h = (area / maxSlice) * 124;
          const x = bx0 + i * sliceW + 4;
          return `
            <rect x="${x.toFixed(1)}" y="${(byBase - h).toFixed(1)}" width="${Math.max(8, sliceW - 8).toFixed(1)}" height="${h.toFixed(1)}" rx="4" fill="#2d7a6e" opacity="0.86" />
            <text x="${(x + Math.max(8, sliceW - 8) / 2).toFixed(1)}" y="${(byBase - h - 5).toFixed(1)}" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="9.5" font-weight="700" fill="#1c1e2a">${area.toFixed(1)}</text>
          `;
        }).join('');

        svgWrap.innerHTML = `
          <svg class="mm-proof-svg" viewBox="0 0 680 230" role="img" aria-label="${isBg ? 'Двумерна Риманова мрежа и филии на Фубини' : '2D Riemann heatmap and Fubini slices'}">
            <rect x="0" y="0" width="680" height="230" rx="10" fill="#ffffff" />
            <rect x="14" y="12" width="268" height="206" rx="10" fill="#f7f8fa" stroke="#e3e6ed" />
            ${heatCells}
            <text x="${gx0 + gSize / 2}" y="22" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-size="11" font-weight="700" fill="#1c1e2a">${isBg ? 'Височина f(xᵢ, yⱼ) върху R' : 'Height f(xᵢ, yⱼ) on R'}</text>
            <text x="${gx0 + gSize / 2}" y="214" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10.5" fill="#626778">x ∈ [0, ${r.a}]  |  y ∈ [0, ${r.b}]</text>

            <rect x="298" y="12" width="368" height="206" rx="10" fill="#f7f8fa" stroke="#e3e6ed" />
            <text x="482" y="34" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-size="11.5" font-weight="700" fill="#1c1e2a">${isBg ? 'Напречни сечения A(xᵢ) = ∫ f(xᵢ, y) dy' : 'Cross-section slices A(xᵢ) = ∫ f(xᵢ, y) dy'}</text>
            <line x1="322" y1="${byBase}" x2="634" y2="${byBase}" stroke="#1c1e2a" stroke-width="1.6" />
            ${barsSvg}
            <text x="482" y="210" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10.5" font-weight="700" fill="#2d7a6e">Σ A(xᵢ) Δx = ${r.riemannSum.toFixed(3)}  ≈  ${r.exactVolume.toFixed(3)}</text>
          </svg>
        `;
      }
    };

    fnBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        curFn = btn.getAttribute('data-fub-fn') || 'plane';
        fnBtns.forEach((b) => b.classList.toggle('is-active', b === btn));
        update();
      });
    });
    [aEl, bEl, nEl].forEach((el) => el?.addEventListener('input', update));
    update();
    return;
  }

  // 5. Predicate Logic & Quantifiers Lab
  if (type === 'quantifier-truth-lab') {
    const formulaEl = document.getElementById('mm-quant-formula');
    const noteEl = document.getElementById('mm-quant-note');
    const boardEl = document.getElementById('mm-quant-board');
    const presetBtns = Array.from(document.querySelectorAll('[data-quant-preset]'));

    let grid = buildQuantifierPreset('eq');

    const render = () => {
      const r = computeQuantifierMatrix(grid);
      const tf = (v) => (v ? (isBg ? '\\text{ВЯРНО}' : '\\text{TRUE}') : (isBg ? '\\text{НЕВЯРНО}' : '\\text{FALSE}'));

      if (formulaEl) {
        formulaEl.innerHTML = renderMath(
          `$$\\forall x\\,\\exists y\\,Q(x,y):\\;${tf(r.allExists)}, \\qquad \\exists y\\,\\forall x\\,Q(x,y):\\;${tf(r.existsAll)}$$`
        );
      }
      if (noteEl) {
        const extraBg = r.allExists && !r.existsAll
          ? 'Класическият контраст: всеки ред има поне едно T ($\\forall x\\,\\exists y$ е ВЯРНО), но няма изцяло вярен стълб ($\\exists y\\,\\forall x$ е НЕВЯРНО)!'
          : (r.existsAll
            ? `Стълбът $y = ${r.universalWitnessY}$ е изцяло верен, затова и $\\exists y\\,\\forall x$, и $\\forall x\\,\\exists y$ са ВЕРНИ.`
            : (r.failingRowX
              ? `Ред $x = ${r.failingRowX}$ няма нито едно T, затова служи като контрапример за $\\forall x\\,\\exists y\\,Q(x,y)$.`
              : 'Променяй клетките, за да тестваш кванторите.'));
        const extraEn = r.allExists && !r.existsAll
          ? 'The classic contrast: every row has at least one T ($\\forall x\\,\\exists y$ is TRUE), yet no column is all T ($\\exists y\\,\\forall x$ is FALSE)!'
          : (r.existsAll
            ? `Column $y = ${r.universalWitnessY}$ is all true, so both $\\exists y\\,\\forall x$ and $\\forall x\\,\\exists y$ are TRUE.`
            : (r.failingRowX
              ? `Row $x = ${r.failingRowX}$ has no T, serving as a counterexample to $\\forall x\\,\\exists y\\,Q(x,y)$.`
              : 'Toggle cells to test the quantifiers.'));
        noteEl.innerHTML = renderLabNote(isBg ? extraBg : extraEn);
      }

      if (boardEl) {
        const badge = (label, ok) => `
          <div style="padding:8px 12px;border-radius:8px;border:1.5px solid ${ok ? '#2d7a6e' : '#e06d38'};background:${ok ? 'rgba(45,122,110,0.1)' : 'rgba(224,109,56,0.1)'};font-family:'IBM Plex Mono',monospace;font-size:12px;font-weight:700;color:${ok ? '#215c53' : '#b54a1c'};display:flex;justify-content:space-between;gap:12px;">
            <span>${label}</span>
            <span>${ok ? (isBg ? 'ВЯРНО ✓' : 'TRUE ✓') : (isBg ? 'НЕВЯРНО ✕' : 'FALSE ✕')}</span>
          </div>
        `;

        const rowsHtml = grid.map((row, ri) => `
          <tr>
            <th style="padding:6px 10px;font-family:'IBM Plex Mono',monospace;font-size:12px;color:#626778;">x = ${ri + 1}</th>
            ${row.map((val, ci) => `
              <td style="padding:4px;">
                <button type="button" data-q-cell="${ri},${ci}" aria-label="Q(${ri + 1},${ci + 1}) = ${val ? 'T' : 'F'}" style="width:46px;height:38px;border-radius:8px;border:1.5px solid ${val ? '#2d7a6e' : '#d5dae4'};background:${val ? '#2d7a6e' : '#f7f8fa'};color:${val ? '#ffffff' : '#626778'};font-family:'IBM Plex Mono',monospace;font-weight:700;font-size:13px;cursor:pointer;">
                  ${val ? 'T' : 'F'}
                </button>
              </td>
            `).join('')}
          </tr>
        `).join('');

        boardEl.innerHTML = `
          <div style="display:flex;flex-wrap:wrap;gap:20px;align-items:center;justify-content:center;padding:12px;background:#ffffff;border:1px solid #e3e6ed;border-radius:10px;">
            <table style="border-collapse:collapse;">
              <thead>
                <tr>
                  <th style="padding:4px 8px;font-family:'IBM Plex Mono',monospace;font-size:11px;color:#8d93a5;">Q(x,y)</th>
                  <th style="padding:4px;font-family:'IBM Plex Mono',monospace;font-size:12px;color:#626778;">y=1</th>
                  <th style="padding:4px;font-family:'IBM Plex Mono',monospace;font-size:12px;color:#626778;">y=2</th>
                  <th style="padding:4px;font-family:'IBM Plex Mono',monospace;font-size:12px;color:#626778;">y=3</th>
                  <th style="padding:4px;font-family:'IBM Plex Mono',monospace;font-size:12px;color:#626778;">y=4</th>
                </tr>
              </thead>
              <tbody>${rowsHtml}</tbody>
            </table>
            <div style="display:flex;flex-direction:column;gap:8px;min-width:250px;">
              ${badge('∀x ∀y Q(x, y)', r.allAll)}
              ${badge('∃y ∀x Q(x, y)', r.existsAll)}
              ${badge('∀x ∃y Q(x, y)', r.allExists)}
              ${badge('∃x ∃y Q(x, y)', r.existsExists)}
            </div>
          </div>
        `;

        boardEl.querySelectorAll('[data-q-cell]').forEach((btn) => {
          btn.addEventListener('click', () => {
            const [ri, ci] = (btn.getAttribute('data-q-cell') || '0,0').split(',').map(Number);
            grid[ri][ci] = !grid[ri][ci];
            render();
          });
        });
      }
    };

    presetBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const p = btn.getAttribute('data-quant-preset') || 'eq';
        presetBtns.forEach((b) => b.classList.toggle('is-active', b === btn));
        grid = buildQuantifierPreset(p);
        render();
      });
    });

    render();
    return;
  }

  // 6. Gaussian Integers Z[i] Lab
  if (type === 'gaussian-integers-lab') {
    const aEl = document.getElementById('mm-gauss-a');
    const bEl = document.getElementById('mm-gauss-b');
    const aVal = document.getElementById('mm-gauss-a-val');
    const bVal = document.getElementById('mm-gauss-b-val');
    const formulaEl = document.getElementById('mm-gauss-formula');
    const noteEl = document.getElementById('mm-gauss-note');
    const svgWrap = document.getElementById('mm-gauss-svg');

    const update = () => {
      const r = computeGaussianInteger(aEl?.value, bEl?.value, 1, 2);
      if (aVal) aVal.textContent = String(r.a);
      if (bVal) bVal.textContent = String(r.b);

      if (formulaEl) {
        const statusTex = r.isZero
          ? (isBg ? '\\text{нула}' : '\\text{zero}')
          : r.isUnit
            ? (isBg ? '\\text{единица } (N = 1)' : '\\text{unit } (N = 1)')
            : r.isPrime
              ? (isBg ? '\\text{ГАУСОВО ПРОСТО}' : '\\text{GAUSSIAN PRIME}')
              : `(${r.factor1.label})(${r.factor2.label})`;
        formulaEl.innerHTML = renderMath(
          `$$\\alpha = ${r.label}, \\quad N(\\alpha) = ${r.a}^2 + ${r.b}^2 = ${r.norm}, \\quad ${statusTex}$$`
        );
      }
      if (noteEl) {
        const divBg = `При Евклидово деление на $\\beta = 1 + 2i$ ($N(\\beta) = 5$) получаваме $\\alpha = (1 + 2i)(${r.quotient.label}) + (${r.remainder.label})$ с $N(r) = ${r.remainder.norm} < 5$.`;
        const divEn = `Euclidean division by $\\beta = 1 + 2i$ ($N(\\beta) = 5$) gives $\\alpha = (1 + 2i)(${r.quotient.label}) + (${r.remainder.label})$ with $N(r) = ${r.remainder.norm} < 5$.`;
        noteEl.innerHTML = renderLabNote(isBg ? divBg : divEn);
      }

      if (svgWrap) {
        const cx = 190;
        const cy = 104;
        const step = 13.5;
        const pts = [];
        for (let gx = -7; gx <= 8; gx++) {
          for (let gy = -6; gy <= 6; gy++) {
            const x = cx + gx * step;
            const y = cy - gy * step;
            const n2 = gx * gx + gy * gy;
            const gp = n2 > 1 && ((gx === 0 || gy === 0) ? (isOrdinaryPrime(Math.abs(gx || gy)) && Math.abs(gx || gy) % 4 === 3) : isOrdinaryPrime(n2));
            pts.push(`<circle cx="${x}" cy="${y}" r="${gp ? 2.8 : 1.5}" fill="${gp ? '#2d7a6e' : '#cbd0dc'}" />`);
          }
        }
        const ax = cx + r.a * step;
        const ay = cy - r.b * step;
        const rad = Math.sqrt(r.norm) * step;

        const factorLine = r.factor1
          ? `<text x="530" y="138" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#f3a683">(${r.factor1.label}) · (${r.factor2.label})</text>
             <text x="530" y="160" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10.5" fill="#c7cbd8">N = ${r.factor1.norm} · ${r.factor2.norm} = ${r.norm}</text>`
          : `<text x="530" y="142" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-size="12" font-weight="700" fill="#86e3d3">${r.isPrime ? (isBg ? 'Неразложимо в ℤ[i]!' : 'Irreducible in ℤ[i]!') : (r.isUnit ? (isBg ? 'Обратима единица' : 'Invertible unit') : '0')}</text>`;

        svgWrap.innerHTML = `
          <svg class="mm-proof-svg" viewBox="0 0 680 228" role="img" aria-label="${isBg ? 'Решетка на гаусовите цели числа' : 'Gaussian integer lattice'}">
            <rect x="0" y="0" width="680" height="228" rx="10" fill="#ffffff" />
            <rect x="14" y="12" width="360" height="204" rx="10" fill="#f7f8fa" stroke="#e3e6ed" />
            <line x1="28" y1="${cy}" x2="360" y2="${cy}" stroke="#b8bfcf" stroke-width="1.3" />
            <line x1="${cx}" y1="20" x2="${cx}" y2="190" stroke="#b8bfcf" stroke-width="1.3" />
            ${pts.join('')}
            ${rad > 0 && rad < 110 ? `<circle cx="${cx}" cy="${cy}" r="${rad.toFixed(1)}" fill="none" stroke="rgba(224,109,56,0.4)" stroke-width="1.6" stroke-dasharray="4 3" />` : ''}
            <line x1="${cx}" y1="${cy}" x2="${ax}" y2="${ay}" stroke="#e06d38" stroke-width="2.2" />
            <circle cx="${ax}" cy="${ay}" r="5.5" fill="#e06d38" stroke="#ffffff" stroke-width="1.8" />
            <text x="26" y="206" font-family="IBM Plex Sans, sans-serif" font-size="10" fill="#2d7a6e">● ${isBg ? 'гаусови прости в ℤ[i]' : 'Gaussian primes in ℤ[i]'}</text>

            <rect x="390" y="12" width="276" height="204" rx="10" fill="#1c1e2a" />
            <text x="528" y="42" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-size="12" font-weight="700" fill="#86e3d3">${isBg ? 'Анализ в ℤ[i]' : 'Analysis in ℤ[i]'}</text>
            <text x="528" y="74" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="13.5" font-weight="700" fill="#ffffff">α = ${r.label}</text>
            <text x="528" y="102" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" fill="#c7cbd8">N(α) = ${r.a}² + ${r.b}² = ${r.norm}</text>
            ${factorLine}
            <line x1="416" y1="174" x2="640" y2="174" stroke="#3b4057" stroke-width="1" />
            <text x="528" y="196" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10.5" fill="#86e3d3">÷(1+2i): q=${r.quotient.label}, r=${r.remainder.label}</text>
          </svg>
        `;
      }
    };

    [aEl, bEl].forEach((el) => el?.addEventListener('input', update));
    document.querySelectorAll('[data-gauss]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const [av, bv] = (btn.getAttribute('data-gauss') || '5,0').split(',');
        if (aEl) aEl.value = av;
        if (bEl) bEl.value = bv;
        update();
      });
    });
    update();
    return;
  }
}
