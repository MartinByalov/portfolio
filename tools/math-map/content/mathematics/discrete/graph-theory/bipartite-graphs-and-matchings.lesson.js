// Lesson: Bipartite Graphs and Hall's Marriage Theorem (BG + EN, sequential natural language)
export default {
  meta: {
    id: 'bipartite-graphs-and-matchings',
    order: 5,
    year: 1935,
    yearLabel: { bg: '1935 г.', en: '1935' },
    figure: { bg: 'Филип Хол', en: 'Philip Hall' },
    timelineNote: {
      bg: 'Филип Хол доказва точния критерий кога в двуделен граф съществува пълно сдвояване, полагайки основите на теорията на разпределенията.',
      en: 'Philip Hall proves the exact criterion for a complete matching in a bipartite graph, founding modern matching and assignment theory.',
    },
    historyImage: {
      wikiTitle: 'Philip_Hall',
      caption: {
        bg: 'Филип Хол (1904 - 1982), формулирал през 1935 г. теоремата за съществуване на пълно сдвояване в двуделни графи',
        en: 'Philip Hall (1904 - 1982), who proved the 1935 theorem characterizing complete matchings in bipartite graphs',
      },
    },
    prerequisites: [
      'mathematics/discrete/graph-theory/graph-coloring-and-chromatic-number',
      'mathematics/discrete/logic-and-sets/sets-relations-and-functions',
    ],
    next: ['mathematics/discrete/graph-theory/shortest-paths-and-dijkstra'],
  },
  bg: {
    title: 'Двуделни графи и теорема на Хол за сдвояванията',
    history: String.raw`Представи си, че имаме група от $n$ кандидати и списък от свободни длъжности, като всеки кандидат е подходящ за определен набор от позиции. Кога можем да назначим **всеки** кандидат на различна подходяща за него позиция? Този тип задачи се моделира чрез **двуделен граф**: върховете са разделени в две групи $X$ и $Y$, а ребра има само между $X$ и $Y$. През **$1935$ г.** английският математик **Филип Хол** доказва изненадващо просто необходимо и достатъчно условие за съществуване на такова **пълно сдвояване**. Днес **теоремата на Хол** стои зад алгоритмите за разпределение на студенти по университети, лекари по болници, задачи по сървъри и поръчки към шофьори.`,
    notation: [
      {
        symbol: String.raw`G = (X \cup Y,\ E)`,
        meaning: String.raw`**Двуделен граф**: граф, чиито върхове са разделени на две непресичащи се [[mathematics/discrete/logic-and-sets/sets-relations-and-functions|множества]] $X$ и $Y$, така че **всяко ребро** свързва връх от $X$ с връх от $Y$ (няма ребра вътре в $X$, нито вътре в $Y$).`,
      },
      {
        symbol: String.raw`M \subseteq E`,
        meaning: String.raw`**Сдвояване (паросочетание)**: множество от ребра, никои две от които нямат общ връх (всеки връх участва най-много в **$1$** избрана двойка).`,
      },
      {
        symbol: String.raw`|M| = |X|`,
        meaning: String.raw`**Пълно сдвояване на $X$**: сдвояване, което покрива **всеки** връх от лявата група $X$, свързвайки го с уникален партньор от $Y$.`,
      },
      {
        symbol: String.raw`N(S)`,
        meaning: String.raw`**Околност (съседи) на подмножество $S \subseteq X$**: множеството от всички върхове в $Y$, които са свързани с **поне един** връх от $S$.`,
      },
      {
        symbol: String.raw`|N(S)| \ge |S|`,
        meaning: String.raw`**Условие на Хол**: всяко подмножество $S \subseteq X$ трябва да има общо поне толкова съседи в $Y$, колкото са елементите в самото $S$.`,
      },
    ],
    axiomsAndDefinitions: String.raw`Двуделните графи са точно графите, които могат да бъдат [[mathematics/discrete/graph-theory/graph-coloring-and-chromatic-number|оцветени с $2$ цвята]] (единият цвят за $X$, другият за $Y$). Преди теоремата на Хол отделяме три основни факта:`,
    axiomsList: [
      String.raw`**Критерий за двуделност**: един граф е двуделен точно когато **не съдържа нечетен цикъл** (цикъл с дължина $3, 5, 7, \dots$). Всяко дърво и всеки четен цикъл са двуделни.`,
      String.raw`**Препятствие за сдвояване (тясно място)**: ако например **$3$** кандидати в подмножество $S \subseteq X$ са квалифицирани общо само за **$2$** позиции в $Y$ ($|N(S)| = 2 < 3 = |S|$), по [[mathematics/combinatorics/counting-methods/counting-and-pigeonhole-principles|принципа на Дирихле]] е невъзможно и тримата да получат различни позиции.`,
      String.raw`**Увеличаващ (редуващ се) път**: път, който започва от **несдвоен** връх в $X$, редува ребро извън $M$ и ребро от $M$, и завършва в несдвоен връх в $Y$. Обръщането на ребрата по такъв път увеличава размера на сдвояването $|M|$ с **$1$**.`,
      String.raw`**Връзка с инективните функции**: пълното сдвояване на $X$ в $Y$ е точно [[mathematics/discrete/logic-and-sets/sets-relations-and-functions|инективно изображение]] $f : X \to Y$, при което за всеки $x \in X$ двойката $\{x, f(x)\}$ е ребро на графа.`,
    ],
    theorem: String.raw`**Теорема на Хол за сдвояванията**: един краен двуделен граф $G = (X \cup Y, E)$ има **пълно сдвояване**, покриващо всички върхове на $X$, тогава и само тогава, когато за **всяко** подмножество $S \subseteq X$ е изпълнено условието **$|N(S)| \ge |S|$**.`,
    proof: [
      {
        step: String.raw`**Необходимост ($\implies$)**: допускаме, че съществува пълно сдвояване $M$, което свързва всеки връх $x \in X$ с различен съсед $f(x) \in Y$. Вземаме произволно подмножество $S \subseteq X$.`,
        formula: String.raw`\{f(x) : x \in S\} \subseteq N(S) \implies |N(S)| \ge |\{f(x) : x \in S\}| = |S|`,
        reason: String.raw`Различните върхове в $S$ имат различни партньори в $M$, и всеки такъв партньор принадлежи на $N(S)$, затова $|N(S)| \ge |S|$.`,
      },
      {
        step: String.raw`**Достатъчност ($\Longleftarrow$)**: доказваме чрез [[mathematics/discrete/logic-and-sets/mathematical-induction|силна индукция]] по размера $|X| = n$. За базата $n = 1$ имаме $S = \{x\}$ и $|N(\{x\})| \ge 1$, затова избираме един съсед на $x$. За $n \ge 2$ разглеждаме два случая.`,
        formula: String.raw`\text{Случай 1: за всяко непразно } S \subsetneq X \text{ важи строго } |N(S)| \ge |S| + 1`,
        reason: String.raw`В този случай избираме произволно ребро $\{x_0, y_0\} \in E$ и премахваме $x_0$ и $y_0$. В останалия граф всяко $S \subseteq X \setminus \{x_0\}$ губи най-много **$1$** съсед ($y_0$), затова запазва $|N'(S)| \ge |S|$ и по индукция се сдвоява напълно.`,
      },
      {
        step: String.raw`**Случай 2 (Критично подмножество)**: съществува непразно собствено подмножество $A \subsetneq X$ ($1 \le |A| < n$), за което равенството е точно, тоест $|N(A)| = |A|$. Разделяме графа на две по-малки части.`,
        formula: String.raw`G_1 = \big(A \cup N(A)\big), \qquad G_2 = \big((X \setminus A) \cup (Y \setminus N(A))\big)`,
        reason: String.raw`Подграфът $G_1$ удовлетворява условието на Хол (всяко $S \subseteq A$ има съседите си изцяло в $N(A)$) и има $|A| < n$, затова по индукция $A$ се сдвоява изцяло с $N(A)$.`,
      },
      {
        step: String.raw`Проверяваме условието на Хол в останалия подграф $G_2$ за произволно $B \subseteq X \setminus A$, като обозначим с $N_2(B)$ съседите на $B$ вътре в $Y \setminus N(A)$.`,
        formula: String.raw`|A| + |N_2(B)| = |N(A)| + |N_2(B)| = |N(A \cup B)| \ge |A \cup B| = |A| + |B| \implies |N_2(B)| \ge |B|`,
        reason: String.raw`Следователно и $G_2$ удовлетворява условието на Хол с $|X \setminus A| < n$. Обединението на сдвояванията в $G_1$ и $G_2$ дава пълно сдвояване на целия $X$.`,
      },
    ],
    keyProperties: [
      {
        title: 'Следствие за регулярни двуделни графи',
        formula: String.raw`\deg(v) = d \ge 1\ (\forall v) \implies \text{съществува пълно сдвояване}`,
        text: String.raw`Ако всеки връх в двуделен граф има една и съща степен $d \ge 1$, от $S$ излизат $d|S|$ ребра, които влизат в $N(S)$, където влизат най-много $d|N(S)|$ ребра. Така $d|S| \le d|N(S)|$, тоест $|N(S)| \ge |S|$ винаги е изпълнено.`,
      },
      {
        title: 'Свидетел за невъзможност (дефицит)',
        formula: String.raw`\delta(S) = |S| - |N(S)| > 0`,
        text: String.raw`Ако пълно сдвояване не съществува, не е нужно да проверяваме всички комбинации: достатъчно е да посочим **едно** подмножество $S$ с $|N(S)| < |S|$.`,
      },
      {
        title: 'Проверка за двуделност чрез 2-оцветяване',
        formula: String.raw`G \text{ е двуделен} \iff \chi(G) \le 2`,
        text: String.raw`За да проверим дали граф е двуделен, оцветяваме начален връх с цвят $1$, съседите му с цвят $2$, техните съседи с цвят $1$ и така нататък. Конфликт възниква точно при нечетен цикъл.`,
      },
      {
        title: 'Максимално сдвояване и дефицит на Хол',
        formula: String.raw`|M_{\max}| = |X| - \max_{S \subseteq X}\big(|S| - |N(S)|\big)`,
        text: String.raw`Обобщението на теоремата на Хол показва точно колко върха от $X$ остават несдвоени дори при най-доброто възможно разпределение.`,
      },
    ],
    examples: [
      String.raw`Трима кандидати $X = \{1, 2, 3\}$ избират от три задачи $Y = \{A, B, C\}$: кандидат $1$ може $\{A, B\}$, кандидат $2$ може $\{B, C\}$, а кандидат $3$ може $\{A, C\}$. Всяко подмножество от $1$, $2$ или $3$ кандидати покрива поне толкова задачи ($|N(S)| \ge |S|$), затова по Хол има пълно сдвояване: **$1 \to A,\ 2 \to B,\ 3 \to C$**.`,
      String.raw`Ако четирима кандидати $X = \{1, 2, 3, 4\}$ имат избори $N(1)=\{A, B\},\ N(2)=\{A\},\ N(3)=\{B\},\ N(4)=\{B, C, D\}$, то за подмножеството $S = \{1, 2, 3\}$ получаваме $N(S) = \{A, B\}$. Тук **$|N(S)| = 2 < 3 = |S|$**, затова пълно сдвояване **не съществува**.`,
    ],
    exercises: [
      {
        question: String.raw`Четирима служители $X = \{1, 2, 3, 4\}$ са квалифицирани за смени $Y = \{A, B, C, D\}$: $N(1)=\{A, C\}$, $N(2)=\{B\}$, $N(3)=\{A, B\}$, $N(4)=\{C, D\}$. Съществува ли пълно сдвояване? Намери го или посочи нарушаващо подмножество $S$.`,
        solution: String.raw`**Да, съществува.** Всички подмножества удовлетворяват $|N(S)| \ge |S|$. Тръгваме от принудителния избор $2 \to B$, след това $3$ трябва да вземе $A$, после $1 \to C$ и $4 \to D$. Пълното сдвояване е **$1 \to C,\ 2 \to B,\ 3 \to A,\ 4 \to D$**.`,
      },
      {
        question: String.raw`Защо цикълът $C_5$ с **$5$** върха не е двуделен граф, докато цикълът $C_6$ с **$6$** върха е двуделен?`,
        solution: String.raw`В $C_6$ можем да разделим върховете на четни и нечетни позиции: $X = \{v_1, v_3, v_5\}$ и $Y = \{v_2, v_4, v_6\}$, като всяко ребро минава между $X$ и $Y$. В $C_5$ цикълът е с **нечетна** дължина **$5$**, затова при редуване на две групи първият и петият връх попадат в една и съща група, макар че са свързани с ребро.`,
      },
    ],
  },
  en: {
    title: 'Bipartite Graphs and Hall’s Marriage Theorem',
    history: String.raw`Suppose $n$ applicants apply for open positions, and each applicant is qualified for a specific subset of jobs. When can we assign **every** applicant to a distinct suitable job? This problem is modeled by a **bipartite graph**: vertices split into two sides $X$ and $Y$, with edges running only between $X$ and $Y$. In **$1935$**, English mathematician **Philip Hall** proved a remarkably clean necessary and sufficient condition for such a **complete matching** to exist. Today **Hall’s Theorem** underpins algorithms matching students to universities, doctors to hospitals, tasks to servers, and riders to drivers.`,
    notation: [
      {
        symbol: String.raw`G = (X \cup Y,\ E)`,
        meaning: String.raw`**Bipartite graph**: a graph whose vertices partition into two disjoint [[mathematics/discrete/logic-and-sets/sets-relations-and-functions|sets]] $X$ and $Y$ such that **every edge** connects a vertex in $X$ to a vertex in $Y$ (no edges inside $X$ or inside $Y$).`,
      },
      {
        symbol: String.raw`M \subseteq E`,
        meaning: String.raw`**Matching**: a set of edges sharing no common vertices (each vertex belongs to at most **$1$** chosen pair).`,
      },
      {
        symbol: String.raw`|M| = |X|`,
        meaning: String.raw`**$X$-saturating (complete) matching**: a matching that covers **every** vertex in the left side $X$ with a distinct partner in $Y$.`,
      },
      {
        symbol: String.raw`N(S)`,
        meaning: String.raw`**Neighborhood of a subset $S \subseteq X$**: the set of all vertices in $Y$ adjacent to **at least one** vertex in $S$.`,
      },
      {
        symbol: String.raw`|N(S)| \ge |S|`,
        meaning: String.raw`**Hall’s condition**: every subset $S \subseteq X$ must collectively connect to at least as many neighbors in $Y$ as there are elements in $S$.`,
      },
    ],
    axiomsAndDefinitions: String.raw`Bipartite graphs are precisely the graphs that can be [[mathematics/discrete/graph-theory/graph-coloring-and-chromatic-number|colored with $2$ colors]] (one color for $X$, one for $Y$). Three key properties prepare Hall’s Theorem:`,
    axiomsList: [
      String.raw`**Characterization of bipartite graphs**: a graph is bipartite if and only if it contains **no odd cycle** (length $3, 5, 7, \dots$). Every tree and every even cycle is bipartite.`,
      String.raw`**Bottleneck obstruction**: if **$3$** applicants in a subset $S \subseteq X$ collectively qualify for only **$2$** jobs in $Y$ ($|N(S)| = 2 < 3 = |S|$), then by the [[mathematics/combinatorics/counting-methods/counting-and-pigeonhole-principles|Pigeonhole Principle]] it is impossible to assign all three to distinct jobs.`,
      String.raw`**Augmenting path**: an alternating path starting at an **unmatched** vertex in $X$, alternating non-matching and matching edges, and ending at an unmatched vertex in $Y$. Flipping its edges increases the matching size $|M|$ by **$1$**.`,
      String.raw`**Link to injective functions**: a complete matching of $X$ into $Y$ is exactly an [[mathematics/discrete/logic-and-sets/sets-relations-and-functions|injective function]] $f : X \to Y$ where each pair $\{x, f(x)\}$ is an edge of $G$.`,
    ],
    theorem: String.raw`**Hall’s Marriage Theorem**: a finite bipartite graph $G = (X \cup Y, E)$ admits a **complete matching** covering every vertex in $X$ if and only if **$|N(S)| \ge |S|$** holds for **every** subset $S \subseteq X$.`,
    proof: [
      {
        step: String.raw`**Necessity ($\implies$)**: assume a complete matching $M$ pairs each $x \in X$ with a distinct neighbor $f(x) \in Y$. Take any subset $S \subseteq X$.`,
        formula: String.raw`\{f(x) : x \in S\} \subseteq N(S) \implies |N(S)| \ge |\{f(x) : x \in S\}| = |S|`,
        reason: String.raw`Distinct vertices in $S$ receive distinct partners in $M$, all belonging to $N(S)$, so $|N(S)| \ge |S|$.`,
      },
      {
        step: String.raw`**Sufficiency ($\Longleftarrow$)**: we prove this by [[mathematics/discrete/logic-and-sets/mathematical-induction|strong induction]] on $|X| = n$. For the base case $n = 1$, $S = \{x\}$ satisfies $|N(\{x\})| \ge 1$, so we pick one neighbor of $x$. For $n \ge 2$, split into two cases.`,
        formula: String.raw`\text{Case 1: every nonempty } S \subsetneq X \text{ satisfies strictly } |N(S)| \ge |S| + 1`,
        reason: String.raw`Pick any edge $\{x_0, y_0\} \in E$ and remove $x_0$ and $y_0$. In the remaining graph, every $S \subseteq X \setminus \{x_0\}$ loses at most **$1$** neighbor ($y_0$), so $|N'(S)| \ge |S|$ still holds and induction finishes the matching.`,
      },
      {
        step: String.raw`**Case 2 (Tight subset)**: some nonempty proper subset $A \subsetneq X$ ($1 \le |A| < n$) achieves equality, $|N(A)| = |A|$. Split the graph into two smaller bipartite subgraphs.`,
        formula: String.raw`G_1 = \big(A \cup N(A)\big), \qquad G_2 = \big((X \setminus A) \cup (Y \setminus N(A))\big)`,
        reason: String.raw`Subgraph $G_1$ obeys Hall’s condition (all neighbors of any $S \subseteq A$ lie inside $N(A)$) and has $|A| < n$, so induction completely matches $A$ onto $N(A)$.`,
      },
      {
        step: String.raw`Check Hall’s condition inside $G_2$ for any $B \subseteq X \setminus A$, letting $N_2(B)$ denote neighbors of $B$ inside $Y \setminus N(A)$.`,
        formula: String.raw`|A| + |N_2(B)| = |N(A)| + |N_2(B)| = |N(A \cup B)| \ge |A \cup B| = |A| + |B| \implies |N_2(B)| \ge |B|`,
        reason: String.raw`Thus $G_2$ also obeys Hall’s condition with $|X \setminus A| < n$. Combining the matchings from $G_1$ and $G_2$ produces a complete matching of all of $X$.`,
      },
    ],
    keyProperties: [
      {
        title: 'Corollary for regular bipartite graphs',
        formula: String.raw`\deg(v) = d \ge 1\ (\forall v) \implies \text{a complete matching exists}`,
        text: String.raw`If every vertex has the same degree $d \ge 1$, then $d|S|$ edges leave $S$ and enter $N(S)$, which can absorb at most $d|N(S)|$ edges. Hence $d|S| \le d|N(S)|$, guaranteeing $|N(S)| \ge |S|$.`,
      },
      {
        title: 'Certificate of impossibility (deficiency)',
        formula: String.raw`\delta(S) = |S| - |N(S)| > 0`,
        text: String.raw`When no complete matching exists, we never need to list all failed attempts: presenting **one** bottleneck subset $S$ with $|N(S)| < |S|$ proves impossibility.`,
      },
      {
        title: 'Testing bipartiteness via 2-coloring',
        formula: String.raw`G \text{ is bipartite} \iff \chi(G) \le 2`,
        text: String.raw`Color a starting vertex with color $1$, its neighbors with $2$, their neighbors with $1$, and so on. A clash occurs if and only if $G$ contains an odd cycle.`,
      },
      {
        title: 'Maximum matching and Hall’s deficiency',
        formula: String.raw`|M_{\max}| = |X| - \max_{S \subseteq X}\big(|S| - |N(S)|\big)`,
        text: String.raw`The deficiency version of Hall’s theorem predicts the exact number of vertices in $X$ that must remain unmatched even in an optimal assignment.`,
      },
    ],
    examples: [
      String.raw`Three applicants $X = \{1, 2, 3\}$ qualify for tasks $Y = \{A, B, C\}$: applicant $1$ can do $\{A, B\}$, $2$ can do $\{B, C\}$, and $3$ can do $\{A, C\}$. Every subset of $1, 2,$ or $3$ applicants covers at least as many tasks ($|N(S)| \ge |S|$), so Hall guarantees a complete matching: **$1 \to A,\ 2 \to B,\ 3 \to C$**.`,
      String.raw`If four applicants $X = \{1, 2, 3, 4\}$ have options $N(1)=\{A, B\},\ N(2)=\{A\},\ N(3)=\{B\},\ N(4)=\{B, C, D\}$, then for $S = \{1, 2, 3\}$ we have $N(S) = \{A, B\}$. Because **$|N(S)| = 2 < 3 = |S|$**, no complete matching **exists**.`,
    ],
    exercises: [
      {
        question: String.raw`Four staff members $X = \{1, 2, 3, 4\}$ qualify for shifts $Y = \{A, B, C, D\}$: $N(1)=\{A, C\}$, $N(2)=\{B\}$, $N(3)=\{A, B\}$, $N(4)=\{C, D\}$. Does a complete matching exist? Find it or exhibit a violating subset $S$.`,
        solution: String.raw`**Yes, it exists.** Every subset satisfies $|N(S)| \ge |S|$. Starting from the forced match $2 \to B$, person $3$ must take $A$, then $1 \to C$ and $4 \to D$. The complete matching is **$1 \to C,\ 2 \to B,\ 3 \to A,\ 4 \to D$**.`,
      },
      {
        question: String.raw`Why is the **$5$**-cycle $C_5$ not bipartite, whereas the **$6$**-cycle $C_6$ is bipartite?`,
        solution: String.raw`In $C_6$ we can partition vertices into odd and even indices: $X = \{v_1, v_3, v_5\}$ and $Y = \{v_2, v_4, v_6\}$, so every edge crosses between $X$ and $Y$. In $C_5$ the cycle has **odd** length **$5$**, so alternating sides places $v_1$ and $v_5$ on the same side even though they share an edge.`,
      },
    ],
  },
  interactive: {
    type: 'bipartite-matching-lab',
    title: {
      bg: 'Двуделни сдвоявания и проверка на условието на Хол',
      en: 'Bipartite Matchings & Hall’s Condition Explorer',
    },
    intro: {
      bg: String.raw`Избирай сценарий за разпределение и проверявай автоматично дали съществува пълно сдвояване, или условието на Хол $|N(S)| \ge |S|$ е нарушено от критично подмножество $S$.`,
      en: String.raw`Switch between assignment scenarios to see either a complete matching highlighted in copper or the exact bottleneck subset $S$ violating $|N(S)| \ge |S|$.`,
    },
  },
};
