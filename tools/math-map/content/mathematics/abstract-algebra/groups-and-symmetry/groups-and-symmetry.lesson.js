// Lesson: Groups and Symmetry (BG + EN, sequential natural language)
export default {
  meta: {
    id: 'groups-and-symmetry',
    order: 1,
    year: 1832,
    yearLabel: { bg: '1832 г.', en: '1832' },
    figure: { bg: 'Еварист Галоа', en: 'Évariste Galois' },
    timelineNote: {
      bg: 'Еварист Галоа въвежда понятието група, за да опише симетриите на корените на уравненията и геометричните преобразувания.',
      en: 'Évariste Galois introduces the concept of a group to capture the symmetries of polynomial roots and geometric transformations.',
    },
    historyImage: {
      wikiTitle: 'Évariste_Galois',
      caption: {
        bg: 'Еварист Галоа (1811 - 1832), чиито ръкописи от 1832 г. поставят началото на съвременната теория на групите',
        en: 'Évariste Galois (1811 - 1832), whose 1832 manuscripts launched modern group theory',
      },
    },
    prerequisites: [
      'mathematics/arithmetic/integers/modular-arithmetic',
      'mathematics/discrete/logic-and-sets/sets-relations-and-functions',
      'mathematics/combinatorics/counting-methods/permutations-and-combinations',
    ],
    next: ['mathematics/abstract-algebra/groups-and-symmetry/subgroups-and-lagrange-theorem'],
  },
  bg: {
    title: 'Групи и симетрия',
    history: String.raw`Какво общо имат завъртанията на равностранен триъгълник, събирането на цели числа и разбъркването на кубчето на Рубик? Във всички тези ситуации имаме множество от действия, които можем да изпълняваме едно след друго, всяко действие може да бъде върнато назад, а празното действие не променя нищо. През **$1832$ г.**, едва на **$20$** години, френският математик **Еварист Галоа** нарича такава структура **група**. Оказва се, че вместо да изучаваме числа, матрици и геометрични симетрии поотделно, **теорията на групите** разкрива общите закони, които управляват симетрията в математиката, кристалната решетка на молекулите и физиката на елементарните частици.`,
    notation: [
      {
        symbol: String.raw`(G, \circ)`,
        meaning: String.raw`**Група**: непразно [[mathematics/discrete/logic-and-sets/sets-relations-and-functions|множество]] $G$, снабдено с една двуместна операция $\circ$, която съпоставя на всяка двойка елементи $a, b \in G$ точно един елемент $a \circ b \in G$.`,
      },
      {
        symbol: String.raw`e \in G`,
        meaning: String.raw`**Неутрален (единичен) елемент**: елементът, който не променя нито един друг елемент при операцията ($e \circ a = a \circ e = a$). При събиране това е **$0$**, при умножение е **$1$**, а при симетрии е неподвижното преобразование.`,
      },
      {
        symbol: String.raw`a^{-1}`,
        meaning: String.raw`**Обратен елемент** на $a$: елементът, който „отменя“ действието на $a$, така че $a \circ a^{-1} = a^{-1} \circ a = e$.`,
      },
      {
        symbol: String.raw`|G|`,
        meaning: String.raw`**Ред на групата $G$**: броят на елементите в $G$. Ако $G$ има краен брой елементи, наричаме я **крайна група**.`,
      },
      {
        symbol: String.raw`D_n`,
        meaning: String.raw`**Диедрална група от ред $2n$**: групата на всички **$n$** завъртания и **$n$** осеви отражения, които запазват правилен $n$-ъгълник. Например $D_3$ има **$6$** симетрии на равностранен триъгълник.`,
      },
    ],
    axiomsAndDefinitions: String.raw`Нека $G$ е непразно множество с операция $\circ$, която комбинира всеки два елемента $a, b \in G$ в нов елемент $a \circ b \in G$ (свойство **затвореност**). Наричаме $(G, \circ)$ **група**, ако са изпълнени следните **три аксиоми**:`,
    axiomsList: [
      String.raw`**Асоциативност**: за всички $a, b, c \in G$ е вярно $(a \circ b) \circ c = a \circ (b \circ c)$. Поставянето на скоби при последователни действия не променя крайния резултат.`,
      String.raw`**Съществуване на неутрален елемент**: съществува елемент $e \in G$ такъв, че за всяко $a \in G$ важи $e \circ a = a \circ e = a$.`,
      String.raw`**Съществуване на обратен елемент**: за всяко $a \in G$ съществува елемент $a^{-1} \in G$ такъв, че $a \circ a^{-1} = a^{-1} \circ a = e$.`,
      String.raw`**Комутативна (абелева) група**: ако освен трите аксиоми важи и $a \circ b = b \circ a$ за всички $a, b \in G$, групата се нарича **абелева**. Симетриите на триъгълника $D_3$ показват, че редът на действията може да има значение, затова $D_3$ е **некомутативна** група.`,
    ],
    theorem: String.raw`**Единственост и закон за съкращаване в група**: във всяка група $(G, \circ)$ неутралният елемент $e$ е **единствен**, за всеки елемент $a \in G$ обратният елемент $a^{-1}$ е **единствен**, и всяко уравнение $a \circ x = b$ има **единствено решение** $x = a^{-1} \circ b$. В резултат всеки ред и всеки стълб в таблицата на Кейли съдържа всеки елемент на групата точно веднъж.`,
    proof: [
      {
        step: String.raw`**Стъпка 1 (Единственост на неутралния елемент)**: допускаме, че $e$ и $e'$ са два неутрални елемента в $G$, и пресмятаме произведението $e \circ e'$ по два начина.`,
        formula: String.raw`e = e \circ e' = e'`,
        reason: String.raw`Първото равенство идва от това, че $e'$ е неутрален, а второто идва от това, че $e$ е неутрален. Следователно $e = e'$.`,
      },
      {
        step: String.raw`**Стъпка 2 (Единственост на обратния елемент)**: нека $b$ и $c$ са два обратни елемента на $a$, тоест $b \circ a = e$ и $a \circ c = e$. Използваме асоциативността върху $b \circ a \circ c$.`,
        formula: String.raw`b = b \circ e = b \circ (a \circ c) = (b \circ a) \circ c = e \circ c = c`,
        reason: String.raw`Тъй като $b = c$, всеки елемент на групата притежава точно един обратен елемент $a^{-1}$.`,
      },
      {
        step: String.raw`**Стъпка 3 (Единствено решение на $a \circ x = b$)**: умножаваме двете страни отляво с $a^{-1}$ и прилагаме асоциативността.`,
        formula: String.raw`a \circ x = b \iff a^{-1} \circ (a \circ x) = a^{-1} \circ b \iff (a^{-1} \circ a) \circ x = a^{-1} \circ b \iff x = a^{-1} \circ b`,
        reason: String.raw`Това едновременно доказва закона за ляво съкращаване ($a \circ x = a \circ y \implies x = y$) и гарантира, че в реда на $a$ от таблицата на Кейли всеки елемент $b \in G$ се появява точно веднъж.`,
      },
      {
        step: String.raw`**Стъпка 4 (Обратен на произведение)**: проверяваме как се обръща последователност от две действия $a \circ b$.`,
        formula: String.raw`(a \circ b) \circ (b^{-1} \circ a^{-1}) = a \circ (b \circ b^{-1}) \circ a^{-1} = a \circ e \circ a^{-1} = e \implies (a \circ b)^{-1} = b^{-1} \circ a^{-1}`,
        reason: String.raw`Подобно на обуването на чорапи и обувки, за да върнем две последователни действия, първо отменяме второто, а после първото.`,
      },
    ],
    keyProperties: [
      {
        title: 'Числови примери за абелеви групи',
        formula: String.raw`(\mathbb{Z}, +),\quad (\mathbb{Q} \setminus \{0\}, \cdot),\quad (\mathbb{Z}_n, +_n)`,
        text: String.raw`Целите числа със събиране, ненулевите рационални числа с умножение и остатъците по модул $n$ от [[mathematics/arithmetic/integers/modular-arithmetic|модулната аритметика]] образуват комутативни групи.`,
      },
      {
        title: 'Диедралната група на триъгълника D₃',
        formula: String.raw`r^3 = e,\quad s^2 = e,\quad s \circ r = r^2 \circ s \ne r \circ s`,
        text: String.raw`Тук $r$ е завъртане на **$120^\circ$**, а $s$ е осево отражение. Завъртането след отражение дава различен резултат от отражението след завъртане, затова $D_3$ е най-малката некомутативна група с **$6$** елемента.`,
      },
      {
        title: 'Таблица на Кейли (латински квадрат)',
        formula: String.raw`\forall a, b \in G,\ \exists! x \in G:\ a \circ x = b`,
        text: String.raw`Понеже уравненията $a \circ x = b$ и $y \circ a = b$ имат единствени решения, никой елемент не се повтаря в ред или стълб на таблицата на групата.`,
      },
      {
        title: 'Симетрична група на пермутациите Sₙ',
        formula: String.raw`|S_n| = n!`,
        text: String.raw`Всички [[mathematics/combinatorics/counting-methods/permutations-and-combinations|пермутации]] на $n$ обекта с операцията композиция образуват група от ред **$n!$**. При $n = 3$ тя съвпада с $D_3$ и има **$6$** елемента.`,
      },
    ],
    examples: [
      String.raw`Проверяваме дали $(\mathbb{Z}_4, +_4)$ с елементи $\{0, 1, 2, 3\}$ и събиране по модул **$4$** е група. Събирането по модул **$4$** е затворено и асоциативно, неутралният елемент е **$0$**, а обратните елементи са $-0 = 0$, $-1 = 3$, $-2 = 2$, $-3 = 1$, защото $1 + 3 \equiv 2 + 2 \equiv 0 \pmod{4}$. Следователно $(\mathbb{Z}_4, +_4)$ е абелева група от ред **$4$**.`,
      String.raw`В групата $D_3$ на равностранния триъгълник с върхове **$1, 2, 3$** завъртането $r$ на **$120^\circ$** премества $(1, 2, 3) \to (2, 3, 1)$, а отражението $s$ разменя върховете **$2$** и **$3$**. Прилагаме първо $r$, после $s$: $(1, 2, 3) \xrightarrow{r} (2, 3, 1) \xrightarrow{s} (3, 2, 1)$. В обратен ред, първо $s$, после $r$: $(1, 2, 3) \xrightarrow{s} (1, 3, 2) \xrightarrow{r} (2, 1, 3)$. Тъй като крайните положения са различни, $s \circ r \ne r \circ s$.`,
    ],
    exercises: [
      {
        question: String.raw`Образува ли множеството на естествените числа $(\mathbb{N}, +)$ с операцията събиране група? Обоснови отговора си.`,
        solution: String.raw`Не. Събирането е затворено и асоциативно, но в $\mathbb{N}$ числата **$1, 2, 3, \dots$** нямат противоположни (отрицателни) елементи, които да дадат сума **$0$**. За да получим група, трябва да разширим множеството до целите числа $(\mathbb{Z}, +)$.`,
      },
      {
        question: String.raw`В диедралната група $D_4$ на квадрата ($8$ елемента: завъртания $e, r, r^2, r^3$ на кратни на $90^\circ$ и $4$ отражения) намери обратния елемент на $r$ и обратния елемент на произволно отражение $s$.`,
        solution: String.raw`Завъртането $r$ на **$90^\circ$** се отменя от завъртане на **$270^\circ$**, тоест $r^{-1} =$ **$r^3$**, защото $r \circ r^3 = r^4 = e$. Всяко осево отражение $s$ при повторно прилагане връща квадрата в началното положение ($s^2 = e$), затова **$s^{-1} = s$**.`,
      },
    ],
  },
  en: {
    title: 'Groups and Symmetry',
    history: String.raw`What do rotations of an equilateral triangle, addition of integers, and turns of a Rubik’s cube have in common? In every case we have a collection of actions that can be combined sequentially, every action can be undone, and doing nothing leaves the object unchanged. In **$1832$**, at only **$20$** years old, French mathematician **Évariste Galois** named this structure a **group**. Rather than studying numbers, matrices, and geometric symmetries separately, **group theory** uncovers the universal laws governing symmetry across mathematics, crystal lattices, and particle physics.`,
    notation: [
      {
        symbol: String.raw`(G, \circ)`,
        meaning: String.raw`**Group**: a nonempty [[mathematics/discrete/logic-and-sets/sets-relations-and-functions|set]] $G$ equipped with a binary operation $\circ$ that assigns to every pair $a, b \in G$ a single element $a \circ b \in G$.`,
      },
      {
        symbol: String.raw`e \in G`,
        meaning: String.raw`**Identity element**: the element that leaves every other element unchanged ($e \circ a = a \circ e = a$). It is **$0$** for addition, **$1$** for multiplication, and the do-nothing motion for symmetries.`,
      },
      {
        symbol: String.raw`a^{-1}`,
        meaning: String.raw`**Inverse element** of $a$: the element that undoes the action of $a$, satisfying $a \circ a^{-1} = a^{-1} \circ a = e$.`,
      },
      {
        symbol: String.raw`|G|`,
        meaning: String.raw`**Order of the group $G$**: the number of elements in $G$. When $G$ has finitely many elements, it is a **finite group**.`,
      },
      {
        symbol: String.raw`D_n`,
        meaning: String.raw`**Dihedral group of order $2n$**: all **$n$** rotations and **$n$** reflections preserving a regular $n$-gon. For instance, $D_3$ consists of the **$6$** symmetries of an equilateral triangle.`,
      },
    ],
    axiomsAndDefinitions: String.raw`Let $G$ be a nonempty set with an operation $\circ$ that sends every pair $a, b \in G$ to an element $a \circ b \in G$ (**closure**). We call $(G, \circ)$ a **group** if it satisfies the following **three axioms**:`,
    axiomsList: [
      String.raw`**Associativity**: for all $a, b, c \in G$, $(a \circ b) \circ c = a \circ (b \circ c)$. Regrouping consecutive operations never changes the final result.`,
      String.raw`**Identity element**: there exists an element $e \in G$ such that $e \circ a = a \circ e = a$ for every $a \in G$.`,
      String.raw`**Inverse elements**: for every $a \in G$, there exists an element $a^{-1} \in G$ such that $a \circ a^{-1} = a^{-1} \circ a = e$.`,
      String.raw`**Commutative (abelian) group**: if in addition $a \circ b = b \circ a$ for all $a, b \in G$, the group is called **abelian**. Triangle symmetries $D_3$ show that order can matter, making $D_3$ **non-abelian**.`,
    ],
    theorem: String.raw`**Uniqueness and Cancellation in a Group**: in every group $(G, \circ)$, the identity element $e$ is **unique**, every element $a \in G$ has a **unique inverse** $a^{-1}$, and every equation $a \circ x = b$ has the **unique solution** $x = a^{-1} \circ b$. Consequently, every row and every column of the Cayley table contains each element of the group exactly once.`,
    proof: [
      {
        step: String.raw`**Step 1 (Uniqueness of identity)**: suppose both $e$ and $e'$ act as identity elements in $G$, and evaluate $e \circ e'$ in two ways.`,
        formula: String.raw`e = e \circ e' = e'`,
        reason: String.raw`The first equality holds because $e'$ is an identity, and the second holds because $e$ is an identity. Therefore $e = e'$.`,
      },
      {
        step: String.raw`**Step 2 (Uniqueness of inverses)**: let $b$ and $c$ both be inverses of $a$, so $b \circ a = e$ and $a \circ c = e$. Apply associativity to $b \circ a \circ c$.`,
        formula: String.raw`b = b \circ e = b \circ (a \circ c) = (b \circ a) \circ c = e \circ c = c`,
        reason: String.raw`Since $b = c$, every group element possesses a single well-defined inverse $a^{-1}$.`,
      },
      {
        step: String.raw`**Step 3 (Unique solution to $a \circ x = b$)**: multiply both sides on the left by $a^{-1}$ and regroup using associativity.`,
        formula: String.raw`a \circ x = b \iff a^{-1} \circ (a \circ x) = a^{-1} \circ b \iff (a^{-1} \circ a) \circ x = a^{-1} \circ b \iff x = a^{-1} \circ b`,
        reason: String.raw`This simultaneously proves left cancellation ($a \circ x = a \circ y \implies x = y$) and guarantees that row $a$ of the Cayley table displays every $b \in G$ exactly once.`,
      },
      {
        step: String.raw`**Step 4 (Inverse of a product)**: verify how to undo a composition of two elements $a \circ b$.`,
        formula: String.raw`(a \circ b) \circ (b^{-1} \circ a^{-1}) = a \circ (b \circ b^{-1}) \circ a^{-1} = a \circ e \circ a^{-1} = e \implies (a \circ b)^{-1} = b^{-1} \circ a^{-1}`,
        reason: String.raw`Just like putting on socks and shoes, undoing two consecutive operations requires reversing the second action first and the first action second.`,
      },
    ],
    keyProperties: [
      {
        title: 'Numeric examples of abelian groups',
        formula: String.raw`(\mathbb{Z}, +),\quad (\mathbb{Q} \setminus \{0\}, \cdot),\quad (\mathbb{Z}_n, +_n)`,
        text: String.raw`Integers under addition, nonzero rationals under multiplication, and remainders modulo $n$ from [[mathematics/arithmetic/integers/modular-arithmetic|modular arithmetic]] are all abelian groups.`,
      },
      {
        title: 'Dihedral group of the triangle D₃',
        formula: String.raw`r^3 = e,\quad s^2 = e,\quad s \circ r = r^2 \circ s \ne r \circ s`,
        text: String.raw`Here $r$ is a **$120^\circ$** rotation and $s$ is a reflection. Rotating then reflecting differs from reflecting then rotating, making $D_3$ the smallest non-abelian group with **$6$** elements.`,
      },
      {
        title: 'Cayley table (Latin square property)',
        formula: String.raw`\forall a, b \in G,\ \exists! x \in G:\ a \circ x = b`,
        text: String.raw`Because $a \circ x = b$ and $y \circ a = b$ have unique solutions, no group element can repeat in any row or column of the multiplication table.`,
      },
      {
        title: 'Symmetric group of permutations Sₙ',
        formula: String.raw`|S_n| = n!`,
        text: String.raw`All [[mathematics/combinatorics/counting-methods/permutations-and-combinations|permutations]] of $n$ objects under composition form a group of order **$n!$**. For $n = 3$, it matches $D_3$ with **$6$** elements.`,
      },
    ],
    examples: [
      String.raw`Check whether $(\mathbb{Z}_4, +_4)$ on $\{0, 1, 2, 3\}$ under addition modulo **$4$** is a group. Addition modulo **$4$** is closed and associative, the identity is **$0$**, and inverses are $-0 = 0$, $-1 = 3$, $-2 = 2$, $-3 = 1$, since $1 + 3 \equiv 2 + 2 \equiv 0 \pmod{4}$. Thus $(\mathbb{Z}_4, +_4)$ is an abelian group of order **$4$**.`,
      String.raw`In the triangle symmetry group $D_3$ on vertices **$1, 2, 3$**, let $r$ rotate by **$120^\circ$** ($(1, 2, 3) \to (2, 3, 1)$) and let $s$ swap vertices **$2$** and **$3$**. Doing $r$ then $s$ gives $(1, 2, 3) \xrightarrow{r} (2, 3, 1) \xrightarrow{s} (3, 2, 1)$. Doing $s$ then $r$ gives $(1, 2, 3) \xrightarrow{s} (1, 3, 2) \xrightarrow{r} (2, 1, 3)$. Since the outcomes differ, $s \circ r \ne r \circ s$.`,
    ],
    exercises: [
      {
        question: String.raw`Does the set of natural numbers $(\mathbb{N}, +)$ under addition form a group? Justify your answer.`,
        solution: String.raw`No. Addition is closed and associative, but positive integers **$1, 2, 3, \dots$** have no additive inverses inside $\mathbb{N}$ that sum to **$0$**. We must extend to the integers $(\mathbb{Z}, +)$ to obtain a group.`,
      },
      {
        question: String.raw`In the dihedral group $D_4$ of a square ($8$ symmetries: rotations $e, r, r^2, r^3$ by multiples of $90^\circ$ and $4$ reflections), find the inverse of $r$ and the inverse of any reflection $s$.`,
        solution: String.raw`Rotating by **$90^\circ$** is undone by rotating **$270^\circ$**, so $r^{-1} =$ **$r^3$** because $r \circ r^3 = r^4 = e$. Applying any reflection $s$ twice restores the square ($s^2 = e$), so **$s^{-1} = s$**.`,
      },
    ],
  },
  interactive: {
    type: 'dihedral-symmetry-lab',
    title: {
      bg: 'Симетрии на равностранния триъгълник D₃',
      en: 'Triangle Symmetries & Dihedral Group D₃ Explorer',
    },
    intro: {
      bg: String.raw`Избери две симетрии $a$ и $b$ от групата $D_3$, за да проследиш геометрично композицията $a \circ b$ и да сравниш дали $a \circ b$ съвпада с $b \circ a$.`,
      en: String.raw`Pick two symmetries $a$ and $b$ in $D_3$ to trace the geometric composition $a \circ b$ and test whether $a \circ b$ equals $b \circ a$.`,
    },
  },
};
