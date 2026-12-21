// Overview proof diagrams for Batch 12 (Foundational School Mathematics)
export function renderCompleteness12ProofDiagram(lessonId, lang) {
  const isBg = lang !== 'en';

  // 1. Repeating Decimals & Exact Rational Conversions
  if (lessonId === 'repeating-decimals-and-rational-conversions') {
    const title = isBg
      ? 'Периодични десетични дроби: цикъл от остатъци и правило с деветки и нули'
      : 'Repeating decimals: remainder cycle and nines-and-zeros conversion';
    const caption = isBg
      ? String.raw`Остатъците при деление на $q$ попадат в $\{1, \dots, q-1\}$ и неизбежно се повтарят; умножението по $10^{m+k}$ и $10^m$ унищожава безкрайната опашка.`
      : String.raw`Nonzero remainders modulo $q$ lie in $\{1, \dots, q-1\}$ and must cycle; multiplying by $10^{m+k}$ and $10^m$ cancels the infinite tail.`;

    const svg = `
      <svg class="mm-proof-svg" viewBox="0 0 740 236" role="img" aria-label="${title}" xmlns="http://www.w3.org/2000/svg">
        <rect x="0" y="0" width="740" height="236" rx="10" fill="#ffffff" />
        <rect x="20" y="20" width="336" height="196" rx="12" fill="#f7f8fa" stroke="#e3e6ed" />
        <text x="188" y="44" text-anchor="middle" font-family="Manrope, sans-serif" font-size="13" font-weight="700" fill="#171821">${isBg ? 'Пример: 0.1(6) = 1/6' : 'Example: 0.1(6) = 1/6'}</text>

        <rect x="40" y="60" width="296" height="44" rx="8" fill="#eef4ff" stroke="#2563eb" stroke-width="1.5" />
        <text x="188" y="87" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="14" font-weight="700" fill="#2563eb">100x = 16.666…</text>

        <rect x="40" y="114" width="296" height="44" rx="8" fill="#fef3ec" stroke="#e06d38" stroke-width="1.5" />
        <text x="188" y="141" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="14" font-weight="700" fill="#c45624">10x =  1.666…</text>

        <line x1="40" y1="168" x2="336" y2="168" stroke="#1c1e2a" stroke-width="2" />
        <text x="188" y="196" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="14.5" font-weight="700" fill="#0d766e">90x = 15  ⇒  x = 15/90 = 1/6</text>

        <rect x="378" y="20" width="342" height="196" rx="12" fill="#f7f8fa" stroke="#e3e6ed" />
        <text x="549" y="44" text-anchor="middle" font-family="Manrope, sans-serif" font-size="13" font-weight="700" fill="#171821">${isBg ? 'Критерий по знаменателя q' : 'Denominator Criterion'}</text>
        <rect x="396" y="58" width="306" height="42" rx="8" fill="#e8f6f4" stroke="#0d766e" />
        <text x="549" y="84" text-anchor="middle" font-family="Manrope, sans-serif" font-size="12" font-weight="700" fill="#0d766e">${isBg ? 'q = 2ᵃ · 5ᵇ  ⇒  крайна дроб (3/8 = 0.375)' : 'q = 2ᵃ · 5ᵇ  ⇒  terminating (3/8 = 0.375)'}</text>
        <rect x="396" y="108" width="306" height="42" rx="8" fill="#fef3ec" stroke="#e06d38" />
        <text x="549" y="134" text-anchor="middle" font-family="Manrope, sans-serif" font-size="12" font-weight="700" fill="#c45624">${isBg ? 'друг прост делител  ⇒  период ≤ q − 1' : 'other prime factor  ⇒  period ≤ q − 1'}</text>
        <rect x="396" y="158" width="306" height="44" rx="9" fill="#1c1e2a" />
        <text x="549" y="185" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="13" font-weight="700" fill="#86e3d3">0.A(B) = (AB − A) / (9…90…0)</text>
      </svg>
    `;
    return { title, caption, svg };
  }

  // 2. Absolute Value Equations & Inequalities
  if (lessonId === 'absolute-value-equations-and-inequalities') {
    const title = isBg
      ? 'Геометричен смисъл на |x − a| < r и |x − a| > r върху числовата ос'
      : 'Geometric meaning of |x − a| < r and |x − a| > r on the number line';
    const caption = isBg
      ? String.raw`Неравенството $|x - a| < r$ отделя вътрешния интервал $(a - r, a + r)$, докато $|x - a| > r$ отделя двата външни лъча.`
      : String.raw`The inequality $|x - a| < r$ selects the bounded interior $(a - r, a + r)$, while $|x - a| > r$ selects the two exterior rays.`;

    const svg = `
      <svg class="mm-proof-svg" viewBox="0 0 740 236" role="img" aria-label="${title}" xmlns="http://www.w3.org/2000/svg">
        <rect x="0" y="0" width="740" height="236" rx="10" fill="#ffffff" />
        <rect x="20" y="20" width="380" height="196" rx="12" fill="#f7f8fa" stroke="#e3e6ed" />

        <!-- Top line: |x - a| < r -->
        <text x="42" y="52" font-family="IBM Plex Mono, monospace" font-size="12.5" font-weight="700" fill="#0d766e">|x − a| &lt; r</text>
        <line x1="42" y1="84" x2="378" y2="84" stroke="#9aa0b2" stroke-width="2" />
        <line x1="132" y1="84" x2="288" y2="84" stroke="#0d766e" stroke-width="5" />
        <circle cx="132" cy="84" r="5.5" fill="#ffffff" stroke="#0d766e" stroke-width="2.4" />
        <circle cx="288" cy="84" r="5.5" fill="#ffffff" stroke="#0d766e" stroke-width="2.4" />
        <circle cx="210" cy="84" r="4.5" fill="#1c1e2a" />
        <text x="132" y="106" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#0d766e">a − r</text>
        <text x="210" y="106" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#1c1e2a">a</text>
        <text x="288" y="106" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#0d766e">a + r</text>

        <!-- Bottom line: |x - a| > r -->
        <text x="42" y="142" font-family="IBM Plex Mono, monospace" font-size="12.5" font-weight="700" fill="#c45624">|x − a| &gt; r</text>
        <line x1="42" y1="174" x2="378" y2="174" stroke="#9aa0b2" stroke-width="2" />
        <line x1="42" y1="174" x2="132" y2="174" stroke="#e06d38" stroke-width="5" />
        <line x1="288" y1="174" x2="378" y2="174" stroke="#e06d38" stroke-width="5" />
        <circle cx="132" cy="174" r="5.5" fill="#ffffff" stroke="#e06d38" stroke-width="2.4" />
        <circle cx="288" cy="174" r="5.5" fill="#ffffff" stroke="#e06d38" stroke-width="2.4" />
        <circle cx="210" cy="174" r="4.5" fill="#1c1e2a" />
        <text x="132" y="196" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#c45624">a − r</text>
        <text x="210" y="196" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#1c1e2a">a</text>
        <text x="288" y="196" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#c45624">a + r</text>

        <!-- Right summary -->
        <rect x="418" y="20" width="302" height="196" rx="12" fill="#f7f8fa" stroke="#e3e6ed" />
        <rect x="436" y="36" width="266" height="44" rx="8" fill="#e8f6f4" stroke="#0d766e" />
        <text x="569" y="63" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12.5" font-weight="700" fill="#0d766e">|A| &lt; r  ⇔  −r &lt; A &lt; r</text>
        <rect x="436" y="92" width="266" height="44" rx="8" fill="#fef3ec" stroke="#e06d38" />
        <text x="569" y="119" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12.5" font-weight="700" fill="#c45624">|A| &gt; r  ⇔  A &lt; −r  ∨  A &gt; r</text>
        <rect x="436" y="148" width="266" height="52" rx="9" fill="#1c1e2a" />
        <text x="569" y="170" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#ffffff">|A| = |B|  ⇔  A = ±B</text>
        <text x="569" y="190" text-anchor="middle" font-family="Manrope, sans-serif" font-size="11" font-weight="700" fill="#f3a683">${isBg ? 'При r &lt; 0: |A| = r има решение ∅' : 'If r &lt; 0: |A| = r has solution ∅'}</text>
      </svg>
    `;
    return { title, caption, svg };
  }

  // 3. Exponential & Logarithmic Functions & Inequalities
  if (lessonId === 'exponential-and-logarithmic-functions-and-inequalities') {
    const title = isBg
      ? 'Огледална симетрия на y = aˣ и y = logₐ x и монотонност при a > 1 и 0 < a < 1'
      : 'Mirror symmetry of y = aˣ and y = logₐ x and monotonicity for a > 1 vs 0 < a < 1';
    const caption = isBg
      ? String.raw`Графиките на $y = a^x$ и $y = \log_a x$ са симетрични спрямо $y = x$: при $a > 1$ растат (запазват знака), а при $0 < a < 1$ намаляват (обръщат знака).`
      : String.raw`The curves $y = a^x$ and $y = \log_a x$ reflect across $y = x$: both rise for $a > 1$ (preserving inequality) and fall for $0 < a < 1$ (reversing inequality).`;

    const svg = `
      <svg class="mm-proof-svg" viewBox="0 0 740 236" role="img" aria-label="${title}" xmlns="http://www.w3.org/2000/svg">
        <rect x="0" y="0" width="740" height="236" rx="10" fill="#ffffff" />
        <defs>
          <clipPath id="mm-explog-ov-clip"><rect x="26" y="24" width="332" height="188" rx="10" /></clipPath>
        </defs>
        <rect x="22" y="20" width="340" height="196" rx="12" fill="#f7f8fa" stroke="#e3e6ed" />
        <g clip-path="url(#mm-explog-ov-clip)">
          <line x1="34" y1="156" x2="352" y2="156" stroke="#9aa0b2" stroke-width="1.4" />
          <line x1="146" y1="28" x2="146" y2="206" stroke="#9aa0b2" stroke-width="1.4" />
          <!-- Mirror line y = x -->
          <line x1="88" y1="214" x2="292" y2="10" stroke="#94a3b8" stroke-width="1.5" stroke-dasharray="5 4" />
          <!-- y = 2^x (blue) -->
          <path d="M 46 153 Q 112 150 146 126 T 218 32" fill="none" stroke="#2563eb" stroke-width="2.8" />
          <!-- y = log2(x) (orange) -->
          <path d="M 150 206 Q 156 156 176 126 T 326 66" fill="none" stroke="#e06d38" stroke-width="2.8" />
          <!-- Anchor points (0,1) and (1,0) -->
          <circle cx="146" cy="126" r="4.5" fill="#2563eb" />
          <circle cx="176" cy="156" r="4.5" fill="#e06d38" />
        </g>
        <text x="122" y="118" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="#2563eb">(0,1)</text>
        <text x="184" y="172" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="#c45624">(1,0)</text>
        <text x="234" y="48" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#2563eb">y = aˣ</text>
        <text x="292" y="112" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#c45624">y = logₐx</text>
        <text x="296" y="42" font-family="IBM Plex Mono, monospace" font-size="11" fill="#626778">y = x</text>

        <rect x="382" y="20" width="338" height="196" rx="12" fill="#f7f8fa" stroke="#e3e6ed" />
        <rect x="400" y="34" width="302" height="48" rx="8" fill="#eef4ff" stroke="#2563eb" />
        <text x="551" y="55" text-anchor="middle" font-family="Manrope, sans-serif" font-size="12" font-weight="700" fill="#2563eb">${isBg ? 'a &gt; 1 (растяща): ЗАПАЗВА знака' : 'a &gt; 1 (increasing): KEEPS sign'}</text>
        <text x="551" y="74" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#1c1e2a">aᵘ &gt; aᵛ  ⇔  u &gt; v</text>

        <rect x="400" y="94" width="302" height="48" rx="8" fill="#fef3ec" stroke="#e06d38" />
        <text x="551" y="115" text-anchor="middle" font-family="Manrope, sans-serif" font-size="12" font-weight="700" fill="#c45624">${isBg ? '0 &lt; a &lt; 1 (намаляваща): ОБРЪЩА знака!' : '0 &lt; a &lt; 1 (decreasing): FLIPS sign!'}</text>
        <text x="551" y="134" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#1c1e2a">aᵘ &gt; aᵛ  ⇔  u &lt; v</text>

        <rect x="400" y="154" width="302" height="48" rx="9" fill="#1c1e2a" />
        <text x="551" y="175" text-anchor="middle" font-family="Manrope, sans-serif" font-size="11.5" font-weight="700" fill="#f3a683">${isBg ? 'Задължително ДМ при logₐ:' : 'Mandatory log domain:'}</text>
        <text x="551" y="194" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#86e3d3">f(x) &gt; 0   &amp;   g(x) &gt; 0</text>
      </svg>
    `;
    return { title, caption, svg };
  }

  // 4. Homothety & Area/Volume Scaling (k, k^2, k^3)
  if (lessonId === 'homothety-and-area-volume-scaling') {
    const title = isBg
      ? 'Хомотетия с център O и коефициент k = 2: дължини ×2, лица ×4, обеми ×8'
      : 'Homothety from center O with k = 2: lengths ×2, areas ×4, volumes ×8';
    const caption = isBg
      ? String.raw`Лъчите от центъра $O$ удвояват всяка страна ($A'B' = 2\,AB$), учетворяват лицето ($S' = 4S$) и увеличават обема осем пъти ($V' = 8V$).`
      : String.raw`Rays from center $O$ double every length ($A'B' = 2\,AB$), quadruple area ($S' = 4S$), and multiply volume eightfold ($V' = 8V$).`;

    const svg = `
      <svg class="mm-proof-svg" viewBox="0 0 740 236" role="img" aria-label="${title}" xmlns="http://www.w3.org/2000/svg">
        <rect x="0" y="0" width="740" height="236" rx="10" fill="#ffffff" />
        <rect x="20" y="20" width="368" height="196" rx="12" fill="#f7f8fa" stroke="#e3e6ed" />
        <!-- Homothety rays from O(58, 178) -->
        <line x1="58" y1="178" x2="358" y2="178" stroke="#94a3b8" stroke-width="1.5" stroke-dasharray="5 4" />
        <line x1="58" y1="178" x2="338" y2="48" stroke="#94a3b8" stroke-width="1.5" stroke-dasharray="5 4" />
        <line x1="58" y1="178" x2="210" y2="44" stroke="#94a3b8" stroke-width="1.5" stroke-dasharray="5 4" />
        <!-- Original triangle ABC (k=1) -->
        <polygon points="134,111 198,178 198,113" fill="#eef4ff" stroke="#2563eb" stroke-width="2.2" />
        <!-- Scaled triangle A'B'C' (k=2) -->
        <polygon points="210,44 338,178 338,48" fill="#fef3ec" fill-opacity="0.45" stroke="#e06d38" stroke-width="2.4" />
        <circle cx="58" cy="178" r="5" fill="#1c1e2a" />
        <text x="48" y="196" text-anchor="middle" font-family="Manrope, sans-serif" font-size="13" font-weight="800" fill="#1c1e2a">O</text>
        <text x="166" y="152" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#2563eb">S</text>
        <text x="292" y="138" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="13" font-weight="700" fill="#c45624">4S</text>
        <text x="122" y="106" font-family="Manrope, sans-serif" font-size="12" font-weight="700" fill="#2563eb">A</text>
        <text x="200" y="38" font-family="Manrope, sans-serif" font-size="12" font-weight="700" fill="#c45624">A′</text>

        <rect x="406" y="20" width="314" height="196" rx="12" fill="#f7f8fa" stroke="#e3e6ed" />
        <rect x="424" y="36" width="278" height="42" rx="8" fill="#eef4ff" stroke="#2563eb" />
        <text x="563" y="62" text-anchor="middle" font-family="Manrope, sans-serif" font-size="12.5" font-weight="700" fill="#2563eb">${isBg ? '1D Дължини:  × |k|' : '1D Lengths:  × |k|'}</text>
        <rect x="424" y="90" width="278" height="42" rx="8" fill="#fef3ec" stroke="#e06d38" />
        <text x="563" y="116" text-anchor="middle" font-family="Manrope, sans-serif" font-size="12.5" font-weight="700" fill="#c45624">${isBg ? '2D Лица:  × k²' : '2D Areas:  × k²'}</text>
        <rect x="424" y="144" width="278" height="56" rx="9" fill="#1c1e2a" />
        <text x="563" y="168" text-anchor="middle" font-family="Manrope, sans-serif" font-size="12.5" font-weight="700" fill="#86e3d3">${isBg ? '3D Обеми:  × |k|³' : '3D Volumes:  × |k|³'}</text>
        <text x="563" y="188" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" fill="#cfd3df">OA′ = k·OA,   A′B′ ∥ AB</text>
      </svg>
    `;
    return { title, caption, svg };
  }

  // 5. Point-to-Line Distance & Coordinate Triangle Area
  if (lessonId === 'distance-point-to-line-and-coordinate-triangles') {
    const title = isBg
      ? 'Формула на Хесе за разстояние от точка P(x₀, y₀) до права Ax + By + C = 0'
      : 'Hesse formula for distance from point P(x₀, y₀) to line Ax + By + C = 0';
    const caption = isBg
      ? String.raw`Разстоянието $PH$ е проекцията на $\overrightarrow{QP}$ върху нормалния вектор $\vec{n} = (A, B)$ на правата $\ell$.`
      : String.raw`Distance $PH$ equals the projection of $\overrightarrow{QP}$ onto the normal vector $\vec{n} = (A, B)$ of line $\ell$.`;

    const svg = `
      <svg class="mm-proof-svg" viewBox="0 0 740 236" role="img" aria-label="${title}" xmlns="http://www.w3.org/2000/svg">
        <rect x="0" y="0" width="740" height="236" rx="10" fill="#ffffff" />
        <rect x="20" y="20" width="356" height="196" rx="12" fill="#f7f8fa" stroke="#e3e6ed" />
        <!-- Line l -->
        <line x1="48" y1="184" x2="344" y2="74" stroke="#2563eb" stroke-width="2.8" />
        <!-- Point P(150, 62), foot H(182, 134), point Q(98, 165) -->
        <line x1="150" y1="62" x2="177" y2="136" stroke="#e06d38" stroke-width="2.8" />
        <line x1="98" y1="165" x2="150" y2="62" stroke="#0d766e" stroke-width="2" stroke-dasharray="5 4" />
        <!-- Right angle marker at H -->
        <path d="M 164 141 L 160 130 L 172 126" fill="none" stroke="#1c1e2a" stroke-width="1.6" />
        <circle cx="150" cy="62" r="5" fill="#e06d38" />
        <circle cx="177" cy="136" r="4.5" fill="#1c1e2a" />
        <circle cx="98" cy="165" r="4.5" fill="#0d766e" />
        <text x="150" y="48" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#c45624">P(x₀, y₀)</text>
        <text x="190" y="150" font-family="Manrope, sans-serif" font-size="12.5" font-weight="800" fill="#1c1e2a">H</text>
        <text x="92" y="186" text-anchor="middle" font-family="Manrope, sans-serif" font-size="12" font-weight="800" fill="#0d766e">Q ∈ ℓ</text>
        <text x="176" y="96" font-family="IBM Plex Mono, monospace" font-size="12.5" font-weight="700" fill="#c45624">d</text>
        <text x="292" y="114" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#2563eb">Ax+By+C=0</text>

        <rect x="394" y="20" width="326" height="196" rx="12" fill="#f7f8fa" stroke="#e3e6ed" />
        <rect x="412" y="36" width="290" height="44" rx="8" fill="#eef4ff" stroke="#2563eb" />
        <text x="557" y="63" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12.5" font-weight="700" fill="#2563eb">n = (A, B) ⊥ ℓ</text>
        <rect x="412" y="92" width="290" height="44" rx="8" fill="#fef3ec" stroke="#e06d38" />
        <text x="557" y="119" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#c45624">d = |QP · n| / |n|</text>
        <rect x="412" y="148" width="290" height="52" rx="9" fill="#1c1e2a" />
        <text x="557" y="179" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="13" font-weight="700" fill="#86e3d3">d = |Ax₀+By₀+C| / √(A²+B²)</text>
      </svg>
    `;
    return { title, caption, svg };
  }

  // 6. Probability Trees & Independent Events
  if (lessonId === 'probability-trees-and-independent-events') {
    const title = isBg
      ? 'Дърво на вероятностите: умножение по клон и събиране на благоприятни пътеки'
      : 'Probability tree: multiply along branches and add favorable paths';
    const caption = isBg
      ? String.raw`Всеки възел има сбор на клоните $1$, вероятността на пътека е произведението по ребрата ѝ, а сборът по всички листа е точно $1$.`
      : String.raw`Every node’s branches sum to $1$, each path multiplies along its edges, and all leaves sum to $1$.`;

    const lblR = isBg ? 'Ч' : 'R';
    const lblB = isBg ? 'С' : 'B';

    const svg = `
      <svg class="mm-proof-svg" viewBox="0 0 740 236" role="img" aria-label="${title}" xmlns="http://www.w3.org/2000/svg">
        <rect x="0" y="0" width="740" height="236" rx="10" fill="#ffffff" />
        <rect x="20" y="20" width="386" height="196" rx="12" fill="#f7f8fa" stroke="#e3e6ed" />
        <!-- Stage 1 -->
        <line x1="56" y1="118" x2="162" y2="68" stroke="#e06d38" stroke-width="2.4" />
        <line x1="56" y1="118" x2="162" y2="168" stroke="#2563eb" stroke-width="2.4" />
        <!-- Stage 2 -->
        <line x1="162" y1="68" x2="294" y2="44" stroke="#e06d38" stroke-width="2.1" />
        <line x1="162" y1="68" x2="294" y2="92" stroke="#2563eb" stroke-width="2.1" />
        <line x1="162" y1="168" x2="294" y2="144" stroke="#e06d38" stroke-width="2.1" />
        <line x1="162" y1="168" x2="294" y2="192" stroke="#2563eb" stroke-width="2.1" />

        <circle cx="56" cy="118" r="5" fill="#1c1e2a" />
        <circle cx="162" cy="68" r="11" fill="#fef3ec" stroke="#e06d38" stroke-width="2" />
        <circle cx="162" cy="168" r="11" fill="#eef4ff" stroke="#2563eb" stroke-width="2" />
        <text x="162" y="72" text-anchor="middle" font-family="Manrope, sans-serif" font-size="11" font-weight="800" fill="#c45624">${lblR}</text>
        <text x="162" y="172" text-anchor="middle" font-family="Manrope, sans-serif" font-size="11" font-weight="800" fill="#2563eb">${lblB}</text>

        <text x="98" y="84" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="#c45624">p</text>
        <text x="90" y="160" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="#2563eb">1−p</text>
        <text x="348" y="48" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#c45624">${lblR}${lblR}: p²</text>
        <text x="348" y="96" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#0d766e">${lblR}${lblB}: p(1−p)</text>
        <text x="348" y="148" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#0d766e">${lblB}${lblR}: (1−p)p</text>
        <text x="348" y="196" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#2563eb">${lblB}${lblB}: (1−p)²</text>

        <rect x="424" y="20" width="296" height="196" rx="12" fill="#f7f8fa" stroke="#e3e6ed" />
        <rect x="442" y="36" width="260" height="44" rx="8" fill="#fef3ec" stroke="#e06d38" />
        <text x="572" y="63" text-anchor="middle" font-family="Manrope, sans-serif" font-size="12" font-weight="700" fill="#c45624">${isBg ? 'По клон → УМНОЖАВАМЕ' : 'Along a path → MULTIPLY'}</text>
        <rect x="442" y="92" width="260" height="44" rx="8" fill="#e8f6f4" stroke="#0d766e" />
        <text x="572" y="119" text-anchor="middle" font-family="Manrope, sans-serif" font-size="12" font-weight="700" fill="#0d766e">${isBg ? 'Различни листа → СЪБИРАМЕ' : 'Across leaves → ADD'}</text>
        <rect x="442" y="148" width="260" height="52" rx="9" fill="#1c1e2a" />
        <text x="572" y="170" text-anchor="middle" font-family="Manrope, sans-serif" font-size="11.5" font-weight="700" fill="#cfd3df">${isBg ? 'Поне веднъж:' : 'At least once:'}</text>
        <text x="572" y="191" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="13" font-weight="700" fill="#86e3d3">1 − (1 − p)ⁿ</text>
      </svg>
    `;
    return { title, caption, svg };
  }

  return null;
}
