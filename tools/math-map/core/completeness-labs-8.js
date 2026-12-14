// Pure math helpers and interactive labs for Foundational Math Batch 8 (6 lessons: 139–144):
// 1. proportionality-lab (direct-and-inverse-proportionality)
// 2. interest-growth-lab (simple-and-compound-interest)
// 3. compass-constructions-lab (compass-and-straightedge-constructions)
// 4. thales-midsegment-lab (thales-theorem-and-midsegment)
// 5. linear-function-lab (linear-functions-and-graphs)
// 6. parabola-vertex-lab (quadratic-functions-and-parabolas)
import { formatHtmlPrimes, formatSvgPrimes } from './format-math.js';

function fmtNum(v, maxDec = 2) {
  if (!Number.isFinite(v)) return '—';
  const rounded = Number(v.toFixed(maxDec));
  return Object.is(rounded, -0) ? '0' : String(rounded);
}

function fmtSigned(v, maxDec = 2) {
  const n = Number(v.toFixed(maxDec));
  if (Object.is(n, -0) || n === 0) return '+ 0';
  return n > 0 ? `+ ${n}` : `- ${Math.abs(n)}`;
}

// ============================================================================
// 1. Direct & Inverse Proportionality Lab (proportionality-lab)
// ============================================================================

export function computeProportionality(modeIn, kIn, xIn) {
  const mode = modeIn === 'inverse' ? 'inverse' : 'direct';
  const kRaw = Number(kIn);
  const k = Number.isFinite(kRaw)
    ? Math.max(mode === 'direct' ? 0.5 : 4, Math.min(mode === 'direct' ? 4 : 36, kRaw))
    : mode === 'direct'
      ? 2
      : 12;
  const xRaw = Number(xIn);
  const x = Number.isFinite(xRaw) ? Math.max(1, Math.min(8, xRaw)) : 3;

  const y = mode === 'direct' ? Number((k * x).toFixed(4)) : Number((k / x).toFixed(4));
  const invariant = mode === 'direct' ? Number((y / x).toFixed(4)) : Number((x * y).toFixed(4));
  const sampleXs = [1, 2, 3, 4, 6];
  const table = sampleXs.map((sx) => ({
    x: sx,
    y: mode === 'direct' ? Number((k * sx).toFixed(3)) : Number((k / sx).toFixed(3)),
  }));

  return {
    mode,
    k: Number(k.toFixed(3)),
    x: Number(x.toFixed(3)),
    y,
    invariant,
    table,
  };
}

// ============================================================================
// 2. Simple & Compound Interest Lab (interest-growth-lab)
// ============================================================================

export function computeInterestGrowth(principalIn, ratePctIn, yearsIn) {
  const pRaw = Number(principalIn);
  const principal = Number.isFinite(pRaw) ? Math.max(100, Math.min(50000, Math.round(pRaw))) : 1000;
  const rRaw = Number(ratePctIn);
  const ratePct = Number.isFinite(rRaw) ? Math.max(1, Math.min(25, rRaw)) : 10;
  const nRaw = Number(yearsIn);
  const years = Number.isFinite(nRaw) ? Math.max(1, Math.min(25, Math.round(nRaw))) : 10;

  const r = ratePct / 100;
  const simpleAmount = Number((principal * (1 + r * years)).toFixed(2));
  const compoundAmount = Number((principal * Math.pow(1 + r, years)).toFixed(2));
  const bonus = Number((compoundAmount - simpleAmount).toFixed(2));
  const rule72 = Number((72 / ratePct).toFixed(2));
  const exactDoubling = Number((Math.log(2) / Math.log(1 + r)).toFixed(2));

  const series = [];
  for (let t = 0; t <= years; t++) {
    series.push({
      year: t,
      simple: Number((principal * (1 + r * t)).toFixed(2)),
      compound: Number((principal * Math.pow(1 + r, t)).toFixed(2)),
    });
  }

  return {
    principal,
    ratePct,
    r: Number(r.toFixed(4)),
    years,
    simpleAmount,
    compoundAmount,
    simpleInterest: Number((simpleAmount - principal).toFixed(2)),
    compoundInterest: Number((compoundAmount - principal).toFixed(2)),
    bonus,
    rule72,
    exactDoubling,
    series,
  };
}

// ============================================================================
// 3. Compass & Straightedge Constructions Lab (compass-constructions-lab)
// ============================================================================

export function computeCompassConstruction(kindIn, stepIn) {
  const validKinds = ['perp-bisector', 'angle-bisector', 'equilateral-60'];
  const kind = validKinds.includes(kindIn) ? kindIn : 'perp-bisector';
  const stepRaw = Math.round(Number(stepIn));
  const step = Number.isFinite(stepRaw) ? Math.max(1, Math.min(4, stepRaw)) : 4;

  if (kind === 'perp-bisector') {
    const ax = 150;
    const ay = 135;
    const bx = 370;
    const by = 135;
    const ab = bx - ax; // 220
    const R = 140; // > ab / 2 = 110
    const half = ab / 2;
    const h = Number(Math.sqrt(R * R - half * half).toFixed(2));
    const mx = (ax + bx) / 2;
    const my = ay;
    return {
      kind,
      step,
      radius: R,
      segmentLength: ab,
      height: h,
      points: {
        A: { x: ax, y: ay },
        B: { x: bx, y: by },
        M: { x: mx, y: my },
        P: { x: mx, y: Number((my - h).toFixed(2)) },
        Q: { x: mx, y: Number((my + h).toFixed(2)) },
      },
      angleDeg: 90,
      congruence: 'SSS',
    };
  }

  if (kind === 'angle-bisector') {
    const ox = 110;
    const oy = 195;
    const deg = 64;
    const rad = (deg * Math.PI) / 180;
    const r1 = 135;
    const M = { x: ox + r1, y: oy };
    const N = { x: Number((ox + r1 * Math.cos(rad)).toFixed(2)), y: Number((oy - r1 * Math.sin(rad)).toFixed(2)) };
    const halfRad = rad / 2;
    const chordHalf = r1 * Math.sin(halfRad);
    const r2 = 115;
    const distFromO = r1 * Math.cos(halfRad) + Math.sqrt(Math.max(1, r2 * r2 - chordHalf * chordHalf));
    const K = {
      x: Number((ox + distFromO * Math.cos(halfRad)).toFixed(2)),
      y: Number((oy - distFromO * Math.sin(halfRad)).toFixed(2)),
    };
    return {
      kind,
      step,
      radius: r1,
      arcRadius2: r2,
      angleDeg: deg,
      halfAngleDeg: deg / 2,
      points: { O: { x: ox, y: oy }, M, N, K },
      congruence: 'SSS',
    };
  }

  // equilateral-60
  const ax = 165;
  const ay = 200;
  const side = 190;
  const bx = ax + side;
  const by = ay;
  const h = Number(((side * Math.sqrt(3)) / 2).toFixed(2));
  const C = { x: ax + side / 2, y: Number((ay - h).toFixed(2)) };
  return {
    kind: 'equilateral-60',
    step,
    radius: side,
    segmentLength: side,
    height: h,
    angleDeg: 60,
    points: {
      A: { x: ax, y: ay },
      B: { x: bx, y: by },
      C,
    },
    congruence: 'SSS',
  };
}

// ============================================================================
// 4. Thales's Intercept Theorem & Midsegment Lab (thales-midsegment-lab)
// ============================================================================

export function computeThalesMidsegment(modeIn, p1In, p2In, p3In) {
  const mode = modeIn === 'trapezoid' ? 'trapezoid' : 'thales';

  if (mode === 'thales') {
    const oa = Math.max(1, Math.min(12, Number(p1In) || 4));
    const ab = Math.max(1, Math.min(12, Number(p2In) || 6));
    const oap = Math.max(1, Math.min(14, Number(p3In) || 6));
    const abp = Number(((oap * ab) / oa).toFixed(3));
    const ratio = Number((oa / ab).toFixed(4));
    const scaleK = Number((oa / (oa + ab)).toFixed(4));
    return {
      mode: 'thales',
      oa,
      ab,
      oap,
      abp,
      ob: Number((oa + ab).toFixed(3)),
      obp: Number((oap + abp).toFixed(3)),
      ratio,
      scaleK,
    };
  }

  const a = Math.max(4, Math.min(20, Number(p1In) || 14));
  const b = Math.max(2, Math.min(18, Number(p2In) || 6));
  const h = Math.max(2, Math.min(12, Number(p3In) || 5));
  const midsegment = Number(((a + b) / 2).toFixed(3));
  const diagMidSegment = Number((Math.abs(a - b) / 2).toFixed(3));
  const area = Number((midsegment * h).toFixed(3));
  return {
    mode: 'trapezoid',
    a,
    b,
    h,
    midsegment,
    diagMidSegment,
    area,
  };
}

// ============================================================================
// 5. Linear Function & Graph Lab (linear-function-lab)
// ============================================================================

export function computeLinearFunction(aIn, bIn) {
  const aRaw = Number(aIn);
  const bRaw = Number(bIn);
  const a = Number.isFinite(aRaw) ? Math.max(-4, Math.min(4, Number(aRaw.toFixed(2)))) : 1.5;
  const b = Number.isFinite(bRaw) ? Math.max(-6, Math.min(6, Number(bRaw.toFixed(2)))) : -3;

  const isConstant = Math.abs(a) < 1e-9;
  const xIntercept = isConstant ? null : Number((-b / a).toFixed(4));
  const monotonicity = isConstant ? 'constant' : a > 0 ? 'increasing' : 'decreasing';
  const triangleArea =
    xIntercept !== null && Math.abs(b) > 1e-9 ? Number((0.5 * Math.abs(xIntercept * b)).toFixed(3)) : 0;

  return {
    a,
    b,
    isConstant,
    xIntercept,
    yIntercept: b,
    monotonicity,
    triangleArea,
    yAt1: Number((a + b).toFixed(3)),
    yAt2: Number((2 * a + b).toFixed(3)),
  };
}

// ============================================================================
// 6. Quadratic Function & Parabola Vertex Lab (parabola-vertex-lab)
// ============================================================================

export function computeParabolaVertex(aIn, bIn, cIn) {
  const aRaw = Number(aIn);
  let a = Number.isFinite(aRaw) ? Number(aRaw.toFixed(2)) : 1;
  if (Math.abs(a) < 0.2) a = a < 0 ? -0.5 : 0.5;
  a = Math.max(-3, Math.min(3, a));

  const bRaw = Number(bIn);
  const b = Number.isFinite(bRaw) ? Math.max(-8, Math.min(8, Number(bRaw.toFixed(2)))) : -4;
  const cRaw = Number(cIn);
  const c = Number.isFinite(cRaw) ? Math.max(-8, Math.min(8, Number(cRaw.toFixed(2)))) : 3;

  const discriminant = Number((b * b - 4 * a * c).toFixed(4));
  const x0 = Number((-b / (2 * a)).toFixed(4));
  const y0 = Number((a * x0 * x0 + b * x0 + c).toFixed(4));
  const extremumType = a > 0 ? 'min' : 'max';

  let roots = [];
  if (discriminant > 1e-9) {
    const s = Math.sqrt(discriminant);
    const r1 = Number(((-b - s) / (2 * a)).toFixed(3));
    const r2 = Number(((-b + s) / (2 * a)).toFixed(3));
    roots = [Math.min(r1, r2), Math.max(r1, r2)];
  } else if (Math.abs(discriminant) <= 1e-9) {
    roots = [Number(x0.toFixed(3))];
  }

  return {
    a,
    b,
    c,
    discriminant,
    x0,
    y0,
    extremumType,
    roots,
  };
}

