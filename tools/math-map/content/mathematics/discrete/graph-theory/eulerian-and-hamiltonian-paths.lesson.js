// Lesson: Eulerian & Hamiltonian Paths (BG + EN)
export default {
  meta: {
    id: 'eulerian-and-hamiltonian-paths',
    order: 7,
    year: 1859,
    yearLabel: { bg: '1859 г.', en: '1859' },
    figure: { bg: 'Уилям Роуън Хамилтън', en: 'William Rowan Hamilton' },
    timelineNote: {
      bg: 'Хамилтън пуска играта „Икосиан“ за обиколка на всички върхове по веднъж, противопоставяйки лесното ойлерово условие по ребрата на трудната хамилтонова задача по върховете.',
      en: 'Hamilton introduces the Icosian Game of visiting every vertex once, contrasting Euler’s fast edge criterion with the hard Hamiltonian vertex problem.',
    },
    historyImage: {
      wikiTitle: 'William_Rowan_Hamilton',
      caption: {
        bg: 'Уилям Роуън Хамилтън (1805 - 1865), създател на задачата за хамилтоновия цикъл през 1859 г.',
        en: 'William Rowan Hamilton (1805 - 1865), creator of the Hamiltonian cycle problem in 1859',
      },
    },
    prerequisites: [
      'mathematics/discrete/graph-theory/graphs-and-handshaking-lemma',
      'mathematics/discrete/graph-theory/trees-and-spanning-trees',
    ],
    next: [],
  },
  bg: {
    title: 'Ойлерови и хамилтонови пътища',
    history: String.raw`Две задачи в [[mathematics/discrete/graph-theory/graphs-and-handshaking-lemma|теорията на графите]] звучат почти еднакво, а светът между тях е огромен. Първата е поставена от жителите на Кьонигсберг и решена от **Леонард Ойлер**: можеш ли да минеш по **всяко ребро** точно веднъж (като рисуваш фигура без да вдигаш молива)? Втората е предложена през **$1859$ г.** от ирландския математик **Уилям Роуън Хамилтън** като настолна игра върху додекаедър: можеш ли да посетиш **всеки връх** точно веднъж и да се върнеш в началото? Ойлеровата задача има мигновен отговор чрез степените на върховете, докато хамилтоновата задача е един от най-известните **NP-пълни** проблеми в информатиката и стои в основата на задачата за търговския пътник.`,
    notation: [
      {
        symbol: String.raw`\deg(v) \equiv 0 \pmod{2}`,
        meaning: String.raw`**Четна степен на връх**: всеки път, когато влезеш във върха $v$ по едно ребро, имаш неизползвано ребро, по което да излезеш.`,
      },
      {
        symbol: String.raw`k_{\text{неч}} \in \{0, 2\}`,
        meaning: String.raw`**Брой върхове с нечетна степен**: $0$ нечетни върха гарантират затворен ойлеров цикъл, а $2$ нечетни дават отворен ойлеров път между тях.`,
      },
      {
        symbol: String.raw`v_1 \to v_2 \to \dots \to v_n \to v_1`,
        meaning: String.raw`**Хамилтонов цикъл**: затворена обиколка, която минава през **всеки връх** на графа точно веднъж (ребра може да останат неизползвани).`,
      },
      {
        symbol: String.raw`\deg(v) \ge \frac{n}{2}`,
        meaning: String.raw`**Условие на Дирак** (1952 г.): достатъчно условие за съществуване на хамилтонов цикъл в прост граф с $n \ge 3$ върха.`,
      },
    ],
    axiomsAndDefinitions: String.raw`Нека $G = (V, E)$ е свързан граф. Разграничаваме строго между обхождане на **ребрата** (Ойлер) и обхождане на **върховете** (Хамилтън):`,
    axiomsList: [
      String.raw`**Ойлеров път и ойлеров цикъл**: маршрут, който преминава през **всяко ребро** точно веднъж (върховете могат да се повтарят). Ако завършва в началния връх, е ойлеров цикъл.`,
      String.raw`**Хамилтонов път и хамилтонов цикъл**: маршрут, който посещава **всеки връх** точно веднъж (не е нужно да се минава по всички ребра).`,
      String.raw`**Защо Кьонигсберг няма решение**: графът на седемте моста има $4$ върха със степени $3, 3, 3, 5$ (всички $4$ са нечетни), а за ойлеров път са позволени най-много $2$ нечетни върха.`,
      String.raw`**Рязка разлика в сложността**: ойлеров цикъл се проверява за линейно време $O(|V| + |E|)$, докато за хамилтонов цикъл не е известна проста универсална формула.`,
    ],
    theorem: String.raw`**Теорема на Ойлер и Хайерхолцер (и критерий на Дирак)**: свързан граф има **ойлеров цикъл** тогава и само тогава, когато **всеки връх има четна степен**, и има **отворен ойлеров път** тогава и само тогава, когато има точно **два върха с нечетна степен**. За хамилтонов цикъл достатъчно (но не необходимо) условие на **Дирак** е за всеки връх да важи **$\deg(v) \ge n / 2$** ($n \ge 3$).`,
    proof: [
      {
        step: String.raw`**Стъпка 1 (Необходимост на четните степени за ойлеров цикъл)**: допуснем, че съществува затворен ойлеров цикъл $C$, обхождащ всяко ребро веднъж.`,
        formula: String.raw`\text{всяко посещение на } v \text{ изразходва } 2 \text{ ребра} \implies \deg(v) = 2 \cdot m_v`,
        reason: String.raw`При всяко минаване през връх $v$ влизаме по едно ребро и излизаме по друго (дори за началния връх първото излизане се сдвоява с последното влизане).`,
      },
      {
        step: String.raw`**Стъпка 2 (Достатъчност чрез алгоритъма на Хайерхолцер)**: ако всеки връх има четна степен, тръгваме от произволен връх $v_0$ и вървим по неизползвани ребра.`,
        formula: String.raw`\deg_{\text{ост}}(u) \text{ четно} \implies \text{не можем да заседнем в } u \ne v_0`,
        reason: String.raw`Всеки път, когато влезем във връх $u \ne v_0$, броят на неизползваните му ребра е нечетен (поне $1$), затова винаги можем да продължим, докато затворим цикъл $C_1$ в $v_0$.`,
      },
      {
        step: String.raw`**Стъпка 3 (Сливане на циклите)**: ако след премахване на ребрата на $C_1$ останат ребра, поради свързаността някой връх $w \in C_1$ има неизползвани ребра.`,
        formula: String.raw`C_{\text{нов}} = C_1\ \text{с вмъкнат цикъл } C_2 \text{ при } w`,
        reason: String.raw`От $w$ построяваме втори цикъл $C_2$ и го вмъкваме в $C_1$. Повтаряме, докато изчерпим всички ребра на графа.`,
      },
      {
        step: String.raw`**Стъпка 4 (Идея зад критерия на Дирак за хамилтонов цикъл)**: в най-дългия прост път $v_1, \dots, v_k$ при $\deg(v) \ge n / 2$ съседите на $v_1$ и $v_k$ са прекалено много, за да се разминат.`,
        formula: String.raw`\exists\, i : (v_1, v_{i+1}) \in E \text{ и } (v_k, v_i) \in E \implies \text{затворен цикъл с дължина } k`,
        reason: String.raw`По [[mathematics/combinatorics/counting-methods/counting-and-pigeonhole-principles|принципа на Дирихле]] двете множества от съседи се застъпват, затварят пътя в цикъл, а свързаността го удължава до всички $n$ върха.`,
      },
    ],
    keyProperties: [
      {
        title: 'Класическият плик (къщичката с кръст)',
        formula: String.raw`\text{степени: } (2, 3, 3, 4, 4) \implies 2 \text{ нечетни върха}`,
        text: String.raw`Фигурата може да се нарисува с един замах без вдигане на молива, ако започнеш от единия долен ъгъл (степен $3$) и завършиш в другия.`,
      },
      {
        title: 'Ойлеров не означава хамилтонов (и обратно)',
        formula: String.raw`K_4: \text{хамилтонов, но НЕ ойлеров}\quad (\deg = 3)`,
        text: String.raw`Пълният граф $K_4$ има директен хамилтонов цикъл $1-2-3-4-1$, но всичките му върхове са от нечетна степен $3$, затова няма ойлеров път.`,
      },
      {
        title: 'Съвместимост на хамилтоновия път с разклонения',
        formula: String.raw`\deg(v) = 1 \implies \text{няма хамилтонов цикъл}`,
        text: String.raw`Ако графът има „висящ“ връх от степен $1$, в него можеш да влезеш, но няма по кое друго ребро да излезеш, затова хамилтонов цикъл е невъзможен.`,
      },
      {
        title: 'Задача за търговския пътник (TSP)',
        formula: String.raw`\min_{\text{хамилтонов цикъл } H} \sum_{e \in H} w(e)`,
        text: String.raw`Намирането на най-евтиния хамилтонов цикъл в претеглен граф е централната оптимизационна задача в логистиката и маршрутизирането.`,
      },
    ],
    examples: [
      String.raw`**Кьонигсбергските мостове ($7$ моста, $4$ бряга)**: степените на четирите зони са **$3, 3, 3, 5$**. Броят на нечетните върхове е $4 > 2$, затова не съществува нито ойлеров цикъл, нито отворен ойлеров път. Ако построим само $1$ допълнителен мост между два нечетни бряга, нечетните върхове стават $2$ и отвореният ойлеров път веднага става възможен!`,
      String.raw`**Кубът $Q_3$ ($8$ върха, $12$ ребра)**: всеки връх на куба има степен $3$ (нечетна), затова кубът **няма** ойлеров път. Въпреки това той има **хамилтонов цикъл**, който обхожда всички $8$ върха по веднъж (това е известният код на Грей в електрониката!).`,
    ],
    exercises: [
      {
        question: String.raw`За кои естествени числа $n \ge 3$ пълният граф $K_n$ има ойлеров цикъл, и за кои има хамилтонов цикъл?`,
        solution: String.raw`В $K_n$ всеки връх има степен $n - 1$. За ойлеров цикъл $n - 1$ трябва да е четно, тоест **$n$ да е нечетно ($n = 3, 5, 7, \dots$)**. За хамилтонов цикъл всеки ред на върховете $1 \to 2 \to \dots \to n \to 1$ работи, затова $K_n$ е хамилтонов за **всяко $n \ge 3$**.`,
      },
      {
        question: String.raw`Свързан граф има $6$ върха със степени $2, 2, 3, 3, 4, 4$. Има ли ойлеров цикъл? Има ли ойлеров път?`,
        solution: String.raw`Графът има точно **$2$ върха с нечетна степен** ($3$ и $3$). Затова **няма** ойлеров цикъл, но **има** отворен ойлеров път, който задължително започва в единия връх от степен $3$ и завършва в другия.`,
      },
    ],
  },
  en: {
    title: 'Eulerian & Hamiltonian Paths',
    history: String.raw`Two questions in [[mathematics/discrete/graph-theory/graphs-and-handshaking-lemma|graph theory]] sound nearly identical yet live in different computational worlds. The first came from the citizens of Königsberg and was solved by **Leonhard Euler**: can you cross **every edge** exactly once without lifting your pen? The second was introduced in **$1859$** by Irish mathematician **William Rowan Hamilton** as a puzzle on a dodecahedron: can you visit **every vertex** exactly once and return home? Euler’s edge question has an instant check using vertex degrees, whereas Hamilton’s vertex question is a flagship **NP-complete** problem at the heart of the Traveling Salesman Problem.`,
    notation: [
      {
        symbol: String.raw`\deg(v) \equiv 0 \pmod{2}`,
        meaning: String.raw`**Even vertex degree**: every entrance into vertex $v$ pairs cleanly with an unused exit edge.`,
      },
      {
        symbol: String.raw`k_{\text{odd}} \in \{0, 2\}`,
        meaning: String.raw`**Odd-degree vertex count**: $0$ odd vertices give a closed Eulerian circuit, while $2$ odd vertices give an open Eulerian trail between them.`,
      },
      {
        symbol: String.raw`v_1 \to v_2 \to \dots \to v_n \to v_1`,
        meaning: String.raw`**Hamiltonian cycle**: closed tour visiting **every vertex** exactly once (unused edges are allowed).`,
      },
      {
        symbol: String.raw`\deg(v) \ge \frac{n}{2}`,
        meaning: String.raw`**Dirac’s condition** (1952): sufficient degree bound guaranteeing a Hamiltonian cycle in any simple graph with $n \ge 3$ vertices.`,
      },
    ],
    axiomsAndDefinitions: String.raw`Let $G = (V, E)$ be a connected graph. Keep a crisp boundary between covering **all edges** (Euler) and covering **all vertices** (Hamilton):`,
    axiomsList: [
      String.raw`**Eulerian trail and circuit**: a walk traversing **every edge** exactly once (vertices may repeat). If it starts and ends at the same vertex, it is an Eulerian circuit.`,
      String.raw`**Hamiltonian path and cycle**: a path visiting **every vertex** exactly once (not all edges need to be used).`,
      String.raw`**Why Königsberg has no walk**: the seven bridges form $4$ vertices of degrees $3, 3, 3, 5$ (all $4$ odd), exceeding the maximum of $2$ odd vertices allowed for an Eulerian trail.`,
      String.raw`**Complexity divide**: testing for an Eulerian circuit takes linear time $O(|V| + |E|)$, whereas no fast general criterion is known for Hamiltonian cycles.`,
    ],
    theorem: String.raw`**Euler-Hierholzer Theorem (and Dirac’s Criterion)**: a connected graph has an **Eulerian circuit** if and only if **every vertex has even degree**, and an **open Eulerian trail** if and only if exactly **two vertices have odd degree**. For Hamiltonian cycles, **Dirac’s sufficient condition** guarantees one whenever **$\deg(v) \ge n / 2$** for every vertex ($n \ge 3$).`,
    proof: [
      {
        step: String.raw`**Step 1 (Necessity of even degrees for an Eulerian circuit)**: suppose a closed Eulerian circuit $C$ crosses every edge once.`,
        formula: String.raw`\text{each visit to } v \text{ uses } 2 \text{ incident edges} \implies \deg(v) = 2 \cdot m_v`,
        reason: String.raw`Every time $C$ passes through $v$, it consumes one incoming edge and one outgoing edge (the start vertex pairs its first exit with its final return).`,
      },
      {
        step: String.raw`**Step 2 (Sufficiency via Hierholzer’s algorithm)**: when every degree is even, start at any vertex $v_0$ and follow unused edges.`,
        formula: String.raw`\deg_{\text{rem}}(u) \text{ even} \implies \text{cannot get stuck at } u \ne v_0`,
        reason: String.raw`Entering any $u \ne v_0$ leaves an odd number (at least $1$) of unused edges, so the walk can only halt by closing a loop $C_1$ back at $v_0$.`,
      },
      {
        step: String.raw`**Step 3 (Splice remaining loops)**: if unused edges remain, connectivity ensures some vertex $w \in C_1$ touches unused edges.`,
        formula: String.raw`C_{\text{new}} = C_1 \text{ spliced with loop } C_2 \text{ at } w`,
        reason: String.raw`Trace a second closed walk $C_2$ from $w$ and insert it into $C_1$. Repeating exhausts every edge in one unified Eulerian circuit.`,
      },
      {
        step: String.raw`**Step 4 (Idea behind Dirac’s Hamiltonian criterion)**: in a longest simple path $v_1, \dots, v_k$ with $\deg(v) \ge n / 2$, the neighbors of $v_1$ and $v_k$ are too numerous to stay disjoint.`,
        formula: String.raw`\exists\, i : (v_1, v_{i+1}) \in E \text{ and } (v_k, v_i) \in E \implies \text{closed cycle of length } k`,
        reason: String.raw`By the [[mathematics/combinatorics/counting-methods/counting-and-pigeonhole-principles|Pigeonhole Principle]], the neighbor sets collide to close a cycle, and connectivity extends it until all $n$ vertices are included.`,
      },
    ],
    keyProperties: [
      {
        title: 'The classic envelope drawing puzzle',
        formula: String.raw`\text{degrees: } (2, 3, 3, 4, 4) \implies 2 \text{ odd vertices}`,
        text: String.raw`You can draw the house-with-cross in one unbroken stroke by starting at one degree-$3$ bottom corner and finishing at the other.`,
      },
      {
        title: 'Eulerian and Hamiltonian are independent',
        formula: String.raw`K_4: \text{Hamiltonian, NOT Eulerian}\quad (\deg = 3)`,
        text: String.raw`The complete graph $K_4$ has a Hamiltonian cycle $1-2-3-4-1$, yet all four vertices have odd degree $3$, ruling out any Eulerian trail.`,
      },
      {
        title: 'Degree-$1$ leaf blocks Hamiltonian cycles',
        formula: String.raw`\deg(v) = 1 \implies \text{no Hamiltonian cycle}`,
        text: String.raw`Entering a vertex with only one incident edge leaves no second edge to exit without reusing it.`,
      },
      {
        title: 'Traveling Salesman Problem (TSP)',
        formula: String.raw`\min_{\text{Hamiltonian cycle } H} \sum_{e \in H} w(e)`,
        text: String.raw`Finding the lowest-cost Hamiltonian cycle in a weighted network is the cornerstone optimization problem of logistics and routing.`,
      },
    ],
    examples: [
      String.raw`**Seven Bridges of Königsberg ($7$ edges, $4$ land masses)**: vertex degrees are **$3, 3, 3, 5$**. With $4 > 2$ odd vertices, neither an Eulerian circuit nor trail exists. Adding just $1$ bridge between two odd banks drops the odd count to $2$, instantly enabling an Eulerian trail!`,
      String.raw`**The 3D cube graph $Q_3$ ($8$ vertices, $12$ edges)**: every vertex has odd degree $3$, so $Q_3$ has **no** Eulerian trail. Yet it admits a **Hamiltonian cycle** visiting all $8$ corners once (forming the Gray code used in digital hardware!).`,
    ],
    exercises: [
      {
        question: String.raw`For which integers $n \ge 3$ does the complete graph $K_n$ have an Eulerian circuit, and for which does it have a Hamiltonian cycle?`,
        solution: String.raw`Every vertex in $K_n$ has degree $n - 1$. An Eulerian circuit requires $n - 1$ even, meaning **$n$ odd ($3, 5, 7, \dots$)**. A Hamiltonian cycle $1 \to 2 \to \dots \to n \to 1$ exists for **every $n \ge 3$**.`,
      },
      {
        question: String.raw`A connected graph has $6$ vertices of degrees $2, 2, 3, 3, 4, 4$. Does it have an Eulerian circuit? Does it have an Eulerian trail?`,
        solution: String.raw`There are exactly **$2$ odd-degree vertices** ($3$ and $3$). Hence it has **no** Eulerian circuit, but it **does** have an open Eulerian trail starting at one degree-$3$ vertex and ending at the other.`,
      },
    ],
  },
  interactive: {
    type: 'euler-hamilton-lab',
    title: {
      bg: 'Лаборатория: Ойлерови срещу Хамилтонови графи',
      en: 'Eulerian vs Hamiltonian Graphs Lab',
    },
    intro: {
      bg: String.raw`Избери класически граф (Кьонигсберг, Пликът, Пълният $K_4$, Октаедър или Колело $W_5$), за да провериш автоматично четността на степените, критерия на Ойлер и наличието на хамилтонов цикъл.`,
      en: String.raw`Pick a classic graph (Königsberg, Envelope, Complete $K_4$, Octahedron, or Wheel $W_5$) to inspect vertex degrees, Euler’s parity test, and Hamiltonian cycle existence.`,
    },
  },
};
