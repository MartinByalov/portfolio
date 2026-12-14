// Proof diagrams for Foundational School Math Batch 10 (6 lessons: 151–156):
// 1. integer-operations-and-sign-rules
// 2. fraction-operations-and-word-problems
// 3. trapezoids-and-special-quadrilaterals
// 4. metric-relations-in-circle-and-power-of-a-point
// 5. unit-circle-radians-and-reduction-formulas
// 6. biquadratic-and-substitution-equations

export function renderCompleteness10ProofDiagram(lessonId, lang) {
  const isBg = lang !== 'en';

  // 1. INTEGER OPERATIONS & SIGN RULES — Why (-a)(-b) = +ab via distributivity
  if (lessonId === 'integer-operations-and-sign-rules') {
    const title = isBg
      ? 'Доказателство на (−a)·(−b) = +ab чрез дистрибутивния закон'
      : 'Proof of (−a)·(−b) = +ab via the distributive law';
    const caption = isBg
      ? String.raw`От $b + (-b) = 0$ дистрибутивният закон дава $-ab + (-a)(-b) = 0$, откъдето единствената възможна стойност е $(-a)(-b) = +ab$.`
      : String.raw`From $b + (-b) = 0$, distributivity yields $-ab + (-a)(-b) = 0$, forcing $(-a)(-b) = +ab$.`;
    const svg = `
      <svg class="mm-proof-svg" viewBox="0 0 740 228" role="img" aria-label="${title}" xmlns="http://www.w3.org/2000/svg">
        <rect x="0" y="0" width="740" height="228" rx="10" fill="#ffffff" />
        <rect x="24" y="22" width="326" height="184" rx="12" fill="#f7f8fa" stroke="#e3e6ed" />
        <!-- Number line showing -ab and +ab balancing at 0 -->
        <line x1="48" y1="126" x2="326" y2="126" stroke="#1c1e2a" stroke-width="2" />
        <polygon points="332,126 322,122 322,130" fill="#1c1e2a" />
        <line x1="187" y1="116" x2="187" y2="136" stroke="#1c1e2a" stroke-width="2.2" />
        <text x="187" y="154" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12.5" font-weight="700" fill="#171821">0</text>
        <circle cx="89" cy="126" r="5.5" fill="#2563eb" />
        <circle cx="285" cy="126" r="5.5" fill="#e06d38" />
        <text x="89" y="154" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#2563eb">−a·b</text>
        <text x="285" y="154" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#c45624">+a·b</text>
        <path d="M 89 116 Q 138 66 187 116" fill="none" stroke="#2563eb" stroke-width="2" stroke-dasharray="4 3" />
        <path d="M 187 116 Q 236 66 285 116" fill="none" stroke="#e06d38" stroke-width="2.4" />
        <text x="187" y="62" text-anchor="middle" font-family="Manrope, sans-serif" font-size="12" font-weight="700" fill="#171821">${isBg ? 'Взаимно унищожаване до 0' : 'Exact cancellation to 0'}</text>
        <text x="187" y="188" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#0d766e">(−a)(−b) = −(−ab) = +ab</text>

        <rect x="374" y="22" width="342" height="184" rx="12" fill="#f7f8fa" stroke="#e3e6ed" />
        <rect x="392" y="34" width="306" height="34" rx="8" fill="#ffffff" stroke="#e3e6ed" />
        <text x="545" y="56" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12.5" font-weight="700" fill="#171821">(−a) · (b + (−b)) = (−a) · 0 = 0</text>
        <rect x="392" y="78" width="306" height="34" rx="8" fill="#ffffff" stroke="#e3e6ed" />
        <text x="545" y="100" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12.5" font-weight="700" fill="#2563eb">−a·b + (−a)·(−b) = 0</text>
        <rect x="392" y="122" width="306" height="68" rx="9" fill="#1c1e2a" />
        <text x="545" y="150" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="14" font-weight="700" fill="#f3a683">(−a) · (−b) = +a · b</text>
        <text x="545" y="176" text-anchor="middle" font-family="Manrope, sans-serif" font-size="11.5" font-weight="600" fill="#cfd3df">${isBg ? 'Четен брой минуси → +, нечетен → −' : 'Even minus count → +, odd → −'}</text>
      </svg>
    `;
    return { title, caption, svg };
  }

  // 2. FRACTION OPERATIONS — Reciprocal division via compound fraction
  if (lessonId === 'fraction-operations-and-word-problems') {
    const title = isBg
      ? 'Доказателство на делението на дроби чрез реципрочна дроб'
      : 'Proof of fraction division via multiplying by the reciprocal';
    const caption = isBg
      ? String.raw`Умножаването на числителя и знаменателя на съставната дроб по $\frac{d}{c}$ превръща знаменателя в $1$ и дава $\frac{a}{b} \cdot \frac{d}{c}$.`
      : String.raw`Scaling top and bottom of the compound fraction by $\frac{d}{c}$ turns the bottom into $1$, leaving $\frac{a}{b} \cdot \frac{d}{c}$.`;
    const svg = `
      <svg class="mm-proof-svg" viewBox="0 0 740 228" role="img" aria-label="${title}" xmlns="http://www.w3.org/2000/svg">
        <rect x="0" y="0" width="740" height="228" rx="10" fill="#ffffff" />
        <rect x="24" y="22" width="330" height="184" rx="12" fill="#f7f8fa" stroke="#e3e6ed" />
        <!-- Compound fraction visual -->
        <text x="86" y="88" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="16" font-weight="700" fill="#1c1e2a">a / b</text>
        <line x1="50" y1="108" x2="122" y2="108" stroke="#1c1e2a" stroke-width="2.4" />
        <text x="86" y="138" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="16" font-weight="700" fill="#2563eb">c / d</text>

        <text x="148" y="114" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="18" font-weight="700" fill="#626778">=</text>

        <rect x="172" y="60" width="160" height="36" rx="8" fill="#fef3ec" stroke="#e06d38" />
        <text x="252" y="83" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="14" font-weight="700" fill="#c45624">(a / b) · (d / c)</text>
        <line x1="170" y1="108" x2="334" y2="108" stroke="#1c1e2a" stroke-width="2.4" />
        <rect x="172" y="120" width="160" height="36" rx="8" fill="#e8f6f4" stroke="#0d766e" />
        <text x="252" y="143" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="13.5" font-weight="700" fill="#0d766e">(c / d) · (d / c) = 1</text>
        <text x="189" y="186" text-anchor="middle" font-family="Manrope, sans-serif" font-size="11.5" font-weight="700" fill="#626778">${isBg ? 'Реципрочни дроби: произведението им е 1' : 'Reciprocals multiply cleanly to 1'}</text>

        <rect x="378" y="22" width="338" height="184" rx="12" fill="#f7f8fa" stroke="#e3e6ed" />
        <rect x="396" y="34" width="302" height="34" rx="8" fill="#ffffff" stroke="#e3e6ed" />
        <text x="547" y="56" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12.5" font-weight="700" fill="#171821">a/b + c/d = (ad + bc) / bd</text>
        <rect x="396" y="78" width="302" height="34" rx="8" fill="#ffffff" stroke="#e3e6ed" />
        <text x="547" y="100" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12.5" font-weight="700" fill="#0d766e">(a/b) · (c/d) = (a · c) / (b · d)</text>
        <rect x="396" y="122" width="302" height="68" rx="9" fill="#1c1e2a" />
        <text x="547" y="150" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="14" font-weight="700" fill="#f3a683">(a/b) : (c/d) = (a/b) · (d/c)</text>
        <text x="547" y="176" text-anchor="middle" font-family="Manrope, sans-serif" font-size="11.5" font-weight="600" fill="#cfd3df">${isBg ? 'Съкращавай на кръст преди умножение!' : 'Cross-cancel common factors first!'}</text>
      </svg>
    `;
    return { title, caption, svg };
  }

  // 3. TRAPEZOIDS & SPECIAL QUADRILATERALS — Doubling trapezoid to parallelogram
  if (lessonId === 'trapezoids-and-special-quadrilaterals') {
    const title = isBg
      ? 'Доказателство на лицето на трапец S = (a + b) · h / 2 чрез дублиране'
      : 'Proof of trapezoid area S = (a + b) · h / 2 by doubling';
    const caption = isBg
      ? String.raw`Два еднакви трапеца, долепени обърнати на $180^\circ$, образуват успоредник с основа $a + b$ и височина $h$, следователно $S = \frac{a + b}{2} \cdot h$.`
      : String.raw`Two congruent trapezoids joined with one rotated $180^\circ$ form a parallelogram of base $a + b$ and height $h$, giving $S = \frac{a + b}{2} \cdot h$.`;
    const svg = `
      <svg class="mm-proof-svg" viewBox="0 0 740 228" role="img" aria-label="${title}" xmlns="http://www.w3.org/2000/svg">
        <rect x="0" y="0" width="740" height="228" rx="10" fill="#ffffff" />
        <polygon points="44,174 224,174 184,64 84,64" fill="#fef3ec" stroke="#e06d38" stroke-width="2.2" />
        <polygon points="224,174 324,174 364,64 184,64" fill="#eef4ff" stroke="#2563eb" stroke-width="2.2" stroke-dasharray="5 3" />
        <line x1="84" y1="64" x2="84" y2="174" stroke="#0d766e" stroke-width="2" stroke-dasharray="4 3" />
        <text x="134" y="194" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12.5" font-weight="700" fill="#c45624">a</text>
        <text x="274" y="194" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12.5" font-weight="700" fill="#2563eb">b</text>
        <text x="134" y="54" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12.5" font-weight="700" fill="#c45624">b</text>
        <text x="274" y="54" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12.5" font-weight="700" fill="#2563eb">a</text>
        <text x="72" y="124" text-anchor="end" font-family="IBM Plex Mono, monospace" font-size="12.5" font-weight="700" fill="#0d766e">h</text>
        <text x="134" y="124" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="13" font-weight="700" fill="#c45624">S</text>
        <text x="274" y="124" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="13" font-weight="700" fill="#2563eb">S</text>

        <rect x="404" y="22" width="312" height="184" rx="12" fill="#f7f8fa" stroke="#e3e6ed" />
        <rect x="422" y="34" width="276" height="36" rx="8" fill="#ffffff" stroke="#e3e6ed" />
        <text x="560" y="57" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12.5" font-weight="700" fill="#171821">2 · S = (a + b) · h</text>
        <rect x="422" y="80" width="276" height="36" rx="8" fill="#fef3ec" stroke="#e06d38" />
        <text x="560" y="103" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="13.5" font-weight="700" fill="#c45624">S = ((a + b) / 2) · h</text>
        <rect x="422" y="126" width="276" height="64" rx="9" fill="#1c1e2a" />
        <text x="560" y="153" text-anchor="middle" font-family="Manrope, sans-serif" font-size="12.5" font-weight="700" fill="#86e3d3">${isBg ? 'Ромб: S = d₁ · d₂ / 2' : 'Rhombus: S = d₁ · d₂ / 2'}</text>
        <text x="560" y="177" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="600" fill="#cfd3df">AH = (a − b) / 2</text>
      </svg>
    `;
    return { title, caption, svg };
  }

  // 4. METRIC RELATIONS IN CIRCLE & POWER OF A POINT — PT² = PA · PB
  if (lessonId === 'metric-relations-in-circle-and-power-of-a-point') {
    const title = isBg
      ? 'Доказателство на PT² = PA · PB чрез подобието △PTA ~ △PBT'
      : 'Proof of PT² = PA · PB via similarity △PTA ~ △PBT';
    const caption = isBg
      ? String.raw`Общият ъгъл при $P$ и равенството $\angle PTA = \angle PBT = \frac{1}{2}\widehat{AT}$ дават $\triangle PTA \sim \triangle PBT \implies PT^2 = PA \cdot PB$.`
      : String.raw`Shared $\angle P$ and equal arc angles $\angle PTA = \angle PBT = \frac{1}{2}\widehat{AT}$ give $\triangle PTA \sim \triangle PBT \implies PT^2 = PA \cdot PB$.`;
    // Circle center (258, 114), R=74. P(74, 152) -> tangent T~(224, 48), secant A(186, 132), B(330, 100)
    const svg = `
      <svg class="mm-proof-svg" viewBox="0 0 740 228" role="img" aria-label="${title}" xmlns="http://www.w3.org/2000/svg">
        <rect x="0" y="0" width="740" height="228" rx="10" fill="#ffffff" />
        <circle cx="264" cy="114" r="76" fill="#f7f8fa" stroke="#1c1e2a" stroke-width="2.1" />
        <!-- Tangent P(68,156) to T(225,49) -->
        <line x1="68" y1="156" x2="225" y2="49" stroke="#e06d38" stroke-width="2.6" />
        <!-- Secant P(68,156) through A(189,128) to B(338,94) -->
        <line x1="68" y1="156" x2="338" y2="94" stroke="#2563eb" stroke-width="2.4" />
        <!-- Auxiliary chords TA and TB -->
        <line x1="225" y1="49" x2="189" y2="128" stroke="#0d766e" stroke-width="1.8" stroke-dasharray="4 3" />
        <line x1="225" y1="49" x2="338" y2="94" stroke="#0d766e" stroke-width="1.8" stroke-dasharray="4 3" />
        <circle cx="68" cy="156" r="4.5" fill="#1c1e2a" />
        <circle cx="225" cy="49" r="4.5" fill="#e06d38" />
        <circle cx="189" cy="128" r="4.5" fill="#2563eb" />
        <circle cx="338" cy="94" r="4.5" fill="#2563eb" />
        <text x="56" y="164" text-anchor="end" font-family="Manrope, sans-serif" font-size="13" font-weight="800" fill="#171821">P</text>
        <text x="225" y="36" text-anchor="middle" font-family="Manrope, sans-serif" font-size="13" font-weight="800" fill="#c45624">T</text>
        <text x="184" y="148" text-anchor="middle" font-family="Manrope, sans-serif" font-size="12.5" font-weight="800" fill="#2563eb">A</text>
        <text x="352" y="96" font-family="Manrope, sans-serif" font-size="12.5" font-weight="800" fill="#2563eb">B</text>

        <rect x="394" y="22" width="322" height="184" rx="12" fill="#f7f8fa" stroke="#e3e6ed" />
        <rect x="412" y="34" width="286" height="34" rx="8" fill="#ffffff" stroke="#e3e6ed" />
        <text x="555" y="56" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#0d766e">∠PTA = ∠PBT = ½ arc(AT)</text>
        <rect x="412" y="78" width="286" height="34" rx="8" fill="#fef3ec" stroke="#e06d38" />
        <text x="555" y="100" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12.5" font-weight="700" fill="#c45624">△PTA ~ △PBT  ⇒  PT/PB = PA/PT</text>
        <rect x="412" y="122" width="286" height="68" rx="9" fill="#1c1e2a" />
        <text x="555" y="150" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="14" font-weight="700" fill="#ffffff">PT² = PA · PB = d² − R²</text>
        <text x="555" y="176" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="600" fill="#86e3d3">PA · PB = PC · PD = |d² − R²|</text>
      </svg>
    `;
    return { title, caption, svg };
  }

  // 5. UNIT CIRCLE, RADIANS & REDUCTION FORMULAS
  if (lessonId === 'unit-circle-radians-and-reduction-formulas') {
    const title = isBg
      ? 'Симетрии на единичната окръжност за 180° − α и 90° − α'
      : 'Unit-circle symmetries for 180° − α and 90° − α';
    const caption = isBg
      ? String.raw`Отражението на $P(\cos\alpha, \sin\alpha)$ спрямо $Oy$ дава $Q(-\cos\alpha, \sin\alpha)$ при $180^\circ - \alpha$, а спрямо $y = x$ разменя координатите при $90^\circ - \alpha$.`
      : String.raw`Reflecting $P(\cos\alpha, \sin\alpha)$ across $Oy$ gives $Q(-\cos\alpha, \sin\alpha)$ at $180^\circ - \alpha$, while reflecting across $y = x$ swaps them at $90^\circ - \alpha$.`;
    // Center (196, 118), R=78. P at 32 deg -> (196+66, 118-41)=(262, 77), Q at 148 deg -> (130, 77)
    const svg = `
      <svg class="mm-proof-svg" viewBox="0 0 740 228" role="img" aria-label="${title}" xmlns="http://www.w3.org/2000/svg">
        <rect x="0" y="0" width="740" height="228" rx="10" fill="#ffffff" />
        <line x1="94" y1="118" x2="298" y2="118" stroke="#9aa0b2" stroke-width="1.4" />
        <line x1="196" y1="22" x2="196" y2="210" stroke="#9aa0b2" stroke-width="1.4" />
        <circle cx="196" cy="118" r="78" fill="none" stroke="#1c1e2a" stroke-width="2" />
        <line x1="130" y1="77" x2="262" y2="77" stroke="#0d766e" stroke-width="1.8" stroke-dasharray="4 3" />
        <line x1="196" y1="118" x2="262" y2="77" stroke="#e06d38" stroke-width="2.4" />
        <line x1="196" y1="118" x2="130" y2="77" stroke="#2563eb" stroke-width="2.4" />
        <circle cx="262" cy="77" r="5" fill="#e06d38" />
        <circle cx="130" cy="77" r="5" fill="#2563eb" />
        <text x="272" y="72" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#c45624">P(cos α, sin α)</text>
        <text x="122" y="72" text-anchor="end" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#2563eb">Q(−cos α, sin α)</text>

        <rect x="394" y="22" width="322" height="184" rx="12" fill="#f7f8fa" stroke="#e3e6ed" />
        <rect x="412" y="34" width="286" height="36" rx="8" fill="#fef3ec" stroke="#e06d38" />
        <text x="555" y="57" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#c45624">sin(180°−α) = sin α, cos = −cos α</text>
        <rect x="412" y="80" width="286" height="36" rx="8" fill="#eef4ff" stroke="#2563eb" />
        <text x="555" y="103" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#2563eb">sin(90°−α) = cos α, cos = sin α</text>
        <rect x="412" y="126" width="286" height="64" rx="9" fill="#1c1e2a" />
        <text x="555" y="153" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="13.5" font-weight="700" fill="#ffffff">180° = π rad,  x² + y² = 1</text>
        <text x="555" y="177" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="600" fill="#86e3d3">QI(+,+) QII(−,+) QIII(−,−) QIV(+,−)</text>
      </svg>
    `;
    return { title, caption, svg };
  }

  // 6. BIQUADRATIC & SUBSTITUTION EQUATIONS — t = x² >= 0 and 4 symmetric roots
  if (lessonId === 'biquadratic-and-substitution-equations') {
    const title = isBg
      ? 'Свеждане на биквадратно уравнение чрез t = x² ≥ 0 до 4 симетрични корена'
      : 'Reducing a biquadratic equation via t = x² ≥ 0 to 4 symmetric roots';
    const caption = isBg
      ? String.raw`Полагането $t = x^2 \ge 0$ дава квадратно уравнение $at^2 + bt + c = 0$: двата положителни корена $t_1, t_2 > 0$ пораждат четирите корена $\pm\sqrt{t_1}, \pm\sqrt{t_2}$.`
      : String.raw`Setting $t = x^2 \ge 0$ yields $at^2 + bt + c = 0$: two positive roots $t_1, t_2 > 0$ unfold into four symmetric roots $\pm\sqrt{t_1}, \pm\sqrt{t_2}$.`;
    // W-shaped quartic x^4 - 13x^2 + 36 with roots at -3, -2, 2, 3
    const pts = [];
    for (let i = 0; i <= 68; i++) {
      const x = -3.35 + (i / 68) * 6.7;
      const y = (x * x - 4) * (x * x - 9);
      const sx = 194 + x * 42;
      const sy = 128 - y * 2.1;
      if (sy >= 24 && sy <= 198) pts.push(`${sx.toFixed(1)},${sy.toFixed(1)}`);
    }
    const svg = `
      <svg class="mm-proof-svg" viewBox="0 0 740 228" role="img" aria-label="${title}" xmlns="http://www.w3.org/2000/svg">
        <rect x="0" y="0" width="740" height="228" rx="10" fill="#ffffff" />
        <rect x="24" y="22" width="340" height="184" rx="12" fill="#f7f8fa" stroke="#e3e6ed" />
        <line x1="42" y1="128" x2="346" y2="128" stroke="#626778" stroke-width="1.4" />
        <line x1="194" y1="32" x2="194" y2="196" stroke="#9aa0b2" stroke-width="1.3" stroke-dasharray="4 3" />
        <polyline points="${pts.join(' ')}" fill="none" stroke="#1c1e2a" stroke-width="2.4" />
        ${[-3, -2, 2, 3]
          .map(
            (r) =>
              `<circle cx="${(194 + r * 42).toFixed(1)}" cy="128" r="5" fill="#e06d38" />
               <text x="${(194 + r * 42).toFixed(1)}" y="148" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#c45624">${r}</text>`
          )
          .join('')}

        <rect x="386" y="22" width="330" height="184" rx="12" fill="#f7f8fa" stroke="#e3e6ed" />
        <rect x="404" y="34" width="294" height="34" rx="8" fill="#ffffff" stroke="#e3e6ed" />
        <text x="551" y="56" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12.5" font-weight="700" fill="#171821">t = x² ≥ 0  ⇒  at² + bt + c = 0</text>
        <rect x="404" y="78" width="294" height="34" rx="8" fill="#fef3ec" stroke="#e06d38" />
        <text x="551" y="100" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#c45624">D &gt; 0,  −b/a &gt; 0,  c/a &gt; 0</text>
        <rect x="404" y="122" width="294" height="68" rx="9" fill="#1c1e2a" />
        <text x="551" y="150" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="13.5" font-weight="700" fill="#ffffff">x = ±√t₁,   x = ±√t₂</text>
        <text x="551" y="176" text-anchor="middle" font-family="Manrope, sans-serif" font-size="11.5" font-weight="600" fill="#86e3d3">${isBg ? 'Отхвърляй отрицателните t < 0!' : 'Reject any negative root t < 0!'}</text>
      </svg>
    `;
    return { title, caption, svg };
  }

  return null;
}
