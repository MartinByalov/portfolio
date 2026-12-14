// Bespoke bilingual SVG proof diagrams for Foundational Math Batch 9 (lessons 145–150)

export function renderCompleteness9ProofDiagram(lessonId, lang) {
  const isBg = lang !== 'en';

  // 1. Isosceles Triangle & Triangle Inequality (Euclid I.20 construction)
  if (lessonId === 'isosceles-triangle-and-triangle-inequality') {
    const title = isBg
      ? 'Доказателство на неравенството на триъгълника: продължение CD = CB и равнобедрен △BCD'
      : 'Triangle Inequality proof: extension CD = CB and isosceles △BCD';
    const caption = isBg
      ? String.raw`Продължаваме $AC$ с $CD = CB$, за да получим равнобедрения $\triangle BCD$. В $\triangle ABD$ имаме $\angle ABD > \angle ADB$, следователно $AC + BC = AD > AB$.`
      : String.raw`Extend $AC$ by $CD = CB$ to form isosceles $\triangle BCD$. Inside $\triangle ABD$, $\angle ABD > \angle ADB$, hence $AC + BC = AD > AB$.`;

    // A(74, 198), B(330, 198), C(172, 118), extended along AC to D(264, 42)
    const svg = `
      <svg class="mm-proof-svg" viewBox="0 0 740 236" role="img" aria-label="${title}" xmlns="http://www.w3.org/2000/svg">
        <rect width="740" height="236" rx="10" fill="#ffffff" />
        <polygon points="74,198 330,198 172,118" fill="#f7f8fa" stroke="#1c1e2a" stroke-width="2.2" stroke-linejoin="round" />
        <polygon points="172,118 330,198 258,48" fill="#fef3ec" fill-opacity="0.65" stroke="#e06d38" stroke-width="2" stroke-linejoin="round" />
        <line x1="74" y1="198" x2="258" y2="48" stroke="#2563eb" stroke-width="2.4" />
        <line x1="172" y1="118" x2="330" y2="198" stroke="#e06d38" stroke-width="2.2" />
        <line x1="258" y1="48" x2="330" y2="198" stroke="#1c1e2a" stroke-width="2" stroke-dasharray="5 3" />
        <!-- Tick marks on CB and CD -->
        <line x1="210" y1="78" x2="220" y2="89" stroke="#e06d38" stroke-width="2.2" />
        <line x1="246" y1="150" x2="256" y2="164" stroke="#e06d38" stroke-width="2.2" />
        <!-- Vertices -->
        <circle cx="74" cy="198" r="4" fill="#1c1e2a" />
        <circle cx="330" cy="198" r="4" fill="#1c1e2a" />
        <circle cx="172" cy="118" r="4" fill="#2563eb" />
        <circle cx="258" cy="48" r="4.5" fill="#e06d38" />
        <text x="60" y="206" text-anchor="end" font-family="Manrope, sans-serif" font-size="13" font-weight="800" fill="#171821">A</text>
        <text x="342" y="206" font-family="Manrope, sans-serif" font-size="13" font-weight="800" fill="#171821">B</text>
        <text x="158" y="114" text-anchor="end" font-family="Manrope, sans-serif" font-size="13" font-weight="800" fill="#2563eb">C</text>
        <text x="260" y="36" text-anchor="middle" font-family="Manrope, sans-serif" font-size="13" font-weight="800" fill="#c45624">D</text>
        <text x="200" y="191" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#1c1e2a">AB</text>
        <text x="112" y="148" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#2563eb">AC</text>
        <text x="195" y="70" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#c45624">CD = CB</text>

        <rect x="406" y="20" width="310" height="196" rx="12" fill="#f7f8fa" stroke="#e3e6ed" />
        <rect x="424" y="36" width="274" height="36" rx="8" fill="#ffffff" stroke="#e3e6ed" />
        <text x="561" y="59" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#171821">CD = CB  ⇒  ∠CBD = ∠CDB</text>
        <rect x="424" y="84" width="274" height="36" rx="8" fill="#fef3ec" stroke="#e06d38" />
        <text x="561" y="107" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#c45624">∠ABD &gt; ∠CBD = ∠ADB</text>
        <rect x="424" y="132" width="274" height="66" rx="9" fill="#1c1e2a" />
        <text x="561" y="159" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="13" font-weight="700" fill="#ffffff">AD &gt; AB  ⇒  AC + BC &gt; AB</text>
        <text x="561" y="182" text-anchor="middle" font-family="Manrope, sans-serif" font-size="11" font-weight="700" fill="#86e3d3">${isBg ? 'Срещу по-голям ъгъл лежи по-голяма страна' : 'Larger angle always faces longer side'}</text>
      </svg>
    `;
    return { title, caption, svg };
  }

  // 2. Inscribed & Circumscribed Circles (Pitot tangential quadrilateral + S = p·r)
  if (lessonId === 'inscribed-and-circumscribed-circles') {
    const title = isBg
      ? 'Описан четириъгълник: равни допирателни отсечки x, y, z, w и a + c = b + d'
      : 'Tangential quadrilateral: equal tangent segments x, y, z, w and a + c = b + d';
    const caption = isBg
      ? String.raw`От всеки връх двете допирателни до вписаната окръжност са равни ($x, y, z, w$), затова $a + c = x + y + z + w = b + d$ и $S = p \cdot r$.`
      : String.raw`Tangents from each vertex to the incircle are equal ($x, y, z, w$), forcing $a + c = x + y + z + w = b + d$ and $S = p \cdot r$.`;

    // Incircle centered at (204, 120), r = 64
    const svg = `
      <svg class="mm-proof-svg" viewBox="0 0 740 236" role="img" aria-label="${title}" xmlns="http://www.w3.org/2000/svg">
        <rect width="740" height="236" rx="10" fill="#ffffff" />
        <!-- Tangential trapezoid/quad around circle (204,120) r=62 -->
        <polygon points="84,182 328,182 288,58 128,58" fill="#f7f8fa" stroke="#1c1e2a" stroke-width="2.2" stroke-linejoin="round" />
        <circle cx="204" cy="120" r="62" fill="#fef3ec" fill-opacity="0.55" stroke="#e06d38" stroke-width="2.3" />
        <!-- Radii to touchpoints -->
        <line x1="204" y1="120" x2="204" y2="182" stroke="#0d766e" stroke-width="1.8" stroke-dasharray="4 3" />
        <line x1="204" y1="120" x2="204" y2="58" stroke="#0d766e" stroke-width="1.8" stroke-dasharray="4 3" />
        <circle cx="204" cy="120" r="4" fill="#0d766e" />
        <text x="214" y="156" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#0d766e">r</text>
        <text x="192" y="116" font-family="Manrope, sans-serif" font-size="12" font-weight="800" fill="#0d766e">I</text>
        <!-- Touchpoints -->
        <circle cx="204" cy="182" r="4" fill="#e06d38" />
        <circle cx="204" cy="58" r="4" fill="#e06d38" />
        <circle cx="263" cy="101" r="4" fill="#e06d38" />
        <circle cx="146" cy="100" r="4" fill="#e06d38" />
        <!-- Tangent segment labels -->
        <text x="144" y="198" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#2563eb">x</text>
        <text x="266" y="198" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#c45624">y</text>
        <text x="246" y="49" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#0d766e">z</text>
        <text x="166" y="49" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#1c1e2a">w</text>
        <text x="102" y="148" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#2563eb">x</text>
        <text x="314" y="146" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#c45624">y</text>
        <text x="72" y="188" text-anchor="end" font-family="Manrope, sans-serif" font-size="13" font-weight="800" fill="#171821">A</text>
        <text x="340" y="188" font-family="Manrope, sans-serif" font-size="13" font-weight="800" fill="#171821">B</text>
        <text x="300" y="56" font-family="Manrope, sans-serif" font-size="13" font-weight="800" fill="#171821">C</text>
        <text x="116" y="56" text-anchor="end" font-family="Manrope, sans-serif" font-size="13" font-weight="800" fill="#171821">D</text>

        <rect x="394" y="20" width="322" height="196" rx="12" fill="#f7f8fa" stroke="#e3e6ed" />
        <rect x="412" y="36" width="286" height="36" rx="8" fill="#ffffff" stroke="#e3e6ed" />
        <text x="555" y="59" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#171821">a = x+y,  b = y+z,  c = z+w,  d = w+x</text>
        <rect x="412" y="84" width="286" height="36" rx="8" fill="#fef3ec" stroke="#e06d38" />
        <text x="555" y="107" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12.5" font-weight="700" fill="#c45624">a + c = x + y + z + w = b + d</text>
        <rect x="412" y="132" width="286" height="66" rx="9" fill="#1c1e2a" />
        <text x="555" y="159" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="13.5" font-weight="700" fill="#ffffff">S = p · r     (p = (a+b+c+d)/2)</text>
        <text x="555" y="182" text-anchor="middle" font-family="Manrope, sans-serif" font-size="11" font-weight="700" fill="#86e3d3">${isBg ? 'Вписан четириъгълник: ∠A + ∠C = 180°' : 'Cyclic quadrilateral: ∠A + ∠C = 180°'}</text>
      </svg>
    `;
    return { title, caption, svg };
  }

  // 3. Algebraic Expressions & Monomials (4-tile binomial expansion grid)
  if (lessonId === 'algebraic-expressions-and-monomials') {
    const title = isBg
      ? 'Геометрично доказателство на разпределителния закон (a + b)(c + d) = ac + ad + bc + bd'
      : 'Area-grid proof of the distributive law (a + b)(c + d) = ac + ad + bc + bd';
    const caption = isBg
      ? String.raw`Правоъгълникът със страни $(a + b)$ и $(c + d)$ се разпада точно на $4$ плочки с лица $ac, ad, bc, bd$.`
      : String.raw`A rectangle of dimensions $(a + b)$ by $(c + d)$ partitions cleanly into $4$ tiles of areas $ac, ad, bc, bd$.`;

    const svg = `
      <svg class="mm-proof-svg" viewBox="0 0 740 236" role="img" aria-label="${title}" xmlns="http://www.w3.org/2000/svg">
        <rect width="740" height="236" rx="10" fill="#ffffff" />
        <!-- 2x2 tile grid -->
        <rect x="86" y="48" width="154" height="86" fill="#1c1e2a" />
        <rect x="240" y="48" width="94" height="86" fill="#edf3ff" stroke="#2563eb" stroke-width="1.8" />
        <rect x="86" y="134" width="154" height="62" fill="#e8f6f4" stroke="#0d766e" stroke-width="1.8" />
        <rect x="240" y="134" width="94" height="62" fill="#fef3ec" stroke="#e06d38" stroke-width="1.8" />

        <text x="163" y="96" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="16" font-weight="700" fill="#ffffff">a·c</text>
        <text x="287" y="96" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="15" font-weight="700" fill="#2563eb">a·d</text>
        <text x="163" y="170" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="15" font-weight="700" fill="#0d766e">b·c</text>
        <text x="287" y="170" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="15" font-weight="700" fill="#c45624">b·d</text>

        <!-- Outer dimension labels -->
        <text x="163" y="36" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="13" font-weight="700" fill="#1c1e2a">c</text>
        <text x="287" y="36" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="13" font-weight="700" fill="#2563eb">d</text>
        <text x="70" y="96" text-anchor="end" font-family="IBM Plex Mono, monospace" font-size="13" font-weight="700" fill="#1c1e2a">a</text>
        <text x="70" y="170" text-anchor="end" font-family="IBM Plex Mono, monospace" font-size="13" font-weight="700" fill="#0d766e">b</text>

        <rect x="386" y="20" width="330" height="196" rx="12" fill="#f7f8fa" stroke="#e3e6ed" />
        <rect x="404" y="36" width="294" height="36" rx="8" fill="#ffffff" stroke="#e3e6ed" />
        <text x="551" y="59" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12.5" font-weight="700" fill="#171821">a(c + d) = ac + ad</text>
        <rect x="404" y="84" width="294" height="36" rx="8" fill="#fef3ec" stroke="#e06d38" />
        <text x="551" y="107" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#c45624">(a + b)(c + d) = a(c + d) + b(c + d)</text>
        <rect x="404" y="132" width="294" height="66" rx="9" fill="#1c1e2a" />
        <text x="551" y="159" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="13" font-weight="700" fill="#ffffff">= ac + ad + bc + bd</text>
        <text x="551" y="182" text-anchor="middle" font-family="Manrope, sans-serif" font-size="11" font-weight="700" fill="#86e3d3">${isBg ? 'Всеки член от 1-вата скоба × всеки от 2-рата' : 'Every term in bracket 1 × every term in bracket 2'}</text>
      </svg>
    `;
    return { title, caption, svg };
  }

  // 4. Linear Inequalities & Intervals (Number-line sign flip under k < 0)
  if (lessonId === 'linear-inequalities-and-intervals') {
    const title = isBg
      ? 'Огледално обръщане на числовата ос при умножение с отрицателно число k < 0'
      : 'Mirror reflection of the number line when multiplying by k < 0';
    const caption = isBg
      ? String.raw`Умножаването с отрицателно $k < 0$ отразява числовата ос около $0$, затова $u < v$ се превръща в $k u > k v$.`
      : String.raw`Multiplying by $k < 0$ mirrors the number line across $0$, reversing $u < v$ into $k u > k v$.`;

    const svg = `
      <svg class="mm-proof-svg" viewBox="0 0 740 236" role="img" aria-label="${title}" xmlns="http://www.w3.org/2000/svg">
        <rect width="740" height="236" rx="10" fill="#ffffff" />
        <!-- Top number line: u < v -->
        <text x="42" y="42" font-family="Manrope, sans-serif" font-size="12" font-weight="800" fill="#2563eb">${isBg ? 'Изходен ред: u < v' : 'Original order: u < v'}</text>
        <line x1="42" y1="68" x2="364" y2="68" stroke="#1c1e2a" stroke-width="2" />
        <polygon points="370,68 361,64 361,72" fill="#1c1e2a" />
        <line x1="204" y1="60" x2="204" y2="76" stroke="#626778" stroke-width="1.6" />
        <text x="204" y="92" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" fill="#626778">0</text>
        <circle cx="248" cy="68" r="5.5" fill="#2563eb" />
        <text x="248" y="54" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12.5" font-weight="700" fill="#2563eb">u (2)</text>
        <circle cx="316" cy="68" r="5.5" fill="#e06d38" />
        <text x="316" y="54" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12.5" font-weight="700" fill="#c45624">v (5)</text>

        <!-- Crossing reflection arrows -->
        <path d="M 248 76 Q 204 116 160 156" fill="none" stroke="#2563eb" stroke-width="1.8" stroke-dasharray="4 3" />
        <path d="M 316 76 Q 204 126 92 156" fill="none" stroke="#e06d38" stroke-width="1.8" stroke-dasharray="4 3" />
        <rect x="166" y="104" width="76" height="24" rx="6" fill="#fef3ec" stroke="#e06d38" />
        <text x="204" y="120" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#c45624">× (−1)</text>

        <!-- Bottom number line: -v < -u -->
        <text x="42" y="150" font-family="Manrope, sans-serif" font-size="12" font-weight="800" fill="#c45624">${isBg ? 'След × (−1): −v < −u (знакът се обърна!)' : 'After × (−1): −v < −u (sign flipped!)'}</text>
        <line x1="42" y1="168" x2="364" y2="168" stroke="#1c1e2a" stroke-width="2" />
        <polygon points="370,168 361,164 361,172" fill="#1c1e2a" />
        <line x1="204" y1="160" x2="204" y2="176" stroke="#626778" stroke-width="1.6" />
        <text x="204" y="194" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" fill="#626778">0</text>
        <circle cx="92" cy="168" r="5.5" fill="#e06d38" />
        <text x="92" y="196" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#c45624">−v (−5)</text>
        <circle cx="160" cy="168" r="5.5" fill="#2563eb" />
        <text x="160" y="196" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#2563eb">−u (−2)</text>

        <rect x="394" y="20" width="322" height="196" rx="12" fill="#f7f8fa" stroke="#e3e6ed" />
        <rect x="412" y="36" width="286" height="36" rx="8" fill="#ffffff" stroke="#e3e6ed" />
        <text x="555" y="59" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#171821">u &lt; v  ⇔  v − u &gt; 0,   k &lt; 0 ⇒ −k &gt; 0</text>
        <rect x="412" y="84" width="286" height="36" rx="8" fill="#fef3ec" stroke="#e06d38" />
        <text x="555" y="107" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#c45624">(−k)(v − u) &gt; 0  ⇒  ku − kv &gt; 0</text>
        <rect x="412" y="132" width="286" height="66" rx="9" fill="#1c1e2a" />
        <text x="555" y="159" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="14" font-weight="700" fill="#ffffff">k &lt; 0,  u &lt; v  ⇒  k·u &gt; k·v</text>
        <text x="555" y="182" text-anchor="middle" font-family="Manrope, sans-serif" font-size="11" font-weight="700" fill="#86e3d3">${isBg ? 'При делене на отрицателно число обръщаме знака' : 'Dividing by a negative always flips the sign'}</text>
      </svg>
    `;
    return { title, caption, svg };
  }

  // 5. Vieta's Formulas & Quadratic Factoring
  if (lessonId === 'vietas-formulas-and-quadratic-factoring') {
    const title = isBg
      ? 'Формули на Виет: симетрия на корените x₁, x₂ около −b/(2a) и разлагане a(x − x₁)(x − x₂)'
      : 'Vieta’s formulas: root symmetry around −b/(2a) and factorization a(x − x₁)(x − x₂)';
    const caption = isBg
      ? String.raw`При събиране $+\sqrt{D}$ и $-\sqrt{D}$ се унищожават ($x_1 + x_2 = -b/a$), а при умножение разликата на квадрати дава $x_1 x_2 = c/a$.`
      : String.raw`Adding cancels $\pm\sqrt{D}$ to give $x_1 + x_2 = -b/a$, while multiplying via difference of squares yields $x_1 x_2 = c/a$.`;

    const svg = `
      <svg class="mm-proof-svg" viewBox="0 0 740 236" role="img" aria-label="${title}" xmlns="http://www.w3.org/2000/svg">
        <rect width="740" height="236" rx="10" fill="#ffffff" />
        <!-- Parabola with symmetric roots x1, x2 around midpoint -b/(2a) -->
        <line x1="42" y1="154" x2="360" y2="154" stroke="#626778" stroke-width="1.5" />
        <polygon points="366,154 358,150.5 358,157.5" fill="#626778" />
        <line x1="204" y1="30" x2="204" y2="206" stroke="#2563eb" stroke-width="1.8" stroke-dasharray="5 3" />
        <path d="M 96 34 Q 204 328 312 34" fill="none" stroke="#1c1e2a" stroke-width="2.6" />
        <circle cx="144" cy="154" r="5.5" fill="#e06d38" />
        <circle cx="264" cy="154" r="5.5" fill="#e06d38" />
        <circle cx="204" cy="154" r="4" fill="#2563eb" />
        <text x="134" y="176" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12.5" font-weight="700" fill="#c45624">x₁</text>
        <text x="274" y="176" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12.5" font-weight="700" fill="#c45624">x₂</text>
        <text x="204" y="218" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#2563eb">(x₁ + x₂)/2 = −b/(2a)</text>
        <!-- ±√D/2a arrows -->
        <line x1="204" y1="128" x2="148" y2="128" stroke="#0d766e" stroke-width="1.8" />
        <line x1="204" y1="128" x2="260" y2="128" stroke="#0d766e" stroke-width="1.8" />
        <text x="174" y="121" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10.5" font-weight="700" fill="#0d766e">−√D/2a</text>
        <text x="235" y="121" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10.5" font-weight="700" fill="#0d766e">+√D/2a</text>

        <rect x="388" y="20" width="328" height="196" rx="12" fill="#f7f8fa" stroke="#e3e6ed" />
        <rect x="406" y="36" width="292" height="36" rx="8" fill="#ffffff" stroke="#e3e6ed" />
        <text x="552" y="59" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12.5" font-weight="700" fill="#171821">x₁ + x₂ = (−b+√D−b−√D)/(2a) = −b/a</text>
        <rect x="406" y="84" width="292" height="36" rx="8" fill="#fef3ec" stroke="#e06d38" />
        <text x="552" y="107" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12.5" font-weight="700" fill="#c45624">x₁ · x₂ = (b² − D)/(4a²) = c / a</text>
        <rect x="406" y="132" width="292" height="66" rx="9" fill="#1c1e2a" />
        <text x="552" y="159" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="13" font-weight="700" fill="#ffffff">ax² + bx + c = a(x − x₁)(x − x₂)</text>
        <text x="552" y="182" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#86e3d3">x₁² + x₂² = S² − 2P</text>
      </svg>
    `;
    return { title, caption, svg };
  }

  // 6. Nonlinear & Quadratic Systems (Symmetric x+y=s, xy=p)
  if (lessonId === 'nonlinear-and-quadratic-systems') {
    const title = isBg
      ? 'Симетрична система x + y = s, x·y = p: пресичане на права и хипербола'
      : 'Symmetric system x + y = s, x·y = p: intersecting a line and hyperbola';
    const caption = isBg
      ? String.raw`Заместването $y = s - x$ свежда системата до $x^2 - sx + p = 0$; двете пресечни точки $(t_1, t_2)$ и $(t_2, t_1)$ са огледални спрямо $y = x$.`
      : String.raw`Substituting $y = s - x$ gives $x^2 - sx + p = 0$; the two intersections $(t_1, t_2)$ and $(t_2, t_1)$ mirror each other across $y = x$.`;

    const svg = `
      <svg class="mm-proof-svg" viewBox="0 0 740 236" role="img" aria-label="${title}" xmlns="http://www.w3.org/2000/svg">
        <rect width="740" height="236" rx="10" fill="#ffffff" />
        <!-- Axes -->
        <line x1="56" y1="196" x2="346" y2="196" stroke="#626778" stroke-width="1.5" />
        <line x1="76" y1="210" x2="76" y2="26" stroke="#626778" stroke-width="1.5" />
        <!-- Mirror diagonal y = x -->
        <line x1="76" y1="196" x2="268" y2="34" stroke="#9aa0b2" stroke-width="1.4" stroke-dasharray="4 3" />
        <text x="272" y="38" font-family="IBM Plex Mono, monospace" font-size="10.5" fill="#626778">y = x</text>
        <!-- Hyperbola xy = p -->
        <path d="M 102 36 Q 134 146 326 176" fill="none" stroke="#0d766e" stroke-width="2.6" />
        <!-- Line x + y = s -->
        <line x1="90" y1="54" x2="294" y2="206" stroke="#2563eb" stroke-width="2.4" />
        <!-- Two symmetric intersection points -->
        <circle cx="136" cy="88" r="5.8" fill="#e06d38" stroke="#ffffff" stroke-width="1.6" />
        <circle cx="222" cy="152" r="5.8" fill="#e06d38" stroke="#ffffff" stroke-width="1.6" />
        <text x="148" y="82" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#c45624">(t₁, t₂)</text>
        <text x="234" y="148" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#c45624">(t₂, t₁)</text>
        <text x="318" y="166" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="#0d766e">xy = p</text>
        <text x="274" y="208" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="#2563eb">x + y = s</text>

        <rect x="386" y="20" width="330" height="196" rx="12" fill="#f7f8fa" stroke="#e3e6ed" />
        <rect x="404" y="36" width="294" height="36" rx="8" fill="#ffffff" stroke="#e3e6ed" />
        <text x="551" y="59" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#171821">y = s − x  ⇒  x(s − x) = p</text>
        <rect x="404" y="84" width="294" height="36" rx="8" fill="#fef3ec" stroke="#e06d38" />
        <text x="551" y="107" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12.5" font-weight="700" fill="#c45624">x² − sx + p = 0,   D = s² − 4p</text>
        <rect x="404" y="132" width="294" height="66" rx="9" fill="#1c1e2a" />
        <text x="551" y="159" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="13" font-weight="700" fill="#ffffff">(t₁, t₂)  &amp;  (t₂, t₁)</text>
        <text x="551" y="182" text-anchor="middle" font-family="Manrope, sans-serif" font-size="11" font-weight="700" fill="#86e3d3">${isBg ? 'D > 0 (2 т.), D = 0 (допиране), D < 0 (0 т.)' : 'D > 0 (2 pts), D = 0 (tangent), D < 0 (0 pts)'}</text>
      </svg>
    `;
    return { title, caption, svg };
  }

  return null;
}
