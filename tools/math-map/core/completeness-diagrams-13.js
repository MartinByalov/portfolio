// Visual proof diagrams for Batch 13 (6 core FMI 1st-3rd year university lessons, BG + EN)
export function renderCompleteness13ProofDiagram(lessonId, lang) {
  const isBg = lang !== 'en';

  // 1. Menelaus & Ceva Theorems
  if (lessonId === 'menelaus-and-ceva-theorems') {
    const title = isBg
      ? 'Теорема на Менелай с помощна успоредна права CK ∥ ℓ'
      : 'Menelaus’s theorem via auxiliary parallel line CK ∥ ℓ';
    const caption = isBg
      ? String.raw`Успоредната права $CK \parallel \ell$ превръща $\frac{CE}{EA}$ и $\frac{BD}{DC}$ в отношения по правата $AB$, които се съкращават до $1$.`
      : String.raw`Drawing $CK \parallel \ell$ maps $\frac{CE}{EA}$ and $\frac{BD}{DC}$ onto line $AB$, where all helper segments cancel to $1$.`;

    const svg = `
      <svg class="mm-proof-svg" viewBox="0 0 740 226" role="img" aria-label="${title}" xmlns="http://www.w3.org/2000/svg">
        <rect x="0" y="0" width="740" height="226" rx="10" fill="#ffffff" />
        <rect x="20" y="16" width="356" height="194" rx="12" fill="#f7f8fa" stroke="#e3e6ed" />
        <polygon points="56,176 206,176 118,44" fill="#ffffff" stroke="#1c1e2a" stroke-width="2.2" stroke-linejoin="round" />
        <line x1="206" y1="176" x2="348" y2="176" stroke="#626778" stroke-width="1.6" stroke-dasharray="5 4" />
        <line x1="68" y1="112.4" x2="348" y2="179.6" stroke="#e06d38" stroke-width="2.4" />
        <line x1="206" y1="176" x2="71.2" y2="143.6" stroke="#2563eb" stroke-width="2.2" stroke-dasharray="6 4" />
        <circle cx="83.9" cy="116.6" r="4.5" fill="#0d766e" />
        <circle cx="182.2" cy="140.2" r="4.5" fill="#e06d38" />
        <circle cx="331.4" cy="176" r="4.5" fill="#e06d38" />
        <circle cx="71.2" cy="143.6" r="4.2" fill="#2563eb" />
        <text x="118" y="34" text-anchor="middle" font-family="Manrope, sans-serif" font-size="12.5" font-weight="800" fill="#1c1e2a">A</text>
        <text x="44" y="186" font-family="Manrope, sans-serif" font-size="12.5" font-weight="800" fill="#1c1e2a">B</text>
        <text x="206" y="195" text-anchor="middle" font-family="Manrope, sans-serif" font-size="12.5" font-weight="800" fill="#1c1e2a">C</text>
        <text x="68" y="110" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#0d766e">F</text>
        <text x="192" y="133" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#c45624">E</text>
        <text x="332" y="195" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#c45624">D</text>
        <text x="55" y="148" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#2563eb">K</text>
        <text x="134" y="168" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="#2563eb">CK ∥ ℓ</text>

        <rect x="394" y="16" width="326" height="194" rx="12" fill="#f7f8fa" stroke="#e3e6ed" />
        <rect x="412" y="30" width="290" height="36" rx="8" fill="#ffffff" stroke="#e3e6ed" />
        <text x="557" y="53" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#2563eb">CK ∥ ℓ  ⇒  CE/EA = KF/FA</text>
        <rect x="412" y="76" width="290" height="36" rx="8" fill="#fef3ec" stroke="#e06d38" />
        <text x="557" y="99" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#c45624">CK ∥ DF  ⇒  BD/DC = BF/FK</text>
        <rect x="412" y="122" width="290" height="72" rx="9" fill="#1c1e2a" />
        <text x="557" y="150" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#ffffff">(AF/FB)·(BD/DC)·(CE/EA) = 1</text>
        <text x="557" y="176" text-anchor="middle" font-family="Manrope, sans-serif" font-size="11.5" font-weight="600" fill="#86e3d3">${isBg ? 'Менелай (колинеарност) ⇔ Чева (конкурентност)' : 'Menelaus (collinear) ⇔ Ceva (concurrent)'}</text>
      </svg>
    `;
    return { title, caption, svg };
  }

  // 2. Sequences, Bolzano-Weierstrass & Cauchy Criterion
  if (lessonId === 'sequences-bolzano-weierstrass-and-cauchy') {
    const title = isBg
      ? 'Вложени отсечки на Болцано-Вайерщрас и критерий на Коши'
      : 'Bolzano-Weierstrass nested intervals and Cauchy criterion';
    const caption = isBg
      ? String.raw`Разполовяването на $[-M, M]$ изгражда свиващи се интервали $[u_k, v_k]$ с дължина $\frac{2M}{2^k} \to 0$, улавящи сходяща подредица $a_{n_k} \to L$.`
      : String.raw`Repeated bisection of $[-M, M]$ shrinks $[u_k, v_k]$ with length $\frac{2M}{2^k} \to 0$, trapping a convergent subsequence $a_{n_k} \to L$.`;

    const svg = `
      <svg class="mm-proof-svg" viewBox="0 0 740 226" role="img" aria-label="${title}" xmlns="http://www.w3.org/2000/svg">
        <rect x="0" y="0" width="740" height="226" rx="10" fill="#ffffff" />
        <rect x="20" y="16" width="356" height="194" rx="12" fill="#f7f8fa" stroke="#e3e6ed" />
        <line x1="44" y1="62" x2="352" y2="62" stroke="#1c1e2a" stroke-width="3" />
        <text x="44" y="50" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="#1c1e2a">u₀ = −M</text>
        <text x="352" y="50" text-anchor="end" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="#1c1e2a">v₀ = +M</text>
        <line x1="198" y1="104" x2="352" y2="104" stroke="#2563eb" stroke-width="3.5" />
        <text x="198" y="92" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="#2563eb">[u₁, v₁] (∞)</text>
        <line x1="198" y1="146" x2="275" y2="146" stroke="#0d766e" stroke-width="4" />
        <text x="198" y="134" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="#0d766e">[u₂, v₂]</text>
        <line x1="236" y1="184" x2="275" y2="184" stroke="#e06d38" stroke-width="4.5" />
        <circle cx="256" cy="184" r="5" fill="#e06d38" />
        <text x="256" y="172" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#c45624">L</text>

        <rect x="394" y="16" width="326" height="194" rx="12" fill="#f7f8fa" stroke="#e3e6ed" />
        <rect x="412" y="30" width="290" height="36" rx="8" fill="#ffffff" stroke="#e3e6ed" />
        <text x="557" y="53" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#1c1e2a">vₖ − uₖ = 2M / 2ᵏ → 0</text>
        <rect x="412" y="76" width="290" height="36" rx="8" fill="#fef3ec" stroke="#e06d38" />
        <text x="557" y="99" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#c45624">|aₙₖ − L| ≤ 2M / 2ᵏ → 0</text>
        <rect x="412" y="122" width="290" height="72" rx="9" fill="#1c1e2a" />
        <text x="557" y="149" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#ffffff">|aₙ − L| ≤ |aₙ − aₙₖ| + |aₙₖ − L|</text>
        <text x="557" y="175" text-anchor="middle" font-family="Manrope, sans-serif" font-size="11.5" font-weight="600" fill="#86e3d3">${isBg ? 'Редица на Коши в ℝ ⇔ сходяща редица' : 'Cauchy in ℝ ⇔ convergent sequence'}</text>
      </svg>
    `;
    return { title, caption, svg };
  }

  // 3. Multivariable Extrema & Hessian
  if (lessonId === 'multivariable-extrema-and-hessian') {
    const title = isBg
      ? 'Класификация по матрицата на Хесе: минимум, максимум и седло'
      : 'Hessian classification: minimum, maximum, and saddle point';
    const caption = isBg
      ? String.raw`Допълването до точен квадрат $Q(h, k) = \frac{1}{A}[(Ah + Bk)^2 + \Delta k^2]$ отделя знака на $\Delta = AC - B^2$ и на $A = f_{xx}$.`
      : String.raw`Completing the square $Q(h, k) = \frac{1}{A}[(Ah + Bk)^2 + \Delta k^2]$ isolates the signs of $\Delta = AC - B^2$ and $A = f_{xx}$.`;

    const svg = `
      <svg class="mm-proof-svg" viewBox="0 0 740 226" role="img" aria-label="${title}" xmlns="http://www.w3.org/2000/svg">
        <rect x="0" y="0" width="740" height="226" rx="10" fill="#ffffff" />
        <rect x="20" y="18" width="170" height="190" rx="12" fill="#eaf7f5" stroke="#a7e2d9" />
        <ellipse cx="105" cy="108" rx="56" ry="38" fill="none" stroke="#0d766e" stroke-width="2" />
        <ellipse cx="105" cy="108" rx="34" ry="22" fill="none" stroke="#0d766e" stroke-width="2" />
        <circle cx="105" cy="108" r="4.5" fill="#0d766e" />
        <text x="105" y="44" text-anchor="middle" font-family="Manrope, sans-serif" font-size="12" font-weight="800" fill="#0d766e">${isBg ? 'Минимум / Макс' : 'Min / Max'}</text>
        <text x="105" y="184" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#0d766e">Δ &gt; 0</text>

        <rect x="204" y="18" width="170" height="190" rx="12" fill="#fef3ec" stroke="#f3c4ab" />
        <line x1="234" y1="68" x2="344" y2="148" stroke="#9aa0b2" stroke-width="1.3" stroke-dasharray="4 3" />
        <line x1="234" y1="148" x2="344" y2="68" stroke="#9aa0b2" stroke-width="1.3" stroke-dasharray="4 3" />
        <path d="M 238 78 Q 274 108 238 138" fill="none" stroke="#e06d38" stroke-width="2.2" />
        <path d="M 340 78 Q 304 108 340 138" fill="none" stroke="#e06d38" stroke-width="2.2" />
        <path d="M 256 64 Q 289 96 322 64" fill="none" stroke="#2563eb" stroke-width="2.2" />
        <path d="M 256 152 Q 289 120 322 152" fill="none" stroke="#2563eb" stroke-width="2.2" />
        <circle cx="289" cy="108" r="4.5" fill="#1c1e2a" />
        <text x="289" y="44" text-anchor="middle" font-family="Manrope, sans-serif" font-size="12" font-weight="800" fill="#c45624">${isBg ? 'Седлова точка' : 'Saddle point'}</text>
        <text x="289" y="184" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#c45624">Δ &lt; 0</text>

        <rect x="392" y="18" width="328" height="190" rx="12" fill="#f7f8fa" stroke="#e3e6ed" />
        <rect x="410" y="34" width="292" height="38" rx="8" fill="#ffffff" stroke="#e3e6ed" />
        <text x="556" y="58" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#1c1e2a">Q = (1/A)[(Ah + Bk)² + Δk²]</text>
        <rect x="410" y="84" width="292" height="38" rx="8" fill="#fef3ec" stroke="#e06d38" />
        <text x="556" y="108" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#c45624">Δ = fₓₓ·fᵧᵧ − (fₓᵧ)²</text>
        <rect x="410" y="134" width="292" height="58" rx="9" fill="#1c1e2a" />
        <text x="556" y="159" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#86e3d3">Δ&gt;0, A&gt;0: min  |  Δ&gt;0, A&lt;0: max</text>
        <text x="556" y="179" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11" fill="#f3a683">Δ &lt; 0: ${isBg ? 'седлова точка (без екстремум)' : 'saddle point (no extremum)'}</text>
      </svg>
    `;
    return { title, caption, svg };
  }

  // 4. Partial Fractions & Arc Length
  if (lessonId === 'rational-integrals-and-arc-length') {
    const title = isBg
      ? 'Извеждане на формулата за дължина на дъга чрез Питагор и Лагранж'
      : 'Deriving arc length via Pythagoras and the Mean Value Theorem';
    const caption = isBg
      ? String.raw`Всяка хорда $\sqrt{(\Delta x_k)^2 + (\Delta y_k)^2}$ се превръща чрез $\Delta y_k = f'(\xi_k)\Delta x_k$ в римановата сума за $\int_a^b \sqrt{1 + (f'(x))^2}\,dx$.`
      : String.raw`Each chord $\sqrt{(\Delta x_k)^2 + (\Delta y_k)^2}$ turns via $\Delta y_k = f'(\xi_k)\Delta x_k$ into the Riemann sum for $\int_a^b \sqrt{1 + (f'(x))^2}\,dx$.`;

    const svg = `
      <svg class="mm-proof-svg" viewBox="0 0 740 226" role="img" aria-label="${title}" xmlns="http://www.w3.org/2000/svg">
        <rect x="0" y="0" width="740" height="226" rx="10" fill="#ffffff" />
        <rect x="20" y="16" width="356" height="194" rx="12" fill="#f7f8fa" stroke="#e3e6ed" />
        <line x1="44" y1="184" x2="354" y2="184" stroke="#626778" stroke-width="1.4" />
        <line x1="56" y1="30" x2="56" y2="192" stroke="#626778" stroke-width="1.4" />
        <path d="M 74 168 Q 190 150 330 46" fill="none" stroke="#9aa0b2" stroke-width="2" stroke-dasharray="4 3" />
        <polyline points="74,168 158,148 244,108 330,46" fill="none" stroke="#e06d38" stroke-width="2.6" />
        <line x1="158" y1="148" x2="244" y2="148" stroke="#2563eb" stroke-width="2" />
        <line x1="244" y1="148" x2="244" y2="108" stroke="#0d766e" stroke-width="2" />
        <rect x="234" y="138" width="10" height="10" fill="none" stroke="#1c1e2a" stroke-width="1.2" />
        <circle cx="158" cy="148" r="4" fill="#1c1e2a" />
        <circle cx="244" cy="108" r="4" fill="#1c1e2a" />
        <text x="200" y="164" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#2563eb">Δxₖ</text>
        <text x="254" y="132" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#0d766e">Δyₖ</text>
        <text x="190" y="114" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#c45624">dsₖ</text>

        <rect x="394" y="16" width="326" height="194" rx="12" fill="#f7f8fa" stroke="#e3e6ed" />
        <rect x="412" y="30" width="290" height="36" rx="8" fill="#ffffff" stroke="#e3e6ed" />
        <text x="557" y="53" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#1c1e2a">dsₖ = √((Δxₖ)² + (Δyₖ)²)</text>
        <rect x="412" y="76" width="290" height="36" rx="8" fill="#fef3ec" stroke="#e06d38" />
        <text x="557" y="99" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#c45624">Δyₖ = f′(ξₖ)·Δxₖ   (MVT)</text>
        <rect x="412" y="122" width="290" height="72" rx="9" fill="#1c1e2a" />
        <text x="557" y="150" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12.5" font-weight="700" fill="#86e3d3">L = ∫ √(1 + (f′(x))²) dx</text>
        <text x="557" y="175" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11" fill="#cfd3df">∫ R(x)/Q(x) dx = Σ Aᵢ ln|x − xᵢ| + …</text>
      </svg>
    `;
    return { title, caption, svg };
  }

  // 5. Wilson's Theorem & Quadratic Residues
  if (lessonId === 'wilson-theorem-and-quadratic-residues') {
    const title = isBg
      ? 'Сдвояване на обратните по Уилсън и разцепване на квадратичните остатъци'
      : 'Wilson inverse pairing and quadratic residue splitting mod p';
    const caption = isBg
      ? String.raw`По прост модул $p = 7$ двойките $(2,4)$ и $(3,5)$ дават произведение $1$, оставяйки $(7-1)! \equiv 6 \equiv -1$, а квадратите $\{1, 2, 4\}$ са точно половината остатъци.`
      : String.raw`Modulo $p = 7$, inverse pairs $(2,4)$ and $(3,5)$ multiply to $1$, leaving $6! \equiv -1$, while squares $\{1, 2, 4\}$ form exactly half the residues.`;

    const svg = `
      <svg class="mm-proof-svg" viewBox="0 0 740 226" role="img" aria-label="${title}" xmlns="http://www.w3.org/2000/svg">
        <rect x="0" y="0" width="740" height="226" rx="10" fill="#ffffff" />
        <rect x="20" y="16" width="356" height="194" rx="12" fill="#f7f8fa" stroke="#e3e6ed" />
        <text x="198" y="42" text-anchor="middle" font-family="Manrope, sans-serif" font-size="12" font-weight="800" fill="#1c1e2a">${isBg ? 'Уилсън при p = 7: сдвояване k · k⁻¹ ≡ 1' : 'Wilson at p = 7: pairing k · k⁻¹ ≡ 1'}</text>
        ${[1, 2, 3, 4, 5, 6]
          .map((n, i) => {
            const x = 44 + i * 52;
            const qr = [1, 2, 4].includes(n);
            return `<rect x="${x}" y="86" width="40" height="36" rx="8" fill="${qr ? '#eaf7f5' : '#fef3ec'}" stroke="${qr ? '#0d766e' : '#e06d38'}" stroke-width="1.8" /><text x="${x + 20}" y="109" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="14" font-weight="700" fill="${qr ? '#0d766e' : '#c45624'}">${n}</text>`;
          })
          .join('')}
        <path d="M 116 84 Q 168 48 220 84" fill="none" stroke="#2563eb" stroke-width="2" />
        <text x="168" y="62" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10.5" font-weight="700" fill="#2563eb">2·4 ≡ 1</text>
        <path d="M 168 124 Q 220 162 272 124" fill="none" stroke="#0d766e" stroke-width="2" />
        <text x="220" y="158" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10.5" font-weight="700" fill="#0d766e">3·5 ≡ 1</text>
        <text x="198" y="194" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#c45624">6! ≡ 1 · (2·4) · (3·5) · 6 ≡ −1 (mod 7)</text>

        <rect x="394" y="16" width="326" height="194" rx="12" fill="#f7f8fa" stroke="#e3e6ed" />
        <rect x="412" y="30" width="290" height="36" rx="8" fill="#ffffff" stroke="#e3e6ed" />
        <text x="557" y="53" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#1c1e2a">(p − 1)! ≡ −1 (mod p)</text>
        <rect x="412" y="76" width="290" height="36" rx="8" fill="#eaf7f5" stroke="#0d766e" />
        <text x="557" y="99" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#0d766e">a^(p−1) − 1 = (a^((p−1)/2) − 1)(… + 1)</text>
        <rect x="412" y="122" width="290" height="72" rx="9" fill="#1c1e2a" />
        <text x="557" y="150" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12.5" font-weight="700" fill="#86e3d3">(a / p) ≡ a^((p−1)/2) (mod p)</text>
        <text x="557" y="175" text-anchor="middle" font-family="Manrope, sans-serif" font-size="11.5" fill="#cfd3df">${isBg ? '(p−1)/2 остатъка (+1)  |  (p−1)/2 неостатъка (−1)' : '(p−1)/2 residues (+1)  |  (p−1)/2 non-residues (−1)'}</text>
      </svg>
    `;
    return { title, caption, svg };
  }

  // 6. Confidence Intervals & Hypothesis Testing
  if (lessonId === 'confidence-intervals-and-hypothesis-testing') {
    const title = isBg
      ? 'Двойственост между доверителния интервал и двустранния z-тест'
      : 'Duality between confidence interval and two-sided z-test';
    const caption = isBg
      ? String.raw`Централната зона $[-z_{\alpha/2}, z_{\alpha/2}]$ съдържа вероятност $1 - \alpha$, а двете критични опашки по $\alpha/2$ отговарят на отхвърляне на $H_0$.`
      : String.raw`The central region $[-z_{\alpha/2}, z_{\alpha/2}]$ holds probability $1 - \alpha$, while the two $\alpha/2$ tails correspond to rejecting $H_0$.`;

    const svg = `
      <svg class="mm-proof-svg" viewBox="0 0 740 226" role="img" aria-label="${title}" xmlns="http://www.w3.org/2000/svg">
        <rect x="0" y="0" width="740" height="226" rx="10" fill="#ffffff" />
        <rect x="20" y="16" width="356" height="194" rx="12" fill="#f7f8fa" stroke="#e3e6ed" />
        <path d="M 46 164 L 92 164 L 92 126 Q 74 156 46 164 Z" fill="#fef3ec" />
        <path d="M 350 164 L 304 164 L 304 126 Q 322 156 350 164 Z" fill="#fef3ec" />
        <path d="M 46 164 C 110 162, 138 44, 198 44 C 258 44, 286 162, 350 164" fill="none" stroke="#1c1e2a" stroke-width="2.4" />
        <line x1="40" y1="164" x2="356" y2="164" stroke="#626778" stroke-width="1.4" />
        <line x1="92" y1="62" x2="92" y2="164" stroke="#e06d38" stroke-width="1.8" stroke-dasharray="4 3" />
        <line x1="304" y1="62" x2="304" y2="164" stroke="#e06d38" stroke-width="1.8" stroke-dasharray="4 3" />
        <text x="198" y="114" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="14" font-weight="700" fill="#0d766e">1 − α (95%)</text>
        <text x="72" y="152" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10.5" font-weight="700" fill="#c45624">α/2</text>
        <text x="324" y="152" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10.5" font-weight="700" fill="#c45624">α/2</text>
        <text x="92" y="184" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="#c45624">−z_(α/2)</text>
        <text x="304" y="184" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="#c45624">+z_(α/2)</text>

        <rect x="394" y="16" width="326" height="194" rx="12" fill="#f7f8fa" stroke="#e3e6ed" />
        <rect x="412" y="30" width="290" height="36" rx="8" fill="#ffffff" stroke="#e3e6ed" />
        <text x="557" y="53" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#1c1e2a">Z = (x̄ − μ) / (σ / √n) ~ N(0, 1)</text>
        <rect x="412" y="76" width="290" height="36" rx="8" fill="#eaf7f5" stroke="#0d766e" />
        <text x="557" y="99" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#0d766e">I = [x̄ − z·σ/√n,  x̄ + z·σ/√n]</text>
        <rect x="412" y="122" width="290" height="72" rx="9" fill="#1c1e2a" />
        <text x="557" y="150" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#f3a683">|z| &gt; z_(α/2)  ⇔  μ₀ ∉ I</text>
        <text x="557" y="175" text-anchor="middle" font-family="Manrope, sans-serif" font-size="11.5" fill="#cfd3df">${isBg ? 'Отхвърляне на H₀ ⇔ μ₀ е извън интервала' : 'Rejecting H₀ ⇔ μ₀ lies outside the CI'}</text>
      </svg>
    `;
    return { title, caption, svg };
  }

  return null;
}
