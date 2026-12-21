// Visual proof diagrams for Batch 15 (6 core FMI 1st-3rd year university lessons, BG + EN)
export function renderCompleteness15ProofDiagram(lessonId, lang) {
  const isBg = lang !== 'en';

  // 1. Cramer's Rule & Kronecker-Capelli Theorem
  if (lessonId === 'cramers-rule-and-kronecker-capelli-theorem') {
    const title = isBg
      ? 'Теорема на Кронекер-Капели: стълбово пространство Col(A) и ранг на разширената матрица'
      : 'Rouché-Capelli Theorem: column space Col(A) and augmented matrix rank';
    const caption = isBg
      ? String.raw`Системата $A\vec{x} = \vec{b}$ е съвместима точно когато $\vec{b} \in \operatorname{Col}(A)$, тоест добавянето на $\vec{b}$ не увеличава ранга.`
      : String.raw`$A\vec{x} = \vec{b}$ is consistent if and only if $\vec{b} \in \operatorname{Col}(A)$, meaning adjoining $\vec{b}$ does not increase the rank.`;

    const svg = `
      <svg class="mm-proof-svg" viewBox="0 0 740 226" role="img" aria-label="${title}" xmlns="http://www.w3.org/2000/svg">
        <rect x="0" y="0" width="740" height="226" rx="10" fill="#ffffff" />
        <rect x="20" y="16" width="356" height="194" rx="12" fill="#f7f8fa" stroke="#e3e6ed" />
        <!-- Column space plane Col(A) -->
        <polygon points="48,162 246,162 324,108 126,108" fill="#eaf7f5" stroke="#0d766e" stroke-width="1.8" />
        <text x="64" y="152" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#0d766e">Col(A) = span{a₁,…,aₙ}</text>
        <!-- Origin -->
        <circle cx="152" cy="140" r="4" fill="#1c1e2a" />
        <!-- Column vectors a1, a2 -->
        <line x1="152" y1="140" x2="246" y2="132" stroke="#1c1e2a" stroke-width="2.2" />
        <polygon points="252,131 242,127 243,136" fill="#1c1e2a" />
        <text x="256" y="136" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#1c1e2a">a₁</text>
        <line x1="152" y1="140" x2="206" y2="116" stroke="#1c1e2a" stroke-width="2.2" />
        <polygon points="212,113 201,113 206,121" fill="#1c1e2a" />
        <text x="215" y="114" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#1c1e2a">a₂</text>
        <!-- b_in inside Col(A) -->
        <line x1="152" y1="140" x2="278" y2="118" stroke="#0d766e" stroke-width="2.5" />
        <circle cx="278" cy="118" r="4.2" fill="#0d766e" />
        <text x="284" y="122" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="#0d766e">b ∈ Col(A)</text>
        <!-- b_out outside Col(A) -->
        <line x1="152" y1="140" x2="178" y2="54" stroke="#e06d38" stroke-width="2.5" stroke-dasharray="5 3" />
        <circle cx="178" cy="54" r="4.2" fill="#e06d38" />
        <text x="188" y="54" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="#c45624">b ∉ Col(A)</text>
        <text x="188" y="70" font-family="Manrope, sans-serif" font-size="10.5" fill="#c45624">${isBg ? 'рангът скача: r + 1' : 'rank jumps to r + 1'}</text>

        <rect x="394" y="16" width="326" height="194" rx="12" fill="#f7f8fa" stroke="#e3e6ed" />
        <rect x="412" y="30" width="290" height="36" rx="8" fill="#ffffff" stroke="#e3e6ed" />
        <text x="557" y="53" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#0d766e">rank(A) = rank(A|b) = r ⇔ ∃x</text>
        <rect x="412" y="76" width="290" height="36" rx="8" fill="#fef3ec" stroke="#e06d38" />
        <text x="557" y="99" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#c45624">Δ ≠ 0  ⇒  xⱼ = Δⱼ / Δ  (Cramer)</text>
        <rect x="412" y="122" width="290" height="72" rx="9" fill="#1c1e2a" />
        <text x="557" y="150" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12.5" font-weight="700" fill="#ffffff">r = n: 1 sol   |   r &lt; n: (n−r) params</text>
        <text x="557" y="176" text-anchor="middle" font-family="Manrope, sans-serif" font-size="11.5" font-weight="600" fill="#86e3d3">${isBg ? 'rank(A) < rank(A|b) ⇒ противоречив ред (0…0 | c≠0)' : 'rank(A) < rank(A|b) ⇒ contradictory row (0…0 | c≠0)'}</text>
      </svg>
    `;
    return { title, caption, svg };
  }

  // 2. Quadric Surfaces & Canonical Equations
  if (lessonId === 'quadric-surfaces-and-canonical-equations') {
    const title = isBg
      ? 'Класификация на повърхнините от втора степен чрез знаците на собствените стойности и сеченията'
      : 'Classification of quadric surfaces via eigenvalue signs and plane sections';
    const caption = isBg
      ? String.raw`Диагонализирането на квадратичната форма $Q(\vec{x}) = \vec{x}^T A \vec{x}$ премахва смесените членове и определя типа на повърхнината по знаците $(+,+,+)$, $(+,+,-)$, $(+,-,-)$.`
      : String.raw`Diagonalizing $Q(\vec{x}) = \vec{x}^T A \vec{x}$ removes cross terms and identifies the surface type from eigenvalue signs $(+,+,+)$, $(+,+,-)$, $(+,-,-)$.`;

    const svg = `
      <svg class="mm-proof-svg" viewBox="0 0 740 226" role="img" aria-label="${title}" xmlns="http://www.w3.org/2000/svg">
        <rect x="0" y="0" width="740" height="226" rx="10" fill="#ffffff" />
        <!-- 3 mini quadrics on the left -->
        <rect x="20" y="16" width="356" height="194" rx="12" fill="#f7f8fa" stroke="#e3e6ed" />
        <!-- Ellipsoid -->
        <ellipse cx="86" cy="96" rx="44" ry="28" fill="#eaf7f5" stroke="#0d766e" stroke-width="2" />
        <ellipse cx="86" cy="96" rx="44" ry="9" fill="none" stroke="#0d766e" stroke-width="1.2" stroke-dasharray="3 2" />
        <text x="86" y="148" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="#0d766e">(+, +, +)</text>
        <text x="86" y="168" text-anchor="middle" font-family="Manrope, sans-serif" font-size="10.5" fill="#1c1e2a">${isBg ? 'Елипсоид' : 'Ellipsoid'}</text>
        <!-- One-sheet hyperboloid -->
        <path d="M 170 62 Q 186 98 170 134" fill="none" stroke="#e06d38" stroke-width="2.2" />
        <path d="M 226 62 Q 210 98 226 134" fill="none" stroke="#e06d38" stroke-width="2.2" />
        <ellipse cx="198" cy="62" rx="28" ry="6" fill="none" stroke="#e06d38" stroke-width="1.4" />
        <ellipse cx="198" cy="134" rx="28" ry="6" fill="none" stroke="#e06d38" stroke-width="1.4" />
        <line x1="176" y1="64" x2="220" y2="132" stroke="#9da2b3" stroke-width="1.2" />
        <line x1="220" y1="64" x2="176" y2="132" stroke="#9da2b3" stroke-width="1.2" />
        <text x="198" y="152" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="#c45624">(+, +, −)</text>
        <text x="198" y="168" text-anchor="middle" font-family="Manrope, sans-serif" font-size="10.5" fill="#1c1e2a">${isBg ? '1-полов хип.' : '1-sheet hyp.'}</text>
        <!-- Saddle -->
        <path d="M 272 78 Q 312 126 352 78" fill="none" stroke="#2563eb" stroke-width="2.2" />
        <path d="M 284 128 Q 312 68 340 128" fill="none" stroke="#2563eb" stroke-width="1.8" stroke-dasharray="4 2" />
        <text x="312" y="152" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="#2563eb">(+, −, 0)</text>
        <text x="312" y="168" text-anchor="middle" font-family="Manrope, sans-serif" font-size="10.5" fill="#1c1e2a">${isBg ? 'Седло' : 'Saddle'}</text>

        <rect x="394" y="16" width="326" height="194" rx="12" fill="#f7f8fa" stroke="#e3e6ed" />
        <rect x="412" y="30" width="290" height="36" rx="8" fill="#ffffff" stroke="#e3e6ed" />
        <text x="557" y="53" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#1c1e2a">A = Q Λ Qᵀ  (Q ортогонална)</text>
        <rect x="412" y="76" width="290" height="36" rx="8" fill="#fef3ec" stroke="#e06d38" />
        <text x="557" y="99" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#c45624">λ₁u² + λ₂v² + λ₃w² + линейни = 0</text>
        <rect x="412" y="122" width="290" height="72" rx="9" fill="#1c1e2a" />
        <text x="557" y="150" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#ffffff">x²/a² ± y²/b² ± z²/c² = 1  |  z = x²/p ± y²/q</text>
        <text x="557" y="176" text-anchor="middle" font-family="Manrope, sans-serif" font-size="11.5" font-weight="600" fill="#86e3d3">${isBg ? 'Еднополовият хиперболоид и седлото са праволинейни' : 'One-sheet hyperboloid and saddle are doubly ruled'}</text>
      </svg>
    `;
    return { title, caption, svg };
  }

  // 3. Triple Integrals: Cylindrical & Spherical Coordinates
  if (lessonId === 'triple-integrals-cylindrical-and-spherical-coordinates') {
    const title = isBg
      ? 'Елемент на обема dV в цилиндрични и сферични координати'
      : 'Volume element dV in cylindrical and spherical coordinates';
    const caption = isBg
      ? String.raw`Якобианът измерва локалното разтягане на обема: $dV = r\,dr\,d\theta\,dz$ за цилиндрични и $dV = \rho^2\sin\varphi\,d\rho\,d\varphi\,d\theta$ за сферични координати.`
      : String.raw`The Jacobian measures local volume scaling: $dV = r\,dr\,d\theta\,dz$ in cylindrical and $dV = \rho^2\sin\varphi\,d\rho\,d\varphi\,d\theta$ in spherical coordinates.`;

    const svg = `
      <svg class="mm-proof-svg" viewBox="0 0 740 226" role="img" aria-label="${title}" xmlns="http://www.w3.org/2000/svg">
        <rect x="0" y="0" width="740" height="226" rx="10" fill="#ffffff" />
        <rect x="20" y="16" width="356" height="194" rx="12" fill="#f7f8fa" stroke="#e3e6ed" />
        <!-- Spherical coordinate axes & volume wedge -->
        <line x1="176" y1="172" x2="176" y2="34" stroke="#626778" stroke-width="1.6" />
        <line x1="176" y1="172" x2="72" y2="196" stroke="#626778" stroke-width="1.6" />
        <line x1="176" y1="172" x2="328" y2="172" stroke="#626778" stroke-width="1.6" />
        <text x="184" y="42" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#1c1e2a">z</text>
        <text x="328" y="164" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#1c1e2a">y</text>
        <text x="64" y="192" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#1c1e2a">x</text>
        <!-- Vector rho -->
        <line x1="176" y1="172" x2="262" y2="82" stroke="#e06d38" stroke-width="2.5" />
        <circle cx="262" cy="82" r="4.5" fill="#e06d38" />
        <text x="208" y="114" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#c45624">ρ</text>
        <!-- Drop to xy plane -->
        <line x1="262" y1="82" x2="262" y2="172" stroke="#0d766e" stroke-width="1.6" stroke-dasharray="4 3" />
        <line x1="176" y1="172" x2="262" y2="172" stroke="#0d766e" stroke-width="2" />
        <text x="218" y="188" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="#0d766e">r = ρ sinφ</text>
        <!-- Angle phi arc -->
        <path d="M 176 120 A 52 52 0 0 1 213 134" fill="none" stroke="#2563eb" stroke-width="2" />
        <text x="196" y="112" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#2563eb">φ</text>
        <!-- Small spherical cell dV -->
        <polygon points="256,74 282,66 290,90 264,98" fill="rgba(224,109,56,0.22)" stroke="#e06d38" stroke-width="1.8" />
        <text x="304" y="84" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="#c45624">dV</text>

        <rect x="394" y="16" width="326" height="194" rx="12" fill="#f7f8fa" stroke="#e3e6ed" />
        <rect x="412" y="30" width="290" height="36" rx="8" fill="#ffffff" stroke="#e3e6ed" />
        <text x="557" y="53" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#0d766e">${isBg ? 'Цилиндрични:' : 'Cylindrical:'}  dV = r dr dθ dz</text>
        <rect x="412" y="76" width="290" height="36" rx="8" fill="#fef3ec" stroke="#e06d38" />
        <text x="557" y="99" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#c45624">${isBg ? 'Сферични:' : 'Spherical:'}  dV = ρ² sinφ dρ dφ dθ</text>
        <rect x="412" y="122" width="290" height="72" rx="9" fill="#1c1e2a" />
        <text x="557" y="150" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#ffffff">dρ · (ρ dφ) · (ρ sinφ dθ) = ρ² sinφ</text>
        <text x="557" y="176" text-anchor="middle" font-family="Manrope, sans-serif" font-size="11.5" font-weight="600" fill="#86e3d3">${isBg ? 'Три взаимно перпендикулярни ръба на елементарната кутия' : 'Three orthogonal edge lengths of the spherical box'}</text>
      </svg>
    `;
    return { title, caption, svg };
  }

  // 4. Surface Integrals, Divergence & Stokes' Theorems
  if (lessonId === 'surface-integrals-stokes-and-divergence-theorems') {
    const title = isBg
      ? 'Теорема на Гаус-Остроградски (обем ⇄ граница) и теорема на Стокс (повърхнина ⇄ контур)'
      : 'Divergence Theorem (volume ⇄ boundary) and Stokes’ Theorem (surface ⇄ boundary curve)';
    const caption = isBg
      ? String.raw`Вътрешните потоци и циркулации между съседни клетки се унищожават взаимно, оставяйки само граничния поток или граничната циркулация.`
      : String.raw`Interior fluxes and circulations between adjacent cells cancel pairwise, leaving only the net boundary flux or boundary circulation.`;

    const svg = `
      <svg class="mm-proof-svg" viewBox="0 0 740 226" role="img" aria-label="${title}" xmlns="http://www.w3.org/2000/svg">
        <rect x="0" y="0" width="740" height="226" rx="10" fill="#ffffff" />
        <rect x="20" y="16" width="356" height="194" rx="12" fill="#f7f8fa" stroke="#e3e6ed" />
        <!-- Subdivided cube showing cancellation on shared interior face -->
        <rect x="54" y="64" width="116" height="96" rx="6" fill="rgba(13,118,110,0.12)" stroke="#0d766e" stroke-width="2" />
        <rect x="170" y="64" width="116" height="96" rx="6" fill="rgba(224,109,56,0.12)" stroke="#e06d38" stroke-width="2" />
        <line x1="170" y1="64" x2="170" y2="160" stroke="#1c1e2a" stroke-width="2.4" stroke-dasharray="4 3" />
        <!-- Opposite normal arrows cancelling -->
        <line x1="140" y1="100" x2="164" y2="100" stroke="#0d766e" stroke-width="2.4" />
        <polygon points="168,100 159,95 159,105" fill="#0d766e" />
        <line x1="200" y1="124" x2="176" y2="124" stroke="#e06d38" stroke-width="2.4" />
        <polygon points="172,124 181,119 181,129" fill="#e06d38" />
        <text x="170" y="50" text-anchor="middle" font-family="Manrope, sans-serif" font-size="11" font-weight="700" fill="#1c1e2a">${isBg ? 'Вътрешни потоци = 0' : 'Interior fluxes cancel'}</text>
        <!-- Outer boundary arrows -->
        <line x1="54" y1="112" x2="32" y2="112" stroke="#0d766e" stroke-width="2.4" />
        <polygon points="28,112 37,107 37,117" fill="#0d766e" />
        <line x1="286" y1="112" x2="310" y2="112" stroke="#e06d38" stroke-width="2.4" />
        <polygon points="314,112 305,107 305,117" fill="#e06d38" />
        <text x="170" y="186" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#1c1e2a">Σ Φ_cell = Φ_∂Ω</text>

        <rect x="394" y="16" width="326" height="194" rx="12" fill="#f7f8fa" stroke="#e3e6ed" />
        <rect x="412" y="30" width="290" height="36" rx="8" fill="#ffffff" stroke="#e3e6ed" />
        <text x="557" y="53" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#0d766e">∬_∂Ω F·dS = ∭_Ω div(F) dV</text>
        <rect x="412" y="76" width="290" height="36" rx="8" fill="#fef3ec" stroke="#e06d38" />
        <text x="557" y="99" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#c45624">∮_∂S F·dr = ∬_S rot(F)·dS</text>
        <rect x="412" y="122" width="290" height="72" rx="9" fill="#1c1e2a" />
        <text x="557" y="150" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#ffffff">div(rot F) = 0   |   rot(grad f) = 0</text>
        <text x="557" y="176" text-anchor="middle" font-family="Manrope, sans-serif" font-size="11.5" font-weight="600" fill="#86e3d3">${isBg ? 'Обобщена теорема на Стокс: ∫_Ω dω = ∫_∂Ω ω' : 'Generalized Stokes’ Theorem: ∫_Ω dω = ∫_∂Ω ω'}</text>
      </svg>
    `;
    return { title, caption, svg };
  }

  // 5. Linear Diophantine Equations & Mobius Inversion
  if (lessonId === 'linear-diophantine-equations-and-mobius-inversion') {
    const title = isBg
      ? 'Решетъчни решения на ax + by = c и анулиране на сумата Σ_{d|n} μ(d)'
      : 'Lattice solutions of ax + by = c and cancellation of Σ_{d|n} μ(d)';
    const caption = isBg
      ? String.raw`Разширеният алгоритъм на Евклид намира частното решение $(x_0, y_0)$, а обръщането на Мьобиус използва тъждеството $\mu * 1 = \varepsilon$.`
      : String.raw`The Extended Euclidean Algorithm finds a particular solution $(x_0, y_0)$, while Möbius inversion rests on the convolution identity $\mu * 1 = \varepsilon$.`;

    const svg = `
      <svg class="mm-proof-svg" viewBox="0 0 740 226" role="img" aria-label="${title}" xmlns="http://www.w3.org/2000/svg">
        <rect x="0" y="0" width="740" height="226" rx="10" fill="#ffffff" />
        <rect x="20" y="16" width="356" height="194" rx="12" fill="#f7f8fa" stroke="#e3e6ed" />
        <!-- Lattice grid + line ax + by = c -->
        <line x1="54" y1="168" x2="344" y2="168" stroke="#cfd3df" stroke-width="1.2" />
        <line x1="94" y1="36" x2="94" y2="192" stroke="#cfd3df" stroke-width="1.2" />
        <line x1="56" y1="54" x2="340" y2="184" stroke="#0d766e" stroke-width="2.4" />
        <!-- Equally spaced integer points -->
        <circle cx="96" cy="72" r="5" fill="#1c1e2a" />
        <circle cx="176" cy="109" r="5.5" fill="#e06d38" />
        <circle cx="256" cy="146" r="5" fill="#1c1e2a" />
        <circle cx="336" cy="182" r="5" fill="#1c1e2a" />
        <!-- Step vector (+b/d, -a/d) -->
        <line x1="176" y1="109" x2="256" y2="109" stroke="#2563eb" stroke-width="1.8" stroke-dasharray="4 3" />
        <line x1="256" y1="109" x2="256" y2="146" stroke="#2563eb" stroke-width="1.8" stroke-dasharray="4 3" />
        <text x="216" y="102" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="#2563eb">+b/d</text>
        <text x="278" y="132" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="#2563eb">−a/d</text>
        <text x="176" y="96" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="#c45624">(x₀, y₀)</text>

        <rect x="394" y="16" width="326" height="194" rx="12" fill="#f7f8fa" stroke="#e3e6ed" />
        <rect x="412" y="30" width="290" height="36" rx="8" fill="#ffffff" stroke="#e3e6ed" />
        <text x="557" y="53" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#0d766e">ax + by = c  ⇔  gcd(a, b) | c</text>
        <rect x="412" y="76" width="290" height="36" rx="8" fill="#fef3ec" stroke="#e06d38" />
        <text x="557" y="99" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#c45624">Σ_{d|n} μ(d) = (1 − 1)ᵏ = 0  (n &gt; 1)</text>
        <rect x="412" y="122" width="290" height="72" rx="9" fill="#1c1e2a" />
        <text x="557" y="150" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#ffffff">g = f * 1  ⇔  f = g * μ</text>
        <text x="557" y="176" text-anchor="middle" font-family="Manrope, sans-serif" font-size="11.5" font-weight="600" fill="#86e3d3">${isBg ? 'Следствие: φ(n) = Σ_{d|n} μ(d)·(n/d)' : 'Corollary: φ(n) = Σ_{d|n} μ(d)·(n/d)'}</text>
      </svg>
    `;
    return { title, caption, svg };
  }

  // 6. Covariance, Correlation & Linear Regression
  if (lessonId === 'covariance-correlation-and-linear-regression') {
    const title = isBg
      ? 'Неравенство на Коши-Шварц |ρ| ≤ 1 и разлагане на дисперсията SST = SSR + SSE'
      : 'Cauchy-Schwarz bound |ρ| ≤ 1 and variance decomposition SST = SSR + SSE';
    const caption = isBg
      ? String.raw`Центрираните вектори $\tilde{x}$ и $\tilde{y}$ сключват ъгъл $\theta$ с $\cos\theta = r$, а регресионната права е ортогоналната проекция с $R^2 = r^2 = \cos^2\theta$.`
      : String.raw`Centered data vectors $\tilde{x}$ and $\tilde{y}$ form angle $\theta$ with $\cos\theta = r$, and OLS regression is the orthogonal projection giving $R^2 = r^2 = \cos^2\theta$.`;

    const svg = `
      <svg class="mm-proof-svg" viewBox="0 0 740 226" role="img" aria-label="${title}" xmlns="http://www.w3.org/2000/svg">
        <rect x="0" y="0" width="740" height="226" rx="10" fill="#ffffff" />
        <rect x="20" y="16" width="356" height="194" rx="12" fill="#f7f8fa" stroke="#e3e6ed" />
        <!-- Geometric right triangle of centered vectors -->
        <circle cx="72" cy="172" r="4" fill="#1c1e2a" />
        <line x1="72" y1="172" x2="318" y2="172" stroke="#1c1e2a" stroke-width="2.4" />
        <line x1="72" y1="172" x2="272" y2="56" stroke="#0d766e" stroke-width="2.6" />
        <line x1="272" y1="56" x2="272" y2="172" stroke="#e06d38" stroke-width="2.4" stroke-dasharray="5 3" />
        <rect x="262" y="162" width="10" height="10" fill="none" stroke="#1c1e2a" stroke-width="1.4" />
        <path d="M 122 172 A 50 50 0 0 0 115 147" fill="none" stroke="#2563eb" stroke-width="2" />
        <text x="130" y="158" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#2563eb">θ</text>
        <text x="172" y="192" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#1c1e2a">ŷ − ȳ  (SSR)</text>
        <text x="150" y="102" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#0d766e">y − ȳ  (SST)</text>
        <text x="282" y="118" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#c45624">e (SSE)</text>

        <rect x="394" y="16" width="326" height="194" rx="12" fill="#f7f8fa" stroke="#e3e6ed" />
        <rect x="412" y="30" width="290" height="36" rx="8" fill="#ffffff" stroke="#e3e6ed" />
        <text x="557" y="53" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#2563eb">r = cos θ = Cov(X,Y) / (σ_X σ_Y) ∈ [−1,1]</text>
        <rect x="412" y="76" width="290" height="36" rx="8" fill="#fef3ec" stroke="#e06d38" />
        <text x="557" y="99" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#c45624">b = s_xy / s_x²,   a = ȳ − b x̄</text>
        <rect x="412" y="122" width="290" height="72" rx="9" fill="#1c1e2a" />
        <text x="557" y="150" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12.5" font-weight="700" fill="#ffffff">SST = SSR + SSE   ⇒   R² = r²</text>
        <text x="557" y="176" text-anchor="middle" font-family="Manrope, sans-serif" font-size="11.5" font-weight="600" fill="#86e3d3">${isBg ? 'Остатъците e са ортогонални на регресионната права' : 'Residuals e are orthogonal to the regression line'}</text>
      </svg>
    `;
    return { title, caption, svg };
  }

  return null;
}
