// Pure math helpers and interactive lab renderers/binders for Batch 14
// (6 core FMI 1st-3rd year university lessons: Cross & Scalar Triple Product, Linear Operators & Change of Basis,
//  Power Series & Radius of Convergence, Jacobian & Implicit Function Theorem, Second-Order Linear ODEs, Posets & Hasse Diagrams)
import { formatSvgPrimes } from './format-math.js';

function clampNum(v, lo, hi, def) {
  const n = Number(v);
  return Number.isFinite(n) ? Math.max(lo, Math.min(hi, n)) : def;
}

function gcdInt(a, b) {
  let x = Math.abs(Math.trunc(a));
  let y = Math.abs(Math.trunc(b));
  while (y !== 0) {
    const t = x % y;
    x = y;
    y = t;
  }
  return x || 1;
}

function isPrimeInt(n) {
  if (n < 2) return false;
  for (let d = 2; d * d <= n; d++) {
    if (n % d === 0) return false;
  }
  return true;
}

function omegaPrimeCount(n) {
  let x = n;
  let cnt = 0;
  let d = 2;
  while (d * d <= x) {
    while (x % d === 0) {
      x /= d;
      cnt++;
    }
    d += d === 2 ? 1 : 2;
  }
  if (x > 1) cnt++;
  return cnt;
}

// 1. Cross Product, Scalar Triple Product & Skew Lines Lab
export function computeCrossTripleSkewLab(angleDegIn, heightHIn) {
  const angleDeg = Math.round(clampNum(angleDegIn, 20, 160, 60));
  const heightH = Math.round(clampNum(heightHIn, 0, 4, 2.5) * 10) / 10;
  const rad = (angleDeg * Math.PI) / 180;

  const v1 = [2, 0, 0];
  const v2 = [Math.round(2 * Math.cos(rad) * 1000) / 1000, Math.round(2 * Math.sin(rad) * 1000) / 1000, 0];
  const p1p2 = [0.6, 0.8, heightH];

  // v1 x v2 = (0, 0, 4 sin(theta))
  const cross = [
    v1[1] * v2[2] - v1[2] * v2[1],
    v1[2] * v2[0] - v1[0] * v2[2],
    Math.round((v1[0] * v2[1] - v1[1] * v2[0]) * 1000) / 1000,
  ];
  const baseArea = Math.round(Math.hypot(cross[0], cross[1], cross[2]) * 1000) / 1000;
  const tripleProduct = Math.round((p1p2[0] * cross[0] + p1p2[1] * cross[1] + p1p2[2] * cross[2]) * 1000) / 1000;
  const volume = Math.round(Math.abs(tripleProduct) * 1000) / 1000;
  const tetVolume = Math.round((volume / 6) * 1000) / 1000;
  const distance = baseArea > 1e-6 ? Math.round((volume / baseArea) * 1000) / 1000 : 0;
  const intersects = Math.abs(heightH) < 1e-6;

  return { angleDeg, heightH, v1, v2, p1p2, cross, baseArea, tripleProduct, volume, tetVolume, distance, intersects };
}

// 2. Linear Operators, Kernel, Image & Change of Basis Lab
export function computeLinearOperatorLab(opPresetIn, basisPresetIn) {
  const ops = {
    sym: { A: [[2, 1], [1, 2]], nameBg: 'Симетричен', nameEn: 'Symmetric' },
    proj: { A: [[1, 2], [2, 4]], nameBg: 'Ранг 1 (проекция)', nameEn: 'Rank 1 (collapse)' },
    shear: { A: [[1, 1], [0, 1]], nameBg: 'Срязване', nameEn: 'Shear' },
    diag: { A: [[4, 0], [3, 1]], nameBg: 'Долнотриъгълен', nameEn: 'Lower triangular' },
  };
  const bases = {
    std: { P: [[1, 0], [0, 1]], label: 'I' },
    eigen: { P: [[1, 1], [1, -1]], label: 'P_eigen' },
    shearB: { P: [[1, 0], [1, 1]], label: 'P_shear' },
  };
  const opKey = ops[opPresetIn] ? opPresetIn : 'sym';
  const basisKey = bases[basisPresetIn] ? basisPresetIn : 'eigen';
  const A = ops[opKey].A;
  const P = bases[basisKey].P;

  const detA = A[0][0] * A[1][1] - A[0][1] * A[1][0];
  const traceA = A[0][0] + A[1][1];
  let rank = 2;
  let kerVec = null;
  let imVec = null;

  if (Math.abs(detA) < 1e-9) {
    if (A[0][0] === 0 && A[0][1] === 0 && A[1][0] === 0 && A[1][1] === 0) {
      rank = 0;
    } else {
      rank = 1;
      kerVec = Math.abs(A[0][0]) > 1e-9 || Math.abs(A[0][1]) > 1e-9 ? [-A[0][1], A[0][0]] : [-A[1][1], A[1][0]];
      imVec = Math.abs(A[0][0]) > 1e-9 || Math.abs(A[1][0]) > 1e-9 ? [A[0][0], A[1][0]] : [A[0][1], A[1][1]];
    }
  }
  const nullity = 2 - rank;

  const detP = P[0][0] * P[1][1] - P[0][1] * P[1][0];
  const Pinv = [
    [P[1][1] / detP, -P[0][1] / detP],
    [-P[1][0] / detP, P[0][0] / detP],
  ];
  const mul2 = (M, N) => [
    [
      Math.round((M[0][0] * N[0][0] + M[0][1] * N[1][0]) * 1000) / 1000,
      Math.round((M[0][0] * N[0][1] + M[0][1] * N[1][1]) * 1000) / 1000,
    ],
    [
      Math.round((M[1][0] * N[0][0] + M[1][1] * N[1][0]) * 1000) / 1000,
      Math.round((M[1][0] * N[0][1] + M[1][1] * N[1][1]) * 1000) / 1000,
    ],
  ];
  const AP = mul2(A, P);
  const Aprime = mul2(Pinv, AP);
  const detAprime = Math.round((Aprime[0][0] * Aprime[1][1] - Aprime[0][1] * Aprime[1][0]) * 1000) / 1000;
  const traceAprime = Math.round((Aprime[0][0] + Aprime[1][1]) * 1000) / 1000;

  return { opKey, basisKey, A, P, Pinv, Aprime, detA, traceA, detAprime, traceAprime, rank, nullity, kerVec, imVec };
}

// 3. Power Series, Radius of Convergence & Uniform Convergence Lab
export function computePowerSeriesRadiusLab(kindIn, degreeNIn, testXIn) {
  const allowed = ['geom', 'log', 'half', 'exp'];
  const kind = allowed.includes(kindIn) ? kindIn : 'geom';
  const degreeN = Math.round(clampNum(degreeNIn, 1, 14, 6));
  const testX = Math.round(clampNum(testXIn, -2.4, 2.4, 0.7) * 100) / 100;

  const evalPartial = (x, N) => {
    let sum = 0;
    if (kind === 'geom') {
      for (let n = 0; n <= N; n++) sum += Math.pow(x, n);
    } else if (kind === 'log') {
      for (let n = 1; n <= N; n++) sum += ((n % 2 === 1 ? 1 : -1) * Math.pow(x, n)) / n;
    } else if (kind === 'half') {
      for (let n = 0; n <= N; n++) sum += Math.pow(x / 2, n);
    } else {
      let fact = 1;
      for (let n = 0; n <= N; n++) {
        if (n > 0) fact *= n;
        sum += Math.pow(x, n) / fact;
      }
    }
    return sum;
  };

  const evalExact = (x) => {
    if (kind === 'geom') return Math.abs(x) < 1 ? 1 / (1 - x) : null;
    if (kind === 'log') return x > -1 && x <= 1 ? Math.log(1 + x) : null;
    if (kind === 'half') return Math.abs(x) < 2 ? 2 / (2 - x) : null;
    return Math.exp(x);
  };

  const radius = kind === 'exp' ? Infinity : kind === 'half' ? 2 : 1;
  const inside =
    kind === 'exp'
      ? true
      : kind === 'log'
        ? testX > -1 && testX <= 1
        : Math.abs(testX) < radius;

  const partialVal = Math.round(evalPartial(testX, degreeN) * 10000) / 10000;
  const exactRaw = evalExact(testX);
  const exactVal = exactRaw !== null ? Math.round(exactRaw * 10000) / 10000 : null;
  const error = exactVal !== null ? Math.round(Math.abs(partialVal - exactVal) * 10000) / 10000 : null;

  return { kind, degreeN, testX, radius, inside, partialVal, exactVal, error, evalPartial, evalExact };
}

