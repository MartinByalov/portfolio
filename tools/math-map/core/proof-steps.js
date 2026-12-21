// Step-synchronized proof diagram engine for Math Map.
// Combines all 22 Euclidean Geometry progressive builders with 30 core Analytic Geometry,
// Trigonometry, Elementary Algebra, Arithmetic, and Probability/Statistics step-by-step SVG constructions (52 total).
import { formatSvgPrimes } from './format-math.js';
import { renderEuclideanStepDiagram } from './proof-steps-geo.js';

const W = 740;
const H = 228;

const STEP_PROOF_IDS = new Set([
  // All 22 Euclidean Geometry lessons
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
  'homothety-and-area-volume-scaling',
  'solid-geometry-and-volumes',
  'prisms-pyramids-and-solids-of-revolution',
  'geometric-transformations-and-isometries',
  // 7 Analytic Geometry & Trigonometry lessons
  'coordinate-plane',
  'line-equation',
  'distance-point-to-line-and-coordinate-triangles',
  'circle-equation',
  'sine-and-cosine',
  'unit-circle-radians-and-reduction-formulas',
  'law-of-cosines-and-sines',
  // 23 Elementary Algebra, Core Arithmetic & Probability/Statistics lessons
  'algebraic-expressions-and-monomials',
  'linear-equations',
  'linear-inequalities-and-intervals',
  'linear-functions-and-graphs',
  'absolute-value-equations-and-inequalities',
  'polynomials-and-identities',
  'quadratic-equations',
  'vietas-formulas-and-quadratic-factoring',
  'quadratic-functions-and-parabolas',
  'biquadratic-and-substitution-equations',
  'parametric-linear-and-quadratic-equations',
  'systems-of-linear-equations',
  'nonlinear-and-quadratic-systems',
  'exponential-and-logarithmic-functions-and-inequalities',
  'integer-operations-and-sign-rules',
  'fractions',
  'fraction-operations-and-word-problems',
  'decimal-operations-and-place-value-shifts',
  'repeating-decimals-and-rational-conversions',
  'integer-and-fractional-exponents',
  'primes-and-factorization',
  'descriptive-statistics-charts-and-averages',
  'probability-trees-and-independent-events',
  // 6 Core FMI University Disciplines (Batch 13)
  'menelaus-and-ceva-theorems',
  'sequences-bolzano-weierstrass-and-cauchy',
  'multivariable-extrema-and-hessian',
  'rational-integrals-and-arc-length',
  'wilson-theorem-and-quadratic-residues',
  'confidence-intervals-and-hypothesis-testing',
  // 6 Core FMI University Disciplines (Batch 14)
  'cross-product-triple-product-and-skew-lines',
  'linear-operators-kernel-image-and-change-of-basis',
  'power-series-radius-and-uniform-convergence',
  'jacobian-and-implicit-function-theorem',
  'second-order-linear-odes-and-characteristic-equation',
  'equivalence-relations-partial-orders-and-hasse-diagrams',
  // 6 Core FMI University Disciplines (Batch 15)
  'cramers-rule-and-kronecker-capelli-theorem',
  'quadric-surfaces-and-canonical-equations',
  'triple-integrals-cylindrical-and-spherical-coordinates',
  'surface-integrals-stokes-and-divergence-theorems',
  'linear-diophantine-equations-and-mobius-inversion',
  'covariance-correlation-and-linear-regression',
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

  // 47. REPEATING DECIMALS & RATIONAL CONVERSIONS
  if (lessonId === 'repeating-decimals-and-rational-conversions') {
    const title = isBg
      ? 'Постъпково доказателство на периодичността и правилото с деветки и нули'
      : 'Step-by-step proof of periodicity and the nines-and-zeros conversion rule';
    const caption =
      s === 0
        ? isBg
          ? String.raw`Стъпка 1: При деление на $p$ на $q$ остатъците $r_j$ определят всяка следваща цифра.`
          : String.raw`Step 1: Dividing $p$ by $q$, each remainder $r_j$ uniquely determines the next digit.`
        : s === 1
          ? isBg
            ? String.raw`Стъпка 2: Има само $q - 1$ ненулеви остатъка, затова след най-много $q$ стъпки остатъкът се повтаря.`
            : String.raw`Step 2: Only $q - 1$ nonzero remainders exist, so a remainder must repeat within $q$ steps.`
          : s === 2
            ? isBg
              ? String.raw`Стъпка 3: За $x = 0.A(B)$ умножаваме по $10^m$ и $10^{m+k}$, за да подравним безкрайните опашки.`
              : String.raw`Step 3: For $x = 0.A\overline{B}$, multiply by $10^m$ and $10^{m+k}$ to align the infinite tails.`
            : isBg
              ? String.raw`Стъпка 4: Изваждането унищожава периода и дава $x = \frac{AB - A}{9\dots 90\dots 0}$.`
              : String.raw`Step 4: Subtracting cancels the infinite tail, yielding $x = \frac{AB - A}{9\dots 90\dots 0}$.`;

    const body = `
      <rect x="24" y="22" width="322" height="184" rx="12" fill="#f7f8fa" stroke="#e3e6ed" />
      <text x="185" y="48" text-anchor="middle" font-family="Manrope, sans-serif" font-size="12.5" font-weight="700" fill="#171821">${s < 2 ? (isBg ? 'Остатъци при 1 : 6' : 'Remainders for 1 ÷ 6') : 'x = 0.1(6)'}</text>
      ${
        s < 2
          ? `<g class="mm-step-new">
              <circle cx="96" cy="116" r="24" fill="#eef4ff" stroke="#2563eb" stroke-width="2" />
              <text x="96" y="121" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="13" font-weight="700" fill="#2563eb">r₀=1</text>
              <line x1="122" y1="116" x2="176" y2="116" stroke="#1c1e2a" stroke-width="2" />
              <circle cx="206" cy="116" r="24" fill="#fef3ec" stroke="#e06d38" stroke-width="2.2" />
              <text x="206" y="121" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="13" font-weight="700" fill="#c45624">r₁=4</text>
              ${s === 1 ? `<path d="M 226 102 C 276 74, 276 158, 226 130" fill="none" stroke="#e06d38" stroke-width="2.5" /><text x="286" y="121" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#c45624">r₂=4!</text>` : ''}
            </g>`
          : `<g class="mm-step-new">
              <rect x="44" y="64" width="282" height="34" rx="7" fill="#eef4ff" stroke="#2563eb" />
              <text x="185" y="86" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="13" font-weight="700" fill="#2563eb">100x = 16.666…</text>
              <rect x="44" y="106" width="282" height="34" rx="7" fill="#fef3ec" stroke="#e06d38" />
              <text x="185" y="128" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="13" font-weight="700" fill="#c45624">10x = 1.666…</text>
              ${s === 3 ? `<text x="185" y="176" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="14" font-weight="700" fill="#0d766e">90x = 15  ⇒  x = 1/6</text>` : ''}
            </g>`
      }

      <rect x="370" y="22" width="342" height="184" rx="12" fill="#f7f8fa" stroke="#e3e6ed" />
      ${stepBadge(386, 34, 310, [{ text: '10·rⱼ = dⱼ₊₁·q + rⱼ₊₁', size: 12 }], s === 0)}
      ${s >= 1 ? stepBadge(386, 78, 310, [{ text: isBg ? 'Дирихле: период ≤ q − 1' : 'Pigeonhole: period ≤ q − 1', size: 12, sans: true }], s === 1) : ''}
      ${s >= 2 ? stepBadge(386, 122, 310, [{ text: '10ᵐ⁺ᵏx = AB.(B),  10ᵐx = A.(B)', size: 11.5 }], s === 2) : ''}
      ${s >= 3 ? stepBadge(386, 166, 310, [{ text: 'x = (AB − A) / (9…90…0)', size: 12.5 }], true, true) : ''}
    `;
    return { title, caption, svg: wrapSvg(title, body) };
  }

  // 48. ABSOLUTE VALUE EQUATIONS & INEQUALITIES
  if (lessonId === 'absolute-value-equations-and-inequalities') {
    const title = isBg
      ? 'Постъпково доказателство на |A| < r и |A| > r'
      : 'Step-by-step proof of |A| < r and |A| > r';
    const caption =
      s === 0
        ? isBg
          ? String.raw`Стъпка 1: Дефинираме $|A|$ по двата случая според знака на $A$: $A \ge 0$ или $A < 0$.`
          : String.raw`Step 1: Split $|A|$ into two cases by the sign of $A$: $A \ge 0$ or $A < 0$.`
        : s === 1
          ? isBg
            ? String.raw`Стъпка 2: За $|A| < r$ получаваме $0 \le A < r$ в първия случай и $-r < A < 0$ във втория.`
            : String.raw`Step 2: Solving $|A| < r$ gives $0 \le A < r$ in case 1 and $-r < A < 0$ in case 2.`
          : s === 2
            ? isBg
              ? String.raw`Стъпка 3: Двете половини се слепват при $0$ в един интервал $-r < A < r$.`
              : String.raw`Step 3: Both halves join seamlessly at $0$ into the single interval $-r < A < r$.`
            : isBg
              ? String.raw`Стъпка 4: За $|A| > r$ получаваме външните два лъча $A < -r$ или $A > r$.`
              : String.raw`Step 4: For $|A| > r$, we obtain the two exterior rays $A < -r$ or $A > r$.`;

    const body = `
      <rect x="24" y="22" width="322" height="184" rx="12" fill="#f7f8fa" stroke="#e3e6ed" />
      <line x1="44" y1="122" x2="326" y2="122" stroke="#9aa0b2" stroke-width="2" />
      <circle cx="185" cy="122" r="4.5" fill="#1c1e2a" />
      <text x="185" y="148" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#1c1e2a">0</text>
      <text x="112" y="148" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#626778">−r</text>
      <text x="258" y="148" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#626778">r</text>
      ${
        s === 1
          ? `<g class="mm-step-new">
              <line x1="112" y1="122" x2="185" y2="122" stroke="#2563eb" stroke-width="5" />
              <line x1="185" y1="122" x2="258" y2="122" stroke="#0d766e" stroke-width="5" />
            </g>`
          : s === 2
            ? `<g class="mm-step-new">
                <line x1="112" y1="122" x2="258" y2="122" stroke="#0d766e" stroke-width="5.5" />
                <circle cx="112" cy="122" r="5" fill="#ffffff" stroke="#0d766e" stroke-width="2.2" />
                <circle cx="258" cy="122" r="5" fill="#ffffff" stroke="#0d766e" stroke-width="2.2" />
              </g>`
            : s === 3
              ? `<g class="mm-step-new">
                  <line x1="44" y1="122" x2="112" y2="122" stroke="#e06d38" stroke-width="5.5" />
                  <line x1="258" y1="122" x2="326" y2="122" stroke="#e06d38" stroke-width="5.5" />
                  <circle cx="112" cy="122" r="5" fill="#ffffff" stroke="#e06d38" stroke-width="2.2" />
                  <circle cx="258" cy="122" r="5" fill="#ffffff" stroke="#e06d38" stroke-width="2.2" />
                </g>`
              : `<text x="185" y="74" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="13" font-weight="700" fill="#2563eb">|A| = ±A</text>`
      }

      <rect x="370" y="22" width="342" height="184" rx="12" fill="#f7f8fa" stroke="#e3e6ed" />
      ${stepBadge(386, 34, 310, [{ text: '|A| = A (A ≥ 0)   |   −A (A < 0)', size: 11.5 }], s === 0)}
      ${s >= 1 ? stepBadge(386, 78, 310, [{ text: '0 ≤ A < r   ∨   −r < A < 0', size: 12 }], s === 1) : ''}
      ${s >= 2 ? stepBadge(386, 122, 310, [{ text: '|A| < r   ⇔   −r < A < r', size: 12.5 }], s === 2) : ''}
      ${s >= 3 ? stepBadge(386, 166, 310, [{ text: '|A| > r   ⇔   A < −r  ∨  A > r', size: 12 }], true, true) : ''}
    `;
    return { title, caption, svg: wrapSvg(title, body) };
  }

  // 49. EXPONENTIAL & LOGARITHMIC FUNCTIONS & INEQUALITIES
  if (lessonId === 'exponential-and-logarithmic-functions-and-inequalities') {
    const title = isBg
      ? 'Постъпково доказателство за монотонността на aˣ и logₐ x'
      : 'Step-by-step proof of monotonicity of aˣ and logₐ x';
    const caption =
      s === 0
        ? isBg
          ? String.raw`Стъпка 1: Изнасяме $a^u > 0$: $a^v - a^u = a^u(a^{v-u} - 1)$ при $v - u > 0$.`
          : String.raw`Step 1: Factor out $a^u > 0$: $a^v - a^u = a^u(a^{v-u} - 1)$ for $v - u > 0$.`
        : s === 1
          ? isBg
            ? String.raw`Стъпка 2: При $a > 1$ кривата расте ($a^v > a^u$), а при $0 < a < 1$ намалява ($a^v < a^u$).`
            : String.raw`Step 2: For $a > 1$ the curve rises ($a^v > a^u$); for $0 < a < 1$ it falls ($a^v < a^u$).`
          : s === 2
            ? isBg
              ? String.raw`Стъпка 3: Полагаме $u = \log_a f(x)$ и $v = \log_a g(x)$ в ДМ ($f > 0, g > 0$), така че $f = a^u, g = a^v$.`
              : String.raw`Step 3: Let $u = \log_a f(x)$ and $v = \log_a g(x)$ inside $f > 0, g > 0$, so $f = a^u, g = a^v$.`
            : isBg
              ? String.raw`Стъпка 4: Монотонността на $a^x$ дава запазване на знака при $a > 1$ и обръщане при $0 < a < 1$.`
              : String.raw`Step 4: Monotonicity of $a^x$ preserves direction for $a > 1$ and flips it for $0 < a < 1$.`;

    const body = `
      <rect x="24" y="22" width="322" height="184" rx="12" fill="#f7f8fa" stroke="#e3e6ed" />
      <line x1="42" y1="166" x2="328" y2="166" stroke="#9aa0b2" stroke-width="1.4" />
      <line x1="185" y1="34" x2="185" y2="194" stroke="#9aa0b2" stroke-width="1.4" />
      <path d="M 52 162 Q 150 156 185 130 T 274 36" fill="none" stroke="#2563eb" stroke-width="2.8" />
      ${
        s >= 1
          ? `<path d="M 96 36 Q 150 110 185 130 T 318 162" fill="none" stroke="#e06d38" stroke-width="2.6" stroke-dasharray="6 3"${s === 1 ? ' class="mm-step-new"' : ''} />`
          : ''
      }
      <circle cx="185" cy="130" r="4.5" fill="#1c1e2a" />
      <text x="278" y="54" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#2563eb">a &gt; 1</text>
      ${s >= 1 ? `<text x="76" y="54" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#c45624">0&lt;a&lt;1</text>` : ''}

      <rect x="370" y="22" width="342" height="184" rx="12" fill="#f7f8fa" stroke="#e3e6ed" />
      ${stepBadge(386, 34, 310, [{ text: 'aᵛ − aᵘ = aᵘ(aᵛ⁻ᵘ − 1),  aᵘ > 0', size: 11.5 }], s === 0)}
      ${s >= 1 ? stepBadge(386, 78, 310, [{ text: 'a > 1: ↑   |   0 < a < 1: ↓', size: 12 }], s === 1) : ''}
      ${s >= 2 ? stepBadge(386, 122, 310, [{ text: 'f = aᵘ,  g = aᵛ   (f > 0, g > 0)', size: 11.5 }], s === 2) : ''}
      ${s >= 3 ? stepBadge(386, 166, 310, [{ text: isBg ? 'a>1: запазва | 0<a<1: обръща' : 'a>1: keeps | 0<a<1: flips', size: 12, sans: true }], true, true) : ''}
    `;
    return { title, caption, svg: wrapSvg(title, body) };
  }

  // 50. DISTANCE POINT TO LINE & COORDINATE TRIANGLES
  if (lessonId === 'distance-point-to-line-and-coordinate-triangles') {
    const title = isBg
      ? 'Постъпково извеждане на формулата на Хесе за разстояние точка–права'
      : 'Step-by-step derivation of Hesse’s point-to-line distance formula';
    const caption =
      s === 0
        ? isBg
          ? String.raw`Стъпка 1: Избираме точка $Q(x_1, y_1) \in \ell$ и нормалния вектор $\vec{n} = (A, B) \perp \ell$.`
          : String.raw`Step 1: Pick any point $Q(x_1, y_1) \in \ell$ and normal vector $\vec{n} = (A, B) \perp \ell$.`
        : s === 1
          ? isBg
            ? String.raw`Стъпка 2: Перпендикулярът $PH$ е проекцията на $\overrightarrow{QP}$ върху $\vec{n}$: $d = \frac{|\overrightarrow{QP}\cdot\vec{n}|}{|\vec{n}|}$.`
            : String.raw`Step 2: Perpendicular $PH$ is the projection of $\overrightarrow{QP}$ onto $\vec{n}$: $d = \frac{|\overrightarrow{QP}\cdot\vec{n}|}{|\vec{n}|}$.`
          : s === 2
            ? isBg
              ? String.raw`Стъпка 3: Разкриваме скаларното произведение: $A(x_0 - x_1) + B(y_0 - y_1) = (Ax_0 + By_0) - (Ax_1 + By_1)$.`
              : String.raw`Step 3: Expand the dot product: $A(x_0 - x_1) + B(y_0 - y_1) = (Ax_0 + By_0) - (Ax_1 + By_1)$.`
            : isBg
              ? String.raw`Стъпка 4: Заместваме $Ax_1 + By_1 = -C$ и получаваме $d = \frac{|Ax_0 + By_0 + C|}{\sqrt{A^2 + B^2}}$.`
              : String.raw`Step 4: Substitute $Ax_1 + By_1 = -C$ to get $d = \frac{|Ax_0 + By_0 + C|}{\sqrt{A^2 + B^2}}$.`;

    const body = `
      <rect x="24" y="22" width="322" height="184" rx="12" fill="#f7f8fa" stroke="#e3e6ed" />
      <line x1="48" y1="176" x2="322" y2="76" stroke="#2563eb" stroke-width="2.6" />
      <circle cx="98" cy="158" r="4.5" fill="#0d766e" />
      <circle cx="148" cy="60" r="5" fill="#e06d38" />
      ${s >= 1 ? `<line x1="148" y1="60" x2="174" y2="130" stroke="#e06d38" stroke-width="2.8" class="mm-step-new" />` : ''}
      <line x1="98" y1="158" x2="148" y2="60" stroke="#0d766e" stroke-width="1.8" stroke-dasharray="5 3" />
      <text x="148" y="46" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#c45624">P(x₀,y₀)</text>
      <text x="92" y="180" text-anchor="middle" font-family="Manrope, sans-serif" font-size="11.5" font-weight="800" fill="#0d766e">Q</text>
      ${s >= 1 ? `<text x="184" y="144" font-family="Manrope, sans-serif" font-size="12" font-weight="800" fill="#1c1e2a">H</text>` : ''}

      <rect x="370" y="22" width="342" height="184" rx="12" fill="#f7f8fa" stroke="#e3e6ed" />
      ${stepBadge(386, 34, 310, [{ text: 'Q ∈ ℓ: Ax₁+By₁+C = 0,  n = (A,B)', size: 11 }], s === 0)}
      ${s >= 1 ? stepBadge(386, 78, 310, [{ text: 'd = |QP · n| / |n|', size: 12.5 }], s === 1) : ''}
      ${s >= 2 ? stepBadge(386, 122, 310, [{ text: 'QP·n = (Ax₀+By₀) − (Ax₁+By₁)', size: 11 }], s === 2) : ''}
      ${s >= 3 ? stepBadge(386, 166, 310, [{ text: 'd = |Ax₀+By₀+C| / √(A²+B²)', size: 12 }], true, true) : ''}
    `;
    return { title, caption, svg: wrapSvg(title, body) };
  }

  // 51. PROBABILITY TREES & INDEPENDENT EVENTS
  if (lessonId === 'probability-trees-and-independent-events') {
    const title = isBg
      ? 'Постъпково доказателство на правилата на дървото на вероятностите'
      : 'Step-by-step proof of the probability tree rules';
    const caption =
      s === 0
        ? isBg
          ? String.raw`Стъпка 1: В първия етап дял $P(A_i)$ от всички $N$ повторения навлиза в клон $A_i$.`
          : String.raw`Step 1: In stage 1, fraction $P(A_i)$ of $N$ trials enter branch $A_i$.`
        : s === 1
          ? isBg
            ? String.raw`Стъпка 2: От тях дял $P(B_j \mid A_i)$ продължава по $B_j$, давайки произведението $P(A_i)\cdot P(B_j \mid A_i)$.`
            : String.raw`Step 2: Of those, fraction $P(B_j \mid A_i)$ takes $B_j$, yielding the product $P(A_i)\cdot P(B_j \mid A_i)$.`
          : s === 2
            ? isBg
              ? String.raw`Стъпка 3: Всички листа са несъвместими и сборът на вероятностите им е точно $1$.`
              : String.raw`Step 3: All leaves are mutually exclusive and their probabilities sum to $1$.`
            : isBg
              ? String.raw`Стъпка 4: За $n$ независими опита единствената пътека без успех е $(1-p)^n$, затова $P(\text{поне } 1) = 1 - (1-p)^n$.`
              : String.raw`Step 4: Across $n$ independent trials, zero successes has chance $(1-p)^n$, so $P(\text{at least } 1) = 1 - (1-p)^n$.`;

    const body = `
      <rect x="24" y="22" width="322" height="184" rx="12" fill="#f7f8fa" stroke="#e3e6ed" />
      <circle cx="56" cy="114" r="5" fill="#1c1e2a" />
      <line x1="56" y1="114" x2="152" y2="68" stroke="#e06d38" stroke-width="2.5" />
      <line x1="56" y1="114" x2="152" y2="160" stroke="#2563eb" stroke-width="2.5" />
      <circle cx="152" cy="68" r="5" fill="#e06d38" />
      <circle cx="152" cy="160" r="5" fill="#2563eb" />
      ${
        s >= 1
          ? `<g${s === 1 ? ' class="mm-step-new"' : ''}>
              <line x1="152" y1="68" x2="262" y2="46" stroke="#e06d38" stroke-width="2" />
              <line x1="152" y1="68" x2="262" y2="90" stroke="#0d766e" stroke-width="2" />
              <line x1="152" y1="160" x2="262" y2="138" stroke="#0d766e" stroke-width="2" />
              <line x1="152" y1="160" x2="262" y2="182" stroke="#2563eb" stroke-width="2" />
            </g>`
          : ''
      }
      ${s >= 2 ? `<text x="304" y="118" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="13" font-weight="700" fill="#0d766e">Σ = 1</text>` : ''}

      <rect x="370" y="22" width="342" height="184" rx="12" fill="#f7f8fa" stroke="#e3e6ed" />
      ${stepBadge(386, 34, 310, [{ text: 'N(Aᵢ) = N · P(Aᵢ)', size: 12.5 }], s === 0)}
      ${s >= 1 ? stepBadge(386, 78, 310, [{ text: 'P(Aᵢ ∩ Bⱼ) = P(Aᵢ) · P(Bⱼ | Aᵢ)', size: 11.5 }], s === 1) : ''}
      ${s >= 2 ? stepBadge(386, 122, 310, [{ text: 'Σ P(leaf) = 1', size: 12.5 }], s === 2) : ''}
      ${s >= 3 ? stepBadge(386, 166, 310, [{ text: isBg ? 'P(поне 1) = 1 − (1 − p)ⁿ' : 'P(at least 1) = 1 − (1 − p)ⁿ', size: 12, sans: true }], true, true) : ''}
    `;
    return { title, caption, svg: wrapSvg(title, body) };
  }

  // 52. MENELAUS & CEVA THEOREMS
  if (lessonId === 'menelaus-and-ceva-theorems') {
    const title = isBg
      ? 'Постъпково доказателство на теоремата на Менелай с помощна права CK ∥ ℓ'
      : 'Step-by-step proof of Menelaus’s theorem using helper line CK ∥ ℓ';
    const caption =
      s === 0
        ? isBg
          ? String.raw`Стъпка 1: Трансверзалата $\ell$ пресича страните $AB$ и $CA$ в $F$ и $E$, а продължението на $BC$ в $D$.`
          : String.raw`Step 1: Transversal $\ell$ cuts sides $AB$ and $CA$ at $F$ and $E$, and the extension of $BC$ at $D$.`
        : s === 1
          ? isBg
            ? String.raw`Стъпка 2: През върха $C$ прекарваме помощна права $CK \parallel \ell$ ($K \in AB$).`
            : String.raw`Step 2: Through vertex $C$, draw the auxiliary parallel line $CK \parallel \ell$ ($K \in AB$).`
          : s === 2
            ? isBg
              ? String.raw`Стъпка 3: По теоремата на Талес получаваме $\frac{CE}{EA} = \frac{KF}{FA}$ и $\frac{BD}{DC} = \frac{BF}{FK}$.`
              : String.raw`Step 3: Thales’s theorem yields $\frac{CE}{EA} = \frac{KF}{FA}$ and $\frac{BD}{DC} = \frac{BF}{FK}$.`
            : isBg
              ? String.raw`Стъпка 4: Умножаваме по $\frac{AF}{FB}$: всички помощни отсечки се съкращават до произведение $1$.`
              : String.raw`Step 4: Multiplying by $\frac{AF}{FB}$ cancels all helper segments, yielding product $1$.`;

    const body = `
      <rect x="24" y="20" width="324" height="188" rx="12" fill="#f7f8fa" stroke="#e3e6ed" />
      <polygon points="54,174 198,174 114,42" fill="#ffffff" stroke="#1c1e2a" stroke-width="2.1" stroke-linejoin="round" />
      <line x1="198" y1="174" x2="328" y2="174" stroke="#626778" stroke-width="1.6" stroke-dasharray="5 4" />
      <g${s === 0 ? ' class="mm-step-new"' : ''}>
        <line x1="65" y1="110.6" x2="332" y2="177.5" stroke="#e06d38" stroke-width="2.4" />
        <circle cx="81" cy="114.6" r="4.2" fill="#0d766e" />
        <circle cx="175.2" cy="138.2" r="4.2" fill="#e06d38" />
        <circle cx="318" cy="174" r="4.2" fill="#e06d38" />
        <text x="66" y="109" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#0d766e">F</text>
        <text x="184" y="131" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#c45624">E</text>
        <text x="318" y="193" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#c45624">D</text>
        <text x="248" y="151" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="#c45624">ℓ</text>
      </g>
      <text x="114" y="34" text-anchor="middle" font-family="Manrope, sans-serif" font-size="12" font-weight="800" fill="#1c1e2a">A</text>
      <text x="44" y="186" text-anchor="middle" font-family="Manrope, sans-serif" font-size="12" font-weight="800" fill="#1c1e2a">B</text>
      <text x="198" y="193" text-anchor="middle" font-family="Manrope, sans-serif" font-size="12" font-weight="800" fill="#1c1e2a">C</text>
      ${
        s >= 1
          ? `<g${s === 1 ? ' class="mm-step-new"' : ''}>
              <line x1="198" y1="174" x2="68.7" y2="141.6" stroke="#2563eb" stroke-width="2.3" stroke-dasharray="6 4" />
              <circle cx="68.7" cy="141.6" r="4.2" fill="#2563eb" />
              <text x="53" y="146" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#2563eb">K</text>
              <text x="128" y="167" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10.5" font-weight="700" fill="#2563eb">CK ∥ ℓ</text>
            </g>`
          : ''
      }

      <rect x="370" y="20" width="342" height="188" rx="12" fill="#f7f8fa" stroke="#e3e6ed" />
      ${stepBadge(386, 32, 310, [{ text: isBg ? 'Трансверзала ℓ през F, E, D' : 'Transversal ℓ through F, E, D', size: 11.5, sans: true }], s === 0)}
      ${s >= 1 ? stepBadge(386, 76, 310, [{ text: 'CK ∥ ℓ   (K ∈ AB)', size: 12 }], s === 1) : ''}
      ${s >= 2 ? stepBadge(386, 120, 310, [{ text: 'CE/EA = KF/FA,  BD/DC = BF/FK', size: 11 }], s === 2) : ''}
      ${s >= 3 ? stepBadge(386, 164, 310, [{ text: '(AF/FB)·(BD/DC)·(CE/EA) = 1', size: 11.5 }], true, true) : ''}
    `;
    return { title, caption, svg: wrapSvg(title, body) };
  }

  // 53. SEQUENCES, BOLZANO-WEIERSTRASS & CAUCHY CRITERION
  if (lessonId === 'sequences-bolzano-weierstrass-and-cauchy') {
    const title = isBg
      ? 'Постъпково доказателство на Болцано-Вайерщрас и критерия на Коши'
      : 'Step-by-step proof of Bolzano-Weierstrass and Cauchy criterion';
    const caption =
      s === 0
        ? isBg
          ? String.raw`Стъпка 1: Поставяме ограничената редица в $[u_0, v_0] = [-M, M]$ и го разполовяваме в $c_0$.`
          : String.raw`Step 1: Enclose the bounded sequence inside $[u_0, v_0] = [-M, M]$ and bisect at $c_0$.`
        : s === 1
          ? isBg
            ? String.raw`Стъпка 2: Избираме половината $[u_k, v_k]$ с безкрайно много членове и взимаме $a_{n_k} \in [u_k, v_k]$.`
            : String.raw`Step 2: Keep the half $[u_k, v_k]$ with infinitely many terms and pick $a_{n_k} \in [u_k, v_k]$.`
          : s === 2
            ? isBg
              ? String.raw`Стъпка 3: Свитите отсечки улавят единствена граница $L$ с $|a_{n_k} - L| \le \frac{2M}{2^k} \to 0$.`
              : String.raw`Step 3: Nested intervals trap a unique limit $L$ with $|a_{n_k} - L| \le \frac{2M}{2^k} \to 0$.`
            : isBg
              ? String.raw`Стъпка 4: За редица на Коши неравенството на триъгълника притегля всички $a_n$ към $L$.`
              : String.raw`Step 4: For a Cauchy sequence, the triangle inequality pulls every $a_n$ to the same limit $L$.`;

    const body = `
      <rect x="24" y="20" width="324" height="188" rx="12" fill="#f7f8fa" stroke="#e3e6ed" />
      <g${s === 0 ? ' class="mm-step-new"' : ''}>
        <line x1="46" y1="62" x2="326" y2="62" stroke="#1c1e2a" stroke-width="3" />
        <line x1="186" y1="52" x2="186" y2="72" stroke="#e06d38" stroke-width="2" />
        <text x="46" y="48" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="#1c1e2a">−M</text>
        <text x="186" y="48" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="#c45624">c₀</text>
        <text x="326" y="48" text-anchor="end" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="#1c1e2a">+M</text>
      </g>
      ${
        s >= 1
          ? `<g${s === 1 ? ' class="mm-step-new"' : ''}>
              <line x1="186" y1="104" x2="326" y2="104" stroke="#2563eb" stroke-width="3.5" />
              <line x1="186" y1="142" x2="256" y2="142" stroke="#0d766e" stroke-width="4" />
              <text x="256" y="94" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10.5" font-weight="700" fill="#2563eb">[u₁, v₁]</text>
              <text x="221" y="132" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10.5" font-weight="700" fill="#0d766e">[u₂, v₂]</text>
            </g>`
          : ''
      }
      ${
        s >= 2
          ? `<g${s === 2 ? ' class="mm-step-new"' : ''}>
              <line x1="216" y1="176" x2="256" y2="176" stroke="#e06d38" stroke-width="4.5" />
              <circle cx="236" cy="176" r="5" fill="#e06d38" />
              <text x="236" y="196" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#c45624">L = lim aₙₖ</text>
            </g>`
          : ''
      }

      <rect x="370" y="20" width="342" height="188" rx="12" fill="#f7f8fa" stroke="#e3e6ed" />
      ${stepBadge(386, 32, 310, [{ text: 'aₙ ∈ [−M, M],   bisect at c₀', size: 11.5 }], s === 0)}
      ${s >= 1 ? stepBadge(386, 76, 310, [{ text: 'vₖ − uₖ = 2M / 2ᵏ → 0', size: 12 }], s === 1) : ''}
      ${s >= 2 ? stepBadge(386, 120, 310, [{ text: 'L ∈ ⋂ [uₖ, vₖ]  ⇒  aₙₖ → L', size: 11.5 }], s === 2) : ''}
      ${s >= 3 ? stepBadge(386, 164, 310, [{ text: '|aₙ − L| ≤ |aₙ − aₙₖ| + |aₙₖ − L| < ε', size: 10.5 }], true, true) : ''}
    `;
    return { title, caption, svg: wrapSvg(title, body) };
  }

  // 54. MULTIVARIABLE EXTREMA & HESSIAN
  if (lessonId === 'multivariable-extrema-and-hessian') {
    const title = isBg
      ? 'Постъпково доказателство на критерия на Хесе'
      : 'Step-by-step proof of the Hessian second-derivative test';
    const caption =
      s === 0
        ? isBg
          ? String.raw`Стъпка 1: Около стационарната точка ($\nabla f = \vec{0}$) развитието на Тейлър започва от втория диференциал $\frac{1}{2}Q(h, k)$.`
          : String.raw`Step 1: At a stationary point ($\nabla f = \vec{0}$), Taylor’s expansion starts at the quadratic term $\frac{1}{2}Q(h, k)$.`
        : s === 1
          ? isBg
            ? String.raw`Стъпка 2: Допълваме до точен квадрат: $Q(h, k) = \frac{1}{A}[(Ah + Bk)^2 + \Delta k^2]$.`
            : String.raw`Step 2: Complete the square: $Q(h, k) = \frac{1}{A}[(Ah + Bk)^2 + \Delta k^2]$.`
          : s === 2
            ? isBg
              ? String.raw`Стъпка 3: При $\Delta > 0$ формата $Q$ пази знака на $A$ във всички посоки (минимум при $A > 0$, максимум при $A < 0$).`
              : String.raw`Step 3: When $\Delta > 0$, $Q$ keeps the sign of $A$ in every direction (min for $A > 0$, max for $A < 0$).`
            : isBg
              ? String.raw`Стъпка 4: При $\Delta < 0$ посоките $(1, 0)$ и $(-B, A)$ дават противоположни знаци: седлова точка.`
              : String.raw`Step 4: When $\Delta < 0$, directions $(1, 0)$ and $(-B, A)$ have opposite signs: a saddle point.`;

    const body = `
      <rect x="24" y="20" width="324" height="188" rx="12" fill="#f7f8fa" stroke="#e3e6ed" />
      <line x1="48" y1="114" x2="324" y2="114" stroke="#cfd3df" stroke-width="1.3" />
      <line x1="186" y1="34" x2="186" y2="194" stroke="#cfd3df" stroke-width="1.3" />
      <circle cx="186" cy="114" r="5" fill="#1c1e2a" />
      <text x="196" y="106" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="#1c1e2a">P₀ (∇f=0)</text>
      ${
        s === 2
          ? `<g class="mm-step-new">
              <ellipse cx="186" cy="114" rx="74" ry="44" fill="none" stroke="#0d766e" stroke-width="2.2" />
              <ellipse cx="186" cy="114" rx="44" ry="26" fill="none" stroke="#0d766e" stroke-width="2.2" />
              <text x="186" y="182" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#0d766e">Δ &gt; 0 (min / max)</text>
            </g>`
          : ''
      }
      ${
        s === 3
          ? `<g class="mm-step-new">
              <path d="M 116 74 Q 162 114 116 154" fill="none" stroke="#e06d38" stroke-width="2.3" />
              <path d="M 256 74 Q 210 114 256 154" fill="none" stroke="#e06d38" stroke-width="2.3" />
              <path d="M 142 58 Q 186 98 230 58" fill="none" stroke="#2563eb" stroke-width="2.3" />
              <path d="M 142 170 Q 186 130 230 170" fill="none" stroke="#2563eb" stroke-width="2.3" />
              <text x="186" y="196" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#c45624">Δ &lt; 0 (+ / − saddle)</text>
            </g>`
          : ''
      }
      ${
        s < 2
          ? `<text x="186" y="176" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#626778">${s === 0 ? 'Δf ≈ ½ (Ah² + 2Bhk + Ck²)' : 'Q = (1/A)[(Ah+Bk)² + Δk²]'}</text>`
          : ''
      }

      <rect x="370" y="20" width="342" height="188" rx="12" fill="#f7f8fa" stroke="#e3e6ed" />
      ${stepBadge(386, 32, 310, [{ text: 'f(P₀+v)−f(P₀) = ½ Q(h,k) + o(r²)', size: 11 }], s === 0)}
      ${s >= 1 ? stepBadge(386, 76, 310, [{ text: 'Q = (1/A)[(Ah + Bk)² + Δk²]', size: 11.5 }], s === 1) : ''}
      ${s >= 2 ? stepBadge(386, 120, 310, [{ text: 'Δ > 0: sign(Q) = sign(A)', size: 12 }], s === 2) : ''}
      ${s >= 3 ? stepBadge(386, 164, 310, [{ text: 'Δ < 0: Q(1,0)=A, Q(−B,A)=AΔ', size: 11.5 }], true, true) : ''}
    `;
    return { title, caption, svg: wrapSvg(title, body) };
  }

  // 55. RATIONAL INTEGRALS & ARC LENGTH
  if (lessonId === 'rational-integrals-and-arc-length') {
    const title = isBg
      ? 'Постъпково извеждане на интеграла за дължина на дъга'
      : 'Step-by-step derivation of the arc-length integral';
    const caption =
      s === 0
        ? isBg
          ? String.raw`Стъпка 1: Разбиваме кривата с хорди $P_{k-1}P_k$ и сумираме питагоровите им дължини $\sqrt{(\Delta x_k)^2 + (\Delta y_k)^2}$.`
          : String.raw`Step 1: Approximate the curve with chords $P_{k-1}P_k$ and sum their Pythagorean lengths $\sqrt{(\Delta x_k)^2 + (\Delta y_k)^2}$.`
        : s === 1
          ? isBg
            ? String.raw`Стъпка 2: По теоремата на Лагранж заместваме $\Delta y_k = f'(\xi_k)\Delta x_k$.`
            : String.raw`Step 2: By the Mean Value Theorem, substitute $\Delta y_k = f'(\xi_k)\Delta x_k$.`
          : s === 2
            ? isBg
              ? String.raw`Стъпка 3: Изнасяме $\Delta x_k > 0$ пред корена и получаваме риманова сума за $\sqrt{1 + (f')^2}$.`
              : String.raw`Step 3: Factor out $\Delta x_k > 0$ to obtain a Riemann sum for $\sqrt{1 + (f')^2}$.`
            : isBg
              ? String.raw`Стъпка 4: При $\max \Delta x_k \to 0$ сумата клони към точния интеграл $L = \int_a^b \sqrt{1 + (f'(x))^2}\,dx$.`
              : String.raw`Step 4: Letting $\max \Delta x_k \to 0$ yields the exact integral $L = \int_a^b \sqrt{1 + (f'(x))^2}\,dx$.`;

    const body = `
      <rect x="24" y="20" width="324" height="188" rx="12" fill="#f7f8fa" stroke="#e3e6ed" />
      <line x1="46" y1="182" x2="328" y2="182" stroke="#626778" stroke-width="1.3" />
      <line x1="58" y1="34" x2="58" y2="188" stroke="#626778" stroke-width="1.3" />
      <path d="M 76 168 Q 186 146 312 48" fill="none" stroke="#9aa0b2" stroke-width="2" stroke-dasharray="4 3" />
      <g${s === 0 ? ' class="mm-step-new"' : ''}>
        <polyline points="76,168 154,148 234,108 312,48" fill="none" stroke="#e06d38" stroke-width="2.5" />
        <circle cx="154" cy="148" r="4" fill="#1c1e2a" />
        <circle cx="234" cy="108" r="4" fill="#1c1e2a" />
      </g>
      ${
        s >= 1
          ? `<g${s === 1 ? ' class="mm-step-new"' : ''}>
              <line x1="154" y1="148" x2="234" y2="148" stroke="#2563eb" stroke-width="2.2" />
              <line x1="234" y1="148" x2="234" y2="108" stroke="#0d766e" stroke-width="2.2" />
              <text x="194" y="164" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="#2563eb">Δxₖ</text>
              <text x="244" y="132" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="#0d766e">f′(ξₖ)Δxₖ</text>
            </g>`
          : ''
      }
      ${s >= 3 ? `<path d="M 76 168 Q 186 146 312 48" fill="none" stroke="#0d766e" stroke-width="3" class="mm-step-new" />` : ''}

      <rect x="370" y="20" width="342" height="188" rx="12" fill="#f7f8fa" stroke="#e3e6ed" />
      ${stepBadge(386, 32, 310, [{ text: 'Lₙ = Σ √((Δxₖ)² + (Δyₖ)²)', size: 11.5 }], s === 0)}
      ${s >= 1 ? stepBadge(386, 76, 310, [{ text: 'Δyₖ = f′(ξₖ)·Δxₖ   (MVT)', size: 12 }], s === 1) : ''}
      ${s >= 2 ? stepBadge(386, 120, 310, [{ text: 'Lₙ = Σ √(1 + (f′(ξₖ))²) · Δxₖ', size: 11 }], s === 2) : ''}
      ${s >= 3 ? stepBadge(386, 164, 310, [{ text: 'L = ∫ √(1 + (f′(x))²) dx', size: 12.5 }], true, true) : ''}
    `;
    return { title, caption, svg: wrapSvg(title, body) };
  }

  // 56. WILSON'S THEOREM & QUADRATIC RESIDUES
  if (lessonId === 'wilson-theorem-and-quadratic-residues') {
    const title = isBg
      ? 'Постъпково доказателство на теоремата на Уилсън и критерия на Ойлер'
      : 'Step-by-step proof of Wilson’s theorem and Euler’s criterion';
    const caption =
      s === 0
        ? isBg
          ? String.raw`Стъпка 1: Всички $p - 1$ ненулеви остатъка разлагат полинома $x^{p-1} - 1 \equiv \prod_{k=1}^{p-1}(x - k) \pmod{p}$.`
          : String.raw`Step 1: All $p - 1$ nonzero residues factor $x^{p-1} - 1 \equiv \prod_{k=1}^{p-1}(x - k) \pmod{p}$.`
        : s === 1
          ? isBg
            ? String.raw`Стъпка 2: При $x = 0$ (или чрез сдвояване $k\cdot k^{-1} \equiv 1$) получаваме $(p - 1)! \equiv -1 \pmod{p}$.`
            : String.raw`Step 2: Setting $x = 0$ (or pairing $k\cdot k^{-1} \equiv 1$) yields $(p - 1)! \equiv -1 \pmod{p}$.`
          : s === 2
            ? isBg
              ? String.raw`Стъпка 3: Ако $n$ е съставно с делител $1 < d < n$, то $d \mid (n - 1)!$, затова $n \nmid ((n - 1)! + 1)$.`
              : String.raw`Step 3: If $n$ is composite with $1 < d < n$, then $d \mid (n - 1)!$, so $n \nmid ((n - 1)! + 1)$.`
            : isBg
              ? String.raw`Стъпка 4: Разлагането $a^{p-1} - 1 = (a^{(p-1)/2} - 1)(a^{(p-1)/2} + 1)$ отделя квадратите ($+1$) от неостатъците ($-1$).`
              : String.raw`Step 4: Factoring $a^{p-1} - 1 = (a^{(p-1)/2} - 1)(a^{(p-1)/2} + 1)$ separates squares ($+1$) from non-residues ($-1$).`;

    const body = `
      <rect x="24" y="20" width="324" height="188" rx="12" fill="#f7f8fa" stroke="#e3e6ed" />
      <text x="186" y="46" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#1c1e2a">ℤ₇* = {1, 2, 3, 4, 5, 6}</text>
      ${[1, 2, 3, 4, 5, 6]
        .map((n, i) => {
          const x = 44 + i * 48;
          const qr = [1, 2, 4].includes(n);
          const fill = s >= 3 ? (qr ? '#eaf7f5' : '#fef3ec') : '#ffffff';
          const stroke = s >= 3 ? (qr ? '#0d766e' : '#e06d38') : '#cfd3df';
          return `<rect x="${x}" y="88" width="38" height="34" rx="7" fill="${fill}" stroke="${stroke}" stroke-width="1.7" /><text x="${x + 19}" y="110" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="13" font-weight="700" fill="#1c1e2a">${n}</text>`;
        })
        .join('')}
      ${
        s >= 1
          ? `<g${s === 1 ? ' class="mm-step-new"' : ''}>
              <path d="M 111 86 Q 159 54 207 86" fill="none" stroke="#2563eb" stroke-width="2" />
              <path d="M 159 124 Q 207 156 255 124" fill="none" stroke="#0d766e" stroke-width="2" />
              <text x="186" y="182" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#c45624">6! ≡ 1·(2·4)·(3·5)·6 ≡ −1</text>
            </g>`
          : ''
      }

      <rect x="370" y="20" width="342" height="188" rx="12" fill="#f7f8fa" stroke="#e3e6ed" />
      ${stepBadge(386, 32, 310, [{ text: 'x^(p−1) − 1 ≡ Π (x − k) (mod p)', size: 11 }], s === 0)}
      ${s >= 1 ? stepBadge(386, 76, 310, [{ text: 'x = 0  ⇒  (p − 1)! ≡ −1 (mod p)', size: 11.5 }], s === 1) : ''}
      ${s >= 2 ? stepBadge(386, 120, 310, [{ text: isBg ? 'Съставно n: d | (n−1)! ⇒ d ∤ ((n−1)!+1)' : 'Composite n: d | (n−1)! ⇒ d ∤ ((n−1)!+1)', size: 10.5, sans: true }], s === 2) : ''}
      ${s >= 3 ? stepBadge(386, 164, 310, [{ text: '(a / p) ≡ a^((p−1)/2) ∈ {+1, −1}', size: 11.5 }], true, true) : ''}
    `;
    return { title, caption, svg: wrapSvg(title, body) };
  }

  // 57. CONFIDENCE INTERVALS & HYPOTHESIS TESTING
  if (lessonId === 'confidence-intervals-and-hypothesis-testing') {
    const title = isBg
      ? 'Постъпково извеждане на доверителния интервал и двойствеността със z-теста'
      : 'Step-by-step derivation of the confidence interval and z-test duality';
    const caption =
      s === 0
        ? isBg
          ? String.raw`Стъпка 1: Стандартизираме $\bar{X}$ чрез пивотната величина $Z = \frac{\bar{X} - \mu}{\sigma/\sqrt{n}} \sim \mathcal{N}(0, 1)$.`
          : String.raw`Step 1: Standardize $\bar{X}$ via the pivotal quantity $Z = \frac{\bar{X} - \mu}{\sigma/\sqrt{n}} \sim \mathcal{N}(0, 1)$.`
        : s === 1
          ? isBg
            ? String.raw`Стъпка 2: Централната зона $[-z_{\alpha/2}, z_{\alpha/2}]$ съдържа вероятност $1 - \alpha$ (опашки по $\alpha/2$).`
            : String.raw`Step 2: Central band $[-z_{\alpha/2}, z_{\alpha/2}]$ holds probability $1 - \alpha$ (two $\alpha/2$ tails).`
          : s === 2
            ? isBg
              ? String.raw`Стъпка 3: Изолираме $\mu$ по средата и получаваме случайния интервал $\bar{X} \pm z_{\alpha/2}\frac{\sigma}{\sqrt{n}}$.`
              : String.raw`Step 3: Isolate $\mu$ in the center to obtain the random interval $\bar{X} \pm z_{\alpha/2}\frac{\sigma}{\sqrt{n}}$.`
            : isBg
              ? String.raw`Стъпка 4: Двойственост: отхвърляме $H_0: \mu = \mu_0$ точно когато $|z| > z_{\alpha/2}$, т.е. $\mu_0 \notin I$.`
              : String.raw`Step 4: Duality: we reject $H_0: \mu = \mu_0$ precisely when $|z| > z_{\alpha/2}$, i.e. $\mu_0 \notin I$.`;

    const body = `
      <rect x="24" y="20" width="324" height="188" rx="12" fill="#f7f8fa" stroke="#e3e6ed" />
      <path d="M 46 154 C 102 152, 130 48, 186 48 C 242 48, 270 152, 326 154" fill="none" stroke="#1c1e2a" stroke-width="2.3" />
      <line x1="40" y1="154" x2="332" y2="154" stroke="#626778" stroke-width="1.3" />
      ${
        s >= 1
          ? `<g${s === 1 ? ' class="mm-step-new"' : ''}>
              <line x1="96" y1="62" x2="96" y2="154" stroke="#e06d38" stroke-width="1.8" stroke-dasharray="4 3" />
              <line x1="276" y1="62" x2="276" y2="154" stroke="#e06d38" stroke-width="1.8" stroke-dasharray="4 3" />
              <text x="186" y="114" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="13" font-weight="700" fill="#0d766e">1 − α</text>
              <text x="72" y="144" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10.5" font-weight="700" fill="#c45624">α/2</text>
              <text x="300" y="144" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10.5" font-weight="700" fill="#c45624">α/2</text>
            </g>`
          : ''
      }
      ${
        s >= 2
          ? `<g${s === 2 ? ' class="mm-step-new"' : ''}>
              <line x1="96" y1="184" x2="276" y2="184" stroke="#0d766e" stroke-width="5.5" stroke-linecap="round" />
              <circle cx="186" cy="184" r="4.5" fill="#1c1e2a" />
              <text x="186" y="174" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10.5" font-weight="700" fill="#0d766e">x̄ ± z·σ/√n</text>
            </g>`
          : ''
      }
      ${
        s >= 3
          ? `<g class="mm-step-new">
              <circle cx="308" cy="184" r="4.5" fill="#e06d38" />
              <text x="308" y="174" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10.5" font-weight="700" fill="#c45624">μ₀ ∉ I</text>
            </g>`
          : ''
      }

      <rect x="370" y="20" width="342" height="188" rx="12" fill="#f7f8fa" stroke="#e3e6ed" />
      ${stepBadge(386, 32, 310, [{ text: 'Z = (x̄ − μ) / (σ/√n) ~ N(0, 1)', size: 11.5 }], s === 0)}
      ${s >= 1 ? stepBadge(386, 76, 310, [{ text: 'P(−z_(α/2) ≤ Z ≤ z_(α/2)) = 1 − α', size: 11 }], s === 1) : ''}
      ${s >= 2 ? stepBadge(386, 120, 310, [{ text: 'P(x̄ − E ≤ μ ≤ x̄ + E) = 1 − α', size: 11.5 }], s === 2) : ''}
      ${s >= 3 ? stepBadge(386, 164, 310, [{ text: '|z| > z_(α/2)  ⇔  μ₀ ∉ I', size: 12.5 }], true, true) : ''}
    `;
    return { title, caption, svg: wrapSvg(title, body) };
  }

  // 59. Cross & Scalar Triple Product, Volume & Skew Lines (4 steps)
  if (lessonId === 'cross-product-triple-product-and-skew-lines') {
    const title = isBg
      ? `Стъпка ${s + 1} от 4: Разстояние между кръстосани прави`
      : `Step ${s + 1} of 4: Distance between skew lines`;
    const caption =
      s === 0
        ? isBg
          ? String.raw`Стъпка 1: Две непаралелни прави $\ell_1$ (през $P_1$ с $\vec{v}_1$) и $\ell_2$ (през $P_2$ с $\vec{v}_2$) лежат в две успоредни равнини $\Pi_1 \parallel \Pi_2$.`
          : String.raw`Step 1: Non-parallel lines $\ell_1$ (through $P_1$ along $\vec{v}_1$) and $\ell_2$ (through $P_2$ along $\vec{v}_2$) lie in parallel planes $\Pi_1 \parallel \Pi_2$.`
        : s === 1
          ? isBg
            ? String.raw`Стъпка 2: Векторното произведение $\vec{n} = \vec{v}_1 \times \vec{v}_2$ е обща нормала към $\Pi_1$ и $\Pi_2$, а $\|\vec{n}\|$ е лицето на основата.`
            : String.raw`Step 2: The cross product $\vec{n} = \vec{v}_1 \times \vec{v}_2$ is orthogonal to both planes, with $\|\vec{n}\|$ equal to the base area.`
          : s === 2
            ? isBg
              ? String.raw`Стъпка 3: Проектираме свързващия вектор $\overrightarrow{P_1 P_2}$ ортогонално върху $\vec{n}$, за да намерим височината $d$.`
              : String.raw`Step 3: Project the connector $\overrightarrow{P_1 P_2}$ orthogonally onto $\vec{n}$ to isolate the perpendicular altitude $d$.`
            : isBg
              ? String.raw`Стъпка 4: Заместваме $\vec{n} = \vec{v}_1 \times \vec{v}_2$ и получаваме $d = \frac{|[\overrightarrow{P_1 P_2}, \vec{v}_1, \vec{v}_2]|}{\|\vec{v}_1 \times \vec{v}_2\|}$.`
              : String.raw`Step 4: Substitute $\vec{n} = \vec{v}_1 \times \vec{v}_2$ to obtain $d = \frac{|[\overrightarrow{P_1 P_2}, \vec{v}_1, \vec{v}_2]|}{\|\vec{v}_1 \times \vec{v}_2\|}$.`;

    const body = `
      <rect x="24" y="20" width="324" height="188" rx="12" fill="#f7f8fa" stroke="#e3e6ed" />
      <polygon points="48,176 236,176 296,138 108,138" fill="#eaf7f5" stroke="#0d766e" stroke-width="1.5" />
      <polygon points="48,96 236,96 296,58 108,58" fill="rgba(224,109,56,0.12)" stroke="#e06d38" stroke-width="1.5" />
      <line x1="64" y1="164" x2="262" y2="150" stroke="#1c1e2a" stroke-width="2.4" />
      <line x1="118" y1="90" x2="278" y2="66" stroke="#e06d38" stroke-width="2.4" />
      <circle cx="116" cy="160" r="4" fill="#1c1e2a" />
      <circle cx="212" cy="76" r="4" fill="#e06d38" />
      <text x="102" y="176" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="#1c1e2a">P₁</text>
      <text x="218" y="69" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="#c45624">P₂</text>
      <text x="268" y="155" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="#1c1e2a">ℓ₁</text>
      <text x="284" y="68" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="#c45624">ℓ₂</text>
      ${
        s >= 1
          ? `<g${s === 1 ? ' class="mm-step-new"' : ''}>
              <line x1="84" y1="158" x2="84" y2="104" stroke="#0d766e" stroke-width="2.5" />
              <polygon points="84,98 79,108 89,108" fill="#0d766e" />
              <text x="76" y="118" text-anchor="end" font-family="IBM Plex Mono, monospace" font-size="10.5" font-weight="700" fill="#0d766e">n</text>
            </g>`
          : ''
      }
      ${
        s >= 2
          ? `<g${s === 2 ? ' class="mm-step-new"' : ''}>
              <line x1="116" y1="160" x2="212" y2="76" stroke="#626778" stroke-width="1.8" stroke-dasharray="5 3" />
              <line x1="212" y1="154" x2="212" y2="76" stroke="#2563eb" stroke-width="2.6" />
              <rect x="204" y="146" width="8" height="8" fill="none" stroke="#2563eb" stroke-width="1.4" />
              <text x="222" y="120" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#2563eb">d</text>
            </g>`
          : ''
      }
      ${
        s >= 3
          ? `<g class="mm-step-new">
              <text x="176" y="198" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="#c45624">d = V / S_base</text>
            </g>`
          : ''
      }

      <rect x="370" y="20" width="342" height="188" rx="12" fill="#f7f8fa" stroke="#e3e6ed" />
      ${stepBadge(386, 32, 310, [{ text: 'ℓ₁ ⊂ Π₁,  ℓ₂ ⊂ Π₂,  Π₁ ∥ Π₂', size: 11.5 }], s === 0)}
      ${s >= 1 ? stepBadge(386, 76, 310, [{ text: 'n = v₁ × v₂ ⊥ Π₁, Π₂  (‖n‖ = S_base)', size: 11 }], s === 1) : ''}
      ${s >= 2 ? stepBadge(386, 120, 310, [{ text: 'd = |proj_n(P₁P₂)| = |P₁P₂ · n| / ‖n‖', size: 11 }], s === 2) : ''}
      ${s >= 3 ? stepBadge(386, 164, 310, [{ text: 'd = |[P₁P₂, v₁, v₂]| / ‖v₁ × v₂‖', size: 11.5 }], true, true) : ''}
    `;
    return { title, caption, svg: wrapSvg(title, body) };
  }

  // 60. Linear Operators, Kernel, Image & Change of Basis (4 steps)
  if (lessonId === 'linear-operators-kernel-image-and-change-of-basis') {
    const title = isBg
      ? `Стъпка ${s + 1} от 4: Теорема за ранга и дефекта`
      : `Step ${s + 1} of 4: Rank–Nullity Theorem`;
    const caption =
      s === 0
        ? isBg
          ? String.raw`Стъпка 1: Избираме базис $(\vec{u}_1, \dots, \vec{u}_k)$ на ядрото $\ker T$ (всички отиват в $\vec{0}$).`
          : String.raw`Step 1: Choose a basis $(\vec{u}_1, \dots, \vec{u}_k)$ of the kernel $\ker T$ (all mapped to $\vec{0}$).`
        : s === 1
          ? isBg
            ? String.raw`Стъпка 2: Допълваме с $r = n - k$ вектора $(\vec{w}_1, \dots, \vec{w}_r)$ до пълен базис на $V$.`
            : String.raw`Step 2: Extend with $r = n - k$ vectors $(\vec{w}_1, \dots, \vec{w}_r)$ to a full basis of $V$.`
          : s === 2
            ? isBg
              ? String.raw`Стъпка 3: Образите $T(\vec{w}_1), \dots, T(\vec{w}_r)$ пораждат целия образ $\operatorname{im} T$, понеже $T(\vec{u}_i) = \vec{0}$.`
              : String.raw`Step 3: The images $T(\vec{w}_1), \dots, T(\vec{w}_r)$ span $\operatorname{im} T$ because every $T(\vec{u}_i) = \vec{0}$.`
            : isBg
              ? String.raw`Стъпка 4: Образите $T(\vec{w}_j)$ са линейно независими, затова $\dim\ker T + \dim\operatorname{im} T = k + r = \dim V$.`
              : String.raw`Step 4: The $T(\vec{w}_j)$ are linearly independent, so $\dim\ker T + \dim\operatorname{im} T = k + r = \dim V$.`;

    const body = `
      <rect x="24" y="20" width="324" height="188" rx="12" fill="#f7f8fa" stroke="#e3e6ed" />
      <rect x="38" y="36" width="116" height="156" rx="11" fill="#ffffff" stroke="#1c1e2a" stroke-width="1.8" />
      <text x="96" y="55" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#1c1e2a">V (dim = n)</text>
      <rect x="48" y="64" width="96" height="48" rx="7" fill="#fef3ec" stroke="#e06d38" />
      <text x="96" y="84" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="#c45624">ker T</text>
      <text x="96" y="102" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10" fill="#626778">u₁,…,uₖ</text>
      ${
        s >= 1
          ? `<g${s === 1 ? ' class="mm-step-new"' : ''}>
              <rect x="48" y="122" width="96" height="58" rx="7" fill="#eaf7f5" stroke="#0d766e" />
              <text x="96" y="145" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="#0d766e">w₁,…,wᵣ</text>
              <text x="96" y="165" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10" fill="#626778">r = n − k</text>
            </g>`
          : ''
      }
      <rect x="218" y="36" width="116" height="156" rx="11" fill="#ffffff" stroke="#1c1e2a" stroke-width="1.8" />
      <text x="276" y="55" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#1c1e2a">W</text>
      <circle cx="276" cy="88" r="13" fill="#fef3ec" stroke="#e06d38" stroke-width="1.6" />
      <text x="276" y="92" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#c45624">0</text>
      <line x1="146" y1="88" x2="258" y2="88" stroke="#e06d38" stroke-width="1.8" stroke-dasharray="4 3" />
      ${
        s >= 2
          ? `<g${s === 2 ? ' class="mm-step-new"' : ''}>
              <rect x="228" y="122" width="96" height="58" rx="7" fill="#eff6ff" stroke="#2563eb" />
              <text x="276" y="145" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="#2563eb">im T</text>
              <text x="276" y="165" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10" fill="#626778">T(w₁)…T(wᵣ)</text>
              <line x1="146" y1="151" x2="224" y2="151" stroke="#0d766e" stroke-width="2.2" />
            </g>`
          : ''
      }
      ${
        s >= 3
          ? `<g class="mm-step-new">
              <text x="186" y="143" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10" font-weight="700" fill="#2563eb">1-to-1</text>
            </g>`
          : ''
      }

      <rect x="370" y="20" width="342" height="188" rx="12" fill="#f7f8fa" stroke="#e3e6ed" />
      ${stepBadge(386, 32, 310, [{ text: 'ker T = span(u₁, …, uₖ),  dim = k', size: 11.5 }], s === 0)}
      ${s >= 1 ? stepBadge(386, 76, 310, [{ text: 'B = (u₁…uₖ, w₁…wᵣ),  k + r = n', size: 11.5 }], s === 1) : ''}
      ${s >= 2 ? stepBadge(386, 120, 310, [{ text: 'im T = span(T(w₁), …, T(wᵣ))', size: 11.5 }], s === 2) : ''}
      ${s >= 3 ? stepBadge(386, 164, 310, [{ text: 'dim(ker T) + dim(im T) = dim V', size: 12 }], true, true) : ''}
    `;
    return { title, caption, svg: wrapSvg(title, body) };
  }

  // 61. Power Series, Radius & Uniform Convergence (4 steps)
  if (lessonId === 'power-series-radius-and-uniform-convergence') {
    const title = isBg
      ? `Стъпка ${s + 1} от 4: Теорема на Абел и М-признак на Вайерщрас`
      : `Step ${s + 1} of 4: Abel’s Theorem & Weierstrass M-Test`;
    const caption =
      s === 0
        ? isBg
          ? String.raw`Стъпка 1: Сходимостта в $x_1$ дава ограниченост $|a_n x_1^n| \le M$ за всяко $n$.`
          : String.raw`Step 1: Convergence at $x_1$ bounds every term: $|a_n x_1^n| \le M$ for all $n$.`
        : s === 1
          ? isBg
            ? String.raw`Стъпка 2: За всяко $x \in [-r, r]$ ($r < |x_1|$) отделяме отношението $q = \frac{r}{|x_1|} < 1$.`
            : String.raw`Step 2: For any $x \in [-r, r]$ ($r < |x_1|$), factor out the geometric ratio $q = \frac{r}{|x_1|} < 1$.`
          : s === 2
            ? isBg
              ? String.raw`Стъпка 3: Геометричният ред $\sum M q^n = \frac{M}{1-q}$ е сходящ и не зависи от $x$.`
              : String.raw`Step 3: The geometric majorant $\sum M q^n = \frac{M}{1-q}$ converges independently of $x$.`
            : isBg
              ? String.raw`Стъпка 4: По М-признака на Вайерщрас степенният ред е равномерно сходящ върху $[-r, r]$.`
              : String.raw`Step 4: By the Weierstrass M-test, the power series converges uniformly on $[-r, r]$.`;

    const body = `
      <rect x="24" y="20" width="324" height="188" rx="12" fill="#f7f8fa" stroke="#e3e6ed" />
      <line x1="44" y1="142" x2="328" y2="142" stroke="#1c1e2a" stroke-width="1.8" />
      <circle cx="186" cy="142" r="3.5" fill="#1c1e2a" />
      <circle cx="294" cy="142" r="5" fill="#e06d38" />
      <text x="186" y="160" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="#1c1e2a">0</text>
      <text x="294" y="160" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="#c45624">x₁</text>
      <circle cx="78" cy="142" r="4" fill="#e06d38" fill-opacity="0.45" />
      <text x="78" y="160" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="#c45624">−|x₁|</text>
      ${
        s >= 1
          ? `<g${s === 1 ? ' class="mm-step-new"' : ''}>
              <rect x="114" y="54" width="144" height="88" fill="rgba(37,99,235,0.12)" stroke="#2563eb" stroke-width="1.5" stroke-dasharray="4 3" />
              <line x1="114" y1="142" x2="258" y2="142" stroke="#2563eb" stroke-width="4" />
              <text x="114" y="176" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10.5" font-weight="700" fill="#2563eb">−r</text>
              <text x="258" y="176" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10.5" font-weight="700" fill="#2563eb">+r</text>
            </g>`
          : ''
      }
      ${
        s >= 2
          ? `<g${s === 2 ? ' class="mm-step-new"' : ''}>
              <rect x="128" y="76" width="16" height="66" rx="3" fill="#0d766e" fill-opacity="0.5" />
              <rect x="152" y="96" width="16" height="46" rx="3" fill="#0d766e" fill-opacity="0.65" />
              <rect x="176" y="112" width="16" height="30" rx="3" fill="#0d766e" fill-opacity="0.8" />
              <rect x="200" y="124" width="16" height="18" rx="3" fill="#0d766e" />
              <text x="186" y="46" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="#0d766e">M qⁿ (q &lt; 1)</text>
            </g>`
          : ''
      }
      ${
        s >= 3
          ? `<g class="mm-step-new">
              <text x="186" y="196" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="#0d766e">S_N(x) ⇉ S(x) on [−r, r]</text>
            </g>`
          : ''
      }

      <rect x="370" y="20" width="342" height="188" rx="12" fill="#f7f8fa" stroke="#e3e6ed" />
      ${stepBadge(386, 32, 310, [{ text: 'Σ aₙ x₁ⁿ conv.  ⇒  |aₙ x₁ⁿ| ≤ M', size: 11.5 }], s === 0)}
      ${s >= 1 ? stepBadge(386, 76, 310, [{ text: '|x| ≤ r < |x₁|  ⇒  |aₙ xⁿ| ≤ M qⁿ', size: 11.5 }], s === 1) : ''}
      ${s >= 2 ? stepBadge(386, 120, 310, [{ text: 'q = r/|x₁| < 1  ⇒  Σ M qⁿ = M/(1−q)', size: 11 }], s === 2) : ''}
      ${s >= 3 ? stepBadge(386, 164, 310, [{ text: 'M-test  ⇒  uniform convergence on [−r, r]', size: 11 }], true, true) : ''}
    `;
    return { title, caption, svg: wrapSvg(title, body) };
  }

  // 62. Jacobian & Implicit Function Theorem (4 steps)
  if (lessonId === 'jacobian-and-implicit-function-theorem') {
    const title = isBg
      ? `Стъпка ${s + 1} от 4: Теорема за неявната функция`
      : `Step ${s + 1} of 4: Implicit Function Theorem`;
    const caption =
      s === 0
        ? isBg
          ? String.raw`Стъпка 1: По непрекъснатост на $F_y$ намираме правоъгълник $U$ около $(x_0, y_0)$, в който $F_y > 0$.`
          : String.raw`Step 1: By continuity of $F_y$, choose a rectangle $U$ around $(x_0, y_0)$ where $F_y > 0$ throughout.`
        : s === 1
          ? isBg
            ? String.raw`Стъпка 2: Долу $F < 0$, горе $F > 0$, а строгата монотонност по $y$ дава единствен корен $y = \varphi(x)$.`
            : String.raw`Step 2: Opposite signs on bottom ($F < 0$) and top ($F > 0$) plus monotonicity give a unique $y = \varphi(x)$.`
          : s === 2
            ? isBg
              ? String.raw`Стъпка 3: По кривата $F(x, \varphi(x)) = 0$ пълният диференциал се нулира: $F_x \Delta x + F_y \Delta y \approx 0$.`
              : String.raw`Step 3: Along $F(x, \varphi(x)) = 0$, the total differential vanishes: $F_x \Delta x + F_y \Delta y \approx 0$.`
            : isBg
              ? String.raw`Стъпка 4: Делим на $\Delta x$ и при $\Delta x \to 0$ получаваме $\varphi'(x) = -\frac{F_x}{F_y}$ ($\nabla F \perp$ допирателна).`
              : String.raw`Step 4: Dividing by $\Delta x \to 0$ yields $\varphi'(x) = -\frac{F_x}{F_y}$ (gradient $\nabla F$ orthogonal to tangent).`;

    const body = `
      <rect x="24" y="20" width="324" height="188" rx="12" fill="#f7f8fa" stroke="#e3e6ed" />
      <rect x="96" y="48" width="180" height="128" rx="8" fill="#ffffff" stroke="#0d766e" stroke-width="1.8" stroke-dasharray="5 3" />
      <text x="108" y="66" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="#0d766e">U: Fᵧ &gt; 0</text>
      <circle cx="186" cy="112" r="4.5" fill="#1c1e2a" />
      <text x="196" y="106" font-family="IBM Plex Mono, monospace" font-size="10.5" font-weight="700" fill="#1c1e2a">(x₀, y₀)</text>
      ${
        s >= 1
          ? `<g${s === 1 ? ' class="mm-step-new"' : ''}>
              <text x="234" y="64" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="#2563eb">F &gt; 0 (+)</text>
              <text x="234" y="168" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="#c45624">F &lt; 0 (−)</text>
              <path d="M 96 144 Q 186 112, 276 80" fill="none" stroke="#1c1e2a" stroke-width="2.5" />
            </g>`
          : ''
      }
      ${
        s >= 2
          ? `<g${s === 2 ? ' class="mm-step-new"' : ''}>
              <line x1="186" y1="112" x2="234" y2="112" stroke="#626778" stroke-width="1.6" stroke-dasharray="3 2" />
              <line x1="234" y1="112" x2="234" y2="95" stroke="#626778" stroke-width="1.6" stroke-dasharray="3 2" />
              <text x="210" y="126" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10" fill="#626778">Δx</text>
              <text x="246" y="108" font-family="IBM Plex Mono, monospace" font-size="10" fill="#626778">Δy</text>
            </g>`
          : ''
      }
      ${
        s >= 3
          ? `<g class="mm-step-new">
              <line x1="114" y1="138" x2="258" y2="86" stroke="#e06d38" stroke-width="2.4" />
              <line x1="186" y1="112" x2="168" y2="66" stroke="#2563eb" stroke-width="2.4" />
              <circle cx="168" cy="66" r="3.4" fill="#2563eb" />
              <text x="158" y="62" text-anchor="end" font-family="IBM Plex Mono, monospace" font-size="10.5" font-weight="700" fill="#2563eb">∇F</text>
            </g>`
          : ''
      }

      <rect x="370" y="20" width="342" height="188" rx="12" fill="#f7f8fa" stroke="#e3e6ed" />
      ${stepBadge(386, 32, 310, [{ text: 'Fᵧ(x₀,y₀) > 0  ⇒  Fᵧ > 0 on box U', size: 11.5 }], s === 0)}
      ${s >= 1 ? stepBadge(386, 76, 310, [{ text: 'F(x, y₀−η) < 0 < F(x, y₀+η) ⇒ ∃! φ(x)', size: 10.5 }], s === 1) : ''}
      ${s >= 2 ? stepBadge(386, 120, 310, [{ text: '0 = ΔF = Fₓ Δx + Fᵧ Δy + o(‖Δ‖)', size: 11 }], s === 2) : ''}
      ${s >= 3 ? stepBadge(386, 164, 310, [{ text: "φ'(x) = −Fₓ / Fᵧ   (∇F ⊥ tangent)", size: 12 }], true, true) : ''}
    `;
    return { title, caption, svg: wrapSvg(title, body) };
  }

  // 63. Second-Order Linear ODEs & Characteristic Equation (4 steps)
  if (lessonId === 'second-order-linear-odes-and-characteristic-equation') {
    const title = isBg
      ? `Стъпка ${s + 1} от 4: Характеристично уравнение на y″ + py′ + qy = 0`
      : `Step ${s + 1} of 4: Characteristic equation of y″ + py′ + qy = 0`;
    const caption =
      s === 0
        ? isBg
          ? String.raw`Стъпка 1: Пробваме $y = e^{rt}$ и съкращаваме $e^{rt} \neq 0$, за да получим $r^2 + pr + q = 0$.`
          : String.raw`Step 1: Substitute $y = e^{rt}$ and divide by $e^{rt} \neq 0$ to obtain $r^2 + pr + q = 0$.`
        : s === 1
          ? isBg
            ? String.raw`Стъпка 2: При $\Delta > 0$ имаме два реални корена $r_1 \neq r_2$ и решение $C_1 e^{r_1 t} + C_2 e^{r_2 t}$.`
            : String.raw`Step 2: When $\Delta > 0$, distinct real roots $r_1 \neq r_2$ yield $C_1 e^{r_1 t} + C_2 e^{r_2 t}$.`
          : s === 2
            ? isBg
              ? String.raw`Стъпка 3: При двоен корен $\Delta = 0$ добавяме $t e^{rt}$, получавайки $(C_1 + C_2 t)e^{rt}$.`
              : String.raw`Step 3: For repeated root $\Delta = 0$, $t e^{rt}$ supplies the second independent solution $(C_1 + C_2 t)e^{rt}$.`
            : isBg
              ? String.raw`Стъпка 4: При $\Delta < 0$ ($r = \alpha \pm i\beta$) формулата на Ойлер дава $e^{\alpha t}(C_1\cos\beta t + C_2\sin\beta t)$.`
              : String.raw`Step 4: For $\Delta < 0$ ($r = \alpha \pm i\beta$), Euler’s formula yields $e^{\alpha t}(C_1\cos\beta t + C_2\sin\beta t)$.`;

    const overPts = [];
    const critPts = [];
    const underPts = [];
    for (let i = 0; i <= 50; i++) {
      const t = (i / 50) * 6;
      const x = 48 + (t / 6) * 276;
      overPts.push(`${x.toFixed(1)},${(116 - (1.25 * Math.exp(-0.5 * t) - 0.25 * Math.exp(-2.5 * t)) * 66).toFixed(1)}`);
      critPts.push(`${x.toFixed(1)},${(116 - (1 + 1.4 * t) * Math.exp(-1.4 * t) * 66).toFixed(1)}`);
      underPts.push(`${x.toFixed(1)},${(116 - Math.exp(-0.4 * t) * Math.cos(2.5 * t) * 66).toFixed(1)}`);
    }

    const body = `
      <rect x="24" y="20" width="324" height="188" rx="12" fill="#f7f8fa" stroke="#e3e6ed" />
      <line x1="48" y1="116" x2="326" y2="116" stroke="#9da2b3" stroke-width="1.3" />
      <line x1="48" y1="36" x2="48" y2="190" stroke="#9da2b3" stroke-width="1.3" />
      <circle cx="48" cy="50" r="4" fill="#1c1e2a" />
      <text x="58" y="46" font-family="IBM Plex Mono, monospace" font-size="10.5" font-weight="700" fill="#1c1e2a">y(0)=1</text>
      ${
        s >= 1
          ? `<g${s === 1 ? ' class="mm-step-new"' : ''}>
              <polyline points="${overPts.join(' ')}" fill="none" stroke="#0d766e" stroke-width="2.2" />
              <text x="276" y="76" font-family="IBM Plex Mono, monospace" font-size="10" font-weight="700" fill="#0d766e">Δ&gt;0</text>
            </g>`
          : ''
      }
      ${
        s >= 2
          ? `<g${s === 2 ? ' class="mm-step-new"' : ''}>
              <polyline points="${critPts.join(' ')}" fill="none" stroke="#2563eb" stroke-width="2.2" stroke-dasharray="5 3" />
              <text x="276" y="94" font-family="IBM Plex Mono, monospace" font-size="10" font-weight="700" fill="#2563eb">Δ=0</text>
            </g>`
          : ''
      }
      ${
        s >= 3
          ? `<g class="mm-step-new">
              <polyline points="${underPts.join(' ')}" fill="none" stroke="#e06d38" stroke-width="2.5" />
              <text x="276" y="160" font-family="IBM Plex Mono, monospace" font-size="10" font-weight="700" fill="#c45624">Δ&lt;0</text>
            </g>`
          : ''
      }

      <rect x="370" y="20" width="342" height="188" rx="12" fill="#f7f8fa" stroke="#e3e6ed" />
      ${stepBadge(386, 32, 310, [{ text: 'y = e^(rt)  ⇒  r² + p r + q = 0', size: 11.5 }], s === 0)}
      ${s >= 1 ? stepBadge(386, 76, 310, [{ text: 'Δ > 0:  C₁ e^(r₁t) + C₂ e^(r₂t)', size: 11.5 }], s === 1) : ''}
      ${s >= 2 ? stepBadge(386, 120, 310, [{ text: 'Δ = 0:  (C₁ + C₂ t) e^(rt)', size: 11.5 }], s === 2) : ''}
      ${s >= 3 ? stepBadge(386, 164, 310, [{ text: 'Δ < 0:  e^(αt)(C₁cos βt + C₂sin βt)', size: 11 }], true, true) : ''}
    `;
    return { title, caption, svg: wrapSvg(title, body) };
  }

  // 64. Equivalence Relations, Partial Orders & Hasse Diagrams (4 steps)
  if (lessonId === 'equivalence-relations-partial-orders-and-hasse-diagrams') {
    const title = isBg
      ? `Стъпка ${s + 1} от 4: Теорема за разбиването на класове на еквивалентност`
      : `Step ${s + 1} of 4: Equivalence Class Partition Theorem`;
    const caption =
      s === 0
        ? isBg
          ? String.raw`Стъпка 1: По рефлексивност $a \in [a]$, затова класовете са непразни и покриват цялото $A$.`
          : String.raw`Step 1: By reflexivity $a \in [a]$, so every class is nonempty and their union covers $A$.`
        : s === 1
          ? isBg
            ? String.raw`Стъпка 2: Ако $x \in [a] \cap [b]$, симетрията и транзитивността дават $a \sim x \sim b \implies a \sim b$.`
            : String.raw`Step 2: If $x \in [a] \cap [b]$, symmetry and transitivity give $a \sim x \sim b \implies a \sim b$.`
          : s === 2
            ? isBg
              ? String.raw`Стъпка 3: От $a \sim b$ следва $[a] = [b]$: два класа или са напълно разделени, или съвпадат.`
              : String.raw`Step 3: From $a \sim b$ we get $[a] = [b]$: any two classes are either disjoint or identical.`
            : isBg
              ? String.raw`Стъпка 4: Обратно, всяко разбиване $A = \bigsqcup B_i$ задава еквивалентност, давайки биекция с $A / {\sim}$.`
              : String.raw`Step 4: Conversely, every partition $A = \bigsqcup B_i$ defines an equivalence, giving a bijection with $A / {\sim}$.`;

    const body = `
      <rect x="24" y="20" width="324" height="188" rx="12" fill="#f7f8fa" stroke="#e3e6ed" />
      <rect x="44" y="42" width="284" height="144" rx="16" fill="#ffffff" stroke="#1c1e2a" stroke-width="1.8" />
      <text x="60" y="62" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#1c1e2a">A</text>
      ${
        s === 0
          ? `<circle cx="116" cy="116" r="34" fill="#fef3ec" stroke="#e06d38" stroke-width="1.8" />
             <text x="116" y="120" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#c45624">a ∈ [a]</text>
             <circle cx="242" cy="116" r="34" fill="#eaf7f5" stroke="#0d766e" stroke-width="1.8" />
             <text x="242" y="120" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#0d766e">b ∈ [b]</text>`
          : s === 1
            ? `<circle cx="154" cy="116" r="44" fill="rgba(224,109,56,0.16)" stroke="#e06d38" stroke-width="1.8" />
               <circle cx="216" cy="116" r="44" fill="rgba(13,118,110,0.16)" stroke="#0d766e" stroke-width="1.8" />
               <circle cx="185" cy="116" r="5" fill="#1c1e2a" />
               <text x="185" y="106" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="#1c1e2a">x</text>
               <text x="128" y="120" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="#c45624">[a]</text>
               <text x="242" y="120" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="#0d766e">[b]</text>`
            : `<rect x="56" y="72" width="80" height="100" rx="10" fill="#fef3ec" stroke="#e06d38" stroke-width="1.8" />
               <text x="96" y="126" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#c45624">[0]</text>
               <rect x="146" y="72" width="80" height="100" rx="10" fill="#eaf7f5" stroke="#0d766e" stroke-width="1.8" />
               <text x="186" y="126" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#0d766e">[1]</text>
               <rect x="236" y="72" width="80" height="100" rx="10" fill="#eff6ff" stroke="#2563eb" stroke-width="1.8" />
               <text x="276" y="126" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#2563eb">[2]</text>`
      }

      <rect x="370" y="20" width="342" height="188" rx="12" fill="#f7f8fa" stroke="#e3e6ed" />
      ${stepBadge(386, 32, 310, [{ text: 'a ~ a  ⇒  a ∈ [a],  ⋃[a] = A', size: 11.5 }], s === 0)}
      ${s >= 1 ? stepBadge(386, 76, 310, [{ text: 'x ∈ [a] ∩ [b]  ⇒  a ~ x ~ b  ⇒  a ~ b', size: 11 }], s === 1) : ''}
      ${s >= 2 ? stepBadge(386, 120, 310, [{ text: 'a ~ b  ⇒  [a] = [b]  (disjoint or equal)', size: 10.5 }], s === 2) : ''}
      ${s >= 3 ? stepBadge(386, 164, 310, [{ text: 'Equivalence (~)  ↔  Partition (A / ~)', size: 11.5 }], true, true) : ''}
    `;
    return { title, caption, svg: wrapSvg(title, body) };
  }

  // 65. Cramer's Rule & Kronecker-Capelli Theorem (4 steps)
  if (lessonId === 'cramers-rule-and-kronecker-capelli-theorem') {
    const title = isBg
      ? `Стъпка ${s + 1} от 4: Доказателство на теоремата на Кронекер-Капели`
      : `Step ${s + 1} of 4: Proof of the Rouché-Capelli Theorem`;
    const caption =
      s === 0
        ? isBg
          ? String.raw`Стъпка 1: Преписваме $A\vec{x} = \vec{b}$ като линейна комбинация на стълбовете: $\vec{b} = \sum x_j \vec{a}_j \in \operatorname{Col}(A)$.`
          : String.raw`Step 1: Rewrite $A\vec{x} = \vec{b}$ by columns: $\vec{b} = \sum x_j \vec{a}_j \in \operatorname{Col}(A)$.`
        : s === 1
          ? isBg
            ? String.raw`Стъпка 2: $\vec{b} \in \operatorname{Col}(A)$ точно когато добавянето му не променя линейната обвивка $\operatorname{span}\{\vec{a}_1,\dots,\vec{a}_n,\vec{b}\}$.`
            : String.raw`Step 2: $\vec{b} \in \operatorname{Col}(A)$ precisely when adjoining $\vec{b}$ leaves $\operatorname{span}\{\vec{a}_1,\dots,\vec{a}_n,\vec{b}\}$ unchanged.`
          : s === 2
            ? isBg
              ? String.raw`Стъпка 3: Еднаквите размерности дават критерия за съвместимост $\operatorname{rank}(A) = \operatorname{rank}(A \mid \vec{b}) = r$.`
              : String.raw`Step 3: Matching span dimensions yields the consistency test $\operatorname{rank}(A) = \operatorname{rank}(A \mid \vec{b}) = r$.`
            : isBg
              ? String.raw`Стъпка 4: Отделяме $r$ водещи неизвестни; останалите $n - r$ са свободни параметри ($r = n \implies$ единствено решение).`
              : String.raw`Step 4: Isolate $r$ pivot variables; the remaining $n - r$ are free parameters ($r = n \implies$ unique solution).`;

    const body = `
      <rect x="24" y="20" width="324" height="188" rx="12" fill="#f7f8fa" stroke="#e3e6ed" />
      <polygon points="52,160 236,160 308,112 124,112" fill="#eaf7f5" stroke="#0d766e" stroke-width="1.8" />
      <text x="64" y="150" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="#0d766e">Col(A)</text>
      <circle cx="144" cy="140" r="4" fill="#1c1e2a" />
      <line x1="144" y1="140" x2="224" y2="132" stroke="#1c1e2a" stroke-width="2.2" />
      <line x1="144" y1="140" x2="196" y2="120" stroke="#1c1e2a" stroke-width="2.2" />
      ${
        s >= 1
          ? `<g${s === 1 ? ' class="mm-step-new"' : ''}>
              <line x1="144" y1="140" x2="262" y2="122" stroke="#0d766e" stroke-width="2.5" />
              <circle cx="262" cy="122" r="4.5" fill="#0d766e" />
              <text x="270" y="126" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="#0d766e">b ∈ Col</text>
            </g>`
          : ''
      }
      ${
        s >= 2
          ? `<g${s === 2 ? ' class="mm-step-new"' : ''}>
              <line x1="144" y1="140" x2="168" y2="54" stroke="#e06d38" stroke-width="2.4" stroke-dasharray="5 3" />
              <circle cx="168" cy="54" r="4.5" fill="#e06d38" />
              <text x="178" y="56" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="#c45624">b ∉ Col (r+1)</text>
            </g>`
          : ''
      }
      ${
        s >= 3
          ? `<g class="mm-step-new">
              <rect x="44" y="170" width="284" height="28" rx="6" fill="#1c1e2a" />
              <text x="186" y="188" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="#86e3d3">r = n ⇒ 1 sol   |   r &lt; n ⇒ (n−r) free</text>
            </g>`
          : ''
      }

      <rect x="370" y="20" width="342" height="188" rx="12" fill="#f7f8fa" stroke="#e3e6ed" />
      ${stepBadge(386, 32, 310, [{ text: 'Ax = b  ⇔  b = x₁a₁ + … + xₙaₙ', size: 11.5 }], s === 0)}
      ${s >= 1 ? stepBadge(386, 76, 310, [{ text: 'b ∈ Col(A) ⇔ span{A, b} = Col(A)', size: 11 }], s === 1) : ''}
      ${s >= 2 ? stepBadge(386, 120, 310, [{ text: 'rank(A | b) = rank(A) = r', size: 12 }], s === 2) : ''}
      ${s >= 3 ? stepBadge(386, 164, 310, [{ text: 'r pivots + (n − r) free parameters', size: 11.5 }], true, true) : ''}
    `;
    return { title, caption, svg: wrapSvg(title, body) };
  }

  // 66. Quadric Surfaces & Canonical Equations (4 steps)
  if (lessonId === 'quadric-surfaces-and-canonical-equations') {
    const title = isBg
      ? `Стъпка ${s + 1} от 4: Привеждане на повърхнина от втора степен към каноничен вид`
      : `Step ${s + 1} of 4: Reducing a quadric surface to canonical form`;
    const caption =
      s === 0
        ? isBg
          ? String.raw`Стъпка 1: Отделяме квадратичната част в симетрична матрица $A$ с $\vec{x}^T A \vec{x} + \vec{b}^T \vec{x} + d = 0$.`
          : String.raw`Step 1: Group quadratic terms into a symmetric matrix $A$ in $\vec{x}^T A \vec{x} + \vec{b}^T \vec{x} + d = 0$.`
        : s === 1
          ? isBg
            ? String.raw`Стъпка 2: Ортогонална ротация $\vec{x} = Q\vec{u}$ диагонализира $A$ и премахва смесените членове $xy, xz, yz$.`
            : String.raw`Step 2: Orthogonal rotation $\vec{x} = Q\vec{u}$ diagonalizes $A$ and eliminates all cross terms $xy, xz, yz$.`
          : s === 2
            ? isBg
              ? String.raw`Стъпка 3: Допълваме до точни квадрати за всяко $\lambda_i \neq 0$, за да центрираме повърхнината.`
              : String.raw`Step 3: Complete the square for every $\lambda_i \neq 0$ to translate the surface to its center.`
            : isBg
              ? String.raw`Стъпка 4: Знаците на $(\lambda_1, \lambda_2, \lambda_3)$ класифицират повърхнината (елипсоид, хиперболоид или параболоид).`
              : String.raw`Step 4: The signs of $(\lambda_1, \lambda_2, \lambda_3)$ classify the surface (ellipsoid, hyperboloid, or paraboloid).`;

    const body = `
      <rect x="24" y="20" width="324" height="188" rx="12" fill="#f7f8fa" stroke="#e3e6ed" />
      ${
        s === 0
          ? `<g class="mm-step-new">
              <ellipse cx="186" cy="114" rx="74" ry="42" transform="rotate(-26 186 114)" fill="#fef3ec" stroke="#e06d38" stroke-width="2.2" />
              <text x="186" y="182" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#c45624">xy, xz, yz ≠ 0 (${isBg ? 'наклонена' : 'tilted'})</text>
            </g>`
          : s === 1
            ? `<g class="mm-step-new">
                <line x1="68" y1="114" x2="304" y2="114" stroke="#9da2b3" stroke-width="1.3" />
                <line x1="186" y1="42" x2="186" y2="184" stroke="#9da2b3" stroke-width="1.3" />
                <ellipse cx="206" cy="100" rx="74" ry="42" fill="#eaf7f5" stroke="#0d766e" stroke-width="2.2" />
                <text x="186" y="192" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#0d766e">x = Q u  (${isBg ? 'подравнени оси' : 'aligned axes'})</text>
              </g>`
            : s === 2
              ? `<g class="mm-step-new">
                  <line x1="68" y1="114" x2="304" y2="114" stroke="#9da2b3" stroke-width="1.3" />
                  <line x1="186" y1="42" x2="186" y2="184" stroke="#9da2b3" stroke-width="1.3" />
                  <ellipse cx="186" cy="114" rx="74" ry="42" fill="#eff6ff" stroke="#2563eb" stroke-width="2.4" />
                  <circle cx="186" cy="114" r="4.5" fill="#2563eb" />
                  <text x="186" y="192" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#2563eb">${isBg ? 'Транслация в (0,0,0)' : 'Centered at (0,0,0)'}</text>
                </g>`
              : `<g class="mm-step-new">
                  <ellipse cx="96" cy="104" rx="44" ry="26" fill="#eaf7f5" stroke="#0d766e" stroke-width="2" />
                  <text x="96" y="152" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10.5" font-weight="700" fill="#0d766e">(+,+,+)</text>
                  <path d="M 176 74 Q 190 104 176 134" fill="none" stroke="#e06d38" stroke-width="2.2" />
                  <path d="M 222 74 Q 208 104 222 134" fill="none" stroke="#e06d38" stroke-width="2.2" />
                  <text x="199" y="152" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10.5" font-weight="700" fill="#c45624">(+,+,−)</text>
                  <path d="M 254 88 Q 290 130 326 88" fill="none" stroke="#2563eb" stroke-width="2.2" />
                  <text x="290" y="152" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10.5" font-weight="700" fill="#2563eb">(+,−,0)</text>
                </g>`
      }

      <rect x="370" y="20" width="342" height="188" rx="12" fill="#f7f8fa" stroke="#e3e6ed" />
      ${stepBadge(386, 32, 310, [{ text: 'xᵀ A x + bᵀ x + d = 0  (A = Aᵀ)', size: 11.5 }], s === 0)}
      ${s >= 1 ? stepBadge(386, 76, 310, [{ text: 'x = Q u  ⇒  λ₁u₁² + λ₂u₂² + λ₃u₃²', size: 11 }], s === 1) : ''}
      ${s >= 2 ? stepBadge(386, 120, 310, [{ text: 'Complete squares ⇒ translate center', size: 11 }], s === 2) : ''}
      ${s >= 3 ? stepBadge(386, 164, 310, [{ text: 'Signature of λᵢ ⇒ 5 quadric types', size: 11.5 }], true, true) : ''}
    `;
    return { title, caption, svg: wrapSvg(title, body) };
  }

  // 67. Triple Integrals: Cylindrical & Spherical Coordinates (4 steps)
  if (lessonId === 'triple-integrals-cylindrical-and-spherical-coordinates') {
    const title = isBg
      ? `Стъпка ${s + 1} от 4: Извод на сферичния якобиан ρ² sinφ`
      : `Step ${s + 1} of 4: Deriving the spherical Jacobian ρ² sinφ`;
    const caption =
      s === 0
        ? isBg
          ? String.raw`Стъпка 1: Записваме сферичните координати $x = \rho\sin\varphi\cos\theta$, $y = \rho\sin\varphi\sin\theta$, $z = \rho\cos\varphi$.`
          : String.raw`Step 1: Write spherical coordinates $x = \rho\sin\varphi\cos\theta$, $y = \rho\sin\varphi\sin\theta$, $z = \rho\cos\varphi$.`
        : s === 1
          ? isBg
            ? String.raw`Стъпка 2: Пресмятаме $3 \times 3$ матрицата на Якоби $J = \frac{\partial(x,y,z)}{\partial(\rho,\varphi,\theta)}$.`
            : String.raw`Step 2: Compute the $3 \times 3$ Jacobian matrix $J = \frac{\partial(x,y,z)}{\partial(\rho,\varphi,\theta)}$.`
          : s === 2
            ? isBg
              ? String.raw`Стъпка 3: Развиваме детерминантата по третия ред и използваме $\cos^2 + \sin^2 = 1$: $\det J = \rho^2\sin\varphi$.`
              : String.raw`Step 3: Expand the determinant along row 3 using $\cos^2 + \sin^2 = 1$: $\det J = \rho^2\sin\varphi$.`
            : isBg
              ? String.raw`Стъпка 4: Геометрично елементарната клетка има ортогонални ръбове $d\rho$, $\rho\,d\varphi$, $\rho\sin\varphi\,d\theta \implies dV = \rho^2\sin\varphi\,d\rho\,d\varphi\,d\theta$.`
              : String.raw`Step 4: Geometrically the cell has orthogonal edges $d\rho$, $\rho\,d\varphi$, $\rho\sin\varphi\,d\theta \implies dV = \rho^2\sin\varphi\,d\rho\,d\varphi\,d\theta$.`;

    const body = `
      <rect x="24" y="20" width="324" height="188" rx="12" fill="#f7f8fa" stroke="#e3e6ed" />
      <line x1="160" y1="176" x2="160" y2="38" stroke="#9da2b3" stroke-width="1.4" />
      <line x1="160" y1="176" x2="72" y2="194" stroke="#9da2b3" stroke-width="1.4" />
      <line x1="160" y1="176" x2="310" y2="176" stroke="#9da2b3" stroke-width="1.4" />
      <line x1="160" y1="176" x2="246" y2="86" stroke="#1c1e2a" stroke-width="2.2" />
      <text x="196" y="122" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#1c1e2a">ρ</text>
      ${
        s >= 1
          ? `<g${s === 1 ? ' class="mm-step-new"' : ''}>
              <line x1="246" y1="86" x2="246" y2="176" stroke="#0d766e" stroke-width="1.6" stroke-dasharray="4 3" />
              <line x1="160" y1="176" x2="246" y2="176" stroke="#0d766e" stroke-width="2" />
              <text x="204" y="192" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10.5" font-weight="700" fill="#0d766e">ρ sinφ</text>
            </g>`
          : ''
      }
      ${
        s >= 2
          ? `<g${s === 2 ? ' class="mm-step-new"' : ''}>
              <path d="M 160 124 A 52 52 0 0 1 196 138" fill="none" stroke="#2563eb" stroke-width="2" />
              <text x="180" y="114" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="#2563eb">φ</text>
            </g>`
          : ''
      }
      ${
        s >= 3
          ? `<g class="mm-step-new">
              <polygon points="240,76 268,68 276,94 248,102" fill="rgba(224,109,56,0.22)" stroke="#e06d38" stroke-width="2" />
              <text x="284" y="88" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="#c45624">dV</text>
            </g>`
          : ''
      }

      <rect x="370" y="20" width="342" height="188" rx="12" fill="#f7f8fa" stroke="#e3e6ed" />
      ${stepBadge(386, 32, 310, [{ text: 'x=ρ sinφ cosθ, y=ρ sinφ sinθ, z=ρ cosφ', size: 10.5 }], s === 0)}
      ${s >= 1 ? stepBadge(386, 76, 310, [{ text: 'J = ∂(x,y,z) / ∂(ρ,φ,θ)  (3×3)', size: 11.5 }], s === 1) : ''}
      ${s >= 2 ? stepBadge(386, 120, 310, [{ text: 'det J = ρ² sinφ (cos²θ + sin²θ)', size: 11.5 }], s === 2) : ''}
      ${s >= 3 ? stepBadge(386, 164, 310, [{ text: 'dV = ρ² sinφ dρ dφ dθ', size: 12 }], true, true) : ''}
    `;
    return { title, caption, svg: wrapSvg(title, body) };
  }

  // 68. Surface Integrals, Divergence & Stokes' Theorems (4 steps)
  if (lessonId === 'surface-integrals-stokes-and-divergence-theorems') {
    const title = isBg
      ? `Стъпка ${s + 1} от 4: Доказателство на теоремата на Гаус-Остроградски`
      : `Step ${s + 1} of 4: Proof of the Divergence (Gauss-Ostrogradsky) Theorem`;
    const caption =
      s === 0
        ? isBg
          ? String.raw`Стъпка 1: Разбиваме тялото $V$ на елементарни паралелепипеди с размери $\Delta x, \Delta y, \Delta z$.`
          : String.raw`Step 1: Partition solid $V$ into tiny axis-aligned boxes of dimensions $\Delta x, \Delta y, \Delta z$.`
        : s === 1
          ? isBg
            ? String.raw`Стъпка 2: През срещуположните стени по $x$ нетният поток е $[P(x+\Delta x) - P(x)]\Delta y\Delta z \approx \frac{\partial P}{\partial x}\Delta V$.`
            : String.raw`Step 2: Across opposite $x$-faces, net flux is $[P(x+\Delta x) - P(x)]\Delta y\Delta z \approx \frac{\partial P}{\partial x}\Delta V$.`
          : s === 2
            ? isBg
              ? String.raw`Стъпка 3: Събирайки трите двойки стени, потокът на клетка е $\left(\frac{\partial P}{\partial x} + \frac{\partial Q}{\partial y} + \frac{\partial R}{\partial z}\right)\Delta V = (\operatorname{div}\vec{F})\Delta V$.`
              : String.raw`Step 3: Summing all 3 face pairs gives cell flux $\left(\frac{\partial P}{\partial x} + \frac{\partial Q}{\partial y} + \frac{\partial R}{\partial z}\right)\Delta V = (\operatorname{div}\vec{F})\Delta V$.`
            : isBg
              ? String.raw`Стъпка 4: Сумираме по всички клетки: вътрешните стени се съкращават и при $\Delta V \to 0$ получаваме $\iint_{\partial V} \vec{F}\cdot d\vec{S} = \iiint_V \operatorname{div}\vec{F}\,dV$.`
              : String.raw`Step 4: Summing all boxes cancels shared interior faces, leaving $\iint_{\partial V} \vec{F}\cdot d\vec{S} = \iiint_V \operatorname{div}\vec{F}\,dV$ as $\Delta V \to 0$.`;

    const body = `
      <rect x="24" y="20" width="324" height="188" rx="12" fill="#f7f8fa" stroke="#e3e6ed" />
      <rect x="74" y="62" width="112" height="96" rx="6" fill="rgba(13,118,110,0.12)" stroke="#0d766e" stroke-width="2" />
      <rect x="186" y="62" width="112" height="96" rx="6" fill="rgba(224,109,56,0.12)" stroke="#e06d38" stroke-width="2" />
      ${
        s >= 1
          ? `<g${s === 1 ? ' class="mm-step-new"' : ''}>
              <line x1="74" y1="110" x2="46" y2="110" stroke="#0d766e" stroke-width="2.4" />
              <polygon points="42,110 51,105 51,115" fill="#0d766e" />
              <line x1="298" y1="110" x2="326" y2="110" stroke="#e06d38" stroke-width="2.4" />
              <polygon points="330,110 321,105 321,115" fill="#e06d38" />
            </g>`
          : ''
      }
      ${
        s >= 2
          ? `<g${s === 2 ? ' class="mm-step-new"' : ''}>
              <text x="130" y="114" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="#0d766e">div·ΔV</text>
              <text x="242" y="114" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="#c45624">div·ΔV</text>
            </g>`
          : ''
      }
      ${
        s >= 3
          ? `<g class="mm-step-new">
              <line x1="186" y1="54" x2="186" y2="166" stroke="#1c1e2a" stroke-width="2.6" stroke-dasharray="4 3" />
              <text x="186" y="186" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="#1c1e2a">n₁ + n₂ = 0 ⇒ ${isBg ? 'само ∂V' : 'only ∂V'}</text>
            </g>`
          : ''
      }

      <rect x="370" y="20" width="342" height="188" rx="12" fill="#f7f8fa" stroke="#e3e6ed" />
      ${stepBadge(386, 32, 310, [{ text: 'Partition V into Δx · Δy · Δz cells', size: 11.5 }], s === 0)}
      ${s >= 1 ? stepBadge(386, 76, 310, [{ text: 'ΔΦₓ ≈ (∂P/∂x) ΔV', size: 11.5 }], s === 1) : ''}
      ${s >= 2 ? stepBadge(386, 120, 310, [{ text: 'ΔΦ_cell ≈ (Pₓ + Qᵧ + R_z) ΔV', size: 11.5 }], s === 2) : ''}
      ${s >= 3 ? stepBadge(386, 164, 310, [{ text: '∬_∂V F·dS = ∭_V div(F) dV', size: 12 }], true, true) : ''}
    `;
    return { title, caption, svg: wrapSvg(title, body) };
  }

  // 69. Linear Diophantine Equations & Mobius Inversion (4 steps)
  if (lessonId === 'linear-diophantine-equations-and-mobius-inversion') {
    const title = isBg
      ? `Стъпка ${s + 1} от 4: Доказателство на формулата за обръщане на Мьобиус`
      : `Step ${s + 1} of 4: Proof of the Möbius Inversion Formula`;
    const caption =
      s === 0
        ? isBg
          ? String.raw`Стъпка 1: Използваме основното свойство $\sum_{d \mid m} \mu(d) = (1 - 1)^k = 0$ за $m > 1$ и $1$ за $m = 1$.`
          : String.raw`Step 1: Use the fundamental cancellation $\sum_{d \mid m} \mu(d) = (1 - 1)^k = 0$ for $m > 1$ and $1$ for $m = 1$.`
        : s === 1
          ? isBg
            ? String.raw`Стъпка 2: Заместваме $F(n/d) = \sum_{k \mid (n/d)} f(k)$ в дясната страна $\sum_{d \mid n} \mu(d) F(n/d)$.`
            : String.raw`Step 2: Substitute $F(n/d) = \sum_{k \mid (n/d)} f(k)$ into $\sum_{d \mid n} \mu(d) F(n/d)$.`
          : s === 2
            ? isBg
              ? String.raw`Стъпка 3: Разменяме реда на сумиране по $k \mid n$ и $d \mid (n/k)$: $\sum_{k \mid n} f(k) \sum_{d \mid (n/k)} \mu(d)$.`
              : String.raw`Step 3: Swap the order of summation over $k \mid n$ and $d \mid (n/k)$: $\sum_{k \mid n} f(k) \sum_{d \mid (n/k)} \mu(d)$.`
            : isBg
              ? String.raw`Стъпка 4: Вътрешната сума оцелява единствено при $n/k = 1$, тоест $k = n$, оставяйки точно $f(n)$.`
              : String.raw`Step 4: The inner sum survives only when $n/k = 1$, i.e. $k = n$, leaving exactly $f(n)$.`;

    const body = `
      <rect x="24" y="20" width="324" height="188" rx="12" fill="#f7f8fa" stroke="#e3e6ed" />
      <rect x="44" y="38" width="284" height="38" rx="8" fill="#ffffff" stroke="#e3e6ed" />
      <text x="186" y="61" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#1c1e2a">n = 6: d ∈ {1, 2, 3, 6}</text>
      ${
        s >= 1
          ? `<g${s === 1 ? ' class="mm-step-new"' : ''}>
              <rect x="44" y="88" width="64" height="32" rx="6" fill="#eaf7f5" stroke="#0d766e" /><text x="76" y="109" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="#0d766e">μ(1)=+1</text>
              <rect x="116" y="88" width="64" height="32" rx="6" fill="#fef3ec" stroke="#e06d38" /><text x="148" y="109" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="#c45624">μ(2)=−1</text>
              <rect x="188" y="88" width="64" height="32" rx="6" fill="#fef3ec" stroke="#e06d38" /><text x="220" y="109" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="#c45624">μ(3)=−1</text>
              <rect x="260" y="88" width="68" height="32" rx="6" fill="#eaf7f5" stroke="#0d766e" /><text x="294" y="109" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="#0d766e">μ(6)=+1</text>
            </g>`
          : ''
      }
      ${
        s >= 2
          ? `<g${s === 2 ? ' class="mm-step-new"' : ''}>
              <text x="186" y="146" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#2563eb">+1 − 1 − 1 + 1 = 0  (for n/k &gt; 1)</text>
            </g>`
          : ''
      }
      ${
        s >= 3
          ? `<g class="mm-step-new">
              <rect x="64" y="160" width="244" height="32" rx="7" fill="#1c1e2a" />
              <text x="186" y="180" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#86e3d3">Only k = n survives ⇒ f(n) ✓</text>
            </g>`
          : ''
      }

      <rect x="370" y="20" width="342" height="188" rx="12" fill="#f7f8fa" stroke="#e3e6ed" />
      ${stepBadge(386, 32, 310, [{ text: 'Σ_{d|m} μ(d) = [m = 1]', size: 12 }], s === 0)}
      ${s >= 1 ? stepBadge(386, 76, 310, [{ text: 'Σ_{d|n} μ(d) F(n/d) = Σ μ(d) Σ f(k)', size: 10.5 }], s === 1) : ''}
      ${s >= 2 ? stepBadge(386, 120, 310, [{ text: '= Σ_{k|n} f(k) (Σ_{d|(n/k)} μ(d))', size: 11 }], s === 2) : ''}
      ${s >= 3 ? stepBadge(386, 164, 310, [{ text: '= f(n) · 1 = f(n)   (μ * 1 = ε)', size: 12 }], true, true) : ''}
    `;
    return { title, caption, svg: wrapSvg(title, body) };
  }

  // 70. Covariance, Pearson Correlation & Linear Regression (4 steps)
  if (lessonId === 'covariance-correlation-and-linear-regression') {
    const title = isBg
      ? `Стъпка ${s + 1} от 4: Доказателство на |ρ| ≤ 1 и формулите на линейната регресия`
      : `Step ${s + 1} of 4: Proof of |ρ| ≤ 1 and OLS linear regression formulas`;
    const caption =
      s === 0
        ? isBg
          ? String.raw`Стъпка 1: Центрираме $U = X - \mu_X$ и $V = Y - \mu_Y$ и разглеждаме неотрицателния квадрат $Q(t) = \mathbb{E}[(tU - V)^2] \ge 0$.`
          : String.raw`Step 1: Center $U = X - \mu_X$ and $V = Y - \mu_Y$ and form the nonnegative quadratic $Q(t) = \mathbb{E}[(tU - V)^2] \ge 0$.`
        : s === 1
          ? isBg
            ? String.raw`Стъпка 2: Разкриваме $Q(t) = \sigma_X^2 t^2 - 2\operatorname{Cov}(X,Y)t + \sigma_Y^2 \ge 0$ за всяко реално $t$.`
            : String.raw`Step 2: Expand $Q(t) = \sigma_X^2 t^2 - 2\operatorname{Cov}(X,Y)t + \sigma_Y^2 \ge 0$ for all real $t$.`
          : s === 2
            ? isBg
              ? String.raw`Стъпка 3: Неотрицателният квадратен тричлен има $\Delta \le 0 \implies \operatorname{Cov}(X,Y)^2 \le \sigma_X^2\sigma_Y^2$, тоест $|\rho| \le 1$.`
              : String.raw`Step 3: A nonnegative quadratic has $\Delta \le 0 \implies \operatorname{Cov}(X,Y)^2 \le \sigma_X^2\sigma_Y^2$, giving $|\rho| \le 1$.`
            : isBg
              ? String.raw`Стъпка 4: Минимумът на $Q(t)$ се достига точно при $t^* = b = \frac{\operatorname{Cov}(X,Y)}{\sigma_X^2}$, давайки оптималната регресионна права!`
              : String.raw`Step 4: The minimum of $Q(t)$ occurs at $t^* = b = \frac{\operatorname{Cov}(X,Y)}{\sigma_X^2}$, yielding the optimal OLS slope!`;

    const body = `
      <rect x="24" y="20" width="324" height="188" rx="12" fill="#f7f8fa" stroke="#e3e6ed" />
      <line x1="48" y1="168" x2="324" y2="168" stroke="#9da2b3" stroke-width="1.3" />
      <line x1="94" y1="36" x2="94" y2="180" stroke="#9da2b3" stroke-width="1.3" />
      <text x="322" y="160" text-anchor="end" font-family="IBM Plex Mono, monospace" font-size="10.5" fill="#626778">t</text>
      <text x="102" y="44" font-family="IBM Plex Mono, monospace" font-size="10.5" fill="#626778">Q(t) ≥ 0</text>
      ${
        s >= 1
          ? `<g${s === 1 ? ' class="mm-step-new"' : ''}>
              <path d="M 88 46 Q 196 208 304 46" fill="none" stroke="#0d766e" stroke-width="2.5" />
            </g>`
          : ''
      }
      ${
        s >= 2
          ? `<g${s === 2 ? ' class="mm-step-new"' : ''}>
              <line x1="48" y1="127" x2="324" y2="127" stroke="#2563eb" stroke-width="1.4" stroke-dasharray="4 3" />
              <text x="292" y="120" text-anchor="end" font-family="IBM Plex Mono, monospace" font-size="10" font-weight="700" fill="#2563eb">min ≥ 0 ⇒ Δ ≤ 0</text>
            </g>`
          : ''
      }
      ${
        s >= 3
          ? `<g class="mm-step-new">
              <circle cx="196" cy="127" r="5.5" fill="#e06d38" stroke="#ffffff" stroke-width="1.8" />
              <line x1="196" y1="127" x2="196" y2="168" stroke="#e06d38" stroke-width="1.8" stroke-dasharray="3 2" />
              <text x="196" y="186" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="#c45624">t* = b = Cov / σₓ²</text>
            </g>`
          : ''
      }

      <rect x="370" y="20" width="342" height="188" rx="12" fill="#f7f8fa" stroke="#e3e6ed" />
      ${stepBadge(386, 32, 310, [{ text: 'Q(t) = E[(t U − V)²] ≥ 0', size: 12 }], s === 0)}
      ${s >= 1 ? stepBadge(386, 76, 310, [{ text: 'Q(t) = σₓ² t² − 2 Cov(X,Y) t + σᵧ²', size: 11 }], s === 1) : ''}
      ${s >= 2 ? stepBadge(386, 120, 310, [{ text: 'Δ ≤ 0  ⇒  |ρ(X, Y)| ≤ 1', size: 12 }], s === 2) : ''}
      ${s >= 3 ? stepBadge(386, 164, 310, [{ text: 'min at b = Cov/σₓ²,  R² = r²', size: 11.5 }], true, true) : ''}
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
