// Bespoke SVG Proof Diagrams for Foundational Math Batch 6 (6 lessons: 127–132)

export function renderCompleteness6ProofDiagram(lessonId, lang) {
  const isBg = lang !== 'en';

  // 1. Number Bases & Binary
  if (lessonId === 'number-bases-and-binary') {
    const title = isBg
      ? 'Доказателство на еднозначния запис в основа b чрез деление с остатък'
      : 'Proof of unique base-b representation via repeated division with remainder';
    const caption = isBg
      ? String.raw`Последователните деления $N = b q + d_0$ извличат единствено всяка цифра отдясно наляво, а строго намаляващите частни гарантират крайност.`
      : String.raw`Repeated division $N = b q + d_0$ extracts each digit uniquely from right to left, and strictly shrinking quotients guarantee termination.`;

    const svg = `
      <svg class="mm-proof-svg" viewBox="0 0 740 244" role="img" aria-label="${title}" xmlns="http://www.w3.org/2000/svg">
        <rect x="0" y="0" width="740" height="244" rx="10" fill="#ffffff" />
        <rect x="16" y="14" width="350" height="216" rx="10" fill="#f7f8fa" stroke="#e3e6ed" />
        <text x="191" y="38" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-size="12" font-weight="700" fill="#1c1e2a">${isBg ? 'Извличане на цифрите за 42 в основа 2' : 'Extracting binary digits of 42'}</text>
        <text x="42" y="68" font-family="IBM Plex Mono, monospace" font-size="11.5" fill="#1c1e2a">42 = 2·21 + <tspan font-weight="700" fill="#c45624">0</tspan>  (d₀)</text>
        <text x="42" y="92" font-family="IBM Plex Mono, monospace" font-size="11.5" fill="#1c1e2a">21 = 2·10 + <tspan font-weight="700" fill="#c45624">1</tspan>  (d₁)</text>
        <text x="42" y="116" font-family="IBM Plex Mono, monospace" font-size="11.5" fill="#1c1e2a">10 = 2·5  + <tspan font-weight="700" fill="#c45624">0</tspan>  (d₂)</text>
        <text x="42" y="140" font-family="IBM Plex Mono, monospace" font-size="11.5" fill="#1c1e2a"> 5 = 2·2  + <tspan font-weight="700" fill="#c45624">1</tspan>  (d₃)</text>
        <text x="42" y="164" font-family="IBM Plex Mono, monospace" font-size="11.5" fill="#1c1e2a"> 2 = 2·1  + <tspan font-weight="700" fill="#c45624">0</tspan>  (d₄)</text>
        <text x="42" y="188" font-family="IBM Plex Mono, monospace" font-size="11.5" fill="#1c1e2a"> 1 = 2·0  + <tspan font-weight="700" fill="#c45624">1</tspan>  (d₅)</text>
        <line x1="252" y1="184" x2="252" y2="62" stroke="#2d7a6e" stroke-width="2.4" />
        <polygon points="252,54 246,66 258,66" fill="#2d7a6e" />
        <text x="304" y="126" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-size="10.5" font-weight="700" fill="#2d7a6e">${isBg ? 'Четем ↑' : 'Read ↑'}</text>
        <text x="191" y="216" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#2d7a6e">42₁₀ = 101010₂</text>

        <rect x="382" y="14" width="342" height="216" rx="10" fill="#1c1e2a" />
        <text x="553" y="42" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-size="12.5" font-weight="700" fill="#86e3d3">${isBg ? 'Защо записът е единствен?' : 'Why is the representation unique?'}</text>
        <text x="553" y="76" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" fill="#ffffff">N = b·(dₖbᵏ⁻¹ + … + d₁) + d₀</text>
        <text x="553" y="106" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-size="11" fill="#c7cbd8">${isBg ? 'Всички членове освен d₀ се делят на b' : 'Every term except d₀ is a multiple of b'}</text>
        <rect x="410" y="122" width="286" height="36" rx="8" fill="#292c3d" stroke="#e06d38" />
        <text x="553" y="145" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#f3a683">0 ≤ d₀, e₀ &lt; b  ⇒  d₀ = e₀</text>
        <text x="553" y="182" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" fill="#86e3d3">N &gt; q₀ &gt; q₁ &gt; … &gt; qₖ = 0</text>
        <text x="553" y="208" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-size="10.5" fill="#c7cbd8">${isBg ? 'Индуктивно съвпадат d₁=e₁, …, dₖ=eₖ' : 'Inductively d₁=e₁, …, dₖ=eₖ all match'}</text>
      </svg>
    `;
    return { title, caption, svg };
  }

  // 2. Rounding & Estimation
  if (lessonId === 'rounding-and-estimation') {
    const title = isBg
      ? 'Доказателство на границата за грешка при закръгляне |x − x̃| ≤ h/2'
      : 'Proof of the maximum rounding error bound |x − x̃| ≤ h/2';
    const caption = isBg
      ? String.raw`Средата $m = (k + \frac{1}{2})h$ разделя интервала $[kh, (k+1)h]$ на две равни половини с дължина $\frac{h}{2}$, всяка привличаща към по-близкия край.`
      : String.raw`The midpoint $m = (k + \frac{1}{2})h$ splits $[kh, (k+1)h]$ into two equal halves of length $\frac{h}{2}$, each snapping to its closer endpoint.`;

    const svg = `
      <svg class="mm-proof-svg" viewBox="0 0 740 236" role="img" aria-label="${title}" xmlns="http://www.w3.org/2000/svg">
        <rect x="0" y="0" width="740" height="236" rx="10" fill="#ffffff" />
        <rect x="16" y="14" width="708" height="208" rx="10" fill="#f7f8fa" stroke="#e3e6ed" />
        <text x="370" y="38" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-size="12.5" font-weight="700" fill="#1c1e2a">${isBg ? 'Разделяне на интервала [kh, (k+1)h] през средата m' : 'Splitting [kh, (k+1)h] at midpoint m'}</text>

        <!-- Left half: rounds down -->
        <rect x="110" y="92" width="260" height="30" rx="6" fill="rgba(45,122,110,0.16)" stroke="#2d7a6e" />
        <text x="240" y="111" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-size="11.5" font-weight="700" fill="#2d7a6e">← ${isBg ? 'закръгля надолу (цифра 0..4)' : 'rounds down (digit 0..4)'}</text>

        <!-- Right half: rounds up -->
        <rect x="370" y="92" width="260" height="30" rx="6" fill="rgba(224,109,56,0.16)" stroke="#e06d38" />
        <text x="500" y="111" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-size="11.5" font-weight="700" fill="#c45624">${isBg ? 'закръгля нагоре (цифра 5..9)' : 'rounds up (digit 5..9)'} →</text>

        <!-- Main axis -->
        <line x1="62" y1="142" x2="678" y2="142" stroke="#1c1e2a" stroke-width="2.4" />
        <line x1="110" y1="128" x2="110" y2="156" stroke="#1c1e2a" stroke-width="2.6" />
        <line x1="370" y1="62" x2="370" y2="160" stroke="#c45624" stroke-width="2" stroke-dasharray="5 4" />
        <line x1="630" y1="128" x2="630" y2="156" stroke="#1c1e2a" stroke-width="2.6" />

        <text x="110" y="176" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12.5" font-weight="700" fill="#1c1e2a">k·h</text>
        <text x="370" y="176" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12.5" font-weight="700" fill="#c45624">m = (k + ½)h</text>
        <text x="630" y="176" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12.5" font-weight="700" fill="#1c1e2a">(k + 1)·h</text>

        <!-- Span brackets -->
        <text x="240" y="76" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#2d7a6e">Δ &lt; h/2</text>
        <text x="500" y="76" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#c45624">Δ ≤ h/2</text>

        <rect x="190" y="188" width="360" height="24" rx="6" fill="#1c1e2a" />
        <text x="370" y="204" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#86e3d3">|x − x̃| ≤ h/2   ⇔   x ∈ [x̃ − h/2, x̃ + h/2)</text>
      </svg>
    `;
    return { title, caption, svg };
  }

  // 3. Mixed Numbers & Fraction Comparison
  if (lessonId === 'mixed-numbers-and-fraction-comparison') {
    const title = isBg
      ? 'Доказателство на правилото на кръст и геометричния смисъл на медиантата'
      : 'Proof of cross-multiplication and geometric slope meaning of the mediant';
    const caption = isBg
      ? String.raw`Ако представим дробите $\frac{a}{b}$ и $\frac{c}{d}$ като наклони на векторите $(b, a)$ и $(d, c)$, техният вектор-сбор $(b+d, a+c)$ лежи строго между тях.`
      : String.raw`Viewing $\frac{a}{b}$ and $\frac{c}{d}$ as slopes of vectors $(b, a)$ and $(d, c)$, their vector sum $(b+d, a+c)$ points strictly between them.`;

    const svg = `
      <svg class="mm-proof-svg" viewBox="0 0 740 244" role="img" aria-label="${title}" xmlns="http://www.w3.org/2000/svg">
        <rect x="0" y="0" width="740" height="244" rx="10" fill="#ffffff" />
        <rect x="16" y="14" width="362" height="216" rx="10" fill="#f7f8fa" stroke="#e3e6ed" />
        <text x="197" y="36" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-size="12" font-weight="700" fill="#1c1e2a">${isBg ? 'Медиантата като наклон на сума от вектори' : 'Mediant as slope of a vector sum'}</text>

        <!-- Axes -->
        <line x1="48" y1="202" x2="352" y2="202" stroke="#b8bfcf" stroke-width="1.5" />
        <line x1="48" y1="54" x2="48" y2="202" stroke="#b8bfcf" stroke-width="1.5" />

        <!-- Parallelogram O(48,202), P(178,154) slope a/b, Q(158,108) slope c/d, R(288,60) sum -->
        <polygon points="48,202 178,154 288,60 158,108" fill="rgba(224,109,56,0.1)" stroke="none" />
        <line x1="178" y1="154" x2="288" y2="60" stroke="#cbd0dc" stroke-width="1.5" stroke-dasharray="4 3" />
        <line x1="158" y1="108" x2="288" y2="60" stroke="#cbd0dc" stroke-width="1.5" stroke-dasharray="4 3" />

        <line x1="48" y1="202" x2="178" y2="154" stroke="#e06d38" stroke-width="2.8" />
        <line x1="48" y1="202" x2="158" y2="108" stroke="#2d7a6e" stroke-width="2.8" />
        <line x1="48" y1="202" x2="288" y2="60" stroke="#1c1e2a" stroke-width="2.8" />

        <circle cx="178" cy="154" r="4.5" fill="#e06d38" />
        <circle cx="158" cy="108" r="4.5" fill="#2d7a6e" />
        <circle cx="288" cy="60" r="5" fill="#1c1e2a" />

        <text x="190" y="168" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="#c45624">(b, a): a/b</text>
        <text x="64" y="102" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="#2d7a6e">(d, c): c/d</text>
        <text x="278" y="52" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="#1c1e2a">(b+d, a+c)</text>

        <rect x="394" y="14" width="330" height="216" rx="10" fill="#1c1e2a" />
        <text x="559" y="42" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-size="12.5" font-weight="700" fill="#86e3d3">${isBg ? 'Алгебрична верига на доказателството' : 'Algebraic proof chain'}</text>
        <text x="559" y="76" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" fill="#ffffff">a/b &lt; c/d  ⇔  ad &lt; bc</text>
        <text x="559" y="110" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" fill="#f3a683">+ab:  a(b + d) &lt; b(a + c)</text>
        <text x="559" y="138" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" fill="#86e3d3">+cd:  (a + c)d &lt; c(b + d)</text>
        <rect x="424" y="158" width="270" height="36" rx="8" fill="#292c3d" stroke="#86e3d3" />
        <text x="559" y="181" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12.5" font-weight="700" fill="#ffffff">a/b &lt; (a + c)/(b + d) &lt; c/d</text>
      </svg>
    `;
    return { title, caption, svg };
  }

  // 4. Triangle Centers & Euler Line
  if (lessonId === 'triangle-centers-and-lines') {
    const title = isBg
      ? 'Доказателство на отношението 2:1 за медицентъра и правата на Ойлер'
      : 'Proof of the 2:1 centroid ratio and the Euler line';
    const caption = isBg
      ? String.raw`Средната отсечка $M_a M_b \parallel AB$ поражда подобието $\triangle AGB \sim \triangle M_a G M_b$ с коефициент $2$, а хомотетията $h_{G, -1/2}$ изпраща $H$ в $O$.`
      : String.raw`Midsegment $M_a M_b \parallel AB$ creates $\triangle AGB \sim \triangle M_a G M_b$ with scale $2$, and homothety $h_{G,-1/2}$ maps $H$ onto $O$.`;

    const svg = `
      <svg class="mm-proof-svg" viewBox="0 0 740 248" role="img" aria-label="${title}" xmlns="http://www.w3.org/2000/svg">
        <rect x="0" y="0" width="740" height="248" rx="10" fill="#ffffff" />
        <rect x="16" y="14" width="368" height="220" rx="10" fill="#f7f8fa" stroke="#e3e6ed" />
        <!-- Triangle A(64,206), B(338,206), C(154,48) -->
        <!-- Midpoints: Ma=(246,127), Mb=(109,127), Mc=(201,206) -->
        <!-- Centroid G=(185.3, 153.3) -->
        <polygon points="64,206 338,206 154,48" fill="rgba(28,30,42,0.03)" stroke="#1c1e2a" stroke-width="2.4" stroke-linejoin="round" />
        <!-- Similar triangles shading -->
        <polygon points="64,206 338,206 185,153" fill="rgba(224,109,56,0.14)" />
        <polygon points="246,127 109,127 185,153" fill="rgba(45,122,110,0.20)" />
        <!-- Midsegment -->
        <line x1="109" y1="127" x2="246" y2="127" stroke="#2d7a6e" stroke-width="2.4" />
        <!-- Medians -->
        <line x1="64" y1="206" x2="246" y2="127" stroke="#e06d38" stroke-width="2" />
        <line x1="338" y1="206" x2="109" y2="127" stroke="#e06d38" stroke-width="2" />
        <line x1="154" y1="48" x2="201" y2="206" stroke="#b8bfcf" stroke-width="1.5" stroke-dasharray="4 3" />

        <circle cx="185" cy="153" r="5" fill="#e06d38" stroke="#ffffff" stroke-width="1.5" />
        <text x="50" y="218" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#1c1e2a">A</text>
        <text x="344" y="218" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#1c1e2a">B</text>
        <text x="154" y="38" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#1c1e2a">C</text>
        <text x="86" y="124" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="#2d7a6e">M_b</text>
        <text x="254" y="124" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="#2d7a6e">M_a</text>
        <text x="195" y="162" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#c45624">G</text>
        <text x="201" y="224" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10.5" fill="#4a4f61">M_a M_b = ½ AB</text>

        <rect x="400" y="14" width="324" height="220" rx="10" fill="#1c1e2a" />
        <text x="562" y="42" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-size="12.5" font-weight="700" fill="#86e3d3">${isBg ? 'Подобие + хомотетия (Ойлер)' : 'Similarity + Homothety (Euler)'}</text>
        <text x="562" y="76" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" fill="#ffffff">△AGB ∼ △M_a G M_b  (k = 2)</text>
        <text x="562" y="102" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#f3a683">AG : GM_a = 2 : 1</text>
        <line x1="428" y1="122" x2="696" y2="122" stroke="#3b4057" stroke-width="1" />
        <text x="562" y="148" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-size="11" fill="#c7cbd8">${isBg ? 'Хомотетия с център G и k = −1/2:' : 'Homothety centered at G with k = −1/2:'}</text>
        <text x="562" y="174" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" fill="#86e3d3">A,B,C → M_a,M_b,M_c  ⇒  H → O</text>
        <rect x="444" y="190" width="236" height="30" rx="7" fill="#292c3d" stroke="#e06d38" />
        <text x="562" y="209" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#ffffff">H, G, O колинеарни: HG = 2·GO</text>
      </svg>
    `;
    return { title, caption, svg };
  }

  // 5. Polygons & Regular Polygons
  if (lessonId === 'polygons-and-regular-polygons') {
    const title = isBg
      ? 'Доказателство чрез триангулация от един връх и сума на външните ъгли'
      : 'Proof by fan triangulation from one vertex and exterior turn sum';
    const caption = isBg
      ? String.raw`От връх $A_1$ излизат точно $n - 3$ диагонала, които делят изпъкналия $n$-ъгълник на $n - 2$ триъгълника със сума на ъглите $(n - 2)\cdot 180^\circ$.`
      : String.raw`Exactly $n - 3$ diagonals from vertex $A_1$ slice any convex $n$-gon into $n - 2$ triangles with total angle sum $(n - 2)\cdot 180^\circ$.`;

    const svg = `
      <svg class="mm-proof-svg" viewBox="0 0 740 244" role="img" aria-label="${title}" xmlns="http://www.w3.org/2000/svg">
        <rect x="0" y="0" width="740" height="244" rx="10" fill="#ffffff" />
        <rect x="16" y="14" width="352" height="216" rx="10" fill="#f7f8fa" stroke="#e3e6ed" />
        <text x="192" y="36" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-size="12" font-weight="700" fill="#1c1e2a">${isBg ? 'Триангулация на шестоъгълник (n = 6)' : 'Fan triangulation of a hexagon (n = 6)'}</text>
        <!-- Hexagon vertices around (192,130), R=76 -->
        <polygon points="192,54 258,92 258,168 192,206 126,168 126,92" fill="rgba(224,109,56,0.10)" stroke="#1c1e2a" stroke-width="2.4" stroke-linejoin="round" />
        <!-- 3 diagonals from A1=(192,54) -->
        <line x1="192" y1="54" x2="258" y2="168" stroke="#e06d38" stroke-width="2.2" stroke-dasharray="5 3" />
        <line x1="192" y1="54" x2="192" y2="206" stroke="#e06d38" stroke-width="2.2" stroke-dasharray="5 3" />
        <line x1="192" y1="54" x2="126" y2="168" stroke="#e06d38" stroke-width="2.2" stroke-dasharray="5 3" />
        <circle cx="192" cy="54" r="5.5" fill="#e06d38" stroke="#ffffff" stroke-width="1.5" />
        <text x="192" y="45" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#c45624">A₁</text>
        <text x="148" y="138" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#2d7a6e">T₁</text>
        <text x="174" y="164" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#2d7a6e">T₂</text>
        <text x="210" y="164" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#2d7a6e">T₃</text>
        <text x="236" y="138" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#2d7a6e">T₄</text>
        <text x="192" y="223" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10.5" fill="#4a4f61">6 − 3 = 3 ${isBg ? 'диагонала' : 'diagonals'} ⇒ 6 − 2 = 4 △</text>

        <rect x="384" y="14" width="340" height="216" rx="10" fill="#1c1e2a" />
        <text x="554" y="42" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-size="12.5" font-weight="700" fill="#86e3d3">${isBg ? 'Трите основни формули' : 'The Three Core Formulas'}</text>
        <text x="412" y="78" font-family="IBM Plex Mono, monospace" font-size="12" fill="#ffffff">1) Sₙ = (n − 2) · 180°</text>
        <text x="412" y="106" font-family="IBM Plex Mono, monospace" font-size="12" fill="#f3a683">2) Σ βᵢ = n·180° − Sₙ = 360°</text>
        <text x="412" y="134" font-family="IBM Plex Mono, monospace" font-size="12" fill="#86e3d3">3) Dₙ = n(n − 3) / 2</text>
        <line x1="412" y1="156" x2="696" y2="156" stroke="#3b4057" stroke-width="1" />
        <text x="554" y="182" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-size="11" fill="#c7cbd8">${isBg ? 'При правилен n-ъгълник:' : 'For a regular n-gon:'}</text>
        <text x="554" y="206" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#ffffff">αₙ = 180° − 360°/n</text>
      </svg>
    `;
    return { title, caption, svg };
  }

  // 6. Word Problems & Algebraic Modeling
  if (lessonId === 'word-problems-and-modeling') {
    const title = isBg
      ? 'Единният принцип на запазване в текстовите задачи'
      : 'Unified conservation principle behind motion, work, and mixture equations';
    const caption = isBg
      ? String.raw`И трите класически модела се свеждат до едно и също линейно уравнение: сборът от приносите е равен на запазващото се цяло.`
      : String.raw`All three classic school word-problem types share the exact same conservation structure: sum of individual contributions equals the conserved total.`;

    const svg = `
      <svg class="mm-proof-svg" viewBox="0 0 740 244" role="img" aria-label="${title}" xmlns="http://www.w3.org/2000/svg">
        <rect x="0" y="0" width="740" height="244" rx="10" fill="#ffffff" />
        <!-- 3 columns: Motion, Work, Mixtures -->
        <rect x="16" y="14" width="224" height="216" rx="10" fill="#f7f8fa" stroke="#e3e6ed" />
        <text x="128" y="40" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-size="12.5" font-weight="700" fill="#c45624">1. ${isBg ? 'Движение' : 'Motion'}</text>
        <text x="128" y="70" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#1c1e2a">s = v · t</text>
        <rect x="34" y="88" width="188" height="44" rx="8" fill="#ffffff" stroke="#e06d38" />
        <text x="128" y="114" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#c45624">v₁t + v₂t = S</text>
        <text x="128" y="158" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-size="11" fill="#4a4f61">${isBg ? 'Запазва се общият път S' : 'Total distance S preserved'}</text>
        <text x="128" y="198" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12.5" font-weight="700" fill="#1c1e2a">t = S / (v₁ + v₂)</text>

        <rect x="258" y="14" width="224" height="216" rx="10" fill="#f7f8fa" stroke="#e3e6ed" />
        <text x="370" y="40" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-size="12.5" font-weight="700" fill="#2d7a6e">2. ${isBg ? 'Работа' : 'Work'}</text>
        <text x="370" y="70" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#1c1e2a">A = P · t</text>
        <rect x="276" y="88" width="188" height="44" rx="8" fill="#ffffff" stroke="#2d7a6e" />
        <text x="370" y="114" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#2d7a6e">(1/t₁ + 1/t₂)·t = 1</text>
        <text x="370" y="158" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-size="11" fill="#4a4f61">${isBg ? 'Цялата работа е A = 1' : 'Whole job equals A = 1'}</text>
        <text x="370" y="198" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12.5" font-weight="700" fill="#1c1e2a">t = t₁t₂ / (t₁ + t₂)</text>

        <rect x="500" y="14" width="224" height="216" rx="10" fill="#1c1e2a" />
        <text x="612" y="40" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-size="12.5" font-weight="700" fill="#86e3d3">3. ${isBg ? 'Смеси' : 'Mixtures'}</text>
        <text x="612" y="70" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#ffffff">m_pure = c · m</text>
        <rect x="518" y="88" width="188" height="44" rx="8" fill="#292c3d" stroke="#86e3d3" />
        <text x="612" y="114" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#f3a683">c₁m₁ + c₂m₂ = c(m₁+m₂)</text>
        <text x="612" y="158" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-size="11" fill="#c7cbd8">${isBg ? 'Запазва се чистото вещество' : 'Pure solute is conserved'}</text>
        <text x="612" y="198" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#86e3d3">c = (c₁m₁+c₂m₂)/(m₁+m₂)</text>
      </svg>
    `;
    return { title, caption, svg };
  }

  return null;
}
