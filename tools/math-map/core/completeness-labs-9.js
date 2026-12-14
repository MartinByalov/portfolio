// Pure math helpers and interactive labs for Foundational Math Batch 9 (6 lessons: 145–150):
// 1. isosceles-triangle-lab (isosceles-triangle-and-triangle-inequality)
// 2. inscribed-circles-lab (inscribed-and-circumscribed-circles)
// 3. algebraic-expressions-lab (algebraic-expressions-and-monomials)
// 4. linear-inequalities-lab (linear-inequalities-and-intervals)
// 5. vieta-factoring-lab (vietas-formulas-and-quadratic-factoring)
// 6. quadratic-systems-lab (nonlinear-and-quadratic-systems)
import { formatSvgPrimes } from './format-math.js';

function fmtNum(v, maxDec = 2) {
  if (!Number.isFinite(v)) return '—';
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

// ============================================================================
// 1. Triangle Inequality & Isosceles Lab (isosceles-triangle-lab)
// ============================================================================

export function computeTriangleInequalityLab(aIn, bIn, cIn) {
  const clamp = (v, def) => {
    const n = Number(v);
    return Number.isFinite(n) ? Math.max(1, Math.min(20, Math.round(n * 2) / 2)) : def;
  };
  const a = clamp(aIn, 7);
  const b = clamp(bIn, 7);
  const c = clamp(cIn, 6);

  const valid = a + b > c && a + c > b && b + c > a;
  const perimeter = Number((a + b + c).toFixed(2));
  const minThird = Number(Math.abs(a - b).toFixed(2));
  const maxThird = Number((a + b).toFixed(2));

  let kind = 'invalid';
  let angles = null;
  let area = 0;

  if (valid) {
    if (a === b && b === c) kind = 'equilateral';
    else if (a === b || b === c || a === c) kind = 'isosceles';
    else kind = 'scalene';

    const clampCos = (v) => Math.max(-1, Math.min(1, v));
    const A = (Math.acos(clampCos((b * b + c * c - a * a) / (2 * b * c))) * 180) / Math.PI;
    const B = (Math.acos(clampCos((a * a + c * c - b * b) / (2 * a * c))) * 180) / Math.PI;
    const C = 180 - A - B;
    angles = {
      A: Number(A.toFixed(1)),
      B: Number(B.toFixed(1)),
      C: Number(C.toFixed(1)),
    };
    const p = (a + b + c) / 2;
    area = Number(Math.sqrt(Math.max(0, p * (p - a) * (p - b) * (p - c))).toFixed(2));
  }

  return { a, b, c, valid, kind, perimeter, minThird, maxThird, angles, area };
}

// ============================================================================
// 2. Inscribed & Circumscribed Circles Lab (inscribed-circles-lab)
// ============================================================================

export function computeInscribedCircumscribedLab(aIn, bIn, cIn) {
  const clamp = (v, def) => {
    const n = Number(v);
    return Number.isFinite(n) ? Math.max(2, Math.min(20, Math.round(n))) : def;
  };
  const a = clamp(aIn, 6);
  const b = clamp(bIn, 8);
  const c = clamp(cIn, 10);

  const valid = a + b > c && a + c > b && b + c > a;
  if (!valid) {
    return { a, b, c, valid: false, p: 0, area: 0, r: 0, R: 0, tangents: [0, 0, 0] };
  }

  const p = (a + b + c) / 2;
  const area = Math.sqrt(Math.max(0, p * (p - a) * (p - b) * (p - c)));
  const r = area / p;
  const R = (a * b * c) / (4 * area);
  const ratioRr = R / r;
  return {
    a,
    b,
    c,
    valid: true,
    p: Number(p.toFixed(2)),
    area: Number(area.toFixed(2)),
    r: Number(r.toFixed(3)),
    R: Number(R.toFixed(3)),
    ratioRr: Number(ratioRr.toFixed(2)),
    tangents: [Number((p - a).toFixed(2)), Number((p - b).toFixed(2)), Number((p - c).toFixed(2))],
  };
}

// ============================================================================
// 3. Algebraic Expressions & Expanding Lab (algebraic-expressions-lab)
// ============================================================================

export function computeMonomialExpressionLab(aIn, bIn, cIn, dIn, x0In) {
  const clamp = (v, min, max, def) => {
    const n = Number(v);
    return Number.isFinite(n) ? Math.max(min, Math.min(max, Math.round(n))) : def;
  };
  const a = clamp(aIn, -5, 5, 2) || 1;
  const b = clamp(bIn, -8, 8, -3);
  const c = clamp(cIn, -5, 5, 1) || 1;
  const d = clamp(dIn, -8, 8, 4);
  const x0 = clamp(x0In, -5, 5, 3);

  const t1 = a * c; // x^2 coeff
  const t2 = a * d; // x term 1
  const t3 = b * c; // x term 2
  const t4 = b * d; // constant
  const lin = t2 + t3;

  const factoredVal = (a * x0 + b) * (c * x0 + d);
  const expandedVal = t1 * x0 * x0 + lin * x0 + t4;

  return { a, b, c, d, x0, t1, t2, t3, t4, lin, factoredVal, expandedVal };
}

// ============================================================================
// 4. Linear Inequalities & Intervals Lab (linear-inequalities-lab)
// ============================================================================

export function computeLinearInequalityIntervalLab(aIn, bIn, cIn, opIn) {
  const clamp = (v, min, max, def) => {
    const n = Number(v);
    return Number.isFinite(n) ? Math.max(min, Math.min(max, Math.round(n))) : def;
  };
  const validOps = ['<', '<=', '>', '>='];
  const op = validOps.includes(opIn) ? opIn : '>=';
  let a = clamp(aIn, -8, 8, -3);
  if (a === 0) a = 1;
  const b = clamp(bIn, -20, 20, 5);
  const c = clamp(cIn, -20, 20, 14);

  const rhs = c - b;
  const boundary = Number((rhs / a).toFixed(3));
  const flipped = a < 0;

  const flipMap = { '<': '>', '<=': '>=', '>': '<', '>=': '<=' };
  const solvedOp = flipped ? flipMap[op] : op;
  const inclusive = solvedOp === '<=' || solvedOp === '>=';
  const direction = solvedOp === '>' || solvedOp === '>=' ? 'right' : 'left';

  const bStr = fmtNum(boundary, 2);
  const intervalText =
    direction === 'right'
      ? `${inclusive ? '[' : '('}${bStr}, +∞)`
      : `(-∞, ${bStr}${inclusive ? ']' : ')'}`;
  const intervalLatex =
    direction === 'right'
      ? `${inclusive ? '[' : '('}${bStr}, +\\infty)`
      : `(-\\infty, ${bStr}${inclusive ? ']' : ')'}`;

  return { a, b, c, op, rhs, boundary, flipped, solvedOp, inclusive, direction, intervalText, intervalLatex };
}

// ============================================================================
// 5. Vieta's Formulas & Quadratic Factoring Lab (vieta-factoring-lab)
// ============================================================================

export function computeVietaQuadraticLab(aIn, x1In, x2In) {
  const clamp = (v, min, max, def) => {
    const n = Number(v);
    return Number.isFinite(n) ? Math.max(min, Math.min(max, Math.round(n * 2) / 2)) : def;
  };
  let a = clamp(aIn, -3, 3, 1);
  if (a === 0) a = 1;
  const x1 = clamp(x1In, -6, 6, -2);
  const x2 = clamp(x2In, -6, 6, 5);

  const sum = Number((x1 + x2).toFixed(3));
  const product = Number((x1 * x2).toFixed(3));
  const b = Number((-a * sum).toFixed(3));
  const c = Number((a * product).toFixed(3));
  const sumSquares = Number((sum * sum - 2 * product).toFixed(3));
  const diffAbs = Number(Math.abs(x1 - x2).toFixed(3));
  const recipSum = product !== 0 ? Number((sum / product).toFixed(3)) : null;

  return { a, b, c, x1, x2, sum, product, sumSquares, diffAbs, recipSum };
}

// ============================================================================
// 6. Nonlinear & Quadratic Systems Lab (quadratic-systems-lab)
// ============================================================================

export function computeQuadraticSystemLab(kIn, nIn) {
  const clamp = (v, min, max, def) => {
    const n = Number(v);
    return Number.isFinite(n) ? Math.max(min, Math.min(max, Math.round(n * 2) / 2)) : def;
  };
  const k = clamp(kIn, -4, 4, 1);
  const n = clamp(nIn, -4, 6, 2);
  // System: y = x^2 and y = kx + n => x^2 - kx - n = 0 => D = k^2 + 4n
  const D = Number((k * k + 4 * n).toFixed(3));
  const points = [];
  let status = 'none';

  if (D > 1e-6) {
    status = 'two';
    const sq = Math.sqrt(D);
    const x1 = (k - sq) / 2;
    const x2 = (k + sq) / 2;
    points.push({ x: Number(x1.toFixed(2)), y: Number((x1 * x1).toFixed(2)) });
    points.push({ x: Number(x2.toFixed(2)), y: Number((x2 * x2).toFixed(2)) });
  } else if (Math.abs(D) <= 1e-6) {
    status = 'tangent';
    const x0 = k / 2;
    points.push({ x: Number(x0.toFixed(2)), y: Number((x0 * x0).toFixed(2)) });
  }

  return { k, n, D, status, points };
}

// ============================================================================
// Markup Renderer
// ============================================================================

export function renderCompleteness9InteractiveMarkup(type, headerHtml, lang, ui, escapeHtml) {
  const isBg = lang !== 'en';

  if (type === 'isosceles-triangle-lab') {
    const lblPresets = isBg ? 'Триъгълници:' : 'Triangles:';
    return `
      <div class="mm-lab" data-lab="isosceles-triangle-lab">
        ${headerHtml}
        <div class="mm-lab-controls">
          <label class="mm-field">a = <input type="number" id="mm-iso-a" value="7" min="1" max="20" step="1" /></label>
          <label class="mm-field">b = <input type="number" id="mm-iso-b" value="7" min="1" max="20" step="1" /></label>
          <label class="mm-field">c = <input type="number" id="mm-iso-c" value="6" min="1" max="20" step="1" /></label>
          <div class="mm-div-presets" role="group" aria-label="${escapeHtml(lblPresets)}">
            <span class="mm-div-presets-label">${escapeHtml(lblPresets)}</span>
            <button type="button" class="mm-preset-btn" data-iso="7,7,6">${isBg ? 'Равнобедрен 7-7-6' : 'Isosceles 7-7-6'}</button>
            <button type="button" class="mm-preset-btn" data-iso="8,8,8">${isBg ? 'Равностранен 8-8-8' : 'Equilateral 8-8-8'}</button>
            <button type="button" class="mm-preset-btn" data-iso="4,4,9">${isBg ? 'Невъзможен 4-4-9' : 'Invalid 4-4-9'}</button>
          </div>
        </div>
        <div class="mm-lab-display">
          <div id="mm-iso-formula"></div>
          <div class="mm-peano-note" id="mm-iso-note"></div>
          <div class="mm-geo-stage" id="mm-iso-svg-wrap"></div>
        </div>
      </div>
    `;
  }

  if (type === 'inscribed-circles-lab') {
    const lblPresets = isBg ? 'Примери:' : 'Presets:';
    return `
      <div class="mm-lab" data-lab="inscribed-circles-lab">
        ${headerHtml}
        <div class="mm-lab-controls">
          <label class="mm-field">a = <input type="number" id="mm-inc-a" value="6" min="2" max="20" step="1" /></label>
          <label class="mm-field">b = <input type="number" id="mm-inc-b" value="8" min="2" max="20" step="1" /></label>
          <label class="mm-field">c = <input type="number" id="mm-inc-c" value="10" min="2" max="20" step="1" /></label>
          <div class="mm-div-presets" role="group" aria-label="${escapeHtml(lblPresets)}">
            <span class="mm-div-presets-label">${escapeHtml(lblPresets)}</span>
            <button type="button" class="mm-preset-btn" data-inc="6,8,10">6-8-10 (r=2, R=5)</button>
            <button type="button" class="mm-preset-btn" data-inc="9,9,9">${isBg ? 'Равностр. 9-9-9 (R=2r)' : 'Equilat. 9-9-9 (R=2r)'}</button>
            <button type="button" class="mm-preset-btn" data-inc="13,14,15">13-14-15 (r=4)</button>
          </div>
        </div>
        <div class="mm-lab-display">
          <div id="mm-inc-formula"></div>
          <div class="mm-peano-note" id="mm-inc-note"></div>
          <div class="mm-geo-stage" id="mm-inc-svg-wrap"></div>
        </div>
      </div>
    `;
  }

  if (type === 'algebraic-expressions-lab') {
    const lblPresets = isBg ? 'Примери:' : 'Examples:';
    return `
      <div class="mm-lab" data-lab="algebraic-expressions-lab">
        ${headerHtml}
        <div class="mm-lab-controls">
          <label class="mm-field">a = <input type="number" id="mm-exp-a" value="2" min="-5" max="5" step="1" /></label>
          <label class="mm-field">b = <input type="number" id="mm-exp-b" value="-3" min="-8" max="8" step="1" /></label>
          <label class="mm-field">c = <input type="number" id="mm-exp-c" value="1" min="-5" max="5" step="1" /></label>
          <label class="mm-field">d = <input type="number" id="mm-exp-d" value="4" min="-8" max="8" step="1" /></label>
          <label class="mm-field">x₀ = <input type="number" id="mm-exp-x0" value="3" min="-5" max="5" step="1" /></label>
          <div class="mm-div-presets" role="group" aria-label="${escapeHtml(lblPresets)}">
            <span class="mm-div-presets-label">${escapeHtml(lblPresets)}</span>
            <button type="button" class="mm-preset-btn" data-exp="2,-3,1,4,3">(2x−3)(x+4)</button>
            <button type="button" class="mm-preset-btn" data-exp="1,5,1,-5,2">(x+5)(x−5)</button>
            <button type="button" class="mm-preset-btn" data-exp="3,-2,2,-1,4">(3x−2)(2x−1)</button>
          </div>
        </div>
        <div class="mm-lab-display">
          <div id="mm-exp-formula"></div>
          <div class="mm-peano-note" id="mm-exp-note"></div>
          <div class="mm-geo-stage" id="mm-exp-svg-wrap"></div>
        </div>
      </div>
    `;
  }

  if (type === 'linear-inequalities-lab') {
    const lblPresets = isBg ? 'Неравенства:' : 'Inequalities:';
    return `
      <div class="mm-lab" data-lab="linear-inequalities-lab">
        ${headerHtml}
        <div class="mm-lab-controls">
          <label class="mm-field">a = <input type="number" id="mm-linq-a" value="-3" min="-8" max="8" step="1" /></label>
          <label class="mm-field">b = <input type="number" id="mm-linq-b" value="5" min="-12" max="12" step="1" /></label>
          <label class="mm-field">${isBg ? 'Знак' : 'Sign'}
            <select id="mm-linq-op">
              <option value=">=" selected>≥</option>
              <option value=">">&gt;</option>
              <option value="<=">≤</option>
              <option value="<">&lt;</option>
            </select>
          </label>
          <label class="mm-field">c = <input type="number" id="mm-linq-c" value="14" min="-20" max="20" step="1" /></label>
          <div class="mm-div-presets" role="group" aria-label="${escapeHtml(lblPresets)}">
            <span class="mm-div-presets-label">${escapeHtml(lblPresets)}</span>
            <button type="button" class="mm-preset-btn" data-linq="-3,5,>=,14">−3x + 5 ≥ 14</button>
            <button type="button" class="mm-preset-btn" data-linq="2,-4,>,2">2x − 4 &gt; 2</button>
            <button type="button" class="mm-preset-btn" data-linq="-2,-6,<,4">−2x − 6 &lt; 4</button>
          </div>
        </div>
        <div class="mm-lab-display">
          <div id="mm-linq-formula"></div>
          <div class="mm-peano-note" id="mm-linq-note"></div>
          <div class="mm-geo-stage" id="mm-linq-svg-wrap"></div>
        </div>
      </div>
    `;
  }

  if (type === 'vieta-factoring-lab') {
    const lblPresets = isBg ? 'Корени:' : 'Roots:';
    return `
      <div class="mm-lab" data-lab="vieta-factoring-lab">
        ${headerHtml}
        <div class="mm-lab-controls">
          <label class="mm-field">a = <input type="number" id="mm-viet-a" value="1" min="-3" max="3" step="1" /></label>
          <label class="mm-field">x₁ = <input type="number" id="mm-viet-x1" value="-2" min="-6" max="6" step="0.5" /></label>
          <label class="mm-field">x₂ = <input type="number" id="mm-viet-x2" value="5" min="-6" max="6" step="0.5" /></label>
          <div class="mm-div-presets" role="group" aria-label="${escapeHtml(lblPresets)}">
            <span class="mm-div-presets-label">${escapeHtml(lblPresets)}</span>
            <button type="button" class="mm-preset-btn" data-viet="1,-2,5">x₁=−2, x₂=5</button>
            <button type="button" class="mm-preset-btn" data-viet="2,-0.5,3">a=2, x₁=−0.5, x₂=3</button>
            <button type="button" class="mm-preset-btn" data-viet="1,3,4">x₁=3, x₂=4</button>
          </div>
        </div>
        <div class="mm-lab-display">
          <div id="mm-viet-formula"></div>
          <div class="mm-peano-note" id="mm-viet-note"></div>
          <div class="mm-geo-stage" id="mm-viet-svg-wrap"></div>
        </div>
      </div>
    `;
  }

  if (type === 'quadratic-systems-lab') {
    const lblPresets = isBg ? 'Случаи:' : 'Cases:';
    return `
      <div class="mm-lab" data-lab="quadratic-systems-lab">
        ${headerHtml}
        <div class="mm-lab-controls">
          <label class="mm-field">k = <input type="number" id="mm-qsys-k" value="1" min="-4" max="4" step="0.5" /></label>
          <label class="mm-field">n = <input type="number" id="mm-qsys-n" value="2" min="-4" max="6" step="0.5" /></label>
          <div class="mm-div-presets" role="group" aria-label="${escapeHtml(lblPresets)}">
            <span class="mm-div-presets-label">${escapeHtml(lblPresets)}</span>
            <button type="button" class="mm-preset-btn" data-qsys="1,2">${isBg ? '2 точки (k=1, n=2)' : '2 points (k=1, n=2)'}</button>
            <button type="button" class="mm-preset-btn" data-qsys="2,-1">${isBg ? 'Допиране (k=2, n=−1)' : 'Tangent (k=2, n=−1)'}</button>
            <button type="button" class="mm-preset-btn" data-qsys="1,-2">${isBg ? '0 точки (k=1, n=−2)' : '0 points (k=1, n=−2)'}</button>
          </div>
        </div>
        <div class="mm-lab-display">
          <div id="mm-qsys-formula"></div>
          <div class="mm-peano-note" id="mm-qsys-note"></div>
          <div class="mm-geo-stage" id="mm-qsys-svg-wrap"></div>
        </div>
      </div>
    `;
  }

  return '';
}

// ============================================================================
// Interactive Binders
// ============================================================================

export function bindCompleteness9InteractiveLab(type, lang, renderMath, renderLabNote = renderMath) {
  const isBg = lang !== 'en';

  if (type === 'isosceles-triangle-lab') {
    const aEl = document.getElementById('mm-iso-a');
    const bEl = document.getElementById('mm-iso-b');
    const cEl = document.getElementById('mm-iso-c');
    const formulaEl = document.getElementById('mm-iso-formula');
    const noteEl = document.getElementById('mm-iso-note');
    const wrapEl = document.getElementById('mm-iso-svg-wrap');

    const update = () => {
      const r = computeTriangleInequalityLab(aEl?.value, bEl?.value, cEl?.value);
      if (formulaEl) {
        formulaEl.innerHTML = renderMath(
          r.valid
            ? `$$${r.minThird} < c = ${r.c} < ${r.maxThird}, \\qquad \\angle A = ${r.angles.A}^\\circ,\\; \\angle B = ${r.angles.B}^\\circ,\\; \\angle C = ${r.angles.C}^\\circ$$`
            : `$$a + b = ${fmtNum(r.a + r.b)}, \\quad a + c = ${fmtNum(r.a + r.c)}, \\quad b + c = ${fmtNum(r.b + r.c)} \\implies \\text{${isBg ? 'Невъзможен триъгълник' : 'No triangle exists'}}$$`
        );
      }
      if (noteEl) {
        if (!r.valid) {
          noteEl.innerHTML = renderLabNote(
            isBg
              ? `Неравенството на триъгълника е нарушено: двете по-къси страни не достигат третата! За $a = ${r.a}$ и $b = ${r.b}$ страната $c$ трябва да удовлетворява $${r.minThird} < c < ${r.maxThird}$.`
              : `Triangle inequality fails: the two shorter sides cannot bridge the third! For $a = ${r.a}$ and $b = ${r.b}$, we need $${r.minThird} < c < ${r.maxThird}$.`
          );
        } else {
          const kindLabel =
            r.kind === 'equilateral'
              ? isBg ? '**равностранен** (всички ъгли по $60^\\circ$)' : '**equilateral** (all angles $60^\\circ$)'
              : r.kind === 'isosceles'
                ? isBg ? '**равнобедрен** (равни ъгли срещу равните бедра)' : '**isosceles** (equal angles opposite equal legs)'
                : isBg ? '**разностранен** (най-голямата страна лежи срещу най-големия ъгъл)' : '**scalene** (longest side faces largest angle)';
          noteEl.innerHTML = renderLabNote(
            isBg
              ? `Триъгълникът е ${kindLabel}. Периметърът е $P = ${r.perimeter}$, а лицето е $S = ${r.area}$.`
              : `This triangle is ${kindLabel}. Perimeter $P = ${r.perimeter}$ and area $S = ${r.area}$.`
          );
        }
      }
      if (wrapEl) {
        if (!r.valid) {
          const longest = Math.max(r.a, r.b, r.c);
          const others = [r.a, r.b, r.c].sort((x, y) => x - y);
          const scale = 280 / longest;
          const x1 = 90 + others[0] * scale;
          const x2 = 370 - others[1] * scale;
          wrapEl.innerHTML = formatSvgPrimes(`
            <svg class="mm-geo-svg" viewBox="0 0 460 156" role="img" aria-label="Broken triangle inequality">
              <line x1="90" y1="108" x2="370" y2="108" stroke="#1c1e2a" stroke-width="3.2" />
              <line x1="90" y1="108" x2="${x1.toFixed(1)}" y2="74" stroke="#e06d38" stroke-width="3" />
              <line x1="370" y1="108" x2="${x2.toFixed(1)}" y2="74" stroke="#2563eb" stroke-width="3" />
              <circle cx="${x1.toFixed(1)}" cy="74" r="4.5" fill="#e06d38" />
              <circle cx="${x2.toFixed(1)}" cy="74" r="4.5" fill="#2563eb" />
              <text x="230" y="132" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#1c1e2a">${longest}</text>
              <text x="230" y="42" text-anchor="middle" font-family="Manrope, sans-serif" font-size="12.5" font-weight="800" fill="#c45624">${isBg ? `Не се срещат: ${others[0]} + ${others[1]} ≤ ${longest}` : `Cannot meet: ${others[0]} + ${others[1]} ≤ ${longest}`}</text>
            </svg>
          `);
        } else {
          // Place base c horizontally, compute vertex C by law of cosines
          const baseW = 190;
          const scale = baseW / r.c;
          const ax = 66;
          const ay = 156;
          const bx = ax + baseW;
          const by = ay;
          const cosA = (r.b * r.b + r.c * r.c - r.a * r.a) / (2 * r.b * r.c);
          const sinA = Math.sqrt(Math.max(0, 1 - cosA * cosA));
          const rawCx = ax + r.b * scale * cosA;
          const rawCy = ay - r.b * scale * sinA;
          // Fit vertically if tall
          const maxH = 122;
          const hScale = ay - rawCy > maxH ? maxH / (ay - rawCy) : 1;
          const cx = ax + (rawCx - ax) * hScale;
          const cy = ay - (ay - rawCy) * hScale;
          const bx2 = ax + baseW * hScale;
          wrapEl.innerHTML = formatSvgPrimes(`
            <svg class="mm-geo-svg" viewBox="0 0 460 184" role="img" aria-label="Triangle diagram">
              <polygon points="${ax},${ay} ${bx2.toFixed(1)},${by} ${cx.toFixed(1)},${cy.toFixed(1)}" fill="#fef3ec" stroke="#e06d38" stroke-width="2.4" stroke-linejoin="round" />
              <text x="${((ax + bx2) / 2).toFixed(1)}" y="174" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#1c1e2a">c = ${r.c}</text>
              <text x="${((ax + cx) / 2 - 14).toFixed(1)}" y="${((ay + cy) / 2).toFixed(1)}" text-anchor="end" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#2563eb">b = ${r.b}</text>
              <text x="${((bx2 + cx) / 2 + 12).toFixed(1)}" y="${((by + cy) / 2).toFixed(1)}" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#c45624">a = ${r.a}</text>
              <rect x="292" y="34" width="150" height="114" rx="10" fill="#1c1e2a" />
              <text x="367" y="62" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#86e3d3">∠A = ${r.angles.A}°</text>
              <text x="367" y="88" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#93c5fd">∠B = ${r.angles.B}°</text>
              <text x="367" y="114" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#f3a683">∠C = ${r.angles.C}°</text>
              <text x="367" y="138" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11" fill="#cfd3df">P = ${r.perimeter}</text>
            </svg>
          `);
        }
      }
    };

    [aEl, bEl, cEl].forEach((el) => el?.addEventListener('input', update));
    document.querySelectorAll('[data-iso]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const [a, b, c] = (btn.getAttribute('data-iso') || '7,7,6').split(',');
        if (aEl) aEl.value = a;
        if (bEl) bEl.value = b;
        if (cEl) cEl.value = c;
        update();
      });
    });
    update();
  }

  if (type === 'inscribed-circles-lab') {
    const aEl = document.getElementById('mm-inc-a');
    const bEl = document.getElementById('mm-inc-b');
    const cEl = document.getElementById('mm-inc-c');
    const formulaEl = document.getElementById('mm-inc-formula');
    const noteEl = document.getElementById('mm-inc-note');
    const wrapEl = document.getElementById('mm-inc-svg-wrap');

    const update = () => {
      const res = computeInscribedCircumscribedLab(aEl?.value, bEl?.value, cEl?.value);
      if (formulaEl) {
        formulaEl.innerHTML = renderMath(
          res.valid
            ? `$$p = ${res.p}, \\quad S = ${res.area}, \\quad r = \\frac{S}{p} = ${fmtNum(res.r, 2)}, \\quad R = \\frac{abc}{4S} = ${fmtNum(res.R, 2)}$$`
            : `$$\\text{${isBg ? 'Трите отсечки не образуват триъгълник' : 'These three lengths do not form a triangle'}}$$`
        );
      }
      if (noteEl) {
        noteEl.innerHTML = renderLabNote(
          res.valid
            ? isBg
              ? `Допирателните отсечки от върховете са $p - a = ${res.tangents[0]}$, $p - b = ${res.tangents[1]}$ и $p - c = ${res.tangents[2]}$. Отношението е $R / r = ${res.ratioRr} \\ge 2$ (неравенство на Ойлер, равенство точно при равностранен триъгълник).`
              : `Vertex tangent segments are $p - a = ${res.tangents[0]}$, $p - b = ${res.tangents[1]}$, and $p - c = ${res.tangents[2]}$. Notice $R / r = ${res.ratioRr} \\ge 2$ (Euler’s inequality, equal iff equilateral).`
            : isBg
              ? `Избери страни, за които сборът на всеки две е строго по-голям от третата.`
              : `Choose sides where the sum of every pair strictly exceeds the third side.`
        );
      }
      if (wrapEl && res.valid) {
        // Compute triangle in world coords with A=(0,0), B=(c,0), C=(cx,cy)
        const cosA = (res.b * res.b + res.c * res.c - res.a * res.a) / (2 * res.b * res.c);
        const sinA = Math.sqrt(Math.max(0, 1 - cosA * cosA));
        const Cx = res.b * cosA;
        const Cy = res.b * sinA;
        // Circumcenter O
        const d = 2 * res.c * Cy;
        const Ox = res.c / 2;
        const Oy = (Cx * Cx + Cy * Cy - res.c * Cx) / (2 * Cy);
        // Incenter I
        const Ix = (res.b * res.c + res.c * Cx) / (res.a + res.b + res.c);
        const Iy = (res.c * Cy) / (res.a + res.b + res.c);

        const maxR = Math.max(res.R, 0.1);
        const sc = 68 / maxR;
        const oxS = 148;
        const oyS = 96;
        const toX = (wx) => oxS + (wx - Ox) * sc;
        const toY = (wy) => oyS - (wy - Oy) * sc;

        const pts = `${toX(0).toFixed(1)},${toY(0).toFixed(1)} ${toX(res.c).toFixed(1)},${toY(0).toFixed(1)} ${toX(Cx).toFixed(1)},${toY(Cy).toFixed(1)}`;
        wrapEl.innerHTML = formatSvgPrimes(`
          <svg class="mm-geo-svg" viewBox="0 0 460 192" role="img" aria-label="Incircle and circumcircle">
            <circle cx="${oxS}" cy="${oyS}" r="${(res.R * sc).toFixed(1)}" fill="#edf3ff" fill-opacity="0.45" stroke="#2563eb" stroke-width="2" />
            <polygon points="${pts}" fill="#ffffff" fill-opacity="0.85" stroke="#1c1e2a" stroke-width="2" stroke-linejoin="round" />
            <circle cx="${toX(Ix).toFixed(1)}" cy="${toY(Iy).toFixed(1)}" r="${(res.r * sc).toFixed(1)}" fill="#fef3ec" fill-opacity="0.7" stroke="#e06d38" stroke-width="2.2" />
            <circle cx="${oxS}" cy="${oyS}" r="3.5" fill="#2563eb" />
            <circle cx="${toX(Ix).toFixed(1)}" cy="${toY(Iy).toFixed(1)}" r="3.5" fill="#e06d38" />
            <rect x="266" y="32" width="174" height="128" rx="10" fill="#1c1e2a" />
            <text x="353" y="62" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="13" font-weight="700" fill="#93c5fd">R = ${fmtNum(res.R, 2)}</text>
            <text x="353" y="92" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="13" font-weight="700" fill="#f3a683">r = ${fmtNum(res.r, 2)}</text>
            <text x="353" y="122" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#86e3d3">R / r = ${res.ratioRr}</text>
            <text x="353" y="146" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11" fill="#cfd3df">S = p·r = ${res.area}</text>
          </svg>
        `);
      }
    };

    [aEl, bEl, cEl].forEach((el) => el?.addEventListener('input', update));
    document.querySelectorAll('[data-inc]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const [a, b, c] = (btn.getAttribute('data-inc') || '6,8,10').split(',');
        if (aEl) aEl.value = a;
        if (bEl) bEl.value = b;
        if (cEl) cEl.value = c;
        update();
      });
    });
    update();
  }

  if (type === 'algebraic-expressions-lab') {
    const aEl = document.getElementById('mm-exp-a');
    const bEl = document.getElementById('mm-exp-b');
    const cEl = document.getElementById('mm-exp-c');
    const dEl = document.getElementById('mm-exp-d');
    const x0El = document.getElementById('mm-exp-x0');
    const formulaEl = document.getElementById('mm-exp-formula');
    const noteEl = document.getElementById('mm-exp-note');
    const wrapEl = document.getElementById('mm-exp-svg-wrap');

    const update = () => {
      const r = computeMonomialExpressionLab(aEl?.value, bEl?.value, cEl?.value, dEl?.value, x0El?.value);
      const leftBin = `${fmtSignedTerm(r.a, 'x', true)}${fmtSignedTerm(r.b, '')}`;
      const rightBin = `${fmtSignedTerm(r.c, 'x', true)}${fmtSignedTerm(r.d, '')}`;
      const expanded = `${fmtSignedTerm(r.t1, 'x^2', true)}${fmtSignedTerm(r.lin, 'x')}${fmtSignedTerm(r.t4, '')}`;
      if (formulaEl) {
        formulaEl.innerHTML = renderMath(`$$(${leftBin})(${rightBin}) = ${expanded}$$`);
      }
      if (noteEl) {
        noteEl.innerHTML = renderLabNote(
          isBg
            ? `Подобните членове с $x$ се събират: $${r.t2}x ${r.t3 >= 0 ? '+' : '-'} ${Math.abs(r.t3)}x = ${r.lin}x$. Проверка при $x_0 = ${r.x0}$: разложен вид = $${r.factoredVal}$, нормален вид = $${r.expandedVal}$ (тъждество!).`
            : `Combine like $x$-terms: $${r.t2}x ${r.t3 >= 0 ? '+' : '-'} ${Math.abs(r.t3)}x = ${r.lin}x$. Check at $x_0 = ${r.x0}$: factored = $${r.factoredVal}$, expanded = $${r.expandedVal}$ (exact identity!).`
        );
      }
      if (wrapEl) {
        wrapEl.innerHTML = formatSvgPrimes(`
          <svg class="mm-geo-svg" viewBox="0 0 460 176" role="img" aria-label="Distributive tiles">
            <text x="118" y="24" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#1c1e2a">${r.c}x</text>
            <text x="218" y="24" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#2563eb">${r.d >= 0 ? `+${r.d}` : r.d}</text>
            <text x="58" y="68" text-anchor="end" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#1c1e2a">${r.a}x</text>
            <text x="58" y="128" text-anchor="end" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#0d766e">${r.b >= 0 ? `+${r.b}` : r.b}</text>

            <rect x="68" y="34" width="100" height="58" fill="#1c1e2a" />
            <rect x="168" y="34" width="100" height="58" fill="#edf3ff" stroke="#2563eb" stroke-width="1.8" />
            <rect x="68" y="92" width="100" height="58" fill="#e8f6f4" stroke="#0d766e" stroke-width="1.8" />
            <rect x="168" y="92" width="100" height="58" fill="#fef3ec" stroke="#e06d38" stroke-width="1.8" />

            <text x="118" y="68" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="14" font-weight="700" fill="#ffffff">${r.t1}x²</text>
            <text x="218" y="68" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="14" font-weight="700" fill="#2563eb">${r.t2 >= 0 ? `+${r.t2}x` : `${r.t2}x`}</text>
            <text x="118" y="126" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="14" font-weight="700" fill="#0d766e">${r.t3 >= 0 ? `+${r.t3}x` : `${r.t3}x`}</text>
            <text x="218" y="126" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="14" font-weight="700" fill="#c45624">${r.t4 >= 0 ? `+${r.t4}` : r.t4}</text>

            <rect x="290" y="34" width="150" height="116" rx="10" fill="#f7f8fa" stroke="#e3e6ed" />
            <text x="365" y="64" text-anchor="middle" font-family="Manrope, sans-serif" font-size="11.5" font-weight="700" fill="#626778">${isBg ? 'Подобни членове' : 'Like x-terms'}</text>
            <text x="365" y="90" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="13.5" font-weight="700" fill="#c45624">${r.t2}x + (${r.t3}x) = ${r.lin}x</text>
            <text x="365" y="124" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12.5" font-weight="700" fill="#0d766e">x₀=${r.x0} → ${r.expandedVal} ✓</text>
          </svg>
        `);
      }
    };

    [aEl, bEl, cEl, dEl, x0El].forEach((el) => el?.addEventListener('input', update));
    document.querySelectorAll('[data-exp]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const [a, b, c, d, x0] = (btn.getAttribute('data-exp') || '2,-3,1,4,3').split(',');
        if (aEl) aEl.value = a;
        if (bEl) bEl.value = b;
        if (cEl) cEl.value = c;
        if (dEl) dEl.value = d;
        if (x0El) x0El.value = x0;
        update();
      });
    });
    update();
  }

  if (type === 'linear-inequalities-lab') {
    const aEl = document.getElementById('mm-linq-a');
    const bEl = document.getElementById('mm-linq-b');
    const opEl = document.getElementById('mm-linq-op');
    const cEl = document.getElementById('mm-linq-c');
    const formulaEl = document.getElementById('mm-linq-formula');
    const noteEl = document.getElementById('mm-linq-note');
    const wrapEl = document.getElementById('mm-linq-svg-wrap');

    const opLatex = { '<': '<', '<=': '\\le', '>': '>', '>=': '\\ge' };

    const update = () => {
      const r = computeLinearInequalityIntervalLab(aEl?.value, bEl?.value, cEl?.value, opEl?.value);
      const bStr = r.b === 0 ? '' : r.b > 0 ? ` + ${r.b}` : ` - ${Math.abs(r.b)}`;
      if (formulaEl) {
        formulaEl.innerHTML = renderMath(
          `$$${r.a}x${bStr} ${opLatex[r.op]} ${r.c} \\iff ${r.a}x ${opLatex[r.op]} ${r.rhs} \\iff x ${opLatex[r.solvedOp]} ${fmtNum(r.boundary, 2)} \\iff x \\in ${r.intervalLatex}$$`
        );
      }
      if (noteEl) {
        noteEl.innerHTML = renderLabNote(
          r.flipped
            ? isBg
              ? `Внимание: делим на **отрицателното** число $a = ${r.a} < 0$, затова знакът **се обърна** от $${opLatex[r.op]}$ на $${opLatex[r.solvedOp]}$! Краят $${fmtNum(r.boundary, 2)}$ е ${r.inclusive ? '**включен** (плътно кръгче)' : '**изключен** (празно кръгче)'}.`
              : `Watch out: dividing by **negative** $a = ${r.a} < 0$ **flipped the sign** from $${opLatex[r.op]}$ to $${opLatex[r.solvedOp]}$! Endpoint $${fmtNum(r.boundary, 2)}$ is ${r.inclusive ? '**included** (filled dot)' : '**excluded** (open circle)'}.`
            : isBg
              ? `Делим на **положителното** число $a = ${r.a} > 0$, затова знакът $${opLatex[r.op]}$ се **запазва**. Решението е лъчът $${r.intervalLatex}$.`
              : `Dividing by **positive** $a = ${r.a} > 0$ **preserves** the sign $${opLatex[r.op]}$. The solution ray is $${r.intervalLatex}$.`
        );
      }
      if (wrapEl) {
        const center = Math.round(r.boundary);
        const minX = center - 5;
        const maxX = center + 5;
        const toX = (val) => 46 + ((val - minX) / (maxX - minX)) * 368;
        const bx = toX(r.boundary);
        const ticks = [];
        for (let t = minX; t <= maxX; t++) {
          const tx = toX(t);
          ticks.push(`<line x1="${tx.toFixed(1)}" y1="76" x2="${tx.toFixed(1)}" y2="88" stroke="#626778" stroke-width="1.3" />`);
          ticks.push(`<text x="${tx.toFixed(1)}" y="106" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10.5" fill="#626778">${t}</text>`);
        }
        const rayLine =
          r.direction === 'right'
            ? `<line x1="${bx.toFixed(1)}" y1="82" x2="424" y2="82" stroke="#e06d38" stroke-width="5.5" />`
            : `<line x1="36" y1="82" x2="${bx.toFixed(1)}" y2="82" stroke="#e06d38" stroke-width="5.5" />`;
        const dot = r.inclusive
          ? `<circle cx="${bx.toFixed(1)}" cy="82" r="6.5" fill="#e06d38" stroke="#ffffff" stroke-width="2" />`
          : `<circle cx="${bx.toFixed(1)}" cy="82" r="6.5" fill="#ffffff" stroke="#e06d38" stroke-width="2.6" />`;

        wrapEl.innerHTML = formatSvgPrimes(`
          <svg class="mm-geo-svg" viewBox="0 0 460 144" role="img" aria-label="Number line solution interval">
            <line x1="30" y1="82" x2="428" y2="82" stroke="#1c1e2a" stroke-width="2" />
            <polygon points="434,82 424,77.5 424,86.5" fill="#1c1e2a" />
            ${ticks.join('')}
            ${rayLine}
            ${dot}
            <rect x="148" y="18" width="164" height="34" rx="8" fill="#1c1e2a" />
            <text x="230" y="40" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="13.5" font-weight="700" fill="#86e3d3">x ∈ ${r.intervalText}</text>
          </svg>
        `);
      }
    };

    [aEl, bEl, opEl, cEl].forEach((el) => el?.addEventListener('input', update));
    opEl?.addEventListener('change', update);
    document.querySelectorAll('[data-linq]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const [a, b, op, c] = (btn.getAttribute('data-linq') || '-3,5,>=,14').split(',');
        if (aEl) aEl.value = a;
        if (bEl) bEl.value = b;
        if (opEl) opEl.value = op;
        if (cEl) cEl.value = c;
        update();
      });
    });
    update();
  }

  if (type === 'vieta-factoring-lab') {
    const aEl = document.getElementById('mm-viet-a');
    const x1El = document.getElementById('mm-viet-x1');
    const x2El = document.getElementById('mm-viet-x2');
    const formulaEl = document.getElementById('mm-viet-formula');
    const noteEl = document.getElementById('mm-viet-note');
    const wrapEl = document.getElementById('mm-viet-svg-wrap');

    const fmtRootFactor = (r) => (r === 0 ? 'x' : r > 0 ? `(x - ${fmtNum(r)})` : `(x + ${fmtNum(Math.abs(r))})`);

    const update = () => {
      const r = computeVietaQuadraticLab(aEl?.value, x1El?.value, x2El?.value);
      const std = `${fmtSignedTerm(r.a, 'x^2', true)}${fmtSignedTerm(r.b, 'x')}${fmtSignedTerm(r.c, '')}`;
      const aPrefix = r.a === 1 ? '' : r.a === -1 ? '-' : fmtNum(r.a);
      if (formulaEl) {
        formulaEl.innerHTML = renderMath(
          `$$${std} = ${aPrefix}${fmtRootFactor(r.x1)}${fmtRootFactor(r.x2)}$$`
        );
      }
      if (noteEl) {
        const recTxt = r.recipSum !== null ? `, а $\\frac{1}{x_1} + \\frac{1}{x_2} = ${fmtNum(r.recipSum)}$` : '';
        const recTxtEn = r.recipSum !== null ? `, and $\\frac{1}{x_1} + \\frac{1}{x_2} = ${fmtNum(r.recipSum)}$` : '';
        noteEl.innerHTML = renderLabNote(
          isBg
            ? `По Виет: $S = x_1 + x_2 = -\\frac{b}{a} = ${fmtNum(r.sum)}$, $P = x_1 x_2 = \\frac{c}{a} = ${fmtNum(r.product)}$. Сборът от квадратите е $x_1^2 + x_2^2 = S^2 - 2P = ${fmtNum(r.sumSquares)}$${recTxt}.`
            : `By Vieta: $S = x_1 + x_2 = -\\frac{b}{a} = ${fmtNum(r.sum)}$, $P = x_1 x_2 = \\frac{c}{a} = ${fmtNum(r.product)}$. Sum of squares is $x_1^2 + x_2^2 = S^2 - 2P = ${fmtNum(r.sumSquares)}$${recTxtEn}.`
        );
      }
      if (wrapEl) {
        const minX = -7;
        const maxX = 7;
        const toX = (x) => 38 + ((x - minX) / (maxX - minX)) * 212;
        const midX = (r.x1 + r.x2) / 2;
        const yAt = (x) => r.a * (x - r.x1) * (x - r.x2);
        const yMax = Math.max(8, Math.abs(yAt(midX)) * 1.4);
        const toY = (y) => 104 - (y / yMax) * 74;
        const pts = [];
        for (let i = 0; i <= 80; i++) {
          const x = minX + (i / 80) * (maxX - minX);
          const py = toY(yAt(x));
          if (py >= -180 && py <= 360) {
            pts.push(`${toX(x).toFixed(1)},${py.toFixed(1)}`);
          }
        }
        wrapEl.innerHTML = formatSvgPrimes(`
          <svg class="mm-geo-svg" viewBox="0 0 460 180" role="img" aria-label="Vieta parabola roots">
            <clipPath id="mm-viet-clip"><rect x="28" y="14" width="232" height="154" rx="8" /></clipPath>
            <rect x="28" y="14" width="232" height="154" rx="8" fill="#f7f8fa" stroke="#e3e6ed" />
            <g clip-path="url(#mm-viet-clip)">
              <line x1="28" y1="104" x2="260" y2="104" stroke="#626778" stroke-width="1.4" />
              <line x1="${toX(midX).toFixed(1)}" y1="14" x2="${toX(midX).toFixed(1)}" y2="168" stroke="#2563eb" stroke-width="1.5" stroke-dasharray="4 3" />
              <polyline points="${pts.join(' ')}" fill="none" stroke="#1c1e2a" stroke-width="2.4" />
              <circle cx="${toX(r.x1).toFixed(1)}" cy="104" r="5.5" fill="#e06d38" />
              <circle cx="${toX(r.x2).toFixed(1)}" cy="104" r="5.5" fill="#e06d38" />
              <text x="${toX(r.x1).toFixed(1)}" y="124" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="#c45624">${fmtNum(r.x1)}</text>
              <text x="${toX(r.x2).toFixed(1)}" y="124" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="#c45624">${fmtNum(r.x2)}</text>
            </g>

            <rect x="276" y="24" width="166" height="132" rx="10" fill="#1c1e2a" />
            <text x="359" y="54" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="13" font-weight="700" fill="#93c5fd">S = x₁+x₂ = ${fmtNum(r.sum)}</text>
            <text x="359" y="84" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="13" font-weight="700" fill="#f3a683">P = x₁·x₂ = ${fmtNum(r.product)}</text>
            <text x="359" y="114" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#86e3d3">x₁²+x₂² = ${fmtNum(r.sumSquares)}</text>
            <text x="359" y="140" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11" fill="#cfd3df">|x₁−x₂| = ${fmtNum(r.diffAbs)}</text>
          </svg>
        `);
      }
    };

    [aEl, x1El, x2El].forEach((el) => el?.addEventListener('input', update));
    document.querySelectorAll('[data-viet]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const [a, x1, x2] = (btn.getAttribute('data-viet') || '1,-2,5').split(',');
        if (aEl) aEl.value = a;
        if (x1El) x1El.value = x1;
        if (x2El) x2El.value = x2;
        update();
      });
    });
    update();
  }

  if (type === 'quadratic-systems-lab') {
    const kEl = document.getElementById('mm-qsys-k');
    const nEl = document.getElementById('mm-qsys-n');
    const formulaEl = document.getElementById('mm-qsys-formula');
    const noteEl = document.getElementById('mm-qsys-note');
    const wrapEl = document.getElementById('mm-qsys-svg-wrap');

    const update = () => {
      const r = computeQuadraticSystemLab(kEl?.value, nEl?.value);
      const eq = `x^2${fmtSignedTerm(-r.k, 'x')}${fmtSignedTerm(-r.n, '')} = 0`;
      if (formulaEl) {
        formulaEl.innerHTML = renderMath(
          `$$\\begin{cases} y = x^2 \\\\ y = ${fmtSignedTerm(r.k, 'x', true)}${fmtSignedTerm(r.n, '')} \\end{cases} \\implies ${eq}, \\qquad D = ${fmtNum(r.D)}$$`
        );
      }
      if (noteEl) {
        const ptsTxt = r.points.map((p) => `$(${fmtNum(p.x)}, ${fmtNum(p.y)})$`).join(isBg ? ' и ' : ' and ');
        noteEl.innerHTML = renderLabNote(
          r.status === 'two'
            ? isBg
              ? `$D = ${fmtNum(r.D)} > 0$: правата пресича параболата в **две точки**: ${ptsTxt}.`
              : `$D = ${fmtNum(r.D)} > 0$: the line cuts the parabola at **two points**: ${ptsTxt}.`
            : r.status === 'tangent'
              ? isBg
                ? `$D = 0$: правата е **допирателна** към параболата в единствената точка ${ptsTxt}!`
                : `$D = 0$: the line is **tangent** to the parabola at the unique point ${ptsTxt}!`
              : isBg
                ? `$D = ${fmtNum(r.D)} < 0$: правата и параболата **нямат общи точки** (системата няма реални решения).`
                : `$D = ${fmtNum(r.D)} < 0$: the line and parabola **do not intersect** (no real solutions).`
        );
      }
      if (wrapEl) {
        const toX = (x) => 144 + x * 28;
        const toY = (y) => 142 - y * 13;
        const pPts = [];
        for (let i = -36; i <= 36; i++) {
          const x = i * 0.1;
          const sy = toY(x * x);
          if (sy >= 12 && sy <= 168) pPts.push(`${toX(x).toFixed(1)},${sy.toFixed(1)}`);
        }
        const lx1 = -3.8;
        const lx2 = 3.8;
        const dots = r.points
          .map(
            (p) =>
              `<circle cx="${toX(p.x).toFixed(1)}" cy="${toY(p.y).toFixed(1)}" r="5.5" fill="#e06d38" stroke="#ffffff" stroke-width="1.8" />`
          )
          .join('');
        wrapEl.innerHTML = formatSvgPrimes(`
          <svg class="mm-geo-svg" viewBox="0 0 460 180" role="img" aria-label="Line and parabola system">
            <clipPath id="mm-qsys-clip"><rect x="30" y="14" width="228" height="152" rx="8" /></clipPath>
            <rect x="30" y="14" width="228" height="152" rx="8" fill="#f7f8fa" stroke="#e3e6ed" />
            <g clip-path="url(#mm-qsys-clip)">
              <line x1="30" y1="142" x2="258" y2="142" stroke="#9aa0b2" stroke-width="1.2" />
              <line x1="144" y1="14" x2="144" y2="166" stroke="#9aa0b2" stroke-width="1.2" />
              <polyline points="${pPts.join(' ')}" fill="none" stroke="#1c1e2a" stroke-width="2.4" />
              <line x1="${toX(lx1).toFixed(1)}" y1="${toY(r.k * lx1 + r.n).toFixed(1)}" x2="${toX(lx2).toFixed(1)}" y2="${toY(r.k * lx2 + r.n).toFixed(1)}" stroke="#2563eb" stroke-width="2.2" />
              ${dots}
            </g>
            <rect x="274" y="24" width="168" height="132" rx="10" fill="#1c1e2a" />
            <text x="358" y="54" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="13.5" font-weight="700" fill="#86e3d3">D = ${fmtNum(r.D)}</text>
            <text x="358" y="84" text-anchor="middle" font-family="Manrope, sans-serif" font-size="12" font-weight="700" fill="#f3a683">${
              r.status === 'two'
                ? isBg ? '2 пресечни точки' : '2 intersections'
                : r.status === 'tangent'
                  ? isBg ? '1 допирна точка' : '1 tangent point'
                  : isBg ? '0 реални решения' : '0 real solutions'
            }</text>
            ${r.points
              .map(
                (p, idx) =>
                  `<text x="358" y="${112 + idx * 24}" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#ffffff">(${fmtNum(p.x)}, ${fmtNum(p.y)})</text>`
              )
              .join('')}
          </svg>
        `);
      }
    };

    [kEl, nEl].forEach((el) => el?.addEventListener('input', update));
    document.querySelectorAll('[data-qsys]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const [k, n] = (btn.getAttribute('data-qsys') || '1,2').split(',');
        if (kEl) kEl.value = k;
        if (nEl) nEl.value = n;
        update();
      });
    });
    update();
  }
}
