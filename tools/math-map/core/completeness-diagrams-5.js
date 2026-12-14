// Visual proof diagrams for Completeness Batch 5 lessons (bilingual BG + EN, obsidian/white/copper/teal palette)

export function renderCompleteness5ProofDiagram(lessonId, lang) {
  const isBg = lang !== 'en';

  if (lessonId === 'completeness-and-supremum') {
    const title = isBg
      ? 'Схема на вложените интервали [aₙ, bₙ] и точната горна граница c = sup{aₙ}'
      : 'Nested closed intervals [aₙ, bₙ] pinching onto the unique point c = sup{aₙ}';
    const caption = isBg
      ? String.raw`Всички леви краища $a_n$ лежат наляво от всяко $b_m$, затова $c = \sup\{a_n\}$ попада във всеки интервал $[a_n, b_n]$.`
      : String.raw`Every left endpoint $a_n$ stays to the left of every $b_m$, so $c = \sup\{a_n\}$ belongs to every interval $[a_n, b_n]$.`;

    const svg = `
      <svg class="mm-proof-svg" viewBox="0 0 740 226" role="img" aria-label="${title}" xmlns="http://www.w3.org/2000/svg">
        <rect x="0" y="0" width="740" height="226" rx="10" fill="#ffffff" />

        <!-- Left: Nested intervals ladder -->
        <rect x="18" y="16" width="420" height="194" rx="11" fill="#f7f8fa" stroke="#e3e6ed" />
        <text x="228" y="38" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-size="11.5" font-weight="700" fill="#1c1e2a">${isBg ? 'Вложени затворени интервали [aₙ, bₙ]' : 'Nested closed intervals [aₙ, bₙ]'}</text>

        <!-- Vertical limit line c -->
        <line x1="252" y1="50" x2="252" y2="188" stroke="#e06d38" stroke-width="2" stroke-dasharray="5 3" />
        <text x="252" y="202" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#c45624">c = sup{aₙ}</text>

        <!-- Interval 1 -->
        <line x1="60" y1="68" x2="396" y2="68" stroke="#2d7a6e" stroke-width="4" stroke-linecap="round" />
        <circle cx="60" cy="68" r="4" fill="#2d7a6e" /><circle cx="396" cy="68" r="4" fill="#1c1e2a" />
        <text x="60" y="59" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10.5" fill="#2d7a6e">a₁</text>
        <text x="396" y="59" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10.5" fill="#1c1e2a">b₁</text>

        <!-- Interval 2 -->
        <line x1="126" y1="104" x2="344" y2="104" stroke="#2d7a6e" stroke-width="4" stroke-linecap="round" />
        <circle cx="126" cy="104" r="4" fill="#2d7a6e" /><circle cx="344" cy="104" r="4" fill="#1c1e2a" />
        <text x="126" y="95" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10.5" fill="#2d7a6e">a₂</text>
        <text x="344" y="95" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10.5" fill="#1c1e2a">b₂</text>

        <!-- Interval 3 -->
        <line x1="192" y1="140" x2="296" y2="140" stroke="#2d7a6e" stroke-width="4" stroke-linecap="round" />
        <circle cx="192" cy="140" r="4" fill="#2d7a6e" /><circle cx="296" cy="140" r="4" fill="#1c1e2a" />
        <text x="192" y="131" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10.5" fill="#2d7a6e">a₃</text>
        <text x="296" y="131" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10.5" fill="#1c1e2a">b₃</text>

        <!-- Interval 4 -->
        <line x1="232" y1="172" x2="270" y2="172" stroke="#e06d38" stroke-width="4.5" stroke-linecap="round" />
        <circle cx="252" cy="172" r="5" fill="#e06d38" stroke="#ffffff" stroke-width="1.6" />

        <!-- Right proof summary -->
        <rect x="454" y="16" width="268" height="194" rx="11" fill="#1c1e2a" />
        <text x="588" y="46" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-size="12" font-weight="700" fill="#86e3d3">${isBg ? 'От пълнотата към c' : 'From completeness to c'}</text>
        <text x="588" y="80" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" fill="#ffffff">a₁ ≤ a₂ ≤ … ≤ bₘ  ∀m</text>
        <text x="588" y="110" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#f3a683">c = sup{aₙ} ∈ ℝ</text>
        <line x1="478" y1="130" x2="698" y2="130" stroke="#3b4057" stroke-width="1.2" />
        <text x="588" y="158" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" fill="#86e3d3">aₙ ≤ c ≤ bₙ  (∀n)</text>
        <text x="588" y="186" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-size="10.5" fill="#c7cbd8">${isBg ? 'bₙ − aₙ → 0 ⇒ единствена точка c' : 'bₙ − aₙ → 0 ⇒ unique point c'}</text>
      </svg>
    `;
    return { title, caption, svg };
  }

  if (lessonId === 'hyperbolic-functions-and-catenary') {
    const title = isBg
      ? 'Разлагане на eˣ на четна (cosh x) и нечетна (sinh x) част и тъждеството cosh²x − sinh²x = 1'
      : 'Splitting eˣ into even (cosh x) and odd (sinh x) parts to prove cosh²x − sinh²x = 1';
    const caption = isBg
      ? String.raw`Умножаването на $(\cosh x + \sinh x) = e^x$ по $(\cosh x - \sinh x) = e^{-x}$ дава $e^0 = 1$, което геометрично поставя точката върху единичната хипербола.`
      : String.raw`Multiplying $(\cosh x + \sinh x) = e^x$ by $(\cosh x - \sinh x) = e^{-x}$ yields $e^0 = 1$, placing $(\cosh x, \sinh x)$ on the unit hyperbola.`;

    const svg = `
      <svg class="mm-proof-svg" viewBox="0 0 740 226" role="img" aria-label="${title}" xmlns="http://www.w3.org/2000/svg">
        <rect x="0" y="0" width="740" height="226" rx="10" fill="#ffffff" />

        <!-- Left: Hyperbola geometry -->
        <rect x="18" y="16" width="320" height="194" rx="11" fill="#f7f8fa" stroke="#e3e6ed" />
        <line x1="40" y1="114" x2="318" y2="114" stroke="#b8bfcf" stroke-width="1.4" />
        <line x1="88" y1="30" x2="88" y2="196" stroke="#b8bfcf" stroke-width="1.4" />
        <!-- Asymptotes -->
        <line x1="88" y1="114" x2="290" y2="30" stroke="#d5dae4" stroke-dasharray="4 3" />
        <line x1="88" y1="114" x2="290" y2="198" stroke="#d5dae4" stroke-dasharray="4 3" />
        <!-- Shaded hyperbolic sector -->
        <path d="M 88 114 L 146 114 Q 152 84 198 62 Z" fill="rgba(224,109,56,0.22)" />
        <!-- Hyperbola right branch -->
        <path d="M 244 38 Q 146 72 146 114 Q 146 156 244 190" fill="none" stroke="#1c1e2a" stroke-width="2.6" />
        <!-- Ray and point -->
        <line x1="88" y1="114" x2="198" y2="62" stroke="#e06d38" stroke-width="2" />
        <line x1="198" y1="62" x2="198" y2="114" stroke="#2d7a6e" stroke-width="1.8" stroke-dasharray="4 3" />
        <circle cx="198" cy="62" r="5" fill="#e06d38" stroke="#ffffff" stroke-width="1.8" />
        <text x="206" y="56" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="#1c1e2a">(cosh x, sinh x)</text>
        <text x="150" y="106" font-family="IBM Plex Mono, monospace" font-size="10.5" font-weight="700" fill="#c45624">A = x/2</text>
        <text x="204" y="92" font-family="IBM Plex Mono, monospace" font-size="10.5" fill="#2d7a6e">sinh x</text>
        <text x="158" y="132" font-family="IBM Plex Mono, monospace" font-size="10.5" fill="#1c1e2a">cosh x</text>

        <!-- Right: Algebraic factorization -->
        <rect x="358" y="16" width="364" height="194" rx="11" fill="#1c1e2a" />
        <text x="540" y="46" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-size="12" font-weight="700" fill="#86e3d3">${isBg ? 'Алгебрично доказателство чрез eˣ' : 'Algebraic proof via eˣ'}</text>
        <rect x="380" y="62" width="146" height="40" rx="8" fill="#282c3e" stroke="#e06d38" stroke-width="1.3" />
        <text x="453" y="87" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#f3a683">cosh x + sinh x = eˣ</text>
        <rect x="554" y="62" width="146" height="40" rx="8" fill="#282c3e" stroke="#2d7a6e" stroke-width="1.3" />
        <text x="627" y="87" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#86e3d3">cosh x − sinh x = e⁻ˣ</text>
        <text x="540" y="87" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="15" font-weight="700" fill="#ffffff">·</text>
        <line x1="386" y1="122" x2="694" y2="122" stroke="#3b4057" stroke-width="1.2" />
        <text x="540" y="152" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="13" font-weight="700" fill="#ffffff">cosh²x − sinh²x = eˣ · e⁻ˣ = 1</text>
        <text x="540" y="182" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-size="10.5" fill="#c7cbd8">${isBg ? 'Всяка точка лежи точно на хиперболата X² − Y² = 1' : 'Every point lies exactly on the hyperbola X² − Y² = 1'}</text>
      </svg>
    `;
    return { title, caption, svg };
  }

  if (lessonId === 'ramsey-theory-and-pigeonhole-graphs') {
    const title = isBg
      ? 'Доказателство на R(3, 3) = 6 чрез опорен връх v и три съседа a, b, c'
      : 'Proof of R(3, 3) = 6 via a hub vertex v and three monochromatic neighbors a, b, c';
    const caption = isBg
      ? String.raw`От връх $v$ в $K_6$ излизат $5$ ребра, затова поне $3$ (към $a, b, c$) имат един цвят; триъгълникът $abc$ тогава неизбежно затваря едноцветен триъгълник.`
      : String.raw`From vertex $v$ in $K_6$, $5$ edges force at least $3$ of one color (to $a, b, c$); the triangle $abc$ then inevitably closes a monochromatic triangle.`;

    const svg = `
      <svg class="mm-proof-svg" viewBox="0 0 740 226" role="img" aria-label="${title}" xmlns="http://www.w3.org/2000/svg">
        <rect x="0" y="0" width="740" height="226" rx="10" fill="#ffffff" />

        <!-- Left: Hub v with 3 orange spokes to a, b, c -->
        <rect x="18" y="16" width="320" height="194" rx="11" fill="#f7f8fa" stroke="#e3e6ed" />
        <text x="178" y="38" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-size="11.5" font-weight="700" fill="#1c1e2a">${isBg ? 'Дирихле при връх v (⌈5/2⌉ = 3)' : 'Pigeonhole at vertex v (⌈5/2⌉ = 3)'}</text>
        <!-- Spokes from v -->
        <line x1="74" y1="118" x2="246" y2="62" stroke="#e06d38" stroke-width="2.6" />
        <line x1="74" y1="118" x2="288" y2="118" stroke="#e06d38" stroke-width="2.6" />
        <line x1="74" y1="118" x2="246" y2="174" stroke="#e06d38" stroke-width="2.6" />
        <!-- Triangle a,b,c edges (dashed?) -->
        <line x1="246" y1="62" x2="288" y2="118" stroke="#2d7a6e" stroke-width="2.4" stroke-dasharray="5 3" />
        <line x1="288" y1="118" x2="246" y2="174" stroke="#2d7a6e" stroke-width="2.4" stroke-dasharray="5 3" />
        <line x1="246" y1="62" x2="246" y2="174" stroke="#2d7a6e" stroke-width="2.4" stroke-dasharray="5 3" />

        <!-- Vertices -->
        <circle cx="74" cy="118" r="14" fill="#1c1e2a" /><text x="74" y="122" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#ffffff">v</text>
        <circle cx="246" cy="62" r="12" fill="#e06d38" /><text x="246" y="66" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#ffffff">a</text>
        <circle cx="288" cy="118" r="12" fill="#e06d38" /><text x="288" y="122" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#ffffff">b</text>
        <circle cx="246" cy="174" r="12" fill="#e06d38" /><text x="246" y="178" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#ffffff">c</text>

        <!-- Right: Two exhaustive cases -->
        <rect x="358" y="16" width="364" height="194" rx="11" fill="#1c1e2a" />
        <text x="540" y="44" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-size="12" font-weight="700" fill="#ffffff">${isBg ? 'Двата неизбежни случая за △abc' : 'Two exhaustive cases for △abc'}</text>

        <rect x="378" y="60" width="324" height="52" rx="8" fill="#282c3e" stroke="#e06d38" stroke-width="1.4" />
        <text x="540" y="82" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-size="11.5" font-weight="700" fill="#f3a683">${isBg ? 'Случай 1: поне едно ребро в {ab, bc, ca} е оранжево' : 'Case 1: at least one edge in {ab, bc, ca} is orange'}</text>
        <text x="540" y="101" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11" fill="#ffffff">⇒  ${isBg ? 'оранжев триъгълник с връх v' : 'orange triangle with v'}</text>

        <rect x="378" y="124" width="324" height="52" rx="8" fill="#282c3e" stroke="#2d7a6e" stroke-width="1.4" />
        <text x="540" y="146" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-size="11.5" font-weight="700" fill="#86e3d3">${isBg ? 'Случай 2: и трите ребра ab, bc, ca са синьозелени' : 'Case 2: all three edges ab, bc, ca are teal'}</text>
        <text x="540" y="165" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11" fill="#ffffff">⇒  ${isBg ? 'синьозелен триъгълник △abc' : 'teal triangle △abc'}</text>

        <text x="540" y="198" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="#c7cbd8">K₅ (C₅ ∪ C₅) ⇒ R(3,3) &gt; 5  ⇒  R(3,3) = 6</text>
      </svg>
    `;
    return { title, caption, svg };
  }

  if (lessonId === 'double-integrals-and-fubini-theorem') {
    const title = isBg
      ? 'Двата начина на разрязване на обема по теоремата на Фубини: dy dx и dx dy'
      : 'Two slicing orders in Fubini’s theorem: integrating dy dx vs. dx dy';
    const caption = isBg
      ? String.raw`Групирането на двумерната Риманова сума първо по стълбове (фиксирано $x$) или първо по редове (фиксирано $y$) дава двата повторни интеграла с еднакъв обем.`
      : String.raw`Grouping the 2D Riemann sum first by columns (fixed $x$) or first by rows (fixed $y$) produces both iterated integrals with the same exact volume.`;

    const svg = `
      <svg class="mm-proof-svg" viewBox="0 0 740 226" role="img" aria-label="${title}" xmlns="http://www.w3.org/2000/svg">
        <rect x="0" y="0" width="740" height="226" rx="10" fill="#ffffff" />

        <!-- Left grid: vertical slices (fixed x, integrate y) -->
        <rect x="20" y="18" width="212" height="190" rx="10" fill="#f7f8fa" stroke="#e3e6ed" />
        <text x="126" y="40" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-size="11.5" font-weight="700" fill="#c45624">${isBg ? '1) Първо по y (стълбове)' : '1) Integrate y first (columns)'}</text>
        <rect x="54" y="56" width="144" height="102" fill="#ffffff" stroke="#1c1e2a" stroke-width="1.6" />
        <rect x="90" y="56" width="36" height="102" fill="rgba(224,109,56,0.28)" stroke="#e06d38" stroke-width="1.8" />
        <line x1="90" y1="56" x2="90" y2="158" stroke="#e3e6ed" /><line x1="126" y1="56" x2="126" y2="158" stroke="#e3e6ed" /><line x1="162" y1="56" x2="162" y2="158" stroke="#e3e6ed" />
        <line x1="54" y1="90" x2="198" y2="90" stroke="#e3e6ed" /><line x1="54" y1="124" x2="198" y2="124" stroke="#e3e6ed" />
        <text x="108" y="112" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="#c45624">A(xᵢ)</text>
        <text x="126" y="186" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="#1c1e2a">∫ₐᵇ (∫_c^d f dy) dx</text>

        <!-- Center equals -->
        <rect x="252" y="74" width="236" height="78" rx="10" fill="#1c1e2a" />
        <text x="370" y="104" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12.5" font-weight="700" fill="#86e3d3">∬_R f(x, y) dA</text>
        <text x="370" y="128" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-size="10.5" fill="#c7cbd8">${isBg ? 'Еднаква двойна сума Sₘ,ₙ' : 'Same finite 2D sum Sₘ,ₙ'}</text>

        <!-- Right grid: horizontal slices (fixed y, integrate x) -->
        <rect x="508" y="18" width="212" height="190" rx="10" fill="#f7f8fa" stroke="#e3e6ed" />
        <text x="614" y="40" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-size="11.5" font-weight="700" fill="#2d7a6e">${isBg ? '2) Първо по x (редове)' : '2) Integrate x first (rows)'}</text>
        <rect x="542" y="56" width="144" height="102" fill="#ffffff" stroke="#1c1e2a" stroke-width="1.6" />
        <rect x="542" y="90" width="144" height="34" fill="rgba(45,122,110,0.24)" stroke="#2d7a6e" stroke-width="1.8" />
        <line x1="578" y1="56" x2="578" y2="158" stroke="#e3e6ed" /><line x1="614" y1="56" x2="614" y2="158" stroke="#e3e6ed" /><line x1="650" y1="56" x2="650" y2="158" stroke="#e3e6ed" />
        <text x="614" y="111" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="#2d7a6e">B(yⱼ)</text>
        <text x="614" y="186" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="#1c1e2a">∫_c^d (∫ₐᵇ f dx) dy</text>
      </svg>
    `;
    return { title, caption, svg };
  }

  if (lessonId === 'predicate-logic-and-quantifiers') {
    const title = isBg
      ? 'Йерархия на кванторите: ∃y ∀x (цял стълб T) винаги влече ∀x ∃y (по едно T на ред)'
      : 'Quantifier hierarchy: ∃y ∀x (one full T column) always implies ∀x ∃y (one T per row)';
    const caption = isBg
      ? String.raw`Ако съществува общ стълб $y_0$ с всички клетки $T$, то всеки ред $x$ автоматично съдържа $T$; но диагоналната матрица показва защо обратното не важи.`
      : String.raw`If a single column $y_0$ is all $T$, every row $x$ automatically contains a $T$; the diagonal matrix shows why the converse fails.`;

    const svg = `
      <svg class="mm-proof-svg" viewBox="0 0 740 226" role="img" aria-label="${title}" xmlns="http://www.w3.org/2000/svg">
        <rect x="0" y="0" width="740" height="226" rx="10" fill="#ffffff" />

        <!-- Left matrix: full column y0 -> exists y forall x -->
        <rect x="20" y="18" width="262" height="190" rx="10" fill="#f7f8fa" stroke="#e3e6ed" />
        <text x="151" y="42" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#2d7a6e">∃y ∀x Q(x, y)</text>
        <rect x="132" y="56" width="38" height="114" rx="6" fill="rgba(45,122,110,0.22)" stroke="#2d7a6e" stroke-width="2" />
        <text x="108" y="84" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" fill="#9aa1b4">F</text>
        <text x="151" y="84" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12.5" font-weight="700" fill="#2d7a6e">T</text>
        <text x="194" y="84" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" fill="#9aa1b4">F</text>
        <text x="108" y="118" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" fill="#9aa1b4">F</text>
        <text x="151" y="118" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12.5" font-weight="700" fill="#2d7a6e">T</text>
        <text x="194" y="118" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" fill="#9aa1b4">T</text>
        <text x="108" y="152" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" fill="#9aa1b4">T</text>
        <text x="151" y="152" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12.5" font-weight="700" fill="#2d7a6e">T</text>
        <text x="194" y="152" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" fill="#9aa1b4">F</text>
        <text x="151" y="192" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-size="10.5" fill="#626778">${isBg ? 'Общ стълб y₀ (по-силно)' : 'Shared column y₀ (stronger)'}</text>

        <!-- Center implication arrows -->
        <rect x="300" y="64" width="140" height="98" rx="10" fill="#1c1e2a" />
        <text x="370" y="96" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="15" font-weight="700" fill="#86e3d3">═══⇒</text>
        <text x="370" y="118" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-size="10" fill="#c7cbd8">${isBg ? 'винаги вярно' : 'always valid'}</text>
        <text x="370" y="144" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="14" font-weight="700" fill="#f3a683">⇐═✕═</text>

        <!-- Right matrix: diagonal -> forall x exists y (but NOT exists y forall x) -->
        <rect x="458" y="18" width="262" height="190" rx="10" fill="#f7f8fa" stroke="#e3e6ed" />
        <text x="589" y="42" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#c45624">∀x ∃y Q(x, y)</text>
        <rect x="526" y="64" width="38" height="28" rx="5" fill="rgba(224,109,56,0.22)" stroke="#e06d38" />
        <rect x="570" y="98" width="38" height="28" rx="5" fill="rgba(224,109,56,0.22)" stroke="#e06d38" />
        <rect x="614" y="132" width="38" height="28" rx="5" fill="rgba(224,109,56,0.22)" stroke="#e06d38" />
        <text x="545" y="83" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12.5" font-weight="700" fill="#c45624">T</text>
        <text x="589" y="83" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" fill="#9aa1b4">F</text>
        <text x="633" y="83" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" fill="#9aa1b4">F</text>
        <text x="545" y="117" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" fill="#9aa1b4">F</text>
        <text x="589" y="117" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12.5" font-weight="700" fill="#c45624">T</text>
        <text x="633" y="117" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" fill="#9aa1b4">F</text>
        <text x="545" y="151" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" fill="#9aa1b4">F</text>
        <text x="589" y="151" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" fill="#9aa1b4">F</text>
        <text x="633" y="151" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12.5" font-weight="700" fill="#c45624">T</text>
        <text x="589" y="192" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-size="10.5" fill="#626778">${isBg ? 'Различен y за всеки ред x' : 'Different y for each row x'}</text>
      </svg>
    `;
    return { title, caption, svg };
  }

  if (lessonId === 'gaussian-integers-and-ufd') {
    const title = isBg
      ? 'Геометрично доказателство на Евклидовото деление в ℤ[i]: разстояние до най-близкия възел ≤ √2/2'
      : 'Geometric proof of Euclidean division in ℤ[i]: distance to nearest lattice corner ≤ √2/2';
    const caption = isBg
      ? String.raw`Комплексното частно $\alpha/\beta$ лежи в единичен квадрат от решетката $\mathbb{Z}[i]$, затова до най-близкия връх $q$ има квадрат на разстоянието най-много $\frac{1}{4} + \frac{1}{4} = \frac{1}{2}$, откъдето $N(r) \le \frac{1}{2}N(\beta)$.`
      : String.raw`The complex quotient $\alpha/\beta$ falls inside a unit square of $\mathbb{Z}[i]$, so its squared distance to the nearest corner $q$ is at most $\frac{1}{4} + \frac{1}{4} = \frac{1}{2}$, giving $N(r) \le \frac{1}{2}N(\beta)$.`;

    const svg = `
      <svg class="mm-proof-svg" viewBox="0 0 740 226" role="img" aria-label="${title}" xmlns="http://www.w3.org/2000/svg">
        <rect x="0" y="0" width="740" height="226" rx="10" fill="#ffffff" />

        <!-- Left: Unit lattice square with nearest corner rounding -->
        <rect x="18" y="16" width="320" height="194" rx="11" fill="#f7f8fa" stroke="#e3e6ed" />
        <text x="178" y="38" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-size="11.5" font-weight="700" fill="#1c1e2a">${isBg ? 'Единичен квадрат в решетката ℤ[i]' : 'Unit square in the lattice ℤ[i]'}</text>

        <!-- Unit square -->
        <rect x="114" y="60" width="128" height="128" fill="#ffffff" stroke="#1c1e2a" stroke-width="2" />
        <!-- Midlines showing rounding quadrants -->
        <line x1="178" y1="60" x2="178" y2="188" stroke="#cbd0dc" stroke-dasharray="4 3" />
        <line x1="114" y1="124" x2="242" y2="124" stroke="#cbd0dc" stroke-dasharray="4 3" />
        <!-- Highlighted nearest quadrant (bottom-left corner q) -->
        <rect x="114" y="124" width="64" height="64" fill="rgba(45,122,110,0.14)" />
        <!-- Max distance segment to center -->
        <line x1="114" y1="188" x2="160" y2="144" stroke="#e06d38" stroke-width="2.4" />
        <circle cx="114" cy="188" r="5.5" fill="#2d7a6e" />
        <circle cx="242" cy="188" r="4" fill="#1c1e2a" />
        <circle cx="114" cy="60" r="4" fill="#1c1e2a" />
        <circle cx="242" cy="60" r="4" fill="#1c1e2a" />
        <circle cx="160" cy="144" r="5" fill="#e06d38" stroke="#ffffff" stroke-width="1.6" />

        <text x="96" y="196" text-anchor="end" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#2d7a6e">q</text>
        <text x="170" y="142" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="#c45624">α/β</text>
        <text x="178" y="204" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10.5" fill="#626778">|x − m| ≤ ½,  |y − n| ≤ ½</text>

        <!-- Right: Bound derivation -->
        <rect x="358" y="16" width="364" height="194" rx="11" fill="#1c1e2a" />
        <text x="540" y="46" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-size="12" font-weight="700" fill="#86e3d3">${isBg ? 'Оценка на остатъка r = α − βq' : 'Remainder bound r = α − βq'}</text>
        <text x="540" y="82" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" fill="#ffffff">N(α/β − q) = (x−m)² + (y−n)²</text>
        <text x="540" y="112" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12.5" font-weight="700" fill="#f3a683">≤ (½)² + (½)² = ½ &lt; 1</text>
        <line x1="386" y1="132" x2="694" y2="132" stroke="#3b4057" stroke-width="1.2" />
        <text x="540" y="160" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12.5" font-weight="700" fill="#86e3d3">N(r) ≤ ½ N(β) &lt; N(β)</text>
        <text x="540" y="186" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-size="10.5" fill="#c7cbd8">${isBg ? 'Евклидов пръстен ⇒ PID ⇒ UFD (единствено разлагане)' : 'Euclidean domain ⇒ PID ⇒ UFD (unique factorization)'}</text>
      </svg>
    `;
    return { title, caption, svg };
  }

  return null;
}
