// Pure math helpers and interactive labs for Foundational Math Batch 7 (6 lessons: 133–138):
// 1. units-conversion-lab (units-and-metric-conversions)
// 2. lcm-divisibility-lab (lcm-and-divisibility-rules)
// 3. radicals-lab (square-roots-and-rationalization)
// 4. right-triangle-metric-lab (right-triangle-metric-relations)
// 5. heron-area-lab (heron-formula-and-triangle-area)
// 6. factoring-rational-lab (factoring-and-rational-expressions)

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

function primeFactorList(nIn) {
  let n = Math.max(2, Math.round(nIn));
  const list = [];
  let d = 2;
  while (d * d <= n) {
    while (n % d === 0) {
      list.push(d);
      n /= d;
    }
    d += d === 2 ? 1 : 2;
  }
  if (n > 1) list.push(n);
  return list;
}

function fmtNum(v, maxDec = 3) {
  if (!Number.isFinite(v)) return '—';
  const rounded = Number(v.toFixed(maxDec));
  return Object.is(rounded, -0) ? '0' : String(rounded);
}

// ============================================================================
// 1. Units of Measurement & Scaling Lab (units-conversion-lab)
// ============================================================================

export function computeUnitConversion(modeIn, valueIn) {
  const validModes = ['length', 'area', 'volume', 'speed'];
  const mode = validModes.includes(modeIn) ? modeIn : 'area';
  const raw = Number(valueIn);
  const val = Number.isFinite(raw) ? Math.max(0.1, Math.min(500, raw)) : 2.5;

  if (mode === 'length') {
    const m = val;
    return {
      mode,
      input: m,
      kPower: 1,
      baseFactor: 100,
      results: {
        km: Number((m / 1000).toFixed(6)),
        m: Number(m.toFixed(4)),
        dm: Number((m * 10).toFixed(4)),
        cm: Number((m * 100).toFixed(4)),
        mm: Number((m * 1000).toFixed(4)),
      },
    };
  }

  if (mode === 'area') {
    const m2 = val;
    return {
      mode,
      input: m2,
      kPower: 2,
      baseFactor: 10000,
      results: {
        ha: Number((m2 / 10000).toFixed(6)),
        are: Number((m2 / 100).toFixed(5)),
        m2: Number(m2.toFixed(4)),
        dm2: Number((m2 * 100).toFixed(4)),
        cm2: Number((m2 * 10000).toFixed(2)),
      },
    };
  }

  if (mode === 'volume') {
    const m3 = val;
    return {
      mode,
      input: m3,
      kPower: 3,
      baseFactor: 1000,
      results: {
        m3: Number(m3.toFixed(4)),
        liters: Number((m3 * 1000).toFixed(3)),
        cm3: Number((m3 * 1000000).toFixed(1)),
      },
    };
  }

  // speed: input in km/h
  const kmh = val;
  const ms = Number((kmh / 3.6).toFixed(4));
  const mPerMin = Number(((kmh * 1000) / 60).toFixed(3));
  return {
    mode: 'speed',
    input: kmh,
    kPower: 1,
    baseFactor: 3.6,
    results: {
      kmh: Number(kmh.toFixed(3)),
      ms,
      mPerMin,
    },
  };
}

// ============================================================================
// 2. LCM, GCD & Divisibility Rules Lab (lcm-divisibility-lab)
// ============================================================================

export function computeLcmDivisibility(aIn, bIn) {
  const clamp = (v, fb) => {
    const r = Math.round(Number(v));
    return Number.isFinite(r) ? Math.max(2, Math.min(999, r)) : fb;
  };
  const a = clamp(aIn, 24);
  const b = clamp(bIn, 36);

  const fa = primeFactorList(a);
  const fb = primeFactorList(b);

  const countMap = (arr) => {
    const m = new Map();
    arr.forEach((p) => m.set(p, (m.get(p) || 0) + 1));
    return m;
  };
  const ma = countMap(fa);
  const mb = countMap(fb);
  const allPrimes = Array.from(new Set([...ma.keys(), ...mb.keys()])).sort((x, y) => x - y);

  const shared = [];
  const onlyA = [];
  const onlyB = [];
  for (const p of allPrimes) {
    const ca = ma.get(p) || 0;
    const cb = mb.get(p) || 0;
    const mn = Math.min(ca, cb);
    for (let i = 0; i < mn; i++) shared.push(p);
    for (let i = 0; i < ca - mn; i++) onlyA.push(p);
    for (let i = 0; i < cb - mn; i++) onlyB.push(p);
  }

  const g = gcdInt(a, b);
  const l = (a / g) * b;
  const prod = a * b;

  // Divisibility rules breakdown for a
  const digits = String(a).split('').map(Number);
  const digitSum = digits.reduce((s, d) => s + d, 0);
  const altSum = digits
    .slice()
    .reverse()
    .reduce((s, d, idx) => s + (idx % 2 === 0 ? d : -d), 0);
  const lastDigit = a % 10;
  const lastTwo = a % 100;

  const rules = [
    { d: 2, ok: a % 2 === 0 },
    { d: 3, ok: a % 3 === 0 },
    { d: 4, ok: a % 4 === 0 },
    { d: 5, ok: a % 5 === 0 },
    { d: 6, ok: a % 6 === 0 },
    { d: 9, ok: a % 9 === 0 },
    { d: 10, ok: a % 10 === 0 },
    { d: 11, ok: a % 11 === 0 },
  ];

  return {
    a,
    b,
    factorsA: fa,
    factorsB: fb,
    shared,
    onlyA,
    onlyB,
    gcd: g,
    lcm: l,
    product: prod,
    productMatches: g * l === prod,
    coprime: g === 1,
    digitSum,
    altSum,
    lastDigit,
    lastTwo,
    rules,
  };
}

// ============================================================================
// 3. Square Roots & Rationalization Lab (radicals-lab)
// ============================================================================

export function computeRadicalSimplify(modeIn, params = {}) {
  const mode = modeIn === 'rationalize' ? 'rationalize' : 'simplify';

  if (mode === 'simplify') {
    const rawN = Math.round(Number(params.n));
    const n = Number.isFinite(rawN) ? Math.max(2, Math.min(200, rawN)) : 72;
    let k = 1;
    let m = n;
    for (let d = 2; d * d <= m; d++) {
      while (m % (d * d) === 0) {
        k *= d;
        m /= d * d;
      }
    }
    return {
      mode: 'simplify',
      n,
      k,
      kSq: k * k,
      m,
      isPerfectSquare: m === 1,
      isAlreadySimplified: k === 1,
      decimal: Number(Math.sqrt(n).toFixed(5)),
    };
  }

  // rationalize p / (sqrt(a) +/- sqrt(b))
  const clamp = (v, lo, hi, fb) => {
    const r = Math.round(Number(v));
    return Number.isFinite(r) ? Math.max(lo, Math.min(hi, r)) : fb;
  };
  const p = clamp(params.p, 1, 18, 6);
  const a = clamp(params.a, 2, 15, 5);
  let b = clamp(params.b, 1, 14, 2);
  if (a === b) b = a === 2 ? 1 : a - 1;
  const sign = params.sign === '+' ? '+' : '-';
  const conjSign = sign === '+' ? '-' : '+';

  const rawDen = a - b;
  const g = gcdInt(p, Math.abs(rawDen));
  let numCoeff = p / g;
  let denSimp = rawDen / g;
  if (denSimp < 0) {
    numCoeff = -numCoeff;
    denSimp = -denSimp;
  }

  const denomVal = sign === '+' ? Math.sqrt(a) + Math.sqrt(b) : Math.sqrt(a) - Math.sqrt(b);
  const decimal = Number((p / denomVal).toFixed(5));

  return {
    mode: 'rationalize',
    p,
    a,
    b,
    sign,
    conjSign,
    rawDen,
    gcd: g,
    numCoeff,
    denSimp,
    decimal,
  };
}

// ============================================================================
// 4. Right Triangle Metric Relations Lab (right-triangle-metric-lab)
// ============================================================================

export function computeRightTriangleMetrics(a1In, b1In) {
  const clamp = (v, fb) => {
    const r = Number(v);
    return Number.isFinite(r) ? Math.max(1, Math.min(12, Number(r.toFixed(2)))) : fb;
  };
  const a1 = clamp(a1In, 4);
  const b1 = clamp(b1In, 9);
  const c = Number((a1 + b1).toFixed(4));
  const hc = Number(Math.sqrt(a1 * b1).toFixed(4));
  const a = Number(Math.sqrt(c * a1).toFixed(4));
  const b = Number(Math.sqrt(c * b1).toFixed(4));
  const mc = Number((c / 2).toFixed(4));
  const area = Number(((c * hc) / 2).toFixed(4));
  const alphaDeg = Number(((Math.atan2(a, b) * 180) / Math.PI).toFixed(2));
  const betaDeg = Number((90 - alphaDeg).toFixed(2));

  // Verify identities
  const altIdentityErr = Math.abs(hc * hc - a1 * b1);
  const pythErr = Math.abs(a * a + b * b - c * c);

  return {
    a1,
    b1,
    c,
    hc,
    a,
    b,
    mc,
    area,
    alphaDeg,
    betaDeg,
    altIdentityOk: altIdentityErr < 1e-2,
    pythOk: pythErr < 1e-2,
  };
}

// ============================================================================
// 5. Heron's Formula & Triangle Area Lab (heron-area-lab)
// ============================================================================

export function computeHeronTriangle(aIn, bIn, cIn) {
  const clamp = (v, fb) => {
    const r = Number(v);
    return Number.isFinite(r) ? Math.max(1, Math.min(20, Number(r.toFixed(1)))) : fb;
  };
  const a = clamp(aIn, 13);
  const b = clamp(bIn, 14);
  const c = clamp(cIn, 15);

  const valid = a + b > c + 1e-6 && a + c > b + 1e-6 && b + c > a + 1e-6;
  const perimeter = Number((a + b + c).toFixed(3));
  const p = Number((perimeter / 2).toFixed(4));

  if (!valid) {
    return {
      a,
      b,
      c,
      valid: false,
      perimeter,
      p,
      area: 0,
      r: 0,
      R: 0,
      ha: 0,
      hb: 0,
      hc: 0,
      coords: null,
    };
  }

  const prod = p * (p - a) * (p - b) * (p - c);
  const area = Number(Math.sqrt(Math.max(0, prod)).toFixed(4));
  const r = Number((area / p).toFixed(4));
  const R = Number(((a * b * c) / (4 * area)).toFixed(4));
  const ha = Number(((2 * area) / a).toFixed(4));
  const hb = Number(((2 * area) / b).toFixed(4));
  const hc = Number(((2 * area) / c).toFixed(4));

  // Place A=(0,0), B=(c,0), C=(cx, cy) with |AC|=b, |BC|=a
  const cx = (b * b + c * c - a * a) / (2 * c);
  const cy = Math.sqrt(Math.max(0, b * b - cx * cx));
  const ix = (a * 0 + b * c + c * cx) / perimeter;
  const iy = (a * 0 + b * 0 + c * cy) / perimeter;

  return {
    a,
    b,
    c,
    valid: true,
    perimeter,
    p,
    pa: Number((p - a).toFixed(4)),
    pb: Number((p - b).toFixed(4)),
    pc: Number((p - c).toFixed(4)),
    area,
    r,
    R,
    ha,
    hb,
    hc,
    coords: {
      A: { x: 0, y: 0 },
      B: { x: c, y: 0 },
      C: { x: cx, y: cy },
      I: { x: ix, y: iy },
      D: { x: cx, y: 0 },
    },
  };
}

