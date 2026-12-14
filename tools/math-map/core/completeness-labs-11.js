// Pure math helpers and interactive labs for Foundational Math Batch 11 (6 lessons: 157–162):
// 1. decimal-ops-lab (decimal-operations-and-place-value-shifts)
// 2. fractional-exponents-lab (integer-and-fractional-exponents)
// 3. angle-bisector-lab (angle-bisector-theorem-and-triangle-ratios)
// 4. solid-nets-lab (prisms-pyramids-and-solids-of-revolution)
// 5. parametric-eq-lab (parametric-linear-and-quadratic-equations)
// 6. descriptive-stats-lab (descriptive-statistics-charts-and-averages)
import { formatSvgPrimes } from './format-math.js';

function fmtNum(v, maxDec = 2) {
  if (!Number.isFinite(v)) return '0';
  const rounded = Number(v.toFixed(maxDec));
  return Object.is(rounded, -0) ? '0' : String(rounded);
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

function countDecPlaces(val, maxDec = 2) {
  const s = fmtNum(val, maxDec);
  const dot = s.indexOf('.');
  return dot === -1 ? 0 : s.length - dot - 1;
}

// ============================================================================
// 1. Decimal Operations & Place-Value Shifts Lab (decimal-ops-lab)
// ============================================================================

export function computeDecimalOpsLab(aIn, bIn, opIn) {
  const clampDec = (v, min, max, def) => {
    const n = Number(v);
    if (!Number.isFinite(n)) return def;
    return Number(Math.max(min, Math.min(max, n)).toFixed(2));
  };
  const validOps = ['+', '-', '*', '/'];
  const op = validOps.includes(opIn) ? opIn : '*';
  const a = clampDec(aIn, -99.99, 99.99, 2.45);
  let b = clampDec(bIn, -99.99, 99.99, 0.15);
  if (op === '/' && Math.abs(b) < 0.01) b = 0.25;

  const da = countDecPlaces(a, 2);
  const db = countDecPlaces(b, 2);
  const alignDec = Math.max(da, db);
  const totalDec = da + db;

  let intA = Math.round(a * Math.pow(10, da));
  let intB = Math.round(b * Math.pow(10, db));
  let intProd = intA * intB;
  let shiftPow = db;
  let shiftFactor = Math.pow(10, db);
  let shiftedA = Number((a * shiftFactor).toFixed(Math.max(0, da - db)));
  let shiftedB = Math.round(b * shiftFactor);
  let result = 0;
  let isExact = true;

  if (op === '+' || op === '-') {
    const scale = Math.pow(10, alignDec);
    intA = Math.round(a * scale);
    intB = Math.round(b * scale);
    result = Number(((op === '+' ? intA + intB : intA - intB) / scale).toFixed(alignDec));
  } else if (op === '*') {
    result = Number((intProd / Math.pow(10, totalDec)).toFixed(Math.min(6, totalDec)));
  } else {
    const raw = a / b;
    result = Number(raw.toFixed(4));
    isExact = Math.abs(result * b - a) < 1e-9;
  }

  return {
    a,
    b,
    op,
    da,
    db,
    alignDec,
    totalDec,
    intA,
    intB,
    intProd,
    shiftPow,
    shiftFactor,
    shiftedA,
    shiftedB,
    result,
    isExact,
  };
}

// ============================================================================
// 2. Integer & Fractional Exponents Lab (fractional-exponents-lab)
// ============================================================================

export function computeFractionalExponentLab(baseIn, numIn, denIn) {
  const clampNum = (v, min, max, def) => {
    const n = Number(v);
    return Number.isFinite(n) ? Math.max(min, Math.min(max, n)) : def;
  };
  const base = Number(clampNum(baseIn, 1, 64, 8).toFixed(2));
  const num = Math.round(clampNum(numIn, -6, 6, 2));
  const den = Math.round(clampNum(denIn, 1, 6, 3));

  const g = gcdInt(num, den);
  const sn = num === 0 ? 0 : num / g;
  const sd = num === 0 ? 1 : den / g;
  const expVal = sn / sd;
  const rootVal = Math.pow(base, 1 / sd);
  const isExactRoot = Math.abs(rootVal - Math.round(rootVal)) < 1e-9;
  let value = Math.pow(base, expVal);
  if (sn === 0) {
    value = 1;
  } else if (isExactRoot) {
    const rInt = Math.round(rootVal);
    value = sn > 0 ? Math.pow(rInt, sn) : 1 / Math.pow(rInt, -sn);
  }
  const isExactInt = Math.abs(value - Math.round(value)) < 1e-9;
  if (isExactInt) {
    value = Math.round(value);
  }

  let exactFrac = null;
  if (sn === 0) {
    exactFrac = { num: 1, den: 1 };
  } else if (isExactRoot) {
    const rInt = Math.round(rootVal);
    const mag = Math.pow(rInt, Math.abs(sn));
    if (Number.isSafeInteger(mag) && mag <= 1000000) {
      exactFrac = sn > 0 ? { num: mag, den: 1 } : { num: 1, den: mag };
    }
  }

  const ladder = [-2, -1, 0, 1, 2].map((k) => ({
    exp: k / sd,
    label: sd === 1 || k === 0 ? `${k}` : `${k}/${sd}`,
    val: Math.pow(base, k / sd),
  }));

  return {
    base,
    num,
    den,
    sn,
    sd,
    expVal,
    value,
    rootVal,
    isExactInt,
    isExactRoot,
    exactFrac,
    isNegativeExp: sn < 0,
    isZeroExp: sn === 0,
    ladder,
  };
}

// ============================================================================
// 3. Angle Bisector Theorem & Triangle Ratios Lab (angle-bisector-lab)
// ============================================================================

export function computeAngleBisectorLab(aIn, bIn, cIn) {
  const clampSide = (v, def) => {
    const n = Number(v);
    return Number.isFinite(n) ? Number(Math.max(2, Math.min(24, n)).toFixed(2)) : def;
  };
  const a = clampSide(aIn, 9);
  const b = clampSide(bIn, 6);
  const c = clampSide(cIn, 10);

  const valid = a + b > c + 1e-6 && a + c > b + 1e-6 && b + c > a + 1e-6;
  if (!valid) {
    return { a, b, c, valid: false };
  }

  // Side a = BC, side b = AC, side c = AB. Bisector CD meets AB at D.
  const m = (b * c) / (a + b); // AD
  const n = (a * c) / (a + b); // DB
  const ratio = b / a;
  const lc = Math.sqrt(Math.max(0, a * b - m * n));
  const mc = 0.5 * Math.sqrt(Math.max(0, 2 * a * a + 2 * b * b - c * c));

  const cosA = Math.max(-1, Math.min(1, (b * b + c * c - a * a) / (2 * b * c)));
  const cx = b * cosA;
  const cy = b * Math.sqrt(Math.max(0, 1 - cosA * cosA));
  const cosC = Math.max(-1, Math.min(1, (a * a + b * b - c * c) / (2 * a * b)));
  const angleC = (Math.acos(cosC) * 180) / Math.PI;

  return {
    a,
    b,
    c,
    valid: true,
    m,
    n,
    ratio,
    lc,
    mc,
    angleC,
    halfAngleC: angleC / 2,
    A: { x: 0, y: 0 },
    B: { x: c, y: 0 },
    C: { x: cx, y: cy },
    D: { x: m, y: 0 },
    M: { x: c / 2, y: 0 },
  };
}

// ============================================================================
// 4. Prisms, Pyramids & Solids of Revolution Lab (solid-nets-lab)
// ============================================================================

export function computeSolidNetsLab(shapeIn, rOrAIn, hIn) {
  const validShapes = ['cylinder', 'cone', 'pyramid', 'sphere'];
  const shape = validShapes.includes(shapeIn) ? shapeIn : 'cone';
  const clamp = (v, min, max, def) => {
    const n = Number(v);
    return Number.isFinite(n) ? Number(Math.max(min, Math.min(max, n)).toFixed(2)) : def;
  };
  const r = clamp(rOrAIn, 2, 15, 3);
  const h = clamp(hIn, 2, 20, 4);

  let slant = h;
  let baseArea = 0;
  let lateralArea = 0;
  let totalArea = 0;
  let volume = 0;
  let sectorDeg = 360;

  if (shape === 'cylinder') {
    baseArea = Math.PI * r * r;
    lateralArea = 2 * Math.PI * r * h;
    totalArea = lateralArea + 2 * baseArea;
    volume = baseArea * h;
    slant = h;
  } else if (shape === 'cone') {
    slant = Math.hypot(r, h);
    baseArea = Math.PI * r * r;
    lateralArea = Math.PI * r * slant;
    totalArea = lateralArea + baseArea;
    volume = (baseArea * h) / 3;
    sectorDeg = (360 * r) / slant;
  } else if (shape === 'pyramid') {
    slant = Math.hypot(r / 2, h); // apothem k of regular square pyramid
    baseArea = r * r;
    lateralArea = 2 * r * slant;
    totalArea = lateralArea + baseArea;
    volume = (baseArea * h) / 3;
    sectorDeg = 0;
  } else {
    baseArea = 0;
    lateralArea = 4 * Math.PI * r * r;
    totalArea = lateralArea;
    volume = (4 / 3) * Math.PI * r * r * r;
    slant = r;
  }

  return {
    shape,
    r,
    h,
    slant,
    baseArea,
    lateralArea,
    totalArea,
    volume,
    sectorDeg,
  };
}

// ============================================================================
// 5. Parametric Linear & Quadratic Equations Lab (parametric-eq-lab)
// ============================================================================

export function computeParametricEqLab(mIn) {
  const n = Number(mIn);
  const m = Number.isFinite(n) ? Number(Math.max(-6, Math.min(8, n)).toFixed(2)) : 3;

  // Equation: m * x^2 - 4x + 1 = 0
  if (Math.abs(m) < 1e-9) {
    return {
      m: 0,
      kind: 'linear',
      discriminant: null,
      rootCount: 1,
      roots: [0.25],
      vietaSum: null,
      vietaProd: null,
      vertexX: null,
      vertexY: null,
      rootSignSummary: 'linear-single',
    };
  }

  const discriminant = Number((16 - 4 * m).toFixed(4));
  const vietaSum = 4 / m;
  const vietaProd = 1 / m;
  const vertexX = 2 / m;
  const vertexY = 1 - 4 / m;

  if (discriminant > 1e-9) {
    const sd = Math.sqrt(discriminant);
    const r1 = (4 - sd) / (2 * m);
    const r2 = (4 + sd) / (2 * m);
    const roots = r1 <= r2 ? [r1, r2] : [r2, r1];
    return {
      m,
      kind: 'two-roots',
      discriminant,
      rootCount: 2,
      roots,
      vietaSum,
      vietaProd,
      vertexX,
      vertexY,
      rootSignSummary: m < 0 ? 'opposite-signs' : 'both-positive',
    };
  }

  if (Math.abs(discriminant) <= 1e-9) {
    return {
      m,
      kind: 'double-root',
      discriminant: 0,
      rootCount: 1,
      roots: [0.5],
      vietaSum,
      vietaProd,
      vertexX,
      vertexY,
      rootSignSummary: 'double-positive',
    };
  }

  return {
    m,
    kind: 'no-real',
    discriminant,
    rootCount: 0,
    roots: [],
    vietaSum,
    vietaProd,
    vertexX,
    vertexY,
    rootSignSummary: 'no-real',
  };
}

// ============================================================================
// 6. Descriptive Statistics, Charts & Averages Lab (descriptive-stats-lab)
// ============================================================================

export function computeDescriptiveStatsLab(valuesIn) {
  const defaults = [4, 5, 5, 6, 10];
  const raw = Array.isArray(valuesIn) && valuesIn.length >= 3 ? valuesIn : defaults;
  const values = raw.slice(0, 8).map((v, i) => {
    const n = Number(v);
    return Number.isFinite(n) ? Number(Math.max(0, Math.min(100, n)).toFixed(2)) : defaults[i % defaults.length];
  });
  const n = values.length;
  const sorted = [...values].sort((x, y) => x - y);
  const sum = values.reduce((acc, v) => acc + v, 0);
  const mean = sum / n;
  const median =
    n % 2 === 1 ? sorted[(n - 1) / 2] : (sorted[n / 2 - 1] + sorted[n / 2]) / 2;
  const range = sorted[n - 1] - sorted[0];

  const freq = new Map();
  for (const v of sorted) {
    freq.set(v, (freq.get(v) || 0) + 1);
  }
  let maxFreq = 0;
  for (const c of freq.values()) {
    if (c > maxFreq) maxFreq = c;
  }
  const modes = maxFreq > 1 ? [...freq.entries()].filter(([, c]) => c === maxFreq).map(([v]) => v) : [];

  const deviations = values.map((v) => Number((v - mean).toFixed(4)));
  const deviationSum = Number(deviations.reduce((acc, d) => acc + d, 0).toFixed(6));
  const hasOutlier = Math.abs(mean - median) >= 1.5;

  return {
    values,
    sorted,
    n,
    sum,
    mean,
    median,
    modes,
    maxFreq,
    range,
    deviations,
    deviationSum,
    hasOutlier,
  };
}

// ============================================================================
// Interactive Lab Markup Renderer (Batch 11)
// ============================================================================

export function renderCompleteness11InteractiveMarkup(type, headerHtml, lang, _ui, escapeHtml) {
  const isBg = lang !== 'en';

  if (type === 'decimal-ops-lab') {
    const lblOp = isBg ? 'Действие:' : 'Operation:';
    const lblPresets = isBg ? 'Примери:' : 'Presets:';
    return `
      <div class="mm-lab" data-lab="decimal-ops-lab">
        ${headerHtml}
        <div class="mm-lab-controls">
          <label class="mm-field">a = <input type="number" id="mm-dec-a" value="2.45" min="-99" max="99" step="0.05" /></label>
          <label class="mm-field">${escapeHtml(lblOp)}
            <select id="mm-dec-op">
              <option value="+">+</option>
              <option value="-">−</option>
              <option value="*" selected>×</option>
              <option value="/">÷</option>
            </select>
          </label>
          <label class="mm-field">b = <input type="number" id="mm-dec-b" value="0.15" min="-99" max="99" step="0.05" /></label>
          <div class="mm-div-presets" role="group" aria-label="${escapeHtml(lblPresets)}">
            <span class="mm-div-presets-label">${escapeHtml(lblPresets)}</span>
            <button type="button" class="mm-preset-btn" data-dec="12.5,3.75,+">12.5 + 3.75</button>
            <button type="button" class="mm-preset-btn" data-dec="2.45,0.15,*">2.45 × 0.15</button>
            <button type="button" class="mm-preset-btn" data-dec="4.5,0.15,/">4.5 ÷ 0.15</button>
            <button type="button" class="mm-preset-btn" data-dec="10,2.35,-">10 − 2.35</button>
          </div>
        </div>
        <div class="mm-lab-display">
          <div id="mm-dec-formula"></div>
          <div class="mm-peano-note" id="mm-dec-note"></div>
          <div class="mm-geo-stage" id="mm-dec-svg-wrap"></div>
        </div>
      </div>
    `;
  }

  if (type === 'fractional-exponents-lab') {
    const lblPresets = isBg ? 'Примери:' : 'Presets:';
    return `
      <div class="mm-lab" data-lab="fractional-exponents-lab">
        ${headerHtml}
        <div class="mm-lab-controls">
          <label class="mm-field">a = <input type="number" id="mm-fexp-base" value="8" min="1" max="64" step="1" /></label>
          <label class="mm-field">m = <input type="number" id="mm-fexp-num" value="2" min="-6" max="6" step="1" /></label>
          <label class="mm-field">n = <input type="number" id="mm-fexp-den" value="3" min="1" max="6" step="1" /></label>
          <div class="mm-div-presets" role="group" aria-label="${escapeHtml(lblPresets)}">
            <span class="mm-div-presets-label">${escapeHtml(lblPresets)}</span>
            <button type="button" class="mm-preset-btn" data-fexp="8,2,3">8^(2/3)</button>
            <button type="button" class="mm-preset-btn" data-fexp="16,-3,4">16^(−3/4)</button>
            <button type="button" class="mm-preset-btn" data-fexp="27,-1,3">27^(−1/3)</button>
            <button type="button" class="mm-preset-btn" data-fexp="5,0,1">5^0</button>
          </div>
        </div>
        <div class="mm-lab-display">
          <div id="mm-fexp-formula"></div>
          <div class="mm-peano-note" id="mm-fexp-note"></div>
          <div class="mm-geo-stage" id="mm-fexp-svg-wrap"></div>
        </div>
      </div>
    `;
  }

  if (type === 'angle-bisector-lab') {
    const lblPresets = isBg ? 'Триъгълници:' : 'Triangles:';
    return `
      <div class="mm-lab" data-lab="angle-bisector-lab">
        ${headerHtml}
        <div class="mm-lab-controls">
          <label class="mm-field">a = BC = <input type="number" id="mm-bis-a" value="9" min="2" max="24" step="1" /></label>
          <label class="mm-field">b = AC = <input type="number" id="mm-bis-b" value="6" min="2" max="24" step="1" /></label>
          <label class="mm-field">c = AB = <input type="number" id="mm-bis-c" value="10" min="2" max="24" step="1" /></label>
          <div class="mm-div-presets" role="group" aria-label="${escapeHtml(lblPresets)}">
            <span class="mm-div-presets-label">${escapeHtml(lblPresets)}</span>
            <button type="button" class="mm-preset-btn" data-bis="9,6,10">9, 6, 10</button>
            <button type="button" class="mm-preset-btn" data-bis="12,8,10">12, 8, 10</button>
            <button type="button" class="mm-preset-btn" data-bis="10,10,12">${isBg ? 'Равнобедрен' : 'Isosceles'}</button>
            <button type="button" class="mm-preset-btn" data-bis="8,6,10">${isBg ? 'Прав (6-8-10)' : 'Right (6-8-10)'}</button>
          </div>
        </div>
        <div class="mm-lab-display">
          <div id="mm-bis-formula"></div>
          <div class="mm-peano-note" id="mm-bis-note"></div>
          <div class="mm-geo-stage" id="mm-bis-svg-wrap"></div>
        </div>
      </div>
    `;
  }

  if (type === 'solid-nets-lab') {
    const lblShape = isBg ? 'Тяло:' : 'Solid:';
    const lblPresets = isBg ? 'Примери:' : 'Presets:';
    return `
      <div class="mm-lab" data-lab="solid-nets-lab">
        ${headerHtml}
        <div class="mm-lab-controls">
          <label class="mm-field">${escapeHtml(lblShape)}
            <select id="mm-solid-shape">
              <option value="cone" selected>${isBg ? 'Прав кръгов конус' : 'Right circular cone'}</option>
              <option value="cylinder">${isBg ? 'Прав кръгов цилиндър' : 'Right circular cylinder'}</option>
              <option value="pyramid">${isBg ? 'Правилна 4-ъг. пирамида' : 'Regular square pyramid'}</option>
              <option value="sphere">${isBg ? 'Сфера / кълбо' : 'Sphere / ball'}</option>
            </select>
          </label>
          <label class="mm-field">r / a = <input type="number" id="mm-solid-r" value="3" min="2" max="15" step="1" /></label>
          <label class="mm-field">h = <input type="number" id="mm-solid-h" value="4" min="2" max="20" step="1" /></label>
          <div class="mm-div-presets" role="group" aria-label="${escapeHtml(lblPresets)}">
            <span class="mm-div-presets-label">${escapeHtml(lblPresets)}</span>
            <button type="button" class="mm-preset-btn" data-solid="cone,3,4">${isBg ? 'Конус 3-4-5' : 'Cone 3-4-5'}</button>
            <button type="button" class="mm-preset-btn" data-solid="cylinder,4,6">${isBg ? 'Цилиндър 4×6' : 'Cylinder 4×6'}</button>
            <button type="button" class="mm-preset-btn" data-solid="pyramid,6,4">${isBg ? 'Пирамида 6, h=4' : 'Pyramid 6, h=4'}</button>
            <button type="button" class="mm-preset-btn" data-solid="sphere,5,5">${isBg ? 'Сфера R=5' : 'Sphere R=5'}</button>
          </div>
        </div>
        <div class="mm-lab-display">
          <div id="mm-solid-formula"></div>
          <div class="mm-peano-note" id="mm-solid-note"></div>
          <div class="mm-geo-stage" id="mm-solid-svg-wrap"></div>
        </div>
      </div>
    `;
  }

  if (type === 'parametric-eq-lab') {
    const lblPresets = isBg ? 'Критични стойности:' : 'Critical values:';
    return `
      <div class="mm-lab" data-lab="parametric-eq-lab">
        ${headerHtml}
        <div class="mm-lab-controls">
          <label class="mm-field">m = <input type="number" id="mm-par-m" value="3" min="-6" max="8" step="0.5" /></label>
          <div class="mm-div-presets" role="group" aria-label="${escapeHtml(lblPresets)}">
            <span class="mm-div-presets-label">${escapeHtml(lblPresets)}</span>
            <button type="button" class="mm-preset-btn" data-par="-2">m = −2</button>
            <button type="button" class="mm-preset-btn" data-par="0">${isBg ? 'm = 0 (линейно)' : 'm = 0 (linear)'}</button>
            <button type="button" class="mm-preset-btn" data-par="3">m = 3</button>
            <button type="button" class="mm-preset-btn" data-par="4">${isBg ? 'm = 4 (D = 0)' : 'm = 4 (D = 0)'}</button>
            <button type="button" class="mm-preset-btn" data-par="6">${isBg ? 'm = 6 (D < 0)' : 'm = 6 (D < 0)'}</button>
          </div>
        </div>
        <div class="mm-lab-display">
          <div id="mm-par-formula"></div>
          <div class="mm-peano-note" id="mm-par-note"></div>
          <div class="mm-geo-stage" id="mm-par-svg-wrap"></div>
        </div>
      </div>
    `;
  }

  if (type === 'descriptive-stats-lab') {
    const lblPresets = isBg ? 'Извадки:' : 'Datasets:';
    return `
      <div class="mm-lab" data-lab="descriptive-stats-lab">
        ${headerHtml}
        <div class="mm-lab-controls">
          <label class="mm-field">x₁ = <input type="number" id="mm-stat-1" value="4" min="0" max="100" step="1" /></label>
          <label class="mm-field">x₂ = <input type="number" id="mm-stat-2" value="5" min="0" max="100" step="1" /></label>
          <label class="mm-field">x₃ = <input type="number" id="mm-stat-3" value="5" min="0" max="100" step="1" /></label>
          <label class="mm-field">x₄ = <input type="number" id="mm-stat-4" value="6" min="0" max="100" step="1" /></label>
          <label class="mm-field">x₅ = <input type="number" id="mm-stat-5" value="10" min="0" max="100" step="1" /></label>
          <div class="mm-div-presets" role="group" aria-label="${escapeHtml(lblPresets)}">
            <span class="mm-div-presets-label">${escapeHtml(lblPresets)}</span>
            <button type="button" class="mm-preset-btn" data-stat="4,5,5,6,10">${isBg ? 'Умерено' : 'Moderate'}</button>
            <button type="button" class="mm-preset-btn" data-stat="4,5,5,6,30">${isBg ? 'С изхвърчаща (30)' : 'With outlier (30)'}</button>
            <button type="button" class="mm-preset-btn" data-stat="6,6,6,6,6">${isBg ? 'Равни' : 'Uniform'}</button>
            <button type="button" class="mm-preset-btn" data-stat="2,4,6,8,10">${isBg ? 'Симетрични' : 'Symmetric'}</button>
          </div>
        </div>
        <div class="mm-lab-display">
          <div id="mm-stat-formula"></div>
          <div class="mm-peano-note" id="mm-stat-note"></div>
          <div class="mm-geo-stage" id="mm-stat-svg-wrap"></div>
        </div>
      </div>
    `;
  }

  return '';
}

// ============================================================================
// Interactive Lab Binder (Batch 11)
// ============================================================================

export function bindCompleteness11InteractiveLab(type, lang, renderMath, renderLabNote = renderMath) {
  const isBg = lang !== 'en';

  if (type === 'decimal-ops-lab') {
    const aEl = document.getElementById('mm-dec-a');
    const bEl = document.getElementById('mm-dec-b');
    const opEl = document.getElementById('mm-dec-op');
    const formulaEl = document.getElementById('mm-dec-formula');
    const noteEl = document.getElementById('mm-dec-note');
    const wrapEl = document.getElementById('mm-dec-svg-wrap');

    const opSym = { '+': '+', '-': '-', '*': '\\cdot', '/': ':' };

    const update = () => {
      const r = computeDecimalOpsLab(aEl?.value, bEl?.value, opEl?.value);
      const aStr = fmtNum(r.a, 2);
      const bStr = fmtNum(r.b, 2);
      const resStr = fmtNum(r.result, 4);
      const bDisp = r.b < 0 ? `(${bStr})` : bStr;

      if (formulaEl) {
        let eq = `${aStr} ${opSym[r.op]} ${bDisp} = ${resStr}`;
        if (r.op === '*') {
          eq = `${aStr} \\cdot ${bDisp} = \\frac{${r.intA} \\cdot ${r.intB < 0 ? `(${r.intB})` : r.intB}}{10^{${r.totalDec}}} = ${resStr}`;
        } else if (r.op === '/') {
          eq = `${aStr} : ${bDisp} = ${fmtNum(r.shiftedA, 2)} : ${r.shiftedB < 0 ? `(${r.shiftedB})` : r.shiftedB} ${r.isExact ? '=' : '\\approx'} ${resStr}`;
        }
        formulaEl.innerHTML = renderMath(`$$${eq}$$`);
      }

      if (noteEl) {
        let msg = '';
        if (r.op === '+' || r.op === '-') {
          msg = isBg
            ? `Подравняваме десетичните запетаи на $${r.alignDec}$ знака след запетаята ($${r.a.toFixed(r.alignDec)}$ и $${r.b.toFixed(r.alignDec)}$), така че да събираме/изваждаме едноименни разреди.`
            : `We align the decimal points to $${r.alignDec}$ decimal places ($${r.a.toFixed(r.alignDec)}$ and $${r.b.toFixed(r.alignDec)}$) so matching place values combine directly.`;
        } else if (r.op === '*') {
          msg = isBg
            ? `Броят на знаците след запетаята се събира: $${r.da} + ${r.db} = ${r.totalDec}$. Умножаваме целите числа $${r.intA} \\cdot ${r.intB} = ${r.intProd}$ и преместваме запетаята с $${r.totalDec}$ позиции наляво.`
            : `Decimal places add up: $${r.da} + ${r.db} = ${r.totalDec}$. We multiply integers $${r.intA} \\cdot ${r.intB} = ${r.intProd}$ and shift the decimal point $${r.totalDec}$ places left.`;
        } else {
          msg = isBg
            ? `Умножаваме и делимото, и делителя по $10^{${r.shiftPow}} = ${r.shiftFactor}$, за да стане делителят цяло число ($${r.shiftedB}$), без да променяме частното.`
            : `We multiply both dividend and divisor by $10^{${r.shiftPow}} = ${r.shiftFactor}$ to make the divisor an integer ($${r.shiftedB}$) while preserving the quotient.`;
        }
        noteEl.innerHTML = renderLabNote(msg);
      }

      if (wrapEl) {
        const badgeTitle =
          r.op === '+' || r.op === '-'
            ? isBg
              ? 'Подравнена запетая'
              : 'Aligned decimal point'
            : r.op === '*'
              ? isBg
                ? 'Сбор на знаците'
                : 'Sum of decimal places'
              : isBg
                ? 'Изместване на запетаята'
                : 'Decimal point shift';

        const ruleLine1 =
          r.op === '+' || r.op === '-'
            ? `${r.a.toFixed(r.alignDec)}  ${r.op}  ${r.b.toFixed(r.alignDec)}`
            : r.op === '*'
              ? `${r.intA} × ${r.intB} = ${r.intProd}`
              : `× 10^${r.shiftPow} → ${fmtNum(r.shiftedA, 2)} ÷ ${r.shiftedB}`;

        const ruleLine2 =
          r.op === '+' || r.op === '-'
            ? isBg
              ? `${r.alignDec} знака след зап.`
              : `${r.alignDec} decimal places`
            : r.op === '*'
              ? isBg
                ? `${r.da} + ${r.db} = ${r.totalDec} знака`
                : `${r.da} + ${r.db} = ${r.totalDec} places`
              : isBg
                ? `Делител = цяло (${r.shiftedB})`
                : `Integer divisor (${r.shiftedB})`;

        const placeCols = [
          { lbl: '10', pow: 1 },
          { lbl: '1', pow: 0 },
          { lbl: '0.1', pow: -1 },
          { lbl: '0.01', pow: -2 },
          { lbl: '0.001', pow: -3 },
        ];
        const absRes = Math.abs(r.result);
        const cells = placeCols
          .map((c, idx) => {
            const cx = 30 + idx * 52;
            const digit = Math.floor((absRes + 1e-9) / Math.pow(10, c.pow)) % 10;
            const isFrac = c.pow < 0;
            return `
              <rect x="${cx}" y="54" width="44" height="44" rx="8" fill="${isFrac ? '#fff7ed' : '#eff6ff'}" stroke="${isFrac ? '#e06d38' : '#2563eb'}" stroke-width="1.3" />
              <text x="${cx + 22}" y="44" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10" fill="#5e657a">${c.lbl}</text>
              <text x="${cx + 22}" y="82" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="18" font-weight="700" fill="${isFrac ? '#c45624' : '#1c1e2a'}">${digit}</text>
            `;
          })
          .join('');

        wrapEl.innerHTML = formatSvgPrimes(`
          <svg class="mm-geo-svg" viewBox="0 0 460 170" role="img" aria-label="Decimal place value shift diagram">
            <rect x="14" y="14" width="286" height="142" rx="10" fill="#f7f8fa" stroke="#e3e6ed" />
            <text x="157" y="30" text-anchor="middle" font-family="Manrope, sans-serif" font-size="11.5" font-weight="700" fill="#1c1e2a">${isBg ? 'Разреди на модула на резултата' : 'Place-value breakdown of |result|'}</text>
            ${cells}
            <circle cx="130" cy="96" r="3.2" fill="#e06d38" />
            <rect x="28" y="114" width="258" height="28" rx="6" fill="#ffffff" stroke="#d5dae6" />
            <text x="157" y="132" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="600" fill="#1c1e2a">${ruleLine1}</text>

            <rect x="312" y="14" width="134" height="142" rx="10" fill="#1c1e2a" />
            <text x="379" y="42" text-anchor="middle" font-family="Manrope, sans-serif" font-size="11" font-weight="700" fill="#a5b4fc">${badgeTitle}</text>
            <text x="379" y="84" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="19" font-weight="700" fill="#86e3d3">${resStr}</text>
            <text x="379" y="116" text-anchor="middle" font-family="Manrope, sans-serif" font-size="11" fill="#f3a683">${ruleLine2}</text>
            <text x="379" y="140" text-anchor="middle" font-family="Manrope, sans-serif" font-size="10.5" fill="#cbd5e1">${r.isExact ? (isBg ? 'точно' : 'exact') : (isBg ? 'закръглено' : 'rounded')}</text>
          </svg>
        `);
      }
    };

    [aEl, bEl, opEl].forEach((el) => el?.addEventListener('input', update));
    opEl?.addEventListener('change', update);
    document.querySelectorAll('[data-dec]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const [a, b, op] = (btn.getAttribute('data-dec') || '2.45,0.15,*').split(',');
        if (aEl) aEl.value = a;
        if (bEl) bEl.value = b;
        if (opEl) opEl.value = op;
        update();
      });
    });
    update();
  }

  if (type === 'fractional-exponents-lab') {
    const baseEl = document.getElementById('mm-fexp-base');
    const numEl = document.getElementById('mm-fexp-num');
    const denEl = document.getElementById('mm-fexp-den');
    const formulaEl = document.getElementById('mm-fexp-formula');
    const noteEl = document.getElementById('mm-fexp-note');
    const wrapEl = document.getElementById('mm-fexp-svg-wrap');

    const update = () => {
      const r = computeFractionalExponentLab(baseEl?.value, numEl?.value, denEl?.value);
      const expLatex = r.sd === 1 ? `${r.sn}` : `\\frac{${r.sn}}{${r.sd}}`;
      const absSn = Math.abs(r.sn);
      const rootLatex =
        r.sd === 1
          ? `${r.base}^{${absSn}}`
          : r.sd === 2
            ? absSn === 1
              ? `\\sqrt{${r.base}}`
              : `\\left(\\sqrt{${r.base}}\\right)^{${absSn}}`
            : absSn === 1
              ? `\\sqrt[${r.sd}]{${r.base}}`
              : `\\left(\\sqrt[${r.sd}]{${r.base}}\\right)^{${absSn}}`;

      let chainLatex = '';
      if (r.isZeroExp) {
        chainLatex = `${r.base}^{0} = 1`;
      } else if (r.isNegativeExp) {
        const valLatex = r.exactFrac
          ? r.exactFrac.den === 1
            ? `${r.exactFrac.num}`
            : `\\frac{${r.exactFrac.num}}{${r.exactFrac.den}} \\approx ${fmtNum(r.value, 4)}`
          : `\\approx ${fmtNum(r.value, 4)}`;
        chainLatex = `${r.base}^{${expLatex}} = \\frac{1}{${rootLatex}} = ${valLatex}`;
      } else {
        const valLatex = r.exactFrac
          ? `${r.exactFrac.num}`
          : `\\approx ${fmtNum(r.value, 4)}`;
        chainLatex = `${r.base}^{${expLatex}} = ${rootLatex} ${r.exactFrac ? '=' : ''} ${valLatex}`;
      }

      if (formulaEl) {
        formulaEl.innerHTML = renderMath(`$$${chainLatex}$$`);
      }

      if (noteEl) {
        const msg = r.isZeroExp
          ? isBg
            ? `Нулевият степенен показател за всяко $a > 0$ дава $a^0 = 1$, защото $a^k : a^k = a^{k-k} = 1$.`
            : `Any positive base raised to the zero power equals $1$, since $a^k / a^k = a^{k-k} = 1$.`
          : r.isNegativeExp
            ? isBg
              ? `Отрицателният показател обръща степента в реципрочна ($a^{-p} = 1/a^p$), без да прави резултата отрицателен: стойността остава строго положителна ($${fmtNum(r.value, 4)} > 0$).`
              : `A negative exponent takes the reciprocal ($a^{-p} = 1/a^p$) without flipping the sign: the value remains strictly positive ($${fmtNum(r.value, 4)} > 0$).`
            : isBg
              ? `Знаменателят $n = ${r.sd}$ е показателят на корена ($\\sqrt[${r.sd}]{${r.base}} \\approx ${fmtNum(r.rootVal, 3)}$), а числителят $m = ${r.sn}$ е степента.`
              : `The denominator $n = ${r.sd}$ is the root index ($\\sqrt[${r.sd}]{${r.base}} \\approx ${fmtNum(r.rootVal, 3)}$), while the numerator $m = ${r.sn}$ is the power.`;
        noteEl.innerHTML = renderLabNote(msg);
      }

      if (wrapEl) {
        const maxVal = Math.max(1, ...r.ladder.map((it) => it.val));
        const barAreaW = 248;
        const bars = r.ladder
          .map((item, idx) => {
            const x = 32 + idx * 50;
            const logH = Math.log10(item.val + 1) / Math.log10(maxVal + 1);
            const h = Math.max(10, Math.round(logH * 78));
            const y = 122 - h;
            const active = Math.abs(item.exp - r.expVal) < 1e-6;
            const fill = active ? '#e06d38' : item.exp < 0 ? '#2563eb' : '#0f766e';
            return `
              <rect x="${x}" y="${y}" width="34" height="${h}" rx="5" fill="${fill}" opacity="${active ? '1' : '0.72'}" />
              <text x="${x + 17}" y="${y - 5}" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="9.5" font-weight="700" fill="#1c1e2a">${fmtNum(item.val, 2)}</text>
              <text x="${x + 17}" y="139" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10" fill="#4f566b">${item.label}</text>
            `;
          })
          .join('');

        const exactStr = r.exactFrac
          ? r.exactFrac.den === 1
            ? `${r.exactFrac.num}`
            : `${r.exactFrac.num}/${r.exactFrac.den}`
          : `≈ ${fmtNum(r.value, 3)}`;

        wrapEl.innerHTML = formatSvgPrimes(`
          <svg class="mm-geo-svg" viewBox="0 0 460 172" role="img" aria-label="Fractional exponent ladder visualization">
            <rect x="14" y="14" width="${barAreaW + 36}" height="144" rx="10" fill="#f7f8fa" stroke="#e3e6ed" />
            <text x="156" y="30" text-anchor="middle" font-family="Manrope, sans-serif" font-size="11.5" font-weight="700" fill="#1c1e2a">${isBg ? `Стълба на степените с основа ${r.base}` : `Exponent ladder for base ${r.base}`}</text>
            <line x1="24" y1="122" x2="288" y2="122" stroke="#cbd5e1" stroke-width="1.2" />
            ${bars}
            <rect x="310" y="14" width="136" height="144" rx="10" fill="#1c1e2a" />
            <text x="378" y="42" text-anchor="middle" font-family="Manrope, sans-serif" font-size="11" font-weight="700" fill="#a5b4fc">${isBg ? 'Съкратен показател' : 'Reduced exponent'}</text>
            <text x="378" y="72" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="15" font-weight="700" fill="#f3a683">${r.sd === 1 ? r.sn : `${r.sn}/${r.sd}`}</text>
            <text x="378" y="106" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="18" font-weight="700" fill="#86e3d3">${exactStr}</text>
            <text x="378" y="136" text-anchor="middle" font-family="Manrope, sans-serif" font-size="10.5" fill="#cbd5e1">${r.isNegativeExp ? (isBg ? 'Реципрочна (> 0)' : 'Reciprocal (> 0)') : (isBg ? 'Корен и степен' : 'Root & power')}</text>
          </svg>
        `);
      }
    };

    [baseEl, numEl, denEl].forEach((el) => el?.addEventListener('input', update));
    document.querySelectorAll('[data-fexp]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const [base, num, den] = (btn.getAttribute('data-fexp') || '8,2,3').split(',');
        if (baseEl) baseEl.value = base;
        if (numEl) numEl.value = num;
        if (denEl) denEl.value = den;
        update();
      });
    });
    update();
  }

  if (type === 'angle-bisector-lab') {
    const aEl = document.getElementById('mm-bis-a');
    const bEl = document.getElementById('mm-bis-b');
    const cEl = document.getElementById('mm-bis-c');
    const formulaEl = document.getElementById('mm-bis-formula');
    const noteEl = document.getElementById('mm-bis-note');
    const wrapEl = document.getElementById('mm-bis-svg-wrap');

    const update = () => {
      const r = computeAngleBisectorLab(aEl?.value, bEl?.value, cEl?.value);
      if (!r.valid) {
        if (formulaEl) {
          formulaEl.innerHTML = renderMath(
            isBg
              ? `$$\\text{Неравенството на триъгълника е нарушено: } a=${r.a},\\; b=${r.b},\\; c=${r.c}$$`
              : `$$\\text{Triangle inequality violated: } a=${r.a},\\; b=${r.b},\\; c=${r.c}$$`
          );
        }
        if (noteEl) {
          noteEl.innerHTML = renderLabNote(
            isBg
              ? 'За да съществува триъгълник, сборът на всеки две страни трябва да е строго по-голям от третата.'
              : 'For a triangle to exist, the sum of any two sides must be strictly greater than the third side.'
          );
        }
        if (wrapEl) wrapEl.innerHTML = '';
        return;
      }

      if (formulaEl) {
        formulaEl.innerHTML = renderMath(
          `$$\\frac{AD}{DB} = \\frac{b}{a} = \\frac{${fmtNum(r.b)}}{${fmtNum(r.a)}} = ${fmtNum(r.ratio, 3)}, \\quad AD = ${fmtNum(r.m, 2)}, \\quad DB = ${fmtNum(r.n, 2)}, \\quad l_c = ${fmtNum(r.lc, 2)}$$`
        );
      }

      if (noteEl) {
        const msg = isBg
          ? `Ъглополовящата $CD$ разделя $\\angle C = ${fmtNum(r.angleC, 1)}^\\circ$ на два равни ъгъла по $${fmtNum(r.halfAngleC, 1)}^\\circ$ и има дължина $l_c = \\sqrt{ab - mn} \\approx ${fmtNum(r.lc, 2)}$. За сравнение, медианата $CM$ (пунктир) има дължина $m_c \\approx ${fmtNum(r.mc, 2)}$ и съвпада с $CD$ само при $a = b$.`
          : `Angle bisector $CD$ splits $\\angle C = ${fmtNum(r.angleC, 1)}^\\circ$ into two equal angles of $${fmtNum(r.halfAngleC, 1)}^\\circ$ with length $l_c = \\sqrt{ab - mn} \\approx ${fmtNum(r.lc, 2)}$. For comparison, median $CM$ (dashed) has length $m_c \\approx ${fmtNum(r.mc, 2)}$ and coincides with $CD$ only when $a = b$.`;
        noteEl.innerHTML = renderLabNote(msg);
      }

      if (wrapEl) {
        const minX = Math.min(0, r.C.x);
        const maxX = Math.max(r.c, r.C.x);
        const spanX = Math.max(1, maxX - minX);
        const spanY = Math.max(1, r.C.y);
        const scale = Math.min(220 / spanX, 118 / spanY);
        const ox = 36 + (230 - spanX * scale) / 2 - minX * scale;
        const oy = 158;
        const px = (pt) => ox + pt.x * scale;
        const py = (pt) => oy - pt.y * scale;

        const Ax = px(r.A), Ay = py(r.A);
        const Bx = px(r.B), By = py(r.B);
        const Cx = px(r.C), Cy = py(r.C);
        const Dx = px(r.D), Dy = py(r.D);
        const Mx = px(r.M), My = py(r.M);

        wrapEl.innerHTML = formatSvgPrimes(`
          <svg class="mm-geo-svg" viewBox="0 0 460 194" role="img" aria-label="Angle bisector and median comparison">
            <rect x="14" y="12" width="284" height="170" rx="10" fill="#f7f8fa" stroke="#e3e6ed" />
            <polygon points="${Ax.toFixed(1)},${Ay.toFixed(1)} ${Bx.toFixed(1)},${By.toFixed(1)} ${Cx.toFixed(1)},${Cy.toFixed(1)}" fill="rgba(37,99,235,0.06)" stroke="#1c1e2a" stroke-width="2" />
            <line x1="${Cx.toFixed(1)}" y1="${Cy.toFixed(1)}" x2="${Mx.toFixed(1)}" y2="${My.toFixed(1)}" stroke="#0f766e" stroke-width="1.6" stroke-dasharray="5 4" />
            <line x1="${Cx.toFixed(1)}" y1="${Cy.toFixed(1)}" x2="${Dx.toFixed(1)}" y2="${Dy.toFixed(1)}" stroke="#e06d38" stroke-width="2.4" />
            <circle cx="${Ax.toFixed(1)}" cy="${Ay.toFixed(1)}" r="3.5" fill="#1c1e2a" />
            <circle cx="${Bx.toFixed(1)}" cy="${By.toFixed(1)}" r="3.5" fill="#1c1e2a" />
            <circle cx="${Cx.toFixed(1)}" cy="${Cy.toFixed(1)}" r="3.5" fill="#1c1e2a" />
            <circle cx="${Dx.toFixed(1)}" cy="${Dy.toFixed(1)}" r="4" fill="#e06d38" />
            <circle cx="${Mx.toFixed(1)}" cy="${My.toFixed(1)}" r="3.2" fill="#0f766e" />
            <text x="${(Ax - 10).toFixed(1)}" y="${(Ay + 14).toFixed(1)}" font-family="Manrope, sans-serif" font-size="12" font-weight="700" fill="#1c1e2a">A</text>
            <text x="${(Bx + 4).toFixed(1)}" y="${(By + 14).toFixed(1)}" font-family="Manrope, sans-serif" font-size="12" font-weight="700" fill="#1c1e2a">B</text>
            <text x="${Cx.toFixed(1)}" y="${(Cy - 9).toFixed(1)}" text-anchor="middle" font-family="Manrope, sans-serif" font-size="12" font-weight="700" fill="#1c1e2a">C</text>
            <text x="${Dx.toFixed(1)}" y="${(Dy + 15).toFixed(1)}" text-anchor="middle" font-family="Manrope, sans-serif" font-size="11.5" font-weight="700" fill="#c45624">D</text>
            ${Math.abs(Dx - Mx) > 12 ? `<text x="${Mx.toFixed(1)}" y="${(My + 15).toFixed(1)}" text-anchor="middle" font-family="Manrope, sans-serif" font-size="11" font-weight="700" fill="#0f766e">M</text>` : ''}
            <text x="${((Ax + Cx) / 2 - 12).toFixed(1)}" y="${((Ay + Cy) / 2).toFixed(1)}" text-anchor="end" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="#2563eb">b=${fmtNum(r.b)}</text>
            <text x="${((Bx + Cx) / 2 + 12).toFixed(1)}" y="${((By + Cy) / 2).toFixed(1)}" text-anchor="start" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="#2563eb">a=${fmtNum(r.a)}</text>

            <rect x="310" y="12" width="136" height="170" rx="10" fill="#1c1e2a" />
            <text x="378" y="38" text-anchor="middle" font-family="Manrope, sans-serif" font-size="11" font-weight="700" fill="#a5b4fc">${isBg ? 'Отсечки на AB' : 'Segments on AB'}</text>
            <text x="378" y="64" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#f3a683">AD = ${fmtNum(r.m, 2)}</text>
            <text x="378" y="84" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#f3a683">DB = ${fmtNum(r.n, 2)}</text>
            <line x1="328" y1="100" x2="428" y2="100" stroke="#363a4f" stroke-width="1" />
            <text x="378" y="124" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12.5" font-weight="700" fill="#ffffff">l<tspan dy="3" font-size="9">c</tspan><tspan dy="-3"> = ${fmtNum(r.lc, 2)}</tspan></text>
            <text x="378" y="148" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" fill="#86e3d3">m<tspan dy="3" font-size="9">c</tspan><tspan dy="-3"> = ${fmtNum(r.mc, 2)}</tspan></text>
            <text x="378" y="170" text-anchor="middle" font-family="Manrope, sans-serif" font-size="9" fill="#cbd5e1">${isBg ? 'CD оранжево · CM пунктир' : 'CD orange · CM dashed'}</text>
          </svg>
        `);
      }
    };

    [aEl, bEl, cEl].forEach((el) => el?.addEventListener('input', update));
    document.querySelectorAll('[data-bis]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const [a, b, c] = (btn.getAttribute('data-bis') || '9,6,10').split(',');
        if (aEl) aEl.value = a;
        if (bEl) bEl.value = b;
        if (cEl) cEl.value = c;
        update();
      });
    });
    update();
  }

  if (type === 'solid-nets-lab') {
    const shapeEl = document.getElementById('mm-solid-shape');
    const rEl = document.getElementById('mm-solid-r');
    const hEl = document.getElementById('mm-solid-h');
    const formulaEl = document.getElementById('mm-solid-formula');
    const noteEl = document.getElementById('mm-solid-note');
    const wrapEl = document.getElementById('mm-solid-svg-wrap');

    const update = () => {
      const r = computeSolidNetsLab(shapeEl?.value, rEl?.value, hEl?.value);
      if (formulaEl) {
        let tex = '';
        if (r.shape === 'cone') {
          tex = `l = \\sqrt{${fmtNum(r.r)}^2 + ${fmtNum(r.h)}^2} \\approx ${fmtNum(r.slant, 2)}, \\quad S_1 \\approx ${fmtNum(r.totalArea, 2)}, \\quad V = \\frac{1}{3}\\pi r^2 h \\approx ${fmtNum(r.volume, 2)}`;
        } else if (r.shape === 'cylinder') {
          tex = `S = 2\\pi r h \\approx ${fmtNum(r.lateralArea, 2)}, \\quad S_1 = S + 2B \\approx ${fmtNum(r.totalArea, 2)}, \\quad V = \\pi r^2 h \\approx ${fmtNum(r.volume, 2)}`;
        } else if (r.shape === 'pyramid') {
          tex = `k = \\sqrt{(a/2)^2 + h^2} \\approx ${fmtNum(r.slant, 2)}, \\quad S_1 = a^2 + 2ak \\approx ${fmtNum(r.totalArea, 2)}, \\quad V = \\frac{1}{3}a^2 h \\approx ${fmtNum(r.volume, 2)}`;
        } else {
          tex = `S = 4\\pi R^2 \\approx ${fmtNum(r.totalArea, 2)}, \\quad V = \\frac{4}{3}\\pi R^3 \\approx ${fmtNum(r.volume, 2)}`;
        }
        formulaEl.innerHTML = renderMath(`$$${tex}$$`);
      }

      if (noteEl) {
        let msg = '';
        if (r.shape === 'cone') {
          msg = isBg
            ? `Развивката на околната повърхнина на конуса е кръгов сектор с радиус $l \\approx ${fmtNum(r.slant, 2)}$ и централен ъгъл $\\varphi = \\frac{360^\\circ \\cdot r}{l} \\approx ${fmtNum(r.sectorDeg, 1)}^\\circ$.`
            : `The lateral net of the cone is a circular sector of radius $l \\approx ${fmtNum(r.slant, 2)}$ and central angle $\\varphi = \\frac{360^\\circ \\cdot r}{l} \\approx ${fmtNum(r.sectorDeg, 1)}^\\circ$.`;
        } else if (r.shape === 'cylinder') {
          msg = isBg
            ? `Развивката на цилиндъра е правоъгълник със страни $2\\pi r \\approx ${fmtNum(2 * Math.PI * r.r, 2)}$ и $h = ${fmtNum(r.h)}$ плюс два еднакви кръга с радиус $r = ${fmtNum(r.r)}$.`
            : `The cylinder net is a rectangle of sides $2\\pi r \\approx ${fmtNum(2 * Math.PI * r.r, 2)}$ by $h = ${fmtNum(r.h)}$ plus two congruent base circles of radius $r = ${fmtNum(r.r)}$.`;
        } else if (r.shape === 'pyramid') {
          msg = isBg
            ? `Развивката на правилната четириъгълна пирамида се състои от квадрат със страна $a = ${fmtNum(r.r)}$ и $4$ еднакви равнобедрени триъгълника с височина (апотема) $k \\approx ${fmtNum(r.slant, 2)}$.`
            : `The regular square pyramid net consists of a square base of side $a = ${fmtNum(r.r)}$ and $4$ congruent isosceles triangles with slant height $k \\approx ${fmtNum(r.slant, 2)}$.`;
        } else {
          msg = isBg
            ? `Сферата има ненулева гаусова кривина и не може да се разгърне без изкривяване в равнината; лицето ѝ е точно равно на $4$ големи кръга ($4\\pi R^2$).`
            : `A sphere has non-zero curvature and cannot be flattened without distortion; its surface area equals exactly $4$ great circles ($4\\pi R^2$).`;
        }
        noteEl.innerHTML = renderLabNote(msg);
      }

      if (wrapEl) {
        let netSvg = '';
        if (r.shape === 'cone') {
          const rad = Math.min(340, Math.max(35, r.sectorDeg)) * (Math.PI / 180);
          const R = 64;
          const cx = 132, cy = 96;
          const a0 = -rad / 2;
          const a1 = rad / 2;
          const x0 = cx + R * Math.cos(a0), y0 = cy + R * Math.sin(a0);
          const x1 = cx + R * Math.cos(a1), y1 = cy + R * Math.sin(a1);
          const largeArc = rad > Math.PI ? 1 : 0;
          netSvg = `
            <path d="M ${cx} ${cy} L ${x0.toFixed(1)} ${y0.toFixed(1)} A ${R} ${R} 0 ${largeArc} 1 ${x1.toFixed(1)} ${y1.toFixed(1)} Z" fill="rgba(224,109,56,0.22)" stroke="#e06d38" stroke-width="2" />
            <circle cx="242" cy="96" r="26" fill="rgba(37,99,235,0.16)" stroke="#2563eb" stroke-width="2" />
            <text x="132" y="172" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10.5" fill="#c45624">l ≈ ${fmtNum(r.slant, 2)}, φ ≈ ${fmtNum(r.sectorDeg, 0)}°</text>
            <text x="242" y="100" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10.5" font-weight="700" fill="#1d4ed8">r=${fmtNum(r.r)}</text>
          `;
        } else if (r.shape === 'cylinder') {
          netSvg = `
            <rect x="66" y="64" width="176" height="62" rx="4" fill="rgba(224,109,56,0.2)" stroke="#e06d38" stroke-width="2" />
            <circle cx="154" cy="39" r="21" fill="rgba(37,99,235,0.16)" stroke="#2563eb" stroke-width="2" />
            <circle cx="154" cy="151" r="21" fill="rgba(37,99,235,0.16)" stroke="#2563eb" stroke-width="2" />
            <text x="154" y="99" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="#c45624">2πr × h</text>
            <text x="256" y="99" font-family="IBM Plex Mono, monospace" font-size="10.5" fill="#4f566b">h=${fmtNum(r.h)}</text>
          `;
        } else if (r.shape === 'pyramid') {
          netSvg = `
            <rect x="128" y="72" width="52" height="52" fill="rgba(37,99,235,0.18)" stroke="#2563eb" stroke-width="2" />
            <polygon points="128,72 180,72 154,28" fill="rgba(224,109,56,0.22)" stroke="#e06d38" stroke-width="1.8" />
            <polygon points="128,124 180,124 154,168" fill="rgba(224,109,56,0.22)" stroke="#e06d38" stroke-width="1.8" />
            <polygon points="128,72 128,124 84,98" fill="rgba(224,109,56,0.22)" stroke="#e06d38" stroke-width="1.8" />
            <polygon points="180,72 180,124 224,98" fill="rgba(224,109,56,0.22)" stroke="#e06d38" stroke-width="1.8" />
            <text x="154" y="102" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="#1d4ed8">a=${fmtNum(r.r)}</text>
            <text x="236" y="102" font-family="IBM Plex Mono, monospace" font-size="10.5" fill="#c45624">k≈${fmtNum(r.slant, 1)}</text>
          `;
        } else {
          netSvg = `
            <circle cx="154" cy="96" r="56" fill="rgba(37,99,235,0.12)" stroke="#1c1e2a" stroke-width="2.2" />
            <ellipse cx="154" cy="96" rx="56" ry="18" fill="none" stroke="#e06d38" stroke-width="1.8" stroke-dasharray="5 3" />
            <line x1="154" y1="96" x2="210" y2="96" stroke="#2563eb" stroke-width="2" />
            <circle cx="154" cy="96" r="3.5" fill="#1c1e2a" />
            <text x="182" y="88" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="#1d4ed8">R=${fmtNum(r.r)}</text>
          `;
        }

        wrapEl.innerHTML = formatSvgPrimes(`
          <svg class="mm-geo-svg" viewBox="0 0 460 190" role="img" aria-label="3D solid net and volume card">
            <rect x="14" y="12" width="284" height="166" rx="10" fill="#f7f8fa" stroke="#e3e6ed" />
            ${netSvg}
            <rect x="310" y="12" width="136" height="166" rx="10" fill="#1c1e2a" />
            <text x="378" y="38" text-anchor="middle" font-family="Manrope, sans-serif" font-size="11" font-weight="700" fill="#a5b4fc">${isBg ? 'Повърхнина и обем' : 'Area & Volume'}</text>
            <text x="378" y="68" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" fill="#f3a683">S = ${fmtNum(r.lateralArea, 1)}</text>
            <text x="378" y="96" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="13.5" font-weight="700" fill="#ffffff">S<tspan dy="3" font-size="9">1</tspan><tspan dy="-3"> = ${fmtNum(r.totalArea, 1)}</tspan></text>
            <line x1="328" y1="114" x2="428" y2="114" stroke="#363a4f" stroke-width="1" />
            <text x="378" y="142" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="15" font-weight="700" fill="#86e3d3">V = ${fmtNum(r.volume, 1)}</text>
            <text x="378" y="166" text-anchor="middle" font-family="Manrope, sans-serif" font-size="10" fill="#cbd5e1">${r.shape === 'cone' || r.shape === 'pyramid' ? (isBg ? 'Връх → коеф. 1/3' : 'Apex → factor 1/3') : (isBg ? 'Точна формула' : 'Exact formula')}</text>
          </svg>
        `);
      }
    };

    [shapeEl, rEl, hEl].forEach((el) => el?.addEventListener('input', update));
    shapeEl?.addEventListener('change', update);
    document.querySelectorAll('[data-solid]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const [shape, r, h] = (btn.getAttribute('data-solid') || 'cone,3,4').split(',');
        if (shapeEl) shapeEl.value = shape;
        if (rEl) rEl.value = r;
        if (hEl) hEl.value = h;
        update();
      });
    });
    update();
  }

  if (type === 'parametric-eq-lab') {
    const mEl = document.getElementById('mm-par-m');
    const formulaEl = document.getElementById('mm-par-formula');
    const noteEl = document.getElementById('mm-par-note');
    const wrapEl = document.getElementById('mm-par-svg-wrap');

    const update = () => {
      const r = computeParametricEqLab(mEl?.value);
      if (formulaEl) {
        let tex = '';
        if (r.kind === 'linear') {
          tex = `m = 0 \\implies 0\\cdot x^2 - 4x + 1 = 0 \\iff x = \\frac{1}{4} = 0.25`;
        } else if (r.kind === 'two-roots') {
          tex = `${fmtNum(r.m)}x^2 - 4x + 1 = 0, \\quad D = ${fmtNum(r.discriminant, 2)} > 0 \\implies x_1 \\approx ${fmtNum(r.roots[0], 2)},\\; x_2 \\approx ${fmtNum(r.roots[1], 2)}`;
        } else if (r.kind === 'double-root') {
          tex = `4x^2 - 4x + 1 = (2x - 1)^2 = 0, \\quad D = 0 \\implies x_{1,2} = 0.5`;
        } else {
          tex = `${fmtNum(r.m)}x^2 - 4x + 1 = 0, \\quad D = ${fmtNum(r.discriminant, 2)} < 0 \\implies \\text{${isBg ? 'няма реални корени' : 'no real roots'}}`;
        }
        formulaEl.innerHTML = renderMath(`$$${tex}$$`);
      }

      if (noteEl) {
        let msg = '';
        if (r.kind === 'linear') {
          msg = isBg
            ? 'Критична стойност $m = 0$: старшият коефициент се анулира, уравнението се изражда в линейно ($-4x + 1 = 0$) и има точно един корен $x = 1/4$ (дискриминанта не се прилага!).'
            : 'Critical value $m = 0$: the leading coefficient vanishes, the equation collapses to linear ($-4x + 1 = 0$), giving one unique root $x = 1/4$ (no discriminant!).';
        } else if (r.kind === 'double-root') {
          msg = isBg
            ? 'Критична стойност $m = 4$: $D = 16 - 4m = 0$, параболата допира оста $Ox$ в една точка ($x = 0.5$), което дава двукратен положителен корен.'
            : 'Critical value $m = 4$: $D = 16 - 4m = 0$, the parabola is tangent to the $x$-axis at $x = 0.5$, yielding one double positive root.';
        } else if (r.kind === 'no-real') {
          msg = isBg
            ? `При $m = ${fmtNum(r.m)} > 4$ дискриминантата е $D = ${fmtNum(r.discriminant, 2)} < 0$: параболата лежи изцяло над оста $Ox$ и уравнението няма реални решения.`
            : `For $m = ${fmtNum(r.m)} > 4$, $D = ${fmtNum(r.discriminant, 2)} < 0$: the parabola stays strictly above the $x$-axis with no real roots.`;
        } else if (r.m < 0) {
          msg = isBg
            ? `При $m = ${fmtNum(r.m)} < 0$ произведението на Виет е $x_1 x_2 = 1/m \\approx ${fmtNum(r.vietaProd, 2)} < 0$, затова двата корена имат противоположни знаци.`
            : `For $m = ${fmtNum(r.m)} < 0$, Vieta's product is $x_1 x_2 = 1/m \\approx ${fmtNum(r.vietaProd, 2)} < 0$, so the two roots have opposite signs.`;
        } else {
          msg = isBg
            ? `При $0 < m = ${fmtNum(r.m)} < 4$: $D > 0$, $x_1 + x_2 = 4/m \\approx ${fmtNum(r.vietaSum, 2)} > 0$ и $x_1 x_2 = 1/m \\approx ${fmtNum(r.vietaProd, 2)} > 0$, затова двата корена са положителни.`
            : `For $0 < m = ${fmtNum(r.m)} < 4$: $D > 0$, $x_1 + x_2 = 4/m \\approx ${fmtNum(r.vietaSum, 2)} > 0$ and $x_1 x_2 = 1/m \\approx ${fmtNum(r.vietaProd, 2)} > 0$, so both roots are positive.`;
        }
        noteEl.innerHTML = renderLabNote(msg);
      }

      if (wrapEl) {
        const plotX = 24, plotY = 18, plotW = 266, plotH = 152;
        const xMin = -2, xMax = 4, yMin = -4, yMax = 5;
        const sx = (x) => plotX + ((x - xMin) / (xMax - xMin)) * plotW;
        const sy = (y) => plotY + plotH - ((y - yMin) / (yMax - yMin)) * plotH;

        const pts = [];
        for (let i = 0; i <= 80; i++) {
          const x = xMin + (i / 80) * (xMax - xMin);
          const y = r.m * x * x - 4 * x + 1;
          pts.push(`${sx(x).toFixed(1)},${sy(y).toFixed(1)}`);
        }
        const rootDots = r.roots
          .filter((rx) => rx >= xMin && rx <= xMax)
          .map((rx) => `<circle cx="${sx(rx).toFixed(1)}" cy="${sy(0).toFixed(1)}" r="4.5" fill="#e06d38" stroke="#ffffff" stroke-width="1.5" />`)
          .join('');

        const regimeLbl =
          r.kind === 'linear'
            ? isBg
              ? 'Линейно (m = 0)'
              : 'Linear (m = 0)'
            : r.kind === 'double-root'
              ? isBg
                ? 'Допиране (D = 0)'
                : 'Tangent (D = 0)'
              : r.kind === 'no-real'
                ? isBg
                  ? 'Без реални (D < 0)'
                  : 'No real (D < 0)'
                : r.m < 0
                  ? isBg
                    ? 'Различни знаци'
                    : 'Opposite signs'
                  : isBg
                    ? 'Два положителни'
                    : 'Two positive';

        wrapEl.innerHTML = formatSvgPrimes(`
          <svg class="mm-geo-svg" viewBox="0 0 460 190" role="img" aria-label="Parametric equation parabola graph">
            <defs>
              <clipPath id="mm-par-clip">
                <rect x="${plotX}" y="${plotY}" width="${plotW}" height="${plotH}" rx="8" />
              </clipPath>
            </defs>
            <rect x="${plotX}" y="${plotY}" width="${plotW}" height="${plotH}" rx="8" fill="#f7f8fa" stroke="#e3e6ed" />
            <line x1="${plotX}" y1="${sy(0).toFixed(1)}" x2="${plotX + plotW}" y2="${sy(0).toFixed(1)}" stroke="#94a3b8" stroke-width="1.3" />
            <line x1="${sx(0).toFixed(1)}" y1="${plotY}" x2="${sx(0).toFixed(1)}" y2="${plotY + plotH}" stroke="#94a3b8" stroke-width="1.3" />
            <polyline points="${pts.join(' ')}" fill="none" stroke="${r.kind === 'linear' ? '#0f766e' : '#2563eb'}" stroke-width="2.5" clip-path="url(#mm-par-clip)" />
            ${rootDots}
            <circle cx="${sx(0).toFixed(1)}" cy="${sy(1).toFixed(1)}" r="3.5" fill="#1c1e2a" />
            <text x="${(sx(0) + 6).toFixed(1)}" y="${(sy(1) - 6).toFixed(1)}" font-family="IBM Plex Mono, monospace" font-size="9.5" fill="#1c1e2a">(0, 1)</text>
            <text x="${plotX + plotW - 10}" y="${(sy(0) - 5).toFixed(1)}" text-anchor="end" font-family="IBM Plex Mono, monospace" font-size="10" fill="#4f566b">x</text>

            <rect x="306" y="18" width="140" height="152" rx="10" fill="#1c1e2a" />
            <text x="376" y="44" text-anchor="middle" font-family="Manrope, sans-serif" font-size="11" font-weight="700" fill="#a5b4fc">${isBg ? 'Изследване по m' : 'Parameter regime'}</text>
            <text x="376" y="74" text-anchor="middle" font-family="Manrope, sans-serif" font-size="12" font-weight="700" fill="#f3a683">${regimeLbl}</text>
            <text x="376" y="106" text-anchor="middle" font-family="Manrope, sans-serif" font-size="16" font-weight="700" fill="#86e3d3">${r.rootCount} ${isBg ? (r.rootCount === 1 ? 'корен' : 'корена') : r.rootCount === 1 ? 'root' : 'roots'}</text>
            <text x="376" y="136" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11" fill="#cbd5e1">${r.discriminant === null ? 'm = 0' : `D = ${fmtNum(r.discriminant, 1)}`}</text>
          </svg>
        `);
      }
    };

    mEl?.addEventListener('input', update);
    document.querySelectorAll('[data-par]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const m = btn.getAttribute('data-par') || '3';
        if (mEl) mEl.value = m;
        update();
      });
    });
    update();
  }

  if (type === 'descriptive-stats-lab') {
    const inputs = [1, 2, 3, 4, 5].map((i) => document.getElementById(`mm-stat-${i}`));
    const formulaEl = document.getElementById('mm-stat-formula');
    const noteEl = document.getElementById('mm-stat-note');
    const wrapEl = document.getElementById('mm-stat-svg-wrap');

    const update = () => {
      const vals = inputs.map((el) => el?.value);
      const r = computeDescriptiveStatsLab(vals);
      const modeStr =
        r.modes.length > 0
          ? r.modes.map((v) => fmtNum(v, 1)).join(', ')
          : isBg
            ? '\\text{няма}'
            : '\\text{none}';

      if (formulaEl) {
        formulaEl.innerHTML = renderMath(
          `$$\\bar{x} = ${fmtNum(r.mean, 2)}, \\qquad \\text{Me} = ${fmtNum(r.median, 2)}, \\qquad \\text{Mo} = ${modeStr}, \\qquad R = ${fmtNum(r.range, 2)}$$`
        );
      }

      if (noteEl) {
        const sortedStr = r.sorted.map((v) => fmtNum(v, 1)).join(', ');
        const msg = r.hasOutlier
          ? isBg
            ? `Подредена извадка: $(${sortedStr})$. Разликата $|\\bar{x} - \\text{Me}| = ${fmtNum(Math.abs(r.mean - r.median), 2)}$ показва влияние на изхвърчаща стойност — медианата остава устойчива, а $\\sum (x_i - \\bar{x}) = 0$.`
            : `Sorted sample: $(${sortedStr})$. The gap $|\\bar{x} - \\text{Me}| = ${fmtNum(Math.abs(r.mean - r.median), 2)}$ reveals an outlier pulling the mean while the median stays robust; $\\sum (x_i - \\bar{x}) = 0$.`
          : isBg
            ? `Подредена извадка: $(${sortedStr})$. Средното аритметично и медианата са близки (балансирана извадка), а сборът на отклоненията от $\\bar{x}$ е точно $\\sum (x_i - \\bar{x}) = 0$.`
            : `Sorted sample: $(${sortedStr})$. Mean and median stay close (balanced dataset), and the deviations from $\\bar{x}$ cancel out exactly: $\\sum (x_i - \\bar{x}) = 0$.`;
        noteEl.innerHTML = renderLabNote(msg);
      }

      if (wrapEl) {
        const maxV = Math.max(10, ...r.values);
        const baseY = 148;
        const chartH = 104;
        const yOf = (v) => baseY - (v / maxV) * chartH;

        const bars = r.values
          .map((v, idx) => {
            const bx = 34 + idx * 50;
            const bh = Math.max(4, (v / maxV) * chartH);
            const by = baseY - bh;
            const isMax = v === r.sorted[r.n - 1] && r.hasOutlier;
            return `
              <rect x="${bx}" y="${by.toFixed(1)}" width="34" height="${bh.toFixed(1)}" rx="5" fill="${isMax ? 'rgba(224,109,56,0.82)' : 'rgba(37,99,235,0.68)'}" />
              <text x="${bx + 17}" y="164" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10" fill="#4f566b">x<tspan dy="2.5" font-size="8">${idx + 1}</tspan><tspan dy="-2.5"></tspan></text>
            `;
          })
          .join('');

        const barLabels = r.values
          .map((v, idx) => {
            const bx = 34 + idx * 50;
            const bh = Math.max(4, (v / maxV) * chartH);
            const by = baseY - bh;
            return `<text x="${bx + 17}" y="${(by - 5).toFixed(1)}" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10" font-weight="700" fill="#1c1e2a" paint-order="stroke" stroke="#f7f8fa" stroke-width="3.2" stroke-linejoin="round">${fmtNum(v, 1)}</text>`;
          })
          .join('');

        const meanY = yOf(r.mean);
        const medY = yOf(r.median);

        wrapEl.innerHTML = formatSvgPrimes(`
          <svg class="mm-geo-svg" viewBox="0 0 460 184" role="img" aria-label="Descriptive statistics bar chart with mean and median">
            <rect x="14" y="12" width="284" height="162" rx="10" fill="#f7f8fa" stroke="#e3e6ed" />
            <line x1="26" y1="${baseY}" x2="288" y2="${baseY}" stroke="#cbd5e1" stroke-width="1.3" />
            ${bars}
            <line x1="26" y1="${meanY.toFixed(1)}" x2="288" y2="${meanY.toFixed(1)}" stroke="#e06d38" stroke-width="2" stroke-dasharray="6 4" />
            <line x1="26" y1="${medY.toFixed(1)}" x2="288" y2="${medY.toFixed(1)}" stroke="#0f766e" stroke-width="2" />
            ${barLabels}

            <rect x="310" y="12" width="136" height="162" rx="10" fill="#1c1e2a" />
            <text x="378" y="36" text-anchor="middle" font-family="Manrope, sans-serif" font-size="11" font-weight="700" fill="#a5b4fc">${isBg ? 'Център и размах' : 'Center & Spread'}</text>
            <text x="378" y="64" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="13" font-weight="700" fill="#f3a683">x̄ = ${fmtNum(r.mean, 2)}</text>
            <text x="378" y="88" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="13" font-weight="700" fill="#86e3d3">Me = ${fmtNum(r.median, 2)}</text>
            <text x="378" y="112" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" fill="#ffffff">R = ${fmtNum(r.range, 2)}</text>
            <line x1="328" y1="126" x2="428" y2="126" stroke="#363a4f" stroke-width="1" />
            <text x="378" y="146" text-anchor="middle" font-family="Manrope, sans-serif" font-size="10" fill="#f3a683">${isBg ? 'Пунктир: средно x̄' : 'Dashed: mean x̄'}</text>
            <text x="378" y="162" text-anchor="middle" font-family="Manrope, sans-serif" font-size="10" fill="#86e3d3">${isBg ? 'Плътна: медиана Me' : 'Solid: median Me'}</text>
          </svg>
        `);
      }
    };

    inputs.forEach((el) => el?.addEventListener('input', update));
    document.querySelectorAll('[data-stat]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const parts = (btn.getAttribute('data-stat') || '4,5,5,6,10').split(',');
        inputs.forEach((el, i) => {
          if (el && parts[i] !== undefined) el.value = parts[i];
        });
        update();
      });
    });
    update();
  }
}
