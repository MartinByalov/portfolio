// Visual proof diagrams for Abstract Algebra lessons (bilingual BG + EN, obsidian/white/copper palette)

export function renderAbstractAlgebraProofDiagram(lessonId, lang) {
  const isBg = lang !== 'en';

  if (lessonId === 'groups-and-symmetry') {
    const title = isBg
      ? 'Единственост на обратния елемент и латински квадрат'
      : 'Uniqueness of inverses and Latin square property';
    const caption = isBg
      ? String.raw`Асоциативността $b = b \circ (a \circ c) = (b \circ a) \circ c = c$ доказва, че всеки елемент $a$ има единствен обратен $a^{-1}$, затова в таблицата на Кейли няма повторения.`
      : String.raw`Associativity $b = b \circ (a \circ c) = (b \circ a) \circ c = c$ proves each element $a$ has a unique inverse $a^{-1}$, ensuring no repeats in the Cayley table.`;

    const svg = `
      <svg class="mm-proof-svg" viewBox="0 0 740 226" role="img" aria-label="${title}" xmlns="http://www.w3.org/2000/svg">
        <rect x="0" y="0" width="740" height="226" rx="10" fill="#ffffff" />

        <!-- Left: Triangle D3 visual -->
        <rect x="24" y="18" width="332" height="190" rx="12" fill="#f7f8fa" stroke="#e3e6ed" />
        <text x="190" y="42" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#1c1e2a">${isBg ? 'Симетрии на триъгълника D₃' : 'Triangle symmetries D₃'}</text>
        <polygon points="190,62 248,156 132,156" fill="#ffffff" stroke="#1c1e2a" stroke-width="2.2" />
        <line x1="190" y1="54" x2="190" y2="170" stroke="#e06d38" stroke-width="1.8" stroke-dasharray="5 3" />
        <path d="M 218 82 A 34 34 0 0 1 226 124" fill="none" stroke="#1c1e2a" stroke-width="2" />
        <text x="248" y="106" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="#1c1e2a">r (120°)</text>
        <text x="198" y="180" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="#c45624">s (${isBg ? 'ос' : 'axis'})</text>
        <circle cx="190" cy="62" r="12" fill="#1c1e2a" /><text x="190" y="66" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="#ffffff">1</text>
        <circle cx="248" cy="156" r="12" fill="#e06d38" /><text x="248" y="160" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="#ffffff">2</text>
        <circle cx="132" cy="156" r="12" fill="#2d7a6e" /><text x="132" y="160" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="#ffffff">3</text>

        <!-- Right: Proof steps -->
        <rect x="380" y="18" width="336" height="190" rx="12" fill="#f7f8fa" stroke="#e3e6ed" />
        <rect x="398" y="34" width="300" height="38" rx="8" fill="#ffffff" stroke="#e3e6ed" />
        <text x="548" y="57" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#1c1e2a">b = b ∘ (a ∘ c) = (b ∘ a) ∘ c = c</text>
        <rect x="398" y="84" width="300" height="38" rx="8" fill="#fef3ec" stroke="#e06d38" />
        <text x="548" y="107" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#c45624">a ∘ x = b  ⇔  x = a⁻¹ ∘ b</text>
        <rect x="398" y="134" width="300" height="58" rx="9" fill="#1c1e2a" />
        <text x="548" y="159" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#ffffff">(a ∘ b)⁻¹ = b⁻¹ ∘ a⁻¹</text>
        <text x="548" y="179" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-size="10.5" font-weight="600" fill="#cfd3df">${isBg ? 'Единствен неутрален и единствен обратен' : 'Unique identity and unique inverse'}</text>
      </svg>
    `;

    return { title, caption, svg };
  }

  if (lessonId === 'subgroups-and-lagrange-theorem') {
    const title = isBg
      ? 'Разбиване на групата G на еднакви съседни класове'
      : 'Partitioning G into equal-sized left cosets';
    const caption = isBg
      ? String.raw`Всеки съседен клас $g_i H$ има точно $|H|$ елемента и класовете не се пресичат, затова $|G| = [G : H] \cdot |H|$.`
      : String.raw`Every coset $g_i H$ has exactly $|H|$ elements and distinct cosets are disjoint, proving $|G| = [G : H] \cdot |H|$.`;

    const svg = `
      <svg class="mm-proof-svg" viewBox="0 0 740 226" role="img" aria-label="${title}" xmlns="http://www.w3.org/2000/svg">
        <rect x="0" y="0" width="740" height="226" rx="10" fill="#ffffff" />

        <!-- Left: Coset blocks tiling G -->
        <rect x="24" y="18" width="332" height="190" rx="12" fill="#f7f8fa" stroke="#e3e6ed" />
        <text x="190" y="42" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#1c1e2a">${isBg ? 'Група G = g₁H ⊔ g₂H ⊔ g₃H ⊔ g₄H' : 'Group G = g₁H ⊔ g₂H ⊔ g₃H ⊔ g₄H'}</text>

        <rect x="44" y="56" width="292" height="28" rx="6" fill="#1c1e2a" />
        <text x="190" y="74" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#ffffff">eH = H  (|H| ${isBg ? 'елемента' : 'elements'})</text>

        <rect x="44" y="92" width="292" height="28" rx="6" fill="#e06d38" />
        <text x="190" y="110" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#ffffff">g₂H  (|g₂H| = |H|)</text>

        <rect x="44" y="128" width="292" height="28" rx="6" fill="#ffffff" stroke="#1c1e2a" stroke-width="1.6" />
        <text x="190" y="146" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#1c1e2a">g₃H  (|g₃H| = |H|)</text>

        <rect x="44" y="164" width="292" height="28" rx="6" fill="#fef3ec" stroke="#e06d38" stroke-width="1.6" />
        <text x="190" y="182" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#c45624">g₄H  (|g₄H| = |H|)</text>

        <!-- Right: Proof steps -->
        <rect x="380" y="18" width="336" height="190" rx="12" fill="#f7f8fa" stroke="#e3e6ed" />
        <rect x="398" y="34" width="300" height="38" rx="8" fill="#ffffff" stroke="#e3e6ed" />
        <text x="548" y="57" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#1c1e2a">h ↦ g·h : H ↔ gH (${isBg ? 'биекция' : 'bijection'})</text>
        <rect x="398" y="84" width="300" height="38" rx="8" fill="#fef3ec" stroke="#e06d38" />
        <text x="548" y="107" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#c45624">g₁H ∩ g₂H ≠ ∅  ⇒  g₁H = g₂H</text>
        <rect x="398" y="134" width="300" height="58" rx="9" fill="#1c1e2a" />
        <text x="548" y="159" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#ffffff">|G| = [G : H] · |H|  ⇒  |H| | |G|</text>
        <text x="548" y="179" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10.5" font-weight="600" fill="#cfd3df">${isBg ? 'Следствие: a^|G| = e за всяко a ∈ G' : 'Corollary: a^|G| = e for all a ∈ G'}</text>
      </svg>
    `;

    return { title, caption, svg };
  }

  if (lessonId === 'homomorphisms-and-isomorphisms') {
    const title = isBg
      ? 'Комутативна диаграма на Първата теорема за изоморфизма'
      : 'Commutative triangle of the First Isomorphism Theorem';
    const caption = isBg
      ? String.raw`Слепването на всеки съседен клас на $\ker(\varphi)$ в един елемент превръща $\varphi$ в биективен изоморфизъм $\bar{\varphi} : G / \ker(\varphi) \cong \operatorname{Im}(\varphi)$.`
      : String.raw`Collapsing each coset of $\ker(\varphi)$ into one element turns $\varphi$ into the isomorphism $\bar{\varphi} : G / \ker(\varphi) \cong \operatorname{Im}(\varphi)$.`;

    const svg = `
      <svg class="mm-proof-svg" viewBox="0 0 740 226" role="img" aria-label="${title}" xmlns="http://www.w3.org/2000/svg">
        <rect x="0" y="0" width="740" height="226" rx="10" fill="#ffffff" />

        <!-- Left: Commutative triangle G -> Im(phi) via G/ker(phi) -->
        <rect x="24" y="18" width="332" height="190" rx="12" fill="#f7f8fa" stroke="#e3e6ed" />
        <rect x="52" y="42" width="76" height="40" rx="9" fill="#1c1e2a" />
        <text x="90" y="67" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="15" font-weight="700" fill="#ffffff">G</text>

        <rect x="234" y="42" width="96" height="40" rx="9" fill="#ffffff" stroke="#1c1e2a" stroke-width="2" />
        <text x="282" y="67" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="13.5" font-weight="700" fill="#1c1e2a">Im(φ)</text>

        <rect x="44" y="148" width="128" height="40" rx="9" fill="#fef3ec" stroke="#e06d38" stroke-width="2" />
        <text x="108" y="173" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="13" font-weight="700" fill="#c45624">G / ker(φ)</text>

        <!-- Arrows -->
        <line x1="132" y1="62" x2="226" y2="62" stroke="#1c1e2a" stroke-width="2" marker-end="url(#mm-iso-arr)" />
        <text x="179" y="52" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#1c1e2a">φ</text>

        <line x1="90" y1="86" x2="90" y2="142" stroke="#626778" stroke-width="2" marker-end="url(#mm-iso-arr)" />
        <text x="72" y="118" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#626778">π</text>

        <line x1="176" y1="154" x2="262" y2="88" stroke="#e06d38" stroke-width="2.4" marker-end="url(#mm-iso-arr-c)" />
        <text x="242" y="138" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#c45624">φ̄  (≅)</text>

        <!-- Right: Proof steps -->
        <rect x="380" y="18" width="336" height="190" rx="12" fill="#f7f8fa" stroke="#e3e6ed" />
        <rect x="398" y="34" width="300" height="38" rx="8" fill="#ffffff" stroke="#e3e6ed" />
        <text x="548" y="57" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#1c1e2a">φ(a) = φ(b)  ⇔  aK = bK</text>
        <rect x="398" y="84" width="300" height="38" rx="8" fill="#fef3ec" stroke="#e06d38" />
        <text x="548" y="107" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#c45624">φ̄(aK · bK) = φ(a) * φ(b)</text>
        <rect x="398" y="134" width="300" height="58" rx="9" fill="#1c1e2a" />
        <text x="548" y="159" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#ffffff">G / ker(φ) ≅ Im(φ)</text>
        <text x="548" y="179" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10.5" font-weight="600" fill="#cfd3df">|G| = |ker(φ)| · |Im(φ)|</text>

        <defs>
          <marker id="mm-iso-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#1c1e2a" />
          </marker>
          <marker id="mm-iso-arr-c" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#e06d38" />
          </marker>
        </defs>
      </svg>
    `;

    return { title, caption, svg };
  }

  if (lessonId === 'rings-and-ideals') {
    const title = isBg
      ? 'Единици и делители на нулата в пръстена ℤₙ'
      : 'Units versus zero divisors in the ring ℤₙ';
    const caption = isBg
      ? String.raw`Всеки ненулев елемент $a \in \mathbb{Z}_n$ попада точно в една от двете групи: $\gcd(a, n) = 1$ (обратим) или $\gcd(a, n) > 1$ (делител на нулата).`
      : String.raw`Every nonzero element $a \in \mathbb{Z}_n$ falls into exactly one class: $\gcd(a, n) = 1$ (a unit) or $\gcd(a, n) > 1$ (a zero divisor).`;

    const svg = `
      <svg class="mm-proof-svg" viewBox="0 0 740 226" role="img" aria-label="${title}" xmlns="http://www.w3.org/2000/svg">
        <rect x="0" y="0" width="740" height="226" rx="10" fill="#ffffff" />

        <!-- Left: Z6 split into units vs zero divisors -->
        <rect x="24" y="18" width="332" height="190" rx="12" fill="#f7f8fa" stroke="#e3e6ed" />
        <text x="190" y="42" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#1c1e2a">${isBg ? 'Пример: ℤ₆ \ {0} = {1, 2, 3, 4, 5}' : 'Example: ℤ₆ \ {0} = {1, 2, 3, 4, 5}'}</text>

        <rect x="44" y="58" width="134" height="128" rx="10" fill="#fef3ec" stroke="#e06d38" stroke-width="1.8" />
        <text x="111" y="80" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-size="11" font-weight="700" fill="#c45624">${isBg ? 'Обратими (gcd=1)' : 'Units (gcd=1)'}</text>
        <text x="111" y="114" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="16" font-weight="700" fill="#1c1e2a">1,  5</text>
        <text x="111" y="144" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="600" fill="#c45624">5 · 5 ≡ 1</text>
        <text x="111" y="164" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10.5" fill="#626778">(mod 6)</text>

        <rect x="200" y="58" width="136" height="128" rx="10" fill="#ffffff" stroke="#1c1e2a" stroke-width="1.8" />
        <text x="268" y="80" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-size="11" font-weight="700" fill="#1c1e2a">${isBg ? 'Делители на 0' : 'Zero divisors'}</text>
        <text x="268" y="114" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="16" font-weight="700" fill="#c92a2a">2,  3,  4</text>
        <text x="268" y="144" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="600" fill="#c92a2a">2 · 3 ≡ 0</text>
        <text x="268" y="164" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10.5" fill="#626778">4 · 3 ≡ 0</text>

        <!-- Right: Proof steps -->
        <rect x="380" y="18" width="336" height="190" rx="12" fill="#f7f8fa" stroke="#e3e6ed" />
        <rect x="398" y="34" width="300" height="38" rx="8" fill="#ffffff" stroke="#e3e6ed" />
        <text x="548" y="57" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#1c1e2a">gcd(a,n)=1 ⇒ au + nv = 1 ⇒ a⁻¹ = u</text>
        <rect x="398" y="84" width="300" height="38" rx="8" fill="#fef3ec" stroke="#e06d38" />
        <text x="548" y="107" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#c45624">d = gcd(a,n) &gt; 1 ⇒ a · (n/d) ≡ 0</text>
        <rect x="398" y="134" width="300" height="58" rx="9" fill="#1c1e2a" />
        <text x="548" y="159" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#ffffff">${isBg ? 'ℤₙ е област на цялост ⇔ n е просто' : 'ℤₙ is an integral domain ⇔ n is prime'}</text>
        <text x="548" y="179" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-size="10.5" font-weight="600" fill="#cfd3df">${isBg ? 'Идеали: r · a ∈ I за всяко r ∈ R' : 'Ideals: r · a ∈ I for every r ∈ R'}</text>
      </svg>
    `;

    return { title, caption, svg };
  }

  if (lessonId === 'fields-and-finite-fields') {
    const title = isBg
      ? 'Векторно пространство на крайното поле F над простото подполе 𝔽_p'
      : 'Finite field F as a vector space over its prime subfield 𝔽_p';
    const caption = isBg
      ? String.raw`Всяко крайно поле $F$ има проста характеристика $p$ и крайна размерност $n$ над $\mathbb{F}_p$, затова броят на елементите му е точно $p^n$.`
      : String.raw`Every finite field $F$ has prime characteristic $p$ and finite dimension $n$ over $\mathbb{F}_p$, forcing $|F| = p^n$.`;

    const svg = `
      <svg class="mm-proof-svg" viewBox="0 0 740 226" role="img" aria-label="${title}" xmlns="http://www.w3.org/2000/svg">
        <rect x="0" y="0" width="740" height="226" rx="10" fill="#ffffff" />

        <!-- Left: Coordinate grid of F_{p^2} (e.g. F_9 = 3x3 over F_3) -->
        <rect x="24" y="18" width="332" height="190" rx="12" fill="#f7f8fa" stroke="#e3e6ed" />
        <text x="190" y="42" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#1c1e2a">${isBg ? 'Координати (c₁, c₂) ∈ 𝔽₃² → |𝔽₉| = 3²' : 'Coordinates (c₁, c₂) ∈ 𝔽₃² → |𝔽₉| = 3²'}</text>

        ${[0, 1, 2]
          .map((r) =>
            [0, 1, 2]
              .map((c) => {
                const x = 94 + c * 66;
                const y = 58 + r * 44;
                const isPrimeSub = r === 2;
                return `
                  <rect x="${x}" y="${y}" width="56" height="34" rx="6" fill="${isPrimeSub ? '#e06d38' : '#ffffff'}" stroke="${isPrimeSub ? '#c45624' : '#1c1e2a'}" stroke-width="1.5" />
                  <text x="${x + 28}" y="${y + 21}" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="${isPrimeSub ? '#ffffff' : '#1c1e2a'}">(${c}, ${2 - r})</text>
                `;
              })
              .join('')
          )
          .join('')}
        <text x="190" y="199" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-size="10.5" font-weight="600" fill="#c45624">${isBg ? 'Долният ред е простото подполе 𝔽₃' : 'Bottom row is the prime subfield 𝔽₃'}</text>

        <!-- Right: Proof steps -->
        <rect x="380" y="18" width="336" height="190" rx="12" fill="#f7f8fa" stroke="#e3e6ed" />
        <rect x="398" y="34" width="300" height="38" rx="8" fill="#ffffff" stroke="#e3e6ed" />
        <text x="548" y="57" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#1c1e2a">char(F) = p (${isBg ? 'просто' : 'prime'}) ⇒ 𝔽_p ⊆ F</text>
        <rect x="398" y="84" width="300" height="38" rx="8" fill="#fef3ec" stroke="#e06d38" />
        <text x="548" y="107" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#c45624">v = c₁e₁ + … + cₙeₙ,  cᵢ ∈ 𝔽_p</text>
        <rect x="398" y="134" width="300" height="58" rx="9" fill="#1c1e2a" />
        <text x="548" y="159" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#ffffff">|F| = p · p · … · p = pⁿ</text>
        <text x="548" y="179" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10.5" font-weight="600" fill="#cfd3df">a⁻¹ = a^(p−2) mod p</text>
      </svg>
    `;

    return { title, caption, svg };
  }

  if (lessonId === 'galois-theory-and-solvability') {
    const title = isBg
      ? 'Съответствие на Галоа между полета и подгрупи'
      : 'Galois correspondence between field towers and normal subgroups';
    const caption = isBg
      ? String.raw`Разширяването на полета с радикали отговаря на разбиване на групата на Галоа на абелеви фактори, което се блокира при простата група $A_5$.`
      : String.raw`Adjoining radicals corresponds to splitting the Galois group into abelian quotients, which stalls at the simple group $A_5$.`;

    const svg = `
      <svg class="mm-proof-svg" viewBox="0 0 740 226" role="img" aria-label="${title}" xmlns="http://www.w3.org/2000/svg">
        <rect x="0" y="0" width="740" height="226" rx="10" fill="#ffffff" />

        <!-- Left: Field tower <-> Subgroup tower -->
        <rect x="24" y="18" width="332" height="190" rx="12" fill="#f7f8fa" stroke="#e3e6ed" />
        <text x="108" y="40" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-size="11" font-weight="700" fill="#1c1e2a">${isBg ? 'Полета' : 'Fields'}</text>
        <text x="270" y="40" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-size="11" font-weight="700" fill="#c45624">${isBg ? 'Групи на Галоа' : 'Galois groups'}</text>

        <rect x="64" y="52" width="88" height="32" rx="7" fill="#1c1e2a" />
        <text x="108" y="72" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#ffffff">K = Fₖ</text>

        <rect x="226" y="52" width="88" height="32" rx="7" fill="#ffffff" stroke="#e06d38" stroke-width="1.8" />
        <text x="270" y="72" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#c45624">{e}</text>

        <rect x="64" y="102" width="88" height="32" rx="7" fill="#ffffff" stroke="#1c1e2a" stroke-width="1.6" />
        <text x="108" y="122" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#1c1e2a">F₁</text>

        <rect x="226" y="102" width="88" height="32" rx="7" fill="#fef3ec" stroke="#e06d38" stroke-width="1.6" />
        <text x="270" y="122" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#c45624">G₁</text>

        <rect x="64" y="152" width="88" height="32" rx="7" fill="#ffffff" stroke="#1c1e2a" stroke-width="1.6" />
        <text x="108" y="172" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#1c1e2a">ℚ = F₀</text>

        <rect x="226" y="152" width="88" height="32" rx="7" fill="#e06d38" />
        <text x="270" y="172" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#ffffff">Gal(K/ℚ)</text>

        <line x1="158" y1="68" x2="220" y2="68" stroke="#9aa1b4" stroke-width="1.6" stroke-dasharray="4 3" />
        <line x1="158" y1="118" x2="220" y2="118" stroke="#9aa1b4" stroke-width="1.6" stroke-dasharray="4 3" />
        <line x1="158" y1="168" x2="220" y2="168" stroke="#9aa1b4" stroke-width="1.6" stroke-dasharray="4 3" />

        <line x1="108" y1="84" x2="108" y2="102" stroke="#1c1e2a" stroke-width="1.8" />
        <line x1="108" y1="134" x2="108" y2="152" stroke="#1c1e2a" stroke-width="1.8" />
        <line x1="270" y1="84" x2="270" y2="102" stroke="#e06d38" stroke-width="1.8" />
        <line x1="270" y1="134" x2="270" y2="152" stroke="#e06d38" stroke-width="1.8" />

        <!-- Right: Proof steps -->
        <rect x="380" y="18" width="336" height="190" rx="12" fill="#f7f8fa" stroke="#e3e6ed" />
        <rect x="398" y="34" width="300" height="38" rx="8" fill="#ffffff" stroke="#e3e6ed" />
        <text x="548" y="57" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#1c1e2a">n ≤ 4: S₄ ▷ A₄ ▷ V₄ ▷ ℤ₂ ▷ {e}</text>
        <rect x="398" y="84" width="300" height="38" rx="8" fill="#fef3ec" stroke="#e06d38" />
        <text x="548" y="107" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#c45624">n = 5: S₅ ▷ A₅ ▷ {e} (|A₅| = 60)</text>
        <rect x="398" y="134" width="300" height="58" rx="9" fill="#1c1e2a" />
        <text x="548" y="159" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#ffffff">${isBg ? 'A₅ е проста и неабелева' : 'A₅ is non-abelian simple'}</text>
        <text x="548" y="179" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-size="10.5" font-weight="600" fill="#cfd3df">${isBg ? '⇒ общото уравнение от 5-та степен няма формула' : '⇒ general quintic has no radical formula'}</text>
      </svg>
    `;

    return { title, caption, svg };
  }

  return null;
}
