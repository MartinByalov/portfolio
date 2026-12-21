// Pure math helpers and interactive lab for the matrix multiplication lesson:
// 1. matrix-product-lab (matrix-multiplication-and-linear-transformations)

const SHAPE = [
  [0, 0],
  [0.7, 0],
  [0.7, 0.3],
  [0.3, 0.3],
  [0.3, 1],
  [0, 1],
];

const DEFAULT_A = [0, -1, 1, 0];
const DEFAULT_B = [1, 0, 0, -1];

function mulMat(M, N) {
  // "+ 0" turns a negative zero into a plain zero
  return [
    M[0] * N[0] + M[1] * N[2] + 0,
    M[0] * N[1] + M[1] * N[3] + 0,
    M[2] * N[0] + M[3] * N[2] + 0,
    M[2] * N[1] + M[3] * N[3] + 0,
  ];
}

function detMat(M) {
  return M[0] * M[3] - M[1] * M[2];
}

function applyMat(M, shape) {
  return shape.map(([x, y]) => [M[0] * x + M[1] * y, M[2] * x + M[3] * y]);
}

function cleanEntries(input, defaults) {
  return defaults.map((def, i) => {
    const n = Math.round(Number(Array.isArray(input) ? input[i] : undefined));
    return Number.isFinite(n) ? Math.max(-3, Math.min(3, n)) : def;
  });
}

export function computeMatrixProductLab(aIn, bIn) {
  const A = cleanEntries(aIn, DEFAULT_A);
  const B = cleanEntries(bIn, DEFAULT_B);
  const AB = mulMat(A, B);
  const BA = mulMat(B, A);
  const detA = detMat(A);
  const detB = detMat(B);
  return {
    A,
    B,
    AB,
    BA,
    detA,
    detB,
    detAB: detMat(AB),
    commute: AB.every((v, i) => v === BA[i]),
    shapes: {
      original: SHAPE,
      afterB: applyMat(B, SHAPE),
      afterAB: applyMat(AB, SHAPE),
      afterBA: applyMat(BA, SHAPE),
    },
  };
}

const pm = (M) => String.raw`\begin{pmatrix} ${M[0]} & ${M[1]} \\ ${M[2]} & ${M[3]} \end{pmatrix}`;

export function renderMatrixProductLabMarkup(type, headerHtml, lang, _ui, escapeHtml) {
  const isBg = lang !== 'en';

  if (type === 'matrix-product-lab') {
    const lblPresets = isBg ? 'Примери:' : 'Examples:';
    const field = (id, value) =>
      `<input type="number" id="${id}" value="${value}" min="-3" max="3" step="1" aria-label="${id}" />`;
    const grid = (prefix, vals) => `
      <span class="mm-field">
        <span class="mm-matrix-name">${prefix.toUpperCase()} =</span>
        <span class="mm-matrix-grid" style="display:inline-grid;grid-template-columns:repeat(2,64px);gap:6px">
          ${field(`mm-mp-${prefix}11`, vals[0])}${field(`mm-mp-${prefix}12`, vals[1])}
          ${field(`mm-mp-${prefix}21`, vals[2])}${field(`mm-mp-${prefix}22`, vals[3])}
        </span>
      </span>`;
    return `
      <div class="mm-lab" data-lab="matrix-product-lab">
        ${headerHtml}
        <div class="mm-lab-controls">
          ${grid('a', DEFAULT_A)}
          ${grid('b', DEFAULT_B)}
          <div class="mm-div-presets" role="group" aria-label="${escapeHtml(lblPresets)}">
            <span class="mm-div-presets-label">${escapeHtml(lblPresets)}</span>
            <button type="button" class="mm-preset-btn" data-mp="0,-1,1,0|1,0,0,-1">${isBg ? 'Въртене и огледало' : 'Rotation and mirror'}</button>
            <button type="button" class="mm-preset-btn" data-mp="2,0,0,3|1,1,0,1">${isBg ? 'Разтягане и срязване' : 'Stretch and shear'}</button>
            <button type="button" class="mm-preset-btn" data-mp="0,-1,1,0|1,-1,1,1">${isBg ? 'Комутират' : 'Commuting pair'}</button>
            <button type="button" class="mm-preset-btn" data-mp="1,0,0,1|1,2,3,-1">${isBg ? 'Единична матрица' : 'Identity matrix'}</button>
          </div>
        </div>
        <div class="mm-lab-display">
          <div id="mm-mp-formula"></div>
          <div class="mm-peano-note" id="mm-mp-note"></div>
          <div class="mm-geo-stage" id="mm-mp-svg-wrap"></div>
        </div>
      </div>
    `;
  }

  return '';
}

