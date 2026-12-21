// Pure math helpers and interactive labs for Foundational Math Batch 12 (6 lessons: 163–168):
// 1. repeating-decimals-lab (repeating-decimals-and-rational-conversions)
// 2. abs-eq-ineq-lab (absolute-value-equations-and-inequalities)
// 3. exp-log-ineq-lab (exponential-and-logarithmic-functions-and-inequalities)
// 4. homothety-scaling-lab (homothety-and-area-volume-scaling)
// 5. point-line-area-lab (distance-point-to-line-and-coordinate-triangles)
// 6. prob-tree-lab (probability-trees-and-independent-events)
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

// ============================================================================
// 1. Repeating Decimals & Rational Conversions Lab (repeating-decimals-lab)
// ============================================================================

export function computeRepeatingDecimalLab(pIn, qIn) {
  const clampInt = (v, min, max, def) => {
    const n = Number(v);
    return Number.isFinite(n) ? Math.max(min, Math.min(max, Math.round(n))) : def;
  };
  const rawP = clampInt(pIn, 1, 99, 5);
  const rawQ = clampInt(qIn, 2, 48, 12);
  const g = gcdInt(rawP, rawQ);
  const num = rawP / g;
  const den = rawQ / g;

  // Strip factors of 2 and 5 from reduced denominator
  let reducedNo25 = den;
  let pow2 = 0;
  let pow5 = 0;
  while (reducedNo25 % 2 === 0) {
    reducedNo25 /= 2;
    pow2++;
  }
  while (reducedNo25 % 5 === 0) {
    reducedNo25 /= 5;
    pow5++;
  }

  const intPart = Math.floor(num / den);
  let rem = num % den;
  const seen = new Map();
  const digits = [];
  const remainders = [];

  while (rem !== 0 && !seen.has(rem) && digits.length < 48) {
    seen.set(rem, digits.length);
    remainders.push(rem);
    const dividend = rem * 10;
    const d = Math.floor(dividend / den);
    digits.push(d);
    rem = dividend % den;
  }

  let prePeriod = '';
  let period = '';
  let kind = 'terminating';

  if (rem === 0) {
    prePeriod = digits.join('');
    kind = 'terminating';
  } else {
    const cycleStart = seen.get(rem) ?? 0;
    prePeriod = digits.slice(0, cycleStart).join('');
    period = digits.slice(cycleStart).join('');
    kind = prePeriod.length === 0 ? 'pure-repeating' : 'mixed-repeating';
  }

  let decimalStr = String(intPart);
  if (prePeriod.length > 0 || period.length > 0) {
    decimalStr += '.';
    decimalStr += prePeriod;
    if (period.length > 0) decimalStr += `(${period})`;
  }

  let decimalTex = String(intPart);
  if (prePeriod.length > 0 || period.length > 0) {
    decimalTex += '.';
    decimalTex += prePeriod;
    if (period.length > 0) decimalTex += `\\overline{${period}}`;
  }

  // Exact algebraic conversion numerator / denominator for repeating part (fractional part)
  const k = prePeriod.length;
  const m = period.length;
  let conversionNum = num;
  let conversionDen = den;
  if (kind !== 'terminating' && m <= 6 && k + m <= 8) {
    const allFracDigits = Number(prePeriod + period);
    const nonRepDigits = prePeriod.length > 0 ? Number(prePeriod) : 0;
    const rawDen = (Math.pow(10, m) - 1) * Math.pow(10, k);
    const rawNum = intPart * rawDen + (allFracDigits - nonRepDigits);
    conversionNum = rawNum;
    conversionDen = rawDen;
  }

  return {
    rawP,
    rawQ,
    g,
    num,
    den,
    pow2,
    pow5,
    reducedNo25,
    intPart,
    prePeriod,
    period,
    kind,
    decimalStr,
    decimalTex,
    remainders,
    cycleStart: rem === 0 ? -1 : seen.get(rem) ?? 0,
    conversionNum,
    conversionDen,
  };
}

// ============================================================================
// 2. Absolute Value Equations & Inequalities Lab (abs-eq-ineq-lab)
// ============================================================================

export function computeAbsEqIneqLab(aIn, rIn, opIn) {
  const clampDec = (v, min, max, def) => {
    const n = Number(v);
    return Number.isFinite(n) ? Number(Math.max(min, Math.min(max, n)).toFixed(1)) : def;
  };
  const validOps = ['=', '<', '<=', '>', '>='];
  const op = validOps.includes(opIn) ? opIn : '<=';
  const a = clampDec(aIn, -5, 5, 2);
  const r = clampDec(rIn, -3, 5, 3);
  const left = Number((a - r).toFixed(2));
  const right = Number((a + r).toFixed(2));

  let kind = 'interval';
  let solutionTex = '';

  if (op === '=') {
    if (r < 0) {
      kind = 'empty';
      solutionTex = 'x \\in \\emptyset';
    } else if (r === 0) {
      kind = 'single';
      solutionTex = `x = ${fmtNum(a, 1)}`;
    } else {
      kind = 'two-points';
      solutionTex = `x \\in \\{${fmtNum(left, 1)},\\; ${fmtNum(right, 1)}\\}`;
    }
  } else if (op === '<' || op === '<=') {
    if (r < 0) {
      kind = 'empty';
      solutionTex = 'x \\in \\emptyset';
    } else if (r === 0) {
      if (op === '<') {
        kind = 'empty';
        solutionTex = 'x \\in \\emptyset';
      } else {
        kind = 'single';
        solutionTex = `x = ${fmtNum(a, 1)}`;
      }
    } else {
      kind = op === '<' ? 'open-interval' : 'closed-interval';
      const lBr = op === '<' ? '(' : '[';
      const rBr = op === '<' ? ')' : ']';
      solutionTex = `x \\in ${lBr}${fmtNum(left, 1)},\\, ${fmtNum(right, 1)}${rBr}`;
    }
  } else {
    // '>' or '>='
    if (r < 0) {
      kind = 'all-real';
      solutionTex = 'x \\in (-\\infty, +\\infty)';
    } else if (r === 0) {
      if (op === '>=') {
        kind = 'all-real';
        solutionTex = 'x \\in (-\\infty, +\\infty)';
      } else {
        kind = 'all-except';
        solutionTex = `x \\in (-\\infty, ${fmtNum(a, 1)}) \\cup (${fmtNum(a, 1)}, +\\infty)`;
      }
    } else {
      kind = op === '>' ? 'open-rays' : 'closed-rays';
      const rBr = op === '>' ? ')' : ']';
      const lBr = op === '>' ? '(' : '[';
      solutionTex = `x \\in (-\\infty, ${fmtNum(left, 1)}${rBr} \\cup ${lBr}${fmtNum(right, 1)}, +\\infty)`;
    }
  }

  return { a, r, op, kind, left, right, solutionTex };
}

// ============================================================================
// 3. Exponential & Logarithmic Functions & Inequalities Lab (exp-log-ineq-lab)
// ============================================================================

export function computeExpLogIneqLab(aIn, kIn) {
  const clampDec = (v, min, max, def) => {
    const n = Number(v);
    return Number.isFinite(n) ? Number(Math.max(min, Math.min(max, n)).toFixed(2)) : def;
  };
  let a = clampDec(aIn, 0.25, 4, 2);
  if (Math.abs(a - 1) < 0.15) a = a >= 1 ? 1.5 : 0.5;
  const k = clampDec(kIn, -2, 3, 2);

  const isIncreasing = a > 1;
  const flipsSign = !isIncreasing;
  const thresholdY = Number(Math.pow(a, k).toFixed(3));
  const sampleExp = [-2, -1, 0, 1, 2].map((x) => ({ x, y: Number(Math.pow(a, x).toFixed(3)) }));
  const sampleLog = [0.25, 0.5, 1, 2, 4].map((x) => ({ x, y: Number((Math.log(x) / Math.log(a)).toFixed(3)) }));

  const expIneqTex = isIncreasing
    ? `${fmtNum(a, 2)}^x > ${fmtNum(a, 2)}^{${fmtNum(k, 1)}} \\iff x > ${fmtNum(k, 1)}`
    : `${fmtNum(a, 2)}^x > ${fmtNum(a, 2)}^{${fmtNum(k, 1)}} \\iff x < ${fmtNum(k, 1)}`;

  const logIneqTex = isIncreasing
    ? `\\log_{${fmtNum(a, 2)}} x > ${fmtNum(k, 1)} \\iff x > ${fmtNum(thresholdY, 2)}`
    : `\\log_{${fmtNum(a, 2)}} x > ${fmtNum(k, 1)} \\iff 0 < x < ${fmtNum(thresholdY, 2)}`;

  return {
    a,
    k,
    isIncreasing,
    flipsSign,
    thresholdY,
    sampleExp,
    sampleLog,
    expIneqTex,
    logIneqTex,
  };
}

// ============================================================================
// 4. Homothety & Area / Volume Scaling Lab (homothety-scaling-lab)
// ============================================================================

