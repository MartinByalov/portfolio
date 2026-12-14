// Pure math helpers and interactive labs for Foundational Math Batch 10 (6 lessons: 151–156):
// 1. integer-signs-lab (integer-operations-and-sign-rules)
// 2. fraction-ops-lab (fraction-operations-and-word-problems)
// 3. trapezoid-quad-lab (trapezoids-and-special-quadrilaterals)
// 4. power-of-point-lab (metric-relations-in-circle-and-power-of-a-point)
// 5. unit-circle-radians-lab (unit-circle-radians-and-reduction-formulas)
// 6. biquadratic-sub-lab (biquadratic-and-substitution-equations)
import { formatSvgPrimes } from './format-math.js';

function fmtNum(v, maxDec = 2) {
  if (!Number.isFinite(v)) return '0';
  const rounded = Number(v.toFixed(maxDec));
  return Object.is(rounded, -0) ? '0' : String(rounded);
}

function fmtSignedTerm(coeff, suffix = '', isFirst = false) {
  if (coeff === 0) return isFirst ? '0' : '';
  const abs = Math.abs(coeff);
  const mag = suffix && abs === 1 ? suffix : `${fmtNum(abs)}${suffix}`;
  if (isFirst) return coeff < 0 ? `-${mag}` : mag;
  return coeff < 0 ? ` - ${mag}` : ` + ${mag}`;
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

function lcmInt(a, b) {
  const x = Math.abs(Math.trunc(a));
  const y = Math.abs(Math.trunc(b));
  if (x === 0 || y === 0) return 0;
  return (x / gcdInt(x, y)) * y;
}

function simplifyFrac(num, den) {
  if (den === 0) return { num: 0, den: 1 };
  let n = Math.trunc(num);
  let d = Math.trunc(den);
  if (d < 0) {
    n = -n;
    d = -d;
  }
  if (n === 0) return { num: 0, den: 1 };
  const g = gcdInt(n, d);
  return { num: n / g, den: d / g };
}

function latexSignedParen(v) {
  return v < 0 ? `(${v})` : String(v);
}

// ============================================================================
// 1. Integer Operations & Sign Rules Lab (integer-signs-lab)
// ============================================================================

export function computeIntegerSignOpsLab(aIn, bIn, opIn, powerNIn) {
  const clampInt = (v, min, max, def) => {
    const n = Number(v);
    return Number.isFinite(n) ? Math.max(min, Math.min(max, Math.round(n))) : def;
  };
  const validOps = ['+', '-', '*', '/'];
  const op = validOps.includes(opIn) ? opIn : '*';
  const a = clampInt(aIn, -12, 12, -4);
  let b = clampInt(bIn, -12, 12, -3);
  if (op === '/' && b === 0) b = 1;
  const powerN = clampInt(powerNIn, 1, 5, 2);

  let result = 0;
  let exactDiv = true;
  if (op === '+') result = a + b;
  else if (op === '-') result = a - b;
  else if (op === '*') result = a * b;
  else {
    result = Number((a / b).toFixed(3));
    exactDiv = a % b === 0;
  }

  const sameSign = (a > 0 && b > 0) || (a < 0 && b < 0);
  const signRule =
    op === '*' || op === '/'
      ? a === 0
        ? 'zero'
        : sameSign
          ? 'same-positive'
          : 'diff-negative'
      : op === '+'
        ? sameSign || a === 0 || b === 0
          ? 'same-add'
          : 'diff-sub'
        : 'sub-as-add-opp';

  const baseForPow = a === 0 ? -2 : -Math.abs(a);
  const parenPow = Math.pow(baseForPow, powerN);
  const unparenPow = -Math.pow(Math.abs(baseForPow), powerN);
  const powersDiffer = parenPow !== unparenPow;

  return {
    a,
    b,
    op,
    powerN,
    result,
    exactDiv,
    sameSign,
    signRule,
    baseForPow,
    parenPow,
    unparenPow,
    powersDiffer,
  };
}

// ============================================================================
// 2. Fraction Operations Lab (fraction-ops-lab)
// ============================================================================

export function computeFractionOpsLab(n1In, d1In, n2In, d2In, opIn) {
  const clampInt = (v, min, max, def) => {
    const n = Number(v);
    return Number.isFinite(n) ? Math.max(min, Math.min(max, Math.round(n))) : def;
  };
  const validOps = ['+', '-', '*', '/'];
  const op = validOps.includes(opIn) ? opIn : '+';
  const n1 = clampInt(n1In, -12, 12, 2);
  const d1 = clampInt(d1In, 1, 12, 3);
  let n2 = clampInt(n2In, -12, 12, 3);
  const d2 = clampInt(d2In, 1, 12, 4);
  if (op === '/' && n2 === 0) n2 = 1;

  const lcd = lcmInt(d1, d2);
  const m1 = lcd / d1;
  const m2 = lcd / d2;
  const adjN1 = n1 * m1;
  const adjN2 = n2 * m2;

  let rawNum = 0;
  let rawDen = 1;
  if (op === '+') {
    rawNum = adjN1 + adjN2;
    rawDen = lcd;
  } else if (op === '-') {
    rawNum = adjN1 - adjN2;
    rawDen = lcd;
  } else if (op === '*') {
    rawNum = n1 * n2;
    rawDen = d1 * d2;
  } else {
    rawNum = n1 * d2;
    rawDen = d1 * n2;
  }

  const simp = simplifyFrac(rawNum, rawDen);
  const decimal = Number((simp.num / simp.den).toFixed(4));
  const absN = Math.abs(simp.num);
  const whole = Math.floor(absN / simp.den);
  const rem = absN % simp.den;
  const isNegative = simp.num < 0;
  const mixed =
    whole > 0 && rem > 0
      ? { sign: isNegative ? -1 : 1, whole, rem, den: simp.den }
      : null;

  return {
    n1,
    d1,
    n2,
    d2,
    op,
    lcd,
    m1,
    m2,
    adjN1,
    adjN2,
    rawNum,
    rawDen,
    resNum: simp.num,
    resDen: simp.den,
    decimal,
    mixed,
  };
}

// ============================================================================
// 3. Trapezoids & Special Quadrilaterals Lab (trapezoid-quad-lab)
// ============================================================================

export function computeTrapezoidSpecialQuadLab(aIn, bIn, hIn, modeIn) {
  const clampNum = (v, min, max, def) => {
    const n = Number(v);
    return Number.isFinite(n) ? Math.max(min, Math.min(max, Math.round(n * 2) / 2)) : def;
  };
  const validModes = ['isosceles', 'right', 'rhombus'];
  const mode = validModes.includes(modeIn) ? modeIn : 'isosceles';

  let a = clampNum(aIn, 4, 24, 14);
  let b = clampNum(bIn, 2, 20, 6);
  const h = clampNum(hIn, 2, 16, 6);

  if (mode === 'rhombus') {
    // Here a = d1 (horizontal diagonal), b = d2 (vertical diagonal)
    const d1 = a;
    const d2 = b;
    const side = Math.sqrt((d1 / 2) ** 2 + (d2 / 2) ** 2);
    const area = (d1 * d2) / 2;
    const perimeter = 4 * side;
    const altitude = side > 0 ? area / side : 0;
    return {
      mode,
      a: d1,
      b: d2,
      h: Number(altitude.toFixed(2)),
      d1,
      d2,
      projection: Number((d1 / 2).toFixed(2)),
      midsegment: Number(side.toFixed(2)),
      legLeft: Number(side.toFixed(2)),
      legRight: Number(side.toFixed(2)),
      diagonal: Number(Math.max(d1, d2).toFixed(2)),
      area: Number(area.toFixed(2)),
      perimeter: Number(perimeter.toFixed(2)),
    };
  }

  if (b >= a) {
    b = Math.max(2, a - 2);
  }

  const midsegment = (a + b) / 2;
  const area = midsegment * h;
  let projection = 0;
  let legLeft = h;
  let legRight = h;
  let diagonal = 0;

  if (mode === 'isosceles') {
    projection = (a - b) / 2;
    legLeft = Math.sqrt(projection * projection + h * h);
    legRight = legLeft;
    const diagBase = (a + b) / 2;
    diagonal = Math.sqrt(diagBase * diagBase + h * h);
  } else {
    // right trapezoid
    projection = a - b;
    legLeft = h;
    legRight = Math.sqrt(projection * projection + h * h);
    diagonal = Math.sqrt(a * a + h * h);
  }

  const perimeter = a + b + legLeft + legRight;

  return {
    mode,
    a,
    b,
    h,
    d1: a,
    d2: b,
    projection: Number(projection.toFixed(2)),
    midsegment: Number(midsegment.toFixed(2)),
    legLeft: Number(legLeft.toFixed(2)),
    legRight: Number(legRight.toFixed(2)),
    diagonal: Number(diagonal.toFixed(2)),
    area: Number(area.toFixed(2)),
    perimeter: Number(perimeter.toFixed(2)),
  };
}

// ============================================================================
// 4. Power of a Point & Metric Relations in Circle Lab (power-of-point-lab)
// ============================================================================

export function computePowerOfPointLab(rIn, dIn, angleDegIn) {
  const clampNum = (v, min, max, def) => {
    const n = Number(v);
    return Number.isFinite(n) ? Math.max(min, Math.min(max, Math.round(n * 2) / 2)) : def;
  };
  const R = clampNum(rIn, 3, 12, 5);
  const d = clampNum(dIn, 0, 16, 13);
  const rawAng = Number(angleDegIn);
  const angleDeg = Number.isFinite(rawAng) ? Math.max(-70, Math.min(70, Math.round(rawAng))) : 15;

  const power = Number((d * d - R * R).toFixed(3));
  const absPower = Number(Math.abs(power).toFixed(3));

  let position = 'outside';
  if (Math.abs(d - R) < 1e-6) position = 'on';
  else if (d < R) position = 'inside';

  let tangent = 0;
  let maxSecantAngle = 0;
  let usedAngleDeg = angleDeg;
  let seg1 = 0;
  let seg2 = 0;

  if (position === 'outside') {
    tangent = Math.sqrt(Math.max(0, d * d - R * R));
    maxSecantAngle = Math.max(0, Math.floor((Math.asin(Math.min(1, R / d)) * 180) / Math.PI) - 2);
    usedAngleDeg = Math.max(-maxSecantAngle, Math.min(maxSecantAngle, angleDeg));
    const rad = (usedAngleDeg * Math.PI) / 180;
    const hPerp = d * Math.sin(rad);
    const halfChord = Math.sqrt(Math.max(0, R * R - hPerp * hPerp));
    const proj = d * Math.cos(rad);
    seg1 = Math.max(0, proj - halfChord);
    seg2 = proj + halfChord;
  } else if (position === 'inside') {
    usedAngleDeg = angleDeg;
    const rad = (usedAngleDeg * Math.PI) / 180;
    const hPerp = d * Math.sin(rad);
    const halfChord = Math.sqrt(Math.max(0, R * R - hPerp * hPerp));
    const proj = d * Math.cos(rad);
    seg1 = Math.max(0, halfChord - proj);
    seg2 = halfChord + proj;
  } else {
    seg1 = 0;
    seg2 = 2 * R;
  }

  return {
    R,
    d,
    angleDeg,
    usedAngleDeg,
    maxSecantAngle,
    position,
    power,
    absPower,
    tangent: Number(tangent.toFixed(3)),
    seg1: Number(seg1.toFixed(3)),
    seg2: Number(seg2.toFixed(3)),
    product: Number((seg1 * seg2).toFixed(3)),
  };
}

// ============================================================================
// 5. Unit Circle, Radians & Reduction Formulas Lab (unit-circle-radians-lab)
// ============================================================================

export function computeUnitCircleLab(degIn) {
  const raw = Number(degIn);
  const rawDeg = Number.isFinite(raw) ? Math.max(-360, Math.min(720, Math.round(raw))) : 150;
  const deg = ((rawDeg % 360) + 360) % 360;
  const rad = (deg * Math.PI) / 180;

  const g = gcdInt(deg, 180);
  const radNum = deg / g;
  const radDen = 180 / g;
  let radLatex = '0';
  let radText = '0';
  if (deg === 0) {
    radLatex = '0';
    radText = '0';
  } else if (radDen === 1) {
    radLatex = radNum === 1 ? '\\pi' : `${radNum}\\pi`;
    radText = radNum === 1 ? 'π' : `${radNum}π`;
  } else {
    const numLatex = radNum === 1 ? '\\pi' : `${radNum}\\pi`;
    const numTxt = radNum === 1 ? 'π' : `${radNum}π`;
    radLatex = `\\frac{${numLatex}}{${radDen}}`;
    radText = `${numTxt}/${radDen}`;
  }

  const cleanTrig = (v) => (Math.abs(v) < 1e-10 ? 0 : Number(v.toFixed(4)));
  const sinVal = cleanTrig(Math.sin(rad));
  const cosVal = cleanTrig(Math.cos(rad));
  const tanDefined = Math.abs(cosVal) > 1e-9;
  const tanVal = tanDefined ? cleanTrig(Math.tan(rad)) : null;

  let quadrant = 'axis';
  let refDeg = 0;
  let reductionLatex = `\\sin(${deg}^\\circ) = ${fmtNum(sinVal, 3)}, \\; \\cos(${deg}^\\circ) = ${fmtNum(cosVal, 3)}`;
  if (deg > 0 && deg < 90) {
    quadrant = 'I';
    refDeg = deg;
    reductionLatex = `\\sin ${deg}^\\circ > 0, \\quad \\cos ${deg}^\\circ > 0`;
  } else if (deg > 90 && deg < 180) {
    quadrant = 'II';
    refDeg = 180 - deg;
    reductionLatex = `\\sin(180^\\circ - ${refDeg}^\\circ) = +\\sin ${refDeg}^\\circ, \\quad \\cos(180^\\circ - ${refDeg}^\\circ) = -\\cos ${refDeg}^\\circ`;
  } else if (deg > 180 && deg < 270) {
    quadrant = 'III';
    refDeg = deg - 180;
    reductionLatex = `\\sin(180^\\circ + ${refDeg}^\\circ) = -\\sin ${refDeg}^\\circ, \\quad \\cos(180^\\circ + ${refDeg}^\\circ) = -\\cos ${refDeg}^\\circ`;
  } else if (deg > 270 && deg < 360) {
    quadrant = 'IV';
    refDeg = 360 - deg;
    reductionLatex = `\\sin(360^\\circ - ${refDeg}^\\circ) = -\\sin ${refDeg}^\\circ, \\quad \\cos(360^\\circ - ${refDeg}^\\circ) = +\\cos ${refDeg}^\\circ`;
  } else {
    refDeg = deg === 90 || deg === 270 ? 90 : 0;
  }

  return {
    rawDeg,
    deg,
    rad: Number(rad.toFixed(4)),
    radNum,
    radDen,
    radLatex,
    radText,
    quadrant,
    refDeg,
    sinVal,
    cosVal,
    tanDefined,
    tanVal,
    reductionLatex,
  };
}

// ============================================================================
// 6. Biquadratic & Substitution Equations Lab (biquadratic-sub-lab)
// ============================================================================

export function computeBiquadraticEqLab(aIn, bIn, cIn) {
  const clampInt = (v, min, max, def) => {
    const n = Number(v);
    return Number.isFinite(n) ? Math.max(min, Math.min(max, Math.round(n))) : def;
  };
  let a = clampInt(aIn, -4, 4, 1);
  if (a === 0) a = 1;
  const b = clampInt(bIn, -20, 20, -13);
  const c = clampInt(cIn, -20, 40, 36);

  const D = b * b - 4 * a * c;
  const tRoots = [];
  if (D > 1e-9) {
    const sq = Math.sqrt(D);
    const t1 = (-b - sq) / (2 * a);
    const t2 = (-b + sq) / (2 * a);
    tRoots.push(Number(Math.min(t1, t2).toFixed(3)), Number(Math.max(t1, t2).toFixed(3)));
  } else if (Math.abs(D) <= 1e-9) {
    tRoots.push(Number((-b / (2 * a)).toFixed(3)));
  }

  const validT = tRoots.filter((t) => t >= -1e-9).map((t) => (Math.abs(t) < 1e-9 ? 0 : t));
  const rejectedT = tRoots.filter((t) => t < -1e-9);

  const xSet = [];
  for (const t of validT) {
    if (t === 0) {
      xSet.push(0);
    } else {
      const r = Number(Math.sqrt(t).toFixed(3));
      xSet.push(-r, r);
    }
  }
  const xRoots = Array.from(new Set(xSet)).sort((u, v) => u - v);

  return {
    a,
    b,
    c,
    D,
    tRoots,
    validT,
    rejectedT,
    xRoots,
    realCount: xRoots.length,
  };
}

// ============================================================================
// Markup Renderer
// ============================================================================

export function renderCompleteness10InteractiveMarkup(type, headerHtml, lang, ui, escapeHtml) {
  const isBg = lang !== 'en';

  if (type === 'integer-signs-lab') {
    const lblOp = isBg ? 'Действие:' : 'Operation:';
    const lblPresets = isBg ? 'Примери:' : 'Presets:';
    return `
      <div class="mm-lab" data-lab="integer-signs-lab">
        ${headerHtml}
        <div class="mm-lab-controls">
          <label class="mm-field">a = <input type="number" id="mm-isgn-a" value="-4" min="-12" max="12" step="1" /></label>
          <label class="mm-field">${escapeHtml(lblOp)}
            <select id="mm-isgn-op">
              <option value="+">+</option>
              <option value="-">−</option>
              <option value="*" selected>×</option>
              <option value="/">÷</option>
            </select>
          </label>
          <label class="mm-field">b = <input type="number" id="mm-isgn-b" value="-3" min="-12" max="12" step="1" /></label>
          <label class="mm-field">n = <input type="number" id="mm-isgn-n" value="2" min="1" max="5" step="1" /></label>
          <div class="mm-div-presets" role="group" aria-label="${escapeHtml(lblPresets)}">
            <span class="mm-div-presets-label">${escapeHtml(lblPresets)}</span>
            <button type="button" class="mm-preset-btn" data-isgn="-4,-3,*,2">(-4)·(-3)</button>
            <button type="button" class="mm-preset-btn" data-isgn="-5,-7,-,2">-5 - (-7)</button>
            <button type="button" class="mm-preset-btn" data-isgn="-12,4,/,3">(-12):4</button>
          </div>
        </div>
        <div class="mm-lab-display">
          <div id="mm-isgn-formula"></div>
          <div class="mm-peano-note" id="mm-isgn-note"></div>
          <div class="mm-geo-stage" id="mm-isgn-svg-wrap"></div>
        </div>
      </div>
    `;
  }

  if (type === 'fraction-ops-lab') {
    const lblOp = isBg ? 'Действие:' : 'Operation:';
    const lblPresets = isBg ? 'Примери:' : 'Presets:';
    return `
      <div class="mm-lab" data-lab="fraction-ops-lab">
        ${headerHtml}
        <div class="mm-lab-controls">
          <label class="mm-field">a = <input type="number" id="mm-fops-n1" value="2" min="-12" max="12" step="1" /></label>
          <label class="mm-field">b = <input type="number" id="mm-fops-d1" value="3" min="1" max="12" step="1" /></label>
          <label class="mm-field">${escapeHtml(lblOp)}
            <select id="mm-fops-op">
              <option value="+" selected>+</option>
              <option value="-">−</option>
              <option value="*">×</option>
              <option value="/">÷</option>
            </select>
          </label>
          <label class="mm-field">c = <input type="number" id="mm-fops-n2" value="3" min="-12" max="12" step="1" /></label>
          <label class="mm-field">d = <input type="number" id="mm-fops-d2" value="4" min="1" max="12" step="1" /></label>
          <div class="mm-div-presets" role="group" aria-label="${escapeHtml(lblPresets)}">
            <span class="mm-div-presets-label">${escapeHtml(lblPresets)}</span>
            <button type="button" class="mm-preset-btn" data-fops="2,3,3,4,+">2/3 + 3/4</button>
            <button type="button" class="mm-preset-btn" data-fops="5,6,1,4,-">5/6 - 1/4</button>
            <button type="button" class="mm-preset-btn" data-fops="3,4,9,8,/">3/4 : 9/8</button>
          </div>
        </div>
        <div class="mm-lab-display">
          <div id="mm-fops-formula"></div>
          <div class="mm-peano-note" id="mm-fops-note"></div>
          <div class="mm-geo-stage" id="mm-fops-svg-wrap"></div>
        </div>
      </div>
    `;
  }

  if (type === 'trapezoid-quad-lab') {
    const lblMode = isBg ? 'Фигура:' : 'Shape:';
    const lblPresets = isBg ? 'Примери:' : 'Presets:';
    return `
      <div class="mm-lab" data-lab="trapezoid-quad-lab">
        ${headerHtml}
        <div class="mm-lab-controls">
          <label class="mm-field">${escapeHtml(lblMode)}
            <select id="mm-trap-mode">
              <option value="isosceles" selected>${isBg ? 'Равнобедрен трапец' : 'Isosceles trapezoid'}</option>
              <option value="right">${isBg ? 'Правоъгълен трапец' : 'Right trapezoid'}</option>
              <option value="rhombus">${isBg ? 'Ромб (d₁, d₂)' : 'Rhombus (d₁, d₂)'}</option>
            </select>
          </label>
          <label class="mm-field">a / d₁ = <input type="number" id="mm-trap-a" value="14" min="4" max="24" step="1" /></label>
          <label class="mm-field">b / d₂ = <input type="number" id="mm-trap-b" value="6" min="2" max="20" step="1" /></label>
          <label class="mm-field">h = <input type="number" id="mm-trap-h" value="6" min="2" max="16" step="1" /></label>
          <div class="mm-div-presets" role="group" aria-label="${escapeHtml(lblPresets)}">
            <span class="mm-div-presets-label">${escapeHtml(lblPresets)}</span>
            <button type="button" class="mm-preset-btn" data-trap="isosceles,14,6,3">${isBg ? 'Равнобедрен 14-6-3' : 'Isosceles 14-6-3'}</button>
            <button type="button" class="mm-preset-btn" data-trap="right,12,7,12">${isBg ? 'Правоъгълен 12-7-12' : 'Right 12-7-12'}</button>
            <button type="button" class="mm-preset-btn" data-trap="rhombus,16,12,6">${isBg ? 'Ромб 16×12' : 'Rhombus 16×12'}</button>
          </div>
        </div>
        <div class="mm-lab-display">
          <div id="mm-trap-formula"></div>
          <div class="mm-peano-note" id="mm-trap-note"></div>
          <div class="mm-geo-stage" id="mm-trap-svg-wrap"></div>
        </div>
      </div>
    `;
  }

  if (type === 'power-of-point-lab') {
    const lblPresets = isBg ? 'Случаи:' : 'Cases:';
    return `
      <div class="mm-lab" data-lab="power-of-point-lab">
        ${headerHtml}
        <div class="mm-lab-controls">
          <label class="mm-field">R = <input type="number" id="mm-pop-r" value="5" min="3" max="12" step="1" /></label>
          <label class="mm-field">d = OP = <input type="number" id="mm-pop-d" value="13" min="0" max="16" step="1" /></label>
          <label class="mm-field">φ (°) = <input type="number" id="mm-pop-ang" value="12" min="-70" max="70" step="3" /></label>
          <div class="mm-div-presets" role="group" aria-label="${escapeHtml(lblPresets)}">
            <span class="mm-div-presets-label">${escapeHtml(lblPresets)}</span>
            <button type="button" class="mm-preset-btn" data-pop="5,13,12">${isBg ? 'Външна (5, 13)' : 'Outside (5, 13)'}</button>
            <button type="button" class="mm-preset-btn" data-pop="6,3,35">${isBg ? 'Вътрешна (6, 3)' : 'Inside (6, 3)'}</button>
            <button type="button" class="mm-preset-btn" data-pop="5,10,18">${isBg ? 'Секуща (5, 10)' : 'Secant (5, 10)'}</button>
          </div>
        </div>
        <div class="mm-lab-display">
          <div id="mm-pop-formula"></div>
          <div class="mm-peano-note" id="mm-pop-note"></div>
          <div class="mm-geo-stage" id="mm-pop-svg-wrap"></div>
        </div>
      </div>
    `;
  }

  if (type === 'unit-circle-radians-lab') {
    const lblPresets = isBg ? 'Специални ъгли:' : 'Special angles:';
    return `
      <div class="mm-lab" data-lab="unit-circle-radians-lab">
        ${headerHtml}
        <div class="mm-lab-controls">
          <label class="mm-field">α (°) = <input type="number" id="mm-uc-deg" value="150" min="-360" max="720" step="15" /></label>
          <div class="mm-div-presets" role="group" aria-label="${escapeHtml(lblPresets)}">
            <span class="mm-div-presets-label">${escapeHtml(lblPresets)}</span>
            <button type="button" class="mm-preset-btn" data-uc="30">30° (π/6)</button>
            <button type="button" class="mm-preset-btn" data-uc="150">150° (5π/6)</button>
            <button type="button" class="mm-preset-btn" data-uc="225">225° (5π/4)</button>
            <button type="button" class="mm-preset-btn" data-uc="300">300° (5π/3)</button>
          </div>
        </div>
        <div class="mm-lab-display">
          <div id="mm-uc-formula"></div>
          <div class="mm-peano-note" id="mm-uc-note"></div>
          <div class="mm-geo-stage" id="mm-uc-svg-wrap"></div>
        </div>
      </div>
    `;
  }

  if (type === 'biquadratic-sub-lab') {
    const lblPresets = isBg ? 'Уравнения:' : 'Equations:';
    return `
      <div class="mm-lab" data-lab="biquadratic-sub-lab">
        ${headerHtml}
        <div class="mm-lab-controls">
          <label class="mm-field">a = <input type="number" id="mm-biq-a" value="1" min="-4" max="4" step="1" /></label>
          <label class="mm-field">b = <input type="number" id="mm-biq-b" value="-13" min="-20" max="20" step="1" /></label>
          <label class="mm-field">c = <input type="number" id="mm-biq-c" value="36" min="-20" max="40" step="1" /></label>
          <div class="mm-div-presets" role="group" aria-label="${escapeHtml(lblPresets)}">
            <span class="mm-div-presets-label">${escapeHtml(lblPresets)}</span>
            <button type="button" class="mm-preset-btn" data-biq="1,-13,36">${isBg ? '4 корена' : '4 roots'}</button>
            <button type="button" class="mm-preset-btn" data-biq="1,-3,-4">${isBg ? '2 корена (филтър)' : '2 roots (filter)'}</button>
            <button type="button" class="mm-preset-btn" data-biq="1,-4,0">${isBg ? '3 корена (t=0)' : '3 roots (t=0)'}</button>
            <button type="button" class="mm-preset-btn" data-biq="1,5,4">${isBg ? '0 реални' : '0 real'}</button>
          </div>
        </div>
        <div class="mm-lab-display">
          <div id="mm-biq-formula"></div>
          <div class="mm-peano-note" id="mm-biq-note"></div>
          <div class="mm-geo-stage" id="mm-biq-svg-wrap"></div>
        </div>
      </div>
    `;
  }

  return '';
}

// ============================================================================
// Interactive Lab Binders
// ============================================================================

export function bindCompleteness10InteractiveLab(type, lang, renderMath, renderLabNote = renderMath) {
  const isBg = lang !== 'en';

  if (type === 'integer-signs-lab') {
    const aEl = document.getElementById('mm-isgn-a');
    const bEl = document.getElementById('mm-isgn-b');
    const opEl = document.getElementById('mm-isgn-op');
    const nEl = document.getElementById('mm-isgn-n');
    const formulaEl = document.getElementById('mm-isgn-formula');
    const noteEl = document.getElementById('mm-isgn-note');
    const wrapEl = document.getElementById('mm-isgn-svg-wrap');

    const opLatexMap = { '+': '+', '-': '-', '*': '\\cdot', '/': ':' };

    const update = () => {
      const r = computeIntegerSignOpsLab(aEl?.value, bEl?.value, opEl?.value, nEl?.value);
      if (formulaEl) {
        const resTxt = r.op === '/' && !r.exactDiv ? `\\approx ${fmtNum(r.result, 2)}` : `= ${fmtNum(r.result, 2)}`;
        formulaEl.innerHTML = renderMath(
          `$$${latexSignedParen(r.a)} ${opLatexMap[r.op]} ${latexSignedParen(r.b)} ${resTxt}, \\qquad (${r.baseForPow})^{${r.powerN}} = ${r.parenPow}, \\quad -${Math.abs(r.baseForPow)}^{${r.powerN}} = ${r.unparenPow}$$`
        );
      }
      if (noteEl) {
        let ruleText = '';
        if (r.op === '*' || r.op === '/') {
          ruleText =
            r.signRule === 'zero'
              ? isBg
                ? 'Умножение или деление на $0$ винаги дава $0$.'
                : 'Multiplying or dividing $0$ always yields $0$.'
              : r.signRule === 'same-positive'
                ? isBg
                  ? 'Двете числа са с **еднакви знаци**, затова резултатът е **положителен**.'
                  : 'Both numbers have the **same sign**, so the result is **positive**.'
                : isBg
                  ? 'Двете числа са с **различни знаци**, затова резултатът е **отрицателен**.'
                  : 'The two numbers have **opposite signs**, so the result is **negative**.';
        } else if (r.op === '+') {
          ruleText =
            r.signRule === 'same-add'
              ? isBg
                ? 'Събираме модулите и запазваме общия знак.'
                : 'We add the absolute values and keep the common sign.'
              : isBg
                ? 'Изваждаме по-малкия модул от по-големия и вземаме знака на по-големия по модул.'
                : 'We subtract the smaller absolute value from the larger and keep the sign of the larger magnitude.';
        } else {
          ruleText = isBg
            ? `Изваждането заменяме със събиране с противоположното: $${r.a} - ${latexSignedParen(r.b)} = ${r.a} + ${latexSignedParen(-r.b)} = ${r.result}$.`
            : `We rewrite subtraction as adding the opposite: $${r.a} - ${latexSignedParen(r.b)} = ${r.a} + ${latexSignedParen(-r.b)} = ${r.result}$.`;
        }
        const powText = r.powersDiffer
          ? isBg
            ? ` При четна степен $n=${r.powerN}$ скобите променят знака: $(${r.baseForPow})^{${r.powerN}}=${r.parenPow} \\neq ${r.unparenPow}$.`
            : ` For even exponent $n=${r.powerN}$, parentheses change the sign: $(${r.baseForPow})^{${r.powerN}}=${r.parenPow} \\neq ${r.unparenPow}$.`
          : isBg
            ? ` При нечетна степен $n=${r.powerN}$ и двата записа дават $${r.parenPow}$.`
            : ` For odd exponent $n=${r.powerN}$, both expressions give $${r.parenPow}$.`;
        noteEl.innerHTML = renderLabNote(ruleText + powText);
      }
      if (wrapEl) {
        const minV = Math.min(-12, r.a, r.result, 0);
        const maxV = Math.max(12, r.a, r.result, 0);
        const span = Math.max(1, maxV - minV);
        const toX = (v) => 36 + ((v - minV) / span) * 244;
        const x0 = toX(0);
        const xa = toX(r.a);
        const xr = toX(r.result);
        const midX = (xa + xr) / 2;
        const arcY = 46;
        wrapEl.innerHTML = formatSvgPrimes(`
          <svg class="mm-geo-svg" viewBox="0 0 460 175" role="img" aria-label="Integer sign rules and number line">
            <rect x="18" y="16" width="276" height="142" rx="10" fill="#f7f8fa" stroke="#e3e6ed" />
            <line x1="30" y1="104" x2="284" y2="104" stroke="#4f566b" stroke-width="2" />
            <line x1="${x0.toFixed(1)}" y1="94" x2="${x0.toFixed(1)}" y2="114" stroke="#1c1e2a" stroke-width="2" />
            <text x="${x0.toFixed(1)}" y="130" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#1c1e2a">0</text>
            <path d="M ${xa.toFixed(1)} 98 Q ${midX.toFixed(1)} ${arcY} ${xr.toFixed(1)} 98" fill="none" stroke="#e06d38" stroke-width="2.4" stroke-dasharray="5 3" />
            <circle cx="${xa.toFixed(1)}" cy="104" r="5" fill="#2563eb" />
            <text x="${xa.toFixed(1)}" y="86" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#2563eb">a=${r.a}</text>
            <circle cx="${xr.toFixed(1)}" cy="104" r="5.5" fill="#e06d38" stroke="#ffffff" stroke-width="1.5" />
            <text x="${xr.toFixed(1)}" y="146" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#c45624">${fmtNum(r.result, 2)}</text>

            <rect x="308" y="16" width="136" height="142" rx="10" fill="#1c1e2a" />
            <text x="376" y="42" text-anchor="middle" font-family="Manrope, sans-serif" font-size="11.5" font-weight="700" fill="#a5b4fc">${isBg ? 'Скоби и степен' : 'Parentheses & power'}</text>
            <text x="376" y="76" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12.5" font-weight="700" fill="#86e3d3">(${r.baseForPow})^${r.powerN} = ${r.parenPow}</text>
            <text x="376" y="106" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12.5" font-weight="700" fill="#f3a683">-${Math.abs(r.baseForPow)}^${r.powerN} = ${r.unparenPow}</text>
            <text x="376" y="138" text-anchor="middle" font-family="Manrope, sans-serif" font-size="11" font-weight="700" fill="#ffffff">${
              r.powersDiffer ? (isBg ? 'Различни знаци!' : 'Different signs!') : isBg ? 'Еднакви стойности' : 'Equal values'
            }</text>
          </svg>
        `);
      }
    };

    [aEl, bEl, opEl, nEl].forEach((el) => el?.addEventListener('input', update));
    opEl?.addEventListener('change', update);
    document.querySelectorAll('[data-isgn]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const [a, b, op, n] = (btn.getAttribute('data-isgn') || '-4,-3,*,2').split(',');
        if (aEl) aEl.value = a;
        if (bEl) bEl.value = b;
        if (opEl) opEl.value = op;
        if (nEl) nEl.value = n;
        update();
      });
    });
    update();
  }

  if (type === 'fraction-ops-lab') {
    const n1El = document.getElementById('mm-fops-n1');
    const d1El = document.getElementById('mm-fops-d1');
    const n2El = document.getElementById('mm-fops-n2');
    const d2El = document.getElementById('mm-fops-d2');
    const opEl = document.getElementById('mm-fops-op');
    const formulaEl = document.getElementById('mm-fops-formula');
    const noteEl = document.getElementById('mm-fops-note');
    const wrapEl = document.getElementById('mm-fops-svg-wrap');

    const opSym = { '+': '+', '-': '-', '*': '\\cdot', '/': ':' };

    const update = () => {
      const r = computeFractionOpsLab(n1El?.value, d1El?.value, n2El?.value, d2El?.value, opEl?.value);
      const resLatex = r.resDen === 1 ? `${r.resNum}` : `\\frac{${r.resNum}}{${r.resDen}}`;
      const mixedLatex = r.mixed
        ? ` = ${r.mixed.sign < 0 ? '-' : ''}${r.mixed.whole}\\frac{${r.mixed.rem}}{${r.mixed.den}}`
        : '';
      let midStep = '';
      if (r.op === '+' || r.op === '-') {
        midStep = `= \\frac{${r.adjN1} ${r.op} ${r.adjN2 < 0 ? `(${r.adjN2})` : r.adjN2}}{${r.lcd}} = \\frac{${r.rawNum}}{${r.rawDen}}`;
      } else if (r.op === '*') {
        midStep = `= \\frac{${r.n1} \\cdot ${latexSignedParen(r.n2)}}{${r.d1} \\cdot ${r.d2}} = \\frac{${r.rawNum}}{${r.rawDen}}`;
      } else {
        midStep = `= \\frac{${r.n1}}{${r.d1}} \\cdot \\frac{${r.d2}}{${r.n2}} = \\frac{${r.rawNum}}{${r.rawDen}}`;
      }
      const alreadyReduced = r.rawNum === r.resNum && r.rawDen === r.resDen && r.resDen !== 1;
      const reducedStep = alreadyReduced ? '' : ` = ${resLatex}`;
      if (formulaEl) {
        formulaEl.innerHTML = renderMath(
          `$$\\frac{${r.n1}}{${r.d1}} ${opSym[r.op]} \\frac{${r.n2}}{${r.d2}} ${midStep}${reducedStep}${mixedLatex}$$`
        );
      }
      if (noteEl) {
        const msg =
          r.op === '+' || r.op === '-'
            ? isBg
              ? `Общият знаменател е $\\text{НОК}(${r.d1}, ${r.d2}) = ${r.lcd}$ (разширения $\\times ${r.m1}$ и $\\times ${r.m2}$). Десетична стойност: $\\approx ${fmtNum(r.decimal, 3)}$.`
              : `The least common denominator is $\\operatorname{lcm}(${r.d1}, ${r.d2}) = ${r.lcd}$ (factors $\\times ${r.m1}$ and $\\times ${r.m2}$). Decimal value: $\\approx ${fmtNum(r.decimal, 3)}$.`
            : r.op === '*'
              ? isBg
                ? `Умножаваме числител по числител и знаменател по знаменател, след което съкращаваме до несъкратима дроб ($\\approx ${fmtNum(r.decimal, 3)}$).`
                : `We multiply numerators and denominators, then reduce to lowest terms ($\\approx ${fmtNum(r.decimal, 3)}$).`
              : isBg
                ? `Делението на дроб заменяме с умножение по реципрочната $\\frac{${r.d2}}{${r.n2}}$, след което съкращаваме ($\\approx ${fmtNum(r.decimal, 3)}$).`
                : `We replace division by multiplying with the reciprocal $\\frac{${r.d2}}{${r.n2}}$, then simplify ($\\approx ${fmtNum(r.decimal, 3)}$).`;
        noteEl.innerHTML = renderLabNote(msg);
      }
      if (wrapEl) {
        const barX = 72;
        const barW = 212;
        const f1 = Math.min(2, Math.abs(r.n1 / r.d1));
        const f2 = Math.min(2, Math.abs(r.n2 / r.d2));
        const fr = Math.min(2, Math.abs(r.resNum / r.resDen));
        const scale = barW / 2;
        const resLabel = r.resDen === 1 ? `${r.resNum}` : `${r.resNum}/${r.resDen}`;
        wrapEl.innerHTML = formatSvgPrimes(`
          <svg class="mm-geo-svg" viewBox="0 0 460 175" role="img" aria-label="Fraction bars visualization">
            <rect x="16" y="16" width="282" height="142" rx="10" fill="#f7f8fa" stroke="#e3e6ed" />
            <line x1="${(barX + scale).toFixed(1)}" y1="24" x2="${(barX + scale).toFixed(1)}" y2="144" stroke="#9aa0b2" stroke-width="1.2" stroke-dasharray="4 3" />
            <text x="${(barX + scale).toFixed(1)}" y="154" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10.5" fill="#4f566b">1</text>

            <text x="65" y="48" text-anchor="end" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="#2563eb">${r.n1}/${r.d1}</text>
            <rect x="${barX}" y="34" width="${barW}" height="20" rx="4" fill="#ffffff" stroke="#cbd5e1" />
            <rect x="${barX}" y="34" width="${(f1 * scale).toFixed(1)}" height="20" rx="4" fill="rgba(37,99,235,0.28)" stroke="#2563eb" stroke-width="1.5" />

            <text x="65" y="88" text-anchor="end" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="#0f766e">${r.n2}/${r.d2}</text>
            <rect x="${barX}" y="74" width="${barW}" height="20" rx="4" fill="#ffffff" stroke="#cbd5e1" />
            <rect x="${barX}" y="74" width="${(f2 * scale).toFixed(1)}" height="20" rx="4" fill="rgba(15,118,110,0.28)" stroke="#0f766e" stroke-width="1.5" />

            <text x="65" y="128" text-anchor="end" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="#c45624">${resLabel}</text>
            <rect x="${barX}" y="114" width="${barW}" height="20" rx="4" fill="#ffffff" stroke="#cbd5e1" />
            <rect x="${barX}" y="114" width="${(fr * scale).toFixed(1)}" height="20" rx="4" fill="rgba(224,109,56,0.34)" stroke="#e06d38" stroke-width="1.8" />

            <rect x="310" y="16" width="134" height="142" rx="10" fill="#1c1e2a" />
            <text x="377" y="44" text-anchor="middle" font-family="Manrope, sans-serif" font-size="11.5" font-weight="700" fill="#a5b4fc">${isBg ? 'Съкратен вид' : 'Reduced form'}</text>
            <text x="377" y="84" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="17" font-weight="700" fill="#86e3d3">${resLabel}</text>
            <text x="377" y="114" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" fill="#f3a683">≈ ${fmtNum(r.decimal, 3)}</text>
            <text x="377" y="140" text-anchor="middle" font-family="Manrope, sans-serif" font-size="11" fill="#ffffff">${isBg ? `Общ зн. ${r.lcd}` : `LCD = ${r.lcd}`}</text>
          </svg>
        `);
      }
    };

    [n1El, d1El, n2El, d2El, opEl].forEach((el) => el?.addEventListener('input', update));
    opEl?.addEventListener('change', update);
    document.querySelectorAll('[data-fops]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const [n1, d1, n2, d2, op] = (btn.getAttribute('data-fops') || '2,3,3,4,+').split(',');
        if (n1El) n1El.value = n1;
        if (d1El) d1El.value = d1;
        if (n2El) n2El.value = n2;
        if (d2El) d2El.value = d2;
        if (opEl) opEl.value = op;
        update();
      });
    });
    update();
  }

  if (type === 'trapezoid-quad-lab') {
    const modeEl = document.getElementById('mm-trap-mode');
    const aEl = document.getElementById('mm-trap-a');
    const bEl = document.getElementById('mm-trap-b');
    const hEl = document.getElementById('mm-trap-h');
    const formulaEl = document.getElementById('mm-trap-formula');
    const noteEl = document.getElementById('mm-trap-note');
    const wrapEl = document.getElementById('mm-trap-svg-wrap');

    const update = () => {
      const r = computeTrapezoidSpecialQuadLab(aEl?.value, bEl?.value, hEl?.value, modeEl?.value);
      if (formulaEl) {
        if (r.mode === 'rhombus') {
          formulaEl.innerHTML = renderMath(
            `$$S = \\frac{d_1 \\cdot d_2}{2} = \\frac{${fmtNum(r.d1)} \\cdot ${fmtNum(r.d2)}}{2} = ${fmtNum(r.area)}, \\qquad a = \\sqrt{\\left(\\frac{d_1}{2}\\right)^2 + \\left(\\frac{d_2}{2}\\right)^2} \\approx ${fmtNum(r.legLeft)}$$`
          );
        } else {
          formulaEl.innerHTML = renderMath(
            `$$m = \\frac{${fmtNum(r.a)} + ${fmtNum(r.b)}}{2} = ${fmtNum(r.midsegment)}, \\qquad S = m \\cdot h = ${fmtNum(r.area)}, \\qquad P \\approx ${fmtNum(r.perimeter)}$$`
          );
        }
      }
      if (noteEl) {
        const msg =
          r.mode === 'rhombus'
            ? isBg
              ? `Диагоналите на ромба се разполовяват под прав ъгъл: половинките са $${fmtNum(r.d1 / 2)}$ и $${fmtNum(r.d2 / 2)}$, страната е $a \\approx ${fmtNum(r.legLeft)}$, а височината $h = S/a \\approx ${fmtNum(r.h)}$.`
              : `The rhombus diagonals bisect each other at $90^\\circ$: half-diagonals are $${fmtNum(r.d1 / 2)}$ and $${fmtNum(r.d2 / 2)}$, side $a \\approx ${fmtNum(r.legLeft)}$, and altitude $h = S/a \\approx ${fmtNum(r.h)}$.`
            : r.mode === 'isosceles'
              ? isBg
                ? `Проекцията на всяко бедро е $\\frac{a-b}{2} = ${fmtNum(r.projection)}$, бедрото е $c \\approx ${fmtNum(r.legLeft)}$, а диагоналът е $d \\approx ${fmtNum(r.diagonal)}$.`
                : `Each leg projection is $\\frac{a-b}{2} = ${fmtNum(r.projection)}$, each leg is $c \\approx ${fmtNum(r.legLeft)}$, and the diagonal is $d \\approx ${fmtNum(r.diagonal)}$.`
              : isBg
                ? `Лявото бедро е височината $h = ${fmtNum(r.h)}$, проекцията на наклоненото бедро е $a-b = ${fmtNum(r.projection)}$, а наклоненото бедро е $c \\approx ${fmtNum(r.legRight)}$.`
                : `The left leg equals the height $h = ${fmtNum(r.h)}$, the slanted leg projection is $a-b = ${fmtNum(r.projection)}$, and the slanted leg is $c \\approx ${fmtNum(r.legRight)}$.`;
        noteEl.innerHTML = renderLabNote(msg);
      }
      if (wrapEl) {
        let shapeSvg = '';
        if (r.mode === 'rhombus') {
          const cx = 152;
          const cy = 92;
          const sc = Math.min(100 / Math.max(1, r.d1 / 2), 62 / Math.max(1, r.d2 / 2));
          const rx = (r.d1 / 2) * sc;
          const ry = (r.d2 / 2) * sc;
          shapeSvg = `
            <polygon points="${(cx - rx).toFixed(1)},${cy} ${cx},${(cy - ry).toFixed(1)} ${(cx + rx).toFixed(1)},${cy} ${cx},${(cy + ry).toFixed(1)}" fill="rgba(224,109,56,0.12)" stroke="#1c1e2a" stroke-width="2.2" />
            <line x1="${(cx - rx).toFixed(1)}" y1="${cy}" x2="${(cx + rx).toFixed(1)}" y2="${cy}" stroke="#2563eb" stroke-width="1.8" stroke-dasharray="5 3" />
            <line x1="${cx}" y1="${(cy - ry).toFixed(1)}" x2="${cx}" y2="${(cy + ry).toFixed(1)}" stroke="#0f766e" stroke-width="1.8" stroke-dasharray="5 3" />
            <rect x="${cx}" y="${cy - 9}" width="9" height="9" fill="none" stroke="#e06d38" stroke-width="1.5" />
          `;
        } else {
          const sc = Math.min(200 / Math.max(1, r.a), 104 / Math.max(1, r.h));
          const baseW = r.a * sc;
          const topW = r.b * sc;
          const hh = r.h * sc;
          const xA = 152 - baseW / 2;
          const xB = xA + baseW;
          const yBot = 144;
          const yTop = yBot - hh;
          const xD = r.mode === 'right' ? xA : xA + (baseW - topW) / 2;
          const xC = xD + topW;
          const xM = (xA + xD) / 2;
          const xN = (xB + xC) / 2;
          const yM = (yBot + yTop) / 2;
          shapeSvg = `
            <polygon points="${xA.toFixed(1)},${yBot} ${xB.toFixed(1)},${yBot} ${xC.toFixed(1)},${yTop.toFixed(1)} ${xD.toFixed(1)},${yTop.toFixed(1)}" fill="rgba(37,99,235,0.1)" stroke="#1c1e2a" stroke-width="2.2" />
            <line x1="${xM.toFixed(1)}" y1="${yM.toFixed(1)}" x2="${xN.toFixed(1)}" y2="${yM.toFixed(1)}" stroke="#e06d38" stroke-width="2.2" />
            <line x1="${xC.toFixed(1)}" y1="${yTop.toFixed(1)}" x2="${xC.toFixed(1)}" y2="${yBot}" stroke="#0f766e" stroke-width="1.6" stroke-dasharray="4 3" />
            <text x="${((xA + xB) / 2).toFixed(1)}" y="160" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#1c1e2a">a = ${fmtNum(r.a)}</text>
            <text x="${((xC + xD) / 2).toFixed(1)}" y="${(yTop - 7).toFixed(1)}" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#2563eb">b = ${fmtNum(r.b)}</text>
          `;
        }
        wrapEl.innerHTML = formatSvgPrimes(`
          <svg class="mm-geo-svg" viewBox="0 0 460 180" role="img" aria-label="Trapezoid and rhombus measurements">
            <rect x="20" y="14" width="264" height="152" rx="10" fill="#f7f8fa" stroke="#e3e6ed" />
            ${shapeSvg}
            <rect x="298" y="14" width="146" height="152" rx="10" fill="#1c1e2a" />
            <text x="371" y="42" text-anchor="middle" font-family="Manrope, sans-serif" font-size="11.5" font-weight="700" fill="#a5b4fc">${
              r.mode === 'rhombus'
                ? isBg ? 'Ромб' : 'Rhombus'
                : r.mode === 'isosceles'
                  ? isBg ? 'Равнобедрен' : 'Isosceles'
                  : isBg ? 'Правоъгълен' : 'Right'
            }</text>
            <text x="371" y="76" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="13.5" font-weight="700" fill="#86e3d3">S = ${fmtNum(r.area)}</text>
            <text x="371" y="106" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12.5" font-weight="700" fill="#f3a683">P = ${fmtNum(r.perimeter)}</text>
            <text x="371" y="138" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" fill="#ffffff">${
              r.mode === 'rhombus' ? `a = ${fmtNum(r.legLeft)}` : `m = ${fmtNum(r.midsegment)}`
            }</text>
          </svg>
        `);
      }
    };

    [modeEl, aEl, bEl, hEl].forEach((el) => el?.addEventListener('input', update));
    modeEl?.addEventListener('change', update);
    document.querySelectorAll('[data-trap]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const [m, a, b, h] = (btn.getAttribute('data-trap') || 'isosceles,14,6,3').split(',');
        if (modeEl) modeEl.value = m;
        if (aEl) aEl.value = a;
        if (bEl) bEl.value = b;
        if (hEl) hEl.value = h;
        update();
      });
    });
    update();
  }

  if (type === 'power-of-point-lab') {
    const rEl = document.getElementById('mm-pop-r');
    const dEl = document.getElementById('mm-pop-d');
    const angEl = document.getElementById('mm-pop-ang');
    const formulaEl = document.getElementById('mm-pop-formula');
    const noteEl = document.getElementById('mm-pop-note');
    const wrapEl = document.getElementById('mm-pop-svg-wrap');

    const update = () => {
      const r = computePowerOfPointLab(rEl?.value, dEl?.value, angEl?.value);
      if (formulaEl) {
        if (r.position === 'outside') {
          formulaEl.innerHTML = renderMath(
            `$$\\mathcal{P}(P) = d^2 - R^2 = ${fmtNum(r.d)}^2 - ${fmtNum(r.R)}^2 = ${fmtNum(r.power)}, \\qquad PT = \\sqrt{${fmtNum(r.power)}} \\approx ${fmtNum(r.tangent)}, \\qquad PA \\cdot PB = ${fmtNum(r.seg1)} \\cdot ${fmtNum(r.seg2)} = ${fmtNum(r.product)}$$`
          );
        } else if (r.position === 'inside') {
          formulaEl.innerHTML = renderMath(
            `$$\\mathcal{P}(P) = d^2 - R^2 = ${fmtNum(r.power)} < 0, \\qquad PA \\cdot PB = R^2 - d^2 = ${fmtNum(r.absPower)} = ${fmtNum(r.seg1)} \\cdot ${fmtNum(r.seg2)}$$`
          );
        } else {
          formulaEl.innerHTML = renderMath(
            `$$d = R = ${fmtNum(r.R)} \\implies \\mathcal{P}(P) = d^2 - R^2 = 0$$`
          );
        }
      }
      if (noteEl) {
        const msg =
          r.position === 'outside'
            ? isBg
              ? `Точката $P$ е **външна** ($d > R$). При завъртане на секущата ($\\varphi = ${r.usedAngleDeg}^\\circ$) отсечките $PA$ и $PB$ се променят, но произведението $PA \\cdot PB = PT^2 = ${fmtNum(r.absPower)}$ остава постоянно!`
              : `Point $P$ is **outside** ($d > R$). As the secant rotates ($\\varphi = ${r.usedAngleDeg}^\\circ$), $PA$ and $PB$ vary while $PA \\cdot PB = PT^2 = ${fmtNum(r.absPower)}$ stays invariant!`
            : r.position === 'inside'
              ? isBg
                ? `Точката $P$ е **вътрешна** ($d < R$). За всяка хорда през $P$ произведението $PA \\cdot PB = R^2 - d^2 = ${fmtNum(r.absPower)}$ остава инвариантно.`
                : `Point $P$ is **inside** ($d < R$). For every chord through $P$, the product $PA \\cdot PB = R^2 - d^2 = ${fmtNum(r.absPower)}$ remains invariant.`
              : isBg
                ? `Точката $P$ лежи **върху окръжността**, затова степента ѝ е точно $0$.`
                : `Point $P$ lies **on the circle**, so its power is exactly $0$.`;
        noteEl.innerHTML = renderLabNote(msg);
      }
      if (wrapEl) {
        const cx = 114;
        const cy = 92;
        const maxExtent = Math.max(r.R, r.d) + 1.2;
        const scale = Math.min(54 / Math.max(1, r.R), 156 / Math.max(1, r.d + r.R));
        const rPx = Math.max(24, Math.min(58, r.R * scale));
        const px = cx + r.d * (rPx / r.R);
        const rad = (r.usedAngleDeg * Math.PI) / 180;
        const ux = r.position === 'outside' ? -Math.cos(rad) : Math.cos(rad);
        const uy = Math.sin(rad);
        const pxPerUnit = rPx / r.R;

        let linesSvg = '';
        if (r.position === 'outside') {
          const ax = px + ux * r.seg1 * pxPerUnit;
          const ay = cy + uy * r.seg1 * pxPerUnit;
          const bx = px + ux * r.seg2 * pxPerUnit;
          const by = cy + uy * r.seg2 * pxPerUnit;
          const alpha = Math.acos(Math.min(1, r.R / r.d));
          const tx = cx + rPx * Math.cos(alpha);
          const ty = cy - rPx * Math.sin(alpha);
          linesSvg = `
            <line x1="${px.toFixed(1)}" y1="${cy}" x2="${tx.toFixed(1)}" y2="${ty.toFixed(1)}" stroke="#e06d38" stroke-width="2.2" />
            <line x1="${cx}" y1="${cy}" x2="${tx.toFixed(1)}" y2="${ty.toFixed(1)}" stroke="#9aa0b2" stroke-width="1.3" stroke-dasharray="4 3" />
            <line x1="${px.toFixed(1)}" y1="${cy}" x2="${bx.toFixed(1)}" y2="${by.toFixed(1)}" stroke="#2563eb" stroke-width="2" />
            <circle cx="${tx.toFixed(1)}" cy="${ty.toFixed(1)}" r="4" fill="#e06d38" />
            <circle cx="${ax.toFixed(1)}" cy="${ay.toFixed(1)}" r="3.8" fill="#2563eb" />
            <circle cx="${bx.toFixed(1)}" cy="${by.toFixed(1)}" r="3.8" fill="#2563eb" />
          `;
        } else if (r.position === 'inside') {
          const ax = px - ux * r.seg1 * pxPerUnit;
          const ay = cy - uy * r.seg1 * pxPerUnit;
          const bx = px + ux * r.seg2 * pxPerUnit;
          const by = cy + uy * r.seg2 * pxPerUnit;
          linesSvg = `
            <line x1="${ax.toFixed(1)}" y1="${ay.toFixed(1)}" x2="${bx.toFixed(1)}" y2="${by.toFixed(1)}" stroke="#2563eb" stroke-width="2.2" />
            <circle cx="${ax.toFixed(1)}" cy="${ay.toFixed(1)}" r="3.8" fill="#2563eb" />
            <circle cx="${bx.toFixed(1)}" cy="${by.toFixed(1)}" r="3.8" fill="#2563eb" />
          `;
        }

        const clampedPx = Math.min(280, px);
        wrapEl.innerHTML = formatSvgPrimes(`
          <svg class="mm-geo-svg" viewBox="0 0 460 180" role="img" aria-label="Power of a point diagram">
            <clipPath id="mm-pop-clip"><rect x="18" y="14" width="270" height="152" rx="10" /></clipPath>
            <rect x="18" y="14" width="270" height="152" rx="10" fill="#f7f8fa" stroke="#e3e6ed" />
            <g clip-path="url(#mm-pop-clip)">
              <circle cx="${cx}" cy="${cy}" r="${rPx.toFixed(1)}" fill="rgba(37,99,235,0.06)" stroke="#1c1e2a" stroke-width="2.2" />
              <line x1="${cx}" y1="${cy}" x2="${clampedPx.toFixed(1)}" y2="${cy}" stroke="#cbd5e1" stroke-width="1.3" stroke-dasharray="3 3" />
              ${linesSvg}
              <circle cx="${cx}" cy="${cy}" r="3.5" fill="#1c1e2a" />
              <circle cx="${clampedPx.toFixed(1)}" cy="${cy}" r="5" fill="#c45624" stroke="#ffffff" stroke-width="1.5" />
              <text x="${cx}" y="${cy + 16}" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="#1c1e2a">O</text>
              <text x="${(clampedPx - 2).toFixed(1)}" y="${cy + 18}" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#c45624">P</text>
            </g>
            <rect x="302" y="14" width="142" height="152" rx="10" fill="#1c1e2a" />
            <text x="373" y="42" text-anchor="middle" font-family="Manrope, sans-serif" font-size="11.5" font-weight="700" fill="#a5b4fc">${
              r.position === 'outside'
                ? isBg ? 'Външна точка' : 'Exterior point'
                : r.position === 'inside'
                  ? isBg ? 'Вътрешна точка' : 'Interior point'
                  : isBg ? 'Върху окр.' : 'On circle'
            }</text>
            <text x="373" y="76" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="13.5" font-weight="700" fill="#86e3d3">d²-R² = ${fmtNum(r.power, 1)}</text>
            <text x="373" y="106" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#f3a683">PA·PB = ${fmtNum(r.product, 1)}</text>
            <text x="373" y="138" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" fill="#ffffff">${
              r.position === 'outside' ? `PT = ${fmtNum(r.tangent, 2)}` : `|P| = ${fmtNum(r.absPower, 1)}`
            }</text>
          </svg>
        `);
      }
    };

    [rEl, dEl, angEl].forEach((el) => el?.addEventListener('input', update));
    document.querySelectorAll('[data-pop]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const [rv, dv, av] = (btn.getAttribute('data-pop') || '5,13,12').split(',');
        if (rEl) rEl.value = rv;
        if (dEl) dEl.value = dv;
        if (angEl) angEl.value = av;
        update();
      });
    });
    update();
  }

  if (type === 'unit-circle-radians-lab') {
    const degEl = document.getElementById('mm-uc-deg');
    const formulaEl = document.getElementById('mm-uc-formula');
    const noteEl = document.getElementById('mm-uc-note');
    const wrapEl = document.getElementById('mm-uc-svg-wrap');

    const update = () => {
      const r = computeUnitCircleLab(degEl?.value);
      if (formulaEl) {
        const tanStr = r.tanDefined ? fmtNum(r.tanVal, 3) : '\\text{undef}';
        formulaEl.innerHTML = renderMath(
          `$$${r.deg}^\\circ = ${r.radLatex}\\text{ rad}, \\qquad \\cos ${r.deg}^\\circ = ${fmtNum(r.cosVal, 3)}, \\quad \\sin ${r.deg}^\\circ = ${fmtNum(r.sinVal, 3)}, \\quad \\operatorname{tg} ${r.deg}^\\circ = ${tanStr}$$`
        );
      }
      if (noteEl) {
        const quadText =
          r.quadrant === 'axis'
            ? isBg
              ? `Ъгълът $${r.deg}^\\circ$ лежи върху координатна ос.`
              : `The angle $${r.deg}^\\circ$ lies on a coordinate axis.`
            : isBg
              ? `Квадрант **${r.quadrant}**, остър опорен ъгъл $${r.refDeg}^\\circ$: $${r.reductionLatex}$.`
              : `Quadrant **${r.quadrant}**, reference angle $${r.refDeg}^\\circ$: $${r.reductionLatex}$.`;
        noteEl.innerHTML = renderLabNote(quadText);
      }
      if (wrapEl) {
        const cx = 148;
        const cy = 92;
        const radPx = 62;
        const rad = (r.deg * Math.PI) / 180;
        const px = cx + radPx * Math.cos(rad);
        const py = cy - radPx * Math.sin(rad);
        wrapEl.innerHTML = formatSvgPrimes(`
          <svg class="mm-geo-svg" viewBox="0 0 460 180" role="img" aria-label="Unit circle radians and coordinates">
            <rect x="20" y="14" width="256" height="152" rx="10" fill="#f7f8fa" stroke="#e3e6ed" />
            <line x1="66" y1="${cy}" x2="230" y2="${cy}" stroke="#9aa0b2" stroke-width="1.2" />
            <line x1="${cx}" y1="22" x2="${cx}" y2="162" stroke="#9aa0b2" stroke-width="1.2" />
            <circle cx="${cx}" cy="${cy}" r="${radPx}" fill="none" stroke="#1c1e2a" stroke-width="2.1" />
            <line x1="${cx}" y1="${cy}" x2="${px.toFixed(1)}" y2="${cy}" stroke="#2563eb" stroke-width="2.4" />
            <line x1="${px.toFixed(1)}" y1="${cy}" x2="${px.toFixed(1)}" y2="${py.toFixed(1)}" stroke="#e06d38" stroke-width="2.4" />
            <line x1="${cx}" y1="${cy}" x2="${px.toFixed(1)}" y2="${py.toFixed(1)}" stroke="#1c1e2a" stroke-width="2.2" />
            <circle cx="${px.toFixed(1)}" cy="${py.toFixed(1)}" r="5.5" fill="#e06d38" stroke="#ffffff" stroke-width="1.6" />
            <text x="234" y="${cy + 4}" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="#2563eb">cos</text>
            <text x="${cx + 8}" y="30" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="#e06d38">sin</text>

            <rect x="292" y="14" width="152" height="152" rx="10" fill="#1c1e2a" />
            <text x="368" y="42" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="13.5" font-weight="700" fill="#86e3d3">${r.deg}° = ${r.radText}</text>
            <text x="368" y="76" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12.5" font-weight="700" fill="#93c5fd">cos = ${fmtNum(r.cosVal, 3)}</text>
            <text x="368" y="106" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12.5" font-weight="700" fill="#f3a683">sin = ${fmtNum(r.sinVal, 3)}</text>
            <text x="368" y="138" text-anchor="middle" font-family="Manrope, sans-serif" font-size="11.5" font-weight="700" fill="#ffffff">${
              r.quadrant === 'axis'
                ? isBg ? 'Върху ос' : 'On axis'
                : isBg ? `Квадрант ${r.quadrant}` : `Quadrant ${r.quadrant}`
            }</text>
          </svg>
        `);
      }
    };

    degEl?.addEventListener('input', update);
    document.querySelectorAll('[data-uc]').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (degEl) degEl.value = btn.getAttribute('data-uc') || '150';
        update();
      });
    });
    update();
  }

  if (type === 'biquadratic-sub-lab') {
    const aEl = document.getElementById('mm-biq-a');
    const bEl = document.getElementById('mm-biq-b');
    const cEl = document.getElementById('mm-biq-c');
    const formulaEl = document.getElementById('mm-biq-formula');
    const noteEl = document.getElementById('mm-biq-note');
    const wrapEl = document.getElementById('mm-biq-svg-wrap');

    const update = () => {
      const r = computeBiquadraticEqLab(aEl?.value, bEl?.value, cEl?.value);
      const eqX = `${fmtSignedTerm(r.a, 'x^4', true)}${fmtSignedTerm(r.b, 'x^2')}${fmtSignedTerm(r.c, '')} = 0`;
      const eqT = `${fmtSignedTerm(r.a, 't^2', true)}${fmtSignedTerm(r.b, 't')}${fmtSignedTerm(r.c, '')} = 0`;
      if (formulaEl) {
        const rootsTex =
          r.xRoots.length > 0
            ? `x \\in \\{${r.xRoots.map((v) => fmtNum(v, 2)).join(', ')}\\}`
            : `x \\in \\varnothing`;
        formulaEl.innerHTML = renderMath(
          `$$${eqX} \\xrightarrow{t = x^2 \\ge 0} ${eqT}, \\qquad D_t = ${r.D}, \\qquad ${rootsTex}$$`
        );
      }
      if (noteEl) {
        let msg = '';
        if (r.D < 0) {
          msg = isBg
            ? `Дискриминантата $D_t = ${r.D} < 0$, затова помощното уравнение няма реални корени за $t$ и биквадратното уравнение има **$0$ реални корена**.`
            : `The discriminant $D_t = ${r.D} < 0$, so the auxiliary equation has no real $t$-roots and the biquadratic has **$0$ real roots**.`;
        } else {
          const validStr = r.validT.map((v) => `$t = ${fmtNum(v, 2)}$`).join(', ');
          const rejStr = r.rejectedT.map((v) => `$t = ${fmtNum(v, 2)} < 0$`).join(', ');
          msg = isBg
            ? `Корените за $t$ дават **${r.realCount}** реални корена за $x$. ${r.validT.length ? `Допустими ($t \\ge 0$): ${validStr}. ` : ''}${r.rejectedT.length ? `Отпадат като отрицателни: ${rejStr}.` : ''}`
            : `The $t$-roots yield **${r.realCount}** real $x$-roots. ${r.validT.length ? `Accepted ($t \\ge 0$): ${validStr}. ` : ''}${r.rejectedT.length ? `Filtered out as negative: ${rejStr}.` : ''}`;
        }
        noteEl.innerHTML = renderLabNote(msg);
      }
      if (wrapEl) {
        const maxRoot = Math.max(3, ...r.xRoots.map((v) => Math.abs(v))) + 0.8;
        const xSpan = Math.min(5.2, maxRoot);
        const toX = (x) => 150 + (x / xSpan) * 106;
        const samples = [];
        let maxAbsY = 10;
        for (let i = -40; i <= 40; i++) {
          const x = (i / 40) * xSpan;
          const y = r.a * x ** 4 + r.b * x ** 2 + r.c;
          if (Math.abs(x) <= xSpan * 0.85) maxAbsY = Math.max(maxAbsY, Math.min(80, Math.abs(y)));
          samples.push({ x, y });
        }
        const yScale = 52 / Math.max(8, maxAbsY);
        const toY = (y) => 96 - y * yScale;
        const polyPts = samples
          .filter((p) => Math.abs(p.y * yScale) <= 220)
          .map((p) => `${toX(p.x).toFixed(1)},${toY(p.y).toFixed(1)}`)
          .join(' ');
        const rootDots = r.xRoots
          .map(
            (xr) =>
              `<circle cx="${toX(xr).toFixed(1)}" cy="96" r="4.8" fill="#e06d38" stroke="#ffffff" stroke-width="1.5" />`
          )
          .join('');
        wrapEl.innerHTML = formatSvgPrimes(`
          <svg class="mm-geo-svg" viewBox="0 0 460 180" role="img" aria-label="Biquadratic quartic graph">
            <clipPath id="mm-biq-clip"><rect x="24" y="14" width="252" height="152" rx="10" /></clipPath>
            <rect x="24" y="14" width="252" height="152" rx="10" fill="#f7f8fa" stroke="#e3e6ed" />
            <g clip-path="url(#mm-biq-clip)">
              <line x1="24" y1="96" x2="276" y2="96" stroke="#9aa0b2" stroke-width="1.2" />
              <line x1="150" y1="14" x2="150" y2="166" stroke="#9aa0b2" stroke-width="1.2" />
              <polyline points="${polyPts}" fill="none" stroke="#1c1e2a" stroke-width="2.3" />
              ${rootDots}
            </g>
            <rect x="292" y="14" width="152" height="152" rx="10" fill="#1c1e2a" />
            <text x="368" y="42" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="13" font-weight="700" fill="#86e3d3">D<tspan dy="3" font-size="9.5">t</tspan><tspan dy="-3"> = ${r.D}</tspan></text>
            <text x="368" y="72" text-anchor="middle" font-family="Manrope, sans-serif" font-size="12" font-weight="700" fill="#f3a683">${
              isBg ? `${r.realCount} реални корена` : `${r.realCount} real roots`
            }</text>
            <text x="368" y="104" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" fill="#ffffff">${
              r.xRoots.length ? r.xRoots.map((v) => fmtNum(v, 2)).join(', ') : '∅'
            }</text>
            <text x="368" y="138" text-anchor="middle" font-family="Manrope, sans-serif" font-size="11" fill="#a5b4fc">${
              isBg ? 'Филтър: t = x² ≥ 0' : 'Filter: t = x² ≥ 0'
            }</text>
          </svg>
        `);
      }
    };

    [aEl, bEl, cEl].forEach((el) => el?.addEventListener('input', update));
    document.querySelectorAll('[data-biq]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const [a, b, c] = (btn.getAttribute('data-biq') || '1,-13,36').split(',');
        if (aEl) aEl.value = a;
        if (bEl) bEl.value = b;
        if (cEl) cEl.value = c;
        update();
      });
    });
    update();
  }
}
