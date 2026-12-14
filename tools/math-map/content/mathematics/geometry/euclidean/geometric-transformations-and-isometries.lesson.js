// Lesson: Geometric Transformations, Isometries & Homothety (BG + EN)
export default {
  meta: {
    id: 'geometric-transformations-and-isometries',
    order: 9,
    year: 1872,
    yearLabel: { bg: '1872 г.', en: '1872' },
    figure: { bg: 'Феликс Клайн', en: 'Felix Klein' },
    timelineNote: {
      bg: 'В своята Ерлангенска програма Феликс Клайн обединява геометрията като наука за свойствата, които остават непроменени при групи от преобразования.',
      en: 'In his Erlangen Program, Felix Klein unifies geometry as the study of properties preserved under groups of transformations.',
    },
    historyImage: {
      wikiTitle: 'Felix_Klein',
      caption: {
        bg: 'Феликс Клайн (1849 - 1925), автор на Ерлангенската програма от 1872 г.',
        en: 'Felix Klein (1849 - 1925), author of the 1872 Erlangen Program',
      },
    },
    prerequisites: [
      'mathematics/geometry/euclidean/congruent-triangles',
      'mathematics/geometry/euclidean/similar-triangles',
      'mathematics/geometry/analytic/vectors-in-the-plane',
    ],
    next: [
      'mathematics/abstract-algebra/groups-and-symmetry/groups-and-symmetry',
    ],
  },
  bg: {
    title: 'Геометрични преобразования, еднаквости и хомотетия',
    history: String.raw`В продължение на две хилядолетия геометрията изучавала фигурите като неподвижни чертежи върху листа. През **$1872$ г.** младият немски математик **Феликс Клайн** обявява в университета в Ерланген нова гледна точка: геометрията е науката за **преобразованията** и за свойствата, които **не се променят** при тях. Когато плъзгаш, завърташ или огледално отразяваш фигура, разстоянията и ъглите остават същите (това са **еднаквости**). Когато я увеличаваш или смаляваш равномерно от един център (**хомотетия**), разстоянията се умножават по мащаб $k$, но ъглите и формата се запазват. Тази идея свързва класическата геометрия на Евклид директно с [[mathematics/abstract-algebra/groups-and-symmetry/groups-and-symmetry|теорията на групите]] и компютърната графика.`,
    notation: [
      {
        symbol: String.raw`T_{\vec{v}}(P) = P + \vec{v}`,
        meaning: String.raw`**Транслация (успоредно пренасяне)** с вектор $\vec{v}$: премества всяка точка на еднакво разстояние и в една и съща посока.`,
      },
      {
        symbol: String.raw`R_{O,\theta}(P)`,
        meaning: String.raw`**Ротация (завъртане)** около център $O$ на ъгъл $\theta$: запазва разстоянието до $O$ и ориентацията на фигурата.`,
      },
      {
        symbol: String.raw`S_{\ell}(P)`,
        meaning: String.raw`**Осева симетрия (отражение)** спрямо права $\ell$: обръща ориентацията на равнината, но запазва всички разстояния.`,
      },
      {
        symbol: String.raw`H_{O,k}(P) = O + k(P - O)`,
        meaning: String.raw`**Хомотетия** с център $O$ и коефициент $k \ne 0$: мащабира всички дължини $|k|$ пъти и запазва ъглите.`,
      },
      {
        symbol: String.raw`|f(A)f(B)| = |AB|`,
        meaning: String.raw`**Изометрия (еднаквост)**: преобразование на равнината, което запазва разстоянието между всяка двойка точки $A$ и $B$.`,
      },
    ],
    axiomsAndDefinitions: String.raw`Едно преобразование $f$ на равнината съпоставя на всяка точка $P$ точно една точка $P' = f(P)$. Двете най-важни семейства преобразования в евклидовата геометрия са **еднаквостите (изометриите)** и **подобията (хомотетиите)**:`,
    axiomsList: [
      String.raw`**Запазване на разстоянията (изометрия)**: преобразование $f$ е еднаквост, когато за всеки две точки важи **$|f(A)f(B)| = |AB|$**. Такива са транслацията, ротацията и осевата симетрия.`,
      String.raw`**Директни и индиректни еднаквости**: транслацията и ротацията запазват посоката на обхождане на триъгълника (по или обратно на часовниковата стрелка), докато осевата симетрия я обръща.`,
      String.raw`**Мащабиране при хомотетия**: при $H_{O,k}$ образът на всяка отсечка $AB$ е успоредна отсечка $A'B'$ с дължина **$|A'B'| = |k|\cdot|AB|$**, а лицата се променят **$k^2$ пъти**.`,
      String.raw`**Композиция на преобразования**: последователното прилагане на две еднаквости $g \circ f$ отново е еднаквост, затова всички изометрии образуват [[mathematics/abstract-algebra/groups-and-symmetry/groups-and-symmetry|група]].`,
    ],
    theorem: String.raw`**Класификационна теорема за изометриите (Шал и Картан)**: всяка еднаквост на равнината може да се представи като композиция на **най-много три осеви симетрии**. В частност: композицията на две отражения спрямо успоредни прави е **транслация**, а спрямо пресичащи се прави под ъгъл $\alpha$ е **ротация на ъгъл $2\alpha$** около пресечната им точка.`,
    proof: [
      {
        step: String.raw`**Стъпка 1 (Еднаквостта се определя от три неколинеарни точки)**: нека $A, B, C$ са върховете на триъгълник, а $A', B', C'$ са техните образи при изометрия $f$.`,
        formula: String.raw`|A'B'| = |AB|,\quad |B'C'| = |BC|,\quad |C'A'| = |CA|`,
        reason: String.raw`Всяка друга точка $P$ в равнината е определена еднозначно от разстоянията си до трите неколинеарни точки $A, B, C$.`,
      },
      {
        step: String.raw`**Стъпка 2 (Първо отражение съвпада $A$ с $A'$)**: ако $A \ne A'$, отразяваме равнината спрямо симетралата $\ell_1$ на отсечката $AA'$.`,
        formula: String.raw`S_{\ell_1}(A) = A',\qquad B_1 = S_{\ell_1}(B),\quad C_1 = S_{\ell_1}(C)`,
        reason: String.raw`Симетралата е множеството от точки на равни разстояния от $A$ и $A'$, затова отражението праща $A$ точно в $A'$.`,
      },
      {
        step: String.raw`**Стъпка 3 (Второ отражение съвпада $B_1$ с $B'$)**: понеже $|A'B_1| = |AB| = |A'B'|$, точката $A'$ лежи върху симетралата $\ell_2$ на $B_1B'$.`,
        formula: String.raw`S_{\ell_2}(A') = A',\qquad S_{\ell_2}(B_1) = B'`,
        reason: String.raw`Отражението спрямо $\ell_2$ оставя $A'$ неподвижна и праща $B_1$ точно в $B'$.`,
      },
      {
        step: String.raw`**Стъпка 4 (Най-много трето отражение за $C_2$)**: точката $C_2 = S_{\ell_2}(C_1)$ е на същите разстояния от $A'$ и $B'$ както $C'$.`,
        formula: String.raw`C_2 = C' \quad \text{или} \quad S_{A'B'}(C_2) = C'`,
        reason: String.raw`В първия случай са стигнали най-много $2$ отражения (директна еднаквост: транслация или ротация). Във втория отразяваме още веднъж спрямо правата $A'B'$, получавайки най-много $3$ отражения.`,
      },
    ],
    keyProperties: [
      {
        title: 'Две успоредни огледала дават транслация',
        formula: String.raw`S_{\ell_2} \circ S_{\ell_1} = T_{\vec{v}},\qquad |\vec{v}| = 2d(\ell_1, \ell_2)`,
        text: String.raw`Отражението последователно в две успоредни прави на разстояние $d$ измества всяка фигура перпендикулярно на разстояние $2d$.`,
      },
      {
        title: 'Две пресичащи се огледала дават ротация',
        formula: String.raw`S_{\ell_2} \circ S_{\ell_1} = R_{O, 2\alpha}`,
        text: String.raw`Ако двете прави се пресичат в точка $O$ под ъгъл $\alpha$, последователното отразяване завърта равнината около $O$ точно на двоен ъгъл $2\alpha$.`,
      },
      {
        title: 'Хомотетия и мащаб на лицето',
        formula: String.raw`|A'B'| = |k|\cdot|AB|,\qquad S(F') = k^2 \cdot S(F)`,
        text: String.raw`При удвояване на линейните размери ($k = 2$) периметърът става $2$ пъти по-голям, а лицето нараства $4$ пъти.`,
      },
      {
        title: 'Отрицателен коефициент на хомотетия',
        formula: String.raw`H_{O,-1} = R_{O,180^\circ}`,
        text: String.raw`Когато $k = -1$, хомотетията съвпада с централната симетрия (завъртане на $180^\circ$ около центъра $O$).`,
      },
    ],
    examples: [
      String.raw`**Завъртане на точка в координатната равнина**: точката $P(3, 1)$ се завърта на $90^\circ$ обратно на часовниковата стрелка около началото $O(0, 0)$. По формулата $(x, y) \mapsto (-y, x)$ получаваме образа **$P'(-1, 3)$**. Проверка за разстоянието до $O$: $\sqrt{3^2 + 1^2} = \sqrt{10} = \sqrt{(-1)^2 + 3^2}$.`,
      String.raw`**Хомотетия с център $O(0, 0)$ и мащаб $k = 2.5$**: триъгълник с лице $S = 8\text{ см}^2$ и страна $a = 4\text{ см}$ се преобразува в подобен триъгълник със страна $a' = 2.5 \cdot 4 =$ **$10\text{ см}$** и лице $S' = 2.5^2 \cdot 8 = 6.25 \cdot 8 =$ **$50\text{ см}^2$**.`,
    ],
    exercises: [
      {
        question: String.raw`Две пресичащи се прави $\ell_1$ и $\ell_2$ сключват остър ъгъл $35^\circ$. Какво преобразование е композицията $S_{\ell_2} \circ S_{\ell_1}$?`,
        solution: String.raw`По теоремата за композиция на две отражения спрямо пресичащи се прави, $S_{\ell_2} \circ S_{\ell_1}$ е **ротация около пресечната им точка на ъгъл $2 \cdot 35^\circ = 70^\circ$** в посоката от $\ell_1$ към $\ell_2$.`,
      },
      {
        question: String.raw`Точката $A(2, -3)$ се подлага първо на отражение спрямо оста $Ox$, а после на хомотетия с център $O(0, 0)$ и коефициент $k = 3$. Намери координатите на крайния образ $A''$.`,
        solution: String.raw`Отражението спрямо оста $Ox$ обръща знака на $y$-координатата: $A' = (2, 3)$. Хомотетията с център $O(0, 0)$ и $k = 3$ умножава двете координати по $3$: **$A'' = (6, 9)$**.`,
      },
    ],
  },
  en: {
    title: 'Geometric Transformations, Isometries & Homothety',
    history: String.raw`For two millennia, geometry studied shapes as static drawings frozen on a page. In **$1872$**, the young German mathematician **Felix Klein** announced a unifying vision at the University of Erlangen: geometry is the study of **transformations** and the invariants that **stay unchanged** under them. Sliding, rotating, or reflecting a figure preserves all distances and angles (these are **isometries**). Scaling uniformly from a center (**homothety**) multiplies lengths by $|k|$ while preserving angles and shape. This perspective connects Euclid’s classical geometry directly to [[mathematics/abstract-algebra/groups-and-symmetry/groups-and-symmetry|group theory]] and modern computer graphics.`,
    notation: [
      {
        symbol: String.raw`T_{\vec{v}}(P) = P + \vec{v}`,
        meaning: String.raw`**Translation** by vector $\vec{v}$: shifts every point by the same distance in the same direction.`,
      },
      {
        symbol: String.raw`R_{O,\theta}(P)`,
        meaning: String.raw`**Rotation** about center $O$ through angle $\theta$: preserves distance to $O$ and plane orientation.`,
      },
      {
        symbol: String.raw`S_{\ell}(P)`,
        meaning: String.raw`**Reflection** across line $\ell$: reverses plane orientation while keeping all distances exact.`,
      },
      {
        symbol: String.raw`H_{O,k}(P) = O + k(P - O)`,
        meaning: String.raw`**Homothety (dilation)** with center $O$ and ratio $k \ne 0$: scales every segment by $|k|$ and preserves angles.`,
      },
      {
        symbol: String.raw`|f(A)f(B)| = |AB|`,
        meaning: String.raw`**Isometry (rigid motion)**: a transformation of the plane that preserves the distance between every pair of points $A$ and $B$.`,
      },
    ],
    axiomsAndDefinitions: String.raw`A plane transformation $f$ maps every point $P$ to a unique image $P' = f(P)$. The two core geometric families are **isometries** (rigid motions) and **homotheties** (central scalings):`,
    axiomsList: [
      String.raw`**Distance preservation (isometry)**: $f$ is an isometry whenever **$|f(A)f(B)| = |AB|$** for all points $A, B$. Translations, rotations, and reflections are isometries.`,
      String.raw`**Direct vs opposite isometries**: translations and rotations preserve orientation (clockwise vs counterclockwise), whereas reflections reverse orientation.`,
      String.raw`**Homothety scaling**: under $H_{O,k}$, every segment $AB$ maps to a parallel segment $A'B'$ of length **$|A'B'| = |k|\cdot|AB|$**, and areas scale by **$k^2$**.`,
      String.raw`**Composition closure**: applying one isometry after another ($g \circ f$) always yields another isometry, so rigid motions form a [[mathematics/abstract-algebra/groups-and-symmetry/groups-and-symmetry|group]].`,
    ],
    theorem: String.raw`**Classification of Plane Isometries (Chasles and Cartan)**: every isometry of the Euclidean plane is a composition of **at most three reflections**. In particular, composing reflections across two parallel lines yields a **translation**, and across two lines intersecting at angle $\alpha$ yields a **rotation by $2\alpha$** about their intersection.`,
    proof: [
      {
        step: String.raw`**Step 1 (Determined by three non-collinear points)**: let $A, B, C$ be a triangle and let $A', B', C'$ be their images under an isometry $f$.`,
        formula: String.raw`|A'B'| = |AB|,\quad |B'C'| = |BC|,\quad |C'A'| = |CA|`,
        reason: String.raw`Every point $P$ in the plane is uniquely determined by its three distances to the non-collinear points $A, B, C$.`,
      },
      {
        step: String.raw`**Step 2 (First reflection aligns $A$ with $A'$)**: if $A \ne A'$, reflect across the perpendicular bisector $\ell_1$ of segment $AA'$.`,
        formula: String.raw`S_{\ell_1}(A) = A',\qquad B_1 = S_{\ell_1}(B),\quad C_1 = S_{\ell_1}(C)`,
        reason: String.raw`Every point on $\ell_1$ is equidistant from $A$ and $A'$, so reflecting across $\ell_1$ carries $A$ directly onto $A'$.`,
      },
      {
        step: String.raw`**Step 3 (Second reflection aligns $B_1$ with $B'$)**: because $|A'B_1| = |AB| = |A'B'|$, the point $A'$ lies on the perpendicular bisector $\ell_2$ of $B_1B'$.`,
        formula: String.raw`S_{\ell_2}(A') = A',\qquad S_{\ell_2}(B_1) = B'`,
        reason: String.raw`Reflecting across $\ell_2$ leaves $A'$ fixed while moving $B_1$ directly onto $B'$.`,
      },
      {
        step: String.raw`**Step 4 (At most a third reflection for $C_2$)**: the image $C_2 = S_{\ell_2}(C_1)$ sits at the same distances from $A'$ and $B'$ as $C'$.`,
        formula: String.raw`C_2 = C' \quad \text{or} \quad S_{A'B'}(C_2) = C'`,
        reason: String.raw`If $C_2 = C'$, at most $2$ reflections sufficed (a direct isometry: translation or rotation). Otherwise one final reflection across line $A'B'$ aligns $C_2$ with $C'$ in at most $3$ reflections.`,
      },
    ],
    keyProperties: [
      {
        title: 'Two parallel mirrors yield a translation',
        formula: String.raw`S_{\ell_2} \circ S_{\ell_1} = T_{\vec{v}},\qquad |\vec{v}| = 2d(\ell_1, \ell_2)`,
        text: String.raw`Reflecting successively across two parallel lines at distance $d$ shifts every point perpendicularly by $2d$.`,
      },
      {
        title: 'Two intersecting mirrors yield a rotation',
        formula: String.raw`S_{\ell_2} \circ S_{\ell_1} = R_{O, 2\alpha}`,
        text: String.raw`If two mirror lines meet at $O$ at angle $\alpha$, composing both reflections rotates the plane about $O$ by $2\alpha$.`,
      },
      {
        title: 'Homothety and area scaling',
        formula: String.raw`|A'B'| = |k|\cdot|AB|,\qquad S(F') = k^2 \cdot S(F)`,
        text: String.raw`Doubling every linear dimension ($k = 2$) doubles the perimeter and quadruples the area.`,
      },
      {
        title: 'Negative homothety ratio',
        formula: String.raw`H_{O,-1} = R_{O,180^\circ}`,
        text: String.raw`Setting $k = -1$ produces central inversion across $O$, identical to a $180^\circ$ rotation.`,
      },
    ],
    examples: [
      String.raw`**Rotating a point in the coordinate plane**: rotate $P(3, 1)$ by $90^\circ$ counterclockwise about the origin $O(0, 0)$. Applying $(x, y) \mapsto (-y, x)$ gives **$P'(-1, 3)$**. Distance check: $\sqrt{3^2 + 1^2} = \sqrt{10} = \sqrt{(-1)^2 + 3^2}$.`,
      String.raw`**Homothety centered at $O(0, 0)$ with ratio $k = 2.5$**: a triangle with area $S = 8\text{ cm}^2$ and side $a = 4\text{ cm}$ scales to a similar triangle with side $a' = 2.5 \cdot 4 =$ **$10\text{ cm}$** and area $S' = 2.5^2 \cdot 8 = 6.25 \cdot 8 =$ **$50\text{ cm}^2$**.`,
    ],
    exercises: [
      {
        question: String.raw`Two intersecting lines $\ell_1$ and $\ell_2$ meet at an acute angle of $35^\circ$. What single transformation is $S_{\ell_2} \circ S_{\ell_1}$?`,
        solution: String.raw`By the two-reflection theorem, $S_{\ell_2} \circ S_{\ell_1}$ is a **rotation about their intersection point by $2 \cdot 35^\circ = 70^\circ$** in the direction from $\ell_1$ to $\ell_2$.`,
      },
      {
        question: String.raw`Point $A(2, -3)$ is first reflected across the $x$-axis and then scaled by homothety centered at $O(0, 0)$ with ratio $k = 3$. Find the final coordinates $A''$.`,
        solution: String.raw`Reflecting across the $x$-axis negates the $y$-coordinate to give $A' = (2, 3)$. Scaling by $k = 3$ from the origin multiplies both coordinates by $3$, giving **$A'' = (6, 9)$**.`,
      },
    ],
  },
  interactive: {
    type: 'isometry-homothety-lab',
    title: {
      bg: 'Лаборатория за еднаквости и хомотетия',
      en: 'Isometries & Homothety Lab',
    },
    intro: {
      bg: String.raw`Избери вид преобразование (транслация, ротация, отражение или хомотетия) и промени параметъра му, за да сравниш дължините, лицето и ориентацията на триъгълника.`,
      en: String.raw`Choose a transformation (translation, rotation, reflection, or homothety) and adjust its parameter to compare side lengths, area, and orientation of the triangle.`,
    },
  },
};
