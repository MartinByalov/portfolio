// Lesson: Shortest Paths and Dijkstra's Algorithm (BG + EN, sequential natural language)
export default {
  meta: {
    id: 'shortest-paths-and-dijkstra',
    order: 6,
    year: 1959,
    yearLabel: { bg: '1959 г.', en: '1959' },
    figure: { bg: 'Едсгер Дейкстра', en: 'Edsger W. Dijkstra' },
    timelineNote: {
      bg: 'Едсгер Дейкстра публикува своя тристраничен алгоритъм за най-кратък път в претеглени графи, залегнал днес в GPS навигацията и интернет маршрутизацията.',
      en: 'Edsger W. Dijkstra publishes his three-page shortest-path algorithm for weighted graphs, now powering GPS navigation and internet routing.',
    },
    historyImage: {
      wikiTitle: 'Edsger_W._Dijkstra',
      caption: {
        bg: 'Едсгер Дейкстра (1930 - 2002), създал през 1959 г. прочутия алгоритъм за най-кратък път само за двадесет минути в кафене',
        en: 'Edsger W. Dijkstra (1930 - 2002), who designed his famous 1959 shortest-path algorithm in twenty minutes at a cafe',
      },
    },
    prerequisites: [
      'mathematics/discrete/graph-theory/trees-and-spanning-trees',
      'mathematics/discrete/number-theory-and-algorithms/algorithmic-complexity-and-binary-search',
      'mathematics/discrete/logic-and-sets/mathematical-induction',
    ],
    next: [],
  },
  bg: {
    title: 'Най-кратки пътища и алгоритъм на Дейкстра',
    history: String.raw`Как автомобилната навигация изчислява за части от секундата най-бързия маршрут от София до Варна през хиляди кръстовища? През **$1959$ г.** нидерландският учен **Едсгер Дейкстра** публикува кратка статия от едва три страници, в която решава задачата за **най-кратък път** от начален връх $s$ до всички останали върхове в претеглен граф с **неотрицателни** дължини на ребрата. По негови думи той измислил алгоритъма за двадесет минути на кафе без лист и молив, а днес **алгоритъмът на Дейкстра** насочва милиарди пакети данни в интернет и маршрути в навигационните карти по целия свят.`,
    notation: [
      {
        symbol: String.raw`w(u, v) \ge 0`,
        meaning: String.raw`**Неотрицателно тегло (дължина)** на реброто $\{u, v\}$: например разстояние в километри или време за пътуване в минути.`,
      },
      {
        symbol: String.raw`d^*(v)`,
        meaning: String.raw`**Истинско най-кратко разстояние** от началния връх $s$ до върха $v$: минималната сума от теглата по всички пътища от $s$ до $v$.`,
      },
      {
        symbol: String.raw`d[v]`,
        meaning: String.raw`**Текуща оценка** за разстоянието от $s$ до $v$ по време на алгоритъма. В началото $d[s] = 0$, а за всички останали върхове $d[v] = +\infty$.`,
      },
      {
        symbol: String.raw`S \subseteq V`,
        meaning: String.raw`**Множество на окончателно решените върхове**: върховете, за които вече сме сигурни, че $d[v] = d^*(v)$ и разстоянието им няма да се намали повече.`,
      },
      {
        symbol: String.raw`d[v] \leftarrow \min\big(d[v],\ d[u] + w(u, v)\big)`,
        meaning: String.raw`**Релаксация на ребро $(u, v)$**: проверяваме дали преминаването през $u$ дава по-къс маршрут до $v$, и ако да, обновяваме оценката $d[v]$.`,
      },
    ],
    axiomsAndDefinitions: String.raw`Сърцето на алгоритъма на Дейкстра е **алчният избор**: на всяка стъпка фиксираме неизследвания връх $u \notin S$ с **най-малка текуща оценка** $d[u]$ и релаксираме всички ребра, излизащи от $u$. Две свойства гарантират, че този избор никога не греши:`,
    axiomsList: [
      String.raw`**Подструктура на най-кратките пътища**: всеки начален отрязък от най-кратък път също е най-кратък път. Ако пътят $s \to \dots \to x \to \dots \to v$ е най-кратък до $v$, то частта му от $s$ до $x$ е най-кратък път до $x$.`,
      String.raw`**Монотонност при неотрицателни тегла**: щом $w(e) \ge 0$ за всяко ребро $e$, добавянето на още ребра към даден път **никога не намалява** неговата дължина.`,
      String.raw`**Горна граница на оценките**: на всяка стъпка от алгоритъма текущата оценка $d[v]$ е дължина на реален намерен път от $s$ до $v$ (или $+\infty$), затова винаги важи **$d[v] \ge d^*(v)$**.`,
      String.raw`**Защо отрицателните тегла развалят алгоритъма**: ако съществува ребро с отрицателно тегло, по-дълъг на пръв поглед маршрут може по-късно да намали общата си сума, нарушавайки окончателността на фиксираните върхове в $S$.`,
    ],
    theorem: String.raw`**Теорема за коректността на алгоритъма на Дейкстра**: в претеглен граф $G = (V, E)$ с **неотрицателни тегла** $w(e) \ge 0$ всеки път, когато алгоритъмът на Дейкстра добави връх $u$ към множеството на решените върхове $S$, неговата оценка е равна на истинското най-кратко разстояние, тоест **$d[u] = d^*(u)$**.`,
    proof: [
      {
        step: String.raw`Доказваме твърдението чрез [[mathematics/discrete/logic-and-sets/mathematical-induction|индукция]] по броя на върховете $|S|$. В **базата** $|S| = 1$ първият избран връх е началният връх $s$ с $d[s] = 0$.`,
        formula: String.raw`d[s] = 0 = d^*(s)`,
        reason: String.raw`Понеже всички тегла са неотрицателни, никой път от $s$ до $s$ не може да има дължина, по-малка от **$0$**.`,
      },
      {
        step: String.raw`**Индукционно предположение**: допускаме, че за всеки връх $x \in S$ вече важи $d[x] = d^*(x)$. Нека $u \notin S$ е следващият връх с **минимална** оценка $d[u]$. Допускаме за противоречие, че $d[u] > d^*(u)$.`,
        formula: String.raw`d[u] > d^*(u)`,
        reason: String.raw`Щом $d[u] > d^*(u)$, трябва да съществува истински най-кратък път $P$ от $s$ до $u$ с дължина $d^*(u)$, по-малка от $d[u]$.`,
      },
      {
        step: String.raw`Проследяваме пътя $P$ от $s \in S$ към $u \notin S$. Нека $(x, y)$ е **първото ребро** по пътя $P$, което напуска множеството $S$ (тоест $x \in S$, а $y \notin S$).`,
        formula: String.raw`d[y] \le d[x] + w(x, y) = d^*(x) + w(x, y) = d^*(y)`,
        reason: String.raw`Когато $x$ е бил добавен в $S$, реброто $(x, y)$ е било релаксирано, затова $d[y] \le d[x] + w(x, y)$. По индукционното предположение $d[x] = d^*(x)$, а частта от $P$ до $y$ е най-кратък път до $y$.`,
      },
      {
        step: String.raw`Тъй като всички ребра след $y$ по пътя $P$ имат **неотрицателни тегла**, дължината до $y$ не надминава дължината до $u$. Сравняваме $d[y]$ и $d[u]$.`,
        formula: String.raw`d[y] \le d^*(y) \le d^*(u) < d[u]`,
        reason: String.raw`Това е **противоречие**, защото $y \notin S$, а алгоритъмът избра $u$ като върха извън $S$ с **най-малка** оценка ($d[u] \le d[y]$). Следователно $d[u] = d^*(u)$.`,
      },
    ],
    keyProperties: [
      {
        title: 'Сложност на алгоритъма на Дейкстра',
        formula: String.raw`O(V^2) \quad \text{или} \quad O\big((V + E)\log V\big)`,
        text: String.raw`С обикновен масив алгоритъмът работи за $O(V^2)$, а с приоритетна опашка (двоична пирамида) за **$O((V + E)\log V)$**, което е изключително бързо за [[mathematics/discrete/graph-theory/planar-graphs-and-euler-formula|редки пътни мрежи]].`,
      },
      {
        title: 'Дърво на най-кратките пътища',
        formula: String.raw`T_s = \big\{\{p[v], v\} : v \in V \setminus \{s\}\big\}`,
        text: String.raw`Като пазим за всеки връх $v$ неговия предшественик $p[v]$ при последната успешна релаксация, получените $V - 1$ ребра образуват [[mathematics/discrete/graph-theory/trees-and-spanning-trees|покриващо дърво]] от най-кратки маршрути.`,
      },
      {
        title: 'Разлика с минималното покриващо дърво',
        formula: String.raw`\text{Дейкстра минимизира } d^*(v),\qquad \text{Крускал минимизира } \sum_{e \in T} w(e)`,
        text: String.raw`Алгоритъмът на Крускал минимизира общата дължина на кабелите, докато Дейкстра минимизира разстоянието от един конкретен център $s$ до всяка точка.`,
      },
      {
        title: 'Необходимост от неотрицателни тегла',
        formula: String.raw`w(u, v) \ge 0 \implies d^*(y) \le d^*(u)`,
        text: String.raw`Ако в графа има отрицателни тегла (но без отрицателни цикли), вместо Дейкстра се използва алгоритъмът на Белман и Форд.`,
      },
    ],
    examples: [
      String.raw`От град $A$ тръгват пътища: $A \to B$ ($4$ км), $A \to C$ ($2$ км), $C \to B$ ($1$ км) и $B \to D$ ($5$ км). Стъпка **$1$**: фиксираме $A$ ($d[A]=0$), обновяваме $d[B]=4,\ d[C]=2$. Стъпка **$2$**: избираме по-малкото $C$ ($d[C]=2$), като релаксацията $C \to B$ дава $2 + 1 =$ **$3 < 4$**, затова $d[B]$ става **$3$**. Стъпка **$3$**: фиксираме $B$ ($3$) и получаваме $d[D] = 3 + 5 =$ **$8$ км** по маршрута $A \to C \to B \to D$.`,
      String.raw`Ако директен път $A \to D$ е **$10$ км**, а заобиколен маршрут $A \to C \to B \to D$ е $2 + 1 + 5 =$ **$8$ км**, алгоритъмът на Дейкстра винаги ще открие по-късия път **$8$ км**, преди да фиксира $D$ на $10$.`,
    ],
    exercises: [
      {
        question: String.raw`В граф с върхове $A, B, C, D$ и тегла $w(A, B) = 6$, $w(A, C) = 2$, $w(C, B) = 3$, $w(C, D) = 7$, $w(B, D) = 1$ намери най-краткия път и разстоянието от $A$ до $D$ по алгоритъма на Дейкстра.`,
        solution: String.raw`Започваме с $d[A] = 0$. От $A$: $d[C] = 2,\ d[B] = 6$. Фиксираме **$C$** ($2$): релаксираме $d[B] = \min(6, 2 + 3) =$ **$5$** и $d[D] = 2 + 7 = 9$. Фиксираме **$B$** ($5$): релаксираме $d[D] = \min(9, 5 + 1) =$ **$6$**. Най-краткият път е **$A \to C \to B \to D$** с дължина **$6$**.`,
      },
      {
        question: String.raw`Дай пример с **$3$** върха ($A, B, C$), при който едно отрицателно ребро кара алгоритъма на Дейкстра да даде грешен отговор за $d^*(B)$.`,
        solution: String.raw`Нека $w(A, B) = 2$, $w(A, C) = 5$ и насоченото ребро $w(C, B) = -4$. Дейкстра първо фиксира **$B$** с оценка **$2$** (понеже $2 < 5$), но истинският най-кратък път $A \to C \to B$ има дължина $5 + (-4) =$ **$1 < 2$**.`,
      },
    ],
  },
  en: {
    title: 'Shortest Paths and Dijkstra’s Algorithm',
    history: String.raw`How does a GPS navigator compute the fastest route across thousands of intersections in a fraction of a second? In **$1959$**, Dutch computer scientist **Edsger W. Dijkstra** published a landmark three-page paper solving the **single-source shortest path** problem in weighted graphs with **non-negative** edge weights. As he later recalled, he designed the algorithm in twenty minutes at a cafe without pen or paper, and today **Dijkstra’s algorithm** guides internet traffic routing and mapping apps worldwide.`,
    notation: [
      {
        symbol: String.raw`w(u, v) \ge 0`,
        meaning: String.raw`**Non-negative edge weight (length)** of $\{u, v\}$, such as road distance in kilometers or travel time in minutes.`,
      },
      {
        symbol: String.raw`d^*(v)`,
        meaning: String.raw`**True shortest-path distance** from the source $s$ to vertex $v$: the minimum total weight over all paths from $s$ to $v$.`,
      },
      {
        symbol: String.raw`d[v]`,
        meaning: String.raw`**Current distance estimate** from $s$ to $v$ during execution. Initially $d[s] = 0$ and $d[v] = +\infty$ for all other vertices.`,
      },
      {
        symbol: String.raw`S \subseteq V`,
        meaning: String.raw`**Settled vertex set**: vertices whose shortest distance $d[v] = d^*(v)$ has already been finalized and will never decrease again.`,
      },
      {
        symbol: String.raw`d[v] \leftarrow \min\big(d[v],\ d[u] + w(u, v)\big)`,
        meaning: String.raw`**Edge relaxation** along $(u, v)$: checks whether routing through $u$ offers a shorter path to $v$, updating $d[v]$ if so.`,
      },
    ],
    axiomsAndDefinitions: String.raw`Dijkstra’s algorithm relies on a **greedy selection**: at every step it settles the unsettled vertex $u \notin S$ with the **smallest current estimate** $d[u]$ and relaxes all outgoing edges from $u$. Two principles guarantee optimality:`,
    axiomsList: [
      String.raw`**Optimal substructure**: every prefix of a shortest path is itself a shortest path. If $s \to \dots \to x \to \dots \to v$ is shortest to $v$, its segment from $s$ to $x$ is shortest to $x$.`,
      String.raw`**Monotonicity under non-negative weights**: when $w(e) \ge 0$ for every edge $e$, extending a path with extra edges **never decreases** its total length.`,
      String.raw`**Upper-bound invariant**: at every point in the algorithm, $d[v]$ is the length of some actual path discovered from $s$ to $v$ (or $+\infty$), so **$d[v] \ge d^*(v)$** always holds.`,
      String.raw`**Why negative weights break Dijkstra**: a negative edge could let a seemingly longer detour drop below an already-settled vertex’s distance later on.`,
    ],
    theorem: String.raw`**Correctness of Dijkstra’s Algorithm**: in any weighted graph $G = (V, E)$ with **non-negative weights** $w(e) \ge 0$, every time Dijkstra’s algorithm adds a vertex $u$ to the settled set $S$, its estimate equals the true shortest distance, **$d[u] = d^*(u)$**.`,
    proof: [
      {
        step: String.raw`We prove the theorem by [[mathematics/discrete/logic-and-sets/mathematical-induction|induction]] on $|S|$. In the **base case** $|S| = 1$, the first vertex settled is the source $s$ with $d[s] = 0$.`,
        formula: String.raw`d[s] = 0 = d^*(s)`,
        reason: String.raw`Because all edge weights are non-negative, no path from $s$ to $s$ can have length less than **$0$**.`,
      },
      {
        step: String.raw`**Inductive hypothesis**: assume every vertex $x \in S$ already satisfies $d[x] = d^*(x)$. Let $u \notin S$ be the next vertex chosen with **minimum** $d[u]$, and suppose for contradiction that $d[u] > d^*(u)$.`,
        formula: String.raw`d[u] > d^*(u)`,
        reason: String.raw`Then there must exist a true shortest path $P$ from $s$ to $u$ whose total length $d^*(u)$ is strictly less than $d[u]$.`,
      },
      {
        step: String.raw`Follow $P$ from $s \in S$ to $u \notin S$, and let $(x, y)$ be the **first edge** on $P$ leaving $S$ (so $x \in S$ and $y \notin S$).`,
        formula: String.raw`d[y] \le d[x] + w(x, y) = d^*(x) + w(x, y) = d^*(y)`,
        reason: String.raw`When $x$ entered $S$, edge $(x, y)$ was relaxed, ensuring $d[y] \le d[x] + w(x, y)$. By the inductive hypothesis $d[x] = d^*(x)$, and the prefix of $P$ to $y$ is optimal.`,
      },
      {
        step: String.raw`Because all remaining edges after $y$ on $P$ have **non-negative weights**, the distance to $y$ cannot exceed the distance to $u$. Compare $d[y]$ with $d[u]$.`,
        formula: String.raw`d[y] \le d^*(y) \le d^*(u) < d[u]`,
        reason: String.raw`This is a **contradiction**, because $y \notin S$ while the algorithm selected $u$ as the unsettled vertex with the **smallest** estimate ($d[u] \le d[y]$). Therefore $d[u] = d^*(u)$.`,
      },
    ],
    keyProperties: [
      {
        title: 'Time complexity of Dijkstra’s algorithm',
        formula: String.raw`O(V^2) \quad \text{or} \quad O\big((V + E)\log V\big)`,
        text: String.raw`A plain array implementation runs in $O(V^2)$, while a binary heap priority queue achieves **$O((V + E)\log V)$**, scaling smoothly on [[mathematics/discrete/graph-theory/planar-graphs-and-euler-formula|sparse road networks]].`,
      },
      {
        title: 'Shortest-path tree',
        formula: String.raw`T_s = \big\{\{p[v], v\} : v \in V \setminus \{s\}\big\}`,
        text: String.raw`Recording each vertex’s predecessor $p[v]$ on its final relaxation yields $V - 1$ edges forming a [[mathematics/discrete/graph-theory/trees-and-spanning-trees|spanning tree]] of shortest routes from $s$.`,
      },
      {
        title: 'Difference from minimum spanning trees',
        formula: String.raw`\text{Dijkstra minimizes } d^*(v),\qquad \text{Kruskal minimizes } \sum_{e \in T} w(e)`,
        text: String.raw`Kruskal’s algorithm minimizes total cable length across the whole network, whereas Dijkstra minimizes individual route distance from one source $s$.`,
      },
      {
        title: 'Why non-negative weights are required',
        formula: String.raw`w(u, v) \ge 0 \implies d^*(y) \le d^*(u)`,
        text: String.raw`When graphs contain negative edge weights (without negative cycles), the Bellman-Ford algorithm is used instead.`,
      },
    ],
    examples: [
      String.raw`Consider roads $A \to B$ ($4$ km), $A \to C$ ($2$ km), $C \to B$ ($1$ km), and $B \to D$ ($5$ km). Step **$1$**: settle $A$ ($d[A]=0$), set $d[B]=4,\ d[C]=2$. Step **$2$**: pick smaller $C$ ($2$), and relaxing $C \to B$ yields $2 + 1 =$ **$3 < 4$**, updating $d[B] = 3$. Step **$3$**: settle $B$ ($3$) to reach $d[D] = 3 + 5 =$ **$8$ km** along $A \to C \to B \to D$.`,
      String.raw`Even if a direct road $A \to D$ has length **$10$ km**, the detour $A \to C \to B \to D$ of length $2 + 1 + 5 =$ **$8$ km** is discovered before $D$ is settled at $10$.`,
    ],
    exercises: [
      {
        question: String.raw`In a graph on $A, B, C, D$ with weights $w(A, B) = 6$, $w(A, C) = 2$, $w(C, B) = 3$, $w(C, D) = 7$, $w(B, D) = 1$, find the shortest path and distance from $A$ to $D$ using Dijkstra’s algorithm.`,
        solution: String.raw`Start with $d[A] = 0$. From $A$: $d[C] = 2,\ d[B] = 6$. Settle **$C$** ($2$): relax $d[B] = \min(6, 2 + 3) =$ **$5$** and $d[D] = 2 + 7 = 9$. Settle **$B$** ($5$): relax $d[D] = \min(9, 5 + 1) =$ **$6$**. The shortest path is **$A \to C \to B \to D$** of length **$6$**.`,
      },
      {
        question: String.raw`Give a **$3$**-vertex example ($A, B, C$) where a single negative edge causes Dijkstra’s algorithm to compute the wrong distance for $B$.`,
        solution: String.raw`Take $w(A, B) = 2$, $w(A, C) = 5$, and directed edge $w(C, B) = -4$. Dijkstra settles **$B$** first at **$2$** (since $2 < 5$), missing the shorter path $A \to C \to B$ of length $5 + (-4) =$ **$1 < 2$**.`,
      },
    ],
  },
  interactive: {
    type: 'dijkstra-path-lab',
    title: {
      bg: 'Стъпка по стъпка: алгоритъм на Дейкстра за най-кратък път',
      en: 'Step-by-Step Dijkstra Shortest-Path Explorer',
    },
    intro: {
      bg: String.raw`Придвижвай стъпките на алгоритъма на Дейкстра от началния връх A, за да проследиш как се фиксират най-близките върхове и как релаксацията намира най-краткия път до F.`,
      en: String.raw`Step through Dijkstra’s algorithm from source A to watch settled vertices expand and edge relaxations reveal the shortest route to F.`,
    },
  },
};
