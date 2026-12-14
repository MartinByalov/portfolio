// Step-synchronized proof diagram engine for Math Map.
// Combines all 21 Euclidean Geometry progressive builders with 25 core Analytic Geometry,
// Trigonometry, Elementary Algebra, Arithmetic, and Descriptive Statistics step-by-step SVG constructions (46 total).
import { formatSvgPrimes } from './format-math.js';
import { renderEuclideanStepDiagram } from './proof-steps-geo.js';

const W = 740;
const H = 228;

const STEP_PROOF_IDS = new Set([
  // All 21 Euclidean Geometry lessons
  'lines-and-angles',
  'congruent-triangles',
  'isosceles-triangle-and-triangle-inequality',
  'compass-and-straightedge-constructions',
  'pythagorean-theorem',
  'right-triangle-metric-relations',
  'triangle-centers-and-lines',
  'quadrilaterals',
  'trapezoids-and-special-quadrilaterals',
  'polygons-and-regular-polygons',
  'area-and-circle',
  'heron-formula-and-triangle-area',
  'circle-angles-and-tangents',
  'inscribed-and-circumscribed-circles',
  'metric-relations-in-circle-and-power-of-a-point',
  'thales-theorem-and-midsegment',
  'similar-triangles',
  'angle-bisector-theorem-and-triangle-ratios',
  'solid-geometry-and-volumes',
  'prisms-pyramids-and-solids-of-revolution',
  'geometric-transformations-and-isometries',
  // 6 Analytic Geometry & Trigonometry lessons
  'coordinate-plane',
  'line-equation',
  'circle-equation',
  'sine-and-cosine',
  'unit-circle-radians-and-reduction-formulas',
  'law-of-cosines-and-sines',
  // 19 Elementary Algebra, Core Arithmetic & Descriptive Statistics lessons
  'algebraic-expressions-and-monomials',
  'linear-equations',
  'linear-inequalities-and-intervals',
  'linear-functions-and-graphs',
  'polynomials-and-identities',
  'quadratic-equations',
  'vietas-formulas-and-quadratic-factoring',
  'quadratic-functions-and-parabolas',
  'biquadratic-and-substitution-equations',
  'parametric-linear-and-quadratic-equations',
  'systems-of-linear-equations',
  'nonlinear-and-quadratic-systems',
  'integer-operations-and-sign-rules',
  'fractions',
  'fraction-operations-and-word-problems',
  'decimal-operations-and-place-value-shifts',
  'integer-and-fractional-exponents',
  'primes-and-factorization',
  'descriptive-statistics-charts-and-averages',
]);

export function hasStepProofDiagram(lessonId) {
  return STEP_PROOF_IDS.has(lessonId);
}

export function getStepProofLessonIds() {
  return Array.from(STEP_PROOF_IDS);
}

function wrapSvg(ariaLabel, body, height = H) {
  return `<svg class="mm-proof-svg" viewBox="0 0 ${W} ${height}" role="img" aria-label="${ariaLabel}" xmlns="http://www.w3.org/2000/svg"><rect x="0" y="0" width="${W}" height="${height}" rx="10" fill="#ffffff" />${body}</svg>`;
}

function stepBadge(x, y, w, lines, isNew, dark = false) {
  const cls = isNew ? ' class="mm-step-new"' : '';
  const fill = dark ? '#1c1e2a' : isNew ? '#fef3ec' : '#f7f8fa';
  const stroke = dark ? '#1c1e2a' : isNew ? '#e06d38' : '#e3e6ed';
  const h = lines.length === 1 ? 36 : 54;
  const textSvg = lines
    .map((ln, idx) => {
      const ty = y + (lines.length === 1 ? 23 : 22 + idx * 19);
      const color = dark
        ? idx === 0 && lines.length > 1
          ? '#cfd3df'
          : '#ffffff'
        : isNew
          ? '#c45624'
          : idx === 0 && lines.length > 1
            ? '#626778'
            : '#1c1e2a';
      const size = ln.size || (idx === 0 && lines.length > 1 ? 11.5 : 13);
      const font = ln.sans ? 'Manrope, sans-serif' : 'IBM Plex Mono, monospace';
      const weight = ln.weight || '700';
      return `<text x="${x + w / 2}" y="${ty}" text-anchor="middle" font-family="${font}" font-size="${size}" font-weight="${weight}" fill="${color}">${ln.text}</text>`;
    })
    .join('');
  return `<g${cls}><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="9" fill="${fill}" stroke="${stroke}" stroke-width="${isNew ? 1.8 : 1.2}" />${textSvg}</g>`;
}

