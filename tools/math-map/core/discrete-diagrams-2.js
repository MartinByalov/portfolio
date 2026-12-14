// Visual proof diagrams for Number Theory, Algorithms, and Advanced Graph Theory lessons (BG + EN)

export function renderDiscreteProofDiagram2(lessonId, lang) {
  const isBg = lang !== 'en';

  if (lessonId === 'chinese-remainder-theorem') {
    const title = isBg
      ? 'Конструктивно доказателство на Китайската теорема за остатъците'
      : 'Constructive Proof of the Chinese Remainder Theorem';
    const caption = isBg
      ? String.raw`От тъждеството на Безу $m u + n v = 1$ построяваме два независими „включвателя“ $n v$ и $m u$, които комбинират двата остатъка без конфликт.`
      : String.raw`From Bézout’s identity $m u + n v = 1$, we build two orthogonal switches $n v$ and $m u$ that combine both remainders independently.`;

    const svg = `
      <svg class="mm-proof-svg" viewBox="0 0 740 226" role="img" aria-label="${title}" xmlns="http://www.w3.org/2000/svg">
        <rect x="0" y="0" width="740" height="226" rx="10" fill="#ffffff" />

        <!-- Left: Bézout identity -->
        <rect x="24" y="22" width="210" height="182" rx="12" fill="#f7f8fa" stroke="#e3e6ed" />
        <text x="129" y="48" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-size="11.5" font-weight="700" fill="#1c1e2a">${
          isBg ? 'Взаимно прости модули' : 'Coprime moduli'
        }</text>
        <rect x="40" y="64" width="178" height="36" rx="8" fill="#1c1e2a" />
        <text x="129" y="87" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12.5" font-weight="700" fill="#ffffff">gcd(m, n) = 1</text>
        <rect x="40" y="112" width="178" height="38" rx="8" fill="#fef3ec" stroke="#e06d38" />
        <text x="129" y="136" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12.5" font-weight="700" fill="#c45624">m·u + n·v = 1</text>
        <text x="129" y="176" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-size="10.5" font-weight="600" fill="#626778">${
          isBg ? 'Тъждество на Безу' : 'Bézout’s identity'
        }</text>

        <!-- Arrow -->
        <line x1="242" y1="113" x2="274" y2="113" stroke="#e06d38" stroke-width="2.2" />
        <polygon points="280,113 270,108 270,118" fill="#e06d38" />

        <!-- Right: Switches & Combination -->
        <rect x="286" y="22" width="430" height="182" rx="12" fill="#f7f8fa" stroke="#e3e6ed" />
        <rect x="304" y="38" width="190" height="62" rx="8" fill="#ffffff" stroke="#e3e6ed" />
        <text x="399" y="61" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#c45624">n·v ≡ 1 (mod m)</text>
        <text x="399" y="84" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="600" fill="#626778">n·v ≡ 0 (mod n)</text>

        <rect x="508" y="38" width="190" height="62" rx="8" fill="#ffffff" stroke="#e3e6ed" />
        <text x="603" y="61" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="600" fill="#626778">m·u ≡ 0 (mod m)</text>
        <text x="603" y="84" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#c45624">m·u ≡ 1 (mod n)</text>

        <rect x="304" y="118" width="394" height="68" rx="9" fill="#1c1e2a" />
        <text x="501" y="146" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="13.5" font-weight="700" fill="#ffffff">x₀ = a·(n·v) + b·(m·u)</text>
        <text x="501" y="170" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-size="11" font-weight="600" fill="#f6a278">${
          isBg ? 'Единствено решение по модул m·n' : 'Unique solution modulo m·n'
        }</text>
      </svg>
    `;
    return { title, caption, svg };
  }

  if (lessonId === 'fermats-little-theorem') {
    const title = isBg
      ? 'Доказателство на Малката теорема на Ферма чрез пермутация на остатъците'
      : 'Proof of Fermat’s Little Theorem via Remainder Permutation';
    const caption = isBg
      ? String.raw`Умножението на $\{1, 2, 3, 4\}$ по $a = 3$ по модул $p = 5$ само размества същите остатъци, затова $3^4 \cdot 4! \equiv 4! \pmod{5}$.`
      : String.raw`Multiplying $\{1, 2, 3, 4\}$ by $a = 3$ modulo $p = 5$ merely permutes the same remainders, giving $3^4 \cdot 4! \equiv 4! \pmod{5}$.`;

    const svg = `
      <svg class="mm-proof-svg" viewBox="0 0 740 226" role="img" aria-label="${title}" xmlns="http://www.w3.org/2000/svg">
        <rect x="0" y="0" width="740" height="226" rx="10" fill="#ffffff" />

        <!-- Left: Permutation table for p=5, a=3 -->
        <rect x="24" y="18" width="352" height="190" rx="12" fill="#f7f8fa" stroke="#e3e6ed" />
        <text x="200" y="42" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-size="11.5" font-weight="700" fill="#1c1e2a">${
          isBg ? 'Пример: p = 5, a = 3 (умножение по 3 mod 5)' : 'Example: p = 5, a = 3 (multiply by 3 mod 5)'
        }</text>

        <!-- Row 1: original S -->
        <rect x="48" y="56" width="52" height="34" rx="7" fill="#1c1e2a" /><text x="74" y="78" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="13" font-weight="700" fill="#ffffff">1</text>
        <rect x="122" y="56" width="52" height="34" rx="7" fill="#1c1e2a" /><text x="148" y="78" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="13" font-weight="700" fill="#ffffff">2</text>
        <rect x="196" y="56" width="52" height="34" rx="7" fill="#1c1e2a" /><text x="222" y="78" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="13" font-weight="700" fill="#ffffff">3</text>
        <rect x="270" y="56" width="52" height="34" rx="7" fill="#1c1e2a" /><text x="296" y="78" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="13" font-weight="700" fill="#ffffff">4</text>

        <!-- Arrows -->
        <line x1="74" y1="92" x2="74" y2="124" stroke="#e06d38" stroke-width="1.8" />
        <line x1="148" y1="92" x2="148" y2="124" stroke="#e06d38" stroke-width="1.8" />
        <line x1="222" y1="92" x2="222" y2="124" stroke="#e06d38" stroke-width="1.8" />
        <line x1="296" y1="92" x2="296" y2="124" stroke="#e06d38" stroke-width="1.8" />
        <text x="200" y="114" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10.5" font-weight="700" fill="#c45624">× 3 (mod 5)</text>

        <!-- Row 2: permuted 3S -->
        <rect x="48" y="128" width="52" height="34" rx="7" fill="#fef3ec" stroke="#e06d38" /><text x="74" y="150" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="13" font-weight="700" fill="#c45624">3</text>
        <rect x="122" y="128" width="52" height="34" rx="7" fill="#fef3ec" stroke="#e06d38" /><text x="148" y="150" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="13" font-weight="700" fill="#c45624">1</text>
        <rect x="196" y="128" width="52" height="34" rx="7" fill="#fef3ec" stroke="#e06d38" /><text x="222" y="150" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="13" font-weight="700" fill="#c45624">4</text>
        <rect x="270" y="128" width="52" height="34" rx="7" fill="#fef3ec" stroke="#e06d38" /><text x="296" y="150" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="13" font-weight="700" fill="#c45624">2</text>

        <text x="200" y="190" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-size="10.5" font-weight="600" fill="#626778">${
          isBg ? 'Същите 4 остатъка в нов ред' : 'Same 4 remainders in a new order'
        }</text>

        <!-- Right: Product cancellation -->
        <rect x="394" y="18" width="322" height="190" rx="12" fill="#f7f8fa" stroke="#e3e6ed" />
        <rect x="412" y="34" width="286" height="40" rx="8" fill="#ffffff" stroke="#e3e6ed" />
        <text x="555" y="59" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#1c1e2a">a^(p−1) · (p − 1)! ≡ (p − 1)! (mod p)</text>

        <rect x="412" y="84" width="286" height="40" rx="8" fill="#fef3ec" stroke="#e06d38" />
        <text x="555" y="109" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#c45624">${
          isBg ? 'p просто ⇒ gcd((p−1)!, p) = 1' : 'p prime ⇒ gcd((p−1)!, p) = 1'
        }</text>

        <rect x="412" y="136" width="286" height="56" rx="9" fill="#1c1e2a" />
        <text x="555" y="160" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="14" font-weight="700" fill="#ffffff">a^(p−1) ≡ 1 (mod p)</text>
        <text x="555" y="180" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-size="10.5" font-weight="600" fill="#cfd3df">${
          isBg ? 'Съкращаваме (p − 1)! от двете страни' : 'Cancel (p − 1)! from both sides'
        }</text>
      </svg>
    `;
    return { title, caption, svg };
  }

  if (lessonId === 'algorithmic-complexity-and-binary-search') {
    const title = isBg
      ? 'Намаляване на интервала наполовина при двоично търсене'
      : 'Repeated Halving in Binary Search';
    const caption = isBg
      ? String.raw`Всяко сравнение намалява броя непроверени елементи най-малко наполовина ($n \to n/2 \to n/4 \to \dots \to 1$), затова стъпките са най-много $\lfloor \log_2 n \rfloor + 1$.`
      : String.raw`Each comparison halves the remaining range ($n \to n/2 \to n/4 \to \dots \to 1$), bounding total steps by $\lfloor \log_2 n \rfloor + 1$.`;

    const svg = `
      <svg class="mm-proof-svg" viewBox="0 0 740 226" role="img" aria-label="${title}" xmlns="http://www.w3.org/2000/svg">
        <rect x="0" y="0" width="740" height="226" rx="10" fill="#ffffff" />

        <!-- Left: Halving bars -->
        <rect x="24" y="18" width="420" height="190" rx="12" fill="#f7f8fa" stroke="#e3e6ed" />
        <text x="234" y="42" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-size="11.5" font-weight="700" fill="#1c1e2a">${
          isBg ? 'Размер на активния интервал по стъпки' : 'Active search window size per step'
        }</text>

        <!-- Step 0: n -->
        <rect x="46" y="56" width="340" height="24" rx="5" fill="#1c1e2a" />
        <text x="216" y="72" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#ffffff">n</text>

        <!-- Step 1: n/2 -->
        <rect x="46" y="90" width="170" height="24" rx="5" fill="#e06d38" />
        <text x="131" y="106" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#ffffff">n / 2</text>
        <rect x="220" y="90" width="166" height="24" rx="5" fill="#eceef3" />

        <!-- Step 2: n/4 -->
        <rect x="46" y="124" width="85" height="24" rx="5" fill="#e06d38" />
        <text x="88" y="140" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="#ffffff">n / 4</text>
        <rect x="135" y="124" width="251" height="24" rx="5" fill="#eceef3" />

        <!-- Step k: 1 -->
        <rect x="46" y="158" width="30" height="24" rx="5" fill="#1c1e2a" />
        <text x="61" y="174" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="#ffffff">1</text>
        <text x="92" y="174" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="600" fill="#626778">n / 2^k ≤ 1</text>

        <!-- Right: Complexity summary -->
        <rect x="462" y="18" width="254" height="190" rx="12" fill="#f7f8fa" stroke="#e3e6ed" />
        <rect x="478" y="34" width="222" height="40" rx="8" fill="#ffffff" stroke="#e3e6ed" />
        <text x="589" y="59" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#1c1e2a">T(n) ≤ 1 + T(⌊n/2⌋)</text>

        <rect x="478" y="84" width="222" height="40" rx="8" fill="#fef3ec" stroke="#e06d38" />
        <text x="589" y="109" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#c45624">T(n) ≤ ⌊log₂ n⌋ + 1</text>

        <rect x="478" y="136" width="222" height="56" rx="9" fill="#1c1e2a" />
        <text x="589" y="160" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="14" font-weight="700" fill="#ffffff">O(log n)</text>
        <text x="589" y="180" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-size="10.5" font-weight="600" fill="#cfd3df">${
          isBg ? 'n = 1 000 000 ⇒ ≤ 20 стъпки' : 'n = 1,000,000 ⇒ ≤ 20 steps'
        }</text>
      </svg>
    `;
    return { title, caption, svg };
  }

  if (lessonId === 'graph-coloring-and-chromatic-number') {
    const title = isBg
      ? 'Доказателство на алчната граница χ(G) ≤ Δ(G) + 1'
      : 'Proof of the Greedy Coloring Bound χ(G) ≤ Δ(G) + 1';
    const caption = isBg
      ? String.raw`Върхът $v$ има най-много $\Delta(G)$ съседа, затова в палитра от $\Delta(G) + 1$ цвята винаги остава поне един свободен цвят за $v$.`
      : String.raw`Vertex $v$ has at most $\Delta(G)$ neighbors, so a palette of $\Delta(G) + 1$ colors always leaves at least one free color for $v$.`;

    const svg = `
      <svg class="mm-proof-svg" viewBox="0 0 740 226" role="img" aria-label="${title}" xmlns="http://www.w3.org/2000/svg">
        <rect x="0" y="0" width="740" height="226" rx="10" fill="#ffffff" />

        <!-- Left: Central vertex v with Δ=3 neighbors -->
        <rect x="24" y="18" width="320" height="190" rx="12" fill="#f7f8fa" stroke="#e3e6ed" />
        <line x1="184" y1="116" x2="104" y2="62" stroke="#9aa1b4" stroke-width="2.2" />
        <line x1="184" y1="116" x2="264" y2="62" stroke="#9aa1b4" stroke-width="2.2" />
        <line x1="184" y1="116" x2="184" y2="182" stroke="#9aa1b4" stroke-width="2.2" />

        <circle cx="104" cy="62" r="18" fill="#1c1e2a" stroke="#ffffff" stroke-width="2" />
        <text x="104" y="66" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#ffffff">c₁</text>
        <circle cx="264" cy="62" r="18" fill="#2d7a6e" stroke="#ffffff" stroke-width="2" />
        <text x="264" y="66" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#ffffff">c₂</text>
        <circle cx="184" cy="182" r="18" fill="#4a6491" stroke="#ffffff" stroke-width="2" />
        <text x="184" y="186" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#ffffff">c₃</text>

        <circle cx="184" cy="116" r="22" fill="#e06d38" stroke="#ffffff" stroke-width="2.5" />
        <text x="184" y="121" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="13" font-weight="700" fill="#ffffff">v: c₄</text>

        <!-- Right: Palette counting -->
        <rect x="364" y="18" width="352" height="190" rx="12" fill="#f7f8fa" stroke="#e3e6ed" />
        <text x="540" y="44" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-size="11.5" font-weight="700" fill="#1c1e2a">${
          isBg ? 'Палитра от Δ(G) + 1 = 4 цвята' : 'Palette of Δ(G) + 1 = 4 colors'
        }</text>

        <rect x="392" y="58" width="60" height="34" rx="7" fill="#1c1e2a" /><text x="422" y="80" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#ffffff">c₁ ✕</text>
        <rect x="464" y="58" width="60" height="34" rx="7" fill="#2d7a6e" /><text x="494" y="80" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#ffffff">c₂ ✕</text>
        <rect x="536" y="58" width="60" height="34" rx="7" fill="#4a6491" /><text x="566" y="80" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#ffffff">c₃ ✕</text>
        <rect x="608" y="58" width="80" height="34" rx="7" fill="#e06d38" /><text x="648" y="80" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#ffffff">c₄ ✓</text>

        <rect x="384" y="114" width="312" height="76" rx="9" fill="#1c1e2a" />
        <text x="540" y="143" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="13.5" font-weight="700" fill="#ffffff">χ(G) ≤ Δ(G) + 1</text>
        <text x="540" y="169" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-size="11" font-weight="600" fill="#f6a278">${
          isBg ? 'За планарни графи: винаги има deg(v) ≤ 5' : 'Planar graphs always have a vertex deg(v) ≤ 5'
        }</text>
      </svg>
    `;
    return { title, caption, svg };
  }

  if (lessonId === 'bipartite-graphs-and-matchings') {
    const title = isBg
      ? 'Разделяне при критично подмножество в доказателството на Хол'
      : 'Tight-Subset Split in the Proof of Hall’s Theorem';
    const caption = isBg
      ? String.raw`Когато $|N(A)| = |A|$, графът се разделя на две независими части $G_1$ и $G_2$, всяка от които удовлетворява условието на Хол.`
      : String.raw`When $|N(A)| = |A|$, the graph splits cleanly into two smaller subgraphs $G_1$ and $G_2$, both obeying Hall’s condition.`;

    const svg = `
      <svg class="mm-proof-svg" viewBox="0 0 740 226" role="img" aria-label="${title}" xmlns="http://www.w3.org/2000/svg">
        <rect x="0" y="0" width="740" height="226" rx="10" fill="#ffffff" />

        <!-- Left: Split bipartite graph -->
        <rect x="24" y="18" width="356" height="190" rx="12" fill="#f7f8fa" stroke="#e3e6ed" />
        <!-- G1 box -->
        <rect x="44" y="34" width="316" height="72" rx="9" fill="#fef3ec" stroke="#e06d38" />
        <text x="202" y="54" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="#c45624">G₁: |A| = |N(A)|</text>
        <line x1="112" y1="80" x2="292" y2="80" stroke="#e06d38" stroke-width="2.6" />
        <circle cx="112" cy="80" r="14" fill="#1c1e2a" /><text x="112" y="84" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="#ffffff">A</text>
        <circle cx="292" cy="80" r="14" fill="#e06d38" /><text x="292" y="84" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10" font-weight="700" fill="#ffffff">N(A)</text>

        <!-- G2 box -->
        <rect x="44" y="120" width="316" height="72" rx="9" fill="#ffffff" stroke="#1c1e2a" />
        <text x="202" y="140" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="#1c1e2a">G₂: (X \ A) ↔ (Y \ N(A))</text>
        <line x1="112" y1="166" x2="292" y2="166" stroke="#1c1e2a" stroke-width="2.4" />
        <circle cx="112" cy="166" r="14" fill="#1c1e2a" /><text x="112" y="170" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="#ffffff">B</text>
        <circle cx="292" cy="166" r="14" fill="#4a6491" /><text x="292" y="170" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="9.5" font-weight="700" fill="#ffffff">N₂(B)</text>

        <!-- Right: Inequality chain -->
        <rect x="398" y="18" width="318" height="190" rx="12" fill="#f7f8fa" stroke="#e3e6ed" />
        <rect x="416" y="34" width="282" height="40" rx="8" fill="#ffffff" stroke="#e3e6ed" />
        <text x="557" y="59" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#1c1e2a">|N(A ∪ B)| = |A| + |N₂(B)|</text>

        <rect x="416" y="84" width="282" height="40" rx="8" fill="#fef3ec" stroke="#e06d38" />
        <text x="557" y="109" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#c45624">|A| + |N₂(B)| ≥ |A| + |B|</text>

        <rect x="416" y="136" width="282" height="56" rx="9" fill="#1c1e2a" />
        <text x="557" y="160" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="13.5" font-weight="700" fill="#ffffff">|N₂(B)| ≥ |B|</text>
        <text x="557" y="180" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-size="10.5" font-weight="600" fill="#cfd3df">${
          isBg ? 'Индукция в G₁ и G₂ ⇒ пълно сдвояване' : 'Induction on G₁ and G₂ ⇒ complete matching'
        }</text>
      </svg>
    `;
    return { title, caption, svg };
  }

  if (lessonId === 'shortest-paths-and-dijkstra') {
    const title = isBg
      ? 'Доказателство чрез противоречие за алгоритъма на Дейкстра'
      : 'Proof by Contradiction for Dijkstra’s Algorithm';
    const caption = isBg
      ? String.raw`Първият връх $y \notin S$ по хипотетичен по-къс път до $u$ удовлетворява $d[y] \le d^*(y) \le d^*(u) < d[u]$, което противоречи на избора на минималното $u$.`
      : String.raw`The first vertex $y \notin S$ along a shorter path to $u$ satisfies $d[y] \le d^*(y) \le d^*(u) < d[u]$, contradicting the greedy choice of $u$.`;

    const svg = `
      <svg class="mm-proof-svg" viewBox="0 0 740 226" role="img" aria-label="${title}" xmlns="http://www.w3.org/2000/svg">
        <rect x="0" y="0" width="740" height="226" rx="10" fill="#ffffff" />

        <!-- Left: Cut S vs V\S -->
        <rect x="24" y="18" width="388" height="190" rx="12" fill="#f7f8fa" stroke="#e3e6ed" />
        <!-- Settled cloud S -->
        <ellipse cx="136" cy="116" rx="92" ry="68" fill="#ffffff" stroke="#1c1e2a" stroke-width="2" stroke-dasharray="5 3" />
        <text x="104" y="68" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#1c1e2a">${
          isBg ? 'Решени S' : 'Settled S'
        }</text>

        <!-- Path s -> x -> y -> u -->
        <line x1="84" y1="124" x2="180" y2="112" stroke="#1c1e2a" stroke-width="2.2" />
        <line x1="180" y1="112" x2="274" y2="90" stroke="#e06d38" stroke-width="2.8" />
        <line x1="274" y1="90" x2="366" y2="144" stroke="#e06d38" stroke-width="2.2" stroke-dasharray="5 3" />

        <circle cx="84" cy="124" r="14" fill="#1c1e2a" /><text x="84" y="128" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#ffffff">s</text>
        <circle cx="180" cy="112" r="14" fill="#1c1e2a" /><text x="180" y="116" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#ffffff">x</text>
        <circle cx="274" cy="90" r="15" fill="#e06d38" /><text x="274" y="94" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#ffffff">y</text>
        <circle cx="366" cy="144" r="15" fill="#4a6491" /><text x="366" y="148" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#ffffff">u</text>

        <text x="330" y="102" font-family="IBM Plex Mono, monospace" font-size="10.5" font-weight="700" fill="#c45624">w ≥ 0</text>

        <!-- Right: Contradiction chain -->
        <rect x="430" y="18" width="286" height="190" rx="12" fill="#f7f8fa" stroke="#e3e6ed" />
        <rect x="446" y="34" width="254" height="40" rx="8" fill="#ffffff" stroke="#e3e6ed" />
        <text x="573" y="59" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#1c1e2a">d[y] ≤ d*(x) + w(x,y) = d*(y)</text>

        <rect x="446" y="84" width="254" height="40" rx="8" fill="#fef3ec" stroke="#e06d38" />
        <text x="573" y="109" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#c45624">d[y] ≤ d*(y) ≤ d*(u) &lt; d[u]</text>

        <rect x="446" y="136" width="254" height="56" rx="9" fill="#1c1e2a" />
        <text x="573" y="160" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="13.5" font-weight="700" fill="#ffffff">d[u] = d*(u)</text>
        <text x="573" y="180" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-size="10.5" font-weight="600" fill="#cfd3df">${
          isBg ? 'Противоречие с избора на min d[u]' : 'Contradicts minimal choice of u'
        }</text>
      </svg>
    `;
    return { title, caption, svg };
  }

  return null;
}