export function bindMatrixProductLab(type, lang, renderMath, renderLabNote = renderMath) {
  const isBg = lang !== 'en';

  if (type === 'matrix-product-lab') {
    const ids = (p) => ['11', '12', '21', '22'].map((s) => document.getElementById(`mm-mp-${p}${s}`));
    const aEls = ids('a');
    const bEls = ids('b');
    const formulaEl = document.getElementById('mm-mp-formula');
    const noteEl = document.getElementById('mm-mp-note');
    const wrapEl = document.getElementById('mm-mp-svg-wrap');

    const drawPanel = (ox, oy, s, shape, ghost, title, color) => {
      const cx = ox + 110;
      const cy = oy + 98;
      const pts = (arr) => arr.map(([x, y]) => `${(cx + x * s).toFixed(1)},${(cy - y * s).toFixed(1)}`).join(' ');
      return `
        <rect x="${ox}" y="${oy}" width="220" height="176" rx="10" fill="#f7f8fa" stroke="#e3e6ed" />
        <text x="${ox + 110}" y="${oy + 20}" text-anchor="middle" font-family="Manrope, sans-serif" font-size="12" font-weight="700" fill="${color}">${title}</text>
        <line x1="${ox + 10}" y1="${cy}" x2="${ox + 210}" y2="${cy}" stroke="#cbd5e1" stroke-width="1" />
        <line x1="${cx}" y1="${oy + 30}" x2="${cx}" y2="${oy + 168}" stroke="#cbd5e1" stroke-width="1" />
        ${ghost ? `<polygon points="${pts(ghost)}" fill="none" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="4 3" />` : ''}
        <polygon points="${pts(shape)}" fill="${color}" fill-opacity="0.28" stroke="${color}" stroke-width="2" stroke-linejoin="round" />
        <circle cx="${cx}" cy="${cy}" r="3" fill="#1c1e2a" />
      `;
    };

    const update = () => {
      const r = computeMatrixProductLab(
        aEls.map((el) => el?.value),
        bEls.map((el) => el?.value)
      );

      if (formulaEl) {
        formulaEl.innerHTML = renderMath(
          `$$AB = ${pm(r.AB)}, \\qquad BA = ${pm(r.BA)}$$`
        );
      }

      if (noteEl) {
        const detLine = `$\\det(AB) = \\det A \\cdot \\det B = ${r.detA} \\cdot ${r.detB} = ${r.detAB}$`;
        const msg = r.commute
          ? isBg
            ? `Тук $AB = BA$, двете подредби дават една и съща трансформация. Това е изключение. ${detLine}.`
            : `Here $AB = BA$, so both orders give the same transformation. This is the exception. ${detLine}.`
          : isBg
            ? `Тук $AB \\neq BA$: редът на трансформациите променя крайната фигура. ${detLine}.`
            : `Here $AB \\neq BA$: the order of the transformations changes the final shape. ${detLine}.`;
        noteEl.innerHTML = renderLabNote(msg);
      }

      if (wrapEl) {
        const all = [...r.shapes.original, ...r.shapes.afterB, ...r.shapes.afterAB, ...r.shapes.afterBA];
        const maxC = Math.max(1, ...all.map(([x, y]) => Math.max(Math.abs(x), Math.abs(y))));
        const s = Math.min(46, 58 / maxC);
        const t1 = isBg ? 'Начална фигура' : 'Original shape';
        const t2 = isBg ? 'Само B' : 'B only';
        const t3 = isBg ? 'AB: първо B, после A' : 'AB: B first, then A';
        const t4 = isBg ? 'BA: първо A, после B' : 'BA: A first, then B';
        wrapEl.innerHTML = `
          <svg class="mm-geo-svg" viewBox="0 0 450 372" role="img" aria-label="${isBg ? 'Фигура след две трансформации в двата реда' : 'A shape after two transformations in both orders'}">
            ${drawPanel(0, 0, s, r.shapes.original, null, t1, '#475569')}
            ${drawPanel(230, 0, s, r.shapes.afterB, r.shapes.original, t2, '#e06d38')}
            ${drawPanel(0, 190, s, r.shapes.afterAB, r.shapes.original, t3, '#0f766e')}
            ${drawPanel(230, 190, s, r.shapes.afterBA, r.shapes.original, t4, '#2563eb')}
          </svg>
        `;
      }
    };

    [...aEls, ...bEls].forEach((el) => el?.addEventListener('input', update));
    document.querySelectorAll('[data-mp]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const [a, b] = (btn.getAttribute('data-mp') || '').split('|').map((part) => part.split(','));
        aEls.forEach((el, i) => {
          if (el && a?.[i] !== undefined) el.value = a[i];
        });
        bEls.forEach((el, i) => {
          if (el && b?.[i] !== undefined) el.value = b[i];
        });
        update();
      });
    });
    update();
  }
}