// ============================================================================
// 6. Factoring Polynomials & Algebraic Fractions Lab (factoring-rational-lab)
// ============================================================================

export function computeRationalExpression(r1In, cIn, r3In, x0In) {
  const clampInt = (v, lo, hi, fb) => {
    const r = Math.round(Number(v));
    return Number.isFinite(r) ? Math.max(lo, Math.min(hi, r)) : fb;
  };
  const r1 = clampInt(r1In, -4, 4, -3);
  const c = clampInt(cIn, -4, 4, 3);
  let r3 = clampInt(r3In, -4, 4, 2);
  if (r3 === c) r3 = c === 4 ? 3 : c + 1;
  const rawX0 = Number(x0In);
  const x0 = Number.isFinite(rawX0) ? Math.max(-5, Math.min(5, Number(rawX0.toFixed(1)))) : 0;

  // Expanded coefficients of (x - r1)(x - c) = x^2 + numB*x + numC
  const numB = -(r1 + c);
  const numC = r1 * c;
  // Expanded coefficients of (x - c)(x - r3) = x^2 + denB*x + denC
  const denB = -(c + r3);
  const denC = c * r3;

  const holeY = Number(((c - r1) / (c - r3)).toFixed(4));
  const atHole = Math.abs(x0 - c) < 1e-6;
  const atPole = Math.abs(x0 - r3) < 1e-6;

  let status = 'defined';
  let originalVal = null;
  let simplifiedVal = null;
  if (atPole) {
    status = 'pole';
  } else if (atHole) {
    status = 'hole';
    simplifiedVal = holeY;
  } else {
    const val = (x0 - r1) / (x0 - r3);
    originalVal = Number(val.toFixed(4));
    simplifiedVal = originalVal;
  }

  return {
    r1,
    c,
    r3,
    x0,
    numB,
    numC,
    denB,
    denC,
    excluded: [c, r3].sort((u, v) => u - v),
    hole: { x: c, y: holeY },
    asymptoteX: r3,
    status,
    originalVal,
    simplifiedVal,
  };
}

// ============================================================================
// Format helpers for polynomial LaTeX
// ============================================================================

function formatLinearFactor(root) {
  if (root === 0) return 'x';
  return root > 0 ? `(x - ${root})` : `(x + ${Math.abs(root)})`;
}

function formatQuadExpanded(b, c) {
  let s = 'x^2';
  if (b === 1) s += ' + x';
  else if (b === -1) s += ' - x';
  else if (b > 0) s += ` + ${b}x`;
  else if (b < 0) s += ` - ${Math.abs(b)}x`;

  if (c > 0) s += ` + ${c}`;
  else if (c < 0) s += ` - ${Math.abs(c)}`;
  return s;
}

// ============================================================================
// Markup Renderer
// ============================================================================

export function renderCompleteness7InteractiveMarkup(type, headerHtml, lang) {
  const isBg = lang !== 'en';

  if (type === 'units-conversion-lab') {
    return `
      <section class="mm-lab" data-lab-type="${type}">
        ${headerHtml}
        <div class="mm-lab-presets" role="group" aria-label="${isBg ? 'Избор на величина' : 'Quantity mode'}">
          <button type="button" class="mm-lab-preset" data-unit-mode="length">${isBg ? 'Дължина (k)' : 'Length (k)'}</button>
          <button type="button" class="mm-lab-preset is-active" data-unit-mode="area">${isBg ? 'Лице (k²)' : 'Area (k²)'}</button>
          <button type="button" class="mm-lab-preset" data-unit-mode="volume">${isBg ? 'Обем и литри (k³)' : 'Volume & Liters (k³)'}</button>
          <button type="button" class="mm-lab-preset" data-unit-mode="speed">${isBg ? 'Скорост (km/h ↔ m/s)' : 'Speed (km/h ↔ m/s)'}</button>
        </div>
        <div class="mm-lab-controls">
          <label class="mm-lab-field">
            <span id="mm-unit-slider-label">${isBg ? 'Стойност' : 'Value'}: <strong class="mm-lab-val" id="mm-unit-val">2.4</strong></span>
            <input type="range" id="mm-unit-slider" min="0.5" max="12" step="0.1" value="2.4" />
          </label>
        </div>
        <div id="mm-unit-svg-wrap" class="mm-lab-stage"></div>
        <div class="mm-lab-result">
          <div id="mm-unit-formula" class="mm-lab-formula"></div>
          <div id="mm-unit-note" class="mm-lab-note"></div>
        </div>
      </section>
    `;
  }

  if (type === 'lcm-divisibility-lab') {
    return `
      <section class="mm-lab" data-lab-type="${type}">
        ${headerHtml}
        <div class="mm-lab-presets" role="group" aria-label="${isBg ? 'Примери' : 'Presets'}">
          <button type="button" class="mm-lab-preset is-active" data-lcm-preset="24,36">24 &amp; 36</button>
          <button type="button" class="mm-lab-preset" data-lcm-preset="18,30">18 &amp; 30</button>
          <button type="button" class="mm-lab-preset" data-lcm-preset="8,9">${isBg ? '8 и 9 (вз. прости)' : '8 & 9 (coprime)'}</button>
          <button type="button" class="mm-lab-preset" data-lcm-preset="396,132">396 &amp; 132</button>
        </div>
        <div class="mm-lab-controls">
          <label class="mm-lab-field">
            <span>${isBg ? 'Първо число a' : 'First number a'}: <strong class="mm-lab-val" id="mm-lcm-a-val">24</strong></span>
            <input type="range" id="mm-lcm-a" min="2" max="120" step="1" value="24" />
          </label>
          <label class="mm-lab-field">
            <span>${isBg ? 'Второ число b' : 'Second number b'}: <strong class="mm-lab-val" id="mm-lcm-b-val">36</strong></span>
            <input type="range" id="mm-lcm-b" min="2" max="120" step="1" value="36" />
          </label>
        </div>
        <div id="mm-lcm-svg-wrap" class="mm-lab-stage"></div>
        <div class="mm-lab-result">
          <div id="mm-lcm-formula" class="mm-lab-formula"></div>
          <div id="mm-lcm-note" class="mm-lab-note"></div>
        </div>
      </section>
    `;
  }

  if (type === 'radicals-lab') {
    return `
      <section class="mm-lab" data-lab-type="${type}">
        ${headerHtml}
        <div class="mm-lab-presets" role="group" aria-label="${isBg ? 'Режим' : 'Mode'}">
          <button type="button" class="mm-lab-preset is-active" data-rad-mode="simplify">${isBg ? 'Опростяване √N = k√m' : 'Simplify √N = k√m'}</button>
          <button type="button" class="mm-lab-preset" data-rad-mode="rationalize">${isBg ? 'Рационализиране p / (√a ± √b)' : 'Rationalize p / (√a ± √b)'}</button>
        </div>
        <div id="mm-rad-controls-simplify" class="mm-lab-controls">
          <label class="mm-lab-field">
            <span>${isBg ? 'Подкоренно число N' : 'Radicand N'}: <strong class="mm-lab-val" id="mm-rad-n-val">72</strong></span>
            <input type="range" id="mm-rad-n" min="2" max="180" step="1" value="72" />
          </label>
          <div class="mm-lab-presets">
            <button type="button" class="mm-lab-preset" data-rad-n="48">√48</button>
            <button type="button" class="mm-lab-preset" data-rad-n="72">√72</button>
            <button type="button" class="mm-lab-preset" data-rad-n="75">√75</button>
            <button type="button" class="mm-lab-preset" data-rad-n="64">√64</button>
          </div>
        </div>
        <div id="mm-rad-controls-rat" class="mm-lab-controls" style="display:none">
          <label class="mm-lab-field">
            <span>p = <strong class="mm-lab-val" id="mm-rad-p-val">6</strong></span>
            <input type="range" id="mm-rad-p" min="1" max="12" step="1" value="6" />
          </label>
          <label class="mm-lab-field">
            <span>a = <strong class="mm-lab-val" id="mm-rad-a-val">5</strong></span>
            <input type="range" id="mm-rad-a" min="2" max="12" step="1" value="5" />
          </label>
          <label class="mm-lab-field">
            <span>b = <strong class="mm-lab-val" id="mm-rad-b-val">2</strong></span>
            <input type="range" id="mm-rad-b" min="1" max="11" step="1" value="2" />
          </label>
          <div class="mm-lab-presets">
            <button type="button" class="mm-lab-preset is-active" data-rad-sign="-">√a − √b</button>
            <button type="button" class="mm-lab-preset" data-rad-sign="+">√a + √b</button>
          </div>
        </div>
        <div id="mm-rad-svg-wrap" class="mm-lab-stage"></div>
        <div class="mm-lab-result">
          <div id="mm-rad-formula" class="mm-lab-formula"></div>
          <div id="mm-rad-note" class="mm-lab-note"></div>
        </div>
      </section>
    `;
  }

  if (type === 'right-triangle-metric-lab') {
    return `
      <section class="mm-lab" data-lab-type="${type}">
        ${headerHtml}
        <div class="mm-lab-presets" role="group" aria-label="${isBg ? 'Специални триъгълници' : 'Special right triangles'}">
          <button type="button" class="mm-lab-preset is-active" data-rt-preset="4,9">${isBg ? 'a₁=4, b₁=9 (h=6)' : 'a₁=4, b₁=9 (h=6)'}</button>
          <button type="button" class="mm-lab-preset" data-rt-preset="1.8,3.2">3–4–5</button>
          <button type="button" class="mm-lab-preset" data-rt-preset="2,6">30°–60°–90°</button>
          <button type="button" class="mm-lab-preset" data-rt-preset="5,5">45°–45°–90°</button>
        </div>
        <div class="mm-lab-controls">
          <label class="mm-lab-field">
            <span>${isBg ? 'Проекция a₁ = BD' : 'Projection a₁ = BD'}: <strong class="mm-lab-val" id="mm-rt-a1-val">4</strong></span>
            <input type="range" id="mm-rt-a1" min="1" max="10" step="0.2" value="4" />
          </label>
          <label class="mm-lab-field">
            <span>${isBg ? 'Проекция b₁ = AD' : 'Projection b₁ = AD'}: <strong class="mm-lab-val" id="mm-rt-b1-val">9</strong></span>
            <input type="range" id="mm-rt-b1" min="1" max="10" step="0.2" value="9" />
          </label>
        </div>
        <div id="mm-rt-svg-wrap" class="mm-lab-stage"></div>
        <div class="mm-lab-result">
          <div id="mm-rt-formula" class="mm-lab-formula"></div>
          <div id="mm-rt-note" class="mm-lab-note"></div>
        </div>
      </section>
    `;
  }

  if (type === 'heron-area-lab') {
    return `
      <section class="mm-lab" data-lab-type="${type}">
        ${headerHtml}
        <div class="mm-lab-presets" role="group" aria-label="${isBg ? 'Примери' : 'Presets'}">
          <button type="button" class="mm-lab-preset is-active" data-heron-preset="13,14,15">13–14–15 (S=84)</button>
          <button type="button" class="mm-lab-preset" data-heron-preset="3,4,5">3–4–5 (S=6)</button>
          <button type="button" class="mm-lab-preset" data-heron-preset="5,5,6">5–5–6 (S=12)</button>
          <button type="button" class="mm-lab-preset" data-heron-preset="8,8,8">${isBg ? 'Равностранен 8–8–8' : 'Equilateral 8–8–8'}</button>
        </div>
        <div class="mm-lab-controls">
          <label class="mm-lab-field">
            <span>a = <strong class="mm-lab-val" id="mm-heron-a-val">13</strong></span>
            <input type="range" id="mm-heron-a" min="2" max="18" step="1" value="13" />
          </label>
          <label class="mm-lab-field">
            <span>b = <strong class="mm-lab-val" id="mm-heron-b-val">14</strong></span>
            <input type="range" id="mm-heron-b" min="2" max="18" step="1" value="14" />
          </label>
          <label class="mm-lab-field">
            <span>c = <strong class="mm-lab-val" id="mm-heron-c-val">15</strong></span>
            <input type="range" id="mm-heron-c" min="2" max="18" step="1" value="15" />
          </label>
        </div>
        <div id="mm-heron-svg-wrap" class="mm-lab-stage"></div>
        <div class="mm-lab-result">
          <div id="mm-heron-formula" class="mm-lab-formula"></div>
          <div id="mm-heron-note" class="mm-lab-note"></div>
        </div>
      </section>
    `;
  }

  if (type === 'factoring-rational-lab') {
    return `
      <section class="mm-lab" data-lab-type="${type}">
        ${headerHtml}
        <div class="mm-lab-presets" role="group" aria-label="${isBg ? 'Примери' : 'Presets'}">
          <button type="button" class="mm-lab-preset is-active" data-rat-preset="-3,3,2,3">${isBg ? 'Дупка при x = 3' : 'Hole at x = 3'}</button>
          <button type="button" class="mm-lab-preset" data-rat-preset="1,-2,3,-2">${isBg ? 'Дупка при x = −2' : 'Hole at x = −2'}</button>
          <button type="button" class="mm-lab-preset" data-rat-preset="-3,3,2,2">${isBg ? 'Полюс при x = 2' : 'Pole at x = 2'}</button>
          <button type="button" class="mm-lab-preset" data-rat-preset="-3,3,2,0">${isBg ? 'Обикновена точка x = 0' : 'Regular point x = 0'}</button>
        </div>
        <div class="mm-lab-controls">
          <label class="mm-lab-field">
            <span>${isBg ? 'Корен r₁ (числител)' : 'Numerator root r₁'}: <strong class="mm-lab-val" id="mm-rat-r1-val">-3</strong></span>
            <input type="range" id="mm-rat-r1" min="-4" max="4" step="1" value="-3" />
          </label>
          <label class="mm-lab-field">
            <span>${isBg ? 'Общ множител c (дупка)' : 'Shared root c (hole)'}: <strong class="mm-lab-val" id="mm-rat-c-val">3</strong></span>
            <input type="range" id="mm-rat-c" min="-4" max="4" step="1" value="3" />
          </label>
          <label class="mm-lab-field">
            <span>${isBg ? 'Полюс r₃ (асимптота)' : 'Pole r₃ (asymptote)'}: <strong class="mm-lab-val" id="mm-rat-r3-val">2</strong></span>
            <input type="range" id="mm-rat-r3" min="-4" max="4" step="1" value="2" />
          </label>
          <label class="mm-lab-field">
            <span>${isBg ? 'Пробна точка x₀' : 'Test point x₀'}: <strong class="mm-lab-val" id="mm-rat-x0-val">3</strong></span>
            <input type="range" id="mm-rat-x0" min="-4" max="4" step="0.5" value="3" />
          </label>
        </div>
        <div id="mm-rat-svg-wrap" class="mm-lab-stage"></div>
        <div class="mm-lab-result">
          <div id="mm-rat-formula" class="mm-lab-formula"></div>
          <div id="mm-rat-note" class="mm-lab-note"></div>
        </div>
      </section>
    `;
  }

  return '';
}

