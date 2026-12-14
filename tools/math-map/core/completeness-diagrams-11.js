// Visual proof diagrams for Batch 11 foundational school-math lessons (BG + EN, obsidian/white/copper palette)

export function renderCompleteness11ProofDiagram(lessonId, lang) {
  const isBg = lang !== 'en';

  // 1. Decimal Operations & Place-Value Shifts
  if (lessonId === 'decimal-operations-and-place-value-shifts') {
    const title = isBg
      ? 'Изместване на десетичната запетая при умножение и деление'
      : 'Decimal point shifting in multiplication and division';
    const caption = isBg
      ? String.raw`При умножение броим общо $m + n$ знака след запетаята, а при деление умножаваме двете числа по $10^k$, докато делителят стане цяло число.`
      : String.raw`In multiplication count $m + n$ decimal places; in division scale both numbers by $10^k$ until the divisor is a whole number.`;

    const svg = `
      <svg class="mm-proof-svg" viewBox="0 0 740 232" role="img" aria-label="${title}" xmlns="http://www.w3.org/2000/svg">
        <rect x="0" y="0" width="740" height="232" rx="10" fill="#ffffff" />
        <rect x="24" y="20" width="336" height="192" rx="12" fill="#f7f8fa" stroke="#e3e6ed" />
        <text x="192" y="46" text-anchor="middle" font-family="Manrope, sans-serif" font-size="12.5" font-weight="800" fill="#171821">${isBg ? 'Умножение: m + n знака' : 'Multiply: m + n places'}</text>
        <rect x="44" y="60" width="296" height="44" rx="8" fill="#ffffff" stroke="#e3e6ed" />
        <text x="192" y="88" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="14" font-weight="700" fill="#1c1e2a">2.4 · 0.35 = (24 · 35) / 10³</text>
        <rect x="44" y="116" width="142" height="36" rx="7" fill="#eef4ff" stroke="#bfdbfe" />
        <text x="115" y="139" text-anchor="middle" font-family="Manrope, sans-serif" font-size="11.5" font-weight="700" fill="#2563eb">${isBg ? '1 + 2 = 3 знака' : '1 + 2 = 3 digits'}</text>
        <rect x="198" y="116" width="142" height="36" rx="7" fill="#fef3ec" stroke="#f3c4ab" />
        <text x="269" y="139" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="13" font-weight="700" fill="#c45624">840 → 0.840</text>
        <rect x="44" y="164" width="296" height="34" rx="8" fill="#1c1e2a" />
        <text x="192" y="186" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="13.5" font-weight="700" fill="#86e3d3">2.4 · 0.35 = 0.84</text>

        <rect x="380" y="20" width="336" height="192" rx="12" fill="#f7f8fa" stroke="#e3e6ed" />
        <text x="548" y="46" text-anchor="middle" font-family="Manrope, sans-serif" font-size="12.5" font-weight="800" fill="#171821">${isBg ? 'Деление: изместване × 100' : 'Divide: shift both × 100'}</text>
        <rect x="400" y="60" width="296" height="44" rx="8" fill="#ffffff" stroke="#e3e6ed" />
        <text x="548" y="88" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="14" font-weight="700" fill="#1c1e2a">4.5 : 0.15 = (4.5 · 100) : 15</text>
        <path d="M 466 126 Q 548 106 630 126" fill="none" stroke="#e06d38" stroke-width="2.2" />
        <polygon points="635,128 625,121 627,130" fill="#e06d38" />
        <text x="548" y="148" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="13.5" font-weight="700" fill="#c45624">450 : 15 = 30</text>
        <rect x="400" y="164" width="296" height="34" rx="8" fill="#1c1e2a" />
        <text x="548" y="186" text-anchor="middle" font-family="Manrope, sans-serif" font-size="12" font-weight="700" fill="#f3a683">${isBg ? 'Делителят става цяло число!' : 'Divisor becomes a whole number!'}</text>
      </svg>
    `;
    return { title, caption, svg };
  }

  // 2. Integer & Fractional Exponents and n-th Roots
  if (lessonId === 'integer-and-fractional-exponents') {
    const title = isBg
      ? 'Единна скала на степените: отрицателни, нулева и дробни показатели'
      : 'Unified exponent ladder: negative, zero, and fractional exponents';
    const caption = isBg
      ? String.raw`Законът $a^p \cdot a^q = a^{p+q}$ определя еднозначно $a^0 = 1$, $a^{-n} = 1/a^n$ и $a^{m/n} = \sqrt[n]{a^m}$.`
      : String.raw`The product law $a^p \cdot a^q = a^{p+q}$ uniquely determines $a^0 = 1$, $a^{-n} = 1/a^n$, and $a^{m/n} = \sqrt[n]{a^m}$.`;

    const svg = `
      <svg class="mm-proof-svg" viewBox="0 0 740 232" role="img" aria-label="${title}" xmlns="http://www.w3.org/2000/svg">
        <rect x="0" y="0" width="740" height="232" rx="10" fill="#ffffff" />
        <rect x="24" y="20" width="336" height="192" rx="12" fill="#f7f8fa" stroke="#e3e6ed" />
        <line x1="46" y1="126" x2="338" y2="126" stroke="#1c1e2a" stroke-width="2" />
        <polygon points="344,126 334,122 334,130" fill="#1c1e2a" />
        <circle cx="80" cy="126" r="5" fill="#2563eb" />
        <circle cx="144" cy="126" r="5" fill="#0d766e" />
        <circle cx="222" cy="126" r="5.5" fill="#e06d38" />
        <circle cx="300" cy="126" r="5" fill="#1c1e2a" />
        <text x="80" y="106" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#2563eb">8⁻²/³</text>
        <text x="80" y="152" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#2563eb">1/4</text>
        <text x="144" y="106" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#0d766e">8⁰</text>
        <text x="144" y="152" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#0d766e">1</text>
        <text x="222" y="106" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#c45624">8²/³</text>
        <text x="222" y="152" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#c45624">4</text>
        <text x="300" y="106" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#1c1e2a">8¹</text>
        <text x="300" y="152" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#1c1e2a">8</text>
        <text x="192" y="52" text-anchor="middle" font-family="Manrope, sans-serif" font-size="12.5" font-weight="800" fill="#171821">${isBg ? 'Всички степени на a = 8 са положителни' : 'All powers of a = 8 stay positive'}</text>
        <text x="192" y="192" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#626778">aᵖ · aᑫ = aᵖ⁺ᑫ   ∀ p, q ∈ ℚ</text>

        <rect x="380" y="20" width="336" height="192" rx="12" fill="#f7f8fa" stroke="#e3e6ed" />
        <rect x="400" y="36" width="296" height="36" rx="8" fill="#ffffff" stroke="#e3e6ed" />
        <text x="548" y="59" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="13" font-weight="700" fill="#1c1e2a">a⁰ = 1    (a ≠ 0)</text>
        <rect x="400" y="82" width="296" height="36" rx="8" fill="#eef4ff" stroke="#bfdbfe" />
        <text x="548" y="105" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="13" font-weight="700" fill="#2563eb">a⁻ⁿ = 1 / aⁿ</text>
        <rect x="400" y="128" width="296" height="68" rx="9" fill="#1c1e2a" />
        <text x="548" y="156" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="14" font-weight="700" fill="#86e3d3">aᵐ/ⁿ = (ⁿ√a)ᵐ = ⁿ√(aᵐ)</text>
        <text x="548" y="180" text-anchor="middle" font-family="Manrope, sans-serif" font-size="11.5" fill="#f3a683">${isBg ? 'Числител = степен, знаменател = корен' : 'Numerator = power, denominator = root'}</text>
      </svg>
    `;
    return { title, caption, svg };
  }

  // 3. Angle Bisector Theorem & Apollonius Median
  if (lessonId === 'angle-bisector-theorem-and-triangle-ratios') {
    const title = isBg
      ? 'Свойство на ъглополовящата AD/DB = CA/CB чрез успоредната права BE ∥ CD'
      : 'Angle Bisector Theorem AD/DB = CA/CB via auxiliary parallel line BE ∥ CD';
    const caption = isBg
      ? String.raw`Успоредната права $BE \parallel CD$ създава равнобедрения $\triangle CBE$ ($CE = CB$) и прилага теоремата на Талес в $\triangle ABE$.`
      : String.raw`The parallel line $BE \parallel CD$ creates isosceles $\triangle CBE$ ($CE = CB$) and triggers Thales’s theorem in $\triangle ABE$.`;

    const svg = `
      <svg class="mm-proof-svg" viewBox="0 0 740 232" role="img" aria-label="${title}" xmlns="http://www.w3.org/2000/svg">
        <rect x="0" y="0" width="740" height="232" rx="10" fill="#ffffff" />
        <!-- Triangle ABC with angle bisector CD and auxiliary E on extension of AC -->
        <polygon points="58,196 318,196 196,92" fill="#f7f8fa" stroke="#1c1e2a" stroke-width="2.1" stroke-linejoin="round" />
        <line x1="196" y1="92" x2="278" y2="22" stroke="#626778" stroke-width="1.8" stroke-dasharray="5 3" />
        <line x1="318" y1="196" x2="278" y2="22" stroke="#2563eb" stroke-width="2.2" stroke-dasharray="6 4" />
        <line x1="196" y1="92" x2="218" y2="196" stroke="#e06d38" stroke-width="2.8" />
        <circle cx="58" cy="196" r="4" fill="#1c1e2a" />
        <circle cx="318" cy="196" r="4" fill="#1c1e2a" />
        <circle cx="196" cy="92" r="4.5" fill="#e06d38" />
        <circle cx="218" cy="196" r="4.5" fill="#e06d38" />
        <circle cx="278" cy="22" r="4.5" fill="#2563eb" />
        <text x="44" y="202" text-anchor="end" font-family="Manrope, sans-serif" font-size="13" font-weight="800" fill="#171821">A</text>
        <text x="330" y="202" font-family="Manrope, sans-serif" font-size="13" font-weight="800" fill="#171821">B</text>
        <text x="182" y="88" text-anchor="end" font-family="Manrope, sans-serif" font-size="13" font-weight="800" fill="#c45624">C</text>
        <text x="218" y="216" text-anchor="middle" font-family="Manrope, sans-serif" font-size="13" font-weight="800" fill="#c45624">D</text>
        <text x="290" y="26" font-family="Manrope, sans-serif" font-size="13" font-weight="800" fill="#2563eb">E</text>
        <text x="118" y="138" font-family="IBM Plex Mono, monospace" font-size="12.5" font-weight="700" fill="#1c1e2a">b</text>
        <text x="256" y="152" font-family="IBM Plex Mono, monospace" font-size="12.5" font-weight="700" fill="#0d766e">a</text>
        <text x="234" y="54" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#2563eb">CE = a</text>
        <text x="140" y="214" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#c45624">m</text>
        <text x="272" y="214" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#0d766e">n</text>

        <rect x="380" y="22" width="336" height="188" rx="12" fill="#f7f8fa" stroke="#e3e6ed" />
        <rect x="398" y="36" width="300" height="36" rx="8" fill="#eef4ff" stroke="#bfdbfe" />
        <text x="548" y="59" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12.5" font-weight="700" fill="#2563eb">BE ∥ CD  ⇒  CE = CB = a</text>
        <rect x="398" y="82" width="300" height="36" rx="8" fill="#fef3ec" stroke="#f3c4ab" />
        <text x="548" y="105" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="13" font-weight="700" fill="#c45624">AD / DB = AC / CE = b / a</text>
        <rect x="398" y="128" width="300" height="68" rx="9" fill="#1c1e2a" />
        <text x="548" y="156" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="13" font-weight="700" fill="#86e3d3">l<tspan dy="3" font-size="9.5">c</tspan><tspan dy="-3">² = ab − mn</tspan></text>
        <text x="548" y="182" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12.5" font-weight="700" fill="#f3a683">m<tspan dy="3" font-size="9.5">c</tspan><tspan dy="-3"> = ½√(2a² + 2b² − c²)</tspan></text>
      </svg>
    `;
    return { title, caption, svg };
  }

  // 4. Prisms, Pyramids, Cylinders, Cones & Spheres: Nets & Surface Area
  if (lessonId === 'prisms-pyramids-and-solids-of-revolution') {
    const title = isBg
      ? 'Разгъвка на прав кръгов конус в кръгов сектор с лице πrl'
      : 'Unrolling a right circular cone into a circular sector of area πrl';
    const caption = isBg
      ? String.raw`Разрязан по образуващата $l = \sqrt{r^2 + h^2}$, конусът се разгъва в сектор с дъга $2\pi r$ и лице $S_{\text{ок}} = \pi r l$.`
      : String.raw`Cut along slant edge $l = \sqrt{r^2 + h^2}$, the cone unfolds into a sector of arc length $2\pi r$ and area $S_{\text{lat}} = \pi r l$.`;

    const svg = `
      <svg class="mm-proof-svg" viewBox="0 0 740 232" role="img" aria-label="${title}" xmlns="http://www.w3.org/2000/svg">
        <rect x="0" y="0" width="740" height="232" rx="10" fill="#ffffff" />
        <!-- Left: 3D Cone -->
        <rect x="24" y="20" width="168" height="192" rx="12" fill="#f7f8fa" stroke="#e3e6ed" />
        <polygon points="108,42 54,174 162,174" fill="#fef3ec" stroke="#1c1e2a" stroke-width="2" />
        <ellipse cx="108" cy="174" rx="54" ry="13" fill="#eef4ff" stroke="#1c1e2a" stroke-width="1.8" />
        <line x1="108" y1="42" x2="108" y2="174" stroke="#2563eb" stroke-width="1.8" stroke-dasharray="4 3" />
        <line x1="108" y1="174" x2="162" y2="174" stroke="#0d766e" stroke-width="2" />
        <text x="98" y="118" text-anchor="end" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#2563eb">h</text>
        <text x="135" y="168" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#0d766e">r</text>
        <text x="148" y="106" font-family="IBM Plex Mono, monospace" font-size="12.5" font-weight="700" fill="#c45624">l</text>

        <!-- Middle: Unrolled Sector -->
        <rect x="206" y="20" width="194" height="192" rx="12" fill="#f7f8fa" stroke="#e3e6ed" />
        <path d="M 303 44 L 228 148 A 128 128 0 0 0 378 148 Z" fill="#fef3ec" stroke="#e06d38" stroke-width="2.2" />
        <circle cx="303" cy="186" r="18" fill="#eef4ff" stroke="#2563eb" stroke-width="1.6" />
        <text x="256" y="96" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#c45624">l</text>
        <text x="303" y="156" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#1c1e2a">2πr</text>
        <text x="303" y="190" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10.5" font-weight="700" fill="#2563eb">πr²</text>

        <!-- Right: Summary formulas -->
        <rect x="414" y="20" width="302" height="192" rx="12" fill="#f7f8fa" stroke="#e3e6ed" />
        <rect x="430" y="34" width="270" height="36" rx="8" fill="#ffffff" stroke="#e3e6ed" />
        <text x="565" y="57" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12.5" font-weight="700" fill="#1c1e2a">l = √(r² + h²)</text>
        <rect x="430" y="80" width="270" height="36" rx="8" fill="#fef3ec" stroke="#f3c4ab" />
        <text x="565" y="103" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="13" font-weight="700" fill="#c45624">S = (2πr / 2πl) · πl² = πrl</text>
        <rect x="430" y="126" width="270" height="72" rx="9" fill="#1c1e2a" />
        <text x="565" y="154" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="13" font-weight="700" fill="#86e3d3">S₁ = πr(r + l)</text>
        <text x="565" y="182" text-anchor="middle" font-family="Manrope, sans-serif" font-size="11.5" fill="#f3a683">${isBg ? 'Цилиндър: 2πrh · Сфера: 4πR²' : 'Cylinder: 2πrh · Sphere: 4πR²'}</text>
      </svg>
    `;
    return { title, caption, svg };
  }

  // 5. Parametric Linear & Quadratic Equations
  if (lessonId === 'parametric-linear-and-quadratic-equations') {
    const title = isBg
      ? 'Изследване по параметъра m: критични точки m = 0 и D(m) = 0'
      : 'Parameter case analysis along m: critical values m = 0 and D(m) = 0';
    const caption = isBg
      ? String.raw`За $m x^2 - 4x + 1 = 0$ оста на параметъра $m$ се разделя от $m = 0$ (линейно уравнение!) и $m = 4$ ($D = 0$).`
      : String.raw`For $m x^2 - 4x + 1 = 0$, the parameter axis $m$ splits at $m = 0$ (linear collapse!) and $m = 4$ ($D = 0$).`;

    const svg = `
      <svg class="mm-proof-svg" viewBox="0 0 740 232" role="img" aria-label="${title}" xmlns="http://www.w3.org/2000/svg">
        <rect x="0" y="0" width="740" height="232" rx="10" fill="#ffffff" />
        <rect x="24" y="20" width="692" height="192" rx="12" fill="#f7f8fa" stroke="#e3e6ed" />
        <text x="370" y="48" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="14" font-weight="700" fill="#1c1e2a">m·x² − 4x + 1 = 0     ⇒     D(m) = 16 − 4m</text>

        <!-- Parameter axis m -->
        <line x1="60" y1="118" x2="676" y2="118" stroke="#1c1e2a" stroke-width="2.2" />
        <polygon points="684,118 672,113 672,123" fill="#1c1e2a" />
        <text x="694" y="122" font-family="IBM Plex Mono, monospace" font-size="13" font-weight="700" fill="#1c1e2a">m</text>

        <!-- Interval bands -->
        <rect x="74" y="76" width="166" height="28" rx="6" fill="#e8f6f4" stroke="#0d766e" />
        <text x="157" y="95" text-anchor="middle" font-family="Manrope, sans-serif" font-size="11.5" font-weight="700" fill="#0d766e">${isBg ? 'm < 0: 2 корена (+ и −)' : 'm < 0: 2 roots (+ and −)'}</text>

        <rect x="278" y="76" width="176" height="28" rx="6" fill="#eef4ff" stroke="#2563eb" />
        <text x="366" y="95" text-anchor="middle" font-family="Manrope, sans-serif" font-size="11.5" font-weight="700" fill="#2563eb">${isBg ? '0 < m < 4: 2 полож.' : '0 < m < 4: 2 positive'}</text>

        <rect x="492" y="76" width="166" height="28" rx="6" fill="#f1f5f9" stroke="#94a3b8" />
        <text x="575" y="95" text-anchor="middle" font-family="Manrope, sans-serif" font-size="11.5" font-weight="700" fill="#475569">${isBg ? 'm > 4: D < 0 (∅)' : 'm > 4: D < 0 (∅)'}</text>

        <!-- Critical dots m=0 and m=4 -->
        <circle cx="258" cy="118" r="6.5" fill="#e06d38" stroke="#ffffff" stroke-width="1.8" />
        <text x="258" y="144" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="13" font-weight="700" fill="#c45624">m = 0</text>
        <rect x="170" y="156" width="176" height="38" rx="8" fill="#1c1e2a" />
        <text x="258" y="180" text-anchor="middle" font-family="Manrope, sans-serif" font-size="11.5" font-weight="700" fill="#f3a683">${isBg ? 'Линейно! x = 1/4' : 'Linear! x = 1/4'}</text>

        <circle cx="474" cy="118" r="6.5" fill="#e06d38" stroke="#ffffff" stroke-width="1.8" />
        <text x="474" y="144" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="13" font-weight="700" fill="#c45624">m = 4</text>
        <rect x="386" y="156" width="176" height="38" rx="8" fill="#1c1e2a" />
        <text x="474" y="180" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#86e3d3">D = 0 ⇒ x = 1/2</text>
      </svg>
    `;
    return { title, caption, svg };
  }

  // 6. Descriptive Statistics — Balance Point & Outlier Sensitivity
  if (lessonId === 'descriptive-statistics-charts-and-averages') {
    const title = isBg
      ? 'Средното като точка на равновесие Σ(xᵢ − x̄) = 0 и устойчивост на медианата'
      : 'The mean as balance point Σ(xᵢ − x̄) = 0 vs. median resistance to outliers';
    const caption = isBg
      ? String.raw`Отклоненията над $\bar{x}$ точно уравновесяват отклоненията под $\bar{x}$, докато медианата $\text{Me}$ зависи само от подредбата.`
      : String.raw`Deviations above $\bar{x}$ exactly balance deviations below $\bar{x}$, whereas median $\text{Me}$ depends only on rank order.`;

    const svg = `
      <svg class="mm-proof-svg" viewBox="0 0 740 232" role="img" aria-label="${title}" xmlns="http://www.w3.org/2000/svg">
        <rect x="0" y="0" width="740" height="232" rx="10" fill="#ffffff" />
        <rect x="24" y="20" width="356" height="192" rx="12" fill="#f7f8fa" stroke="#e3e6ed" />
        <text x="202" y="46" text-anchor="middle" font-family="Manrope, sans-serif" font-size="12.5" font-weight="800" fill="#171821">${isBg ? 'Лостът на средното аритметично' : 'Balance beam of the mean'}</text>
        <!-- Beam -->
        <line x1="54" y1="130" x2="350" y2="130" stroke="#1c1e2a" stroke-width="3.5" stroke-linecap="round" />
        <!-- Fulcrum at x=202 -->
        <polygon points="202,132 184,166 220,166" fill="#e06d38" />
        <text x="202" y="186" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="13" font-weight="700" fill="#c45624">x̄ = 5</text>
        <!-- Weights: 2, 4, 4, 6, 9 -->
        <rect x="74" y="102" width="24" height="26" rx="4" fill="#2563eb" />
        <text x="86" y="96" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="#2563eb">−3</text>
        <rect x="148" y="102" width="24" height="26" rx="4" fill="#2563eb" />
        <rect x="148" y="74" width="24" height="26" rx="4" fill="#2563eb" fill-opacity="0.7" />
        <text x="160" y="68" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="#2563eb">−1, −1</text>
        <rect x="228" y="102" width="24" height="26" rx="4" fill="#0d766e" />
        <text x="240" y="96" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="#0d766e">+1</text>
        <rect x="310" y="102" width="24" height="26" rx="4" fill="#0d766e" />
        <text x="322" y="96" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="#0d766e">+4</text>
        <text x="202" y="204" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#626778">(−3) + (−1) + (−1) + 1 + 4 = 0</text>

        <rect x="398" y="20" width="318" height="192" rx="12" fill="#f7f8fa" stroke="#e3e6ed" />
        <rect x="416" y="34" width="282" height="36" rx="8" fill="#ffffff" stroke="#e3e6ed" />
        <text x="557" y="57" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12.5" font-weight="700" fill="#1c1e2a">Σ(xᵢ − x̄) = Σxᵢ − n·x̄ = 0</text>
        <rect x="416" y="80" width="282" height="36" rx="8" fill="#fef3ec" stroke="#f3c4ab" />
        <text x="557" y="103" text-anchor="middle" font-family="Manrope, sans-serif" font-size="11.5" font-weight="700" fill="#c45624">${isBg ? 'При +Δ за xₙ: x̄ расте с +Δ/n' : 'Shift xₙ by +Δ: x̄ rises by +Δ/n'}</text>
        <rect x="416" y="126" width="282" height="72" rx="9" fill="#1c1e2a" />
        <text x="557" y="154" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="13" font-weight="700" fill="#86e3d3">Me = 4,  Mo = 4,  R = 7</text>
        <text x="557" y="182" text-anchor="middle" font-family="Manrope, sans-serif" font-size="11.5" fill="#f3a683">${isBg ? 'Медианата е устойчива на екстреми!' : 'Median resists extreme outliers!'}</text>
      </svg>
    `;
    return { title, caption, svg };
  }

  return null;
}
