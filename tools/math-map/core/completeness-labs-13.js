// Pure math helpers and interactive lab renderers/binders for Batch 13
// (6 core FMI 1st-3rd year university lessons: Menelaus & Ceva, Sequences/Bolzano-Weierstrass/Cauchy,
//  Multivariable Extrema & Hessian, Partial Fractions & Arc Length, Wilson & Quadratic Residues, Confidence Intervals & z-Test)
import { formatSvgPrimes } from './format-math.js';

function clampNum(v, lo, hi, def) {
  const n = Number(v);
  return Number.isFinite(n) ? Math.max(lo, Math.min(hi, n)) : def;
}

// 1. Menelaus & Ceva Lab
export function computeMenelausCevaLab(modeIn, r1In, r2In) {
  const mode = modeIn === 'menelaus' ? 'menelaus' : 'ceva';
  const r1 = Math.round(clampNum(r1In, 0.25, 4, mode === 'ceva' ? 0.67 : 0.5) * 100) / 100;
  let r2 = Math.round(clampNum(r2In, 0.25, 4, mode === 'ceva' ? 0.75 : 3) * 100) / 100;
  // In Menelaus mode, D is exterior to BC so BD/DC != 1 (r2 = 1 sends D to infinity)
  if (mode === 'menelaus' && Math.abs(r2 - 1) < 0.15) {
    r2 = r2 >= 1 ? 1.2 : 0.8;
  }
  const r3 = Math.round((1 / (r1 * r2)) * 1000) / 1000;
  const product = Math.round(r1 * r2 * r3 * 10000) / 10000;

  const lerpPt = (P, Q, t) => ({ x: P.x + (Q.x - P.x) * t, y: P.y + (Q.y - P.y) * t });

  let A;
  let B;
  let C;
  let D;
  let E;
  let F;
  let O = null;

  if (mode === 'ceva') {
    A = { x: 86, y: 178 };
    B = { x: 286, y: 178 };
    C = { x: 162, y: 38 };
    const tF = r1 / (1 + r1); // AF/FB = r1
    const tD = r2 / (1 + r2); // BD/DC = r2
    const tE = r3 / (1 + r3); // CE/EA = r3
    F = lerpPt(A, B, tF);
    D = lerpPt(B, C, tD);
    E = lerpPt(C, A, tE);
    const denom = (A.x - D.x) * (B.y - E.y) - (A.y - D.y) * (B.x - E.x);
    if (Math.abs(denom) > 1e-6) {
      const px = ((A.x * D.y - A.y * D.x) * (B.x - E.x) - (A.x - D.x) * (B.x * E.y - B.y * E.x)) / denom;
      const py = ((A.x * D.y - A.y * D.x) * (B.y - E.y) - (A.y - D.y) * (B.x * E.y - B.y * E.x)) / denom;
      O = { x: px, y: py };
    }
  } else {
    // Menelaus: place BC horizontally so its extension is strictly horizontal and F, E, D are 100% collinear.
    // Put B left-of-center if D is beyond C (r2 > 1), or shift BC right if D is beyond B (r2 < 1).
    const baseB = r2 > 1 ? { x: 64, y: 172 } : { x: 196, y: 172 };
    const baseC = r2 > 1 ? { x: 204, y: 172 } : { x: 336, y: 172 };
    const baseA = r2 > 1 ? { x: 124, y: 40 } : { x: 266, y: 40 };

    const tF = r1 / (1 + r1); // AF/FB = r1 -> F on AB
    const tE = r3 / (1 + r3); // CE/EA = r3 -> E on CA
    const rawF = lerpPt(baseA, baseB, tF);
    const rawE = lerpPt(baseC, baseA, tE);
    // Exact collinear intersection of line FE with horizontal line y = 172 (line BC)
    const rawDx = rawF.x + ((172 - rawF.y) * (rawE.x - rawF.x)) / (rawE.y - rawF.y);
    const rawD = { x: rawDx, y: 172 };

    // Uniformly fit all 6 points into [32, 388] x [28, 178] preserving exact collinearity & ratios!
    const allPts = [baseA, baseB, baseC, rawD, rawE, rawF];
    const minX = Math.min(...allPts.map((p) => p.x));
    const maxX = Math.max(...allPts.map((p) => p.x));
    const spanX = Math.max(1, maxX - minX);
    const scale = spanX > 356 ? 356 / spanX : 1;
    const midX = (minX + maxX) / 2;
    const tx = (p) => ({
      x: 210 + (p.x - midX) * scale,
      y: 172 - (172 - p.y) * scale,
    });
    A = tx(baseA);
    B = tx(baseB);
    C = tx(baseC);
    D = tx(rawD);
    E = tx(rawE);
    F = tx(rawF);
  }

  return { mode, r1, r2, r3, product, A, B, C, D, E, F, O };
}

// 2. Sequences, Bolzano-Weierstrass & Cauchy Criterion Lab
export function computeSequenceCauchyLab(kindIn, epsIn) {
  const allowed = ['monotone', 'oscillating', 'harmonic'];
  const kind = allowed.includes(kindIn) ? kindIn : 'monotone';
  const eps = Math.round(clampNum(epsIn, 0.05, 0.5, 0.2) * 100) / 100;

  const terms = [];
  let hSum = 0;
  for (let n = 1; n <= 24; n++) {
    let val = 0;
    if (kind === 'monotone') {
      val = (2 * n - 1) / (n + 3);
    } else if (kind === 'oscillating') {
      val = (n % 2 === 0 ? 1 : -1) * (n / (n + 1));
    } else {
      hSum += 1 / n;
      val = hSum;
    }
    terms.push({ n, val });
  }

  const converges = kind === 'monotone';
  const isCauchy = kind === 'monotone';
  const isBounded = kind !== 'harmonic';
  const limit = kind === 'monotone' ? 2 : null;
  const subLimits = kind === 'monotone' ? [2] : kind === 'oscillating' ? [-1, 1] : [];

  let thresholdN = null;
  if (kind === 'monotone') {
    // |a_n - 2| = 7/(n+3) < eps  =>  n > 7/eps - 3
    thresholdN = Math.max(1, Math.floor(7 / eps - 3) + 1);
  }
  const cauchyGap = Math.round(Math.abs(terms[23].val - terms[11].val) * 1000) / 1000;

  return { kind, eps, terms, converges, isCauchy, isBounded, limit, subLimits, thresholdN, cauchyGap };
}

// 3. Multivariable Extrema & Hessian Lab
export function computeHessianLab(aIn, bIn, cIn) {
  const A = Math.round(clampNum(aIn, -6, 6, 4) * 2) / 2;
  const B = Math.round(clampNum(bIn, -6, 6, 1) * 2) / 2;
  const C = Math.round(clampNum(cIn, -6, 6, 3) * 2) / 2;
  const det = Math.round((A * C - B * B) * 100) / 100;
  const trace = Math.round((A + C) * 100) / 100;
  const disc = Math.sqrt(Math.max(0, (A - C) * (A - C) + 4 * B * B));
  const lam1 = Math.round(((trace + disc) / 2) * 100) / 100;
  const lam2 = Math.round(((trace - disc) / 2) * 100) / 100;

  let kind = 'degenerate';
  if (det > 1e-9) {
    kind = A > 0 ? 'min' : 'max';
  } else if (det < -1e-9) {
    kind = 'saddle';
  }
  const angleRad = 0.5 * Math.atan2(2 * B, A - C);
  return { A, B, C, det, trace, lam1, lam2, kind, angleRad };
}

