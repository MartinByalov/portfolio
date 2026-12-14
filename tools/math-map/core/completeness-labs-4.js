// Pure helpers, HTML renderers, and interactive lab binders for Completeness Batch 4
// Covers: Polar coordinates & parametric curves, Least squares & orthogonal projection,
// Poisson distribution & rare events, Lagrange multipliers & constrained optimization,
// Shannon entropy & Huffman coding, and Group actions & Burnside's lemma.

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

// ============================================================================
// 1. Polar Coordinates & Parametric Curves Lab (polar-curves-lab)
// ============================================================================

export function computePolarCurve(familyIn, aIn, kIn) {
  const validFamilies = ['rose', 'cardioid', 'spiral', 'circle'];
  const family = validFamilies.includes(familyIn) ? familyIn : 'rose';
  const aRaw = Number(aIn);
  const a = Number.isFinite(aRaw) ? Math.max(1, Math.min(4, aRaw)) : 2.5;
  const kRaw = Math.round(Number(kIn));
  const k = Number.isFinite(kRaw) ? Math.max(1, Math.min(6, kRaw)) : 3;

  let tMax = 2 * Math.PI;
  let exactArea;
  let petalCount = null;
  if (family === 'rose') {
    petalCount = k % 2 === 1 ? k : 2 * k;
    exactArea = k % 2 === 1 ? (Math.PI * a * a) / 4 : (Math.PI * a * a) / 2;
    tMax = k % 2 === 1 ? Math.PI : 2 * Math.PI;
  } else if (family === 'cardioid') {
    exactArea = 1.5 * Math.PI * a * a;
    tMax = 2 * Math.PI;
  } else if (family === 'circle') {
    exactArea = Math.PI * a * a;
    tMax = 2 * Math.PI;
  } else {
    // Archimedean spiral r = (a / (2*pi)) * theta over [0, 2*pi] -> reaches radius a
    const slope = a / (2 * Math.PI);
    exactArea = (slope * slope * Math.pow(2 * Math.PI, 3)) / 6;
    tMax = 2 * Math.PI;
  }

  const evalR = (theta) => {
    if (family === 'rose') return a * Math.cos(k * theta);
    if (family === 'cardioid') return a * (1 + Math.cos(theta));
    if (family === 'circle') return a;
    return (a / (2 * Math.PI)) * theta;
  };

  const steps = 180;
  const points = [];
  let maxExtent = 0.001;
  for (let i = 0; i <= steps; i++) {
    const theta = (i / steps) * tMax;
    const r = evalR(theta);
    const x = r * Math.cos(theta);
    const y = r * Math.sin(theta);
    maxExtent = Math.max(maxExtent, Math.abs(x), Math.abs(y));
    points.push({ theta, r, x, y });
  }

  // Numerical Riemann check (midpoint rule over [0, tMax])
  const nTrap = 360;
  const dt = tMax / nTrap;
  let numArea = 0;
  for (let i = 0; i < nTrap; i++) {
    const mid = (i + 0.5) * dt;
    const r = evalR(mid);
    numArea += 0.5 * r * r * dt;
  }

  return {
    family,
    a: Number(a.toFixed(2)),
    k,
    petalCount,
    tMax,
    exactArea: Number(exactArea.toFixed(4)),
    numArea: Number(numArea.toFixed(4)),
    maxExtent: Number(maxExtent.toFixed(4)),
    points,
  };
}

// ============================================================================
// 2. Least Squares & Orthogonal Projection Lab (least-squares-lab)
// ============================================================================

export function computeLeastSquaresLine(ysIn) {
  const xs = [1, 2, 3, 4];
  const fallback = [1.5, 2.2, 3.8, 4.5];
  const raw = Array.isArray(ysIn) && ysIn.length === 4 ? ysIn : fallback;
  const ys = raw.map((v, i) => {
    const n = Number(v);
    return Number.isFinite(n) ? Math.max(-2, Math.min(8, Number(n.toFixed(2)))) : fallback[i];
  });

  const n = xs.length;
  const meanX = xs.reduce((s, v) => s + v, 0) / n;
  const meanY = ys.reduce((s, v) => s + v, 0) / n;

  let sxx = 0;
  let sxy = 0;
  let syy = 0;
  for (let i = 0; i < n; i++) {
    const dx = xs[i] - meanX;
    const dy = ys[i] - meanY;
    sxx += dx * dx;
    sxy += dx * dy;
    syy += dy * dy;
  }

  const c1 = sxy / sxx;
  const c0 = meanY - c1 * meanX;

  const predicted = xs.map((x) => Number((c0 + c1 * x).toFixed(4)));
  const residuals = ys.map((y, i) => Number((y - predicted[i]).toFixed(4)));
  const rss = residuals.reduce((s, r) => s + r * r, 0);
  const sumResiduals = residuals.reduce((s, r) => s + r, 0);
  const orthDot = residuals.reduce((s, r, i) => s + xs[i] * r, 0);
  const rSquared = syy > 1e-9 ? Math.max(0, 1 - rss / syy) : 1;

  return {
    xs,
    ys,
    c0: Number(c0.toFixed(4)),
    c1: Number(c1.toFixed(4)),
    predicted,
    residuals,
    rss: Number(rss.toFixed(4)),
    sumResiduals: Number(sumResiduals.toFixed(6)),
    orthDot: Number(orthDot.toFixed(6)),
    rSquared: Number(rSquared.toFixed(4)),
  };
}

// ============================================================================
// 3. Poisson Distribution & Rare Events Lab (poisson-rare-events-lab)
// ============================================================================

export function computePoissonDist(lambdaIn, nIn) {
  const lamRaw = Number(lambdaIn);
  const lambda = Number.isFinite(lamRaw) ? Math.max(0.5, Math.min(7, Number(lamRaw.toFixed(2)))) : 3;
  const nRaw = Math.round(Number(nIn));
  const minN = Math.max(10, Math.ceil(lambda) + 2);
  const n = Number.isFinite(nRaw) ? Math.max(minN, Math.min(200, nRaw)) : 40;
  const p = lambda / n;

  const kMax = 12;
  const poisson = [];
  const binomial = [];

  // Poisson PMF via recurrence P(0)=e^-lam, P(k)=P(k-1)*lam/k
  let pk = Math.exp(-lambda);
  for (let k = 0; k <= kMax; k++) {
    if (k > 0) pk = (pk * lambda) / k;
    poisson.push(pk);
  }

  // Binomial PMF via log-gamma / recurrence
  let bk = Math.pow(1 - p, n);
  for (let k = 0; k <= kMax; k++) {
    if (k > 0) {
      if (k > n) {
        bk = 0;
      } else {
        bk = bk * ((n - k + 1) / k) * (p / (1 - p));
      }
    }
    binomial.push(bk);
  }

  let maxDiff = 0;
  const rows = [];
  for (let k = 0; k <= kMax; k++) {
    const diff = Math.abs(poisson[k] - binomial[k]);
    if (diff > maxDiff) maxDiff = diff;
    rows.push({
      k,
      poisson: Number(poisson[k].toFixed(5)),
      binomial: Number(binomial[k].toFixed(5)),
      diff: Number(diff.toFixed(5)),
    });
  }

  const mode = Math.floor(lambda);
  const pZero = poisson[0];

  return {
    lambda,
    n,
    p: Number(p.toFixed(5)),
    mean: lambda,
    variance: lambda,
    binomVariance: Number((n * p * (1 - p)).toFixed(4)),
    mode,
    pZero: Number(pZero.toFixed(5)),
    maxDiff: Number(maxDiff.toFixed(5)),
    rows,
  };
}

// ============================================================================
// 4. Lagrange Multipliers & Constrained Optimization Lab (lagrange-multipliers-lab)
// ============================================================================

