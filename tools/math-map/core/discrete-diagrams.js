// Visual proof diagrams for Discrete Mathematics & Logic lessons (bilingual BG + EN, obsidian/white/copper palette)

export function renderDiscreteProofDiagram(lessonId, lang) {
  const isBg = lang !== 'en';

  if (lessonId === 'propositional-logic-and-de-morgan') {
    const title = isBg
      ? 'Доказателство на закона на Де Морган чрез таблица на истинност'
      : 'Proof of De Morgan’s Law by Exhaustive Truth Table';
    const caption = isBg
      ? String.raw`Лявата и дясната формула дават напълно еднакви стойности ($0, 1, 1, 1$) във всички $4$ възможни реда за $(P, Q)$.`
      : String.raw`Both sides evaluate to identical values ($0, 1, 1, 1$) across all $4$ possible truth assignments for $(P, Q)$.`;

    const svg = `
      <svg class="mm-proof-svg" viewBox="0 0 740 226" role="img" aria-label="${title}" xmlns="http://www.w3.org/2000/svg">
        <rect x="0" y="0" width="740" height="226" rx="10" fill="#ffffff" />

        <!-- Left: 4-row truth table -->
        <rect x="24" y="18" width="424" height="34" rx="8" fill="#1c1e2a" />
        <text x="64" y="40" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#ffffff">P</text>
        <text x="118" y="40" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#ffffff">Q</text>
        <text x="198" y="40" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#cfd3df">P ∧ Q</text>
        <text x="292" y="40" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#f6a278">¬(P ∧ Q)</text>
        <text x="394" y="40" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#f6a278">¬P ∨ ¬Q</text>

        <!-- Row 1 -->
        <rect x="24" y="58" width="424" height="32" rx="6" fill="#fef3ec" stroke="#e06d38" />
        <text x="64" y="79" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12.5" font-weight="700" fill="#1c1e2a">1</text>
        <text x="118" y="79" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12.5" font-weight="700" fill="#1c1e2a">1</text>
        <text x="198" y="79" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12.5" font-weight="600" fill="#626778">1</text>
        <text x="292" y="79" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="13" font-weight="700" fill="#c45624">0</text>
        <text x="394" y="79" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="13" font-weight="700" fill="#c45624">0</text>

        <!-- Row 2 -->
        <rect x="24" y="96" width="424" height="32" rx="6" fill="#f7f8fa" stroke="#e3e6ed" />
        <text x="64" y="117" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12.5" font-weight="700" fill="#1c1e2a">1</text>
        <text x="118" y="117" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12.5" font-weight="700" fill="#626778">0</text>
        <text x="198" y="117" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12.5" font-weight="600" fill="#626778">0</text>
        <text x="292" y="117" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="13" font-weight="700" fill="#c45624">1</text>
        <text x="394" y="117" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="13" font-weight="700" fill="#c45624">1</text>

        <!-- Row 3 -->
        <rect x="24" y="134" width="424" height="32" rx="6" fill="#ffffff" stroke="#e3e6ed" />
        <text x="64" y="155" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12.5" font-weight="700" fill="#626778">0</text>
        <text x="118" y="155" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12.5" font-weight="700" fill="#1c1e2a">1</text>
        <text x="198" y="155" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12.5" font-weight="600" fill="#626778">0</text>
        <text x="292" y="155" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="13" font-weight="700" fill="#c45624">1</text>
        <text x="394" y="155" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="13" font-weight="700" fill="#c45624">1</text>

        <!-- Row 4 -->
        <rect x="24" y="172" width="424" height="32" rx="6" fill="#f7f8fa" stroke="#e3e6ed" />
        <text x="64" y="193" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12.5" font-weight="700" fill="#626778">0</text>
        <text x="118" y="193" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12.5" font-weight="700" fill="#626778">0</text>
        <text x="198" y="193" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12.5" font-weight="600" fill="#626778">0</text>
        <text x="292" y="193" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="13" font-weight="700" fill="#c45624">1</text>
        <text x="394" y="193" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="13" font-weight="700" fill="#c45624">1</text>

        <!-- Right summary card -->
        <rect x="470" y="18" width="246" height="186" rx="12" fill="#f7f8fa" stroke="#e3e6ed" />
        <text x="593" y="48" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-size="12" font-weight="700" fill="#1c1e2a">${
          isBg ? 'Пълно съвпадение (4 / 4)' : 'Exact column match (4 / 4)'
        }</text>
        <rect x="488" y="64" width="210" height="44" rx="8" fill="#1c1e2a" />
        <text x="593" y="91" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12.5" font-weight="700" fill="#ffffff">¬(P ∧ Q) ≡ ¬P ∨ ¬Q</text>
        <rect x="488" y="118" width="210" height="44" rx="8" fill="#fef3ec" stroke="#e06d38" />
        <text x="593" y="145" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12.5" font-weight="700" fill="#c45624">¬(P ∨ Q) ≡ ¬P ∧ ¬Q</text>
        <text x="593" y="188" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-size="11" font-weight="600" fill="#626778">${
          isBg ? 'Отрицанието обръща „и“ ↔ „или“' : 'Negation flips "and" ↔ "or"'
        }</text>
      </svg>
    `;
    return { title, caption, svg };
  }

  if (lessonId === 'sets-relations-and-functions') {
    const title = isBg
      ? 'Разбиване на обединението A ∪ B на три непресичащи се области'
      : 'Partitioning A ∪ B into Three Disjoint Regions';
    const caption = isBg
      ? String.raw`При събирането $|A| + |B|$ общата част $A \cap B$ се брои два пъти, затова я изваждаме веднъж.`
      : String.raw`Summing $|A| + |B|$ counts the overlap $A \cap B$ twice, so subtracting $|A \cap B|$ restores the exact total.`;

    const svg = `
      <svg class="mm-proof-svg" viewBox="0 0 740 226" role="img" aria-label="${title}" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <clipPath id="mm-pd-set-a"><circle cx="166" cy="116" r="76" /></clipPath>
        </defs>
        <rect x="0" y="0" width="740" height="226" rx="10" fill="#ffffff" />

        <!-- Venn diagram -->
        <rect x="24" y="18" width="376" height="190" rx="12" fill="#f7f8fa" stroke="#e3e6ed" />
        <circle cx="166" cy="116" r="76" fill="#ffffff" stroke="#1c1e2a" stroke-width="2" />
        <circle cx="258" cy="116" r="76" fill="#ffffff" stroke="#1c1e2a" stroke-width="2" />
        <g clip-path="url(#mm-pd-set-a)">
          <circle cx="258" cy="116" r="76" fill="#fef3ec" />
        </g>
        <circle cx="166" cy="116" r="76" fill="none" stroke="#1c1e2a" stroke-width="2" />
        <circle cx="258" cy="116" r="76" fill="none" stroke="#c45624" stroke-width="2" />

        <text x="128" y="114" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="13" font-weight="700" fill="#1c1e2a">A \ B</text>
        <text x="128" y="132" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-size="10.5" font-weight="600" fill="#626778">${isBg ? '1 път' : 'once'}</text>

        <text x="212" y="114" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="13" font-weight="700" fill="#c45624">A ∩ B</text>
        <text x="212" y="132" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-size="10.5" font-weight="700" fill="#c45624">${isBg ? '2 пъти' : 'twice'}</text>

        <text x="296" y="114" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="13" font-weight="700" fill="#1c1e2a">B \ A</text>
        <text x="296" y="132" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-size="10.5" font-weight="600" fill="#626778">${isBg ? '1 път' : 'once'}</text>

        <text x="108" y="48" font-family="IBM Plex Mono, monospace" font-size="13" font-weight="700" fill="#1c1e2a">A</text>
        <text x="310" y="48" font-family="IBM Plex Mono, monospace" font-size="13" font-weight="700" fill="#c45624">B</text>

        <!-- Right proof breakdown -->
        <rect x="418" y="18" width="298" height="190" rx="12" fill="#f7f8fa" stroke="#e3e6ed" />
        <rect x="434" y="34" width="266" height="40" rx="8" fill="#ffffff" stroke="#e3e6ed" />
        <text x="567" y="59" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#1c1e2a">|A ∪ B| = |A\B| + |A∩B| + |B\A|</text>

        <rect x="434" y="84" width="266" height="42" rx="8" fill="#fef3ec" stroke="#e06d38" />
        <text x="567" y="109" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#c45624">|A| + |B| = |A ∪ B| + |A ∩ B|</text>

        <rect x="434" y="138" width="266" height="54" rx="9" fill="#1c1e2a" />
        <text x="567" y="162" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="13" font-weight="700" fill="#ffffff">|A ∪ B| = |A| + |B| − |A ∩ B|</text>
        <text x="567" y="181" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-size="10.5" font-weight="600" fill="#cfd3df">${
          isBg ? 'Принцип на включването и изключването' : 'Inclusion-Exclusion Principle'
        }</text>
      </svg>
    `;
    return { title, caption, svg };
  }

  if (lessonId === 'mathematical-induction') {
    const title = isBg
      ? 'Структура на доказателството чрез математическа индукция'
      : 'Structure of Proof by Mathematical Induction';
    const caption = isBg
      ? String.raw`Базата $P(1)$ стартира веригата, а индукционната стъпка $P(k) \implies P(k+1)$ предава верността към всяко естествено число $n$.`
      : String.raw`The base case $P(1)$ anchors the chain, and the inductive step $P(k) \implies P(k+1)$ propagates truth to every natural number $n$.`;

    const svg = `
      <svg class="mm-proof-svg" viewBox="0 0 740 226" role="img" aria-label="${title}" xmlns="http://www.w3.org/2000/svg">
        <rect x="0" y="0" width="740" height="226" rx="10" fill="#ffffff" />

        <!-- Top chain of implications -->
        <rect x="24" y="22" width="110" height="66" rx="10" fill="#1c1e2a" />
        <text x="79" y="50" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="14" font-weight="700" fill="#ffffff">P(1)</text>
        <text x="79" y="72" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-size="11" font-weight="600" fill="#f6a278">${isBg ? 'База' : 'Base case'}</text>

        <line x1="138" y1="55" x2="178" y2="55" stroke="#e06d38" stroke-width="2.2" />
        <polygon points="184,55 174,50 174,60" fill="#e06d38" />

        <rect x="188" y="22" width="96" height="66" rx="10" fill="#fef3ec" stroke="#e06d38" stroke-width="1.6" />
        <text x="236" y="59" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="14" font-weight="700" fill="#c45624">P(2)</text>

        <line x1="288" y1="55" x2="322" y2="55" stroke="#e06d38" stroke-width="2.2" />
        <polygon points="328,55 318,50 318,60" fill="#e06d38" />

        <text x="356" y="61" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="18" font-weight="700" fill="#626778">…</text>

        <line x1="384" y1="55" x2="418" y2="55" stroke="#e06d38" stroke-width="2.2" />
        <polygon points="424,55 414,50 414,60" fill="#e06d38" />

        <rect x="428" y="22" width="110" height="66" rx="10" fill="#f7f8fa" stroke="#1c1e2a" stroke-width="1.6" />
        <text x="483" y="50" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="14" font-weight="700" fill="#1c1e2a">P(k)</text>
        <text x="483" y="72" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-size="10.5" font-weight="600" fill="#626778">${isBg ? 'Предположение' : 'Hypothesis'}</text>

        <line x1="542" y1="55" x2="582" y2="55" stroke="#e06d38" stroke-width="2.2" />
        <polygon points="588,55 578,50 578,60" fill="#e06d38" />

        <rect x="592" y="22" width="124" height="66" rx="10" fill="#e06d38" />
        <text x="654" y="50" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="14" font-weight="700" fill="#ffffff">P(k + 1)</text>
        <text x="654" y="72" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-size="10.5" font-weight="600" fill="#fef3ec">${isBg ? 'Стъпка k → k+1' : 'Step k → k+1'}</text>

        <!-- Bottom algebraic demonstration -->
        <rect x="24" y="112" width="692" height="94" rx="12" fill="#f7f8fa" stroke="#e3e6ed" />
        <text x="370" y="138" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-size="12" font-weight="700" fill="#1c1e2a">${
          isBg ? 'Пример: сумата 1 + 2 + … + n = n(n + 1) / 2' : 'Example: sum 1 + 2 + … + n = n(n + 1) / 2'
        }</text>
        <text x="370" y="166" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="13" font-weight="700" fill="#c45624">k(k + 1)/2 + (k + 1) = (k + 1)(k + 2) / 2</text>
        <text x="370" y="190" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-size="11" font-weight="600" fill="#626778">${
          isBg ? 'Базата P(1): 1 = 1·2/2 и стъпката P(k) ⇒ P(k+1) доказват твърдението за всяко n ≥ 1.' : 'Base P(1): 1 = 1·2/2 together with P(k) ⇒ P(k+1) proves the formula for all n ≥ 1.'
        }</text>
      </svg>
    `;
    return { title, caption, svg };
  }

  if (lessonId === 'graphs-and-handshaking-lemma') {
    const title = isBg
      ? 'Двойно броене на краищата на ребрата в граф'
      : 'Double Counting Edge Endpoints in a Graph';
    const caption = isBg
      ? String.raw`Всяко от $|E| = 5$ ребра има точно $2$ края (отбелязани с медни точки), затова сборът на степените е $3 + 3 + 2 + 2 = 10 = 2 \cdot 5$.`
      : String.raw`Each of the $|E| = 5$ edges contributes exactly $2$ endpoints (copper dots), so the degree sum is $3 + 3 + 2 + 2 = 10 = 2 \cdot 5$.`;

    const svg = `
      <svg class="mm-proof-svg" viewBox="0 0 740 226" role="img" aria-label="${title}" xmlns="http://www.w3.org/2000/svg">
        <rect x="0" y="0" width="740" height="226" rx="10" fill="#ffffff" />

        <!-- Left graph drawing with endpoint ticks -->
        <rect x="24" y="18" width="350" height="190" rx="12" fill="#f7f8fa" stroke="#e3e6ed" />
        <!-- Edges of K4 minus one edge (diamond + diagonal): 4 vertices, 5 edges -->
        <line x1="112" y1="62" x2="286" y2="62" stroke="#1c1e2a" stroke-width="2.4" />
        <line x1="286" y1="62" x2="286" y2="168" stroke="#1c1e2a" stroke-width="2.4" />
        <line x1="286" y1="168" x2="112" y2="168" stroke="#1c1e2a" stroke-width="2.4" />
        <line x1="112" y1="168" x2="112" y2="62" stroke="#1c1e2a" stroke-width="2.4" />
        <line x1="112" y1="62" x2="286" y2="168" stroke="#e06d38" stroke-width="2.6" />

        <!-- Endpoint dots (2 per edge) -->
        <circle cx="142" cy="62" r="4" fill="#e06d38" />
        <circle cx="256" cy="62" r="4" fill="#e06d38" />
        <circle cx="286" cy="90" r="4" fill="#e06d38" />
        <circle cx="286" cy="140" r="4" fill="#e06d38" />
        <circle cx="256" cy="168" r="4" fill="#e06d38" />
        <circle cx="142" cy="168" r="4" fill="#e06d38" />
        <circle cx="112" cy="140" r="4" fill="#e06d38" />
        <circle cx="112" cy="90" r="4" fill="#e06d38" />
        <circle cx="138" cy="78" r="4" fill="#e06d38" />
        <circle cx="260" cy="152" r="4" fill="#e06d38" />

        <!-- Vertices -->
        <circle cx="112" cy="62" r="18" fill="#e06d38" stroke="#ffffff" stroke-width="2.5" />
        <text x="112" y="66" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#ffffff">A (3)</text>

        <circle cx="286" cy="62" r="18" fill="#1c1e2a" stroke="#ffffff" stroke-width="2.5" />
        <text x="286" y="66" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#ffffff">B (2)</text>

        <circle cx="286" cy="168" r="18" fill="#e06d38" stroke="#ffffff" stroke-width="2.5" />
        <text x="286" y="172" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#ffffff">C (3)</text>

        <circle cx="112" cy="168" r="18" fill="#1c1e2a" stroke="#ffffff" stroke-width="2.5" />
        <text x="112" y="172" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#ffffff">D (2)</text>

        <!-- Right proof steps -->
        <rect x="394" y="18" width="322" height="190" rx="12" fill="#f7f8fa" stroke="#e3e6ed" />
        <rect x="412" y="34" width="286" height="40" rx="8" fill="#ffffff" stroke="#e3e6ed" />
        <text x="555" y="59" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#1c1e2a">${
          isBg ? 'По върхове: 3 + 2 + 3 + 2 = 10' : 'By vertices: 3 + 2 + 3 + 2 = 10'
        }</text>

        <rect x="412" y="84" width="286" height="40" rx="8" fill="#fef3ec" stroke="#e06d38" />
        <text x="555" y="109" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#c45624">${
          isBg ? 'По ребра: 5 ребра × 2 края = 10' : 'By edges: 5 edges × 2 ends = 10'
        }</text>

        <rect x="412" y="136" width="286" height="56" rx="9" fill="#1c1e2a" />
        <text x="555" y="160" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="13.5" font-weight="700" fill="#ffffff">Σ deg(v) = 2|E|</text>
        <text x="555" y="180" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-size="10.5" font-weight="600" fill="#cfd3df">${
          isBg ? 'Нечетни върхове: A и C (2, четен брой)' : 'Odd vertices: A and C (2, even count)'
        }</text>
      </svg>
    `;
    return { title, caption, svg };
  }

  if (lessonId === 'trees-and-spanning-trees') {
    const title = isBg
      ? 'Индукционно доказателство за дървета чрез премахване на лист'
      : 'Inductive Proof for Trees via Leaf Removal';
    const caption = isBg
      ? String.raw`Изтриването на лист $v$ ($\deg(v) = 1$) заедно с единственото му ребро намалява върховете и ребрата точно с по $1$, запазвайки дървото.`
      : String.raw`Deleting a leaf $v$ ($\deg(v) = 1$) and its single edge decreases both vertices and edges by $1$ while preserving the tree property.`;

    const svg = `
      <svg class="mm-proof-svg" viewBox="0 0 740 226" role="img" aria-label="${title}" xmlns="http://www.w3.org/2000/svg">
        <rect x="0" y="0" width="740" height="226" rx="10" fill="#ffffff" />

        <!-- Left: Tree T with k+1=5 vertices -->
        <rect x="24" y="18" width="276" height="190" rx="12" fill="#f7f8fa" stroke="#e3e6ed" />
        <text x="162" y="42" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-size="12" font-weight="700" fill="#1c1e2a">${
          isBg ? 'Дърво T (k + 1 = 5 върха)' : 'Tree T (k + 1 = 5 vertices)'
        }</text>

        <line x1="68" y1="126" x2="132" y2="126" stroke="#1c1e2a" stroke-width="2.4" />
        <line x1="132" y1="126" x2="196" y2="86" stroke="#1c1e2a" stroke-width="2.4" />
        <line x1="132" y1="126" x2="196" y2="164" stroke="#1c1e2a" stroke-width="2.4" />
        <line x1="196" y1="86" x2="262" y2="86" stroke="#e06d38" stroke-width="2.6" stroke-dasharray="5 3" />

        <circle cx="68" cy="126" r="12" fill="#1c1e2a" />
        <circle cx="132" cy="126" r="12" fill="#1c1e2a" />
        <circle cx="196" cy="86" r="12" fill="#1c1e2a" />
        <circle cx="196" cy="164" r="12" fill="#1c1e2a" />
        <circle cx="262" cy="86" r="14" fill="#e06d38" stroke="#ffffff" stroke-width="2" />
        <text x="262" y="90" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#ffffff">v</text>
        <text x="246" y="122" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-size="10.5" font-weight="700" fill="#c45624">${isBg ? 'лист (d=1)' : 'leaf (d=1)'}</text>

        <!-- Arrow -->
        <line x1="308" y1="113" x2="366" y2="113" stroke="#e06d38" stroke-width="2.4" />
        <polygon points="374,113 362,107 362,119" fill="#e06d38" />
        <text x="339" y="99" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#c45624">T − v</text>

        <!-- Right: Tree T' with k=4 vertices + formula box -->
        <rect x="382" y="18" width="334" height="190" rx="12" fill="#f7f8fa" stroke="#e3e6ed" />
        <text x="549" y="42" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-size="12" font-weight="700" fill="#1c1e2a">${
          isBg ? 'По-малко дърво T′ (k = 4 върха)' : 'Smaller tree T′ (k = 4 vertices)'
        }</text>

        <line x1="422" y1="100" x2="486" y2="100" stroke="#1c1e2a" stroke-width="2.4" />
        <line x1="486" y1="100" x2="546" y2="70" stroke="#1c1e2a" stroke-width="2.4" />
        <line x1="486" y1="100" x2="546" y2="128" stroke="#1c1e2a" stroke-width="2.4" />
        <circle cx="422" cy="100" r="11" fill="#1c1e2a" />
        <circle cx="486" cy="100" r="11" fill="#1c1e2a" />
        <circle cx="546" cy="70" r="11" fill="#1c1e2a" />
        <circle cx="546" cy="128" r="11" fill="#1c1e2a" />

        <text x="640" y="90" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#1c1e2a">|V(T′)| = k</text>
        <text x="640" y="112" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#c45624">|E(T′)| = k − 1</text>

        <rect x="402" y="148" width="294" height="44" rx="9" fill="#1c1e2a" />
        <text x="549" y="175" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12.5" font-weight="700" fill="#ffffff">|E(T)| = (k − 1) + 1 = (k + 1) − 1</text>
      </svg>
    `;
    return { title, caption, svg };
  }

  if (lessonId === 'planar-graphs-and-euler-formula') {
    const title = isBg
      ? 'Доказателство на формулата на Ойлер V − E + F = 2 чрез сливане на области'
      : 'Proof of Euler’s Formula V − E + F = 2 by Merging Faces';
    const caption = isBg
      ? String.raw`Премахването на ребро $e$ от цикъл намалява $E$ с $1$ и слива две области в една ($F$ намалява с $1$), докато стигнем до дърво с $V - (V-1) + 1 = 2$.`
      : String.raw`Deleting a cycle edge $e$ lowers both $E$ and $F$ by $1$ (merging two faces), reducing the graph to a tree where $V - (V-1) + 1 = 2$.`;

    const svg = `
      <svg class="mm-proof-svg" viewBox="0 0 740 226" role="img" aria-label="${title}" xmlns="http://www.w3.org/2000/svg">
        <rect x="0" y="0" width="740" height="226" rx="10" fill="#ffffff" />

        <!-- Left: Graph with cycle edge e -->
        <rect x="24" y="18" width="212" height="190" rx="12" fill="#f7f8fa" stroke="#e3e6ed" />
        <polygon points="62,64 198,64 198,154 62,154" fill="#fef3ec" />
        <line x1="62" y1="64" x2="198" y2="64" stroke="#1c1e2a" stroke-width="2.2" />
        <line x1="198" y1="64" x2="198" y2="154" stroke="#1c1e2a" stroke-width="2.2" />
        <line x1="198" y1="154" x2="62" y2="154" stroke="#1c1e2a" stroke-width="2.2" />
        <line x1="62" y1="154" x2="62" y2="64" stroke="#1c1e2a" stroke-width="2.2" />
        <line x1="62" y1="64" x2="198" y2="154" stroke="#e06d38" stroke-width="2.8" stroke-dasharray="5 3" />
        <circle cx="62" cy="64" r="7" fill="#1c1e2a" />
        <circle cx="198" cy="64" r="7" fill="#1c1e2a" />
        <circle cx="198" cy="154" r="7" fill="#1c1e2a" />
        <circle cx="62" cy="154" r="7" fill="#1c1e2a" />
        <text x="156" y="96" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#c45624">F₁</text>
        <text x="104" y="134" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#c45624">F₂</text>
        <text x="130" y="102" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="#c45624">e</text>
        <text x="130" y="188" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#1c1e2a">V=4, E=5, F=3</text>

        <!-- Arrow 1 -->
        <line x1="242" y1="112" x2="274" y2="112" stroke="#e06d38" stroke-width="2.2" />
        <polygon points="280,112 270,107 270,117" fill="#e06d38" />
        <text x="260" y="98" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10.5" font-weight="700" fill="#c45624">−e</text>

        <!-- Middle: One cycle merged -->
        <rect x="286" y="18" width="184" height="190" rx="12" fill="#f7f8fa" stroke="#e3e6ed" />
        <polygon points="320,64 436,64 436,154 320,154" fill="#fef3ec" />
        <line x1="320" y1="64" x2="436" y2="64" stroke="#1c1e2a" stroke-width="2.2" />
        <line x1="436" y1="64" x2="436" y2="154" stroke="#1c1e2a" stroke-width="2.2" />
        <line x1="436" y1="154" x2="320" y2="154" stroke="#e06d38" stroke-width="2.6" stroke-dasharray="5 3" />
        <line x1="320" y1="154" x2="320" y2="64" stroke="#1c1e2a" stroke-width="2.2" />
        <circle cx="320" cy="64" r="7" fill="#1c1e2a" />
        <circle cx="436" cy="64" r="7" fill="#1c1e2a" />
        <circle cx="436" cy="154" r="7" fill="#1c1e2a" />
        <circle cx="320" cy="154" r="7" fill="#1c1e2a" />
        <text x="378" y="114" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#c45624">F₁ ∪ F₂</text>
        <text x="378" y="188" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#1c1e2a">V=4, E=4, F=2</text>

        <!-- Arrow 2 -->
        <line x1="476" y1="112" x2="508" y2="112" stroke="#e06d38" stroke-width="2.2" />
        <polygon points="514,112 504,107 504,117" fill="#e06d38" />

        <!-- Right: Base tree -->
        <rect x="520" y="18" width="196" height="190" rx="12" fill="#1c1e2a" />
        <line x1="556" y1="126" x2="556" y2="62" stroke="#ffffff" stroke-width="2.4" />
        <line x1="556" y1="62" x2="680" y2="62" stroke="#ffffff" stroke-width="2.4" />
        <line x1="680" y1="62" x2="680" y2="126" stroke="#ffffff" stroke-width="2.4" />
        <circle cx="556" cy="126" r="6.5" fill="#e06d38" />
        <circle cx="556" cy="62" r="6.5" fill="#e06d38" />
        <circle cx="680" cy="62" r="6.5" fill="#e06d38" />
        <circle cx="680" cy="126" r="6.5" fill="#e06d38" />
        <text x="618" y="106" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-size="11.5" font-weight="700" fill="#f6a278">${
          isBg ? 'Дърво (F = 1)' : 'Tree (F = 1)'
        }</text>
        <text x="618" y="160" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#ffffff">4 − 3 + 1 = 2</text>
        <text x="618" y="184" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#f6a278">V − E + F = 2</text>
      </svg>
    `;
    return { title, caption, svg };
  }

  return null;
}