export function computeHomothetyScalingLab(kIn, baseAreaIn, baseVolIn) {
  const clampDec = (v, min, max, def) => {
    const n = Number(v);
    return Number.isFinite(n) ? Number(Math.max(min, Math.min(max, n)).toFixed(2)) : def;
  };
  let k = clampDec(kIn, -3, 3, 2);
  if (Math.abs(k) < 0.25) k = k < 0 ? -0.5 : 0.5;
  const baseArea = clampDec(baseAreaIn, 1, 100, 12);
  const baseVol = clampDec(baseVolIn, 1, 200, 27);

  const absK = Math.abs(k);
  const lenScale = absK;
  const areaScale = Number((absK * absK).toFixed(4));
  const volScale = Number((absK * absK * absK).toFixed(4));
  const isInverted = k < 0;
  const scaledArea = Number((baseArea * areaScale).toFixed(2));
  const scaledVol = Number((baseVol * volScale).toFixed(2));

  return {
    k,
    absK,
    lenScale,
    areaScale,
    volScale,
    isInverted,
    baseArea,
    baseVol,
    scaledArea,
    scaledVol,
  };
}

// ============================================================================
// 5. Point-to-Line Distance & Coordinate Triangles Lab (point-line-area-lab)
// ============================================================================

export function computePointLineAreaLab(AIn, BIn, CIn, x0In, y0In) {
  const clampInt = (v, min, max, def) => {
    const n = Number(v);
    return Number.isFinite(n) ? Math.max(min, Math.min(max, Math.round(n))) : def;
  };
  let A = clampInt(AIn, -6, 6, 3);
  let B = clampInt(BIn, -6, 6, -4);
  if (A === 0 && B === 0) {
    A = 3;
    B = -4;
  }
  const C = clampInt(CIn, -12, 12, -2);
  const x0 = clampInt(x0In, -5, 5, 4);
  const y0 = clampInt(y0In, -5, 5, 5);

  const signedVal = A * x0 + B * y0 + C;
  const normSq = A * A + B * B;
  const norm = Math.sqrt(normSq);
  const distance = Math.abs(signedVal) / norm;
  const t = signedVal / normSq;
  const hx = x0 - A * t;
  const hy = y0 - B * t;

  // Build two canonical anchor points P1, P2 on line l spaced by 2*norm/norm = 2 units along direction (-B, A)/norm
  const ux = -B / norm;
  const uy = A / norm;
  const p1 = { x: hx - 2 * ux, y: hy - 2 * uy };
  const p2 = { x: hx + 2 * ux, y: hy + 2 * uy };
  const baseLen = 4;
  // Shoelace area of triangle (p1, p2, P0): 0.5 * |det|
  const shoelaceArea =
    0.5 * Math.abs((p2.x - p1.x) * (y0 - p1.y) - (x0 - p1.x) * (p2.y - p1.y));
  const onLine = Math.abs(signedVal) < 1e-9;

  return {
    A,
    B,
    C,
    x0,
    y0,
    signedVal,
    normSq,
    norm,
    distance,
    hx,
    hy,
    p1,
    p2,
    baseLen,
    shoelaceArea,
    onLine,
  };
}

// ============================================================================
// 6. Probability Trees & Independent Events Lab (prob-tree-lab)
// ============================================================================

export function computeProbTreeLab(redIn, blueIn, withReplacementIn) {
  const clampInt = (v, min, max, def) => {
    const n = Number(v);
    return Number.isFinite(n) ? Math.max(min, Math.min(max, Math.round(n))) : def;
  };
  const red = clampInt(redIn, 1, 9, 4);
  const blue = clampInt(blueIn, 1, 9, 6);
  const withReplacement = Boolean(withReplacementIn);
  const total = red + blue;

  const pR1 = red / total;
  const pB1 = blue / total;

  const pR2GivenR = withReplacement ? red / total : (red - 1) / (total - 1);
  const pB2GivenR = withReplacement ? blue / total : blue / (total - 1);
  const pR2GivenB = withReplacement ? red / total : red / (total - 1);
  const pB2GivenB = withReplacement ? blue / total : (blue - 1) / (total - 1);

  const pRR = pR1 * pR2GivenR;
  const pRB = pR1 * pB2GivenR;
  const pBR = pB1 * pR2GivenB;
  const pBB = pB1 * pB2GivenB;

  const pDiff = pRB + pBR;
  const pSame = pRR + pBB;
  const pAtLeastOneRed = 1 - pBB;
  const totalSum = pRR + pRB + pBR + pBB;

  return {
    red,
    blue,
    total,
    withReplacement,
    pR1,
    pB1,
    pR2GivenR,
    pB2GivenR,
    pR2GivenB,
    pB2GivenB,
    pRR,
    pRB,
    pBR,
    pBB,
    pDiff,
    pSame,
    pAtLeastOneRed,
    totalSum,
  };
}

// ============================================================================
// Interactive Lab Markup Renderer (Batch 12)
// ============================================================================

