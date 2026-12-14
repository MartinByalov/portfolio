// Lesson: Homomorphisms and Isomorphisms (BG + EN, sequential natural language)
export default {
  meta: {
    id: 'homomorphisms-and-isomorphisms',
    order: 3,
    year: 1854,
    yearLabel: { bg: '1854 г.', en: '1854' },
    figure: { bg: 'Артър Кейли', en: 'Arthur Cayley' },
    timelineNote: {
      bg: 'Артър Кейли формулира абстрактната дефиниция на група чрез таблици и доказва, че всяка група е изоморфна на група от пермутации.',
      en: 'Arthur Cayley formulates the abstract definition of a group via multiplication tables and proves that every group is isomorphic to a group of permutations.',
    },
    historyImage: {
      wikiTitle: 'Arthur_Cayley',
      caption: {
        bg: 'Артър Кейли (1821 - 1895), автор на първата абстрактна статия за групите (1854) и на теоремата за изоморфизма с пермутации',
        en: 'Arthur Cayley (1821 - 1895), author of the first abstract paper on groups (1854) and Cayley’s isomorphism theorem',
      },
    },
    prerequisites: [
      'mathematics/abstract-algebra/groups-and-symmetry/subgroups-and-lagrange-theorem',
      'mathematics/algebra/linear/matrices/determinants-and-inverses',
      'mathematics/arithmetic/real/logarithms',
    ],
    next: ['mathematics/abstract-algebra/rings-and-fields/rings-and-ideals'],
  },
  bg: {
    title: 'Хомоморфизми и изоморфизми',
    history: String.raw`Погледни две напълно различни на вид групи: завъртанията на триъгълника $\{e, r, r^2\}$ и остатъците $\{0, 1, 2\}$ със събиране по модул **$3$**. Ако преименуваме $e \leftrightarrow 0$, $r \leftrightarrow 1$ и $r^2 \leftrightarrow 2$, двете таблици на операциите стават **напълно еднакви**. През **$1854$ г.** английският математик **Артър Кейли** осъзнава, че в алгебрата са важни не имената на елементите, а **връзките между тях**. Изображенията, които запазват груповата операция, се наричат **хомоморфизми**, а двупосочните съвпадения на структурата се наричат **изоморфизми**.`,
    notation: [
      {
        symbol: String.raw`\varphi : G \to H`,
        meaning: String.raw`**Хомоморфизъм на групи**: изображение от група $(G, \circ)$ в група $(H, *)$, което запазва операцията, тоест **$\varphi(a \circ b) = \varphi(a) * \varphi(b)$** за всички $a, b \in G$.`,
      },
      {
        symbol: String.raw`\ker(\varphi)`,
        meaning: String.raw`**Ядро на хомоморфизма**: множеството от всички елементи в $G$, които се изобразяват в неутралния елемент $e_H$ на $H$, тоест $\ker(\varphi) = \{g \in G \mid \varphi(g) = e_H\}$.`,
      },
      {
        symbol: String.raw`\operatorname{Im}(\varphi)`,
        meaning: String.raw`**Образ на хомоморфизма**: множеството от всички достигнати стойности в $H$, тоест $\operatorname{Im}(\varphi) = \{\varphi(g) \mid g \in G\}$.`,
      },
      {
        symbol: String.raw`G \cong H`,
        meaning: String.raw`**Изоморфни групи**: съществува биективен хомоморфизъм (изоморфизъм) между $G$ и $H$, така че двете групи имат напълно еднаква алгебрична структура.`,
      },
      {
        symbol: String.raw`G / \ker(\varphi)`,
        meaning: String.raw`**Факторгрупа**: групата на съседните класове на нормалната подгрупа $\ker(\varphi)$, където цели класове елементи с еднакъв образ се слепват в един елемент.`,
      },
    ],
    axiomsAndDefinitions: String.raw`Хомоморфизмът е „мост“, който пренася алгебричната структура от една група в друга. Три фундаментални свойства произтичат веднага от правилото $\varphi(a \circ b) = \varphi(a) * \varphi(b)$:`,
    axiomsList: [
      String.raw`**Запазване на неутралния и обратните елементи**: за всеки хомоморфизъм важи $\varphi(e_G) = e_H$ и $\varphi(a^{-1}) = \varphi(a)^{-1}$. Например [[mathematics/arithmetic/real/logarithms|логаритъмът]] $\ln(x \cdot y) = \ln x + \ln y$ превръща умножението на положителни числа в събиране, като изпраща $1 \mapsto 0$.`,
      String.raw`**Ядрото и образът са подгрупи**: $\ker(\varphi)$ винаги е [[mathematics/abstract-algebra/groups-and-symmetry/subgroups-and-lagrange-theorem|подгрупа]] на $G$, а $\operatorname{Im}(\varphi)$ винаги е подгрупа на $H$.`,
      String.raw`**Нормалност на ядрото**: за всяко $k \in \ker(\varphi)$ и всяко $g \in G$ елементът $g k g^{-1}$ също лежи в $\ker(\varphi)$, защото $\varphi(g k g^{-1}) = \varphi(g) e_H \varphi(g)^{-1} = e_H$. Подгрупа с това свойство се нарича **нормална подгрупа**.`,
      String.raw`**Критерий за инективност**: хомоморфизмът $\varphi$ е инективен точно когато ядрото му съдържа само неутралния елемент, тоест **$\ker(\varphi) = \{e_G\}$**.`,
    ],
    theorem: String.raw`**Първа теорема за изоморфизма**: за всеки групов хомоморфизъм $\varphi : G \to H$ факторгрупата по ядрото е изоморфна на образа, тоест **$G / \ker(\varphi) \cong \operatorname{Im}(\varphi)$**. Ако $G$ е крайна група, то **$|G| = |\ker(\varphi)| \cdot |\operatorname{Im}(\varphi)|$**.`,
    proof: [
      {
        step: String.raw`**Стъпка 1 (Кога два елемента имат един и същи образ)**: сравняваме $\varphi(a) = \varphi(b)$ с помощта на обратния елемент $\varphi(b)^{-1} = \varphi(b^{-1})$.`,
        formula: String.raw`\varphi(a) = \varphi(b) \iff \varphi(b^{-1} a) = e_H \iff b^{-1} a \in \ker(\varphi) \iff a \in b \ker(\varphi)`,
        reason: String.raw`Два елемента имат еднакъв образ точно когато принадлежат на един и същи съседен клас на ядрото $K = \ker(\varphi)$.`,
      },
      {
        step: String.raw`**Стъпка 2 (Добре дефинирано изображение от факторгрупата)**: дефинираме $\bar{\varphi} : G / K \to \operatorname{Im}(\varphi)$ чрез $\bar{\varphi}(a K) = \varphi(a)$.`,
        formula: String.raw`a K = b K \iff \varphi(a) = \varphi(b) \implies \bar{\varphi}(a K) = \bar{\varphi}(b K)`,
        reason: String.raw`Стъпка **$1$** гарантира едновременно, че стойността на $\bar{\varphi}$ не зависи от избора на представител $a$ и че $\bar{\varphi}$ е **инективно**.`,
      },
      {
        step: String.raw`**Стъпка 3 (Запазване на операцията и сюрективност)**: проверяваме умножението на два съседни класа $(a K)(b K) = (a b) K$.`,
        formula: String.raw`\bar{\varphi}((a K)(b K)) = \bar{\varphi}((a b) K) = \varphi(a b) = \varphi(a) * \varphi(b) = \bar{\varphi}(a K) * \bar{\varphi}(b K)`,
        reason: String.raw`Всяко $y \in \operatorname{Im}(\varphi)$ е от вида $\varphi(a) = \bar{\varphi}(a K)$, затова $\bar{\varphi}$ е биективен хомоморфизъм, тоест изоморфизъм $G / K \cong \operatorname{Im}(\varphi)$.`,
      },
      {
        step: String.raw`**Стъпка 4 (Броене при крайна група)**: прилагаме теоремата на Лагранж за подгрупата $K = \ker(\varphi)$ в крайната група $G$.`,
        formula: String.raw`|\operatorname{Im}(\varphi)| = |G / K| = \frac{|G|}{|K|} \implies |G| = |\ker(\varphi)| \cdot |\operatorname{Im}(\varphi)|`,
        reason: String.raw`Колкото повече елементи се „свиват“ в ядрото, толкова по-малък е образът, но произведението на размерите им винаги е равно на $|G|$.`,
      },
    ],
    keyProperties: [
      {
        title: 'Детерминантата като хомоморфизъм',
        formula: String.raw`\det(A B) = \det(A) \cdot \det(B),\quad \ker(\det) = SL_n(\mathbb{R})`,
        text: String.raw`Както видяхме при [[mathematics/algebra/linear/matrices/determinants-and-inverses|детерминантите]], $\det$ изобразява обратимите матрици в ненулевите числа, като ядрото са матриците с $\det = 1$.`,
      },
      {
        title: 'Логаритъмът и експонентата са изоморфизми',
        formula: String.raw`(\mathbb{R}_{>0}, \cdot) \cong (\mathbb{R}, +),\quad x \mapsto \ln x`,
        text: String.raw`[[mathematics/arithmetic/real/logarithms|Логаритъмът]] показва, че умножението на положителни реални числа е структурно идентично със събирането на всички реални числа.`,
      },
      {
        title: 'Теорема на Кейли',
        formula: String.raw`G \hookrightarrow S_G,\quad g \mapsto (x \mapsto g \circ x)`,
        text: String.raw`Всяка група $G$ е изоморфна на подгрупа от пермутации на собствените си елементи, защото умножението отляво с $g$ просто размества $G$.`,
      },
      {
        title: 'Знак на пермутацията (четност)',
        formula: String.raw`\operatorname{sgn} : S_n \to \{+1, -1\},\quad \ker(\operatorname{sgn}) = A_n`,
        text: String.raw`Хомоморфизмът на четността разделя $n!$ пермутации поравно на **$n! / 2$** четни (алтернативната група $A_n$) и **$n! / 2$** нечетни.`,
      },
    ],
    examples: [
      String.raw`Разглеждаме хомоморфизма $\varphi : \mathbb{Z}_{12} \to \mathbb{Z}_4$, зададен с $\varphi(x) = x \bmod 4$. Ядрото се състои от числата в $\mathbb{Z}_{12}$, кратни на **$4$**, тоест $\ker(\varphi) = \{0, 4, 8\}$ с размер **$3$**. Образът е цялата група $\mathbb{Z}_4$ с размер **$4$**. Проверяваме Първата теорема за изоморфизма: $|\mathbb{Z}_{12}| = 12 = 3 \cdot 4 = |\ker(\varphi)| \cdot |\operatorname{Im}(\varphi)|$.`,
      String.raw`Разглеждаме $\psi : \mathbb{Z}_{12} \to \mathbb{Z}_{12}$, зададено с $\psi(x) = 3 x \bmod 12$. Образът е $\{0, 3, 6, 9\}$ (размер **$4$**), а ядрото е $\{0, 4, 8\}$ (размер **$3$**). Отново $3 \cdot 4 = 12$, а факторгрупата $\mathbb{Z}_{12} / \{0, 4, 8\}$ е изоморфна на $\mathbb{Z}_4$.`,
    ],
    exercises: [
      {
        question: String.raw`За хомоморфизма $\varphi : \mathbb{Z}_{12} \to \mathbb{Z}_6$, зададен с $\varphi(x) = 2x \bmod 6$, намери ядрото $\ker(\varphi)$, образа $\operatorname{Im}(\varphi)$ и провери равенството $|G| = |\ker(\varphi)| \cdot |\operatorname{Im}(\varphi)|$.`,
        solution: String.raw`Имаме $\varphi(x) \equiv 0 \pmod{6} \iff 2x \equiv 0 \pmod{6} \iff 3 \mid x$, затова $\ker(\varphi) = \{0, 3, 6, 9\}$ с размер **$4$**. Образът е $\operatorname{Im}(\varphi) = \{0, 2, 4\}$ с размер **$3$**. Проверка: **$4 \cdot 3 = 12 = |\mathbb{Z}_{12}|$**.`,
      },
      {
        question: String.raw`Изоморфни ли са групите $(\mathbb{Z}_4, +_4)$ и групата на симетриите на правоъгълник $V_4 = \{e, a, b, c\}$ (в която $a^2 = b^2 = c^2 = e$)?`,
        solution: String.raw`Не. В $(\mathbb{Z}_4, +_4)$ елементът **$1$** има ред **$4$**, докато във $V_4$ всеки неединичен елемент има ред **$2$**. Понеже изоморфизмите запазват реда на елементите, $\mathbb{Z}_4 \not\cong V_4$.`,
      },
    ],
  },
  en: {
    title: 'Homomorphisms and Isomorphisms',
    history: String.raw`Compare two seemingly different groups: the rotations of a triangle $\{e, r, r^2\}$ and the remainders $\{0, 1, 2\}$ under addition modulo **$3$**. Relabeling $e \leftrightarrow 0$, $r \leftrightarrow 1$, and $r^2 \leftrightarrow 2$ turns their multiplication tables into **identical** grids. In **$1854$**, English mathematician **Arthur Cayley** recognized that algebra cares not about the labels of elements, but about the **relationships among them**. Maps preserving the group operation are called **homomorphisms**, and two-way structural matches are **isomorphisms**.`,
    notation: [
      {
        symbol: String.raw`\varphi : G \to H`,
        meaning: String.raw`**Group homomorphism**: a map from $(G, \circ)$ to $(H, *)$ that preserves the operation, meaning **$\varphi(a \circ b) = \varphi(a) * \varphi(b)$** for all $a, b \in G$.`,
      },
      {
        symbol: String.raw`\ker(\varphi)`,
        meaning: String.raw`**Kernel of the homomorphism**: the set of all elements in $G$ sent to the identity $e_H$ of $H$, namely $\ker(\varphi) = \{g \in G \mid \varphi(g) = e_H\}$.`,
      },
      {
        symbol: String.raw`\operatorname{Im}(\varphi)`,
        meaning: String.raw`**Image of the homomorphism**: the set of all outputs attained in $H$, namely $\operatorname{Im}(\varphi) = \{\varphi(g) \mid g \in G\}$.`,
      },
      {
        symbol: String.raw`G \cong H`,
        meaning: String.raw`**Isomorphic groups**: there exists a bijective homomorphism (isomorphism) between $G$ and $H$, so both groups share the exact same algebraic structure.`,
      },
      {
        symbol: String.raw`G / \ker(\varphi)`,
        meaning: String.raw`**Quotient group**: the group of cosets of the normal subgroup $\ker(\varphi)$, collapsing every coset of elements with the same output into a single element.`,
      },
    ],
    axiomsAndDefinitions: String.raw`A homomorphism acts as a structure-preserving bridge from one group to another. Three foundational properties follow immediately from $\varphi(a \circ b) = \varphi(a) * \varphi(b)$:`,
    axiomsList: [
      String.raw`**Preservation of identity and inverses**: every homomorphism satisfies $\varphi(e_G) = e_H$ and $\varphi(a^{-1}) = \varphi(a)^{-1}$. For instance, the [[mathematics/arithmetic/real/logarithms|logarithm]] $\ln(x \cdot y) = \ln x + \ln y$ converts multiplication into addition while sending $1 \mapsto 0$.`,
      String.raw`**Kernel and image are subgroups**: $\ker(\varphi)$ is always a [[mathematics/abstract-algebra/groups-and-symmetry/subgroups-and-lagrange-theorem|subgroup]] of $G$, and $\operatorname{Im}(\varphi)$ is always a subgroup of $H$.`,
      String.raw`**Normality of the kernel**: for every $k \in \ker(\varphi)$ and $g \in G$, the conjugate $g k g^{-1}$ stays in $\ker(\varphi)$, because $\varphi(g k g^{-1}) = \varphi(g) e_H \varphi(g)^{-1} = e_H$. A subgroup with this invariance is called a **normal subgroup**.`,
      String.raw`**Injectivity criterion**: a homomorphism $\varphi$ is injective if and only if its kernel contains only the identity, meaning **$\ker(\varphi) = \{e_G\}$**.`,
    ],
    theorem: String.raw`**First Isomorphism Theorem**: for every group homomorphism $\varphi : G \to H$, the quotient group modulo its kernel is isomorphic to its image, **$G / \ker(\varphi) \cong \operatorname{Im}(\varphi)$**. When $G$ is finite, **$|G| = |\ker(\varphi)| \cdot |\operatorname{Im}(\varphi)|$**.`,
    proof: [
      {
        step: String.raw`**Step 1 (When two elements share an image)**: rewrite $\varphi(a) = \varphi(b)$ using $\varphi(b)^{-1} = \varphi(b^{-1})$.`,
        formula: String.raw`\varphi(a) = \varphi(b) \iff \varphi(b^{-1} a) = e_H \iff b^{-1} a \in \ker(\varphi) \iff a \in b \ker(\varphi)`,
        reason: String.raw`Two elements map to the same output if and only if they belong to the exact same coset of $K = \ker(\varphi)$.`,
      },
      {
        step: String.raw`**Step 2 (Well-defined map from the quotient)**: define $\bar{\varphi} : G / K \to \operatorname{Im}(\varphi)$ by $\bar{\varphi}(a K) = \varphi(a)$.`,
        formula: String.raw`a K = b K \iff \varphi(a) = \varphi(b) \implies \bar{\varphi}(a K) = \bar{\varphi}(b K)`,
        reason: String.raw`Step **$1$** simultaneously proves that $\bar{\varphi}$ does not depend on the choice of coset representative $a$ and that $\bar{\varphi}$ is **injective**.`,
      },
      {
        step: String.raw`**Step 3 (Operation preservation and surjectivity)**: check coset multiplication $(a K)(b K) = (a b) K$.`,
        formula: String.raw`\bar{\varphi}((a K)(b K)) = \bar{\varphi}((a b) K) = \varphi(a b) = \varphi(a) * \varphi(b) = \bar{\varphi}(a K) * \bar{\varphi}(b K)`,
        reason: String.raw`Every $y \in \operatorname{Im}(\varphi)$ equals $\varphi(a) = \bar{\varphi}(a K)$, so $\bar{\varphi}$ is a bijective homomorphism, yielding $G / K \cong \operatorname{Im}(\varphi)$.`,
      },
      {
        step: String.raw`**Step 4 (Finite counting law)**: apply Lagrange’s theorem to the subgroup $K = \ker(\varphi)$ inside a finite group $G$.`,
        formula: String.raw`|\operatorname{Im}(\varphi)| = |G / K| = \frac{|G|}{|K|} \implies |G| = |\ker(\varphi)| \cdot |\operatorname{Im}(\varphi)|`,
        reason: String.raw`The more elements collapse into the kernel, the smaller the image becomes, while their product always equals $|G|$.`,
      },
    ],
    keyProperties: [
      {
        title: 'Determinant as a homomorphism',
        formula: String.raw`\det(A B) = \det(A) \cdot \det(B),\quad \ker(\det) = SL_n(\mathbb{R})`,
        text: String.raw`As seen in [[mathematics/algebra/linear/matrices/determinants-and-inverses|determinants]], $\det$ maps invertible matrices to nonzero scalars with kernel the matrices of determinant $1$.`,
      },
      {
        title: 'Logarithm and exponential as isomorphisms',
        formula: String.raw`(\mathbb{R}_{>0}, \cdot) \cong (\mathbb{R}, +),\quad x \mapsto \ln x`,
        text: String.raw`The [[mathematics/arithmetic/real/logarithms|logarithm]] shows that multiplication of positive real numbers is structurally identical to addition of all real numbers.`,
      },
      {
        title: 'Cayley’s Theorem',
        formula: String.raw`G \hookrightarrow S_G,\quad g \mapsto (x \mapsto g \circ x)`,
        text: String.raw`Every group $G$ is isomorphic to a subgroup of permutations of its own elements, since left multiplication by $g$ simply permutes $G$.`,
      },
      {
        title: 'Sign homomorphism on permutations',
        formula: String.raw`\operatorname{sgn} : S_n \to \{+1, -1\},\quad \ker(\operatorname{sgn}) = A_n`,
        text: String.raw`The parity homomorphism splits all $n!$ permutations evenly into **$n! / 2$** even permutations (the alternating group $A_n$) and **$n! / 2$** odd permutations.`,
      },
    ],
    examples: [
      String.raw`Consider $\varphi : \mathbb{Z}_{12} \to \mathbb{Z}_4$ given by $\varphi(x) = x \bmod 4$. The kernel consists of multiples of **$4$** in $\mathbb{Z}_{12}$, namely $\ker(\varphi) = \{0, 4, 8\}$ of size **$3$**. The image is all of $\mathbb{Z}_4$ of size **$4$**. Checking the First Isomorphism Theorem: $|\mathbb{Z}_{12}| = 12 = 3 \cdot 4 = |\ker(\varphi)| \cdot |\operatorname{Im}(\varphi)|$.`,
      String.raw`Consider $\psi : \mathbb{Z}_{12} \to \mathbb{Z}_{12}$ defined by $\psi(x) = 3x \bmod 12$. Its image is $\{0, 3, 6, 9\}$ (size **$4$**) and its kernel is $\{0, 4, 8\}$ (size **$3$**). Again $3 \cdot 4 = 12$, and the quotient $\mathbb{Z}_{12} / \{0, 4, 8\}$ is isomorphic to $\mathbb{Z}_4$.`,
    ],
    exercises: [
      {
        question: String.raw`For the homomorphism $\varphi : \mathbb{Z}_{12} \to \mathbb{Z}_6$ defined by $\varphi(x) = 2x \bmod 6$, find $\ker(\varphi)$, $\operatorname{Im}(\varphi)$, and verify $|G| = |\ker(\varphi)| \cdot |\operatorname{Im}(\varphi)|$.`,
        solution: String.raw`We have $\varphi(x) \equiv 0 \pmod{6} \iff 2x \equiv 0 \pmod{6} \iff 3 \mid x$, so $\ker(\varphi) = \{0, 3, 6, 9\}$ of size **$4$**. The image is $\operatorname{Im}(\varphi) = \{0, 2, 4\}$ of size **$3$**. Verification: **$4 \cdot 3 = 12 = |\mathbb{Z}_{12}|$**.`,
      },
      {
        question: String.raw`Are the groups $(\mathbb{Z}_4, +_4)$ and the rectangle symmetry group $V_4 = \{e, a, b, c\}$ (where $a^2 = b^2 = c^2 = e$) isomorphic?`,
        solution: String.raw`No. In $(\mathbb{Z}_4, +_4)$, the element **$1$** has order **$4$**, whereas in $V_4$ every non-identity element has order **$2$**. Because isomorphisms preserve element orders, $\mathbb{Z}_4 \not\cong V_4$.`,
      },
    ],
  },
  interactive: {
    type: 'group-homomorphism-lab',
    title: {
      bg: 'Хомоморфизъм, ядро и образ между ℤₘ и ℤₙ',
      en: 'Group Homomorphism, Kernel & Image Explorer',
    },
    intro: {
      bg: String.raw`Задай коефициента $k$ в хомоморфизма $\varphi(x) = k x \bmod n$ от $\mathbb{Z}_{12}$ към $\mathbb{Z}_n$, за да видиш визуално ядрото $\ker(\varphi)$, образа $\operatorname{Im}(\varphi)$ и съседните класове.`,
      en: String.raw`Vary the multiplier $k$ in the homomorphism $\varphi(x) = k x \bmod n$ from $\mathbb{Z}_{12}$ to $\mathbb{Z}_n$ to visualize its kernel $\ker(\varphi)$, image $\operatorname{Im}(\varphi)$, and coset fibers.`,
    },
  },
};