// ============================================================================
// Markup Renderer for Batch 8 Labs
// ============================================================================

export function renderCompleteness8InteractiveMarkup(type, headerHtml, lang) {
  const isBg = lang !== 'en';

  if (type === 'proportionality-lab') {
    return `
      <section class="mm-lab" data-lab-type="${type}">
        ${headerHtml}
        <div class="mm-lab-presets" role="group" aria-label="${isBg ? 'Вид пропорционалност' : 'Proportionality mode'}">
          <button type="button" class="mm-lab-preset is-active" data-prop-mode="direct">${isBg ? 'Пряка: y = k · x' : 'Direct: y = k · x'}</button>
          <button type="button" class="mm-lab-preset" data-prop-mode="inverse">${isBg ? 'Обратна: y = k / x (Бойл)' : 'Inverse: y = k / x (Boyle)'}</button>
        </div>
        <div class="mm-lab-controls">
          <label class="mm-lab-field">
            <span>${isBg ? 'Коефициент k' : 'Constant k'}: <strong class="mm-lab-val" id="mm-prop-k-val">2</strong></span>
            <input type="range" id="mm-prop-k" min="0.5" max="4" step="0.5" value="2" />
          </label>
          <label class="mm-lab-field">
            <span>${isBg ? 'Аргумент x' : 'Input x'}: <strong class="mm-lab-val" id="mm-prop-x-val">3</strong></span>
            <input type="range" id="mm-prop-x" min="1" max="8" step="0.5" value="3" />
          </label>
        </div>
        <div id="mm-prop-svg-wrap" class="mm-lab-stage"></div>
        <div class="mm-lab-result">
          <div id="mm-prop-formula" class="mm-lab-formula"></div>
          <div id="mm-prop-note" class="mm-lab-note"></div>
        </div>
      </section>
    `;
  }

  if (type === 'interest-growth-lab') {
    return `
      <section class="mm-lab" data-lab-type="${type}">
        ${headerHtml}
        <div class="mm-lab-presets" role="group" aria-label="${isBg ? 'Сценарии' : 'Scenarios'}">
          <button type="button" class="mm-lab-preset is-active" data-int-preset="1000,10,12">${isBg ? '1000 лв., 10%, 12 г.' : '1000, 10%, 12 yrs'}</button>
          <button type="button" class="mm-lab-preset" data-int-preset="2000,6,15">${isBg ? '2000 лв., 6%, 15 г.' : '2000, 6%, 15 yrs'}</button>
          <button type="button" class="mm-lab-preset" data-int-preset="1000,12,18">${isBg ? '1000 лв., 12%, 18 г.' : '1000, 12%, 18 yrs'}</button>
          <button type="button" class="mm-lab-preset" data-int-preset="5000,8,9">${isBg ? 'Правило на 72 (8%, 9 г.)' : 'Rule of 72 (8%, 9 yrs)'}</button>
        </div>
        <div class="mm-lab-controls">
          <label class="mm-lab-field">
            <span>${isBg ? 'Главница P' : 'Principal P'}: <strong class="mm-lab-val" id="mm-int-p-val">1000</strong></span>
            <input type="range" id="mm-int-p" min="500" max="5000" step="500" value="1000" />
          </label>
          <label class="mm-lab-field">
            <span>${isBg ? 'Лихва p (%)' : 'Rate p (%)'}: <strong class="mm-lab-val" id="mm-int-r-val">10</strong>%</span>
            <input type="range" id="mm-int-r" min="2" max="18" step="1" value="10" />
          </label>
          <label class="mm-lab-field">
            <span>${isBg ? 'Години n' : 'Years n'}: <strong class="mm-lab-val" id="mm-int-n-val">12</strong></span>
            <input type="range" id="mm-int-n" min="2" max="20" step="1" value="12" />
          </label>
        </div>
        <div id="mm-int-svg-wrap" class="mm-lab-stage"></div>
        <div class="mm-lab-result">
          <div id="mm-int-formula" class="mm-lab-formula"></div>
          <div id="mm-int-note" class="mm-lab-note"></div>
        </div>
      </section>
    `;
  }

  if (type === 'compass-constructions-lab') {
    return `
      <section class="mm-lab" data-lab-type="${type}">
        ${headerHtml}
        <div class="mm-lab-presets" role="group" aria-label="${isBg ? 'Избор на построение' : 'Construction type'}">
          <button type="button" class="mm-lab-preset is-active" data-comp-kind="perp-bisector">${isBg ? 'Симетрала на AB' : 'Perpendicular bisector'}</button>
          <button type="button" class="mm-lab-preset" data-comp-kind="angle-bisector">${isBg ? 'Ъглополовяща на ∠AOB' : 'Angle bisector'}</button>
          <button type="button" class="mm-lab-preset" data-comp-kind="equilateral-60">${isBg ? 'Равностранен △ (60°)' : 'Equilateral △ (60°)'}</button>
        </div>
        <div class="mm-lab-controls">
          <label class="mm-lab-field">
            <span>${isBg ? 'Стъпка на построението' : 'Construction step'}: <strong class="mm-lab-val" id="mm-comp-step-val">4</strong> / 4</span>
            <input type="range" id="mm-comp-step" min="1" max="4" step="1" value="4" />
          </label>
        </div>
        <div id="mm-comp-svg-wrap" class="mm-lab-stage"></div>
        <div class="mm-lab-result">
          <div id="mm-comp-formula" class="mm-lab-formula"></div>
          <div id="mm-comp-note" class="mm-lab-note"></div>
        </div>
      </section>
    `;
  }

  if (type === 'thales-midsegment-lab') {
    return `
      <section class="mm-lab" data-lab-type="${type}">
        ${headerHtml}
        <div class="mm-lab-presets" role="group" aria-label="${isBg ? 'Режим' : 'Mode'}">
          <button type="button" class="mm-lab-preset is-active" data-thal-mode="thales">${formatHtmlPrimes(isBg ? 'Теорема на Талес (AA′ ∥ BB′)' : 'Thales Theorem (AA′ ∥ BB′)')}</button>
          <button type="button" class="mm-lab-preset" data-thal-mode="trapezoid">${isBg ? 'Средна отсечка в трапец' : 'Trapezoid Midsegment'}</button>
        </div>
        <div class="mm-lab-controls">
          <label class="mm-lab-field">
            <span id="mm-thal-l1">${isBg ? 'OA' : 'OA'}: <strong class="mm-lab-val" id="mm-thal-v1">4</strong></span>
            <input type="range" id="mm-thal-p1" min="2" max="10" step="1" value="4" />
          </label>
          <label class="mm-lab-field">
            <span id="mm-thal-l2">${isBg ? 'AB' : 'AB'}: <strong class="mm-lab-val" id="mm-thal-v2">6</strong></span>
            <input type="range" id="mm-thal-p2" min="2" max="10" step="1" value="6" />
          </label>
          <label class="mm-lab-field">
            <span id="mm-thal-l3">${formatHtmlPrimes('OA′')}: <strong class="mm-lab-val" id="mm-thal-v3">6</strong></span>
            <input type="range" id="mm-thal-p3" min="2" max="12" step="1" value="6" />
          </label>
        </div>
        <div id="mm-thal-svg-wrap" class="mm-lab-stage"></div>
        <div class="mm-lab-result">
          <div id="mm-thal-formula" class="mm-lab-formula"></div>
          <div id="mm-thal-note" class="mm-lab-note"></div>
        </div>
      </section>
    `;
  }

  if (type === 'linear-function-lab') {
    return `
      <section class="mm-lab" data-lab-type="${type}">
        ${headerHtml}
        <div class="mm-lab-presets" role="group" aria-label="${isBg ? 'Примери' : 'Presets'}">
          <button type="button" class="mm-lab-preset is-active" data-lin-preset="1.5,-3">y = 1.5x − 3</button>
          <button type="button" class="mm-lab-preset" data-lin-preset="-2,4">y = −2x + 4</button>
          <button type="button" class="mm-lab-preset" data-lin-preset="0.5,2">y = 0.5x + 2</button>
          <button type="button" class="mm-lab-preset" data-lin-preset="0,2.5">${isBg ? 'Постоянна y = 2.5' : 'Constant y = 2.5'}</button>
        </div>
        <div class="mm-lab-controls">
          <label class="mm-lab-field">
            <span>${isBg ? 'Наклон a' : 'Slope a'}: <strong class="mm-lab-val" id="mm-lin-a-val">1.5</strong></span>
            <input type="range" id="mm-lin-a" min="-3" max="3" step="0.5" value="1.5" />
          </label>
          <label class="mm-lab-field">
            <span>${isBg ? 'Отрез по Oy (b)' : 'y-intercept b'}: <strong class="mm-lab-val" id="mm-lin-b-val">-3</strong></span>
            <input type="range" id="mm-lin-b" min="-5" max="5" step="0.5" value="-3" />
          </label>
        </div>
        <div id="mm-lin-svg-wrap" class="mm-lab-stage"></div>
        <div class="mm-lab-result">
          <div id="mm-lin-formula" class="mm-lab-formula"></div>
          <div id="mm-lin-note" class="mm-lab-note"></div>
        </div>
      </section>
    `;
  }

  if (type === 'parabola-vertex-lab') {
    return `
      <section class="mm-lab" data-lab-type="${type}">
        ${headerHtml}
        <div class="mm-lab-presets" role="group" aria-label="${isBg ? 'Примери' : 'Presets'}">
          <button type="button" class="mm-lab-preset is-active" data-par-preset="1,-4,3">x² − 4x + 3 (D &gt; 0)</button>
          <button type="button" class="mm-lab-preset" data-par-preset="-1,2,3">−x² + 2x + 3 (max)</button>
          <button type="button" class="mm-lab-preset" data-par-preset="1,-2,1">x² − 2x + 1 (D = 0)</button>
          <button type="button" class="mm-lab-preset" data-par-preset="1,0,2">x² + 2 (D &lt; 0)</button>
        </div>
        <div class="mm-lab-controls">
          <label class="mm-lab-field">
            <span>a = <strong class="mm-lab-val" id="mm-par-a-val">1</strong></span>
            <input type="range" id="mm-par-a" min="-2" max="2" step="0.5" value="1" />
          </label>
          <label class="mm-lab-field">
            <span>b = <strong class="mm-lab-val" id="mm-par-b-val">-4</strong></span>
            <input type="range" id="mm-par-b" min="-6" max="6" step="1" value="-4" />
          </label>
          <label class="mm-lab-field">
            <span>c = <strong class="mm-lab-val" id="mm-par-c-val">3</strong></span>
            <input type="range" id="mm-par-c" min="-5" max="5" step="1" value="3" />
          </label>
        </div>
        <div id="mm-par-svg-wrap" class="mm-lab-stage"></div>
        <div class="mm-lab-result">
          <div id="mm-par-formula" class="mm-lab-formula"></div>
          <div id="mm-par-note" class="mm-lab-note"></div>
        </div>
      </section>
    `;
  }

  return '';
}

// ============================================================================
// Interactive Event Binders for Batch 8 Labs
// ============================================================================