// 4. Jacobian & Implicit Function Theorem Lab
export function computeJacobianImplicitLab(curveKindIn, thetaDegIn) {
  const curveKind = curveKindIn === 'ellipse' ? 'ellipse' : 'circle';
  const thetaDeg = Math.round(clampNum(thetaDegIn, 0, 355, 53));
  const rad = (thetaDeg * Math.PI) / 180;

  let x0;
  let y0;
  let Fx;
  let Fy;
  let a = 2;
  let b = 2;
  if (curveKind === 'circle') {
    a = 2;
    b = 2;
    x0 = a * Math.cos(rad);
    y0 = b * Math.sin(rad);
    Fx = 2 * x0;
    Fy = 2 * y0;
  } else {
    a = 2.4;
    b = 1.4;
    x0 = a * Math.cos(rad);
    y0 = b * Math.sin(rad);
    Fx = (2 * x0) / (a * a);
    Fy = (2 * y0) / (b * b);
  }

  const isVertical = Math.abs(Fy) < 0.08;
  const slope = isVertical ? null : Math.round((-Fx / Fy) * 1000) / 1000;
  const polarR = Math.round(Math.hypot(x0, y0) * 1000) / 1000;

  return {
    curveKind,
    thetaDeg,
    a,
    b,
    x0: Math.round(x0 * 1000) / 1000,
    y0: Math.round(y0 * 1000) / 1000,
    Fx: Math.round(Fx * 1000) / 1000,
    Fy: Math.round(Fy * 1000) / 1000,
    isVertical,
    slope,
    polarJacobian: polarR,
  };
}

// 5. Second-Order Linear ODE & Damped Oscillator Lab
export function computeSecondOrderOdeLab(pIn, qIn) {
  const p = Math.round(clampNum(pIn, 0, 6, 1) * 10) / 10;
  const q = Math.round(clampNum(qIn, 0.5, 9, 4) * 10) / 10;
  const disc = Math.round((p * p - 4 * q) * 1000) / 1000;

  let regime;
  let r1;
  let r2;
  let evalY;

  if (Math.abs(disc) < 0.02) {
    regime = 'critical';
    const r = -p / 2;
    r1 = { re: Math.round(r * 1000) / 1000, im: 0 };
    r2 = { re: Math.round(r * 1000) / 1000, im: 0 };
    // y(0) = 1, y'(0) = 0 -> (1 - r*t) e^(r t)
    evalY = (t) => (1 - r * t) * Math.exp(r * t);
  } else if (disc > 0) {
    regime = 'overdamped';
    const s = Math.sqrt(disc);
    const rv1 = (-p + s) / 2;
    const rv2 = (-p - s) / 2;
    r1 = { re: Math.round(rv1 * 1000) / 1000, im: 0 };
    r2 = { re: Math.round(rv2 * 1000) / 1000, im: 0 };
    // C1 + C2 = 1, rv1 C1 + rv2 C2 = 0 -> C1 = -rv2 / (rv1 - rv2), C2 = rv1 / (rv1 - rv2)
    const c1 = -rv2 / (rv1 - rv2);
    const c2 = rv1 / (rv1 - rv2);
    evalY = (t) => c1 * Math.exp(rv1 * t) + c2 * Math.exp(rv2 * t);
  } else {
    regime = p === 0 ? 'undamped' : 'underdamped';
    const alpha = -p / 2;
    const beta = Math.sqrt(-disc) / 2;
    r1 = { re: Math.round(alpha * 1000) / 1000, im: Math.round(beta * 1000) / 1000 };
    r2 = { re: Math.round(alpha * 1000) / 1000, im: -Math.round(beta * 1000) / 1000 };
    // y(0) = 1, y'(0) = 0 -> e^(alpha t) (cos(beta t) - (alpha/beta) sin(beta t))
    evalY = (t) => Math.exp(alpha * t) * (Math.cos(beta * t) - (alpha / beta) * Math.sin(beta * t));
  }

  const samples = [];
  for (let i = 0; i <= 80; i++) {
    const t = (i / 80) * 8;
    samples.push({ t, y: evalY(t) });
  }
  const stable = r1.re < 0 && r2.re < 0;

  return { p, q, disc, regime, r1, r2, stable, samples };
}

// 6. Equivalence Relations, Partial Orders & Hasse Diagram Lab
export function computePosetHasseLab(nIn, aIn, bIn) {
  const allowedN = [12, 18, 24, 30, 36];
  const n = allowedN.includes(Number(nIn)) ? Number(nIn) : 12;

  const divisors = [];
  for (let d = 1; d <= n; d++) {
    if (n % d === 0) divisors.push(d);
  }

  const a = divisors.includes(Number(aIn)) ? Number(aIn) : divisors[Math.min(2, divisors.length - 1)];
  const b = divisors.includes(Number(bIn)) ? Number(bIn) : divisors[Math.min(3, divisors.length - 1)];

  const coverEdges = [];
  for (const u of divisors) {
    for (const v of divisors) {
      if (v > u && v % u === 0 && isPrimeInt(v / u)) {
        coverEdges.push([u, v]);
      }
    }
  }

  const infVal = gcdInt(a, b);
  const supVal = (a * b) / infVal;
  const comparable = a % b === 0 || b % a === 0;

  const levels = new Map();
  let maxLevel = 0;
  for (const d of divisors) {
    const lv = omegaPrimeCount(d);
    if (lv > maxLevel) maxLevel = lv;
    if (!levels.has(lv)) levels.set(lv, []);
    levels.get(lv).push(d);
  }

  return { n, divisors, coverEdges, a, b, infVal, supVal, comparable, levels, maxLevel };
}

