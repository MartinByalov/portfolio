// Visual proof diagrams for Completeness Batch 2 lessons (bilingual BG + EN, obsidian/white/copper/teal palette)

export function renderCompleteness2ProofDiagram(lessonId, lang) {
  const isBg = lang !== 'en';

  if (lessonId === 'euler-totient-and-rsa') {
    const title = isBg
      ? 'Теорема на Ойлер и двупосочната ключалка на RSA'
      : 'Euler’s theorem and the two-key RSA trapdoor';
    const caption = isBg
      ? String.raw`Тъй като $e d = 1 + k\varphi(n)$, повдигането на шифротекста $c = m^e$ на степен $d$ умножава $m$ по $(m^{\varphi(n)})^k \equiv 1^k \pmod{n}$ и връща точно $m$.`
      : String.raw`Because $e d = 1 + k\varphi(n)$, raising ciphertext $c = m^e$ to power $d$ multiplies $m$ by $(m^{\varphi(n)})^k \equiv 1^k \pmod{n}$, recovering $m$ identically.`;

    const svg = `
      <svg class="mm-proof-svg" viewBox="0 0 740 226" role="img" aria-label="${title}" xmlns="http://www.w3.org/2000/svg">
        <rect x="0" y="0" width="740" height="226" rx="10" fill="#ffffff" />

        <!-- Left: Trapdoor cycle -->
        <rect x="24" y="18" width="332" height="190" rx="12" fill="#f7f8fa" stroke="#e3e6ed" />
        <rect x="44" y="38" width="118" height="48" rx="9" fill="#ffffff" stroke="#1c1e2a" stroke-width="1.8" />
        <text x="103" y="67" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="13" font-weight="700" fill="#1c1e2a">m</text>
        <rect x="218" y="38" width="118" height="48" rx="9" fill="#fef3ec" stroke="#e06d38" stroke-width="1.8" />
        <text x="277" y="67" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="13" font-weight="700" fill="#c45624">c = mᵉ mod n</text>

        <line x1="166" y1="62" x2="210" y2="62" stroke="#e06d38" stroke-width="2.2" />
        <polygon points="216,62 205,56 205,68" fill="#e06d38" />
        <text x="190" y="52" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10.5" font-weight="700" fill="#c45624">(n, e)</text>

        <path d="M 277 92 C 277 140 103 140 103 92" fill="none" stroke="#2d7a6e" stroke-width="2.2" />
        <polygon points="103,88 97,99 109,99" fill="#2d7a6e" />
        <text x="190" y="148" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#2d7a6e">cᵈ ≡ mᵉᵈ ≡ m (mod n)</text>

        <rect x="52" y="162" width="276" height="32" rx="7" fill="#1c1e2a" />
        <text x="190" y="182" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="#ffffff">n = p·q  ⇒  φ(n) = (p − 1)(q − 1)</text>

        <!-- Right: Proof chain -->
        <rect x="380" y="18" width="336" height="190" rx="12" fill="#f7f8fa" stroke="#e3e6ed" />
        <rect x="398" y="34" width="300" height="38" rx="8" fill="#ffffff" stroke="#e3e6ed" />
        <text x="548" y="57" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#1c1e2a">gcd(a, n) = 1 ⇒ a^φ(n) ≡ 1 (mod n)</text>
        <rect x="398" y="84" width="300" height="38" rx="8" fill="#fef3ec" stroke="#e06d38" />
        <text x="548" y="107" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#c45624">e·d ≡ 1 (mod φ(n)) ⇒ e·d = 1 + k·φ(n)</text>
        <rect x="398" y="134" width="300" height="58" rx="9" fill="#1c1e2a" />
        <text x="548" y="159" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#ffffff">(mᵉ)ᵈ = m · (m^φ(n))ᵏ ≡ m (mod n)</text>
        <text x="548" y="179" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-size="10.5" font-weight="600" fill="#cfd3df">${isBg ? 'Теоремата на Ойлер гарантира точното отключване' : 'Euler’s theorem guarantees exact decryption'}</text>
      </svg>
    `;

    return { title, caption, svg };
  }

  if (lessonId === 'dynamic-programming-and-divide-and-conquer') {
    const title = isBg
      ? 'Свиване на експоненциално дърво от подзадачи в линейна ДП таблица'
      : 'Collapsing an exponential recursion tree into a linear DP table';
    const caption = isBg
      ? String.raw`Наивната рекурсия преизчислява едни и същи подзадачи (като $F_3$ и $F_2$) многократно, докато динамичното програмиране решава всяко състояние точно веднъж в $O(n)$.`
      : String.raw`Naive recursion recomputes overlapping subproblems (like $F_3$ and $F_2$) repeatedly, whereas dynamic programming solves each state once in $O(n)$.`;

    const svg = `
      <svg class="mm-proof-svg" viewBox="0 0 740 226" role="img" aria-label="${title}" xmlns="http://www.w3.org/2000/svg">
        <rect x="0" y="0" width="740" height="226" rx="10" fill="#ffffff" />

        <!-- Left: Overlapping tree -->
        <rect x="24" y="18" width="332" height="190" rx="12" fill="#f7f8fa" stroke="#e3e6ed" />
        <text x="190" y="38" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-size="11" font-weight="700" fill="#626778">${isBg ? 'Припокриващи се подзадачи' : 'Overlapping subproblems'}</text>
        <line x1="190" y1="64" x2="124" y2="106" stroke="#cbd0dc" stroke-width="1.8" />
        <line x1="190" y1="64" x2="256" y2="106" stroke="#cbd0dc" stroke-width="1.8" />
        <line x1="124" y1="106" x2="84" y2="152" stroke="#cbd0dc" stroke-width="1.8" />
        <line x1="124" y1="106" x2="164" y2="152" stroke="#cbd0dc" stroke-width="1.8" />
        <line x1="256" y1="106" x2="220" y2="152" stroke="#cbd0dc" stroke-width="1.8" />
        <line x1="256" y1="106" x2="294" y2="152" stroke="#cbd0dc" stroke-width="1.8" />

        <circle cx="190" cy="64" r="16" fill="#1c1e2a" /><text x="190" y="69" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#ffffff">F₅</text>
        <circle cx="124" cy="106" r="15" fill="#ffffff" stroke="#1c1e2a" stroke-width="1.8" /><text x="124" y="111" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#1c1e2a">F₄</text>
        <circle cx="256" cy="106" r="15" fill="#fef3ec" stroke="#e06d38" stroke-width="2" /><text x="256" y="111" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#c45624">F₃</text>
        <circle cx="84" cy="152" r="15" fill="#fef3ec" stroke="#e06d38" stroke-width="2" /><text x="84" y="157" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#c45624">F₃</text>
        <circle cx="164" cy="152" r="15" fill="#e6f4f1" stroke="#2d7a6e" stroke-width="2" /><text x="164" y="157" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#2d7a6e">F₂</text>
        <circle cx="220" cy="152" r="15" fill="#e6f4f1" stroke="#2d7a6e" stroke-width="2" /><text x="220" y="157" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#2d7a6e">F₂</text>
        <circle cx="294" cy="152" r="15" fill="#ffffff" stroke="#cbd0dc" stroke-width="1.5" /><text x="294" y="157" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#626778">F₁</text>
        <text x="190" y="194" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10.5" font-weight="700" fill="#c45624">${isBg ? 'F₃ и F₂ се смятат по много пъти (O(φⁿ))' : 'F₃ & F₂ recomputed repeatedly (O(φⁿ))'}</text>

        <!-- Right: DP table + Master formula -->
        <rect x="380" y="18" width="336" height="190" rx="12" fill="#f7f8fa" stroke="#e3e6ed" />
        <rect x="398" y="34" width="300" height="38" rx="8" fill="#ffffff" stroke="#e3e6ed" />
        <text x="548" y="57" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#1c1e2a">dp[0..5] = [ 0, 1, 1, 2, 3, 5 ]  (O(n))</text>
        <rect x="398" y="84" width="300" height="38" rx="8" fill="#fef3ec" stroke="#e06d38" />
        <text x="548" y="107" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#c45624">dp[S] = 1 + min dp[S − cᵢ]  (Bellman)</text>
        <rect x="398" y="134" width="300" height="58" rx="9" fill="#1c1e2a" />
        <text x="548" y="159" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#ffffff">T(n) = 2T(n/2) + O(n)  ⇒  O(n log n)</text>
        <text x="548" y="179" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-size="10.5" font-weight="600" fill="#cfd3df">${isBg ? 'Разделяй и владей (независими) vs ДП (припокриващи се)' : 'Divide & conquer (disjoint) vs DP (overlapping)'}</text>
      </svg>
    `;

    return { title, caption, svg };
  }

  if (lessonId === 'normal-subgroups-and-quotient-groups') {
    const title = isBg
      ? 'Условие за нормалност g N g⁻¹ = N и коректност на факторгрупата G / N'
      : 'Normality condition g N g⁻¹ = N and well-defined quotient G / N';
    const caption = isBg
      ? String.raw`При $N \trianglelefteq G$ произведението на два съседни класа $(a N)(b N) = (a b) N$ не зависи от избраните представители, защото $b^{-1} n_1 b \in N$.`
      : String.raw`When $N \trianglelefteq G$, multiplying any representatives of $a N$ and $b N$ lands in $(a b) N$ because conjugation keeps $b^{-1} n_1 b$ inside $N$.`;

    const svg = `
      <svg class="mm-proof-svg" viewBox="0 0 740 226" role="img" aria-label="${title}" xmlns="http://www.w3.org/2000/svg">
        <rect x="0" y="0" width="740" height="226" rx="10" fill="#ffffff" />

        <!-- Left: Coset partition & collapse -->
        <rect x="24" y="18" width="332" height="190" rx="12" fill="#f7f8fa" stroke="#e3e6ed" />
        <text x="190" y="38" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#1c1e2a">ℤ₁₂  ──π──▶  ℤ₁₂ / {0,4,8} ≅ ℤ₄</text>
        <rect x="44" y="50" width="150" height="28" rx="6" fill="#1c1e2a" />
        <text x="119" y="68" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="#ffffff">N = {0, 4, 8}</text>
        <rect x="44" y="84" width="150" height="28" rx="6" fill="#fef3ec" stroke="#e06d38" />
        <text x="119" y="102" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="#c45624">1+N = {1, 5, 9}</text>
        <rect x="44" y="118" width="150" height="28" rx="6" fill="#ffffff" stroke="#cbd0dc" />
        <text x="119" y="136" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="#1c1e2a">2+N = {2, 6, 10}</text>
        <rect x="44" y="152" width="150" height="28" rx="6" fill="#e6f4f1" stroke="#2d7a6e" />
        <text x="119" y="170" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="#2d7a6e">3+N = {3, 7, 11}</text>

        <line x1="202" y1="64" x2="254" y2="64" stroke="#1c1e2a" stroke-width="1.6" />
        <line x1="202" y1="98" x2="254" y2="98" stroke="#e06d38" stroke-width="1.6" />
        <line x1="202" y1="132" x2="254" y2="132" stroke="#626778" stroke-width="1.6" />
        <line x1="202" y1="166" x2="254" y2="166" stroke="#2d7a6e" stroke-width="1.6" />

        <circle cx="284" cy="64" r="14" fill="#1c1e2a" /><text x="284" y="68" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#ffffff">0</text>
        <circle cx="284" cy="98" r="14" fill="#e06d38" /><text x="284" y="102" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#ffffff">1</text>
        <circle cx="284" cy="132" r="14" fill="#626778" /><text x="284" y="136" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#ffffff">2</text>
        <circle cx="284" cy="166" r="14" fill="#2d7a6e" /><text x="284" y="170" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#ffffff">3</text>

        <!-- Right: Proof steps -->
        <rect x="380" y="18" width="336" height="190" rx="12" fill="#f7f8fa" stroke="#e3e6ed" />
        <rect x="398" y="34" width="300" height="38" rx="8" fill="#ffffff" stroke="#e3e6ed" />
        <text x="548" y="57" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#1c1e2a">N ◁ G  ⇔  g N g⁻¹ = N  (∀ g ∈ G)</text>
        <rect x="398" y="84" width="300" height="38" rx="8" fill="#fef3ec" stroke="#e06d38" />
        <text x="548" y="107" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#c45624">(a n₁)(b n₂) = a b (b⁻¹ n₁ b) n₂ ∈ (ab)N</text>
        <rect x="398" y="134" width="300" height="58" rx="9" fill="#1c1e2a" />
        <text x="548" y="159" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#ffffff">(a N)(b N) = (a b) N,   |G/N| = |G|/|N|</text>
        <text x="548" y="179" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-size="10.5" font-weight="600" fill="#cfd3df">${isBg ? 'Всеки цял съседен клас се свива в един елемент' : 'Each entire coset collapses into a single quotient element'}</text>
      </svg>
    `;

    return { title, caption, svg };
  }

  if (lessonId === 'cyclic-and-permutation-groups') {
    const title = isBg
      ? 'Разлагане на пермутация на непресичащи се цикли в S₅'
      : 'Disjoint cycle decomposition in S₅';
    const caption = isBg
      ? String.raw`Непресичащите се цикли $(1\ 2\ 3)$ и $(4\ 5)$ комутират, затова редът е $\operatorname{lcm}(3, 2) = 6$, а знакът е $(-1)^{(3-1)+(2-1)} = -1$.`
      : String.raw`Disjoint cycles $(1\ 2\ 3)$ and $(4\ 5)$ commute, so the order equals $\operatorname{lcm}(3, 2) = 6$ and the sign equals $(-1)^{(3-1)+(2-1)} = -1$.`;

    const svg = `
      <svg class="mm-proof-svg" viewBox="0 0 740 226" role="img" aria-label="${title}" xmlns="http://www.w3.org/2000/svg">
        <rect x="0" y="0" width="740" height="226" rx="10" fill="#ffffff" />

        <!-- Left: Two disjoint directed cycles -->
        <rect x="24" y="18" width="332" height="190" rx="12" fill="#f7f8fa" stroke="#e3e6ed" />
        <!-- 3-cycle (1 2 3) -->
        <circle cx="118" cy="112" r="46" fill="none" stroke="#e06d38" stroke-width="2" stroke-dasharray="5 3" />
        <circle cx="118" cy="66" r="15" fill="#e06d38" /><text x="118" y="71" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#ffffff">1</text>
        <circle cx="158" cy="135" r="15" fill="#e06d38" /><text x="158" y="140" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#ffffff">2</text>
        <circle cx="78" cy="135" r="15" fill="#e06d38" /><text x="78" y="140" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#ffffff">3</text>
        <text x="118" y="186" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#c45624">(1 2 3)  L₁ = 3</text>

        <!-- 2-cycle (4 5) -->
        <line x1="274" y1="78" x2="274" y2="142" stroke="#2d7a6e" stroke-width="2.4" stroke-dasharray="4 3" />
        <circle cx="274" cy="78" r="15" fill="#2d7a6e" /><text x="274" y="83" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#ffffff">4</text>
        <circle cx="274" cy="142" r="15" fill="#2d7a6e" /><text x="274" y="147" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#ffffff">5</text>
        <text x="274" y="186" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#2d7a6e">(4 5)  L₂ = 2</text>

        <!-- Right: Order & parity laws -->
        <rect x="380" y="18" width="336" height="190" rx="12" fill="#f7f8fa" stroke="#e3e6ed" />
        <rect x="398" y="34" width="300" height="38" rx="8" fill="#ffffff" stroke="#e3e6ed" />
        <text x="548" y="57" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#1c1e2a">σʳ = c₁ʳ c₂ʳ = e  ⇔  L₁ | r ∧ L₂ | r</text>
        <rect x="398" y="84" width="300" height="38" rx="8" fill="#fef3ec" stroke="#e06d38" />
        <text x="548" y="107" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#c45624">ord(σ) = lcm(L₁, …, Lₘ) = lcm(3, 2) = 6</text>
        <rect x="398" y="134" width="300" height="58" rx="9" fill="#1c1e2a" />
        <text x="548" y="159" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#ffffff">sgn(σ) = (−1)^Σ(Lᵢ − 1) = (−1)³ = −1</text>
        <text x="548" y="179" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-size="10.5" font-weight="600" fill="#cfd3df">${isBg ? 'Четните пермутации образуват Aₙ с ред n! / 2' : 'Even permutations form Aₙ of order n! / 2'}</text>
      </svg>
    `;

    return { title, caption, svg };
  }

  if (lessonId === 'polynomial-rings-and-factorization') {
    const title = isBg
      ? 'Конструкция на Кронекер: от неразложим полином към ново поле F[x]/(p(x))'
      : 'Kronecker’s construction: from an irreducible polynomial to a new field F[x]/(p(x))';
    const caption = isBg
      ? String.raw`За неразложим $p(x)$ всеки ненулев остатък $r(x)$ има $\gcd(r, p) = 1$, затова тъждеството на Безу $u r + v p = 1$ дава директно обратния елемент $\bar{u} = \bar{r}^{-1}$.`
      : String.raw`For irreducible $p(x)$, every nonzero remainder $r(x)$ satisfies $\gcd(r, p) = 1$, so Bézout’s identity $u r + v p = 1$ directly yields its inverse $\bar{u} = \bar{r}^{-1}$.`;

    const svg = `
      <svg class="mm-proof-svg" viewBox="0 0 740 226" role="img" aria-label="${title}" xmlns="http://www.w3.org/2000/svg">
        <rect x="0" y="0" width="740" height="226" rx="10" fill="#ffffff" />

        <!-- Left: Two flagship field constructions -->
        <rect x="24" y="18" width="332" height="190" rx="12" fill="#f7f8fa" stroke="#e3e6ed" />
        <rect x="44" y="34" width="292" height="68" rx="9" fill="#ffffff" stroke="#1c1e2a" stroke-width="1.6" />
        <text x="190" y="58" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#1c1e2a">ℝ[x] / (x² + 1)  ≅  ℂ</text>
        <text x="190" y="82" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11" fill="#626778">x̄ = i,   x̄² = −1</text>

        <rect x="44" y="118" width="292" height="72" rx="9" fill="#fef3ec" stroke="#e06d38" stroke-width="1.8" />
        <text x="190" y="142" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#c45624">𝔽₂[x] / (x² + x + 1)  ≅  𝔽₄</text>
        <text x="190" y="166" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11" fill="#8b4524">{ 0, 1, α, α + 1 },   α² = α + 1</text>

        <!-- Right: Field proof chain -->
        <rect x="380" y="18" width="336" height="190" rx="12" fill="#f7f8fa" stroke="#e3e6ed" />
        <rect x="398" y="34" width="300" height="38" rx="8" fill="#ffffff" stroke="#e3e6ed" />
        <text x="548" y="57" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#1c1e2a">f = q·p + r   (deg r &lt; deg p)</text>
        <rect x="398" y="84" width="300" height="38" rx="8" fill="#fef3ec" stroke="#e06d38" />
        <text x="548" y="107" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#c45624">p irred. ⇒ gcd(r, p) = 1 ⇒ u·r + v·p = 1</text>
        <rect x="398" y="134" width="300" height="58" rx="9" fill="#1c1e2a" />
        <text x="548" y="159" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#ffffff">r̄⁻¹ = ū  ∈  F[x]/(p),   p(α) = 0</text>
        <text x="548" y="179" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-size="10.5" font-weight="600" fill="#cfd3df">${isBg ? 'Всеки ненулев остатък е обратим и α е корен на p' : 'Every nonzero remainder is invertible and α is a root of p'}</text>
      </svg>
    `;

    return { title, caption, svg };
  }

  if (lessonId === 'continued-fractions') {
    const title = isBg
      ? 'Редуващо се ограждане на числото x от подходящите дроби pₖ / qₖ'
      : 'Alternating bracketing of x by convergents pₖ / qₖ';
    const caption = isBg
      ? String.raw`От $p_k q_{k-1} - p_{k-1} q_k = (-1)^{k-1}$ четните подходящи дроби растат под $x$, нечетните намаляват над $x$, а грешката е по-малка от $1 / (q_k q_{k+1})$.`
      : String.raw`From $p_k q_{k-1} - p_{k-1} q_k = (-1)^{k-1}$, even convergents rise from below $x$ while odd ones fall from above, with error under $1 / (q_k q_{k+1})$.`;

    const svg = `
      <svg class="mm-proof-svg" viewBox="0 0 740 226" role="img" aria-label="${title}" xmlns="http://www.w3.org/2000/svg">
        <rect x="0" y="0" width="740" height="226" rx="10" fill="#ffffff" />

        <!-- Left: Number line alternating convergence for 43/19 -->
        <rect x="24" y="18" width="332" height="190" rx="12" fill="#f7f8fa" stroke="#e3e6ed" />
        <text x="190" y="42" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#1c1e2a">43/19 = [2, 3, 1, 4] ≈ 2.2632</text>
        <line x1="48" y1="126" x2="332" y2="126" stroke="#1c1e2a" stroke-width="2" />

        <!-- Target x -->
        <line x1="254" y1="74" x2="254" y2="162" stroke="#1c1e2a" stroke-width="1.6" stroke-dasharray="4 3" />
        <text x="254" y="66" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="#1c1e2a">43/19</text>

        <!-- p0/q0 = 2 (below) -->
        <circle cx="68" cy="126" r="5.5" fill="#2d7a6e" />
        <text x="68" y="150" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10.5" font-weight="700" fill="#2d7a6e">2/1</text>

        <!-- p1/q1 = 7/3 = 2.333 (above) -->
        <circle cx="308" cy="126" r="5.5" fill="#e06d38" />
        <text x="308" y="110" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10.5" font-weight="700" fill="#c45624">7/3</text>

        <!-- p2/q2 = 9/4 = 2.25 (below) -->
        <circle cx="222" cy="126" r="5.5" fill="#2d7a6e" />
        <text x="222" y="150" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10.5" font-weight="700" fill="#2d7a6e">9/4</text>

        <!-- Jumping arcs -->
        <path d="M 68 118 Q 188 74 306 118" fill="none" stroke="#e06d38" stroke-width="1.6" />
        <path d="M 306 134 Q 264 176 224 134" fill="none" stroke="#2d7a6e" stroke-width="1.6" />
        <text x="190" y="192" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-size="10.5" font-weight="700" fill="#626778">${isBg ? 'Четни отдолу (зелено)  |  Нечетни отгоре (медно)' : 'Even below (teal)  |  Odd above (copper)'}</text>

        <!-- Right: Euler recurrences & determinant -->
        <rect x="380" y="18" width="336" height="190" rx="12" fill="#f7f8fa" stroke="#e3e6ed" />
        <rect x="398" y="34" width="300" height="38" rx="8" fill="#ffffff" stroke="#e3e6ed" />
        <text x="548" y="57" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#1c1e2a">pₖ = aₖpₖ₋₁ + pₖ₋₂,  qₖ = aₖqₖ₋₁ + qₖ₋₂</text>
        <rect x="398" y="84" width="300" height="38" rx="8" fill="#fef3ec" stroke="#e06d38" />
        <text x="548" y="107" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#c45624">pₖqₖ₋₁ − pₖ₋₁qₖ = (−1)ᵏ⁻¹ ⇒ gcd = 1</text>
        <rect x="398" y="134" width="300" height="58" rx="9" fill="#1c1e2a" />
        <text x="548" y="159" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#ffffff">|x − pₖ/qₖ| &lt; 1 / (qₖ · qₖ₊₁) &lt; 1 / qₖ²</text>
        <text x="548" y="179" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-size="10.5" font-weight="600" fill="#cfd3df">${isBg ? 'Квадратично бърза точност спрямо знаменателя qₖ' : 'Quadratically tight accuracy in denominator qₖ'}</text>
      </svg>
    `;

    return { title, caption, svg };
  }

  return null;
}
