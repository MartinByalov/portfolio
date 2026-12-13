// Lesson: Trees and Spanning Trees (BG + EN, sequential natural language)
export default {
  meta: {
    id: 'trees-and-spanning-trees',
    order: 2,
    year: 1857,
    yearLabel: { bg: '1857 г.', en: '1857' },
    figure: { bg: 'Артър Кейли', en: 'Arthur Cayley' },
    timelineNote: {
      bg: 'Артър Кейли въвежда математическата теория на дърветата и ги използва за броене на химически изомери и минимални мрежи.',
      en: 'Arthur Cayley formalizes the mathematical theory of trees and applies them to counting chemical isomers and minimal networks.',
    },
    historyImage: {
      wikiTitle: 'Arthur_Cayley',
      caption: {
        bg: 'Артър Кейли (1821 - 1895), въвел понятието дърво в теорията на графите и формулата за броя на маркираните дървета',
        en: 'Arthur Cayley (1821 - 1895), who introduced trees into graph theory and discovered the formula for labeled trees',
      },
    },
    prerequisites: [
      'mathematics/discrete/graph-theory/graphs-and-handshaking-lemma',
      'mathematics/discrete/logic-and-sets/mathematical-induction',
    ],
    next: ['mathematics/discrete/graph-theory/planar-graphs-and-euler-formula'],
  },
  bg: {
    title: 'Дървета, листови върхове и покриващи дървета',
    history: String.raw`Как да свържем всички градове в една страна с оптични кабели, така че между всеки два града да има връзка, но без нито един излишен кабел? Такива най-икономични мрежи без затворени контури се наричат **дървета**. През **$1857$ г.** английският математик **Артър Кейли** въвежда термина **дърво** в [[mathematics/discrete/graph-theory/graphs-and-handshaking-lemma|теорията на графите]], докато изследва разклоненията на диференциални оператори и по-късно броя на химическите изомери на въглеводородите. Днес дърветата организират файловите системи на компютрите, базите данни, родословните схеми и минималните телекомуникационни мрежи.`,
    notation: [
      {
        symbol: String.raw`T = (V, E)`,
        meaning: String.raw`**Дърво**: [[mathematics/discrete/graph-theory/graphs-and-handshaking-lemma|свързан граф]], който **не съдържа нито един цикъл**.`,
      },
      {
        symbol: String.raw`\deg(v) = 1`,
        meaning: String.raw`**Лист** (краен връх): връх в дърво с поне **$2$** върха, от който излиза точно **$1$** ребро.`,
      },
      {
        symbol: String.raw`|E(T)| = |V(T)| - 1`,
        meaning: String.raw`**Основна формула за дърво**: всяко дърво с $n$ върха има точно **$n - 1$** ребра.`,
      },
      {
        symbol: String.raw`F`,
        meaning: String.raw`**Гора**: граф без цикли, който може да се състои от $k \ge 1$ отделни свързани компоненти (всяка компонента е дърво). Гора с $n$ върха и $k$ компоненти има точно **$n - k$** ребра.`,
      },
      {
        symbol: String.raw`T \subseteq G`,
        meaning: String.raw`**Покриващо дърво** на свързан граф $G$: подграф, който съдържа **всички върхове** на $G$ и е дърво (избира само $n - 1$ ребра от $G$, без да образува цикли).`,
      },
      {
        symbol: String.raw`w(T) = \sum_{e \in E(T)} w(e)`,
        meaning: String.raw`**Общо тегло на покриващо дърво**: сборът от теглата (цените или дължините) на избраните $n - 1$ ребра в претеглен граф.`,
      },
    ],
    axiomsAndDefinitions: String.raw`Дърветата стоят точно на границата между **свързаността** и **липсата на цикли**. Ако махнем и едно ребро от дърво, то се разпада на две несвързани части, а ако добавим ново ребро, веднага се образува цикъл:`,
    axiomsList: [
      String.raw`**Единственост на пътя**: в едно дърво между всеки два различни върха $u$ и $v$ съществува **точно един** прост път. Ако имаше два различни пътя, тяхното обединение би образувало цикъл.`,
      String.raw`**Съществуване на поне два листа**: всяко дърво с $n \ge 2$ върха има **поне два листа**. Ако разгледаме най-дългия прост път $v_0, v_1, \dots, v_k$ в дървото, крайните му върхове $v_0$ и $v_k$ не могат да имат други съседи извън пътя (иначе пътят би бил по-дълъг или би се затворил цикъл), затова $\deg(v_0) = \deg(v_k) = 1$.`,
      String.raw`**Премахване на лист запазва дървото**: ако от дърво $T$ с $n \ge 2$ върха изтрием лист $v$ заедно с единственото му ребро, останалият граф $T - v$ отново е свързан и без цикли, тоест е дърво с **$n - 1$** върха.`,
      String.raw`**Алгоритъм на Крускал за минимално покриващо дърво**: подреждаме ребрата на свързан претеглен граф по **нарастващо тегло** и добавяме всяко следващо ребро само ако то **не затваря цикъл**, докато съберем $n - 1$ ребра.`,
    ],
    theorem: String.raw`**Теорема за броя на ребрата в дърво**: всяко крайно дърво $T$ с $n \ge 1$ върха има точно **$n - 1$** ребра, тоест **$|E(T)| = |V(T)| - 1$**.`,
    proof: [
      {
        step: String.raw`Доказваме твърдението чрез [[mathematics/discrete/logic-and-sets/mathematical-induction|математическа индукция]] по броя на върховете $n \ge 1$. Проверяваме **базата $n = 1$**.`,
        formula: String.raw`|V(T)| = 1 \implies |E(T)| = 0 = 1 - 1`,
        reason: String.raw`Прост граф с един-единствен връх не може да има ребра, затова формулата $|E| = n - 1$ е вярна за $n = 1$.`,
      },
      {
        step: String.raw`**Индукционно предположение**: допускаме, че всяко дърво с $k$ върха ($k \ge 1$) има точно $k - 1$ ребра. Разглеждаме произволно дърво $T$ с **$k + 1$** върха.`,
        formula: String.raw`|V(T)| = k + 1 \ge 2`,
        reason: String.raw`Щом $T$ има поне **$2$** върха, по свойството на най-дългия прост път в $T$ съществува поне един **лист** $v$ със степен $\deg(v) = 1$.`,
      },
      {
        step: String.raw`Премахваме листа $v$ и единственото ребро $e$, което излиза от него, получавайки новия граф $T' = T - v$.`,
        formula: String.raw`|V(T')| = (k + 1) - 1 = k, \qquad |E(T')| = |E(T)| - 1`,
        reason: String.raw`Премахването на връх от степен **$1$** не може да прекъсне път между други два върха (никой прост път не минава през лист като междинна точка) и не може да създаде цикъл, затова $T'$ е **дърво с $k$ върха**.`,
      },
      {
        step: String.raw`Прилагаме индукционното предположение към дървото $T'$ и възстановяваме премахнатото ребро $e$.`,
        formula: String.raw`|E(T')| = k - 1 \implies |E(T)| = |E(T')| + 1 = (k - 1) + 1 = k = (k + 1) - 1`,
        reason: String.raw`Индукционната стъпка е доказана, следователно всяко дърво с $n \ge 1$ върха има точно **$n - 1$** ребра.`,
      },
    ],
    keyProperties: [
      {
        title: 'Сбор на степените в дърво',
        formula: String.raw`\sum_{v \in V(T)} \deg(v) = 2(n - 1)`,
        text: String.raw`От [[mathematics/discrete/graph-theory/graphs-and-handshaking-lemma|лемата за ръкостисканията]] и $|E| = n - 1$ следва, че сборът от степените на всички върхове в дърво с $n$ върха е винаги **$2n - 2$**.`,
      },
      {
        title: 'Минимална свързаност',
        formula: String.raw`|E(G)| \ge |V(G)| - 1`,
        text: String.raw`Всеки свързан граф с $n$ върха съдържа поне едно покриващо дърво и затова има **поне $n - 1$ ребра**. Всяко ребро над $n - 1$ създава цикъл.`,
      },
      {
        title: 'Формула на Кейли за маркирани дървета',
        formula: String.raw`T_n = n^{n - 2}`,
        text: String.raw`Броят на различните дървета върху $n$ номерирани върха е **$n^{n-2}$**. Например за $n = 3$ има $3^1 =$ **$3$** дървета, а за $n = 4$ има $4^2 =$ **$16$** дървета.`,
      },
      {
        title: 'Гора с k компоненти',
        formula: String.raw`|E(F)| = n - k`,
        text: String.raw`Ако граф без цикли има $k$ отделни дървета с $n_1, n_2, \dots, n_k$ върха, общият брой ребра е $(n_1 - 1) + \dots + (n_k - 1) = n - k$.`,
      },
    ],
    examples: [
      String.raw`Локална компютърна мрежа трябва да свърже **$12$** офиса с най-малък брой директни кабели. Понеже най-икономичната свързана мрежа е дърво, са необходими точно $12 - 1 =$ **$11$ кабела**.`,
      String.raw`Свързан граф с **$6$** върха и **$9$** ребра има точно $9 - (6 - 1) =$ **$4$ излишни ребра** спрямо покриващото си дърво. Премахването на подходящи $4$ ребра от циклите оставя покриващо дърво с **$5$** ребра.`,
    ],
    exercises: [
      {
        question: String.raw`Дърво има точно **$2$** върха от степен **$3$**, **$1$** връх от степен **$2$**, а всички останали върхове са листа (степен **$1$**). Колко листа има дървото?`,
        solution: String.raw`Нека броят на листата е $L$. Тогава общият брой върхове е $n = L + 3$, а сборът от степените е $2 \cdot 3 + 1 \cdot 2 + L \cdot 1 = L + 8$. От формулата за сбора на степените в дърво имаме $L + 8 = 2(n - 1) = 2(L + 2) = 2L + 4$, откъдето **$L = 4$ листа** (общо **$7$** върха и **$6$** ребра).`,
      },
      {
        question: String.raw`Един граф без цикли (гора) има **$15$** върха и **$11$** ребра. На колко отделни свързани дървета се разделя той?`,
        solution: String.raw`Използваме формулата за гора $|E| = n - k$. Заместваме $11 = 15 - k$, откъдето $k = 15 - 11 =$ **$4$ свързани дървета**.`,
      },
    ],
  },
  en: {
    title: 'Trees, Leaves, and Spanning Trees',
    history: String.raw`How can we connect every city in a country with fiber cables so that every pair of cities can communicate without laying a single redundant link? Such minimal, cycle-free networks are called **trees**. In **$1857$**, the English mathematician **Arthur Cayley** introduced the term **tree** into [[mathematics/discrete/graph-theory/graphs-and-handshaking-lemma|graph theory]] while studying branching structures in calculus and later enumerating hydrocarbon chemical isomers. Today trees underpin computer file systems, databases, decision hierarchies, and minimum-cost communication networks.`,
    notation: [
      {
        symbol: String.raw`T = (V, E)`,
        meaning: String.raw`**Tree**: a [[mathematics/discrete/graph-theory/graphs-and-handshaking-lemma|connected graph]] that contains **no cycles**.`,
      },
      {
        symbol: String.raw`\deg(v) = 1`,
        meaning: String.raw`**Leaf** (pendant vertex): a vertex in a tree with at least **$2$** vertices that has degree exactly **$1$**.`,
      },
      {
        symbol: String.raw`|E(T)| = |V(T)| - 1`,
        meaning: String.raw`**Tree edge formula**: every tree on $n$ vertices has exactly **$n - 1$** edges.`,
      },
      {
        symbol: String.raw`F`,
        meaning: String.raw`**Forest**: a cycle-free graph made of $k \ge 1$ connected components (each component is a tree). A forest with $n$ vertices and $k$ components has **$n - k$** edges.`,
      },
      {
        symbol: String.raw`T \subseteq G`,
        meaning: String.raw`**Spanning tree** of a connected graph $G$: a subgraph that includes **all vertices** of $G$ and forms a tree (selecting $n - 1$ edges of $G$ without creating cycles).`,
      },
      {
        symbol: String.raw`w(T) = \sum_{e \in E(T)} w(e)`,
        meaning: String.raw`**Total weight of a spanning tree**: the sum of the edge weights (costs or lengths) of the chosen $n - 1$ edges in a weighted graph.`,
      },
    ],
    axiomsAndDefinitions: String.raw`Trees sit precisely on the boundary between **being connected** and **having no cycles**. Deleting any single edge disconnects a tree into two pieces, while adding any new edge immediately creates a cycle:`,
    axiomsList: [
      String.raw`**Unique path property**: in any tree, there is **exactly one** simple path between any two distinct vertices $u$ and $v$. Two different paths would merge to form a cycle.`,
      String.raw`**Existence of at least two leaves**: every tree with $n \ge 2$ vertices has **at least two leaves**. Taking a longest simple path $v_0, v_1, \dots, v_k$, neither endpoint $v_0$ nor $v_k$ can have neighbors outside the path (otherwise the path could be extended or closed into a cycle), so $\deg(v_0) = \deg(v_k) = 1$.`,
      String.raw`**Leaf deletion preserves trees**: removing a leaf $v$ and its sole incident edge from a tree $T$ on $n \ge 2$ vertices yields a graph $T - v$ that remains connected and acyclic, hence a tree on **$n - 1$** vertices.`,
      String.raw`**Kruskal’s algorithm for a minimum spanning tree**: sort all edges of a connected weighted graph in **non-decreasing weight order** and add each edge only if it **does not close a cycle**, stopping once $n - 1$ edges are chosen.`,
    ],
    theorem: String.raw`**Tree Edge Theorem**: every finite tree $T$ with $n \ge 1$ vertices has exactly **$n - 1$** edges, that is **$|E(T)| = |V(T)| - 1$**.`,
    proof: [
      {
        step: String.raw`We prove the statement by [[mathematics/discrete/logic-and-sets/mathematical-induction|mathematical induction]] on the number of vertices $n \ge 1$. First verify the **base case $n = 1$**.`,
        formula: String.raw`|V(T)| = 1 \implies |E(T)| = 0 = 1 - 1`,
        reason: String.raw`A simple graph with a single vertex cannot have any edges, so $|E| = n - 1$ holds for $n = 1$.`,
      },
      {
        step: String.raw`**Inductive hypothesis**: assume every tree with $k$ vertices ($k \ge 1$) has exactly $k - 1$ edges. Consider an arbitrary tree $T$ with **$k + 1$** vertices.`,
        formula: String.raw`|V(T)| = k + 1 \ge 2`,
        reason: String.raw`Since $T$ has at least **$2$** vertices, the longest-path property guarantees at least one **leaf** $v$ with $\deg(v) = 1$.`,
      },
      {
        step: String.raw`Delete the leaf $v$ together with its single incident edge $e$, forming the smaller graph $T' = T - v$.`,
        formula: String.raw`|V(T')| = (k + 1) - 1 = k, \qquad |E(T')| = |E(T)| - 1`,
        reason: String.raw`Removing a vertex of degree **$1$** cannot break any simple path between other vertices (a leaf can never be an internal vertex of a simple path) and cannot introduce a cycle, so $T'$ is a **tree on $k$ vertices**.`,
      },
      {
        step: String.raw`Apply the inductive hypothesis to $T'$ and add back the deleted edge $e$.`,
        formula: String.raw`|E(T')| = k - 1 \implies |E(T)| = |E(T')| + 1 = (k - 1) + 1 = k = (k + 1) - 1`,
        reason: String.raw`The inductive step is complete, so every tree with $n \ge 1$ vertices has exactly **$n - 1$** edges.`,
      },
    ],
    keyProperties: [
      {
        title: 'Degree sum of a tree',
        formula: String.raw`\sum_{v \in V(T)} \deg(v) = 2(n - 1)`,
        text: String.raw`Combining the [[mathematics/discrete/graph-theory/graphs-and-handshaking-lemma|Handshaking Lemma]] with $|E| = n - 1$ shows that vertex degrees in an $n$-vertex tree always sum to **$2n - 2$**.`,
      },
      {
        title: 'Minimum connectivity threshold',
        formula: String.raw`|E(G)| \ge |V(G)| - 1`,
        text: String.raw`Every connected graph on $n$ vertices contains at least one spanning tree and therefore has **at least $n - 1$ edges**. Any edge beyond $n - 1$ creates a cycle.`,
      },
      {
        title: 'Cayley’s formula for labeled trees',
        formula: String.raw`T_n = n^{n - 2}`,
        text: String.raw`There are exactly **$n^{n-2}$** distinct trees on $n$ labeled vertices. For $n = 3$ there are $3^1 =$ **$3$** trees, and for $n = 4$ there are $4^2 =$ **$16$** trees.`,
      },
      {
        title: 'Forest with k components',
        formula: String.raw`|E(F)| = n - k`,
        text: String.raw`If an acyclic graph consists of $k$ separate trees of sizes $n_1, n_2, \dots, n_k$, its total edge count is $(n_1 - 1) + \dots + (n_k - 1) = n - k$.`,
      },
    ],
    examples: [
      String.raw`A local computer network must connect **$12$** offices using the fewest direct cables possible. Because a minimal connected network is a tree, exactly $12 - 1 =$ **$11$ cables** are required.`,
      String.raw`A connected graph with **$6$** vertices and **$9$** edges has $9 - (6 - 1) =$ **$4$ redundant edges** beyond a spanning tree. Removing $4$ suitable cycle edges leaves a spanning tree of **$5$** edges.`,
    ],
    exercises: [
      {
        question: String.raw`A tree has **$2$** vertices of degree **$3$**, **$1$** vertex of degree **$2$**, and all remaining vertices are leaves (degree **$1$**). How many leaves does the tree have?`,
        solution: String.raw`Let $L$ be the number of leaves. Then $n = L + 3$ and the degree sum is $2 \cdot 3 + 1 \cdot 2 + L \cdot 1 = L + 8$. Setting this equal to $2(n - 1) = 2(L + 2) = 2L + 4$ gives **$L = 4$ leaves** (**$7$** vertices and **$6$** edges in total).`,
      },
      {
        question: String.raw`A cycle-free graph (forest) has **$15$** vertices and **$11$** edges. How many separate connected trees does it contain?`,
        solution: String.raw`Using the forest formula $|E| = n - k$, substitute $11 = 15 - k$ to obtain $k = 15 - 11 =$ **$4$ connected trees**.`,
      },
    ],
  },
  interactive: {
    type: 'spanning-tree-lab',
    title: {
      bg: 'Минимално покриващо дърво (алгоритъм на Крускал)',
      en: 'Minimum Spanning Tree Explorer (Kruskal’s Algorithm)',
    },
    intro: {
      bg: String.raw`Придвижвай стъпките на алгоритъма на Крускал, за да видиш кои най-евтини ребра се приемат в покриващото дърво и кои се отхвърлят, защото затварят цикъл.`,
      en: String.raw`Step through Kruskal’s greedy algorithm to watch the cheapest edges join the spanning tree while cycle-closing edges are rejected.`,
    },
  },
};