export function renderCompleteness12InteractiveMarkup(type, headerHtml, lang, _ui, escapeHtml) {
  const isBg = lang !== 'en';
  const lblPresets = isBg ? 'Примери:' : 'Presets:';

  if (type === 'repeating-decimals-lab') {
    return `
      <div class="mm-lab" data-lab="repeating-decimals-lab">
        ${headerHtml}
        <div class="mm-lab-controls">
          <label class="mm-field">${escapeHtml(isBg ? 'Числител p =' : 'Numerator p =')} <input type="number" id="mm-rep-p" value="5" min="1" max="99" step="1" /></label>
          <label class="mm-field">${escapeHtml(isBg ? 'Знаменател q =' : 'Denominator q =')} <input type="number" id="mm-rep-q" value="12" min="2" max="48" step="1" /></label>
          <div class="mm-div-presets" role="group" aria-label="${escapeHtml(lblPresets)}">
            <span class="mm-div-presets-label">${escapeHtml(lblPresets)}</span>
            <button type="button" class="mm-preset-btn" data-rep="3,8">3/8 (${escapeHtml(isBg ? 'крайна' : 'finite')})</button>
            <button type="button" class="mm-preset-btn" data-rep="1,7">1/7 (${escapeHtml(isBg ? 'чисто пер.' : 'pure rep.')})</button>
            <button type="button" class="mm-preset-btn" data-rep="5,12">5/12 (${escapeHtml(isBg ? 'смесена' : 'mixed')})</button>
            <button type="button" class="mm-preset-btn" data-rep="4,11">4/11</button>
          </div>
        </div>
        <div class="mm-lab-display">
          <div id="mm-rep-formula"></div>
          <div class="mm-peano-note" id="mm-rep-note"></div>
          <div class="mm-geo-stage" id="mm-rep-svg-wrap"></div>
        </div>
      </div>
    `;
  }

  if (type === 'abs-eq-ineq-lab') {
    return `
      <div class="mm-lab" data-lab="abs-eq-ineq-lab">
        ${headerHtml}
        <div class="mm-lab-controls">
          <label class="mm-field">${escapeHtml(isBg ? 'Център a =' : 'Center a =')} <input type="number" id="mm-abs-a" value="2" min="-5" max="5" step="0.5" /></label>
          <label class="mm-field">${escapeHtml(isBg ? 'Знак:' : 'Relation:')}
            <select id="mm-abs-op">
              <option value="=">=</option>
              <option value="<">&lt;</option>
              <option value="<=" selected>&le;</option>
              <option value=">">&gt;</option>
              <option value=">=">&ge;</option>
            </select>
          </label>
          <label class="mm-field">${escapeHtml(isBg ? 'Радиус r =' : 'Radius r =')} <input type="number" id="mm-abs-r" value="3" min="-3" max="5" step="0.5" /></label>
          <div class="mm-div-presets" role="group" aria-label="${escapeHtml(lblPresets)}">
            <span class="mm-div-presets-label">${escapeHtml(lblPresets)}</span>
            <button type="button" class="mm-preset-btn" data-abseq="2,3,<=">|x − 2| ≤ 3</button>
            <button type="button" class="mm-preset-btn" data-abseq="-1,2,>">|x + 1| &gt; 2</button>
            <button type="button" class="mm-preset-btn" data-abseq="1,2.5,=">|x − 1| = 2.5</button>
            <button type="button" class="mm-preset-btn" data-abseq="0,-2,<">r &lt; 0 (${escapeHtml(isBg ? 'капан' : 'trap')})</button>
          </div>
        </div>
        <div class="mm-lab-display">
          <div id="mm-abs-formula"></div>
          <div class="mm-peano-note" id="mm-abs-note"></div>
          <div class="mm-geo-stage" id="mm-abs-svg-wrap"></div>
        </div>
      </div>
    `;
  }

  if (type === 'exp-log-ineq-lab') {
    return `
      <div class="mm-lab" data-lab="exp-log-ineq-lab">
        ${headerHtml}
        <div class="mm-lab-controls">
          <label class="mm-field">${escapeHtml(isBg ? 'Основа a =' : 'Base a =')} <input type="number" id="mm-explog-a" value="2" min="0.25" max="4" step="0.25" /></label>
          <label class="mm-field">${escapeHtml(isBg ? 'Праг k =' : 'Threshold k =')} <input type="number" id="mm-explog-k" value="1.5" min="-2" max="3" step="0.5" /></label>
          <div class="mm-div-presets" role="group" aria-label="${escapeHtml(lblPresets)}">
            <span class="mm-div-presets-label">${escapeHtml(lblPresets)}</span>
            <button type="button" class="mm-preset-btn" data-explog="2,2">a = 2 (${escapeHtml(isBg ? 'растяща' : 'increasing')})</button>
            <button type="button" class="mm-preset-btn" data-explog="0.5,1">a = 0.5 (${escapeHtml(isBg ? 'намаляваща' : 'decreasing')})</button>
            <button type="button" class="mm-preset-btn" data-explog="3,1">a = 3, k = 1</button>
            <button type="button" class="mm-preset-btn" data-explog="0.25,-1">a = 0.25, k = −1</button>
          </div>
        </div>
        <div class="mm-lab-display">
          <div id="mm-explog-formula"></div>
          <div class="mm-peano-note" id="mm-explog-note"></div>
          <div class="mm-geo-stage" id="mm-explog-svg-wrap"></div>
        </div>
      </div>
    `;
  }

  if (type === 'homothety-scaling-lab') {
    return `
      <div class="mm-lab" data-lab="homothety-scaling-lab">
        ${headerHtml}
        <div class="mm-lab-controls">
          <label class="mm-field">${escapeHtml(isBg ? 'Коефициент k =' : 'Scale factor k =')} <input type="number" id="mm-hom-k" value="2" min="-3" max="3" step="0.5" /></label>
          <label class="mm-field">${escapeHtml(isBg ? 'Начално лице S =' : 'Base area S =')} <input type="number" id="mm-hom-s" value="12" min="1" max="100" step="1" /></label>
          <label class="mm-field">${escapeHtml(isBg ? 'Начален обем V =' : 'Base volume V =')} <input type="number" id="mm-hom-v" value="27" min="1" max="200" step="1" /></label>
          <div class="mm-div-presets" role="group" aria-label="${escapeHtml(lblPresets)}">
            <span class="mm-div-presets-label">${escapeHtml(lblPresets)}</span>
            <button type="button" class="mm-preset-btn" data-hom="2,12,27">k = 2</button>
            <button type="button" class="mm-preset-btn" data-hom="0.5,16,64">k = 0.5</button>
            <button type="button" class="mm-preset-btn" data-hom="-1.5,10,8">k = −1.5</button>
            <button type="button" class="mm-preset-btn" data-hom="3,5,4">k = 3</button>
          </div>
        </div>
        <div class="mm-lab-display">
          <div id="mm-hom-formula"></div>
          <div class="mm-peano-note" id="mm-hom-note"></div>
          <div class="mm-geo-stage" id="mm-hom-svg-wrap"></div>
        </div>
      </div>
    `;
  }

  if (type === 'point-line-area-lab') {
    return `
      <div class="mm-lab" data-lab="point-line-area-lab">
        ${headerHtml}
        <div class="mm-lab-controls">
          <label class="mm-field">A = <input type="number" id="mm-pla-a" value="3" min="-6" max="6" step="1" /></label>
          <label class="mm-field">B = <input type="number" id="mm-pla-b" value="-4" min="-6" max="6" step="1" /></label>
          <label class="mm-field">C = <input type="number" id="mm-pla-c" value="-2" min="-12" max="12" step="1" /></label>
          <label class="mm-field">x₀ = <input type="number" id="mm-pla-x" value="4" min="-5" max="5" step="1" /></label>
          <label class="mm-field">y₀ = <input type="number" id="mm-pla-y" value="5" min="-5" max="5" step="1" /></label>
          <div class="mm-div-presets" role="group" aria-label="${escapeHtml(lblPresets)}">
            <span class="mm-div-presets-label">${escapeHtml(lblPresets)}</span>
            <button type="button" class="mm-preset-btn" data-pla="3,-4,-2,4,5">3x − 4y − 2 = 0</button>
            <button type="button" class="mm-preset-btn" data-pla="1,1,-3,2,3">x + y − 3 = 0</button>
            <button type="button" class="mm-preset-btn" data-pla="3,4,-12,0,0">${escapeHtml(isBg ? 'От O(0,0)' : 'From O(0,0)')}</button>
            <button type="button" class="mm-preset-btn" data-pla="2,-1,-3,2,1">${escapeHtml(isBg ? 'Точка на правата' : 'Point on line')}</button>
          </div>
        </div>
        <div class="mm-lab-display">
          <div id="mm-pla-formula"></div>
          <div class="mm-peano-note" id="mm-pla-note"></div>
          <div class="mm-geo-stage" id="mm-pla-svg-wrap"></div>
        </div>
      </div>
    `;
  }

  if (type === 'prob-tree-lab') {
    return `
      <div class="mm-lab" data-lab="prob-tree-lab">
        ${headerHtml}
        <div class="mm-lab-controls">
          <label class="mm-field">${escapeHtml(isBg ? 'Червени (Ч) =' : 'Red (R) =')} <input type="number" id="mm-ptree-r" value="4" min="1" max="9" step="1" /></label>
          <label class="mm-field">${escapeHtml(isBg ? 'Сини (С) =' : 'Blue (B) =')} <input type="number" id="mm-ptree-b" value="6" min="1" max="9" step="1" /></label>
          <label class="mm-field">${escapeHtml(isBg ? 'Теглене:' : 'Drawing:')}
            <select id="mm-ptree-mode">
              <option value="without" selected>${escapeHtml(isBg ? 'Без връщане (зависими)' : 'Without replacement (dependent)')}</option>
              <option value="with">${escapeHtml(isBg ? 'С връщане (независими)' : 'With replacement (independent)')}</option>
            </select>
          </label>
          <div class="mm-div-presets" role="group" aria-label="${escapeHtml(lblPresets)}">
            <span class="mm-div-presets-label">${escapeHtml(lblPresets)}</span>
            <button type="button" class="mm-preset-btn" data-ptree="4,6,without">${escapeHtml(isBg ? '4Ч, 6С без връщане' : '4R, 6B no repl.')}</button>
            <button type="button" class="mm-preset-btn" data-ptree="4,6,with">${escapeHtml(isBg ? '4Ч, 6С с връщане' : '4R, 6B with repl.')}</button>
            <button type="button" class="mm-preset-btn" data-ptree="3,3,without">${escapeHtml(isBg ? '3Ч, 3С равни' : '3R, 3B equal')}</button>
            <button type="button" class="mm-preset-btn" data-ptree="2,8,without">${escapeHtml(isBg ? '2Ч, 8С редки' : '2R, 8B rare')}</button>
          </div>
        </div>
        <div class="mm-lab-display">
          <div id="mm-ptree-formula"></div>
          <div class="mm-peano-note" id="mm-ptree-note"></div>
          <div class="mm-geo-stage" id="mm-ptree-svg-wrap"></div>
        </div>
      </div>
    `;
  }

  return '';
}

// ============================================================================
// Interactive Lab Binders (Batch 12)
// ============================================================================

