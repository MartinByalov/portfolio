// Lesson: Sets, Relations, and Functions (BG + EN, sequential natural language)
export default {
  meta: {
    id: 'sets-relations-and-functions',
    order: 2,
    year: 1874,
    yearLabel: { bg: '1874 г.', en: '1874' },
    figure: { bg: 'Георг Кантор', en: 'Georg Cantor' },
    timelineNote: {
      bg: 'Георг Кантор поставя основите на теорията на множествата и показва, че чрез взаимно еднозначни съответствия можем да сравняваме дори безкрайни множества.',
      en: 'Georg Cantor lays the foundations of set theory and shows that one-to-one correspondences let us compare even infinite sets.',
    },
    historyImage: {
      wikiTitle: 'Georg_Cantor',
      caption: {
        bg: 'Георг Кантор (1845 - 1918), създател на съвременната теория на множествата',
        en: 'Georg Cantor (1845 - 1918), founder of modern set theory',
      },
    },
    prerequisites: [
      'mathematics/discrete/logic-and-sets/propositional-logic-and-de-morgan',
      'mathematics/combinatorics/counting-methods/counting-and-pigeonhole-principles',
    ],
    next: ['mathematics/discrete/logic-and-sets/mathematical-induction'],
  },
  bg: {
    title: 'Множества, релации и изображения',
    history: String.raw`В [[mathematics/combinatorics/counting-methods/counting-and-pigeonhole-principles|принципите за преброяване]] вече срещнахме множествата като групи от елементи, а в [[mathematics/analysis/functions/functions-and-graphs|функциите]] видяхме как на всяко входно число съпоставяме един резултат. През **$1874$ г.** немският математик **Георг Кантор** превръща понятието **множество** в общ фундамент на цялата математика. Чрез операциите върху множества, **релациите** между елементи и **изображенията** (функциите) между две множества Кантор показва как да преброяваме всички подмножества и дори да доказваме, че едни безкрайности са строго по-големи от други.`,
    notation: [
      {
        symbol: String.raw`x \in A,\ A \subseteq B`,
        meaning: String.raw`$x \in A$ означава, че елементът $x$ **принадлежи** на множеството $A$. $A \subseteq B$ означава, че $A$ е **подмножество** на $B$: всеки елемент на $A$ се намира и в $B$.`,
      },
      {
        symbol: String.raw`A \cup B,\ A \cap B`,
        meaning: String.raw`**Обединение** ($A \cup B$: елементи в $A$ **или** в $B$) и **сечение** ($A \cap B$: общите елементи в $A$ **и** в $B$), директно съответстващи на логическите $\lor$ и $\land$ от [[mathematics/discrete/logic-and-sets/propositional-logic-and-de-morgan|съжденията]].`,
      },
      {
        symbol: String.raw`A \setminus B`,
        meaning: String.raw`**Разлика на множества**: елементите, които принадлежат на $A$, но **не** принадлежат на $B$.`,
      },
      {
        symbol: String.raw`\mathcal{P}(A)`,
        meaning: String.raw`**Степенно множество** (множество от всички подмножества на $A$), включително празното множество $\emptyset$ и самото $A$.`,
      },
      {
        symbol: String.raw`A \times B`,
        meaning: String.raw`**Декартово произведение**: множеството от всички подредени двойки $(a, b)$, където $a \in A$ и $b \in B$.`,
      },
      {
        symbol: String.raw`f: A \to B`,
        meaning: String.raw`**Изображение (функция)** от множеството $A$ в множеството $B$: правило, което на **всеки** елемент $a \in A$ съпоставя **точно един** елемент $f(a) \in B$.`,
      },
    ],
    axiomsAndDefinitions: String.raw`Всяка връзка между елементите на две множества $A$ и $B$ е подмножество $R \subseteq A \times B$, наречено **релация**. Най-важните свойства на релациите и изображенията са:`,
    axiomsList: [
      String.raw`**Равенство на множества**: две множества $A$ и $B$ са равни ($A = B$) точно когато имат **едни и същи елементи**, тоест едновременно $A \subseteq B$ и $B \subseteq A$. Редът и повторенията нямат значение: $\{1, 2, 2\} = \{2, 1\}$.`,
      String.raw`**Релация на еквивалентност**: релация върху $A$, която е **рефлексивна** ($a \sim a$), **симетрична** ($a \sim b \implies b \sim a$) и **транзитивна** ($a \sim b$ и $b \sim c \implies a \sim c$). Тя разделя $A$ на непресичащи се класове (например остатъците по модул $m$ от [[mathematics/arithmetic/integers/modular-arithmetic|модулната аритметика]]).`,
      String.raw`**Инекция (еднозначност)**: изображение $f: A \to B$, при което различни входове винаги дават различни изходи ($a_1 \neq a_2 \implies f(a_1) \neq f(a_2)$).`,
      String.raw`**Сюрекция и биекция**: $f$ е **сюрекция**, ако всеки елемент на $B$ се достига поне веднъж. Когато $f$ е едновременно **инекция и сюрекция**, то е **биекция** (взаимно еднозначно съответствие по двойки).`,
    ],
    theorem: String.raw`Ако крайното множество $A$ има **$n$** елемента ($|A| = n$), то броят на всички негови подмножества е равен на **$2^n$**, тоест **$|\mathcal{P}(A)| = 2^n$**.`,
    proof: [
      {
        step: String.raw`Подреждаме елементите на множеството $A$ в списък $a_1, a_2, \dots, a_n$ и описваме произволно подмножество $S \subseteq A$ чрез поредица от **$n$** нули и единици.`,
        formula: String.raw`S \longleftrightarrow (b_1, b_2, \dots, b_n), \qquad b_i = \begin{cases} 1, & \text{ако } a_i \in S \\ 0, & \text{ако } a_i \notin S \end{cases}`,
        reason: String.raw`За всеки от $n$-те елемента задаваме един въпрос с два отговора: „влиза ли в подмножеството $S$ ($1$) или остава извън него ($0$)?“`,
      },
      {
        step: String.raw`Проверяваме, че това съответствие между подмножествата $S \in \mathcal{P}(A)$ и двоичните поредици от дължина $n$ е **биекция** (взаимно еднозначно).`,
        formula: String.raw`S_1 \neq S_2 \iff \text{поне един бит } b_i \text{ се различава}`,
        reason: String.raw`Две подмножества са различни точно когато има поне един елемент $a_i$, който е в едното, но не и в другото. Също така всяка поредица от $n$ нули и единици определя точно едно подмножество.`,
      },
      {
        step: String.raw`Тъй като биекцията запазва броя на елементите, достатъчно е да преброим всички двоични поредици с дължина **$n$**.`,
        formula: String.raw`|\mathcal{P}(A)| = \underbrace{2 \cdot 2 \cdots 2}_{n \text{ пъти}} = 2^n`,
        reason: String.raw`По [[mathematics/combinatorics/counting-methods/counting-and-pigeonhole-principles|правилото за умножение]] за всяка от **$n$**-те позиции имаме независимо по **$2$** избора ($0$ или $1$), което дава точно **$2^n$** подмножества.`,
      },
      {
        step: String.raw`Проверяваме граничния случай $n = 0$ ($A = \emptyset$): празното множество има точно **$1$** подмножество, самото $\emptyset$, а формулата дава **$2^0 = 1$**.`,
        formula: String.raw`\mathcal{P}(\emptyset) = \{\emptyset\} \implies |\mathcal{P}(\emptyset)| = 1 = 2^0`,
        reason: String.raw`Твърдението е доказано за всяко крайно множество с $n \ge 0$ елемента.`,
      },
    ],
    keyProperties: [
      {
        title: 'Разпределителен закон за множества',
        formula: String.raw`A \cap (B \cup C) = (A \cap B) \cup (A \cap C)`,
        text: String.raw`Елементът е в $A$ и в поне едно от $B$ или $C$ точно когато е в $A \cap B$ или в $A \cap C$.`,
      },
      {
        title: 'Закони на Де Морган за допълнения',
        formula: String.raw`\overline{A \cup B} = \overline{A} \cap \overline{B}, \qquad \overline{A \cap B} = \overline{A} \cup \overline{B}`,
        text: String.raw`Допълненията на множества повтарят директно [[mathematics/discrete/logic-and-sets/propositional-logic-and-de-morgan|законите на Де Морган]] от логиката.`,
      },
      {
        title: 'Формула за мощност на обединение',
        formula: String.raw`|A \cup B| = |A| + |B| - |A \cap B|`,
        text: String.raw`Когато събираме $|A|$ и $|B|$, общите елементи в $A \cap B$ са преброени **два пъти**, затова ги изваждаме веднъж (виж [[mathematics/combinatorics/counting-methods/inclusion-exclusion-and-derangements|включване и изключване]]).`,
      },
      {
        title: 'Мощност на декартово произведение',
        formula: String.raw`|A \times B| = |A| \cdot |B|`,
        text: String.raw`Ако $A$ има **$3$** елемента, а $B$ има **$4$** елемента, съществуват точно **$3 \cdot 4 = 12$** подредени двойки $(a, b)$.`,
      },
    ],
    examples: [
      String.raw`Нека $A = \{1, 2, 3\}$. Тъй като $|A| =$ **$3$**, степенното множество $\mathcal{P}(A)$ има **$2^3 = 8$** подмножества: $\emptyset$, $\{1\}$, $\{2\}$, $\{3\}$, $\{1, 2\}$, $\{1, 3\}$, $\{2, 3\}$ и $\{1, 2, 3\}$.`,
      String.raw`Изображението $f(x) = x^2$ от $\mathbb{R}$ в $\mathbb{R}$ **не е** инекция, защото $f(-2) = f(2) = 4$, и **не е** сюрекция, защото отрицателните числа (например $-1$) нямат реален корен. Същата формула $f: [0, +\infty) \to [0, +\infty)$ вече е **биекция**, с обратна функция $f^{-1}(y) = \sqrt{y}$.`,
    ],
    exercises: [
      {
        question: String.raw`Дадени са $A = \{1, 2, 3, 4\}$ и $B = \{3, 4, 5, 6\}$. Намери $A \cup B$, $A \cap B$, $A \setminus B$ и провери $|A \cup B| = |A| + |B| - |A \cap B|$.`,
        solution: String.raw`Имаме **$A \cup B = \{1, 2, 3, 4, 5, 6\}$** (**$6$** елемента), **$A \cap B = \{3, 4\}$** (**$2$** елемента) и **$A \setminus B = \{1, 2\}$**. Проверка: $|A| + |B| - |A \cap B| = 4 + 4 - 2 =$ **$6$** $= |A \cup B|$.`,
      },
      {
        question: String.raw`Колко непразни подмножества има множество с $5$ елемента?`,
        solution: String.raw`Всички подмножества на множество с **$5$** елемента са **$2^5 = 32$**. Изваждаме единственото празно множество $\emptyset$ и получаваме **$32 - 1 = 31$** непразни подмножества.`,
      },
    ],
  },
  en: {
    title: 'Sets, Relations, and Functions',
    history: String.raw`In [[mathematics/combinatorics/counting-methods/counting-and-pigeonhole-principles|counting principles]] we met sets as collections of items, and in [[mathematics/analysis/functions/functions-and-graphs|functions]] we matched each input number to one output. In **$1874$**, German mathematician **Georg Cantor** turned the concept of a **set** into a unified foundation for all of mathematics. Through set operations, **relations** between elements, and **functions** mapping one set to another, Cantor showed how to count all subsets of a set and even proved that some infinities are strictly larger than others.`,
    notation: [
      {
        symbol: String.raw`x \in A,\ A \subseteq B`,
        meaning: String.raw`$x \in A$ means element $x$ **belongs** to set $A$. $A \subseteq B$ means $A$ is a **subset** of $B$: every element of $A$ is also in $B$.`,
      },
      {
        symbol: String.raw`A \cup B,\ A \cap B`,
        meaning: String.raw`**Union** ($A \cup B$: elements in $A$ **or** $B$) and **intersection** ($A \cap B$: shared elements in $A$ **and** $B$), directly mirroring $\lor$ and $\land$ in [[mathematics/discrete/logic-and-sets/propositional-logic-and-de-morgan|propositional logic]].`,
      },
      {
        symbol: String.raw`A \setminus B`,
        meaning: String.raw`**Set difference**: elements that belong to $A$ but **not** to $B$.`,
      },
      {
        symbol: String.raw`\mathcal{P}(A)`,
        meaning: String.raw`**Power set**: the collection of all subsets of $A$, including the empty set $\emptyset$ and $A$ itself.`,
      },
      {
        symbol: String.raw`A \times B`,
        meaning: String.raw`**Cartesian product**: the set of all ordered pairs $(a, b)$ with $a \in A$ and $b \in B$.`,
      },
      {
        symbol: String.raw`f: A \to B`,
        meaning: String.raw`**Function (mapping)** from set $A$ to set $B$: a rule assigning to **every** element $a \in A$ **exactly one** element $f(a) \in B$.`,
      },
    ],
    axiomsAndDefinitions: String.raw`Any relationship between elements of two sets $A$ and $B$ is a subset $R \subseteq A \times B$ called a **relation**. Four core definitions organize relations and functions:`,
    axiomsList: [
      String.raw`**Set equality**: two sets $A$ and $B$ are equal ($A = B$) when they contain the **exact same elements** ($A \subseteq B$ and $B \subseteq A$). Order and repetition do not matter: $\{1, 2, 2\} = \{2, 1\}$.`,
      String.raw`**Equivalence relation**: a relation on $A$ that is **reflexive** ($a \sim a$), **symmetric** ($a \sim b \implies b \sim a$), and **transitive** ($a \sim b$ and $b \sim c \implies a \sim c$). It partitions $A$ into disjoint classes (like remainders modulo $m$ in [[mathematics/arithmetic/integers/modular-arithmetic|modular arithmetic]]).`,
      String.raw`**Injection (one-to-one)**: a function $f: A \to B$ where distinct inputs always map to distinct outputs ($a_1 \neq a_2 \implies f(a_1) \neq f(a_2)$).`,
      String.raw`**Surjection and bijection**: $f$ is **surjective** (onto) if every element of $B$ is hit at least once. A function that is both **injective and surjective** is a **bijection** (an exact one-to-one pairing).`,
    ],
    theorem: String.raw`If a finite set $A$ has **$n$** elements ($|A| = n$), then the number of all subsets of $A$ is **$2^n$**, that is **$|\mathcal{P}(A)| = 2^n$**.`,
    proof: [
      {
        step: String.raw`List the elements of $A$ in order as $a_1, a_2, \dots, a_n$ and encode any subset $S \subseteq A$ as a string of **$n$** zeros and ones.`,
        formula: String.raw`S \longleftrightarrow (b_1, b_2, \dots, b_n), \qquad b_i = \begin{cases} 1, & \text{if } a_i \in S \\ 0, & \text{if } a_i \notin S \end{cases}`,
        reason: String.raw`For each element $a_i$ we record one yes-or-no decision: is $a_i$ included in $S$ ($1$) or left out ($0$)?`,
      },
      {
        step: String.raw`Verify that this correspondence between subsets $S \in \mathcal{P}(A)$ and binary strings of length $n$ is a **bijection**.`,
        formula: String.raw`S_1 \neq S_2 \iff \text{at least one bit } b_i \text{ differs}`,
        reason: String.raw`Two subsets differ precisely when at least one element $a_i$ belongs to one and not the other. Conversely, every string of $n$ bits defines a unique subset.`,
      },
      {
        step: String.raw`Because a bijection preserves set size, it suffices to count all binary strings of length **$n$**.`,
        formula: String.raw`|\mathcal{P}(A)| = \underbrace{2 \cdot 2 \cdots 2}_{n \text{ factors}} = 2^n`,
        reason: String.raw`By the [[mathematics/combinatorics/counting-methods/counting-and-pigeonhole-principles|multiplication rule]], each of the **$n$** slots has **$2$** independent choices ($0$ or $1$), producing exactly **$2^n$** subsets.`,
      },
      {
        step: String.raw`Check the empty boundary case $n = 0$ ($A = \emptyset$): the empty set has exactly **$1$** subset, namely $\emptyset$ itself, matching **$2^0 = 1$**.`,
        formula: String.raw`\mathcal{P}(\emptyset) = \{\emptyset\} \implies |\mathcal{P}(\emptyset)| = 1 = 2^0`,
        reason: String.raw`The formula therefore holds for every finite set with $n \ge 0$ elements.`,
      },
    ],
    keyProperties: [
      {
        title: 'Distributive law for sets',
        formula: String.raw`A \cap (B \cup C) = (A \cap B) \cup (A \cap C)`,
        text: String.raw`An element lies in $A$ and in at least one of $B$ or $C$ precisely when it lies in $A \cap B$ or in $A \cap C$.`,
      },
      {
        title: 'De Morgan’s laws for complements',
        formula: String.raw`\overline{A \cup B} = \overline{A} \cap \overline{B}, \qquad \overline{A \cap B} = \overline{A} \cup \overline{B}`,
        text: String.raw`Set complements mirror [[mathematics/discrete/logic-and-sets/propositional-logic-and-de-morgan|De Morgan’s laws]] from propositional logic.`,
      },
      {
        title: 'Size of a union',
        formula: String.raw`|A \cup B| = |A| + |B| - |A \cap B|`,
        text: String.raw`Adding $|A|$ and $|B|$ counts elements in the overlap $A \cap B$ **twice**, so subtracting $|A \cap B|$ once restores the exact count (see [[mathematics/combinatorics/counting-methods/inclusion-exclusion-and-derangements|inclusion-exclusion]]).`,
      },
      {
        title: 'Size of a Cartesian product',
        formula: String.raw`|A \times B| = |A| \cdot |B|`,
        text: String.raw`If $A$ has **$3$** elements and $B$ has **$4$** elements, there are exactly **$3 \cdot 4 = 12$** ordered pairs $(a, b)$.`,
      },
    ],
    examples: [
      String.raw`Let $A = \{1, 2, 3\}$. Since $|A| =$ **$3$**, the power set $\mathcal{P}(A)$ has **$2^3 = 8$** subsets: $\emptyset$, $\{1\}$, $\{2\}$, $\{3\}$, $\{1, 2\}$, $\{1, 3\}$, $\{2, 3\}$, and $\{1, 2, 3\}$.`,
      String.raw`The mapping $f(x) = x^2$ from $\mathbb{R}$ to $\mathbb{R}$ is **not** injective because $f(-2) = f(2) = 4$, and **not** surjective because negative numbers like $-1$ have no real square root. Restricted to $f: [0, +\infty) \to [0, +\infty)$, it becomes a **bijection** with inverse $f^{-1}(y) = \sqrt{y}$.`,
    ],
    exercises: [
      {
        question: String.raw`Given $A = \{1, 2, 3, 4\}$ and $B = \{3, 4, 5, 6\}$, find $A \cup B$, $A \cap B$, $A \setminus B$, and verify $|A \cup B| = |A| + |B| - |A \cap B|$.`,
        solution: String.raw`We obtain **$A \cup B = \{1, 2, 3, 4, 5, 6\}$** (**$6$** elements), **$A \cap B = \{3, 4\}$** (**$2$** elements), and **$A \setminus B = \{1, 2\}$**. Check: $|A| + |B| - |A \cap B| = 4 + 4 - 2 =$ **$6$** $= |A \cup B|$.`,
      },
      {
        question: String.raw`How many nonempty subsets does a set of $5$ elements have?`,
        solution: String.raw`A **$5$**-element set has **$2^5 = 32$** subsets in total. Removing the single empty set $\emptyset$ leaves **$32 - 1 = 31$** nonempty subsets.`,
      },
    ],
  },
  interactive: {
    type: 'set-venn-lab',
    title: {
      bg: 'Диаграма на Вен и операции с множества',
      en: 'Venn Diagram and Set Operations Explorer',
    },
    intro: {
      bg: String.raw`Избери елементите на множествата $A$ и $B$ от $\{1, 2, 3, 4, 5, 6\}$, за да видиш диаграмата на Вен, $A \cup B$, $A \cap B$, $A \setminus B$ и броя на подмножествата $|\mathcal{P}(A)| = 2^{|A|}$.`,
      en: String.raw`Toggle elements in sets $A$ and $B$ from $\{1, 2, 3, 4, 5, 6\}$ to inspect the Venn diagram, $A \cup B$, $A \cap B$, $A \setminus B$, and the power set count $|\mathcal{P}(A)| = 2^{|A|}$.`,
    },
  },
};
