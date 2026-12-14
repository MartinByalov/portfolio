// Visual proof diagrams for Completeness Batch 3 lessons (bilingual BG + EN, obsidian/white/copper/teal palette)

export function renderCompleteness3ProofDiagram(lessonId, lang) {
  const isBg = lang !== 'en';

  if (lessonId === 'geometric-transformations-and-isometries') {
    const title = isBg
      ? 'Разлагане на всяка равнинна изометрия в най-много 3 осеви симетрии'
      : 'Decomposing any plane isometry into at most 3 reflections';
    const caption = isBg
      ? String.raw`Три неколинеарни точки $A, B, C$ определят изометрията еднозначно: първата симетрия съвместява $A$, втората запазва $A'$ и съвместява $B$, а третата при нужда отразява $C$ в $C'$.`
      : String.raw`Three non-collinear points $A, B, C$ uniquely determine an isometry: reflection 1 aligns $A$, reflection 2 fixes $A'$ and aligns $B$, and reflection 3 flips $C$ onto $C'$ if needed.`;

    const svg = `
      <svg class="mm-proof-svg" viewBox="0 0 740 226" role="img" aria-label="${title}" xmlns="http://www.w3.org/2000/svg">
        <rect x="0" y="0" width="740" height="226" rx="10" fill="#ffffff" />

        <!-- Step 1 -->
        <rect x="20" y="20" width="160" height="186" rx="11" fill="#f7f8fa" stroke="#e3e6ed" />
        <text x="100" y="42" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#1c1e2a">1. S₁: A → A'</text>
        <line x1="100" y1="56" x2="100" y2="162" stroke="#2d7a6e" stroke-width="1.8" stroke-dasharray="5,3" />
        <polygon points="46,144 82,144 58,92" fill="rgba(28,30,42,0.12)" stroke="#1c1e2a" stroke-width="1.8" />
        <polygon points="154,144 118,144 142,92" fill="rgba(224,109,56,0.16)" stroke="#e06d38" stroke-width="1.8" />
        <text x="46" y="158" font-family="IBM Plex Mono, monospace" font-size="10.5" font-weight="700" fill="#1c1e2a">A</text>
        <text x="148" y="158" font-family="IBM Plex Mono, monospace" font-size="10.5" font-weight="700" fill="#c45624">A'</text>
        <text x="100" y="192" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-size="10" font-weight="600" fill="#626778">${isBg ? 'симетрала на AA\'' : 'perp. bisector of AA\''}</text>

        <polygon points="196,112 186,106 186,118" fill="#626778" />

        <!-- Step 2 -->
        <rect x="202" y="20" width="160" height="186" rx="11" fill="#f7f8fa" stroke="#e3e6ed" />
        <text x="282" y="42" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#1c1e2a">2. S₂: B₁ → B'</text>
        <line x1="234" y1="150" x2="338" y2="70" stroke="#2d7a6e" stroke-width="1.8" stroke-dasharray="5,3" />
        <circle cx="248" cy="139" r="4" fill="#1c1e2a" />
        <polygon points="248,139 322,139 278,94" fill="rgba(28,30,42,0.10)" stroke="#1c1e2a" stroke-width="1.7" />
        <polygon points="248,139 278,66 320,104" fill="rgba(224,109,56,0.16)" stroke="#e06d38" stroke-width="1.8" />
        <text x="234" y="154" font-family="IBM Plex Mono, monospace" font-size="10.5" font-weight="700" fill="#1c1e2a">A'</text>
        <text x="282" y="192" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-size="10" font-weight="600" fill="#626778">${isBg ? 'A\' лежи на оста ℓ₂' : 'A\' lies on axis ℓ₂'}</text>

        <polygon points="378,112 368,106 368,118" fill="#626778" />

        <!-- Step 3 -->
        <rect x="384" y="20" width="160" height="186" rx="11" fill="#f7f8fa" stroke="#e3e6ed" />
        <text x="464" y="42" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#1c1e2a">3. S₃: C₂ → C'</text>
        <line x1="414" y1="114" x2="516" y2="114" stroke="#e06d38" stroke-width="2.2" />
        <polygon points="424,114 504,114 456,66" fill="rgba(28,30,42,0.10)" stroke="#1c1e2a" stroke-width="1.8" />
        <polygon points="424,114 504,114 456,162" fill="rgba(45,122,110,0.18)" stroke="#2d7a6e" stroke-width="2" />
        <text x="456" y="61" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10.5" font-weight="700" fill="#1c1e2a">C₂</text>
        <text x="456" y="175" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10.5" font-weight="700" fill="#2d7a6e">C'</text>
        <text x="464" y="194" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-size="10" font-weight="600" fill="#626778">${isBg ? 'ос е правата A\'B\'' : 'axis is line A\'B\''}</text>

        <!-- Summary -->
        <rect x="560" y="20" width="160" height="186" rx="11" fill="#1c1e2a" />
        <text x="640" y="54" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-size="11.5" font-weight="700" fill="#86e3d3">${isBg ? 'Класификация' : 'Classification'}</text>
        <text x="640" y="84" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="#ffffff">1 ref → S_ℓ</text>
        <text x="640" y="114" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="#ffffff">2 ref → T_v / R_θ</text>
        <text x="640" y="144" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="#ffffff">3 ref → ${isBg ? 'плъзг. сим.' : 'glide ref.'}</text>
        <text x="640" y="182" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10.5" font-weight="700" fill="#f3a683">f = S₃ ∘ S₂ ∘ S₁</text>
      </svg>
    `;

    return { title, caption, svg };
  }

  if (lessonId === 'svd-and-low-rank-approximation') {
    const title = isBg
      ? 'Геометрично разлагане A = U Σ Vᵀ на три ортогонално-мащабиращи стъпки'
      : 'Geometric factorization A = U Σ Vᵀ into three rotate-stretch-rotate stages';
    const caption = isBg
      ? String.raw`Всяка матрица $A$ завърта единичната окръжност чрез $V^T$, разтяга главните ѝ оси по $\sigma_1 \ge \sigma_2$ чрез $\Sigma$ и завърта получената елипса чрез $U$.`
      : String.raw`Every matrix $A$ rotates the unit circle via $V^T$, stretches its orthogonal axes by $\sigma_1 \ge \sigma_2$ via $\Sigma$, and rotates the resulting ellipse via $U$.`;

    const svg = `
      <svg class="mm-proof-svg" viewBox="0 0 740 226" role="img" aria-label="${title}" xmlns="http://www.w3.org/2000/svg">
        <rect x="0" y="0" width="740" height="226" rx="10" fill="#ffffff" />

        <!-- Stage 0: Unit circle -->
        <rect x="18" y="20" width="150" height="186" rx="11" fill="#f7f8fa" stroke="#e3e6ed" />
        <text x="93" y="42" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#1c1e2a">x (‖x‖ = 1)</text>
        <circle cx="93" cy="116" r="42" fill="rgba(28,30,42,0.06)" stroke="#1c1e2a" stroke-width="2" />
        <line x1="93" y1="116" x2="128" y2="92" stroke="#e06d38" stroke-width="2.6" />
        <line x1="93" y1="116" x2="69" y2="81" stroke="#2d7a6e" stroke-width="2.2" />
        <text x="132" y="90" font-family="IBM Plex Mono, monospace" font-size="10.5" font-weight="700" fill="#c45624">v₁</text>
        <text x="58" y="79" font-family="IBM Plex Mono, monospace" font-size="10.5" font-weight="700" fill="#2d7a6e">v₂</text>
        <text x="93" y="188" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10" fill="#626778">v₁ ⊥ v₂</text>

        <line x1="172" y1="116" x2="196" y2="116" stroke="#1c1e2a" stroke-width="2" />
        <polygon points="200,116 191,111 191,121" fill="#1c1e2a" />
        <text x="186" y="105" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="#1c1e2a">Vᵀ</text>

        <!-- Stage 1: Aligned axes -->
        <rect x="204" y="20" width="150" height="186" rx="11" fill="#f7f8fa" stroke="#e3e6ed" />
        <text x="279" y="42" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#1c1e2a">Vᵀx</text>
        <circle cx="279" cy="116" r="42" fill="rgba(28,30,42,0.06)" stroke="#1c1e2a" stroke-width="2" />
        <line x1="279" y1="116" x2="321" y2="116" stroke="#e06d38" stroke-width="2.6" />
        <line x1="279" y1="116" x2="279" y2="74" stroke="#2d7a6e" stroke-width="2.2" />
        <text x="325" y="120" font-family="IBM Plex Mono, monospace" font-size="10.5" font-weight="700" fill="#c45624">e₁</text>
        <text x="285" y="72" font-family="IBM Plex Mono, monospace" font-size="10.5" font-weight="700" fill="#2d7a6e">e₂</text>
        <text x="279" y="188" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-size="10" fill="#626778">${isBg ? 'ортог. завъртане' : 'orthogonal align'}</text>

        <line x1="358" y1="116" x2="382" y2="116" stroke="#e06d38" stroke-width="2" />
        <polygon points="386,116 377,111 377,121" fill="#e06d38" />
        <text x="372" y="105" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="#c45624">Σ</text>

        <!-- Stage 2: Stretched ellipse -->
        <rect x="390" y="20" width="150" height="186" rx="11" fill="#f7f8fa" stroke="#e3e6ed" />
        <text x="465" y="42" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#c45624">ΣVᵀx</text>
        <ellipse cx="465" cy="116" rx="60" ry="22" fill="rgba(224,109,56,0.14)" stroke="#1c1e2a" stroke-width="2" />
        <line x1="465" y1="116" x2="525" y2="116" stroke="#e06d38" stroke-width="2.8" />
        <line x1="465" y1="116" x2="465" y2="94" stroke="#2d7a6e" stroke-width="2.2" />
        <text x="498" y="110" font-family="IBM Plex Mono, monospace" font-size="10.5" font-weight="700" fill="#c45624">σ₁</text>
        <text x="470" y="90" font-family="IBM Plex Mono, monospace" font-size="10.5" font-weight="700" fill="#2d7a6e">σ₂</text>
        <text x="465" y="188" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-size="10" fill="#626778">${isBg ? 'мащабиране σ₁ ≥ σ₂' : 'scaling σ₁ ≥ σ₂'}</text>

        <line x1="544" y1="116" x2="568" y2="116" stroke="#2d7a6e" stroke-width="2" />
        <polygon points="572,116 563,111 563,121" fill="#2d7a6e" />
        <text x="558" y="105" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="#2d7a6e">U</text>

        <!-- Stage 3: Rotated ellipse -->
        <rect x="576" y="20" width="146" height="186" rx="11" fill="#1c1e2a" />
        <text x="649" y="42" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#ffffff">Ax = UΣVᵀx</text>
        <g transform="translate(649,116) rotate(-28)">
          <ellipse cx="0" cy="0" rx="54" ry="20" fill="rgba(134,227,211,0.18)" stroke="#ffffff" stroke-width="2" />
          <line x1="0" y1="0" x2="54" y2="0" stroke="#f3a683" stroke-width="2.8" />
          <line x1="0" y1="0" x2="0" y2="-20" stroke="#86e3d3" stroke-width="2.2" />
        </g>
        <text x="649" y="186" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10.5" font-weight="700" fill="#86e3d3">‖A − A₁‖_F = σ₂</text>
      </svg>
    `;

    return { title, caption, svg };
  }

  if (lessonId === 'catalan-numbers-and-dyck-paths') {
    const title = isBg
      ? 'Принцип на отражението на Андре за преброяване на невалидните пътища'
      : 'André’s reflection principle counting invalid lattice paths';
    const caption = isBg
      ? String.raw`Всеки път, докосващ забранената права $y = x + 1$, се отразява след първото докосване $P$ в уникален път до $(n-1, n+1)$, затова $C_n = \binom{2n}{n} - \binom{2n}{n-1}$.`
      : String.raw`Every path hitting the forbidden line $y = x + 1$ reflects after its first touch $P$ into a unique path ending at $(n-1, n+1)$, proving $C_n = \binom{2n}{n} - \binom{2n}{n-1}$.`;

    const svg = `
      <svg class="mm-proof-svg" viewBox="0 0 740 226" role="img" aria-label="${title}" xmlns="http://www.w3.org/2000/svg">
        <rect x="0" y="0" width="740" height="226" rx="10" fill="#ffffff" />

        <!-- Left: 3x4 lattice reflection -->
        <rect x="22" y="18" width="346" height="190" rx="12" fill="#f7f8fa" stroke="#e3e6ed" />
        <!-- Grid origin (78, 186), cell = 36 -->
        <g stroke="#dce1eb" stroke-width="1.2">
          <line x1="78" y1="186" x2="186" y2="186" /><line x1="78" y1="150" x2="186" y2="150" />
          <line x1="78" y1="114" x2="186" y2="114" /><line x1="78" y1="78" x2="186" y2="78" />
          <line x1="78" y1="42" x2="186" y2="42" />
          <line x1="78" y1="42" x2="78" y2="186" /><line x1="114" y1="42" x2="114" y2="186" />
          <line x1="150" y1="42" x2="150" y2="186" /><line x1="186" y1="42" x2="186" y2="186" />
        </g>
        <!-- Diagonal y=x and forbidden y=x+1 -->
        <line x1="78" y1="186" x2="186" y2="78" stroke="#626778" stroke-width="1.8" stroke-dasharray="5,4" />
        <line x1="78" y1="150" x2="186" y2="42" stroke="#c45624" stroke-width="2" stroke-dasharray="4,3" />
        <text x="196" y="48" font-family="IBM Plex Mono, monospace" font-size="10.5" font-weight="700" fill="#c45624">y = x + 1</text>
        <text x="196" y="84" font-family="IBM Plex Mono, monospace" font-size="10.5" font-weight="700" fill="#626778">y = x</text>

        <!-- Bad path: (0,0)-(1,0)-(1,1)-(1,2)[P]-(2,2)-(3,2)-(3,3) -->
        <polyline points="78,186 114,186 114,150 114,114" fill="none" stroke="#1c1e2a" stroke-width="3.2" />
        <polyline points="114,114 150,114 186,114 186,78" fill="none" stroke="#e06d38" stroke-width="3" />
        <!-- Reflected tail: (1,2)-(1,3)-(1,4)-(2,4) -->
        <polyline points="114,114 114,78 114,42 150,42" fill="none" stroke="#2d7a6e" stroke-width="3" stroke-dasharray="6,3" />

        <circle cx="114" cy="114" r="5.5" fill="#c45624" />
        <text x="98" y="110" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="#c45624">P</text>
        <circle cx="186" cy="78" r="4.5" fill="#e06d38" />
        <circle cx="150" cy="42" r="5" fill="#2d7a6e" />
        <text x="150" y="33" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10" font-weight="700" fill="#2d7a6e">(n−1, n+1)</text>
        <text x="275" y="140" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-size="10.5" font-weight="700" fill="#2d7a6e">${isBg ? 'отражение R ↔ U' : 'reflect R ↔ U'}</text>
        <text x="275" y="158" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-size="10" fill="#626778">${isBg ? 'след точка P' : 'after first hit P'}</text>

        <!-- Right: Algebraic conclusion -->
        <rect x="388" y="18" width="330" height="190" rx="12" fill="#f7f8fa" stroke="#e3e6ed" />
        <rect x="406" y="34" width="294" height="38" rx="8" fill="#ffffff" stroke="#e3e6ed" />
        <text x="553" y="57" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#1c1e2a">${isBg ? 'Всички пътища' : 'All paths'}: C(2n, n)</text>
        <rect x="406" y="84" width="294" height="38" rx="8" fill="#fef3ec" stroke="#e06d38" />
        <text x="553" y="107" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#c45624">${isBg ? 'Невалидни ↔ до (n−1,n+1)' : 'Invalid ↔ to (n−1,n+1)'}: C(2n, n−1)</text>
        <rect x="406" y="134" width="294" height="58" rx="9" fill="#1c1e2a" />
        <text x="553" y="159" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#ffffff">Cₙ = C(2n, n) − C(2n, n−1)</text>
        <text x="553" y="180" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#86e3d3">= (1 / (n + 1)) · C(2n, n)</text>
      </svg>
    `;

    return { title, caption, svg };
  }

  if (lessonId === 'markov-chains-and-stationary-distributions') {
    const title = isBg
      ? 'Експоненциално свиване на разпределението към стационарния вектор π'
      : 'Exponential contraction of the distribution toward stationary vector π';
    const caption = isBg
      ? String.raw`Всяка стъпка умножава отклонението $P_t(A) - \pi_A$ по второто собствено число $\lambda_2 = 1 - p - q$. Тъй като $|\lambda_2| < 1$, грешката изчезва геометрично.`
      : String.raw`Each step multiplies the deviation $P_t(A) - \pi_A$ by the second eigenvalue $\lambda_2 = 1 - p - q$. Because $|\lambda_2| < 1$, the discrepancy vanishes geometrically.`;

    const svg = `
      <svg class="mm-proof-svg" viewBox="0 0 740 226" role="img" aria-label="${title}" xmlns="http://www.w3.org/2000/svg">
        <rect x="0" y="0" width="740" height="226" rx="10" fill="#ffffff" />

        <!-- Left: Detailed balance -->
        <rect x="22" y="18" width="326" height="190" rx="12" fill="#f7f8fa" stroke="#e3e6ed" />
        <text x="185" y="42" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-size="11.5" font-weight="700" fill="#1c1e2a">${isBg ? 'Равновесие на потоците (πP = π)' : 'Flow equilibrium (πP = π)'}</text>
        <circle cx="96" cy="112" r="30" fill="#1c1e2a" />
        <text x="96" y="110" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="13" font-weight="700" fill="#ffffff">π_A</text>
        <text x="96" y="126" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="9.5" fill="#86e3d3">q/(p+q)</text>

        <circle cx="274" cy="112" r="30" fill="#ffffff" stroke="#1c1e2a" stroke-width="2" />
        <text x="274" y="110" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="13" font-weight="700" fill="#1c1e2a">π_B</text>
        <text x="274" y="126" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="9.5" fill="#c45624">p/(p+q)</text>

        <path d="M 128 96 Q 185 68 242 96" fill="none" stroke="#e06d38" stroke-width="2.2" />
        <polygon points="246,98 235,99 240,90" fill="#e06d38" />
        <text x="185" y="76" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10.5" font-weight="700" fill="#c45624">π_A · p</text>

        <path d="M 242 128 Q 185 156 128 128" fill="none" stroke="#2d7a6e" stroke-width="2.2" />
        <polygon points="124,126 135,125 130,134" fill="#2d7a6e" />
        <text x="185" y="156" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10.5" font-weight="700" fill="#2d7a6e">π_B · q</text>

        <rect x="64" y="168" width="242" height="28" rx="6" fill="#1c1e2a" />
        <text x="185" y="186" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="#ffffff">π_A · p = π_B · q</text>

        <!-- Right: Geometric contraction -->
        <rect x="368" y="18" width="350" height="190" rx="12" fill="#f7f8fa" stroke="#e3e6ed" />
        <text x="543" y="42" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-size="11.5" font-weight="700" fill="#1c1e2a">${isBg ? 'Свиване на грешката с |λ₂| < 1' : 'Error contraction with |λ₂| < 1'}</text>
        <line x1="402" y1="126" x2="690" y2="126" stroke="#2d7a6e" stroke-width="2" stroke-dasharray="6,4" />
        <text x="688" y="118" text-anchor="end" font-family="IBM Plex Mono, monospace" font-size="10.5" font-weight="700" fill="#2d7a6e">π_A</text>
        <polyline points="406,64 454,88 502,104 550,114 598,120 646,123 688,125" fill="none" stroke="#e06d38" stroke-width="2.6" />
        <polyline points="406,168 454,152 502,141 550,134 598,130 646,128 688,127" fill="none" stroke="#1c1e2a" stroke-width="2.2" />
        <text x="412" y="60" font-family="IBM Plex Mono, monospace" font-size="10" font-weight="700" fill="#c45624">P₀(A)=1</text>
        <text x="412" y="182" font-family="IBM Plex Mono, monospace" font-size="10" font-weight="700" fill="#1c1e2a">P₀(A)=0</text>
        <rect x="396" y="168" width="296" height="28" rx="6" fill="#ffffff" stroke="#e3e6ed" />
        <text x="544" y="186" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10.5" font-weight="700" fill="#1c1e2a">|Pₜ(A) − π_A| = |1 − p − q|ᵗ · |P₀(A) − π_A| → 0</text>
      </svg>
    `;

    return { title, caption, svg };
  }

  if (lessonId === 'line-integrals-and-greens-theorem') {
    const title = isBg
      ? 'Унищожаване на вътрешните стени при сумиране на микроциркулациите'
      : 'Cancellation of interior edges when summing microscopic circulations';
    const caption = isBg
      ? String.raw`Разделяме областта $D$ на малки клетки: всяка обща вътрешна стена се обхожда веднъж напред и веднъж назад, затова се съкращава и остава само външният контур $\partial D$.`
      : String.raw`Subdividing $D$ into small cells causes every shared interior edge to be traversed once in each opposite direction, canceling completely and leaving only the outer boundary $\partial D$.`;

    const svg = `
      <svg class="mm-proof-svg" viewBox="0 0 740 226" role="img" aria-label="${title}" xmlns="http://www.w3.org/2000/svg">
        <rect x="0" y="0" width="740" height="226" rx="10" fill="#ffffff" />

        <!-- Left: 2x2 cells showing opposite arrows on shared walls -->
        <rect x="22" y="18" width="336" height="190" rx="12" fill="#f7f8fa" stroke="#e3e6ed" />
        <text x="190" y="38" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-size="11.5" font-weight="700" fill="#1c1e2a">${isBg ? 'Вътрешните стени се унищожават' : 'Shared interior edges cancel'}</text>

        <!-- 4 sub-rectangles -->
        <rect x="78" y="52" width="106" height="66" fill="#ffffff" stroke="#1c1e2a" stroke-width="2" />
        <rect x="196" y="52" width="106" height="66" fill="#ffffff" stroke="#1c1e2a" stroke-width="2" />
        <rect x="78" y="130" width="106" height="66" fill="#ffffff" stroke="#1c1e2a" stroke-width="2" />
        <rect x="196" y="130" width="106" height="66" fill="#ffffff" stroke="#1c1e2a" stroke-width="2" />

        <!-- Mini CCW circles inside each cell -->
        <text x="131" y="92" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="22" font-weight="700" fill="#2d7a6e">↺</text>
        <text x="249" y="92" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="22" font-weight="700" fill="#2d7a6e">↺</text>
        <text x="131" y="170" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="22" font-weight="700" fill="#2d7a6e">↺</text>
        <text x="249" y="170" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="22" font-weight="700" fill="#2d7a6e">↺</text>

        <!-- Opposite canceling arrows in the center gaps -->
        <text x="190" y="89" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#c45624">↑↓</text>
        <text x="190" y="167" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#c45624">↑↓</text>
        <text x="131" y="128" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="#c45624">→←</text>
        <text x="249" y="128" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="#c45624">→←</text>

        <!-- Right: Identity summary -->
        <rect x="378" y="18" width="340" height="190" rx="12" fill="#f7f8fa" stroke="#e3e6ed" />
        <rect x="396" y="34" width="304" height="40" rx="8" fill="#ffffff" stroke="#e3e6ed" />
        <text x="548" y="58" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#1c1e2a">∮_{∂D} F·dr = Σᵢ ∮_{∂Rᵢ} F·dr</text>
        <rect x="396" y="86" width="304" height="40" rx="8" fill="#fef3ec" stroke="#e06d38" />
        <text x="548" y="110" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#c45624">∮_{∂Rᵢ} F·dr ≈ (∂Q/∂x − ∂P/∂y) · ΔxΔy</text>
        <rect x="396" y="138" width="304" height="54" rx="9" fill="#1c1e2a" />
        <text x="548" y="162" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#86e3d3">∮_C (P dx + Q dy) = ∬_D (Qₓ − Pᵧ) dA</text>
        <text x="548" y="181" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-size="10" font-weight="600" fill="#cfd3df">${isBg ? 'Всички вътрешни приноси се съкращават до нула' : 'Every interior contribution cancels to zero'}</text>
      </svg>
    `;

    return { title, caption, svg };
  }

  if (lessonId === 'eulerian-and-hamiltonian-paths') {
    const title = isBg
      ? 'Сливане на цикли по Хиерхолцер (Ойлер) и контраст с хамилтоновия цикъл'
      : 'Hierholzer cycle splicing (Euler) contrasted with a Hamiltonian cycle';
    const caption = isBg
      ? String.raw`При четни степени всеки цикъл $C_1$ оставя подграф с четни степени; сливаме нов цикъл $C_2$ в общия връх $v$, докато обхванем всяко ребро. Хамилтоновият цикъл обхожда върховете.`
      : String.raw`With all even degrees, removing cycle $C_1$ leaves even degrees; splicing a second cycle $C_2$ at a shared vertex $v$ absorbs all edges. A Hamiltonian cycle instead visits vertices.`;

    const svg = `
      <svg class="mm-proof-svg" viewBox="0 0 740 226" role="img" aria-label="${title}" xmlns="http://www.w3.org/2000/svg">
        <rect x="0" y="0" width="740" height="226" rx="10" fill="#ffffff" />

        <!-- Left: Hierholzer cycle splice -->
        <rect x="22" y="18" width="346" height="190" rx="12" fill="#f7f8fa" stroke="#e3e6ed" />
        <text x="195" y="40" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-size="11.5" font-weight="700" fill="#1c1e2a">${isBg ? 'Алгоритъм на Хиерхолцер: сливане C₁ ∪ C₂' : 'Hierholzer algorithm: splicing C₁ ∪ C₂'}</text>
        <!-- Cycle C1 -->
        <ellipse cx="132" cy="118" rx="64" ry="42" fill="rgba(45,122,110,0.10)" stroke="#2d7a6e" stroke-width="2.8" />
        <text x="112" y="123" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="13" font-weight="700" fill="#2d7a6e">C₁</text>
        <!-- Cycle C2 -->
        <ellipse cx="260" cy="118" rx="64" ry="42" fill="rgba(224,109,56,0.12)" stroke="#e06d38" stroke-width="2.8" />
        <text x="280" y="123" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="13" font-weight="700" fill="#c45624">C₂</text>
        <!-- Shared vertex v -->
        <circle cx="196" cy="118" r="14" fill="#1c1e2a" />
        <text x="196" y="122" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#ffffff">v</text>
        <text x="195" y="188" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10.5" font-weight="700" fill="#1c1e2a">∀u: deg(u) ${isBg ? 'четна' : 'even'} ⇒ C₁ ⊕_v C₂</text>

        <!-- Right: Euler vs Hamilton contrast -->
        <rect x="386" y="18" width="332" height="190" rx="12" fill="#f7f8fa" stroke="#e3e6ed" />
        <rect x="404" y="34" width="296" height="58" rx="8" fill="#e6f4f1" stroke="#2d7a6e" />
        <text x="552" y="57" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-size="11.5" font-weight="700" fill="#1b5a50">${isBg ? 'Ойлеров цикъл (всяко ребро веднъж)' : 'Eulerian circuit (every edge once)'}</text>
        <text x="552" y="78" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="#1c1e2a">${isBg ? 'Критерий: 0 нечетни върха · O(V+E)' : 'Criterion: 0 odd vertices · O(V+E)'}</text>

        <rect x="404" y="106" width="296" height="84" rx="8" fill="#1c1e2a" />
        <text x="552" y="131" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-size="11.5" font-weight="700" fill="#f3a683">${isBg ? 'Хамилтонов цикъл (всеки връх веднъж)' : 'Hamiltonian cycle (every vertex once)'}</text>
        <text x="552" y="153" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="#ffffff">${isBg ? 'Дирак: deg(v) ≥ n/2 ⇒ съществува' : 'Dirac: deg(v) ≥ n/2 ⇒ exists'}</text>
        <text x="552" y="175" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10.5" fill="#cfd3df">${isBg ? 'Общ случай: NP-пълен проблем' : 'General case: NP-complete problem'}</text>
      </svg>
    `;

    return { title, caption, svg };
  }

  return null;
}
