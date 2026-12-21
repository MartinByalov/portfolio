// Lesson: Equivalence Relations, Partial Orders & Hasse Diagrams (BG + EN)
export default {
  meta: {
    id: 'equivalence-relations-partial-orders-and-hasse-diagrams',
    order: 2.5,
    year: 1926,
    yearLabel: { bg: '1926 г.', en: '1926' },
    figure: { bg: 'Хелмут Хасе', en: 'Helmut Hasse' },
    timelineNote: {
      bg: 'Хелмут Хасе популяризира компактните диаграми на покриване за частично наредени множества и решетки, превръщайки релациите в ясна визуална структура.',
      en: 'Helmut Hasse popularizes compact covering diagrams for partially ordered sets and lattices, turning order relations into clear visual structure.',
    },
    historyImage: {
      wikiTitle: 'Helmut_Hasse',
      caption: {
        bg: 'Хелмут Хасе (1898 - 1979), чието име носят диаграмите на частично наредените множества (диаграми на Хасе)',
        en: 'Helmut Hasse (1898 - 1979), after whom Hasse diagrams of partially ordered sets are named',
      },
    },
    prerequisites: [
      'mathematics/discrete/logic-and-sets/sets-relations-and-functions',
      'mathematics/arithmetic/integers/divisibility',
      'mathematics/arithmetic/integers/modular-arithmetic',
    ],
    next: [
      'mathematics/abstract-algebra/groups-and-symmetry/normal-subgroups-and-quotient-groups',
      'mathematics/discrete/graph-theory/graphs-and-handshaking-lemma',
    ],
  },
  bg: {
    title: 'Релации на еквивалентност, частични наредби и диаграми на Хасе',
    history: String.raw`В [[mathematics/discrete/logic-and-sets/sets-relations-and-functions|теорията на множествата]] всяка бинарна релация свързва двойки елементи, но два специални вида релации организират цялата математика и информатика. **Релациите на еквивалентност** (като сравнимост по модул $m$ или еднаквост на фигури) групират елементите в непресичащи се класове. **Частичните наредби** (като делимост $a \mid b$, включване $A \subseteq B$ или зависимости между задачи) подреждат елементите йерархично, без да изискват всеки два елемента да са сравними. През **$1926$ г.** немският алгебрист **Хелмут Хасе** популяризира изчистените **диаграми на Хасе**, които премахват примките и транзитивните стрелки и разкриват скелета на наредбата с един поглед.`,
    notation: [
      {
        symbol: String.raw`[a] = \{x \in A \mid x \sim a\}`,
        meaning: String.raw`**Клас на еквивалентност** на елемента $a$: всички елементи от $A$, еквивалентни на $a$.`,
      },
      {
        symbol: String.raw`A / {\sim} = \{[a] \mid a \in A\}`,
        meaning: String.raw`**Фактормножество**: множеството от всички различни класове на еквивалентност (разбиване на $A$).`,
      },
      {
        symbol: String.raw`(P, \preceq)`,
        meaning: String.raw`**Частично наредено множество (poset)**: множество $P$ с рефлексивна, антисиметрична и транзитивна релация $\preceq$.`,
      },
      {
        symbol: String.raw`a \lessdot b`,
        meaning: String.raw`**Релация на покриване**: $a \prec b$ и няма междинен елемент $c$ с $a \prec c \prec b$, което задава точно ребрата в **диаграмата на Хасе**.`,
      },
    ],
    axiomsAndDefinitions: String.raw`Двете фундаментални структури се различават само по едно аксиоматично свойство: **симетрия** срещу **антисиметрия**:`,
    axiomsList: [
      String.raw`**Релация на еквивалентност ($\sim$)**: рефлексивна ($a \sim a$), **симетрична** ($a \sim b \implies b \sim a$) и транзитивна ($a \sim b,\ b \sim c \implies a \sim c$).`,
      String.raw`**Частична наредба ($\preceq$)**: рефлексивна ($a \preceq a$), **антисиметрична** ($a \preceq b$ и $b \preceq a \implies a = b$) и транзитивна. Примери: $(\mathbb{N}, \mid)$ и $(\mathcal{P}(X), \subseteq)$.`,
      String.raw`**Диаграма на Хасе**: граф, в който $b$ е разположено над $a$ и свързано с него точно когато $b$ **покрива** $a$ ($a \lessdot b$), без да се рисуват примки и транзитивни преки пътища.`,
      String.raw`**Минимални/максимални елементи и решетка**: елементът $m$ е минимален, ако няма строго по-малък от него. Когато всяка двойка има точна горна граница ($\sup$, напр. НОК) и точна долна граница ($\inf$, напр. НОД), наредбата е **решетка**.`,
    ],
    theorem: String.raw`**Фундаментална теорема за релациите на еквивалентност**: Всяка релация на еквивалентност $\sim$ върху множество $A$ поражда **разбиване** на $A$ на непразни, попарно непресичащи се класове на еквивалентност, и обратно: всяко разбиване определя единствена релация на еквивалентност.`,
    proof: [
      {
        step: String.raw`Показваме, че всеки клас $[a]$ е непразен и обединението на всички класове покрива цялото $A$.`,
        formula: String.raw`a \sim a \implies a \in [a] \implies \bigcup_{a \in A} [a] = A`,
        reason: String.raw`Рефлексивността гарантира, че всеки елемент $a \in A$ принадлежи поне на собствения си клас $[a]$.`,
      },
      {
        step: String.raw`Доказваме ключовата лема: ако два класа $[a]$ и $[b]$ имат поне един общ елемент $x$, то те напълно съвпадат.`,
        formula: String.raw`x \in [a] \cap [b] \implies x \sim a \text{ и } x \sim b \implies a \sim b`,
        reason: String.raw`От симетрията получаваме $a \sim x$, а от транзитивността $a \sim x$ и $x \sim b$ дават $a \sim b$.`,
      },
      {
        step: String.raw`От $a \sim b$ следва двустранното включване $[a] = [b]$.`,
        formula: String.raw`y \in [a] \implies y \sim a \text{ и } a \sim b \implies y \sim b \implies y \in [b]`,
        reason: String.raw`Аналогично всяко $y \in [b]$ принадлежи на $[a]$, затова два класа или нямат нито един общ елемент, или са напълно еднакви.`,
      },
      {
        step: String.raw`Обратно: при дадено разбиване $A = \bigsqcup_i B_i$ дефинираме $x \sim y \iff \exists i:\ x, y \in B_i$, което директно удовлетворява рефлексивност, симетрия и транзитивност с класове точно $B_i$.`,
        formula: String.raw`\text{Еквивалентности върху } A \quad\longleftrightarrow\quad \text{Разбивания на } A`,
        reason: String.raw`Това взаимно еднозначно съответствие стои в основата на остатъците $\mathbb{Z}_m$, факторгрупите и рационалните числа.`,
      },
    ],
    keyProperties: [
      {
        title: 'Решетка на делителите $(D_n, \mid)$',
        formula: String.raw`\inf(a, b) = \gcd(a, b),\qquad \sup(a, b) = \operatorname{lcm}(a, b)`,
        text: String.raw`Делителите на числото $n$, наредени по делимост, винаги образуват решетка с най-малък елемент $1$ и най-голям елемент $n$.`,
      },
      {
        title: 'Булев куб $(\mathcal{P}(X), \subseteq)$',
        formula: String.raw`|X| = k \implies \text{диаграмата на Хасе е } k\text{-мерен куб с } 2^k \text{ върха}`,
        text: String.raw`Подмножествата на $3$-елементно множество образуват $3D$ куб от $\emptyset$ до $\{1,2,3\}$ с $\inf = \cap$ и $\sup = \cup$.`,
      },
      {
        title: 'Топологично сортиране на крайна частична наредба',
        formula: String.raw`a \preceq b \implies \text{индекс}(a) \le \text{индекс}(b)`,
        text: String.raw`Всяка крайна частична наредба може да се разшири до линейна наредба, което е основата на алгоритмите за планиране на задачи.`,
      },
      {
        title: 'Числа на Бел (брой еквивалентности)',
        formula: String.raw`B_1 = 1,\ B_2 = 2,\ B_3 = 5,\ B_4 = 15`,
        text: String.raw`Броят на различните релации на еквивалентност върху $n$-елементно множество е равен на броя на разбиванията му, известен като $n$-тото число на Бел.`,
      },
    ],
    examples: [
      String.raw`**Класове по модул $3$**: Релацията $a \equiv b \pmod 3$ върху $\mathbb{Z}$ е еквивалентност и разбива целите числа на точно **$3$** непресичащи се класа: $[0] = \{\dots,-3,0,3,6,\dots\}$, $[1] = \{\dots,-2,1,4,7,\dots\}$ и $[2] = \{\dots,-1,2,5,8,\dots\}$.`,
      String.raw`**Диаграма на Хасе за делителите на $12$**: $D_{12} = \{1, 2, 3, 4, 6, 12\}$. Покриващите ребра са $1 \lessdot 2$, $1 \lessdot 3$, $2 \lessdot 4$, $2 \lessdot 6$, $3 \lessdot 6$, $4 \lessdot 12$ и $6 \lessdot 12$. Ребро $1 \to 6$ **не се рисува**, защото минава транзитивно през $2$ и $3$.`,
    ],
    exercises: [
      {
        question: String.raw`Изброи всички покриващи ребра в диаграмата на Хасе на $(D_{18}, \mid)$ и намери $\inf(6, 9)$ и $\sup(6, 9)$.`,
        solution: String.raw`Делителите са $D_{18} = \{1, 2, 3, 6, 9, 18\}$. Покриващите ребра са **$1 \lessdot 2,\ 1 \lessdot 3,\ 2 \lessdot 6,\ 3 \lessdot 6,\ 3 \lessdot 9,\ 6 \lessdot 18,\ 9 \lessdot 18$** (общо $7$ ребра). Имаме **$\inf(6, 9) = \gcd(6, 9) = 3$** и **$\sup(6, 9) = \operatorname{lcm}(6, 9) = 18$**.`,
      },
      {
        question: String.raw`Върху $A = \{1, 2, 3, 4, 5, 6\}$ дефинираме $a \sim b \iff a$ и $b$ имат еднакъв брой делители. Намери фактормножеството $A / {\sim}$.`,
        solution: String.raw`Броят на делителите е: $\tau(1)=1$, $\tau(2)=\tau(3)=\tau(5)=2$, $\tau(4)=3$, $\tau(6)=4$. Затова фактормножеството се състои от **$4$** класа: **$\{\{1\},\ \{2, 3, 5\},\ \{4\},\ \{6\}\}$**.`,
      },
    ],
  },
  en: {
    title: 'Equivalence Relations, Partial Orders & Hasse Diagrams',
    history: String.raw`In [[mathematics/discrete/logic-and-sets/sets-relations-and-functions|set theory]], binary relations link pairs of elements, and two special types organize all of mathematics and computer science. **Equivalence relations** (such as congruence modulo $m$ or geometric congruence) partition elements into disjoint classes. **Partial orders** (such as divisibility $a \mid b$, subset inclusion $A \subseteq B$, or task dependencies) arrange elements into hierarchies without forcing every pair to be comparable. In **$1926$**, German algebraist **Helmut Hasse** popularized **Hasse diagrams**, stripping away self-loops and transitive shortcuts to reveal the clean skeleton of a poset at a glance.`,
    notation: [
      {
        symbol: String.raw`[a] = \{x \in A \mid x \sim a\}`,
        meaning: String.raw`**Equivalence class** of $a$: all elements in $A$ equivalent to $a$.`,
      },
      {
        symbol: String.raw`A / {\sim} = \{[a] \mid a \in A\}`,
        meaning: String.raw`**Quotient set**: the collection of all distinct equivalence classes forming a partition of $A$.`,
      },
      {
        symbol: String.raw`(P, \preceq)`,
        meaning: String.raw`**Partially ordered set (poset)**: a set $P$ with a reflexive, antisymmetric, and transitive relation $\preceq$.`,
      },
      {
        symbol: String.raw`a \lessdot b`,
        meaning: String.raw`**Covering relation**: $a \prec b$ with no intermediate $c$ satisfying $a \prec c \prec b$, giving precisely the edges of a **Hasse diagram**.`,
      },
    ],
    axiomsAndDefinitions: String.raw`These two foundational structures differ by a single axiom: **symmetry** versus **antisymmetry**:`,
    axiomsList: [
      String.raw`**Equivalence relation ($\sim$)**: reflexive ($a \sim a$), **symmetric** ($a \sim b \implies b \sim a$), and transitive ($a \sim b,\ b \sim c \implies a \sim c$).`,
      String.raw`**Partial order ($\preceq$)**: reflexive ($a \preceq a$), **antisymmetric** ($a \preceq b$ and $b \preceq a \implies a = b$), and transitive. Key examples: $(\mathbb{N}, \mid)$ and $(\mathcal{P}(X), \subseteq)$.`,
      String.raw`**Hasse diagram**: place $b$ above $a$ and draw an edge exactly when $b$ **covers** $a$ ($a \lessdot b$), omitting reflexive loops and transitive shortcuts.`,
      String.raw`**Minimal/maximal elements & lattices**: $m$ is minimal if nothing lies strictly below it. When every pair has a greatest lower bound ($\inf$) and least upper bound ($\sup$), the poset is a **lattice**.`,
    ],
    theorem: String.raw`**Fundamental Theorem of Equivalence Relations**: Every equivalence relation $\sim$ on a set $A$ induces a **partition** of $A$ into nonempty, pairwise disjoint equivalence classes, and conversely every partition defines a unique equivalence relation.`,
    proof: [
      {
        step: String.raw`Show that every class $[a]$ is nonempty and the union of all classes covers all of $A$.`,
        formula: String.raw`a \sim a \implies a \in [a] \implies \bigcup_{a \in A} [a] = A`,
        reason: String.raw`Reflexivity ensures each element $a \in A$ belongs to its own class $[a]$.`,
      },
      {
        step: String.raw`Prove the overlap lemma: if two classes $[a]$ and $[b]$ share any element $x$, then $a \sim b$.`,
        formula: String.raw`x \in [a] \cap [b] \implies x \sim a \text{ and } x \sim b \implies a \sim b`,
        reason: String.raw`Symmetry gives $a \sim x$, and transitivity combines $a \sim x$ with $x \sim b$ into $a \sim b$.`,
      },
      {
        step: String.raw`Deduce from $a \sim b$ that $[a] = [b]$, so distinct classes are completely disjoint.`,
        formula: String.raw`y \in [a] \implies y \sim a \text{ and } a \sim b \implies y \sim b \implies y \in [b]`,
        reason: String.raw`By the same step, every $y \in [b]$ lies in $[a]$, so any two classes are either identical or disjoint.`,
      },
      {
        step: String.raw`Conversely, given a partition $A = \bigsqcup_i B_i$, defining $x \sim y \iff \exists i:\ x, y \in B_i$ yields a reflexive, symmetric, transitive relation whose classes are exactly $B_i$.`,
        formula: String.raw`\text{Equivalence relations on } A \quad\longleftrightarrow\quad \text{Partitions of } A`,
        reason: String.raw`This bijection underpins modular arithmetic $\mathbb{Z}_m$, quotient groups, and rational numbers.`,
      },
    ],
    keyProperties: [
      {
        title: 'Divisor Lattice $(D_n, \mid)$',
        formula: String.raw`\inf(a, b) = \gcd(a, b),\qquad \sup(a, b) = \operatorname{lcm}(a, b)`,
        text: String.raw`Divisors of $n$ ordered by divisibility always form a lattice bounded by $1$ at the bottom and $n$ at the top.`,
      },
      {
        title: 'Boolean Hypercube $(\mathcal{P}(X), \subseteq)$',
        formula: String.raw`|X| = k \implies \text{Hasse diagram is a } k\text{-cube with } 2^k \text{ vertices}`,
        text: String.raw`Subsets of a $3$-element set form a 3D cube from $\emptyset$ to $\{1, 2, 3\}$ with $\inf = \cap$ and $\sup = \cup$.`,
      },
      {
        title: 'Topological Sorting of Finite Posets',
        formula: String.raw`a \preceq b \implies \text{index}(a) \le \text{index}(b)`,
        text: String.raw`Every finite partial order extends to a linear order, powering build systems and task schedulers.`,
      },
      {
        title: 'Bell Numbers (Counting Equivalences)',
        formula: String.raw`B_1 = 1,\ B_2 = 2,\ B_3 = 5,\ B_4 = 15`,
        text: String.raw`The number of equivalence relations on an $n$-element set equals its number of partitions, known as the $n$-th Bell number.`,
      },
    ],
    examples: [
      String.raw`**Residue classes modulo $3$**: Congruence $a \equiv b \pmod 3$ partitions $\mathbb{Z}$ into **$3$** disjoint classes: $[0] = \{\dots,-3,0,3,6,\dots\}$, $[1] = \{\dots,-2,1,4,7,\dots\}$, and $[2] = \{\dots,-1,2,5,8,\dots\}$.`,
      String.raw`**Hasse diagram of divisors of $12$**: $D_{12} = \{1, 2, 3, 4, 6, 12\}$ has $7$ covering edges ($1 \lessdot 2, 1 \lessdot 3, 2 \lessdot 4, 2 \lessdot 6, 3 \lessdot 6, 4 \lessdot 12, 6 \lessdot 12$). Edge $1 \to 6$ is omitted because it follows transitively via $2$ or $3$.`,
    ],
    exercises: [
      {
        question: String.raw`List all covering edges in the Hasse diagram of $(D_{18}, \mid)$ and compute $\inf(6, 9)$ and $\sup(6, 9)$.`,
        solution: String.raw`The divisors are $D_{18} = \{1, 2, 3, 6, 9, 18\}$ with **$7$** covering edges: **$1 \lessdot 2,\ 1 \lessdot 3,\ 2 \lessdot 6,\ 3 \lessdot 6,\ 3 \lessdot 9,\ 6 \lessdot 18,\ 9 \lessdot 18$**. We have **$\inf(6, 9) = \gcd(6, 9) = 3$** and **$\sup(6, 9) = \operatorname{lcm}(6, 9) = 18$**.`,
      },
      {
        question: String.raw`On $A = \{1, 2, 3, 4, 5, 6\}$, define $a \sim b \iff a$ and $b$ have the same number of divisors. Find the quotient set $A / {\sim}$.`,
        solution: String.raw`Counting divisors gives $\tau(1)=1$, $\tau(2)=\tau(3)=\tau(5)=2$, $\tau(4)=3$, $\tau(6)=4$, so $A / {\sim}$ has **$4$** classes: **$\{\{1\},\ \{2, 3, 5\},\ \{4\},\ \{6\}\}$**.`,
      },
    ],
  },
  interactive: {
    type: 'poset-hasse-lab',
    title: {
      bg: 'Интерактивна лаборатория: диаграма на Хасе на делителите Dₙ и решетка',
      en: 'Interactive Lab: Divisor Poset Hasse Diagram & Lattice',
    },
    intro: {
      bg: 'Изберете число n и два негови делителя a и b, за да разгледате диаграмата на Хасе на (Dₙ, |), да отличите покриващите ребра и да видите точно inf(a, b) = НОД и sup(a, b) = НОК.',
      en: 'Choose n and two divisors a, b to explore the Hasse diagram of (Dₙ, |), inspect covering edges, and highlight inf(a, b) = gcd and sup(a, b) = lcm.',
    },
  },
};
