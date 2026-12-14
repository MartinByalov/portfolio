// Pure math helpers and interactive labs for Foundational Math Batch 6 (6 lessons: 127–132):
// 1. number-bases-lab (number-bases-and-binary)
// 2. rounding-estimation-lab (rounding-and-estimation)
// 3. fraction-compare-lab (mixed-numbers-and-fraction-comparison)
// 4. triangle-centers-lab (triangle-centers-and-lines)
// 5. regular-polygon-lab (polygons-and-regular-polygons)
// 6. word-problems-lab (word-problems-and-modeling)

function gcdInt(a, b) {
  let x = Math.abs(Math.round(a));
  let y = Math.abs(Math.round(b));
  while (y !== 0) {
    const t = x % y;
    x = y;
    y = t;
  }
  return x || 1;
}

// ============================================================================
// 1. Number Bases Lab (number-bases-lab)
// ============================================================================

export function computeNumberBases(nIn) {
  const raw = Math.round(Number(nIn));
  const n = Number.isFinite(raw) ? Math.max(0, Math.min(255, raw)) : 42;
  const weights = [128, 64, 32, 16, 8, 4, 2, 1];
  const bits = weights.map((w) => ((n & w) !== 0 ? 1 : 0));
  const binary = n.toString(2);
  const binary8 = bits.join('');
  const octal = n.toString(8);
  const hex = n.toString(16).toUpperCase();

  const divSteps = [];
  let cur = n;
  if (cur === 0) {
    divSteps.push({ dividend: 0, quotient: 0, remainder: 0 });
  } else {
    while (cur > 0) {
      const q = Math.floor(cur / 2);
      const r = cur % 2;
      divSteps.push({ dividend: cur, quotient: q, remainder: r });
      cur = q;
    }
  }

  const activePowers = [];
  bits.forEach((b, idx) => {
    if (b === 1) {
      const exp = 7 - idx;
      activePowers.push({ exp, weight: weights[idx] });
    }
  });

  return {
    n,
    weights,
    bits,
    binary,
    binary8,
    octal,
    hex,
    divSteps,
    activePowers,
  };
}

// ============================================================================
// 2. Rounding & Estimation Lab (rounding-estimation-lab)
// ============================================================================

export function computeRoundingEstimation(xIn, stepIn) {
  const validSteps = [100, 10, 1, 0.1, 0.01];
  const xRaw = Number(xIn);
  const stepRaw = Number(stepIn);
  const x = Number.isFinite(xRaw) ? Math.max(0, Math.min(999.999, xRaw)) : 248.65;
  const step = validSteps.includes(stepRaw) ? stepRaw : 1;

  const scale = step < 1 ? Math.round(1 / step) : 1;
  const scaled = x / step;
  const k = Math.floor(scaled + 1e-12);
  const lower = Number((k * step).toFixed(4));
  const upper = Number(((k + 1) * step).toFixed(4));
  const midpoint = Number(((k + 0.5) * step).toFixed(5));
  const roundUp = x + 1e-12 >= midpoint;
  const rounded = roundUp ? upper : lower;
  const truncated = lower;
  const absError = Number(Math.abs(x - rounded).toFixed(6));
  const maxError = Number((step / 2).toFixed(6));
  const relErrorPct = x > 1e-9 ? Number(((absError / x) * 100).toFixed(3)) : 0;
  const decimals = step === 0.01 ? 2 : step === 0.1 ? 1 : 0;

  return {
    x,
    step,
    scale,
    lower,
    upper,
    midpoint,
    roundUp,
    rounded,
    truncated,
    absError,
    maxError,
    relErrorPct,
    decimals,
  };
}

// ============================================================================
// 3. Fraction Comparison & Mixed Numbers Lab (fraction-compare-lab)
// ============================================================================

export function computeFractionComparison(aIn, bIn, cIn, dIn) {
  const clamp = (v, lo, hi, fb) => {
    const r = Math.round(Number(v));
    return Number.isFinite(r) ? Math.max(lo, Math.min(hi, r)) : fb;
  };
  const a = clamp(aIn, 1, 24, 5);
  const b = clamp(bIn, 1, 12, 7);
  const c = clamp(cIn, 1, 24, 7);
  const d = clamp(dIn, 1, 12, 10);

  const g1 = gcdInt(a, b);
  const g2 = gcdInt(c, d);
  const lcd = (b * d) / gcdInt(b, d);
  const aScaled = a * (lcd / b);
  const cScaled = c * (lcd / d);

  const crossLeft = a * d;
  const crossRight = b * c;
  const relation = crossLeft < crossRight ? '<' : crossLeft > crossRight ? '>' : '=';

  const toMixed = (num, den) => ({
    whole: Math.floor(num / den),
    rem: num % den,
    den,
  });

  const medNum = a + c;
  const medDen = b + d;
  const medG = gcdInt(medNum, medDen);

  return {
    a,
    b,
    c,
    d,
    val1: a / b,
    val2: c / d,
    reduced1: { num: a / g1, den: b / g1 },
    reduced2: { num: c / g2, den: d / g2 },
    mixed1: toMixed(a, b),
    mixed2: toMixed(c, d),
    lcd,
    aScaled,
    cScaled,
    crossLeft,
    crossRight,
    relation,
    mediant: {
      num: medNum,
      den: medDen,
      redNum: medNum / medG,
      redDen: medDen / medG,
      val: medNum / medDen,
    },
  };
}

// ============================================================================
// 4. Triangle Centers & Euler Line Lab (triangle-centers-lab)
// ============================================================================

export function computeTriangleCenters(cxIn, cyIn) {
  const cxRaw = Number(cxIn);
  const cyRaw = Number(cyIn);
  const A = { x: 0, y: 0 };
  const B = { x: 6, y: 0 };
  const C = {
    x: Number.isFinite(cxRaw) ? Math.max(-2, Math.min(8, Number(cxRaw.toFixed(2)))) : 2,
    y: Number.isFinite(cyRaw) ? Math.max(1.5, Math.min(6, Number(cyRaw.toFixed(2)))) : 4.5,
  };

  const dist = (P, Q) => Math.hypot(P.x - Q.x, P.y - Q.y);
  const sideA = dist(B, C);
  const sideB = dist(A, C);
  const sideC = dist(A, B); // 6
  const perimeter = sideA + sideB + sideC;
  const semiP = perimeter / 2;
  const area = 0.5 * sideC * C.y;
  const inradius = area / semiP;
  const circumradius = (sideA * sideB * sideC) / (4 * area);

  // Centroid G
  const G = { x: (A.x + B.x + C.x) / 3, y: (A.y + B.y + C.y) / 3 };

  // Incenter I
  const I = {
    x: (sideA * A.x + sideB * B.x + sideC * C.x) / perimeter,
    y: (sideA * A.y + sideB * B.y + sideC * C.y) / perimeter,
  };

  // Circumcenter O: since A=(0,0) and B=(6,0), perp bisector of AB is x = 3.
  // Solve (3 - cx)^2 + (oy - cy)^2 = 3^2 + oy^2 => 9 - 6cx + cx^2 - 2*oy*cy + cy^2 = 9
  const O = {
    x: 3,
    y: (C.x * C.x - 6 * C.x + C.y * C.y) / (2 * C.y),
  };

  // Orthocenter H: altitude from C is x = cx.
  // H satisfies (H - A) . (C - B) = 0 => cx*(cx - 6) + hy*cy = 0 => hy = cx*(6 - cx)/cy
  const H = {
    x: C.x,
    y: (C.x * (6 - C.x)) / C.y,
  };

  const distHG = dist(H, G);
  const distGO = dist(G, O);
  const eulerRatio = distGO > 1e-4 ? distHG / distGO : 2;
  const isEquilateral = Math.abs(sideA - sideC) < 0.08 && Math.abs(sideB - sideC) < 0.08;

  // Angles via law of cosines (in degrees)
  const deg = (cosVal) => (Math.acos(Math.max(-1, Math.min(1, cosVal))) * 180) / Math.PI;
  const angA = deg((sideB * sideB + sideC * sideC - sideA * sideA) / (2 * sideB * sideC));
  const angB = deg((sideA * sideA + sideC * sideC - sideB * sideB) / (2 * sideA * sideC));
  const angC = 180 - angA - angB;
  const maxAng = Math.max(angA, angB, angC);
  const kind = Math.abs(maxAng - 90) < 0.6 ? 'right' : maxAng > 90 ? 'obtuse' : 'acute';

  return {
    A,
    B,
    C,
    G,
    O,
    I,
    H,
    sideA,
    sideB,
    sideC,
    area,
    inradius,
    circumradius,
    distHG,
    distGO,
    eulerRatio,
    isEquilateral,
    kind,
    angles: { A: angA, B: angB, C: angC },
  };
}

// ============================================================================
// 5. Regular Polygon Lab (regular-polygon-lab)
// ============================================================================