export function computeLagrangeOpt(aIn, bIn, rIn) {
  const aRaw = Number(aIn);
  const bRaw = Number(bIn);
  const rRaw = Number(rIn);
  let a = Number.isFinite(aRaw) ? Math.max(-5, Math.min(5, Number(aRaw.toFixed(1)))) : 3;
  let b = Number.isFinite(bRaw) ? Math.max(-5, Math.min(5, Number(bRaw.toFixed(1)))) : 4;
  if (Math.abs(a) < 0.1 && Math.abs(b) < 0.1) {
    a = 3;
    b = 4;
  }
  const R = Number.isFinite(rRaw) ? Math.max(1, Math.min(5, Number(rRaw.toFixed(1)))) : 3;

  const norm = Math.hypot(a, b);
  const maxX = (R * a) / norm;
  const maxY = (R * b) / norm;
  const minX = -maxX;
  const minY = -maxY;
  const maxVal = R * norm;
  const minVal = -maxVal;
  const lambdaMax = norm / (2 * R);
  const lambdaMin = -lambdaMax;

  // Check grad f = lambda * grad g where grad f = (a, b), grad g = (2x, 2y)
  const gradF = { x: Number(a.toFixed(4)), y: Number(b.toFixed(4)) };
  const gradGMax = { x: Number((2 * maxX).toFixed(4)), y: Number((2 * maxY).toFixed(4)) };
  const collinearError = Math.hypot(gradF.x - lambdaMax * gradGMax.x, gradF.y - lambdaMax * gradGMax.y);

  return {
    a,
    b,
    R,
    norm: Number(norm.toFixed(4)),
    maxPt: { x: Number(maxX.toFixed(4)), y: Number(maxY.toFixed(4)) },
    minPt: { x: Number(minX.toFixed(4)), y: Number(minY.toFixed(4)) },
    maxVal: Number(maxVal.toFixed(4)),
    minVal: Number(minVal.toFixed(4)),
    lambdaMax: Number(lambdaMax.toFixed(4)),
    lambdaMin: Number(lambdaMin.toFixed(4)),
    gradF,
    gradGMax,
    collinearError: Number(collinearError.toFixed(6)),
  };
}

// ============================================================================
// 5. Shannon Entropy & Huffman Coding Lab (huffman-entropy-lab)
// ============================================================================

export function computeHuffmanEntropy(weightsIn) {
  const labels = ['A', 'B', 'C', 'D'];
  const fallback = [50, 25, 15, 10];
  const raw = Array.isArray(weightsIn) && weightsIn.length === 4 ? weightsIn : fallback;
  const weights = raw.map((w, i) => {
    const n = Number(w);
    return Number.isFinite(n) ? Math.max(1, Math.min(100, Math.round(n))) : fallback[i];
  });
  const total = weights.reduce((s, w) => s + w, 0);
  const probs = weights.map((w) => w / total);

  // Build deterministic Huffman tree
  let nodes = labels.map((sym, idx) => ({
    id: sym,
    sym,
    weight: probs[idx],
    order: idx,
    left: null,
    right: null,
  }));

  let mergeIdx = 1;
  while (nodes.length > 1) {
    nodes.sort((u, v) => (u.weight !== v.weight ? u.weight - v.weight : u.order - v.order));
    const left = nodes.shift();
    const right = nodes.shift();
    nodes.push({
      id: `N${mergeIdx++}`,
      sym: null,
      weight: left.weight + right.weight,
      order: 10 + mergeIdx,
      left,
      right,
    });
  }
  const root = nodes[0];

  const codeMap = {};
  const traverse = (node, prefix) => {
    if (!node) return;
    if (node.sym) {
      codeMap[node.sym] = prefix || '0';
      return;
    }
    traverse(node.left, `${prefix}0`);
    traverse(node.right, `${prefix}1`);
  };
  traverse(root, '');

  let entropy = 0;
  let avgLength = 0;
  let kraftSum = 0;
  const symbols = labels.map((sym, i) => {
    const p = probs[i];
    const code = codeMap[sym];
    const len = code.length;
    if (p > 0) entropy += -p * Math.log2(p);
    avgLength += p * len;
    kraftSum += Math.pow(2, -len);
    return {
      sym,
      weight: weights[i],
      prob: Number(p.toFixed(4)),
      code,
      length: len,
    };
  });

  const fixedLength = 2;
  const savingsPct = ((fixedLength - avgLength) / fixedLength) * 100;
  const withinShannonBound = avgLength >= entropy - 1e-9 && avgLength < entropy + 1 + 1e-9;

  return {
    weights,
    symbols,
    root,
    entropy: Number(entropy.toFixed(4)),
    avgLength: Number(avgLength.toFixed(4)),
    fixedLength,
    savingsPct: Number(savingsPct.toFixed(1)),
    kraftSum: Number(kraftSum.toFixed(6)),
    withinShannonBound,
  };
}

// ============================================================================
// 6. Group Actions & Burnside's Lemma Lab (burnside-necklace-lab)
// ============================================================================

export function computeBurnsideNecklaces(nIn, kIn) {
  const nRaw = Math.round(Number(nIn));
  const kRaw = Math.round(Number(kIn));
  const n = Number.isFinite(nRaw) ? Math.max(3, Math.min(8, nRaw)) : 6;
  const k = Number.isFinite(kRaw) ? Math.max(2, Math.min(4, kRaw)) : 2;

  const rotations = [];
  let sumFixed = 0;
  for (let r = 0; r < n; r++) {
    const cycles = gcdInt(n, r);
    const fixed = Math.pow(k, cycles);
    sumFixed += fixed;
    rotations.push({
      r,
      angleDeg: Number(((r * 360) / n).toFixed(1)),
      cycles,
      fixed,
    });
  }

  const totalColorings = Math.pow(k, n);
  const distinctNecklaces = sumFixed / n;

  return {
    n,
    k,
    rotations,
    totalColorings,
    sumFixed,
    distinctNecklaces,
  };
}

// ============================================================================
// HTML Markup Renderer for Completeness Batch 4 Labs
// ============================================================================