// 4. Partial Fractions & Arc Length Lab
export function computeArcLengthLab(curveIn, nIn) {
  const allowed = ['semicubic', 'parabola', 'sine'];
  const curve = allowed.includes(curveIn) ? curveIn : 'semicubic';
  const n = Math.max(2, Math.min(24, Math.round(clampNum(nIn, 2, 24, 6))));

  let a = 0;
  let b = 3;
  let fn = (x) => (2 / 3) * Math.pow(x, 1.5);
  let exactLength = 14 / 3;

  if (curve === 'parabola') {
    a = 0;
    b = 1.5;
    fn = (x) => x * x;
    // exact integral of sqrt(1 + 4x^2) from 0 to b: [ (2x*sqrt(1+4x^2) + asinh(2x))/4 ]
    const u = 2 * b;
    exactLength = (u * Math.sqrt(1 + u * u) + Math.asinh(u)) / 4;
  } else if (curve === 'sine') {
    a = 0;
    b = Math.PI;
    fn = (x) => Math.sin(x);
    // High-accuracy Simpson rule for int_0^pi sqrt(1 + cos^2(x)) dx
    const m = 400;
    const h = (b - a) / m;
    let sum = 0;
    for (let i = 0; i <= m; i++) {
      const x = a + i * h;
      const g = Math.sqrt(1 + Math.cos(x) * Math.cos(x));
      sum += (i === 0 || i === m ? 1 : i % 2 === 1 ? 4 : 2) * g;
    }
    exactLength = (sum * h) / 3;
  }

  const dx = (b - a) / n;
  const points = [];
  let polyLength = 0;
  for (let i = 0; i <= n; i++) {
    const x = a + i * dx;
    const y = fn(x);
    points.push({ x, y });
    if (i > 0) {
      polyLength += Math.hypot(x - points[i - 1].x, y - points[i - 1].y);
    }
  }
  const error = Math.abs(exactLength - polyLength);
  const coveragePct = (polyLength / exactLength) * 100;
  return {
    curve,
    n,
    a,
    b,
    points,
    polyLength: Math.round(polyLength * 10000) / 10000,
    exactLength: Math.round(exactLength * 10000) / 10000,
    error: Math.round(error * 10000) / 10000,
    coveragePct: Math.round(coveragePct * 100) / 100,
  };
}

// 5. Wilson's Theorem & Quadratic Residues Lab
function modPow(base, exp, mod) {
  let res = 1;
  let b = ((base % mod) + mod) % mod;
  let e = exp;
  while (e > 0) {
    if (e & 1) res = (res * b) % mod;
    b = (b * b) % mod;
    e >>= 1;
  }
  return res;
}

export function computeQuadraticResidueLab(pIn, aIn) {
  const primes = [5, 7, 11, 13, 17, 19];
  const rawP = Math.round(clampNum(pIn, 5, 19, 11));
  const p = primes.reduce((best, cur) => (Math.abs(cur - rawP) < Math.abs(best - rawP) ? cur : best), 11);
  const a = Math.max(1, Math.min(p - 1, Math.round(clampNum(aIn, 1, p - 1, 3))));

  const qrSet = new Set();
  const roots = [];
  for (let x = 1; x < p; x++) {
    const sq = (x * x) % p;
    qrSet.add(sq);
    if (sq === a) roots.push(x);
  }
  const residues = Array.from(qrSet).sort((u, v) => u - v);
  const nonResidues = [];
  for (let r = 1; r < p; r++) {
    if (!qrSet.has(r)) nonResidues.push(r);
  }

  const eulerPower = modPow(a, (p - 1) / 2, p);
  const legendre = eulerPower === 1 ? 1 : -1;

  const wilsonPairs = [];
  const used = new Set([1, p - 1]);
  for (let k = 2; k <= p - 2; k++) {
    if (used.has(k)) continue;
    const inv = modPow(k, p - 2, p);
    used.add(k);
    used.add(inv);
    wilsonPairs.push([k, inv]);
  }
  let factMod = 1;
  for (let k = 2; k < p; k++) factMod = (factMod * k) % p;

  return {
    p,
    a,
    residues,
    nonResidues,
    roots,
    eulerPower,
    legendre,
    wilsonPairs,
    wilsonFactMod: factMod,
    negOneLegendre: p % 4 === 1 ? 1 : -1,
  };
}

// 6. Confidence Interval & Hypothesis Testing Lab
function normalCdf(z) {
  // Abramowitz & Stegun 7.1.26 approximation (accuracy < 1.5e-7)
  const sign = z < 0 ? -1 : 1;
  const x = Math.abs(z) / Math.SQRT2;
  const t = 1 / (1 + 0.3275911 * x);
  const y =
    1 -
    (((((1.061405429 * t - 1.453152027) * t + 1.421413741) * t - 0.284496736) * t + 0.254829592) *
      t) *
      Math.exp(-x * x);
  return 0.5 * (1 + sign * y);
}

export function computeConfidenceTestLab(xBarIn, mu0In, sigmaIn, nIn, confPctIn) {
  const xBar = Math.round(clampNum(xBarIn, 30, 70, 52) * 10) / 10;
  const mu0 = Math.round(clampNum(mu0In, 30, 70, 50) * 10) / 10;
  const sigma = Math.round(clampNum(sigmaIn, 2, 24, 10) * 10) / 10;
  const n = Math.max(9, Math.min(400, Math.round(clampNum(nIn, 9, 400, 100))));
  const confPct = Number(confPctIn) === 90 ? 90 : Number(confPctIn) === 99 ? 99 : 95;
  const zCrit = confPct === 90 ? 1.645 : confPct === 99 ? 2.576 : 1.96;
  const alpha = confPct === 90 ? 0.1 : confPct === 99 ? 0.01 : 0.05;

  const se = sigma / Math.sqrt(n);
  const margin = zCrit * se;
  const ciLow = xBar - margin;
  const ciHigh = xBar + margin;
  const zScore = (xBar - mu0) / se;
  const pValue = Math.max(0, Math.min(1, 2 * (1 - normalCdf(Math.abs(zScore)))));
  const rejectNull = Math.abs(zScore) > zCrit;
  const mu0Inside = mu0 >= ciLow && mu0 <= ciHigh;

  return {
    xBar,
    mu0,
    sigma,
    n,
    confPct,
    alpha,
    zCrit,
    se: Math.round(se * 1000) / 1000,
    margin: Math.round(margin * 1000) / 1000,
    ciLow: Math.round(ciLow * 100) / 100,
    ciHigh: Math.round(ciHigh * 100) / 100,
    zScore: Math.round(zScore * 1000) / 1000,
    pValue: Math.round(pValue * 10000) / 10000,
    rejectNull,
    mu0Inside,
  };
}

