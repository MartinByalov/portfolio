// Lesson: Cross & Scalar Triple Product, Volume & Skew Lines (BG + EN)
export default {
  meta: {
    id: 'cross-product-triple-product-and-skew-lines',
    order: 6.5,
    year: 1881,
    yearLabel: { bg: '1881 г.', en: '1881' },
    figure: { bg: 'Джозая Уилард Гибс', en: 'Josiah Willard Gibbs' },
    timelineNote: {
      bg: 'Джозая Уилард Гибс систематизира модерната тримерна векторна алгебра със скаларно, векторно и смесено произведение за геометрията и физиката.',
      en: 'Josiah Willard Gibbs systematizes modern 3D vector algebra with dot, cross, and scalar triple products for geometry and physics.',
    },
    historyImage: {
      wikiTitle: 'Josiah_Willard_Gibbs',
      caption: {
        bg: 'Джозая Уилард Гибс (1839 - 1903), създател на съвременния запис на векторното и смесеното произведение',
        en: 'Josiah Willard Gibbs (1839 - 1903), creator of modern notation for the cross and scalar triple products',
      },
    },
    prerequisites: [
      'mathematics/geometry/analytic/vectors-in-the-plane',
      'mathematics/geometry/analytic/analytic-geometry-3d',
      'mathematics/algebra/linear/matrices/determinants-and-inverses',
    ],
    next: [
      'mathematics/algebra/linear/matrices/orthogonality-and-gram-schmidt',
      'mathematics/analysis/integral/double-integrals-and-fubini-theorem',
    ],
  },
  bg: {
    title: 'Векторно и смесено произведение, обем и кръстосани прави',
    history: String.raw`В [[mathematics/geometry/analytic/analytic-geometry-3d|тримерната аналитична геометрия]] две прави в пространството могат да не се пресичат и да не са успоредни: те са **кръстосани прави**. Как да намерим най-краткото разстояние между два моста на различни нива или обема на наклонен паралелепипед, без да решаваме тромави системи? През **$1881$ г.** американският математик и физик **Джозая Уилард Гибс** (заедно с Оливър Хевисайд) отделя векторната част от кватернионите на Хамилтън и въвежда модерните операции **векторно произведение** $\vec{u} \times \vec{v}$ и **смесено произведение** $[\vec{u}, \vec{v}, \vec{w}]$, с които лицата, обемите и 3D разстоянията стават кратки формули с [[mathematics/algebra/linear/matrices/determinants-and-inverses|детерминанти]].`,
    notation: [
      {
        symbol: String.raw`\vec{u} \times \vec{v}`,
        meaning: String.raw`**Векторно произведение** на $\vec{u}, \vec{v} \in \mathbb{R}^3$: вектор, перпендикулярен и на $\vec{u}$, и на $\vec{v}$, с дължина $\|\vec{u}\|\,\|\vec{v}\|\sin\theta$ (лице на успоредника им).`,
      },
      {
        symbol: String.raw`[\vec{u}, \vec{v}, \vec{w}] = \vec{u} \cdot (\vec{v} \times \vec{w})`,
        meaning: String.raw`**Смесено произведение**: скалар, равен на детерминантата на $3\times 3$ матрицата от координатите на трите вектора, чиято абсолютна стойност е **обемът** на паралелепипеда им.`,
      },
      {
        symbol: String.raw`\vec{n} = \vec{v}_1 \times \vec{v}_2`,
        meaning: String.raw`**Общ перпендикулярен вектор** към две кръстосани прави $\ell_1$ и $\ell_2$ с направляващи вектори $\vec{v}_1$ и $\vec{v}_2$.`,
      },
      {
        symbol: String.raw`d(\ell_1, \ell_2)`,
        meaning: String.raw`**Най-краткото разстояние** между две кръстосани прави в пространството, измерено по общия им перпендикуляр.`,
      },
    ],
    axiomsAndDefinitions: String.raw`В дясна ортонормирана координатна система с базисни вектори $\vec{i}, \vec{j}, \vec{k}$ двете тримерни произведения се изчисляват чрез $3 \times 3$ детерминанти:`,
    axiomsList: [
      String.raw`**Формула за векторно произведение**: за $\vec{u} = (u_1, u_2, u_3)$ и $\vec{v} = (v_1, v_2, v_3)$ имаме $\vec{u} \times \vec{v} = \begin{vmatrix}\vec{i} & \vec{j} & \vec{k} \\ u_1 & u_2 & u_3 \\ v_1 & v_2 & v_3\end{vmatrix} = (u_2 v_3 - u_3 v_2,\ u_3 v_1 - u_1 v_3,\ u_1 v_2 - u_2 v_1)$.`,
      String.raw`**Антикомутативност и колинеарност**: $\vec{v} \times \vec{u} = -(\vec{u} \times \vec{v})$, а $\vec{u} \times \vec{v} = \vec{0}$ тогава и само тогава, когато векторите са колинеарни (успоредни).`,
      String.raw`**Смесено произведение и обем**: $[\vec{u}, \vec{v}, \vec{w}] = \vec{u}\cdot(\vec{v}\times\vec{w}) = \det(\vec{u}, \vec{v}, \vec{w})$. Трите вектора са **компланарни** (лежат в една равнина) точно когато $[\vec{u}, \vec{v}, \vec{w}] = 0$.`,
      String.raw`**Обем на тетраедър**: тетраедърът с ребра $\vec{u}, \vec{v}, \vec{w}$ от един връх има обем $V_{\text{тетр}} = \frac{1}{6}|[\vec{u}, \vec{v}, \vec{w}]|$.`,
    ],
    theorem: String.raw`**Теорема за разстоянието между кръстосани прави**: Нека правите $\ell_1:\ \vec{r} = \vec{r}_1 + t\vec{v}_1$ и $\ell_2:\ \vec{r} = \vec{r}_2 + s\vec{v}_2$ в $\mathbb{R}^3$ не са успоредни ($\vec{v}_1 \times \vec{v}_2 \neq \vec{0}$). Тогава най-краткото разстояние между тях е $d(\ell_1, \ell_2) = \frac{|\overrightarrow{P_1 P_2} \cdot (\vec{v}_1 \times \vec{v}_2)|}{\|\vec{v}_1 \times \vec{v}_2\|}$, а правите се пресичат точно когато смесеното произведение в числителя е $0$.`,
    proof: [
      {
        step: String.raw`Разглеждаме двете прави $\ell_1$ (през $P_1$ с посока $\vec{v}_1$) и $\ell_2$ (през $P_2$ с посока $\vec{v}_2$), както и свързващия вектор $\overrightarrow{P_1 P_2}$.`,
        formula: String.raw`\ell_1: P_1 + t\vec{v}_1,\qquad \ell_2: P_2 + s\vec{v}_2,\qquad \vec{v}_1 \times \vec{v}_2 \neq \vec{0}`,
        reason: String.raw`Щом $\vec{v}_1$ и $\vec{v}_2$ не са колинеарни, те определят единствена двойка успоредни равнини $\Pi_1 \parallel \Pi_2$, съдържащи съответно $\ell_1$ и $\ell_2$.`,
      },
      {
        step: String.raw`Конструираме общия нормален вектор $\vec{n} = \vec{v}_1 \times \vec{v}_2$, който е перпендикулярен едновременно на двете равнини $\Pi_1$ и $\Pi_2$.`,
        formula: String.raw`\vec{n} = \vec{v}_1 \times \vec{v}_2,\qquad \vec{n} \perp \vec{v}_1,\qquad \vec{n} \perp \vec{v}_2`,
        reason: String.raw`По определението на векторното произведение $\vec{n}$ е перпендикулярен на равнината, опъната от $\vec{v}_1$ и $\vec{v}_2$, а дължината му $\|\vec{n}\|$ е лицето $S_{\text{осн}}$ на успоредника им.`,
      },
      {
        step: String.raw`Разстоянието $d(\ell_1, \ell_2)$ съвпада с разстоянието между успоредните равнини $\Pi_1$ и $\Pi_2$, тоест с дължината на ортогоналната проекция на $\overrightarrow{P_1 P_2}$ върху $\vec{n}$.`,
        formula: String.raw`d(\ell_1, \ell_2) = \left|\operatorname{proj}_{\vec{n}}\overrightarrow{P_1 P_2}\right| = \frac{|\overrightarrow{P_1 P_2} \cdot \vec{n}|}{\|\vec{n}\|}`,
        reason: String.raw`Геометрично това е височината $h = \frac{V}{S_{\text{осн}}}$ на паралелепипеда, опънат от $\overrightarrow{P_1 P_2}$, $\vec{v}_1$ и $\vec{v}_2$.`,
      },
      {
        step: String.raw`Заместваме $\vec{n} = \vec{v}_1 \times \vec{v}_2$ и получаваме крайната формула чрез смесеното произведение.`,
        formula: String.raw`d(\ell_1, \ell_2) = \frac{|[\overrightarrow{P_1 P_2},\ \vec{v}_1,\ \vec{v}_2]|}{\|\vec{v}_1 \times \vec{v}_2\|}`,
        reason: String.raw`Ако числителят е $0$, трите вектора са компланарни, равнините $\Pi_1$ и $\Pi_2$ съвпадат и непаралелните прави $\ell_1$ и $\ell_2$ се пресичат в една точка.`,
      },
    ],
    keyProperties: [
      {
        title: 'Лице на триъгълник в 3D',
        formula: String.raw`S_{\triangle ABC} = \frac{1}{2}\|\overrightarrow{AB} \times \overrightarrow{AC}\|`,
        text: String.raw`Дължината на векторното произведение дава лицето на успоредника, затова половината от нея е точното лице на пространствения триъгълник.`,
      },
      {
        title: 'Циклична симетрия на смесеното произведение',
        formula: String.raw`[\vec{u}, \vec{v}, \vec{w}] = [\vec{v}, \vec{w}, \vec{u}] = [\vec{w}, \vec{u}, \vec{v}]`,
        text: String.raw`Цикличното преместване на трите вектора запазва знака и стойността, а размяната на два съседни вектора сменя знака.`,
      },
      {
        title: 'Критерий за компланарност',
        formula: String.raw`[\vec{u}, \vec{v}, \vec{w}] = 0 \iff \vec{u}, \vec{v}, \vec{w} \text{ лежат в една равнина}`,
        text: String.raw`Когато обемът на паралелепипеда е нула, трите вектора са линейно зависими и не образуват тримерно тяло.`,
      },
      {
        title: 'Двойно векторно произведение (правило BAC-CAB)',
        formula: String.raw`\vec{a} \times (\vec{b} \times \vec{c}) = \vec{b}(\vec{a}\cdot\vec{c}) - \vec{c}(\vec{a}\cdot\vec{b})`,
        text: String.raw`Векторното произведение не е асоциативно, но тъждеството на Лагранж свежда двойното произведение до линейна комбинация на $\vec{b}$ и $\vec{c}$.`,
      },
    ],
    examples: [
      String.raw`**Обем на паралелепипед и тетраедър**: За $\vec{u} = (2, 0, 0)$, $\vec{v} = (1, 3, 0)$ и $\vec{w} = (0, 1, 4)$ намираме $\vec{v} \times \vec{w} = (12, -4, 1)$. Смесеното произведение е $\vec{u}\cdot(\vec{v}\times\vec{w}) = 2\cdot 12 = 24$, затова обемът на паралелепипеда е **$V = 24$**, а на тетраедъра е **$V_{\text{тетр}} = \frac{24}{6} = 4$**.`,
      String.raw`**Разстояние между кръстосани прави**: За $\ell_1: (0,0,0) + t(1,0,0)$ и $\ell_2: (0,1,3) + s(0,1,0)$ имаме $\overrightarrow{P_1 P_2} = (0,1,3)$ и $\vec{v}_1 \times \vec{v}_2 = (0,0,1)$ с дължина $1$. Тогава $d = \frac{|(0,1,3)\cdot(0,0,1)|}{1} =$ **$3$**.`,
    ],
    exercises: [
      {
        question: String.raw`Намери разстоянието между кръстосаните прави $\ell_1:\ P_1(1, 0, 0) + t(1, 1, 0)$ и $\ell_2:\ P_2(0, 0, 2) + s(0, 1, 1)$.`,
        solution: String.raw`Имаме $\overrightarrow{P_1 P_2} = (-1, 0, 2)$ и $\vec{v}_1 \times \vec{v}_2 = (1, 1, 0) \times (0, 1, 1) = (1, -1, 1)$ с дължина $\|\vec{v}_1 \times \vec{v}_2\| = \sqrt{3}$. Числителят е $|(-1)\cdot 1 + 0\cdot(-1) + 2\cdot 1| = |1| = 1$, следователно **$d = \frac{1}{\sqrt{3}} = \frac{\sqrt{3}}{3}$**.`,
      },
      {
        question: String.raw`Провери дали векторите $\vec{u} = (1, 2, 1)$, $\vec{v} = (2, 1, 3)$ и $\vec{w} = (3, 3, 4)$ са компланарни.`,
        solution: String.raw`Пресмятаме $\vec{v} \times \vec{w} = (1\cdot 4 - 3\cdot 3,\ 3\cdot 3 - 2\cdot 4,\ 2\cdot 3 - 1\cdot 3) = (-5, 1, 3)$. Смесеното произведение е $\vec{u}\cdot(\vec{v}\times\vec{w}) = 1(-5) + 2(1) + 1(3) =$ **$0$** (и наистина $\vec{w} = \vec{u} + \vec{v}$), затова трите вектора **са компланарни**.`,
      },
    ],
  },
  en: {
    title: 'Cross & Scalar Triple Product, Volume & Skew Lines',
    history: String.raw`In [[mathematics/geometry/analytic/analytic-geometry-3d|3D analytic geometry]], two lines in space can neither intersect nor be parallel: they are **skew lines**. How do we compute the shortest distance between two elevated highways or the volume of a slanted parallelepiped without messy algebra? In **$1881$**, American mathematical physicist **Josiah Willard Gibbs** (alongside Oliver Heaviside) distilled modern 3D vector algebra from Hamilton’s quaternions, establishing the **cross product** $\vec{u} \times \vec{v}$ and the **scalar triple product** $[\vec{u}, \vec{v}, \vec{w}]$ so areas, volumes, and 3D distances collapse into clean [[mathematics/algebra/linear/matrices/determinants-and-inverses|determinant]] formulas.`,
    notation: [
      {
        symbol: String.raw`\vec{u} \times \vec{v}`,
        meaning: String.raw`**Cross product** in $\mathbb{R}^3$: a vector perpendicular to both $\vec{u}$ and $\vec{v}$ with length $\|\vec{u}\|\,\|\vec{v}\|\sin\theta$ (the parallelogram area).`,
      },
      {
        symbol: String.raw`[\vec{u}, \vec{v}, \vec{w}] = \vec{u} \cdot (\vec{v} \times \vec{w})`,
        meaning: String.raw`**Scalar triple product**: the $3\times 3$ determinant of the three vectors, whose absolute value equals the **volume** of their parallelepiped.`,
      },
      {
        symbol: String.raw`\vec{n} = \vec{v}_1 \times \vec{v}_2`,
        meaning: String.raw`**Common normal vector** orthogonal to both skew lines $\ell_1$ and $\ell_2$ with direction vectors $\vec{v}_1$ and $\vec{v}_2$.`,
      },
      {
        symbol: String.raw`d(\ell_1, \ell_2)`,
        meaning: String.raw`**Shortest distance** between two skew lines in space, attained along their unique common perpendicular.`,
      },
    ],
    axiomsAndDefinitions: String.raw`In a right-handed orthonormal frame $\vec{i}, \vec{j}, \vec{k}$, both 3D products are governed by $3 \times 3$ determinants:`,
    axiomsList: [
      String.raw`**Cross product formula**: for $\vec{u} = (u_1, u_2, u_3)$ and $\vec{v} = (v_1, v_2, v_3)$, $\vec{u} \times \vec{v} = \begin{vmatrix}\vec{i} & \vec{j} & \vec{k} \\ u_1 & u_2 & u_3 \\ v_1 & v_2 & v_3\end{vmatrix} = (u_2 v_3 - u_3 v_2,\ u_3 v_1 - u_1 v_3,\ u_1 v_2 - u_2 v_1)$.`,
      String.raw`**Anticommutativity and collinearity**: $\vec{v} \times \vec{u} = -(\vec{u} \times \vec{v})$, and $\vec{u} \times \vec{v} = \vec{0}$ if and only if $\vec{u}$ and $\vec{v}$ are parallel.`,
      String.raw`**Scalar triple product and volume**: $[\vec{u}, \vec{v}, \vec{w}] = \vec{u}\cdot(\vec{v}\times\vec{w}) = \det(\vec{u}, \vec{v}, \vec{w})$. Three vectors are **coplanar** if and only if $[\vec{u}, \vec{v}, \vec{w}] = 0$.`,
      String.raw`**Tetrahedron volume**: the tetrahedron spanned by edges $\vec{u}, \vec{v}, \vec{w}$ from a vertex has volume $V_{\text{tet}} = \frac{1}{6}|[\vec{u}, \vec{v}, \vec{w}]|$.`,
    ],
    theorem: String.raw`**Skew-Line Distance Theorem**: Let $\ell_1:\ \vec{r} = \vec{r}_1 + t\vec{v}_1$ and $\ell_2:\ \vec{r} = \vec{r}_2 + s\vec{v}_2$ in $\mathbb{R}^3$ be non-parallel ($\vec{v}_1 \times \vec{v}_2 \neq \vec{0}$). Then the shortest distance between them is $d(\ell_1, \ell_2) = \frac{|\overrightarrow{P_1 P_2} \cdot (\vec{v}_1 \times \vec{v}_2)|}{\|\vec{v}_1 \times \vec{v}_2\|}$, and the lines intersect precisely when the numerator vanishes.`,
    proof: [
      {
        step: String.raw`Take two non-parallel lines $\ell_1$ (through $P_1$ along $\vec{v}_1$) and $\ell_2$ (through $P_2$ along $\vec{v}_2$), joined by $\overrightarrow{P_1 P_2}$.`,
        formula: String.raw`\ell_1: P_1 + t\vec{v}_1,\qquad \ell_2: P_2 + s\vec{v}_2,\qquad \vec{v}_1 \times \vec{v}_2 \neq \vec{0}`,
        reason: String.raw`Because $\vec{v}_1$ and $\vec{v}_2$ are linearly independent, they span a unique pair of parallel planes $\Pi_1 \parallel \Pi_2$ containing $\ell_1$ and $\ell_2$.`,
      },
      {
        step: String.raw`Construct their common normal vector $\vec{n} = \vec{v}_1 \times \vec{v}_2$, orthogonal to both parallel planes $\Pi_1$ and $\Pi_2$.`,
        formula: String.raw`\vec{n} = \vec{v}_1 \times \vec{v}_2,\qquad \vec{n} \perp \vec{v}_1,\qquad \vec{n} \perp \vec{v}_2`,
        reason: String.raw`By definition of the cross product, $\vec{n}$ is perpendicular to the direction plane, and $\|\vec{n}\|$ equals the base parallelogram area $S_{\text{base}}$.`,
      },
      {
        step: String.raw`The shortest distance $d(\ell_1, \ell_2)$ equals the separation between $\Pi_1$ and $\Pi_2$, which is the orthogonal projection length of $\overrightarrow{P_1 P_2}$ onto $\vec{n}$.`,
        formula: String.raw`d(\ell_1, \ell_2) = \left|\operatorname{proj}_{\vec{n}}\overrightarrow{P_1 P_2}\right| = \frac{|\overrightarrow{P_1 P_2} \cdot \vec{n}|}{\|\vec{n}\|}`,
        reason: String.raw`Geometrically this is the altitude $h = \frac{V}{S_{\text{base}}}$ of the parallelepiped spanned by $\overrightarrow{P_1 P_2}$, $\vec{v}_1$, and $\vec{v}_2$.`,
      },
      {
        step: String.raw`Substitute $\vec{n} = \vec{v}_1 \times \vec{v}_2$ to obtain the scalar triple product formula.`,
        formula: String.raw`d(\ell_1, \ell_2) = \frac{|[\overrightarrow{P_1 P_2},\ \vec{v}_1,\ \vec{v}_2]|}{\|\vec{v}_1 \times \vec{v}_2\|}`,
        reason: String.raw`If the numerator is $0$, the three vectors are coplanar, $\Pi_1$ and $\Pi_2$ coincide, and the non-parallel lines intersect at one point.`,
      },
    ],
    keyProperties: [
      {
        title: 'Area of a 3D Triangle',
        formula: String.raw`S_{\triangle ABC} = \frac{1}{2}\|\overrightarrow{AB} \times \overrightarrow{AC}\|`,
        text: String.raw`The cross product magnitude gives the parallelogram area, so half of it yields the exact area of any spatial triangle.`,
      },
      {
        title: 'Cyclic Symmetry of the Triple Product',
        formula: String.raw`[\vec{u}, \vec{v}, \vec{w}] = [\vec{v}, \vec{w}, \vec{u}] = [\vec{w}, \vec{u}, \vec{v}]`,
        text: String.raw`Cyclic shifts preserve value and sign, whereas swapping any two vectors flips the sign.`,
      },
      {
        title: 'Coplanarity Criterion',
        formula: String.raw`[\vec{u}, \vec{v}, \vec{w}] = 0 \iff \vec{u}, \vec{v}, \vec{w} \text{ lie in one plane}`,
        text: String.raw`Zero parallelepiped volume occurs precisely when the three vectors are linearly dependent.`,
      },
      {
        title: 'Vector Triple Product (BAC-CAB Rule)',
        formula: String.raw`\vec{a} \times (\vec{b} \times \vec{c}) = \vec{b}(\vec{a}\cdot\vec{c}) - \vec{c}(\vec{a}\cdot\vec{b})`,
        text: String.raw`The cross product is not associative, yet Lagrange’s identity expands a double cross product into a linear combination of $\vec{b}$ and $\vec{c}$.`,
      },
    ],
    examples: [
      String.raw`**Parallelepiped & tetrahedron volume**: For $\vec{u} = (2, 0, 0)$, $\vec{v} = (1, 3, 0)$, and $\vec{w} = (0, 1, 4)$, we compute $\vec{v} \times \vec{w} = (12, -4, 1)$. The triple product is $\vec{u}\cdot(\vec{v}\times\vec{w}) = 24$, so the parallelepiped volume is **$V = 24$** and the tetrahedron volume is **$V_{\text{tet}} = 4$**.`,
      String.raw`**Skew-line distance**: For $\ell_1: (0,0,0) + t(1,0,0)$ and $\ell_2: (0,1,3) + s(0,1,0)$, we have $\overrightarrow{P_1 P_2} = (0,1,3)$ and $\vec{v}_1 \times \vec{v}_2 = (0,0,1)$ with norm $1$. Thus $d = \frac{|(0,1,3)\cdot(0,0,1)|}{1} =$ **$3$**.`,
    ],
    exercises: [
      {
        question: String.raw`Find the distance between the skew lines $\ell_1:\ P_1(1, 0, 0) + t(1, 1, 0)$ and $\ell_2:\ P_2(0, 0, 2) + s(0, 1, 1)$.`,
        solution: String.raw`We have $\overrightarrow{P_1 P_2} = (-1, 0, 2)$ and $\vec{v}_1 \times \vec{v}_2 = (1, 1, 0) \times (0, 1, 1) = (1, -1, 1)$ with length $\sqrt{3}$. The numerator is $|(-1)(1) + 0(-1) + 2(1)| = 1$, hence **$d = \frac{1}{\sqrt{3}} = \frac{\sqrt{3}}{3}$**.`,
      },
      {
        question: String.raw`Determine whether the vectors $\vec{u} = (1, 2, 1)$, $\vec{v} = (2, 1, 3)$, and $\vec{w} = (3, 3, 4)$ are coplanar.`,
        solution: String.raw`Compute $\vec{v} \times \vec{w} = (4 - 9,\ 9 - 8,\ 6 - 3) = (-5, 1, 3)$. Their scalar triple product is $1(-5) + 2(1) + 1(3) =$ **$0$** (indeed $\vec{w} = \vec{u} + \vec{v}$), so the vectors **are coplanar**.`,
      },
    ],
  },
  interactive: {
    type: 'cross-triple-skew-lab',
    title: {
      bg: 'Интерактивна лаборатория: векторно, смесено произведение и кръстосани прави',
      en: 'Interactive Lab: Cross, Triple Product & Skew Lines',
    },
    intro: {
      bg: 'Изберете сценарий или променяйте височината h и ъгъла между направляващите вектори, за да проследите как векторното произведение, обемът на паралелепипеда и разстоянието d между кръстосани прави се изчисляват директно.',
      en: 'Pick a preset or vary the separation h and direction vector angle to watch the cross product, parallelepiped volume, and skew-line distance update in real time.',
    },
  },
};
