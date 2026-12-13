// Lesson: Graphs, Degrees, and the Handshaking Lemma (BG + EN, sequential natural language)
export default {
  meta: {
    id: 'graphs-and-handshaking-lemma',
    order: 1,
    year: 1736,
    yearLabel: { bg: '1736 г.', en: '1736' },
    figure: { bg: 'Леонард Ойлер', en: 'Leonhard Euler' },
    timelineNote: {
      bg: 'Леонард Ойлер решава задачата за седемте моста на Кьонигсберг, поставяйки началото на теорията на графите и броенето по степени на върховете.',
      en: 'Leonhard Euler solves the Seven Bridges of Königsberg problem, founding graph theory and vertex-degree analysis.',
    },
    historyImage: {
      wikiTitle: 'Leonhard_Euler',
      caption: {
        bg: 'Леонард Ойлер (1707 - 1783), поставил началото на теорията на графите със задачата за мостовете на Кьонигсберг',
        en: 'Leonhard Euler (1707 - 1783), who launched graph theory with the Seven Bridges of Königsberg problem',
      },
    },
    prerequisites: [
      'mathematics/combinatorics/counting-methods/counting-and-pigeonhole-principles',
      'mathematics/discrete/logic-and-sets/sets-relations-and-functions',
    ],
    next: ['mathematics/discrete/graph-theory/trees-and-spanning-trees'],
  },
  bg: {
    title: 'Графи, степени на върхове и лема за ръкостисканията',
    history: String.raw`През **$1736$ г.** жителите на град Кьонигсберг се питали дали може да се направи разходка през града, която минава през всеки от неговите **$7$ моста** точно по веднъж. **Леонард Ойлер** осъзнава, че формата на островите и дължината на улиците нямат никакво значение: важна е само мрежата от връзки. Той заменя всяка от **$4$**-те суши с точка (**връх**), а всеки мост с линия (**ребро**), създавайки първия **граф** в историята на математиката. От това просто наблюдение израства цялата **теория на графите**, която днес описва пътни маршрути, интернет мрежи, социални връзки и електрически схеми.`,
    notation: [
      {
        symbol: String.raw`G = (V, E)`,
        meaning: String.raw`**Неориентиран граф**: двойка от крайно непразно [[mathematics/discrete/logic-and-sets/sets-relations-and-functions|множество]] от **върхове** $V$ (точки) и множество от **ребра** $E$ (неподредени двойки върхове, свързани с линия).`,
      },
      {
        symbol: String.raw`|V|,\ |E|`,
        meaning: String.raw`**Брой върхове** и **брой ребра** в графа $G$. Често ги записваме накратко като $n = |V|$ и $m = |E|$.`,
      },
      {
        symbol: String.raw`\{u, v\} \in E`,
        meaning: String.raw`**Ребро между $u$ и $v$**: означава, че върховете $u$ и $v$ са **съседни** (директно свързани). В **прост граф** няма примки от връх към самия него, нито повече от едно ребро между една и съща двойка върхове.`,
      },
      {
        symbol: String.raw`\deg(v)`,
        meaning: String.raw`**Степен на връх $v$**: броят на ребрата, които излизат от върха $v$ (при прост граф това е точно броят на неговите съседи).`,
      },
      {
        symbol: String.raw`\sum_{v \in V} \deg(v)`,
        meaning: String.raw`**Сбор на степените**: сумата от степените на всички върхове в графа, пресметната по всички елементи $v$ от множеството $V$.`,
      },
      {
        symbol: String.raw`K_n`,
        meaning: String.raw`**Пълен граф с $n$ върха**: прост граф, в който всеки връх е свързан с всички останали $n - 1$ върха, така че всеки връх има степен **$n - 1$**.`,
      },
    ],
    axiomsAndDefinitions: String.raw`За да изучаваме мрежи математически, отделяме само две неща: кои обекти съществуват (**върховете**) и кои двойки обекти са свързани (**ребрата**). От тази структура веднага дефинираме основните понятия за разходки и свързаност:`,
    axiomsList: [
      String.raw`**Път и дължина на път**: последователност от върхове $v_0, v_1, \dots, v_k$, в която всяка съседна двойка $\{v_i, v_{i+1}\}$ е ребро от $E$. Броят на използваните ребра $k$ се нарича **дължина** на пътя.`,
      String.raw`**Цикъл**: затворен път с дължина поне **$3$**, който започва и завършва в един и същи връх $v_0 = v_k$, без да повтаря междинни върхове.`,
      String.raw`**Свързан граф**: граф, в който между **всеки два** върха съществува поне един път. Ако графът се разпада на отделни несвързани части, всяка такава част се нарича **компонента на свързаност**.`,
      String.raw`**Двойно броене на краищата на ребра**: всяко ребро $\{u, v\}$ има точно **$2$** края, единият при $u$, а другият при $v$, което свързва степените на върховете с общия брой ребра по метода на [[mathematics/combinatorics/counting-methods/counting-and-pigeonhole-principles|комбинаторното броене]].`,
    ],
    theorem: String.raw`**Лема за ръкостисканията**: във всеки краен прост граф $G = (V, E)$ сборът от степените на всички върхове е равен на удвоения брой ребра, **$\sum_{v \in V} \deg(v) = 2|E|$**. Като пряко следствие броят на върховете с **нечетна** степен винаги е **четно число**.`,
    proof: [
      {
        step: String.raw`Преброяваме общия брой **инцидентности**, тоест всички двойки $(v, e)$, при които върхът $v$ е единият край на реброто $e$. Ще намерим този брой по **два различни начина**.`,
        formula: String.raw`I = \{(v, e) \in V \times E : v \text{ е край на } e\}`,
        reason: String.raw`Когато преброим едно и също крайно множество по два начина, получените две суми задължително са равни.`,
      },
      {
        step: String.raw`**Първи начин (по върхове)**: фиксираме връх $v \in V$. По определение броят на ребрата, които имат край в $v$, е точно неговата степен $\deg(v)$. Като съберем по всички върхове, получаваме общия брой инцидентности.`,
        formula: String.raw`|I| = \sum_{v \in V} \deg(v)`,
        reason: String.raw`Всеки връх допринася точно $\deg(v)$ двойки към множеството $I$ и двойките за различните върхове не се припокриват.`,
      },
      {
        step: String.raw`**Втори начин (по ребра)**: фиксираме ребро $e = \{u, w\} \in E$. В прост граф $u$ и $w$ са два различни върха, затова всяко ребро има точно **$2$** края. Като съберем по всички $|E|$ ребра, получаваме $2|E|$.`,
        formula: String.raw`|I| = \sum_{e \in E} 2 = 2|E| \implies \sum_{v \in V} \deg(v) = 2|E|`,
        reason: String.raw`Приравняването на двата израза за $|I|$ доказва равенството на лемата за ръкостисканията.`,
      },
      {
        step: String.raw`За следствието разделяме върховете на две групи: $V_{\text{чет}}$ (с четна степен) и $V_{\text{неч}}$ (с нечетна степен). Пренасяме сумата на четните степени отдясно.`,
        formula: String.raw`\sum_{v \in V_{\text{неч}}} \deg(v) = 2|E| - \sum_{v \in V_{\text{чет}}} \deg(v)`,
        reason: String.raw`Дясната страна е разлика на две **четни числа**, затова е четно число. Сума от нечетни числа е четна единствено когато броят на събираемите $|V_{\text{неч}}|$ е **четно число**.`,
      },
    ],
    keyProperties: [
      {
        title: 'Брой ребра на пълния граф',
        formula: String.raw`|E(K_n)| = \frac{n(n - 1)}{2}`,
        text: String.raw`В пълния граф $K_n$ всеки от **$n$**-те върха има степен **$n - 1$**. По лемата $2|E| = n(n - 1)$, откъдето $|E| = \frac{n(n - 1)}{2}$, точно колкото са [[mathematics/combinatorics/counting-methods/permutations-and-combinations|комбинациите]] $\binom{n}{2}$.`,
      },
      {
        title: 'Невъзможни редици от степени',
        formula: String.raw`\sum_{i=1}^{n} d_i \equiv 0 \pmod{2}`,
        text: String.raw`Не съществува граф с **$5$** върха, всеки от които има степен **$3$**, защото сборът на степените би бил $5 \cdot 3 = 15$, което е **нечетно** число.`,
      },
      {
        title: 'Ойлеров път и мостовете на Кьонигсберг',
        formula: String.raw`|V_{\text{неч}}| \in \{0,\ 2\}`,
        text: String.raw`Един свързан граф може да се обходи по всички ребра точно по веднъж само ако има **$0$** или **$2$** върха с нечетна степен. При мостовете на Кьонигсберг и четирите суши имат нечетни степени (**$3, 3, 3, 5$**), затова такъв маршрут **не съществува**.`,
      },
      {
        title: 'Средна степен на граф',
        formula: String.raw`\bar{d} = \frac{1}{|V|} \sum_{v \in V} \deg(v) = \frac{2|E|}{|V|}`,
        text: String.raw`Средният брой връзки на един връх е винаги равен на удвоеното отношение между броя на ребрата и броя на върховете.`,
      },
    ],
    examples: [
      String.raw`На среща присъстват **$6$** души и някои от тях си стискат ръцете (по веднъж на двойка). Ако общо са направени **$9$** ръкостискания, то сборът от броя ръкостискания на всички шестима души е точно **$2 \cdot 9 = 18$**, независимо кой с кого се е ръкувал.`,
      String.raw`В граф с **$5$** върха и степени **$4, 3, 3, 2, 2$** сборът на степените е $4 + 3 + 3 + 2 + 2 = 14$. По лемата за ръкостисканията графът има точно $|E| = \frac{14}{2} =$ **$7$ ребра**, а върховете с нечетна степен са точно **$2$** (четно число).`,
    ],
    exercises: [
      {
        question: String.raw`Граф има **$8$** върха, като всеки връх е свързан с точно **$3$** други върха. Колко ребра има този граф?`,
        solution: String.raw`Сборът на степените на всички върхове е $8 \cdot 3 =$ **$24$**. По лемата за ръкостисканията $2|E| = 24$, следователно графът има $|E| = \frac{24}{2} =$ **$12$ ребра** (например ръбовете на куб).`,
      },
      {
        question: String.raw`Може ли в група от **$7$** приятели всеки да има точно **$3$** приятели в групата? Обоснови отговора.`,
        solution: String.raw`**Не може.** Ако моделираме приятелствата като прост граф със **$7$** върха от степен **$3$**, сборът от степените би бил $7 \cdot 3 = 21$, което е **нечетно число**. По лемата за ръкостисканията сборът винаги е четен ($2|E|$), затова такава конфигурация е невъзможна.`,
      },
    ],
  },
  en: {
    title: 'Graphs, Vertex Degrees, and the Handshaking Lemma',
    history: String.raw`In **$1736$**, residents of Königsberg wondered whether one could walk through the city crossing each of its **$7$ bridges** exactly once. **Leonhard Euler** realized that island shapes and street lengths were irrelevant: only the pattern of connections mattered. He replaced each of the **$4$** land masses with a point (**vertex**) and each bridge with a line (**edge**), creating the first **graph** in mathematics. From that single abstraction grew **graph theory**, which today models road networks, internet routing, social connections, and circuit layouts.`,
    notation: [
      {
        symbol: String.raw`G = (V, E)`,
        meaning: String.raw`**Undirected graph**: a pair consisting of a finite nonempty [[mathematics/discrete/logic-and-sets/sets-relations-and-functions|set]] of **vertices** $V$ (points) and a set of **edges** $E$ (unordered pairs of connected vertices).`,
      },
      {
        symbol: String.raw`|V|,\ |E|`,
        meaning: String.raw`**Number of vertices** and **number of edges** in $G$, often abbreviated as $n = |V|$ and $m = |E|$.`,
      },
      {
        symbol: String.raw`\{u, v\} \in E`,
        meaning: String.raw`**Edge between $u$ and $v$**: indicates that vertices $u$ and $v$ are **adjacent** (directly connected). A **simple graph** has no self-loops and at most one edge between any pair of vertices.`,
      },
      {
        symbol: String.raw`\deg(v)`,
        meaning: String.raw`**Degree of vertex $v$**: the number of edges incident to $v$ (in a simple graph, this equals the number of neighbors of $v$).`,
      },
      {
        symbol: String.raw`\sum_{v \in V} \deg(v)`,
        meaning: String.raw`**Degree sum**: the sum of the degrees of all vertices $v$ in the set $V$.`,
      },
      {
        symbol: String.raw`K_n`,
        meaning: String.raw`**Complete graph on $n$ vertices**: a simple graph where every vertex is connected to all other $n - 1$ vertices, so every vertex has degree **$n - 1$**.`,
      },
    ],
    axiomsAndDefinitions: String.raw`To study networks mathematically, we retain only two ingredients: which objects exist (**vertices**) and which pairs are linked (**edges**). From this structure we immediately define paths, cycles, and connectivity:`,
    axiomsList: [
      String.raw`**Path and path length**: a sequence of vertices $v_0, v_1, \dots, v_k$ such that each consecutive pair $\{v_i, v_{i+1}\}$ is an edge in $E$. The number of edges $k$ is the **length** of the path.`,
      String.raw`**Cycle**: a closed path of length at least **$3$** that starts and ends at the same vertex $v_0 = v_k$ without repeating intermediate vertices.`,
      String.raw`**Connected graph**: a graph in which there is at least one path between **every pair** of vertices. If a graph breaks into disconnected pieces, each maximal connected piece is called a **connected component**.`,
      String.raw`**Double counting edge endpoints**: each edge $\{u, v\}$ has exactly **$2$** endpoints, one at $u$ and one at $v$, linking vertex degrees to the total edge count via [[mathematics/combinatorics/counting-methods/counting-and-pigeonhole-principles|combinatorial counting]].`,
    ],
    theorem: String.raw`**Handshaking Lemma**: in every finite simple graph $G = (V, E)$, the sum of all vertex degrees equals twice the number of edges, **$\sum_{v \in V} \deg(v) = 2|E|$**. Consequently, the number of vertices of **odd** degree is always **even**.`,
    proof: [
      {
        step: String.raw`We count all **incidences**, meaning pairs $(v, e)$ where vertex $v$ is an endpoint of edge $e$. We compute this count in **two different ways**.`,
        formula: String.raw`I = \{(v, e) \in V \times E : v \text{ is an endpoint of } e\}`,
        reason: String.raw`Counting the exact same finite set in two ways must yield two equal sums.`,
      },
      {
        step: String.raw`**First count (by vertices)**: fix a vertex $v \in V$. By definition, the number of edges touching $v$ is its degree $\deg(v)$. Summing over all vertices yields the total number of incidences.`,
        formula: String.raw`|I| = \sum_{v \in V} \deg(v)`,
        reason: String.raw`Each vertex contributes exactly $\deg(v)$ pairs to $I$, and pairs belonging to distinct vertices do not overlap.`,
      },
      {
        step: String.raw`**Second count (by edges)**: fix an edge $e = \{u, w\} \in E$. In a simple graph, $u$ and $w$ are two distinct vertices, so every edge contributes exactly **$2$** endpoints. Summing over all $|E|$ edges gives $2|E|$.`,
        formula: String.raw`|I| = \sum_{e \in E} 2 = 2|E| \implies \sum_{v \in V} \deg(v) = 2|E|`,
        reason: String.raw`Equating the two counts of $|I|$ proves the Handshaking Lemma.`,
      },
      {
        step: String.raw`For the corollary, split the vertices into $V_{\text{even}}$ (even degree) and $V_{\text{odd}}$ (odd degree), and move the even-degree sum to the right side.`,
        formula: String.raw`\sum_{v \in V_{\text{odd}}} \deg(v) = 2|E| - \sum_{v \in V_{\text{even}}} \deg(v)`,
        reason: String.raw`The right side is a difference of two **even numbers**, hence even. A sum of odd integers is even only when the count of odd terms $|V_{\text{odd}}|$ is **even**.`,
      },
    ],
    keyProperties: [
      {
        title: 'Edge count of a complete graph',
        formula: String.raw`|E(K_n)| = \frac{n(n - 1)}{2}`,
        text: String.raw`In $K_n$, each of the **$n$** vertices has degree **$n - 1$**. By the lemma, $2|E| = n(n - 1)$, giving $|E| = \frac{n(n - 1)}{2}$, matching the [[mathematics/combinatorics/counting-methods/permutations-and-combinations|combination]] $\binom{n}{2}$.`,
      },
      {
        title: 'Impossible degree sequences',
        formula: String.raw`\sum_{i=1}^{n} d_i \equiv 0 \pmod{2}`,
        text: String.raw`No graph can have **$5$** vertices each of degree **$3$**, because the degree sum would be $5 \cdot 3 = 15$, an **odd** integer.`,
      },
      {
        title: 'Eulerian trails and the Königsberg bridges',
        formula: String.raw`|V_{\text{odd}}| \in \{0,\ 2\}`,
        text: String.raw`A connected graph admits a walk crossing every edge exactly once only if **$0$** or **$2$** vertices have odd degree. In Königsberg, all four land masses had odd degrees (**$3, 3, 3, 5$**), so no such walk **exists**.`,
      },
      {
        title: 'Average degree of a graph',
        formula: String.raw`\bar{d} = \frac{1}{|V|} \sum_{v \in V} \deg(v) = \frac{2|E|}{|V|}`,
        text: String.raw`The average number of connections per vertex always equals twice the ratio of edges to vertices.`,
      },
    ],
    examples: [
      String.raw`At a meeting of **$6$** people, some pairs shake hands (at most once per pair). If **$9$** handshakes happen in total, the sum of all six individuals’ handshake counts is guaranteed to be **$2 \cdot 9 = 18$**, no matter who shook hands with whom.`,
      String.raw`In a graph with **$5$** vertices having degrees **$4, 3, 3, 2, 2$**, the degree sum is $4 + 3 + 3 + 2 + 2 = 14$. By the Handshaking Lemma, the graph has $|E| = \frac{14}{2} =$ **$7$ edges**, and exactly **$2$** odd-degree vertices (an even count).`,
    ],
    exercises: [
      {
        question: String.raw`A graph has **$8$** vertices, and every vertex is connected to exactly **$3$** other vertices. How many edges does it have?`,
        solution: String.raw`The sum of all vertex degrees is $8 \cdot 3 =$ **$24$**. By the Handshaking Lemma, $2|E| = 24$, so the graph has $|E| = \frac{24}{2} =$ **$12$ edges** (for example, the edges of a cube).`,
      },
      {
        question: String.raw`Can a group of **$7$** friends each have exactly **$3$** friends within the group? Justify your answer.`,
        solution: String.raw`**No.** Modeling friendships as a simple graph with **$7$** vertices of degree **$3$** would give a degree sum of $7 \cdot 3 = 21$, which is **odd**. Since the Handshaking Lemma forces the degree sum to be even ($2|E|$), such a configuration is impossible.`,
      },
    ],
  },
  interactive: {
    type: 'graph-degree-lab',
    title: {
      bg: 'Степени на върхове и лема за ръкостисканията',
      en: 'Vertex Degrees & Handshaking Lemma Explorer',
    },
    intro: {
      bg: String.raw`Щракай върху двойките ребра или избирай готов граф, за да добавяш и махаш връзки. Наблюдавай как сборът $\sum \deg(v)$ винаги остава равен на $2|E|$, а броят на нечетните върхове е винаги четен.`,
      en: String.raw`Click edges or load a preset graph to toggle connections. Watch how $\sum \deg(v)$ always equals $2|E|$ and the count of odd-degree vertices always stays even.`,
    },
  },
};