export function renderCompleteness13InteractiveMarkup(type, headerHtml, lang, ui, escapeHtml) {
  const isBg = lang !== 'en';
  const lblPresets = isBg ? 'Примери:' : 'Presets:';

  if (type === 'menelaus-ceva-lab') {
    return `
      <div class="mm-lab" data-interactive="menelaus-ceva-lab" data-lab="menelaus-ceva-lab">
        ${headerHtml}
        <div class="mm-lab-controls">
          <label class="mm-field">
            ${escapeHtml(isBg ? 'Теорема:' : 'Theorem:')}
            <select id="lab-mc-mode">
              <option value="ceva">${escapeHtml(isBg ? 'Чева (конкурентни чевиани)' : 'Ceva (concurrent cevians)')}</option>
              <option value="menelaus">${escapeHtml(isBg ? 'Менелай (колинеарни точки)' : 'Menelaus (collinear points)')}</option>
            </select>
          </label>
          <label class="mm-field">
            AF / FB
            <input type="range" id="lab-mc-r1" min="0.4" max="3" step="0.1" value="0.7" />
            <strong id="lab-mc-r1-val">0.70</strong>
          </label>
          <label class="mm-field">
            BD / DC
            <input type="range" id="lab-mc-r2" min="0.4" max="3" step="0.1" value="0.8" />
            <strong id="lab-mc-r2-val">0.80</strong>
          </label>
          <div class="mm-div-presets" role="group" aria-label="${escapeHtml(lblPresets)}">
            <span class="mm-div-presets-label">${escapeHtml(lblPresets)}</span>
            <button type="button" class="mm-preset-btn" data-mc-preset="ceva,1,1">${escapeHtml(isBg ? 'Медиани (1:1)' : 'Medians (1:1)')}</button>
            <button type="button" class="mm-preset-btn" data-mc-preset="ceva,0.67,0.75">${escapeHtml(isBg ? 'Чева: 2:3 и 3:4' : 'Ceva: 2:3 & 3:4')}</button>
            <button type="button" class="mm-preset-btn" data-mc-preset="menelaus,0.5,3">${escapeHtml(isBg ? 'Менелай: 1:2 и 3:1' : 'Menelaus: 1:2 & 3:1')}</button>
          </div>
        </div>
        <div class="mm-lab-display">
          <div id="lab-mc-formula"></div>
          <div class="mm-peano-note" id="lab-mc-note"></div>
          <div class="mm-geo-stage" id="lab-mc-svg"></div>
        </div>
      </div>
    `;
  }

  if (type === 'sequences-cauchy-lab') {
    return `
      <div class="mm-lab" data-interactive="sequences-cauchy-lab" data-lab="sequences-cauchy-lab">
        ${headerHtml}
        <div class="mm-lab-controls">
          <label class="mm-field">
            ${escapeHtml(isBg ? 'Редица:' : 'Sequence:')}
            <select id="lab-seq-kind">
              <option value="monotone">aₙ = (2n − 1) / (n + 3)</option>
              <option value="oscillating">aₙ = (−1)ⁿ · n / (n + 1)</option>
              <option value="harmonic">Hₙ = 1 + 1/2 + … + 1/n</option>
            </select>
          </label>
          <label class="mm-field">
            ${escapeHtml(isBg ? 'Точност ε:' : 'Tolerance ε:')}
            <input type="range" id="lab-seq-eps" min="0.1" max="0.5" step="0.05" value="0.25" />
            <strong id="lab-seq-eps-val">0.25</strong>
          </label>
          <div class="mm-div-presets" role="group" aria-label="${escapeHtml(lblPresets)}">
            <span class="mm-div-presets-label">${escapeHtml(lblPresets)}</span>
            <button type="button" class="mm-preset-btn" data-seq-preset="monotone,0.35">${escapeHtml(isBg ? 'Монотонна (ε=0.35)' : 'Monotone (ε=0.35)')}</button>
            <button type="button" class="mm-preset-btn" data-seq-preset="oscillating,0.2">${escapeHtml(isBg ? 'Болцано-Вайерщрас (±1)' : 'Bolzano-Weierstrass (±1)')}</button>
            <button type="button" class="mm-preset-btn" data-seq-preset="harmonic,0.25">${escapeHtml(isBg ? 'Хармонична (не е Коши)' : 'Harmonic (not Cauchy)')}</button>
          </div>
        </div>
        <div class="mm-lab-display">
          <div id="lab-seq-formula"></div>
          <div class="mm-peano-note" id="lab-seq-note"></div>
          <div class="mm-geo-stage" id="lab-seq-svg"></div>
        </div>
      </div>
    `;
  }

  if (type === 'hessian-extrema-lab') {
    return `
      <div class="mm-lab" data-interactive="hessian-extrema-lab" data-lab="hessian-extrema-lab">
        ${headerHtml}
        <div class="mm-lab-controls">
          <label class="mm-field">
            A = fₓₓ
            <input type="range" id="lab-hes-a" min="-5" max="5" step="1" value="4" />
            <strong id="lab-hes-a-val">4</strong>
          </label>
          <label class="mm-field">
            B = fₓᵧ
            <input type="range" id="lab-hes-b" min="-5" max="5" step="1" value="1" />
            <strong id="lab-hes-b-val">1</strong>
          </label>
          <label class="mm-field">
            C = fᵧᵧ
            <input type="range" id="lab-hes-c" min="-5" max="5" step="1" value="3" />
            <strong id="lab-hes-c-val">3</strong>
          </label>
          <div class="mm-div-presets" role="group" aria-label="${escapeHtml(lblPresets)}">
            <span class="mm-div-presets-label">${escapeHtml(lblPresets)}</span>
            <button type="button" class="mm-preset-btn" data-hes-preset="4,1,3">${escapeHtml(isBg ? 'Минимум (Δ>0, A>0)' : 'Minimum (Δ>0, A>0)')}</button>
            <button type="button" class="mm-preset-btn" data-hes-preset="-3,1,-4">${escapeHtml(isBg ? 'Максимум (Δ>0, A<0)' : 'Maximum (Δ>0, A<0)')}</button>
            <button type="button" class="mm-preset-btn" data-hes-preset="2,3,1">${escapeHtml(isBg ? 'Седло (Δ<0)' : 'Saddle (Δ<0)')}</button>
            <button type="button" class="mm-preset-btn" data-hes-preset="2,2,2">${escapeHtml(isBg ? 'Изроден (Δ=0)' : 'Degenerate (Δ=0)')}</button>
          </div>
        </div>
        <div class="mm-lab-display">
          <div id="lab-hes-formula"></div>
          <div class="mm-peano-note" id="lab-hes-note"></div>
          <div class="mm-geo-stage" id="lab-hes-svg"></div>
        </div>
      </div>
    `;
  }

  if (type === 'rational-arc-lab') {
    return `
      <div class="mm-lab" data-interactive="rational-arc-lab" data-lab="rational-arc-lab">
        ${headerHtml}
        <div class="mm-lab-controls">
          <label class="mm-field">
            ${escapeHtml(isBg ? 'Крива:' : 'Curve:')}
            <select id="lab-arc-curve">
              <option value="semicubic">y = (2/3) x^(3/2),  [0, 3]</option>
              <option value="parabola">y = x²,  [0, 1.5]</option>
              <option value="sine">y = sin(x),  [0, π]</option>
            </select>
          </label>
          <label class="mm-field">
            ${escapeHtml(isBg ? 'Брой хорди n:' : 'Chords n:')}
            <input type="range" id="lab-arc-n" min="2" max="20" step="1" value="5" />
            <strong id="lab-arc-n-val">5</strong>
          </label>
          <div class="mm-div-presets" role="group" aria-label="${escapeHtml(lblPresets)}">
            <span class="mm-div-presets-label">${escapeHtml(lblPresets)}</span>
            <button type="button" class="mm-preset-btn" data-arc-preset="semicubic,3">${escapeHtml(isBg ? 'Полукубична (n=3)' : 'Semicubic (n=3)')}</button>
            <button type="button" class="mm-preset-btn" data-arc-preset="semicubic,16">${escapeHtml(isBg ? 'Полукубична (n=16)' : 'Semicubic (n=16)')}</button>
            <button type="button" class="mm-preset-btn" data-arc-preset="sine,12">${escapeHtml(isBg ? 'Синусоида (n=12)' : 'Sine arch (n=12)')}</button>
          </div>
        </div>
        <div class="mm-lab-display">
          <div id="lab-arc-formula"></div>
          <div class="mm-peano-note" id="lab-arc-note"></div>
          <div class="mm-geo-stage" id="lab-arc-svg"></div>
        </div>
      </div>
    `;
  }

  if (type === 'quadratic-residue-lab') {
    return `
      <div class="mm-lab" data-interactive="quadratic-residue-lab" data-lab="quadratic-residue-lab">
        ${headerHtml}
        <div class="mm-lab-controls">
          <label class="mm-field">
            ${escapeHtml(isBg ? 'Просто число p:' : 'Prime p:')}
            <select id="lab-qr-p">
              <option value="5">p = 5</option>
              <option value="7">p = 7</option>
              <option value="11" selected>p = 11</option>
              <option value="13">p = 13</option>
              <option value="17">p = 17</option>
            </select>
          </label>
          <label class="mm-field">
            ${escapeHtml(isBg ? 'Остатък a:' : 'Residue a:')}
            <input type="range" id="lab-qr-a" min="1" max="10" step="1" value="3" />
            <strong id="lab-qr-a-val">3</strong>
          </label>
          <div class="mm-div-presets" role="group" aria-label="${escapeHtml(lblPresets)}">
            <span class="mm-div-presets-label">${escapeHtml(lblPresets)}</span>
            <button type="button" class="mm-preset-btn" data-qr-preset="11,3">a = 3 (mod 11)</button>
            <button type="button" class="mm-preset-btn" data-qr-preset="11,2">a = 2 (mod 11)</button>
            <button type="button" class="mm-preset-btn" data-qr-preset="13,12">−1 ≡ 12 (mod 13)</button>
            <button type="button" class="mm-preset-btn" data-qr-preset="7,6">−1 ≡ 6 (mod 7)</button>
          </div>
        </div>
        <div class="mm-lab-display">
          <div id="lab-qr-formula"></div>
          <div class="mm-peano-note" id="lab-qr-note"></div>
          <div class="mm-geo-stage" id="lab-qr-svg"></div>
        </div>
      </div>
    `;
  }

  if (type === 'confidence-hypothesis-lab') {
    return `
      <div class="mm-lab" data-interactive="confidence-hypothesis-lab" data-lab="confidence-hypothesis-lab">
        ${headerHtml}
        <div class="mm-lab-controls">
          <label class="mm-field">
            ${escapeHtml(isBg ? 'Средно x̄:' : 'Mean x̄:')}
            <input type="range" id="lab-ci-xbar" min="44" max="56" step="0.5" value="52" />
            <strong id="lab-ci-xbar-val">52.0</strong>
          </label>
          <label class="mm-field">
            ${escapeHtml(isBg ? 'Извадка n:' : 'Sample n:')}
            <input type="range" id="lab-ci-n" min="25" max="225" step="25" value="100" />
            <strong id="lab-ci-n-val">100</strong>
          </label>
          <label class="mm-field">
            ${escapeHtml(isBg ? 'Доверие:' : 'Confidence:')}
            <select id="lab-ci-conf">
              <option value="90">90% (z = 1.645)</option>
              <option value="95" selected>95% (z = 1.960)</option>
              <option value="99">99% (z = 2.576)</option>
            </select>
          </label>
          <div class="mm-div-presets" role="group" aria-label="${escapeHtml(lblPresets)}">
            <span class="mm-div-presets-label">${escapeHtml(lblPresets)}</span>
            <button type="button" class="mm-preset-btn" data-ci-preset="52,100,95">${escapeHtml(isBg ? 'Отхвърля H₀ (x̄=52, n=100)' : 'Reject H₀ (x̄=52, n=100)')}</button>
            <button type="button" class="mm-preset-btn" data-ci-preset="51.5,100,95">${escapeHtml(isBg ? 'Не отхвърля H₀ (x̄=51.5)' : 'Keep H₀ (x̄=51.5)')}</button>
            <button type="button" class="mm-preset-btn" data-ci-preset="52,25,95">${escapeHtml(isBg ? 'Малка извадка (n=25)' : 'Small sample (n=25)')}</button>
          </div>
        </div>
        <div class="mm-lab-display">
          <div id="lab-ci-formula"></div>
          <div class="mm-peano-note" id="lab-ci-note"></div>
          <div class="mm-geo-stage" id="lab-ci-svg"></div>
        </div>
      </div>
    `;
  }

  return null;
}

