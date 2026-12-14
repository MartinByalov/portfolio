// Lesson: Cyclic and Permutation Groups (BG + EN, sequential plain-language foundation)
export default {
  meta: {
    id: 'cyclic-and-permutation-groups',
    order: 5,
    year: 1815,
    yearLabel: { bg: '1815 г.', en: '1815' },
    figure: { bg: 'Огюстен-Луи Коши', en: 'Augustin-Louis Cauchy' },
    timelineNote: {
      bg: 'Огюстен-Луи Коши въвежда цикловия запис на пермутациите и изследва реда и четността на елементите в симетричната група Sₙ.',
      en: 'Augustin-Louis Cauchy introduces cycle notation for permutations and analyzes element order and parity in the symmetric group Sₙ.',
    },
    historyImage: {
      wikiTitle: 'Augustin-Louis_Cauchy',
      caption: {
        bg: 'Огюстен-Луи Коши (1789 - 1857), основоположник на цикловия анализ на пермутациите (1815)',
        en: 'Augustin-Louis Cauchy (1789 - 1857), pioneer of cycle decomposition in permutation groups (1815)',
      },
    },
    prerequisites: [
      'mathematics/combinatorics/counting-methods/permutations-and-combinations',
      'mathematics/abstract-algebra/groups-and-symmetry/groups-and-symmetry',
      'mathematics/abstract-algebra/groups-and-symmetry/normal-subgroups-and-quotient-groups',
    ],
    next: [
      'mathematics/abstract-algebra/rings-and-fields/rings-and-ideals',
      'mathematics/abstract-algebra/rings-and-fields/galois-theory-and-solvability',
    ],
  },
  bg: {
    title: 'Циклични групи и групи от пермутации',
    history: String.raw`Две семейства групи стоят в сърцето на цялата [[mathematics/abstract-algebra/groups-and-symmetry/groups-and-symmetry|теория на групите]]: най-простите (**цикличните групи**, породени от един-единствен елемент като стрелка на часовник) и най-богатите (**симетричните групи $S_n$**, събиращи всички [[mathematics/combinatorics/counting-methods/permutations-and-combinations|пермутации]] на $n$ обекта). През **$1815$ г.** френският математик **Огюстен-Луи Коши** открива, че всяка пермутация, колкото и заплетена да изглежда, се разпада еднозначно на независими **непресичащи се цикли**, чиито дължини веднага разкриват нейния ред и нейната четност. По-късно Артър Кейли доказва, че **всяка крайна група живее вътре в някоя симетрична група $S_n$**.`,
    notation: [
      {
        symbol: String.raw`\langle g \rangle = \{g^k \mid k \in \mathbb{Z}\}`,
        meaning: String.raw`**Циклична група**, породена от един елемент $g$: всички цели степени на $g$. Крайната циклична група от ред $n$ е изоморфна на $\mathbb{Z}_n$.`,
      },
      {
        symbol: String.raw`S_n`,
        meaning: String.raw`**Симетрична група от степен $n$**: групата на всички $n!$ биекции (размествания) на множеството $\{1, 2, \dots, n\}$ с операция композиция.`,
      },
      {
        symbol: String.raw`(a_1\ a_2\ \dots\ a_k)`,
        meaning: String.raw`**Цикъл с дължина $k$**: пермутацията, която изпраща $a_1 \mapsto a_2 \mapsto \dots \mapsto a_k \mapsto a_1$ и оставя всички останали числа неподвижни.`,
      },
      {
        symbol: String.raw`\operatorname{sgn}(\sigma) \in \{+1, -1\}`,
        meaning: String.raw`**Знак (четност) на пермутацията $\sigma$**: равен на $+1$ при четен брой транспозиции (размени на две числа) и на $-1$ при нечетен брой.`,
      },
      {
        symbol: String.raw`A_n = \ker(\operatorname{sgn})`,
        meaning: String.raw`**Алтернативна (знакопроменлива) група**: нормалната подгрупа на всички четни пермутации в $S_n$, с ред **$n! / 2$** за $n \ge 2$.`,
      },
    ],
    axiomsAndDefinitions: String.raw`За да разбираме произволно разместване в $S_n$, проследяваме „орбитата“ на всеки елемент: тръгваме от число $x$, прилагаме пермутацията $\sigma(x)$, после $\sigma(\sigma(x))$ и така нататък, докато се върнем обратно в $x$:`,
    axiomsList: [
      String.raw`**Класификация на цикличните групи**: всяка безкрайна циклична група е изоморфна на $(\mathbb{Z}, +)$, а всяка крайна циклична група с $n$ елемента е изоморфна на $(\mathbb{Z}_n, +_n)$. Броят на пораждащите елементи на $\mathbb{Z}_n$ е точно [[mathematics/discrete/number-theory-and-algorithms/euler-totient-and-rsa|функцията на Ойлер]] **$\varphi(n)$**.`,
      String.raw`**Непресичащи се цикли комутират**: ако два цикъла нямат общи елементи, те действат върху различни числа, затова редът, в който ги прилагаме, няма значение ($\alpha \circ \beta = \beta \circ \alpha$).`,
      String.raw`**Транспозиции**: цикъл с дължина **$2$**, записван $(a\ b)$, просто разменя местата на $a$ и $b$. Всеки $k$-цикъл се записва като произведение от точно **$k - 1$** транспозиции: $(a_1\ a_2\ \dots\ a_k) = (a_1\ a_k)\dots(a_1\ a_3)(a_1\ a_2)$.`,
      String.raw`**Инвариантност на четността**: една пермутация може да се разложи на транспозиции по много начини, но четността на техния брой (четен или нечетен) е **винаги една и съща**.`,
    ],
    theorem: String.raw`**Теорема за цикловото разлагане и реда в $S_n$**: всяка пермутация $\sigma \in S_n$ се представя **еднозначно** (с точност до реда на множителите) като произведение от непресичащи се цикли $\sigma = c_1 c_2 \cdots c_m$ с дължини $L_1, L_2, \dots, L_m$. Нейният ред (най-малкото $r \ge 1$ с $\sigma^r = e$) е **най-малкото общо кратно $\operatorname{lcm}(L_1, L_2, \dots, L_m)$**, а знакът ѝ е **$\operatorname{sgn}(\sigma) = (-1)^{\sum (L_i - 1)}$**.`,
    proof: [
      {
        step: String.raw`**Стъпка 1 (Орбитите образуват затворени цикли)**: за всяко $x \in \{1, \dots, n\}$ разглеждаме редицата $x, \sigma(x), \sigma^2(x), \dots$.`,
        formula: String.raw`\sigma^i(x) = \sigma^j(x)\ (0 \le i < j) \implies \sigma^{j - i}(x) = x`,
        reason: String.raw`Понеже множеството е крайно, по [[mathematics/combinatorics/counting-methods/counting-and-pigeonhole-principles|принципа на Дирихле]] стойност ще се повтори. Тъй като $\sigma$ е биекция, умножаваме с $\sigma^{-i}$ и получаваме, че първото повторение връща точно в $x$, образувайки затворен цикъл.`,
      },
      {
        step: String.raw`**Стъпка 2 (Различните орбити не се пресичат)**: ако две орбити имат общ елемент $y$, то всяка от тях съдържа всички $\sigma^k(y)$ и двете съвпадат напълно.`,
        formula: String.raw`\{1, 2, \dots, n\} = O_1 \sqcup O_2 \sqcup \dots \sqcup O_m,\qquad \sigma = c_1 c_2 \cdots c_m`,
        reason: String.raw`Така $\{1, \dots, n\}$ се разбива на непресичащи се орбити, а действието на $\sigma$ върху всяка орбита $O_i$ е точно цикълът $c_i$ с дължина $L_i = |O_i|$.`,
      },
      {
        step: String.raw`**Стъпка 3 (Редът е най-малкото общо кратно)**: понеже непресичащите се цикли комутират, степенуването се разпределя поотделно върху всеки цикъл.`,
        formula: String.raw`\sigma^r = c_1^r c_2^r \cdots c_m^r = e \iff (\forall i,\ c_i^r = e) \iff (\forall i,\ L_i \mid r)`,
        reason: String.raw`Един цикъл с дължина $L_i$ се връща в тъждеството точно когато $L_i$ дели $r$. Най-малкото положително $r$, делящо се на всички $L_i$, е точно **$\operatorname{lcm}(L_1, \dots, L_m)$**.`,
      },
      {
        step: String.raw`**Стъпка 4 (Четност чрез транспозиции)**: разлагаме всеки цикъл $c_i$ с дължина $L_i$ на $L_i - 1$ транспозиции.`,
        formula: String.raw`\operatorname{sgn}(\sigma) = \prod_{i=1}^{m} (-1)^{L_i - 1} = (-1)^{\sum_{i=1}^{m}(L_i - 1)} = (-1)^{n - m}`,
        reason: String.raw`Всяка транспозиция умножава знака по $-1$, затова $k$-цикълът има знак $(-1)^{k-1}$, а цялата пермутация има знак $(-1)^{n - m}$, където $m$ е общият брой цикли (включително неподвижните точки).`,
      },
    ],
    keyProperties: [
      {
        title: 'Подгрупи на циклична група $\mathbb{Z}_n$',
        formula: String.raw`d \mid n \implies \exists!\ H \le \mathbb{Z}_n \text{ с } |H| = d`,
        text: String.raw`В цикличната група $\mathbb{Z}_n$ за всеки делител $d$ на $n$ съществува **точно една** подгрупа от ред $d$, породена от $n / d$.`,
      },
      {
        title: 'Теорема на Кейли',
        formula: String.raw`\forall G\ (|G| = n) \implies G \cong H \le S_n`,
        text: String.raw`Всяка крайна група от ред $n$ е изоморфна на подгрупа на $S_n$, което показва, че пермутациите обхващат **всички** крайни симетрии.`,
      },
      {
        title: 'Алтернативната група $A_n$ е нормална',
        formula: String.raw`A_n \trianglelefteq S_n,\qquad |A_n| = \frac{n!}{2},\qquad S_n / A_n \cong \mathbb{Z}_2`,
        text: String.raw`Понеже $A_n$ е ядрото на знаковия хомоморфизъм $\operatorname{sgn}$, тя е [[mathematics/abstract-algebra/groups-and-symmetry/normal-subgroups-and-quotient-groups|нормална подгрупа]] с индекс **$2$**.`,
      },
      {
        title: 'Простота на $A_5$ и уравненията от 5-а степен',
        formula: String.raw`|A_5| = 60,\qquad A_5 \text{ е проста неабелева група}`,
        text: String.raw`Точно фактът, че $A_5$ няма собствени нетривиални нормални подгрупи, доказва в [[mathematics/abstract-algebra/rings-and-fields/galois-theory-and-solvability|теорията на Галоа]], че общото уравнение от 5-а степен няма формула с радикали.`,
      },
    ],
    examples: [
      String.raw`Да разложим пермутацията $\sigma = \begin{pmatrix} 1 & 2 & 3 & 4 & 5 \\ 2 & 3 & 1 & 5 & 4 \end{pmatrix}$ от $S_5$. Проследяваме $1 \mapsto 2 \mapsto 3 \mapsto 1$ (цикъл с дължина **$3$**) и $4 \mapsto 5 \mapsto 4$ (цикъл с дължина **$2$**), затова **$\sigma = (1\ 2\ 3)(4\ 5)$**. Редът ѝ е $\operatorname{lcm}(3, 2) =$ **$6$**. Броят транспозиции е $(3 - 1) + (2 - 1) = 3$, затова $\sigma$ е **нечетна** ($\operatorname{sgn}(\sigma) = -1$).`,
      String.raw`В цикличната група $\mathbb{Z}_6 = \{0, 1, 2, 3, 4, 5\}$ елементите, взаимно прости с $6$, са **$1$** и **$5$** ($\varphi(6) = 2$), затова само те пораждат цялата група. Елементът $2$ поражда подгрупата $\{0, 2, 4\}$ от ред **$3$**, а елементът $3$ поражда $\{0, 3\}$ от ред **$2$**.`,
    ],
    exercises: [
      {
        question: String.raw`Запиши пермутацията $\tau = \begin{pmatrix} 1 & 2 & 3 & 4 & 5 & 6 \\ 3 & 5 & 4 & 1 & 6 & 2 \end{pmatrix} \in S_6$ като произведение от непресичащи се цикли и намери реда и четността ѝ.`,
        solution: String.raw`Проследяваме орбитите: $1 \mapsto 3 \mapsto 4 \mapsto 1$ и $2 \mapsto 5 \mapsto 6 \mapsto 2$, затова **$\tau = (1\ 3\ 4)(2\ 5\ 6)$**. Двата цикъла имат дължина **$3$**, така че редът е $\operatorname{lcm}(3, 3) =$ **$3$**. Всеки 3-цикъл е произведение на $2$ транспозиции, общо $2 + 2 = 4$ транспозиции, следователно $\tau$ е **четна** ($\operatorname{sgn}(\tau) = +1$, $\tau \in A_6$).`,
      },
      {
        question: String.raw`Колко пораждащи елемента има цикличната група $\mathbb{Z}_{10}$ и кои са те?`,
        solution: String.raw`Пораждащите елементи на $\mathbb{Z}_{10}$ са остатъците $a \in \{1, \dots, 9\}$, взаимно прости с **$10$**. Това са **$\{1, 3, 7, 9\}$**, точно $\varphi(10) = 10(1 - 1/2)(1 - 1/5) =$ **$4$** елемента.`,
      },
    ],
  },
  en: {
    title: 'Cyclic and Permutation Groups',
    history: String.raw`Two families of groups anchor all of [[mathematics/abstract-algebra/groups-and-symmetry/groups-and-symmetry|group theory]]: the simplest ones (**cyclic groups**, generated by a single repeating step like a clock hand) and the richest ones (**symmetric groups $S_n$**, collecting all [[mathematics/combinatorics/counting-methods/permutations-and-combinations|permutations]] of $n$ objects). In **$1815$**, French mathematician **Augustin-Louis Cauchy** showed that every permutation, no matter how tangled, splits uniquely into independent **disjoint cycles** whose lengths immediately reveal both its order and its parity. Arthur Cayley later proved that **every finite group lives inside some symmetric group $S_n$**.`,
    notation: [
      {
        symbol: String.raw`\langle g \rangle = \{g^k \mid k \in \mathbb{Z}\}`,
        meaning: String.raw`**Cyclic group** generated by a single element $g$: all integer powers of $g$. Every finite cyclic group of order $n$ is isomorphic to $\mathbb{Z}_n$.`,
      },
      {
        symbol: String.raw`S_n`,
        meaning: String.raw`**Symmetric group of degree $n$**: the group of all $n!$ bijections (rearrangements) of $\{1, 2, \dots, n\}$ under composition.`,
      },
      {
        symbol: String.raw`(a_1\ a_2\ \dots\ a_k)`,
        meaning: String.raw`**Cycle of length $k$**: the permutation sending $a_1 \mapsto a_2 \mapsto \dots \mapsto a_k \mapsto a_1$ while fixing all other elements.`,
      },
      {
        symbol: String.raw`\operatorname{sgn}(\sigma) \in \{+1, -1\}`,
        meaning: String.raw`**Sign (parity) of permutation $\sigma$**: equals $+1$ for an even number of transpositions (swaps of two elements) and $-1$ for an odd number.`,
      },
      {
        symbol: String.raw`A_n = \ker(\operatorname{sgn})`,
        meaning: String.raw`**Alternating group**: the normal subgroup of all even permutations in $S_n$, of order **$n! / 2$** for $n \ge 2$.`,
      },
    ],
    axiomsAndDefinitions: String.raw`To decode any permutation in $S_n$, we follow the orbit of each number: start at $x$, apply $\sigma(x)$, then $\sigma(\sigma(x))$, and continue until returning to $x$:`,
    axiomsList: [
      String.raw`**Classification of cyclic groups**: every infinite cyclic group is isomorphic to $(\mathbb{Z}, +)$, and every finite cyclic group of order $n$ is isomorphic to $(\mathbb{Z}_n, +_n)$. The number of generators of $\mathbb{Z}_n$ is [[mathematics/discrete/number-theory-and-algorithms/euler-totient-and-rsa|Euler’s totient]] **$\varphi(n)$**.`,
      String.raw`**Disjoint cycles commute**: two cycles with no elements in common act on completely separate numbers, so applying them in either order produces the exact same result ($\alpha \circ \beta = \beta \circ \alpha$).`,
      String.raw`**Transpositions**: a $2$-cycle $(a\ b)$ simply swaps $a$ and $b$. Every $k$-cycle factors into exactly **$k - 1$** transpositions: $(a_1\ a_2\ \dots\ a_k) = (a_1\ a_k)\dots(a_1\ a_3)(a_1\ a_2)$.`,
      String.raw`**Parity invariance**: although a permutation can be written as a product of transpositions in many ways, whether the count is even or odd is **always invariant**.`,
    ],
    theorem: String.raw`**Disjoint Cycle Decomposition & Order Theorem**: every permutation $\sigma \in S_n$ factors **uniquely** (up to order of factors) as a product of disjoint cycles $\sigma = c_1 c_2 \cdots c_m$ of lengths $L_1, L_2, \dots, L_m$. Its order (smallest $r \ge 1$ with $\sigma^r = e$) is **$\operatorname{lcm}(L_1, L_2, \dots, L_m)$**, and its sign is **$\operatorname{sgn}(\sigma) = (-1)^{\sum (L_i - 1)}$**.`,
    proof: [
      {
        step: String.raw`**Step 1 (Orbits close into cycles)**: for any $x \in \{1, \dots, n\}$, inspect the sequence $x, \sigma(x), \sigma^2(x), \dots$.`,
        formula: String.raw`\sigma^i(x) = \sigma^j(x)\ (0 \le i < j) \implies \sigma^{j - i}(x) = x`,
        reason: String.raw`Because $\{1, \dots, n\}$ is finite, the [[mathematics/combinatorics/counting-methods/counting-and-pigeonhole-principles|pigeonhole principle]] forces a repeat. Applying $\sigma^{-i}$ shows the very first repeat returns directly to $x$, forming a closed cycle.`,
      },
      {
        step: String.raw`**Step 2 (Distinct orbits are disjoint)**: if two orbits share an element $y$, both contain all $\sigma^k(y)$ and therefore coincide completely.`,
        formula: String.raw`\{1, 2, \dots, n\} = O_1 \sqcup O_2 \sqcup \dots \sqcup O_m,\qquad \sigma = c_1 c_2 \cdots c_m`,
        reason: String.raw`Thus $\{1, \dots, n\}$ partitions into disjoint orbits, and restricting $\sigma$ to orbit $O_i$ defines the cycle $c_i$ of length $L_i = |O_i|$.`,
      },
      {
        step: String.raw`**Step 3 (Order equals the least common multiple)**: because disjoint cycles commute, powers distribute across each cycle independently.`,
        formula: String.raw`\sigma^r = c_1^r c_2^r \cdots c_m^r = e \iff (\forall i,\ c_i^r = e) \iff (\forall i,\ L_i \mid r)`,
        reason: String.raw`A cycle of length $L_i$ returns to the identity precisely when $L_i$ divides $r$. The smallest positive $r$ divisible by every $L_i$ is **$\operatorname{lcm}(L_1, \dots, L_m)$**.`,
      },
      {
        step: String.raw`**Step 4 (Parity via transpositions)**: decompose each cycle $c_i$ of length $L_i$ into $L_i - 1$ transpositions.`,
        formula: String.raw`\operatorname{sgn}(\sigma) = \prod_{i=1}^{m} (-1)^{L_i - 1} = (-1)^{\sum_{i=1}^{m}(L_i - 1)} = (-1)^{n - m}`,
        reason: String.raw`Each transposition flips the sign by $-1$, so a $k$-cycle has sign $(-1)^{k-1}$, and the full permutation has sign $(-1)^{n - m}$, where $m$ counts all disjoint cycles (including fixed points).`,
      },
    ],
    keyProperties: [
      {
        title: 'Unique subgroup per divisor in $\mathbb{Z}_n$',
        formula: String.raw`d \mid n \implies \exists!\ H \le \mathbb{Z}_n \text{ with } |H| = d`,
        text: String.raw`Inside the cyclic group $\mathbb{Z}_n$, every divisor $d$ of $n$ corresponds to **exactly one** subgroup of order $d$, generated by $n / d$.`,
      },
      {
        title: 'Cayley’s Theorem',
        formula: String.raw`\forall G\ (|G| = n) \implies G \cong H \le S_n`,
        text: String.raw`Every finite group of order $n$ is isomorphic to a subgroup of $S_n$, meaning permutations capture **all** finite group structures.`,
      },
      {
        title: 'The alternating group $A_n$ is normal',
        formula: String.raw`A_n \trianglelefteq S_n,\qquad |A_n| = \frac{n!}{2},\qquad S_n / A_n \cong \mathbb{Z}_2`,
        text: String.raw`Because $A_n$ is the kernel of the sign homomorphism $\operatorname{sgn}$, it is a [[mathematics/abstract-algebra/groups-and-symmetry/normal-subgroups-and-quotient-groups|normal subgroup]] of index **$2$**.`,
      },
      {
        title: 'Simplicity of $A_5$ and quintic equations',
        formula: String.raw`|A_5| = 60,\qquad A_5 \text{ is a simple non-abelian group}`,
        text: String.raw`Precisely because $A_5$ has no proper nontrivial normal subgroups, [[mathematics/abstract-algebra/rings-and-fields/galois-theory-and-solvability|Galois theory]] proves that the general degree-$5$ equation has no radical formula.`,
      },
    ],
    examples: [
      String.raw`Decompose $\sigma = \begin{pmatrix} 1 & 2 & 3 & 4 & 5 \\ 2 & 3 & 1 & 5 & 4 \end{pmatrix}$ in $S_5$. Tracing orbits gives $1 \mapsto 2 \mapsto 3 \mapsto 1$ (length **$3$**) and $4 \mapsto 5 \mapsto 4$ (length **$2$**), so **$\sigma = (1\ 2\ 3)(4\ 5)$**. Its order is $\operatorname{lcm}(3, 2) =$ **$6$**. It uses $(3 - 1) + (2 - 1) = 3$ transpositions, so $\sigma$ is **odd** ($\operatorname{sgn}(\sigma) = -1$).`,
      String.raw`In the cyclic group $\mathbb{Z}_6 = \{0, 1, 2, 3, 4, 5\}$, the elements coprime to $6$ are **$1$** and **$5$** ($\varphi(6) = 2$), so only they generate the full group. Meanwhile $2$ generates $\{0, 2, 4\}$ of order **$3$**, and $3$ generates $\{0, 3\}$ of order **$2$**.`,
    ],
    exercises: [
      {
        question: String.raw`Write $\tau = \begin{pmatrix} 1 & 2 & 3 & 4 & 5 & 6 \\ 3 & 5 & 4 & 1 & 6 & 2 \end{pmatrix} \in S_6$ as a product of disjoint cycles and find its order and parity.`,
        solution: String.raw`Tracing the orbits gives $1 \mapsto 3 \mapsto 4 \mapsto 1$ and $2 \mapsto 5 \mapsto 6 \mapsto 2$, so **$\tau = (1\ 3\ 4)(2\ 5\ 6)$**. Both cycles have length **$3$**, giving order $\operatorname{lcm}(3, 3) =$ **$3$**. Each $3$-cycle uses $2$ transpositions, for $2 + 2 = 4$ total, so $\tau$ is **even** ($\operatorname{sgn}(\tau) = +1$, $\tau \in A_6$).`,
      },
      {
        question: String.raw`How many generators does the cyclic group $\mathbb{Z}_{10}$ have, and which elements are they?`,
        solution: String.raw`The generators of $\mathbb{Z}_{10}$ are the remainders $a \in \{1, \dots, 9\}$ coprime to **$10$**. They are **$\{1, 3, 7, 9\}$**, totaling $\varphi(10) = 10(1 - 1/2)(1 - 1/5) =$ **$4$** generators.`,
      },
    ],
  },
  interactive: {
    type: 'permutation-cycles-lab',
    title: {
      bg: 'Лаборатория за циклово разлагане на пермутации в S₅',
      en: 'Permutation Disjoint Cycles & Parity Explorer (S₅)',
    },
    intro: {
      bg: String.raw`Избери пермутация в $S_5$ или щракни върху две позиции, за да ги размениш, и наблюдавай как пермутацията се разпада на непресичащи се цикли с изчислен ред и четност.`,
      en: String.raw`Pick a permutation in $S_5$ or swap any two positions to watch the disjoint cycle decomposition, element order, and parity update live.`,
    },
  },
};
