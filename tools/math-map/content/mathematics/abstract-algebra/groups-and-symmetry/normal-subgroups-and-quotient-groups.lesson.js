// Lesson: Normal Subgroups and Quotient Groups (BG + EN, sequential plain-language foundation)
export default {
  meta: {
    id: 'normal-subgroups-and-quotient-groups',
    order: 4,
    year: 1870,
    yearLabel: { bg: '1870 г.', en: '1870' },
    figure: { bg: 'Камий Жордан', en: 'Camille Jordan' },
    timelineNote: {
      bg: 'Камий Жордан систематизира нормалните подгрупи, факторгрупите и композиционните редове в трактата си за субституциите и алгебричните уравнения.',
      en: 'Camille Jordan systematizes normal subgroups, quotient groups, and composition series in his treatise on substitutions and algebraic equations.',
    },
    historyImage: {
      wikiTitle: 'Camille_Jordan',
      caption: {
        bg: 'Камий Жордан (1838 - 1922), автор на първия системен учебник по теория на групите и факторгрупите (1870)',
        en: 'Camille Jordan (1838 - 1922), author of the first systematic treatise on groups and quotient structures (1870)',
      },
    },
    prerequisites: [
      'mathematics/abstract-algebra/groups-and-symmetry/subgroups-and-lagrange-theorem',
      'mathematics/abstract-algebra/groups-and-symmetry/homomorphisms-and-isomorphisms',
      'mathematics/arithmetic/integers/modular-arithmetic',
    ],
    next: [
      'mathematics/abstract-algebra/groups-and-symmetry/cyclic-and-permutation-groups',
      'mathematics/abstract-algebra/rings-and-fields/galois-theory-and-solvability',
    ],
  },
  bg: {
    title: 'Нормални подгрупи и факторгрупи',
    history: String.raw`В [[mathematics/arithmetic/integers/modular-arithmetic|модулната аритметика]] слепваме целите числа, които дават един и същ остатък при деление на $n$, и получаваме по-малката група $\mathbb{Z}_n$. Можем ли да направим същото с **произволна група** $G$ и нейна [[mathematics/abstract-algebra/groups-and-symmetry/subgroups-and-lagrange-theorem|подгрупа]] $N$, като превърнем самите съседни класове на $N$ в елементи на нова, „свита“ група $G / N$? Оказва се, че това работи **само когато левите и десните съседни класове съвпадат**. Еварист Галоа забелязва това свойство още през $1831$ г., а през **$1870$ г.** френският математик **Камий Жордан** изгражда цялостната теория на **нормалните подгрупи** и **факторгрупите**, превръщайки ги в основния инструмент за разлагане на сложни групи на по-прости градивни части.`,
    notation: [
      {
        symbol: String.raw`N \trianglelefteq G`,
        meaning: String.raw`**Нормална подгрупа**: подгрупа $N$ на $G$, за която всеки ляв съседен клас съвпада със съответния десен съседен клас, тоест **$g N = N g$** за всяко $g \in G$.`,
      },
      {
        symbol: String.raw`g N g^{-1} = N`,
        meaning: String.raw`**Инвариантност спрямо спрягане**: еквивалентен запис на нормалността, според който за всяко $n \in N$ и всяко $g \in G$ елементът $g n g^{-1}$ остава в $N$.`,
      },
      {
        symbol: String.raw`G / N`,
        meaning: String.raw`**Факторгрупа** (четат се „$G$ по $N$“): множеството на всички съседни класове $\{g N \mid g \in G\}$ с операция умножение на класове $(a N)(b N) = (a b) N$.`,
      },
      {
        symbol: String.raw`[G : N] = |G / N|`,
        meaning: String.raw`**Индекс на подгрупата**: броят на различните съседни класове на $N$ в $G$. При крайна група той е равен на $|G| / |N|$.`,
      },
      {
        symbol: String.raw`\pi : G \to G / N`,
        meaning: String.raw`**Канонична проекция**: естественият [[mathematics/abstract-algebra/groups-and-symmetry/homomorphisms-and-isomorphisms|хомоморфизъм]] $\pi(g) = g N$, който изпраща всеки елемент в неговия съседен клас и има ядро точно $N$.`,
      },
    ],
    axiomsAndDefinitions: String.raw`Да опитаме да дефинираме умножение между два съседни класа $a N$ и $b N$ чрез правилото **$(a N)(b N) = (a b) N$**. За да има смисъл това правило, резултатът **не бива да зависи от избора на представители** $a$ и $b$ в класовете. Точно това изискване отделя нормалните подгрупи от обикновените:`,
    axiomsList: [
      String.raw`**Условие за нормалност**: подгрупата $N \le G$ е нормална ($N \trianglelefteq G$), ако за всяко $g \in G$ и всяко $n \in N$ е изпълнено **$g n g^{-1} \in N$**. Във всяка комутативна (абелева) група **всяка подгрупа е нормална**, защото $g n g^{-1} = g g^{-1} n = n \in N$.`,
      String.raw`**Подгрупа с индекс 2 е винаги нормална**: ако $N$ заема точно половината от групата $G$, има само два леви класа ($N$ и $G \setminus N$) и същите два десни класа, затова $g N = N g$ за всяко $g \in G$.`,
      String.raw`**Ядра и нормални подгрупи са едно и също**: както видяхме при [[mathematics/abstract-algebra/groups-and-symmetry/homomorphisms-and-isomorphisms|хомоморфизмите]], ядрото на всеки хомоморфизъм е нормална подгрупа. Обратно, всяка нормална подгрупа $N \trianglelefteq G$ е ядро на каноничната проекция $\pi(g) = g N$.`,
      String.raw`**Прости групи**: група $G \ne \{e\}$, чиито единствени нормални подгрупи са $\{e\}$ и самата $G$, се нарича **проста група**. Простите групи играят ролята на [[mathematics/arithmetic/integers/primes-and-factorization|простите числа]] в теорията на групите.`,
    ],
    theorem: String.raw`**Теорема за факторгрупата**: нека $N$ е подгрупа на групата $G$. Операцията върху левите съседни класове **$(a N)(b N) = (a b) N$** е коректно дефинирана (не зависи от избора на представители) **тогава и само тогава, когато $N$ е нормална подгрупа ($N \trianglelefteq G$)**. В този случай множеството $G / N$ образува група с неутрален елемент **$e N = N$** и обратен елемент **$(a N)^{-1} = a^{-1} N$**.`,
    proof: [
      {
        step: String.raw`**Стъпка 1 (Достатъчност при $N \trianglelefteq G$)**: допускаме $a_1 N = a_2 N$ и $b_1 N = b_2 N$, тоест съществуват $n_1, n_2 \in N$ с $a_2 = a_1 n_1$ и $b_2 = b_1 n_2$.`,
        formula: String.raw`a_2 b_2 = a_1 n_1 b_1 n_2 = a_1 b_1 \left(b_1^{-1} n_1 b_1\right) n_2`,
        reason: String.raw`Понеже $N$ е нормална, спрягането $n_1' = b_1^{-1} n_1 b_1$ принадлежи на $N$. Затова $n_1' n_2 \in N$, откъдето $a_2 b_2 \in (a_1 b_1) N$ и класовете $(a_2 b_2) N$ и $(a_1 b_1) N$ съвпадат напълно.`,
      },
      {
        step: String.raw`**Стъпка 2 (Необходимост на нормалността)**: допускаме, че правилото $(a N)(b N) = (a b) N$ не зависи от представителите, и вземаме произволни $g \in G$ и $n \in N$.`,
        formula: String.raw`n N = e N \implies (g N)(n N)(g^{-1} N) = (g N)(e N)(g^{-1} N) \implies (g n g^{-1}) N = e N`,
        reason: String.raw`Понеже $n N = e N$, умножаването на $(g N)$ с $(n N)$ и после с $(g^{-1} N)$ дава $(g n g^{-1}) N = (g e g^{-1}) N = e N = N$, откъдето **$g n g^{-1} \in N$**.`,
      },
      {
        step: String.raw`**Стъпка 3 (Асоциативност и неутрален елемент в $G / N$)**: проверяваме груповите аксиоми директно върху представителите.`,
        formula: String.raw`\bigl((a N)(b N)\bigr)(c N) = ((a b) c) N = (a (b c)) N = (a N)\bigl((b N)(c N)\bigr)`,
        reason: String.raw`Асоциативността на $G / N$ се наследява непосредствено от асоциативността на $G$, а класът $N = e N$ удовлетворява $(e N)(a N) = a N = (a N)(e N)$.`,
      },
      {
        step: String.raw`**Стъпка 4 (Обратни елементи и ред на $G / N$)**: за всеки клас $a N$ проверяваме произведението му с $a^{-1} N$.`,
        formula: String.raw`(a N)(a^{-1} N) = (a a^{-1}) N = e N = N,\qquad |G / N| = \frac{|G|}{|N|}`,
        reason: String.raw`Всеки съседен клас има обратен клас, следователно $G / N$ е група. По [[mathematics/abstract-algebra/groups-and-symmetry/subgroups-and-lagrange-theorem|теоремата на Лагранж]] броят на елементите ѝ е точно $|G| / |N|$.`,
      },
    ],
    keyProperties: [
      {
        title: 'Остатъците $\mathbb{Z}_n$ като факторгрупа',
        formula: String.raw`\mathbb{Z} / n\mathbb{Z} \cong \mathbb{Z}_n`,
        text: String.raw`Цялата [[mathematics/arithmetic/integers/modular-arithmetic|модулна аритметика]] е просто факторгрупата на целите числа $\mathbb{Z}$ по нормалната подгрупа $n\mathbb{Z}$ от кратни на $n$.`,
      },
      {
        title: 'Завъртанията в диедралната група $D_n$',
        formula: String.raw`R_n = \langle r \rangle \trianglelefteq D_n,\qquad D_n / R_n \cong \mathbb{Z}_2`,
        text: String.raw`Подгрупата на завъртанията $R_n$ има индекс **$2$** в $D_n$, затова е нормална, а факторгрупата различава само „запазва ориентацията“ от „обръща ориентацията“.`,
      },
      {
        title: 'Пример за ненормална подгрупа',
        formula: String.raw`H = \{e, s\} \not\trianglelefteq D_3,\qquad r s r^{-1} = r^2 s \notin H`,
        text: String.raw`Отражението $s$ на равностранен триъгълник не поражда нормална подгрупа, защото завъртането премества оста на отражение в друга ос.`,
      },
      {
        title: 'Разрешими групи и теория на Галоа',
        formula: String.raw`\{e\} = G_0 \trianglelefteq G_1 \trianglelefteq \dots \trianglelefteq G_m = G`,
        text: String.raw`В [[mathematics/abstract-algebra/rings-and-fields/galois-theory-and-solvability|теорията на Галоа]] едно полиномно уравнение е разрешимо в радикали точно когато групата му има верига от нормални подгрупи с комутативни факторгрупи $G_{i+1} / G_i$.`,
      },
    ],
    examples: [
      String.raw`В групата $(\mathbb{Z}_{12}, +_{12})$ разглеждаме нормалната подгрупа $N = \{0, 4, 8\}$ (кратните на **$4$**). Нейните съседни класове са четири на брой: $0 + N = \{0, 4, 8\}$, $1 + N = \{1, 5, 9\}$, $2 + N = \{2, 6, 10\}$ и $3 + N = \{3, 7, 11\}$. Ако съберем кой да е представител от $1 + N$ (например $5$) с кой да е от $2 + N$ (например $10$), получаваме $5 + 10 \equiv 3 \pmod{12}$, което винаги попада в класа **$3 + N$**. Затова $\mathbb{Z}_{12} / \{0, 4, 8\} \cong \mathbb{Z}_4$.`,
      String.raw`В групата на симетриите на равностранен триъгълник $D_3$ (ред **$6$**) подгрупата на завъртанията $R = \{e, r, r^2\}$ (ред **$3$**) е нормална, защото има индекс $6 / 3 =$ **$2$**. Двата класа са $R$ (завъртания) и $s R = \{s, s r, s r^2\}$ (отражения). Умножението на две отражения винаги дава завъртане, точно както $1 + 1 \equiv 0 \pmod{2}$ в $\mathbb{Z}_2$.`,
    ],
    exercises: [
      {
        question: String.raw`Изброй всички съседни класове на подгрупата $N = \{0, 3, 6, 9\}$ в $\mathbb{Z}_{12}$ и определи на коя позната група е изоморфна факторгрупата $\mathbb{Z}_{12} / N$.`,
        solution: String.raw`Подгрупата $N$ има размер **$4$**, затова броят на съседните класове е $12 / 4 =$ **$3$**: $0 + N = \{0, 3, 6, 9\}$, $1 + N = \{1, 4, 7, 10\}$ и $2 + N = \{2, 5, 8, 11\}$. Тъй като класът $1 + N$ поражда всичките три класа чрез събиране, факторгрупата е изоморфна на **$\mathbb{Z}_3$**.`,
      },
      {
        question: String.raw`Обясни защо центърът $Z(G) = \{z \in G \mid z g = g z \text{ за всяко } g \in G\}$ на всяка група $G$ винаги е нормална подгрупа на $G$.`,
        solution: String.raw`Вземаме произволен елемент $z \in Z(G)$ и произволен $g \in G$. Понеже $z$ комутира с $g$, имаме $g z g^{-1} = z g g^{-1} = z \in Z(G)$. Условието за нормалност е изпълнено за всички $g$ и $z$, следователно **$Z(G) \trianglelefteq G$**.`,
      },
    ],
  },
  en: {
    title: 'Normal Subgroups and Quotient Groups',
    history: String.raw`In [[mathematics/arithmetic/integers/modular-arithmetic|modular arithmetic]], we glue together all integers sharing the same remainder modulo $n$ to form the smaller group $\mathbb{Z}_n$. Can we do the same for an **arbitrary group** $G$ and a [[mathematics/abstract-algebra/groups-and-symmetry/subgroups-and-lagrange-theorem|subgroup]] $N$, turning the cosets of $N$ themselves into elements of a compressed group $G / N$? It turns out this works **if and only if every left coset matches its corresponding right coset**. Évariste Galois noticed this invariance in $1831$, and in **$1870$** French mathematician **Camille Jordan** built the full theory of **normal subgroups** and **quotient groups**, making them the primary lens for decomposing complex groups into simpler building blocks.`,
    notation: [
      {
        symbol: String.raw`N \trianglelefteq G`,
        meaning: String.raw`**Normal subgroup**: a subgroup $N$ of $G$ whose left and right cosets coincide for every element, meaning **$g N = N g$** for all $g \in G$.`,
      },
      {
        symbol: String.raw`g N g^{-1} = N`,
        meaning: String.raw`**Invariance under conjugation**: equivalent characterization of normality stating that for every $n \in N$ and $g \in G$, the conjugate $g n g^{-1}$ remains inside $N$.`,
      },
      {
        symbol: String.raw`G / N`,
        meaning: String.raw`**Quotient group** (read “$G$ mod $N$”): the set of cosets $\{g N \mid g \in G\}$ equipped with coset multiplication $(a N)(b N) = (a b) N$.`,
      },
      {
        symbol: String.raw`[G : N] = |G / N|`,
        meaning: String.raw`**Index of $N$ in $G$**: the number of distinct cosets of $N$ inside $G$. For finite groups it equals $|G| / |N|$.`,
      },
      {
        symbol: String.raw`\pi : G \to G / N`,
        meaning: String.raw`**Canonical projection**: the natural [[mathematics/abstract-algebra/groups-and-symmetry/homomorphisms-and-isomorphisms|homomorphism]] $\pi(g) = g N$ sending each element to its coset, with kernel exactly $N$.`,
      },
    ],
    axiomsAndDefinitions: String.raw`Suppose we try to multiply two cosets $a N$ and $b N$ by the natural rule **$(a N)(b N) = (a b) N$**. For this formula to be valid, the resulting coset **must not depend on which representatives** $a$ and $b$ we pick inside those cosets. That exact requirement separates normal subgroups from ordinary ones:`,
    axiomsList: [
      String.raw`**Normality criterion**: a subgroup $N \le G$ is normal ($N \trianglelefteq G$) whenever **$g n g^{-1} \in N$** for all $g \in G$ and $n \in N$. Inside any commutative (abelian) group, **every subgroup is normal** because $g n g^{-1} = g g^{-1} n = n \in N$.`,
      String.raw`**Every index-2 subgroup is normal**: if $N$ occupies exactly half of $G$, there are only two left cosets ($N$ and $G \setminus N$) and the same two right cosets, forcing $g N = N g$ for every $g \in G$.`,
      String.raw`**Kernels and normal subgroups are identical**: as shown for [[mathematics/abstract-algebra/groups-and-symmetry/homomorphisms-and-isomorphisms|homomorphisms]], every kernel is normal. Conversely, every normal subgroup $N \trianglelefteq G$ is the kernel of the canonical projection $\pi(g) = g N$.`,
      String.raw`**Simple groups**: a nontrivial group $G \ne \{e\}$ whose only normal subgroups are $\{e\}$ and $G$ itself is called a **simple group**. Simple groups act as the [[mathematics/arithmetic/integers/primes-and-factorization|prime numbers]] of group theory.`,
    ],
    theorem: String.raw`**Quotient Group Theorem**: let $N$ be a subgroup of a group $G$. Coset multiplication **$(a N)(b N) = (a b) N$** is well-defined (independent of coset representatives) **if and only if $N$ is a normal subgroup ($N \trianglelefteq G$)**. In that case, $G / N$ forms a group with identity **$e N = N$** and inverses **$(a N)^{-1} = a^{-1} N$**.`,
    proof: [
      {
        step: String.raw`**Step 1 (Sufficiency when $N \trianglelefteq G$)**: suppose $a_1 N = a_2 N$ and $b_1 N = b_2 N$, so $a_2 = a_1 n_1$ and $b_2 = b_1 n_2$ for some $n_1, n_2 \in N$.`,
        formula: String.raw`a_2 b_2 = a_1 n_1 b_1 n_2 = a_1 b_1 \left(b_1^{-1} n_1 b_1\right) n_2`,
        reason: String.raw`Because $N$ is normal, the conjugate $n_1' = b_1^{-1} n_1 b_1$ lies in $N$. Hence $n_1' n_2 \in N$, which implies $a_2 b_2 \in (a_1 b_1) N$, so $(a_2 b_2) N = (a_1 b_1) N$.`,
      },
      {
        step: String.raw`**Step 2 (Necessity of normality)**: assume $(a N)(b N) = (a b) N$ is well-defined, and take arbitrary $g \in G$ and $n \in N$.`,
        formula: String.raw`n N = e N \implies (g N)(n N)(g^{-1} N) = (g N)(e N)(g^{-1} N) \implies (g n g^{-1}) N = e N`,
        reason: String.raw`Since $n$ and $e$ represent the same coset $N$, multiplying on the left by $g N$ and on the right by $g^{-1} N$ forces $(g n g^{-1}) N = N$, hence **$g n g^{-1} \in N$**.`,
      },
      {
        step: String.raw`**Step 3 (Associativity and identity in $G / N$)**: verify the group laws directly via representatives.`,
        formula: String.raw`\bigl((a N)(b N)\bigr)(c N) = ((a b) c) N = (a (b c)) N = (a N)\bigl((b N)(c N)\bigr)`,
        reason: String.raw`Associativity in $G / N$ is inherited directly from $G$, and the coset $N = e N$ satisfies $(e N)(a N) = a N = (a N)(e N)$.`,
      },
      {
        step: String.raw`**Step 4 (Inverses and order of $G / N$)**: multiply any coset $a N$ by $a^{-1} N$.`,
        formula: String.raw`(a N)(a^{-1} N) = (a a^{-1}) N = e N = N,\qquad |G / N| = \frac{|G|}{|N|}`,
        reason: String.raw`Every coset has an inverse, completing the proof that $G / N$ is a group. By [[mathematics/abstract-algebra/groups-and-symmetry/subgroups-and-lagrange-theorem|Lagrange’s theorem]], its finite order is $|G| / |N|$.`,
      },
    ],
    keyProperties: [
      {
        title: 'Modular integers $\mathbb{Z}_n$ as a quotient',
        formula: String.raw`\mathbb{Z} / n\mathbb{Z} \cong \mathbb{Z}_n`,
        text: String.raw`All of [[mathematics/arithmetic/integers/modular-arithmetic|modular arithmetic]] is simply the quotient group of $(\mathbb{Z}, +)$ by the normal subgroup $n\mathbb{Z}$ of multiples of $n$.`,
      },
      {
        title: 'Rotations inside the dihedral group $D_n$',
        formula: String.raw`R_n = \langle r \rangle \trianglelefteq D_n,\qquad D_n / R_n \cong \mathbb{Z}_2`,
        text: String.raw`The rotation subgroup $R_n$ has index **$2$** in $D_n$, so it is normal, and the quotient tracks only whether a symmetry preserves or flips orientation.`,
      },
      {
        title: 'A non-normal subgroup example',
        formula: String.raw`H = \{e, s\} \not\trianglelefteq D_3,\qquad r s r^{-1} = r^2 s \notin H`,
        text: String.raw`A single reflection $s$ of an equilateral triangle fails to generate a normal subgroup because conjugating by a rotation moves the mirror axis to a different axis.`,
      },
      {
        title: 'Solvable groups and Galois theory',
        formula: String.raw`\{e\} = G_0 \trianglelefteq G_1 \trianglelefteq \dots \trianglelefteq G_m = G`,
        text: String.raw`In [[mathematics/abstract-algebra/rings-and-fields/galois-theory-and-solvability|Galois theory]], a polynomial equation is solvable by radicals precisely when its Galois group admits a normal chain whose quotients $G_{i+1} / G_i$ are all abelian.`,
      },
    ],
    examples: [
      String.raw`Inside $(\mathbb{Z}_{12}, +_{12})$, consider the normal subgroup $N = \{0, 4, 8\}$ (multiples of **$4$**). Its four cosets are $0 + N = \{0, 4, 8\}$, $1 + N = \{1, 5, 9\}$, $2 + N = \{2, 6, 10\}$, and $3 + N = \{3, 7, 11\}$. Adding any representative from $1 + N$ (say $5$) to any from $2 + N$ (say $10$) gives $5 + 10 \equiv 3 \pmod{12}$, which always lands in **$3 + N$**. Thus $\mathbb{Z}_{12} / \{0, 4, 8\} \cong \mathbb{Z}_4$.`,
      String.raw`In the triangle symmetry group $D_3$ (order **$6$**), the rotation subgroup $R = \{e, r, r^2\}$ (order **$3$**) is normal because its index is $6 / 3 =$ **$2$**. The two cosets are $R$ (rotations) and $s R = \{s, s r, s r^2\}$ (reflections). Composing any two reflections produces a rotation, mirroring $1 + 1 \equiv 0 \pmod{2}$ in $\mathbb{Z}_2$.`,
    ],
    exercises: [
      {
        question: String.raw`List all cosets of the subgroup $N = \{0, 3, 6, 9\}$ inside $\mathbb{Z}_{12}$ and identify which familiar group $\mathbb{Z}_{12} / N$ is isomorphic to.`,
        solution: String.raw`Since $|N| = 4$, there are $12 / 4 =$ **$3$** cosets: $0 + N = \{0, 3, 6, 9\}$, $1 + N = \{1, 4, 7, 10\}$, and $2 + N = \{2, 5, 8, 11\}$. Because $1 + N$ generates all three cosets under addition, $\mathbb{Z}_{12} / N \cong$ **$\mathbb{Z}_3$**.`,
      },
      {
        question: String.raw`Explain why the center $Z(G) = \{z \in G \mid z g = g z \text{ for all } g \in G\}$ of any group $G$ is always a normal subgroup of $G$.`,
        solution: String.raw`Take any $z \in Z(G)$ and any $g \in G$. Because $z$ commutes with $g$, we have $g z g^{-1} = z g g^{-1} = z \in Z(G)$. Conjugation leaves every element of $Z(G)$ inside $Z(G)$, so **$Z(G) \trianglelefteq G$**.`,
      },
    ],
  },
  interactive: {
    type: 'quotient-group-lab',
    title: {
      bg: 'Лаборатория за факторгрупа ℤₙ / kℤₙ и съседни класове',
      en: 'Quotient Group ℤₙ / kℤₙ & Coset Table Explorer',
    },
    intro: {
      bg: String.raw`Избери модул $n$ и делител $k \mid n$, за да разделиш $\mathbb{Z}_n$ на съседни класове на нормалната подгрупа $N = k\mathbb{Z}_n$ и да провериш директно таблицата на факторгрупата $\mathbb{Z}_n / N \cong \mathbb{Z}_k$.`,
      en: String.raw`Choose a modulus $n$ and divisor $k \mid n$ to partition $\mathbb{Z}_n$ into cosets of the normal subgroup $N = k\mathbb{Z}_n$ and inspect the resulting quotient group table $\mathbb{Z}_n / N \cong \mathbb{Z}_k$.`,
    },
  },
};
