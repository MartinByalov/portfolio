// Lesson: Graph Coloring, Chromatic Number, and the Five Color Theorem (BG + EN, sequential natural language)
export default {
  meta: {
    id: 'graph-coloring-and-chromatic-number',
    order: 4,
    year: 1890,
    yearLabel: { bg: '1890 г.', en: '1890' },
    figure: { bg: 'Пърси Хиууд', en: 'Percy Heawood' },
    timelineNote: {
      bg: 'Пърси Хиууд доказва строго Теоремата за петте цвята за всеки планарен граф, разкривайки дълбоката връзка между планарността и хроматичното число.',
      en: 'Percy Heawood proves the Five Color Theorem for every planar graph, revealing the deep link between planarity and the chromatic number.',
    },
    historyImage: {
      wikiTitle: 'Percy_John_Heawood',
      caption: {
        bg: 'Пърси Джон Хиууд (1861 - 1955), доказал през 1890 г. Теоремата за петте цвята на всяка географска карта',
        en: 'Percy John Heawood (1861 - 1955), who proved the Five Color Theorem for every planar map in 1890',
      },
    },
    prerequisites: [
      'mathematics/discrete/graph-theory/planar-graphs-and-euler-formula',
      'mathematics/discrete/logic-and-sets/mathematical-induction',
    ],
    next: ['mathematics/discrete/graph-theory/bipartite-graphs-and-matchings'],
  },
  bg: {
    title: 'Оцветяване на графи и хроматично число',
    history: String.raw`Колко цвята са достатъчни, за да оцветим всяка географска карта така, че никои две съседни държави да нямат еднакъв цвят? През **$1852$ г.** младият математик **Франсис Гътри** забелязва, че за картата на Англия му стигат **$4$ цвята**, и пита дали това важи за всяка карта. Превръщайки всяка държава във връх и всяка обща граница в ребро, задачата се свежда до **оцветяване на [[mathematics/discrete/graph-theory/planar-graphs-and-euler-formula|планарен граф]]**. През **$1890$ г.** **Пърси Хиууд** открива пропуск в по-ранен опит за доказателство и доказва строго **Теоремата за петте цвята**, а чак през **$1976$ г.** теоремата за четирите цвята е доказана с помощта на компютър. Днес оцветяването на графи решава съставянето на учебни разписания, разпределянето на радиочестоти и регистри в компютърните компилатори.`,
    notation: [
      {
        symbol: String.raw`c : V \to \{1, 2, \dots, k\}`,
        meaning: String.raw`**Правилно $k$-оцветяване** на граф $G = (V, E)$: правило, което присвоява на всеки връх цвят от $\{1, \dots, k\}$ така, че за всяко ребро $\{u, v\} \in E$ да е изпълнено **$c(u) \ne c(v)$**.`,
      },
      {
        symbol: String.raw`\chi(G)`,
        meaning: String.raw`**Хроматично число** на графа $G$: най-малкият брой цветове $k$, с които графът допуска правилно $k$-оцветяване.`,
      },
      {
        symbol: String.raw`\Delta(G)`,
        meaning: String.raw`**Максимална степен** на графа $G$: най-голямата [[mathematics/discrete/graph-theory/graphs-and-handshaking-lemma|степен]] $\deg(v)$ сред всички върхове $v \in V$.`,
      },
      {
        symbol: String.raw`\omega(G)`,
        meaning: String.raw`**Кликово число**: размерът на най-големия пълен подграф $K_r$ вътре в $G$. Понеже всичките му $r$ върха са взаимно свързани, винаги важи **$\chi(G) \ge \omega(G)$**.`,
      },
      {
        symbol: String.raw`\chi(G) \le \Delta(G) + 1`,
        meaning: String.raw`**Алчна горна граница**: броят необходими цветове никога не надминава максималната степен плюс **$1$**.`,
      },
    ],
    axiomsAndDefinitions: String.raw`При оцветяването на граф цветовете представят несъвместими ресурси: например два изпита с общ студент са свързани с ребро и не могат да се провеждат в един и същи час (цвят). Основните свойства са:`,
    axiomsList: [
      String.raw`**Пълен граф $K_n$**: всеки връх е свързан с всички останали, затова всички $n$ върха трябва да имат различни цветове, тоест **$\chi(K_n) = n$**.`,
      String.raw`**Дървета и четни цикли**: всяко [[mathematics/discrete/graph-theory/trees-and-spanning-trees|дърво]] с поне едно ребро и всеки цикъл с четна дължина $C_{2m}$ се оцветяват само с **$2$** цвята, докато всеки нечетен цикъл $C_{2m+1}$ изисква точно **$3$** цвята.`,
      String.raw`**Алчен алгоритъм за оцветяване**: подреждаме върховете в някакъв ред $v_1, v_2, \dots, v_n$ и даваме на всеки връх $v_i$ **най-малкия цвят**, който все още не е използван от неговите вече оцветени съседи.`,
      String.raw`**Връх с малка степен в планарен граф**: от формулата на Ойлер ($E \le 3V - 6$) и лемата за ръкостисканията следва, че средната степен на всеки прост планарен граф е строго по-малка от **$6$**, затова всеки планарен граф има поне един връх със степен **най-много $5$**.`,
    ],
    theorem: String.raw`**Теорема за алчното оцветяване**: за всеки краен прост граф $G$ с максимална степен $\Delta(G)$ хроматичното число удовлетворява неравенството **$\chi(G) \le \Delta(G) + 1$**. Освен това всеки прост **планарен граф** допуска правилно оцветяване с най-много **$6$ цвята** (а по теоремата на Хиууд и с **$5$ цвята**).`,
    proof: [
      {
        step: String.raw`Доказваме първата част **$\chi(G) \le \Delta(G) + 1$** с конструктивния алчен алгоритъм. Подреждаме върховете на $G$ в произволен ред $v_1, v_2, \dots, v_n$ и приготвяме палитра от **$\Delta(G) + 1$** цвята.`,
        formula: String.raw`\text{Палитра } C = \{1,\ 2,\ \dots,\ \Delta(G) + 1\}`,
        reason: String.raw`Ще покажем, че на всяка стъпка $i$ от $1$ до $n$ можем да изберем валиден цвят за $v_i$ от палитрата $C$, без да нарушаваме правилото на съседните върхове.`,
      },
      {
        step: String.raw`Разглеждаме момента, в който трябва да оцветим върха $v_i$. Преброяваме колко от неговите съседи вече са получили цвят.`,
        formula: String.raw`|\{u \in N(v_i) : u \text{ е оцветен}\}| \le \deg(v_i) \le \Delta(G)`,
        reason: String.raw`Понеже общият брой съседи на $v_i$ е $\deg(v_i) \le \Delta(G)$, вече оцветените му съседи използват **най-много $\Delta(G)$** цвята.`,
      },
      {
        step: String.raw`Сравняваме броя забранени цветове (най-много $\Delta(G)$) с общия брой цветове в палитрата ($\Delta(G) + 1$).`,
        formula: String.raw`|C| - \Delta(G) = (\Delta(G) + 1) - \Delta(G) = 1 \ge 1`,
        reason: String.raw`В палитрата винаги остава **поне един свободен цвят**, различен от цветовете на всички съседи на $v_i$. Така оцветяваме целия граф и доказваме $\chi(G) \le \Delta(G) + 1$.`,
      },
      {
        step: String.raw`За планарните графи прилагаме [[mathematics/discrete/logic-and-sets/mathematical-induction|индукция]] по броя на върховете $V$: избираме връх $v$ със степен **$\deg(v) \le 5$** (съществува, защото $2E \le 6V - 12 < 6V$). Оцветяваме по-малкия планарен граф $G - v$ с $6$ цвята и връщаме $v$.`,
        formula: String.raw`\deg(v) \le 5 \implies 6 - \deg(v) \ge 1 \text{ свободен цвят за } v`,
        reason: String.raw`Тъй като $v$ има най-много **$5$** съседа, от **$6$**-те цвята винаги остава поне един свободен цвят за $v$. (С размяна на цветовете по двуцветна верига на Кемпе Хиууд намалява нужните цветове от $6$ на **$5$**.)`,
      },
    ],
    keyProperties: [
      {
        title: 'Долна и горна граница за хроматичното число',
        formula: String.raw`\omega(G) \le \chi(G) \le \Delta(G) + 1`,
        text: String.raw`Най-голямата клика $\omega(G)$ показва минималния брой задължително различни цветове, а $\Delta(G) + 1$ гарантира, че алчният алгоритъм винаги успява.`,
      },
      {
        title: 'Теорема на Брукс (подобрена граница)',
        formula: String.raw`\chi(G) \le \Delta(G) \quad (G \ne K_n,\ G \ne C_{2m+1})`,
        text: String.raw`За всеки свързан граф, който не е пълен граф и не е нечетен цикъл, са достатъчни дори **$\Delta(G)$** цвята.`,
      },
      {
        title: 'Хроматично число на циклите',
        formula: String.raw`\chi(C_n) = \begin{cases} 2 & \text{ако } n \text{ е четно} \\ 3 & \text{ако } n \text{ е нечетно} \end{cases}`,
        text: String.raw`При четен цикъл редуваме два цвята ($1, 2, 1, 2, \dots$) и краищата съвпадат правилно. При нечетен цикъл последният връх граничи и с цвят $1$, и с цвят $2$, затова налага трети цвят.`,
      },
      {
        title: 'Практическо приложение при разписания',
        formula: String.raw`\text{Минимален брой часови слотове} = \chi(G_{\text{конфликти}})`,
        text: String.raw`Ако върховете са задачи, а ребрата са конфликти между тях, хроматичното число е точно минималният брой паралелни времеви слотове.`,
      },
    ],
    examples: [
      String.raw`Графът „колело“ $W_5$ се състои от цикъл с **$5$** външни върха (нечетен цикъл, изискващ **$3$** цвята) и **$1$** централен връх, свързан с всички пет външни върха. Централният връх не може да използва нито един от трите цвята на цикъла, затова **$\chi(W_5) = 4$**.`,
      String.raw`Университет планира **$4$** изпита ($A, B, C, D$), като двойките с общи студенти са $AB, BC, CD, DA, AC$. Подграфът $A-B-C$ е триъгълник ($K_3$), затова $\chi \ge 3$. Оцветяването $c(A)=1,\ c(B)=2,\ c(C)=3,\ c(D)=2$ няма конфликти, следователно са достатъчни точно **$3$** изпитни сесии.`,
    ],
    exercises: [
      {
        question: String.raw`Намери хроматичното число $\chi(G)$ на цикъл с **$7$** върха ($C_7$) и на цикъл с **$8$** върха ($C_8$).`,
        solution: String.raw`Цикълът $C_7$ има **нечетен** брой върхове, затова при редуване на два цвята първият и седмият връх ще получат един и същи цвят. Нужен е трети цвят, следователно **$\chi(C_7) = 3$**. Цикълът $C_8$ е **четен**, затова **$\chi(C_8) = 2$**.`,
      },
      {
        question: String.raw`Свързан граф $G$ има максимална степен $\Delta(G) = 4$ и съдържа пълен подграф $K_4$. В какви граници може да бъде $\chi(G)$?`,
        solution: String.raw`От кликата $K_4$ следва долната граница $\chi(G) \ge 4$. От теоремата за алчното оцветяване следва горната граница $\chi(G) \le \Delta(G) + 1 = 5$. Следователно **$\chi(G) \in \{4, 5\}$** (а ако $G$ не е $K_5$, по теоремата на Брукс дори $\chi(G) = 4$).`,
      },
    ],
  },
  en: {
    title: 'Graph Coloring and the Chromatic Number',
    history: String.raw`How many colors are enough to color any map so that no two bordering countries share a color? In **$1852$**, young mathematician **Francis Guthrie** noticed that **$4$ colors** sufficed for a map of England and asked whether four always work. Turning each region into a vertex and each shared border into an edge transforms the puzzle into coloring a [[mathematics/discrete/graph-theory/planar-graphs-and-euler-formula|planar graph]]. In **$1890$**, **Percy Heawood** exposed a flaw in an earlier proof attempt and gave the first rigorous proof of the **Five Color Theorem**, while the Four Color Theorem waited until **$1976$** for a computer-assisted proof. Today graph coloring powers exam scheduling, wireless frequency assignment, and compiler register allocation.`,
    notation: [
      {
        symbol: String.raw`c : V \to \{1, 2, \dots, k\}`,
        meaning: String.raw`**Proper $k$-coloring** of $G = (V, E)$: an assignment of colors from $\{1, \dots, k\}$ to vertices such that every edge $\{u, v\} \in E$ satisfies **$c(u) \ne c(v)$**.`,
      },
      {
        symbol: String.raw`\chi(G)`,
        meaning: String.raw`**Chromatic number** of $G$: the smallest integer $k$ for which $G$ admits a proper $k$-coloring.`,
      },
      {
        symbol: String.raw`\Delta(G)`,
        meaning: String.raw`**Maximum degree** of $G$: the largest vertex [[mathematics/discrete/graph-theory/graphs-and-handshaking-lemma|degree]] $\deg(v)$ across all $v \in V$.`,
      },
      {
        symbol: String.raw`\omega(G)`,
        meaning: String.raw`**Clique number**: the size of the largest complete subgraph $K_r$ inside $G$. Because all $r$ vertices are pairwise adjacent, **$\chi(G) \ge \omega(G)$** always holds.`,
      },
      {
        symbol: String.raw`\chi(G) \le \Delta(G) + 1`,
        meaning: String.raw`**Greedy upper bound**: the required number of colors never exceeds the maximum degree plus **$1$**.`,
      },
    ],
    axiomsAndDefinitions: String.raw`In graph coloring, colors represent non-conflicting slots: two exams taken by the same student are linked by an edge and cannot share the same time slot (color). Four foundational facts anchor the theory:`,
    axiomsList: [
      String.raw`**Complete graph $K_n$**: every vertex connects to every other vertex, so all $n$ vertices require distinct colors, giving **$\chi(K_n) = n$**.`,
      String.raw`**Trees and even cycles**: every [[mathematics/discrete/graph-theory/trees-and-spanning-trees|tree]] with at least one edge and every even cycle $C_{2m}$ needs only **$2$** colors, whereas every odd cycle $C_{2m+1}$ needs **$3$** colors.`,
      String.raw`**Greedy coloring algorithm**: order the vertices as $v_1, v_2, \dots, v_n$ and assign each $v_i$ the **smallest available color** not yet used by its already-colored neighbors.`,
      String.raw`**Low-degree vertex in planar graphs**: Euler’s bound $E \le 3V - 6$ and the Handshaking Lemma force the average degree of every simple planar graph to be strictly less than **$6$**, guaranteeing at least one vertex of degree **at most $5$**.`,
    ],
    theorem: String.raw`**Greedy Coloring Theorem**: for every finite simple graph $G$ with maximum degree $\Delta(G)$, the chromatic number satisfies **$\chi(G) \le \Delta(G) + 1$**. Moreover, every simple **planar graph** can be properly colored with at most **$6$ colors** (and by Heawood’s theorem with **$5$ colors**).`,
    proof: [
      {
        step: String.raw`We prove **$\chi(G) \le \Delta(G) + 1$** constructively via greedy coloring. List the vertices in any order $v_1, v_2, \dots, v_n$ and prepare a palette of **$\Delta(G) + 1$** colors.`,
        formula: String.raw`\text{Palette } C = \{1,\ 2,\ \dots,\ \Delta(G) + 1\}`,
        reason: String.raw`We verify that at each step $i$ from $1$ to $n$, a conflict-free color for $v_i$ always exists inside $C$.`,
      },
      {
        step: String.raw`Consider the moment we color vertex $v_i$, and count how many of its neighbors are already colored.`,
        formula: String.raw`|\{u \in N(v_i) : u \text{ is colored}\}| \le \deg(v_i) \le \Delta(G)`,
        reason: String.raw`Because $v_i$ has at most $\Delta(G)$ neighbors in total, its already-colored neighbors can block **at most $\Delta(G)$** colors.`,
      },
      {
        step: String.raw`Compare the number of blocked colors (at most $\Delta(G)$) with the palette size ($\Delta(G) + 1$).`,
        formula: String.raw`|C| - \Delta(G) = (\Delta(G) + 1) - \Delta(G) = 1 \ge 1`,
        reason: String.raw`At least **one unused color** always remains available for $v_i$. Coloring all vertices in turn proves $\chi(G) \le \Delta(G) + 1$.`,
      },
      {
        step: String.raw`For planar graphs, apply [[mathematics/discrete/logic-and-sets/mathematical-induction|induction]] on $V$: pick a vertex $v$ with **$\deg(v) \le 5$** (guaranteed by $2E \le 6V - 12 < 6V$). Color the smaller planar graph $G - v$ with $6$ colors, then reinsert $v$.`,
        formula: String.raw`\deg(v) \le 5 \implies 6 - \deg(v) \ge 1 \text{ free color for } v`,
        reason: String.raw`Since $v$ has at most **$5$** neighbors, at least one of the **$6$** colors is free for $v$. (By swapping colors along a two-color Kempe chain, Heawood sharpened $6$ to **$5$** colors.)`,
      },
    ],
    keyProperties: [
      {
        title: 'Lower and upper bounds on chromatic number',
        formula: String.raw`\omega(G) \le \chi(G) \le \Delta(G) + 1`,
        text: String.raw`The largest clique $\omega(G)$ forces a minimum number of distinct colors, while $\Delta(G) + 1$ guarantees the greedy method always succeeds.`,
      },
      {
        title: 'Brooks’ theorem (sharpened bound)',
        formula: String.raw`\chi(G) \le \Delta(G) \quad (G \ne K_n,\ G \ne C_{2m+1})`,
        text: String.raw`For every connected graph other than a complete graph or an odd cycle, **$\Delta(G)$** colors already suffice.`,
      },
      {
        title: 'Chromatic number of cycles',
        formula: String.raw`\chi(C_n) = \begin{cases} 2 & \text{if } n \text{ is even} \\ 3 & \text{if } n \text{ is odd} \end{cases}`,
        text: String.raw`An even cycle alternates two colors cleanly ($1, 2, 1, 2, \dots$), while an odd cycle meets both color $1$ and color $2$ at its final vertex, forcing a third color.`,
      },
      {
        title: 'Scheduling interpretation',
        formula: String.raw`\text{Minimum time slots} = \chi(G_{\text{conflicts}})`,
        text: String.raw`When vertices represent tasks and edges represent conflicts, the chromatic number equals the minimum number of non-overlapping time slots.`,
      },
    ],
    examples: [
      String.raw`The wheel graph $W_5$ consists of a **$5$**-vertex outer cycle (an odd cycle requiring **$3$** colors) plus **$1$** central hub connected to all five outer vertices. Because the hub sees all three cycle colors, **$\chi(W_5) = 4$**.`,
      String.raw`A university schedules **$4$** exams ($A, B, C, D$) with student conflicts $AB, BC, CD, DA, AC$. The triangle $A-B-C$ forces $\chi \ge 3$, and the assignment $c(A)=1,\ c(B)=2,\ c(C)=3,\ c(D)=2$ is valid, so **$3$** exam periods suffice.`,
    ],
    exercises: [
      {
        question: String.raw`Find the chromatic number $\chi(G)$ of a **$7$**-cycle ($C_7$) and an **$8$**-cycle ($C_8$).`,
        solution: String.raw`Because $C_7$ has an **odd** number of vertices, alternating two colors creates a clash between the first and seventh vertices, forcing a third color: **$\chi(C_7) = 3$**. Since $C_8$ is **even**, **$\chi(C_8) = 2$**.`,
      },
      {
        question: String.raw`A connected graph $G$ has maximum degree $\Delta(G) = 4$ and contains a $K_4$ subgraph. What values are possible for $\chi(G)$?`,
        solution: String.raw`The clique $K_4$ gives $\chi(G) \ge 4$, and the greedy bound gives $\chi(G) \le \Delta(G) + 1 = 5$. Thus **$\chi(G) \in \{4, 5\}$** (and if $G \ne K_5$, Brooks’ theorem narrows it further to $\chi(G) = 4$).`,
      },
    ],
  },
  interactive: {
    type: 'graph-coloring-lab',
    title: {
      bg: 'Оцветяване на графи и проверка за конфликти',
      en: 'Graph Coloring & Conflict Checker',
    },
    intro: {
      bg: String.raw`Избирай готов граф и щракай върху върховете, за да сменяш цвета им, или натисни „Алчно оцветяване“, за да видиш валидно оцветяване без конфликти.`,
      en: String.raw`Choose a graph preset and click vertices to cycle their colors, or run Greedy Coloring to build a conflict-free coloring automatically.`,
    },
  },
};