export function renderCompleteness4InteractiveMarkup(type, headerHtml, lang, ui, escapeHtml) {
  const isBg = lang !== 'en';

  if (type === 'polar-curves-lab') {
    const lblFamily = isBg ? 'Полярна крива:' : 'Polar curve:';
    const lblA = isBg ? 'Мащаб a =' : 'Scale a =';
    const lblK = isBg ? 'Честота k (за роза) =' : 'Frequency k (for rose) =';
    return `
      <div class="mm-lab" data-lab="polar-curves-lab">
        ${headerHtml}
        <div class="mm-lab-controls">
          <label class="mm-field">${escapeHtml(lblFamily)}
            <select id="mm-pol-family">
              <option value="rose" selected>${escapeHtml(isBg ? 'Роза r = a cos(kθ)' : 'Rose r = a cos(kθ)')}</option>
              <option value="cardioid">${escapeHtml(isBg ? 'Кардиоида r = a(1 + cosθ)' : 'Cardioid r = a(1 + cosθ)')}</option>
              <option value="spiral">${escapeHtml(isBg ? 'Спирала r = (a/2π)θ' : 'Spiral r = (a/2π)θ')}</option>
              <option value="circle">${escapeHtml(isBg ? 'Окръжност r = a' : 'Circle r = a')}</option>
            </select>
          </label>
          <label class="mm-field">${escapeHtml(lblA)}
            <input type="range" id="mm-pol-a" min="1" max="4" step="0.5" value="2.5" />
            <span class="mm-range-val" id="mm-pol-a-val">2.5</span>
          </label>
          <label class="mm-field">${escapeHtml(lblK)}
            <input type="range" id="mm-pol-k" min="1" max="6" step="1" value="3" />
            <span class="mm-range-val" id="mm-pol-k-val">3</span>
          </label>
        </div>
        <div class="mm-lab-display">
          <div id="mm-pol-formula"></div>
          <div class="mm-peano-note" id="mm-pol-note"></div>
          <div class="mm-geo-stage" id="mm-pol-svg-wrap"></div>
        </div>
      </div>
    `;
  }

  if (type === 'least-squares-lab') {
    const lblPresets = isBg ? 'Набори точки:' : 'Data presets:';
    return `
      <div class="mm-lab" data-lab="least-squares-lab">
        ${headerHtml}
        <div class="mm-lab-controls">
          <label class="mm-field">y₁ (x=1)
            <input type="range" id="mm-lsq-y1" min="0" max="6" step="0.2" value="1.4" />
            <span class="mm-range-val" id="mm-lsq-y1-val">1.4</span>
          </label>
          <label class="mm-field">y₂ (x=2)
            <input type="range" id="mm-lsq-y2" min="0" max="6" step="0.2" value="2.8" />
            <span class="mm-range-val" id="mm-lsq-y2-val">2.8</span>
          </label>
          <label class="mm-field">y₃ (x=3)
            <input type="range" id="mm-lsq-y3" min="0" max="6" step="0.2" value="3.2" />
            <span class="mm-range-val" id="mm-lsq-y3-val">3.2</span>
          </label>
          <label class="mm-field">y₄ (x=4)
            <input type="range" id="mm-lsq-y4" min="0" max="6" step="0.2" value="5.0" />
            <span class="mm-range-val" id="mm-lsq-y4-val">5.0</span>
          </label>
          <div class="mm-div-presets" role="group" aria-label="${escapeHtml(lblPresets)}">
            <span class="mm-div-presets-label">${escapeHtml(lblPresets)}</span>
            <button type="button" class="mm-preset-btn" data-lsq="1.4,2.8,3.2,5.0">${escapeHtml(isBg ? 'Възходящ тренд' : 'Rising trend')}</button>
            <button type="button" class="mm-preset-btn" data-lsq="1,2,3,4">${escapeHtml(isBg ? 'Точно на права' : 'Exact line')}</button>
            <button type="button" class="mm-preset-btn" data-lsq="5.2,3.4,2.6,1.0">${escapeHtml(isBg ? 'Низходящ тренд' : 'Falling trend')}</button>
          </div>
        </div>
        <div class="mm-lab-display">
          <div id="mm-lsq-formula"></div>
          <div class="mm-peano-note" id="mm-lsq-note"></div>
          <div class="mm-geo-stage" id="mm-lsq-svg-wrap"></div>
        </div>
      </div>
    `;
  }

  if (type === 'poisson-rare-events-lab') {
    const lblLam = isBg ? 'Интензивност λ =' : 'Rate λ =';
    const lblN = isBg ? 'Биномни опити n =' : 'Binomial trials n =';
    const lblPresets = isBg ? 'Режими:' : 'Presets:';
    return `
      <div class="mm-lab" data-lab="poisson-rare-events-lab">
        ${headerHtml}
        <div class="mm-lab-controls">
          <label class="mm-field">${escapeHtml(lblLam)}
            <input type="range" id="mm-poi-lam" min="0.5" max="6.5" step="0.5" value="3" />
            <span class="mm-range-val" id="mm-poi-lam-val">3.0</span>
          </label>
          <label class="mm-field">${escapeHtml(lblN)}
            <input type="range" id="mm-poi-n" min="10" max="150" step="5" value="25" />
            <span class="mm-range-val" id="mm-poi-n-val">25</span>
          </label>
          <div class="mm-div-presets" role="group" aria-label="${escapeHtml(lblPresets)}">
            <span class="mm-div-presets-label">${escapeHtml(lblPresets)}</span>
            <button type="button" class="mm-preset-btn" data-poi="1,20">λ=1, n=20</button>
            <button type="button" class="mm-preset-btn" data-poi="3,15">λ=3, n=15</button>
            <button type="button" class="mm-preset-btn" data-poi="3,120">λ=3, n=120</button>
            <button type="button" class="mm-preset-btn" data-poi="5.5,100">λ=5.5, n=100</button>
          </div>
        </div>
        <div class="mm-lab-display">
          <div id="mm-poi-formula"></div>
          <div class="mm-peano-note" id="mm-poi-note"></div>
          <div class="mm-geo-stage" id="mm-poi-svg-wrap"></div>
        </div>
      </div>
    `;
  }

  if (type === 'lagrange-multipliers-lab') {
    const lblR = isBg ? 'Радиус R =' : 'Radius R =';
    const lblPresets = isBg ? 'Примери:' : 'Presets:';
    return `
      <div class="mm-lab" data-lab="lagrange-multipliers-lab">
        ${headerHtml}
        <div class="mm-lab-controls">
          <label class="mm-field">a =
            <input type="range" id="mm-lag-a" min="-5" max="5" step="0.5" value="3" />
            <span class="mm-range-val" id="mm-lag-a-val">3.0</span>
          </label>
          <label class="mm-field">b =
            <input type="range" id="mm-lag-b" min="-5" max="5" step="0.5" value="4" />
            <span class="mm-range-val" id="mm-lag-b-val">4.0</span>
          </label>
          <label class="mm-field">${escapeHtml(lblR)}
            <input type="range" id="mm-lag-r" min="1.5" max="5" step="0.5" value="3" />
            <span class="mm-range-val" id="mm-lag-r-val">3.0</span>
          </label>
          <div class="mm-div-presets" role="group" aria-label="${escapeHtml(lblPresets)}">
            <span class="mm-div-presets-label">${escapeHtml(lblPresets)}</span>
            <button type="button" class="mm-preset-btn" data-lag="3,4,5">(3,4), R=5</button>
            <button type="button" class="mm-preset-btn" data-lag="4,-3,3">(4,-3), R=3</button>
            <button type="button" class="mm-preset-btn" data-lag="1,1,4">(1,1), R=4</button>
          </div>
        </div>
        <div class="mm-lab-display">
          <div id="mm-lag-formula"></div>
          <div class="mm-peano-note" id="mm-lag-note"></div>
          <div class="mm-geo-stage" id="mm-lag-svg-wrap"></div>
        </div>
      </div>
    `;
  }

  if (type === 'huffman-entropy-lab') {
    const lblPresets = isBg ? 'Разпределения:' : 'Distributions:';
    return `
      <div class="mm-lab" data-lab="huffman-entropy-lab">
        ${headerHtml}
        <div class="mm-lab-controls">
          <label class="mm-field">w(A) =
            <input type="range" id="mm-huf-a" min="1" max="80" step="1" value="50" />
            <span class="mm-range-val" id="mm-huf-a-val">50</span>
          </label>
          <label class="mm-field">w(B) =
            <input type="range" id="mm-huf-b" min="1" max="80" step="1" value="25" />
            <span class="mm-range-val" id="mm-huf-b-val">25</span>
          </label>
          <label class="mm-field">w(C) =
            <input type="range" id="mm-huf-c" min="1" max="80" step="1" value="13" />
            <span class="mm-range-val" id="mm-huf-c-val">13</span>
          </label>
          <label class="mm-field">w(D) =
            <input type="range" id="mm-huf-d" min="1" max="80" step="1" value="12" />
            <span class="mm-range-val" id="mm-huf-d-val">12</span>
          </label>
          <div class="mm-div-presets" role="group" aria-label="${escapeHtml(lblPresets)}">
            <span class="mm-div-presets-label">${escapeHtml(lblPresets)}</span>
            <button type="button" class="mm-preset-btn" data-huf="50,25,13,12">${escapeHtml(isBg ? 'Диадично (1/2,1/4,1/8,1/8)' : 'Dyadic (1/2,1/4,1/8,1/8)')}</button>
            <button type="button" class="mm-preset-btn" data-huf="25,25,25,25">${escapeHtml(isBg ? 'Равномерно (H=2)' : 'Uniform (H=2)')}</button>
            <button type="button" class="mm-preset-btn" data-huf="80,10,5,5">${escapeHtml(isBg ? 'Силно наклонено' : 'Highly skewed')}</button>
          </div>
        </div>
        <div class="mm-lab-display">
          <div id="mm-huf-formula"></div>
          <div class="mm-peano-note" id="mm-huf-note"></div>
          <div class="mm-geo-stage" id="mm-huf-svg-wrap"></div>
        </div>
      </div>
    `;
  }

  if (type === 'burnside-necklace-lab') {
    const lblN = isBg ? 'Мъниста n =' : 'Beads n =';
    const lblK = isBg ? 'Цветове k =' : 'Colors k =';
    const lblR = isBg ? 'Инспектирай ротация r =' : 'Inspect rotation r =';
    return `
      <div class="mm-lab" data-lab="burnside-necklace-lab">
        ${headerHtml}
        <div class="mm-lab-controls">
          <label class="mm-field">${escapeHtml(lblN)}
            <select id="mm-brn-n">
              <option value="3">n = 3</option>
              <option value="4">n = 4</option>
              <option value="5">n = 5</option>
              <option value="6" selected>n = 6</option>
              <option value="7">n = 7</option>
              <option value="8">n = 8</option>
            </select>
          </label>
          <label class="mm-field">${escapeHtml(lblK)}
            <select id="mm-brn-k">
              <option value="2" selected>k = 2</option>
              <option value="3">k = 3</option>
              <option value="4">k = 4</option>
            </select>
          </label>
          <label class="mm-field">${escapeHtml(lblR)}
            <input type="range" id="mm-brn-r" min="0" max="5" step="1" value="2" />
            <span class="mm-range-val" id="mm-brn-r-val">r = 2</span>
          </label>
        </div>
        <div class="mm-lab-display">
          <div id="mm-brn-formula"></div>
          <div class="mm-peano-note" id="mm-brn-note"></div>
          <div class="mm-geo-stage" id="mm-brn-svg-wrap"></div>
        </div>
      </div>
    `;
  }

  return '';
}

