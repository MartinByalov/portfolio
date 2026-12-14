// Bespoke bilingual SVG proof diagrams for Foundational Math Batch 8 (lessons 139–144)

export function renderCompleteness8ProofDiagram(lessonId, lang) {
  const isBg = lang !== 'en';

  // 1. Direct & Inverse Proportionality: constant slope ratio vs constant hyperbola area
  if (lessonId === 'direct-and-inverse-proportionality') {
    const title = isBg
      ? 'Сравнение на инвариантите: постоянно частно y/x = k срещу постоянно произведение x·y = k'
      : 'Comparing invariants: constant ratio y/x = k vs constant rectangle area x·y = k';
    const caption = isBg
      ? String.raw`При пряката пропорционалност всички точки лежат на права през $(0, 0)$ с еднакъв наклон $k$, а при обратната всяка точка върху хиперболата $y = \frac{k}{x}$ огражда правоъгълник със същото лице $k$.`
      : String.raw`Direct proportionality places all points on a ray through $(0, 0)$ of slope $k$, whereas inverse proportionality makes every point on $y = \frac{k}{x}$ enclose a rectangle of identical area $k$.`;

    const svg = `
      <svg class="mm-proof-svg" viewBox="0 0 740 238" role="img" aria-label="${title}" xmlns="http://www.w3.org/2000/svg">
        <rect width="740" height="238" rx="10" fill="#ffffff" />

        <!-- Left panel: Direct y = kx -->
        <rect x="20" y="18" width="342" height="202" rx="11" fill="#f7f8fa" stroke="#e3e6ed" />
        <text x="191" y="40" text-anchor="middle" font-family="Manrope, sans-serif" font-size="12.5" font-weight="800" fill="#c45624">${isBg ? 'Пряка: y = k · x (y₂/y₁ = x₂/x₁)' : 'Direct: y = k · x (y₂/y₁ = x₂/x₁)'}</text>
        <line x1="56" y1="184" x2="328" y2="184" stroke="#4f566b" stroke-width="1.5" />
        <line x1="56" y1="184" x2="56" y2="54" stroke="#4f566b" stroke-width="1.5" />
        <!-- Similar slope triangles -->
        <polygon points="56,184 156,184 156,134" fill="rgba(224,109,56,0.16)" stroke="#e06d38" stroke-width="1.4" stroke-dasharray="4 3" />
        <polygon points="56,184 276,184 276,74" fill="rgba(224,109,56,0.08)" stroke="#e06d38" stroke-width="1.4" stroke-dasharray="4 3" />
        <line x1="56" y1="184" x2="306" y2="59" stroke="#e06d38" stroke-width="2.8" />
        <circle cx="156" cy="134" r="4.5" fill="#e06d38" stroke="#ffffff" stroke-width="1.5" />
        <circle cx="276" cy="74" r="4.5" fill="#c45624" stroke="#ffffff" stroke-width="1.5" />
        <text x="164" y="130" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="#c45624">(x₁, y₁)</text>
        <text x="242" y="64" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="#c45624">(x₂, y₂)</text>
        <text x="191" y="206" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="800" fill="#1c1e2a">y₁ / x₁ = y₂ / x₂ = k</text>

        <!-- Right panel: Inverse y = k/x -->
        <rect x="378" y="18" width="342" height="202" rx="11" fill="#f7f8fa" stroke="#e3e6ed" />
        <text x="549" y="40" text-anchor="middle" font-family="Manrope, sans-serif" font-size="12.5" font-weight="800" fill="#2d7a6e">${isBg ? 'Обратна: y = k / x (y₂/y₁ = x₁/x₂)' : 'Inverse: y = k / x (y₂/y₁ = x₁/x₂)'}</text>
        <line x1="416" y1="184" x2="692" y2="184" stroke="#4f566b" stroke-width="1.5" />
        <line x1="416" y1="184" x2="416" y2="54" stroke="#4f566b" stroke-width="1.5" />
        <!-- Two equal-area rectangles under hyperbola -->
        <rect x="416" y="76" width="66" height="108" fill="rgba(45,122,110,0.18)" stroke="#2d7a6e" stroke-width="1.5" />
        <rect x="416" y="130" width="132" height="54" fill="rgba(43,92,168,0.15)" stroke="#2b5ca8" stroke-width="1.5" />
        <!-- Hyperbola curve y = 7128 / dx -->
        <path d="M 456 58 Q 492 126 548 130 T 680 166" fill="none" stroke="#2d7a6e" stroke-width="2.8" />
        <circle cx="482" cy="76" r="4.5" fill="#2d7a6e" stroke="#ffffff" stroke-width="1.5" />
        <circle cx="548" cy="130" r="4.5" fill="#2b5ca8" stroke="#ffffff" stroke-width="1.5" />
        <text x="492" y="74" font-family="IBM Plex Mono, monospace" font-size="10.5" font-weight="700" fill="#2d7a6e">(x₁, y₁)</text>
        <text x="556" y="126" font-family="IBM Plex Mono, monospace" font-size="10.5" font-weight="700" fill="#2b5ca8">(2x₁, y₁/2)</text>
        <text x="449" y="114" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="800" fill="#2d7a6e">S=k</text>
        <text x="515" y="162" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="800" fill="#2b5ca8">S=k</text>
        <text x="549" y="206" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="800" fill="#1c1e2a">x₁ · y₁ = x₂ · y₂ = k</text>
      </svg>
    `;
    return { title, caption, svg };
  }

  // 2. Simple & Compound Interest: stacked decomposition showing binomial extra terms
  if (lessonId === 'simple-and-compound-interest') {
    const title = isBg
      ? 'Разлагане на сложната лихва: главница P + проста лихва n·r·P + лихва върху лихвата'
      : 'Compound interest decomposition: principal P + simple interest n·r·P + interest-on-interest';
    const caption = isBg
      ? String.raw`Биномното разлагане $P(1+r)^n = P + nrP + \binom{n}{2}r^2P + \dots$ отделя точно простата лихва от допълнителния „лавинообразен“ слой.`
      : String.raw`Expanding $P(1+r)^n = P + nrP + \binom{n}{2}r^2P + \dots$ cleanly separates simple interest from the compounding bonus layer.`;

    const svg = `
      <svg class="mm-proof-svg" viewBox="0 0 740 238" role="img" aria-label="${title}" xmlns="http://www.w3.org/2000/svg">
        <rect width="740" height="238" rx="10" fill="#ffffff" />

        <!-- Left: Stacked bars for n = 0, 1, 2, 3, 4 -->
        <rect x="20" y="18" width="388" height="202" rx="11" fill="#f7f8fa" stroke="#e3e6ed" />
        <text x="214" y="40" text-anchor="middle" font-family="Manrope, sans-serif" font-size="12" font-weight="800" fill="#1c1e2a">${isBg ? 'Натрупване по години (r = 25% за нагледност)' : 'Year-by-year buildup (r = 25% for clarity)'}</text>
        <line x1="48" y1="186" x2="384" y2="186" stroke="#4f566b" stroke-width="1.5" />

        <!-- n=0 -->
        <rect x="64" y="136" width="44" height="50" fill="#cfd6e3" stroke="#626778" />
        <text x="86" y="165" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10.5" font-weight="800" fill="#1c1e2a">P</text>
        <text x="86" y="204" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10.5" fill="#626778">n=0</text>

        <!-- n=1 -->
        <rect x="128" y="136" width="44" height="50" fill="#cfd6e3" stroke="#626778" />
        <rect x="128" y="121" width="44" height="15" fill="#eef7f5" stroke="#2d7a6e" />
        <text x="150" y="204" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10.5" fill="#626778">n=1</text>

        <!-- n=2 -->
        <rect x="192" y="136" width="44" height="50" fill="#cfd6e3" stroke="#626778" />
        <rect x="192" y="106" width="44" height="30" fill="#eef7f5" stroke="#2d7a6e" />
        <rect x="192" y="99" width="44" height="7" fill="#fef3ec" stroke="#e06d38" />
        <text x="214" y="204" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10.5" fill="#626778">n=2</text>

        <!-- n=3 -->
        <rect x="256" y="136" width="44" height="50" fill="#cfd6e3" stroke="#626778" />
        <rect x="256" y="91" width="44" height="45" fill="#eef7f5" stroke="#2d7a6e" />
        <rect x="256" y="72" width="44" height="19" fill="#fef3ec" stroke="#e06d38" />
        <text x="278" y="204" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10.5" fill="#626778">n=3</text>

        <!-- n=4 -->
        <rect x="320" y="136" width="44" height="50" fill="#cfd6e3" stroke="#626778" />
        <rect x="320" y="76" width="44" height="60" fill="#eef7f5" stroke="#2d7a6e" />
        <rect x="320" y="48" width="44" height="28" fill="#fef3ec" stroke="#e06d38" />
        <text x="342" y="66" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="9.5" font-weight="800" fill="#c45624">+Δ</text>
        <text x="342" y="204" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10.5" font-weight="700" fill="#1c1e2a">n=4</text>

        <!-- Right: Algebraic proof card -->
        <rect x="424" y="18" width="296" height="202" rx="11" fill="#f7f8fa" stroke="#e3e6ed" />
        <text x="572" y="42" text-anchor="middle" font-family="Manrope, sans-serif" font-size="12" font-weight="800" fill="#1c1e2a">${isBg ? 'Биномно предимство (n ≥ 2)' : 'Binomial Advantage (n ≥ 2)'}</text>
        <rect x="440" y="56" width="264" height="38" rx="7" fill="#eef7f5" stroke="#2d7a6e" />
        <text x="572" y="80" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="800" fill="#2d7a6e">Sₙ = P + n·r·P</text>
        <rect x="440" y="104" width="264" height="44" rx="7" fill="#fef3ec" stroke="#e06d38" />
        <text x="572" y="123" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="800" fill="#c45624">Cₙ = P(1+r)ⁿ = Sₙ + C(n,2)r²P + …</text>
        <text x="572" y="140" text-anchor="middle" font-family="Manrope, sans-serif" font-size="10" font-weight="700" fill="#c45624">${isBg ? 'Всеки допълнителен член е > 0' : 'Every higher binomial term is > 0'}</text>
        <rect x="440" y="158" width="264" height="46" rx="7" fill="#1c1e2a" />
        <text x="572" y="178" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="800" fill="#86e3d3">Cₙ &gt; Sₙ  (n ≥ 2, r &gt; 0)</text>
        <text x="572" y="195" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10" font-weight="600" fill="#cfd3df">${isBg ? 'Удвояване ≈ 72 / p год.' : 'Doubling ≈ 72 / p yrs'}</text>
      </svg>
    `;
    return { title, caption, svg };
  }

  // 3. Compass & Straightedge Constructions: bisector rhombus SSS proof
  if (lessonId === 'compass-and-straightedge-constructions') {
    const title = isBg
      ? 'Доказателство чрез ромба APBQ и трети признак за еднаквост (SSS)'
      : 'Proof via the bisector rhombus APBQ and SSS triangle congruence';
    const caption = isBg
      ? String.raw`Равните радиуси $AP = BP = AQ = BQ = R$ затварят ромб, чиито диагонали се разполовяват взаимно под прав ъгъл ($AM = MB,\, PQ \perp AB$).`
      : String.raw`Equal compass radii $AP = BP = AQ = BQ = R$ form a rhombus whose diagonals bisect each other at $90^\circ$ ($AM = MB,\, PQ \perp AB$).`;

    const svg = `
      <svg class="mm-proof-svg" viewBox="0 0 740 238" role="img" aria-label="${title}" xmlns="http://www.w3.org/2000/svg">
        <rect width="740" height="238" rx="10" fill="#ffffff" />

        <!-- Left: Rhombus APBQ with compass arcs -->
        <rect x="20" y="18" width="356" height="202" rx="11" fill="#f7f8fa" stroke="#e3e6ed" />
        <!-- Dashed arcs -->
        <path d="M 198 38 A 118 118 0 0 1 198 200" fill="none" stroke="#e06d38" stroke-width="1.5" stroke-dasharray="5 3" />
        <path d="M 198 38 A 118 118 0 0 0 198 200" fill="none" stroke="#2d7a6e" stroke-width="1.5" stroke-dasharray="5 3" />
        <!-- Rhombus APBQ -->
        <polygon points="104,119 198,48 292,119 198,190" fill="rgba(45,122,110,0.09)" stroke="#1c1e2a" stroke-width="2" />
        <!-- Diagonals AB and PQ -->
        <line x1="104" y1="119" x2="292" y2="119" stroke="#1c1e2a" stroke-width="2.4" />
        <line x1="198" y1="32" x2="198" y2="206" stroke="#2b5ca8" stroke-width="2.5" />
        <!-- Right angle box -->
        <rect x="198" y="107" width="12" height="12" fill="none" stroke="#2b5ca8" stroke-width="1.6" />
        <!-- Points -->
        <circle cx="104" cy="119" r="4.5" fill="#e06d38" /><text x="88" y="123" font-family="IBM Plex Mono, monospace" font-size="12.5" font-weight="800" fill="#1c1e2a">A</text>
        <circle cx="292" cy="119" r="4.5" fill="#2d7a6e" /><text x="302" y="123" font-family="IBM Plex Mono, monospace" font-size="12.5" font-weight="800" fill="#1c1e2a">B</text>
        <circle cx="198" cy="48" r="4.5" fill="#c45624" /><text x="208" y="47" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="800" fill="#c45624">P</text>
        <circle cx="198" cy="190" r="4.5" fill="#c45624" /><text x="208" y="200" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="800" fill="#c45624">Q</text>
        <circle cx="198" cy="119" r="3.8" fill="#2b5ca8" /><text x="182" y="136" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="800" fill="#2b5ca8">M</text>
        <text x="142" y="76" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="#c45624">R</text>
        <text x="250" y="76" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="#2d7a6e">R</text>

        <!-- Right: 3-step congruence proof -->
        <rect x="394" y="18" width="326" height="202" rx="11" fill="#f7f8fa" stroke="#e3e6ed" />
        <text x="557" y="42" text-anchor="middle" font-family="Manrope, sans-serif" font-size="12" font-weight="800" fill="#1c1e2a">${isBg ? 'Верига на доказателството' : 'Congruence Proof Chain'}</text>
        <rect x="412" y="54" width="290" height="42" rx="7" fill="#fef3ec" stroke="#e06d38" />
        <text x="557" y="73" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="800" fill="#c45624">1) △APQ ≅ △BPQ (SSS: R, R, PQ)</text>
        <text x="557" y="89" text-anchor="middle" font-family="Manrope, sans-serif" font-size="10" font-weight="700" fill="#626778">⇒ ∠APQ = ∠BPQ</text>
        <rect x="412" y="106" width="290" height="42" rx="7" fill="#eef7f5" stroke="#2d7a6e" />
        <text x="557" y="125" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="800" fill="#2d7a6e">2) △APM ≅ △BPM (SAS)</text>
        <text x="557" y="141" text-anchor="middle" font-family="Manrope, sans-serif" font-size="10" font-weight="700" fill="#626778">⇒ AM = BM  &amp;  ∠AMP = ∠BMP</text>
        <rect x="412" y="158" width="290" height="46" rx="7" fill="#1c1e2a" />
        <text x="557" y="178" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="800" fill="#86e3d3">∠AMP = 180° / 2 = 90°</text>
        <text x="572" y="195" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10.5" font-weight="600" fill="#cfd3df">PQ ⊥ AB,   AM = MB</text>
      </svg>
    `;
    return { title, caption, svg };
  }

  // 4. Thales's Theorem & Midsegment: equal-area shear triangles + trapezoid diagonal split
  if (lessonId === 'thales-theorem-and-midsegment') {
    const title = isBg
      ? 'Доказателство на Талес чрез равни лица на триъгълници и средна отсечка в трапец'
      : 'Area proof of Thales’s theorem and trapezoid midsegment diagonal split';
    const caption = isBg
      ? String.raw`Триъгълниците $\triangle AA'B$ и $\triangle AA'B'$ имат обща основа $AA'$ и еднаква височина между успоредните прави $AA' \parallel BB'$, затова имат равни лица.`
      : String.raw`Triangles $\triangle AA'B$ and $\triangle AA'B'$ share base $AA'$ and lie between parallels $AA' \parallel BB'$, so their areas are equal.`;

    const svg = `
      <svg class="mm-proof-svg" viewBox="0 0 740 238" role="img" aria-label="${title}" xmlns="http://www.w3.org/2000/svg">
        <rect width="740" height="238" rx="10" fill="#ffffff" />

        <!-- Left: Thales equal-area shear proof -->
        <rect x="20" y="18" width="356" height="202" rx="11" fill="#f7f8fa" stroke="#e3e6ed" />
        <text x="198" y="40" text-anchor="middle" font-family="Manrope, sans-serif" font-size="12" font-weight="800" fill="#1c1e2a">${isBg ? 'Равни лица между AA′ ∥ BB′' : 'Equal areas between AA′ ∥ BB′'}</text>
        <!-- Rays from O(54,126) -->
        <line x1="54" y1="126" x2="346" y2="54" stroke="#1c1e2a" stroke-width="2" />
        <line x1="54" y1="126" x2="346" y2="196" stroke="#1c1e2a" stroke-width="2" />
        <!-- Equal area shaded triangles AA'B and AA'B' -->
        <polygon points="178,95 178,156 320,60" fill="rgba(224,109,56,0.16)" stroke="#e06d38" stroke-width="1.3" />
        <polygon points="178,95 178,156 320,190" fill="rgba(45,122,110,0.16)" stroke="#2d7a6e" stroke-width="1.3" />
        <!-- Parallels -->
        <line x1="178" y1="78" x2="178" y2="174" stroke="#2b5ca8" stroke-width="2.6" />
        <line x1="320" y1="48" x2="320" y2="202" stroke="#2b5ca8" stroke-width="2.6" />
        <circle cx="54" cy="126" r="4" fill="#1c1e2a" /><text x="38" y="130" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="800" fill="#1c1e2a">O</text>
        <text x="166" y="84" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="800" fill="#2b5ca8">A</text>
        <text x="162" y="172" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="800" fill="#2b5ca8">A′</text>
        <text x="326" y="64" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="800" fill="#c45624">B</text>
        <text x="326" y="196" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="800" fill="#2d7a6e">B′</text>
        <text x="198" y="210" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="800" fill="#1c1e2a">S(△AA′B) = S(△AA′B′) ⇒ OA/AB = OA′/A′B′</text>

        <!-- Right: Trapezoid diagonal midsegment split -->
        <rect x="394" y="18" width="326" height="202" rx="11" fill="#f7f8fa" stroke="#e3e6ed" />
        <text x="557" y="40" text-anchor="middle" font-family="Manrope, sans-serif" font-size="12" font-weight="800" fill="#1c1e2a">${isBg ? 'Диагоналът дели MN на a/2 + b/2' : 'Diagonal splits MN into a/2 + b/2'}</text>
        <polygon points="440,176 676,176 626,74 490,74" fill="#ffffff" stroke="#1c1e2a" stroke-width="2" />
        <!-- Diagonal AC -->
        <line x1="440" y1="176" x2="626" y2="74" stroke="#626778" stroke-width="1.6" stroke-dasharray="4 3" />
        <!-- Midsegment split at K(533, 125) -->
        <line x1="465" y1="125" x2="533" y2="125" stroke="#2d7a6e" stroke-width="3.2" />
        <line x1="533" y1="125" x2="651" y2="125" stroke="#e06d38" stroke-width="3.2" />
        <circle cx="533" cy="125" r="4" fill="#1c1e2a" />
        <text x="558" y="66" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="800" fill="#2d7a6e">b</text>
        <text x="558" y="192" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="800" fill="#c45624">a</text>
        <text x="498" y="117" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="800" fill="#2d7a6e">b/2</text>
        <text x="594" y="117" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="800" fill="#c45624">a/2</text>
        <text x="557" y="211" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="800" fill="#1c1e2a">MN = b/2 + a/2 = (a + b) / 2</text>
      </svg>
    `;
    return { title, caption, svg };
  }

  // 5. Linear Functions & Graphs: constant slope triangles + sign flip at x0 = -b/a
  if (lessonId === 'linear-functions-and-graphs') {
    const title = isBg
      ? 'Доказателство за постоянния наклон Δy/Δx = a и смяната на знака при x₀ = −b/a'
      : 'Proof of constant slope Δy/Δx = a and sign change across x₀ = −b/a';
    const caption = isBg
      ? String.raw`За всеки две точки по $y = ax + b$ отношението $\frac{y_2 - y_1}{x_2 - x_1} = a$ е едно и също, а наклонът определя монотонността и знака около нулата $x_0 = -\frac{b}{a}$.`
      : String.raw`Any two points on $y = ax + b$ share the exact ratio $\frac{y_2 - y_1}{x_2 - x_1} = a$, which controls monotonicity and the sign flip across $x_0 = -\frac{b}{a}$.`;

    const svg = `
      <svg class="mm-proof-svg" viewBox="0 0 740 238" role="img" aria-label="${title}" xmlns="http://www.w3.org/2000/svg">
        <rect width="740" height="238" rx="10" fill="#ffffff" />

        <!-- Left: Coordinate plane with two similar slope steps -->
        <rect x="20" y="18" width="376" height="202" rx="11" fill="#f7f8fa" stroke="#e3e6ed" />
        <line x1="48" y1="150" x2="374" y2="150" stroke="#4f566b" stroke-width="1.5" />
        <line x1="128" y1="32" x2="128" y2="206" stroke="#4f566b" stroke-width="1.5" />
        <!-- Line y = ax + b -->
        <line x1="66" y1="196" x2="352" y2="42" stroke="#e06d38" stroke-width="3" />
        <!-- Step 1 -->
        <polyline points="128,162 202,162 202,122" fill="none" stroke="#2b5ca8" stroke-width="2" stroke-dasharray="4 3" />
        <text x="165" y="176" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10.5" font-weight="700" fill="#2b5ca8">Δx</text>
        <text x="220" y="146" font-family="IBM Plex Mono, monospace" font-size="10.5" font-weight="700" fill="#2b5ca8">a·Δx</text>
        <!-- Step 2 -->
        <polyline points="202,122 276,122 276,82" fill="none" stroke="#2d7a6e" stroke-width="2" stroke-dasharray="4 3" />
        <text x="239" y="136" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10.5" font-weight="700" fill="#2d7a6e">Δx</text>
        <text x="294" y="106" font-family="IBM Plex Mono, monospace" font-size="10.5" font-weight="700" fill="#2d7a6e">a·Δx</text>
        <!-- Intercepts -->
        <circle cx="128" cy="162" r="4.5" fill="#e06d38" stroke="#ffffff" stroke-width="1.5" />
        <text x="92" y="170" font-family="IBM Plex Mono, monospace" font-size="10.5" font-weight="800" fill="#c45624">(0, b)</text>
        <circle cx="151" cy="150" r="4.5" fill="#2d7a6e" stroke="#ffffff" stroke-width="1.5" />
        <text x="150" y="138" font-family="IBM Plex Mono, monospace" font-size="10.5" font-weight="800" fill="#2d7a6e">x₀ = −b/a</text>

        <!-- Right: Algebraic proof steps -->
        <rect x="414" y="18" width="306" height="202" rx="11" fill="#f7f8fa" stroke="#e3e6ed" />
        <text x="567" y="42" text-anchor="middle" font-family="Manrope, sans-serif" font-size="12" font-weight="800" fill="#1c1e2a">${isBg ? 'Алгебрична проверка' : 'Algebraic Verification'}</text>
        <rect x="430" y="54" width="274" height="44" rx="7" fill="#fef3ec" stroke="#e06d38" />
        <text x="567" y="73" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="800" fill="#c45624">f(x₂) − f(x₁) = a(x₂ − x₁)</text>
        <text x="567" y="90" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10.5" font-weight="700" fill="#626778">⇒ Δy / Δx = a (const)</text>
        <rect x="430" y="108" width="274" height="42" rx="7" fill="#eef7f5" stroke="#2d7a6e" />
        <text x="567" y="126" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="800" fill="#2d7a6e">a &gt; 0 ↗ ${isBg ? 'расте' : 'inc'}   |   a &lt; 0 ↘ ${isBg ? 'намалява' : 'dec'}</text>
        <text x="567" y="142" text-anchor="middle" font-family="Manrope, sans-serif" font-size="10" font-weight="700" fill="#626778">${isBg ? 'Две прави са успоредни ⇔ a₁ = a₂' : 'Two lines are parallel ⇔ a₁ = a₂'}</text>
        <rect x="430" y="158" width="274" height="46" rx="7" fill="#1c1e2a" />
        <text x="567" y="178" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="800" fill="#86e3d3">ax + b = 0 ⇔ x₀ = −b / a</text>
        <text x="567" y="195" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10" font-weight="600" fill="#cfd3df">${isBg ? 'Лице с осите: S = |x₀ · b| / 2' : 'Axis triangle area: S = |x₀ · b| / 2'}</text>
      </svg>
    `;
    return { title, caption, svg };
  }

  // 6. Quadratic Functions & Parabolas: completing-the-square shift & mirror symmetry
  if (lessonId === 'quadratic-functions-and-parabolas') {
    const title = isBg
      ? 'Доказателство за върховия вид a(x − x₀)² + y₀, екстремума и симетрията'
      : 'Proof of vertex form a(x − x₀)² + y₀, extremum, and mirror symmetry';
    const caption = isBg
      ? String.raw`Отделянето на точен квадрат превръща $ax^2 + bx + c$ в $a(x - x_0)^2 + y_0$: понеже $(x - x_0)^2 \ge 0$, върхът $V(x_0, y_0)$ е единственият екстремум, а точките $x_0 \pm t$ имат еднакви ординати.`
      : String.raw`Completing the square turns $ax^2 + bx + c$ into $a(x - x_0)^2 + y_0$: since $(x - x_0)^2 \ge 0$, vertex $V(x_0, y_0)$ is the unique extremum and $x_0 \pm t$ share identical heights.`;

    const pts = [];
    for (let i = 0; i <= 50; i++) {
      const u = -2.2 + (i / 50) * 4.4;
      const sx = 210 + u * 54;
      const sy = 178 - u * u * 28;
      pts.push(`${sx.toFixed(1)},${sy.toFixed(1)}`);
    }

    const svg = `
      <svg class="mm-proof-svg" viewBox="0 0 740 238" role="img" aria-label="${title}" xmlns="http://www.w3.org/2000/svg">
        <rect width="740" height="238" rx="10" fill="#ffffff" />

        <!-- Left: Symmetric parabola with vertex & mirror chord -->
        <rect x="20" y="18" width="366" height="202" rx="11" fill="#f7f8fa" stroke="#e3e6ed" />
        <line x1="46" y1="150" x2="366" y2="150" stroke="#4f566b" stroke-width="1.4" />
        <line x1="94" y1="32" x2="94" y2="206" stroke="#4f566b" stroke-width="1.4" />
        <!-- Axis of symmetry x = x0 -->
        <line x1="210" y1="34" x2="210" y2="206" stroke="#2b5ca8" stroke-width="1.8" stroke-dasharray="5 4" />
        <!-- Parabola -->
        <polyline points="${pts.join(' ')}" fill="none" stroke="#e06d38" stroke-width="3" />
        <!-- Mirror chord at u = ±1.4 (sy = 178 - 1.96*28 = 123.1) -->
        <line x1="134.4" y1="123" x2="285.6" y2="123" stroke="#2d7a6e" stroke-width="1.8" stroke-dasharray="4 3" />
        <circle cx="134.4" cy="123" r="4.5" fill="#2d7a6e" stroke="#ffffff" stroke-width="1.5" />
        <circle cx="285.6" cy="123" r="4.5" fill="#2d7a6e" stroke="#ffffff" stroke-width="1.5" />
        <text x="172" y="115" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10.5" font-weight="800" fill="#2d7a6e">−t</text>
        <text x="248" y="115" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10.5" font-weight="800" fill="#2d7a6e">+t</text>
        <!-- Vertex -->
        <circle cx="210" cy="178" r="5.2" fill="#c45624" stroke="#ffffff" stroke-width="1.8" />
        <text x="210" y="198" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="800" fill="#c45624">V(x₀, y₀)</text>
        <text x="216" y="46" font-family="IBM Plex Mono, monospace" font-size="10.5" font-weight="700" fill="#2b5ca8">x = x₀</text>

        <!-- Right: Completing-the-square steps -->
        <rect x="404" y="18" width="316" height="202" rx="11" fill="#f7f8fa" stroke="#e3e6ed" />
        <text x="562" y="42" text-anchor="middle" font-family="Manrope, sans-serif" font-size="12" font-weight="800" fill="#1c1e2a">${isBg ? 'Отделяне на точен квадрат' : 'Completing the Square'}</text>
        <rect x="420" y="54" width="284" height="40" rx="7" fill="#fef3ec" stroke="#e06d38" />
        <text x="562" y="79" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="800" fill="#c45624">f(x) = a(x + b/2a)² − D/4a</text>
        <rect x="420" y="104" width="284" height="44" rx="7" fill="#eef7f5" stroke="#2d7a6e" />
        <text x="562" y="123" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="800" fill="#2d7a6e">(x − x₀)² ≥ 0  ⇒  V = (−b/2a, −D/4a)</text>
        <text x="562" y="140" text-anchor="middle" font-family="Manrope, sans-serif" font-size="10" font-weight="700" fill="#626778">f(x₀ − t) = a·t² + y₀ = f(x₀ + t)</text>
        <rect x="420" y="158" width="284" height="46" rx="7" fill="#1c1e2a" />
        <text x="562" y="178" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="800" fill="#86e3d3">D &gt; 0: 2 ${isBg ? 'нули' : 'zeros'} | D = 0: 1 | D &lt; 0: 0</text>
        <text x="562" y="195" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10" font-weight="600" fill="#cfd3df">a &gt; 0 → min y₀   |   a &lt; 0 → max y₀</text>
      </svg>
    `;
    return { title, caption, svg };
  }

  return null;
}
