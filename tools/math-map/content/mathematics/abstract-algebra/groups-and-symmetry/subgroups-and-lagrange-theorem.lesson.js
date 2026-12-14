// Lesson: Subgroups and Lagrange's Theorem (BG + EN, sequential natural language)
export default {
  meta: {
    id: 'subgroups-and-lagrange-theorem',
    order: 2,
    year: 1770,
    yearLabel: { bg: '1770 г.', en: '1770' },
    figure: { bg: 'Жозеф-Луи Лагранж', en: 'Joseph-Louis Lagrange' },
    timelineNote: {
      bg: 'Жозеф-Луи Лагранж доказва, че броят на стойностите на функция при пермутации винаги дели факториела n!, полагайки основите на теоремата на Лагранж за подгрупите.',
      en: 'Joseph-Louis Lagrange proves that the number of values taken by a function under permutations always divides n!, founding Lagrange’s Theorem for subgroups.',
    },
    historyImage: {
      wikiTitle: 'Joseph-Louis_Lagrange',
      caption: {
        bg: 'Жозеф-Луи Лагранж (1736 - 1813), открил през 1770 г. фундаменталния закон за делимостта на редовете на подгрупите',
        en: 'Joseph-Louis Lagrange (1736 - 1813), who discovered the fundamental divisibility law of subgroup orders in 1770',
      },
    },
    prerequisites: [
      'mathematics/abstract-algebra/groups-and-symmetry/groups-and-symmetry',
      'mathematics/arithmetic/integers/divisibility',
      'mathematics/discrete/number-theory-and-algorithms/fermats-little-theorem',
    ],
    next: ['mathematics/abstract-algebra/groups-and-symmetry/homomorphisms-and-isomorphisms'],
  },
  bg: {
    title: 'Подгрупи и теорема на Лагранж',
    history: String.raw`Вътре в една голяма симетрия често се крият по-малки самостоятелни симетрии: например само завъртанията на триъгълника образуват малка група от **$3$** елемента вътре в **$6$**-елементната група $D_3$. Може ли група с **$12$** елемента да съдържа подгрупа с **$5$** елемента? През **$1770$ г.** **Жозеф-Луи Лагранж** открива поразително просто ограничение: редът на всяка подгрупа винаги **дели точно** реда на цялата група. От тази единствена теорема като мигновено следствие произтичат както [[mathematics/discrete/number-theory-and-algorithms/fermats-little-theorem|малката теорема на Ферма]], така и класификацията на всички крайни групи с прост ред.`,
    notation: [
      {
        symbol: String.raw`H \le G`,
        meaning: String.raw`**Подгрупа $H$ на групата $G$**: непразно подмножество $H \subseteq G$, което само по себе си е [[mathematics/abstract-algebra/groups-and-symmetry/groups-and-symmetry|група]] спрямо същата операция на $G$.`,
      },
      {
        symbol: String.raw`gH = \{g \circ h \mid h \in H\}`,
        meaning: String.raw`**Ляв съседен клас** на подгрупата $H$ с представител $g \in G$: получава се, като умножим отляво всички елементи на $H$ с фиксирания елемент $g$.`,
      },
      {
        symbol: String.raw`[G : H]`,
        meaning: String.raw`**Индекс на $H$ в $G$**: броят на различните леви съседни класове на $H$ в $G$.`,
      },
      {
        symbol: String.raw`\langle a \rangle`,
        meaning: String.raw`**Циклична подгрупа, породена от $a$**: множеството от всички степени $\{e, a, a^2, \dots, a^{k-1}\}$, където $k = \operatorname{ord}(a)$ е най-малкото положително число с $a^k = e$.`,
      },
      {
        symbol: String.raw`|H| \mid |G|`,
        meaning: String.raw`**Отношение на делимост**: както знаем от урока за [[mathematics/arithmetic/integers/divisibility|делимостта]], редът $|H|$ дели реда $|G|$ без остатък.`,
      },
    ],
    axiomsAndDefinitions: String.raw`За да разберем защо подгрупата разделя цялата група на напълно еднакви по размер парчета, използваме **критерия за подгрупа** и **свойствата на съседните класове**:`,
    axiomsList: [
      String.raw`**Критерий за подгрупа**: непразно подмножество $H \subseteq G$ е подгрупа точно когато за всеки $x, y \in H$ елементът $x \circ y^{-1}$ също принадлежи на $H$ (тоест $H$ съдържа $e$, обратните елементи и произведенията).`,
      String.raw`**Еднакъв размер на съседните класове**: изображението $f(h) = g \circ h$ от $H$ към $gH$ е [[mathematics/discrete/logic-and-sets/sets-relations-and-functions|биекция]], понеже законът за съкращаване гарантира $g h_1 = g h_2 \implies h_1 = h_2$. Следователно всеки съседен клас има точно **$|H|$** елемента.`,
      String.raw`**Покриване на групата**: понеже $e \in H$, всеки елемент $g \in G$ лежи в своя съседен клас $gH$ (тъй като $g = g \circ e \in gH$).`,
      String.raw`**Разбиване на непресичащи се класове**: два съседни класа $g_1 H$ и $g_2 H$ или са **напълно еднакви**, или нямат **нито един общ елемент**.`,
    ],
    theorem: String.raw`**Теорема на Лагранж**: ако $G$ е крайна група и $H$ е подгрупа на $G$, то редът на $H$ дели реда на $G$ и е изпълнено **$|G| = [G : H] \cdot |H|$**. В частност редът на всеки елемент $a \in G$ дели $|G|$, затова за всяко $a \in G$ важи **$a^{|G|} = e$**.`,
    proof: [
      {
        step: String.raw`**Стъпка 1 (Два класа с общ елемент съвпадат)**: допускаме, че два леви съседни класа $g_1 H$ и $g_2 H$ съдържат общ елемент $x$.`,
        formula: String.raw`x = g_1 h_1 = g_2 h_2 \implies g_1 = g_2 (h_2 h_1^{-1})`,
        reason: String.raw`Понеже $H$ е подгрупа, $h_2 h_1^{-1} \in H$. Тогава за всяко $h \in H$ имаме $g_1 h = g_2 (h_2 h_1^{-1} h) \in g_2 H$, тоест $g_1 H \subseteq g_2 H$, а по симетрия и $g_2 H \subseteq g_1 H$, следователно $g_1 H = g_2 H$.`,
      },
      {
        step: String.raw`**Стъпка 2 (Разбиване на $G$ на класове)**: всеки елемент $g \in G$ принадлежи на класа $gH$, а различните класове са попарно непресичащи се.`,
        formula: String.raw`G = g_1 H \sqcup g_2 H \sqcup \cdots \sqcup g_k H`,
        reason: String.raw`Тук $k = [G : H]$ е броят на различните леви съседни класове, които покриват $G$ без застъпване.`,
      },
      {
        step: String.raw`**Стъпка 3 (Преброяване на елементите)**: всеки от тези $k$ класа има точно $|H|$ елемента заради биекцията $h \mapsto g_i h$.`,
        formula: String.raw`|G| = |g_1 H| + |g_2 H| + \cdots + |g_k H| = k \cdot |H| = [G : H] \cdot |H|`,
        reason: String.raw`Събираме броя елементи в непресичащите се парчета и директно получаваме, че $|H|$ дели $|G|$.`,
      },
      {
        step: String.raw`**Стъпка 4 (Следствие за реда на елемент)**: за произволен елемент $a \in G$ цикличната подгрупа $H = \langle a \rangle$ има ред $m = \operatorname{ord}(a)$.`,
        formula: String.raw`m \mid |G| \implies |G| = m \cdot q \implies a^{|G|} = (a^m)^q = e^q = e`,
        reason: String.raw`Приложена към мултипликативната група $\mathbb{Z}_p^{\times}$ от ред $p - 1$, тази формула дава $a^{p-1} \equiv 1 \pmod{p}$, което е малката теорема на Ферма.`,
      },
    ],
    keyProperties: [
      {
        title: 'Групи от прост ред са циклични',
        formula: String.raw`|G| = p \text{ (просто)} \implies G = \langle a \rangle \text{ за всяко } a \ne e`,
        text: String.raw`Единствените делители на просто число $p$ са **$1$** и **$p$**. Подгрупата $\langle a \rangle$ за $a \ne e$ има ред над **$1$**, затова трябва да съвпада с цялата група $G$.`,
      },
      {
        title: 'Обратното на Лагранж не винаги важи',
        formula: String.raw`|A_4| = 12,\quad 6 \mid 12,\quad \text{но } A_4 \text{ няма подгрупа от ред } 6`,
        text: String.raw`Теоремата на Лагранж е необходимо, но не достатъчно условие: делител $d \mid |G|$ не гарантира автоматично съществуването на подгрупа от ред $d$.`,
      },
      {
        title: 'Елегантно доказателство на теоремата на Ферма',
        formula: String.raw`|\mathbb{Z}_p^{\times}| = p - 1 \implies a^{p-1} \equiv 1 \pmod{p}`,
        text: String.raw`[[mathematics/discrete/number-theory-and-algorithms/fermats-little-theorem|Малката теорема на Ферма]] и обобщението на Ойлер $a^{\varphi(n)} \equiv 1 \pmod{n}$ са частни случаи на $a^{|G|} = e$.`,
      },
      {
        title: 'Подгрупи на цикличната група ℤₙ',
        formula: String.raw`H_d = \langle d \rangle \le \mathbb{Z}_n,\quad |H_d| = \frac{n}{d} \text{ за } d \mid n`,
        text: String.raw`В цикличната група $(\mathbb{Z}_n, +_n)$ за всеки делител $d$ на $n$ съществува **точно една** подгрупа от ред $n / d$.`,
      },
    ],
    examples: [
      String.raw`В групата $(\mathbb{Z}_{12}, +_{12})$ от ред **$12$** разглеждаме подгрупата $H = \{0, 4, 8\}$ от ред **$3$**. Съседните класове са $0 + H = \{0, 4, 8\}$, $1 + H = \{1, 5, 9\}$, $2 + H = \{2, 6, 10\}$ и $3 + H = \{3, 7, 11\}$. Те са **$4$** напълно непресичащи се класа по **$3$** елемента, и наистина $12 = 4 \cdot 3$.`,
      String.raw`В диедралната група $D_3$ (ред **$6$**) подгрупата на завъртанията $R = \{e, r, r^2\}$ има ред **$3$** и индекс **$2$**. Нейните два съседни класа са самите завъртания $R = \{e, r, r^2\}$ и трите отражения $s R = \{s, s r, s r^2\}$. По теоремата на Лагранж $D_3$ не може да има подгрупа с **$4$** или **$5$** елемента.`,
    ],
    exercises: [
      {
        question: String.raw`Какви са всички възможни редове на подгрупи на група $G$ с ред $|G| = 15$?`,
        solution: String.raw`По теоремата на Лагранж редът на всяка подгрупа дели **$15$**. Делителите на **$15$** са **$1, 3, 5$** и **$15$**, така че само тези четири стойности са възможни.`,
      },
      {
        question: String.raw`В групата $(\mathbb{Z}_{10}, +_{10})$ намери подгрупата $H = \langle 2 \rangle$ и изпиши всички нейни съседни класове.`,
        solution: String.raw`Породената от **$2$** подгрупа е $H = \{0, 2, 4, 6, 8\}$ с ред **$5$**. Индексът е $10 / 5 =$ **$2$**, така че има само два съседни класа: четните остатъци $0 + H = \{0, 2, 4, 6, 8\}$ и нечетните остатъци $1 + H = \{1, 3, 5, 7, 9\}$.`,
      },
    ],
  },
  en: {
    title: 'Subgroups and Lagrange’s Theorem',
    history: String.raw`Inside a large symmetry group we often find smaller self-contained symmetries: for example, the rotations of a triangle form a **$3$**-element group inside the **$6$**-element group $D_3$. Could a **$12$**-element group contain a **$5$**-element subgroup? In **$1770$**, **Joseph-Louis Lagrange** uncovered a striking structural restriction: the order of every subgroup always **divides** the order of the parent group. From this single theorem follow both [[mathematics/discrete/number-theory-and-algorithms/fermats-little-theorem|Fermat’s Little Theorem]] and the classification of all finite groups of prime order.`,
    notation: [
      {
        symbol: String.raw`H \le G`,
        meaning: String.raw`**Subgroup $H$ of $G$**: a nonempty subset $H \subseteq G$ that forms a [[mathematics/abstract-algebra/groups-and-symmetry/groups-and-symmetry|group]] in its own right under the same operation as $G$.`,
      },
      {
        symbol: String.raw`gH = \{g \circ h \mid h \in H\}`,
        meaning: String.raw`**Left coset** of $H$ with representative $g \in G$: obtained by multiplying every element of $H$ on the left by the fixed element $g$.`,
      },
      {
        symbol: String.raw`[G : H]`,
        meaning: String.raw`**Index of $H$ in $G$**: the number of distinct left cosets of $H$ inside $G$.`,
      },
      {
        symbol: String.raw`\langle a \rangle`,
        meaning: String.raw`**Cyclic subgroup generated by $a$**: the set of powers $\{e, a, a^2, \dots, a^{k-1}\}$, where $k = \operatorname{ord}(a)$ is the smallest positive integer with $a^k = e$.`,
      },
      {
        symbol: String.raw`|H| \mid |G|`,
        meaning: String.raw`**Divisibility relation**: as studied in [[mathematics/arithmetic/integers/divisibility|divisibility]], the order $|H|$ divides $|G|$ with zero remainder.`,
      },
    ],
    axiomsAndDefinitions: String.raw`To see why a subgroup slices the entire group into equal-sized pieces, we rely on the **subgroup test** and the **partition properties of cosets**:`,
    axiomsList: [
      String.raw`**Subgroup criterion**: a nonempty subset $H \subseteq G$ is a subgroup if and only if $x \circ y^{-1} \in H$ for all $x, y \in H$ (ensuring $e \in H$, inverses, and closure).`,
      String.raw`**Equal coset sizes**: the map $f(h) = g \circ h$ from $H$ to $gH$ is a [[mathematics/discrete/logic-and-sets/sets-relations-and-functions|bijection]], since cancellation gives $g h_1 = g h_2 \implies h_1 = h_2$. Thus every coset has exactly **$|H|$** elements.`,
      String.raw`**Covering property**: because $e \in H$, every element $g \in G$ lies in its own coset $gH$ (since $g = g \circ e \in gH$).`,
      String.raw`**Disjoint partition**: any two left cosets $g_1 H$ and $g_2 H$ are either **identical** or completely **disjoint**.`,
    ],
    theorem: String.raw`**Lagrange’s Theorem**: if $G$ is a finite group and $H$ is a subgroup of $G$, then the order of $H$ divides the order of $G$, and **$|G| = [G : H] \cdot |H|$**. In particular, the order of every element $a \in G$ divides $|G|$, so **$a^{|G|} = e$** for every $a \in G$.`,
    proof: [
      {
        step: String.raw`**Step 1 (Overlapping cosets coincide)**: suppose two left cosets $g_1 H$ and $g_2 H$ share a common element $x$.`,
        formula: String.raw`x = g_1 h_1 = g_2 h_2 \implies g_1 = g_2 (h_2 h_1^{-1})`,
        reason: String.raw`Since $H$ is a subgroup, $h_2 h_1^{-1} \in H$. Then for every $h \in H$, $g_1 h = g_2 (h_2 h_1^{-1} h) \in g_2 H$, giving $g_1 H \subseteq g_2 H$, and symmetrically $g_2 H \subseteq g_1 H$, so $g_1 H = g_2 H$.`,
      },
      {
        step: String.raw`**Step 2 (Partitioning $G$ into cosets)**: every element $g \in G$ belongs to $gH$, and distinct cosets are pairwise disjoint.`,
        formula: String.raw`G = g_1 H \sqcup g_2 H \sqcup \cdots \sqcup g_k H`,
        reason: String.raw`Here $k = [G : H]$ is the number of distinct left cosets covering $G$ without overlap.`,
      },
      {
        step: String.raw`**Step 3 (Counting elements)**: each of the $k$ cosets contains exactly $|H|$ elements via the bijection $h \mapsto g_i h$.`,
        formula: String.raw`|G| = |g_1 H| + |g_2 H| + \cdots + |g_k H| = k \cdot |H| = [G : H] \cdot |H|`,
        reason: String.raw`Summing the sizes of these disjoint pieces immediately proves that $|H|$ divides $|G|$.`,
      },
      {
        step: String.raw`**Step 4 (Element order corollary)**: for any $a \in G$, the cyclic subgroup $H = \langle a \rangle$ has order $m = \operatorname{ord}(a)$.`,
        formula: String.raw`m \mid |G| \implies |G| = m \cdot q \implies a^{|G|} = (a^m)^q = e^q = e`,
        reason: String.raw`Applied to the multiplicative group $\mathbb{Z}_p^{\times}$ of order $p - 1$, this gives $a^{p-1} \equiv 1 \pmod{p}$, which is Fermat’s Little Theorem.`,
      },
    ],
    keyProperties: [
      {
        title: 'Groups of prime order are cyclic',
        formula: String.raw`|G| = p \text{ (prime)} \implies G = \langle a \rangle \text{ for every } a \ne e`,
        text: String.raw`The only divisors of a prime $p$ are **$1$** and **$p$**. For any $a \ne e$, the subgroup $\langle a \rangle$ has order greater than **$1$**, so it must equal all of $G$.`,
      },
      {
        title: 'The converse of Lagrange can fail',
        formula: String.raw`|A_4| = 12,\quad 6 \mid 12,\quad \text{yet } A_4 \text{ has no subgroup of order } 6`,
        text: String.raw`Lagrange’s theorem is necessary but not sufficient: a divisor $d \mid |G|$ does not automatically guarantee a subgroup of order $d$.`,
      },
      {
        title: 'Instant proof of Fermat’s Little Theorem',
        formula: String.raw`|\mathbb{Z}_p^{\times}| = p - 1 \implies a^{p-1} \equiv 1 \pmod{p}`,
        text: String.raw`Both [[mathematics/discrete/number-theory-and-algorithms/fermats-little-theorem|Fermat’s Little Theorem]] and Euler’s generalization $a^{\varphi(n)} \equiv 1 \pmod{n}$ are special cases of $a^{|G|} = e$.`,
      },
      {
        title: 'Subgroups of the cyclic group ℤₙ',
        formula: String.raw`H_d = \langle d \rangle \le \mathbb{Z}_n,\quad |H_d| = \frac{n}{d} \text{ for } d \mid n`,
        text: String.raw`Inside $(\mathbb{Z}_n, +_n)$, every divisor $d$ of $n$ determines **exactly one** subgroup of order $n / d$.`,
      },
    ],
    examples: [
      String.raw`In $(\mathbb{Z}_{12}, +_{12})$ of order **$12$**, consider the subgroup $H = \{0, 4, 8\}$ of order **$3$**. Its cosets are $0 + H = \{0, 4, 8\}$, $1 + H = \{1, 5, 9\}$, $2 + H = \{2, 6, 10\}$, and $3 + H = \{3, 7, 11\}$. These form **$4$** disjoint blocks of size **$3$**, confirming $12 = 4 \cdot 3$.`,
      String.raw`In $D_3$ (order **$6$**), the rotation subgroup $R = \{e, r, r^2\}$ has order **$3$** and index **$2$**. Its two cosets are the rotations $R = \{e, r, r^2\}$ and the reflections $s R = \{s, s r, s r^2\}$. By Lagrange’s theorem, $D_3$ cannot have a subgroup of order **$4$** or **$5$**.`,
    ],
    exercises: [
      {
        question: String.raw`What are all possible orders of subgroups of a group $G$ with order $|G| = 15$?`,
        solution: String.raw`By Lagrange’s theorem, the order of any subgroup divides **$15$**. The divisors of **$15$** are **$1, 3, 5$**, and **$15$**, so only those four orders can occur.`,
      },
      {
        question: String.raw`In $(\mathbb{Z}_{10}, +_{10})$, find the subgroup $H = \langle 2 \rangle$ and list all of its cosets.`,
        solution: String.raw`The subgroup generated by **$2$** is $H = \{0, 2, 4, 6, 8\}$ of order **$5$**. Its index is $10 / 5 =$ **$2$**, giving two cosets: the even residues $0 + H = \{0, 2, 4, 6, 8\}$ and the odd residues $1 + H = \{1, 3, 5, 7, 9\}$.`,
      },
    ],
  },
  interactive: {
    type: 'coset-lagrange-lab',
    title: {
      bg: 'Разбиване на съседни класове и теорема на Лагранж',
      en: 'Coset Partition & Lagrange’s Theorem Explorer',
    },
    intro: {
      bg: String.raw`Избери ред $n$ на цикличната група $\mathbb{Z}_n$ и пораждащ елемент $g$, за да видиш как подгрупата $H = \langle g \rangle$ разбива групата на $[G : H]$ еднакви съседни класа.`,
      en: String.raw`Choose the order $n$ of $\mathbb{Z}_n$ and a generator $g$ to watch how the subgroup $H = \langle g \rangle$ tiles the group into $[G : H]$ equal-sized cosets.`,
    },
  },
};
