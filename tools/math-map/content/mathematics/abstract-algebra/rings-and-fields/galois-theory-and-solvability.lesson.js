// Lesson: Galois Theory and Solvability of Equations (BG + EN, sequential natural language)
export default {
  meta: {
    id: 'galois-theory-and-solvability',
    order: 3,
    year: 1824,
    yearLabel: { bg: '1824 г.', en: '1824' },
    figure: { bg: 'Нилс Хенрик Абел и Еварист Галоа', en: 'Niels Henrik Abel & Évariste Galois' },
    timelineNote: {
      bg: 'Нилс Хенрик Абел доказва, че общото уравнение от пета степен няма формула с радикали, а Еварист Галоа обяснява точно защо чрез симетриите на корените.',
      en: 'Niels Henrik Abel proves that no radical formula solves the general quintic, and Évariste Galois explains exactly why via root symmetries.',
    },
    historyImage: {
      wikiTitle: 'Niels_Henrik_Abel',
      caption: {
        bg: 'Нилс Хенрик Абел (1802 - 1829), доказал през 1824 г. неразрешимостта в радикали на общото уравнение от пета степен',
        en: 'Niels Henrik Abel (1802 - 1829), who proved in 1824 that the general quintic cannot be solved by radicals',
      },
    },
    prerequisites: [
      'mathematics/abstract-algebra/rings-and-fields/fields-and-finite-fields',
      'mathematics/abstract-algebra/groups-and-symmetry/homomorphisms-and-isomorphisms',
      'mathematics/algebra/elementary/quadratic-equations',
      'mathematics/algebra/elementary/complex-numbers',
    ],
    next: [],
  },
  bg: {
    title: 'Теория на Галоа и разрешимост на уравненията',
    history: String.raw`Още древните вавилонци решават [[mathematics/algebra/elementary/quadratic-equations|квадратни уравнения]] с квадратен корен. През XVI век италианските алгебристи откриват формули с корени за уравненията от **трета** и **четвърта** степен. Почти **$300$** години математиците търсят аналогична формула за уравнението от **пета степен** ($a x^5 + b x^4 + c x^3 + d x^2 + e x + f = 0$), докато през **$1824$ г.** норвежецът **Нилс Хенрик Абел** доказва, че такава обща формула **не съществува**. Малко по-късно **Еварист Галоа** разкрива дълбоката причина: всяко уравнение притежава собствена **група на симетрия на корените**, и уравнението се решава с радикали точно когато тази група може да се разбие на поредица от прости абелеви стъпки.`,
    notation: [
      {
        symbol: String.raw`K / F`,
        meaning: String.raw`**Разширение на полета**: по-голямо [[mathematics/abstract-algebra/rings-and-fields/fields-and-finite-fields|поле]] $K$, което съдържа $F$ като подполе. Например $\mathbb{Q}(\sqrt{2}) = \{a + b\sqrt{2} \mid a, b \in \mathbb{Q}\}$ разширява $\mathbb{Q}$, за да включи корените на $x^2 - 2 = 0$.`,
      },
      {
        symbol: String.raw`[K : F]`,
        meaning: String.raw`**Степен на разширението**: размерността на $K$ като векторно пространство над $F$. За $\mathbb{Q}(\sqrt{2})$ над $\mathbb{Q}$ степента е **$2$** с базис $\{1, \sqrt{2}\}$.`,
      },
      {
        symbol: String.raw`\operatorname{Gal}(K / F)`,
        meaning: String.raw`**Група на Галоа**: групата на всички автоморфизми (изоморфизми $\sigma : K \to K$), които оставят всеки елемент на базовото поле $F$ неподвижен. Всеки такъв автоморфизъм пермутира корените на полинома.`,
      },
      {
        symbol: String.raw`A_n \trianglelefteq S_n`,
        meaning: String.raw`**Алтернативна група $A_n$**: подгрупата на четните пермутации в $S_n$ с ред **$n! / 2$**. При $n = 5$ групата $A_5$ има **$60$** елемента и е **проста неабелева група**.`,
      },
      {
        symbol: String.raw`\{e\} = G_0 \trianglelefteq G_1 \trianglelefteq \cdots \trianglelefteq G_k = G`,
        meaning: String.raw`**Разрешима група**: група $G$, която може да се разложи на верига от нормални подгрупи, така че всяка факторгрупа $G_{i} / G_{i-1}$ да е **абелева**.`,
      },
    ],
    axiomsAndDefinitions: String.raw`Идеята на Галоа превръща труден въпрос за алгебрични формули в чист структурен въпрос за крайни групи чрез четири ключови принципа:`,
    axiomsList: [
      String.raw`**Симетрия на корените**: всеки автоморфизъм $\sigma \in \operatorname{Gal}(K / \mathbb{Q})$ запазва събирането, умножението и рационалните числа, затова ако $P(r) = 0$, то $P(\sigma(r)) = \sigma(P(r)) = \sigma(0) = 0$. Следователно $\sigma$ винаги изпраща корен на $P$ в корен на $P$.`,
      String.raw`**Съответствие на Галоа**: междинните полета между $F$ и полето на разлагане $K$ са в точно обратно еднозначно съответствие с **подгрупите** на $\operatorname{Gal}(K / F)$.`,
      String.raw`**Добавяне на радикал $\sqrt[m]{\alpha}$**: разширяването на полето с корен от степен $m$ съответства на преминаване към нормална подгрупа с **абелева (циклична)** факторгрупа.`,
      String.raw`**Защо $n = 5$ е границата**: групите $S_2, S_3$ и $S_4$ са разрешими, но при $n \ge 5$ групата $A_n$ (с ред **$60$** за $A_5$) няма никаква собствена нетривиална нормална подгрупа, тоест е **проста неабелева група**.`,
    ],
    theorem: String.raw`**Теорема на Галоа за разрешимост в радикали (и теорема на Абел-Руфини)**: едно полиномно уравнение $P(x) = 0$ с рационални коефициенти е разрешимо в радикали (чрез $+, -, \cdot, /$ и корени $\sqrt[k]{\cdot}$) **тогава и само тогава**, когато неговата група на Галоа $\operatorname{Gal}(P)$ е **разрешима група**. Тъй като $S_5$ съдържа простата неабелева група $A_5$, общото уравнение от степен **$n \ge 5$** не може да се реши с радикали.`,
    proof: [
      {
        step: String.raw`**Стъпка 1 (Верига от радикали $\implies$ верига от полета)**: ако корените на $P(x) = 0$ се изразяват с радикали, можем да ги построим стъпка по стъпка, добавяйки по един корен $\alpha_i = \sqrt[m_i]{c_i}$ на всяка стъпка.`,
        formula: String.raw`\mathbb{Q} = F_0 \subset F_1 \subset F_2 \subset \cdots \subset F_k,\qquad F_i = F_{i-1}(\sqrt[m_i]{c_i})`,
        reason: String.raw`Всяко такова разширение добавя радикал от предходното поле (заедно със съответните корени на единицата от [[mathematics/algebra/elementary/complex-numbers|комплексните числа]]).`,
      },
      {
        step: String.raw`**Стъпка 2 (Всяка радикална стъпка дава абелева факторгрупа)**: автоморфизмите на $F_i$ над $F_{i-1}$ просто умножават $\sqrt[m_i]{c_i}$ по корени на единицата $\zeta^j$.`,
        formula: String.raw`G_i = \operatorname{Gal}(F_k / F_i),\qquad G_{i-1} / G_i \cong \operatorname{Gal}(F_i / F_{i-1}) \text{ е абелева}`,
        reason: String.raw`По съответствието на Галоа веригата от радикални полета се обръща в нормална верига от подгрупи $\{e\} = G_k \trianglelefteq \cdots \trianglelefteq G_1 \trianglelefteq G_0 = \operatorname{Gal}(P)$ с абелеви фактори.`,
      },
      {
        step: String.raw`**Стъпка 3 (Сравнение за степени $n \le 4$ срещу $n = 5$)**: разлагаме симетричните групи $S_2, S_3, S_4$ на нормални вериги с абелеви фактори.`,
        formula: String.raw`\{e\} \trianglelefteq V_4 \trianglelefteq A_4 \trianglelefteq S_4 \quad (\text{фактори с редове } 2, 3, 2, 2 \text{ са абелеви})`,
        reason: String.raw`За $n = 2, 3, 4$ групата $S_n$ се разпада изцяло на абелеви стъпки, затова съществуват формулите за квадратното, кубичното (Кардано) и биквадратното (Ферари) уравнение.`,
      },
      {
        step: String.raw`**Стъпка 4 (Блокиране при $S_5$)**: в $S_5$ единствената собствена нормална подгрупа над $\{e\}$ е алтернативната група $A_5$ от ред **$60$**.`,
        formula: String.raw`\{e\} \trianglelefteq A_5 \trianglelefteq S_5,\qquad A_5 / \{e\} \cong A_5 \text{ е неабелева и проста}`,
        reason: String.raw`Понеже $A_5$ не може да се разбие повече на по-малки нормални подгрупи и не е абелева, $S_5$ не е разрешима. Уравнения като $x^5 - 4x + 2 = 0$ имат група на Галоа $S_5$, затова корените им са напълно реални числа, но не могат да се изразят с никаква крайна формула от радикали.`,
      },
    ],
    keyProperties: [
      {
        title: 'Степен 2: квадратната формула и симетрията ±√D',
        formula: String.raw`\operatorname{Gal}(\mathbb{Q}(\sqrt{D}) / \mathbb{Q}) \cong \mathbb{Z}_2,\qquad \sigma(a + b\sqrt{D}) = a - b\sqrt{D}`,
        text: String.raw`Единствената нетривиална симетрия на корените на квадратното уравнение просто обръща знака пред $\sqrt{D}$, което отразява формулата $x_{1,2} = \frac{-b \pm \sqrt{D}}{2a}$.`,
      },
      {
        title: 'Конкретно неразрешимо уравнение от пета степен',
        formula: String.raw`P(x) = x^5 - 4x + 2 = 0 \implies \operatorname{Gal}(P) \cong S_5`,
        text: String.raw`Този полином има **$3$** реални и **$2$** комплексно спрегнати корена, неразложим е над $\mathbb{Q}$ и групата му на Галоа е цялата $S_5$, затова няма формула с радикали.`,
      },
      {
        title: 'Някои специални уравнения от пета степен са разрешими',
        formula: String.raw`x^5 - 2 = 0 \implies x = \sqrt[5]{2}\cdot \zeta^k,\qquad |\operatorname{Gal}| = 20 \text{ (разрешима)}`,
        text: String.raw`Теоремата не твърди, че никое уравнение от пета степен няма радикални корени, а че няма **обща** формула и конкретни уравнения с група $S_5$ или $A_5$ са неразрешими.`,
      },
      {
        title: 'Класически геометрични задачи на древността',
        formula: String.raw`[\mathbb{Q}(\sqrt[3]{2}) : \mathbb{Q}] = 3 \ne 2^k \implies \text{удвояването на куба е невъзможно}`,
        text: String.raw`Същата теория на разширенията доказва, че с линийка и пергел (които строят само степени $2^k$) е невъзможно да се удвои кубът или да се раздели произволен ъгъл на три равни части.`,
      },
    ],
    examples: [
      String.raw`За полинома $P(x) = (x^2 - 2)(x^2 - 3)$ корените са $\pm \sqrt{2}$ и $\pm \sqrt{3}$. Всеки автоморфизъм може независимо да смени знака на $\sqrt{2}$ и знака на $\sqrt{3}$, което дава **$4$** симетрии. Групата на Галоа е $V_4 \cong \mathbb{Z}_2 \times \mathbb{Z}_2$ (абелева, следователно разрешима).`,
      String.raw`Сравняваме веригите за $S_3$, $S_4$ и $S_5$: при $S_3$ имаме $\{e\} \trianglelefteq A_3 \trianglelefteq S_3$ с абелеви фактори $\mathbb{Z}_3$ и $\mathbb{Z}_2$ (кубична формула). При $S_4$ имаме $\{e\} \trianglelefteq V_4 \trianglelefteq A_4 \trianglelefteq S_4$ с абелеви фактори (формула на Ферари). При $S_5$ веригата спира до неабелевата проста група $A_5$ от ред **$60$**.`,
    ],
    exercises: [
      {
        question: String.raw`Опиши всички елементи на групата на Галоа на разширението $\mathbb{Q}(\sqrt{5}) / \mathbb{Q}$ и посочи на коя група е изоморфна тя.`,
        solution: String.raw`Всеки автоморфизъм $\sigma$ оставя $\mathbb{Q}$ неподвижно и изпраща $\sqrt{5}$ в корен на $x^2 - 5 = 0$, тоест в $\sqrt{5}$ или в $-\sqrt{5}$. Получаваме точно **$2$** елемента: тъждеството $\sigma_1(a + b\sqrt{5}) = a + b\sqrt{5}$ и спрегнатото $\sigma_2(a + b\sqrt{5}) = a - b\sqrt{5}$. Групата е изоморфна на **$\mathbb{Z}_2$**.`,
      },
      {
        question: String.raw`Може ли уравнението $x^5 - 32 = 0$ да се реши с радикали, въпреки че е от пета степен? Обясни защо.`,
        solution: String.raw`Да. То се записва като $x^5 = 32 = 2^5$, затова корените му са **$x_k = 2 \cdot e^{2\pi i k / 5}$** ($k = 0, 1, 2, 3, 4$), които се изразяват директно с квадратни корени. Групата му на Галоа над $\mathbb{Q}$ е цикличната абелева група **$\mathbb{Z}_4$** (ред **$4$**), която е разрешима.`,
      },
    ],
  },
  en: {
    title: 'Galois Theory and Solvability of Equations',
    history: String.raw`Ancient Babylonians already solved [[mathematics/algebra/elementary/quadratic-equations|quadratic equations]] using square roots. In the sixteenth century, Italian algebraists discovered radical formulas for **cubic** and **quartic** equations. For nearly **$300$** years mathematicians hunted for a matching formula for the **quintic** ($a x^5 + b x^4 + c x^3 + d x^2 + e x + f = 0$), until **$1824$**, when Norwegian mathematician **Niels Henrik Abel** proved no general radical formula exists. Shortly afterward, **Évariste Galois** uncovered the deep structural reason: every polynomial carries a **symmetry group of its roots**, and the equation is solvable by radicals precisely when that group breaks down into abelian steps.`,
    notation: [
      {
        symbol: String.raw`K / F`,
        meaning: String.raw`**Field extension**: a larger [[mathematics/abstract-algebra/rings-and-fields/fields-and-finite-fields|field]] $K$ containing $F$ as a subfield. For example, $\mathbb{Q}(\sqrt{2}) = \{a + b\sqrt{2} \mid a, b \in \mathbb{Q}\}$ extends $\mathbb{Q}$ to include the roots of $x^2 - 2 = 0$.`,
      },
      {
        symbol: String.raw`[K : F]`,
        meaning: String.raw`**Degree of the extension**: the dimension of $K$ as a vector space over $F$. For $\mathbb{Q}(\sqrt{2})$ over $\mathbb{Q}$, the degree is **$2$** with basis $\{1, \sqrt{2}\}$.`,
      },
      {
        symbol: String.raw`\operatorname{Gal}(K / F)`,
        meaning: String.raw`**Galois group**: the group of all field automorphisms $\sigma : K \to K$ that keep every element of the base field $F$ fixed. Each automorphism permutes the polynomial’s roots.`,
      },
      {
        symbol: String.raw`A_n \trianglelefteq S_n`,
        meaning: String.raw`**Alternating group $A_n$**: the subgroup of even permutations in $S_n$ of order **$n! / 2$**. At $n = 5$, $A_5$ has **$60$** elements and is a **non-abelian simple group**.`,
      },
      {
        symbol: String.raw`\{e\} = G_0 \trianglelefteq G_1 \trianglelefteq \cdots \trianglelefteq G_k = G`,
        meaning: String.raw`**Solvable group**: a group $G$ admitting a chain of normal subgroups whose successive quotient groups $G_i / G_{i-1}$ are all **abelian**.`,
      },
    ],
    axiomsAndDefinitions: String.raw`Galois translated the hard question of finding explicit root formulas into a clean structural question about finite groups via four core principles:`,
    axiomsList: [
      String.raw`**Root symmetry**: every automorphism $\sigma \in \operatorname{Gal}(K / \mathbb{Q})$ preserves addition, multiplication, and rational coefficients, so $P(r) = 0 \implies P(\sigma(r)) = \sigma(P(r)) = 0$. Hence $\sigma$ always permutes the roots of $P$.`,
      String.raw`**Galois correspondence**: intermediate fields between $F$ and the splitting field $K$ correspond in exact order-reversing bijection to **subgroups** of $\operatorname{Gal}(K / F)$.`,
      String.raw`**Adjoining a radical $\sqrt[m]{\alpha}$**: extending a field by an $m$-th root corresponds to stepping down to a normal subgroup whose quotient group is **abelian (cyclic)**.`,
      String.raw`**Why degree $5$ is the barrier**: the symmetric groups $S_2, S_3, S_4$ are solvable, whereas for $n \ge 5$ the alternating group $A_n$ (order **$60$** for $A_5$) has no proper non-identity normal subgroup and is **non-abelian simple**.`,
    ],
    theorem: String.raw`**Galois’s Criterion for Solvability by Radicals (and Abel-Ruffini Theorem)**: a polynomial equation $P(x) = 0$ with rational coefficients is solvable by radicals (using $+, -, \cdot, /$ and roots $\sqrt[k]{\cdot}$) **if and only if** its Galois group $\operatorname{Gal}(P)$ is a **solvable group**. Since $S_5$ contains the non-abelian simple group $A_5$, the general equation of degree **$n \ge 5$** has no radical formula.`,
    proof: [
      {
        step: String.raw`**Step 1 (Tower of radicals $\implies$ tower of fields)**: if the roots of $P(x) = 0$ can be expressed by radicals, we construct them step by step by adjoining one root $\alpha_i = \sqrt[m_i]{c_i}$ at a time.`,
        formula: String.raw`\mathbb{Q} = F_0 \subset F_1 \subset F_2 \subset \cdots \subset F_k,\qquad F_i = F_{i-1}(\sqrt[m_i]{c_i})`,
        reason: String.raw`Each layer adjoins an $m_i$-th root from the preceding field (along with the needed roots of unity from the [[mathematics/algebra/elementary/complex-numbers|complex numbers]]).`,
      },
      {
        step: String.raw`**Step 2 (Each radical layer yields an abelian quotient)**: automorphisms of $F_i$ over $F_{i-1}$ simply multiply $\sqrt[m_i]{c_i}$ by roots of unity $\zeta^j$.`,
        formula: String.raw`G_i = \operatorname{Gal}(F_k / F_i),\qquad G_{i-1} / G_i \cong \operatorname{Gal}(F_i / F_{i-1}) \text{ is abelian}`,
        reason: String.raw`By the Galois correspondence, the radical field tower reverses into a normal chain of subgroups $\{e\} = G_k \trianglelefteq \cdots \trianglelefteq G_1 \trianglelefteq G_0 = \operatorname{Gal}(P)$ with abelian quotients.`,
      },
      {
        step: String.raw`**Step 3 (Contrasting degrees $n \le 4$ against $n = 5$)**: decompose $S_2, S_3, S_4$ into normal chains with abelian quotients.`,
        formula: String.raw`\{e\} \trianglelefteq V_4 \trianglelefteq A_4 \trianglelefteq S_4 \quad (\text{quotient orders } 2, 3, 2, 2 \text{ are abelian})`,
        reason: String.raw`For $n = 2, 3, 4$, $S_n$ splits completely into abelian layers, explaining why quadratic, cubic (Cardano), and quartic (Ferrari) formulas exist.`,
      },
      {
        step: String.raw`**Step 4 (The obstruction at $S_5$)**: inside $S_5$, the only proper normal subgroup above $\{e\}$ is the alternating group $A_5$ of order **$60$**.`,
        formula: String.raw`\{e\} \trianglelefteq A_5 \trianglelefteq S_5,\qquad A_5 / \{e\} \cong A_5 \text{ is non-abelian and simple}`,
        reason: String.raw`Because $A_5$ cannot be broken down further and is non-abelian, $S_5$ is not solvable. Concrete polynomials like $x^5 - 4x + 2 = 0$ have Galois group $S_5$, so their real roots cannot be written using any finite expression of radicals.`,
      },
    ],
    keyProperties: [
      {
        title: 'Degree 2: the quadratic formula and ±√D symmetry',
        formula: String.raw`\operatorname{Gal}(\mathbb{Q}(\sqrt{D}) / \mathbb{Q}) \cong \mathbb{Z}_2,\qquad \sigma(a + b\sqrt{D}) = a - b\sqrt{D}`,
        text: String.raw`The sole non-identity symmetry of a quadratic swaps $+\sqrt{D}$ with $-\sqrt{D}$, mirroring the $\pm \sqrt{D}$ sign in the quadratic formula.`,
      },
      {
        title: 'An explicit unsolvable quintic',
        formula: String.raw`P(x) = x^5 - 4x + 2 = 0 \implies \operatorname{Gal}(P) \cong S_5`,
        text: String.raw`This irreducible polynomial has **$3$** real and **$2$** complex conjugate roots, forcing its Galois group to be all of $S_5$, hence unsolvable by radicals.`,
      },
      {
        title: 'Special quintics can still be solvable',
        formula: String.raw`x^5 - 2 = 0 \implies x = \sqrt[5]{2}\cdot \zeta^k,\qquad |\operatorname{Gal}| = 20 \text{ (solvable)}`,
        text: String.raw`The theorem does not claim every quintic is unsolvable, only that no **general** formula exists and polynomials with Galois group $S_5$ or $A_5$ cannot be solved by radicals.`,
      },
      {
        title: 'Classical compass-and-straightedge impossibilities',
        formula: String.raw`[\mathbb{Q}(\sqrt[3]{2}) : \mathbb{Q}] = 3 \ne 2^k \implies \text{doubling the cube is impossible}`,
        text: String.raw`Field-extension degrees also prove that straightedge and compass (which only build extensions of degree $2^k$) can never double the cube or trisect a general angle.`,
      },
    ],
    examples: [
      String.raw`For $P(x) = (x^2 - 2)(x^2 - 3)$, the roots are $\pm \sqrt{2}$ and $\pm \sqrt{3}$. An automorphism can flip the sign of $\sqrt{2}$ and the sign of $\sqrt{3}$ independently, producing **$4$** symmetries. The Galois group is $V_4 \cong \mathbb{Z}_2 \times \mathbb{Z}_2$ (abelian, hence solvable).`,
      String.raw`Compare the composition series of $S_3$, $S_4$, and $S_5$: $S_3$ has $\{e\} \trianglelefteq A_3 \trianglelefteq S_3$ with abelian quotients $\mathbb{Z}_3, \mathbb{Z}_2$ (cubic formula). For $S_4$, $\{e\} \trianglelefteq V_4 \trianglelefteq A_4 \trianglelefteq S_4$ has all abelian quotients (quartic formula). For $S_5$, the chain stalls at the non-abelian simple group $A_5$ of order **$60$**.`,
    ],
    exercises: [
      {
        question: String.raw`Describe every element of the Galois group of $\mathbb{Q}(\sqrt{5}) / \mathbb{Q}$ and identify which standard group it is isomorphic to.`,
        solution: String.raw`Every automorphism $\sigma$ fixes $\mathbb{Q}$ and sends $\sqrt{5}$ to a root of $x^2 - 5 = 0$, namely $\sqrt{5}$ or $-\sqrt{5}$. This gives exactly **$2$** elements: the identity $\sigma_1(a + b\sqrt{5}) = a + b\sqrt{5}$ and conjugation $\sigma_2(a + b\sqrt{5}) = a - b\sqrt{5}$, isomorphic to **$\mathbb{Z}_2$**.`,
      },
      {
        question: String.raw`Can the quintic equation $x^5 - 32 = 0$ be solved by radicals even though its degree is $5$? Explain why.`,
        solution: String.raw`Yes. Rewriting as $x^5 = 32 = 2^5$ gives the roots **$x_k = 2 \cdot e^{2\pi i k / 5}$** ($k = 0, 1, 2, 3, 4$), which are expressible using square roots. Its Galois group over $\mathbb{Q}$ is the cyclic abelian group **$\mathbb{Z}_4$** (order **$4$**), which is solvable.`,
      },
    ],
  },
  interactive: {
    type: 'root-permutation-lab',
    title: {
      bg: 'Симетрии на корените и разрешимост на Sₙ (n = 2 … 5)',
      en: 'Root Symmetries & Solvability Tower of Sₙ (n = 2 … 5)',
    },
    intro: {
      bg: String.raw`Избери степента $n$ на уравнението от $2$ до $5$, за да проследиш нормалната верига на групата $S_n$ и да видиш точно къде групата $A_5$ спира разрешимостта в радикали.`,
      en: String.raw`Select a polynomial degree $n$ from $2$ to $5$ to inspect the normal decomposition chain of $S_n$ and see exactly where $A_5$ halts solvability by radicals.`,
    },
  },
};