// ============================================================================
// Interactive Lab Binder for Completeness Batch 4
// ============================================================================

export function bindCompleteness4InteractiveLab(type, lang, renderMath, renderLabNote = renderMath) {
  const isBg = lang !== 'en';

  // 1. Polar Curves Lab
  if (type === 'polar-curves-lab') {
    const famEl = document.getElementById('mm-pol-family');
    const aEl = document.getElementById('mm-pol-a');
    const kEl = document.getElementById('mm-pol-k');
    const aVal = document.getElementById('mm-pol-a-val');
    const kVal = document.getElementById('mm-pol-k-val');
    const formulaEl = document.getElementById('mm-pol-formula');
    const noteEl = document.getElementById('mm-pol-note');
    const svgWrap = document.getElementById('mm-pol-svg-wrap');

    const update = () => {
      const fam = famEl?.value || 'rose';
      const a = Number(aEl?.value || 2.5);
      const k = Number(kEl?.value || 3);
      if (aVal) aVal.textContent = a.toFixed(1);
      if (kVal) kVal.textContent = String(k);
      if (kEl) kEl.disabled = fam !== 'rose';

      const res = computePolarCurve(fam, a, k);
      const eqMap = {
        rose: `r(\\theta) = ${res.a}\\cos(${res.k}\\theta)`,
        cardioid: `r(\\theta) = ${res.a}(1 + \\cos\\theta)`,
        spiral: `r(\\theta) = \\frac{${res.a}}{2\\pi}\\theta`,
        circle: `r(\\theta) = ${res.a}`,
      };

      if (formulaEl) {
        formulaEl.innerHTML = renderMath(
          `$$${eqMap[res.family]},\\quad A = \\frac{1}{2}\\int_0^{${res.tMax === Math.PI ? '\\pi' : '2\\pi'}} r(\\theta)^2\\,d\\theta \\approx ${res.exactArea.toFixed(3)}$$`,
        );
      }
      if (noteEl) {
        let msg;
        if (res.family === 'rose') {
          msg = isBg
            ? `Розата има точно ${res.petalCount} листа (${res.k % 2 === 1 ? 'нечетно k → k листа' : 'четно k → 2k листа'}). Числената сума от 360 сектора дава ${res.numArea.toFixed(3)}.`
            : `This rose has exactly ${res.petalCount} petals (${res.k % 2 === 1 ? 'odd k → k petals' : 'even k → 2k petals'}). The 360-sector Riemann sum gives ${res.numArea.toFixed(3)}.`;
        } else if (res.family === 'cardioid') {
          msg = isBg
            ? `Кардиоидата има точно лице $A = \\frac{3}{2}\\pi a^2 = ${res.exactArea.toFixed(3)}$ (1.5 пъти лицето на кръг с радиус $a$).`
            : `The cardioid encloses exact area $A = \\frac{3}{2}\\pi a^2 = ${res.exactArea.toFixed(3)}$ (1.5× the disk of radius $a$).`;
        } else if (res.family === 'circle') {
          msg = isBg
            ? `Постоянният радиус $r = ${res.a}$ описва окръжност с лице $\\pi a^2 = ${res.exactArea.toFixed(3)}$.`
            : `Constant radius $r = ${res.a}$ traces a circle of area $\\pi a^2 = ${res.exactArea.toFixed(3)}$.`;
        } else {
          msg = isBg
            ? `Архимедовата спирала нараства линейно с ъгъла и за един пълен оборот замита лице $${res.exactArea.toFixed(3)}$ (една трета от кръга с радиус $a$).`
            : `The Archimedean spiral grows linearly with angle and sweeps area $${res.exactArea.toFixed(3)}$ in one turn (one-third of the disk of radius $a$).`;
        }
        noteEl.innerHTML = renderLabNote(msg);
      }

      if (svgWrap) {
        const cx = 210;
        const cy = 124;
        const maxR = 96;
        const scale = maxR / Math.max(res.maxExtent, 0.5);
        const pathD = res.points
          .map((pt, i) => `${i === 0 ? 'M' : 'L'} ${(cx + pt.x * scale).toFixed(1)} ${(cy - pt.y * scale).toFixed(1)}`)
          .join(' ');

        // Highlight one sample polar wedge around theta = pi/6
        const idxA = Math.floor(res.points.length * 0.14);
        const idxB = Math.min(res.points.length - 1, idxA + 10);
        const wedgePts = [`${cx},${cy}`];
        for (let i = idxA; i <= idxB; i++) {
          wedgePts.push(`${(cx + res.points[i].x * scale).toFixed(1)},${(cy - res.points[i].y * scale).toFixed(1)}`);
        }

        const rings = [0.33, 0.66, 1]
          .map((f) => `<circle cx="${cx}" cy="${cy}" r="${(maxR * f).toFixed(1)}" fill="none" stroke="#e4e7ee" stroke-width="1" />`)
          .join('');

        svgWrap.innerHTML = `
          <svg class="mm-geo-svg" viewBox="0 0 680 248" role="img" aria-label="${isBg ? 'Полярна крива и елемент на лице' : 'Polar curve and area wedge'}">
            <rect x="0" y="0" width="680" height="248" rx="10" fill="#ffffff" />
            ${rings}
            <line x1="${cx - 108}" y1="${cy}" x2="${cx + 108}" y2="${cy}" stroke="#cbd0dc" stroke-width="1.2" />
            <line x1="${cx}" y1="${cy - 108}" x2="${cx}" y2="${cy + 108}" stroke="#cbd0dc" stroke-width="1.2" />
            <polygon points="${wedgePts.join(' ')}" fill="rgba(224,109,56,0.28)" stroke="#e06d38" stroke-width="1.6" />
            <path d="${pathD}" fill="rgba(45,122,110,0.12)" stroke="#2d7a6e" stroke-width="2.6" />
            <circle cx="${cx}" cy="${cy}" r="3.6" fill="#1c1e2a" />
            <text x="${cx + 114}" y="${cy + 4}" font-family="IBM Plex Mono, monospace" font-size="11" fill="#626778">θ=0</text>
            <text x="${cx + 6}" y="${cy - 98}" font-family="IBM Plex Mono, monospace" font-size="11" fill="#626778">π/2</text>

            <rect x="378" y="26" width="276" height="196" rx="11" fill="#f7f8fa" stroke="#e3e6ed" />
            <text x="516" y="54" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-size="12.5" font-weight="700" fill="#1c1e2a">${isBg ? 'Полярни характеристики' : 'Polar summary'}</text>
            <text x="398" y="88" font-family="IBM Plex Mono, monospace" font-size="12" fill="#444857">${isBg ? 'Мащаб a:' : 'Scale a:'}</text>
            <text x="634" y="88" text-anchor="end" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#1c1e2a">${res.a}</text>
            <text x="398" y="116" font-family="IBM Plex Mono, monospace" font-size="12" fill="#444857">${isBg ? 'Точно лице A:' : 'Exact area A:'}</text>
            <text x="634" y="116" text-anchor="end" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#2d7a6e">${res.exactArea.toFixed(3)}</text>
            <text x="398" y="144" font-family="IBM Plex Mono, monospace" font-size="12" fill="#444857">${isBg ? 'Сума от сектори:' : 'Sector sum:'}</text>
            <text x="634" y="144" text-anchor="end" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#c45624">${res.numArea.toFixed(3)}</text>
            <text x="398" y="172" font-family="IBM Plex Mono, monospace" font-size="12" fill="#444857">${isBg ? 'Обхват max |r|:' : 'Max extent:'}</text>
            <text x="634" y="172" text-anchor="end" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#1c1e2a">${res.maxExtent.toFixed(2)}</text>
            <rect x="398" y="188" width="236" height="22" rx="6" fill="#fef3ec" stroke="#e06d38" />
            <text x="516" y="203" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10.5" font-weight="700" fill="#c45624">ΔA ≈ ½ r(θ)² Δθ</text>
          </svg>
        `;
      }
    };

    [famEl, aEl, kEl].forEach((el) => el?.addEventListener('input', update));
    famEl?.addEventListener('change', update);
    update();
    return;
  }

  // 2. Least Squares Lab
  if (type === 'least-squares-lab') {
    const els = ['y1', 'y2', 'y3', 'y4'].map((id) => document.getElementById(`mm-lsq-${id}`));
    const vals = ['y1', 'y2', 'y3', 'y4'].map((id) => document.getElementById(`mm-lsq-${id}-val`));
    const formulaEl = document.getElementById('mm-lsq-formula');
    const noteEl = document.getElementById('mm-lsq-note');
    const svgWrap = document.getElementById('mm-lsq-svg-wrap');

    const update = () => {
      const ys = els.map((el, i) => {
        const v = Number(el?.value ?? 1);
        if (vals[i]) vals[i].textContent = v.toFixed(1);
        return v;
      });
      const res = computeLeastSquaresLine(ys);
      const sign = res.c1 >= 0 ? '+' : '-';

      if (formulaEl) {
        formulaEl.innerHTML = renderMath(
          `$$\\hat{y} = ${res.c0.toFixed(2)} ${sign} ${Math.abs(res.c1).toFixed(2)}x,\\quad \\|r\\|^2 = ${res.rss.toFixed(3)},\\quad R^2 = ${res.rSquared.toFixed(3)}$$`,
        );
      }
      if (noteEl) {
        const msg = isBg
          ? `Проверка за ортогоналност на остатъка $r = b - A\\hat{x}$: сумата $\\sum r_i = ${res.sumResiduals.toFixed(4)}$ и скаларното произведение $\\sum x_i r_i = ${res.orthDot.toFixed(4)}$ са точно нула!`
          : `Orthogonality check for residual $r = b - A\\hat{x}$: both $\\sum r_i = ${res.sumResiduals.toFixed(4)}$ and $\\sum x_i r_i = ${res.orthDot.toFixed(4)}$ vanish!`;
        noteEl.innerHTML = renderLabNote(msg);
      }

      if (svgWrap) {
        const ox = 56;
        const oy = 212;
        const sx = 80;
        const sy = 28;
        const toX = (x) => ox + x * sx;
        const toY = (y) => oy - y * sy;

        const yStart = res.c0 + res.c1 * 0.4;
        const yEnd = res.c0 + res.c1 * 4.6;

        const gridLines = [0, 1, 2, 3, 4, 5, 6]
          .map((y) => `<line x1="${ox}" y1="${toY(y)}" x2="${ox + 380}" y2="${toY(y)}" stroke="#eceef4" stroke-width="1" />`)
          .join('');

        const residualsSvg = res.xs
          .map((x, i) => {
            const px = toX(x);
            const py = toY(res.ys[i]);
            const hy = toY(res.predicted[i]);
            const side = Math.abs(py - hy);
            const topY = Math.min(py, hy);
            return `
              <rect x="${px.toFixed(1)}" y="${topY.toFixed(1)}" width="${Math.min(side, 64).toFixed(1)}" height="${side.toFixed(1)}" fill="rgba(224,109,56,0.16)" stroke="#e06d38" stroke-width="1.2" />
              <line x1="${px.toFixed(1)}" y1="${py.toFixed(1)}" x2="${px.toFixed(1)}" y2="${hy.toFixed(1)}" stroke="#e06d38" stroke-width="2.2" stroke-dasharray="4,2" />
              <circle cx="${px.toFixed(1)}" cy="${py.toFixed(1)}" r="5.5" fill="#1c1e2a" stroke="#ffffff" stroke-width="1.5" />
              <circle cx="${px.toFixed(1)}" cy="${hy.toFixed(1)}" r="4" fill="#2d7a6e" />
            `;
          })
          .join('');

        svgWrap.innerHTML = `
          <svg class="mm-geo-svg" viewBox="0 0 680 248" role="img" aria-label="${isBg ? 'Права на най-малките квадрати и квадратни остатъци' : 'Least-squares line and squared residuals'}">
            <rect x="0" y="0" width="680" height="248" rx="10" fill="#ffffff" />
            ${gridLines}
            <line x1="${ox}" y1="${oy}" x2="${ox + 384}" y2="${oy}" stroke="#1c1e2a" stroke-width="1.6" />
            <line x1="${ox}" y1="${oy + 8}" x2="${ox}" y2="26" stroke="#1c1e2a" stroke-width="1.6" />
            <line x1="${toX(0.4).toFixed(1)}" y1="${toY(yStart).toFixed(1)}" x2="${toX(4.6).toFixed(1)}" y2="${toY(yEnd).toFixed(1)}" stroke="#2d7a6e" stroke-width="2.8" />
            ${residualsSvg}
            ${res.xs.map((x) => `<text x="${toX(x)}" y="${oy + 18}" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11" fill="#444857">${x}</text>`).join('')}

            <rect x="458" y="24" width="202" height="200" rx="11" fill="#f7f8fa" stroke="#e3e6ed" />
            <text x="559" y="50" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-size="12" font-weight="700" fill="#1c1e2a">${isBg ? 'Нормални уравнения' : 'Normal equations'}</text>
            <text x="559" y="74" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#2d7a6e">AᵀA x̂ = Aᵀb</text>
            <text x="474" y="106" font-family="IBM Plex Mono, monospace" font-size="11.5" fill="#444857">c₀ = ${res.c0.toFixed(2)}</text>
            <text x="474" y="128" font-family="IBM Plex Mono, monospace" font-size="11.5" fill="#444857">c₁ = ${res.c1.toFixed(2)}</text>
            <text x="474" y="152" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#c45624">RSS = ${res.rss.toFixed(3)}</text>
            <text x="474" y="176" font-family="IBM Plex Mono, monospace" font-size="11.5" fill="#2d7a6e">1·r = ${res.sumResiduals.toFixed(3)}</text>
            <text x="474" y="198" font-family="IBM Plex Mono, monospace" font-size="11.5" fill="#2d7a6e">x·r = ${res.orthDot.toFixed(3)}</text>
          </svg>
        `;
      }
    };

    els.forEach((el) => el?.addEventListener('input', update));
    document.querySelectorAll('[data-lsq]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const parts = (btn.getAttribute('data-lsq') || '1.4,2.8,3.2,5.0').split(',');
        els.forEach((el, i) => {
          if (el && parts[i] !== undefined) el.value = parts[i];
        });
        update();
      });
    });
    update();
    return;
  }

  // 3. Poisson Distribution Lab
  if (type === 'poisson-rare-events-lab') {
    const lamEl = document.getElementById('mm-poi-lam');
    const nEl = document.getElementById('mm-poi-n');
    const lamVal = document.getElementById('mm-poi-lam-val');
    const nVal = document.getElementById('mm-poi-n-val');
    const formulaEl = document.getElementById('mm-poi-formula');
    const noteEl = document.getElementById('mm-poi-note');
    const svgWrap = document.getElementById('mm-poi-svg-wrap');

    const update = () => {
      const lam = Number(lamEl?.value || 3);
      const n = Number(nEl?.value || 25);
      if (lamVal) lamVal.textContent = lam.toFixed(1);
      if (nVal) nVal.textContent = String(n);

      const res = computePoissonDist(lam, n);
      if (formulaEl) {
        formulaEl.innerHTML = renderMath(
          `$$\\operatorname{Pois}(\\lambda=${res.lambda}):\\; P(X=0)=e^{-${res.lambda}}=${res.pZero.toFixed(4)},\\quad \\max_k |P_{\\text{Pois}}-P_{\\text{Bin}}|=${res.maxDiff.toFixed(4)}$$`,
        );
      }
      if (noteEl) {
        const msg = isBg
          ? `При $n = ${res.n}$ и $p = \\lambda/n = ${res.p.toFixed(4)}$ биномната дисперсия е $${res.binomVariance.toFixed(3)}$, а при Поасон очакването и дисперсията са равни на $\\lambda = ${res.lambda}$.`
          : `At $n = ${res.n}$ and $p = \\lambda/n = ${res.p.toFixed(4)}$, binomial variance is $${res.binomVariance.toFixed(3)}$, approaching Poisson’s $\\mathbb{E}[X]=\\operatorname{Var}(X)=${res.lambda}$.`;
        noteEl.innerHTML = renderLabNote(msg);
      }

      if (svgWrap) {
        const maxProb = Math.max(0.28, ...res.rows.map((r) => Math.max(r.poisson, r.binomial))) * 1.12;
        const baseY = 206;
        const chartH = 156;
        const startX = 46;
        const stepX = 46;

        const bars = res.rows
          .map((row, idx) => {
            const x = startX + idx * stepX;
            const hPois = (row.poisson / maxProb) * chartH;
            const hBin = (row.binomial / maxProb) * chartH;
            return `
              <rect x="${x}" y="${(baseY - hBin).toFixed(1)}" width="16" height="${hBin.toFixed(1)}" rx="3" fill="rgba(224,109,56,0.34)" stroke="#e06d38" stroke-width="1.3" />
              <rect x="${x + 17}" y="${(baseY - hPois).toFixed(1)}" width="16" height="${hPois.toFixed(1)}" rx="3" fill="rgba(45,122,110,0.82)" />
              <text x="${x + 16}" y="${baseY + 17}" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11" fill="#444857">${row.k}</text>
            `;
          })
          .join('');

        svgWrap.innerHTML = `
          <svg class="mm-geo-svg" viewBox="0 0 680 248" role="img" aria-label="${isBg ? 'Сравнение на биномно и поасоново разпределение' : 'Comparison of Binomial and Poisson distributions'}">
            <rect x="0" y="0" width="680" height="248" rx="10" fill="#ffffff" />
            <line x1="36" y1="${baseY}" x2="652" y2="${baseY}" stroke="#1c1e2a" stroke-width="1.6" />
            ${bars}
            <rect x="444" y="18" width="212" height="54" rx="8" fill="#f7f8fa" stroke="#e3e6ed" />
            <rect x="458" y="30" width="12" height="12" rx="2" fill="rgba(224,109,56,0.45)" stroke="#e06d38" />
            <text x="478" y="40" font-family="IBM Plex Mono, monospace" font-size="11" fill="#1c1e2a">Bin(${res.n}, ${res.p.toFixed(3)})</text>
            <rect x="458" y="50" width="12" height="12" rx="2" fill="rgba(45,122,110,0.85)" />
            <text x="478" y="60" font-family="IBM Plex Mono, monospace" font-size="11" fill="#1c1e2a">Pois(${res.lambda})</text>
            <text x="344" y="238" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-size="11" fill="#626778">${isBg ? 'Брой редки събития k' : 'Number of rare events k'}</text>
          </svg>
        `;
      }
    };

    [lamEl, nEl].forEach((el) => el?.addEventListener('input', update));
    document.querySelectorAll('[data-poi]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const [lam, n] = (btn.getAttribute('data-poi') || '3,25').split(',');
        if (lamEl) lamEl.value = lam;
        if (nEl) nEl.value = n;
        update();
      });
    });
    update();
    return;
  }

  // 4. Lagrange Multipliers Lab
  if (type === 'lagrange-multipliers-lab') {
    const aEl = document.getElementById('mm-lag-a');
    const bEl = document.getElementById('mm-lag-b');
    const rEl = document.getElementById('mm-lag-r');
    const aVal = document.getElementById('mm-lag-a-val');
    const bVal = document.getElementById('mm-lag-b-val');
    const rVal = document.getElementById('mm-lag-r-val');
    const formulaEl = document.getElementById('mm-lag-formula');
    const noteEl = document.getElementById('mm-lag-note');
    const svgWrap = document.getElementById('mm-lag-svg-wrap');

    const update = () => {
      const a = Number(aEl?.value ?? 3);
      const b = Number(bEl?.value ?? 4);
      const R = Number(rEl?.value ?? 3);
      if (aVal) aVal.textContent = a.toFixed(1);
      if (bVal) bVal.textContent = b.toFixed(1);
      if (rVal) rVal.textContent = R.toFixed(1);

      const res = computeLagrangeOpt(a, b, R);
      if (formulaEl) {
        formulaEl.innerHTML = renderMath(
          `$$f_{\\max} = ${res.maxVal.toFixed(2)} \\text{ при } (${res.maxPt.x.toFixed(2)}, ${res.maxPt.y.toFixed(2)}),\\quad \\lambda_{\\max} = ${res.lambdaMax.toFixed(3)}$$`,
        );
      }
      if (noteEl) {
        const msg = isBg
          ? `В максимума $\\nabla f = (${res.gradF.x.toFixed(1)}, ${res.gradF.y.toFixed(1)})$ и $\\nabla g = (${res.gradGMax.x.toFixed(2)}, ${res.gradGMax.y.toFixed(2)})$ сочат по една права ($\\nabla f = \\lambda \\nabla g$). Минимумът е $${res.minVal.toFixed(2)}$.`
          : `At the maximum, $\\nabla f = (${res.gradF.x.toFixed(1)}, ${res.gradF.y.toFixed(1)})$ and $\\nabla g = (${res.gradGMax.x.toFixed(2)}, ${res.gradGMax.y.toFixed(2)})$ are collinear ($\\nabla f = \\lambda \\nabla g$). Minimum is $${res.minVal.toFixed(2)}$.`;
        noteEl.innerHTML = renderLabNote(msg);
      }

      if (svgWrap) {
        const cx = 210;
        const cy = 124;
        const scale = 17.5;
        const rPx = res.R * scale;
        const ux = res.a / res.norm;
        const uy = res.b / res.norm;
        // Tangent vector perpendicular to (ux, uy)
        const tx = -uy;
        const ty = ux;

        const levelLines = [-1, -0.5, 0, 0.5, 1]
          .map((frac) => {
            const px = cx + frac * rPx * ux;
            const py = cy - frac * rPx * uy;
            const len = 104;
            const x1 = px - tx * len;
            const y1 = py + ty * len;
            const x2 = px + tx * len;
            const y2 = py - ty * len;
            const isExt = Math.abs(frac) === 1;
            const stroke = frac === 1 ? '#2d7a6e' : frac === -1 ? '#e06d38' : '#d5d9e4';
            return `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="${stroke}" stroke-width="${isExt ? 2.4 : 1.2}" ${isExt ? '' : 'stroke-dasharray="4,3"'} />`;
          })
          .join('');

        const mx = cx + res.maxPt.x * scale;
        const my = cy - res.maxPt.y * scale;
        const nx = cx + res.minPt.x * scale;
        const ny = cy - res.minPt.y * scale;
        const gx = mx + ux * 34;
        const gy = my - uy * 34;

        svgWrap.innerHTML = `
          <svg class="mm-geo-svg" viewBox="0 0 680 248" role="img" aria-label="${isBg ? 'Допирателни линии на ниво и колинеарни градиенти' : 'Tangent level lines and collinear gradients'}">
            <rect x="0" y="0" width="680" height="248" rx="10" fill="#ffffff" />
            <defs>
              <clipPath id="lag-clip"><rect x="26" y="14" width="368" height="220" rx="8" /></clipPath>
            </defs>
            <g clip-path="url(#lag-clip)">
              <line x1="26" y1="${cy}" x2="394" y2="${cy}" stroke="#e4e7ee" stroke-width="1.2" />
              <line x1="${cx}" y1="14" x2="${cx}" y2="234" stroke="#e4e7ee" stroke-width="1.2" />
              ${levelLines}
              <circle cx="${cx}" cy="${cy}" r="${rPx.toFixed(1)}" fill="rgba(28,30,42,0.04)" stroke="#1c1e2a" stroke-width="2.4" />
              <line x1="${mx.toFixed(1)}" y1="${my.toFixed(1)}" x2="${gx.toFixed(1)}" y2="${gy.toFixed(1)}" stroke="#e06d38" stroke-width="2.8" />
              <circle cx="${gx.toFixed(1)}" cy="${gy.toFixed(1)}" r="3.5" fill="#e06d38" />
              <circle cx="${mx.toFixed(1)}" cy="${my.toFixed(1)}" r="6" fill="#2d7a6e" stroke="#ffffff" stroke-width="1.8" />
              <circle cx="${nx.toFixed(1)}" cy="${ny.toFixed(1)}" r="5.5" fill="#e06d38" stroke="#ffffff" stroke-width="1.8" />
            </g>

            <rect x="412" y="24" width="246" height="200" rx="11" fill="#f7f8fa" stroke="#e3e6ed" />
            <text x="535" y="50" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-size="12" font-weight="700" fill="#1c1e2a">${isBg ? 'Условие на Лагранж' : 'Lagrange condition'}</text>
            <text x="535" y="74" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#2d7a6e">∇f = λ ∇g</text>
            <text x="428" y="106" font-family="IBM Plex Mono, monospace" font-size="11.5" fill="#2d7a6e">max f = ${res.maxVal.toFixed(2)}</text>
            <text x="428" y="128" font-family="IBM Plex Mono, monospace" font-size="11.5" fill="#c45624">min f = ${res.minVal.toFixed(2)}</text>
            <text x="428" y="154" font-family="IBM Plex Mono, monospace" font-size="11.5" fill="#444857">λ_max = ${res.lambdaMax.toFixed(3)}</text>
            <text x="428" y="178" font-family="IBM Plex Mono, monospace" font-size="11" fill="#444857">∇f = (${res.gradF.x.toFixed(1)}, ${res.gradF.y.toFixed(1)})</text>
            <text x="428" y="200" font-family="IBM Plex Mono, monospace" font-size="11" fill="#444857">∇g = (${res.gradGMax.x.toFixed(2)}, ${res.gradGMax.y.toFixed(2)})</text>
          </svg>
        `;
      }
    };

    [aEl, bEl, rEl].forEach((el) => el?.addEventListener('input', update));
    document.querySelectorAll('[data-lag]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const [a, b, r] = (btn.getAttribute('data-lag') || '3,4,3').split(',');
        if (aEl) aEl.value = a;
        if (bEl) bEl.value = b;
        if (rEl) rEl.value = r;
        update();
      });
    });
    update();
    return;
  }

  // 5. Shannon Entropy & Huffman Tree Lab
  if (type === 'huffman-entropy-lab') {
    const els = ['a', 'b', 'c', 'd'].map((id) => document.getElementById(`mm-huf-${id}`));
    const vals = ['a', 'b', 'c', 'd'].map((id) => document.getElementById(`mm-huf-${id}-val`));
    const formulaEl = document.getElementById('mm-huf-formula');
    const noteEl = document.getElementById('mm-huf-note');
    const svgWrap = document.getElementById('mm-huf-svg-wrap');

    const update = () => {
      const ws = els.map((el, i) => {
        const v = Number(el?.value || 10);
        if (vals[i]) vals[i].textContent = String(v);
        return v;
      });
      const res = computeHuffmanEntropy(ws);

      if (formulaEl) {
        formulaEl.innerHTML = renderMath(
          `$$H(X) = ${res.entropy.toFixed(3)}\\text{ b},\\quad L_{\\text{Huffman}} = ${res.avgLength.toFixed(3)}\\text{ b},\\quad \\sum 2^{-\\ell_i} = ${res.kraftSum.toFixed(2)}$$`,
        );
      }
      if (noteEl) {
        const msg = isBg
          ? `Границата на Шанън е спазена ($${res.entropy.toFixed(3)} \\le ${res.avgLength.toFixed(3)} < ${(res.entropy + 1).toFixed(3)}$). Пестене спрямо 2-битов фиксиран код: ${res.savingsPct.toFixed(1)}%.`
          : `Shannon bound verified ($${res.entropy.toFixed(3)} \\le ${res.avgLength.toFixed(3)} < ${(res.entropy + 1).toFixed(3)}$). Bit savings over fixed 2-bit coding: ${res.savingsPct.toFixed(1)}%.`;
        noteEl.innerHTML = renderLabNote(msg);
      }

      if (svgWrap) {
        // Recursive layout of binary tree in left box [24..400, 26..218]
        const edges = [];
        const nodes = [];
        const layout = (node, xMin, xMax, depth) => {
          const x = (xMin + xMax) / 2;
          const y = 38 + depth * 56;
          if (node.left) {
            const child = layout(node.left, xMin, x, depth + 1);
            edges.push({ x1: x, y1: y, x2: child.x, y2: child.y, bit: '0' });
          }
          if (node.right) {
            const child = layout(node.right, x, xMax, depth + 1);
            edges.push({ x1: x, y1: y, x2: child.x, y2: child.y, bit: '1' });
          }
          nodes.push({ x, y, node });
          return { x, y };
        };
        layout(res.root, 26, 398, 0);

        const edgesSvg = edges
          .map((e) => {
            const mx = (e.x1 + e.x2) / 2;
            const my = (e.y1 + e.y2) / 2;
            return `
              <line x1="${e.x1.toFixed(1)}" y1="${e.y1.toFixed(1)}" x2="${e.x2.toFixed(1)}" y2="${e.y2.toFixed(1)}" stroke="#8d93a5" stroke-width="2" />
              <circle cx="${mx.toFixed(1)}" cy="${my.toFixed(1)}" r="9" fill="#ffffff" stroke="#d5d9e4" />
              <text x="${mx.toFixed(1)}" y="${(my + 3.5).toFixed(1)}" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10.5" font-weight="700" fill="${e.bit === '0' ? '#2d7a6e' : '#c45624'}">${e.bit}</text>
            `;
          })
          .join('');

        const nodesSvg = nodes
          .map(({ x, y, node }) => {
            const isLeaf = Boolean(node.sym);
            const fill = isLeaf ? '#e6f4f1' : '#f7f8fa';
            const stroke = isLeaf ? '#2d7a6e' : '#1c1e2a';
            const label = isLeaf ? `${node.sym}` : `${(node.weight * 100).toFixed(0)}%`;
            return `
              <circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${isLeaf ? 18 : 15}" fill="${fill}" stroke="${stroke}" stroke-width="2" />
              <text x="${x.toFixed(1)}" y="${(y + (isLeaf ? -1 : 4)).toFixed(1)}" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="${isLeaf ? 12 : 10}" font-weight="700" fill="#1c1e2a">${label}</text>
              ${isLeaf ? `<text x="${x.toFixed(1)}" y="${(y + 11).toFixed(1)}" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="9" fill="#2d7a6e">${(node.weight * 100).toFixed(0)}%</text>` : ''}
            `;
          })
          .join('');

        const tableRows = res.symbols
          .map((s, idx) => {
            const ry = 76 + idx * 34;
            return `
              <text x="434" y="${ry}" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#1c1e2a">${s.sym}</text>
              <text x="478" y="${ry}" font-family="IBM Plex Mono, monospace" font-size="11.5" fill="#444857">${(s.prob * 100).toFixed(1)}%</text>
              <rect x="546" y="${ry - 14}" width="64" height="20" rx="5" fill="#fef3ec" stroke="#e06d38" />
              <text x="578" y="${ry}" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#c45624">${s.code}</text>
              <text x="638" y="${ry}" text-anchor="end" font-family="IBM Plex Mono, monospace" font-size="11" fill="#626778">${s.length}b</text>
            `;
          })
          .join('');

        svgWrap.innerHTML = `
          <svg class="mm-geo-svg" viewBox="0 0 680 248" role="img" aria-label="${isBg ? 'Двоично дърво на Хъфман и кодова таблица' : 'Huffman binary tree and code table'}">
            <rect x="0" y="0" width="680" height="248" rx="10" fill="#ffffff" />
            ${edgesSvg}
            ${nodesSvg}
            <rect x="418" y="22" width="240" height="204" rx="11" fill="#f7f8fa" stroke="#e3e6ed" />
            <text x="538" y="46" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-size="12" font-weight="700" fill="#1c1e2a">${isBg ? 'Префиксен код на Хъфман' : 'Huffman prefix table'}</text>
            ${tableRows}
            <text x="538" y="212" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="#2d7a6e">H=${res.entropy.toFixed(2)} ≤ L=${res.avgLength.toFixed(2)} &lt; ${(res.entropy + 1).toFixed(2)}</text>
          </svg>
        `;
      }
    };

    els.forEach((el) => el?.addEventListener('input', update));
    document.querySelectorAll('[data-huf]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const parts = (btn.getAttribute('data-huf') || '50,25,13,12').split(',');
        els.forEach((el, i) => {
          if (el && parts[i] !== undefined) el.value = parts[i];
        });
        update();
      });
    });
    update();
    return;
  }

  // 6. Burnside's Lemma Necklace Lab
  if (type === 'burnside-necklace-lab') {
    const nEl = document.getElementById('mm-brn-n');
    const kEl = document.getElementById('mm-brn-k');
    const rEl = document.getElementById('mm-brn-r');
    const rVal = document.getElementById('mm-brn-r-val');
    const formulaEl = document.getElementById('mm-brn-formula');
    const noteEl = document.getElementById('mm-brn-note');
    const svgWrap = document.getElementById('mm-brn-svg-wrap');

    const cyclePalette = ['#2d7a6e', '#e06d38', '#3c63a8', '#c68a1a', '#7c4d9e', '#1c1e2a', '#2e8b57', '#b84a62'];

    const update = () => {
      const n = Number(nEl?.value || 6);
      const k = Number(kEl?.value || 2);
      if (rEl) {
        rEl.max = String(n - 1);
        if (Number(rEl.value) >= n) rEl.value = String(n - 1);
      }
      const r = Number(rEl?.value || 0);
      if (rVal) rVal.textContent = `r = ${r}`;

      const res = computeBurnsideNecklaces(n, k);
      const activeRot = res.rotations[r] || res.rotations[0];

      if (formulaEl) {
        formulaEl.innerHTML = renderMath(
          `$$N(${res.n}, ${res.k}) = \\frac{1}{${res.n}}\\sum_{r=0}^{${res.n - 1}} ${res.k}^{\\gcd(${res.n}, r)} = \\frac{${res.sumFixed}}{${res.n}} = ${res.distinctNecklaces}$$`,
        );
      }
      if (noteEl) {
        const msg = isBg
          ? `При ротация $r = ${activeRot.r}$ ($${activeRot.angleDeg}^\\circ$) мънистата се разбиват на $\\gcd(${res.n}, ${activeRot.r}) = ${activeRot.cycles}$ цикъла (оцветени еднакво), давайки $|\\operatorname{Fix}(g_{${activeRot.r}})| = ${res.k}^{${activeRot.cycles}} = ${activeRot.fixed}$ неподвижни оцветявания.`
          : `Rotation $r = ${activeRot.r}$ ($${activeRot.angleDeg}^\\circ$) partitions the beads into $\\gcd(${res.n}, ${activeRot.r}) = ${activeRot.cycles}$ cycles (matched by color), yielding $|\\operatorname{Fix}(g_{${activeRot.r}})| = ${res.k}^{${activeRot.cycles}} = ${activeRot.fixed}$ fixed colorings.`;
        noteEl.innerHTML = renderLabNote(msg);
      }

      if (svgWrap) {
        const cx = 166;
        const cy = 124;
        const rad = 76;
        const beads = [];
        for (let i = 0; i < res.n; i++) {
          const ang = -Math.PI / 2 + (i * 2 * Math.PI) / res.n;
          beads.push({
            i,
            x: cx + rad * Math.cos(ang),
            y: cy + rad * Math.sin(ang),
            cycleId: i % activeRot.cycles,
          });
        }

        // Draw cycle arrows i -> (i + r) mod n when r > 0
        const arrowsSvg =
          activeRot.r > 0
            ? beads
                .map((b) => {
                  const target = beads[(b.i + activeRot.r) % res.n];
                  const col = cyclePalette[b.cycleId % cyclePalette.length];
                  return `<line x1="${b.x.toFixed(1)}" y1="${b.y.toFixed(1)}" x2="${target.x.toFixed(1)}" y2="${target.y.toFixed(1)}" stroke="${col}" stroke-width="1.8" stroke-dasharray="4,3" opacity="0.72" />`;
                })
                .join('')
            : '';

        const beadsSvg = beads
          .map((b) => {
            const col = cyclePalette[b.cycleId % cyclePalette.length];
            return `
              <circle cx="${b.x.toFixed(1)}" cy="${b.y.toFixed(1)}" r="16" fill="${col}" stroke="#ffffff" stroke-width="2.4" />
              <text x="${b.x.toFixed(1)}" y="${(b.y + 4).toFixed(1)}" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#ffffff">${b.i + 1}</text>
            `;
          })
          .join('');

        const tableRows = res.rotations
          .map((rot, idx) => {
            const y = 66 + idx * 21;
            const isActive = rot.r === activeRot.r;
            return `
              ${isActive ? `<rect x="342" y="${y - 13}" width="308" height="19" rx="4" fill="#fef3ec" stroke="#e06d38" />` : ''}
              <text x="354" y="${y}" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="${isActive ? '700' : '500'}" fill="${isActive ? '#c45624' : '#1c1e2a'}">r=${rot.r}</text>
              <text x="430" y="${y}" font-family="IBM Plex Mono, monospace" font-size="11" fill="#444857">gcd=${rot.cycles}</text>
              <text x="530" y="${y}" font-family="IBM Plex Mono, monospace" font-size="11" fill="#2d7a6e">${res.k}^${rot.cycles}</text>
              <text x="640" y="${y}" text-anchor="end" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="#1c1e2a">${rot.fixed}</text>
            `;
          })
          .join('');

        svgWrap.innerHTML = `
          <svg class="mm-geo-svg" viewBox="0 0 680 248" role="img" aria-label="${isBg ? 'Цикли на ротацията и таблица на Бърнсайд' : 'Rotation cycles and Burnside orbit count table'}">
            <rect x="0" y="0" width="680" height="248" rx="10" fill="#ffffff" />
            <circle cx="${cx}" cy="${cy}" r="${rad}" fill="none" stroke="#d8dce6" stroke-width="2" />
            ${arrowsSvg}
            ${beadsSvg}
            <text x="${cx}" y="${cy + 4}" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#444857">r = ${activeRot.r} (${activeRot.cycles} ${isBg ? 'ц.' : 'cyc'})</text>

            <rect x="330" y="16" width="332" height="218" rx="11" fill="#f7f8fa" stroke="#e3e6ed" />
            <text x="496" y="38" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-size="12" font-weight="700" fill="#1c1e2a">${isBg ? `Сума по C_${res.n}: ${res.sumFixed} / ${res.n} = ${res.distinctNecklaces}` : `Sum over C_${res.n}: ${res.sumFixed} / ${res.n} = ${res.distinctNecklaces}`}</text>
            ${tableRows}
          </svg>
        `;
      }
    };

    [nEl, kEl, rEl].forEach((el) => el?.addEventListener('input', update));
    [nEl, kEl].forEach((el) => el?.addEventListener('change', update));
    update();
    return;
  }
}
