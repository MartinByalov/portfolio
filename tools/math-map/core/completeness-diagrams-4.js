// Visual proof diagrams for Completeness Batch 4 lessons (bilingual BG + EN, obsidian/white/copper/teal palette)

export function renderCompleteness4ProofDiagram(lessonId, lang) {
  const isBg = lang !== 'en';

  if (lessonId === 'polar-coordinates-and-parametric-curves') {
    const title = isBg
      ? 'Разбиване на полярна област на тънки кръгови сектори ΔA ≈ ½ r² Δθ'
      : 'Partitioning a polar region into thin circular sectors ΔA ≈ ½ r² Δθ';
    const caption = isBg
      ? String.raw`Между лъчите $\theta_{i-1}$ и $\theta_i$ кривата се приближава с дъга от окръжност с радиус $r(\theta_i^*)$, чието лице е $\frac{1}{2}r(\theta_i^*)^2\Delta\theta$.`
      : String.raw`Between rays $\theta_{i-1}$ and $\theta_i$, the curve is approximated by a circular arc of radius $r(\theta_i^*)$ enclosing sector area $\frac{1}{2}r(\theta_i^*)^2\Delta\theta$.`;

    const svg = `
      <svg class="mm-proof-svg" viewBox="0 0 740 226" role="img" aria-label="${title}" xmlns="http://www.w3.org/2000/svg">
        <rect x="0" y="0" width="740" height="226" rx="10" fill="#ffffff" />

        <!-- Left: Polar sector fan -->
        <rect x="20" y="18" width="330" height="190" rx="11" fill="#f7f8fa" stroke="#e3e6ed" />
        <line x1="68" y1="184" x2="320" y2="184" stroke="#cbd0dc" stroke-width="1.5" />
        <line x1="68" y1="184" x2="68" y2="36" stroke="#cbd0dc" stroke-width="1.5" />
        <!-- Wedges -->
        <path d="M 68 184 L 222 152 A 158 158 0 0 0 198 102 Z" fill="rgba(45,122,110,0.14)" stroke="#2d7a6e" stroke-width="1.4" />
        <path d="M 68 184 L 198 102 A 154 154 0 0 0 156 62 Z" fill="rgba(224,109,56,0.28)" stroke="#e06d38" stroke-width="2" />
        <path d="M 68 184 L 156 62 A 144 144 0 0 0 108 46 Z" fill="rgba(45,122,110,0.14)" stroke="#2d7a6e" stroke-width="1.4" />
        <!-- Smooth curve r(theta) -->
        <path d="M 226 164 Q 214 96 156 58 Q 124 40 96 48" fill="none" stroke="#1c1e2a" stroke-width="2.4" />
        <circle cx="68" cy="184" r="4" fill="#1c1e2a" />
        <text x="58" y="198" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="#1c1e2a">O</text>
        <text x="190" y="80" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#c45624">r(θᵢ*)</text>
        <text x="122" y="148" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="#c45624">Δθ</text>
        <text x="236" y="170" font-family="IBM Plex Mono, monospace" font-size="11" fill="#2d7a6e">θ = α</text>
        <text x="80" y="42" font-family="IBM Plex Mono, monospace" font-size="11" fill="#2d7a6e">θ = β</text>

        <!-- Arrow -->
        <line x1="358" y1="113" x2="392" y2="113" stroke="#626778" stroke-width="2" />
        <polygon points="398,113 388,107 388,119" fill="#626778" />

        <!-- Right: Single wedge derivation -->
        <rect x="406" y="18" width="314" height="190" rx="11" fill="#1c1e2a" />
        <text x="563" y="48" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-size="12.5" font-weight="700" fill="#86e3d3">${isBg ? 'От един сектор към интеграл' : 'From one wedge to the integral'}</text>
        <text x="563" y="84" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" fill="#ffffff">ΔAᵢ = (Δθ / 2π) · π r(θᵢ*)²</text>
        <text x="563" y="114" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12.5" font-weight="700" fill="#f3a683">= ½ r(θᵢ*)² Δθ</text>
        <line x1="436" y1="134" x2="690" y2="134" stroke="#3b4057" stroke-width="1.2" />
        <text x="563" y="164" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="13" font-weight="700" fill="#86e3d3">A = ½ ∫ₐ^ᵝ r(θ)² dθ</text>
        <text x="563" y="190" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-size="10.5" fill="#c7cbd8">${isBg ? 'при n → ∞ (Δθ → 0)' : 'as n → ∞ (Δθ → 0)'}</text>
      </svg>
    `;
    return { title, caption, svg };
  }

  if (lessonId === 'least-squares-and-orthogonal-projection') {
    const title = isBg
      ? 'Ортогонална проекция на b върху стълбовото пространство Col(A)'
      : 'Orthogonal projection of b onto the column space Col(A)';
    const caption = isBg
      ? String.raw`Остатъкът $r = b - A\hat{x}$ е перпендикулярен на всяко $Ay \in \operatorname{Col}(A)$, следователно по Питагор $\|b - Ay\|^2 = \|r\|^2 + \|A(\hat{x}-y)\|^2 \ge \|r\|^2$.`
      : String.raw`The residual $r = b - A\hat{x}$ is orthogonal to every $Ay \in \operatorname{Col}(A)$, so by Pythagoras $\|b - Ay\|^2 = \|r\|^2 + \|A(\hat{x}-y)\|^2 \ge \|r\|^2$.`;

    const svg = `
      <svg class="mm-proof-svg" viewBox="0 0 740 226" role="img" aria-label="${title}" xmlns="http://www.w3.org/2000/svg">
        <rect x="0" y="0" width="740" height="226" rx="10" fill="#ffffff" />

        <!-- Plane Col(A) -->
        <polygon points="48,184 156,118 424,118 316,184" fill="rgba(45,122,110,0.12)" stroke="#2d7a6e" stroke-width="2" />
        <text x="358" y="172" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#2d7a6e">Col(A)</text>

        <!-- Origin O, Projection p = Ax_hat, Arbitrary Ay, Target b -->
        <circle cx="152" cy="158" r="4" fill="#1c1e2a" />
        <text x="136" y="172" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="#1c1e2a">0</text>

        <!-- Vectors -->
        <line x1="152" y1="158" x2="264" y2="158" stroke="#2d7a6e" stroke-width="2.6" />
        <line x1="152" y1="158" x2="264" y2="46" stroke="#1c1e2a" stroke-width="2.6" />
        <line x1="264" y1="158" x2="264" y2="46" stroke="#e06d38" stroke-width="2.6" stroke-dasharray="5,3" />
        <line x1="202" y1="138" x2="264" y2="46" stroke="#8d93a5" stroke-width="1.6" stroke-dasharray="4,3" />
        <line x1="202" y1="138" x2="264" y2="158" stroke="#8d93a5" stroke-width="1.6" />

        <!-- Right angle box -->
        <rect x="250" y="144" width="14" height="14" fill="none" stroke="#e06d38" stroke-width="1.8" />

        <circle cx="264" cy="46" r="5" fill="#1c1e2a" />
        <circle cx="264" cy="158" r="5" fill="#2d7a6e" />
        <circle cx="202" cy="138" r="4" fill="#626778" />

        <text x="276" y="48" font-family="IBM Plex Mono, monospace" font-size="12.5" font-weight="700" fill="#1c1e2a">b</text>
        <text x="274" y="106" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#c45624">r = b − A x̂</text>
        <text x="242" y="178" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#2d7a6e">p = A x̂</text>
        <text x="178" y="132" font-family="IBM Plex Mono, monospace" font-size="11" fill="#626778">Ay</text>

        <!-- Right summary card -->
        <rect x="448" y="20" width="272" height="186" rx="11" fill="#1c1e2a" />
        <text x="584" y="50" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-size="12" font-weight="700" fill="#86e3d3">${isBg ? 'Питагорова минималност' : 'Pythagorean optimality'}</text>
        <text x="584" y="84" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" fill="#ffffff">r ⊥ Col(A)  ⇔  Aᵀ(b − A x̂) = 0</text>
        <text x="584" y="114" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12.5" font-weight="700" fill="#f3a683">AᵀA x̂ = Aᵀb</text>
        <line x1="472" y1="134" x2="696" y2="134" stroke="#3b4057" stroke-width="1.2" />
        <text x="584" y="162" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11" fill="#86e3d3">‖b − Ay‖² = ‖r‖² + ‖A(x̂−y)‖²</text>
        <text x="584" y="186" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-size="10.5" fill="#c7cbd8">${isBg ? 'минимум точно при Ay = A x̂' : 'minimized uniquely at Ay = A x̂'}</text>
      </svg>
    `;
    return { title, caption, svg };
  }

  if (lessonId === 'poisson-distribution-and-rare-events') {
    const title = isBg
      ? 'Граничен преход от биномно Bin(n, λ/n) към поасоново разпределение'
      : 'Limit from Binomial Bin(n, λ/n) to the Poisson distribution';
    const caption = isBg
      ? String.raw`Разлагането на биномната вероятност на три множителя показва как при $n \to \infty$ всеки от тях клони съответно към $\frac{\lambda^k}{k!}$, $e^{-\lambda}$ и $1$.`
      : String.raw`Factoring the binomial probability into three parts shows that as $n \to \infty$ they converge to $\frac{\lambda^k}{k!}$, $e^{-\lambda}$, and $1$ respectively.`;

    const svg = `
      <svg class="mm-proof-svg" viewBox="0 0 740 226" role="img" aria-label="${title}" xmlns="http://www.w3.org/2000/svg">
        <rect x="0" y="0" width="740" height="226" rx="10" fill="#ffffff" />

        <!-- Three factor boxes -->
        <rect x="22" y="24" width="212" height="114" rx="10" fill="#f7f8fa" stroke="#e3e6ed" />
        <text x="128" y="48" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-size="11" font-weight="700" fill="#626778">${isBg ? 'Фактор 1 (комбинаторен)' : 'Factor 1 (combinatorial)'}</text>
        <text x="128" y="82" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#1c1e2a">[n(n−1)⋯(n−k+1)/nᵏ] · λᵏ/k!</text>
        <text x="128" y="116" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="13" font-weight="700" fill="#2d7a6e">→  λᵏ / k!</text>

        <rect x="254" y="24" width="212" height="114" rx="10" fill="#fef3ec" stroke="#e06d38" />
        <text x="360" y="48" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-size="11" font-weight="700" fill="#c45624">${isBg ? 'Фактор 2 (експоненциален)' : 'Factor 2 (exponential)'}</text>
        <text x="360" y="82" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12.5" font-weight="700" fill="#1c1e2a">(1 − λ/n)ⁿ</text>
        <text x="360" y="116" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="13" font-weight="700" fill="#c45624">→  e⁻λ</text>

        <rect x="486" y="24" width="232" height="114" rx="10" fill="#f7f8fa" stroke="#e3e6ed" />
        <text x="602" y="48" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-size="11" font-weight="700" fill="#626778">${isBg ? 'Фактор 3 (остатъчен)' : 'Factor 3 (tail)'}</text>
        <text x="602" y="82" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12.5" font-weight="700" fill="#1c1e2a">(1 − λ/n)⁻ᵏ</text>
        <text x="602" y="116" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="13" font-weight="700" fill="#2d7a6e">→  1</text>

        <!-- Final combined banner -->
        <rect x="86" y="154" width="568" height="52" rx="10" fill="#1c1e2a" />
        <text x="370" y="185" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="14" font-weight="700" fill="#86e3d3">lim (n→∞) C(n,k) (λ/n)ᵏ (1−λ/n)ⁿ⁻ᵏ  =  (λᵏ / k!) e⁻λ</text>
      </svg>
    `;
    return { title, caption, svg };
  }

  if (lessonId === 'lagrange-multipliers-and-constrained-optimization') {
    const title = isBg
      ? 'Допирателност на линията на ниво и колинеарност на ∇f и ∇g'
      : 'Tangency of the level curve and collinearity of ∇f and ∇g';
    const caption = isBg
      ? String.raw`В точката на условен екстремум $(x_0, y_0)$ и двата градиента $\nabla f$ и $\nabla g$ са перпендикулярни на общия допирателен вектор $\mathbf{r}'(0)$, затова лежат на една права.`
      : String.raw`At a constrained extremum $(x_0, y_0)$, both gradients $\nabla f$ and $\nabla g$ are orthogonal to the shared tangent vector $\mathbf{r}'(0)$, hence collinear.`;

    const svg = `
      <svg class="mm-proof-svg" viewBox="0 0 740 226" role="img" aria-label="${title}" xmlns="http://www.w3.org/2000/svg">
        <rect x="0" y="0" width="740" height="226" rx="10" fill="#ffffff" />

        <!-- Left: Constraint curve + tangent level curve -->
        <rect x="20" y="18" width="380" height="190" rx="11" fill="#f7f8fa" stroke="#e3e6ed" />
        <!-- Constraint curve g(x,y) = c -->
        <path d="M 60 184 Q 186 44 352 150" fill="none" stroke="#1c1e2a" stroke-width="2.6" />
        <!-- Tangent level curve f(x,y) = k* -->
        <path d="M 78 96 Q 204 128 334 62" fill="none" stroke="#2d7a6e" stroke-width="2.4" stroke-dasharray="6,3" />
        <!-- Common tangent line -->
        <line x1="106" y1="110" x2="306" y2="104" stroke="#8d93a5" stroke-width="1.6" />

        <!-- Shared tangency point -->
        <circle cx="206" cy="107" r="5.5" fill="#1c1e2a" />
        <!-- Tangent vector r'(0) -->
        <line x1="206" y1="107" x2="278" y2="105" stroke="#1c1e2a" stroke-width="2.2" />
        <polygon points="282,105 272,100 272,110" fill="#1c1e2a" />
        <!-- Grad f and Grad g along normal -->
        <line x1="206" y1="107" x2="206" y2="34" stroke="#e06d38" stroke-width="2.8" />
        <polygon points="206,28 200,38 212,38" fill="#e06d38" />
        <line x1="206" y1="107" x2="206" y2="56" stroke="#2d7a6e" stroke-width="2.8" />
        <polygon points="206,50 200,60 212,60" fill="#2d7a6e" />
        <!-- Right angle marker -->
        <rect x="206" y="93" width="13" height="13" fill="none" stroke="#626778" stroke-width="1.5" />

        <text x="220" y="39" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#c45624">∇f</text>
        <text x="220" y="64" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#2d7a6e">∇g</text>
        <text x="284" y="102" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="#1c1e2a">r'(0)</text>
        <text x="82" y="182" font-family="IBM Plex Mono, monospace" font-size="11" fill="#1c1e2a">g(x,y)=c</text>
        <text x="292" y="56" font-family="IBM Plex Mono, monospace" font-size="11" fill="#2d7a6e">f(x,y)=k*</text>

        <!-- Right: 3-step algebraic chain -->
        <rect x="420" y="18" width="300" height="190" rx="11" fill="#1c1e2a" />
        <text x="570" y="48" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-size="12" font-weight="700" fill="#86e3d3">${isBg ? 'Двойна ортогоналност' : 'Dual orthogonality'}</text>
        <text x="570" y="84" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" fill="#ffffff">∇g · r'(0) = 0   (g = const)</text>
        <text x="570" y="114" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" fill="#ffffff">∇f · r'(0) = 0   (екстремум)</text>
        <line x1="446" y1="134" x2="694" y2="134" stroke="#3b4057" stroke-width="1.2" />
        <text x="570" y="166" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="13.5" font-weight="700" fill="#f3a683">∇f(x₀, y₀) = λ ∇g(x₀, y₀)</text>
      </svg>
    `;
    return { title, caption, svg };
  }

  if (lessonId === 'shannon-entropy-and-huffman-coding') {
    const title = isBg
      ? 'Двоично префиксно дърво и неравенството на Крафт Σ 2⁻ˡ ≤ 1'
      : 'Binary prefix tree and Kraft’s inequality Σ 2⁻ˡ ≤ 1';
    const caption = isBg
      ? String.raw`Всяко листо на дълбочина $\ell_i$ заема дял $2^{-\ell_i}$ от пространството на кода, без да се припокрива с друго листо, откъдето следва $L \ge H(X)$.`
      : String.raw`Each leaf at depth $\ell_i$ claims a disjoint fraction $2^{-\ell_i}$ of the code space, yielding Kraft’s inequality and Shannon’s lower bound $L \ge H(X)$.`;

    const svg = `
      <svg class="mm-proof-svg" viewBox="0 0 740 226" role="img" aria-label="${title}" xmlns="http://www.w3.org/2000/svg">
        <rect x="0" y="0" width="740" height="226" rx="10" fill="#ffffff" />

        <!-- Left: Prefix tree -->
        <rect x="20" y="18" width="338" height="190" rx="11" fill="#f7f8fa" stroke="#e3e6ed" />
        <line x1="168" y1="44" x2="92" y2="96" stroke="#1c1e2a" stroke-width="2" />
        <line x1="168" y1="44" x2="244" y2="96" stroke="#1c1e2a" stroke-width="2" />
        <line x1="244" y1="96" x2="196" y2="146" stroke="#1c1e2a" stroke-width="2" />
        <line x1="244" y1="96" x2="292" y2="146" stroke="#1c1e2a" stroke-width="2" />
        <line x1="292" y1="146" x2="262" y2="184" stroke="#1c1e2a" stroke-width="2" />
        <line x1="292" y1="146" x2="322" y2="184" stroke="#1c1e2a" stroke-width="2" />

        <circle cx="168" cy="44" r="12" fill="#1c1e2a" />
        <circle cx="244" cy="96" r="10" fill="#ffffff" stroke="#1c1e2a" stroke-width="2" />
        <circle cx="292" cy="146" r="10" fill="#ffffff" stroke="#1c1e2a" stroke-width="2" />

        <!-- Leaves -->
        <circle cx="92" cy="96" r="16" fill="#e6f4f1" stroke="#2d7a6e" stroke-width="2.2" />
        <text x="92" y="100" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#1b5a50">A:0</text>

        <circle cx="196" cy="146" r="16" fill="#fef3ec" stroke="#e06d38" stroke-width="2.2" />
        <text x="196" y="150" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="#c45624">B:10</text>

        <circle cx="262" cy="184" r="15" fill="#eef2ff" stroke="#3c63a8" stroke-width="2" />
        <text x="262" y="188" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10" font-weight="700" fill="#3c63a8">C</text>

        <circle cx="322" cy="184" r="15" fill="#eef2ff" stroke="#3c63a8" stroke-width="2" />
        <text x="322" y="188" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10" font-weight="700" fill="#3c63a8">D</text>

        <!-- Unit bar Kraft partition -->
        <rect x="380" y="18" width="340" height="190" rx="11" fill="#1c1e2a" />
        <text x="550" y="48" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-size="12" font-weight="700" fill="#86e3d3">${isBg ? 'Разбиване на единицата (Крафт)' : 'Unit interval partition (Kraft)'}</text>
        <rect x="404" y="68" width="146" height="30" rx="4" fill="#2d7a6e" />
        <text x="477" y="87" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="#ffffff">2⁻¹ = ½ (A)</text>
        <rect x="552" y="68" width="73" height="30" rx="4" fill="#e06d38" />
        <text x="588" y="87" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10.5" font-weight="700" fill="#ffffff">¼</text>
        <rect x="627" y="68" width="35" height="30" rx="4" fill="#3c63a8" />
        <text x="644" y="87" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="9.5" font-weight="700" fill="#ffffff">⅛</text>
        <rect x="664" y="68" width="35" height="30" rx="4" fill="#6b8ad6" />
        <text x="681" y="87" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="9.5" font-weight="700" fill="#ffffff">⅛</text>

        <text x="550" y="132" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" fill="#ffffff">Σ 2⁻ˡ ≤ 1  ⇒  H(X) − L ≤ 0</text>
        <text x="550" y="166" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="13.5" font-weight="700" fill="#f3a683">H(X) ≤ L &lt; H(X) + 1</text>
      </svg>
    `;
    return { title, caption, svg };
  }

  if (lessonId === 'group-actions-and-burnside-lemma') {
    const title = isBg
      ? 'Двойно броене на таблицата G × X в доказателството на лемата на Бърнсайд'
      : 'Double-counting the G × X incidence table in Burnside’s lemma';
    const caption = isBg
      ? String.raw`Сумирането на единиците по редове дава $\sum |\operatorname{Fix}(g)|$, а сумирането по стълбове дава $\sum |G_x| = |G| \cdot |X/G|$.`
      : String.raw`Summing marks by rows counts $\sum |\operatorname{Fix}(g)|$, while summing by columns counts $\sum |G_x| = |G| \cdot |X/G|$.`;

    const svg = `
      <svg class="mm-proof-svg" viewBox="0 0 740 226" role="img" aria-label="${title}" xmlns="http://www.w3.org/2000/svg">
        <rect x="0" y="0" width="740" height="226" rx="10" fill="#ffffff" />

        <!-- Incidence Matrix G x X -->
        <rect x="20" y="18" width="388" height="190" rx="11" fill="#f7f8fa" stroke="#e3e6ed" />
        <text x="214" y="40" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-size="11.5" font-weight="700" fill="#1c1e2a">${isBg ? 'Таблица на двойките (g, x) с g·x = x' : 'Incidence table of pairs (g, x) with g·x = x'}</text>

        <!-- Columns header -->
        <text x="106" y="64" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10.5" font-weight="700" fill="#2d7a6e">x₁</text>
        <text x="158" y="64" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10.5" font-weight="700" fill="#2d7a6e">x₂</text>
        <text x="210" y="64" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10.5" font-weight="700" fill="#c45624">x₃</text>
        <text x="262" y="64" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10.5" font-weight="700" fill="#c45624">x₄</text>
        <text x="342" y="64" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10.5" font-weight="700" fill="#626778">|Fix(g)|</text>

        <!-- Rows -->
        <text x="48" y="92" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="#1c1e2a">g₀=e</text>
        <text x="48" y="122" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="#1c1e2a">g₁</text>
        <text x="48" y="152" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="#1c1e2a">g₂</text>

        <!-- Marks -->
        <rect x="86" y="76" width="40" height="22" rx="4" fill="#e6f4f1" /><text x="106" y="91" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="#2d7a6e">✓</text>
        <rect x="138" y="76" width="40" height="22" rx="4" fill="#e6f4f1" /><text x="158" y="91" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="#2d7a6e">✓</text>
        <rect x="190" y="76" width="40" height="22" rx="4" fill="#fef3ec" /><text x="210" y="91" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="#c45624">✓</text>
        <rect x="242" y="76" width="40" height="22" rx="4" fill="#fef3ec" /><text x="262" y="91" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="#c45624">✓</text>
        <text x="342" y="91" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="#1c1e2a">4</text>

        <rect x="86" y="106" width="40" height="22" rx="4" fill="#e6f4f1" /><text x="106" y="121" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="#2d7a6e">✓</text>
        <rect x="138" y="106" width="40" height="22" rx="4" fill="#ffffff" stroke="#e3e6ed" />
        <rect x="190" y="106" width="40" height="22" rx="4" fill="#ffffff" stroke="#e3e6ed" />
        <rect x="242" y="106" width="40" height="22" rx="4" fill="#ffffff" stroke="#e3e6ed" />
        <text x="342" y="121" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="#1c1e2a">1</text>

        <rect x="86" y="136" width="40" height="22" rx="4" fill="#e6f4f1" /><text x="106" y="151" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="#2d7a6e">✓</text>
        <rect x="138" y="136" width="40" height="22" rx="4" fill="#e6f4f1" /><text x="158" y="151" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="#2d7a6e">✓</text>
        <rect x="190" y="136" width="40" height="22" rx="4" fill="#ffffff" stroke="#e3e6ed" />
        <rect x="242" y="136" width="40" height="22" rx="4" fill="#fef3ec" /><text x="262" y="151" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="#c45624">✓</text>
        <text x="342" y="151" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="#1c1e2a">3</text>

        <text x="186" y="190" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-size="10.5" font-weight="700" fill="#626778">${isBg ? 'по стълбове: Σ |Gₓ| = Σ |G| / |Oₓ|' : 'by columns: Σ |Gₓ| = Σ |G| / |Oₓ|'}</text>

        <!-- Right summary -->
        <rect x="424" y="18" width="296" height="190" rx="11" fill="#1c1e2a" />
        <text x="572" y="48" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-size="12" font-weight="700" fill="#86e3d3">${isBg ? 'Всяка орбита дава сума 1' : 'Each orbit sums to 1'}</text>
        <text x="572" y="84" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" fill="#ffffff">Σ_{g∈G} |Fix(g)| = Σ_{x∈X} |Gₓ|</text>
        <text x="572" y="114" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" fill="#86e3d3">= |G| · Σ_{O} (|O| · 1/|O|)</text>
        <line x1="450" y1="134" x2="694" y2="134" stroke="#3b4057" stroke-width="1.2" />
        <text x="572" y="168" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="13.5" font-weight="700" fill="#f3a683">|X/G| = (1/|G|) Σ |Fix(g)|</text>
      </svg>
    `;
    return { title, caption, svg };
  }

  return null;
}