export function renderCompleteness14InteractiveMarkup(type, headerHtml, lang, ui, escapeHtml) {
  const isBg = lang !== 'en';
  const lblPresets = isBg ? 'Примери:' : 'Presets:';

  if (type === 'cross-triple-skew-lab') {
    return `
      <div class="mm-lab" data-interactive="cross-triple-skew-lab" data-lab="cross-triple-skew-lab">
        ${headerHtml}
        <div class="mm-lab-controls">
          <label class="mm-field">
            ${escapeHtml(isBg ? 'Ъгъл θ (°):' : 'Angle θ (°):')}
            <input type="range" id="lab-cts-ang" min="25" max="155" step="5" value="60" />
            <strong id="lab-cts-ang-val">60°</strong>
          </label>
          <label class="mm-field">
            ${escapeHtml(isBg ? 'Височина h:' : 'Separation h:')}
            <input type="range" id="lab-cts-h" min="0" max="4" step="0.5" value="2.5" />
            <strong id="lab-cts-h-val">2.5</strong>
          </label>
          <div class="mm-div-presets" role="group" aria-label="${escapeHtml(lblPresets)}">
            <span class="mm-div-presets-label">${escapeHtml(lblPresets)}</span>
            <button type="button" class="mm-preset-btn" data-cts-preset="90,3">${escapeHtml(isBg ? 'Перпендикулярни (d=3)' : 'Orthogonal (d=3)')}</button>
            <button type="button" class="mm-preset-btn" data-cts-preset="60,2.5">${escapeHtml(isBg ? 'Кръстосани (60°, h=2.5)' : 'Skew (60°, h=2.5)')}</button>
            <button type="button" class="mm-preset-btn" data-cts-preset="45,0">${escapeHtml(isBg ? 'Пресичащи се (V=0)' : 'Intersecting (V=0)')}</button>
          </div>
        </div>
        <div class="mm-lab-display">
          <div id="lab-cts-formula"></div>
          <div class="mm-peano-note" id="lab-cts-note"></div>
          <div class="mm-geo-stage" id="lab-cts-svg"></div>
        </div>
      </div>
    `;
  }

  if (type === 'linear-operator-lab') {
    return `
      <div class="mm-lab" data-interactive="linear-operator-lab" data-lab="linear-operator-lab">
        ${headerHtml}
        <div class="mm-lab-controls">
          <label class="mm-field">
            ${escapeHtml(isBg ? 'Оператор A:' : 'Operator A:')}
            <select id="lab-lo-op">
              <option value="sym">${escapeHtml(isBg ? 'Симетричен [[2,1],[1,2]]' : 'Symmetric [[2,1],[1,2]]')}</option>
              <option value="proj">${escapeHtml(isBg ? 'Ранг 1 [[1,2],[2,4]]' : 'Rank 1 [[1,2],[2,4]]')}</option>
              <option value="shear">${escapeHtml(isBg ? 'Срязване [[1,1],[0,1]]' : 'Shear [[1,1],[0,1]]')}</option>
              <option value="diag">${escapeHtml(isBg ? 'Триъгълен [[4,0],[3,1]]' : 'Triangular [[4,0],[3,1]]')}</option>
            </select>
          </label>
          <label class="mm-field">
            ${escapeHtml(isBg ? 'Преход P:' : 'Basis P:')}
            <select id="lab-lo-basis">
              <option value="eigen">${escapeHtml(isBg ? 'Собствен [[1,1],[1,-1]]' : 'Eigen [[1,1],[1,-1]]')}</option>
              <option value="shearB">${escapeHtml(isBg ? 'Срязващ [[1,0],[1,1]]' : 'Shear [[1,0],[1,1]]')}</option>
              <option value="std">${escapeHtml(isBg ? 'Стандартен I' : 'Standard I')}</option>
            </select>
          </label>
          <div class="mm-div-presets" role="group" aria-label="${escapeHtml(lblPresets)}">
            <span class="mm-div-presets-label">${escapeHtml(lblPresets)}</span>
            <button type="button" class="mm-preset-btn" data-lo-preset="sym,eigen">${escapeHtml(isBg ? 'Диагонализация' : 'Diagonalize')}</button>
            <button type="button" class="mm-preset-btn" data-lo-preset="proj,std">${escapeHtml(isBg ? 'Ядро + образ (1+1=2)' : 'Kernel + Image (1+1=2)')}</button>
            <button type="button" class="mm-preset-btn" data-lo-preset="diag,shearB">${escapeHtml(isBg ? 'Задача: P⁻¹AP' : 'Exercise: P⁻¹AP')}</button>
          </div>
        </div>
        <div class="mm-lab-display">
          <div id="lab-lo-formula"></div>
          <div class="mm-peano-note" id="lab-lo-note"></div>
          <div class="mm-geo-stage" id="lab-lo-svg"></div>
        </div>
      </div>
    `;
  }

  if (type === 'power-series-radius-lab') {
    return `
      <div class="mm-lab" data-interactive="power-series-radius-lab" data-lab="power-series-radius-lab">
        ${headerHtml}
        <div class="mm-lab-controls">
          <label class="mm-field">
            ${escapeHtml(isBg ? 'Ред:' : 'Series:')}
            <select id="lab-ps-kind">
              <option value="geom">Σ xⁿ = 1/(1−x)  (R = 1)</option>
              <option value="log">Σ (−1)ⁿ⁻¹ xⁿ/n = ln(1+x)  (R = 1)</option>
              <option value="half">Σ (x/2)ⁿ = 2/(2−x)  (R = 2)</option>
              <option value="exp">Σ xⁿ/n! = eˣ  (R = ∞)</option>
            </select>
          </label>
          <label class="mm-field">
            ${escapeHtml(isBg ? 'Степен N:' : 'Degree N:')}
            <input type="range" id="lab-ps-n" min="1" max="12" step="1" value="6" />
            <strong id="lab-ps-n-val">6</strong>
          </label>
          <label class="mm-field">
            x:
            <input type="range" id="lab-ps-x" min="-2.2" max="2.2" step="0.1" value="0.7" />
            <strong id="lab-ps-x-val">0.7</strong>
          </label>
          <div class="mm-div-presets" role="group" aria-label="${escapeHtml(lblPresets)}">
            <span class="mm-div-presets-label">${escapeHtml(lblPresets)}</span>
            <button type="button" class="mm-preset-btn" data-ps-preset="geom,8,0.6">${escapeHtml(isBg ? 'Вътре (x=0.6)' : 'Inside (x=0.6)')}</button>
            <button type="button" class="mm-preset-btn" data-ps-preset="geom,8,1.3">${escapeHtml(isBg ? 'Извън (x=1.3)' : 'Outside (x=1.3)')}</button>
            <button type="button" class="mm-preset-btn" data-ps-preset="half,8,1.5">${escapeHtml(isBg ? 'R=2 (x=1.5)' : 'R=2 (x=1.5)')}</button>
            <button type="button" class="mm-preset-btn" data-ps-preset="exp,7,1.8">${escapeHtml(isBg ? 'eˣ (R=∞)' : 'eˣ (R=∞)')}</button>
          </div>
        </div>
        <div class="mm-lab-display">
          <div id="lab-ps-formula"></div>
          <div class="mm-peano-note" id="lab-ps-note"></div>
          <div class="mm-geo-stage" id="lab-ps-svg"></div>
        </div>
      </div>
    `;
  }

  if (type === 'jacobian-implicit-lab') {
    return `
      <div class="mm-lab" data-interactive="jacobian-implicit-lab" data-lab="jacobian-implicit-lab">
        ${headerHtml}
        <div class="mm-lab-controls">
          <label class="mm-field">
            ${escapeHtml(isBg ? 'Крива F(x,y)=0:' : 'Curve F(x,y)=0:')}
            <select id="lab-ji-curve">
              <option value="circle">${escapeHtml(isBg ? 'Окръжност x² + y² − 4 = 0' : 'Circle x² + y² − 4 = 0')}</option>
              <option value="ellipse">${escapeHtml(isBg ? 'Елипса x²/5.76 + y²/1.96 − 1 = 0' : 'Ellipse x²/5.76 + y²/1.96 − 1 = 0')}</option>
            </select>
          </label>
          <label class="mm-field">
            ${escapeHtml(isBg ? 'Ъгъл на точката θ:' : 'Point angle θ:')}
            <input type="range" id="lab-ji-ang" min="0" max="355" step="5" value="55" />
            <strong id="lab-ji-ang-val">55°</strong>
          </label>
          <div class="mm-div-presets" role="group" aria-label="${escapeHtml(lblPresets)}">
            <span class="mm-div-presets-label">${escapeHtml(lblPresets)}</span>
            <button type="button" class="mm-preset-btn" data-ji-preset="circle,55">${escapeHtml(isBg ? 'Регулярна (55°)' : 'Regular (55°)')}</button>
            <button type="button" class="mm-preset-btn" data-ji-preset="circle,0">${escapeHtml(isBg ? 'Критична Fᵧ = 0 (0°)' : 'Critical Fᵧ = 0 (0°)')}</button>
            <button type="button" class="mm-preset-btn" data-ji-preset="ellipse,135">${escapeHtml(isBg ? 'Елипса (135°)' : 'Ellipse (135°)')}</button>
          </div>
        </div>
        <div class="mm-lab-display">
          <div id="lab-ji-formula"></div>
          <div class="mm-peano-note" id="lab-ji-note"></div>
          <div class="mm-geo-stage" id="lab-ji-svg"></div>
        </div>
      </div>
    `;
  }

  if (type === 'second-order-ode-lab') {
    return `
      <div class="mm-lab" data-interactive="second-order-ode-lab" data-lab="second-order-ode-lab">
        ${headerHtml}
        <div class="mm-lab-controls">
          <label class="mm-field">
            ${escapeHtml(isBg ? 'Затихване p:' : 'Damping p:')}
            <input type="range" id="lab-ode-p" min="0" max="6" step="0.5" value="1" />
            <strong id="lab-ode-p-val">1.0</strong>
          </label>
          <label class="mm-field">
            ${escapeHtml(isBg ? 'Еластичност q:' : 'Stiffness q:')}
            <input type="range" id="lab-ode-q" min="1" max="9" step="0.5" value="4" />
            <strong id="lab-ode-q-val">4.0</strong>
          </label>
          <div class="mm-div-presets" role="group" aria-label="${escapeHtml(lblPresets)}">
            <span class="mm-div-presets-label">${escapeHtml(lblPresets)}</span>
            <button type="button" class="mm-preset-btn" data-ode-preset="0,4">${escapeHtml(isBg ? 'Хармонично (p=0)' : 'Harmonic (p=0)')}</button>
            <button type="button" class="mm-preset-btn" data-ode-preset="1,4">${escapeHtml(isBg ? 'Затихващо (Δ<0)' : 'Underdamped (Δ<0)')}</button>
            <button type="button" class="mm-preset-btn" data-ode-preset="4,4">${escapeHtml(isBg ? 'Критично (Δ=0)' : 'Critical (Δ=0)')}</button>
            <button type="button" class="mm-preset-btn" data-ode-preset="5,4">${escapeHtml(isBg ? 'Апериодично (Δ>0)' : 'Overdamped (Δ>0)')}</button>
          </div>
        </div>
        <div class="mm-lab-display">
          <div id="lab-ode-formula"></div>
          <div class="mm-peano-note" id="lab-ode-note"></div>
          <div class="mm-geo-stage" id="lab-ode-svg"></div>
        </div>
      </div>
    `;
  }

  if (type === 'poset-hasse-lab') {
    return `
      <div class="mm-lab" data-interactive="poset-hasse-lab" data-lab="poset-hasse-lab">
        ${headerHtml}
        <div class="mm-lab-controls">
          <label class="mm-field">
            ${escapeHtml(isBg ? 'Решетка Dₙ:' : 'Lattice Dₙ:')}
            <select id="lab-hs-n">
              <option value="12">D₁₂ (6 ${escapeHtml(isBg ? 'делителя' : 'divisors')})</option>
              <option value="18">D₁₈ (6 ${escapeHtml(isBg ? 'делителя' : 'divisors')})</option>
              <option value="24">D₂₄ (8 ${escapeHtml(isBg ? 'делителя' : 'divisors')})</option>
              <option value="30">D₃₀ (8 ${escapeHtml(isBg ? 'делителя — 3D куб' : 'divisors — 3D cube')})</option>
              <option value="36">D₃₆ (9 ${escapeHtml(isBg ? 'делителя' : 'divisors')})</option>
            </select>
          </label>
          <label class="mm-field">
            a:
            <select id="lab-hs-a"></select>
          </label>
          <label class="mm-field">
            b:
            <select id="lab-hs-b"></select>
          </label>
          <div class="mm-div-presets" role="group" aria-label="${escapeHtml(lblPresets)}">
            <span class="mm-div-presets-label">${escapeHtml(lblPresets)}</span>
            <button type="button" class="mm-preset-btn" data-hs-preset="12,4,6">D₁₂: (4, 6)</button>
            <button type="button" class="mm-preset-btn" data-hs-preset="18,6,9">D₁₈: (6, 9)</button>
            <button type="button" class="mm-preset-btn" data-hs-preset="30,6,10">D₃₀: (6, 10)</button>
          </div>
        </div>
        <div class="mm-lab-display">
          <div id="lab-hs-formula"></div>
          <div class="mm-peano-note" id="lab-hs-note"></div>
          <div class="mm-geo-stage" id="lab-hs-svg"></div>
        </div>
      </div>
    `;
  }

  return '';
}