// ============================================================================
// Interactive Binder
// ============================================================================

export function bindCompleteness7InteractiveLab(type, lang, renderMath, renderLabNote) {
  const isBg = lang !== 'en';

  // 1. Units of Measurement Lab
  if (type === 'units-conversion-lab') {
    let mode = 'area';
    const slider = document.getElementById('mm-unit-slider');
    const valEl = document.getElementById('mm-unit-val');
    const lblEl = document.getElementById('mm-unit-slider-label');
    const svgWrap = document.getElementById('mm-unit-svg-wrap');
    const formulaEl = document.getElementById('mm-unit-formula');
    const noteEl = document.getElementById('mm-unit-note');

    const syncSliderRange = () => {
      if (!slider) return;
      if (mode === 'speed') {
        slider.min = '18';
        slider.max = '180';
        slider.step = '9';
        slider.value = '90';
      } else if (mode === 'volume') {
        slider.min = '0.2';
        slider.max = '5';
        slider.step = '0.2';
        slider.value = '1.2';
      } else if (mode === 'length') {
        slider.min = '0.5';
        slider.max = '25';
        slider.step = '0.5';
        slider.value = '3.5';
      } else {
        slider.min = '0.4';
        slider.max = '10';
        slider.step = '0.2';
        slider.value = '2.4';
      }
    };

    const update = () => {
      const v = Number(slider?.value ?? 2.4);
      const res = computeUnitConversion(mode, v);
      const unitUnit = mode === 'length' ? 'm' : mode === 'area' ? 'm²' : mode === 'volume' ? 'm³' : 'km/h';
      if (lblEl) {
        const prefix =
          mode === 'length'
            ? (isBg ? 'Дължина' : 'Length')
            : mode === 'area'
              ? (isBg ? 'Лице' : 'Area')
              : mode === 'volume'
                ? (isBg ? 'Обем' : 'Volume')
                : (isBg ? 'Скорост' : 'Speed');
        lblEl.innerHTML = `${prefix}: <strong class="mm-lab-val" id="mm-unit-val">${fmtNum(v, 2)} ${unitUnit}</strong>`;
      } else if (valEl) {
        valEl.textContent = `${fmtNum(v, 2)} ${unitUnit}`;
      }

      let svgHtml = '';
      let latex = '';
      let note = '';

      if (mode === 'length') {
        const { km, m, dm, cm, mm } = res.results;
        const steps = [
          { u: 'km', val: fmtNum(km, 4), col: '#626778' },
          { u: 'm', val: fmtNum(m, 2), col: '#e06d38' },
          { u: 'dm', val: fmtNum(dm, 1), col: '#2d7a6e' },
          { u: 'cm', val: fmtNum(cm, 0), col: '#2b5ca8' },
          { u: 'mm', val: fmtNum(mm, 0), col: '#1c1e2a' },
        ];
        const boxes = steps
          .map((st, idx) => {
            const x = 32 + idx * 124;
            const y = 130 - idx * 18;
            const arrow =
              idx < steps.length - 1
                ? `<text x="${x + 110}" y="${y + 20}" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10.5" font-weight="700" fill="#e06d38">${idx === 0 ? '×1000' : '×10'}</text>`
                : '';
            return `
              <rect x="${x}" y="${y}" width="96" height="54" rx="9" fill="${idx === 1 ? '#fef3ec' : '#f7f8fa'}" stroke="${st.col}" stroke-width="${idx === 1 ? 2.2 : 1.4}" />
              <text x="${x + 48}" y="${y + 22}" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="800" fill="${st.col}">${st.val}</text>
              <text x="${x + 48}" y="${y + 41}" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#626778">${st.u}</text>
              ${arrow}
            `;
          })
          .join('');
        svgHtml = `<svg class="mm-lab-svg" viewBox="0 0 660 212" role="img" aria-label="Length conversion ladder"><rect width="660" height="212" rx="10" fill="#ffffff" />${boxes}<text x="330" y="200" text-anchor="middle" font-family="Manrope, sans-serif" font-size="11.5" font-weight="700" fill="#626778">${isBg ? 'Към по-малка единица умножаваме по степени на 10 (запетаята се мести надясно)' : 'Converting to smaller units multiplies by powers of 10 (decimal shifts right)'}</text></svg>`;
        latex = String.raw`${fmtNum(m, 2)}\text{ m} = ${fmtNum(dm, 1)}\text{ dm} = ${fmtNum(cm, 0)}\text{ cm} = ${fmtNum(mm, 0)}\text{ mm} = ${fmtNum(km, 4)}\text{ km}`;
        note = isBg
          ? `При линейни единици коефициентът е на **първа степен** ($k^1$): $1\\text{ m} = 10\\text{ dm} = 100\\text{ cm} = 1000\\text{ mm}$.`
          : `Linear units scale to the **first power** ($k^1$): $1\\text{ m} = 10\\text{ dm} = 100\\text{ cm} = 1000\\text{ mm}$.`;
      } else if (mode === 'area') {
        const { m2, dm2, cm2, are } = res.results;
        // Draw 10x10 grid showing 1 m² = 100 dm² (and callout 10,000 cm²)
        let gridLines = '';
        for (let i = 1; i < 10; i++) {
          const pos = i * 14;
          gridLines += `<line x1="${44 + pos}" y1="32" x2="${44 + pos}" y2="172" stroke="#d5dae5" stroke-width="0.9" />`;
          gridLines += `<line x1="44" y1="${32 + pos}" x2="184" y2="${32 + pos}" stroke="#d5dae5" stroke-width="0.9" />`;
        }
        svgHtml = `
          <svg class="mm-lab-svg" viewBox="0 0 660 212" role="img" aria-label="Area k-squared scaling">
            <rect width="660" height="212" rx="10" fill="#ffffff" />
            <rect x="44" y="32" width="140" height="140" fill="#eef7f5" stroke="#2d7a6e" stroke-width="2" />
            ${gridLines}
            <rect x="44" y="32" width="14" height="14" fill="#e06d38" />
            <text x="114" y="23" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#2d7a6e">1 m = 10 dm = 100 cm</text>
            <text x="114" y="192" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="#c45624">10 × 10 = 100 dm²</text>
            <rect x="224" y="28" width="406" height="156" rx="11" fill="#f7f8fa" stroke="#e3e6ed" />
            <text x="427" y="54" text-anchor="middle" font-family="Manrope, sans-serif" font-size="12.5" font-weight="800" fill="#1c1e2a">${isBg ? 'Мащабиране на лице: k² (10² = 100, 100² = 10 000)' : 'Area scaling factor: k² (10² = 100, 100² = 10,000)'}</text>
            <rect x="244" y="68" width="176" height="44" rx="8" fill="#fef3ec" stroke="#e06d38" />
            <text x="332" y="95" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="13" font-weight="800" fill="#c45624">${fmtNum(dm2, 1)} dm²</text>
            <rect x="434" y="68" width="176" height="44" rx="8" fill="#eef7f5" stroke="#2d7a6e" />
            <text x="522" y="95" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="13" font-weight="800" fill="#2d7a6e">${fmtNum(cm2, 0)} cm²</text>
            <rect x="244" y="124" width="366" height="44" rx="8" fill="#1c1e2a" />
            <text x="427" y="151" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12.5" font-weight="700" fill="#86e3d3">${fmtNum(m2, 2)} m² = ${fmtNum(are, 4)} a (×100² → cm²)</text>
          </svg>`;
        latex = String.raw`${fmtNum(m2, 2)}\text{ m}^2 = ${fmtNum(dm2, 1)}\text{ dm}^2 = ${fmtNum(cm2, 0)}\text{ cm}^2`;
        note = isBg
          ? `Понеже $1\\text{ m} = 100\\text{ cm}$, квадратът съдържа $100 \\times 100 = 10\\,000$ квадратни сантиметра, затова умножаваме **$${fmtNum(m2, 2)} \\cdot 10\\,000 = ${fmtNum(cm2, 0)}\\text{ cm}^2$**.`
          : `Because $1\\text{ m} = 100\\text{ cm}$, a square meter holds $100 \\times 100 = 10\\,000$ square centimeters: **$${fmtNum(m2, 2)} \\cdot 10\\,000 = ${fmtNum(cm2, 0)}\\text{ cm}^2$**.`;
      } else if (mode === 'volume') {
        const { m3, liters, cm3 } = res.results;
        svgHtml = `
          <svg class="mm-lab-svg" viewBox="0 0 660 212" role="img" aria-label="Volume k-cubed scaling">
            <rect width="660" height="212" rx="10" fill="#ffffff" />
            <!-- Isometric 1m cube -->
            <polygon points="118,38 182,66 118,94 54,66" fill="#fef3ec" stroke="#e06d38" stroke-width="1.8" />
            <polygon points="54,66 118,94 118,166 54,138" fill="#eef7f5" stroke="#2d7a6e" stroke-width="1.8" />
            <polygon points="182,66 118,94 118,166 182,138" fill="#e6edf8" stroke="#2b5ca8" stroke-width="1.8" />
            <!-- 1 dm^3 = 1 L corner cube -->
            <polygon points="118,94 134,101 118,108 102,101" fill="#e06d38" />
            <polygon points="102,101 118,108 118,124 102,117" fill="#c45624" />
            <polygon points="134,101 118,108 118,124 134,117" fill="#1c1e2a" />
            <text x="118" y="190" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="800" fill="#1c1e2a">1 m³ = 10³ L = 1000 L</text>
            <rect x="224" y="28" width="406" height="156" rx="11" fill="#f7f8fa" stroke="#e3e6ed" />
            <text x="427" y="54" text-anchor="middle" font-family="Manrope, sans-serif" font-size="12.5" font-weight="800" fill="#1c1e2a">${isBg ? 'Мащабиране на обем: k³ (10³ = 1 000 литра)' : 'Volume scaling factor: k³ (10³ = 1,000 liters)'}</text>
            <rect x="244" y="68" width="176" height="46" rx="8" fill="#fef3ec" stroke="#e06d38" />
            <text x="332" y="96" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="13.5" font-weight="800" fill="#c45624">${fmtNum(liters, 0)} L (dm³)</text>
            <rect x="434" y="68" width="176" height="46" rx="8" fill="#eef7f5" stroke="#2d7a6e" />
            <text x="522" y="96" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12.5" font-weight="800" fill="#2d7a6e">${Math.round(cm3).toLocaleString('en-US')} cm³</text>
            <rect x="244" y="126" width="366" height="42" rx="8" fill="#1c1e2a" />
            <text x="427" y="152" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12.5" font-weight="700" fill="#f3a683">${fmtNum(m3, 2)} m³ × 1000 = ${fmtNum(liters, 0)} L</text>
          </svg>`;
        latex = String.raw`${fmtNum(m3, 2)}\text{ m}^3 = ${fmtNum(liters, 0)}\text{ dm}^3 = ${fmtNum(liters, 0)}\text{ L} = ${Math.round(cm3)}\text{ cm}^3`;
        note = isBg
          ? `Един куб със страна $1\\text{ m} = 10\\text{ dm}$ побира точно **$10^3 = 1000$ литра**, а всеки литър съдържа $1000\\text{ cm}^3$ (милилитра).`
          : `A $1\\text{ m} = 10\\text{ dm}$ cube holds exactly **$10^3 = 1000$ liters**, and each liter equals $1000\\text{ cm}^3$ (milliliters).`;
      } else {
        const { kmh, ms, mPerMin } = res.results;
        svgHtml = `
          <svg class="mm-lab-svg" viewBox="0 0 660 202" role="img" aria-label="Speed unit cancellation">
            <rect width="660" height="202" rx="10" fill="#ffffff" />
            <rect x="28" y="34" width="142" height="66" rx="10" fill="#fef3ec" stroke="#e06d38" stroke-width="2" />
            <text x="99" y="64" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="18" font-weight="800" fill="#c45624">${fmtNum(kmh, 1)}</text>
            <text x="99" y="86" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#626778">km / h</text>

            <text x="192" y="72" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="16" font-weight="800" fill="#1c1e2a">×</text>
            <rect x="210" y="38" width="114" height="58" rx="8" fill="#f7f8fa" stroke="#2d7a6e" stroke-width="1.5" />
            <text x="267" y="60" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#2d7a6e">1000 m</text>
            <line x1="226" y1="68" x2="308" y2="68" stroke="#2d7a6e" stroke-width="1.4" />
            <text x="267" y="86" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#626778">1 km</text>

            <text x="344" y="72" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="16" font-weight="800" fill="#1c1e2a">×</text>
            <rect x="362" y="38" width="114" height="58" rx="8" fill="#f7f8fa" stroke="#2b5ca8" stroke-width="1.5" />
            <text x="419" y="60" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#626778">1 h</text>
            <line x1="378" y1="68" x2="460" y2="68" stroke="#2b5ca8" stroke-width="1.4" />
            <text x="419" y="86" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#2b5ca8">3600 s</text>

            <text x="496" y="72" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="16" font-weight="800" fill="#1c1e2a">=</text>
            <rect x="514" y="34" width="120" height="66" rx="10" fill="#1c1e2a" />
            <text x="574" y="64" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="18" font-weight="800" fill="#86e3d3">${fmtNum(ms, 2)}</text>
            <text x="574" y="86" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#cfd3df">m / s</text>

            <rect x="28" y="122" width="606" height="56" rx="10" fill="#f7f8fa" stroke="#e3e6ed" />
            <text x="331" y="146" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12.5" font-weight="800" fill="#1c1e2a">${fmtNum(kmh, 1)} km/h ÷ 3.6 = ${fmtNum(ms, 2)} m/s   |   ${fmtNum(mPerMin, 1)} m/min</text>
            <text x="331" y="167" text-anchor="middle" font-family="Manrope, sans-serif" font-size="11.5" font-weight="600" fill="#626778">${isBg ? 'Единиците km и h се съкращават кръстосано и остава точно 1000 / 3600 = 1 / 3.6' : 'Units km and h cancel diagonally, leaving the exact ratio 1000 / 3600 = 1 / 3.6'}</text>
          </svg>`;
        latex = String.raw`${fmtNum(kmh, 1)}\text{ km/h} = \frac{${fmtNum(kmh, 1)}}{3.6}\text{ m/s} = ${fmtNum(ms, 2)}\text{ m/s}`;
        note = isBg
          ? `За $1$ секунда тялото изминава **$${fmtNum(ms, 2)}\\text{ m}$**, а за $1$ минута — **$${fmtNum(mPerMin, 1)}\\text{ m}$**.`
          : `Every second the object covers **$${fmtNum(ms, 2)}\\text{ m}$**, and every minute it covers **$${fmtNum(mPerMin, 1)}\\text{ m}$**.`;
      }

      if (svgWrap) svgWrap.innerHTML = svgHtml;
      if (formulaEl) formulaEl.innerHTML = renderMath(`$$${latex}$$`);
      if (noteEl) noteEl.innerHTML = renderLabNote(note);
    };

    document.querySelectorAll('[data-unit-mode]').forEach((btn) => {
      btn.addEventListener('click', () => {
        mode = btn.getAttribute('data-unit-mode') || 'area';
        document.querySelectorAll('[data-unit-mode]').forEach((b) => b.classList.toggle('is-active', b === btn));
        syncSliderRange();
        update();
      });
    });
    slider?.addEventListener('input', update);
    update();
    return null;
  }

  // 2. LCM, GCD & Divisibility Lab
  if (type === 'lcm-divisibility-lab') {
    const aEl = document.getElementById('mm-lcm-a');
    const bEl = document.getElementById('mm-lcm-b');
    const aVal = document.getElementById('mm-lcm-a-val');
    const bVal = document.getElementById('mm-lcm-b-val');
    const svgWrap = document.getElementById('mm-lcm-svg-wrap');
    const formulaEl = document.getElementById('mm-lcm-formula');
    const noteEl = document.getElementById('mm-lcm-note');

    const update = () => {
      const a = Number(aEl?.value ?? 24);
      const b = Number(bEl?.value ?? 36);
      const res = computeLcmDivisibility(a, b);
      if (aVal) aVal.textContent = String(res.a);
      if (bVal) bVal.textContent = String(res.b);

      const renderChips = (arr, cx, cy, fill, stroke, txt) => {
        if (arr.length === 0) {
          return `<text x="${cx}" y="${cy + 4}" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#8b90a0">1</text>`;
        }
        const cols = Math.min(3, arr.length);
        const rows = Math.ceil(arr.length / cols);
        return arr
          .map((p, i) => {
            const col = i % cols;
            const row = Math.floor(i / cols);
            const x = cx + (col - (cols - 1) / 2) * 32;
            const y = cy + (row - (rows - 1) / 2) * 30;
            return `<circle cx="${x}" cy="${y}" r="13" fill="${fill}" stroke="${stroke}" stroke-width="1.5" /><text x="${x}" y="${y + 4}" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="800" fill="${txt}">${p}</text>`;
          })
          .join('');
      };

      const ruleBadges = res.rules
        .map((r, i) => {
          const x = 358 + (i % 4) * 72;
          const y = 78 + Math.floor(i / 4) * 44;
          const bg = r.ok ? '#eef7f5' : '#f7f8fa';
          const st = r.ok ? '#2d7a6e' : '#d5dae5';
          const tx = r.ok ? '#2d7a6e' : '#8b90a0';
          return `
            <rect x="${x}" y="${y}" width="62" height="34" rx="7" fill="${bg}" stroke="${st}" stroke-width="${r.ok ? 1.8 : 1.1}" />
            <text x="${x + 31}" y="${y + 21}" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="800" fill="${tx}">${r.d} ${r.ok ? '✓' : '×'}</text>
          `;
        })
        .join('');

      if (svgWrap) {
        svgWrap.innerHTML = `
          <svg class="mm-lab-svg" viewBox="0 0 660 228" role="img" aria-label="Prime factor Venn diagram and divisibility rules">
            <rect width="660" height="228" rx="10" fill="#ffffff" />
            <!-- Left Venn Diagram -->
            <rect x="16" y="16" width="320" height="196" rx="11" fill="#f7f8fa" stroke="#e3e6ed" />
            <circle cx="132" cy="112" r="72" fill="rgba(224,109,56,0.12)" stroke="#e06d38" stroke-width="2" />
            <circle cx="220" cy="112" r="72" fill="rgba(45,122,110,0.12)" stroke="#2d7a6e" stroke-width="2" />
            <text x="98" y="34" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="800" fill="#c45624">a = ${res.a}</text>
            <text x="254" y="34" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="800" fill="#2d7a6e">b = ${res.b}</text>
            ${renderChips(res.onlyA, 100, 112, '#fef3ec', '#e06d38', '#c45624')}
            ${renderChips(res.shared, 176, 112, '#1c1e2a', '#1c1e2a', '#ffffff')}
            ${renderChips(res.onlyB, 252, 112, '#eef7f5', '#2d7a6e', '#2d7a6e')}
            <text x="176" y="201" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="800" fill="#1c1e2a">${isBg ? 'НОД' : 'GCD'} = ${res.gcd}   ·   ${isBg ? 'НОК' : 'LCM'} = ${res.lcm}</text>

            <!-- Right Divisibility Panel for a -->
            <rect x="348" y="16" width="296" height="196" rx="11" fill="#f7f8fa" stroke="#e3e6ed" />
            <text x="496" y="40" text-anchor="middle" font-family="Manrope, sans-serif" font-size="12" font-weight="800" fill="#1c1e2a">${isBg ? `Признаци за делимост на a = ${res.a}` : `Divisibility tests for a = ${res.a}`}</text>
            <text x="496" y="60" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="#626778">S(${res.a}) = ${res.digitSum}   |   A(${res.a}) = ${res.altSum}</text>
            ${ruleBadges}
            <rect x="360" y="168" width="272" height="32" rx="7" fill="#1c1e2a" />
            <text x="496" y="188" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#86e3d3">${res.gcd} × ${res.lcm} = ${res.product} = ${res.a} × ${res.b}</text>
          </svg>
        `;
      }

      const fnGcd = isBg ? String.raw`\text{НОД}` : String.raw`\gcd`;
      const fnLcm = isBg ? String.raw`\text{НОК}` : String.raw`\operatorname{lcm}`;
      if (formulaEl) {
        formulaEl.innerHTML = renderMath(
          `$$${fnGcd}(${res.a}, ${res.b}) = ${res.gcd}, \\quad ${fnLcm}(${res.a}, ${res.b}) = ${res.lcm}, \\quad ${res.gcd} \\cdot ${res.lcm} = ${res.product}$$`
        );
      }
      if (noteEl) {
        const msgBg = `Сечението съдържа общите прости множители (**НОД $= ${res.gcd}$**), а обединението на всички кръгчета дава **НОК $= ${res.lcm}$**. Сборът на цифрите на $${res.a}$ е $S = ${res.digitSum}$, а алтернативният сбор е $A = ${res.altSum}$.`;
        const msgEn = `The overlap holds the shared prime factors (**$\\gcd = ${res.gcd}$**), while the union of all chips gives **$\\operatorname{lcm} = ${res.lcm}$**. For $${res.a}$, digit sum $S = ${res.digitSum}$ and alternating sum $A = ${res.altSum}$.`;
        noteEl.innerHTML = renderLabNote(isBg ? msgBg : msgEn);
      }
    };

    document.querySelectorAll('[data-lcm-preset]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const [pa, pb] = (btn.getAttribute('data-lcm-preset') || '24,36').split(',').map(Number);
        if (aEl) {
          if (pa > Number(aEl.max)) aEl.max = String(pa);
          aEl.value = String(pa);
        }
        if (bEl) {
          if (pb > Number(bEl.max)) bEl.max = String(pb);
          bEl.value = String(pb);
        }
        document.querySelectorAll('[data-lcm-preset]').forEach((b) => b.classList.toggle('is-active', b === btn));
        update();
      });
    });
    [aEl, bEl].forEach((el) => el?.addEventListener('input', update));
    update();
    return null;
  }

  // 3. Radicals & Rationalization Lab
  if (type === 'radicals-lab') {
    let mode = 'simplify';
    let sign = '-';
    const nEl = document.getElementById('mm-rad-n');
    const nVal = document.getElementById('mm-rad-n-val');
    const pEl = document.getElementById('mm-rad-p');
    const aEl = document.getElementById('mm-rad-a');
    const bEl = document.getElementById('mm-rad-b');
    const pVal = document.getElementById('mm-rad-p-val');
    const aVal = document.getElementById('mm-rad-a-val');
    const bVal = document.getElementById('mm-rad-b-val');
    const ctrlSimp = document.getElementById('mm-rad-controls-simplify');
    const ctrlRat = document.getElementById('mm-rad-controls-rat');
    const svgWrap = document.getElementById('mm-rad-svg-wrap');
    const formulaEl = document.getElementById('mm-rad-formula');
    const noteEl = document.getElementById('mm-rad-note');

    const update = () => {
      if (mode === 'simplify') {
        const res = computeRadicalSimplify('simplify', { n: Number(nEl?.value ?? 72) });
        if (nVal) nVal.textContent = String(res.n);
        const simpTxt = res.isPerfectSquare ? `${res.k}` : res.isAlreadySimplified ? `√${res.n}` : `${res.k}√${res.m}`;

        if (svgWrap) {
          svgWrap.innerHTML = `
            <svg class="mm-lab-svg" viewBox="0 0 660 198" role="img" aria-label="Radical simplification pipeline">
              <rect width="660" height="198" rx="10" fill="#ffffff" />
              <rect x="26" y="42" width="136" height="86" rx="11" fill="#f7f8fa" stroke="#1c1e2a" stroke-width="1.8" />
              <text x="94" y="76" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="22" font-weight="800" fill="#1c1e2a">√${res.n}</text>
              <text x="94" y="106" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="#626778">≈ ${res.decimal.toFixed(4)}</text>

              <text x="184" y="90" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="18" font-weight="800" fill="#e06d38">=</text>

              <rect x="206" y="42" width="194" height="86" rx="11" fill="#fef3ec" stroke="#e06d38" stroke-width="1.8" />
              <text x="303" y="76" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="18" font-weight="800" fill="#c45624">√(${res.kSq} · ${res.m})</text>
              <text x="303" y="106" text-anchor="middle" font-family="Manrope, sans-serif" font-size="11" font-weight="700" fill="#626778">${isBg ? `квадрат ${res.k}² = ${res.kSq} × остатък ${res.m}` : `square ${res.k}² = ${res.kSq} × core ${res.m}`}</text>

              <text x="422" y="90" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="18" font-weight="800" fill="#2d7a6e">=</text>

              <rect x="444" y="42" width="190" height="86" rx="11" fill="#1c1e2a" />
              <text x="539" y="82" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="24" font-weight="800" fill="#86e3d3">${simpTxt}</text>
              <text x="539" y="108" text-anchor="middle" font-family="Manrope, sans-serif" font-size="11" font-weight="600" fill="#f3a683">${res.isPerfectSquare ? (isBg ? 'Точен квадрат!' : 'Perfect square!') : res.isAlreadySimplified ? (isBg ? 'Несъкратим корен' : 'Already square-free') : (isBg ? `Изнесен множител k = ${res.k}` : `Extracted factor k = ${res.k}`)}</text>

              <text x="330" y="168" text-anchor="middle" font-family="Manrope, sans-serif" font-size="12" font-weight="700" fill="#626778">${isBg ? `Проверка: (${simpTxt})² = ${res.kSq} · ${res.m} = ${res.n}` : `Check: (${simpTxt})² = ${res.kSq} · ${res.m} = ${res.n}`}</text>
            </svg>
          `;
        }
        const latex = res.isPerfectSquare
          ? String.raw`\sqrt{${res.n}} = \sqrt{${res.k}^2} = ${res.k}`
          : res.isAlreadySimplified
            ? String.raw`\sqrt{${res.n}} \approx ${res.decimal.toFixed(4)} \quad (${isBg ? String.raw`\text{няма квадратен делител} > 1` : String.raw`\text{square-free}`})`
            : String.raw`\sqrt{${res.n}} = \sqrt{${res.kSq} \cdot ${res.m}} = ${res.k}\sqrt{${res.m}} \approx ${res.decimal.toFixed(4)}`;
        if (formulaEl) formulaEl.innerHTML = renderMath(`$$${latex}$$`);
        if (noteEl) {
          const msgBg = res.isPerfectSquare
            ? `Числото $${res.n} = ${res.k}^2$ е **точен квадрат**, затова коренът е цялото число $${res.k}$.`
            : `Най-големият точен квадрат, който дели $${res.n}$, е $${res.k}^2 = ${res.kSq}$, затова пред корена излиза **$${res.k}$**, а вътре остава **$${res.m}$**.`;
          const msgEn = res.isPerfectSquare
            ? `$${res.n} = ${res.k}^2$ is a **perfect square**, so its root is the integer $${res.k}$.`
            : `The largest perfect square dividing $${res.n}$ is $${res.k}^2 = ${res.kSq}$, extracting **$${res.k}$** outside and leaving square-free **$${res.m}$**.`;
          noteEl.innerHTML = renderLabNote(isBg ? msgBg : msgEn);
        }
      } else {
        const res = computeRadicalSimplify('rationalize', {
          p: Number(pEl?.value ?? 6),
          a: Number(aEl?.value ?? 5),
          b: Number(bEl?.value ?? 2),
          sign,
        });
        if (pVal) pVal.textContent = String(res.p);
        if (aVal) aVal.textContent = String(res.a);
        if (bVal) bVal.textContent = String(res.b);

        const sSym = res.sign === '+' ? '+' : '−';
        const cSym = res.conjSign === '+' ? '+' : '−';
        const finalStr =
          res.denSimp === 1
            ? `${res.numCoeff === 1 ? '' : res.numCoeff === -1 ? '−' : res.numCoeff}(√${res.a} ${cSym} √${res.b})`
            : `${res.numCoeff}(√${res.a} ${cSym} √${res.b}) / ${res.denSimp}`;

        if (svgWrap) {
          svgWrap.innerHTML = `
            <svg class="mm-lab-svg" viewBox="0 0 660 198" role="img" aria-label="Conjugate rationalization steps">
              <rect width="660" height="198" rx="10" fill="#ffffff" />
              <rect x="20" y="38" width="132" height="92" rx="10" fill="#f7f8fa" stroke="#1c1e2a" stroke-width="1.6" />
              <text x="86" y="70" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="16" font-weight="800" fill="#1c1e2a">${res.p}</text>
              <line x1="40" y1="80" x2="132" y2="80" stroke="#1c1e2a" stroke-width="1.6" />
              <text x="86" y="106" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="15" font-weight="800" fill="#c45624">√${res.a} ${sSym} √${res.b}</text>

              <text x="170" y="88" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="15" font-weight="800" fill="#e06d38">×</text>
              <rect x="188" y="38" width="128" height="92" rx="10" fill="#fef3ec" stroke="#e06d38" stroke-width="1.6" />
              <text x="252" y="70" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="14" font-weight="800" fill="#c45624">√${res.a} ${cSym} √${res.b}</text>
              <line x1="204" y1="80" x2="300" y2="80" stroke="#e06d38" stroke-width="1.4" />
              <text x="252" y="106" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="14" font-weight="800" fill="#c45624">√${res.a} ${cSym} √${res.b}</text>

              <text x="334" y="88" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="16" font-weight="800" fill="#2d7a6e">=</text>
              <rect x="352" y="38" width="288" height="92" rx="10" fill="#1c1e2a" />
              <text x="496" y="76" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="15.5" font-weight="800" fill="#86e3d3">${finalStr}</text>
              <text x="496" y="108" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#f3a683">${isBg ? 'Знаменател' : 'Denom'}: ${res.a} − ${res.b} = ${res.rawDen}  (≈ ${res.decimal.toFixed(4)})</text>

              <text x="330" y="168" text-anchor="middle" font-family="Manrope, sans-serif" font-size="11.5" font-weight="700" fill="#626778">(√${res.a} ${sSym} √${res.b})(√${res.a} ${cSym} √${res.b}) = (√${res.a})² − (√${res.b})² = ${res.a} − ${res.b} = ${res.rawDen}</text>
            </svg>
          `;
        }
        const latex =
          res.denSimp === 1
            ? String.raw`\frac{${res.p}}{\sqrt{${res.a}} ${res.sign} \sqrt{${res.b}}} = \frac{${res.p}(\sqrt{${res.a}} ${res.conjSign} \sqrt{${res.b}})}{${res.a} - ${res.b}} = ${res.numCoeff === 1 ? '' : res.numCoeff === -1 ? '-' : res.numCoeff}(\sqrt{${res.a}} ${res.conjSign} \sqrt{${res.b}})`
            : String.raw`\frac{${res.p}}{\sqrt{${res.a}} ${res.sign} \sqrt{${res.b}}} = \frac{${res.numCoeff}(\sqrt{${res.a}} ${res.conjSign} \sqrt{${res.b}})}{${res.denSimp}} \approx ${res.decimal.toFixed(4)}`;
        if (formulaEl) formulaEl.innerHTML = renderMath(`$$${latex}$$`);
        if (noteEl) {
          const msgBg = `Спрегнатият израз $\\sqrt{${res.a}} ${res.conjSign} \\sqrt{${res.b}}$ премахва корените в знаменателя чрез разлика на квадрати: $${res.a} - ${res.b} = ${res.rawDen}$.`;
          const msgEn = `Multiplying by the conjugate $\\sqrt{${res.a}} ${res.conjSign} \\sqrt{${res.b}}$ clears the radicals in the denominator via difference of squares: $${res.a} - ${res.b} = ${res.rawDen}$.`;
          noteEl.innerHTML = renderLabNote(isBg ? msgBg : msgEn);
        }
      }
    };

    document.querySelectorAll('[data-rad-mode]').forEach((btn) => {
      btn.addEventListener('click', () => {
        mode = btn.getAttribute('data-rad-mode') || 'simplify';
        document.querySelectorAll('[data-rad-mode]').forEach((b) => b.classList.toggle('is-active', b === btn));
        if (ctrlSimp) ctrlSimp.style.display = mode === 'simplify' ? '' : 'none';
        if (ctrlRat) ctrlRat.style.display = mode === 'rationalize' ? '' : 'none';
        update();
      });
    });
    document.querySelectorAll('[data-rad-n]').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (nEl) nEl.value = btn.getAttribute('data-rad-n') || '72';
        update();
      });
    });
    document.querySelectorAll('[data-rad-sign]').forEach((btn) => {
      btn.addEventListener('click', () => {
        sign = btn.getAttribute('data-rad-sign') || '-';
        document.querySelectorAll('[data-rad-sign]').forEach((b) => b.classList.toggle('is-active', b === btn));
        update();
      });
    });
    [nEl, pEl, aEl, bEl].forEach((el) => el?.addEventListener('input', update));
    update();
    return null;
  }

  // 4. Right Triangle Metric Relations Lab
  if (type === 'right-triangle-metric-lab') {
    const a1El = document.getElementById('mm-rt-a1');
    const b1El = document.getElementById('mm-rt-b1');
    const a1Val = document.getElementById('mm-rt-a1-val');
    const b1Val = document.getElementById('mm-rt-b1-val');
    const svgWrap = document.getElementById('mm-rt-svg-wrap');
    const formulaEl = document.getElementById('mm-rt-formula');
    const noteEl = document.getElementById('mm-rt-note');

    const update = () => {
      const res = computeRightTriangleMetrics(Number(a1El?.value ?? 4), Number(b1El?.value ?? 9));
      if (a1Val) a1Val.textContent = fmtNum(res.a1, 1);
      if (b1Val) b1Val.textContent = fmtNum(res.b1, 1);

      // Draw Thales semicircle on diameter AB from x=60 to x=360 (len = 300, baseY = 194)
      const ax = 56;
      const bx = 356;
      const baseY = 196;
      const scale = (bx - ax) / res.c;
      const dx = ax + res.b1 * scale;
      const cy = baseY - res.hc * scale;
      const mx = (ax + bx) / 2;
      const R = (bx - ax) / 2;

      if (svgWrap) {
        svgWrap.innerHTML = `
          <svg class="mm-lab-svg" viewBox="0 0 660 236" role="img" aria-label="Right triangle inside Thales semicircle">
            <rect width="660" height="236" rx="10" fill="#ffffff" />
            <!-- Thales semicircle -->
            <path d="M ${ax} ${baseY} A ${R} ${R} 0 0 1 ${bx} ${baseY}" fill="rgba(45,122,110,0.05)" stroke="#cfd5e2" stroke-width="1.5" stroke-dasharray="5 4" />
            <!-- Sub-triangles shading -->
            <polygon points="${ax},${baseY} ${dx},${baseY} ${dx},${cy}" fill="rgba(224,109,56,0.12)" />
            <polygon points="${dx},${baseY} ${bx},${baseY} ${dx},${cy}" fill="rgba(45,122,110,0.13)" />
            <!-- Triangle sides -->
            <line x1="${ax}" y1="${baseY}" x2="${dx}" y2="${cy}" stroke="#c45624" stroke-width="2.6" />
            <line x1="${bx}" y1="${baseY}" x2="${dx}" y2="${cy}" stroke="#2d7a6e" stroke-width="2.6" />
            <line x1="${ax}" y1="${baseY}" x2="${bx}" y2="${baseY}" stroke="#1c1e2a" stroke-width="2.4" />
            <!-- Altitude h_c and Median m_c -->
            <line x1="${dx}" y1="${baseY}" x2="${dx}" y2="${cy}" stroke="#2b5ca8" stroke-width="2.6" />
            <line x1="${mx}" y1="${baseY}" x2="${dx}" y2="${cy}" stroke="#8b90a0" stroke-width="1.5" stroke-dasharray="4 3" />
            <!-- Right angle square at D -->
            <rect x="${dx}" y="${baseY - 11}" width="11" height="11" fill="none" stroke="#2b5ca8" stroke-width="1.4" />
            <!-- Dots -->
            <circle cx="${ax}" cy="${baseY}" r="4.5" fill="#1c1e2a" />
            <circle cx="${bx}" cy="${baseY}" r="4.5" fill="#1c1e2a" />
            <circle cx="${dx}" cy="${baseY}" r="4.5" fill="#2b5ca8" />
            <circle cx="${mx}" cy="${baseY}" r="4" fill="#626778" />
            <circle cx="${dx}" cy="${cy}" r="5.5" fill="#e06d38" stroke="#ffffff" stroke-width="1.6" />
            <!-- Labels -->
            <text x="${ax - 12}" y="${baseY + 15}" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="800" fill="#1c1e2a">A</text>
            <text x="${bx + 6}" y="${baseY + 15}" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="800" fill="#1c1e2a">B</text>
            <text x="${dx}" y="${cy - 12}" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="800" fill="#c45624">C (90°)</text>
            <text x="${dx}" y="${baseY + 16}" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="800" fill="#2b5ca8">D</text>
            <text x="${(ax + dx) / 2}" y="${baseY + 16}" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="#c45624">b₁=${fmtNum(res.b1, 1)}</text>
            <text x="${(dx + bx) / 2}" y="${baseY + 16}" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="#2d7a6e">a₁=${fmtNum(res.a1, 1)}</text>
            <text x="${dx + 8}" y="${(baseY + cy) / 2}" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="800" fill="#2b5ca8">h=${fmtNum(res.hc, 2)}</text>

            <!-- Right Telemetry Panel -->
            <rect x="386" y="18" width="256" height="200" rx="11" fill="#f7f8fa" stroke="#e3e6ed" />
            <text x="514" y="42" text-anchor="middle" font-family="Manrope, sans-serif" font-size="12.5" font-weight="800" fill="#1c1e2a">${isBg ? 'Метрични зависимости' : 'Metric Relations'}</text>
            <text x="404" y="68" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#2b5ca8">h_c = √(${fmtNum(res.a1, 1)}·${fmtNum(res.b1, 1)}) = ${fmtNum(res.hc, 2)}</text>
            <text x="404" y="92" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#2d7a6e">a = √(c·a₁) = ${fmtNum(res.a, 2)}</text>
            <text x="404" y="116" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#c45624">b = √(c·b₁) = ${fmtNum(res.b, 2)}</text>
            <text x="404" y="140" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#1c1e2a">c = ${fmtNum(res.c, 1)},  m_c = c/2 = ${fmtNum(res.mc, 2)}</text>
            <rect x="402" y="156" width="224" height="46" rx="8" fill="#1c1e2a" />
            <text x="514" y="176" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#86e3d3">α = ${res.alphaDeg.toFixed(1)}°,  β = ${res.betaDeg.toFixed(1)}°</text>
            <text x="514" y="194" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="#f3a683">a·b = c·h_c = ${fmtNum(res.a * res.b, 2)}</text>
          </svg>
        `;
      }

      if (formulaEl) {
        formulaEl.innerHTML = renderMath(
          `$$h_c^2 = a_1 b_1 = ${fmtNum(res.a1 * res.b1, 2)}, \\quad a = ${fmtNum(res.a, 2)}, \\quad b = ${fmtNum(res.b, 2)}, \\quad c = ${fmtNum(res.c, 1)}$$`
        );
      }
      if (noteEl) {
        const msgBg = `Точката $C$ се движи по полуокръжността на Талес с радиус $R = m_c = ${fmtNum(res.mc, 2)}$. Височината $h_c = ${fmtNum(res.hc, 2)}$ разделя триъгълника на два подобни триъгълника с ъгли $${res.alphaDeg.toFixed(1)}^\\circ$ и $${res.betaDeg.toFixed(1)}^\\circ$.`;
        const msgEn = `Vertex $C$ glides along Thales’ semicircle of radius $R = m_c = ${fmtNum(res.mc, 2)}$. Altitude $h_c = ${fmtNum(res.hc, 2)}$ splits $\\triangle ABC$ into two similar right triangles with acute angles $${res.alphaDeg.toFixed(1)}^\\circ$ and $${res.betaDeg.toFixed(1)}^\\circ$.`;
        noteEl.innerHTML = renderLabNote(isBg ? msgBg : msgEn);
      }
    };

    document.querySelectorAll('[data-rt-preset]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const [pa1, pb1] = (btn.getAttribute('data-rt-preset') || '4,9').split(',').map(Number);
        if (a1El) a1El.value = String(pa1);
        if (b1El) b1El.value = String(pb1);
        document.querySelectorAll('[data-rt-preset]').forEach((b) => b.classList.toggle('is-active', b === btn));
        update();
      });
    });
    [a1El, b1El].forEach((el) => el?.addEventListener('input', update));
    update();
    return null;
  }

  // 5. Heron's Formula & Triangle Area Lab
  if (type === 'heron-area-lab') {
    const aEl = document.getElementById('mm-heron-a');
    const bEl = document.getElementById('mm-heron-b');
    const cEl = document.getElementById('mm-heron-c');
    const aVal = document.getElementById('mm-heron-a-val');
    const bVal = document.getElementById('mm-heron-b-val');
    const cVal = document.getElementById('mm-heron-c-val');
    const svgWrap = document.getElementById('mm-heron-svg-wrap');
    const formulaEl = document.getElementById('mm-heron-formula');
    const noteEl = document.getElementById('mm-heron-note');

    const update = () => {
      const res = computeHeronTriangle(
        Number(aEl?.value ?? 13),
        Number(bEl?.value ?? 14),
        Number(cEl?.value ?? 15)
      );
      if (aVal) aVal.textContent = fmtNum(res.a, 1);
      if (bVal) bVal.textContent = fmtNum(res.b, 1);
      if (cVal) cVal.textContent = fmtNum(res.c, 1);

      if (!res.valid) {
        if (svgWrap) {
          svgWrap.innerHTML = `
            <svg class="mm-lab-svg" viewBox="0 0 660 180" role="img" aria-label="Triangle inequality violated">
              <rect width="660" height="180" rx="10" fill="#ffffff" />
              <rect x="60" y="34" width="540" height="112" rx="12" fill="#fef3ec" stroke="#e06d38" stroke-width="2" />
              <text x="330" y="78" text-anchor="middle" font-family="Manrope, sans-serif" font-size="15" font-weight="800" fill="#c45624">${isBg ? 'Неравенството на триъгълника е нарушено!' : 'Triangle inequality violated!'}</text>
              <text x="330" y="108" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="13" font-weight="700" fill="#1c1e2a">a=${res.a}, b=${res.b}, c=${res.c}  →  ${isBg ? 'две страни не могат да се докоснат' : 'two sides cannot meet'}</text>
            </svg>
          `;
        }
        if (formulaEl) {
          formulaEl.innerHTML = renderMath(
            `$$a + b > c,\\, b + c > a,\\, c + a > b \\quad (\\text{${isBg ? 'не е изпълнено' : 'violated'}})$$`
          );
        }
        if (noteEl) {
          noteEl.innerHTML = renderLabNote(
            isBg
              ? `При страни $${res.a}, ${res.b}, ${res.c}$ единият множител $(p - a)$, $(p - b)$ или $(p - c)$ е $\\le 0$, затова триъгълник не съществува.`
              : `For sides $${res.a}, ${res.b}, ${res.c}$, at least one factor $(p - a)$, $(p - b)$, or $(p - c)$ is $\\le 0$, so no triangle exists.`
          );
        }
        return;
      }

      const { A, B, C, I, D } = res.coords;
      const minX = Math.min(A.x, B.x, C.x);
      const maxX = Math.max(A.x, B.x, C.x);
      const maxY = Math.max(C.y, 1);
      const spanX = Math.max(maxX - minX, 1);
      const scale = Math.min(280 / spanX, 148 / maxY);
      const offsetX = 196 - ((minX + maxX) / 2) * scale;
      const baseY = 194;
      const tx = (x) => offsetX + x * scale;
      const ty = (y) => baseY - y * scale;

      const pA = { x: tx(A.x), y: ty(A.y) };
      const pB = { x: tx(B.x), y: ty(B.y) };
      const pC = { x: tx(C.x), y: ty(C.y) };
      const pI = { x: tx(I.x), y: ty(I.y) };
      const pD = { x: tx(D.x), y: ty(D.y) };
      const rPx = res.r * scale;

      if (svgWrap) {
        svgWrap.innerHTML = `
          <svg class="mm-lab-svg" viewBox="0 0 660 232" role="img" aria-label="Heron triangle with incircle and altitude">
            <rect width="660" height="232" rx="10" fill="#ffffff" />
            <!-- Triangle -->
            <polygon points="${pA.x.toFixed(1)},${pA.y.toFixed(1)} ${pB.x.toFixed(1)},${pB.y.toFixed(1)} ${pC.x.toFixed(1)},${pC.y.toFixed(1)}" fill="rgba(45,122,110,0.10)" stroke="#1c1e2a" stroke-width="2.4" />
            <!-- Altitude h_c -->
            <line x1="${pC.x.toFixed(1)}" y1="${pC.y.toFixed(1)}" x2="${pD.x.toFixed(1)}" y2="${pD.y.toFixed(1)}" stroke="#2b5ca8" stroke-width="1.8" stroke-dasharray="4 3" />
            <!-- Incircle -->
            <circle cx="${pI.x.toFixed(1)}" cy="${pI.y.toFixed(1)}" r="${rPx.toFixed(1)}" fill="rgba(224,109,56,0.14)" stroke="#e06d38" stroke-width="2" />
            <line x1="${pI.x.toFixed(1)}" y1="${pI.y.toFixed(1)}" x2="${pI.x.toFixed(1)}" y2="${baseY}" stroke="#c45624" stroke-width="1.8" />
            <circle cx="${pI.x.toFixed(1)}" cy="${pI.y.toFixed(1)}" r="3.8" fill="#c45624" />
            <!-- Side labels -->
            <text x="${((pA.x + pB.x) / 2).toFixed(1)}" y="${baseY + 18}" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="800" fill="#1c1e2a">c = ${res.c}</text>
            <text x="${((pA.x + pC.x) / 2 - 14).toFixed(1)}" y="${((pA.y + pC.y) / 2).toFixed(1)}" text-anchor="end" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="800" fill="#2d7a6e">b = ${res.b}</text>
            <text x="${((pB.x + pC.x) / 2 + 14).toFixed(1)}" y="${((pB.y + pC.y) / 2).toFixed(1)}" text-anchor="start" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="800" fill="#c45624">a = ${res.a}</text>

            <!-- Right Heron panel -->
            <rect x="386" y="18" width="256" height="196" rx="11" fill="#f7f8fa" stroke="#e3e6ed" />
            <text x="514" y="42" text-anchor="middle" font-family="Manrope, sans-serif" font-size="12.5" font-weight="800" fill="#1c1e2a">${isBg ? 'Формула на Херон и радиуси' : 'Heron’s Formula & Radii'}</text>
            <text x="404" y="68" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#1c1e2a">p = (${res.a}+${res.b}+${res.c})/2 = ${fmtNum(res.p, 2)}</text>
            <text x="404" y="92" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#626778">p−a=${fmtNum(res.pa, 1)}, p−b=${fmtNum(res.pb, 1)}, p−c=${fmtNum(res.pc, 1)}</text>
            <rect x="402" y="106" width="224" height="42" rx="8" fill="#1c1e2a" />
            <text x="514" y="132" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="15" font-weight="800" fill="#86e3d3">S = ${fmtNum(res.area, 2)}</text>
            <text x="404" y="172" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="800" fill="#c45624">r = S/p = ${fmtNum(res.r, 2)}</text>
            <text x="404" y="196" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="800" fill="#2b5ca8">R = abc/4S = ${fmtNum(res.R, 2)},  h_c = ${fmtNum(res.hc, 2)}</text>
          </svg>
        `;
      }

      if (formulaEl) {
        formulaEl.innerHTML = renderMath(
          `$$S = \\sqrt{${fmtNum(res.p, 2)} \\cdot ${fmtNum(res.pa, 2)} \\cdot ${fmtNum(res.pb, 2)} \\cdot ${fmtNum(res.pc, 2)}} = ${fmtNum(res.area, 2)}, \\quad r = ${fmtNum(res.r, 2)}, \\quad R = ${fmtNum(res.R, 2)}$$`
        );
      }
      if (noteEl) {
        const msgBg = `Проверка с трите формули: по Херон $S = ${fmtNum(res.area, 2)}$, с вписаната окръжност $p \\cdot r = ${fmtNum(res.p, 2)} \\cdot ${fmtNum(res.r, 2)} = ${fmtNum(res.p * res.r, 2)}$, а с височината $\\frac{c \\cdot h_c}{2} = \\frac{${res.c} \\cdot ${fmtNum(res.hc, 2)}}{2} = ${fmtNum((res.c * res.hc) / 2, 2)}$.`;
        const msgEn = `Three-way check: Heron gives $S = ${fmtNum(res.area, 2)}$, incircle gives $p \\cdot r = ${fmtNum(res.p * res.r, 2)}$, and base-height gives $\\frac{c \\cdot h_c}{2} = ${fmtNum((res.c * res.hc) / 2, 2)}$.`;
        noteEl.innerHTML = renderLabNote(isBg ? msgBg : msgEn);
      }
    };

    document.querySelectorAll('[data-heron-preset]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const [pa, pb, pc] = (btn.getAttribute('data-heron-preset') || '13,14,15').split(',').map(Number);
        if (aEl) aEl.value = String(pa);
        if (bEl) bEl.value = String(pb);
        if (cEl) cEl.value = String(pc);
        document.querySelectorAll('[data-heron-preset]').forEach((b) => b.classList.toggle('is-active', b === btn));
        update();
      });
    });
    [aEl, bEl, cEl].forEach((el) => el?.addEventListener('input', update));
    update();
    return null;
  }

  // 6. Factoring & Rational Expressions Lab
  if (type === 'factoring-rational-lab') {
    const r1El = document.getElementById('mm-rat-r1');
    const cEl = document.getElementById('mm-rat-c');
    const r3El = document.getElementById('mm-rat-r3');
    const x0El = document.getElementById('mm-rat-x0');
    const r1Val = document.getElementById('mm-rat-r1-val');
    const cVal = document.getElementById('mm-rat-c-val');
    const r3Val = document.getElementById('mm-rat-r3-val');
    const x0Val = document.getElementById('mm-rat-x0-val');
    const svgWrap = document.getElementById('mm-rat-svg-wrap');
    const formulaEl = document.getElementById('mm-rat-formula');
    const noteEl = document.getElementById('mm-rat-note');

    const update = () => {
      const res = computeRationalExpression(
        Number(r1El?.value ?? -3),
        Number(cEl?.value ?? 3),
        Number(r3El?.value ?? 2),
        Number(x0El?.value ?? 3)
      );
      if (r1Val) r1Val.textContent = String(res.r1);
      if (cVal) cVal.textContent = String(res.c);
      if (r3Val) r3Val.textContent = String(res.r3);
      if (x0Val) x0Val.textContent = fmtNum(res.x0, 1);

      // Plot simplified hyperbola y = (x - r1)/(x - r3) on x in [-5, 5], y in [-6.5, 7.5]
      const left = 36;
      const right = 356;
      const top = 24;
      const bottom = 200;
      const xToPx = (x) => left + ((x + 5) / 10) * (right - left);
      const yToPx = (y) => bottom - ((y + 6.5) / 14) * (bottom - top);

      const buildBranch = (xStart, xEnd) => {
        const pts = [];
        for (let i = 0; i <= 70; i++) {
          const x = xStart + ((xEnd - xStart) * i) / 70;
          const y = (x - res.r1) / (x - res.r3);
          if (Number.isFinite(y) && y >= -6.3 && y <= 7.3) {
            pts.push(`${xToPx(x).toFixed(1)},${yToPx(y).toFixed(1)}`);
          }
        }
        return pts.length > 1
          ? `<polyline points="${pts.join(' ')}" fill="none" stroke="#2d7a6e" stroke-width="2.4" />`
          : '';
      };

      const leftBranch = res.r3 > -4.8 ? buildBranch(-5, res.r3 - 0.14) : '';
      const rightBranch = res.r3 < 4.8 ? buildBranch(res.r3 + 0.14, 5) : '';
      const asymPx = xToPx(res.r3);
      const holeClampedY = Math.max(-6, Math.min(7, res.hole.y));
      const holePx = { x: xToPx(res.hole.x), y: yToPx(holeClampedY) };
      const testXpx = xToPx(res.x0);
      const testDot =
        res.status === 'defined' && res.simplifiedVal >= -6.3 && res.simplifiedVal <= 7.3
          ? `<circle cx="${testXpx.toFixed(1)}" cy="${yToPx(res.simplifiedVal).toFixed(1)}" r="5.5" fill="#1c1e2a" stroke="#ffffff" stroke-width="1.6" />`
          : '';

      const statusBadge =
        res.status === 'hole'
          ? { fill: '#fef3ec', stroke: '#e06d38', ink: '#c45624', txt: isBg ? `x₀=${res.x0}: 0/0 (ДУПКА!)` : `x₀=${res.x0}: 0/0 (HOLE!)` }
          : res.status === 'pole'
            ? { fill: '#1c1e2a', stroke: '#1c1e2a', ink: '#f3a683', txt: isBg ? `x₀=${res.x0}: Деление на 0 (асимптота)` : `x₀=${res.x0}: Division by 0 (pole)` }
            : { fill: '#eef7f5', stroke: '#2d7a6e', ink: '#2d7a6e', txt: `f(${fmtNum(res.x0, 1)}) = ${fmtNum(res.simplifiedVal, 2)}` };

      const holeLabelAnchor = holePx.x > right - 75 ? 'end' : 'start';
      const holeLabelX = holeLabelAnchor === 'end' ? holePx.x - 10 : holePx.x + 10;
      const holeLabelY = holePx.y < top + 28 ? holePx.y + 18 : holePx.y - 10;
      const asymLabelAnchor = asymPx > left + 56 ? 'end' : 'start';
      const asymLabelX = asymLabelAnchor === 'end' ? asymPx - 6 : asymPx + 6;

      if (svgWrap) {
        svgWrap.innerHTML = `
          <svg class="mm-lab-svg" viewBox="0 0 660 226" role="img" aria-label="Rational function graph with hole and asymptote">
            <rect width="660" height="226" rx="10" fill="#ffffff" />
            <rect x="26" y="16" width="340" height="194" rx="10" fill="#f7f8fa" stroke="#e3e6ed" />
            <!-- Axes -->
            <line x1="${left}" y1="${yToPx(0)}" x2="${right}" y2="${yToPx(0)}" stroke="#9da2b3" stroke-width="1.2" />
            <line x1="${xToPx(0)}" y1="${top}" x2="${xToPx(0)}" y2="${bottom}" stroke="#9da2b3" stroke-width="1.2" />
            <!-- Vertical asymptote at x = r3 -->
            <line x1="${asymPx.toFixed(1)}" y1="${top}" x2="${asymPx.toFixed(1)}" y2="${bottom}" stroke="#2b5ca8" stroke-width="1.8" stroke-dasharray="5 4" />
            ${leftBranch}
            ${rightBranch}
            <!-- Removable hole at (c, holeY) -->
            <circle cx="${holePx.x.toFixed(1)}" cy="${holePx.y.toFixed(1)}" r="6" fill="#ffffff" stroke="#e06d38" stroke-width="2.6" />
            ${testDot}
            <text x="${asymLabelX.toFixed(1)}" y="${bottom - 6}" text-anchor="${asymLabelAnchor}" font-family="IBM Plex Mono, monospace" font-size="10.5" font-weight="800" fill="#2b5ca8">x=${res.r3}</text>
            <text x="${holeLabelX.toFixed(1)}" y="${holeLabelY.toFixed(1)}" text-anchor="${holeLabelAnchor}" font-family="IBM Plex Mono, monospace" font-size="10.5" font-weight="800" fill="#c45624">${isBg ? 'дупка' : 'hole'} x=${res.c}</text>

            <!-- Right Factoring & Domain Panel -->
            <rect x="382" y="16" width="260" height="194" rx="10" fill="#f7f8fa" stroke="#e3e6ed" />
            <text x="512" y="40" text-anchor="middle" font-family="Manrope, sans-serif" font-size="12.5" font-weight="800" fill="#1c1e2a">${isBg ? 'Дефиниционно множество (ДМ)' : 'Domain & Cancellation'}</text>
            <rect x="398" y="54" width="228" height="36" rx="8" fill="#fef3ec" stroke="#e06d38" />
            <text x="512" y="77" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12.5" font-weight="800" fill="#c45624">${isBg ? 'ДМ' : 'Domain'}: x ≠ ${res.excluded[0]}, x ≠ ${res.excluded[1]}</text>
            <text x="512" y="114" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#626778">${isBg ? 'Съкратен множител' : 'Canceled factor'}: ${formatLinearFactor(res.c)}</text>
            <text x="512" y="138" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12.5" font-weight="800" fill="#2d7a6e">(${res.c}, ${fmtNum(res.hole.y, 2)}) ← ${isBg ? 'граница' : 'limit'}</text>
            <rect x="398" y="156" width="228" height="38" rx="8" fill="${statusBadge.fill}" stroke="${statusBadge.stroke}" stroke-width="1.5" />
            <text x="512" y="180" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="800" fill="${statusBadge.ink}">${statusBadge.txt}</text>
          </svg>
        `;
      }

      const numExp = formatQuadExpanded(res.numB, res.numC);
      const denExp = formatQuadExpanded(res.denB, res.denC);
      const f1 = formatLinearFactor(res.r1);
      const fc = formatLinearFactor(res.c);
      const f3 = formatLinearFactor(res.r3);
      if (formulaEl) {
        formulaEl.innerHTML = renderMath(
          `$$\\frac{${numExp}}{${denExp}} = \\frac{${f1}${fc}}{${fc}${f3}} = \\frac{${f1}}{${f3}} \\quad (x \\neq ${res.excluded[0]},\\, x \\neq ${res.excluded[1]})$$`
        );
      }
      if (noteEl) {
        const msgBg =
          res.status === 'hole'
            ? `В точката **$x_0 = ${res.c}$** изходната дроб дава неопределеното $\\frac{0}{0}$ (извън ДМ!), макар съкратената формула да клони към $${fmtNum(res.hole.y, 2)}$ — това е **отстранима дупка** на графиката.`
            : res.status === 'pole'
              ? `В точката **$x_0 = ${res.r3}$** знаменателят остава $0$ дори след съкращаване: графиката има **вертикална асимптота** $x = ${res.r3}$.`
              : `Точката $x_0 = ${fmtNum(res.x0, 1)}$ е в **ДМ**, затова изходната и съкратената дроб дават точно една и съща стойност **$${fmtNum(res.simplifiedVal, 2)}$**.`;
        const msgEn =
          res.status === 'hole'
            ? `At **$x_0 = ${res.c}$** the original fraction evaluates to $\\frac{0}{0}$ (excluded from the domain!), even though the reduced formula approaches $${fmtNum(res.hole.y, 2)}$ — a **removable hole**.`
            : res.status === 'pole'
              ? `At **$x_0 = ${res.r3}$** the denominator still vanishes after cancellation, creating a **vertical asymptote** at $x = ${res.r3}$.`
              : `$x_0 = ${fmtNum(res.x0, 1)}$ lies inside the **domain**, so both original and simplified expressions yield the exact value **$${fmtNum(res.simplifiedVal, 2)}$**.`;
        noteEl.innerHTML = renderLabNote(isBg ? msgBg : msgEn);
      }
    };

    document.querySelectorAll('[data-rat-preset]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const [pr1, pc, pr3, px0] = (btn.getAttribute('data-rat-preset') || '-3,3,2,3').split(',').map(Number);
        if (r1El) r1El.value = String(pr1);
        if (cEl) cEl.value = String(pc);
        if (r3El) r3El.value = String(pr3);
        if (x0El) x0El.value = String(px0);
        document.querySelectorAll('[data-rat-preset]').forEach((b) => b.classList.toggle('is-active', b === btn));
        update();
      });
    });
    [r1El, cEl, r3El, x0El].forEach((el) => el?.addEventListener('input', update));
    update();
    return null;
  }

  return null;
}