export function computeRegularPolygon(nIn, radiusIn = 5) {
  const nRaw = Math.round(Number(nIn));
  const rRaw = Number(radiusIn);
  const n = Number.isFinite(nRaw) ? Math.max(3, Math.min(12, nRaw)) : 6;
  const radius = Number.isFinite(rRaw) ? Math.max(1, Math.min(10, Number(rRaw.toFixed(1)))) : 5;

  const interiorSum = (n - 2) * 180;
  const interiorAngle = interiorSum / n;
  const exteriorAngle = 360 / n;
  const triangles = n - 2;
  const diagonals = (n * (n - 3)) / 2;
  const side = 2 * radius * Math.sin(Math.PI / n);
  const apothem = radius * Math.cos(Math.PI / n);
  const perimeter = n * side;
  const area = 0.5 * perimeter * apothem;
  const circleArea = Math.PI * radius * radius;
  const areaRatioPct = (area / circleArea) * 100;
  const tilesPlane = n === 3 || n === 4 || n === 6;

  return {
    n,
    radius,
    interiorSum,
    interiorAngle,
    exteriorAngle,
    triangles,
    diagonals,
    side,
    apothem,
    perimeter,
    area,
    circleArea,
    areaRatioPct,
    tilesPlane,
  };
}

// ============================================================================
// 6. Word Problems & Algebraic Modeling Lab (word-problems-lab)
// ============================================================================

export function computeWordProblemModel(modeIn, p1In, p2In, p3In, p4In) {
  const validModes = ['motion', 'work', 'mixture'];
  const mode = validModes.includes(modeIn) ? modeIn : 'motion';
  const num = (v, lo, hi, fb) => {
    const r = Number(v);
    return Number.isFinite(r) ? Math.max(lo, Math.min(hi, r)) : fb;
  };

  if (mode === 'motion') {
    const distance = num(p1In, 60, 600, 270);
    const v1 = num(p2In, 20, 120, 50);
    const v2 = num(p3In, 20, 120, 40);
    const closingSpeed = v1 + v2;
    const time = distance / closingSpeed;
    const s1 = v1 * time;
    const s2 = v2 * time;
    return { mode, distance, v1, v2, closingSpeed, time, s1, s2 };
  }

  if (mode === 'work') {
    const t1 = num(p1In, 1, 16, 6);
    const t2 = num(p2In, 1, 16, 3);
    const rate1 = 1 / t1;
    const rate2 = 1 / t2;
    const combinedRate = rate1 + rate2;
    const time = (t1 * t2) / (t1 + t2);
    const share1Pct = (time / t1) * 100;
    const share2Pct = (time / t2) * 100;
    return { mode, t1, t2, rate1, rate2, combinedRate, time, share1Pct, share2Pct };
  }

  const m1 = num(p1In, 100, 800, 300);
  const c1 = num(p2In, 0, 80, 10);
  const m2 = num(p3In, 100, 800, 200);
  const c2 = num(p4In, 0, 80, 35);
  const solute1 = (m1 * c1) / 100;
  const solute2 = (m2 * c2) / 100;
  const totalMass = m1 + m2;
  const totalSolute = solute1 + solute2;
  const finalConcPct = (totalSolute / totalMass) * 100;
  return { mode, m1, c1, m2, c2, solute1, solute2, totalMass, totalSolute, finalConcPct };
}

// ============================================================================
// Markup Renderer for Batch 6 Foundational Labs
// ============================================================================

export function renderCompleteness6InteractiveMarkup(type, headerHtml, lang, ui, escapeHtml) {
  const isBg = lang !== 'en';

  if (type === 'number-bases-lab') {
    return `
      <div class="mm-interactive" data-interactive="number-bases-lab">
        ${headerHtml}
        <div class="mm-lab-controls">
          <label class="mm-lab-field">
            <span>N₁₀ =</span>
            <input type="range" id="mm-base-n" min="0" max="255" step="1" value="42" />
            <span class="mm-lab-val" id="mm-base-n-val">42</span>
          </label>
          <div class="mm-lab-presets" role="group" aria-label="${escapeHtml(ui.examples)}">
            <button type="button" class="mm-lab-preset" data-base-n="13">13</button>
            <button type="button" class="mm-lab-preset is-active" data-base-n="42">42</button>
            <button type="button" class="mm-lab-preset" data-base-n="173">173</button>
            <button type="button" class="mm-lab-preset" data-base-n="255">255</button>
          </div>
        </div>
        <div class="mm-lab-result">
          <div id="mm-base-bits" style="display:flex;gap:6px;flex-wrap:wrap;justify-content:center;margin:4px 0 10px;"></div>
          <div class="mm-lab-formula" id="mm-base-formula"></div>
          <div class="mm-lab-note" id="mm-base-note"></div>
          <div id="mm-base-svg"></div>
        </div>
      </div>
    `;
  }

  if (type === 'rounding-estimation-lab') {
    return `
      <div class="mm-interactive" data-interactive="rounding-estimation-lab">
        ${headerHtml}
        <div class="mm-lab-controls">
          <label class="mm-lab-field">
            <span>x =</span>
            <input type="range" id="mm-rnd-x" min="0" max="300" step="0.05" value="248.65" />
            <span class="mm-lab-val" id="mm-rnd-x-val">248.65</span>
          </label>
          <div class="mm-lab-presets" role="group" aria-label="${isBg ? 'Стъпка' : 'Rounding step'}">
            <button type="button" class="mm-lab-preset" data-rnd-step="100">${isBg ? 'До 100' : '100s'}</button>
            <button type="button" class="mm-lab-preset" data-rnd-step="10">${isBg ? 'До 10' : '10s'}</button>
            <button type="button" class="mm-lab-preset is-active" data-rnd-step="1">${isBg ? 'До 1' : '1s'}</button>
            <button type="button" class="mm-lab-preset" data-rnd-step="0.1">${isBg ? 'До 0.1' : '0.1'}</button>
            <button type="button" class="mm-lab-preset" data-rnd-step="0.01">${isBg ? 'До 0.01' : '0.01'}</button>
          </div>
          <div class="mm-lab-presets" role="group" aria-label="${escapeHtml(ui.examples)}">
            <button type="button" class="mm-lab-preset" data-rnd-x="3.14">π ≈ 3.14</button>
            <button type="button" class="mm-lab-preset" data-rnd-x="248.65">248.65</button>
            <button type="button" class="mm-lab-preset" data-rnd-x="75.50">75.50</button>
            <button type="button" class="mm-lab-preset" data-rnd-x="19.45">19.45</button>
          </div>
        </div>
        <div class="mm-lab-result">
          <div class="mm-lab-formula" id="mm-rnd-formula"></div>
          <div class="mm-lab-note" id="mm-rnd-note"></div>
          <div id="mm-rnd-svg"></div>
        </div>
      </div>
    `;
  }

  if (type === 'fraction-compare-lab') {
    return `
      <div class="mm-interactive" data-interactive="fraction-compare-lab">
        ${headerHtml}
        <div class="mm-lab-controls">
          <label class="mm-lab-field">
            <span>a =</span>
            <input type="range" id="mm-fc-a" min="1" max="16" step="1" value="5" />
            <span class="mm-lab-val" id="mm-fc-a-val">5</span>
          </label>
          <label class="mm-lab-field">
            <span>b =</span>
            <input type="range" id="mm-fc-b" min="1" max="12" step="1" value="7" />
            <span class="mm-lab-val" id="mm-fc-b-val">7</span>
          </label>
          <label class="mm-lab-field">
            <span>c =</span>
            <input type="range" id="mm-fc-c" min="1" max="16" step="1" value="7" />
            <span class="mm-lab-val" id="mm-fc-c-val">7</span>
          </label>
          <label class="mm-lab-field">
            <span>d =</span>
            <input type="range" id="mm-fc-d" min="1" max="12" step="1" value="10" />
            <span class="mm-lab-val" id="mm-fc-d-val">10</span>
          </label>
          <div class="mm-lab-presets" role="group" aria-label="${escapeHtml(ui.examples)}">
            <button type="button" class="mm-lab-preset is-active" data-fc="5,7,7,10">5/7 vs 7/10</button>
            <button type="button" class="mm-lab-preset" data-fc="7,3,9,4">7/3 vs 9/4</button>
            <button type="button" class="mm-lab-preset" data-fc="3,5,2,3">3/5 vs 2/3</button>
            <button type="button" class="mm-lab-preset" data-fc="3,4,6,8">3/4 vs 6/8</button>
          </div>
        </div>
        <div class="mm-lab-result">
          <div class="mm-lab-formula" id="mm-fc-formula"></div>
          <div class="mm-lab-note" id="mm-fc-note"></div>
          <div id="mm-fc-svg"></div>
        </div>
      </div>
    `;
  }

  if (type === 'triangle-centers-lab') {
    return `
      <div class="mm-interactive" data-interactive="triangle-centers-lab">
        ${headerHtml}
        <div class="mm-lab-controls">
          <label class="mm-lab-field">
            <span>Cₓ =</span>
            <input type="range" id="mm-tri-cx" min="-1.5" max="7.5" step="0.25" value="2.0" />
            <span class="mm-lab-val" id="mm-tri-cx-val">2.0</span>
          </label>
          <label class="mm-lab-field">
            <span>Cᵧ =</span>
            <input type="range" id="mm-tri-cy" min="2.0" max="5.5" step="0.25" value="4.5" />
            <span class="mm-lab-val" id="mm-tri-cy-val">4.5</span>
          </label>
          <div class="mm-lab-presets" role="group" aria-label="${escapeHtml(ui.examples)}">
            <button type="button" class="mm-lab-preset is-active" data-tri-preset="2,4.5">${isBg ? 'Остроъгълен' : 'Acute'}</button>
            <button type="button" class="mm-lab-preset" data-tri-preset="0,4.5">${isBg ? 'Правоъгълен' : 'Right'}</button>
            <button type="button" class="mm-lab-preset" data-tri-preset="-1.25,3.75">${isBg ? 'Тъпоъгълен' : 'Obtuse'}</button>
            <button type="button" class="mm-lab-preset" data-tri-preset="3,5.2">${isBg ? 'Равностранен' : 'Equilateral'}</button>
          </div>
          <div class="mm-lab-presets" role="group" aria-label="${isBg ? 'Слоеве' : 'Layers'}">
            <button type="button" class="mm-lab-preset is-active" data-tri-layer="medians">${isBg ? 'Медиани (G)' : 'Medians (G)'}</button>
            <button type="button" class="mm-lab-preset is-active" data-tri-layer="circum">${isBg ? 'Описана (O)' : 'Circumcircle (O)'}</button>
            <button type="button" class="mm-lab-preset" data-tri-layer="incircle">${isBg ? 'Вписана (I)' : 'Incircle (I)'}</button>
            <button type="button" class="mm-lab-preset is-active" data-tri-layer="euler">${isBg ? 'Права на Ойлер' : 'Euler line'}</button>
          </div>
        </div>
        <div class="mm-lab-result">
          <div class="mm-lab-formula" id="mm-tri-formula"></div>
          <div class="mm-lab-note" id="mm-tri-note"></div>
          <div id="mm-tri-svg"></div>
        </div>
      </div>
    `;
  }

  if (type === 'regular-polygon-lab') {
    return `
      <div class="mm-interactive" data-interactive="regular-polygon-lab">
        ${headerHtml}
        <div class="mm-lab-controls">
          <label class="mm-lab-field">
            <span>n =</span>
            <input type="range" id="mm-poly-n" min="3" max="12" step="1" value="6" />
            <span class="mm-lab-val" id="mm-poly-n-val">6</span>
          </label>
          <div class="mm-lab-presets" role="group" aria-label="${isBg ? 'Режим' : 'View mode'}">
            <button type="button" class="mm-lab-preset is-active" data-poly-mode="tri">${isBg ? 'Триангулация (n−2)' : 'Triangulation (n−2)'}</button>
            <button type="button" class="mm-lab-preset" data-poly-mode="diag">${isBg ? 'Всички диагонали' : 'All diagonals'}</button>
            <button type="button" class="mm-lab-preset" data-poly-mode="apo">${isBg ? 'Апотема и окръжност' : 'Apothem & circle'}</button>
          </div>
        </div>
        <div class="mm-lab-result">
          <div class="mm-lab-formula" id="mm-poly-formula"></div>
          <div class="mm-lab-note" id="mm-poly-note"></div>
          <div id="mm-poly-svg"></div>
        </div>
      </div>
    `;
  }

  if (type === 'word-problems-lab') {
    return `
      <div class="mm-interactive" data-interactive="word-problems-lab">
        ${headerHtml}
        <div class="mm-lab-controls">
          <div class="mm-lab-presets" role="group" aria-label="${isBg ? 'Модел' : 'Model'}">
            <button type="button" class="mm-lab-preset is-active" data-wp-mode="motion">${isBg ? 'Движение (среща)' : 'Motion (meeting)'}</button>
            <button type="button" class="mm-lab-preset" data-wp-mode="work">${isBg ? 'Работа (две тръби)' : 'Work (two pipes)'}</button>
            <button type="button" class="mm-lab-preset" data-wp-mode="mixture">${isBg ? 'Смеси и разтвори' : 'Mixtures & solutions'}</button>
          </div>
          <div id="mm-wp-sliders" style="display:flex;flex-wrap:wrap;gap:12px;width:100%;"></div>
        </div>
        <div class="mm-lab-result">
          <div class="mm-lab-formula" id="mm-wp-formula"></div>
          <div class="mm-lab-note" id="mm-wp-note"></div>
          <div id="mm-wp-svg"></div>
        </div>
      </div>
    `;
  }

  return null;
}

