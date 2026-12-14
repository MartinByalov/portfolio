// Lesson: Planar Graphs and Euler's Formula (BG + EN, sequential natural language)
export default {
  meta: {
    id: 'planar-graphs-and-euler-formula',
    order: 3,
    year: 1752,
    yearLabel: { bg: '1752 г.', en: '1752' },
    figure: { bg: 'Леонард Ойлер', en: 'Leonhard Euler' },
    timelineNote: {
      bg: 'Леонард Ойлер открива инварианта V - E + F = 2 за многостени и планарни графи, свързвайки геометрията с топологията.',
      en: 'Leonhard Euler discovers the invariant V - E + F = 2 for polyhedra and planar graphs, bridging geometry and topology.',
    },
    historyImage: {
      wikiTitle: 'Leonhard_Euler',
      caption: {
        bg: 'Леонард Ойлер (1707 - 1783), формулирал прочутото тъждество V - E + F = 2 за изпъкнали многостени и планарни графи',
        en: 'Leonhard Euler (1707 - 1783), who formulated the landmark identity V - E + F = 2 for convex polyhedra and planar graphs',
      },
    },
    prerequisites: [
      'mathematics/discrete/graph-theory/trees-and-spanning-trees',
      'mathematics/geometry/euclidean/solid-geometry-and-volumes',
    ],
    next: ['mathematics/discrete/graph-theory/graph-coloring-and-chromatic-number'],
  },
  bg: {
    title: 'Планарни графи и формула на Ойлер',
    history: String.raw`Можем ли да начертаем дадена схема от върхове и ребра върху лист хартия, без никои две ребра да се пресичат помежду си? Тази задача е ключова при проектирането на печатни платки и транспортни карти. Още през **$1752$ г.** **Леонард Ойлер** забелязва забележителна закономерност при [[mathematics/geometry/euclidean/solid-geometry-and-volumes|многостените]] като куба и пирамидата: ако извадим броя на ръбовете $E$ от сбора на върховете $V$ и стените $F$, винаги получаваме точно **$2$**. Същата формула **$V - E + F = 2$** важи за всеки свързан **планарен граф** в равнината и дава началото на съвременната **топология**.`,
    notation: [
      {
        symbol: String.raw`\text{Планарен граф}`,
        meaning: String.raw`**Планарен граф**: граф, който може да бъде начертан в равнината така, че ребрата му да се срещат **единствено в крайните си върхове**, без да се пресичат.`,
      },
      {
        symbol: String.raw`V,\ E,\ F`,
        meaning: String.raw`Броят на **върховете** ($V$), броят на **ребрата** ($E$) и броят на **областите** или **стените** ($F$), на които равнинното чертене разделя равнината.`,
      },
      {
        symbol: String.raw`F_{\text{външна}}`,
        meaning: String.raw`**Външна (неограничена) област**: цялата част от равнината извън чертежа на графа. Тя **винаги се брои** като една от $F$-те области.`,
      },
      {
        symbol: String.raw`V - E + F = 2`,
        meaning: String.raw`**Формула на Ойлер**: топологичен инвариант за всеки свързан планарен граф (както и за всеки изпъкнал многостен).`,
      },
      {
        symbol: String.raw`K_5,\ K_{3,3}`,
        meaning: String.raw`Двата най-малки **непланарни графа**: пълният граф с **$5$** върха ($K_5$, с $10$ ребра) и пълният двуделен граф между две групи по **$3$** върха ($K_{3,3}$, с $9$ ребра).`,
      },
    ],
    axiomsAndDefinitions: String.raw`Когато начертаем свързан планарен граф в равнината без пресичания, ребрата му ограждат затворени многоъгълници (вътрешни области), а извън целия граф остава една безкрайна външна област. Две основни наблюдения подготвят доказателството на формулата на Ойлер:`,
    axiomsList: [
      String.raw`**Областите на едно дърво**: [[mathematics/discrete/graph-theory/trees-and-spanning-trees|дървото]] няма никакви цикли, затова не може да огради вътрешна област. В равнината то има точно **$F = 1$** област (само външната) и **$E = V - 1$** ребра.`,
      String.raw`**Ефект от премахване на ребро от цикъл**: всяко ребро $e$, което лежи на цикъл в планарен чертеж, разделя **две различни области** (отляво и отдясно на реброто). Ако изтрием това ребро, двете области се сливат в **една**, така че $E$ намалява с **$1$**, $F$ намалява с **$1$**, а $V$ остава същото.`,
      String.raw`**Граница на област в прост граф**: в прост свързан планарен граф с $V \ge 3$ върха всяка област (включително външната) е оградена от поне **$3$** ребра. Понеже всяко ребро граничи най-много с **$2$** области, получаваме неравенството **$3F \le 2E$**.`,
      String.raw`**Връзка с изпъкналите многостени**: ако пробием една стена на изпъкнал многостен (например куб) и разгънем повърхнината му в равнината, получаваме свързан планарен граф със същите $V$ върха, $E$ ребра и $F$ стени (пробитата стена става външната област).`,
    ],
    theorem: String.raw`**Формула на Ойлер за планарни графи**: за всеки краен свързан планарен граф с $V$ върха, $E$ ребра и $F$ области (включително външната област) е изпълнено равенството **$V - E + F = 2$**.`,
    proof: [
      {
        step: String.raw`Доказваме формулата чрез [[mathematics/discrete/logic-and-sets/mathematical-induction|индукция]] по броя на циклите (или еквивалентно по броя на ребрата $E$ при фиксиран брой върхове $V$). Разглеждаме първо **базовия случай**, когато графът няма цикли.`,
        formula: String.raw`G \text{ е дърво} \implies E = V - 1,\quad F = 1`,
        reason: String.raw`По [[mathematics/discrete/graph-theory/trees-and-spanning-trees|теоремата за дърветата]] свързан граф без цикли има $E = V - 1$ ребра, а без цикли няма затворени вътрешни области, затова $F = 1$.`,
      },
      {
        step: String.raw`Проверяваме стойността на $V - E + F$ в базовия случай на дърво.`,
        formula: String.raw`V - E + F = V - (V - 1) + 1 = 2`,
        reason: String.raw`Формулата на Ойлер е изпълнена за всяко дърво с произволен брой върхове $V \ge 1$.`,
      },
      {
        step: String.raw`Сега допускаме, че графът $G$ съдържа поне един цикъл, и избираме ребро $e$ от този цикъл. Изтриваме реброто $e$ и получаваме новия граф $G' = G - e$.`,
        formula: String.raw`V' = V, \qquad E' = E - 1, \qquad F' = F - 1`,
        reason: String.raw`Тъй като $e$ е част от цикъл, $G'$ остава **свързан** (всеки път през $e$ може да заобиколи по останалата част на цикъла), а двете области от двете страни на $e$ се сливат в една.`,
      },
      {
        step: String.raw`Сравняваме израза $V - E + F$ за $G$ и $G'$. По индукционното предположение $G'$ има по-малко ребра, затова $V' - E' + F' = 2$.`,
        formula: String.raw`V - E + F = V' - (E' + 1) + (F' + 1) = V' - E' + F' = 2`,
        reason: String.raw`Промените $-1$ и $+1$ се унищожават взаимно, следователно стойността **$2$** се запазва за всеки свързан планарен граф.`,
      },
    ],
    keyProperties: [
      {
        title: 'Ограничение за ребрата на планарен граф',
        formula: String.raw`E \le 3V - 6 \quad (V \ge 3)`,
        text: String.raw`Заместваме $F \le \frac{2}{3}E$ във формулата на Ойлер $V - E + F = 2$: получаваме $2 \le V - \frac{1}{3}E$, откъдето **$E \le 3V - 6$**. Това доказва, че планарните графи са сравнително **редки**.`,
      },
      {
        title: 'Доказателство, че K5 не е планарен',
        formula: String.raw`E(K_5) = 10 > 3 \cdot 5 - 6 = 9`,
        text: String.raw`Пълният граф $K_5$ има $V = 5$ върха и $E = 10$ ребра. Понеже **$10 > 9$**, неравенството $E \le 3V - 6$ е нарушено и $K_5$ **не може** да се начертае без пресичания.`,
      },
      {
        title: 'Планарност без триъгълници и K3,3',
        formula: String.raw`E \le 2V - 4 \implies E(K_{3,3}) = 9 > 2 \cdot 6 - 4 = 8`,
        text: String.raw`Ако прост планарен граф няма триъгълници, всяка област има поне **$4$** ребра ($4F \le 2E$), което дава $E \le 2V - 4$. За $K_{3,3}$ имаме $V = 6$ и $E = 9 > 8$, затова и $K_{3,3}$ е **непланарен**.`,
      },
      {
        title: 'Петте платонови тела',
        formula: String.raw`V - E + F = 2`,
        text: String.raw`Кубът ($8 - 12 + 6 = 2$), тетраедърът ($4 - 6 + 4 = 2$), октаедърът ($6 - 12 + 8 = 2$), додекаедърът ($20 - 30 + 12 = 2$) и икосаедърът ($12 - 30 + 20 = 2$) всички удовлетворяват формулата на Ойлер.`,
      },
    ],
    examples: [
      String.raw`Тетраедърът (триъгълна пирамида), разгънат като планарен граф $K_4$, има **$V = 4$** върха, **$E = 6$** ребра и **$F = 4$** области (**$3$** вътрешни триъгълника и **$1$** външна област). Проверяваме: $4 - 6 + 4 =$ **$2$**.`,
      String.raw`Кубът има **$V = 8$** върха, **$E = 12$** ребра и **$F = 6$** квадратни стени ($5$ вътрешни квадрата в равнинния чертеж и $1$ външна област). Формулата дава $8 - 12 + 6 =$ **$2$**.`,
    ],
    exercises: [
      {
        question: String.raw`Свързан планарен граф има **$10$** върха и **$16$** ребра. На колко области (включително външната) разделя той равнината?`,
        solution: String.raw`Прилагаме формулата на Ойлер $V - E + F = 2$. Заместваме $10 - 16 + F = 2$, откъдето $-6 + F = 2$ и **$F = 8$ области** (**$7$** вътрешни и **$1$** външна).`,
      },
      {
        question: String.raw`Може ли прост планарен граф със **$7$** върха да има **$16$** ребра? Провери с неравенството за планарност.`,
        solution: String.raw`**Не може.** За прост планарен граф с $V = 7 \ge 3$ върха максимално възможният брой ребра е $3V - 6 = 3 \cdot 7 - 6 =$ **$15$**. Понеже $16 > 15$, такъв граф **не може** да бъде планарен.`,
      },
    ],
  },
  en: {
    title: 'Planar Graphs and Euler’s Formula',
    history: String.raw`Can a network of vertices and edges be drawn on a flat sheet of paper so that no two edges cross? This question lies at the heart of printed circuit design and transit map layout. Back in **$1752$**, **Leonhard Euler** noticed a remarkable invariant across [[mathematics/geometry/euclidean/solid-geometry-and-volumes|polyhedra]] such as cubes and pyramids: subtracting the number of edges $E$ from the sum of vertices $V$ and faces $F$ always yields **$2$**. The exact same identity **$V - E + F = 2$** governs every connected **planar graph** in the plane and helped launch modern **topology**.`,
    notation: [
      {
        symbol: String.raw`\text{Planar graph}`,
        meaning: String.raw`**Planar graph**: a graph that can be drawn in the plane so that its edges meet **only at their shared endpoints**, with no crossings.`,
      },
      {
        symbol: String.raw`V,\ E,\ F`,
        meaning: String.raw`The number of **vertices** ($V$), **edges** ($E$), and **faces** or regions ($F$) into which a planar drawing divides the plane.`,
      },
      {
        symbol: String.raw`F_{\text{outer}}`,
        meaning: String.raw`**Outer (unbounded) face**: the infinite region surrounding the entire drawing. It is **always counted** among the $F$ faces.`,
      },
      {
        symbol: String.raw`V - E + F = 2`,
        meaning: String.raw`**Euler’s Formula**: a topological invariant holding for every connected planar graph (and every convex polyhedron).`,
      },
      {
        symbol: String.raw`K_5,\ K_{3,3}`,
        meaning: String.raw`The two fundamental **non-planar graphs**: the complete graph on **$5$** vertices ($K_5$, with $10$ edges) and the complete bipartite graph between two groups of **$3$** vertices ($K_{3,3}$, with $9$ edges).`,
      },
    ],
    axiomsAndDefinitions: String.raw`When a connected planar graph is drawn without crossings, its edges enclose bounded polygonal regions (interior faces) while one unbounded exterior face surrounds the entire drawing. Two structural observations prepare Euler’s proof:`,
    axiomsList: [
      String.raw`**Faces of a tree**: a [[mathematics/discrete/graph-theory/trees-and-spanning-trees|tree]] has no cycles, so it encloses no interior regions. In the plane it has exactly **$F = 1$** face (only the outer face) and **$E = V - 1$** edges.`,
      String.raw`**Deleting a cycle edge**: any edge $e$ belonging to a cycle in a planar drawing separates **two distinct faces** (one on each side). Deleting $e$ merges those two faces into **one**, decreasing $E$ by **$1$** and $F$ by **$1$** while leaving $V$ unchanged.`,
      String.raw`**Face boundary bound in simple graphs**: in a simple connected planar graph with $V \ge 3$, every face (including the outer face) is bounded by at least **$3$** edges. Since each edge borders at most **$2$** faces, we obtain **$3F \le 2E$**.`,
      String.raw`**Link to convex polyhedra**: puncturing one face of a convex polyhedron (such as a cube) and flattening its surface onto the plane produces a connected planar graph with the exact same $V$ vertices, $E$ edges, and $F$ faces (the punctured face becomes the outer face).`,
    ],
    theorem: String.raw`**Euler’s Formula for Planar Graphs**: for every finite connected planar graph with $V$ vertices, $E$ edges, and $F$ faces (including the outer face), **$V - E + F = 2$**.`,
    proof: [
      {
        step: String.raw`We prove the formula by [[mathematics/discrete/logic-and-sets/mathematical-induction|induction]] on the number of cycles (equivalently on the number of edges $E$ for a fixed vertex count $V$). Start with the **base case** where the graph has no cycles.`,
        formula: String.raw`G \text{ is a tree} \implies E = V - 1,\quad F = 1`,
        reason: String.raw`By the [[mathematics/discrete/graph-theory/trees-and-spanning-trees|Tree Edge Theorem]], an acyclic connected graph has $E = V - 1$ edges, and with no cycles there are no enclosed faces, so $F = 1$.`,
      },
      {
        step: String.raw`Evaluate $V - E + F$ in the tree base case.`,
        formula: String.raw`V - E + F = V - (V - 1) + 1 = 2`,
        reason: String.raw`Euler’s formula holds for every tree of any size $V \ge 1$.`,
      },
      {
        step: String.raw`Now assume $G$ contains at least one cycle and choose an edge $e$ on that cycle. Delete $e$ to obtain the smaller graph $G' = G - e$.`,
        formula: String.raw`V' = V, \qquad E' = E - 1, \qquad F' = F - 1`,
        reason: String.raw`Because $e$ lies on a cycle, $G'$ stays **connected** (any path using $e$ can detour around the rest of the cycle), and the two faces on opposite sides of $e$ merge into one.`,
      },
      {
        step: String.raw`Compare $V - E + F$ for $G$ and $G'$. By the inductive hypothesis, $G'$ has fewer edges, so $V' - E' + F' = 2$.`,
        formula: String.raw`V - E + F = V' - (E' + 1) + (F' + 1) = V' - E' + F' = 2`,
        reason: String.raw`The $-1$ and $+1$ changes cancel out exactly, proving that the value **$2$** is preserved for every connected planar graph.`,
      },
    ],
    keyProperties: [
      {
        title: 'Edge bound for simple planar graphs',
        formula: String.raw`E \le 3V - 6 \quad (V \ge 3)`,
        text: String.raw`Substituting $F \le \frac{2}{3}E$ into $V - E + F = 2$ gives $2 \le V - \frac{1}{3}E$, hence **$E \le 3V - 6$**. Planar graphs are always relatively **sparse**.`,
      },
      {
        title: 'Proof that K5 is non-planar',
        formula: String.raw`E(K_5) = 10 > 3 \cdot 5 - 6 = 9`,
        text: String.raw`The complete graph $K_5$ has $V = 5$ vertices and $E = 10$ edges. Since **$10 > 9$**, it violates $E \le 3V - 6$ and **cannot** be drawn without crossings.`,
      },
      {
        title: 'Triangle-free bound and K3,3',
        formula: String.raw`E \le 2V - 4 \implies E(K_{3,3}) = 9 > 2 \cdot 6 - 4 = 8`,
        text: String.raw`If a simple planar graph has no triangles, every face has at least **$4$** edges ($4F \le 2E$), yielding $E \le 2V - 4$. For $K_{3,3}$, $V = 6$ and $E = 9 > 8$, so $K_{3,3}$ is also **non-planar**.`,
      },
      {
        title: 'The five Platonic solids',
        formula: String.raw`V - E + F = 2`,
        text: String.raw`The cube ($8 - 12 + 6 = 2$), tetrahedron ($4 - 6 + 4 = 2$), octahedron ($6 - 12 + 8 = 2$), dodecahedron ($20 - 30 + 12 = 2$), and icosahedron ($12 - 30 + 20 = 2$) all obey Euler’s identity.`,
      },
    ],
    examples: [
      String.raw`A tetrahedron flattened as the planar graph $K_4$ has **$V = 4$** vertices, **$E = 6$** edges, and **$F = 4$** faces (**$3$** interior triangles plus **$1$** outer face). Checking: $4 - 6 + 4 =$ **$2$**.`,
      String.raw`A cube has **$V = 8$** vertices, **$E = 12$** edges, and **$F = 6$** square faces ($5$ bounded regions in its planar projection plus $1$ outer face). Euler’s formula yields $8 - 12 + 6 =$ **$2$**.`,
    ],
    exercises: [
      {
        question: String.raw`A connected planar graph has **$10$** vertices and **$16$** edges. Into how many faces (including the outer face) does it divide the plane?`,
        solution: String.raw`Apply Euler’s formula $V - E + F = 2$. Substituting $10 - 16 + F = 2$ gives $-6 + F = 2$, so **$F = 8$ faces** (**$7$** interior and **$1$** outer).`,
      },
      {
        question: String.raw`Can a simple planar graph with **$7$** vertices have **$16$** edges? Check using the planarity edge bound.`,
        solution: String.raw`**No.** For a simple planar graph with $V = 7 \ge 3$ vertices, the maximum possible edge count is $3V - 6 = 3 \cdot 7 - 6 =$ **$15$**. Because $16 > 15$, such a graph **cannot** be planar.`,
      },
    ],
  },
  interactive: {
    type: 'planar-euler-lab',
    title: {
      bg: 'Планарни графи и инвариантът на Ойлер V − E + F = 2',
      en: 'Planar Graphs & Euler’s Invariant V − E + F = 2',
    },
    intro: {
      bg: String.raw`Превключвай между планарни проекции (дърво, тетраедър, куб, октаедър и пирамида), за да видиш върховете $V$, ребрата $E$ и областите $F$, и проверявай как $V - E + F$ винаги остава точно $2$.`,
      en: String.raw`Switch between planar embeddings (tree, tetrahedron, cube, octahedron, and pyramid) to inspect vertices $V$, edges $E$, and faces $F$, and watch $V - E + F$ stay locked at $2$.`,
    },
  },
};