export function bindCompleteness13InteractiveLab(type, lang, renderMath, renderLabNote) {
  const isBg = lang !== 'en';

  // 1. Menelaus & Ceva Lab
  if (type === 'menelaus-ceva-lab') {
    const modeEl = document.getElementById('lab-mc-mode');
    const r1El = document.getElementById('lab-mc-r1');
    const r2El = document.getElementById('lab-mc-r2');
    const r1Val = document.getElementById('lab-mc-r1-val');
    const r2Val = document.getElementById('lab-mc-r2-val');
    const svgEl = document.getElementById('lab-mc-svg');
    const formulaEl = document.getElementById('lab-mc-formula');
    const noteEl = document.getElementById('lab-mc-note');

    const update = () => {
      const res = computeMenelausCevaLab(modeEl?.value, r1El?.value, r2El?.value);
      if (r1Val) r1Val.textContent = res.r1.toFixed(2);
      if (r2Val) r2Val.textContent = res.r2.toFixed(2);

      const { A, B, C, D, E, F, O } = res;

      let overlay = '';
      if (res.mode === 'ceva') {
        overlay = `
          <line x1="${A.x.toFixed(1)}" y1="${A.y.toFixed(1)}" x2="${D.x.toFixed(1)}" y2="${D.y.toFixed(1)}" stroke="#e06d38" stroke-width="2" />
          <line x1="${B.x.toFixed(1)}" y1="${B.y.toFixed(1)}" x2="${E.x.toFixed(1)}" y2="${E.y.toFixed(1)}" stroke="#2563eb" stroke-width="2" />
          <line x1="${C.x.toFixed(1)}" y1="${C.y.toFixed(1)}" x2="${F.x.toFixed(1)}" y2="${F.y.toFixed(1)}" stroke="#0d766e" stroke-width="2" />
          ${O ? `<circle cx="${O.x.toFixed(1)}" cy="${O.y.toFixed(1)}" r="5.5" fill="#e06d38" stroke="#ffffff" stroke-width="1.8" /><text x="${(O.x + 10).toFixed(1)}" y="${(O.y - 6).toFixed(1)}" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#c45624">O</text>` : ''}
        `;
      } else {
        // One exact straight transversal through F, E, D + dashed extension along line BC
        const extAnchor = D.x > C.x ? C : B;
        const ptsSorted = [F, E, D].sort((p, q) => p.x - q.x);
        const P0 = ptsSorted[0];
        const P2 = ptsSorted[2];
        const dx = P2.x - P0.x;
        const dy = P2.y - P0.y;
        const len = Math.hypot(dx, dy) || 1;
        const ux = (dx / len) * 14;
        const uy = (dy / len) * 14;
        overlay = `
          <line x1="${extAnchor.x.toFixed(1)}" y1="${extAnchor.y.toFixed(1)}" x2="${D.x.toFixed(1)}" y2="${D.y.toFixed(1)}" stroke="#9aa0b2" stroke-width="1.8" stroke-dasharray="5 4" />
          <line x1="${(P0.x - ux).toFixed(1)}" y1="${(P0.y - uy).toFixed(1)}" x2="${(P2.x + ux).toFixed(1)}" y2="${(P2.y + uy).toFixed(1)}" stroke="#e06d38" stroke-width="2.5" />
        `;
      }

      const labelA = res.mode === 'ceva'
        ? `<text x="${(A.x - 14).toFixed(1)}" y="${(A.y + 14).toFixed(1)}" font-family="Manrope, sans-serif" font-size="13" font-weight="800" fill="#1c1e2a">A</text>`
        : `<text x="${A.x.toFixed(1)}" y="${(A.y - 10).toFixed(1)}" text-anchor="middle" font-family="Manrope, sans-serif" font-size="13" font-weight="800" fill="#1c1e2a">A</text>`;
      const labelB = res.mode === 'ceva'
        ? `<text x="${(B.x + 8).toFixed(1)}" y="${(B.y + 14).toFixed(1)}" font-family="Manrope, sans-serif" font-size="13" font-weight="800" fill="#1c1e2a">B</text>`
        : `<text x="${(B.x - 12).toFixed(1)}" y="${(B.y + 16).toFixed(1)}" text-anchor="middle" font-family="Manrope, sans-serif" font-size="13" font-weight="800" fill="#1c1e2a">B</text>`;
      const labelC = res.mode === 'ceva'
        ? `<text x="${C.x.toFixed(1)}" y="${(C.y - 10).toFixed(1)}" text-anchor="middle" font-family="Manrope, sans-serif" font-size="13" font-weight="800" fill="#1c1e2a">C</text>`
        : `<text x="${C.x.toFixed(1)}" y="${(C.y + 18).toFixed(1)}" text-anchor="middle" font-family="Manrope, sans-serif" font-size="13" font-weight="800" fill="#1c1e2a">C</text>`;
      const labelF = res.mode === 'ceva'
        ? `<text x="${F.x.toFixed(1)}" y="${(F.y + 16).toFixed(1)}" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#0d766e">F</text>`
        : `<text x="${(F.x - 13).toFixed(1)}" y="${(F.y - 4).toFixed(1)}" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#0d766e">F</text>`;
      const labelE = res.mode === 'ceva'
        ? `<text x="${(E.x - 12).toFixed(1)}" y="${(E.y - 4).toFixed(1)}" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#2563eb">E</text>`
        : `<text x="${(E.x + 9).toFixed(1)}" y="${(E.y - 6).toFixed(1)}" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#2563eb">E</text>`;
      const labelD = res.mode === 'ceva'
        ? `<text x="${(D.x + 8).toFixed(1)}" y="${(D.y - 6).toFixed(1)}" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#c45624">D</text>`
        : `<text x="${D.x.toFixed(1)}" y="${(D.y + 18).toFixed(1)}" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#c45624">D</text>`;

      if (svgEl) {
        svgEl.innerHTML = formatSvgPrimes(`
          <svg class="mm-proof-svg" viewBox="0 0 420 208" xmlns="http://www.w3.org/2000/svg">
            <rect x="0" y="0" width="420" height="208" rx="10" fill="#ffffff" />
            <polygon points="${A.x.toFixed(1)},${A.y.toFixed(1)} ${B.x.toFixed(1)},${B.y.toFixed(1)} ${C.x.toFixed(1)},${C.y.toFixed(1)}" fill="#f7f8fa" stroke="#1c1e2a" stroke-width="2.2" stroke-linejoin="round" />
            ${overlay}
            <circle cx="${F.x.toFixed(1)}" cy="${F.y.toFixed(1)}" r="4.5" fill="#0d766e" />
            <circle cx="${E.x.toFixed(1)}" cy="${E.y.toFixed(1)}" r="4.5" fill="#2563eb" />
            <circle cx="${D.x.toFixed(1)}" cy="${D.y.toFixed(1)}" r="4.5" fill="#e06d38" />
            ${labelA}${labelB}${labelC}${labelF}${labelE}${labelD}
          </svg>
        `);
      }

      if (formulaEl) {
        formulaEl.innerHTML = renderMath(
          `$$\\frac{AF}{FB}\\cdot\\frac{BD}{DC}\\cdot\\frac{CE}{EA} = ${res.r1.toFixed(2)} \\cdot ${res.r2.toFixed(2)} \\cdot ${res.r3.toFixed(2)} = 1$$`
        );
      }
      if (noteEl) {
        const msgBg =
          res.mode === 'ceva'
            ? `Зададените $AF/FB = ${res.r1.toFixed(2)}$ и $BD/DC = ${res.r2.toFixed(2)}$ фиксират точно $CE/EA = ${res.r3.toFixed(2)}$, за да се пресекат трите чевиани в една точка $O$.`
            : `За колинеарност на трансверзалата през $F$, $E$ и външната точка $D$ произведението на трите циклични отношения остава точно $1$ при $CE/EA = ${res.r3.toFixed(2)}$.`;
        const msgEn =
          res.mode === 'ceva'
            ? `Setting $AF/FB = ${res.r1.toFixed(2)}$ and $BD/DC = ${res.r2.toFixed(2)}$ locks $CE/EA = ${res.r3.toFixed(2)}$ so all three cevians concur at $O$.`
            : `For collinearity of $F$, $E$, and exterior point $D$, the cyclic ratio product locks at $1$ with $CE/EA = ${res.r3.toFixed(2)}$.`;
        noteEl.innerHTML = renderLabNote(isBg ? msgBg : msgEn);
      }
    };

    [modeEl, r1El, r2El].forEach((el) => el?.addEventListener('input', update));
    modeEl?.addEventListener('change', update);
    document.querySelectorAll('[data-mc-preset]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const [m, a, b] = (btn.getAttribute('data-mc-preset') || '').split(',');
        if (modeEl) modeEl.value = m;
        if (r1El) r1El.value = a;
        if (r2El) r2El.value = b;
        update();
      });
    });
    update();
    return null;
  }

  // 2. Sequences, Bolzano-Weierstrass & Cauchy Lab
  if (type === 'sequences-cauchy-lab') {
    const kindEl = document.getElementById('lab-seq-kind');
    const epsEl = document.getElementById('lab-seq-eps');
    const epsVal = document.getElementById('lab-seq-eps-val');
    const svgEl = document.getElementById('lab-seq-svg');
    const formulaEl = document.getElementById('lab-seq-formula');
    const noteEl = document.getElementById('lab-seq-note');

    const update = () => {
      const res = computeSequenceCauchyLab(kindEl?.value, epsEl?.value);
      if (epsVal) epsVal.textContent = res.eps.toFixed(2);

      const yMin = res.kind === 'oscillating' ? -1.4 : 0;
      const yMax = res.kind === 'harmonic' ? 4.2 : res.kind === 'oscillating' ? 1.4 : 2.6;
      const toX = (n) => 44 + ((n - 1) / 23) * 354;
      const toY = (v) => 186 - ((v - yMin) / (yMax - yMin)) * 156;

      let bands = '';
      if (res.kind === 'monotone') {
        const yTop = toY(2 + res.eps);
        const yBot = toY(2 - res.eps);
        bands = `
          <rect x="40" y="${yTop.toFixed(1)}" width="364" height="${(yBot - yTop).toFixed(1)}" fill="#fef3ec" />
          <line x1="40" y1="${toY(2).toFixed(1)}" x2="404" y2="${toY(2).toFixed(1)}" stroke="#e06d38" stroke-width="1.8" stroke-dasharray="5 4" />
          <text x="46" y="${(toY(2) - 6).toFixed(1)}" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="#c45624">L = 2</text>
        `;
      } else if (res.kind === 'oscillating') {
        bands = `
          <line x1="40" y1="${toY(1).toFixed(1)}" x2="404" y2="${toY(1).toFixed(1)}" stroke="#0d766e" stroke-width="1.5" stroke-dasharray="4 4" />
          <line x1="40" y1="${toY(-1).toFixed(1)}" x2="404" y2="${toY(-1).toFixed(1)}" stroke="#2563eb" stroke-width="1.5" stroke-dasharray="4 4" />
          <text x="46" y="${(toY(1) - 5).toFixed(1)}" font-family="IBM Plex Mono, monospace" font-size="10.5" font-weight="700" fill="#0d766e">+1 (n=2k)</text>
          <text x="46" y="${(toY(-1) + 14).toFixed(1)}" font-family="IBM Plex Mono, monospace" font-size="10.5" font-weight="700" fill="#2563eb">−1 (n=2k−1)</text>
        `;
      }

      const dots = res.terms
        .map((pt) => {
          const cx = toX(pt.n).toFixed(1);
          const cy = toY(pt.val).toFixed(1);
          let col = '#1c1e2a';
          if (res.kind === 'monotone' && res.thresholdN && pt.n >= res.thresholdN) col = '#e06d38';
          if (res.kind === 'oscillating') col = pt.n % 2 === 0 ? '#0d766e' : '#2563eb';
          if (res.kind === 'harmonic') col = '#c45624';
          return `<circle cx="${cx}" cy="${cy}" r="3.8" fill="${col}" />`;
        })
        .join('');

      if (svgEl) {
        svgEl.innerHTML = formatSvgPrimes(`
          <svg class="mm-proof-svg" viewBox="0 0 420 210" xmlns="http://www.w3.org/2000/svg">
            <rect x="0" y="0" width="420" height="210" rx="10" fill="#ffffff" />
            ${bands}
            <line x1="40" y1="186" x2="406" y2="186" stroke="#626778" stroke-width="1.4" />
            <line x1="40" y1="22" x2="40" y2="186" stroke="#626778" stroke-width="1.4" />
            ${dots}
            <text x="396" y="201" text-anchor="end" font-family="IBM Plex Mono, monospace" font-size="10.5" fill="#626778">n = 1 … 24</text>
          </svg>
        `);
      }

      if (formulaEl) {
        const latex =
          res.kind === 'monotone'
            ? `$$|a_n - 2| = \\frac{7}{n + 3} < ${res.eps.toFixed(2)} \\iff n \\ge N = ${res.thresholdN}$$`
            : res.kind === 'oscillating'
              ? `$$a_{2k} \\to +1, \\quad a_{2k-1} \\to -1, \\quad |a_{24} - a_{12}| = ${res.cauchyGap.toFixed(3)}$$`
              : `$$H_{24} - H_{12} = ${res.cauchyGap.toFixed(3)} \\ge \\frac{1}{2} \\implies \\text{diverges}$$`;
        formulaEl.innerHTML = renderMath(latex);
      }

      if (noteEl) {
        const msgBg =
          res.kind === 'monotone'
            ? `Редицата е монотонно растяща и ограничена отгоре от $2$. За $\\varepsilon = ${res.eps.toFixed(2)}$ всички членове с $n \\ge ${res.thresholdN}$ попадат в коридора $(2-\\varepsilon, 2+\\varepsilon)$ и тя е редица на Коши.`
            : res.kind === 'oscillating'
              ? `Ограничената редица не е сходяща, но по Болцано-Вайерщрас притежава две сходящи подредици към $+1$ (зелени) и $-1$ (сини).`
              : `Хармоничната редица нарушава критерия на Коши: блокът $H_{24} - H_{12} = ${res.cauchyGap.toFixed(3)} > 0.5$, затова расте неограничено.`;
        const msgEn =
          res.kind === 'monotone'
            ? `Monotone increasing and bounded above by $2$: for $\\varepsilon = ${res.eps.toFixed(2)}$, every term from $N = ${res.thresholdN}$ onward stays inside the $\\varepsilon$-band (Cauchy).`
            : res.kind === 'oscillating'
              ? `Bounded yet divergent: Bolzano-Weierstrass still guarantees convergent subsequences tending to $+1$ (teal) and $-1$ (blue).`
              : `The harmonic sums fail Cauchy’s criterion: block $H_{24} - H_{12} = ${res.cauchyGap.toFixed(3)} > 0.5$, forcing divergence to $+\\infty$.`;
        noteEl.innerHTML = renderLabNote(isBg ? msgBg : msgEn);
      }
    };

    [kindEl, epsEl].forEach((el) => el?.addEventListener('input', update));
    kindEl?.addEventListener('change', update);
    document.querySelectorAll('[data-seq-preset]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const [k, e] = (btn.getAttribute('data-seq-preset') || '').split(',');
        if (kindEl) kindEl.value = k;
        if (epsEl) epsEl.value = e;
        update();
      });
    });
    update();
    return null;
  }

  // 3. Hessian Extrema Lab
  if (type === 'hessian-extrema-lab') {
    const aEl = document.getElementById('lab-hes-a');
    const bEl = document.getElementById('lab-hes-b');
    const cEl = document.getElementById('lab-hes-c');
    const aVal = document.getElementById('lab-hes-a-val');
    const bVal = document.getElementById('lab-hes-b-val');
    const cVal = document.getElementById('lab-hes-c-val');
    const svgEl = document.getElementById('lab-hes-svg');
    const formulaEl = document.getElementById('lab-hes-formula');
    const noteEl = document.getElementById('lab-hes-note');

    const update = () => {
      const res = computeHessianLab(aEl?.value, bEl?.value, cEl?.value);
      if (aVal) aVal.textContent = String(res.A);
      if (bVal) bVal.textContent = String(res.B);
      if (cVal) cVal.textContent = String(res.C);

      const cx = 134;
      const cy = 108;
      const deg = (res.angleRad * 180) / Math.PI;
      let contours = '';
      if (res.kind === 'min' || res.kind === 'max') {
        const stroke = res.kind === 'min' ? '#0d766e' : '#2563eb';
        const l1 = Math.max(0.5, Math.abs(res.lam1));
        const l2 = Math.max(0.5, Math.abs(res.lam2));
        for (const level of [1, 2.4, 4.2]) {
          const rx = Math.min(82, 26 * Math.sqrt(level / l1));
          const ry = Math.min(72, 26 * Math.sqrt(level / l2));
          contours += `<ellipse cx="${cx}" cy="${cy}" rx="${rx.toFixed(1)}" ry="${ry.toFixed(1)}" transform="rotate(${deg.toFixed(1)} ${cx} ${cy})" fill="none" stroke="${stroke}" stroke-width="1.8" />`;
        }
      } else if (res.kind === 'saddle') {
        contours = `
          <g transform="rotate(${deg.toFixed(1)} ${cx} ${cy})">
            <line x1="${cx - 72}" y1="${cy - 54}" x2="${cx + 72}" y2="${cy + 54}" stroke="#9aa0b2" stroke-width="1.3" stroke-dasharray="4 3" />
            <line x1="${cx - 72}" y1="${cy + 54}" x2="${cx + 72}" y2="${cy - 54}" stroke="#9aa0b2" stroke-width="1.3" stroke-dasharray="4 3" />
            <path d="M ${cx - 66} ${cy - 42} Q ${cx - 16} ${cy} ${cx - 66} ${cy + 42}" fill="none" stroke="#e06d38" stroke-width="2" />
            <path d="M ${cx + 66} ${cy - 42} Q ${cx + 16} ${cy} ${cx + 66} ${cy + 42}" fill="none" stroke="#e06d38" stroke-width="2" />
            <path d="M ${cx - 42} ${cy - 58} Q ${cx} ${cy - 14} ${cx + 42} ${cy - 58}" fill="none" stroke="#2563eb" stroke-width="2" />
            <path d="M ${cx - 42} ${cy + 58} Q ${cx} ${cy + 14} ${cx + 42} ${cy + 58}" fill="none" stroke="#2563eb" stroke-width="2" />
          </g>
        `;
      } else {
        contours = `
          <g transform="rotate(${deg.toFixed(1)} ${cx} ${cy})">
            <line x1="${cx - 76}" y1="${cy - 30}" x2="${cx + 76}" y2="${cy - 30}" stroke="#626778" stroke-width="1.8" />
            <line x1="${cx - 76}" y1="${cy}" x2="${cx + 76}" y2="${cy}" stroke="#e06d38" stroke-width="2" stroke-dasharray="5 3" />
            <line x1="${cx - 76}" y1="${cy + 30}" x2="${cx + 76}" y2="${cy + 30}" stroke="#626778" stroke-width="1.8" />
          </g>
        `;
      }

      const kindLabel =
        res.kind === 'min'
          ? isBg ? 'Локален минимум' : 'Local minimum'
          : res.kind === 'max'
            ? isBg ? 'Локален максимум' : 'Local maximum'
            : res.kind === 'saddle'
              ? isBg ? 'Седлова точка' : 'Saddle point'
              : isBg ? 'Неопределен (Δ = 0)' : 'Inconclusive (Δ = 0)';
      const badgeFill = res.kind === 'min' ? '#0d766e' : res.kind === 'max' ? '#2563eb' : res.kind === 'saddle' ? '#c45624' : '#4f566b';

      if (svgEl) {
        svgEl.innerHTML = formatSvgPrimes(`
          <svg class="mm-proof-svg" viewBox="0 0 420 210" xmlns="http://www.w3.org/2000/svg">
            <rect x="0" y="0" width="420" height="210" rx="10" fill="#ffffff" />
            <rect x="20" y="18" width="228" height="176" rx="10" fill="#f7f8fa" stroke="#e3e6ed" />
            <line x1="36" y1="${cy}" x2="232" y2="${cy}" stroke="#cfd3df" stroke-width="1.2" />
            <line x1="${cx}" y1="28" x2="${cx}" y2="184" stroke="#cfd3df" stroke-width="1.2" />
            ${contours}
            <circle cx="${cx}" cy="${cy}" r="4.5" fill="#1c1e2a" />
            <rect x="262" y="28" width="142" height="154" rx="10" fill="#1c1e2a" />
            <text x="333" y="58" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12.5" font-weight="700" fill="#ffffff">Δ = ${res.det}</text>
            <text x="333" y="84" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" fill="#cfd3df">λ₁ = ${res.lam1.toFixed(1)}</text>
            <text x="333" y="106" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" fill="#cfd3df">λ₂ = ${res.lam2.toFixed(1)}</text>
            <rect x="274" y="128" width="118" height="36" rx="8" fill="${badgeFill}" />
            <text x="333" y="151" text-anchor="middle" font-family="Manrope, sans-serif" font-size="11.5" font-weight="700" fill="#ffffff">${kindLabel}</text>
          </svg>
        `);
      }

      if (formulaEl) {
        formulaEl.innerHTML = renderMath(
          `$$H_f = \\begin{pmatrix} ${res.A} & ${res.B} \\\\ ${res.B} & ${res.C} \\end{pmatrix}, \\qquad \\Delta = (${res.A})(${res.C}) - (${res.B})^2 = ${res.det}$$`
        );
      }
      if (noteEl) {
        const msgBg =
          res.kind === 'min'
            ? `Тъй като $\\Delta = ${res.det} > 0$ и $A = ${res.A} > 0$, линиите на ниво са затворени елипси и точката е **строг локален минимум**.`
            : res.kind === 'max'
              ? `Тъй като $\\Delta = ${res.det} > 0$ и $A = ${res.A} < 0$, повърхнината образува купол и точката е **строг локален максимум**.`
              : res.kind === 'saddle'
                ? `Тъй като $\\Delta = ${res.det} < 0$, собствените стойности $\\lambda_1 = ${res.lam1}$ и $\\lambda_2 = ${res.lam2}$ имат противоположни знаци: **седлова точка**.`
                : `При $\\Delta = 0$ едната главна кривина е $0$, затова вторият диференциал не е достатъчен за класификация.`;
        const msgEn =
          res.kind === 'min'
            ? `Since $\\Delta = ${res.det} > 0$ and $A = ${res.A} > 0$, level curves form nested ellipses around a **strict local minimum**.`
            : res.kind === 'max'
              ? `Since $\\Delta = ${res.det} > 0$ and $A = ${res.A} < 0$, the surface forms a dome around a **strict local maximum**.`
              : res.kind === 'saddle'
                ? `Since $\\Delta = ${res.det} < 0$, eigenvalues $\\lambda_1 = ${res.lam1}$ and $\\lambda_2 = ${res.lam2}$ have opposite signs: **saddle point**.`
                : `At $\\Delta = 0$, one principal curvature vanishes and higher-order terms are required.`;
        noteEl.innerHTML = renderLabNote(isBg ? msgBg : msgEn);
      }
    };

    [aEl, bEl, cEl].forEach((el) => el?.addEventListener('input', update));
    document.querySelectorAll('[data-hes-preset]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const [a, b, c] = (btn.getAttribute('data-hes-preset') || '').split(',');
        if (aEl) aEl.value = a;
        if (bEl) bEl.value = b;
        if (cEl) cEl.value = c;
        update();
      });
    });
    update();
    return null;
  }

  // 4. Arc Length Lab
  if (type === 'rational-arc-lab') {
    const curveEl = document.getElementById('lab-arc-curve');
    const nEl = document.getElementById('lab-arc-n');
    const nVal = document.getElementById('lab-arc-n-val');
    const svgEl = document.getElementById('lab-arc-svg');
    const formulaEl = document.getElementById('lab-arc-formula');
    const noteEl = document.getElementById('lab-arc-note');

    const update = () => {
      const res = computeArcLengthLab(curveEl?.value, nEl?.value);
      if (nVal) nVal.textContent = String(res.n);

      const yMax = res.curve === 'semicubic' ? 3.8 : res.curve === 'parabola' ? 2.4 : 1.2;
      const toX = (x) => 42 + ((x - res.a) / (res.b - res.a)) * 348;
      const toY = (y) => 182 - (y / yMax) * 148;

      // Dense smooth curve
      const dense = computeArcLengthLab(res.curve, 24);
      const smoothPts = dense.points.map((p) => `${toX(p.x).toFixed(1)},${toY(p.y).toFixed(1)}`).join(' ');
      const chordPts = res.points.map((p) => `${toX(p.x).toFixed(1)},${toY(p.y).toFixed(1)}`).join(' ');
      const chordDots = res.points
        .map((p) => `<circle cx="${toX(p.x).toFixed(1)}" cy="${toY(p.y).toFixed(1)}" r="3.4" fill="#e06d38" />`)
        .join('');

      if (svgEl) {
        svgEl.innerHTML = formatSvgPrimes(`
          <svg class="mm-proof-svg" viewBox="0 0 420 206" xmlns="http://www.w3.org/2000/svg">
            <rect x="0" y="0" width="420" height="206" rx="10" fill="#ffffff" />
            <line x1="36" y1="182" x2="398" y2="182" stroke="#626778" stroke-width="1.4" />
            <line x1="42" y1="24" x2="42" y2="186" stroke="#626778" stroke-width="1.4" />
            <polyline points="${smoothPts}" fill="none" stroke="#9aa0b2" stroke-width="2" stroke-dasharray="4 3" />
            <polyline points="${chordPts}" fill="none" stroke="#e06d38" stroke-width="2.6" />
            ${chordDots}
            <rect x="242" y="24" width="154" height="58" rx="9" fill="#1c1e2a" />
            <text x="319" y="47" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" fill="#cfd3df">Lₙ = ${res.polyLength.toFixed(4)}</text>
            <text x="319" y="69" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#86e3d3">L  = ${res.exactLength.toFixed(4)}</text>
          </svg>
        `);
      }

      if (formulaEl) {
        formulaEl.innerHTML = renderMath(
          `$$L_{${res.n}} = ${res.polyLength.toFixed(4)} \\le L = ${res.exactLength.toFixed(4)} \\quad (\\text{${res.coveragePct.toFixed(2)}\\%})$$`
        );
      }
      if (noteEl) {
        const msgBg = `Начупената линия от $${res.n}$ хорди улавя $${res.coveragePct.toFixed(2)}\\%$ от точната дължина на дъгата (разлика $${res.error.toFixed(4)}$). Всяка хорда е питагорова хипотенуза $\\sqrt{\\Delta x^2 + \\Delta y^2}$.`;
        const msgEn = `The $${res.n}$-chord polygon captures $${res.coveragePct.toFixed(2)}\\%$ of the exact arc length (gap $${res.error.toFixed(4)}$). Each chord is a Pythagorean hypotenuse $\\sqrt{\\Delta x^2 + \\Delta y^2}$.`;
        noteEl.innerHTML = renderLabNote(isBg ? msgBg : msgEn);
      }
    };

    [curveEl, nEl].forEach((el) => el?.addEventListener('input', update));
    curveEl?.addEventListener('change', update);
    document.querySelectorAll('[data-arc-preset]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const [c, n] = (btn.getAttribute('data-arc-preset') || '').split(',');
        if (curveEl) curveEl.value = c;
        if (nEl) nEl.value = n;
        update();
      });
    });
    update();
    return null;
  }

  // 5. Quadratic Residues & Wilson Lab
  if (type === 'quadratic-residue-lab') {
    const pEl = document.getElementById('lab-qr-p');
    const aEl = document.getElementById('lab-qr-a');
    const aVal = document.getElementById('lab-qr-a-val');
    const svgEl = document.getElementById('lab-qr-svg');
    const formulaEl = document.getElementById('lab-qr-formula');
    const noteEl = document.getElementById('lab-qr-note');

    const update = () => {
      const pNow = Number(pEl?.value || 11);
      if (aEl) {
        aEl.max = String(pNow - 1);
        if (Number(aEl.value) >= pNow) aEl.value = String(pNow - 1);
      }
      const res = computeQuadraticResidueLab(pNow, aEl?.value);
      if (aVal) aVal.textContent = String(res.a);

      const cols = Math.min(8, res.p - 1);
      const cellW = 42;
      const cellH = 34;
      const startX = 24;
      const startY = 34;
      const cells = [];
      for (let r = 1; r < res.p; r++) {
        const idx = r - 1;
        const col = idx % cols;
        const row = Math.floor(idx / cols);
        const x = startX + col * (cellW + 6);
        const y = startY + row * (cellH + 8);
        const isQR = res.residues.includes(r);
        const isSel = r === res.a;
        const fill = isSel ? '#1c1e2a' : isQR ? '#eaf7f5' : '#fef3ec';
        const stroke = isSel ? '#e06d38' : isQR ? '#0d766e' : '#e06d38';
        const txtCol = isSel ? '#ffffff' : isQR ? '#0d766e' : '#c45624';
        cells.push(`
          <rect x="${x}" y="${y}" width="${cellW}" height="${cellH}" rx="7" fill="${fill}" stroke="${stroke}" stroke-width="${isSel ? 2.4 : 1.4}" />
          <text x="${x + cellW / 2}" y="${y + 22}" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="13" font-weight="700" fill="${txtCol}">${r}</text>
        `);
      }

      const pairsText = res.wilsonPairs.map(([u, v]) => `${u}·${v}`).join(', ');
      if (svgEl) {
        svgEl.innerHTML = formatSvgPrimes(`
          <svg class="mm-proof-svg" viewBox="0 0 420 198" xmlns="http://www.w3.org/2000/svg">
            <rect x="0" y="0" width="420" height="198" rx="10" fill="#ffffff" />
            <text x="24" y="22" font-family="Manrope, sans-serif" font-size="11.5" font-weight="700" fill="#0d766e">${isBg ? `Квадратични остатъци (${res.residues.length})` : `Quadratic residues (${res.residues.length})`}</text>
            <text x="396" y="22" text-anchor="end" font-family="Manrope, sans-serif" font-size="11.5" font-weight="700" fill="#c45624">${isBg ? `Неостатъци (${res.nonResidues.length})` : `Non-residues (${res.nonResidues.length})`}</text>
            ${cells.join('')}
            <rect x="20" y="138" width="380" height="44" rx="9" fill="#f7f8fa" stroke="#e3e6ed" />
            <text x="210" y="157" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="#1c1e2a">${isBg ? 'Уилсън двойки ≡ 1:' : 'Wilson pairs ≡ 1:'} ${pairsText || '—'}</text>
            <text x="210" y="174" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11" fill="#c45624">(${res.p} − 1)! ≡ ${res.wilsonFactMod} ≡ −1 (mod ${res.p})</text>
          </svg>
        `);
      }

      if (formulaEl) {
        const legSign = res.legendre === 1 ? '+1' : '-1';
        formulaEl.innerHTML = renderMath(
          `$$\\left(\\frac{${res.a}}{${res.p}}\\right) \\equiv ${res.a}^{${(res.p - 1) / 2}} \\equiv ${legSign} \\pmod{${res.p}}$$`
        );
      }
      if (noteEl) {
        const msgBg =
          res.legendre === 1
            ? `$a = ${res.a}$ е **квадратичен остатък** по модул $${res.p}$: сравнението $x^2 \\equiv ${res.a} \\pmod{${res.p}}$ има две решения $x \\in \\{${res.roots.join(', ')}\\}$.`
            : `$a = ${res.a}$ е **квадратичен неостатък** по модул $${res.p}$: няма цяло число $x$ с $x^2 \\equiv ${res.a} \\pmod{${res.p}}$.`;
        const msgEn =
          res.legendre === 1
            ? `$a = ${res.a}$ is a **quadratic residue** mod $${res.p}$: $x^2 \\equiv ${res.a} \\pmod{${res.p}}$ has two roots $x \\in \\{${res.roots.join(', ')}\\}$.`
            : `$a = ${res.a}$ is a **quadratic non-residue** mod $${res.p}$: no integer $x$ satisfies $x^2 \\equiv ${res.a} \\pmod{${res.p}}$.`;
        noteEl.innerHTML = renderLabNote(isBg ? msgBg : msgEn);
      }
    };

    [pEl, aEl].forEach((el) => el?.addEventListener('input', update));
    pEl?.addEventListener('change', update);
    document.querySelectorAll('[data-qr-preset]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const [p, a] = (btn.getAttribute('data-qr-preset') || '').split(',');
        if (pEl) pEl.value = p;
        if (aEl) {
          aEl.max = String(Number(p) - 1);
          aEl.value = a;
        }
        update();
      });
    });
    update();
    return null;
  }

  // 6. Confidence Interval & z-Test Lab
  if (type === 'confidence-hypothesis-lab') {
    const xBarEl = document.getElementById('lab-ci-xbar');
    const nEl = document.getElementById('lab-ci-n');
    const confEl = document.getElementById('lab-ci-conf');
    const xBarVal = document.getElementById('lab-ci-xbar-val');
    const nVal = document.getElementById('lab-ci-n-val');
    const svgEl = document.getElementById('lab-ci-svg');
    const formulaEl = document.getElementById('lab-ci-formula');
    const noteEl = document.getElementById('lab-ci-note');

    const update = () => {
      const res = computeConfidenceTestLab(xBarEl?.value, 50, 10, nEl?.value, confEl?.value);
      if (xBarVal) xBarVal.textContent = res.xBar.toFixed(1);
      if (nVal) nVal.textContent = String(res.n);

      const toX = (z) => 210 + (Math.max(-3.6, Math.min(3.6, z)) / 3.6) * 176;
      const toY = (dens) => 136 - dens * 240;
      const curvePts = [];
      for (let i = 0; i <= 72; i++) {
        const z = -3.6 + (7.2 * i) / 72;
        const d = Math.exp(-0.5 * z * z) / Math.sqrt(2 * Math.PI);
        curvePts.push(`${toX(z).toFixed(1)},${toY(d).toFixed(1)}`);
      }
      const xCritL = toX(-res.zCrit);
      const xCritR = toX(res.zCrit);
      const xObs = toX(res.zScore);

      // CI bar below on axis 42..58
      const ciToX = (v) => 36 + ((Math.max(42, Math.min(58, v)) - 42) / 16) * 348;
      const barCol = res.rejectNull ? '#e06d38' : '#0d766e';

      if (svgEl) {
        svgEl.innerHTML = formatSvgPrimes(`
          <svg class="mm-proof-svg" viewBox="0 0 420 212" xmlns="http://www.w3.org/2000/svg">
            <rect x="0" y="0" width="420" height="212" rx="10" fill="#ffffff" />
            <rect x="34" y="24" width="${(xCritL - 34).toFixed(1)}" height="112" fill="#fef3ec" />
            <rect x="${xCritR.toFixed(1)}" y="24" width="${(386 - xCritR).toFixed(1)}" height="112" fill="#fef3ec" />
            <polyline points="${curvePts.join(' ')}" fill="none" stroke="#1c1e2a" stroke-width="2.2" />
            <line x1="34" y1="136" x2="386" y2="136" stroke="#626778" stroke-width="1.4" />
            <line x1="${xCritL.toFixed(1)}" y1="36" x2="${xCritL.toFixed(1)}" y2="136" stroke="#e06d38" stroke-width="1.6" stroke-dasharray="4 3" />
            <line x1="${xCritR.toFixed(1)}" y1="36" x2="${xCritR.toFixed(1)}" y2="136" stroke="#e06d38" stroke-width="1.6" stroke-dasharray="4 3" />
            <line x1="${xObs.toFixed(1)}" y1="26" x2="${xObs.toFixed(1)}" y2="136" stroke="${barCol}" stroke-width="2.6" />
            <circle cx="${xObs.toFixed(1)}" cy="136" r="4.5" fill="${barCol}" />
            <text x="${xObs.toFixed(1)}" y="20" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="${barCol}">z = ${res.zScore.toFixed(2)}</text>

            <!-- CI duality bar -->
            <line x1="36" y1="176" x2="384" y2="176" stroke="#cfd3df" stroke-width="1.5" />
            <line x1="${ciToX(res.ciLow).toFixed(1)}" y1="176" x2="${ciToX(res.ciHigh).toFixed(1)}" y2="176" stroke="${barCol}" stroke-width="6" stroke-linecap="round" />
            <circle cx="${ciToX(res.xBar).toFixed(1)}" cy="176" r="4.5" fill="#1c1e2a" />
            <line x1="${ciToX(50).toFixed(1)}" y1="162" x2="${ciToX(50).toFixed(1)}" y2="192" stroke="#2563eb" stroke-width="2" />
            <text x="${ciToX(50).toFixed(1)}" y="204" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10.5" font-weight="700" fill="#2563eb">μ₀ = 50</text>
            <text x="36" y="164" font-family="IBM Plex Mono, monospace" font-size="10.5" font-weight="700" fill="${barCol}">CI: [${res.ciLow.toFixed(2)}, ${res.ciHigh.toFixed(2)}]</text>
          </svg>
        `);
      }

      if (formulaEl) {
        formulaEl.innerHTML = renderMath(
          `$$I_{${res.confPct}\\%} = [${res.ciLow.toFixed(2)},\, ${res.ciHigh.toFixed(2)}], \\qquad z = ${res.zScore.toFixed(2)}, \\qquad p = ${res.pValue.toFixed(4)}$$`
        );
      }
      if (noteEl) {
        const msgBg = res.rejectNull
          ? `Понеже $|z| = ${Math.abs(res.zScore).toFixed(2)} > ${res.zCrit}$ ($p = ${res.pValue.toFixed(4)} < ${res.alpha}$) и $\\mu_0 = 50 \\notin I$, **отхвърляме $H_0: \\mu = 50$**.`
          : `Понеже $|z| = ${Math.abs(res.zScore).toFixed(2)} \\le ${res.zCrit}$ ($p = ${res.pValue.toFixed(4)} \\ge ${res.alpha}$) и $\\mu_0 = 50 \\in I$, **нямаме основание да отхвърлим $H_0$**.`;
        const msgEn = res.rejectNull
          ? `Because $|z| = ${Math.abs(res.zScore).toFixed(2)} > ${res.zCrit}$ ($p = ${res.pValue.toFixed(4)} < ${res.alpha}$) and $\\mu_0 = 50 \\notin I$, we **reject $H_0: \\mu = 50$**.`
          : `Because $|z| = ${Math.abs(res.zScore).toFixed(2)} \\le ${res.zCrit}$ ($p = ${res.pValue.toFixed(4)} \\ge ${res.alpha}$) and $\\mu_0 = 50 \\in I$, we **fail to reject $H_0$**.`;
        noteEl.innerHTML = renderLabNote(isBg ? msgBg : msgEn);
      }
    };

    [xBarEl, nEl, confEl].forEach((el) => el?.addEventListener('input', update));
    confEl?.addEventListener('change', update);
    document.querySelectorAll('[data-ci-preset]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const [x, n, c] = (btn.getAttribute('data-ci-preset') || '').split(',');
        if (xBarEl) xBarEl.value = x;
        if (nEl) nEl.value = n;
        if (confEl) confEl.value = c;
        update();
      });
    });
    update();
    return null;
  }

  return null;
}
