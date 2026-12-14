// Bespoke bilingual SVG proof diagrams for Foundational Math Batch 7 (lessons 133–138)

export function renderCompleteness7ProofDiagram(lessonId, lang) {
  const isBg = lang !== 'en';

  // 1. Units and Metric Conversions: k -> k^2 -> k^3 geometric scaling proof
  if (lessonId === 'units-and-metric-conversions') {
    const title = isBg
      ? 'Геометрично доказателство за мащабирането k → k² → k³ при мерните единици'
      : 'Geometric proof of k → k² → k³ scaling for derived metric units';
    const caption = isBg
      ? String.raw`Ако $1\,U = k\,u$, то квадратът със страна $1\,U$ се дели на $k \times k = k^2$ малки квадрата, а кубът — на $k \times k \times k = k^3$ кубчета.`
      : String.raw`If $1\,U = k\,u$, then a $1\,U$ square partitions into $k \times k = k^2$ small squares, and a $1\,U$ cube partitions into $k^3$ small cubes.`;

    const svg = `
      <svg class="mm-proof-svg" viewBox="0 0 740 236" role="img" aria-label="${title}" xmlns="http://www.w3.org/2000/svg">
        <rect width="740" height="236" rx="10" fill="#ffffff" />

        <!-- Panel 1: 1D length k -->
        <rect x="20" y="18" width="214" height="200" rx="11" fill="#f7f8fa" stroke="#e3e6ed" />
        <text x="127" y="42" text-anchor="middle" font-family="Manrope, sans-serif" font-size="12" font-weight="800" fill="#1c1e2a">1D: ${isBg ? 'Дължина' : 'Length'}</text>
        <line x1="48" y1="112" x2="206" y2="112" stroke="#1c1e2a" stroke-width="3" />
        <line x1="48" y1="102" x2="48" y2="122" stroke="#1c1e2a" stroke-width="2" />
        <line x1="87.5" y1="105" x2="87.5" y2="119" stroke="#e06d38" stroke-width="1.8" />
        <line x1="127" y1="105" x2="127" y2="119" stroke="#e06d38" stroke-width="1.8" />
        <line x1="166.5" y1="105" x2="166.5" y2="119" stroke="#e06d38" stroke-width="1.8" />
        <line x1="206" y1="102" x2="206" y2="122" stroke="#1c1e2a" stroke-width="2" />
        <text x="127" y="92" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#c45624">1 U = k · u</text>
        <text x="127" y="146" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#626778">1 m = 10 dm</text>
        <rect x="44" y="168" width="166" height="32" rx="7" fill="#fef3ec" stroke="#e06d38" />
        <text x="127" y="189" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12.5" font-weight="800" fill="#c45624">× k¹ = × 10</text>

        <!-- Panel 2: 2D area k^2 -->
        <rect x="262" y="18" width="216" height="200" rx="11" fill="#f7f8fa" stroke="#e3e6ed" />
        <text x="370" y="42" text-anchor="middle" font-family="Manrope, sans-serif" font-size="12" font-weight="800" fill="#1c1e2a">2D: ${isBg ? 'Лице' : 'Area'}</text>
        <rect x="322" y="58" width="96" height="96" fill="#eef7f5" stroke="#2d7a6e" stroke-width="2" />
        <line x1="346" y1="58" x2="346" y2="154" stroke="#2d7a6e" stroke-width="1.1" />
        <line x1="370" y1="58" x2="370" y2="154" stroke="#2d7a6e" stroke-width="1.1" />
        <line x1="394" y1="58" x2="394" y2="154" stroke="#2d7a6e" stroke-width="1.1" />
        <line x1="322" y1="82" x2="418" y2="82" stroke="#2d7a6e" stroke-width="1.1" />
        <line x1="322" y1="106" x2="418" y2="106" stroke="#2d7a6e" stroke-width="1.1" />
        <line x1="322" y1="130" x2="418" y2="130" stroke="#2d7a6e" stroke-width="1.1" />
        <rect x="322" y="58" width="24" height="24" fill="#e06d38" opacity="0.85" />
        <text x="309" y="110" text-anchor="end" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="#2d7a6e">k</text>
        <text x="370" y="164" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10.5" font-weight="700" fill="#2d7a6e">k × k = k²</text>
        <rect x="284" y="170" width="172" height="32" rx="7" fill="#eef7f5" stroke="#2d7a6e" />
        <text x="370" y="191" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12.5" font-weight="800" fill="#2d7a6e">1 U² = k² u²</text>

        <!-- Panel 3: 3D volume k^3 -->
        <rect x="506" y="18" width="214" height="200" rx="11" fill="#f7f8fa" stroke="#e3e6ed" />
        <text x="613" y="42" text-anchor="middle" font-family="Manrope, sans-serif" font-size="12" font-weight="800" fill="#1c1e2a">3D: ${isBg ? 'Обем' : 'Volume'}</text>
        <polygon points="613,56 665,78 613,100 561,78" fill="#fef3ec" stroke="#e06d38" stroke-width="1.7" />
        <polygon points="561,78 613,100 613,154 561,132" fill="#eef7f5" stroke="#2d7a6e" stroke-width="1.7" />
        <polygon points="665,78 613,100 613,154 665,132" fill="#e6edf8" stroke="#2b5ca8" stroke-width="1.7" />
        <line x1="587" y1="89" x2="587" y2="143" stroke="#2d7a6e" stroke-width="1" stroke-dasharray="3 2" />
        <line x1="639" y1="89" x2="639" y2="143" stroke="#2b5ca8" stroke-width="1" stroke-dasharray="3 2" />
        <line x1="561" y1="105" x2="613" y2="127" stroke="#2d7a6e" stroke-width="1" stroke-dasharray="3 2" />
        <line x1="665" y1="105" x2="613" y2="127" stroke="#2b5ca8" stroke-width="1" stroke-dasharray="3 2" />
        <rect x="528" y="170" width="170" height="32" rx="7" fill="#1c1e2a" />
        <text x="613" y="191" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12.5" font-weight="800" fill="#86e3d3">1 U³ = k³ u³</text>
      </svg>
    `;
    return { title, caption, svg };
  }

  // 2. LCM, GCD & Divisibility Rules: min+max = sum and 10^j - 1 = 99..9
  if (lessonId === 'lcm-and-divisibility-rules') {
    const title = isBg
      ? 'Доказателство за НОД · НОК = a · b и за признака за делимост на 9 и 11'
      : 'Proof of gcd·lcm = a·b and the divisibility rules for 9 and 11';
    const caption = isBg
      ? String.raw`За всяко просто $p_i$ сборът $\min(\alpha_i,\beta_i)+\max(\alpha_i,\beta_i)=\alpha_i+\beta_i$, а при десетичния запис $10^k = (10^k - 1) + 1 \equiv 1 \pmod 9$.`
      : String.raw`For every prime $p_i$, $\min(\alpha_i,\beta_i)+\max(\alpha_i,\beta_i)=\alpha_i+\beta_i$, while base-10 place values satisfy $10^k = (10^k - 1) + 1 \equiv 1 \pmod 9$.`;

    const svg = `
      <svg class="mm-proof-svg" viewBox="0 0 740 236" role="img" aria-label="${title}" xmlns="http://www.w3.org/2000/svg">
        <rect width="740" height="236" rx="10" fill="#ffffff" />
        <!-- Left: Prime-factor exponent pairing -->
        <rect x="20" y="18" width="336" height="200" rx="11" fill="#f7f8fa" stroke="#e3e6ed" />
        <text x="188" y="42" text-anchor="middle" font-family="Manrope, sans-serif" font-size="12.5" font-weight="800" fill="#1c1e2a">${isBg ? 'min(α, β) + max(α, β) = α + β' : 'min(α, β) + max(α, β) = α + β'}</text>
        <circle cx="144" cy="112" r="56" fill="rgba(224,109,56,0.14)" stroke="#e06d38" stroke-width="2" />
        <circle cx="232" cy="112" r="56" fill="rgba(45,122,110,0.14)" stroke="#2d7a6e" stroke-width="2" />
        <text x="116" y="116" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="800" fill="#c45624">2</text>
        <text x="188" y="106" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="800" fill="#1c1e2a">2 · 2 · 3</text>
        <text x="188" y="124" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10.5" font-weight="700" fill="#2b5ca8">${isBg ? 'НОД = 12' : 'GCD = 12'}</text>
        <text x="260" y="116" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="800" fill="#2d7a6e">3</text>
        <rect x="44" y="176" width="288" height="30" rx="7" fill="#1c1e2a" />
        <text x="188" y="196" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#86e3d3">${isBg ? 'НОД' : 'GCD'} · ${isBg ? 'НОК' : 'LCM'} = 12 · 72 = 864 = 24 · 36</text>

        <!-- Right: Base-10 decomposition for 9 & 11 -->
        <rect x="374" y="18" width="346" height="200" rx="11" fill="#f7f8fa" stroke="#e3e6ed" />
        <text x="547" y="42" text-anchor="middle" font-family="Manrope, sans-serif" font-size="12.5" font-weight="800" fill="#1c1e2a">${isBg ? 'Разлагане на степените на 10' : 'Splitting powers of 10'}</text>
        <rect x="392" y="56" width="310" height="44" rx="8" fill="#fef3ec" stroke="#e06d38" />
        <text x="547" y="75" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="800" fill="#c45624">100a + 10b + c = (99a + 9b) + (a + b + c)</text>
        <text x="547" y="92" text-anchor="middle" font-family="Manrope, sans-serif" font-size="10.5" font-weight="700" fill="#626778">${isBg ? '99a + 9b се дели на 9 и 3 → остава сборът S(n)' : '99a + 9b is divisible by 9 & 3 → digit sum S(n) decides'}</text>

        <rect x="392" y="110" width="310" height="44" rx="8" fill="#eef7f5" stroke="#2d7a6e" />
        <text x="547" y="129" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="800" fill="#2d7a6e">100a + 10b + c = (99a + 11b) + (a − b + c)</text>
        <text x="547" y="146" text-anchor="middle" font-family="Manrope, sans-serif" font-size="10.5" font-weight="700" fill="#626778">${isBg ? '99a + 11b се дели на 11 → остава A(n)' : '99a + 11b is divisible by 11 → alternating sum A(n) decides'}</text>

        <rect x="392" y="166" width="310" height="38" rx="8" fill="#ffffff" stroke="#d5dae5" />
        <text x="547" y="189" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="800" fill="#1c1e2a">10ᵏ ≡ 1 (mod 9),   10ᵏ ≡ (−1)ᵏ (mod 11)</text>
      </svg>
    `;
    return { title, caption, svg };
  }

  // 3. Square Roots & Rationalization: conjugate difference-of-squares proof
  if (lessonId === 'square-roots-and-rationalization') {
    const title = isBg
      ? 'Схема на изнасянето на квадратен множител и спрегнатото рационализиране'
      : 'Diagram of extracting a square factor and conjugate rationalization';
    const caption = isBg
      ? String.raw`Умножаването по спрегнатия израз $(\sqrt{a} - \sqrt{b})$ активира $(u+v)(u-v)=u^2-v^2$ и унищожава корените в знаменателя.`
      : String.raw`Multiplying by the conjugate $(\sqrt{a} - \sqrt{b})$ triggers $(u+v)(u-v)=u^2-v^2$, wiping out all square roots in the denominator.`;

    const svg = `
      <svg class="mm-proof-svg" viewBox="0 0 740 228" role="img" aria-label="${title}" xmlns="http://www.w3.org/2000/svg">
        <rect width="740" height="228" rx="10" fill="#ffffff" />
        <!-- Left: Extracting square factor -->
        <rect x="20" y="18" width="286" height="192" rx="11" fill="#f7f8fa" stroke="#e3e6ed" />
        <text x="163" y="44" text-anchor="middle" font-family="Manrope, sans-serif" font-size="12.5" font-weight="800" fill="#1c1e2a">${isBg ? 'Изнасяне на точен квадрат' : 'Extracting a Square Factor'}</text>
        <rect x="42" y="60" width="242" height="38" rx="8" fill="#ffffff" stroke="#d5dae5" />
        <text x="163" y="84" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="13" font-weight="800" fill="#1c1e2a">√(k² · m) = √(k²) · √m</text>
        <rect x="42" y="110" width="242" height="38" rx="8" fill="#fef3ec" stroke="#e06d38" />
        <text x="163" y="134" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="13.5" font-weight="800" fill="#c45624">= |k| · √m  (√a² = |a|)</text>
        <text x="163" y="176" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#2d7a6e">√72 = √(36·2) = 6√2</text>
        <text x="163" y="196" text-anchor="middle" font-family="Manrope, sans-serif" font-size="10.5" font-weight="600" fill="#626778">${isBg ? 'Внимание: √(a + b) ≠ √a + √b' : 'Warning: √(a + b) ≠ √a + √b'}</text>

        <!-- Right: Conjugate rationalization -->
        <rect x="322" y="18" width="398" height="192" rx="11" fill="#f7f8fa" stroke="#e3e6ed" />
        <text x="521" y="44" text-anchor="middle" font-family="Manrope, sans-serif" font-size="12.5" font-weight="800" fill="#1c1e2a">${isBg ? 'Рационализиране със спрегнат израз' : 'Conjugate Rationalization'}</text>

        <rect x="342" y="60" width="110" height="66" rx="8" fill="#ffffff" stroke="#1c1e2a" stroke-width="1.5" />
        <text x="397" y="85" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="13.5" font-weight="800" fill="#1c1e2a">1</text>
        <line x1="358" y1="93" x2="436" y2="93" stroke="#1c1e2a" stroke-width="1.4" />
        <text x="397" y="114" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="13" font-weight="800" fill="#c45624">√a + √b</text>

        <text x="467" y="98" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="15" font-weight="800" fill="#e06d38">×</text>
        <rect x="482" y="60" width="96" height="66" rx="8" fill="#fef3ec" stroke="#e06d38" stroke-width="1.5" />
        <text x="530" y="85" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12.5" font-weight="800" fill="#c45624">√a − √b</text>
        <line x1="496" y1="93" x2="564" y2="93" stroke="#e06d38" stroke-width="1.4" />
        <text x="530" y="114" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12.5" font-weight="800" fill="#c45624">√a − √b</text>

        <text x="593" y="98" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="15" font-weight="800" fill="#2d7a6e">=</text>
        <rect x="608" y="60" width="96" height="66" rx="8" fill="#1c1e2a" />
        <text x="656" y="85" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12.5" font-weight="800" fill="#86e3d3">√a − √b</text>
        <line x1="622" y1="93" x2="690" y2="93" stroke="#86e3d3" stroke-width="1.4" />
        <text x="656" y="114" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="13" font-weight="800" fill="#f3a683">a − b</text>

        <rect x="342" y="144" width="362" height="46" rx="8" fill="#eef7f5" stroke="#2d7a6e" />
        <text x="523" y="164" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="800" fill="#2d7a6e">(√a + √b)(√a − √b) = (√a)² − (√b)² = a − b</text>
        <text x="523" y="182" text-anchor="middle" font-family="Manrope, sans-serif" font-size="11" font-weight="700" fill="#626778">${isBg ? 'Кръстосаните членове +√(ab) и −√(ab) се унищожават' : 'Cross terms +√(ab) and −√(ab) cancel cleanly'}</text>
      </svg>
    `;
    return { title, caption, svg };
  }

  // 4. Right Triangle Metric Relations: Euclid VI.8 triple similarity diagram
  if (lessonId === 'right-triangle-metric-relations') {
    const title = isBg
      ? 'Евклид VI.8: височината h_c разделя △ABC на два подобни правоъгълни триъгълника'
      : 'Euclid VI.8: altitude h_c splits △ABC into two similar right triangles';
    const caption = isBg
      ? String.raw`Трите триъгълника $\triangle ABC \sim \triangle ACD \sim \triangle CBD$ имат еднакви ъгли $\alpha, \beta, 90^\circ$, откъдето следват $h_c^2 = a_1 b_1$, $a^2 = c a_1$ и $b^2 = c b_1$.`
      : String.raw`All three triangles $\triangle ABC \sim \triangle ACD \sim \triangle CBD$ share angles $\alpha, \beta, 90^\circ$, yielding $h_c^2 = a_1 b_1$, $a^2 = c a_1$, and $b^2 = c b_1$.`;

    const svg = `
      <svg class="mm-proof-svg" viewBox="0 0 740 236" role="img" aria-label="${title}" xmlns="http://www.w3.org/2000/svg">
        <rect width="740" height="236" rx="10" fill="#ffffff" />
        <!-- Left: Right triangle with altitude h_c -->
        <rect x="20" y="18" width="374" height="200" rx="11" fill="#f7f8fa" stroke="#e3e6ed" />
        <polygon points="56,184 260,184 260,64" fill="rgba(224,109,56,0.14)" />
        <polygon points="260,184 358,184 260,64" fill="rgba(45,122,110,0.16)" />
        <line x1="56" y1="184" x2="260" y2="64" stroke="#c45624" stroke-width="2.6" />
        <line x1="358" y1="184" x2="260" y2="64" stroke="#2d7a6e" stroke-width="2.6" />
        <line x1="56" y1="184" x2="358" y2="184" stroke="#1c1e2a" stroke-width="2.4" />
        <line x1="260" y1="184" x2="260" y2="64" stroke="#2b5ca8" stroke-width="2.6" />
        <rect x="260" y="172" width="12" height="12" fill="none" stroke="#2b5ca8" stroke-width="1.5" />
        <!-- Angle labels -->
        <text x="86" y="178" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="800" fill="#c45624">α</text>
        <text x="330" y="178" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="800" fill="#2d7a6e">β</text>
        <text x="236" y="95" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="800" fill="#2d7a6e">β</text>
        <text x="268" y="95" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="800" fill="#c45624">α</text>
        <!-- Vertices & side lengths -->
        <text x="44" y="198" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="800" fill="#1c1e2a">A</text>
        <text x="362" y="198" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="800" fill="#1c1e2a">B</text>
        <text x="260" y="52" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="800" fill="#1c1e2a">C (90°)</text>
        <text x="260" y="202" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="800" fill="#2b5ca8">D</text>
        <text x="158" y="202" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="800" fill="#c45624">b₁</text>
        <text x="309" y="202" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="800" fill="#2d7a6e">a₁</text>
        <text x="274" y="132" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="800" fill="#2b5ca8">h_c</text>
        <text x="148" y="114" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="800" fill="#c45624">b</text>
        <text x="318" y="118" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="800" fill="#2d7a6e">a</text>

        <!-- Right: Derived ratios -->
        <rect x="412" y="18" width="308" height="200" rx="11" fill="#f7f8fa" stroke="#e3e6ed" />
        <text x="566" y="42" text-anchor="middle" font-family="Manrope, sans-serif" font-size="12.5" font-weight="800" fill="#1c1e2a">△ABC ∼ △ACD ∼ △CBD</text>
        <rect x="430" y="56" width="272" height="36" rx="8" fill="#eef7f5" stroke="#2d7a6e" />
        <text x="566" y="79" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12.5" font-weight="800" fill="#2d7a6e">h_c / b₁ = a₁ / h_c  ⇒  h_c² = a₁ · b₁</text>
        <rect x="430" y="102" width="272" height="36" rx="8" fill="#fef3ec" stroke="#e06d38" />
        <text x="566" y="125" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12.5" font-weight="800" fill="#c45624">a² = c · a₁,     b² = c · b₁</text>
        <rect x="430" y="148" width="272" height="54" rx="8" fill="#1c1e2a" />
        <text x="566" y="171" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="800" fill="#86e3d3">a² + b² = c(a₁ + b₁) = c²</text>
        <text x="566" y="191" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="#f3a683">a · b = c · h_c,   m_c = c / 2</text>
      </svg>
    `;
    return { title, caption, svg };
  }

  // 5. Heron's Formula & Triangle Area: altitude split + algebraic factorization
  if (lessonId === 'heron-formula-and-triangle-area') {
    const title = isBg
      ? 'Доказателство на формулата на Херон чрез височина h и разлика на квадрати'
      : 'Proof of Heron’s formula via altitude split and difference of squares';
    const caption = isBg
      ? String.raw`Височината $h$ дели страната $c$ на $x$ и $c - x$; от $h^2 = b^2 - x^2$ разлагаме $4c^2h^2$ в четири множителя $2p, 2(p-a), 2(p-b), 2(p-c)$.`
      : String.raw`Altitude $h$ splits base $c$ into $x$ and $c - x$; factoring $h^2 = b^2 - x^2$ turns $4c^2 h^2$ into $16\,p(p-a)(p-b)(p-c)$.`;

    const svg = `
      <svg class="mm-proof-svg" viewBox="0 0 740 236" role="img" aria-label="${title}" xmlns="http://www.w3.org/2000/svg">
        <rect width="740" height="236" rx="10" fill="#ffffff" />
        <!-- Left: Triangle split by altitude h -->
        <rect x="20" y="18" width="336" height="200" rx="11" fill="#f7f8fa" stroke="#e3e6ed" />
        <polygon points="52,182 326,182 152,56" fill="rgba(45,122,110,0.10)" stroke="#1c1e2a" stroke-width="2.4" />
        <line x1="152" y1="56" x2="152" y2="182" stroke="#e06d38" stroke-width="2.4" stroke-dasharray="5 3" />
        <rect x="152" y="170" width="12" height="12" fill="none" stroke="#e06d38" stroke-width="1.5" />
        <!-- Incircle dashed illustration -->
        <circle cx="174" cy="142" r="40" fill="rgba(224,109,56,0.10)" stroke="#2d7a6e" stroke-width="1.6" />
        <line x1="174" y1="142" x2="174" y2="182" stroke="#2d7a6e" stroke-width="1.8" />
        <text x="182" y="166" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="800" fill="#2d7a6e">r</text>
        <text x="92" y="112" font-family="IBM Plex Mono, monospace" font-size="12.5" font-weight="800" fill="#1c1e2a">b</text>
        <text x="252" y="112" font-family="IBM Plex Mono, monospace" font-size="12.5" font-weight="800" fill="#1c1e2a">a</text>
        <text x="138" y="128" text-anchor="end" font-family="IBM Plex Mono, monospace" font-size="12.5" font-weight="800" fill="#c45624">h</text>
        <text x="102" y="200" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="800" fill="#c45624">x</text>
        <text x="240" y="200" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="800" fill="#2b5ca8">c − x</text>

        <!-- Right: 4-step algebraic chain -->
        <rect x="372" y="18" width="348" height="200" rx="11" fill="#f7f8fa" stroke="#e3e6ed" />
        <rect x="390" y="34" width="312" height="34" rx="7" fill="#ffffff" stroke="#e3e6ed" />
        <text x="546" y="56" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#1c1e2a">1) x = (b² + c² − a²) / (2c)</text>

        <rect x="390" y="76" width="312" height="34" rx="7" fill="#fef3ec" stroke="#e06d38" />
        <text x="546" y="98" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="800" fill="#c45624">2) 4c²h² = (a+b+c)(b+c−a)(a+c−b)(a+b−c)</text>

        <rect x="390" y="118" width="312" height="34" rx="7" fill="#eef7f5" stroke="#2d7a6e" />
        <text x="546" y="140" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="800" fill="#2d7a6e">3) 16 S² = 16 · p(p−a)(p−b)(p−c)</text>

        <rect x="390" y="160" width="312" height="44" rx="8" fill="#1c1e2a" />
        <text x="546" y="180" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="13" font-weight="800" fill="#86e3d3">S = √(p(p−a)(p−b)(p−c)) = p · r</text>
        <text x="546" y="196" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10.5" font-weight="700" fill="#f3a683">p = (a + b + c) / 2</text>
      </svg>
    `;
    return { title, caption, svg };
  }

  // 6. Factoring Polynomials & Algebraic Fractions: Domain before cancellation
  if (lessonId === 'factoring-and-rational-expressions') {
    const title = isBg
      ? 'Разлагане, определяне на ДМ и съкращаване на общ множител C(x)'
      : 'Factoring, recording the domain, and canceling common factor C(x)';
    const caption = isBg
      ? String.raw`Общият множител $C(x)$ се съкращава само при $C(x) \neq 0$; в нулите му първоначалната дроб остава недефинирана (отстранима дупка).`
      : String.raw`The shared factor $C(x)$ cancels only where $C(x) \neq 0$; at its roots the original expression remains undefined (removable hole).`;

    const svg = `
      <svg class="mm-proof-svg" viewBox="0 0 740 228" role="img" aria-label="${title}" xmlns="http://www.w3.org/2000/svg">
        <rect width="740" height="228" rx="10" fill="#ffffff" />

        <!-- Step 1: Expanded -->
        <rect x="20" y="34" width="168" height="106" rx="10" fill="#f7f8fa" stroke="#1c1e2a" stroke-width="1.6" />
        <text x="104" y="54" text-anchor="middle" font-family="Manrope, sans-serif" font-size="11" font-weight="800" fill="#626778">1. ${isBg ? 'Изходна дроб' : 'Original'}</text>
        <text x="104" y="84" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="13.5" font-weight="800" fill="#1c1e2a">x² − 9</text>
        <line x1="44" y1="94" x2="164" y2="94" stroke="#1c1e2a" stroke-width="1.6" />
        <text x="104" y="118" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="13.5" font-weight="800" fill="#1c1e2a">x² − 5x + 6</text>

        <text x="205" y="94" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="18" font-weight="800" fill="#e06d38">→</text>

        <!-- Step 2: Factored + Domain -->
        <rect x="222" y="34" width="234" height="106" rx="10" fill="#fef3ec" stroke="#e06d38" stroke-width="1.8" />
        <text x="339" y="54" text-anchor="middle" font-family="Manrope, sans-serif" font-size="11" font-weight="800" fill="#c45624">2. ${isBg ? 'Разлагане + ДМ (ПРЕДИ съкращаване)' : 'Factor + Domain (BEFORE cancel)'}</text>
        <text x="339" y="84" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="13.5" font-weight="800" fill="#1c1e2a">(x + 3) · (x − 3)</text>
        <line x1="250" y1="94" x2="428" y2="94" stroke="#1c1e2a" stroke-width="1.6" />
        <text x="339" y="118" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="13.5" font-weight="800" fill="#1c1e2a">(x − 2) · (x − 3)</text>
        <!-- Diagonal strike-through on (x-3) -->
        <line x1="346" y1="88" x2="416" y2="68" stroke="#e06d38" stroke-width="2.2" />
        <line x1="346" y1="122" x2="416" y2="102" stroke="#e06d38" stroke-width="2.2" />

        <text x="473" y="94" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="18" font-weight="800" fill="#2d7a6e">=</text>

        <!-- Step 3: Reduced + Domain badge -->
        <rect x="490" y="34" width="230" height="106" rx="10" fill="#1c1e2a" />
        <text x="605" y="54" text-anchor="middle" font-family="Manrope, sans-serif" font-size="11" font-weight="800" fill="#f3a683">3. ${isBg ? 'Опростена дроб' : 'Reduced Form'}</text>
        <text x="605" y="84" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="15" font-weight="800" fill="#86e3d3">x + 3</text>
        <line x1="560" y1="94" x2="650" y2="94" stroke="#86e3d3" stroke-width="1.6" />
        <text x="605" y="118" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="15" font-weight="800" fill="#86e3d3">x − 2</text>

        <!-- Bottom Domain Rule Banner -->
        <rect x="20" y="158" width="700" height="50" rx="10" fill="#eef7f5" stroke="#2d7a6e" stroke-width="1.4" />
        <text x="370" y="180" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12.5" font-weight="800" fill="#2d7a6e">${isBg ? 'ДМ: x ≠ 2 (полюс)  и  x ≠ 3 (отстранима дупка 0/0)' : 'Domain: x ≠ 2 (asymptote)  and  x ≠ 3 (removable 0/0 hole)'}</text>
        <text x="370" y="198" text-anchor="middle" font-family="Manrope, sans-serif" font-size="11" font-weight="700" fill="#626778">${isBg ? 'Правило: съкращаваме само ОБЩИ МНОЖИТЕЛИ, никога събираеми!' : 'Rule: cancel only COMMON FACTORS, never addends!'}</text>
      </svg>
    `;
    return { title, caption, svg };
  }

  return null;
}