function renderCoreStepDiagramRaw(lessonId, stepIdx, lang) {
  const geo = renderEuclideanStepDiagram(lessonId, stepIdx, lang);
  if (geo) return geo;

  const isBg = lang !== 'en';
  const s = stepIdx;

  // 16. COORDINATE PLANE — Distance formula via helper point C(x2, y1)
  if (lessonId === 'coordinate-plane') {
    const title = isBg
      ? 'Извеждане на формулата за разстояние в координатната равнина'
      : 'Deriving the distance formula in the coordinate plane';
    const caption =
      s === 0
        ? isBg
          ? String.raw`Стъпка 1: Нанасяме $A(x_1, y_1)$, $B(x_2, y_2)$ и помощната точка $C(x_2, y_1)$ на пресечката на хоризонталата и вертикалата.`
          : String.raw`Step 1: Plot $A(x_1, y_1)$, $B(x_2, y_2)$, and helper corner $C(x_2, y_1)$.`
        : s === 1
          ? isBg
            ? String.raw`Стъпка 2: Катетите на $\triangle ACB$ са точно разликите по осите: $AC = |x_2 - x_1|$ и $BC = |y_2 - y_1|$.`
            : String.raw`Step 2: The legs of $\triangle ACB$ measure $|x_2 - x_1|$ and $|y_2 - y_1|$ directly along the axes.`
          : s === 2
            ? isBg
              ? String.raw`Стъпка 3: По Питагоровата теорема за $\triangle ACB$: $d^2 = (x_2 - x_1)^2 + (y_2 - y_1)^2$.`
              : String.raw`Step 3: Pythagoras on right triangle $\triangle ACB$ gives $d^2 = (x_2 - x_1)^2 + (y_2 - y_1)^2$.`
            : isBg
              ? String.raw`Стъпка 4: Извличаме аритметичния корен за $d(A, B) = \sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}$.`
              : String.raw`Step 4: Taking the non-negative square root yields $d(A, B) = \sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}$.`;

    const body = `
      <line x1="38" y1="192" x2="352" y2="192" stroke="#626778" stroke-width="1.5" />
      <polygon points="357,192 348,188 348,196" fill="#626778" />
      <line x1="54" y1="208" x2="54" y2="26" stroke="#626778" stroke-width="1.5" />
      <polygon points="54,21 50,30 58,30" fill="#626778" />
      <text x="352" y="182" text-anchor="end" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#1c1e2a">x</text>
      <text x="64" y="32" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#1c1e2a">y</text>

      <line x1="138" y1="156" x2="138" y2="192" stroke="#cfd3df" stroke-dasharray="3 3" />
      <line x1="298" y1="60" x2="298" y2="192" stroke="#cfd3df" stroke-dasharray="3 3" />
      <line x1="54" y1="156" x2="138" y2="156" stroke="#cfd3df" stroke-dasharray="3 3" />
      <line x1="54" y1="60" x2="298" y2="60" stroke="#cfd3df" stroke-dasharray="3 3" />

      <g${s === 0 ? ' class="mm-step-new"' : ''}>
        <line x1="138" y1="156" x2="298" y2="60" stroke="${s >= 2 ? '#e06d38' : '#1c1e2a'}" stroke-width="${s >= 2 ? 3 : 2.2}" />
        <circle cx="138" cy="156" r="4.5" fill="#1c1e2a" />
        <circle cx="298" cy="60" r="4.5" fill="#1c1e2a" />
        <circle cx="298" cy="156" r="4" fill="#e06d38" />
        <text x="130" y="146" text-anchor="end" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#1c1e2a">A(x₁, y₁)</text>
        <text x="294" y="48" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#1c1e2a">B(x₂, y₂)</text>
        <text x="306" y="166" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="#c45624">C(x₂, y₁)</text>
      </g>
      ${
        s >= 1
          ? `<g${s === 1 ? ' class="mm-step-new"' : ''}>
              <polygon points="138,156 298,156 298,60" fill="#fef3ec" fill-opacity="0.65" />
              <line x1="138" y1="156" x2="298" y2="156" stroke="${s === 1 ? '#e06d38' : '#1c1e2a'}" stroke-width="2.4" />
              <line x1="298" y1="156" x2="298" y2="60" stroke="${s === 1 ? '#e06d38' : '#1c1e2a'}" stroke-width="2.4" />
              <rect x="284" y="142" width="14" height="14" fill="none" stroke="#1c1e2a" stroke-width="1.5" />
              <text x="218" y="174" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#1c1e2a">|x₂ − x₁|</text>
              <text x="308" y="112" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#1c1e2a">|y₂ − y₁|</text>
            </g>`
          : ''
      }
      ${s >= 2 ? `<text x="200" y="96" text-anchor="end" font-family="IBM Plex Mono, monospace" font-size="13" font-weight="700" fill="#c45624" class="mm-step-new">d</text>` : ''}

      <rect x="394" y="22" width="318" height="184" rx="12" fill="#f7f8fa" stroke="#e3e6ed" />
      ${stepBadge(408, 34, 290, [{ text: 'C(x₂, y₁)  ⇒  ∠ACB = 90°', size: 12 }], s === 0)}
      ${s >= 1 ? stepBadge(408, 78, 290, [{ text: 'AC = |x₂−x₁|,  BC = |y₂−y₁|', size: 11.5 }], s === 1) : ''}
      ${s >= 2 ? stepBadge(408, 122, 290, [{ text: 'd² = (x₂ − x₁)² + (y₂ − y₁)²', size: 11.5 }], s === 2) : ''}
      ${s >= 3 ? stepBadge(408, 166, 290, [{ text: 'd = √((x₂−x₁)² + (y₂−y₁)²)', size: 12 }], true, true) : ''}
    `;
    return { title, caption, svg: wrapSvg(title, body) };
  }

  // 17. LINE EQUATION — Slope triangle similarity -> y = kx + n
  if (lessonId === 'line-equation') {
    const title = isBg
      ? 'Извеждане на уравнението на правата y = kx + n'
      : 'Deriving the line equation y = kx + n';
    const caption =
      s === 0
        ? isBg
          ? String.raw`Стъпка 1: Избираме произволна точка $P(x, y)$ върху правата $AB$ и построяваме двата правоъгълни триъгълника на наклона.`
          : String.raw`Step 1: Pick any point $P(x, y)$ on line $AB$ and form the two right slope triangles.`
        : s === 1
          ? isBg
            ? String.raw`Стъпка 2: Подобните триъгълници имат еднакво отношение на катетите: $\frac{y - y_1}{x - x_1} = k$.`
            : String.raw`Step 2: Similar right triangles yield the constant slope ratio $\frac{y - y_1}{x - x_1} = k$.`
          : s === 2
            ? isBg
              ? String.raw`Стъпка 3: Умножаваме по $(x - x_1)$ и получаваме $y - y_1 = k(x - x_1)$.`
              : String.raw`Step 3: Multiplying by $(x - x_1)$ gives point-slope form $y - y_1 = k(x - x_1)$.`
            : isBg
              ? String.raw`Стъпка 4: Означаваме $n = y_1 - k x_1$ (отрезът по оста $Oy$) и получаваме $y = kx + n$.`
              : String.raw`Step 4: Setting $n = y_1 - k x_1$ (the $y$-intercept) gives $y = kx + n$.`;

    const body = `
      <line x1="44" y1="184" x2="366" y2="184" stroke="#626778" stroke-width="1.5" />
      <line x1="92" y1="204" x2="92" y2="24" stroke="#626778" stroke-width="1.5" />
      <line x1="56" y1="176" x2="352" y2="44" stroke="#1c1e2a" stroke-width="2.4" />
      <g${s === 0 ? ' class="mm-step-new"' : ''}>
        <polygon points="134,141 214,141 214,105" fill="#edf3ff" fill-opacity="0.8" stroke="#2563eb" stroke-width="1.6" />
        <polygon points="134,141 314,141 314,61" fill="#fef3ec" fill-opacity="0.55" stroke="#e06d38" stroke-width="1.8" />
        <circle cx="134" cy="141" r="4" fill="#1c1e2a" /><text x="128" y="132" text-anchor="end" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#1c1e2a">A</text>
        <circle cx="214" cy="105" r="4" fill="#2563eb" /><text x="208" y="96" text-anchor="end" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#2563eb">B</text>
        <circle cx="314" cy="61" r="4.5" fill="#e06d38" /><text x="314" y="48" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#c45624">P(x, y)</text>
      </g>
      ${
        s >= 3
          ? `<g class="mm-step-new">
              <circle cx="92" cy="160" r="5" fill="#e06d38" />
              <text x="82" y="162" text-anchor="end" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#c45624">(0, n)</text>
            </g>`
          : ''
      }

      <rect x="394" y="22" width="318" height="184" rx="12" fill="#f7f8fa" stroke="#e3e6ed" />
      ${stepBadge(408, 34, 290, [{ text: isBg ? 'Два подобни триъгълника на наклона' : 'Two similar slope triangles', size: 11.5, sans: true }], s === 0)}
      ${s >= 1 ? stepBadge(408, 78, 290, [{ text: '(y − y₁) / (x − x₁) = k', size: 12.5 }], s === 1) : ''}
      ${s >= 2 ? stepBadge(408, 122, 290, [{ text: 'y − y₁ = k · (x − x₁)', size: 12.5 }], s === 2) : ''}
      ${s >= 3 ? stepBadge(408, 166, 290, [{ text: 'y = k · x + n', size: 14 }], true, true) : ''}
    `;
    return { title, caption, svg: wrapSvg(title, body) };
  }

  // 18. CIRCLE EQUATION
  if (lessonId === 'circle-equation') {
    const title = isBg
      ? 'Извеждане на уравнението на окръжността (x − a)² + (y − b)² = R²'
      : 'Deriving the circle equation (x − a)² + (y − b)² = R²';
    const caption =
      s === 0
        ? isBg
          ? String.raw`Стъпка 1: Разстоянието от центъра $O(a, b)$ до всяка точка $M(x, y)$ по окръжността е $\sqrt{(x - a)^2 + (y - b)^2}$.`
          : String.raw`Step 1: Distance from center $O(a, b)$ to any point $M(x, y)$ on the circle is $\sqrt{(x - a)^2 + (y - b)^2}$.`
        : s === 1
          ? isBg
            ? String.raw`Стъпка 2: Приравняваме $|OM| = R$ и повдигаме на квадрат: $(x - a)^2 + (y - b)^2 = R^2$.`
            : String.raw`Step 2: Setting $|OM| = R$ and squaring gives $(x - a)^2 + (y - b)^2 = R^2$.`
          : s === 2
            ? isBg
              ? String.raw`Стъпка 3: От общия вид $x^2 + y^2 + Dx + Ey + F = 0$ допълваме $x$- и $y$-групите до точни квадрати.`
              : String.raw`Step 3: From $x^2 + y^2 + Dx + Ey + F = 0$, complete the square in both $x$ and $y$.`
            : isBg
              ? String.raw`Стъпка 4: Отчитаме директно центъра $O\left(-\frac{D}{2}, -\frac{E}{2}\right)$ и радиуса $R$.`
              : String.raw`Step 4: Read off center $O(-D/2, -E/2)$ and radius $R$ directly.`;

    const body = `
      <line x1="48" y1="188" x2="346" y2="188" stroke="#9aa0b2" stroke-width="1.4" />
      <line x1="74" y1="204" x2="74" y2="24" stroke="#9aa0b2" stroke-width="1.4" />
      <circle cx="204" cy="112" r="70" fill="#f7f8fa" stroke="#1c1e2a" stroke-width="2.2" />
      <g${s === 0 ? ' class="mm-step-new"' : ''}>
        <polygon points="204,112 260,112 260,70" fill="#fef3ec" fill-opacity="0.8" />
        <line x1="204" y1="112" x2="260" y2="112" stroke="#626778" stroke-width="1.6" stroke-dasharray="4 3" />
        <line x1="260" y1="112" x2="260" y2="70" stroke="#626778" stroke-width="1.6" stroke-dasharray="4 3" />
        <line x1="204" y1="112" x2="260" y2="70" stroke="#e06d38" stroke-width="2.8" />
        <circle cx="204" cy="112" r="4" fill="#1c1e2a" />
        <circle cx="260" cy="70" r="4.5" fill="#e06d38" />
        <text x="196" y="128" text-anchor="end" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#1c1e2a">O(a, b)</text>
        <text x="268" y="64" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#c45624">M(x, y)</text>
        <text x="226" y="86" font-family="IBM Plex Mono, monospace" font-size="12.5" font-weight="700" fill="#c45624">R</text>
      </g>

      <rect x="374" y="22" width="338" height="184" rx="12" fill="#f7f8fa" stroke="#e3e6ed" />
      ${stepBadge(388, 34, 310, [{ text: '|OM| = √((x−a)² + (y−b)²) = R', size: 11.5 }], s === 0)}
      ${s >= 1 ? stepBadge(388, 78, 310, [{ text: '(x − a)² + (y − b)² = R²', size: 12.5 }], s === 1) : ''}
      ${s >= 2 ? stepBadge(388, 122, 310, [{ text: '(x + D/2)² + (y + E/2)² = R²', size: 11.5 }], s === 2) : ''}
      ${s >= 3 ? stepBadge(388, 166, 310, [{ text: 'O(−D/2, −E/2),  R = ½√(D²+E²−4F)', size: 11 }], true, true) : ''}
    `;
    return { title, caption, svg: wrapSvg(title, body) };
  }

  // 19. SINE AND COSINE — Pythagorean trigonometric identity
  if (lessonId === 'sine-and-cosine') {
    const title = isBg
      ? 'Доказателство на sin²α + cos²α = 1 от Питагоровата теорема'
      : 'Proving sin²α + cos²α = 1 from the Pythagorean theorem';
    const caption =
      s === 0
        ? isBg
          ? String.raw`Стъпка 1: В правоъгълен триъгълник с катети $a, b$ и хипотенуза $c$ имаме $a^2 + b^2 = c^2$.`
          : String.raw`Step 1: In a right triangle with legs $a, b$ and hypotenuse $c$, Pythagoras gives $a^2 + b^2 = c^2$.`
        : s === 1
          ? isBg
            ? String.raw`Стъпка 2: Делим всички страни на хипотенузата $c > 0$ — получаваме подобен триъгълник с хипотенуза $1$.`
            : String.raw`Step 2: Divide all sides by $c > 0$, scaling the triangle to unit hypotenuse $1$.`
          : s === 2
            ? isBg
              ? String.raw`Стъпка 3: Заместваме $\frac{a}{c} = \sin\alpha$ и $\frac{b}{c} = \cos\alpha$ — получаваме $\sin^2\alpha + \cos^2\alpha = 1$.`
              : String.raw`Step 3: Substituting $\frac{a}{c} = \sin\alpha$ and $\frac{b}{c} = \cos\alpha$ gives $\sin^2\alpha + \cos^2\alpha = 1$.`
            : isBg
              ? String.raw`Стъпка 4: Отношението на двата катета дава $\tan\alpha = \frac{\sin\alpha}{\cos\alpha} = \frac{a}{b}$.`
              : String.raw`Step 4: Dividing sine by cosine cancels $c$ to yield $\tan\alpha = \frac{\sin\alpha}{\cos\alpha} = \frac{a}{b}$.`;

    const body = `
      ${
        s === 0
          ? `<g class="mm-step-new">
              <polygon points="78,184 316,184 316,58" fill="#f7f8fa" stroke="#1c1e2a" stroke-width="2.3" />
              <rect x="302" y="170" width="14" height="14" fill="none" stroke="#1c1e2a" stroke-width="1.6" />
              <path d="M 122 184 A 44 44 0 0 0 116 164" fill="none" stroke="#e06d38" stroke-width="2.4" />
              <text x="132" y="176" font-family="IBM Plex Mono, monospace" font-size="13" font-weight="700" fill="#c45624">α</text>
              <text x="197" y="202" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="13.5" font-weight="700" fill="#1c1e2a">b</text>
              <text x="330" y="126" font-family="IBM Plex Mono, monospace" font-size="13.5" font-weight="700" fill="#c45624">a</text>
              <text x="182" y="112" font-family="IBM Plex Mono, monospace" font-size="13.5" font-weight="700" fill="#1c1e2a">c</text>
            </g>`
          : `<g${s === 1 ? ' class="mm-step-new"' : ''}>
              <circle cx="196" cy="116" r="82" fill="#f7f8fa" stroke="#cfd3df" stroke-width="1.6" stroke-dasharray="4 3" />
              <polygon points="196,116 266,116 266,73" fill="#fef3ec" stroke="#e06d38" stroke-width="2.2" />
              <rect x="256" y="106" width="10" height="10" fill="none" stroke="#1c1e2a" stroke-width="1.4" />
              <line x1="196" y1="116" x2="266" y2="73" stroke="#1c1e2a" stroke-width="2.5" />
              <text x="230" y="134" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#2563eb">${s === 1 ? 'b/c' : 'cos α'}</text>
              <text x="276" y="98" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#c45624">${s === 1 ? 'a/c' : 'sin α'}</text>
              <text x="220" y="88" font-family="IBM Plex Mono, monospace" font-size="12.5" font-weight="700" fill="#1c1e2a">1</text>
              <circle cx="266" cy="73" r="4.5" fill="#e06d38" />
            </g>`
      }

      <rect x="384" y="22" width="328" height="184" rx="12" fill="#f7f8fa" stroke="#e3e6ed" />
      ${stepBadge(400, 34, 296, [{ text: 'a² + b² = c²', size: 13 }], s === 0)}
      ${s >= 1 ? stepBadge(400, 78, 296, [{ text: '(a/c)² + (b/c)² = 1', size: 12.5 }], s === 1) : ''}
      ${s >= 2 ? stepBadge(400, 122, 296, [{ text: 'sin²α + cos²α = 1', size: 13.5 }], s === 2) : ''}
      ${s >= 3 ? stepBadge(400, 166, 296, [{ text: 'tan α = sin α / cos α = a / b', size: 12.5 }], true, true) : ''}
    `;
    return { title, caption, svg: wrapSvg(title, body) };
  }

  // 20. LAW OF COSINES AND SINES
  if (lessonId === 'law-of-cosines-and-sines') {
    const title = isBg
      ? 'Косинусова и синусова теорема стъпка по стъпка'
      : 'Step-by-step proof of the Law of Cosines and Sines';
    const caption =
      s === 0
        ? isBg
          ? String.raw`Стъпка 1: Поставяме $A(0, 0)$, $B(c, 0)$ и $C(b\cos\alpha, b\sin\alpha)$ в координатната равнина.`
          : String.raw`Step 1: Place $A(0, 0)$, $B(c, 0)$, and $C(b\cos\alpha, b\sin\alpha)$ on coordinate axes.`
        : s === 1
          ? isBg
            ? String.raw`Стъпка 2: По формулата за разстояние $a^2 = |BC|^2 = (b\cos\alpha - c)^2 + (b\sin\alpha)^2$.`
            : String.raw`Step 2: By the distance formula, $a^2 = |BC|^2 = (b\cos\alpha - c)^2 + (b\sin\alpha)^2$.`
          : s === 2
            ? isBg
              ? String.raw`Стъпка 3: Разкриваме скобите и заместваме $\cos^2\alpha + \sin^2\alpha = 1 \implies a^2 = b^2 + c^2 - 2bc\cos\alpha$.`
              : String.raw`Step 3: Expanding and using $\cos^2\alpha + \sin^2\alpha = 1$ yields $a^2 = b^2 + c^2 - 2bc\cos\alpha$.`
            : isBg
              ? String.raw`Стъпка 4: През диаметъра $BA' = 2R$ на описаната окръжност $\triangle BA'C$ е правоъгълен $\implies \frac{a}{\sin\alpha} = 2R$.`
              : String.raw`Step 4: Diameter $BA' = 2R$ forms right $\triangle BA'C$ in the circumcircle $\implies \frac{a}{\sin\alpha} = 2R$.`;

    const body =
      s <= 2
        ? `
          <line x1="48" y1="184" x2="364" y2="184" stroke="#9aa0b2" stroke-width="1.4" />
          <line x1="84" y1="202" x2="84" y2="26" stroke="#9aa0b2" stroke-width="1.4" />
          <polygon points="84,184 316,184 184,64" fill="#f7f8fa" stroke="#1c1e2a" stroke-width="2.2" />
          <line x1="184" y1="64" x2="184" y2="184" stroke="#626778" stroke-width="1.5" stroke-dasharray="4 3" />
          <text x="74" y="198" text-anchor="end" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#1c1e2a">A(0,0)</text>
          <text x="322" y="198" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#1c1e2a">B(c,0)</text>
          <text x="184" y="50" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="#c45624">C(b cos α, b sin α)</text>
          ${s >= 1 ? `<line x1="184" y1="64" x2="316" y2="184" stroke="#e06d38" stroke-width="3.2" class="mm-step-new" /><text x="266" y="114" font-family="IBM Plex Mono, monospace" font-size="13" font-weight="700" fill="#c45624">a</text>` : ''}

          <rect x="384" y="24" width="328" height="180" rx="12" fill="#f7f8fa" stroke="#e3e6ed" />
          ${stepBadge(400, 38, 296, [{ text: 'C = (b·cos α, b·sin α)', size: 12 }], s === 0)}
          ${s >= 1 ? stepBadge(400, 88, 296, [{ text: 'a² = (b·cos α − c)² + (b·sin α)²', size: 11 }], s === 1) : ''}
          ${s >= 2 ? stepBadge(400, 140, 296, [{ text: 'a² = b² + c² − 2bc·cos α', size: 12.5 }], true, true) : ''}
        `
        : `<g class="mm-step-new">
            <circle cx="196" cy="114" r="78" fill="#f7f8fa" stroke="#1c1e2a" stroke-width="2" />
            <line x1="118" y1="114" x2="274" y2="114" stroke="#e06d38" stroke-width="2.4" stroke-dasharray="5 3" />
            <polygon points="118,114 274,114 234,46" fill="#fef3ec" fill-opacity="0.7" stroke="#1c1e2a" stroke-width="2" />
            <text x="106" y="118" text-anchor="end" font-family="Manrope, sans-serif" font-size="12.5" font-weight="800" fill="#171821">B</text>
            <text x="284" y="118" font-family="IBM Plex Mono, monospace" font-size="12.5" font-weight="700" fill="#c45624">A′</text>
            <text x="242" y="38" font-family="Manrope, sans-serif" font-size="12.5" font-weight="800" fill="#171821">C</text>
            <text x="196" y="132" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#c45624">2R</text>
            <text x="166" y="74" font-family="IBM Plex Mono, monospace" font-size="12.5" font-weight="700" fill="#1c1e2a">a</text>
            ${stepBadge(384, 72, 324, [{ text: '∠A′ = α,  ∠BCA′ = 90°', size: 12 }, { text: 'a / sin α = b / sin β = c / sin γ = 2R', size: 11.5 }], true, true)}
          </g>`;
    return { title, caption, svg: wrapSvg(title, body) };
  }

  // 21. LINEAR EQUATIONS — Balance scale step-by-step
  if (lessonId === 'linear-equations') {
    const title = isBg
      ? 'Везна на равносилните преобразувания за a·x + b = c'
      : 'Equivalence scale for solving a·x + b = c';
    const caption =
      s === 0
        ? isBg
          ? String.raw`Стъпка 1: Прибавяме $(-b)$ към двете блюда на везната, за да остане членът с $x$ сам отляво.`
          : String.raw`Step 1: Add $(-b)$ to both pans of the scale to isolate the $x$-term on the left.`
        : s === 1
          ? isBg
            ? String.raw`Стъпка 2: Тъй като $b + (-b) = 0$, двете страни се опростяват до $a \cdot x = c - b$.`
            : String.raw`Step 2: Since $b + (-b) = 0$, the equation simplifies to $a \cdot x = c - b$.`
          : s === 2
            ? isBg
              ? String.raw`Стъпка 3: Понеже $a \neq 0$, делим и двете блюда на $a$ (умножаваме по $\frac{1}{a}$).`
              : String.raw`Step 3: Since $a \neq 0$, divide both pans by $a$.`
            : isBg
              ? String.raw`Стъпка 4: Съкращаваме $\frac{a}{a} = 1$ и получаваме единственото решение $x = \frac{c - b}{a}$.`
              : String.raw`Step 4: Canceling $\frac{a}{a} = 1$ yields the unique solution $x = \frac{c - b}{a}$.`;

    const leftPan = s === 0 ? 'a·x + b − b' : s === 1 ? 'a·x' : s === 2 ? '(a·x) / a' : 'x';
    const rightPan = s === 0 ? 'c − b' : s === 1 ? 'c − b' : '(c − b) / a';

    const body = `
      <!-- Live balance scale updating at every step -->
      <line x1="56" y1="138" x2="296" y2="138" stroke="#1c1e2a" stroke-width="3" stroke-linecap="round" />
      <polygon points="176,140 158,184 194,184" fill="#1c1e2a" />
      <line x1="132" y1="184" x2="220" y2="184" stroke="#1c1e2a" stroke-width="2.4" stroke-linecap="round" />
      <text x="176" y="124" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="16" font-weight="700" fill="#c45624">=</text>
      <g class="mm-step-new">
        <rect x="46" y="84" width="114" height="44" rx="9" fill="#1c1e2a" />
        <text x="103" y="111" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="13" font-weight="700" fill="#ffffff">${leftPan}</text>
        <rect x="192" y="84" width="114" height="44" rx="9" fill="#fef3ec" stroke="#e06d38" stroke-width="1.8" />
        <text x="249" y="111" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="13" font-weight="700" fill="#c45624">${rightPan}</text>
      </g>

      <rect x="348" y="22" width="364" height="184" rx="12" fill="#f7f8fa" stroke="#e3e6ed" />
      ${stepBadge(366, 34, 328, [{ text: 'a·x + b − b = c − b', size: 12.5 }], s === 0)}
      ${s >= 1 ? stepBadge(366, 78, 328, [{ text: 'a·x = c − b', size: 13 }], s === 1) : ''}
      ${s >= 2 ? stepBadge(366, 122, 328, [{ text: '(a·x) / a = (c − b) / a  (a ≠ 0)', size: 12 }], s === 2) : ''}
      ${s >= 3 ? stepBadge(366, 166, 328, [{ text: 'x = (c − b) / a', size: 14 }], true, true) : ''}
    `;
    return { title, caption, svg: wrapSvg(title, body) };
  }

  // 22. LINEAR FUNCTIONS AND GRAPHS
  if (lessonId === 'linear-functions-and-graphs') {
    const title = isBg
      ? 'Постоянен наклон, монотонност, нула и знак на f(x) = ax + b'
      : 'Constant slope, monotonicity, root, and sign of f(x) = ax + b';
    const caption =
      s === 0
        ? isBg
          ? String.raw`Стъпка 1: За всеки две точки $x_1 \ne x_2$ нарастването $\frac{f(x_2) - f(x_1)}{x_2 - x_1} = a$ е постоянно.`
          : String.raw`Step 1: For any two points $x_1 \ne x_2$, the rate $\frac{f(x_2) - f(x_1)}{x_2 - x_1} = a$ is constant.`
        : s === 1
          ? isBg
            ? String.raw`Стъпка 2: При $a > 0$ функцията расте нагоре, а при $a < 0$ намалява надолу.`
            : String.raw`Step 2: When $a > 0$ the line rises; when $a < 0$ it falls.`
          : s === 2
            ? isBg
              ? String.raw`Стъпка 3: Изнасяме $a$ пред скоби: $f(x) = a\left(x + \frac{b}{a}\right)$ — единствената нула е $x_0 = -\frac{b}{a}$.`
              : String.raw`Step 3: Factoring $a$ gives $f(x) = a(x - x_0)$ with unique zero $x_0 = -b/a$.`
            : isBg
              ? String.raw`Стъпка 4: От двете страни на нулата $x_0$ функцията има противоположни знаци ($-$ вляво и $+$ вдясно при $a > 0$).`
              : String.raw`Step 4: On either side of $x_0$, $f(x)$ takes opposite signs ($-$ left, $+$ right for $a > 0$).`;

    const body = `
      <line x1="48" y1="138" x2="356" y2="138" stroke="#626778" stroke-width="1.5" />
      <line x1="146" y1="202" x2="146" y2="26" stroke="#626778" stroke-width="1.5" />
      ${s >= 3 ? `<rect x="48" y="138" width="136" height="58" fill="#fef3ec" class="mm-step-new" /><rect x="184" y="34" width="172" height="104" fill="#e8f6f4" class="mm-step-new" /><text x="108" y="176" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="13" font-weight="700" fill="#c45624">f(x) &lt; 0</text><text x="274" y="76" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="13" font-weight="700" fill="#0d766e">f(x) &gt; 0</text>` : ''}
      <line x1="74" y1="192" x2="334" y2="62" stroke="#1c1e2a" stroke-width="2.5" />
      ${s === 0 ? `<g class="mm-step-new"><polygon points="184,138 284,138 284,88" fill="#fef3ec" stroke="#e06d38" stroke-width="1.8" /><text x="234" y="156" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#1c1e2a">Δx</text><text x="296" y="118" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#c45624">a·Δx</text></g>` : ''}
      ${s === 1 ? `<line x1="74" y1="74" x2="334" y2="194" stroke="#e06d38" stroke-width="2.2" stroke-dasharray="5 3" class="mm-step-new" /><text x="316" y="182" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#c45624">a &lt; 0</text><text x="312" y="54" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#1c1e2a">a &gt; 0</text>` : ''}
      ${s >= 2 ? `<circle cx="184" cy="138" r="5.5" fill="#e06d38" class="mm-step-new" /><text x="184" y="158" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#c45624">x₀ = −b/a</text>` : ''}

      <rect x="384" y="22" width="328" height="184" rx="12" fill="#f7f8fa" stroke="#e3e6ed" />
      ${stepBadge(400, 34, 296, [{ text: '(f(x₂) − f(x₁)) / (x₂ − x₁) = a', size: 11.5 }], s === 0)}
      ${s >= 1 ? stepBadge(400, 78, 296, [{ text: isBg ? 'a > 0: расте   |   a < 0: намалява' : 'a > 0: rises   |   a < 0: falls', size: 11.5, sans: true }], s === 1) : ''}
      ${s >= 2 ? stepBadge(400, 122, 296, [{ text: 'f(x) = a(x − x₀),  x₀ = −b/a', size: 12 }], s === 2) : ''}
      ${s >= 3 ? stepBadge(400, 166, 296, [{ text: isBg ? 'Смяна на знака точно в x₀' : 'Sign flips cleanly at x₀', size: 12, sans: true }], true, true) : ''}
    `;
    return { title, caption, svg: wrapSvg(title, body) };
  }

  // 23. POLYNOMIALS AND IDENTITIES — Geometric squares (a+b)², (a-b)², a²-b²
  if (lessonId === 'polynomials-and-identities') {
    const title = isBg
      ? 'Геометрично доказателство на формулите за съкратено умножение'
      : 'Geometric proof of algebraic square & difference identities';
    const caption =
      s === 0
        ? isBg
          ? String.raw`Стъпка 1: Квадрат със страна $a + b$ се разпада на $a^2$, два правоъгълника $ab$ и квадратче $b^2$.`
          : String.raw`Step 1: Square of side $a + b$ partitions into $a^2$, two $ab$ rectangles, and $b^2$.`
        : s === 1
          ? isBg
            ? String.raw`Стъпка 2: Събираме двата еднакви правоъгълника $ab + ab = 2ab \implies (a + b)^2 = a^2 + 2ab + b^2$.`
            : String.raw`Step 2: Combining the two $ab$ rectangles yields $(a + b)^2 = a^2 + 2ab + b^2$.`
          : s === 2
            ? isBg
              ? String.raw`Стъпка 3: Заместваме $b \to -b$ и получаваме $(a - b)^2 = a^2 - 2ab + b^2$.`
              : String.raw`Step 3: Replacing $b$ by $-b$ gives $(a - b)^2 = a^2 - 2ab + b^2$.`
            : isBg
              ? String.raw`Стъпка 4: От квадрата $a^2$ изрязваме $b^2$ и пренареждаме остатъка в правоъгълник $(a - b)(a + b)$.`
              : String.raw`Step 4: Removing $b^2$ from $a^2$ and rearranging forms rectangle $(a - b)(a + b)$.`;

    const body =
      s <= 2
        ? `
          <rect x="88" y="34" width="156" height="156" fill="#f7f8fa" stroke="#1c1e2a" stroke-width="2" />
          <rect x="88" y="34" width="102" height="102" fill="#1c1e2a" />
          <text x="139" y="90" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="16" font-weight="700" fill="#ffffff">a²</text>
          <rect x="190" y="34" width="54" height="102" fill="${s === 1 ? '#fef3ec' : '#edf3ff'}" stroke="${s === 1 ? '#e06d38' : '#2563eb'}" stroke-width="1.8" />
          <text x="217" y="90" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="13" font-weight="700" fill="${s === 1 ? '#c45624' : '#2563eb'}">a·b</text>
          <rect x="88" y="136" width="102" height="54" fill="${s === 1 ? '#fef3ec' : '#edf3ff'}" stroke="${s === 1 ? '#e06d38' : '#2563eb'}" stroke-width="1.8" />
          <text x="139" y="168" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="13" font-weight="700" fill="${s === 1 ? '#c45624' : '#2563eb'}">a·b</text>
          <rect x="190" y="136" width="54" height="54" fill="#fef3ec" stroke="#e06d38" stroke-width="1.8" />
          <text x="217" y="168" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="13.5" font-weight="700" fill="#c45624">b²</text>

          <rect x="318" y="24" width="394" height="180" rx="12" fill="#f7f8fa" stroke="#e3e6ed" />
          ${stepBadge(336, 38, 358, [{ text: '(a + b)(a + b) = a² + ab + ba + b²', size: 12 }], s === 0)}
          ${s >= 1 ? stepBadge(336, 88, 358, [{ text: '(a + b)² = a² + 2ab + b²', size: 13.5 }], s === 1) : ''}
          ${s >= 2 ? stepBadge(336, 138, 358, [{ text: '(a − b)² = a² − 2ab + b²', size: 13.5 }], true, true) : ''}
        `
        : `<g class="mm-step-new">
            <rect x="64" y="42" width="136" height="136" fill="#f7f8fa" stroke="#1c1e2a" stroke-width="2" />
            <rect x="148" y="126" width="52" height="52" fill="#ffffff" stroke="#e06d38" stroke-width="1.8" stroke-dasharray="4 3" />
            <text x="174" y="156" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#c45624">−b²</text>
            <text x="110" y="96" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="14" font-weight="700" fill="#1c1e2a">a² − b²</text>
            <text x="234" y="118" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="20" font-weight="700" fill="#e06d38">→</text>
            <rect x="268" y="68" width="136" height="84" fill="#fef3ec" stroke="#e06d38" stroke-width="2.2" />
            <rect x="352" y="68" width="52" height="84" fill="#edf3ff" stroke="#2563eb" stroke-width="1.8" />
            <text x="336" y="170" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12.5" font-weight="700" fill="#1c1e2a">a + b</text>
            <text x="258" y="114" text-anchor="end" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#c45624">a−b</text>
            ${stepBadge(434, 78, 276, [{ text: 'a² − b² = (a − b)(a + b)', size: 14 }], true, true)}
          </g>`;
    return { title, caption, svg: wrapSvg(title, body) };
  }

  // 24. QUADRATIC EQUATIONS — Completing the square -> Discriminant
  if (lessonId === 'quadratic-equations') {
    const title = isBg
      ? 'Допълване до точен квадрат и дискриминанта D = b² − 4ac'
      : 'Completing the square and discriminant D = b² − 4ac';
    const caption =
      s === 0
        ? isBg
          ? String.raw`Стъпка 1: Делим на $a \neq 0$ и прехвърляме свободния член: $x^2 + \frac{b}{a}x = -\frac{c}{a}$.`
          : String.raw`Step 1: Divide by $a \neq 0$ and move the constant: $x^2 + \frac{b}{a}x = -\frac{c}{a}$.`
        : s === 1
          ? isBg
            ? String.raw`Стъпка 2: Разрязваме лентата $\frac{b}{a}x$ на две половинки $\frac{b}{2a}x$ и добавяме ъгловото квадратче $\left(\frac{b}{2a}\right)^2$.`
            : String.raw`Step 2: Split $\frac{b}{a}x$ into two $\frac{b}{2a}x$ strips and add corner square $(\frac{b}{2a})^2$.`
          : s === 2
            ? isBg
              ? String.raw`Стъпка 3: Лявата страна става точният квадрат $\left(x + \frac{b}{2a}\right)^2 = \frac{b^2 - 4ac}{4a^2} = \frac{D}{4a^2}$.`
              : String.raw`Step 3: The left side closes into $(x + \frac{b}{2a})^2 = \frac{D}{4a^2}$.`
            : isBg
              ? String.raw`Стъпка 4: Знакът на $D = b^2 - 4ac$ определя $2$, $1$ или $0$ корена, а при $D \ge 0$ вадим корен за $x_{1,2} = \frac{-b \pm \sqrt{D}}{2a}$.`
              : String.raw`Step 4: The sign of $D = b^2 - 4ac$ gives $2$, $1$, or $0$ roots via $x_{1,2} = \frac{-b \pm \sqrt{D}}{2a}$.`;

    const body = `
      <!-- Geometric completing the square on the left -->
      <rect x="74" y="42" width="104" height="104" fill="#1c1e2a" />
      <text x="126" y="100" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="16" font-weight="700" fill="#ffffff">x²</text>
      <rect x="178" y="42" width="46" height="104" fill="#edf3ff" stroke="#2563eb" stroke-width="1.6" />
      <text x="201" y="98" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="#2563eb">bx/2a</text>
      <rect x="74" y="146" width="104" height="46" fill="#edf3ff" stroke="#2563eb" stroke-width="1.6" />
      <text x="126" y="173" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="#2563eb">bx/2a</text>
      ${
        s >= 1
          ? `<g${s === 1 ? ' class="mm-step-new"' : ''}>
              <rect x="178" y="146" width="46" height="46" fill="#fef3ec" stroke="#e06d38" stroke-width="2.2" />
              <text x="201" y="173" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10.5" font-weight="700" fill="#c45624">(b/2a)²</text>
            </g>`
          : `<rect x="178" y="146" width="46" height="46" fill="none" stroke="#9aa0b2" stroke-width="1.5" stroke-dasharray="4 3" />
             <text x="201" y="173" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="13" fill="#9aa0b2">?</text>`
      }

      <rect x="278" y="22" width="434" height="184" rx="12" fill="#f7f8fa" stroke="#e3e6ed" />
      ${stepBadge(294, 34, 402, [{ text: 'x² + (b/a)x = −c/a', size: 12.5 }], s === 0)}
      ${s >= 1 ? stepBadge(294, 78, 402, [{ text: 'x² + (b/a)x + (b/2a)² = (b/2a)² − c/a', size: 11.5 }], s === 1) : ''}
      ${s >= 2 ? stepBadge(294, 122, 402, [{ text: '(x + b/2a)² = (b² − 4ac) / 4a² = D / 4a²', size: 11.5 }], s === 2) : ''}
      ${s >= 3 ? stepBadge(294, 166, 402, [{ text: 'x₁,₂ = (−b ± √D) / (2a)', size: 13.5 }], true, true) : ''}
    `;
    return { title, caption, svg: wrapSvg(title, body) };
  }

  // 25. QUADRATIC FUNCTIONS AND PARABOLAS — Vertex form & symmetry
  if (lessonId === 'quadratic-functions-and-parabolas') {
    const title = isBg
      ? 'Каноничен вид на параболата и координати на върха V'
      : 'Vertex form of a parabola and vertex coordinates V';
    const caption =
      s === 0
        ? isBg
          ? String.raw`Стъпка 1: Изнасяме старшия коефициент $a \neq 0$ пред $x^2 + \frac{b}{a}x$.`
          : String.raw`Step 1: Factor the leading coefficient $a \neq 0$ out of $x^2 + \frac{b}{a}x$.`
        : s === 1
          ? isBg
            ? String.raw`Стъпка 2: В скобите прибавяме и изваждаме $\left(\frac{b}{2a}\right)^2$, за да отделим точния квадрат.`
            : String.raw`Step 2: Add and subtract $(\frac{b}{2a})^2$ inside parentheses to complete the square.`
          : s === 2
            ? isBg
              ? String.raw`Стъпка 3: Обединяваме свободния член в $-\frac{D}{4a}$ и четем върха $V\left(-\frac{b}{2a}, -\frac{D}{4a}\right)$.`
              : String.raw`Step 3: Combine the constant into $-\frac{D}{4a}$, revealing vertex $V(-b/2a, -D/4a)$.`
            : isBg
              ? String.raw`Стъпка 4: Понеже $(x - x_0)^2 \ge 0$, параболата е симетрична спрямо $x = x_0$ и достига екстремум точно във върха $V$.`
              : String.raw`Step 4: Since $(x - x_0)^2 \ge 0$, the parabola is symmetric across $x = x_0$ with extremum at $V$.`;

    const body = `
      <line x1="56" y1="158" x2="340" y2="158" stroke="#626778" stroke-width="1.4" />
      <line x1="126" y1="202" x2="126" y2="26" stroke="#626778" stroke-width="1.4" />
      <path d="M 104 38 Q 204 282 304 38" fill="none" stroke="#1c1e2a" stroke-width="2.4" />
      ${s >= 2 ? `<circle cx="204" cy="160" r="5.5" fill="#e06d38" class="mm-step-new" /><text x="204" y="180" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#c45624">V(x₀, y₀)</text>` : ''}
      ${s >= 3 ? `<line x1="204" y1="28" x2="204" y2="196" stroke="#e06d38" stroke-width="2" stroke-dasharray="5 3" class="mm-step-new" /><line x1="144" y1="98" x2="264" y2="98" stroke="#2563eb" stroke-width="1.6" stroke-dasharray="3 3" /><circle cx="144" cy="98" r="3.5" fill="#2563eb" /><circle cx="264" cy="98" r="3.5" fill="#2563eb" />` : ''}

      <rect x="370" y="22" width="342" height="184" rx="12" fill="#f7f8fa" stroke="#e3e6ed" />
      ${stepBadge(386, 34, 310, [{ text: 'f(x) = a(x² + (b/a)x) + c', size: 12 }], s === 0)}
      ${s >= 1 ? stepBadge(386, 78, 310, [{ text: 'f(x) = a(x + b/2a)² − b²/4a + c', size: 11.5 }], s === 1) : ''}
      ${s >= 2 ? stepBadge(386, 122, 310, [{ text: 'f(x) = a(x − x₀)² − D/(4a)', size: 12 }], s === 2) : ''}
      ${s >= 3 ? stepBadge(386, 166, 310, [{ text: isBg ? 'Връх V(−b/2a, −D/4a), ос x = x₀' : 'Vertex V(−b/2a, −D/4a), axis x = x₀', size: 11.5, sans: true }], true, true) : ''}
    `;
    return { title, caption, svg: wrapSvg(title, body) };
  }

  // 26. SYSTEMS OF LINEAR EQUATIONS — Elimination & unique intersection
  if (lessonId === 'systems-of-linear-equations') {
    const title = isBg
      ? 'Извеждане на решението на система 2×2 и пресечната точка'
      : 'Solving a 2×2 linear system and its intersection point';
    const caption =
      s === 0
        ? isBg
          ? String.raw`Стъпка 1: Изравняваме коефициентите пред $y$ (умножаваме по $b_2$ и $b_1$), за да елиминираме $y$.`
          : String.raw`Step 1: Match the $y$-coefficients (multiply by $b_2$ and $b_1$) to eliminate $y$.`
        : s === 1
          ? isBg
            ? String.raw`Стъпка 2: Изваждаме двете уравнения — членът с $y$ изчезва и остава $(a_1 b_2 - a_2 b_1)x = c_1 b_2 - c_2 b_1$.`
            : String.raw`Step 2: Subtracting eliminates $y$, leaving $(a_1 b_2 - a_2 b_1)x = c_1 b_2 - c_2 b_1$.`
          : s === 2
            ? isBg
              ? String.raw`Стъпка 3: По същия начин елиминираме $x$ и получаваме $(a_1 b_2 - a_2 b_1)y = a_1 c_2 - a_2 c_1$.`
              : String.raw`Step 3: Eliminating $x$ analogously gives $(a_1 b_2 - a_2 b_1)y = a_1 c_2 - a_2 c_1$.`
            : isBg
              ? String.raw`Стъпка 4: При $\Delta \neq 0$ делим на $\Delta$ и намираме единствената пресечна точка $(x, y)$ на двете прави.`
              : String.raw`Step 4: When $\Delta \neq 0$, dividing by $\Delta$ pinpoints the unique intersection $(x, y)$ of both lines.`;

    const body = `
      <line x1="56" y1="184" x2="342" y2="184" stroke="#9aa0b2" stroke-width="1.4" />
      <line x1="94" y1="200" x2="94" y2="26" stroke="#9aa0b2" stroke-width="1.4" />
      <line x1="76" y1="176" x2="322" y2="48" stroke="#1c1e2a" stroke-width="2.3" />
      <line x1="76" y1="62" x2="322" y2="178" stroke="#2563eb" stroke-width="2.3" />
      <text x="314" y="42" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#1c1e2a">L₁</text>
      <text x="314" y="170" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#2563eb">L₂</text>
      ${s >= 1 ? `<line x1="201" y1="112" x2="201" y2="184" stroke="#e06d38" stroke-width="1.8" stroke-dasharray="4 3" class="mm-step-new" /><text x="201" y="200" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#c45624">x</text>` : ''}
      ${s >= 2 ? `<line x1="94" y1="112" x2="201" y2="112" stroke="#0d766e" stroke-width="1.8" stroke-dasharray="4 3" class="mm-step-new" /><text x="82" y="116" text-anchor="end" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#0d766e">y</text>` : ''}
      ${s >= 3 ? `<circle cx="201" cy="112" r="6" fill="#e06d38" class="mm-step-new" /><text x="214" y="106" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#c45624">(x, y)</text>` : ''}

      <rect x="370" y="22" width="342" height="184" rx="12" fill="#f7f8fa" stroke="#e3e6ed" />
      ${stepBadge(386, 34, 310, [{ text: 'a₁b₂x + b₁b₂y = c₁b₂  |  a₂b₁x + b₁b₂y = c₂b₁', size: 10 }], s === 0)}
      ${s >= 1 ? stepBadge(386, 78, 310, [{ text: '(a₁b₂ − a₂b₁)x = c₁b₂ − c₂b₁', size: 11.5 }], s === 1) : ''}
      ${s >= 2 ? stepBadge(386, 122, 310, [{ text: '(a₁b₂ − a₂b₁)y = a₁c₂ − a₂c₁', size: 11.5 }], s === 2) : ''}
      ${s >= 3 ? stepBadge(386, 166, 310, [{ text: 'x = Δₓ / Δ,   y = Δ_y / Δ  (Δ ≠ 0)', size: 12 }], true, true) : ''}
    `;
    return { title, caption, svg: wrapSvg(title, body) };
  }

  // 27. FRACTIONS — Equivalence a/b = c/d <=> ad = bc
  if (lessonId === 'fractions') {
    const title = isBg
      ? 'Доказателство за равенство на дроби a/b = c/d ⇔ a·d = b·c'
      : 'Proving fraction equivalence a/b = c/d ⇔ a·d = b·c';
    const caption =
      s === 0
        ? isBg
          ? String.raw`Стъпка 1: Разширяваме двете дроби до общия знаменател $b \cdot d$ (обща мрежа от равни части).`
          : String.raw`Step 1: Subdivide both fractions to the common denominator $b \cdot d$.`
        : s === 1
          ? isBg
            ? String.raw`Стъпка 2: Щом $\frac{a}{b} = \frac{c}{d}$, числителите над общия знаменател $bd$ съвпадат: $a \cdot d = b \cdot c$.`
            : String.raw`Step 2: When $\frac{a}{b} = \frac{c}{d}$, numerators over $bd$ match: $a \cdot d = b \cdot c$.`
          : s === 2
            ? isBg
              ? String.raw`Стъпка 3: Обратно — от $a \cdot d = b \cdot c$ делим двете страни на ненулевия знаменател $b \cdot d$.`
              : String.raw`Step 3: Conversely, from $a \cdot d = b \cdot c$ divide both sides by $b \cdot d$.`
            : isBg
              ? String.raw`Стъпка 4: Съкращаваме $d$ вляво и $b$ вдясно и получаваме $\frac{a}{b} = \frac{c}{d}$.`
              : String.raw`Step 4: Cancel $d$ on the left and $b$ on the right to recover $\frac{a}{b} = \frac{c}{d}$.`;

    const body = `
      <!-- Two visual bars: 2/3 and 4/6 subdivided to 6ths -->
      <text x="64" y="54" font-family="IBM Plex Mono, monospace" font-size="13" font-weight="700" fill="#1c1e2a">a / b  (2/3)</text>
      <rect x="64" y="64" width="240" height="38" rx="6" fill="#f7f8fa" stroke="#1c1e2a" stroke-width="1.8" />
      <rect x="64" y="64" width="160" height="38" rx="5" fill="#fef3ec" stroke="#e06d38" stroke-width="1.8" />
      <line x1="144" y1="64" x2="144" y2="102" stroke="#1c1e2a" stroke-width="1.5" />
      <line x1="224" y1="64" x2="224" y2="102" stroke="#1c1e2a" stroke-width="1.5" />
      ${s >= 0 ? `<line x1="104" y1="64" x2="104" y2="102" stroke="#e06d38" stroke-dasharray="3 2" /><line x1="184" y1="64" x2="184" y2="102" stroke="#e06d38" stroke-dasharray="3 2" /><line x1="264" y1="64" x2="264" y2="102" stroke="#e06d38" stroke-dasharray="3 2" />` : ''}

      <text x="64" y="138" font-family="IBM Plex Mono, monospace" font-size="13" font-weight="700" fill="#1c1e2a">c / d  (4/6)</text>
      <rect x="64" y="148" width="240" height="38" rx="6" fill="#f7f8fa" stroke="#1c1e2a" stroke-width="1.8" />
      <rect x="64" y="148" width="160" height="38" rx="5" fill="#edf3ff" stroke="#2563eb" stroke-width="1.8" />
      <line x1="104" y1="148" x2="104" y2="186" stroke="#1c1e2a" stroke-width="1.3" />
      <line x1="144" y1="148" x2="144" y2="186" stroke="#1c1e2a" stroke-width="1.3" />
      <line x1="184" y1="148" x2="184" y2="186" stroke="#1c1e2a" stroke-width="1.3" />
      <line x1="224" y1="148" x2="224" y2="186" stroke="#1c1e2a" stroke-width="1.3" />
      <line x1="264" y1="148" x2="264" y2="186" stroke="#1c1e2a" stroke-width="1.3" />

      <rect x="348" y="22" width="364" height="184" rx="12" fill="#f7f8fa" stroke="#e3e6ed" />
      ${stepBadge(366, 34, 328, [{ text: 'a/b = (a·d)/(b·d),  c/d = (b·c)/(b·d)', size: 11.5 }], s === 0)}
      ${s >= 1 ? stepBadge(366, 78, 328, [{ text: 'a/b = c/d  ⇒  a·d = b·c', size: 12.5 }], s === 1) : ''}
      ${s >= 2 ? stepBadge(366, 122, 328, [{ text: 'a·d = b·c  ⇒  (a·d)/(b·d) = (b·c)/(b·d)', size: 11 }], s === 2) : ''}
      ${s >= 3 ? stepBadge(366, 166, 328, [{ text: 'a / b = c / d   ⇔   a · d = b · c', size: 13 }], true, true) : ''}
    `;
    return { title, caption, svg: wrapSvg(title, body) };
  }

  // 28. PRIMES AND FACTORIZATION — Euclid's infinitude of primes
  if (lessonId === 'primes-and-factorization') {
    const title = isBg
      ? 'Доказателство на Евклид за безкрайно много прости числа'
      : 'Euclid’s proof of infinitely many primes';
    const caption =
      s === 0
        ? isBg
          ? String.raw`Стъпка 1: От произволен краен списък $p_1, \dots, p_k$ построяваме числото $N = p_1 \cdot p_2 \cdots p_k + 1$.`
          : String.raw`Step 1: From any finite list $p_1, \dots, p_k$, build $N = p_1 \cdot p_2 \cdots p_k + 1$.`
        : s === 1
          ? isBg
            ? String.raw`Стъпка 2: Тъй като $N > 1$, то задължително има поне един прост делител $q \mid N$.`
            : String.raw`Step 2: Because $N > 1$, it must have at least one prime divisor $q \mid N$.`
          : s === 2
            ? isBg
              ? String.raw`Стъпка 3: При делене на всяко $p_i$ от списъка числото $N$ дава остатък $1 \neq 0$, затова $q \neq p_i$.`
              : String.raw`Step 3: Dividing $N$ by any $p_i$ leaves remainder $1 \neq 0$, so $q \neq p_i$.`
            : isBg
              ? String.raw`Стъпка 4: Простият делител $q$ е ново просто число извън списъка — списъкът никога не е пълен!`
              : String.raw`Step 4: Prime $q$ is outside the list — no finite list can ever contain all primes!`;

    const body = `
      <rect x="44" y="34" width="290" height="58" rx="10" fill="#f7f8fa" stroke="#1c1e2a" stroke-width="1.8" />
      <text x="189" y="57" text-anchor="middle" font-family="Manrope, sans-serif" font-size="11.5" font-weight="700" fill="#626778">${isBg ? 'Краен списък прости числа' : 'Any finite list of primes'}</text>
      <text x="189" y="79" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="13.5" font-weight="700" fill="#1c1e2a">p₁,  p₂,  … ,  pₖ</text>

      <g${s === 0 ? ' class="mm-step-new"' : ''}>
        <rect x="44" y="114" width="290" height="58" rx="10" fill="#fef3ec" stroke="#e06d38" stroke-width="2" />
        <text x="189" y="138" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="14" font-weight="700" fill="#c45624">N = (p₁ · p₂ · … · pₖ) + 1</text>
        <text x="189" y="159" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="600" fill="#626778">2 · 3 · 5 + 1 = 31</text>
      </g>
      ${s >= 2 ? `<text x="189" y="196" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#c45624" class="mm-step-new">N mod pᵢ = 1 ≠ 0</text>` : ''}

      <rect x="370" y="22" width="342" height="184" rx="12" fill="#f7f8fa" stroke="#e3e6ed" />
      ${stepBadge(386, 34, 310, [{ text: 'N = p₁ · p₂ · … · pₖ + 1', size: 12.5 }], s === 0)}
      ${s >= 1 ? stepBadge(386, 78, 310, [{ text: isBg ? 'N > 1 ⇒ съществува прост q | N' : 'N > 1 ⇒ some prime q | N', size: 11.5, sans: true }], s === 1) : ''}
      ${s >= 2 ? stepBadge(386, 122, 310, [{ text: 'pᵢ ∤ N  ⇒  q ∉ {p₁, …, pₖ}', size: 12.5 }], s === 2) : ''}
      ${s >= 3 ? stepBadge(386, 166, 310, [{ text: isBg ? 'Простите числа са безкрайно много' : 'Infinitely many primes exist', size: 12.5, sans: true }], true, true) : ''}
    `;
    return { title, caption, svg: wrapSvg(title, body) };
  }

  // 29. ALGEBRAIC EXPRESSIONS & MONOMIALS — Distributive law area grid
  if (lessonId === 'algebraic-expressions-and-monomials') {
    const title = isBg
      ? 'Разпределителен закон и разкриване на (a + b)(c + d)'
      : 'Distributive law and expanding (a + b)(c + d)';
    const caption =
      s === 0
        ? isBg
          ? String.raw`Стъпка 1: Целият правоъгълник с височина $a$ и основа $b + c$ има лице $a(b + c)$.`
          : String.raw`Step 1: A single rectangle of height $a$ and width $b + c$ has area $a(b + c)$.`
        : s === 1
          ? isBg
            ? String.raw`Стъпка 2: Вертикалният разрез го дели на две парчета с лица $ab$ и $ac$, така че $a(b + c) = ab + ac$.`
            : String.raw`Step 2: A vertical cut splits it into two sub-rectangles $ab$ and $ac$, giving $a(b + c) = ab + ac$.`
          : s === 2
            ? isBg
              ? String.raw`Стъпка 3: За $(a + b)(c + d)$ разкриваме първо по $c$ и $d$: $(a + b)c + (a + b)d$.`
              : String.raw`Step 3: For $(a + b)(c + d)$, distribute $(a + b)$ first into $(a + b)c + (a + b)d$.`
            : isBg
              ? String.raw`Стъпка 4: Второто разкриване дава четирите плочки $ac + ad + bc + bd$.`
              : String.raw`Step 4: A second expansion reveals all four tiles $ac + ad + bc + bd$.`;

    const body = `
      ${
        s === 0
          ? `<g class="mm-step-new">
              <rect x="66" y="56" width="248" height="104" rx="6" fill="#fef3ec" stroke="#e06d38" stroke-width="2.4" />
              <text x="190" y="114" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="16" font-weight="700" fill="#c45624">a · (b + c)</text>
              <text x="54" y="114" text-anchor="end" font-family="IBM Plex Mono, monospace" font-size="13" font-weight="700" fill="#1c1e2a">a</text>
              <text x="190" y="44" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="13" font-weight="700" fill="#1c1e2a">b + c</text>
            </g>`
          : s === 1
            ? `<g class="mm-step-new">
                <rect x="66" y="56" width="152" height="104" fill="#1c1e2a" />
                <rect x="218" y="56" width="96" height="104" fill="#edf3ff" stroke="#2563eb" stroke-width="2" />
                <text x="142" y="114" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="15" font-weight="700" fill="#ffffff">a·b</text>
                <text x="266" y="114" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="15" font-weight="700" fill="#2563eb">a·c</text>
                <text x="142" y="44" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12.5" font-weight="700" fill="#1c1e2a">b</text>
                <text x="266" y="44" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12.5" font-weight="700" fill="#2563eb">c</text>
              </g>`
            : s === 2
              ? `<g class="mm-step-new">
                  <rect x="66" y="46" width="152" height="146" fill="#e8f6f4" stroke="#0d766e" stroke-width="2.2" />
                  <rect x="218" y="46" width="96" height="146" fill="#fef3ec" stroke="#e06d38" stroke-width="2.2" />
                  <text x="142" y="124" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="14" font-weight="700" fill="#0d766e">(a + b)·c</text>
                  <text x="266" y="124" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="14" font-weight="700" fill="#c45624">(a + b)·d</text>
                  <text x="54" y="124" text-anchor="end" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#1c1e2a">a+b</text>
                </g>`
              : `<g class="mm-step-new">
                  <rect x="66" y="46" width="152" height="84" fill="#1c1e2a" />
                  <rect x="218" y="46" width="96" height="84" fill="#edf3ff" stroke="#2563eb" stroke-width="1.8" />
                  <rect x="66" y="130" width="152" height="62" fill="#e8f6f4" stroke="#0d766e" stroke-width="1.8" />
                  <rect x="218" y="130" width="96" height="62" fill="#fef3ec" stroke="#e06d38" stroke-width="1.8" />
                  <text x="142" y="94" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="15" font-weight="700" fill="#ffffff">a·c</text>
                  <text x="266" y="94" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="14" font-weight="700" fill="#2563eb">a·d</text>
                  <text x="142" y="166" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="14" font-weight="700" fill="#0d766e">b·c</text>
                  <text x="266" y="166" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="14" font-weight="700" fill="#c45624">b·d</text>
                </g>`
      }

      <rect x="358" y="22" width="354" height="184" rx="12" fill="#f7f8fa" stroke="#e3e6ed" />
      ${stepBadge(374, 34, 322, [{ text: 'S = a · (b + c)', size: 13 }], s === 0)}
      ${s >= 1 ? stepBadge(374, 78, 322, [{ text: 'a(b + c) = ab + ac', size: 13 }], s === 1) : ''}
      ${s >= 2 ? stepBadge(374, 122, 322, [{ text: '(a + b)(c + d) = (a + b)c + (a + b)d', size: 11.5 }], s === 2) : ''}
      ${s >= 3 ? stepBadge(374, 166, 322, [{ text: '(a + b)(c + d) = ac + ad + bc + bd', size: 12 }], true, true) : ''}
    `;
    return { title, caption, svg: wrapSvg(title, body) };
  }

  // 30. LINEAR INEQUALITIES & INTERVALS — Sign flip under negative multiplier
  if (lessonId === 'linear-inequalities-and-intervals') {
    const title = isBg
      ? 'Доказателство за обръщане на знака при умножение с k < 0'
      : 'Proof that multiplying by k < 0 flips the inequality sign';
    const caption =
      s === 0
        ? isBg
          ? String.raw`Стъпка 1: Условието $u < v$ означава, че $v$ е вдясно от $u$ и разликата $v - u > 0$.`
          : String.raw`Step 1: The relation $u < v$ means $v$ lies to the right of $u$, so $v - u > 0$.`
        : s === 1
          ? isBg
            ? String.raw`Стъпка 2: Понеже множителят $k < 0$, противоположното му число $-k$ е строго положително ($-k > 0$).`
            : String.raw`Step 2: Because $k < 0$, its opposite $-k$ is strictly positive ($-k > 0$).`
          : s === 2
            ? isBg
              ? String.raw`Стъпка 3: Произведението на две положителни числа е положително: $(-k)(v - u) = ku - kv > 0$.`
              : String.raw`Step 3: Multiplying two positive numbers stays positive: $(-k)(v - u) = ku - kv > 0$.`
            : isBg
              ? String.raw`Стъпка 4: Прехвърляме $kv$ и виждаме отразената числова ос: $ku > kv$!`
              : String.raw`Step 4: Adding $kv$ shows the mirrored number line: $ku > kv$!`;

    const body = `
      <!-- Top number line u < v -->
      <line x1="42" y1="68" x2="334" y2="68" stroke="#1c1e2a" stroke-width="2" />
      <polygon points="340,68 331,64 331,72" fill="#1c1e2a" />
      <line x1="184" y1="60" x2="184" y2="76" stroke="#626778" stroke-width="1.5" />
      <text x="184" y="92" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11" fill="#626778">0</text>
      <circle cx="226" cy="68" r="5" fill="#2563eb" />
      <text x="226" y="54" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#2563eb">u</text>
      <circle cx="294" cy="68" r="5" fill="#e06d38" />
      <text x="294" y="54" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#c45624">v</text>
      ${s === 0 ? `<line x1="232" y1="68" x2="288" y2="68" stroke="#0d766e" stroke-width="4" class="mm-step-new" /><text x="260" y="90" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="#0d766e">v − u &gt; 0</text>` : ''}
      ${
        s >= 3
          ? `<g class="mm-step-new">
              <path d="M 226 76 Q 184 114 142 152" fill="none" stroke="#2563eb" stroke-width="1.8" stroke-dasharray="4 3" />
              <path d="M 294 76 Q 184 124 74 152" fill="none" stroke="#e06d38" stroke-width="1.8" stroke-dasharray="4 3" />
              <line x1="42" y1="164" x2="334" y2="164" stroke="#1c1e2a" stroke-width="2" />
              <polygon points="340,164 331,160 331,168" fill="#1c1e2a" />
              <line x1="184" y1="156" x2="184" y2="172" stroke="#626778" stroke-width="1.5" />
              <circle cx="74" cy="164" r="5.5" fill="#e06d38" />
              <text x="74" y="190" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#c45624">k·v</text>
              <circle cx="142" cy="164" r="5.5" fill="#2563eb" />
              <text x="142" y="190" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#2563eb">k·u</text>
            </g>`
          : s >= 1
            ? `<rect x="78" y="126" width="212" height="52" rx="9" fill="#fef3ec" stroke="#e06d38" stroke-width="1.8" class="mm-step-new" />
               <text x="184" y="158" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="13" font-weight="700" fill="#c45624">${s === 1 ? 'k < 0  ⇒  −k > 0' : '(−k)(v − u) = ku − kv > 0'}</text>`
            : ''
      }

      <rect x="366" y="22" width="346" height="184" rx="12" fill="#f7f8fa" stroke="#e3e6ed" />
      ${stepBadge(382, 34, 314, [{ text: 'u < v   ⇔   v − u > 0', size: 12.5 }], s === 0)}
      ${s >= 1 ? stepBadge(382, 78, 314, [{ text: 'k < 0   ⇔   −k > 0', size: 12.5 }], s === 1) : ''}
      ${s >= 2 ? stepBadge(382, 122, 314, [{ text: '(−k)(v − u) > 0  ⇒  ku − kv > 0', size: 11.5 }], s === 2) : ''}
      ${s >= 3 ? stepBadge(382, 166, 314, [{ text: 'k < 0,  u < v   ⇒   k·u > k·v', size: 13 }], true, true) : ''}
    `;
    return { title, caption, svg: wrapSvg(title, body) };
  }

  // 31. VIETA'S FORMULAS & QUADRATIC FACTORING
  if (lessonId === 'vietas-formulas-and-quadratic-factoring') {
    const title = isBg
      ? 'Извеждане на формулите на Виет и разлагането a(x − x₁)(x − x₂)'
      : 'Deriving Vieta’s formulas and factorization a(x − x₁)(x − x₂)';
    const caption =
      s === 0
        ? isBg
          ? String.raw`Стъпка 1: Двата корена $x_1 = \frac{-b + \sqrt{D}}{2a}$ и $x_2 = \frac{-b - \sqrt{D}}{2a}$ лежат симетрично около $-\frac{b}{2a}$.`
          : String.raw`Step 1: Roots $x_1 = \frac{-b + \sqrt{D}}{2a}$ and $x_2 = \frac{-b - \sqrt{D}}{2a}$ sit symmetrically around $-\frac{b}{2a}$.`
        : s === 1
          ? isBg
            ? String.raw`Стъпка 2: При събиране $+\sqrt{D}$ и $-\sqrt{D}$ се унищожават и получаваме $x_1 + x_2 = -\frac{b}{a}$.`
            : String.raw`Step 2: Adding cancels $\pm\sqrt{D}$, leaving $x_1 + x_2 = -\frac{b}{a}$.`
          : s === 2
            ? isBg
              ? String.raw`Стъпка 3: При умножение разликата на квадрати дава $\frac{b^2 - (b^2 - 4ac)}{4a^2} = \frac{c}{a}$.`
              : String.raw`Step 3: Multiplying via difference of squares yields $\frac{b^2 - (b^2 - 4ac)}{4a^2} = \frac{c}{a}$.`
            : isBg
              ? String.raw`Стъпка 4: Заместваме $\frac{b}{a} = -(x_1+x_2)$ и $\frac{c}{a} = x_1 x_2$, за да получим $ax^2 + bx + c = a(x - x_1)(x - x_2)$.`
              : String.raw`Step 4: Substituting $\frac{b}{a} = -(x_1+x_2)$ and $\frac{c}{a} = x_1 x_2$ yields $ax^2 + bx + c = a(x - x_1)(x - x_2)$.`;

    const body = `
      <line x1="42" y1="148" x2="342" y2="148" stroke="#626778" stroke-width="1.5" />
      <line x1="192" y1="28" x2="192" y2="196" stroke="#2563eb" stroke-width="1.7" stroke-dasharray="5 3" />
      <path d="M 88 32 Q 192 316 296 32" fill="none" stroke="${s === 3 ? '#e06d38' : '#1c1e2a'}" stroke-width="2.6" />
      <circle cx="134" cy="148" r="5.5" fill="#e06d38" />
      <circle cx="250" cy="148" r="5.5" fill="#e06d38" />
      <text x="126" y="170" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12.5" font-weight="700" fill="#c45624">x₁</text>
      <text x="258" y="170" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12.5" font-weight="700" fill="#c45624">x₂</text>
      <text x="192" y="212" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#2563eb">−b / (2a)</text>
      ${s === 1 ? `<line x1="138" y1="122" x2="246" y2="122" stroke="#0d766e" stroke-width="2.4" class="mm-step-new" /><text x="192" y="114" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#0d766e">x₁ + x₂ = −b/a</text>` : ''}
      ${s === 2 ? `<rect x="112" y="96" width="160" height="32" rx="7" fill="#fef3ec" stroke="#e06d38" class="mm-step-new" /><text x="192" y="117" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12.5" font-weight="700" fill="#c45624">x₁ · x₂ = c / a</text>` : ''}

      <rect x="366" y="22" width="346" height="184" rx="12" fill="#f7f8fa" stroke="#e3e6ed" />
      ${stepBadge(382, 34, 314, [{ text: 'x₁,₂ = (−b ± √D) / (2a)', size: 12.5 }], s === 0)}
      ${s >= 1 ? stepBadge(382, 78, 314, [{ text: 'x₁ + x₂ = −2b / (2a) = −b / a', size: 12 }], s === 1) : ''}
      ${s >= 2 ? stepBadge(382, 122, 314, [{ text: 'x₁ · x₂ = (b² − D) / (4a²) = c / a', size: 12 }], s === 2) : ''}
      ${s >= 3 ? stepBadge(382, 166, 314, [{ text: 'ax² + bx + c = a(x − x₁)(x − x₂)', size: 12.5 }], true, true) : ''}
    `;
    return { title, caption, svg: wrapSvg(title, body) };
  }

  // 32. NONLINEAR & QUADRATIC SYSTEMS — Symmetric system x+y=s, xy=p
  if (lessonId === 'nonlinear-and-quadratic-systems') {
    const title = isBg
      ? 'Решаване на симетрична система x + y = s, x·y = p чрез заместване'
      : 'Solving symmetric system x + y = s, x·y = p via substitution';
    const caption =
      s === 0
        ? isBg
          ? String.raw`Стъпка 1: От линейното уравнение $x + y = s$ изразяваме правата $y = s - x$.`
          : String.raw`Step 1: Isolate $y = s - x$ from the linear equation $x + y = s$.`
        : s === 1
          ? isBg
            ? String.raw`Стъпка 2: Заместваме в хиперболата $x \cdot y = p$ и получаваме $x^2 - sx + p = 0$.`
            : String.raw`Step 2: Substitute into hyperbola $x \cdot y = p$ to obtain $x^2 - sx + p = 0$.`
          : s === 2
            ? isBg
              ? String.raw`Стъпка 3: Дискриминантата $D = s^2 - 4p$ определя броя общи точки и корените $t_1, t_2$.`
              : String.raw`Step 3: Discriminant $D = s^2 - 4p$ counts intersections and gives roots $t_1, t_2$.`
            : isBg
              ? String.raw`Стъпка 4: Двете решения $(t_1, t_2)$ и $(t_2, t_1)$ са огледални точки спрямо правата $y = x$.`
              : String.raw`Step 4: The two solutions $(t_1, t_2)$ and $(t_2, t_1)$ mirror each other across $y = x$.`;

    const body = `
      <line x1="56" y1="192" x2="338" y2="192" stroke="#626778" stroke-width="1.4" />
      <line x1="76" y1="206" x2="76" y2="26" stroke="#626778" stroke-width="1.4" />
      <g${s === 0 ? ' class="mm-step-new"' : ''}>
        <line x1="90" y1="52" x2="290" y2="202" stroke="#2563eb" stroke-width="2.6" />
        <text x="274" y="206" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="#2563eb">y = s − x</text>
      </g>
      ${
        s >= 1
          ? `<g${s === 1 ? ' class="mm-step-new"' : ''}>
              <path d="M 102 36 Q 134 146 322 174" fill="none" stroke="#0d766e" stroke-width="2.6" />
              <text x="316" y="164" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="#0d766e">xy = p</text>
            </g>`
          : ''
      }
      ${
        s >= 2
          ? `<g${s === 2 ? ' class="mm-step-new"' : ''}>
              <line x1="136" y1="86" x2="136" y2="192" stroke="#e06d38" stroke-width="1.6" stroke-dasharray="4 3" />
              <line x1="222" y1="150" x2="222" y2="192" stroke="#e06d38" stroke-width="1.6" stroke-dasharray="4 3" />
              <text x="136" y="208" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#c45624">t₁</text>
              <text x="222" y="208" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#c45624">t₂</text>
            </g>`
          : ''
      }
      ${
        s >= 3
          ? `<g class="mm-step-new">
              <line x1="76" y1="192" x2="262" y2="34" stroke="#9aa0b2" stroke-width="1.4" stroke-dasharray="4 3" />
              <circle cx="136" cy="86" r="6" fill="#e06d38" stroke="#ffffff" stroke-width="1.6" />
              <circle cx="222" cy="150" r="6" fill="#e06d38" stroke="#ffffff" stroke-width="1.6" />
              <text x="148" y="80" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#c45624">(t₁, t₂)</text>
              <text x="234" y="146" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#c45624">(t₂, t₁)</text>
            </g>`
          : ''
      }

      <rect x="366" y="22" width="346" height="184" rx="12" fill="#f7f8fa" stroke="#e3e6ed" />
      ${stepBadge(382, 34, 314, [{ text: 'x + y = s   ⇒   y = s − x', size: 12.5 }], s === 0)}
      ${s >= 1 ? stepBadge(382, 78, 314, [{ text: 'x(s − x) = p   ⇔   x² − sx + p = 0', size: 11.5 }], s === 1) : ''}
      ${s >= 2 ? stepBadge(382, 122, 314, [{ text: 'D = s² − 4p ≥ 0,   t₁,₂ = (s ± √D)/2', size: 11.5 }], s === 2) : ''}
      ${s >= 3 ? stepBadge(382, 166, 314, [{ text: '(x, y) ∈ { (t₁, t₂),  (t₂, t₁) }', size: 12.5 }], true, true) : ''}
    `;
    return { title, caption, svg: wrapSvg(title, body) };
  }

  // 37. INTEGER OPERATIONS & SIGN RULES — Why (-a)(-b) = +ab
  if (lessonId === 'integer-operations-and-sign-rules') {
    const title = isBg
      ? 'Постъпково доказателство на (−a)·(−b) = +ab чрез дистрибутивния закон'
      : 'Step-by-step proof of (−a)·(−b) = +ab via distributivity';
    const caption =
      s === 0
        ? isBg
          ? String.raw`Стъпка 1: Тръгваме от $b + (-b) = 0$ и умножаваме по $(-a)$, за да запазим $0$.`
          : String.raw`Step 1: Start from $b + (-b) = 0$ and multiply by $(-a)$ so the product stays $0$.`
        : s === 1
          ? isBg
            ? String.raw`Стъпка 2: Разкриваме скобите по дистрибутивния закон: $(-a)\cdot b + (-a)\cdot(-b) = 0$.`
            : String.raw`Step 2: Distribute $(-a)$ across both terms: $(-a)\cdot b + (-a)\cdot(-b) = 0$.`
          : s === 2
            ? isBg
              ? String.raw`Стъпка 3: Понеже $(-a)\cdot b = -ab$, равенството става $-ab + (-a)\cdot(-b) = 0$.`
              : String.raw`Step 3: Substituting $(-a)\cdot b = -ab$ turns the sum into $-ab + (-a)\cdot(-b) = 0$.`
            : isBg
              ? String.raw`Стъпка 4: Прибавяме $ab$ към двете страни — единствената стойност е $(-a)\cdot(-b) = +ab$.`
              : String.raw`Step 4: Adding $ab$ to both sides uniquely forces $(-a)\cdot(-b) = +ab$.`;

    const body = `
      <rect x="24" y="22" width="322" height="184" rx="12" fill="#f7f8fa" stroke="#e3e6ed" />
      <line x1="46" y1="128" x2="322" y2="128" stroke="#1c1e2a" stroke-width="2" />
      <polygon points="328,128 318,124 318,132" fill="#1c1e2a" />
      <line x1="185" y1="118" x2="185" y2="138" stroke="#1c1e2a" stroke-width="2.2" />
      <text x="185" y="156" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12.5" font-weight="700" fill="#171821">0</text>
      ${
        s === 0
          ? `<g class="mm-step-new">
              <circle cx="122" cy="128" r="5" fill="#2563eb" />
              <circle cx="248" cy="128" r="5" fill="#0d766e" />
              <text x="122" y="156" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#2563eb">−b</text>
              <text x="248" y="156" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#0d766e">+b</text>
              <text x="185" y="76" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="13" font-weight="700" fill="#c45624">b + (−b) = 0</text>
            </g>`
          : ''
      }
      ${
        s >= 1
          ? `<g${s === 1 ? ' class="mm-step-new"' : ''}>
              <circle cx="88" cy="128" r="5.5" fill="#2563eb" />
              <text x="88" y="156" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#2563eb">−ab</text>
            </g>`
          : ''
      }
      ${
        s >= 2
          ? `<g${s === 2 ? ' class="mm-step-new"' : ''}>
              <path d="M 88 118 Q 136 68 185 118" fill="none" stroke="#2563eb" stroke-width="2" stroke-dasharray="4 3" />
              <text x="136" y="84" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#2563eb">−ab</text>
            </g>`
          : ''
      }
      ${
        s >= 3
          ? `<g class="mm-step-new">
              <circle cx="282" cy="128" r="6" fill="#e06d38" />
              <text x="282" y="156" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12.5" font-weight="700" fill="#c45624">+ab</text>
              <path d="M 185 118 Q 233 68 282 118" fill="none" stroke="#e06d38" stroke-width="2.6" />
              <text x="234" y="84" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#c45624">(−a)(−b)</text>
            </g>`
          : ''
      }
      <rect x="370" y="22" width="342" height="184" rx="12" fill="#f7f8fa" stroke="#e3e6ed" />
      ${stepBadge(386, 34, 310, [{ text: '(−a) · (b + (−b)) = 0', size: 12.5 }], s === 0)}
      ${s >= 1 ? stepBadge(386, 78, 310, [{ text: '(−a)·b + (−a)·(−b) = 0', size: 12 }], s === 1) : ''}
      ${s >= 2 ? stepBadge(386, 122, 310, [{ text: '−ab + (−a)·(−b) = 0', size: 12.5 }], s === 2) : ''}
      ${s >= 3 ? stepBadge(386, 166, 310, [{ text: '(−a) · (−b) = +ab', size: 13.5 }], true, true) : ''}
    `;
    return { title, caption, svg: wrapSvg(title, body) };
  }

  // 38. FRACTION OPERATIONS — Reciprocal division
  if (lessonId === 'fraction-operations-and-word-problems') {
    const title = isBg
      ? 'Постъпково доказателство на делението на дроби чрез реципрочна дроб'
      : 'Step-by-step proof of dividing fractions via the reciprocal';
    const caption =
      s === 0
        ? isBg
          ? String.raw`Стъпка 1: Записваме делението $\frac{a}{b} : \frac{c}{d}$ като съставна дроб с числител $\frac{a}{b}$ и знаменател $\frac{c}{d}$.`
          : String.raw`Step 1: Write $\frac{a}{b} \div \frac{c}{d}$ as a compound fraction with top $\frac{a}{b}$ and bottom $\frac{c}{d}$.`
        : s === 1
          ? isBg
            ? String.raw`Стъпка 2: Умножаваме и числителя, и знаменателя по реципрочната дроб $\frac{d}{c}$.`
            : String.raw`Step 2: Multiply both numerator and denominator by the reciprocal $\frac{d}{c}$.`
          : s === 2
            ? isBg
              ? String.raw`Стъпка 3: Знаменателят $\frac{c}{d} \cdot \frac{d}{c} = \frac{cd}{dc}$ се съкращава точно до $1$.`
              : String.raw`Step 3: The denominator $\frac{c}{d} \cdot \frac{d}{c} = \frac{cd}{dc}$ cancels cleanly to $1$.`
            : isBg
              ? String.raw`Стъпка 4: Делението на $1$ оставя $\frac{a}{b} \cdot \frac{d}{c} = \frac{ad}{bc}$.`
              : String.raw`Step 4: Dividing by $1$ leaves $\frac{a}{b} \cdot \frac{d}{c} = \frac{ad}{bc}$.`;

    const body = `
      <rect x="24" y="22" width="322" height="184" rx="12" fill="#f7f8fa" stroke="#e3e6ed" />
      <text x="185" y="84" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="16" font-weight="700" fill="#1c1e2a">${
        s === 0 ? 'a / b' : '(a / b) · (d / c)'
      }</text>
      <line x1="68" y1="108" x2="302" y2="108" stroke="#1c1e2a" stroke-width="2.4" />
      <text x="185" y="140" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="16" font-weight="700" fill="${
        s >= 2 ? '#0d766e' : '#2563eb'
      }">${s === 0 ? 'c / d' : s === 1 ? '(c / d) · (d / c)' : '1'}</text>
      ${
        s === 1
          ? `<g class="mm-step-new">
              <rect x="206" y="60" width="84" height="32" rx="7" fill="#fef3ec" fill-opacity="0.45" stroke="#e06d38" stroke-width="1.8" />
              <rect x="206" y="118" width="84" height="32" rx="7" fill="#fef3ec" fill-opacity="0.45" stroke="#e06d38" stroke-width="1.8" />
            </g>`
          : ''
      }
      ${
        s >= 3
          ? `<g class="mm-step-new">
              <rect x="78" y="160" width="214" height="32" rx="8" fill="#1c1e2a" />
              <text x="185" y="181" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="13.5" font-weight="700" fill="#f3a683">= (a · d) / (b · c)</text>
            </g>`
          : ''
      }

      <rect x="370" y="22" width="342" height="184" rx="12" fill="#f7f8fa" stroke="#e3e6ed" />
      ${stepBadge(386, 34, 310, [{ text: '(a/b) : (c/d) = (a/b) / (c/d)', size: 12 }], s === 0)}
      ${s >= 1 ? stepBadge(386, 78, 310, [{ text: isBg ? 'Умножи горе и долу по d/c' : 'Multiply top & bottom by d/c', size: 12, sans: true }], s === 1) : ''}
      ${s >= 2 ? stepBadge(386, 122, 310, [{ text: '(c/d) · (d/c) = 1', size: 12.5 }], s === 2) : ''}
      ${s >= 3 ? stepBadge(386, 166, 310, [{ text: '(a/b) : (c/d) = (a/b) · (d/c)', size: 12.5 }], true, true) : ''}
    `;
    return { title, caption, svg: wrapSvg(title, body) };
  }

  // 39. UNIT CIRCLE, RADIANS & REDUCTION FORMULAS
  if (lessonId === 'unit-circle-radians-and-reduction-formulas') {
    const title = isBg
      ? 'Постъпково доказателство на формулите за приведение на единичната окръжност'
      : 'Step-by-step proof of reduction formulas on the unit circle';
    const caption =
      s === 0
        ? isBg
          ? String.raw`Стъпка 1: Нанасяме точка $P(\cos\alpha, \sin\alpha)$ върху единичната окръжност $x^2 + y^2 = 1$ под ъгъл $\alpha$.`
          : String.raw`Step 1: Plot $P(\cos\alpha, \sin\alpha)$ on the unit circle $x^2 + y^2 = 1$ at angle $\alpha$.`
        : s === 1
          ? isBg
            ? String.raw`Стъпка 2: Отразяваме $P(x, y)$ спрямо оста $Oy$ до $Q(-x, y)$ под ъгъл $180^\circ - \alpha$.`
            : String.raw`Step 2: Reflect $P(x, y)$ across $Oy$ to $Q(-x, y)$ at angle $180^\circ - \alpha$.`
          : s === 2
            ? isBg
              ? String.raw`Стъпка 3: Височината $y$ остава същата, а $x$ сменя знака: $\sin(180^\circ-\alpha)=\sin\alpha$, $\cos(180^\circ-\alpha)=-\cos\alpha$.`
              : String.raw`Step 3: Height $y$ stays equal while $x$ flips sign: $\sin(180^\circ-\alpha)=\sin\alpha$, $\cos(180^\circ-\alpha)=-\cos\alpha$.`
            : isBg
              ? String.raw`Стъпка 4: Отражението спрямо правата $y = x$ разменя $x$ и $y$ в $R(y, x)$: $\sin(90^\circ-\alpha)=\cos\alpha$, $\cos(90^\circ-\alpha)=\sin\alpha$.`
              : String.raw`Step 4: Reflecting across $y = x$ swaps $(x, y) \to (y, x)$: $\sin(90^\circ-\alpha)=\cos\alpha$, $\cos(90^\circ-\alpha)=\sin\alpha$.`;

    // Center (192, 118), R=76. P at 28 deg -> (192+67, 118-36)=(259, 82), Q -> (125, 82), R at 62 deg -> (192+36, 118-67)=(228, 51)
    const body = `
      <line x1="94" y1="118" x2="290" y2="118" stroke="#9aa0b2" stroke-width="1.4" />
      <line x1="192" y1="22" x2="192" y2="210" stroke="#9aa0b2" stroke-width="1.4" />
      <circle cx="192" cy="118" r="76" fill="none" stroke="#1c1e2a" stroke-width="2" />
      <g${s === 0 ? ' class="mm-step-new"' : ''}>
        <line x1="192" y1="118" x2="259" y2="82" stroke="#e06d38" stroke-width="2.5" />
        <line x1="259" y1="82" x2="259" y2="118" stroke="#e06d38" stroke-width="1.5" stroke-dasharray="3 3" />
        <circle cx="259" cy="82" r="5" fill="#e06d38" />
        <text x="270" y="78" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#c45624">P(x, y)</text>
      </g>
      ${
        s >= 1
          ? `<g${s === 1 || s === 2 ? ' class="mm-step-new"' : ''}>
              <line x1="125" y1="82" x2="259" y2="82" stroke="#0d766e" stroke-width="1.8" stroke-dasharray="4 3" />
              <line x1="192" y1="118" x2="125" y2="82" stroke="#2563eb" stroke-width="2.4" />
              <circle cx="125" cy="82" r="5" fill="#2563eb" />
              <text x="116" y="78" text-anchor="end" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#2563eb">Q(−x, y)</text>
            </g>`
          : ''
      }
      ${
        s >= 3
          ? `<g class="mm-step-new">
              <line x1="130" y1="180" x2="262" y2="48" stroke="#0d766e" stroke-width="1.6" stroke-dasharray="5 3" />
              <line x1="192" y1="118" x2="228" y2="51" stroke="#0d766e" stroke-width="2.4" />
              <circle cx="228" cy="51" r="5" fill="#0d766e" />
              <text x="236" y="42" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#0d766e">R(y, x)</text>
            </g>`
          : ''
      }

      <rect x="370" y="22" width="342" height="184" rx="12" fill="#f7f8fa" stroke="#e3e6ed" />
      ${stepBadge(386, 34, 310, [{ text: 'P(α) = (cos α, sin α)', size: 12.5 }], s === 0)}
      ${s >= 1 ? stepBadge(386, 78, 310, [{ text: 'Q(180° − α) = (−x, y)', size: 12.5 }], s === 1) : ''}
      ${s >= 2 ? stepBadge(386, 122, 310, [{ text: 'sin(180°−α)=sin α, cos=−cos α', size: 11.5 }], s === 2) : ''}
      ${s >= 3 ? stepBadge(386, 166, 310, [{ text: 'sin(90°−α)=cos α, cos=sin α', size: 12 }], true, true) : ''}
    `;
    return { title, caption, svg: wrapSvg(title, body) };
  }

  // 40. BIQUADRATIC & SUBSTITUTION EQUATIONS
  if (lessonId === 'biquadratic-and-substitution-equations') {
    const title = isBg
      ? 'Постъпково доказателство на критерия за 4 реални корена на биквадратно уравнение'
      : 'Step-by-step proof of the 4-real-root criterion for a biquadratic equation';
    const caption =
      s === 0
        ? isBg
          ? String.raw`Стъпка 1: Полагаме $t = x^2 \ge 0$, с което $ax^4 + bx^2 + c = 0$ се свежда до $at^2 + bt + c = 0$.`
          : String.raw`Step 1: Substitute $t = x^2 \ge 0$ to turn $ax^4 + bx^2 + c = 0$ into $at^2 + bt + c = 0$.`
        : s === 1
          ? isBg
            ? String.raw`Стъпка 2: Изискваме $D = b^2 - 4ac > 0$, за да има помощното уравнение два различни реални корена $t_1 \neq t_2$.`
            : String.raw`Step 2: Require $D = b^2 - 4ac > 0$ so the quadratic has two distinct real roots $t_1 \neq t_2$.`
          : s === 2
            ? isBg
              ? String.raw`Стъпка 3: По Виет и двата корена са строго положителни ($t_1, t_2 > 0$) точно при $-\frac{b}{a} > 0$ и $\frac{c}{a} > 0$.`
              : String.raw`Step 3: By Vieta, both roots are positive ($t_1, t_2 > 0$) iff $-\frac{b}{a} > 0$ and $\frac{c}{a} > 0$.`
            : isBg
              ? String.raw`Стъпка 4: Всеки положителен корен $t_i > 0$ ражда двойка симетрични корени $\pm\sqrt{t_1}, \pm\sqrt{t_2}$ — общо $4$ корена.`
              : String.raw`Step 4: Each positive $t_i > 0$ splits into $\pm\sqrt{t_i}$, producing $4$ distinct real roots.`;

    const pts = [];
    for (let i = 0; i <= 64; i++) {
      const x = -3.3 + (i / 64) * 6.6;
      const y = (x * x - 4) * (x * x - 9);
      const sx = 186 + x * 40;
      const sy = 128 - y * 2.0;
      if (sy >= 26 && sy <= 198) pts.push(`${sx.toFixed(1)},${sy.toFixed(1)}`);
    }
    const body = `
      <rect x="24" y="22" width="324" height="184" rx="12" fill="#f7f8fa" stroke="#e3e6ed" />
      <line x1="42" y1="128" x2="332" y2="128" stroke="#626778" stroke-width="1.4" />
      <line x1="186" y1="32" x2="186" y2="196" stroke="#9aa0b2" stroke-width="1.3" stroke-dasharray="4 3" />
      ${
        s >= 1
          ? `<g${s === 1 ? ' class="mm-step-new"' : ''}>
              <polyline points="${pts.join(' ')}" fill="none" stroke="#1c1e2a" stroke-width="2.3" />
            </g>`
          : `<g class="mm-step-new">
              <rect x="76" y="78" width="220" height="44" rx="9" fill="#fef3ec" stroke="#e06d38" />
              <text x="186" y="105" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="14" font-weight="700" fill="#c45624">t = x² ≥ 0</text>
            </g>`
      }
      ${
        s >= 2
          ? `<g${s === 2 ? ' class="mm-step-new"' : ''}>
              <rect x="196" y="34" width="136" height="28" rx="7" fill="#e8f6f4" stroke="#0d766e" />
              <text x="264" y="52" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#0d766e">t₁ &gt; 0,  t₂ &gt; 0</text>
            </g>`
          : ''
      }
      ${
        s >= 3
          ? `<g class="mm-step-new">
              ${[-3, -2, 2, 3]
                .map(
                  (r) =>
                    `<circle cx="${(186 + r * 40).toFixed(1)}" cy="128" r="5.2" fill="#e06d38" />
                     <text x="${(186 + r * 40).toFixed(1)}" y="148" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#c45624">${r}</text>`
                )
                .join('')}
            </g>`
          : ''
      }

      <rect x="370" y="22" width="342" height="184" rx="12" fill="#f7f8fa" stroke="#e3e6ed" />
      ${stepBadge(386, 34, 310, [{ text: 't = x² ≥ 0  ⇒  at² + bt + c = 0', size: 12 }], s === 0)}
      ${s >= 1 ? stepBadge(386, 78, 310, [{ text: 'D = b² − 4ac &gt; 0  (t₁ ≠ t₂)', size: 12 }], s === 1) : ''}
      ${s >= 2 ? stepBadge(386, 122, 310, [{ text: '−b/a &gt; 0  &  c/a &gt; 0  ⇒  t₁, t₂ &gt; 0', size: 11.5 }], s === 2) : ''}
      ${s >= 3 ? stepBadge(386, 166, 310, [{ text: 'x = ±√t₁,  ±√t₂  (4 roots)', size: 12.5 }], true, true) : ''}
    `;
    return { title, caption, svg: wrapSvg(title, body) };
  }

  // 43. DECIMAL OPERATIONS & PLACE-VALUE SHIFTS
  if (lessonId === 'decimal-operations-and-place-value-shifts') {
    const title = isBg
      ? 'Постъпково доказателство на правилата за запетаята при умножение и деление'
      : 'Step-by-step proof of decimal point rules for multiplication and division';
    const caption =
      s === 0
        ? isBg
          ? String.raw`Стъпка 1: Записваме $x = \frac{A}{10^m}$ и $y = \frac{B}{10^n}$ със знаменатели степени на $10$.`
          : String.raw`Step 1: Write $x = \frac{A}{10^m}$ and $y = \frac{B}{10^n}$ as powers-of-10 fractions.`
        : s === 1
          ? isBg
            ? String.raw`Стъпка 2: При умножение $x \cdot y = \frac{A \cdot B}{10^{m+n}}$ отделяме точно $m + n$ знака след запетаята.`
            : String.raw`Step 2: Multiplying gives $x \cdot y = \frac{A \cdot B}{10^{m+n}}$, placing $m + n$ decimal digits.`
          : s === 2
            ? isBg
              ? String.raw`Стъпка 3: При деление разширяваме с $10^n$, така че делителят $y \cdot 10^n = B$ става цяло число.`
              : String.raw`Step 3: In division, scaling by $10^n$ turns the divisor $y \cdot 10^n = B$ into an integer.`
            : isBg
              ? String.raw`Стъпка 4: Например $4.5 : 0.15 = 450 : 15 = 30$ — обикновено деление на естествени числа!`
              : String.raw`Step 4: For example $4.5 \div 0.15 = 450 \div 15 = 30$ — ordinary whole-number division!`;

    const body = `
      <rect x="24" y="22" width="322" height="184" rx="12" fill="#f7f8fa" stroke="#e3e6ed" />
      ${
        s <= 1
          ? `<g${s === 0 ? ' class="mm-step-new"' : ''}>
              <text x="185" y="72" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="14" font-weight="700" fill="#1c1e2a">x = A / 10ᵐ,   y = B / 10ⁿ</text>
              ${
                s === 1
                  ? `<g class="mm-step-new">
                      <rect x="52" y="102" width="266" height="44" rx="8" fill="#fef3ec" stroke="#e06d38" stroke-width="1.8" />
                      <text x="185" y="129" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="14" font-weight="700" fill="#c45624">x · y = (A · B) / 10ᵐ⁺ⁿ</text>
                      <text x="185" y="176" text-anchor="middle" font-family="Manrope, sans-serif" font-size="12" font-weight="700" fill="#2563eb">${isBg ? 'Отделяме m + n цифри отдясно' : 'Count m + n digits from right'}</text>
                    </g>`
                  : `<text x="185" y="132" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="13" fill="#626778">2.4 = 24/10¹,  0.35 = 35/10²</text>`
              }
            </g>`
          : `<g class="mm-step-new">
              <text x="185" y="68" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="14" font-weight="700" fill="#2563eb">x / y = (x · 10ⁿ) / B</text>
              <rect x="52" y="92" width="266" height="42" rx="8" fill="#eef4ff" stroke="#2563eb" stroke-width="1.6" />
              <text x="185" y="118" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="13.5" font-weight="700" fill="#1c1e2a">4.5 : 0.15  →  450 : 15</text>
              ${
                s >= 3
                  ? `<rect x="86" y="148" width="198" height="36" rx="8" fill="#1c1e2a" />
                     <text x="185" y="171" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="14" font-weight="700" fill="#86e3d3">= 30</text>`
                  : ''
              }
            </g>`
      }

      <rect x="370" y="22" width="342" height="184" rx="12" fill="#f7f8fa" stroke="#e3e6ed" />
      ${stepBadge(386, 34, 310, [{ text: 'x = A / 10ᵐ,   y = B / 10ⁿ', size: 12.5 }], s === 0)}
      ${s >= 1 ? stepBadge(386, 78, 310, [{ text: 'x · y = (A · B) / 10ᵐ⁺ⁿ', size: 12.5 }], s === 1) : ''}
      ${s >= 2 ? stepBadge(386, 122, 310, [{ text: 'x : y = (x · 10ⁿ) : B', size: 12.5 }], s === 2) : ''}
      ${s >= 3 ? stepBadge(386, 166, 310, [{ text: '4.5 : 0.15 = 450 : 15 = 30', size: 12.5 }], true, true) : ''}
    `;
    return { title, caption, svg: wrapSvg(title, body) };
  }

  // 44. INTEGER & FRACTIONAL EXPONENTS
  if (lessonId === 'integer-and-fractional-exponents') {
    const title = isBg
      ? 'Постъпково извеждане на a⁰ = 1, a⁻ⁿ = 1/aⁿ и aᵐ/ⁿ = ⁿ√(aᵐ)'
      : 'Step-by-step derivation of a⁰ = 1, a⁻ⁿ = 1/aⁿ, and aᵐ/ⁿ = ⁿ√(aᵐ)';
    const caption =
      s === 0
        ? isBg
          ? String.raw`Стъпка 1: От $a^n \cdot a^0 = a^{n+0} = a^n$ получаваме $a^0 = 1$ (за $a \neq 0$).`
          : String.raw`Step 1: From $a^n \cdot a^0 = a^{n+0} = a^n$ we get $a^0 = 1$ (for $a \neq 0$).`
        : s === 1
          ? isBg
            ? String.raw`Стъпка 2: От $a^n \cdot a^{-n} = a^0 = 1$ следва $a^{-n} = \frac{1}{a^n}$ (реципрочна стойност).`
            : String.raw`Step 2: From $a^n \cdot a^{-n} = a^0 = 1$ it follows that $a^{-n} = \frac{1}{a^n}$ (reciprocal).`
          : s === 2
            ? isBg
              ? String.raw`Стъпка 3: Повдигането $(a^{1/n})^n = a^1 = a$ показва, че $a^{1/n} = \sqrt[n]{a}$.`
              : String.raw`Step 3: Raising $(a^{1/n})^n = a^1 = a$ shows that $a^{1/n} = \sqrt[n]{a}$.`
            : isBg
              ? String.raw`Стъпка 4: За произволна дроб $\frac{m}{n}$ получаваме $a^{m/n} = (\sqrt[n]{a})^m = \sqrt[n]{a^m}$.`
              : String.raw`Step 4: For any rational $\frac{m}{n}$ we obtain $a^{m/n} = (\sqrt[n]{a})^m = \sqrt[n]{a^m}$.`;

    const body = `
      <rect x="24" y="22" width="322" height="184" rx="12" fill="#f7f8fa" stroke="#e3e6ed" />
      <line x1="44" y1="128" x2="326" y2="128" stroke="#1c1e2a" stroke-width="2" />
      <circle cx="132" cy="128" r="5.5" fill="#0d766e" />
      <text x="132" y="108" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#0d766e">a⁰ = 1</text>
      ${
        s >= 1
          ? `<g${s === 1 ? ' class="mm-step-new"' : ''}>
              <circle cx="74" cy="128" r="5.5" fill="#2563eb" />
              <text x="74" y="156" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#2563eb">a⁻ⁿ = 1/aⁿ</text>
            </g>`
          : ''
      }
      ${
        s >= 2
          ? `<g${s === 2 ? ' class="mm-step-new"' : ''}>
              <circle cx="212" cy="128" r="5.5" fill="#e06d38" />
              <text x="212" y="108" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#c45624">a¹/ⁿ = ⁿ√a</text>
            </g>`
          : ''
      }
      ${
        s >= 3
          ? `<g class="mm-step-new">
              <circle cx="290" cy="128" r="6" fill="#1c1e2a" />
              <text x="290" y="156" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#1c1e2a">(ⁿ√a)ᵐ</text>
            </g>`
          : ''
      }

      <rect x="370" y="22" width="342" height="184" rx="12" fill="#f7f8fa" stroke="#e3e6ed" />
      ${stepBadge(386, 34, 310, [{ text: 'aⁿ · a⁰ = aⁿ  ⇒  a⁰ = 1', size: 12.5 }], s === 0)}
      ${s >= 1 ? stepBadge(386, 78, 310, [{ text: 'aⁿ · a⁻ⁿ = 1  ⇒  a⁻ⁿ = 1 / aⁿ', size: 12 }], s === 1) : ''}
      ${s >= 2 ? stepBadge(386, 122, 310, [{ text: '(a¹/ⁿ)ⁿ = a  ⇒  a¹/ⁿ = ⁿ√a', size: 12.5 }], s === 2) : ''}
      ${s >= 3 ? stepBadge(386, 166, 310, [{ text: 'aᵐ/ⁿ = (ⁿ√a)ᵐ = ⁿ√(aᵐ)', size: 12.5 }], true, true) : ''}
    `;
    return { title, caption, svg: wrapSvg(title, body) };
  }

  // 45. PARAMETRIC LINEAR & QUADRATIC EQUATIONS
  if (lessonId === 'parametric-linear-and-quadratic-equations') {
    const title = isBg
      ? 'Постъпково изследване на параметричното уравнение p(m)x² + q(m)x + r(m) = 0'
      : 'Step-by-step case analysis of parametric equation p(m)x² + q(m)x + r(m) = 0';
    const caption =
      s === 0
        ? isBg
          ? String.raw`Стъпка 1: Проверяваме израждането $p(m) = 0$ — уравнението става линейно и дава $1$ корен (при $q \neq 0$).`
          : String.raw`Step 1: Check linear collapse $p(m) = 0$ first — it reduces to a linear equation with $1$ root.`
        : s === 1
          ? isBg
            ? String.raw`Стъпка 2: При $p(m) \neq 0$ пресмятаме дискриминантата $D(m) = q(m)^2 - 4p(m)r(m)$.`
            : String.raw`Step 2: When $p(m) \neq 0$, compute the parametric discriminant $D(m) = q(m)^2 - 4p(m)r(m)$.`
          : s === 2
            ? isBg
              ? String.raw`Стъпка 3: Критичните стойности $D(m) = 0$ разделят оста на $m$ на интервали с $2$, $1$ или $0$ реални корена.`
              : String.raw`Step 3: Critical values $D(m) = 0$ partition the $m$-axis into intervals with $2$, $1$, or $0$ real roots.`
            : isBg
              ? String.raw`Стъпка 4: За знаците на корените комбинираме $D \ge 0$ с формулите на Виет $P = r/p$ и $S = -q/p$.`
              : String.raw`Step 4: For root signs, intersect $D \ge 0$ with Vieta’s product $P = r/p$ and sum $S = -q/p$.`;

    const body = `
      <rect x="24" y="22" width="322" height="184" rx="12" fill="#f7f8fa" stroke="#e3e6ed" />
      <line x1="42" y1="142" x2="328" y2="142" stroke="#626778" stroke-width="1.5" />
      <line x1="184" y1="36" x2="184" y2="192" stroke="#626778" stroke-width="1.3" />
      ${
        s === 0
          ? `<g class="mm-step-new">
              <line x1="76" y1="62" x2="296" y2="182" stroke="#e06d38" stroke-width="2.8" />
              <circle cx="222" cy="142" r="5.5" fill="#e06d38" />
              <text x="185" y="54" text-anchor="middle" font-family="Manrope, sans-serif" font-size="12" font-weight="700" fill="#c45624">${isBg ? 'p(m) = 0 → права линия!' : 'p(m) = 0 → straight line!'}</text>
            </g>`
          : s === 1
            ? `<g class="mm-step-new">
                <path d="M 96 48 Q 184 236 272 48" fill="none" stroke="#2563eb" stroke-width="2.6" />
                <circle cx="144" cy="142" r="5" fill="#2563eb" />
                <circle cx="224" cy="142" r="5" fill="#2563eb" />
                <text x="185" y="54" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#2563eb">D(m) &gt; 0</text>
              </g>`
            : s === 2
              ? `<g class="mm-step-new">
                  <path d="M 96 42 Q 184 242 272 42" fill="none" stroke="#0d766e" stroke-width="2.6" />
                  <circle cx="184" cy="142" r="6" fill="#0d766e" />
                  <path d="M 104 38 Q 184 180 264 38" fill="none" stroke="#94a3b8" stroke-width="2" stroke-dasharray="5 3" />
                  <text x="185" y="54" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#0d766e">D = 0 (1)  vs  D &lt; 0 (0)</text>
                </g>`
              : `<g class="mm-step-new">
                  <path d="M 122 48 Q 222 232 308 48" fill="none" stroke="#e06d38" stroke-width="2.6" />
                  <circle cx="196" cy="142" r="5.5" fill="#e06d38" />
                  <circle cx="262" cy="142" r="5.5" fill="#e06d38" />
                  <text x="230" y="166" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#c45624">0 &lt; x₁ &lt; x₂</text>
                </g>`
      }

      <rect x="370" y="22" width="342" height="184" rx="12" fill="#f7f8fa" stroke="#e3e6ed" />
      ${stepBadge(386, 34, 310, [{ text: isBg ? '1. Провери p(m) = 0 (линейно!)' : '1. Check p(m) = 0 (linear!)', size: 12, sans: true }], s === 0)}
      ${s >= 1 ? stepBadge(386, 78, 310, [{ text: '2. p(m) ≠ 0:  D(m) = q² − 4pr', size: 12 }], s === 1) : ''}
      ${s >= 2 ? stepBadge(386, 122, 310, [{ text: '3. D &gt; 0 (2),  D = 0 (1),  D &lt; 0 (0)', size: 11.5 }], s === 2) : ''}
      ${s >= 3 ? stepBadge(386, 166, 310, [{ text: '4. Vieta:  x₁x₂ = r/p,  x₁+x₂ = −q/p', size: 11.5 }], true, true) : ''}
    `;
    return { title, caption, svg: wrapSvg(title, body) };
  }

  // 46. DESCRIPTIVE STATISTICS — Balance property of mean
  if (lessonId === 'descriptive-statistics-charts-and-averages') {
    const title = isBg
      ? 'Постъпково доказателство на балансовото свойство Σ(xᵢ − x̄) = 0'
      : 'Step-by-step proof of the balance property Σ(xᵢ − x̄) = 0';
    const caption =
      s === 0
        ? isBg
          ? String.raw`Стъпка 1: Записваме сбора на всички отклонения от средното: $S = \sum (x_i - \bar{x})$.`
          : String.raw`Step 1: Write the sum of all signed deviations from the mean: $S = \sum (x_i - \bar{x})$.`
        : s === 1
          ? isBg
            ? String.raw`Стъпка 2: Групираме всички данни $x_i$ заедно и отделяме $n$ пъти $\bar{x}$: $S = \sum x_i - n\bar{x}$.`
            : String.raw`Step 2: Group the observations and subtract $n$ copies of $\bar{x}$: $S = \sum x_i - n\bar{x}$.`
          : s === 2
            ? isBg
              ? String.raw`Стъпка 3: По дефиниция $\sum x_i = n\bar{x}$, затова $S = n\bar{x} - n\bar{x} = 0$ — точно равновесие!`
              : String.raw`Step 3: By definition $\sum x_i = n\bar{x}$, so $S = n\bar{x} - n\bar{x} = 0$ — exact balance!`
            : isBg
              ? String.raw`Стъпка 4: Екстремна промяна $+\Delta$ мести средното с $+\Delta/n$, докато медианата остава стабилна.`
              : String.raw`Step 4: An outlier shift $+\Delta$ moves the mean by $+\Delta/n$ while leaving the median intact.`;

    const body = `
      <rect x="24" y="22" width="322" height="184" rx="12" fill="#f7f8fa" stroke="#e3e6ed" />
      <line x1="46" y1="138" x2="324" y2="138" stroke="#1c1e2a" stroke-width="3" />
      <polygon points="185,140 169,170 201,170" fill="#e06d38" />
      <text x="185" y="190" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12.5" font-weight="700" fill="#c45624">x̄</text>
      <rect x="74" y="110" width="22" height="26" rx="4" fill="#2563eb" />
      <rect x="136" y="110" width="22" height="26" rx="4" fill="#2563eb" />
      <rect x="216" y="110" width="22" height="26" rx="4" fill="#0d766e" />
      <rect x="${s === 3 ? 296 : 272}" y="110" width="22" height="26" rx="4" fill="${s === 3 ? '#e06d38' : '#0d766e'}" />
      ${
        s === 0
          ? `<text x="185" y="72" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12.5" font-weight="700" fill="#2563eb">(x₁ − x̄) + ... + (xₙ − x̄)</text>`
          : s === 1
            ? `<text x="185" y="72" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12.5" font-weight="700" fill="#1c1e2a">Σxᵢ − n·x̄</text>`
            : s === 2
              ? `<rect x="86" y="48" width="198" height="34" rx="8" fill="#e8f6f4" stroke="#0d766e" class="mm-step-new" />
                 <text x="185" y="70" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="13.5" font-weight="700" fill="#0d766e">Σ(xᵢ − x̄) = 0</text>`
              : `<text x="278" y="88" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#c45624">+Δ → x̄ + Δ/n</text>`
      }

      <rect x="370" y="22" width="342" height="184" rx="12" fill="#f7f8fa" stroke="#e3e6ed" />
      ${stepBadge(386, 34, 310, [{ text: 'S = (x₁ − x̄) + ... + (xₙ − x̄)', size: 12 }], s === 0)}
      ${s >= 1 ? stepBadge(386, 78, 310, [{ text: 'S = (x₁ + ... + xₙ) − n · x̄', size: 12 }], s === 1) : ''}
      ${s >= 2 ? stepBadge(386, 122, 310, [{ text: 'Σxᵢ = n · x̄  ⇒  S = 0', size: 12.5 }], s === 2) : ''}
      ${s >= 3 ? stepBadge(386, 166, 310, [{ text: 'xₙ + Δ  ⇒  x̄′ = x̄ + Δ / n', size: 12.5 }], true, true) : ''}
    `;
    return { title, caption, svg: wrapSvg(title, body) };
  }

  return null;
}

/**
 * Renders the sequential proof diagram for a specific step index (0-based).
 * Returns null if the lesson does not have a bespoke step-by-step builder
 * (in which case callers fall back cleanly to renderProofDiagram).
 */
export function renderProofStepDiagram(lessonId, stepIndex, lang) {
  if (!hasStepProofDiagram(lessonId)) return null;
  const clampedStep = Math.max(0, Math.min(3, Number(stepIndex) || 0));
  const diag = renderCoreStepDiagramRaw(lessonId, clampedStep, lang);
  if (!diag || typeof diag.svg !== 'string') return diag;
  return {
    ...diag,
    svg: formatSvgPrimes(diag.svg),
  };
}