export function bindCompleteness8InteractiveLab(type, lang, renderMath, renderLabNote = renderMath) {
  const isBg = lang !== 'en';

  // 1. Proportionality Lab
  if (type === 'proportionality-lab') {
    const kEl = document.getElementById('mm-prop-k');
    const xEl = document.getElementById('mm-prop-x');
    const kVal = document.getElementById('mm-prop-k-val');
    const xVal = document.getElementById('mm-prop-x-val');
    const wrap = document.getElementById('mm-prop-svg-wrap');
    const formulaEl = document.getElementById('mm-prop-formula');
    const noteEl = document.getElementById('mm-prop-note');
    const modeBtns = Array.from(document.querySelectorAll('[data-prop-mode]'));

    let mode = 'direct';

    const syncSliderRange = () => {
      if (!kEl) return;
      if (mode === 'direct') {
        kEl.min = '0.5';
        kEl.max = '4';
        kEl.step = '0.5';
        if (Number(kEl.value) > 4 || Number(kEl.value) < 0.5) kEl.value = '2';
      } else {
        kEl.min = '6';
        kEl.max = '36';
        kEl.step = '2';
        if (Number(kEl.value) < 6) kEl.value = '12';
      }
    };

    const update = () => {
      const res = computeProportionality(mode, kEl?.value, xEl?.value);
      if (kVal) kVal.textContent = fmtNum(res.k, 1);
      if (xVal) xVal.textContent = fmtNum(res.x, 1);

      const xMax = 9;
      const yMax = mode === 'direct' ? Math.max(12, Math.ceil(res.k * 8.5)) : Math.max(12, Math.ceil(res.k * 1.15));
      const ox = 56;
      const oy = 212;
      const plotW = 340;
      const plotH = 176;
      const sx = (vx) => ox + (vx / xMax) * plotW;
      const sy = (vy) => oy - Math.min(1.05, vy / yMax) * plotH;

      let curveSvg = '';
      if (mode === 'direct') {
        const endX = Math.min(xMax, yMax / res.k);
        curveSvg = `
          <line x1="${sx(0)}" y1="${sy(0)}" x2="${sx(endX).toFixed(1)}" y2="${sy(res.k * endX).toFixed(1)}" stroke="#e06d38" stroke-width="2.8" />
          <polygon points="${sx(0)},${sy(0)} ${sx(res.x).toFixed(1)},${sy(0)} ${sx(res.x).toFixed(1)},${sy(res.y).toFixed(1)}" fill="rgba(224,109,56,0.12)" stroke="#e06d38" stroke-width="1.3" stroke-dasharray="4 3" />
        `;
      } else {
        const pts = [];
        for (let i = 0; i <= 80; i++) {
          const vx = 0.55 + (i / 80) * (xMax - 0.55);
          const vy = res.k / vx;
          if (vy <= yMax * 1.02) pts.push(`${sx(vx).toFixed(1)},${sy(vy).toFixed(1)}`);
        }
        const rx = sx(0);
        const ry = sy(res.y);
        const rw = sx(res.x) - rx;
        const rh = sy(0) - ry;
        curveSvg = `
          <rect x="${rx.toFixed(1)}" y="${ry.toFixed(1)}" width="${rw.toFixed(1)}" height="${rh.toFixed(1)}" fill="rgba(45,122,110,0.15)" stroke="#2d7a6e" stroke-width="1.6" stroke-dasharray="4 3" />
          <text x="${(rx + rw / 2).toFixed(1)}" y="${(ry + rh / 2 + 4).toFixed(1)}" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="800" fill="#2d7a6e">S = x·y = ${fmtNum(res.k, 1)}</text>
          <polyline points="${pts.join(' ')}" fill="none" stroke="#2d7a6e" stroke-width="2.8" />
        `;
      }

      const px = sx(res.x);
      const py = sy(res.y);
      const tableRows = res.table
        .map((row, idx) => {
          const ty = 78 + idx * 28;
          const active = Math.abs(row.x - res.x) < 0.01;
          return `
            <rect x="444" y="${ty - 17}" width="222" height="24" rx="5" fill="${active ? '#fef3ec' : '#ffffff'}" stroke="${active ? '#e06d38' : '#e3e6ed'}" />
            <text x="480" y="${ty}" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#1c1e2a">${row.x}</text>
            <text x="556" y="${ty}" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="${mode === 'direct' ? '#c45624' : '#2d7a6e'}">${fmtNum(row.y, 2)}</text>
            <text x="630" y="${ty}" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#2b5ca8">${fmtNum(res.k, 1)}</text>
          `;
        })
        .join('');

      if (wrap) {
        wrap.innerHTML = `
          <svg class="mm-lab-svg" viewBox="0 0 690 248" role="img" aria-label="${isBg ? 'Графика на пропорционалност' : 'Proportionality graph'}">
            <rect width="690" height="248" rx="10" fill="#f7f8fa" stroke="#e3e6ed" />
            <!-- Axes -->
            <line x1="${ox}" y1="${oy}" x2="${ox + plotW + 14}" y2="${oy}" stroke="#4f566b" stroke-width="1.6" />
            <polygon points="${ox + plotW + 20},${oy} ${ox + plotW + 11},${oy - 4} ${ox + plotW + 11},${oy + 4}" fill="#4f566b" />
            <line x1="${ox}" y1="${oy}" x2="${ox}" y2="${oy - plotH - 12}" stroke="#4f566b" stroke-width="1.6" />
            <polygon points="${ox},${oy - plotH - 18} ${ox - 4},${oy - plotH - 9} ${ox + 4},${oy - plotH - 9}" fill="#4f566b" />
            <text x="${ox + plotW + 16}" y="${oy + 18}" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#1c1e2a">x</text>
            <text x="${ox - 16}" y="${oy - plotH - 6}" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#1c1e2a">y</text>
            ${[2, 4, 6, 8]
              .map(
                (t) =>
                  `<line x1="${sx(t).toFixed(1)}" y1="${oy - 4}" x2="${sx(t).toFixed(1)}" y2="${oy + 4}" stroke="#8b90a0" />
                   <text x="${sx(t).toFixed(1)}" y="${oy + 17}" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10.5" fill="#626778">${t}</text>`
              )
              .join('')}
            ${curveSvg}
            <circle cx="${px.toFixed(1)}" cy="${py.toFixed(1)}" r="5.5" fill="${mode === 'direct' ? '#e06d38' : '#2d7a6e'}" stroke="#ffffff" stroke-width="2" />
            <rect x="${Math.min(295, Math.max(ox + 8, px + 10)).toFixed(1)}" y="${Math.max(24, py - 24).toFixed(1)}" width="112" height="22" rx="6" fill="#1c1e2a" />
            <text x="${(Math.min(295, Math.max(ox + 8, px + 10)) + 56).toFixed(1)}" y="${(Math.max(24, py - 24) + 15).toFixed(1)}" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10.5" font-weight="700" fill="#ffffff">(${fmtNum(res.x, 1)}, ${fmtNum(res.y, 2)})</text>

            <!-- Value Table -->
            <rect x="434" y="20" width="242" height="206" rx="10" fill="#ffffff" stroke="#e3e6ed" />
            <text x="555" y="40" text-anchor="middle" font-family="Manrope, sans-serif" font-size="11.5" font-weight="800" fill="#1c1e2a">${isBg ? 'Таблица на инварианта' : 'Invariant Value Table'}</text>
            <text x="480" y="56" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10.5" font-weight="700" fill="#626778">x</text>
            <text x="556" y="56" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10.5" font-weight="700" fill="#626778">y</text>
            <text x="630" y="56" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10.5" font-weight="700" fill="#2b5ca8">${mode === 'direct' ? 'y/x' : 'x·y'}</text>
            ${tableRows}
          </svg>
        `;
      }

      if (formulaEl) {
        const latex =
          mode === 'direct'
            ? `y = ${fmtNum(res.k, 1)} \\cdot x \\implies y(${fmtNum(res.x, 1)}) = ${fmtNum(res.y, 2)}, \\qquad \\frac{y}{x} = ${fmtNum(res.invariant, 2)} = k`
            : `y = \\frac{${fmtNum(res.k, 1)}}{x} \\implies y(${fmtNum(res.x, 1)}) = ${fmtNum(res.y, 2)}, \\qquad x \\cdot y = ${fmtNum(res.invariant, 2)} = k`;
        formulaEl.innerHTML = renderMath(`$$${latex}$$`);
      }

      if (noteEl) {
        const msg =
          mode === 'direct'
            ? isBg
              ? `При **пряка пропорционалност** правата минава през $(0, 0)$, а частното $\\frac{y}{x} = ${fmtNum(res.k, 1)}$ остава постоянно за всяка точка.`
              : `In **direct proportionality**, the line passes through $(0, 0)$ and the ratio $\\frac{y}{x} = ${fmtNum(res.k, 1)}$ stays constant everywhere.`
            : isBg
              ? `При **обратна пропорционалност** лицето на правоъгълника под всяка точка на хиперболата е точно $x \\cdot y = ${fmtNum(res.k, 1)}$ (закон на Бойл).`
              : `In **inverse proportionality**, the rectangle under every point on the hyperbola has constant area $x \\cdot y = ${fmtNum(res.k, 1)}$ (Boyle’s law).`;
        noteEl.innerHTML = renderLabNote(msg);
      }
    };

    modeBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        mode = btn.getAttribute('data-prop-mode') || 'direct';
        modeBtns.forEach((b) => b.classList.toggle('is-active', b === btn));
        syncSliderRange();
        update();
      });
    });

    [kEl, xEl].forEach((el) => el?.addEventListener('input', update));
    syncSliderRange();
    update();
    return null;
  }

  // 2. Simple & Compound Interest Lab
  if (type === 'interest-growth-lab') {
    const pEl = document.getElementById('mm-int-p');
    const rEl = document.getElementById('mm-int-r');
    const nEl = document.getElementById('mm-int-n');
    const pVal = document.getElementById('mm-int-p-val');
    const rVal = document.getElementById('mm-int-r-val');
    const nVal = document.getElementById('mm-int-n-val');
    const wrap = document.getElementById('mm-int-svg-wrap');
    const formulaEl = document.getElementById('mm-int-formula');
    const noteEl = document.getElementById('mm-int-note');
    const presetBtns = Array.from(document.querySelectorAll('[data-int-preset]'));

    const update = () => {
      const res = computeInterestGrowth(pEl?.value, rEl?.value, nEl?.value);
      if (pVal) pVal.textContent = String(res.principal);
      if (rVal) rVal.textContent = String(res.ratePct);
      if (nVal) nVal.textContent = String(res.years);

      const ox = 64;
      const oy = 212;
      const plotW = 390;
      const plotH = 168;
      const yMax = Math.max(res.compoundAmount * 1.12, res.principal * 1.5);
      const sx = (t) => ox + (t / res.years) * plotW;
      const sy = (v) => oy - (v / yMax) * plotH;

      const simplePts = res.series.map((pt) => `${sx(pt.year).toFixed(1)},${sy(pt.simple).toFixed(1)}`).join(' ');
      const compPts = res.series.map((pt) => `${sx(pt.year).toFixed(1)},${sy(pt.compound).toFixed(1)}`).join(' ');
      const bonusPoly = [
        ...res.series.map((pt) => `${sx(pt.year).toFixed(1)},${sy(pt.compound).toFixed(1)}`),
        ...[...res.series].reverse().map((pt) => `${sx(pt.year).toFixed(1)},${sy(pt.simple).toFixed(1)}`),
      ].join(' ');

      const lastSimpleY = sy(res.simpleAmount);
      const lastCompY = sy(res.compoundAmount);
      const lastX = sx(res.years);

      if (wrap) {
        wrap.innerHTML = `
          <svg class="mm-lab-svg" viewBox="0 0 690 250" role="img" aria-label="${isBg ? 'Сравнение на проста и сложна лихва' : 'Simple vs compound interest chart'}">
            <rect width="690" height="250" rx="10" fill="#f7f8fa" stroke="#e3e6ed" />
            <!-- Axes -->
            <line x1="${ox}" y1="${oy}" x2="${ox + plotW + 14}" y2="${oy}" stroke="#4f566b" stroke-width="1.6" />
            <line x1="${ox}" y1="${oy}" x2="${ox}" y2="${oy - plotH - 12}" stroke="#4f566b" stroke-width="1.6" />
            <!-- Baseline principal -->
            <line x1="${ox}" y1="${sy(res.principal).toFixed(1)}" x2="${ox + plotW}" y2="${sy(res.principal).toFixed(1)}" stroke="#b9c0d0" stroke-width="1.2" stroke-dasharray="4 3" />
            <text x="${ox - 6}" y="${(sy(res.principal) + 4).toFixed(1)}" text-anchor="end" font-family="IBM Plex Mono, monospace" font-size="10" fill="#626778">P</text>
            <!-- Shaded interest-on-interest area -->
            <polygon points="${bonusPoly}" fill="rgba(224,109,56,0.16)" />
            <!-- Simple line & Compound curve -->
            <polyline points="${simplePts}" fill="none" stroke="#2d7a6e" stroke-width="2.4" stroke-dasharray="6 4" />
            <polyline points="${compPts}" fill="none" stroke="#e06d38" stroke-width="3" />
            <!-- Endpoints -->
            <circle cx="${lastX.toFixed(1)}" cy="${lastSimpleY.toFixed(1)}" r="4.8" fill="#2d7a6e" stroke="#ffffff" stroke-width="1.6" />
            <circle cx="${lastX.toFixed(1)}" cy="${lastCompY.toFixed(1)}" r="5.2" fill="#e06d38" stroke="#ffffff" stroke-width="1.6" />
            <text x="${ox}" y="${oy + 18}" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10.5" fill="#626778">0</text>
            <text x="${(ox + plotW / 2).toFixed(1)}" y="${oy + 18}" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10.5" fill="#626778">${Math.round(res.years / 2)}</text>
            <text x="${lastX.toFixed(1)}" y="${oy + 18}" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10.5" font-weight="700" fill="#1c1e2a">${res.years} ${isBg ? 'г.' : 'yr'}</text>

            <!-- Summary KPI Panel -->
            <rect x="482" y="20" width="190" height="206" rx="10" fill="#ffffff" stroke="#e3e6ed" />
            <text x="577" y="42" text-anchor="middle" font-family="Manrope, sans-serif" font-size="11.5" font-weight="800" fill="#1c1e2a">${isBg ? `След ${res.years} години` : `After ${res.years} years`}</text>
            <rect x="496" y="54" width="162" height="44" rx="7" fill="#fef3ec" stroke="#e06d38" />
            <text x="577" y="71" text-anchor="middle" font-family="Manrope, sans-serif" font-size="10" font-weight="700" fill="#c45624">${isBg ? 'Сложна лихва Cₙ' : 'Compound Cₙ'}</text>
            <text x="577" y="90" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="13.5" font-weight="800" fill="#c45624">${fmtNum(res.compoundAmount, 2)}</text>

            <rect x="496" y="106" width="162" height="44" rx="7" fill="#eef7f5" stroke="#2d7a6e" />
            <text x="577" y="123" text-anchor="middle" font-family="Manrope, sans-serif" font-size="10" font-weight="700" fill="#2d7a6e">${isBg ? 'Проста лихва Sₙ' : 'Simple Sₙ'}</text>
            <text x="577" y="142" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="13.5" font-weight="800" fill="#2d7a6e">${fmtNum(res.simpleAmount, 2)}</text>

            <rect x="496" y="158" width="162" height="54" rx="7" fill="#1c1e2a" />
            <text x="577" y="177" text-anchor="middle" font-family="Manrope, sans-serif" font-size="10" font-weight="700" fill="#cfd3df">${isBg ? 'Лихва върху лихвата' : 'Interest-on-interest'}</text>
            <text x="577" y="197" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="13" font-weight="800" fill="#86e3d3">+${fmtNum(res.bonus, 2)}</text>
          </svg>
        `;
      }

      if (formulaEl) {
        const latex = `S_{${res.years}} = ${res.principal}(1 + ${fmtNum(res.r, 2)} \\cdot ${res.years}) = ${fmtNum(res.simpleAmount, 2)}, \\qquad C_{${res.years}} = ${res.principal}(1 + ${fmtNum(res.r, 2)})^{${res.years}} = ${fmtNum(res.compoundAmount, 2)}`;
        formulaEl.innerHTML = renderMath(`$$${latex}$$`);
      }

      if (noteEl) {
        const msg = isBg
          ? `Сложната лихва печели **+${fmtNum(res.bonus, 2)}** допълнително над простата. По **правилото на $72$** капиталът се удвоява за $\\frac{72}{${res.ratePct}} \\approx ${res.rule72}$ г. (точно: $${res.exactDoubling}$ г.).`
          : `Compound interest earns **+${fmtNum(res.bonus, 2)}** extra over simple interest. By the **Rule of $72$**, capital doubles in $\\frac{72}{${res.ratePct}} \\approx ${res.rule72}$ yrs (exact: $${res.exactDoubling}$ yrs).`;
        noteEl.innerHTML = renderLabNote(msg);
      }
    };

    presetBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const [p, r, n] = (btn.getAttribute('data-int-preset') || '1000,10,12').split(',');
        if (pEl) pEl.value = p;
        if (rEl) rEl.value = r;
        if (nEl) nEl.value = n;
        presetBtns.forEach((b) => b.classList.toggle('is-active', b === btn));
        update();
      });
    });

    [pEl, rEl, nEl].forEach((el) => el?.addEventListener('input', update));
    update();
    return null;
  }

  // 3. Compass & Straightedge Constructions Lab
  if (type === 'compass-constructions-lab') {
    const stepEl = document.getElementById('mm-comp-step');
    const stepVal = document.getElementById('mm-comp-step-val');
    const wrap = document.getElementById('mm-comp-svg-wrap');
    const formulaEl = document.getElementById('mm-comp-formula');
    const noteEl = document.getElementById('mm-comp-note');
    const kindBtns = Array.from(document.querySelectorAll('[data-comp-kind]'));

    let kind = 'perp-bisector';

    const update = () => {
      const res = computeCompassConstruction(kind, stepEl?.value);
      if (stepVal) stepVal.textContent = String(res.step);

      let drawing = '';
      let stepDescBg = '';
      let stepDescEn = '';
      let latex = '';

      if (res.kind === 'perp-bisector') {
        const { A, B, M, P, Q } = res.points;
        const R = res.radius;
        drawing = `
          <line x1="${A.x}" y1="${A.y}" x2="${B.x}" y2="${B.y}" stroke="#1c1e2a" stroke-width="2.8" />
          <circle cx="${A.x}" cy="${A.y}" r="4.5" fill="#1c1e2a" />
          <circle cx="${B.x}" cy="${B.y}" r="4.5" fill="#1c1e2a" />
          <text x="${A.x - 16}" y="${A.y + 5}" font-family="IBM Plex Mono, monospace" font-size="13" font-weight="800" fill="#1c1e2a">A</text>
          <text x="${B.x + 12}" y="${B.y + 5}" font-family="IBM Plex Mono, monospace" font-size="13" font-weight="800" fill="#1c1e2a">B</text>
          ${res.step >= 2 ? `<circle cx="${A.x}" cy="${A.y}" r="${R}" fill="none" stroke="#e06d38" stroke-width="1.6" stroke-dasharray="5 4" opacity="0.85" />` : ''}
          ${res.step >= 3 ? `<circle cx="${B.x}" cy="${B.y}" r="${R}" fill="none" stroke="#2d7a6e" stroke-width="1.6" stroke-dasharray="5 4" opacity="0.85" />` : ''}
          ${
            res.step >= 3
              ? `<circle cx="${P.x}" cy="${P.y}" r="4.5" fill="#c45624" /><text x="${P.x + 10}" y="${P.y - 4}" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="800" fill="#c45624">P</text>
                 <circle cx="${Q.x}" cy="${Q.y}" r="4.5" fill="#c45624" /><text x="${Q.x + 10}" y="${Q.y + 14}" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="800" fill="#c45624">Q</text>`
              : ''
          }
          ${
            res.step >= 4
              ? `<polygon points="${A.x},${A.y} ${P.x},${P.y} ${B.x},${B.y} ${Q.x},${Q.y}" fill="rgba(45,122,110,0.08)" stroke="#2b5ca8" stroke-width="1.1" stroke-dasharray="3 3" />
                 <line x1="${P.x}" y1="${P.y - 14}" x2="${Q.x}" y2="${Q.y + 14}" stroke="#2b5ca8" stroke-width="2.6" />
                 <rect x="${M.x}" y="${M.y - 12}" width="12" height="12" fill="none" stroke="#2b5ca8" stroke-width="1.5" />
                 <circle cx="${M.x}" cy="${M.y}" r="4" fill="#2b5ca8" />
                 <text x="${M.x - 16}" y="${M.y + 16}" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="800" fill="#2b5ca8">M</text>`
              : ''
          }
        `;
        const stepsBg = [
          'Стъпка 1: Дадена е отсечка $AB$. Избираме радиус $R > \\frac{AB}{2}$.',
          'Стъпка 2: Чертаем дъга $k(A, R)$ с център точка $A$.',
          'Стъпка 3: С **същия радиус $R$** чертаем $k(B, R)$, получавайки пресечните точки $P$ и $Q$.',
          'Стъпка 4: Прокарваме правата $PQ$: ромбът $APBQ$ гарантира $AM = MB$ и $PQ \\perp AB$ ($90^\\circ$).',
        ];
        const stepsEn = [
          'Step 1: Start with segment $AB$ and choose compass radius $R > \\frac{AB}{2}$.',
          'Step 2: Draw arc $k(A, R)$ centered at $A$.',
          'Step 3: Keep the **same radius $R$** and draw $k(B, R)$, locating intersections $P$ and $Q$.',
          'Step 4: Join $PQ$: rhombus $APBQ$ guarantees $AM = MB$ and $PQ \\perp AB$ ($90^\\circ$).',
        ];
        stepDescBg = stepsBg[res.step - 1];
        stepDescEn = stepsEn[res.step - 1];
        latex = `AP = BP = AQ = BQ = R \\implies \\triangle APQ \\cong \\triangle BPQ \\implies PQ \\perp AB,\\, AM = MB`;
      } else if (res.kind === 'angle-bisector') {
        const { O, M, N, K } = res.points;
        const rayLen = 280;
        const rad = (res.angleDeg * Math.PI) / 180;
        const rx2 = O.x + rayLen * Math.cos(rad);
        const ry2 = O.y - rayLen * Math.sin(rad);
        drawing = `
          <line x1="${O.x}" y1="${O.y}" x2="${O.x + rayLen}" y2="${O.y}" stroke="#1c1e2a" stroke-width="2.6" />
          <line x1="${O.x}" y1="${O.y}" x2="${rx2.toFixed(1)}" y2="${ry2.toFixed(1)}" stroke="#1c1e2a" stroke-width="2.6" />
          <circle cx="${O.x}" cy="${O.y}" r="4.5" fill="#1c1e2a" />
          <text x="${O.x - 18}" y="${O.y + 6}" font-family="IBM Plex Mono, monospace" font-size="13" font-weight="800" fill="#1c1e2a">O</text>
          ${
            res.step >= 2
              ? `<path d="M ${M.x} ${M.y} A ${res.radius} ${res.radius} 0 0 0 ${N.x} ${N.y}" fill="none" stroke="#e06d38" stroke-width="2" stroke-dasharray="5 3" />
                 <circle cx="${M.x}" cy="${M.y}" r="4.2" fill="#e06d38" /><text x="${M.x - 4}" y="${M.y + 18}" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="800" fill="#c45624">M</text>
                 <circle cx="${N.x}" cy="${N.y}" r="4.2" fill="#e06d38" /><text x="${N.x - 16}" y="${N.y - 6}" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="800" fill="#c45624">N</text>`
              : ''
          }
          ${
            res.step >= 3
              ? `<circle cx="${M.x}" cy="${M.y}" r="${res.arcRadius2}" fill="none" stroke="#2d7a6e" stroke-width="1.5" stroke-dasharray="4 3" opacity="0.8" />
                 <circle cx="${N.x}" cy="${N.y}" r="${res.arcRadius2}" fill="none" stroke="#2d7a6e" stroke-width="1.5" stroke-dasharray="4 3" opacity="0.8" />
                 <circle cx="${K.x}" cy="${K.y}" r="5" fill="#2d7a6e" /><text x="${K.x + 10}" y="${K.y + 4}" font-family="IBM Plex Mono, monospace" font-size="12.5" font-weight="800" fill="#2d7a6e">K</text>`
              : ''
          }
          ${
            res.step >= 4
              ? `<polygon points="${O.x},${O.y} ${M.x},${M.y} ${K.x},${K.y} ${N.x},${N.y}" fill="rgba(43,92,168,0.09)" stroke="#2b5ca8" stroke-width="1.1" stroke-dasharray="3 3" />
                 <line x1="${O.x}" y1="${O.y}" x2="${(K.x + 42).toFixed(1)}" y2="${(K.y - 26).toFixed(1)}" stroke="#2b5ca8" stroke-width="2.8" />
                 <text x="${O.x + 76}" y="${O.y - 12}" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="800" fill="#2b5ca8">${res.halfAngleDeg}°</text>
                 <text x="${O.x + 56}" y="${O.y - 46}" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="800" fill="#2b5ca8">${res.halfAngleDeg}°</text>`
              : ''
          }
        `;
        const stepsBg = [
          `Стъпка 1: Даден е ъгъл $\\angle AOB = ${res.angleDeg}^\\circ$ с връх $O$.`,
          'Стъпка 2: С дъга $k(O, r)$ засичаме двете рамена в точки $M$ и $N$ ($OM = ON$).',
          'Стъпка 3: С две равни дъги от $M$ и $N$ намираме точка $K$ ($MK = NK$).',
          `Стъпка 4: Лъчът $OK$ дели ъгъла на две равни части от по **$${res.halfAngleDeg}^\\circ$** (по 3-ти признак SSS).`,
        ];
        const stepsEn = [
          `Step 1: Start with angle $\\angle AOB = ${res.angleDeg}^\\circ$ at vertex $O$.`,
          'Step 2: Draw arc $k(O, r)$ cutting both rays at $M$ and $N$ ($OM = ON$).',
          'Step 3: Draw equal arcs from $M$ and $N$ meeting at $K$ ($MK = NK$).',
          `Step 4: Ray $OK$ splits the angle into two equal **$${res.halfAngleDeg}^\\circ$** halves via SSS congruence.`,
        ];
        stepDescBg = stepsBg[res.step - 1];
        stepDescEn = stepsEn[res.step - 1];
        latex = `OM = ON,\\, MK = NK \\implies \\triangle OMK \\cong \\triangle ONK \\implies \\angle MOK = \\angle NOK = ${res.halfAngleDeg}^\\circ`;
      } else {
        const { A, B, C } = res.points;
        const R = res.radius;
        drawing = `
          <line x1="${A.x}" y1="${A.y}" x2="${B.x}" y2="${B.y}" stroke="#1c1e2a" stroke-width="2.8" />
          <circle cx="${A.x}" cy="${A.y}" r="4.5" fill="#1c1e2a" />
          <circle cx="${B.x}" cy="${B.y}" r="4.5" fill="#1c1e2a" />
          <text x="${A.x - 16}" y="${A.y + 6}" font-family="IBM Plex Mono, monospace" font-size="13" font-weight="800" fill="#1c1e2a">A</text>
          <text x="${B.x + 12}" y="${B.y + 6}" font-family="IBM Plex Mono, monospace" font-size="13" font-weight="800" fill="#1c1e2a">B</text>
          ${res.step >= 2 ? `<path d="M ${B.x} ${B.y} A ${R} ${R} 0 0 0 ${A.x + 35} ${A.y - R + 12}" fill="none" stroke="#e06d38" stroke-width="1.8" stroke-dasharray="5 3" />` : ''}
          ${res.step >= 3 ? `<path d="M ${A.x} ${A.y} A ${R} ${R} 0 0 1 ${B.x - 35} ${B.y - R + 12}" fill="none" stroke="#2d7a6e" stroke-width="1.8" stroke-dasharray="5 3" />` : ''}
          ${res.step >= 3 ? `<circle cx="${C.x}" cy="${C.y}" r="5" fill="#c45624" /><text x="${C.x + 10}" y="${C.y - 4}" font-family="IBM Plex Mono, monospace" font-size="13" font-weight="800" fill="#c45624">C</text>` : ''}
          ${
            res.step >= 4
              ? `<polygon points="${A.x},${A.y} ${B.x},${B.y} ${C.x},${C.y}" fill="rgba(224,109,56,0.12)" stroke="#2b5ca8" stroke-width="2.4" />
                 <text x="${A.x + 28}" y="${A.y - 10}" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="800" fill="#2b5ca8">60°</text>
                 <text x="${B.x - 46}" y="${B.y - 10}" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="800" fill="#2b5ca8">60°</text>
                 <text x="${C.x - 10}" y="${C.y + 28}" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="800" fill="#2b5ca8">60°</text>`
              : ''
          }
        `;
        const stepsBg = [
          'Стъпка 1: Чертаем базовата отсечка $AB$.',
          'Стъпка 2: С радиус $R = AB$ чертаем дъга $k(A, AB)$.',
          'Стъпка 3: С радиус $R = AB$ чертаем дъга $k(B, AB)$, пресичаща първата в точка $C$.',
          'Стъпка 4: Свързваме $AC$ и $BC$: получаваме $AB = AC = BC$ и точен ъгъл **$60^\\circ$** без транспортир!',
        ];
        const stepsEn = [
          'Step 1: Draw the base segment $AB$.',
          'Step 2: Draw arc $k(A, AB)$ with compass set to $R = AB$.',
          'Step 3: Draw arc $k(B, AB)$ meeting the first arc at $C$.',
          'Step 4: Connect $AC$ and $BC$: all three sides equal $AB$, yielding an exact **$60^\\circ$** angle without a protractor!',
        ];
        stepDescBg = stepsBg[res.step - 1];
        stepDescEn = stepsEn[res.step - 1];
        latex = `AC = AB,\\, BC = AB \\implies \\triangle ABC \\text{ ${isBg ? 'равностранен' : 'equilateral'}} \\implies \\angle A = \\angle B = \\angle C = 60^\\circ`;
      }

      if (wrap) {
        wrap.innerHTML = `
          <svg class="mm-lab-svg" viewBox="0 0 690 264" role="img" aria-label="${isBg ? 'Построение с линийка и пергел' : 'Compass and straightedge construction'}">
            <rect width="690" height="264" rx="10" fill="#f7f8fa" stroke="#e3e6ed" />
            <clipPath id="mm-comp-clip"><rect x="16" y="14" width="464" height="236" rx="8" /></clipPath>
            <rect x="16" y="14" width="464" height="236" rx="8" fill="#ffffff" stroke="#e3e6ed" />
            <g clip-path="url(#mm-comp-clip)">${drawing}</g>

            <!-- Step Checklist Panel -->
            <rect x="494" y="14" width="180" height="236" rx="10" fill="#ffffff" stroke="#e3e6ed" />
            <text x="584" y="38" text-anchor="middle" font-family="Manrope, sans-serif" font-size="11.5" font-weight="800" fill="#1c1e2a">${isBg ? 'Стъпки на пергела' : 'Compass Steps'}</text>
            ${[1, 2, 3, 4]
              .map((s) => {
                const done = s <= res.step;
                const active = s === res.step;
                const y = 52 + (s - 1) * 46;
                const labelsBg = ['1. База', '2. Първа дъга', '3. Пресичане', '4. Права и ≅'];
                const labelsEn = ['1. Base', '2. First arc', '3. Intersect', '4. Line & ≅'];
                return `
                  <rect x="506" y="${y}" width="156" height="36" rx="7" fill="${active ? '#fef3ec' : done ? '#eef7f5' : '#f7f8fa'}" stroke="${active ? '#e06d38' : done ? '#2d7a6e' : '#e3e6ed'}" />
                  <text x="584" y="${y + 22}" text-anchor="middle" font-family="Manrope, sans-serif" font-size="11.5" font-weight="700" fill="${active ? '#c45624' : done ? '#2d7a6e' : '#8b90a0'}">${isBg ? labelsBg[s - 1] : labelsEn[s - 1]}</text>
                `;
              })
              .join('')}
          </svg>
        `;
      }

      if (formulaEl) formulaEl.innerHTML = renderMath(`$$${latex}$$`);
      if (noteEl) noteEl.innerHTML = renderLabNote(isBg ? stepDescBg : stepDescEn);
    };

    kindBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        kind = btn.getAttribute('data-comp-kind') || 'perp-bisector';
        kindBtns.forEach((b) => b.classList.toggle('is-active', b === btn));
        if (stepEl) stepEl.value = '4';
        update();
      });
    });

    stepEl?.addEventListener('input', update);
    update();
    return null;
  }

  // 4. Thales & Midsegment Lab
  if (type === 'thales-midsegment-lab') {
    const p1El = document.getElementById('mm-thal-p1');
    const p2El = document.getElementById('mm-thal-p2');
    const p3El = document.getElementById('mm-thal-p3');
    const l1 = document.getElementById('mm-thal-l1');
    const l2 = document.getElementById('mm-thal-l2');
    const l3 = document.getElementById('mm-thal-l3');
    const wrap = document.getElementById('mm-thal-svg-wrap');
    const formulaEl = document.getElementById('mm-thal-formula');
    const noteEl = document.getElementById('mm-thal-note');
    const modeBtns = Array.from(document.querySelectorAll('[data-thal-mode]'));

    let mode = 'thales';

    const syncControls = () => {
      if (!p1El || !p2El || !p3El) return;
      if (mode === 'thales') {
        p1El.min = '2'; p1El.max = '10'; p1El.value = '4';
        p2El.min = '2'; p2El.max = '10'; p2El.value = '6';
        p3El.min = '2'; p3El.max = '12'; p3El.value = '6';
      } else {
        p1El.min = '8'; p1El.max = '20'; p1El.value = '14';
        p2El.min = '2'; p2El.max = '14'; p2El.value = '6';
        p3El.min = '2'; p3El.max = '10'; p3El.value = '5';
      }
    };

    const update = () => {
      const res = computeThalesMidsegment(mode, p1El?.value, p2El?.value, p3El?.value);
      if (mode === 'thales') {
        if (l1) l1.innerHTML = `OA: <strong class="mm-lab-val">${res.oa}</strong>`;
        if (l2) l2.innerHTML = `AB: <strong class="mm-lab-val">${res.ab}</strong>`;
        if (l3) l3.innerHTML = `${formatHtmlPrimes('OA′')}: <strong class="mm-lab-val">${res.oap}</strong>`;

        const ox = 72;
        const oy = 132;
        const total1 = res.oa + res.ab;
        const frac = res.oa / total1;
        const bx = 420;
        const by = 42;
        const bpx = 420;
        const bpy = 216;
        const ax = ox + (bx - ox) * frac;
        const ay = oy + (by - oy) * frac;
        const apx = ox + (bpx - ox) * frac;
        const apy = oy + (bpy - oy) * frac;

        if (wrap) {
          wrap.innerHTML = formatSvgPrimes(`
            <svg class="mm-lab-svg" viewBox="0 0 690 254" role="img" aria-label="${isBg ? 'Теорема на Талес' : 'Thales Intercept Theorem'}">
              <rect width="690" height="254" rx="10" fill="#f7f8fa" stroke="#e3e6ed" />
              <rect x="16" y="16" width="436" height="222" rx="8" fill="#ffffff" stroke="#e3e6ed" />
              <!-- Two rays from O -->
              <line x1="${ox}" y1="${oy}" x2="${bx + 18}" y2="${by - 5}" stroke="#1c1e2a" stroke-width="2.2" />
              <line x1="${ox}" y1="${oy}" x2="${bpx + 18}" y2="${bpy + 4}" stroke="#1c1e2a" stroke-width="2.2" />
              <!-- Parallel lines AA' and BB' -->
              <line x1="${ax.toFixed(1)}" y1="${(ay - 12).toFixed(1)}" x2="${apx.toFixed(1)}" y2="${(apy + 12).toFixed(1)}" stroke="#e06d38" stroke-width="2.8" />
              <line x1="${bx}" y1="${by - 12}" x2="${bpx}" y2="${bpy + 12}" stroke="#2d7a6e" stroke-width="2.8" />
              <!-- Dots -->
              <circle cx="${ox}" cy="${oy}" r="4.5" fill="#1c1e2a" /><text x="${ox - 18}" y="${oy + 5}" font-family="IBM Plex Mono, monospace" font-size="13" font-weight="800" fill="#1c1e2a">O</text>
              <circle cx="${ax.toFixed(1)}" cy="${ay.toFixed(1)}" r="4.5" fill="#e06d38" /><text x="${(ax - 12).toFixed(1)}" y="${(ay - 12).toFixed(1)}" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="800" fill="#c45624">A</text>
              <circle cx="${bx}" cy="${by}" r="4.5" fill="#2d7a6e" /><text x="${bx - 6}" y="${by - 14}" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="800" fill="#2d7a6e">B</text>
              <circle cx="${apx.toFixed(1)}" cy="${apy.toFixed(1)}" r="4.5" fill="#e06d38" /><text x="${(apx - 16).toFixed(1)}" y="${(apy + 22).toFixed(1)}" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="800" fill="#c45624">A′</text>
              <circle cx="${bpx}" cy="${bpy}" r="4.5" fill="#2d7a6e" /><text x="${bpx - 6}" y="${bpy + 20}" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="800" fill="#2d7a6e">B′</text>
              <!-- Segment labels -->
              <text x="${((ox + ax) / 2 - 8).toFixed(1)}" y="${((oy + ay) / 2 - 10).toFixed(1)}" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="800" fill="#c45624">${res.oa}</text>
              <text x="${((ax + bx) / 2).toFixed(1)}" y="${((ay + by) / 2 - 10).toFixed(1)}" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="800" fill="#2d7a6e">${res.ab}</text>
              <text x="${((ox + apx) / 2 - 8).toFixed(1)}" y="${((oy + apy) / 2 + 18).toFixed(1)}" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="800" fill="#c45624">${res.oap}</text>
              <text x="${((apx + bpx) / 2).toFixed(1)}" y="${((apy + bpy) / 2 + 18).toFixed(1)}" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="800" fill="#2b5ca8">${fmtNum(res.abp, 2)}</text>

              <!-- Right readout card -->
              <rect x="468" y="16" width="206" height="222" rx="10" fill="#ffffff" stroke="#e3e6ed" />
              <text x="571" y="42" text-anchor="middle" font-family="Manrope, sans-serif" font-size="12" font-weight="800" fill="#1c1e2a">AA′ ∥ BB′</text>
              <rect x="484" y="56" width="174" height="46" rx="7" fill="#fef3ec" stroke="#e06d38" />
              <text x="571" y="75" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="#c45624">OA / AB = ${res.oa} / ${res.ab}</text>
              <text x="571" y="93" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12.5" font-weight="800" fill="#c45624">= ${fmtNum(res.ratio, 3)}</text>
              <rect x="484" y="112" width="174" height="46" rx="7" fill="#eef7f5" stroke="#2d7a6e" />
              <text x="571" y="131" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="#2d7a6e">OA′ / A′B′ = ${res.oap} / ${fmtNum(res.abp, 2)}</text>
              <text x="571" y="149" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12.5" font-weight="800" fill="#2d7a6e">= ${fmtNum(res.ratio, 3)}</text>
              <rect x="484" y="168" width="174" height="54" rx="7" fill="#1c1e2a" />
              <text x="571" y="189" text-anchor="middle" font-family="Manrope, sans-serif" font-size="10.5" font-weight="700" fill="#cfd3df">${isBg ? 'Изчислена отсечка A′B′' : 'Computed segment A′B′'}</text>
              <text x="571" y="210" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="14" font-weight="800" fill="#86e3d3">A′B′ = ${fmtNum(res.abp, 2)}</text>
            </svg>
          `);
        }

        if (formulaEl) {
          formulaEl.innerHTML = renderMath(
            `$$\\frac{OA}{AB} = \\frac{OA'}{A'B'} \\implies \\frac{${res.oa}}{${res.ab}} = \\frac{${res.oap}}{A'B'} \\implies A'B' = ${fmtNum(res.abp, 2)}$$`
          );
        }
        if (noteEl) {
          const msg = isBg
            ? `Успоредните прави $AA' \\parallel BB'$ запазват отношението $\\frac{OA}{AB} = \\frac{OA'}{A'B'} = ${fmtNum(res.ratio, 3)}$ и коефициента на подобие $k = \\frac{OA}{OB} = ${fmtNum(res.scaleK, 3)}$.`
            : `Parallel lines $AA' \\parallel BB'$ preserve the ratio $\\frac{OA}{AB} = \\frac{OA'}{A'B'} = ${fmtNum(res.ratio, 3)}$ and similarity scale $k = \\frac{OA}{OB} = ${fmtNum(res.scaleK, 3)}$.`;
          noteEl.innerHTML = renderLabNote(msg);
        }
      } else {
        if (l1) l1.innerHTML = `${isBg ? 'Долна основа a' : 'Bottom base a'}: <strong class="mm-lab-val">${res.a}</strong>`;
        if (l2) l2.innerHTML = `${isBg ? 'Горна основа b' : 'Top base b'}: <strong class="mm-lab-val">${res.b}</strong>`;
        if (l3) l3.innerHTML = `${isBg ? 'Височина h' : 'Height h'}: <strong class="mm-lab-val">${res.h}</strong>`;

        const cx = 234;
        const scale = 15;
        const yBot = 204;
        const yTop = Math.max(46, yBot - res.h * 14);
        const ax1 = cx - (res.a * scale) / 2;
        const ax2 = cx + (res.a * scale) / 2;
        const bx1 = cx - (res.b * scale) / 2 - 12;
        const bx2 = cx + (res.b * scale) / 2 - 12;
        const mx1 = (ax1 + bx1) / 2;
        const mx2 = (ax2 + bx2) / 2;
        const my = (yBot + yTop) / 2;
        // Diagonal midpoints along MN
        const pX = (ax1 + bx2) / 2;
        const qX = (ax2 + bx1) / 2;

        if (wrap) {
          wrap.innerHTML = `
            <svg class="mm-lab-svg" viewBox="0 0 690 254" role="img" aria-label="${isBg ? 'Средна отсечка на трапец' : 'Trapezoid midsegment diagram'}">
              <rect width="690" height="254" rx="10" fill="#f7f8fa" stroke="#e3e6ed" />
              <rect x="16" y="16" width="436" height="222" rx="8" fill="#ffffff" stroke="#e3e6ed" />
              <polygon points="${ax1.toFixed(1)},${yBot} ${ax2.toFixed(1)},${yBot} ${bx2.toFixed(1)},${yTop} ${bx1.toFixed(1)},${yTop}" fill="rgba(45,122,110,0.08)" stroke="#1c1e2a" stroke-width="2.2" />
              <!-- Diagonals -->
              <line x1="${ax1.toFixed(1)}" y1="${yBot}" x2="${bx2.toFixed(1)}" y2="${yTop}" stroke="#9aa1b4" stroke-width="1.3" stroke-dasharray="4 3" />
              <line x1="${ax2.toFixed(1)}" y1="${yBot}" x2="${bx1.toFixed(1)}" y2="${yTop}" stroke="#9aa1b4" stroke-width="1.3" stroke-dasharray="4 3" />
              <!-- Midsegment MN -->
              <line x1="${mx1.toFixed(1)}" y1="${my.toFixed(1)}" x2="${mx2.toFixed(1)}" y2="${my.toFixed(1)}" stroke="#e06d38" stroke-width="3" />
              <!-- Segment between diagonal midpoints -->
              <line x1="${pX.toFixed(1)}" y1="${my.toFixed(1)}" x2="${qX.toFixed(1)}" y2="${my.toFixed(1)}" stroke="#2b5ca8" stroke-width="4.5" />
              <circle cx="${mx1.toFixed(1)}" cy="${my.toFixed(1)}" r="4.2" fill="#e06d38" />
              <circle cx="${mx2.toFixed(1)}" cy="${my.toFixed(1)}" r="4.2" fill="#e06d38" />
              <text x="${(mx1 - 16).toFixed(1)}" y="${(my + 4).toFixed(1)}" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="800" fill="#c45624">M</text>
              <text x="${(mx2 + 8).toFixed(1)}" y="${(my + 4).toFixed(1)}" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="800" fill="#c45624">N</text>
              <text x="${((bx1 + bx2) / 2).toFixed(1)}" y="${yTop - 8}" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="800" fill="#1c1e2a">b = ${res.b}</text>
              <text x="${cx}" y="${yBot + 18}" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="800" fill="#1c1e2a">a = ${res.a}</text>
              <text x="${((mx1 + mx2) / 2).toFixed(1)}" y="${(my - 8).toFixed(1)}" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="800" fill="#c45624">MN = ${fmtNum(res.midsegment, 2)}</text>

              <!-- Right readout card -->
              <rect x="468" y="16" width="206" height="222" rx="10" fill="#ffffff" stroke="#e3e6ed" />
              <text x="571" y="42" text-anchor="middle" font-family="Manrope, sans-serif" font-size="12" font-weight="800" fill="#1c1e2a">${isBg ? 'Трапец и средна отсечка' : 'Trapezoid Midsegment'}</text>
              <rect x="484" y="56" width="174" height="46" rx="7" fill="#fef3ec" stroke="#e06d38" />
              <text x="571" y="74" text-anchor="middle" font-family="Manrope, sans-serif" font-size="10" font-weight="700" fill="#c45624">MN = (a + b) / 2</text>
              <text x="571" y="93" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="13.5" font-weight="800" fill="#c45624">${fmtNum(res.midsegment, 2)}</text>
              <rect x="484" y="112" width="174" height="46" rx="7" fill="#e6edf8" stroke="#2b5ca8" />
              <text x="571" y="130" text-anchor="middle" font-family="Manrope, sans-serif" font-size="10" font-weight="700" fill="#2b5ca8">${isBg ? 'Между диагоналите |a−b|/2' : 'Between diagonals |a−b|/2'}</text>
              <text x="571" y="149" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="13.5" font-weight="800" fill="#2b5ca8">${fmtNum(res.diagMidSegment, 2)}</text>
              <rect x="484" y="168" width="174" height="54" rx="7" fill="#1c1e2a" />
              <text x="571" y="189" text-anchor="middle" font-family="Manrope, sans-serif" font-size="10.5" font-weight="700" fill="#cfd3df">${isBg ? 'Лице S = MN · h' : 'Area S = MN · h'}</text>
              <text x="571" y="210" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="14" font-weight="800" fill="#86e3d3">S = ${fmtNum(res.area, 2)}</text>
            </svg>
          `;
        }

        if (formulaEl) {
          formulaEl.innerHTML = renderMath(
            `$$MN = \\frac{${res.a} + ${res.b}}{2} = ${fmtNum(res.midsegment, 2)}, \\qquad PQ = \\frac{|${res.a} - ${res.b}|}{2} = ${fmtNum(res.diagMidSegment, 2)}, \\qquad S = MN \\cdot h = ${fmtNum(res.area, 2)}$$`
          );
        }
        if (noteEl) {
          const msg = isBg
            ? `Средната отсечка $MN$ е успоредна на основите и равна на средното им аритметично, а синята отсечка между средите на диагоналите има дължина $\\frac{|a - b|}{2} = ${fmtNum(res.diagMidSegment, 2)}$.`
            : `Midsegment $MN$ is parallel to both bases and equals their average, while the blue segment joining the diagonal midpoints has length $\\frac{|a - b|}{2} = ${fmtNum(res.diagMidSegment, 2)}$.`;
          noteEl.innerHTML = renderLabNote(msg);
        }
      }
    };

    modeBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        mode = btn.getAttribute('data-thal-mode') || 'thales';
        modeBtns.forEach((b) => b.classList.toggle('is-active', b === btn));
        syncControls();
        update();
      });
    });

    [p1El, p2El, p3El].forEach((el) => el?.addEventListener('input', update));
    syncControls();
    update();
    return null;
  }

  // 5. Linear Function & Graph Lab
  if (type === 'linear-function-lab') {
    const aEl = document.getElementById('mm-lin-a');
    const bEl = document.getElementById('mm-lin-b');
    const aVal = document.getElementById('mm-lin-a-val');
    const bVal = document.getElementById('mm-lin-b-val');
    const wrap = document.getElementById('mm-lin-svg-wrap');
    const formulaEl = document.getElementById('mm-lin-formula');
    const noteEl = document.getElementById('mm-lin-note');
    const presetBtns = Array.from(document.querySelectorAll('[data-lin-preset]'));

    const update = () => {
      const res = computeLinearFunction(aEl?.value, bEl?.value);
      if (aVal) aVal.textContent = fmtNum(res.a, 1);
      if (bVal) bVal.textContent = fmtNum(res.b, 1);

      const cx = 236;
      const cy = 128;
      const unit = 28; // x in [-6, 6], y in [-4, 4]
      const sx = (vx) => cx + vx * unit;
      const sy = (vy) => cy - vy * unit;

      const xMin = -6.5;
      const xMax = 6.5;
      const y1 = res.a * xMin + res.b;
      const y2 = res.a * xMax + res.b;

      const triSvg =
        res.xIntercept !== null && Math.abs(res.b) > 0.01 && Math.abs(res.xIntercept) <= 6.2
          ? `<polygon points="${cx},${cy} ${sx(res.xIntercept).toFixed(1)},${cy} ${cx},${sy(res.b).toFixed(1)}" fill="rgba(45,122,110,0.14)" stroke="#2d7a6e" stroke-width="1.2" />`
          : '';

      // Slope step triangle from x=0 to x=1 (clamped inside view)
      const stepX0 = Math.abs(res.b) <= 3 && Math.abs(res.a + res.b) <= 3.6 ? 0 : -1;
      const stepY0 = res.a * stepX0 + res.b;
      const stepY1 = res.a * (stepX0 + 1) + res.b;
      const slopeTriSvg =
        !res.isConstant && Math.abs(stepY0) <= 3.8 && Math.abs(stepY1) <= 3.8
          ? `
            <polyline points="${sx(stepX0).toFixed(1)},${sy(stepY0).toFixed(1)} ${sx(stepX0 + 1).toFixed(1)},${sy(stepY0).toFixed(1)} ${sx(stepX0 + 1).toFixed(1)},${sy(stepY1).toFixed(1)}" fill="none" stroke="#2b5ca8" stroke-width="2" stroke-dasharray="4 2" />
            <text x="${sx(stepX0 + 0.5).toFixed(1)}" y="${(sy(stepY0) + (res.a >= 0 ? 14 : -6)).toFixed(1)}" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10" font-weight="800" fill="#2b5ca8">Δx=1</text>
            <text x="${(sx(stepX0 + 1) + 6).toFixed(1)}" y="${((sy(stepY0) + sy(stepY1)) / 2 + 4).toFixed(1)}" font-family="IBM Plex Mono, monospace" font-size="10" font-weight="800" fill="#2b5ca8">Δy=${fmtNum(res.a, 1)}</text>
          `
          : '';

      const gridLines = [];
      for (let gx = -6; gx <= 6; gx++) {
        gridLines.push(`<line x1="${sx(gx)}" y1="18" x2="${sx(gx)}" y2="238" stroke="#eceff4" stroke-width="1" />`);
      }
      for (let gy = -4; gy <= 4; gy++) {
        gridLines.push(`<line x1="22" y1="${sy(gy)}" x2="450" y2="${sy(gy)}" stroke="#eceff4" stroke-width="1" />`);
      }

      const monoLabel =
        res.monotonicity === 'increasing'
          ? isBg ? 'Строго растяща (a > 0)' : 'Strictly increasing (a > 0)'
          : res.monotonicity === 'decreasing'
            ? isBg ? 'Строго намаляваща (a < 0)' : 'Strictly decreasing (a < 0)'
            : isBg ? 'Постоянна права (a = 0)' : 'Constant line (a = 0)';

      if (wrap) {
        wrap.innerHTML = `
          <svg class="mm-lab-svg" viewBox="0 0 690 256" role="img" aria-label="${isBg ? 'Графика на линейна функция' : 'Linear function graph'}">
            <rect width="690" height="256" rx="10" fill="#f7f8fa" stroke="#e3e6ed" />
            <clipPath id="mm-lin-clip"><rect x="22" y="18" width="428" height="220" rx="8" /></clipPath>
            <rect x="22" y="18" width="428" height="220" rx="8" fill="#ffffff" stroke="#e3e6ed" />
            <g clip-path="url(#mm-lin-clip)">
              ${gridLines.join('')}
              ${triSvg}
              <!-- Axes -->
              <line x1="22" y1="${cy}" x2="450" y2="${cy}" stroke="#4f566b" stroke-width="1.6" />
              <line x1="${cx}" y1="18" x2="${cx}" y2="238" stroke="#4f566b" stroke-width="1.6" />
              <!-- Line y = ax + b -->
              <line x1="${sx(xMin).toFixed(1)}" y1="${sy(y1).toFixed(1)}" x2="${sx(xMax).toFixed(1)}" y2="${sy(y2).toFixed(1)}" stroke="#e06d38" stroke-width="3" />
              ${slopeTriSvg}
              <!-- y-intercept -->
              <circle cx="${cx}" cy="${sy(res.b).toFixed(1)}" r="5" fill="#e06d38" stroke="#ffffff" stroke-width="1.8" />
              <!-- x-intercept -->
              ${
                res.xIntercept !== null && Math.abs(res.xIntercept) <= 6.2
                  ? `<circle cx="${sx(res.xIntercept).toFixed(1)}" cy="${cy}" r="5" fill="#2d7a6e" stroke="#ffffff" stroke-width="1.8" />`
                  : ''
              }
            </g>
            <text x="438" y="${cy - 6}" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="#1c1e2a">x</text>
            <text x="${cx + 8}" y="31" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="#1c1e2a">y</text>

            <!-- Readout Panel -->
            <rect x="466" y="18" width="208" height="220" rx="10" fill="#ffffff" stroke="#e3e6ed" />
            <text x="570" y="42" text-anchor="middle" font-family="Manrope, sans-serif" font-size="11.5" font-weight="800" fill="#1c1e2a">${monoLabel}</text>
            <rect x="482" y="56" width="176" height="44" rx="7" fill="#fef3ec" stroke="#e06d38" />
            <text x="570" y="73" text-anchor="middle" font-family="Manrope, sans-serif" font-size="10" font-weight="700" fill="#c45624">${isBg ? 'Отрез по Oy' : 'y-intercept'}</text>
            <text x="570" y="92" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="13" font-weight="800" fill="#c45624">(0, ${fmtNum(res.b, 1)})</text>
            <rect x="482" y="108" width="176" height="44" rx="7" fill="#eef7f5" stroke="#2d7a6e" />
            <text x="570" y="125" text-anchor="middle" font-family="Manrope, sans-serif" font-size="10" font-weight="700" fill="#2d7a6e">${isBg ? 'Нула на функцията (Ox)' : 'x-intercept (zero)'}</text>
            <text x="570" y="144" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="13" font-weight="800" fill="#2d7a6e">${res.xIntercept !== null ? `(${fmtNum(res.xIntercept, 2)}, 0)` : isBg ? 'няма' : 'none'}</text>
            <rect x="482" y="160" width="176" height="62" rx="7" fill="#1c1e2a" />
            <text x="570" y="182" text-anchor="middle" font-family="Manrope, sans-serif" font-size="10.5" font-weight="700" fill="#cfd3df">${isBg ? 'Лице с осите S = |x₀·b|/2' : 'Axis triangle S = |x₀·b|/2'}</text>
            <text x="570" y="205" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="14" font-weight="800" fill="#86e3d3">S = ${fmtNum(res.triangleArea, 2)}</text>
          </svg>
        `;
      }

      if (formulaEl) {
        const bPart = res.b === 0 ? '' : ` ${fmtSigned(res.b, 1)}`;
        const x0Part = res.xIntercept !== null ? `, \\qquad x_0 = -\\frac{b}{a} = ${fmtNum(res.xIntercept, 2)}` : '';
        formulaEl.innerHTML = renderMath(`$$f(x) = ${fmtNum(res.a, 1)}x${bPart}${x0Part}$$`);
      }

      if (noteEl) {
        const msg = res.isConstant
          ? isBg
            ? `При $a = 0$ функцията е **постоянна** ($y = ${fmtNum(res.b, 1)}$) и графиката е хоризонтална права, успоредна на оста $Ox$.`
            : `When $a = 0$, the function is **constant** ($y = ${fmtNum(res.b, 1)}$), giving a horizontal line parallel to the $x$-axis.`
          : isBg
            ? `Всяка стъпка $\\Delta x = +1$ променя $y$ точно с $\\Delta y = ${fmtNum(res.a, 1)}$. Знакът на $f(x)$ се сменя при нулата $x_0 = ${fmtNum(res.xIntercept, 2)}$.`
            : `Every step $\\Delta x = +1$ shifts $y$ by exactly $\\Delta y = ${fmtNum(res.a, 1)}$. The sign of $f(x)$ flips across its zero $x_0 = ${fmtNum(res.xIntercept, 2)}$.`;
        noteEl.innerHTML = renderLabNote(msg);
      }
    };

    presetBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const [a, b] = (btn.getAttribute('data-lin-preset') || '1.5,-3').split(',');
        if (aEl) aEl.value = a;
        if (bEl) bEl.value = b;
        presetBtns.forEach((bBtn) => bBtn.classList.toggle('is-active', bBtn === btn));
        update();
      });
    });

    [aEl, bEl].forEach((el) => el?.addEventListener('input', update));
    update();
    return null;
  }

  // 6. Quadratic Function & Parabola Vertex Lab
  if (type === 'parabola-vertex-lab') {
    const aEl = document.getElementById('mm-par-a');
    const bEl = document.getElementById('mm-par-b');
    const cEl = document.getElementById('mm-par-c');
    const aVal = document.getElementById('mm-par-a-val');
    const bVal = document.getElementById('mm-par-b-val');
    const cVal = document.getElementById('mm-par-c-val');
    const wrap = document.getElementById('mm-par-svg-wrap');
    const formulaEl = document.getElementById('mm-par-formula');
    const noteEl = document.getElementById('mm-par-note');
    const presetBtns = Array.from(document.querySelectorAll('[data-par-preset]'));

    const update = () => {
      const res = computeParabolaVertex(aEl?.value, bEl?.value, cEl?.value);
      if (aVal) aVal.textContent = fmtNum(res.a, 1);
      if (bVal) bVal.textContent = fmtNum(res.b, 1);
      if (cVal) cVal.textContent = fmtNum(res.c, 1);

      const cx = 236;
      const cy = 132;
      const ux = 28;
      const uy = 18;
      const sx = (vx) => cx + vx * ux;
      const sy = (vy) => cy - vy * uy;

      const pts = [];
      for (let i = 0; i <= 120; i++) {
        const vx = -6.5 + (i / 120) * 13;
        const vy = res.a * vx * vx + res.b * vx + res.c;
        if (vy >= -9 && vy <= 9) pts.push(`${sx(vx).toFixed(1)},${sy(vy).toFixed(1)}`);
      }

      const gridLines = [];
      for (let gx = -6; gx <= 6; gx++) {
        gridLines.push(`<line x1="${sx(gx)}" y1="16" x2="${sx(gx)}" y2="244" stroke="#eceff4" stroke-width="1" />`);
      }
      for (let gy = -6; gy <= 6; gy += 2) {
        gridLines.push(`<line x1="20" y1="${sy(gy)}" x2="452" y2="${sy(gy)}" stroke="#eceff4" stroke-width="1" />`);
      }

      const vxPix = sx(res.x0);
      const vyPix = sy(res.y0);
      const rootsSvg = res.roots
        .filter((r) => Math.abs(r) <= 6.3)
        .map(
          (r) =>
            `<circle cx="${sx(r).toFixed(1)}" cy="${cy}" r="5" fill="#2d7a6e" stroke="#ffffff" stroke-width="1.8" />`
        )
        .join('');

      const rootsText =
        res.roots.length === 2
          ? `x₁=${fmtNum(res.roots[0], 2)}, x₂=${fmtNum(res.roots[1], 2)}`
          : res.roots.length === 1
            ? `x₀ = ${fmtNum(res.roots[0], 2)}`
            : isBg
              ? 'няма реални нули'
              : 'no real zeros';

      if (wrap) {
        wrap.innerHTML = `
          <svg class="mm-lab-svg" viewBox="0 0 690 260" role="img" aria-label="${isBg ? 'Графика на квадратна функция (парабола)' : 'Quadratic function parabola graph'}">
            <rect width="690" height="260" rx="10" fill="#f7f8fa" stroke="#e3e6ed" />
            <clipPath id="mm-par-clip"><rect x="20" y="16" width="432" height="228" rx="8" /></clipPath>
            <rect x="20" y="16" width="432" height="228" rx="8" fill="#ffffff" stroke="#e3e6ed" />
            <g clip-path="url(#mm-par-clip)">
              ${gridLines.join('')}
              <!-- Axes -->
              <line x1="20" y1="${cy}" x2="452" y2="${cy}" stroke="#4f566b" stroke-width="1.5" />
              <line x1="${cx}" y1="16" x2="${cx}" y2="244" stroke="#4f566b" stroke-width="1.5" />
              <!-- Axis of symmetry -->
              <line x1="${vxPix.toFixed(1)}" y1="16" x2="${vxPix.toFixed(1)}" y2="244" stroke="#2b5ca8" stroke-width="1.6" stroke-dasharray="5 4" />
              <!-- Parabola curve -->
              <polyline points="${pts.join(' ')}" fill="none" stroke="#e06d38" stroke-width="3" />
              <!-- Roots -->
              ${rootsSvg}
              <!-- Vertex dot -->
              <circle cx="${vxPix.toFixed(1)}" cy="${vyPix.toFixed(1)}" r="5.8" fill="#c45624" stroke="#ffffff" stroke-width="2" />
              <text x="${Math.min(400, Math.max(40, vxPix + 10)).toFixed(1)}" y="${Math.min(234, Math.max(32, vyPix + (res.a > 0 ? 18 : -10))).toFixed(1)}" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="800" fill="#c45624">V(${fmtNum(res.x0, 2)}, ${fmtNum(res.y0, 2)})</text>
            </g>
            <text x="440" y="${cy - 6}" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="#1c1e2a">x</text>
            <text x="${cx + 8}" y="30" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="#1c1e2a">y</text>

            <!-- Readout Panel -->
            <rect x="466" y="16" width="208" height="228" rx="10" fill="#ffffff" stroke="#e3e6ed" />
            <text x="570" y="39" text-anchor="middle" font-family="Manrope, sans-serif" font-size="11.5" font-weight="800" fill="#1c1e2a">${res.a > 0 ? (isBg ? 'Клони нагоре (∪ min)' : 'Opens upward (∪ min)') : isBg ? 'Клони надолу (∩ max)' : 'Opens downward (∩ max)'}</text>
            <rect x="480" y="50" width="180" height="46" rx="7" fill="#fef3ec" stroke="#e06d38" />
            <text x="570" y="68" text-anchor="middle" font-family="Manrope, sans-serif" font-size="10" font-weight="700" fill="#c45624">${isBg ? 'Връх V(x₀, y₀)' : 'Vertex V(x₀, y₀)'}</text>
            <text x="570" y="87" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="13" font-weight="800" fill="#c45624">(${fmtNum(res.x0, 2)}, ${fmtNum(res.y0, 2)})</text>
            <rect x="480" y="104" width="180" height="46" rx="7" fill="#eef7f5" stroke="#2d7a6e" />
            <text x="570" y="122" text-anchor="middle" font-family="Manrope, sans-serif" font-size="10" font-weight="700" fill="#2d7a6e">D = ${fmtNum(res.discriminant, 2)}</text>
            <text x="570" y="141" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="800" fill="#2d7a6e">${rootsText}</text>
            <rect x="480" y="158" width="180" height="72" rx="7" fill="#1c1e2a" />
            <text x="570" y="180" text-anchor="middle" font-family="Manrope, sans-serif" font-size="10" font-weight="700" fill="#cfd3df">${isBg ? 'Ос на симетрия' : 'Axis of symmetry'}</text>
            <text x="570" y="199" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="13" font-weight="800" fill="#86e3d3">x = ${fmtNum(res.x0, 2)}</text>
            <text x="570" y="218" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="#f7b28a">${res.extremumType === 'min' ? 'y_min' : 'y_max'} = ${fmtNum(res.y0, 2)}</text>
          </svg>
        `;
      }

      if (formulaEl) {
        const bTerm = res.b === 0 ? '' : ` ${fmtSigned(res.b, 1)}x`;
        const cTerm = res.c === 0 ? '' : ` ${fmtSigned(res.c, 1)}`;
        const shift = res.x0 === 0 ? 'x^2' : res.x0 > 0 ? `(x - ${fmtNum(res.x0, 2)})^2` : `(x + ${fmtNum(Math.abs(res.x0), 2)})^2`;
        const y0Term = res.y0 === 0 ? '' : ` ${fmtSigned(res.y0, 2)}`;
        const aDisp = res.a === 1 ? '' : res.a === -1 ? '-' : fmtNum(res.a, 1);
        formulaEl.innerHTML = renderMath(`$$f(x) = ${aDisp}x^2${bTerm}${cTerm} = ${aDisp}${shift}${y0Term}$$`);
      }

      if (noteEl) {
        const msg = isBg
          ? `Дискриминантата е $D = ${fmtNum(res.discriminant, 2)}$ (${res.roots.length} ${res.roots.length === 1 ? 'нулата съвпада с върха' : res.roots.length === 2 ? 'реални нули' : 'реални нули'}). Функцията достига **${res.extremumType === 'min' ? 'минимум' : 'максимум'} $y_0 = ${fmtNum(res.y0, 2)}$** при $x_0 = ${fmtNum(res.x0, 2)}$.`
          : `Discriminant is $D = ${fmtNum(res.discriminant, 2)}$ (${res.roots.length} real zero${res.roots.length === 1 ? '' : 's'}). The parabola attains its **${res.extremumType === 'min' ? 'minimum' : 'maximum'} $y_0 = ${fmtNum(res.y0, 2)}$** at $x_0 = ${fmtNum(res.x0, 2)}$.`;
        noteEl.innerHTML = renderLabNote(msg);
      }
    };

    presetBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const [a, b, c] = (btn.getAttribute('data-par-preset') || '1,-4,3').split(',');
        if (aEl) aEl.value = a;
        if (bEl) bEl.value = b;
        if (cEl) cEl.value = c;
        presetBtns.forEach((bBtn) => bBtn.classList.toggle('is-active', bBtn === btn));
        update();
      });
    });

    [aEl, bEl, cEl].forEach((el) => el?.addEventListener('input', update));
    update();
    return null;
  }

  return null;
}