export function bindCompleteness14InteractiveLab(type, lang, renderMath, renderLabNote) {
  const isBg = lang !== 'en';

  // 1. Cross & Triple Product Lab
  if (type === 'cross-triple-skew-lab') {
    const angEl = document.getElementById('lab-cts-ang');
    const hEl = document.getElementById('lab-cts-h');
    const angVal = document.getElementById('lab-cts-ang-val');
    const hVal = document.getElementById('lab-cts-h-val');
    const formulaEl = document.getElementById('lab-cts-formula');
    const noteEl = document.getElementById('lab-cts-note');
    const svgEl = document.getElementById('lab-cts-svg');

    const update = () => {
      const res = computeCrossTripleSkewLab(angEl?.value, hEl?.value);
      if (angVal) angVal.textContent = `${res.angleDeg}°`;
      if (hVal) hVal.textContent = res.heightH.toFixed(1);

      if (formulaEl) {
        formulaEl.innerHTML = renderMath(
          String.raw`$$\|\vec{v}_1 \times \vec{v}_2\| = ${res.baseArea.toFixed(2)},\quad V = |[\overrightarrow{P_1P_2},\vec{v}_1,\vec{v}_2]| = ${res.volume.toFixed(2)},\quad d = \frac{V}{\|\vec{v}_1\times\vec{v}_2\|} = ${res.distance.toFixed(2)}$$`
        );
      }
      if (noteEl) {
        const msg = res.intersects
          ? isBg
            ? `При $h = 0$ смесеното произведение е $0$: векторите са компланарни и правите $\\ell_1, \\ell_2$ се пресичат в общата равнина.`
            : `When $h = 0$ the scalar triple product is $0$: the vectors are coplanar and lines $\\ell_1, \\ell_2$ intersect in one plane.`
          : isBg
            ? `Паралелепипедът има основна площ $${res.baseArea.toFixed(2)}$, обем $V = ${res.volume.toFixed(2)}$ (тетраедър $V/6 = ${res.tetVolume.toFixed(2)}$), а кръстосаните прави отстоят точно на $d = ${res.distance.toFixed(2)}$.`
            : `The parallelepiped has base area $${res.baseArea.toFixed(2)}$, volume $V = ${res.volume.toFixed(2)}$ (tetrahedron $V/6 = ${res.tetVolume.toFixed(2)}$), and skew-line distance $d = ${res.distance.toFixed(2)}$.`;
        noteEl.innerHTML = renderLabNote(msg);
      }
      if (svgEl) {
        // Clean isometric 3D projection: x right-down, y right-up, z straight up
        const proj = (x, y, z) => ({
          x: 162 + x * 44 - y * 26,
          y: 140 + x * 10 + y * 13 - z * 20,
        });
        const O = proj(0, 0, 0);
        const V1 = proj(res.v1[0], res.v1[1], 0);
        const V2 = proj(res.v2[0], res.v2[1], 0);
        const V12 = proj(res.v1[0] + res.v2[0], res.v1[1] + res.v2[1], 0);
        const topO = proj(0.5, 0.5, res.heightH);
        const topV1 = proj(0.5 + res.v1[0], 0.5 + res.v1[1], res.heightH);
        const topV2 = proj(0.5 + res.v2[0], 0.5 + res.v2[1], res.heightH);
        const topV12 = proj(0.5 + res.v1[0] + res.v2[0], 0.5 + res.v1[1] + res.v2[1], res.heightH);
        const normTip = proj(0, 0, Math.max(0.9, Math.min(4.6, res.baseArea * 0.72)));
        const footTop = proj(0.5, 0.5, 0);

        svgEl.innerHTML = formatSvgPrimes(`
          <svg class="mm-proof-svg" viewBox="0 0 420 205" xmlns="http://www.w3.org/2000/svg">
            <rect x="0" y="0" width="420" height="205" rx="10" fill="#ffffff" />
            <!-- Base parallelogram -->
            <polygon points="${O.x.toFixed(1)},${O.y.toFixed(1)} ${V1.x.toFixed(1)},${V1.y.toFixed(1)} ${V12.x.toFixed(1)},${V12.y.toFixed(1)} ${V2.x.toFixed(1)},${V2.y.toFixed(1)}" fill="#eaf7f5" stroke="#0d766e" stroke-width="1.6" />
            ${
              !res.intersects
                ? `
                  <!-- Vertical walls -->
                  <line x1="${O.x.toFixed(1)}" y1="${O.y.toFixed(1)}" x2="${topO.x.toFixed(1)}" y2="${topO.y.toFixed(1)}" stroke="#9da2b3" stroke-width="1.2" stroke-dasharray="4 3" />
                  <line x1="${V1.x.toFixed(1)}" y1="${V1.y.toFixed(1)}" x2="${topV1.x.toFixed(1)}" y2="${topV1.y.toFixed(1)}" stroke="#9da2b3" stroke-width="1.2" stroke-dasharray="4 3" />
                  <line x1="${V2.x.toFixed(1)}" y1="${V2.y.toFixed(1)}" x2="${topV2.x.toFixed(1)}" y2="${topV2.y.toFixed(1)}" stroke="#9da2b3" stroke-width="1.2" stroke-dasharray="4 3" />
                  <line x1="${V12.x.toFixed(1)}" y1="${V12.y.toFixed(1)}" x2="${topV12.x.toFixed(1)}" y2="${topV12.y.toFixed(1)}" stroke="#9da2b3" stroke-width="1.2" stroke-dasharray="4 3" />
                  <!-- Top parallelogram -->
                  <polygon points="${topO.x.toFixed(1)},${topO.y.toFixed(1)} ${topV1.x.toFixed(1)},${topV1.y.toFixed(1)} ${topV12.x.toFixed(1)},${topV12.y.toFixed(1)} ${topV2.x.toFixed(1)},${topV2.y.toFixed(1)}" fill="rgba(224,109,56,0.14)" stroke="#e06d38" stroke-width="1.5" />
                  <!-- Perpendicular altitude d -->
                  <line x1="${footTop.x.toFixed(1)}" y1="${footTop.y.toFixed(1)}" x2="${topO.x.toFixed(1)}" y2="${topO.y.toFixed(1)}" stroke="#2563eb" stroke-width="2.4" />
                  <circle cx="${topO.x.toFixed(1)}" cy="${topO.y.toFixed(1)}" r="4" fill="#2563eb" />
                  <text x="${(footTop.x + 8).toFixed(1)}" y="${((footTop.y + topO.y) / 2 + 4).toFixed(1)}" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#2563eb">d = ${res.distance.toFixed(1)}</text>
                `
                : ''
            }
            <!-- Skew line 1 along v1 -->
            <line x1="${(O.x - (V1.x - O.x) * 0.35).toFixed(1)}" y1="${(O.y - (V1.y - O.y) * 0.35).toFixed(1)}" x2="${(V1.x + (V1.x - O.x) * 0.45).toFixed(1)}" y2="${(V1.y + (V1.y - O.y) * 0.45).toFixed(1)}" stroke="#1c1e2a" stroke-width="2.5" />
            <!-- Skew line 2 along v2 on top plane -->
            <line x1="${(topO.x - (topV2.x - topO.x) * 0.35).toFixed(1)}" y1="${(topO.y - (topV2.y - topO.y) * 0.35).toFixed(1)}" x2="${(topV2.x + (topV2.x - topO.x) * 0.45).toFixed(1)}" y2="${(topV2.y + (topV2.y - topO.y) * 0.45).toFixed(1)}" stroke="#e06d38" stroke-width="2.5" />
            <!-- Cross product normal n -->
            <line x1="${O.x.toFixed(1)}" y1="${O.y.toFixed(1)}" x2="${normTip.x.toFixed(1)}" y2="${normTip.y.toFixed(1)}" stroke="#0d766e" stroke-width="2.4" />
            <circle cx="${normTip.x.toFixed(1)}" cy="${normTip.y.toFixed(1)}" r="4" fill="#0d766e" />
            <text x="${(normTip.x - 10).toFixed(1)}" y="${(normTip.y - 8).toFixed(1)}" text-anchor="end" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="#0d766e">n = v₁×v₂</text>
            <text x="${(V1.x + 16).toFixed(1)}" y="${(V1.y + 14).toFixed(1)}" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#1c1e2a">ℓ₁</text>
            <text x="${(topV2.x - 14).toFixed(1)}" y="${(topV2.y - 6).toFixed(1)}" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#c45624">ℓ₂</text>
          </svg>
        `);
      }
    };

    [angEl, hEl].forEach((el) => el?.addEventListener('input', update));
    document.querySelectorAll('[data-cts-preset]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const [a, h] = (btn.getAttribute('data-cts-preset') || '60,2.5').split(',');
        if (angEl) angEl.value = a;
        if (hEl) hEl.value = h;
        update();
      });
    });
    update();
    return;
  }

  // 2. Linear Operator, Kernel, Image & Change of Basis Lab
  if (type === 'linear-operator-lab') {
    const opEl = document.getElementById('lab-lo-op');
    const basisEl = document.getElementById('lab-lo-basis');
    const formulaEl = document.getElementById('lab-lo-formula');
    const noteEl = document.getElementById('lab-lo-note');
    const svgEl = document.getElementById('lab-lo-svg');

    const update = () => {
      const res = computeLinearOperatorLab(opEl?.value, basisEl?.value);
      const [[a, b], [c, d]] = res.A;
      const [[pa, pb], [pc, pd]] = res.Aprime;
      if (formulaEl) {
        formulaEl.innerHTML = renderMath(
          String.raw`$$A = \begin{pmatrix} ${a} & ${b} \\ ${c} & ${d} \end{pmatrix},\quad A' = P^{-1}AP = \begin{pmatrix} ${pa} & ${pb} \\ ${pc} & ${pd} \end{pmatrix},\quad \dim\ker T + \dim\operatorname{im} T = ${res.nullity} + ${res.rank} = 2$$`
        );
      }
      if (noteEl) {
        const msg =
          res.rank === 1
            ? isBg
              ? `$\\det A = 0$: операторът сплесква равнината до 1D права $\\operatorname{im} T$, а ядрото $\\ker T$ е права с размерност $1$ ($1 + 1 = 2$). Инварианти: $\\operatorname{tr} A = \\operatorname{tr} A' = ${res.traceA}$.`
              : `$\\det A = 0$: the operator collapses the plane onto a 1D line $\\operatorname{im} T$, while $\\ker T$ is a 1D line ($1 + 1 = 2$). Invariants: $\\operatorname{tr} A = \\operatorname{tr} A' = ${res.traceA}$.`
            : isBg
              ? `Операторът е обратим ($\\ker T = \\{\\vec{0}\\}$, $\\operatorname{im} T = \\mathbb{R}^2$). Инвариантите се запазват при смяна на базиса: $\\det A = \\det A' = ${res.detA}$, $\\operatorname{tr} A = \\operatorname{tr} A' = ${res.traceA}$.`
              : `The operator is invertible ($\\ker T = \\{\\vec{0}\\}$, $\\operatorname{im} T = \\mathbb{R}^2$). Similarity preserves invariants: $\\det A = \\det A' = ${res.detA}$, $\\operatorname{tr} A = \\operatorname{tr} A' = ${res.traceA}$.`;
        noteEl.innerHTML = renderLabNote(msg);
      }
      if (svgEl) {
        // Left: domain unit square + ker T; Right: image parallelogram + im T
        const toL = (x, y) => ({ x: 96 + x * 28, y: 112 - y * 28 });
        const toR = (x, y) => ({ x: 304 + x * 18, y: 112 - y * 18 });
        const mapA = (x, y) => [a * x + b * y, c * x + d * y];

        const p00 = toR(0, 0);
        const [e1x, e1y] = mapA(1, 0);
        const [e2x, e2y] = mapA(0, 1);
        const [s12x, s12y] = mapA(1, 1);
        const pe1 = toR(e1x, e1y);
        const pe2 = toR(e2x, e2y);
        const p11 = toR(s12x, s12y);

        let kerSvg = '';
        if (res.kerVec) {
          const kLen = Math.hypot(res.kerVec[0], res.kerVec[1]) || 1;
          const kx = (res.kerVec[0] / kLen) * 2.2;
          const ky = (res.kerVec[1] / kLen) * 2.2;
          const k1 = toL(-kx, -ky);
          const k2 = toL(kx, ky);
          kerSvg = `<line x1="${k1.x.toFixed(1)}" y1="${k1.y.toFixed(1)}" x2="${k2.x.toFixed(1)}" y2="${k2.y.toFixed(1)}" stroke="#e06d38" stroke-width="2.4" stroke-dasharray="5 3" />
            <text x="${k2.x.toFixed(1)}" y="${(k2.y - 6).toFixed(1)}" font-family="IBM Plex Mono, monospace" font-size="10.5" font-weight="700" fill="#c45624">ker T</text>`;
        } else {
          kerSvg = `<circle cx="96" cy="112" r="4.5" fill="#e06d38" /><text x="104" y="128" font-family="IBM Plex Mono, monospace" font-size="10" font-weight="700" fill="#c45624">ker={0}</text>`;
        }

        svgEl.innerHTML = formatSvgPrimes(`
          <svg class="mm-proof-svg" viewBox="0 0 420 205" xmlns="http://www.w3.org/2000/svg">
            <rect x="0" y="0" width="420" height="205" rx="10" fill="#ffffff" />
            <rect x="14" y="16" width="166" height="174" rx="10" fill="#f7f8fa" stroke="#e3e6ed" />
            <rect x="218" y="16" width="188" height="174" rx="10" fill="#f7f8fa" stroke="#e3e6ed" />
            <text x="97" y="34" text-anchor="middle" font-family="Manrope, sans-serif" font-size="11.5" font-weight="700" fill="#1c1e2a">${isBg ? 'Входно V = ℝ²' : 'Domain V = ℝ²'}</text>
            <text x="312" y="34" text-anchor="middle" font-family="Manrope, sans-serif" font-size="11.5" font-weight="700" fill="#1c1e2a">${isBg ? 'Образ T(V)' : 'Image T(V)'}</text>
            <line x1="28" y1="112" x2="168" y2="112" stroke="#cfd3df" stroke-width="1.2" />
            <line x1="96" y1="44" x2="96" y2="178" stroke="#cfd3df" stroke-width="1.2" />
            <rect x="96" y="84" width="28" height="28" fill="rgba(13,118,110,0.16)" stroke="#0d766e" stroke-width="1.8" />
            ${kerSvg}

            <line x1="230" y1="112" x2="396" y2="112" stroke="#cfd3df" stroke-width="1.2" />
            <line x1="304" y1="44" x2="304" y2="178" stroke="#cfd3df" stroke-width="1.2" />
            <polygon points="${p00.x.toFixed(1)},${p00.y.toFixed(1)} ${pe1.x.toFixed(1)},${pe1.y.toFixed(1)} ${p11.x.toFixed(1)},${p11.y.toFixed(1)} ${pe2.x.toFixed(1)},${pe2.y.toFixed(1)}" fill="rgba(37,99,235,0.18)" stroke="#2563eb" stroke-width="2" />
            <circle cx="${p00.x.toFixed(1)}" cy="${p00.y.toFixed(1)}" r="3.5" fill="#1c1e2a" />
            <text x="199" y="114" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="13" font-weight="700" fill="#c45624">T →</text>
          </svg>
        `);
      }
    };

    [opEl, basisEl].forEach((el) => el?.addEventListener('change', update));
    document.querySelectorAll('[data-lo-preset]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const [op, bs] = (btn.getAttribute('data-lo-preset') || 'sym,eigen').split(',');
        if (opEl) opEl.value = op;
        if (basisEl) basisEl.value = bs;
        update();
      });
    });
    update();
    return;
  }

  // 3. Power Series & Radius of Convergence Lab
  if (type === 'power-series-radius-lab') {
    const kindEl = document.getElementById('lab-ps-kind');
    const nEl = document.getElementById('lab-ps-n');
    const xEl = document.getElementById('lab-ps-x');
    const nVal = document.getElementById('lab-ps-n-val');
    const xVal = document.getElementById('lab-ps-x-val');
    const formulaEl = document.getElementById('lab-ps-formula');
    const noteEl = document.getElementById('lab-ps-note');
    const svgEl = document.getElementById('lab-ps-svg');

    const update = () => {
      const res = computePowerSeriesRadiusLab(kindEl?.value, nEl?.value, xEl?.value);
      if (nVal) nVal.textContent = String(res.degreeN);
      if (xVal) xVal.textContent = res.testX.toFixed(1);

      const rTex = res.radius === Infinity ? '\\infty' : String(res.radius);
      if (formulaEl) {
        const errPart =
          res.exactVal !== null
            ? String.raw`S_{${res.degreeN}}(${res.testX}) = ${res.partialVal.toFixed(3)},\quad f(${res.testX}) = ${res.exactVal.toFixed(3)},\quad |E_N| = ${res.error.toFixed(3)}`
            : String.raw`S_{${res.degreeN}}(${res.testX}) = ${res.partialVal.toFixed(2)}\quad (\text{${isBg ? 'извън' : 'outside'}}\ |x| < ${rTex})`;
        formulaEl.innerHTML = renderMath(String.raw`$$R = ${rTex},\quad ${errPart}$$`);
      }
      if (noteEl) {
        const msg = res.inside
          ? isBg
            ? `Точката $x = ${res.testX}$ е вътре в интервала на сходимост ($R = ${rTex}$): с нарастване на $N$ частичната сума $S_N(x)$ прилепва равномерно към точната функция.`
            : `Point $x = ${res.testX}$ lies inside the convergence interval ($R = ${rTex}$): raising $N$ pulls $S_N(x)$ uniformly onto the exact curve.`
          : isBg
            ? `Точката $x = ${res.testX}$ е извън радиуса на сходимост $R = ${res.radius}$: членовете не клонят към $0$ и полиномите $S_N(x)$ се разхождат.`
            : `Point $x = ${res.testX}$ lies outside the radius of convergence $R = ${res.radius}$: the terms do not vanish and $S_N(x)$ diverges.`;
        noteEl.innerHTML = renderLabNote(msg);
      }
      if (svgEl) {
        const mapX = (x) => 210 + x * 72;
        const mapY = (y) => 118 - Math.max(-2.6, Math.min(3.8, y)) * 28;
        const exactPts = [];
        const polyPts = [];
        for (let i = 0; i <= 120; i++) {
          const x = -2.4 + (i / 120) * 4.8;
          const ex = res.evalExact(x);
          if (ex !== null && Math.abs(ex) < 4.5) {
            exactPts.push(`${mapX(x).toFixed(1)},${mapY(ex).toFixed(1)}`);
          }
          const py = res.evalPartial(x, res.degreeN);
          if (Number.isFinite(py) && Math.abs(py) < 5) {
            polyPts.push(`${mapX(x).toFixed(1)},${mapY(py).toFixed(1)}`);
          }
        }
        const bandSvg =
          res.radius !== Infinity
            ? `<rect x="${mapX(-res.radius).toFixed(1)}" y="18" width="${(mapX(res.radius) - mapX(-res.radius)).toFixed(1)}" height="168" fill="rgba(13,118,110,0.09)" />
               <line x1="${mapX(-res.radius).toFixed(1)}" y1="18" x2="${mapX(-res.radius).toFixed(1)}" y2="186" stroke="#0d766e" stroke-width="1.5" stroke-dasharray="4 3" />
               <line x1="${mapX(res.radius).toFixed(1)}" y1="18" x2="${mapX(res.radius).toFixed(1)}" y2="186" stroke="#0d766e" stroke-width="1.5" stroke-dasharray="4 3" />
               <text x="${(mapX(-res.radius) + 4).toFixed(1)}" y="31" font-family="IBM Plex Mono, monospace" font-size="10.5" font-weight="700" fill="#0d766e">−R</text>
               <text x="${(mapX(res.radius) - 18).toFixed(1)}" y="31" font-family="IBM Plex Mono, monospace" font-size="10.5" font-weight="700" fill="#0d766e">+R</text>`
            : `<rect x="24" y="18" width="372" height="168" fill="rgba(13,118,110,0.07)" />
               <text x="38" y="32" font-family="IBM Plex Mono, monospace" font-size="10.5" font-weight="700" fill="#0d766e">R = ∞</text>`;

        const px = mapX(res.testX);
        const py = mapY(res.partialVal);
        svgEl.innerHTML = formatSvgPrimes(`
          <svg class="mm-proof-svg" viewBox="0 0 420 205" xmlns="http://www.w3.org/2000/svg">
            <rect x="0" y="0" width="420" height="205" rx="10" fill="#ffffff" />
            ${bandSvg}
            <line x1="24" y1="118" x2="396" y2="118" stroke="#9da2b3" stroke-width="1.2" />
            <line x1="210" y1="18" x2="210" y2="186" stroke="#9da2b3" stroke-width="1.2" />
            ${exactPts.length > 1 ? `<polyline points="${exactPts.join(' ')}" fill="none" stroke="#1c1e2a" stroke-width="2.2" />` : ''}
            ${polyPts.length > 1 ? `<polyline points="${polyPts.join(' ')}" fill="none" stroke="#e06d38" stroke-width="2.2" stroke-dasharray="6 3" />` : ''}
            <circle cx="${px.toFixed(1)}" cy="${py.toFixed(1)}" r="4.8" fill="${res.inside ? '#0d766e' : '#c45624'}" stroke="#ffffff" stroke-width="1.5" />
          </svg>
        `);
      }
    };

    kindEl?.addEventListener('change', update);
    [nEl, xEl].forEach((el) => el?.addEventListener('input', update));
    document.querySelectorAll('[data-ps-preset]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const [k, n, x] = (btn.getAttribute('data-ps-preset') || 'geom,8,0.6').split(',');
        if (kindEl) kindEl.value = k;
        if (nEl) nEl.value = n;
        if (xEl) xEl.value = x;
        update();
      });
    });
    update();
    return;
  }

  // 4. Jacobian & Implicit Function Lab
  if (type === 'jacobian-implicit-lab') {
    const curveEl = document.getElementById('lab-ji-curve');
    const angEl = document.getElementById('lab-ji-ang');
    const angVal = document.getElementById('lab-ji-ang-val');
    const formulaEl = document.getElementById('lab-ji-formula');
    const noteEl = document.getElementById('lab-ji-note');
    const svgEl = document.getElementById('lab-ji-svg');

    const update = () => {
      const res = computeJacobianImplicitLab(curveEl?.value, angEl?.value);
      if (angVal) angVal.textContent = `${res.thetaDeg}°`;
      if (formulaEl) {
        const slopeTex = res.isVertical
          ? String.raw`F_y \approx 0 \implies \text{${isBg ? 'вертикална допирателна' : 'vertical tangent'}}`
          : String.raw`\varphi'(x_0) = -\frac{F_x}{F_y} = ${res.slope.toFixed(2)}`;
        formulaEl.innerHTML = renderMath(
          String.raw`$$(x_0, y_0) = (${res.x0.toFixed(2)},\ ${res.y0.toFixed(2)}),\quad \nabla F = (${res.Fx.toFixed(2)},\ ${res.Fy.toFixed(2)}),\quad ${slopeTex}$$`
        );
      }
      if (noteEl) {
        const msg = res.isVertical
          ? isBg
            ? `В тази точка $F_y = 0$: условието на теоремата за неявната функция не е изпълнено, допирателната е вертикална и кривата се разклонява на горен и долен клон.`
            : `Here $F_y = 0$: the Implicit Function Theorem hypothesis fails, the tangent is vertical, and the curve splits into upper and lower branches.`
          : isBg
            ? `Понеже $F_y = ${res.Fy.toFixed(2)} \\neq 0$, в околност на точката съществува единствена гладка неявна функция $y = \\varphi(x)$, а градиентът $\\nabla F$ е строго перпендикулярен на допирателната.`
            : `Because $F_y = ${res.Fy.toFixed(2)} \\neq 0$, a unique smooth implicit branch $y = \\varphi(x)$ exists locally, with gradient $\\nabla F$ orthogonal to the tangent line.`;
        noteEl.innerHTML = renderLabNote(msg);
      }
      if (svgEl) {
        const cx = 210;
        const cy = 104;
        const sc = 36;
        const px = cx + res.x0 * sc;
        const py = cy - res.y0 * sc;
        const gLen = Math.hypot(res.Fx, res.Fy) || 1;
        const gx = px + (res.Fx / gLen) * 34;
        const gy = py - (res.Fy / gLen) * 34;

        let tanSvg = '';
        if (res.isVertical) {
          tanSvg = `<line x1="${px.toFixed(1)}" y1="${(py - 56).toFixed(1)}" x2="${px.toFixed(1)}" y2="${(py + 56).toFixed(1)}" stroke="#e06d38" stroke-width="2.4" stroke-dasharray="5 3" />`;
        } else {
          const tdx = 1 / Math.hypot(1, res.slope);
          const tdy = res.slope / Math.hypot(1, res.slope);
          tanSvg = `<line x1="${(px - tdx * 56).toFixed(1)}" y1="${(py + tdy * 56).toFixed(1)}" x2="${(px + tdx * 56).toFixed(1)}" y2="${(py - tdy * 56).toFixed(1)}" stroke="#0d766e" stroke-width="2.4" />`;
        }

        svgEl.innerHTML = formatSvgPrimes(`
          <svg class="mm-proof-svg" viewBox="0 0 420 205" xmlns="http://www.w3.org/2000/svg">
            <rect x="0" y="0" width="420" height="205" rx="10" fill="#ffffff" />
            <line x1="40" y1="${cy}" x2="380" y2="${cy}" stroke="#cfd3df" stroke-width="1.2" />
            <line x1="${cx}" y1="16" x2="${cx}" y2="192" stroke="#cfd3df" stroke-width="1.2" />
            <ellipse cx="${cx}" cy="${cy}" rx="${(res.a * sc).toFixed(1)}" ry="${(res.b * sc).toFixed(1)}" fill="#f7f8fa" stroke="#1c1e2a" stroke-width="2.2" />
            ${tanSvg}
            <line x1="${px.toFixed(1)}" y1="${py.toFixed(1)}" x2="${gx.toFixed(1)}" y2="${gy.toFixed(1)}" stroke="#2563eb" stroke-width="2.4" />
            <circle cx="${gx.toFixed(1)}" cy="${gy.toFixed(1)}" r="3.2" fill="#2563eb" />
            <circle cx="${px.toFixed(1)}" cy="${py.toFixed(1)}" r="5" fill="${res.isVertical ? '#e06d38' : '#0d766e'}" stroke="#ffffff" stroke-width="1.6" />
            <text x="${(gx + 6).toFixed(1)}" y="${(gy - 4).toFixed(1)}" font-family="IBM Plex Mono, monospace" font-size="10.5" font-weight="700" fill="#2563eb">∇F</text>
          </svg>
        `);
      }
    };

    curveEl?.addEventListener('change', update);
    angEl?.addEventListener('input', update);
    document.querySelectorAll('[data-ji-preset]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const [c, a] = (btn.getAttribute('data-ji-preset') || 'circle,55').split(',');
        if (curveEl) curveEl.value = c;
        if (angEl) angEl.value = a;
        update();
      });
    });
    update();
    return;
  }

  // 5. Second-Order Linear ODE Lab
  if (type === 'second-order-ode-lab') {
    const pEl = document.getElementById('lab-ode-p');
    const qEl = document.getElementById('lab-ode-q');
    const pVal = document.getElementById('lab-ode-p-val');
    const qVal = document.getElementById('lab-ode-q-val');
    const formulaEl = document.getElementById('lab-ode-formula');
    const noteEl = document.getElementById('lab-ode-note');
    const svgEl = document.getElementById('lab-ode-svg');

    const update = () => {
      const res = computeSecondOrderOdeLab(pEl?.value, qEl?.value);
      if (pVal) pVal.textContent = res.p.toFixed(1);
      if (qVal) qVal.textContent = res.q.toFixed(1);

      const rootTex =
        res.regime === 'underdamped' || res.regime === 'undamped'
          ? String.raw`r_{1,2} = ${res.r1.re.toFixed(2)} \pm ${Math.abs(res.r1.im).toFixed(2)}i`
          : res.regime === 'critical'
            ? String.raw`r_1 = r_2 = ${res.r1.re.toFixed(2)}`
            : String.raw`r_1 = ${res.r1.re.toFixed(2)},\ r_2 = ${res.r2.re.toFixed(2)}`;

      if (formulaEl) {
        formulaEl.innerHTML = renderMath(
          String.raw`$$r^2 + ${res.p.toFixed(1)}r + ${res.q.toFixed(1)} = 0,\quad \Delta = ${res.disc.toFixed(1)},\quad ${rootTex}$$`
        );
      }
      if (noteEl) {
        const labels = {
          undamped: isBg
            ? 'Хармонично трептене ($p = 0$, $\\Delta < 0$): чисто имагинерни корени $\\pm i\\omega$ дават постоянна амплитуда без затихване.'
            : 'Undamped harmonic oscillation ($p = 0$, $\\Delta < 0$): purely imaginary roots $\\pm i\\omega$ give constant amplitude.',
          underdamped: isBg
            ? 'Затихващо трептене ($\\Delta < 0$): комплексно спрегнатите корени с $\\operatorname{Re}(r) < 0$ дават експоненциално затихваща синусоида.'
            : 'Underdamped oscillation ($\\Delta < 0$): complex conjugate roots with $\\operatorname{Re}(r) < 0$ produce a decaying wave.',
          critical: isBg
            ? 'Критично затихване ($\\Delta = 0$): двоен корен $r = -p/2$, даващ най-бързо връщане към равновесието без прескачане.'
            : 'Critical damping ($\\Delta = 0$): repeated root $r = -p/2$ returns fastest to equilibrium without overshoot.',
          overdamped: isBg
            ? 'Апериодично затихване ($\\Delta > 0$): два различни реални отрицателни корена дават плавен експоненциален спад без трептения.'
            : 'Overdamped decay ($\\Delta > 0$): two distinct negative real roots yield smooth exponential decay without oscillation.',
        };
        noteEl.innerHTML = renderLabNote(labels[res.regime]);
      }
      if (svgEl) {
        // Left: complex root plane; Right: y(t) curve
        const rx = (re) => 98 + re * 16;
        const ry = (im) => 112 - im * 18;
        const pts = res.samples
          .map((s) => `${(174 + (s.t / 8) * 224).toFixed(1)},${(112 - Math.max(-1.2, Math.min(1.2, s.y)) * 52).toFixed(1)}`)
          .join(' ');
        const strokeColor =
          res.regime === 'critical' ? '#2563eb' : res.regime === 'overdamped' ? '#0d766e' : '#e06d38';

        svgEl.innerHTML = formatSvgPrimes(`
          <svg class="mm-proof-svg" viewBox="0 0 420 205" xmlns="http://www.w3.org/2000/svg">
            <rect x="0" y="0" width="420" height="205" rx="10" fill="#ffffff" />
            <!-- Complex root plane -->
            <rect x="12" y="16" width="136" height="174" rx="10" fill="#f7f8fa" stroke="#e3e6ed" />
            <text x="80" y="33" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10.5" font-weight="700" fill="#626778">ℂ (r₁, r₂)</text>
            <line x1="22" y1="112" x2="138" y2="112" stroke="#cfd3df" stroke-width="1.2" />
            <line x1="98" y1="44" x2="98" y2="178" stroke="#9da2b3" stroke-width="1.4" stroke-dasharray="3 3" />
            <circle cx="${Math.max(24, Math.min(132, rx(res.r1.re))).toFixed(1)}" cy="${Math.max(48, Math.min(170, ry(res.r1.im))).toFixed(1)}" r="4.8" fill="${strokeColor}" />
            <circle cx="${Math.max(24, Math.min(132, rx(res.r2.re))).toFixed(1)}" cy="${Math.max(48, Math.min(170, ry(res.r2.im))).toFixed(1)}" r="4.8" fill="${strokeColor}" />

            <!-- Solution curve y(t) -->
            <rect x="160" y="16" width="248" height="174" rx="10" fill="#f7f8fa" stroke="#e3e6ed" />
            <text x="284" y="33" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10.5" font-weight="700" fill="#1c1e2a">y(t)  (y(0)=1, y′(0)=0)</text>
            <line x1="174" y1="112" x2="398" y2="112" stroke="#9da2b3" stroke-width="1.2" />
            <line x1="174" y1="46" x2="174" y2="178" stroke="#9da2b3" stroke-width="1.2" />
            <polyline points="${pts}" fill="none" stroke="${strokeColor}" stroke-width="2.5" stroke-linejoin="round" />
          </svg>
        `);
      }
    };

    [pEl, qEl].forEach((el) => el?.addEventListener('input', update));
    document.querySelectorAll('[data-ode-preset]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const [p, q] = (btn.getAttribute('data-ode-preset') || '1,4').split(',');
        if (pEl) pEl.value = p;
        if (qEl) qEl.value = q;
        update();
      });
    });
    update();
    return;
  }

  // 6. Poset & Hasse Diagram Lab
  if (type === 'poset-hasse-lab') {
    const nEl = document.getElementById('lab-hs-n');
    const aEl = document.getElementById('lab-hs-a');
    const bEl = document.getElementById('lab-hs-b');
    const formulaEl = document.getElementById('lab-hs-formula');
    const noteEl = document.getElementById('lab-hs-note');
    const svgEl = document.getElementById('lab-hs-svg');

    const syncDivisorSelects = (n, desiredA, desiredB) => {
      const temp = computePosetHasseLab(n, desiredA, desiredB);
      const buildOpts = (selVal) =>
        temp.divisors.map((d) => `<option value="${d}"${d === selVal ? ' selected' : ''}>${d}</option>`).join('');
      if (aEl) aEl.innerHTML = buildOpts(temp.a);
      if (bEl) bEl.innerHTML = buildOpts(temp.b);
    };

    const update = () => {
      const res = computePosetHasseLab(nEl?.value, aEl?.value, bEl?.value);
      if (formulaEl) {
        formulaEl.innerHTML = renderMath(
          String.raw`$$\inf(${res.a}, ${res.b}) = \gcd(${res.a}, ${res.b}) = ${res.infVal},\qquad \sup(${res.a}, ${res.b}) = \operatorname{lcm}(${res.a}, ${res.b}) = ${res.supVal}$$`
        );
      }
      if (noteEl) {
        const cmpText = res.comparable
          ? isBg
            ? `$${res.a}$ и $${res.b}$ са сравними в $(D_{${res.n}}, \\mid)$.`
            : `$${res.a}$ and $${res.b}$ are comparable in $(D_{${res.n}}, \\mid)$.`
          : isBg
            ? `$${res.a}$ и $${res.b}$ са несравними в $(D_{${res.n}}, \\mid)$, но имат точни граници $\\inf = ${res.infVal}$ и $\\sup = ${res.supVal}$.`
            : `$${res.a}$ and $${res.b}$ are incomparable in $(D_{${res.n}}, \\mid)$, yet still have exact bounds $\\inf = ${res.infVal}$ and $\\sup = ${res.supVal}$.`;
        noteEl.innerHTML = renderLabNote(
          `${cmpText} ${isBg ? `Покриващи ребра: $${res.coverEdges.length}$.` : `Covering edges: $${res.coverEdges.length}$.`}`
        );
      }
      if (svgEl) {
        const pos = new Map();
        const lvMax = Math.max(1, res.maxLevel);
        for (const [lv, arr] of res.levels.entries()) {
          const y = 176 - (lv / lvMax) * 144;
          const count = arr.length;
          arr.forEach((d, idx) => {
            const x = count === 1 ? 210 : 72 + (idx / (count - 1)) * 276;
            pos.set(d, { x, y });
          });
        }
        const edgesSvg = res.coverEdges
          .map(([u, v]) => {
            const pu = pos.get(u);
            const pv = pos.get(v);
            return `<line x1="${pu.x.toFixed(1)}" y1="${pu.y.toFixed(1)}" x2="${pv.x.toFixed(1)}" y2="${pv.y.toFixed(1)}" stroke="#9da2b3" stroke-width="1.8" />`;
          })
          .join('');
        const nodesSvg = res.divisors
          .map((d) => {
            const p = pos.get(d);
            const isAB = d === res.a || d === res.b;
            const isInf = d === res.infVal;
            const isSup = d === res.supVal;
            const fill = isAB ? '#fef3ec' : isInf ? '#eaf7f5' : isSup ? '#eff6ff' : '#ffffff';
            const stroke = isAB ? '#e06d38' : isInf ? '#0d766e' : isSup ? '#2563eb' : '#1c1e2a';
            const textColor = isAB ? '#c45624' : isInf ? '#0d766e' : isSup ? '#2563eb' : '#1c1e2a';
            return `<circle cx="${p.x.toFixed(1)}" cy="${p.y.toFixed(1)}" r="13.5" fill="${fill}" stroke="${stroke}" stroke-width="${isAB || isInf || isSup ? 2.4 : 1.5}" />
              <text x="${p.x.toFixed(1)}" y="${(p.y + 4).toFixed(1)}" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="${textColor}">${d}</text>`;
          })
          .join('');

        svgEl.innerHTML = formatSvgPrimes(`
          <svg class="mm-proof-svg" viewBox="0 0 420 205" xmlns="http://www.w3.org/2000/svg">
            <rect x="0" y="0" width="420" height="205" rx="10" fill="#ffffff" />
            ${edgesSvg}
            ${nodesSvg}
            <text x="16" y="22" font-family="IBM Plex Mono, monospace" font-size="10" font-weight="700" fill="#c45624">● a,b</text>
            <text x="66" y="22" font-family="IBM Plex Mono, monospace" font-size="10" font-weight="700" fill="#0d766e">● inf</text>
            <text x="116" y="22" font-family="IBM Plex Mono, monospace" font-size="10" font-weight="700" fill="#2563eb">● sup</text>
          </svg>
        `);
      }
    };

    nEl?.addEventListener('change', () => {
      syncDivisorSelects(nEl.value, null, null);
      update();
    });
    [aEl, bEl].forEach((el) => el?.addEventListener('change', update));
    document.querySelectorAll('[data-hs-preset]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const [n, a, b] = (btn.getAttribute('data-hs-preset') || '12,4,6').split(',');
        if (nEl) nEl.value = n;
        syncDivisorSelects(n, a, b);
        update();
      });
    });

    syncDivisorSelects(12, 4, 6);
    update();
  }
}