export function bindCompleteness12InteractiveLab(type, lang, renderMath, renderLabNote) {
  const isBg = lang !== 'en';

  // 1. Repeating Decimals Lab
  if (type === 'repeating-decimals-lab') {
    const pEl = document.getElementById('mm-rep-p');
    const qEl = document.getElementById('mm-rep-q');
    const formulaEl = document.getElementById('mm-rep-formula');
    const noteEl = document.getElementById('mm-rep-note');
    const wrapEl = document.getElementById('mm-rep-svg-wrap');

    const update = () => {
      const r = computeRepeatingDecimalLab(pEl?.value, qEl?.value);
      if (formulaEl) {
        const redPart = r.g > 1 ? `\\frac{${r.rawP}}{${r.rawQ}} = \\frac{${r.num}}{${r.den}}` : `\\frac{${r.num}}{${r.den}}`;
        formulaEl.innerHTML = renderMath(`$$${redPart} = ${r.decimalTex}$$`);
      }
      if (noteEl) {
        let msg = '';
        if (r.kind === 'terminating') {
          msg = isBg
            ? `Съкратеният знаменател $q = ${r.den} = 2^{${r.pow2}} \\cdot 5^{${r.pow5}}$ съдържа само прости множители $2$ и $5$, затова дробта е крайна десетична с точно $${r.prePeriod.length}$ цифри след запетаята.`
            : `The reduced denominator $q = ${r.den} = 2^{${r.pow2}} \\cdot 5^{${r.pow5}}$ has only prime factors $2$ and $5$, so the decimal terminates after $${r.prePeriod.length}$ digits.`;
        } else if (r.kind === 'pure-repeating') {
          msg = isBg
            ? `Знаменателят $q = ${r.den}$ е взаимно прост с $10$ (няма множители $2$ и $5$), затова дробта е чисто периодична с дължина на периода $${r.period.length}$ (по-малка от $q = ${r.den}$).`
            : `The denominator $q = ${r.den}$ is coprime to $10$ (no factors $2$ or $5$), so the expansion is purely repeating with period length $${r.period.length} < ${r.den}$.`;
        } else {
          msg = isBg
            ? `Знаменателят $q = ${r.den} = 2^{${r.pow2}} \\cdot 5^{${r.pow5}} \\cdot ${r.reducedNo25}$ смесва множители на $10$ с $${r.reducedNo25}$, затова има предпериод от $${r.prePeriod.length}$ цифри и период от $${r.period.length}$ цифри.`
            : `The denominator $q = ${r.den} = 2^{${r.pow2}} \\cdot 5^{${r.pow5}} \\cdot ${r.reducedNo25}$ mixes factors of $10$ with $${r.reducedNo25}$, producing $${r.prePeriod.length}$ pre-period digits and a repeating block of length $${r.period.length}$.`;
        }
        noteEl.innerHTML = renderLabNote(msg);
      }

      if (wrapEl) {
        const shownRems = r.remainders.slice(0, 8);
        const stepW = shownRems.length > 1 ? Math.min(34, 240 / shownRems.length) : 34;
        const nodes = shownRems
          .map((remVal, idx) => {
            const cx = 36 + idx * stepW;
            const inCycle = r.cycleStart >= 0 && idx >= r.cycleStart;
            const fill = inCycle ? '#e06d38' : '#2563eb';
            const arrow =
              idx < shownRems.length - 1
                ? `<line x1="${cx + 12}" y1="78" x2="${cx + stepW - 12}" y2="78" stroke="#94a3b8" stroke-width="1.4" />`
                : '';
            return `
              ${arrow}
              <circle cx="${cx}" cy="78" r="11.5" fill="${fill}" />
              <text x="${cx}" y="82" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10" font-weight="700" fill="#ffffff">${remVal}</text>
            `;
          })
          .join('');

        let loopArc = '';
        if (r.kind !== 'terminating' && shownRems.length > 0 && r.cycleStart < shownRems.length) {
          const xStart = 36 + r.cycleStart * stepW;
          const xEnd = 36 + (shownRems.length - 1) * stepW;
          loopArc = `<path d="M ${xEnd} 92 C ${xEnd} 126, ${xStart} 126, ${xStart} 92" fill="none" stroke="#e06d38" stroke-width="1.8" stroke-dasharray="4 3" />
            <text x="${(xStart + xEnd) / 2}" y="138" text-anchor="middle" font-family="Manrope, sans-serif" font-size="10.5" font-weight="700" fill="#c45624">${isBg ? 'Остатъкът се повтаря → цикъл' : 'Remainder repeats → cycle'}</text>`;
        } else {
          const xLast = 36 + Math.max(0, shownRems.length - 1) * stepW;
          loopArc = `<text x="${Math.min(160, xLast + 24)}" y="130" text-anchor="middle" font-family="Manrope, sans-serif" font-size="10.5" font-weight="700" fill="#0f766e">${isBg ? 'Остатъкът стига 0 → крайно деление' : 'Remainder hits 0 → terminates'}</text>`;
        }

        const kindLabel =
          r.kind === 'terminating'
            ? isBg
              ? 'Крайна дроб'
              : 'Terminating'
            : r.kind === 'pure-repeating'
              ? isBg
                ? 'Чисто периодична'
                : 'Pure repeating'
              : isBg
                ? 'Смесено периодична'
                : 'Mixed repeating';

        wrapEl.innerHTML = formatSvgPrimes(`
          <svg class="mm-geo-svg" viewBox="0 0 460 176" role="img" aria-label="Long division remainders cycle diagram">
            <rect x="14" y="14" width="286" height="148" rx="10" fill="#f7f8fa" stroke="#e3e6ed" />
            <text x="157" y="38" text-anchor="middle" font-family="Manrope, sans-serif" font-size="11.5" font-weight="700" fill="#1c1e2a">${isBg ? 'Верига от остатъци при деление' : 'Remainder sequence in long division'}</text>
            ${nodes}
            ${loopArc}

            <rect x="310" y="14" width="136" height="148" rx="10" fill="#1c1e2a" />
            <text x="378" y="38" text-anchor="middle" font-family="Manrope, sans-serif" font-size="10.5" font-weight="700" fill="#a5b4fc">${isBg ? 'Класификация' : 'Classification'}</text>
            <text x="378" y="66" text-anchor="middle" font-family="Manrope, sans-serif" font-size="11.5" font-weight="700" fill="#f3a683">${kindLabel}</text>
            <text x="378" y="96" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#86e3d3">${r.decimalStr.slice(0, 14)}</text>
            <line x1="326" y1="112" x2="430" y2="112" stroke="#363a4f" stroke-width="1" />
            <text x="378" y="132" text-anchor="middle" font-family="Manrope, sans-serif" font-size="9.5" fill="#cbd5e1">${isBg ? `Предпериод: ${r.prePeriod.length}` : `Pre-period: ${r.prePeriod.length}`}</text>
            <text x="378" y="149" text-anchor="middle" font-family="Manrope, sans-serif" font-size="9.5" fill="#cbd5e1">${isBg ? `Период: ${r.period.length}` : `Period len: ${r.period.length}`}</text>
          </svg>
        `);
      }
    };

    [pEl, qEl].forEach((el) => el?.addEventListener('input', update));
    document.querySelectorAll('[data-rep]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const [p, q] = (btn.getAttribute('data-rep') || '5,12').split(',');
        if (pEl) pEl.value = p;
        if (qEl) qEl.value = q;
        update();
      });
    });
    update();
  }

  // 2. Absolute Value Equations & Inequalities Lab
  if (type === 'abs-eq-ineq-lab') {
    const aEl = document.getElementById('mm-abs-a');
    const opEl = document.getElementById('mm-abs-op');
    const rEl = document.getElementById('mm-abs-r');
    const formulaEl = document.getElementById('mm-abs-formula');
    const noteEl = document.getElementById('mm-abs-note');
    const wrapEl = document.getElementById('mm-abs-svg-wrap');

    const update = () => {
      const r = computeAbsEqIneqLab(aEl?.value, rEl?.value, opEl?.value);
      const opTex = r.op === '<=' ? '\\le' : r.op === '>=' ? '\\ge' : r.op;
      const centerExpr = r.a === 0 ? 'x' : r.a > 0 ? `x - ${fmtNum(r.a, 1)}` : `x + ${fmtNum(-r.a, 1)}`;

      if (formulaEl) {
        formulaEl.innerHTML = renderMath(`$$|${centerExpr}| ${opTex} ${fmtNum(r.r, 1)} \\iff ${r.solutionTex}$$`);
      }
      if (noteEl) {
        let msg = '';
        if (r.kind === 'empty') {
          msg = isBg
            ? `Модулът $|${centerExpr}|$ е неотрицателно разстояние ($\\ge 0$), затова условието за дясна страна $r = ${fmtNum(r.r, 1)}$ няма нито едно реално решение.`
            : `The absolute value $|${centerExpr}|$ is a nonnegative distance ($\\ge 0$), so this condition with $r = ${fmtNum(r.r, 1)}$ has no real solutions.`;
        } else if (r.kind === 'all-real') {
          msg = isBg
            ? `Тъй като $|${centerExpr}| \\ge 0$ за всяко реално $x$, неравенството с $r = ${fmtNum(r.r, 1)}$ е изпълнено за цялата числова ос.`
            : `Since $|${centerExpr}| \\ge 0$ for every real $x$, the inequality with $r = ${fmtNum(r.r, 1)}$ holds on the entire real line.`;
        } else if (r.kind === 'single') {
          msg = isBg
            ? `Единствената точка на нулево разстояние от центъра $a = ${fmtNum(r.a, 1)}$ е самият център $x = ${fmtNum(r.a, 1)}$.`
            : `The unique point at distance $0$ from center $a = ${fmtNum(r.a, 1)}$ is the center $x = ${fmtNum(r.a, 1)}$ itself.`;
        } else if (r.kind === 'two-points') {
          msg = isBg
            ? `На разстояние точно $${fmtNum(r.r, 1)}$ от центъра $a = ${fmtNum(r.a, 1)}$ лежат точно две точки: $${fmtNum(r.left, 1)}$ и $${fmtNum(r.right, 1)}$.`
            : `At exact distance $${fmtNum(r.r, 1)}$ from center $a = ${fmtNum(r.a, 1)}$ lie two points: $${fmtNum(r.left, 1)}$ and $${fmtNum(r.right, 1)}$.`;
        } else if (r.kind === 'open-interval' || r.kind === 'closed-interval') {
          msg = isBg
            ? `Решенията са всички точки в интервала около центъра $a = ${fmtNum(r.a, 1)}$ с радиус $r = ${fmtNum(r.r, 1)}$: от $${fmtNum(r.left, 1)}$ до $${fmtNum(r.right, 1)}$.`
            : `Solutions form the interval centered at $a = ${fmtNum(r.a, 1)}$ of radius $r = ${fmtNum(r.r, 1)}$, from $${fmtNum(r.left, 1)}$ to $${fmtNum(r.right, 1)}$.`;
        } else {
          msg = isBg
            ? `Решенията са двата външни лъча на разстояние над $r = ${fmtNum(r.r, 1)}$ от центъра $a = ${fmtNum(r.a, 1)}$ (извън интервала между $${fmtNum(r.left, 1)}$ и $${fmtNum(r.right, 1)}$).`
            : `Solutions form two outer rays farther than $r = ${fmtNum(r.r, 1)}$ from center $a = ${fmtNum(r.a, 1)}$ (outside $${fmtNum(r.left, 1)}$ to $${fmtNum(r.right, 1)}$).`;
        }
        noteEl.innerHTML = renderLabNote(msg);
      }

      if (wrapEl) {
        const minX = -10, maxX = 10;
        const x1 = 26, x2 = 286, axisY = 98;
        const sx = (v) => x1 + ((Math.max(minX, Math.min(maxX, v)) - minX) / (maxX - minX)) * (x2 - x1);

        let ticks = '';
        for (let v = -10; v <= 10; v += 2) {
          const px = sx(v);
          ticks += `<line x1="${px.toFixed(1)}" y1="${axisY - 4}" x2="${px.toFixed(1)}" y2="${axisY + 4}" stroke="#94a3b8" stroke-width="1.2" />
            <text x="${px.toFixed(1)}" y="${axisY + 18}" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="9" fill="#64748b">${v}</text>`;
        }

        let highlight = '';
        const pxA = sx(r.a);
        const pxL = sx(r.left);
        const pxR = sx(r.right);

        if (r.kind === 'all-real') {
          highlight = `<line x1="${x1}" y1="${axisY}" x2="${x2}" y2="${axisY}" stroke="#0f766e" stroke-width="5.5" />`;
        } else if (r.kind === 'all-except') {
          highlight = `<line x1="${x1}" y1="${axisY}" x2="${x2}" y2="${axisY}" stroke="#0f766e" stroke-width="5.5" />
            <circle cx="${pxA.toFixed(1)}" cy="${axisY}" r="5" fill="#ffffff" stroke="#e06d38" stroke-width="2.2" />`;
        } else if (r.kind === 'single') {
          highlight = `<circle cx="${pxA.toFixed(1)}" cy="${axisY}" r="5.5" fill="#e06d38" />`;
        } else if (r.kind === 'two-points') {
          highlight = `<circle cx="${pxL.toFixed(1)}" cy="${axisY}" r="5.5" fill="#e06d38" />
            <circle cx="${pxR.toFixed(1)}" cy="${axisY}" r="5.5" fill="#e06d38" />`;
        } else if (r.kind === 'open-interval' || r.kind === 'closed-interval') {
          const fillDot = r.kind === 'closed-interval' ? '#0f766e' : '#ffffff';
          highlight = `<line x1="${pxL.toFixed(1)}" y1="${axisY}" x2="${pxR.toFixed(1)}" y2="${axisY}" stroke="#0f766e" stroke-width="5.5" />
            <circle cx="${pxL.toFixed(1)}" cy="${axisY}" r="5" fill="${fillDot}" stroke="#0f766e" stroke-width="2.2" />
            <circle cx="${pxR.toFixed(1)}" cy="${axisY}" r="5" fill="${fillDot}" stroke="#0f766e" stroke-width="2.2" />`;
        } else if (r.kind === 'open-rays' || r.kind === 'closed-rays') {
          const fillDot = r.kind === 'closed-rays' ? '#e06d38' : '#ffffff';
          highlight = `<line x1="${x1}" y1="${axisY}" x2="${pxL.toFixed(1)}" y2="${axisY}" stroke="#e06d38" stroke-width="5.5" />
            <line x1="${pxR.toFixed(1)}" y1="${axisY}" x2="${x2}" y2="${axisY}" stroke="#e06d38" stroke-width="5.5" />
            <circle cx="${pxL.toFixed(1)}" cy="${axisY}" r="5" fill="${fillDot}" stroke="#e06d38" stroke-width="2.2" />
            <circle cx="${pxR.toFixed(1)}" cy="${axisY}" r="5" fill="${fillDot}" stroke="#e06d38" stroke-width="2.2" />`;
        }

        const kindTitle =
          r.kind === 'empty'
            ? isBg
              ? 'Празно множество'
              : 'Empty set'
            : r.kind === 'all-real'
              ? isBg
                ? 'Цялата права ℝ'
                : 'All reals ℝ'
              : r.kind === 'single'
                ? isBg
                  ? 'Една точка'
                  : 'Single point'
                : r.kind === 'two-points'
                  ? isBg
                    ? 'Две точки'
                    : 'Two points'
                  : r.kind.includes('interval')
                    ? isBg
                      ? 'Вътрешен интервал'
                      : 'Bounded interval'
                    : isBg
                      ? 'Външни лъчи'
                      : 'Outer rays';

        wrapEl.innerHTML = formatSvgPrimes(`
          <svg class="mm-geo-svg" viewBox="0 0 460 176" role="img" aria-label="Number line solution for absolute value equation or inequality">
            <rect x="14" y="14" width="286" height="148" rx="10" fill="#f7f8fa" stroke="#e3e6ed" />
            <text x="157" y="38" text-anchor="middle" font-family="Manrope, sans-serif" font-size="11.5" font-weight="700" fill="#1c1e2a">${isBg ? 'Разстояние на числовата ос от центъра a' : 'Distance on number line from center a'}</text>
            <line x1="${x1}" y1="${axisY}" x2="${x2}" y2="${axisY}" stroke="#cbd5e1" stroke-width="2" />
            ${ticks}
            ${highlight}
            <line x1="${pxA.toFixed(1)}" y1="${axisY - 26}" x2="${pxA.toFixed(1)}" y2="${axisY - 7}" stroke="#2563eb" stroke-width="1.8" stroke-dasharray="3 2" />
            <text x="${pxA.toFixed(1)}" y="${axisY - 31}" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10.5" font-weight="700" fill="#2563eb">a=${fmtNum(r.a, 1)}</text>

            <rect x="310" y="14" width="136" height="148" rx="10" fill="#1c1e2a" />
            <text x="378" y="38" text-anchor="middle" font-family="Manrope, sans-serif" font-size="10.5" font-weight="700" fill="#a5b4fc">${isBg ? 'Вид решение' : 'Solution set'}</text>
            <text x="378" y="68" text-anchor="middle" font-family="Manrope, sans-serif" font-size="12" font-weight="700" fill="#f3a683">${kindTitle}</text>
            <text x="378" y="102" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" fill="#86e3d3">a = ${fmtNum(r.a, 1)}, r = ${fmtNum(r.r, 1)}</text>
            <line x1="326" y1="118" x2="430" y2="118" stroke="#363a4f" stroke-width="1" />
            <text x="378" y="142" text-anchor="middle" font-family="Manrope, sans-serif" font-size="9.5" fill="#cbd5e1">${r.r >= 0 ? (isBg ? `Граници: ${fmtNum(r.left, 1)} и ${fmtNum(r.right, 1)}` : `Bounds: ${fmtNum(r.left, 1)} &amp; ${fmtNum(r.right, 1)}`) : isBg ? 'r &lt; 0: особено!' : 'r &lt; 0: special case'}</text>
          </svg>
        `);
      }
    };

    [aEl, opEl, rEl].forEach((el) => el?.addEventListener('input', update));
    opEl?.addEventListener('change', update);
    document.querySelectorAll('[data-abseq]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const [a, r, op] = (btn.getAttribute('data-abseq') || '2,3,<=').split(',');
        if (aEl) aEl.value = a;
        if (rEl) rEl.value = r;
        if (opEl) opEl.value = op;
        update();
      });
    });
    update();
  }

  // 3. Exponential & Logarithmic Inequalities Lab
  if (type === 'exp-log-ineq-lab') {
    const aEl = document.getElementById('mm-explog-a');
    const kEl = document.getElementById('mm-explog-k');
    const formulaEl = document.getElementById('mm-explog-formula');
    const noteEl = document.getElementById('mm-explog-note');
    const wrapEl = document.getElementById('mm-explog-svg-wrap');

    const update = () => {
      const r = computeExpLogIneqLab(aEl?.value, kEl?.value);
      if (formulaEl) {
        formulaEl.innerHTML = renderMath(`$$${r.expIneqTex} \\qquad \\Big| \\qquad ${r.logIneqTex}$$`);
      }
      if (noteEl) {
        const msg = r.isIncreasing
          ? isBg
            ? `Основата $a = ${fmtNum(r.a, 2)} > 1$: и $y = a^x$, и $y = \\log_a x$ са строго растящи, затова знакът на неравенството се запазва при премахване на основата.`
            : `Base $a = ${fmtNum(r.a, 2)} > 1$: both $y = a^x$ and $y = \\log_a x$ are strictly increasing, so the inequality sign is preserved when dropping the base.`
          : isBg
            ? `Основата $0 < a = ${fmtNum(r.a, 2)} < 1$: и двете функции са строго намаляващи, затова знакът на неравенството се обръща! Не забравяй ДМ $x > 0$ при логаритъма.`
            : `Base $0 < a = ${fmtNum(r.a, 2)} < 1$: both functions are strictly decreasing, so the inequality sign flips! Remember domain $x > 0$ for the logarithm.`;
        noteEl.innerHTML = renderLabNote(msg);
      }

      if (wrapEl) {
        const px0 = 20, py0 = 16, pw = 274, ph = 152;
        const xMin = -3, xMax = 5, yMin = -3, yMax = 5;
        const sx = (x) => px0 + ((x - xMin) / (xMax - xMin)) * pw;
        const sy = (y) => py0 + ph - ((y - yMin) / (yMax - yMin)) * ph;

        const expPts = [];
        for (let i = 0; i <= 80; i++) {
          const x = xMin + (i / 80) * (xMax - xMin);
          const y = Math.pow(r.a, x);
          if (y <= 12) expPts.push(`${sx(x).toFixed(1)},${sy(y).toFixed(1)}`);
        }
        const logPts = [];
        for (let i = 1; i <= 80; i++) {
          const x = 0.06 + (i / 80) * (xMax - 0.06);
          const y = Math.log(x) / Math.log(r.a);
          if (y >= -8 && y <= 8) logPts.push(`${sx(x).toFixed(1)},${sy(y).toFixed(1)}`);
        }

        wrapEl.innerHTML = formatSvgPrimes(`
          <svg class="mm-geo-svg" viewBox="0 0 460 184" role="img" aria-label="Mirror graphs of a^x and log_a(x)">
            <defs>
              <clipPath id="mm-explog-clip">
                <rect x="${px0}" y="${py0}" width="${pw}" height="${ph}" rx="8" />
              </clipPath>
            </defs>
            <rect x="${px0}" y="${py0}" width="${pw}" height="${ph}" rx="8" fill="#f7f8fa" stroke="#e3e6ed" />
            <line x1="${px0}" y1="${sy(0).toFixed(1)}" x2="${px0 + pw}" y2="${sy(0).toFixed(1)}" stroke="#94a3b8" stroke-width="1.2" />
            <line x1="${sx(0).toFixed(1)}" y1="${py0}" x2="${sx(0).toFixed(1)}" y2="${py0 + ph}" stroke="#94a3b8" stroke-width="1.2" />
            <line x1="${sx(-3).toFixed(1)}" y1="${sy(-3).toFixed(1)}" x2="${sx(5).toFixed(1)}" y2="${sy(5).toFixed(1)}" stroke="#cbd5e1" stroke-width="1.3" stroke-dasharray="5 4" clip-path="url(#mm-explog-clip)" />
            <polyline points="${expPts.join(' ')}" fill="none" stroke="#e06d38" stroke-width="2.4" clip-path="url(#mm-explog-clip)" />
            <polyline points="${logPts.join(' ')}" fill="none" stroke="#0f766e" stroke-width="2.4" clip-path="url(#mm-explog-clip)" />
            <circle cx="${sx(0).toFixed(1)}" cy="${sy(1).toFixed(1)}" r="3.6" fill="#e06d38" />
            <circle cx="${sx(1).toFixed(1)}" cy="${sy(0).toFixed(1)}" r="3.6" fill="#0f766e" />

            <rect x="306" y="16" width="140" height="152" rx="10" fill="#1c1e2a" />
            <text x="376" y="38" text-anchor="middle" font-family="Manrope, sans-serif" font-size="10.5" font-weight="700" fill="#a5b4fc">${isBg ? 'Монотонност' : 'Monotonicity'}</text>
            <text x="376" y="66" text-anchor="middle" font-family="Manrope, sans-serif" font-size="10.5" font-weight="700" fill="${r.isIncreasing ? '#86e3d3' : '#f3a683'}">${r.isIncreasing ? (isBg ? 'Растяща (a &gt; 1)' : 'Increasing (a &gt; 1)') : isBg ? 'Намаляваща (0 &lt; a &lt; 1)' : 'Decreasing (0 &lt; a &lt; 1)'}</text>
            <text x="376" y="94" text-anchor="middle" font-family="Manrope, sans-serif" font-size="11" font-weight="700" fill="#ffffff">${r.flipsSign ? (isBg ? 'Знакът се обръща!' : 'Sign flips!') : isBg ? 'Знакът се запазва' : 'Sign preserved'}</text>
            <line x1="322" y1="110" x2="430" y2="110" stroke="#363a4f" stroke-width="1" />
            <text x="376" y="130" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10" fill="#f3a683">y = ${fmtNum(r.a, 2)}^x</text>
            <text x="376" y="148" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10" fill="#86e3d3">y = log(${fmtNum(r.a, 2)}) x</text>
          </svg>
        `);
      }
    };

    [aEl, kEl].forEach((el) => el?.addEventListener('input', update));
    document.querySelectorAll('[data-explog]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const [a, k] = (btn.getAttribute('data-explog') || '2,2').split(',');
        if (aEl) aEl.value = a;
        if (kEl) kEl.value = k;
        update();
      });
    });
    update();
  }

  // 4. Homothety & Area / Volume Scaling Lab
  if (type === 'homothety-scaling-lab') {
    const kEl = document.getElementById('mm-hom-k');
    const sEl = document.getElementById('mm-hom-s');
    const vEl = document.getElementById('mm-hom-v');
    const formulaEl = document.getElementById('mm-hom-formula');
    const noteEl = document.getElementById('mm-hom-note');
    const wrapEl = document.getElementById('mm-hom-svg-wrap');

    const update = () => {
      const r = computeHomothetyScalingLab(kEl?.value, sEl?.value, vEl?.value);
      if (formulaEl) {
        formulaEl.innerHTML = renderMath(
          `$$|k| = ${fmtNum(r.absK, 2)}, \\qquad S' = k^2 S = ${fmtNum(r.areaScale, 2)} \\cdot ${fmtNum(r.baseArea, 1)} = ${fmtNum(r.scaledArea, 2)}, \\qquad V' = |k|^3 V = ${fmtNum(r.volScale, 3)} \\cdot ${fmtNum(r.baseVol, 1)} = ${fmtNum(r.scaledVol, 2)}$$`
        );
      }
      if (noteEl) {
        const orient = r.isInverted
          ? isBg
            ? `При отрицателно $k = ${fmtNum(r.k, 2)}$ образът се обръща от другата страна на центъра $O$ (подобно на централна симетрия + мащабиране с $|k| = ${fmtNum(r.absK, 2)}$).`
            : `With negative $k = ${fmtNum(r.k, 2)}$, the image flips across center $O$ (point reflection combined with scaling by $|k| = ${fmtNum(r.absK, 2)}$).`
          : isBg
            ? `При положително $k = ${fmtNum(r.k, 2)}$ образът лежи от същата страна на центъра $O$: дължините се умножават по $${fmtNum(r.lenScale, 2)}$, лицата по $${fmtNum(r.areaScale, 2)}$, а обемите по $${fmtNum(r.volScale, 3)}$.`
            : `With positive $k = ${fmtNum(r.k, 2)}$, the image lies on the same side of center $O$: lengths scale by $${fmtNum(r.lenScale, 2)}$, areas by $${fmtNum(r.areaScale, 2)}$, and volumes by $${fmtNum(r.volScale, 3)}$.`;
        noteEl.innerHTML = renderLabNote(orient);
      }

      if (wrapEl) {
        const ox = 128, oy = 104;
        const baseTri = [
          { x: 26, y: -18 },
          { x: 56, y: -2 },
          { x: 28, y: 18 },
        ];
        const scalePx = Math.min(1, 2.1 / Math.max(1, r.absK));
        const mapPt = (p, factor) => ({
          x: ox + p.x * factor * scalePx,
          y: oy + p.y * factor * scalePx,
        });
        const origPts = baseTri.map((p) => mapPt(p, 1));
        const imgPts = baseTri.map((p) => mapPt(p, r.k));
        const toPoly = (pts) => pts.map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' ');

        const rays = origPts
          .map((op, i) => {
            const ip = imgPts[i];
            return `<line x1="${ox}" y1="${oy}" x2="${op.x.toFixed(1)}" y2="${op.y.toFixed(1)}" stroke="#94a3b8" stroke-width="1.1" stroke-dasharray="3 3" />
              <line x1="${ox}" y1="${oy}" x2="${ip.x.toFixed(1)}" y2="${ip.y.toFixed(1)}" stroke="#cbd5e1" stroke-width="1.1" stroke-dasharray="3 3" />`;
          })
          .join('');

        wrapEl.innerHTML = formatSvgPrimes(`
          <svg class="mm-geo-svg" viewBox="0 0 460 184" role="img" aria-label="Homothety center O and scaled triangle">
            <defs>
              <clipPath id="mm-hom-clip">
                <rect x="14" y="14" width="286" height="156" rx="10" />
              </clipPath>
            </defs>
            <rect x="14" y="14" width="286" height="156" rx="10" fill="#f7f8fa" stroke="#e3e6ed" />
            <g clip-path="url(#mm-hom-clip)">
              ${rays}
              <polygon points="${toPoly(imgPts)}" fill="rgba(224,109,56,0.22)" stroke="#e06d38" stroke-width="2.2" />
              <polygon points="${toPoly(origPts)}" fill="rgba(37,99,235,0.2)" stroke="#2563eb" stroke-width="2.2" />
              <circle cx="${ox}" cy="${oy}" r="4.2" fill="#1c1e2a" />
              <text x="${ox - 12}" y="${oy - 8}" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="#1c1e2a">O</text>
            </g>
            <text x="157" y="34" text-anchor="middle" font-family="Manrope, sans-serif" font-size="11" font-weight="700" fill="#1c1e2a">${isBg ? `Хомотетия H(O, k = ${fmtNum(r.k, 2)})` : `Homothety H(O, k = ${fmtNum(r.k, 2)})`}</text>

            <rect x="310" y="14" width="136" height="156" rx="10" fill="#1c1e2a" />
            <text x="378" y="36" text-anchor="middle" font-family="Manrope, sans-serif" font-size="10.5" font-weight="700" fill="#a5b4fc">${isBg ? 'Мащаб 1D / 2D / 3D' : '1D / 2D / 3D Scale'}</text>
            <text x="378" y="64" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#ffffff">L: ×${fmtNum(r.lenScale, 2)}</text>
            <text x="378" y="88" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12.5" font-weight="700" fill="#86e3d3">S: ×${fmtNum(r.areaScale, 2)}</text>
            <text x="378" y="112" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12.5" font-weight="700" fill="#f3a683">V: ×${fmtNum(r.volScale, 3)}</text>
            <line x1="326" y1="126" x2="430" y2="126" stroke="#363a4f" stroke-width="1" />
            <text x="378" y="148" text-anchor="middle" font-family="Manrope, sans-serif" font-size="9.5" fill="#cbd5e1">${r.isInverted ? (isBg ? 'Обърнат образ (k &lt; 0)' : 'Inverted (k &lt; 0)') : isBg ? 'Прав образ (k &gt; 0)' : 'Direct (k &gt; 0)'}</text>
          </svg>
        `);
      }
    };

    [kEl, sEl, vEl].forEach((el) => el?.addEventListener('input', update));
    document.querySelectorAll('[data-hom]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const [k, s, v] = (btn.getAttribute('data-hom') || '2,12,27').split(',');
        if (kEl) kEl.value = k;
        if (sEl) sEl.value = s;
        if (vEl) vEl.value = v;
        update();
      });
    });
    update();
  }

  // 5. Point-to-Line Distance & Coordinate Triangles Lab
  if (type === 'point-line-area-lab') {
    const aEl = document.getElementById('mm-pla-a');
    const bEl = document.getElementById('mm-pla-b');
    const cEl = document.getElementById('mm-pla-c');
    const xEl = document.getElementById('mm-pla-x');
    const yEl = document.getElementById('mm-pla-y');
    const formulaEl = document.getElementById('mm-pla-formula');
    const noteEl = document.getElementById('mm-pla-note');
    const wrapEl = document.getElementById('mm-pla-svg-wrap');

    const update = () => {
      const r = computePointLineAreaLab(aEl?.value, bEl?.value, cEl?.value, xEl?.value, yEl?.value);
      if (formulaEl) {
        formulaEl.innerHTML = renderMath(
          `$$d(P_0, l) = \\frac{|${Math.abs(r.signedVal)}|}{\\sqrt{${r.normSq}}} \\approx ${fmtNum(r.distance, 2)}, \\qquad H\\!\\left(${fmtNum(r.hx, 2)},\\, ${fmtNum(r.hy, 2)}\\right), \\qquad S_{\\triangle} = ${fmtNum(r.shoelaceArea, 2)}$$`
        );
      }
      if (noteEl) {
        const msg = r.onLine
          ? isBg
            ? `Точката $P_0(${r.x0}, ${r.y0})$ лежи точно върху правата $l$: $Ax_0 + By_0 + C = 0$, затова разстоянието е $d = 0$, а петата $H$ съвпада с $P_0$.`
            : `Point $P_0(${r.x0}, ${r.y0})$ lies directly on line $l$: $Ax_0 + By_0 + C = 0$, so $d = 0$ and foot $H$ coincides with $P_0$.`
          : isBg
            ? `Нормалният вектор $\\vec{n} = (${r.A}, ${r.B})$ е перпендикулярен на правата $l$. Разстоянието $d = |P_0 H| \\approx ${fmtNum(r.distance, 2)}$ е височината към основа $|P_1 P_2| = 4$, което дава лице $S = \\tfrac{1}{2}\\cdot 4 \\cdot d = ${fmtNum(r.shoelaceArea, 2)}$.`
            : `Normal vector $\\vec{n} = (${r.A}, ${r.B})$ is perpendicular to line $l$. Distance $d = |P_0 H| \\approx ${fmtNum(r.distance, 2)}$ is the altitude to base $|P_1 P_2| = 4$, giving area $S = \\tfrac{1}{2}\\cdot 4 \\cdot d = ${fmtNum(r.shoelaceArea, 2)}$.`;
        noteEl.innerHTML = renderLabNote(msg);
      }

      if (wrapEl) {
        const px0 = 20, py0 = 14, pw = 274, ph = 156;
        const xMin = -6, xMax = 6, yMin = -6, yMax = 6;
        const sx = (x) => px0 + ((x - xMin) / (xMax - xMin)) * pw;
        const sy = (y) => py0 + ph - ((y - yMin) / (yMax - yMin)) * ph;

        // Extend line endpoints well outside clip box
        const dirX = -r.B / r.norm;
        const dirY = r.A / r.norm;
        const lx1 = r.hx - 14 * dirX, ly1 = r.hy - 14 * dirY;
        const lx2 = r.hx + 14 * dirX, ly2 = r.hy + 14 * dirY;

        const triPts = `${sx(r.p1.x).toFixed(1)},${sy(r.p1.y).toFixed(1)} ${sx(r.p2.x).toFixed(1)},${sy(r.p2.y).toFixed(1)} ${sx(r.x0).toFixed(1)},${sy(r.y0).toFixed(1)}`;

        wrapEl.innerHTML = formatSvgPrimes(`
          <svg class="mm-geo-svg" viewBox="0 0 460 184" role="img" aria-label="Perpendicular distance from point P0 to line l">
            <defs>
              <clipPath id="mm-pla-clip">
                <rect x="${px0}" y="${py0}" width="${pw}" height="${ph}" rx="8" />
              </clipPath>
            </defs>
            <rect x="${px0}" y="${py0}" width="${pw}" height="${ph}" rx="8" fill="#f7f8fa" stroke="#e3e6ed" />
            <line x1="${px0}" y1="${sy(0).toFixed(1)}" x2="${px0 + pw}" y2="${sy(0).toFixed(1)}" stroke="#cbd5e1" stroke-width="1.2" />
            <line x1="${sx(0).toFixed(1)}" y1="${py0}" x2="${sx(0).toFixed(1)}" y2="${py0 + ph}" stroke="#cbd5e1" stroke-width="1.2" />
            <g clip-path="url(#mm-pla-clip)">
              <polygon points="${triPts}" fill="rgba(15,118,110,0.14)" stroke="#0f766e" stroke-width="1.4" stroke-dasharray="4 3" />
              <line x1="${sx(lx1).toFixed(1)}" y1="${sy(ly1).toFixed(1)}" x2="${sx(lx2).toFixed(1)}" y2="${sy(ly2).toFixed(1)}" stroke="#2563eb" stroke-width="2.4" />
              <line x1="${sx(r.x0).toFixed(1)}" y1="${sy(r.y0).toFixed(1)}" x2="${sx(r.hx).toFixed(1)}" y2="${sy(r.hy).toFixed(1)}" stroke="#e06d38" stroke-width="2.4" />
              <circle cx="${sx(r.hx).toFixed(1)}" cy="${sy(r.hy).toFixed(1)}" r="4" fill="#0f766e" />
              <circle cx="${sx(r.x0).toFixed(1)}" cy="${sy(r.y0).toFixed(1)}" r="4.8" fill="#e06d38" stroke="#ffffff" stroke-width="1.5" />
            </g>

            <rect x="306" y="14" width="140" height="156" rx="10" fill="#1c1e2a" />
            <text x="376" y="36" text-anchor="middle" font-family="Manrope, sans-serif" font-size="10.5" font-weight="700" fill="#a5b4fc">${isBg ? 'Формула на Хесе' : 'Hesse Distance'}</text>
            <text x="376" y="66" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="15" font-weight="700" fill="#f3a683">d = ${fmtNum(r.distance, 2)}</text>
            <text x="376" y="92" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10.5" fill="#86e3d3">H(${fmtNum(r.hx, 1)}, ${fmtNum(r.hy, 1)})</text>
            <text x="376" y="114" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11" fill="#ffffff">S = ${fmtNum(r.shoelaceArea, 2)}</text>
            <line x1="322" y1="128" x2="430" y2="128" stroke="#363a4f" stroke-width="1" />
            <text x="376" y="148" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="9.5" fill="#cbd5e1">n = (${r.A}, ${r.B})</text>
          </svg>
        `);
      }
    };

    [aEl, bEl, cEl, xEl, yEl].forEach((el) => el?.addEventListener('input', update));
    document.querySelectorAll('[data-pla]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const [a, b, c, x, y] = (btn.getAttribute('data-pla') || '3,-4,-2,4,5').split(',');
        if (aEl) aEl.value = a;
        if (bEl) bEl.value = b;
        if (cEl) cEl.value = c;
        if (xEl) xEl.value = x;
        if (yEl) yEl.value = y;
        update();
      });
    });
    update();
  }

  // 6. Probability Trees & Independent Events Lab
  if (type === 'prob-tree-lab') {
    const rEl = document.getElementById('mm-ptree-r');
    const bEl = document.getElementById('mm-ptree-b');
    const modeEl = document.getElementById('mm-ptree-mode');
    const formulaEl = document.getElementById('mm-ptree-formula');
    const noteEl = document.getElementById('mm-ptree-note');
    const wrapEl = document.getElementById('mm-ptree-svg-wrap');

    const update = () => {
      const r = computeProbTreeLab(rEl?.value, bEl?.value, modeEl?.value === 'with');
      const pct = (p) => `${(p * 100).toFixed(1)}%`;
      const pctTex = (p) => `${(p * 100).toFixed(1)}\\%`;

      if (formulaEl) {
        const rSym = isBg ? '\\text{Ч}' : 'R';
        const bSym = isBg ? '\\text{С}' : 'B';
        formulaEl.innerHTML = renderMath(
          `$$P(${rSym}${rSym}) = ${fmtNum(r.pRR, 3)}, \\quad P(${isBg ? '\\text{различни}' : '\\text{diff}'}) = ${fmtNum(r.pDiff, 3)}, \\quad P(\\ge 1\\,${rSym}) = 1 - P(${bSym}${bSym}) = ${fmtNum(r.pAtLeastOneRed, 3)}$$`
        );
      }
      if (noteEl) {
        const msg = r.withReplacement
          ? isBg
            ? `При теглене с връщане опитите са независими: вероятностите на втория етап остават $\\frac{${r.red}}{${r.total}}$ и $\\frac{${r.blue}}{${r.total}}$, а сумата на четирите листа е точно $1$.`
            : `With replacement, draws are independent: second-stage probabilities remain $\\frac{${r.red}}{${r.total}}$ and $\\frac{${r.blue}}{${r.total}}$, and the four leaves sum to $1$.`
          : isBg
            ? `При теглене без връщане знаменателят пада от $${r.total}$ на $${r.total - 1}$: вторият етап зависи от първия, затова $P(\\text{различни}) = ${pctTex(r.pDiff)}$ е по-високо от независимия случай.`
            : `Without replacement, the denominator drops from $${r.total}$ to $${r.total - 1}$: the second stage depends on the first, so $P(\\text{diff}) = ${pctTex(r.pDiff)}$ shifts accordingly.`;
        noteEl.innerHTML = renderLabNote(msg);
      }

      if (wrapEl) {
        const R = isBg ? 'Ч' : 'R';
        const B = isBg ? 'С' : 'B';
        const d2 = r.withReplacement ? r.total : r.total - 1;
        const rAfterR = r.withReplacement ? r.red : r.red - 1;
        const bAfterB = r.withReplacement ? r.blue : r.blue - 1;

        wrapEl.innerHTML = formatSvgPrimes(`
          <svg class="mm-geo-svg" viewBox="0 0 460 184" role="img" aria-label="Two-stage probability tree diagram">
            <rect x="14" y="12" width="286" height="160" rx="10" fill="#f7f8fa" stroke="#e3e6ed" />
            <!-- Stage 1 -->
            <line x1="36" y1="92" x2="112" y2="54" stroke="#e06d38" stroke-width="2.2" />
            <line x1="36" y1="92" x2="112" y2="130" stroke="#2563eb" stroke-width="2.2" />
            <text x="64" y="64" font-family="IBM Plex Mono, monospace" font-size="9.5" font-weight="700" fill="#c45624">${r.red}/${r.total}</text>
            <text x="64" y="128" font-family="IBM Plex Mono, monospace" font-size="9.5" font-weight="700" fill="#1d4ed8">${r.blue}/${r.total}</text>
            <!-- Stage 2 -->
            <line x1="112" y1="54" x2="210" y2="34" stroke="#e06d38" stroke-width="1.9" />
            <line x1="112" y1="54" x2="210" y2="74" stroke="#0f766e" stroke-width="1.9" />
            <line x1="112" y1="130" x2="210" y2="110" stroke="#0f766e" stroke-width="1.9" />
            <line x1="112" y1="130" x2="210" y2="150" stroke="#2563eb" stroke-width="1.9" />

            <text x="158" y="37" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="9" fill="#c45624">${rAfterR}/${d2}</text>
            <text x="158" y="75" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="9" fill="#0f766e">${r.blue}/${d2}</text>
            <text x="158" y="111" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="9" fill="#0f766e">${r.red}/${d2}</text>
            <text x="158" y="152" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="9" fill="#1d4ed8">${bAfterB}/${d2}</text>

            <!-- Nodes -->
            <circle cx="36" cy="92" r="4.5" fill="#1c1e2a" />
            <circle cx="112" cy="54" r="9" fill="#e06d38" />
            <text x="112" y="58" text-anchor="middle" font-family="Manrope, sans-serif" font-size="10" font-weight="700" fill="#ffffff">${R}</text>
            <circle cx="112" cy="130" r="9" fill="#2563eb" />
            <text x="112" y="134" text-anchor="middle" font-family="Manrope, sans-serif" font-size="10" font-weight="700" fill="#ffffff">${B}</text>

            <!-- Leaves -->
            <text x="218" y="38" font-family="Manrope, sans-serif" font-size="10" font-weight="700" fill="#c45624">${R}${R}: ${pct(r.pRR)}</text>
            <text x="218" y="78" font-family="Manrope, sans-serif" font-size="10" font-weight="700" fill="#0f766e">${R}${B}: ${pct(r.pRB)}</text>
            <text x="218" y="114" font-family="Manrope, sans-serif" font-size="10" font-weight="700" fill="#0f766e">${B}${R}: ${pct(r.pBR)}</text>
            <text x="218" y="154" font-family="Manrope, sans-serif" font-size="10" font-weight="700" fill="#1d4ed8">${B}${B}: ${pct(r.pBB)}</text>

            <rect x="310" y="12" width="136" height="160" rx="10" fill="#1c1e2a" />
            <text x="378" y="35" text-anchor="middle" font-family="Manrope, sans-serif" font-size="10.5" font-weight="700" fill="#a5b4fc">${r.withReplacement ? (isBg ? 'Независими' : 'Independent') : isBg ? 'Зависими' : 'Dependent'}</text>
            <text x="378" y="62" text-anchor="middle" font-family="Manrope, sans-serif" font-size="10.5" font-weight="700" fill="#86e3d3">${isBg ? `Различни: ${pct(r.pDiff)}` : `Diff: ${pct(r.pDiff)}`}</text>
            <text x="378" y="86" text-anchor="middle" font-family="Manrope, sans-serif" font-size="10.5" font-weight="700" fill="#f3a683">${isBg ? `Еднакви: ${pct(r.pSame)}` : `Same: ${pct(r.pSame)}`}</text>
            <text x="378" y="110" text-anchor="middle" font-family="Manrope, sans-serif" font-size="10.5" font-weight="700" fill="#ffffff">${isBg ? `Поне 1 ${R}: ${pct(r.pAtLeastOneRed)}` : `≥1 ${R}: ${pct(r.pAtLeastOneRed)}`}</text>
            <line x1="326" y1="126" x2="430" y2="126" stroke="#363a4f" stroke-width="1" />
            <text x="378" y="148" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10" fill="#cbd5e1">Σ P = ${fmtNum(r.totalSum, 2)}</text>
          </svg>
        `);
      }
    };

    [rEl, bEl, modeEl].forEach((el) => el?.addEventListener('input', update));
    modeEl?.addEventListener('change', update);
    document.querySelectorAll('[data-ptree]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const [rv, bv, mv] = (btn.getAttribute('data-ptree') || '4,6,without').split(',');
        if (rEl) rEl.value = rv;
        if (bEl) bEl.value = bv;
        if (modeEl) modeEl.value = mv;
        update();
      });
    });
    update();
  }
}
