// Visual proof diagrams for Batch 14 (6 core FMI 1st-3rd year university lessons, BG + EN)
export function renderCompleteness14ProofDiagram(lessonId, lang) {
  const isBg = lang !== 'en';

  // 1. Cross & Scalar Triple Product, Volume & Skew Lines
  if (lessonId === 'cross-product-triple-product-and-skew-lines') {
    const title = isBg
      ? 'Разстояние между кръстосани прави чрез смесено и векторно произведение'
      : 'Distance between skew lines via scalar triple and cross products';
    const caption = isBg
      ? String.raw`Общият перпендикуляр $\vec{n} = \vec{v}_1 \times \vec{v}_2$ проектира $\overrightarrow{P_1 P_2}$ върху височината $d = \frac{V}{S_{\text{осн}}}$ между двете успоредни равнини.`
      : String.raw`The common normal $\vec{n} = \vec{v}_1 \times \vec{v}_2$ projects $\overrightarrow{P_1 P_2}$ onto the altitude $d = \frac{V}{S_{\text{base}}}$ between the parallel planes.`;

    const svg = `
      <svg class="mm-proof-svg" viewBox="0 0 740 226" role="img" aria-label="${title}" xmlns="http://www.w3.org/2000/svg">
        <rect x="0" y="0" width="740" height="226" rx="10" fill="#ffffff" />
        <rect x="20" y="16" width="356" height="194" rx="12" fill="#f7f8fa" stroke="#e3e6ed" />
        <!-- Bottom plane Pi1 -->
        <polygon points="54,174 252,174 316,136 118,136" fill="#eaf7f5" stroke="#0d766e" stroke-width="1.6" />
        <!-- Top plane Pi2 -->
        <polygon points="54,96 252,96 316,58 118,58" fill="rgba(224,109,56,0.12)" stroke="#e06d38" stroke-width="1.6" />
        <!-- Line l1 in bottom plane -->
        <line x1="68" y1="164" x2="278" y2="150" stroke="#1c1e2a" stroke-width="2.4" />
        <circle cx="122" cy="160" r="4.2" fill="#1c1e2a" />
        <text x="108" y="176" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="#1c1e2a">P₁</text>
        <text x="284" y="154" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#1c1e2a">ℓ₁</text>
        <!-- Line l2 in top plane -->
        <line x1="126" y1="90" x2="292" y2="66" stroke="#e06d38" stroke-width="2.4" />
        <circle cx="222" cy="76" r="4.2" fill="#e06d38" />
        <text x="228" y="69" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="#c45624">P₂</text>
        <text x="298" y="68" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#c45624">ℓ₂</text>
        <!-- Vector P1P2 -->
        <line x1="122" y1="160" x2="222" y2="76" stroke="#626778" stroke-width="1.8" stroke-dasharray="5 3" />
        <!-- Altitude d perpendicular between planes -->
        <line x1="222" y1="154" x2="222" y2="76" stroke="#2563eb" stroke-width="2.6" />
        <rect x="214" y="146" width="8" height="8" fill="none" stroke="#2563eb" stroke-width="1.4" />
        <text x="232" y="122" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#2563eb">d</text>
        <!-- Normal n = v1 x v2 -->
        <line x1="88" y1="158" x2="88" y2="104" stroke="#0d766e" stroke-width="2.4" />
        <polygon points="88,98 83,108 93,108" fill="#0d766e" />
        <text x="80" y="118" text-anchor="end" font-family="IBM Plex Mono, monospace" font-size="10.5" font-weight="700" fill="#0d766e">n = v₁×v₂</text>

        <rect x="394" y="16" width="326" height="194" rx="12" fill="#f7f8fa" stroke="#e3e6ed" />
        <rect x="412" y="30" width="290" height="36" rx="8" fill="#ffffff" stroke="#e3e6ed" />
        <text x="557" y="53" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#0d766e">n = v₁ × v₂  ⇒  S_base = ‖n‖</text>
        <rect x="412" y="76" width="290" height="36" rx="8" fill="#fef3ec" stroke="#e06d38" />
        <text x="557" y="99" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#c45624">V = |P₁P₂ · (v₁ × v₂)|</text>
        <rect x="412" y="122" width="290" height="72" rx="9" fill="#1c1e2a" />
        <text x="557" y="150" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12.5" font-weight="700" fill="#ffffff">d(ℓ₁, ℓ₂) = |[P₁P₂, v₁, v₂]| / ‖v₁ × v₂‖</text>
        <text x="557" y="176" text-anchor="middle" font-family="Manrope, sans-serif" font-size="11.5" font-weight="600" fill="#86e3d3">${isBg ? 'd = 0 ⇔ правите лежат в една равнина и се пресичат' : 'd = 0 ⇔ lines are coplanar and intersect'}</text>
      </svg>
    `;
    return { title, caption, svg };
  }

  // 2. Linear Operators, Kernel, Image & Change of Basis
  if (lessonId === 'linear-operators-kernel-image-and-change-of-basis') {
    const title = isBg
      ? 'Теорема за ранга и дефекта и комутативна диаграма за смяна на базиса'
      : 'Rank–Nullity decomposition and change-of-basis commutative diagram';
    const caption = isBg
      ? String.raw`Базисът на $V$ се разделя на $k$ вектора в ядрото $\ker T$ (които отиват в $\vec{0}$) и $r = n - k$ вектора, чиито образи образуват базис на $\operatorname{im} T$.`
      : String.raw`A basis of $V$ splits into $k$ kernel vectors mapped to $\vec{0}$ and $r = n - k$ vectors whose images form a basis of $\operatorname{im} T$.`;

    const svg = `
      <svg class="mm-proof-svg" viewBox="0 0 740 226" role="img" aria-label="${title}" xmlns="http://www.w3.org/2000/svg">
        <rect x="0" y="0" width="740" height="226" rx="10" fill="#ffffff" />
        <rect x="20" y="16" width="356" height="194" rx="12" fill="#f7f8fa" stroke="#e3e6ed" />
        <!-- Domain V -->
        <rect x="38" y="34" width="128" height="158" rx="12" fill="#ffffff" stroke="#1c1e2a" stroke-width="1.8" />
        <text x="102" y="54" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#1c1e2a">V (dim = n)</text>
        <rect x="48" y="64" width="108" height="52" rx="8" fill="#fef3ec" stroke="#e06d38" />
        <text x="102" y="85" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#c45624">ker T</text>
        <text x="102" y="104" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10.5" fill="#626778">u₁,…,uₖ (k)</text>
        <rect x="48" y="126" width="108" height="54" rx="8" fill="#eaf7f5" stroke="#0d766e" />
        <text x="102" y="148" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="#0d766e">w₁,…,wᵣ</text>
        <text x="102" y="167" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10.5" fill="#626778">r = n − k</text>
        <!-- Codomain W -->
        <rect x="234" y="34" width="126" height="158" rx="12" fill="#ffffff" stroke="#1c1e2a" stroke-width="1.8" />
        <text x="297" y="54" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#1c1e2a">W</text>
        <circle cx="297" cy="90" r="14" fill="#fef3ec" stroke="#e06d38" stroke-width="1.8" />
        <text x="297" y="94" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#c45624">0</text>
        <rect x="244" y="122" width="106" height="58" rx="8" fill="#eff6ff" stroke="#2563eb" />
        <text x="297" y="145" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#2563eb">im T</text>
        <text x="297" y="166" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10.5" fill="#626778">T(w₁),…,T(wᵣ)</text>
        <!-- Arrows -->
        <line x1="158" y1="90" x2="278" y2="90" stroke="#e06d38" stroke-width="2" stroke-dasharray="5 3" />
        <line x1="158" y1="153" x2="240" y2="153" stroke="#0d766e" stroke-width="2.2" />
        <text x="200" y="82" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10.5" font-weight="700" fill="#c45624">T = 0</text>
        <text x="200" y="145" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10.5" font-weight="700" fill="#0d766e">T (bij.)</text>

        <rect x="394" y="16" width="326" height="194" rx="12" fill="#f7f8fa" stroke="#e3e6ed" />
        <rect x="412" y="30" width="290" height="36" rx="8" fill="#ffffff" stroke="#e3e6ed" />
        <text x="557" y="53" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#1c1e2a">dim(ker T) + dim(im T) = dim V</text>
        <rect x="412" y="76" width="290" height="36" rx="8" fill="#fef3ec" stroke="#e06d38" />
        <text x="557" y="99" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#c45624">x = P x'   ⇒   A' = P⁻¹ A P</text>
        <rect x="412" y="122" width="290" height="72" rx="9" fill="#1c1e2a" />
        <text x="557" y="150" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#ffffff">det A' = det A,   tr A' = tr A</text>
        <text x="557" y="176" text-anchor="middle" font-family="Manrope, sans-serif" font-size="11.5" font-weight="600" fill="#86e3d3">${isBg ? 'Един и същ оператор в два различни базиса' : 'Same linear operator in two different bases'}</text>
      </svg>
    `;
    return { title, caption, svg };
  }

  // 3. Power Series, Radius & Uniform Convergence
  if (lessonId === 'power-series-radius-and-uniform-convergence') {
    const title = isBg
      ? 'Интервал на сходимост (−R, R) и равномерна сходимост по Вайерщрас'
      : 'Interval of convergence (−R, R) and uniform convergence via Weierstrass M-test';
    const caption = isBg
      ? String.raw`Върху всеки затворен подинтервал $[-r, r] \subset (-R, R)$ членовете се мажорират от $M q^n$ ($q = r/|x_1| < 1$), гарантирайки равномерна сходимост.`
      : String.raw`On every closed $[-r, r] \subset (-R, R)$, terms are dominated by $M q^n$ ($q = r/|x_1| < 1$), guaranteeing uniform convergence.`;

    const svg = `
      <svg class="mm-proof-svg" viewBox="0 0 740 226" role="img" aria-label="${title}" xmlns="http://www.w3.org/2000/svg">
        <rect x="0" y="0" width="740" height="226" rx="10" fill="#ffffff" />
        <rect x="20" y="16" width="356" height="194" rx="12" fill="#f7f8fa" stroke="#e3e6ed" />
        <!-- Convergence interval band -->
        <rect x="82" y="34" width="232" height="156" fill="rgba(13,118,110,0.08)" />
        <rect x="114" y="34" width="168" height="156" fill="rgba(37,99,235,0.09)" />
        <line x1="40" y1="126" x2="356" y2="126" stroke="#1c1e2a" stroke-width="1.6" />
        <line x1="198" y1="34" x2="198" y2="190" stroke="#9da2b3" stroke-width="1.2" />
        <line x1="82" y1="34" x2="82" y2="190" stroke="#0d766e" stroke-width="1.8" stroke-dasharray="4 3" />
        <line x1="314" y1="34" x2="314" y2="190" stroke="#0d766e" stroke-width="1.8" stroke-dasharray="4 3" />
        <!-- Exact curve and polynomial approximation -->
        <path d="M 88 148 Q 198 118, 286 58" fill="none" stroke="#1c1e2a" stroke-width="2.4" />
        <path d="M 54 182 Q 198 122, 342 42" fill="none" stroke="#e06d38" stroke-width="2.2" stroke-dasharray="6 3" />
        <circle cx="114" cy="126" r="4" fill="#2563eb" />
        <circle cx="282" cy="126" r="4" fill="#2563eb" />
        <text x="82" y="203" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10.5" font-weight="700" fill="#0d766e">−R</text>
        <text x="114" y="143" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10.5" font-weight="700" fill="#2563eb">−r</text>
        <text x="282" y="143" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10.5" font-weight="700" fill="#2563eb">+r</text>
        <text x="314" y="203" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10.5" font-weight="700" fill="#0d766e">+R</text>
        <text x="198" y="48" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10.5" font-weight="700" fill="#2563eb">S_N ⇉ S on [−r, r]</text>

        <rect x="394" y="16" width="326" height="194" rx="12" fill="#f7f8fa" stroke="#e3e6ed" />
        <rect x="412" y="30" width="290" height="36" rx="8" fill="#ffffff" stroke="#e3e6ed" />
        <text x="557" y="53" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#1c1e2a">|aₙ x₁ⁿ| ≤ M   ⇒   |aₙ xⁿ| ≤ M qⁿ</text>
        <rect x="412" y="76" width="290" height="36" rx="8" fill="#fef3ec" stroke="#e06d38" />
        <text x="557" y="99" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#c45624">q = r / |x₁| &lt; 1  ⇒  Σ M qⁿ &lt; ∞</text>
        <rect x="412" y="122" width="290" height="72" rx="9" fill="#1c1e2a" />
        <text x="557" y="150" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#ffffff">R = 1 / lim sup |aₙ|^(1/n)</text>
        <text x="557" y="176" text-anchor="middle" font-family="Manrope, sans-serif" font-size="11.5" font-weight="600" fill="#86e3d3">${isBg ? 'Вайерщрас M-тест: равномерна сходимост на [−r, r]' : 'Weierstrass M-test: uniform convergence on [−r, r]'}</text>
      </svg>
    `;
    return { title, caption, svg };
  }

  // 4. Jacobian & Implicit Function Theorem
  if (lessonId === 'jacobian-and-implicit-function-theorem') {
    const title = isBg
      ? 'Теорема за неявната функция: правоъгълник U, градиент ∇F и допирателна'
      : 'Implicit Function Theorem: local box U, gradient ∇F, and tangent line';
    const caption = isBg
      ? String.raw`В правоъгълника $U$, където $F_y > 0$, кривата $F(x, y) = 0$ пресича всяка вертикала точно веднъж и определя гладка функция $y = \varphi(x)$ с $\varphi' = -F_x/F_y$.`
      : String.raw`Inside box $U$ where $F_y > 0$, the level curve $F(x, y) = 0$ crosses each vertical slice once, defining $y = \varphi(x)$ with $\varphi' = -F_x/F_y$.`;

    const svg = `
      <svg class="mm-proof-svg" viewBox="0 0 740 226" role="img" aria-label="${title}" xmlns="http://www.w3.org/2000/svg">
        <rect x="0" y="0" width="740" height="226" rx="10" fill="#ffffff" />
        <rect x="20" y="16" width="356" height="194" rx="12" fill="#f7f8fa" stroke="#e3e6ed" />
        <!-- Circle F(x,y) = 0 -->
        <circle cx="176" cy="144" r="68" fill="#ffffff" stroke="#1c1e2a" stroke-width="2.2" />
        <!-- Local box U around regular point (x0, y0) -->
        <rect x="176" y="64" width="68" height="48" fill="rgba(13,118,110,0.12)" stroke="#0d766e" stroke-width="1.6" stroke-dasharray="4 3" />
        <!-- Point (x0, y0) at ~55 deg -->
        <circle cx="215" cy="88" r="4.8" fill="#0d766e" />
        <!-- Tangent line -->
        <line x1="168" y1="55" x2="262" y2="121" stroke="#e06d38" stroke-width="2.3" />
        <!-- Gradient normal -->
        <line x1="215" y1="88" x2="242" y2="50" stroke="#2563eb" stroke-width="2.3" />
        <circle cx="242" cy="50" r="3.4" fill="#2563eb" />
        <!-- Critical vertical tangent point -->
        <circle cx="244" cy="144" r="4.2" fill="#e06d38" />
        <line x1="244" y1="116" x2="244" y2="174" stroke="#e06d38" stroke-width="1.6" stroke-dasharray="3 3" />
        <text x="250" y="54" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="#2563eb">∇F = (Fₓ, Fᵧ)</text>
        <text x="254" y="148" font-family="IBM Plex Mono, monospace" font-size="10.5" font-weight="700" fill="#c45624">Fᵧ = 0</text>
        <text x="150" y="76" font-family="IBM Plex Mono, monospace" font-size="10.5" font-weight="700" fill="#0d766e">U</text>

        <rect x="394" y="16" width="326" height="194" rx="12" fill="#f7f8fa" stroke="#e3e6ed" />
        <rect x="412" y="30" width="290" height="36" rx="8" fill="#ffffff" stroke="#e3e6ed" />
        <text x="557" y="53" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#0d766e">F(x₀,y₀)=0,  Fᵧ ≠ 0  ⇒  y = φ(x)</text>
        <rect x="412" y="76" width="290" height="36" rx="8" fill="#fef3ec" stroke="#e06d38" />
        <text x="557" y="99" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#c45624">Fₓ dx + Fᵧ dy = 0  ⇒  φ'(x) = −Fₓ / Fᵧ</text>
        <rect x="412" y="122" width="290" height="72" rx="9" fill="#1c1e2a" />
        <text x="557" y="150" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#ffffff">J = det ∂(u,v)/∂(x,y)  (polar: J = r)</text>
        <text x="557" y="176" text-anchor="middle" font-family="Manrope, sans-serif" font-size="11.5" font-weight="600" fill="#86e3d3">${isBg ? 'J ≠ 0 гарантира локална обратимост и dA = |J| dx dy' : 'J ≠ 0 guarantees local invertibility & dA = |J| dx dy'}</text>
      </svg>
    `;
    return { title, caption, svg };
  }

  // 5. Second-Order Linear ODEs & Characteristic Equation
  if (lessonId === 'second-order-linear-odes-and-characteristic-equation') {
    const title = isBg
      ? 'Трите режима на y″ + py′ + qy = 0 според дискриминантата Δ = p² − 4q'
      : 'Three regimes of y″ + py′ + qy = 0 by discriminant Δ = p² − 4q';
    const caption = isBg
      ? String.raw`Знакът на $\Delta = p^2 - 4q$ разделя решенията на затихващо трептене ($\Delta < 0$), критично затихване ($\Delta = 0$) и апериодичен спад ($\Delta > 0$).`
      : String.raw`The sign of $\Delta = p^2 - 4q$ separates solutions into underdamped waves ($\Delta < 0$), critical damping ($\Delta = 0$), and overdamped decay ($\Delta > 0$).`;

    const underPts = [];
    const critPts = [];
    for (let i = 0; i <= 64; i++) {
      const t = (i / 64) * 6.4;
      const x = 46 + (t / 6.4) * 304;
      const yu = Math.exp(-0.45 * t) * Math.cos(2.4 * t);
      const yc = (1 + 1.5 * t) * Math.exp(-1.5 * t);
      underPts.push(`${x.toFixed(1)},${(116 - yu * 68).toFixed(1)}`);
      critPts.push(`${x.toFixed(1)},${(116 - yc * 68).toFixed(1)}`);
    }

    const svg = `
      <svg class="mm-proof-svg" viewBox="0 0 740 226" role="img" aria-label="${title}" xmlns="http://www.w3.org/2000/svg">
        <rect x="0" y="0" width="740" height="226" rx="10" fill="#ffffff" />
        <rect x="20" y="16" width="356" height="194" rx="12" fill="#f7f8fa" stroke="#e3e6ed" />
        <line x1="46" y1="116" x2="356" y2="116" stroke="#9da2b3" stroke-width="1.3" />
        <line x1="46" y1="34" x2="46" y2="192" stroke="#9da2b3" stroke-width="1.3" />
        <polyline points="${underPts.join(' ')}" fill="none" stroke="#e06d38" stroke-width="2.4" />
        <polyline points="${critPts.join(' ')}" fill="none" stroke="#2563eb" stroke-width="2.2" stroke-dasharray="5 3" />
        <text x="278" y="64" font-family="IBM Plex Mono, monospace" font-size="10.5" font-weight="700" fill="#c45624">Δ &lt; 0</text>
        <text x="278" y="84" font-family="IBM Plex Mono, monospace" font-size="10.5" font-weight="700" fill="#2563eb">Δ = 0</text>

        <rect x="394" y="16" width="326" height="194" rx="12" fill="#f7f8fa" stroke="#e3e6ed" />
        <rect x="412" y="30" width="290" height="36" rx="8" fill="#ffffff" stroke="#e3e6ed" />
        <text x="557" y="53" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#1c1e2a">y = e^(rt)  ⇒  r² + p r + q = 0</text>
        <rect x="412" y="76" width="290" height="36" rx="8" fill="#fef3ec" stroke="#e06d38" />
        <text x="557" y="99" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#c45624">Δ&lt;0: e^(αt)(C₁cos βt + C₂sin βt)</text>
        <rect x="412" y="122" width="290" height="72" rx="9" fill="#1c1e2a" />
        <text x="557" y="150" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#ffffff">Δ=0: (C₁+C₂t)e^(rt) | Δ&gt;0: C₁e^(r₁t)+C₂e^(r₂t)</text>
        <text x="557" y="176" text-anchor="middle" font-family="Manrope, sans-serif" font-size="11.5" font-weight="600" fill="#86e3d3">${isBg ? 'Вронскиан W(y₁, y₂) ≠ 0 ⇒ 2D пространство от решения' : 'Wronskian W(y₁, y₂) ≠ 0 ⇒ 2D solution space'}</text>
      </svg>
    `;
    return { title, caption, svg };
  }

  // 6. Equivalence Relations, Partial Orders & Hasse Diagrams
  if (lessonId === 'equivalence-relations-partial-orders-and-hasse-diagrams') {
    const title = isBg
      ? 'Разбиване на класове на еквивалентност и диаграма на Хасе на D₁₂'
      : 'Equivalence class partition and Hasse diagram of divisor lattice D₁₂';
    const caption = isBg
      ? String.raw`Еквивалентността разбива множеството на непресичащи се класове $[a]$, докато диаграмата на Хасе на $(D_{12}, \mid)$ показва само покриващите ребра $a \lessdot b$.`
      : String.raw`An equivalence relation partitions a set into disjoint classes $[a]$, while the Hasse diagram of $(D_{12}, \mid)$ displays only covering edges $a \lessdot b$.`;

    const svg = `
      <svg class="mm-proof-svg" viewBox="0 0 740 226" role="img" aria-label="${title}" xmlns="http://www.w3.org/2000/svg">
        <rect x="0" y="0" width="740" height="226" rx="10" fill="#ffffff" />
        <rect x="20" y="16" width="356" height="194" rx="12" fill="#f7f8fa" stroke="#e3e6ed" />
        <!-- Hasse diagram for D12 -->
        <line x1="198" y1="184" x2="136" y2="142" stroke="#1c1e2a" stroke-width="1.9" />
        <line x1="198" y1="184" x2="260" y2="142" stroke="#1c1e2a" stroke-width="1.9" />
        <line x1="136" y1="142" x2="108" y2="92" stroke="#1c1e2a" stroke-width="1.9" />
        <line x1="136" y1="142" x2="232" y2="92" stroke="#1c1e2a" stroke-width="1.9" />
        <line x1="260" y1="142" x2="232" y2="92" stroke="#1c1e2a" stroke-width="1.9" />
        <line x1="108" y1="92" x2="198" y2="44" stroke="#1c1e2a" stroke-width="1.9" />
        <line x1="232" y1="92" x2="198" y2="44" stroke="#1c1e2a" stroke-width="1.9" />
        <!-- Nodes -->
        <circle cx="198" cy="184" r="14" fill="#ffffff" stroke="#1c1e2a" stroke-width="1.8" />
        <text x="198" y="188" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#1c1e2a">1</text>
        <circle cx="136" cy="142" r="14" fill="#eaf7f5" stroke="#0d766e" stroke-width="2" />
        <text x="136" y="146" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#0d766e">2</text>
        <circle cx="260" cy="142" r="14" fill="#ffffff" stroke="#1c1e2a" stroke-width="1.8" />
        <text x="260" y="146" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#1c1e2a">3</text>
        <circle cx="108" cy="92" r="14" fill="#fef3ec" stroke="#e06d38" stroke-width="2" />
        <text x="108" y="96" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#c45624">4</text>
        <circle cx="232" cy="92" r="14" fill="#fef3ec" stroke="#e06d38" stroke-width="2" />
        <text x="232" y="96" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#c45624">6</text>
        <circle cx="198" cy="44" r="14" fill="#eff6ff" stroke="#2563eb" stroke-width="2" />
        <text x="198" y="48" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#2563eb">12</text>
        <text x="316" y="54" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10.5" font-weight="700" fill="#2563eb">sup=12</text>
        <text x="316" y="150" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10.5" font-weight="700" fill="#0d766e">inf=2</text>

        <rect x="394" y="16" width="326" height="194" rx="12" fill="#f7f8fa" stroke="#e3e6ed" />
        <rect x="412" y="30" width="290" height="36" rx="8" fill="#ffffff" stroke="#e3e6ed" />
        <text x="557" y="53" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#1c1e2a">[a] ∩ [b] ≠ ∅  ⇒  [a] = [b]</text>
        <rect x="412" y="76" width="290" height="36" rx="8" fill="#fef3ec" stroke="#e06d38" />
        <text x="557" y="99" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#c45624">A = ⊔ [a]  (A / ~)</text>
        <rect x="412" y="122" width="290" height="72" rx="9" fill="#1c1e2a" />
        <text x="557" y="150" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#ffffff">inf(4,6) = 2,   sup(4,6) = 12</text>
        <text x="557" y="176" text-anchor="middle" font-family="Manrope, sans-serif" font-size="11.5" font-weight="600" fill="#86e3d3">${isBg ? 'Хасе: само покриващите ребра a ⋖ b (без преки пътища)' : 'Hasse: covering edges a ⋖ b only (no shortcuts)'}</text>
      </svg>
    `;
    return { title, caption, svg };
  }

  return null;
}