// ============================================================================
// Interactive Lab Binders for Batch 6
// ============================================================================

export function bindCompleteness6InteractiveLab(type, lang, renderMath, renderLabNote) {
  const isBg = lang !== 'en';

  // 1. Number Bases Lab
  if (type === 'number-bases-lab') {
    const nEl = document.getElementById('mm-base-n');
    const nVal = document.getElementById('mm-base-n-val');
    const bitsWrap = document.getElementById('mm-base-bits');
    const formulaEl = document.getElementById('mm-base-formula');
    const noteEl = document.getElementById('mm-base-note');
    const svgWrap = document.getElementById('mm-base-svg');
    const presets = Array.from(document.querySelectorAll('[data-base-n]'));

    const update = () => {
      const r = computeNumberBases(nEl?.value);
      if (nVal) nVal.textContent = String(r.n);
      presets.forEach((b) => b.classList.toggle('is-active', Number(b.getAttribute('data-base-n')) === r.n));

      if (bitsWrap) {
        bitsWrap.innerHTML = r.bits.map((bit, idx) => {
          const w = r.weights[idx];
          const exp = 7 - idx;
          const bg = bit ? '#e06d38' : '#f4f5f8';
          const fg = bit ? '#ffffff' : '#4a4f61';
          const bd = bit ? '#c45624' : '#d2d6e0';
          return `<button type="button" data-bit-weight="${w}" aria-label="Bit 2^${exp} (${w}) = ${bit}" style="min-width:54px;padding:6px 4px;border-radius:8px;border:1.5px solid ${bd};background:${bg};color:${fg};font-family:IBM Plex Mono,monospace;cursor:pointer;display:flex;flex-direction:column;align-items:center;gap:2px;">
            <span style="font-size:15px;font-weight:700;">${bit}</span>
            <span style="font-size:10px;opacity:0.85;">${w}</span>
          </button>`;
        }).join('');
        bitsWrap.querySelectorAll('[data-bit-weight]').forEach((btn) => {
          btn.addEventListener('click', () => {
            const w = Number(btn.getAttribute('data-bit-weight'));
            if (nEl) {
              nEl.value = String(r.n ^ w);
              update();
            }
          });
        });
      }

      if (formulaEl) {
        formulaEl.innerHTML = renderMath(
          `$$${r.n}_{10} = ${r.binary}_2 = ${r.octal}_8 = \\text{${r.hex}}_{16}$$`
        );
      }
      if (noteEl) {
        const sumTerms = r.activePowers.length
          ? r.activePowers.map((p) => `2^{${p.exp}}`).join(' + ')
          : '0';
        const valTerms = r.activePowers.length
          ? r.activePowers.map((p) => String(p.weight)).join(' + ')
          : '0';
        const txtBg = `Разлагане по степени на $2$: $${r.n} = ${sumTerms} = ${valTerms}$. Двете четворки битове **${r.binary8.slice(0, 4)} ${r.binary8.slice(4)}** дават директно шестнадесетичния запис $\\text{${r.hex.padStart(2, '0')}}_{16}$.`;
        const txtEn = `Binary power expansion: $${r.n} = ${sumTerms} = ${valTerms}$. The two 4-bit nibbles **${r.binary8.slice(0, 4)} ${r.binary8.slice(4)}** map directly to hexadecimal $\\text{${r.hex.padStart(2, '0')}}_{16}$.`;
        noteEl.innerHTML = renderLabNote(isBg ? txtBg : txtEn);
      }
      if (svgWrap) {
        const ladderRows = r.divSteps.slice(0, 8).map((s, idx) => {
          const y = 44 + idx * 21;
          return `
            <text x="58" y="${y}" text-anchor="end" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#1c1e2a">${s.dividend}</text>
            <text x="72" y="${y}" font-family="IBM Plex Mono, monospace" font-size="11" fill="#626778">÷ 2 =</text>
            <text x="142" y="${y}" text-anchor="end" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#2d7a6e">${s.quotient}</text>
            <rect x="164" y="${y - 13}" width="78" height="17" rx="5" fill="${s.remainder ? '#fef3ec' : '#eef1f6'}" stroke="${s.remainder ? '#e06d38' : '#cbd0dc'}" />
            <text x="203" y="${y - 1}" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10.5" font-weight="700" fill="${s.remainder ? '#c45624' : '#4a4f61'}">${isBg ? 'ост.' : 'rem'} ${s.remainder}</text>
          `;
        }).join('');
        const nibbleHi = r.binary8.slice(0, 4);
        const nibbleLo = r.binary8.slice(4);
        const hexPadded = r.hex.padStart(2, '0');
        svgWrap.innerHTML = `
          <svg class="mm-proof-svg" viewBox="0 0 680 226" role="img" aria-label="${isBg ? 'Преобразуване между бройни системи' : 'Number base conversion diagram'}">
            <rect x="0" y="0" width="680" height="226" rx="10" fill="#ffffff" />
            <rect x="14" y="12" width="280" height="202" rx="10" fill="#f7f8fa" stroke="#e3e6ed" />
            <text x="154" y="28" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-size="11" font-weight="700" fill="#1c1e2a">${isBg ? 'Последователно деление на 2 (отдолу нагоре ↑)' : 'Repeated division by 2 (read bottom-up ↑)'}</text>
            ${ladderRows}

            <rect x="310" y="12" width="356" height="202" rx="10" fill="#1c1e2a" />
            <text x="488" y="38" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-size="12" font-weight="700" fill="#86e3d3">${isBg ? 'Групиране по 4 бита към основа 16' : '4-bit grouping to hexadecimal (base 16)'}</text>
            <rect x="342" y="54" width="132" height="44" rx="8" fill="#292c3d" stroke="#e06d38" />
            <text x="408" y="81" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="18" font-weight="700" fill="#ffffff">${nibbleHi}</text>
            <rect x="502" y="54" width="132" height="44" rx="8" fill="#292c3d" stroke="#2d7a6e" />
            <text x="568" y="81" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="18" font-weight="700" fill="#ffffff">${nibbleLo}</text>

            <text x="408" y="122" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="14" fill="#f3a683">↓  ${hexPadded[0]}₁₆  (= ${parseInt(nibbleHi, 2)})</text>
            <text x="568" y="122" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="14" fill="#86e3d3">↓  ${hexPadded[1]}₁₆  (= ${parseInt(nibbleLo, 2)})</text>

            <line x1="336" y1="146" x2="640" y2="146" stroke="#3b4057" stroke-width="1" />
            <text x="488" y="172" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="14" font-weight="700" fill="#ffffff">DEC: ${r.n}  |  OCT: ${r.octal}₈  |  HEX: ${r.hex}₁₆</text>
            <text x="488" y="196" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" fill="#c7cbd8">BIN (8-bit): ${nibbleHi} ${nibbleLo}</text>
          </svg>
        `;
      }
    };

    nEl?.addEventListener('input', update);
    presets.forEach((btn) => {
      btn.addEventListener('click', () => {
        if (nEl) nEl.value = btn.getAttribute('data-base-n') || '42';
        update();
      });
    });
    update();
    return;
  }

  // 2. Rounding & Estimation Lab
  if (type === 'rounding-estimation-lab') {
    const xEl = document.getElementById('mm-rnd-x');
    const xVal = document.getElementById('mm-rnd-x-val');
    const formulaEl = document.getElementById('mm-rnd-formula');
    const noteEl = document.getElementById('mm-rnd-note');
    const svgWrap = document.getElementById('mm-rnd-svg');
    const stepBtns = Array.from(document.querySelectorAll('[data-rnd-step]'));
    const xPresets = Array.from(document.querySelectorAll('[data-rnd-x]'));
    let curStep = 1;

    const update = () => {
      const r = computeRoundingEstimation(xEl?.value, curStep);
      if (xVal) xVal.textContent = r.x.toFixed(2);
      const fmtGrid = (v) => v.toFixed(r.decimals);

      if (formulaEl) {
        formulaEl.innerHTML = renderMath(
          `$$x = ${r.x.toFixed(2)} \\approx ${fmtGrid(r.rounded)} \\quad (h = ${r.step}), \\qquad |x - \\tilde{x}| = ${r.absError.toFixed(4)} \\le ${r.maxError}$$`
        );
      }
      if (noteEl) {
        const dirBg = r.roundUp ? 'с излишък (нагоре)' : 'с недостиг (надолу)';
        const dirEn = r.roundUp ? 'up' : 'down';
        const txtBg = `Средата между $${fmtGrid(r.lower)}$ и $${fmtGrid(r.upper)}$ е $${r.midpoint}$. Понеже $${r.x.toFixed(2)} ${r.roundUp ? '\\ge' : '<'} ${r.midpoint}$, закръгляме **${dirBg}** до $${fmtGrid(r.rounded)}$. Относителната грешка е $\\delta = ${r.relErrorPct}\\%$, а при просто отрязване бихме получили $${fmtGrid(r.truncated)}$.`;
        const txtEn = `The midpoint between $${fmtGrid(r.lower)}$ and $${fmtGrid(r.upper)}$ is $${r.midpoint}$. Since $${r.x.toFixed(2)} ${r.roundUp ? '\\ge' : '<'} ${r.midpoint}$, we round **${dirEn}** to $${fmtGrid(r.rounded)}$. Relative error is $\\delta = ${r.relErrorPct}\\%$, while plain truncation gives $${fmtGrid(r.truncated)}$.`;
        noteEl.innerHTML = renderLabNote(isBg ? txtBg : txtEn);
      }
      if (svgWrap) {
        const lx = 90;
        const rx = 590;
        const span = rx - lx;
        const midX = (lx + rx) / 2;
        const frac = Math.max(0, Math.min(1, (r.x - r.lower) / r.step));
        const px = lx + frac * span;
        const targetX = r.roundUp ? rx : lx;
        const curveCtrlX = (px + targetX) / 2;
        const curveCtrlY = 66;
        const bandL = r.roundUp ? midX : lx;
        const bandW = span / 2;
        svgWrap.innerHTML = `
          <svg class="mm-proof-svg" viewBox="0 0 680 206" role="img" aria-label="${isBg ? 'Закръгляне по числовата ос' : 'Rounding on zoomed number line'}">
            <rect x="0" y="0" width="680" height="206" rx="10" fill="#ffffff" />
            <rect x="16" y="12" width="648" height="182" rx="10" fill="#f7f8fa" stroke="#e3e6ed" />
            <text x="340" y="34" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-size="12" font-weight="700" fill="#1c1e2a">${isBg ? `Увеличен интервал [${fmtGrid(r.lower)}, ${fmtGrid(r.upper)}] със стъпка h = ${r.step}` : `Zoomed interval [${fmtGrid(r.lower)}, ${fmtGrid(r.upper)}] with step h = ${r.step}`}</text>

            <rect x="${bandL}" y="106" width="${bandW}" height="18" rx="4" fill="rgba(45,122,110,0.16)" />
            <line x1="56" y1="115" x2="624" y2="115" stroke="#1c1e2a" stroke-width="2.2" />

            <!-- Midpoint threshold -->
            <line x1="${midX}" y1="56" x2="${midX}" y2="152" stroke="#c45624" stroke-width="1.8" stroke-dasharray="5 4" />
            <text x="${midX}" y="170" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="#c45624">${isBg ? 'Среда' : 'Mid'}: ${r.midpoint}</text>

            <!-- Lower & Upper ticks -->
            <line x1="${lx}" y1="98" x2="${lx}" y2="132" stroke="#1c1e2a" stroke-width="2.6" />
            <text x="${lx}" y="152" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12.5" font-weight="700" fill="${!r.roundUp ? '#2d7a6e' : '#4a4f61'}">${fmtGrid(r.lower)}</text>
            <line x1="${rx}" y1="98" x2="${rx}" y2="132" stroke="#1c1e2a" stroke-width="2.6" />
            <text x="${rx}" y="152" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12.5" font-weight="700" fill="${r.roundUp ? '#2d7a6e' : '#4a4f61'}">${fmtGrid(r.upper)}</text>

            <!-- Snap arc -->
            <path d="M ${px.toFixed(1)} 106 Q ${curveCtrlX.toFixed(1)} ${curveCtrlY} ${targetX} 102" fill="none" stroke="#2d7a6e" stroke-width="2.2" stroke-dasharray="4 3" />
            <circle cx="${targetX}" cy="115" r="7" fill="#2d7a6e" stroke="#ffffff" stroke-width="2" />
            <circle cx="${px.toFixed(1)}" cy="115" r="7.5" fill="#e06d38" stroke="#ffffff" stroke-width="2" />
            <text x="${Math.max(115, Math.min(565, px)).toFixed(1)}" y="88" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#c45624">x = ${r.x.toFixed(2)}</text>

            <text x="340" y="186" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-size="10.5" fill="#4a4f61">${isBg ? `Максимална грешка h/2 = ${r.maxError} | Реална грешка |x − x̃| = ${r.absError.toFixed(4)}` : `Max bound h/2 = ${r.maxError} | Actual error |x − x̃| = ${r.absError.toFixed(4)}`}</text>
          </svg>
        `;
      }
    };

    xEl?.addEventListener('input', update);
    stepBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        curStep = Number(btn.getAttribute('data-rnd-step') || '1');
        stepBtns.forEach((b) => b.classList.toggle('is-active', b === btn));
        update();
      });
    });
    xPresets.forEach((btn) => {
      btn.addEventListener('click', () => {
        if (xEl) xEl.value = btn.getAttribute('data-rnd-x') || '248.65';
        update();
      });
    });
    update();
    return;
  }

  // 3. Fraction Comparison & Mixed Numbers Lab
  if (type === 'fraction-compare-lab') {
    const aEl = document.getElementById('mm-fc-a');
    const bEl = document.getElementById('mm-fc-b');
    const cEl = document.getElementById('mm-fc-c');
    const dEl = document.getElementById('mm-fc-d');
    const formulaEl = document.getElementById('mm-fc-formula');
    const noteEl = document.getElementById('mm-fc-note');
    const svgWrap = document.getElementById('mm-fc-svg');
    const presets = Array.from(document.querySelectorAll('[data-fc]'));

    const fmtMixedTex = (m) => {
      if (m.whole === 0) return `\\frac{${m.rem}}{${m.den}}`;
      if (m.rem === 0) return `${m.whole}`;
      return `${m.whole}\\frac{${m.rem}}{${m.den}}`;
    };

    const update = () => {
      const r = computeFractionComparison(aEl?.value, bEl?.value, cEl?.value, dEl?.value);
      const setV = (id, v) => {
        const el = document.getElementById(id);
        if (el) el.textContent = String(v);
      };
      setV('mm-fc-a-val', r.a);
      setV('mm-fc-b-val', r.b);
      setV('mm-fc-c-val', r.c);
      setV('mm-fc-d-val', r.d);

      if (formulaEl) {
        formulaEl.innerHTML = renderMath(
          `$$\\frac{${r.a}}{${r.b}} ${r.relation} \\frac{${r.c}}{${r.d}} \\iff ${r.a}\\cdot${r.d} = ${r.crossLeft} ${r.relation} ${r.crossRight} = ${r.b}\\cdot${r.c}$$`
        );
      }
      if (noteEl) {
        const txtBg = `Смесени форми: $\\frac{${r.a}}{${r.b}} = ${fmtMixedTex(r.mixed1)}$ и $\\frac{${r.c}}{${r.d}} = ${fmtMixedTex(r.mixed2)}$. Общ знаменател $\\text{НОЗ}(${r.b}, ${r.d}) = ${r.lcd}$ дава $\\frac{${r.aScaled}}{${r.lcd}} ${r.relation} \\frac{${r.cScaled}}{${r.lcd}}$. Медиантата е $\\frac{${r.mediant.num}}{${r.mediant.den}} \\approx ${r.mediant.val.toFixed(3)}$.`;
        const txtEn = `Mixed forms: $\\frac{${r.a}}{${r.b}} = ${fmtMixedTex(r.mixed1)}$ and $\\frac{${r.c}}{${r.d}} = ${fmtMixedTex(r.mixed2)}$. LCD $(${r.b}, ${r.d}) = ${r.lcd}$ gives $\\frac{${r.aScaled}}{${r.lcd}} ${r.relation} \\frac{${r.cScaled}}{${r.lcd}}$. Mediant: $\\frac{${r.mediant.num}}{${r.mediant.den}} \\approx ${r.mediant.val.toFixed(3)}$.`;
        noteEl.innerHTML = renderLabNote(isBg ? txtBg : txtEn);
      }
      if (svgWrap) {
        const maxVal = Math.max(1, Math.ceil(Math.max(r.val1, r.val2)));
        const barW = 310;
        const unitW = barW / maxVal;
        const drawBar = (num, den, y, fill) => {
          const filledW = (num / den) * unitW;
          const totalTicks = maxVal * den;
          const ticks = [];
          for (let i = 1; i < totalTicks; i++) {
            const tx = 44 + (i / den) * unitW;
            const isWhole = i % den === 0;
            ticks.push(`<line x1="${tx.toFixed(1)}" y1="${y}" x2="${tx.toFixed(1)}" y2="${y + 30}" stroke="${isWhole ? '#1c1e2a' : 'rgba(28,30,42,0.22)'}" stroke-width="${isWhole ? 1.8 : 1}" />`);
          }
          return `
            <rect x="44" y="${y}" width="${barW}" height="30" rx="6" fill="#eef1f6" stroke="#cbd0dc" />
            <rect x="44" y="${y}" width="${Math.min(barW, filledW).toFixed(1)}" height="30" rx="6" fill="${fill}" opacity="0.86" />
            ${ticks.join('')}
          `;
        };
        const scaleLabels = [];
        for (let w = 0; w <= maxVal; w++) {
          const tx = 44 + w * unitW;
          scaleLabels.push(`<text x="${tx.toFixed(1)}" y="180" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10.5" fill="#626778">${w}</text>`);
        }
        const medX = 44 + r.mediant.val * unitW;
        svgWrap.innerHTML = `
          <svg class="mm-proof-svg" viewBox="0 0 680 212" role="img" aria-label="${isBg ? 'Сравнение на две дроби с ленти' : 'Visual fraction comparison bars'}">
            <rect x="0" y="0" width="680" height="212" rx="10" fill="#ffffff" />
            <rect x="14" y="12" width="370" height="188" rx="10" fill="#f7f8fa" stroke="#e3e6ed" />
            <text x="44" y="34" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#c45624">${r.a}/${r.b} ≈ ${r.val1.toFixed(3)}</text>
            ${drawBar(r.a, r.b, 42, '#e06d38')}
            <text x="44" y="100" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#2d7a6e">${r.c}/${r.d} ≈ ${r.val2.toFixed(3)}</text>
            ${drawBar(r.c, r.d, 108, '#2d7a6e')}
            <line x1="44" y1="162" x2="${44 + barW}" y2="162" stroke="#1c1e2a" stroke-width="1.5" />
            ${scaleLabels.join('')}
            <circle cx="${Math.min(44 + barW, medX).toFixed(1)}" cy="162" r="5" fill="#1c1e2a" stroke="#ffffff" stroke-width="1.6" />
            <text x="199" y="194" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-size="10" fill="#4a4f61">● ${isBg ? `Медианта (${r.mediant.num}/${r.mediant.den})` : `Mediant (${r.mediant.num}/${r.mediant.den})`}</text>

            <rect x="398" y="12" width="268" height="188" rx="10" fill="#1c1e2a" />
            <text x="532" y="40" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-size="12" font-weight="700" fill="#86e3d3">${isBg ? 'Резултат от сравнението' : 'Comparison Verdict'}</text>
            <text x="532" y="76" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="18" font-weight="700" fill="#ffffff">${r.a}/${r.b}  ${r.relation}  ${r.c}/${r.d}</text>
            <text x="532" y="108" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" fill="#f3a683">ad = ${r.crossLeft}  ${r.relation}  ${r.crossRight} = bc</text>
            <text x="532" y="136" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" fill="#c7cbd8">LCD = ${r.lcd}: ${r.aScaled}/${r.lcd} ${r.relation} ${r.cScaled}/${r.lcd}</text>
            <line x1="424" y1="154" x2="640" y2="154" stroke="#3b4057" stroke-width="1" />
            <text x="532" y="178" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11" fill="#86e3d3">${isBg ? 'Медианта' : 'Mediant'}: ${r.mediant.redNum}/${r.mediant.redDen}</text>
          </svg>
        `;
      }
    };

    [aEl, bEl, cEl, dEl].forEach((el) => el?.addEventListener('input', update));
    presets.forEach((btn) => {
      btn.addEventListener('click', () => {
        const [a, b, c, d] = (btn.getAttribute('data-fc') || '5,7,7,10').split(',');
        if (aEl) aEl.value = a;
        if (bEl) bEl.value = b;
        if (cEl) cEl.value = c;
        if (dEl) dEl.value = d;
        presets.forEach((x) => x.classList.toggle('is-active', x === btn));
        update();
      });
    });
    update();
    return;
  }

  // 4. Triangle Centers & Euler Line Lab
  if (type === 'triangle-centers-lab') {
    const cxEl = document.getElementById('mm-tri-cx');
    const cyEl = document.getElementById('mm-tri-cy');
    const cxVal = document.getElementById('mm-tri-cx-val');
    const cyVal = document.getElementById('mm-tri-cy-val');
    const formulaEl = document.getElementById('mm-tri-formula');
    const noteEl = document.getElementById('mm-tri-note');
    const svgWrap = document.getElementById('mm-tri-svg');
    const presetBtns = Array.from(document.querySelectorAll('[data-tri-preset]'));
    const layerBtns = Array.from(document.querySelectorAll('[data-tri-layer]'));
    const layers = { medians: true, circum: true, incircle: false, euler: true };

    const update = () => {
      const r = computeTriangleCenters(cxEl?.value, cyEl?.value);
      if (cxVal) cxVal.textContent = r.C.x.toFixed(2);
      if (cyVal) cyVal.textContent = r.C.y.toFixed(2);

      if (formulaEl) {
        const ratioTex = r.isEquilateral
          ? `G \\equiv O \\equiv I \\equiv H`
          : `HG = ${r.distHG.toFixed(2)}, \\quad GO = ${r.distGO.toFixed(2)}, \\quad \\frac{HG}{GO} = ${r.eulerRatio.toFixed(2)}`;
        formulaEl.innerHTML = renderMath(
          `$$R = ${r.circumradius.toFixed(2)}, \\quad r = ${r.inradius.toFixed(2)}, \\quad ${ratioTex}$$`
        );
      }
      if (noteEl) {
        const kindBg = r.kind === 'right' ? 'правоъгълен' : r.kind === 'obtuse' ? 'тъпоъгълен' : 'остроъгълен';
        const kindEn = r.kind;
        const txtBg = `Триъгълникът е **${kindBg}** ($\\angle A = ${r.angles.A.toFixed(0)}^\\circ, \\angle B = ${r.angles.B.toFixed(0)}^\\circ, \\angle C = ${r.angles.C.toFixed(0)}^\\circ$). Медицентърът $G(${r.G.x.toFixed(1)}, ${r.G.y.toFixed(1)})$ винаги лежи вътре, а $O$ и $H$ излизат навън при тъпоъгълен триъгълник.`;
        const txtEn = `Triangle is **${kindEn}** ($\\angle A = ${r.angles.A.toFixed(0)}^\\circ, \\angle B = ${r.angles.B.toFixed(0)}^\\circ, \\angle C = ${r.angles.C.toFixed(0)}^\\circ$). Centroid $G(${r.G.x.toFixed(1)}, ${r.G.y.toFixed(1)})$ always stays inside, while $O$ and $H$ move outside when obtuse.`;
        noteEl.innerHTML = renderLabNote(isBg ? txtBg : txtEn);
      }
      if (svgWrap) {
        // Coordinate map: math x in [-3, 9], y in [-2, 7] -> left SVG panel [14..424, 12..238]
        const ox = 135;
        const oy = 186;
        const sc = 28;
        const toX = (x) => ox + x * sc;
        const toY = (y) => oy - y * sc;

        const Ax = toX(r.A.x), Ay = toY(r.A.y);
        const Bx = toX(r.B.x), By = toY(r.B.y);
        const Cx = toX(r.C.x), Cy = toY(r.C.y);
        const Gx = toX(r.G.x), Gy = toY(r.G.y);
        const Ox = toX(r.O.x), Oy = toY(r.O.y);
        const Ix = toX(r.I.x), Iy = toY(r.I.y);
        const Hx = toX(r.H.x), Hy = toY(r.H.y);

        const Ma = { x: (Bx + Cx) / 2, y: (By + Cy) / 2 };
        const Mb = { x: (Ax + Cx) / 2, y: (Ay + Cy) / 2 };
        const Mc = { x: (Ax + Bx) / 2, y: (Ay + By) / 2 };

        const mediansSvg = layers.medians
          ? `<line x1="${Ax}" y1="${Ay}" x2="${Ma.x.toFixed(1)}" y2="${Ma.y.toFixed(1)}" stroke="#e06d38" stroke-width="1.5" stroke-dasharray="4 3" />
             <line x1="${Bx}" y1="${By}" x2="${Mb.x.toFixed(1)}" y2="${Mb.y.toFixed(1)}" stroke="#e06d38" stroke-width="1.5" stroke-dasharray="4 3" />
             <line x1="${Cx}" y1="${Cy}" x2="${Mc.x.toFixed(1)}" y2="${Mc.y.toFixed(1)}" stroke="#e06d38" stroke-width="1.5" stroke-dasharray="4 3" />`
          : '';

        const circumSvg = layers.circum
          ? `<circle cx="${Ox.toFixed(1)}" cy="${Oy.toFixed(1)}" r="${(r.circumradius * sc).toFixed(1)}" fill="none" stroke="rgba(45,122,110,0.45)" stroke-width="1.6" stroke-dasharray="5 4" />`
          : '';

        const incircleSvg = layers.incircle
          ? `<circle cx="${Ix.toFixed(1)}" cy="${Iy.toFixed(1)}" r="${(r.inradius * sc).toFixed(1)}" fill="rgba(224,109,56,0.08)" stroke="#c45624" stroke-width="1.6" />`
          : '';

        const eulerSvg = layers.euler && !r.isEquilateral
          ? `<line x1="${Ox.toFixed(1)}" y1="${Oy.toFixed(1)}" x2="${Hx.toFixed(1)}" y2="${Hy.toFixed(1)}" stroke="#1c1e2a" stroke-width="2.4" />`
          : '';

        const dot = (x, y, fill, label, dy = -9) => `
          <circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="4.6" fill="${fill}" stroke="#ffffff" stroke-width="1.5" />
          <text x="${(x + 8).toFixed(1)}" y="${(y + dy).toFixed(1)}" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="${fill}">${label}</text>
        `;

        svgWrap.innerHTML = `
          <svg class="mm-proof-svg" viewBox="0 0 680 248" role="img" aria-label="${isBg ? 'Забележителни точки в триъгълника' : 'Triangle centers and Euler line'}">
            <defs><clipPath id="mm-tri-clip"><rect x="14" y="12" width="414" height="224" rx="10" /></clipPath></defs>
            <rect x="0" y="0" width="680" height="248" rx="10" fill="#ffffff" />
            <rect x="14" y="12" width="414" height="224" rx="10" fill="#f7f8fa" stroke="#e3e6ed" />
            <g clip-path="url(#mm-tri-clip)">
              ${circumSvg}
              ${incircleSvg}
              <polygon points="${Ax},${Ay} ${Bx},${By} ${Cx.toFixed(1)},${Cy.toFixed(1)}" fill="rgba(28,30,42,0.04)" stroke="#1c1e2a" stroke-width="2.4" stroke-linejoin="round" />
              ${mediansSvg}
              ${eulerSvg}
              ${dot(Ox, Oy, '#2d7a6e', 'O', 14)}
              ${dot(Gx, Gy, '#e06d38', 'G', -8)}
              ${dot(Hx, Hy, '#1c1e2a', 'H', -8)}
              ${layers.incircle ? dot(Ix, Iy, '#8b4bc2', 'I', 14) : ''}
              <text x="${Ax - 12}" y="${Ay + 14}" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#1c1e2a">A</text>
              <text x="${Bx + 6}" y="${By + 14}" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#1c1e2a">B</text>
              <text x="${Cx.toFixed(1)}" y="${(Cy - 9).toFixed(1)}" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#1c1e2a">C</text>
            </g>

            <rect x="442" y="12" width="224" height="224" rx="10" fill="#1c1e2a" />
            <text x="554" y="38" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-size="12" font-weight="700" fill="#86e3d3">${isBg ? 'Забележителни точки' : 'Triangle Centers'}</text>
            <text x="462" y="68" font-family="IBM Plex Mono, monospace" font-size="11" fill="#f3a683">● G (${r.G.x.toFixed(1)}, ${r.G.y.toFixed(1)})</text>
            <text x="462" y="92" font-family="IBM Plex Mono, monospace" font-size="11" fill="#86e3d3">● O (${r.O.x.toFixed(1)}, ${r.O.y.toFixed(1)})</text>
            <text x="462" y="116" font-family="IBM Plex Mono, monospace" font-size="11" fill="#ffffff">● H (${r.H.x.toFixed(1)}, ${r.H.y.toFixed(1)})</text>
            <text x="462" y="140" font-family="IBM Plex Mono, monospace" font-size="11" fill="#d2b4f8">● I (${r.I.x.toFixed(1)}, ${r.I.y.toFixed(1)})</text>
            <line x1="460" y1="158" x2="648" y2="158" stroke="#3b4057" stroke-width="1" />
            <text x="554" y="182" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#f3a683">${r.isEquilateral ? 'O = G = I = H' : `HG / GO = ${r.eulerRatio.toFixed(2)}`}</text>
            <text x="554" y="206" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10.5" fill="#c7cbd8">R = ${r.circumradius.toFixed(2)} | r = ${r.inradius.toFixed(2)}</text>
          </svg>
        `;
      }
    };

    [cxEl, cyEl].forEach((el) => el?.addEventListener('input', update));
    presetBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const [vx, vy] = (btn.getAttribute('data-tri-preset') || '2,4.5').split(',');
        if (cxEl) cxEl.value = vx;
        if (cyEl) cyEl.value = vy;
        presetBtns.forEach((b) => b.classList.toggle('is-active', b === btn));
        update();
      });
    });
    layerBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const key = btn.getAttribute('data-tri-layer');
        if (key && key in layers) {
          layers[key] = !layers[key];
          btn.classList.toggle('is-active', layers[key]);
          update();
        }
      });
    });
    update();
    return;
  }

  // 5. Regular Polygon Lab
  if (type === 'regular-polygon-lab') {
    const nEl = document.getElementById('mm-poly-n');
    const nVal = document.getElementById('mm-poly-n-val');
    const formulaEl = document.getElementById('mm-poly-formula');
    const noteEl = document.getElementById('mm-poly-note');
    const svgWrap = document.getElementById('mm-poly-svg');
    const modeBtns = Array.from(document.querySelectorAll('[data-poly-mode]'));
    let mode = 'tri';

    const update = () => {
      const r = computeRegularPolygon(nEl?.value, 5);
      if (nVal) nVal.textContent = String(r.n);

      if (formulaEl) {
        formulaEl.innerHTML = renderMath(
          `$$n = ${r.n}: \\quad S_n = (${r.n} - 2)\\cdot 180^\\circ = ${r.interiorSum}^\\circ, \\quad \\alpha_n = ${r.interiorAngle.toFixed(1)}^\\circ, \\quad D_n = ${r.diagonals}$$`
        );
      }
      if (noteEl) {
        const tileBg = r.tilesPlane
          ? 'Може да покрие равнината като правилна мозайка (360° се дели на вътрешния ъгъл)!'
          : 'Не може самостоятелно да покрие равнината без пролуки.';
        const tileEn = r.tilesPlane
          ? 'Tiles the plane regularly (interior angle divides 360°)!'
          : 'Cannot tile the plane alone without gaps.';
        const txtBg = `Външен ъгъл: $${r.exteriorAngle.toFixed(1)}^\\circ$. При радиус $R = 5$ страната е $a = ${r.side.toFixed(2)}$, апотемата е $r = ${r.apothem.toFixed(2)}$, а лицето заема $${r.areaRatioPct.toFixed(1)}\\%$ от описаната окръжност. ${tileBg}`;
        const txtEn = `Exterior angle: $${r.exteriorAngle.toFixed(1)}^\\circ$. At radius $R = 5$, side $a = ${r.side.toFixed(2)}$, apothem $r = ${r.apothem.toFixed(2)}$, covering $${r.areaRatioPct.toFixed(1)}\\%$ of the circumcircle. ${tileEn}`;
        noteEl.innerHTML = renderLabNote(isBg ? txtBg : txtEn);
      }
      if (svgWrap) {
        const cx = 198;
        const cy = 114;
        const rad = 84;
        const pts = [];
        for (let i = 0; i < r.n; i++) {
          const ang = -Math.PI / 2 + (i * 2 * Math.PI) / r.n;
          pts.push({ x: cx + rad * Math.cos(ang), y: cy + rad * Math.sin(ang) });
        }
        const polyPts = pts.map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' ');

        let overlay = '';
        if (mode === 'tri') {
          for (let i = 2; i <= r.n - 2; i++) {
            overlay += `<line x1="${pts[0].x.toFixed(1)}" y1="${pts[0].y.toFixed(1)}" x2="${pts[i].x.toFixed(1)}" y2="${pts[i].y.toFixed(1)}" stroke="#e06d38" stroke-width="2" stroke-dasharray="5 3" />`;
          }
          overlay += `<circle cx="${pts[0].x.toFixed(1)}" cy="${pts[0].y.toFixed(1)}" r="5" fill="#e06d38" stroke="#ffffff" stroke-width="1.5" />`;
        } else if (mode === 'diag') {
          for (let i = 0; i < r.n; i++) {
            for (let j = i + 2; j < r.n; j++) {
              if (i === 0 && j === r.n - 1) continue;
              overlay += `<line x1="${pts[i].x.toFixed(1)}" y1="${pts[i].y.toFixed(1)}" x2="${pts[j].x.toFixed(1)}" y2="${pts[j].y.toFixed(1)}" stroke="#2d7a6e" stroke-width="1.2" opacity="0.65" />`;
            }
          }
        } else {
          const midX = (pts[0].x + pts[1].x) / 2;
          const midY = (pts[0].y + pts[1].y) / 2;
          overlay += `<circle cx="${cx}" cy="${cy}" r="${rad}" fill="none" stroke="rgba(45,122,110,0.45)" stroke-width="1.6" stroke-dasharray="5 4" />`;
          overlay += `<line x1="${cx}" y1="${cy}" x2="${pts[0].x.toFixed(1)}" y2="${pts[0].y.toFixed(1)}" stroke="#2d7a6e" stroke-width="2" />`;
          overlay += `<line x1="${cx}" y1="${cy}" x2="${midX.toFixed(1)}" y2="${midY.toFixed(1)}" stroke="#e06d38" stroke-width="2.4" />`;
          overlay += `<circle cx="${cx}" cy="${cy}" r="4" fill="#1c1e2a" />`;
        }

        const vertDots = pts.map((p) => `<circle cx="${p.x.toFixed(1)}" cy="${p.y.toFixed(1)}" r="3.4" fill="#1c1e2a" />`).join('');

        svgWrap.innerHTML = `
          <svg class="mm-proof-svg" viewBox="0 0 680 228" role="img" aria-label="${isBg ? 'Правилен многоъгълник' : 'Regular polygon diagram'}">
            <rect x="0" y="0" width="680" height="228" rx="10" fill="#ffffff" />
            <rect x="14" y="12" width="368" height="204" rx="10" fill="#f7f8fa" stroke="#e3e6ed" />
            <polygon points="${polyPts}" fill="rgba(224,109,56,0.09)" stroke="#1c1e2a" stroke-width="2.4" stroke-linejoin="round" />
            ${overlay}
            ${vertDots}

            <rect x="396" y="12" width="270" height="204" rx="10" fill="#1c1e2a" />
            <text x="531" y="38" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-size="12" font-weight="700" fill="#86e3d3">${isBg ? `Правилен ${r.n}-ъгълник` : `Regular ${r.n}-gon`}</text>
            <text x="418" y="68" font-family="IBM Plex Mono, monospace" font-size="11.5" fill="#ffffff">${isBg ? 'Триъгълници' : 'Triangles'}: n − 2 = ${r.triangles}</text>
            <text x="418" y="92" font-family="IBM Plex Mono, monospace" font-size="11.5" fill="#f3a683">${isBg ? 'Вътрешен ъгъл' : 'Interior'}: ${r.interiorAngle.toFixed(1)}°</text>
            <text x="418" y="116" font-family="IBM Plex Mono, monospace" font-size="11.5" fill="#86e3d3">${isBg ? 'Външен ъгъл' : 'Exterior'}: ${r.exteriorAngle.toFixed(1)}°</text>
            <text x="418" y="140" font-family="IBM Plex Mono, monospace" font-size="11.5" fill="#c7cbd8">${isBg ? 'Диагонали' : 'Diagonals'}: ${r.diagonals}</text>
            <line x1="418" y1="158" x2="644" y2="158" stroke="#3b4057" stroke-width="1" />
            <text x="531" y="182" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="${r.tilesPlane ? '#86e3d3' : '#f3a683'}">${r.tilesPlane ? (isBg ? '✓ Правилна мозайка' : '✓ Tiles the plane') : (isBg ? '✕ Не прави мозайка' : '✕ Does not tile')}</text>
            <text x="531" y="202" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10.5" fill="#c7cbd8">${isBg ? 'Лице / кръг' : 'Area / circle'}: ${r.areaRatioPct.toFixed(1)}%</text>
          </svg>
        `;
      }
    };

    nEl?.addEventListener('input', update);
    modeBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        mode = btn.getAttribute('data-poly-mode') || 'tri';
        modeBtns.forEach((b) => b.classList.toggle('is-active', b === btn));
        update();
      });
    });
    update();
    return;
  }

  // 6. Word Problems & Algebraic Modeling Lab
  if (type === 'word-problems-lab') {
    const slidersWrap = document.getElementById('mm-wp-sliders');
    const formulaEl = document.getElementById('mm-wp-formula');
    const noteEl = document.getElementById('mm-wp-note');
    const svgWrap = document.getElementById('mm-wp-svg');
    const modeBtns = Array.from(document.querySelectorAll('[data-wp-mode]'));
    let mode = 'motion';
    const state = {
      motion: { p1: 270, p2: 50, p3: 40 },
      work: { p1: 6, p2: 3 },
      mixture: { p1: 300, p2: 10, p3: 200, p4: 35 },
    };

    const renderSliders = () => {
      if (!slidersWrap) return;
      if (mode === 'motion') {
        slidersWrap.innerHTML = `
          <label class="mm-lab-field"><span>S (km) =</span><input type="range" data-wp-k="p1" min="90" max="450" step="30" value="${state.motion.p1}" /><span class="mm-lab-val">${state.motion.p1}</span></label>
          <label class="mm-lab-field"><span>v₁ (km/h) =</span><input type="range" data-wp-k="p2" min="20" max="100" step="10" value="${state.motion.p2}" /><span class="mm-lab-val">${state.motion.p2}</span></label>
          <label class="mm-lab-field"><span>v₂ (km/h) =</span><input type="range" data-wp-k="p3" min="20" max="100" step="10" value="${state.motion.p3}" /><span class="mm-lab-val">${state.motion.p3}</span></label>
        `;
      } else if (mode === 'work') {
        slidersWrap.innerHTML = `
          <label class="mm-lab-field"><span>t₁ (h) =</span><input type="range" data-wp-k="p1" min="2" max="12" step="1" value="${state.work.p1}" /><span class="mm-lab-val">${state.work.p1}</span></label>
          <label class="mm-lab-field"><span>t₂ (h) =</span><input type="range" data-wp-k="p2" min="2" max="12" step="1" value="${state.work.p2}" /><span class="mm-lab-val">${state.work.p2}</span></label>
        `;
      } else {
        slidersWrap.innerHTML = `
          <label class="mm-lab-field"><span>m₁ (g) =</span><input type="range" data-wp-k="p1" min="100" max="600" step="50" value="${state.mixture.p1}" /><span class="mm-lab-val">${state.mixture.p1}</span></label>
          <label class="mm-lab-field"><span>c₁ (%) =</span><input type="range" data-wp-k="p2" min="0" max="60" step="5" value="${state.mixture.p2}" /><span class="mm-lab-val">${state.mixture.p2}</span></label>
          <label class="mm-lab-field"><span>m₂ (g) =</span><input type="range" data-wp-k="p3" min="100" max="600" step="50" value="${state.mixture.p3}" /><span class="mm-lab-val">${state.mixture.p3}</span></label>
          <label class="mm-lab-field"><span>c₂ (%) =</span><input type="range" data-wp-k="p4" min="0" max="60" step="5" value="${state.mixture.p4}" /><span class="mm-lab-val">${state.mixture.p4}</span></label>
        `;
      }
      slidersWrap.querySelectorAll('input[data-wp-k]').forEach((inp) => {
        inp.addEventListener('input', () => {
          const k = inp.getAttribute('data-wp-k');
          state[mode][k] = Number(inp.value);
          const valSpan = inp.parentElement?.querySelector('.mm-lab-val');
          if (valSpan) valSpan.textContent = String(inp.value);
          renderView();
        });
      });
    };

    const renderView = () => {
      const s = state[mode];
      const r = computeWordProblemModel(mode, s.p1, s.p2, s.p3, s.p4);

      if (mode === 'motion') {
        if (formulaEl) {
          formulaEl.innerHTML = renderMath(
            `$$(${r.v1} + ${r.v2}) \\cdot t = ${r.distance} \\implies t = \\frac{${r.distance}}{${r.closingSpeed}} = ${r.time.toFixed(2)}\\text{ h}$$`
          );
        }
        if (noteEl) {
          const txtBg = `Първият изминава $s_1 = ${r.s1.toFixed(1)}\\text{ km}$, а вторият $s_2 = ${r.s2.toFixed(1)}\\text{ km}$ (общо $${r.distance}\\text{ km}$).`;
          const txtEn = `Car 1 covers $s_1 = ${r.s1.toFixed(1)}\\text{ km}$ and Car 2 covers $s_2 = ${r.s2.toFixed(1)}\\text{ km}$ (total $${r.distance}\\text{ km}$).`;
          noteEl.innerHTML = renderLabNote(isBg ? txtBg : txtEn);
        }
        if (svgWrap) {
          const roadL = 64, roadR = 616, roadW = roadR - roadL;
          const meetX = roadL + (r.s1 / r.distance) * roadW;
          svgWrap.innerHTML = `
            <svg class="mm-proof-svg" viewBox="0 0 680 188" role="img" aria-label="${isBg ? 'Модел на среща при движение' : 'Meeting motion diagram'}">
              <rect x="0" y="0" width="680" height="188" rx="10" fill="#ffffff" />
              <rect x="14" y="12" width="652" height="164" rx="10" fill="#f7f8fa" stroke="#e3e6ed" />
              <line x1="${roadL}" y1="104" x2="${roadR}" y2="104" stroke="#cbd0dc" stroke-width="8" stroke-linecap="round" />
              <line x1="${roadL}" y1="104" x2="${meetX.toFixed(1)}" y2="104" stroke="#e06d38" stroke-width="8" stroke-linecap="round" />
              <line x1="${meetX.toFixed(1)}" y1="104" x2="${roadR}" y2="104" stroke="#2d7a6e" stroke-width="8" stroke-linecap="round" />
              <circle cx="${roadL}" cy="104" r="7" fill="#c45624" />
              <circle cx="${roadR}" cy="104" r="7" fill="#2d7a6e" />
              <circle cx="${meetX.toFixed(1)}" cy="104" r="9" fill="#1c1e2a" stroke="#ffffff" stroke-width="2" />
              <text x="${roadL}" y="76" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#c45624">v₁ = ${r.v1} km/h →</text>
              <text x="${roadR}" y="76" text-anchor="end" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#2d7a6e">← v₂ = ${r.v2} km/h</text>
              <text x="${((roadL + meetX) / 2).toFixed(1)}" y="132" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="#c45624">s₁ = ${r.s1.toFixed(1)} km</text>
              <text x="${((meetX + roadR) / 2).toFixed(1)}" y="132" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="#2d7a6e">s₂ = ${r.s2.toFixed(1)} km</text>
              <text x="${meetX.toFixed(1)}" y="46" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#1c1e2a">${isBg ? 'Среща' : 'Meet'}: t = ${r.time.toFixed(2)} h</text>
              <text x="340" y="162" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-size="11" fill="#4a4f61">${isBg ? `Общо разстояние S = ${r.distance} km | Скорост на сближаване ${r.closingSpeed} km/h` : `Total distance S = ${r.distance} km | Closing speed ${r.closingSpeed} km/h`}</text>
            </svg>
          `;
        }
        return;
      }

      if (mode === 'work') {
        if (formulaEl) {
          formulaEl.innerHTML = renderMath(
            `$$\\left(\\frac{1}{${r.t1}} + \\frac{1}{${r.t2}}\\right) t = 1 \\implies t = \\frac{${r.t1}\\cdot${r.t2}}{${r.t1} + ${r.t2}} = ${r.time.toFixed(2)}\\text{ h}$$`
          );
        }
        if (noteEl) {
          const txtBg = `Тръба 1 върши $${r.share1Pct.toFixed(1)}\\%$ от работата, а Тръба 2 върши $${r.share2Pct.toFixed(1)}\\%$. Общото време винаги е по-малко и от двете поотделно!`;
          const txtEn = `Pipe 1 completes $${r.share1Pct.toFixed(1)}\\%$ of the tank and Pipe 2 completes $${r.share2Pct.toFixed(1)}\\%$. Combined time is always shorter than either pipe alone!`;
          noteEl.innerHTML = renderLabNote(isBg ? txtBg : txtEn);
        }
        if (svgWrap) {
          const w1 = (r.share1Pct / 100) * 320;
          const w2 = 320 - w1;
          svgWrap.innerHTML = `
            <svg class="mm-proof-svg" viewBox="0 0 680 188" role="img" aria-label="${isBg ? 'Модел за съвместна работа' : 'Combined work rate diagram'}">
              <rect x="0" y="0" width="680" height="188" rx="10" fill="#ffffff" />
              <rect x="14" y="12" width="376" height="164" rx="10" fill="#f7f8fa" stroke="#e3e6ed" />
              <text x="202" y="38" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-size="12" font-weight="700" fill="#1c1e2a">${isBg ? 'Дял от пълния басейн (A = 1)' : 'Share of full tank (A = 1)'}</text>
              <rect x="42" y="58" width="${w1.toFixed(1)}" height="54" rx="6" fill="#e06d38" />
              <rect x="${(42 + w1).toFixed(1)}" y="58" width="${w2.toFixed(1)}" height="54" rx="6" fill="#2d7a6e" />
              <text x="${(42 + w1 / 2).toFixed(1)}" y="90" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#ffffff">${r.share1Pct.toFixed(0)}%</text>
              <text x="${(42 + w1 + w2 / 2).toFixed(1)}" y="90" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#ffffff">${r.share2Pct.toFixed(0)}%</text>
              <text x="42" y="138" font-family="IBM Plex Mono, monospace" font-size="11" fill="#c45624">P₁ = 1/${r.t1} /h</text>
              <text x="362" y="138" text-anchor="end" font-family="IBM Plex Mono, monospace" font-size="11" fill="#2d7a6e">P₂ = 1/${r.t2} /h</text>

              <rect x="406" y="12" width="260" height="164" rx="10" fill="#1c1e2a" />
              <text x="536" y="42" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-size="12" font-weight="700" fill="#86e3d3">${isBg ? 'Съвместно време' : 'Combined Time'}</text>
              <text x="536" y="88" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="22" font-weight="700" fill="#ffffff">t = ${r.time.toFixed(2)} h</text>
              <text x="536" y="126" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" fill="#f3a683">P = 1/${r.t1} + 1/${r.t2} = ${r.combinedRate.toFixed(3)} /h</text>
              <text x="536" y="152" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10.5" fill="#c7cbd8">t &lt; min(${r.t1}, ${r.t2}) = ${Math.min(r.t1, r.t2)} h</text>
            </svg>
          `;
        }
        return;
      }

      // Mixture mode
      if (formulaEl) {
        formulaEl.innerHTML = renderMath(
          `$$c = \\frac{${r.c1}\\%\\cdot${r.m1} + ${r.c2}\\%\\cdot${r.m2}}{${r.m1} + ${r.m2}} = \\frac{${r.totalSolute.toFixed(1)}\\text{ g}}{${r.totalMass}\\text{ g}} = ${r.finalConcPct.toFixed(1)}\\%$$`
        );
      }
      if (noteEl) {
        const txtBg = `Разтвор 1 внася $${r.solute1.toFixed(1)}\\text{ g}$ чисто вещество, Разтвор 2 внася $${r.solute2.toFixed(1)}\\text{ g}$. Общо $${r.totalSolute.toFixed(1)}\\text{ g}$ в $${r.totalMass}\\text{ g}$ смес.`;
        const txtEn = `Solution 1 brings $${r.solute1.toFixed(1)}\\text{ g}$ pure solute and Solution 2 brings $${r.solute2.toFixed(1)}\\text{ g}$, totaling $${r.totalSolute.toFixed(1)}\\text{ g}$ in $${r.totalMass}\\text{ g}$.`;
        noteEl.innerHTML = renderLabNote(isBg ? txtBg : txtEn);
      }
      if (svgWrap) {
        const beaker = (x, label, mass, conc, solute, fill) => {
          const h = Math.max(12, Math.min(82, (conc / 65) * 82));
          return `
            <rect x="${x}" y="46" width="128" height="90" rx="8" fill="#eef1f6" stroke="#1c1e2a" stroke-width="2" />
            <rect x="${x + 2}" y="${134 - h}" width="124" height="${h}" rx="6" fill="${fill}" opacity="0.86" />
            <text x="${x + 64}" y="34" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-size="11.5" font-weight="700" fill="#1c1e2a">${label}</text>
            <rect x="${x + 30}" y="66" width="68" height="26" rx="7" fill="#ffffff" stroke="${fill}" stroke-width="1.6" />
            <text x="${x + 64}" y="84" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="13.5" font-weight="700" fill="#1c1e2a">${conc.toFixed(1)}%</text>
            <text x="${x + 64}" y="156" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10.5" fill="#4a4f61">${mass} g (${solute.toFixed(1)} g)</text>
          `;
        };
        svgWrap.innerHTML = `
          <svg class="mm-proof-svg" viewBox="0 0 680 184" role="img" aria-label="${isBg ? 'Модел за смесване на разтвори' : 'Solution mixing diagram'}">
            <rect x="0" y="0" width="680" height="184" rx="10" fill="#ffffff" />
            <rect x="14" y="10" width="652" height="164" rx="10" fill="#f7f8fa" stroke="#e3e6ed" />
            ${beaker(44, isBg ? 'Разтвор 1' : 'Solution 1', r.m1, r.c1, r.solute1, '#e06d38')}
            <text x="206" y="98" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="22" font-weight="700" fill="#1c1e2a">+</text>
            ${beaker(240, isBg ? 'Разтвор 2' : 'Solution 2', r.m2, r.c2, r.solute2, '#2d7a6e')}
            <text x="414" y="98" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="22" font-weight="700" fill="#1c1e2a">=</text>
            ${beaker(460, isBg ? 'Нова смес' : 'Final Mix', r.totalMass, r.finalConcPct, r.totalSolute, '#1c1e2a')}
          </svg>
        `;
      }
    };

    modeBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        mode = btn.getAttribute('data-wp-mode') || 'motion';
        modeBtns.forEach((b) => b.classList.toggle('is-active', b === btn));
        renderSliders();
        renderView();
      });
    });
    renderSliders();
    renderView();
    return;
  }
}
