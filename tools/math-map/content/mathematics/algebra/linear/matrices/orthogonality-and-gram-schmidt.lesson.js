// Lesson: Orthogonality, Projections, and the Gram-Schmidt Process (BG + EN, clear human explanations, bold key terms, complete step-by-step proofs)
export default {
  meta: {
    id: 'orthogonality-and-gram-schmidt',
    order: 2.5,
    year: 1907,
    yearLabel: { bg: '1907 г.', en: '1907' },
    figure: { bg: 'Ерхард Шмид', en: 'Erhard Schmidt' },
    timelineNote: {
      bg: 'Ерхард Шмид формулира съвременния процес на ортогонализация на Грам-Шмид, превръщащ всеки наклонен базис в перпендикулярен ортонормиран базис.',
      en: 'Erhard Schmidt formulates the modern Gram-Schmidt orthogonalization process, turning any skewed basis into an orthonormal frame.',
    },
    historyImage: {
      wikiTitle: 'Erhard_Schmidt',
      caption: {
        bg: 'Ерхард Шмид (1876 - 1959), систематизирал процеса на ортогонализация на Грам-Шмид в евклидови и хилбертови пространства',
        en: 'Erhard Schmidt (1876 - 1959), who formalized the Gram-Schmidt orthogonalization process',
      },
    },
    prerequisites: [
      'mathematics/algebra/linear/matrices/vector-spaces-and-linear-independence',
      'mathematics/geometry/analytic/vectors-in-the-plane',
      'mathematics/algebra/linear/matrices/eigenvalues-and-eigenvectors',
    ],
    next: ['mathematics/algebra/linear/matrices/quadratic-forms-and-sylvester'],
  },
  bg: {
    title: 'Ортогоналност, проекции и процес на Грам-Шмид',
    history: String.raw`Ако координатните ни оси са **наклонени** под остър или тъп ъгъл, за да намерим координатите на един [[mathematics/geometry/analytic/vectors-in-the-plane|вектор]], трябва да решаваме цяла система уравнения. Но ако осите са **перпендикулярни** и с дължина **$1$**, всяка координата се намира мигновено само с едно [[mathematics/geometry/analytic/vectors-in-the-plane|скаларно произведение]]. Датският математик Йорген Грам описва метода за изправяне на наклонени вектори през **1883 г.**, а през **1907 г.** немският математик Ерхард Шмид му дава ясната геометрична форма, известна днес като **процес на Грам-Шмид**.`,
    notation: [
      {
        symbol: String.raw`\langle \vec{u}, \vec{v} \rangle`,
        meaning: String.raw`**Скаларно произведение** на векторите $\vec{u}$ и $\vec{v}$ (записва се и като $\vec{u} \cdot \vec{v}$): умножаваме съответните им координати по двойки и събираме резултатите ($\sum u_i v_i$).`,
      },
      {
        symbol: String.raw`\|\vec{v}\|`,
        meaning: String.raw`**Дължина (норма)** на вектора $\vec{v}$: пресмята се чрез корен от скаларното произведение на вектора сам със себе си ($\sqrt{\langle \vec{v}, \vec{v} \rangle}$).`,
      },
      {
        symbol: String.raw`\vec{u} \perp \vec{v}`,
        meaning: String.raw`Знакът $\perp$ означава, че двата вектора са **перпендикулярни (ортогонални)**, образуват прав ъгъл **$90^\circ$**, при което **$\langle \vec{u}, \vec{v} \rangle = 0$**.`,
      },
      {
        symbol: String.raw`\operatorname{proj}_{\vec{u}}(\vec{v})`,
        meaning: String.raw`**Ортогонална проекция** на вектора $\vec{v}$ върху правата на $\vec{u}$: можем да си я представим като перпендикулярната сянка, която $\vec{v}$ хвърля върху $\vec{u}$.`,
      },
      {
        symbol: String.raw`\vec{e}_k`,
        meaning: String.raw`**Единичен (нормиран) вектор**: получава се, като разделим ненулевия вектор $\vec{u}_k$ на собствената му дължина $\|\vec{u}_k\|$, така че да стане с дължина **$1$**.`,
      },
      {
        symbol: String.raw`Q^T Q = I`,
        meaning: String.raw`Характеристика на **ортогонална матрица** $Q$: стълбовете ѝ са перпендикулярни единични вектори, а обратната ѝ матрица съвпада с нейната транспонирана (**$Q^{-1} = Q^T$**).`,
      },
    ],
    axiomsAndDefinitions: String.raw`Щом в едно [[mathematics/algebra/linear/matrices/vector-spaces-and-linear-independence|векторно пространство]] добавим **скаларно произведение**, вече можем да измерваме дължини, ъгли и най-кратки разстояния:`,
    axiomsList: [
      String.raw`**Правила за скаларното произведение**: редът няма значение ($\langle \vec{u}, \vec{v} \rangle = \langle \vec{v}, \vec{u} \rangle$), можем да изнасяме числа и да разкриваме скоби при събиране, и **$\langle \vec{v}, \vec{v} \rangle > 0$** за всеки ненулев вектор $\vec{v} \neq \vec{0}$.`,
      String.raw`**Ортонормиран базис**: наричаме система от вектори $(\vec{e}_1, \dots, \vec{e}_n)$ **ортонормирана**, когато всеки два различни вектора са перпендикулярни (**$\langle \vec{e}_i, \vec{e}_j \rangle = 0$** при $i \neq j$) и всеки има дължина **$1$** (**$\|\vec{e}_i\| = 1$**).`,
      String.raw`**Формула за проекцията**: частта от вектора $\vec{v}$, която лежи по посока на $\vec{u}$, е **$\operatorname{proj}_{\vec{u}}(\vec{v}) = \frac{\langle \vec{v}, \vec{u} \rangle}{\langle \vec{u}, \vec{u} \rangle}\,\vec{u}$**. Ако извадим тази проекция от $\vec{v}$, остава единствено частта, която стои **перпендикулярно** на $\vec{u}$.`,
      String.raw`**Неравенство на Коши-Шварц**: **$|\langle \vec{u}, \vec{v} \rangle| \le \|\vec{u}\|\,\|\vec{v}\|$**, като равенство настъпва само когато двата вектора сочат по една и съща права.`,
    ],
    theorem: String.raw`Теорема на Грам-Шмид: от всяка [[mathematics/algebra/linear/matrices/vector-spaces-and-linear-independence|линейно независима]] редица вектори $(\vec{v}_1, \dots, \vec{v}_m)$ правилото **$\vec{u}_1 = \vec{v}_1$** и **$\vec{u}_k = \vec{v}_k - \sum_{j=1}^{k-1} \frac{\langle \vec{v}_k, \vec{u}_j \rangle}{\langle \vec{u}_j, \vec{u}_j \rangle}\,\vec{u}_j$** построява ненулеви **взаимно перпендикулярни** вектори $(\vec{u}_1, \dots, \vec{u}_m)$, които пораждат абсолютно същото пространство.`,
    proof: [
      {
        step: String.raw`Започваме от първия вектор без промяна: $\vec{u}_1 = \vec{v}_1 \neq \vec{0}$. От втория вектор $\vec{v}_2$ изваждаме проекцията му (сянката му) върху $\vec{u}_1$.`,
        formula: String.raw`\vec{u}_2 = \vec{v}_2 - \frac{\langle \vec{v}_2, \vec{u}_1 \rangle}{\langle \vec{u}_1, \vec{u}_1 \rangle}\,\vec{u}_1`,
        reason: String.raw`Тъй като $\vec{v}_1$ и $\vec{v}_2$ са линейно независими, $\vec{v}_2$ не може да е просто кратно на $\vec{u}_1$, затова остатъкът $\vec{u}_2$ със сигурност не е нула ($\vec{u}_2 \neq \vec{0}$).`,
      },
      {
        step: String.raw`Проверяваме, че новият вектор $\vec{u}_2$ наистина е **перпендикулярен** на $\vec{u}_1$, като пресметнем скаларното им произведение.`,
        formula: String.raw`\langle \vec{u}_2, \vec{u}_1 \rangle = \langle \vec{v}_2, \vec{u}_1 \rangle - \frac{\langle \vec{v}_2, \vec{u}_1 \rangle}{\langle \vec{u}_1, \vec{u}_1 \rangle}\,\langle \vec{u}_1, \vec{u}_1 \rangle = \langle \vec{v}_2, \vec{u}_1 \rangle - \langle \vec{v}_2, \vec{u}_1 \rangle = 0`,
        reason: String.raw`Съкращаването на $\langle \vec{u}_1, \vec{u}_1 \rangle$ в числителя и знаменателя оставя разлика на две равни числа, равна на **$0$**, което доказва $\vec{u}_2 \perp \vec{u}_1$.`,
      },
      {
        step: String.raw`На стъпка $k$ вече сме построили взаимно перпендикулярни ненулеви вектори $\vec{u}_1, \dots, \vec{u}_{k-1}$. Изваждаме от $\vec{v}_k$ сенките му по всички тези досегашни посоки и проверяваме скаларното произведение $\langle \vec{u}_k, \vec{u}_i \rangle$ с произволен по-ранен вектор $\vec{u}_i$ ($i < k$).`,
        formula: String.raw`\langle \vec{u}_k, \vec{u}_i \rangle = \langle \vec{v}_k, \vec{u}_i \rangle - \sum_{j=1}^{k-1} \frac{\langle \vec{v}_k, \vec{u}_j \rangle}{\langle \vec{u}_j, \vec{u}_j \rangle}\,\langle \vec{u}_j, \vec{u}_i \rangle = \langle \vec{v}_k, \vec{u}_i \rangle - \frac{\langle \vec{v}_k, \vec{u}_i \rangle}{\langle \vec{u}_i, \vec{u}_i \rangle}\,\langle \vec{u}_i, \vec{u}_i \rangle = 0`,
        reason: String.raw`В сумата всички събираеми с $j \neq i$ стават нула, защото $\langle \vec{u}_j, \vec{u}_i \rangle = 0$. Оцелява само членът $j = i$, който се съкращава точно с $\langle \vec{v}_k, \vec{u}_i \rangle$ и дава **$0$**.`,
      },
      {
        step: String.raw`Накрая виждаме защо $\vec{u}_k \neq \vec{0}$ и защо пространството се запазва: във формулата $\vec{u}_k$ се изразява чрез $\vec{v}_k$ и по-ранните $\vec{v}_1, \dots, \vec{v}_{k-1}$ с коефициент **$1$** пред $\vec{v}_k$. Щом те са независими, $\vec{u}_k$ не може да бъде нула. После разделяме всеки вектор на дължината му, за да получим единични вектори $\vec{e}_k$.`,
        formula: String.raw`\operatorname{span}(\vec{e}_1, \dots, \vec{e}_k) = \operatorname{span}(\vec{v}_1, \dots, \vec{v}_k),\qquad \vec{e}_k = \frac{\vec{u}_k}{\|\vec{u}_k\|}`,
        reason: String.raw`Разделянето на положителното число $\|\vec{u}_k\|$ не променя нито ъглите на перпендикулярност, нито поражданото пространство, но превръща дължината на всеки базисен вектор точно в **$1$**.`,
      },
    ],
    keyProperties: [
      {
        title: 'Мигновени координати в ортонормиран базис',
        formula: String.raw`\vec{w} = \sum_{i=1}^{n} \langle \vec{w}, \vec{e}_i \rangle\,\vec{e}_i`,
        text: String.raw`Когато базисът е ортонормиран, не се решава никаква система уравнения, $i$-тата координата на $\vec{w}$ е направо скаларното произведение $\langle \vec{w}, \vec{e}_i \rangle$.`,
      },
      {
        title: 'Питагорова теорема за перпендикулярни вектори',
        formula: String.raw`\vec{u} \perp \vec{v} \implies \|\vec{u} + \vec{v}\|^2 = \|\vec{u}\|^2 + \|\vec{v}\|^2`,
        text: String.raw`Аналог на [[mathematics/geometry/euclidean/pythagorean-theorem|Питагоровата теорема]]: когато два вектора сключват прав ъгъл (**$90^\circ$**), смесеният член $2\langle \vec{u}, \vec{v} \rangle$ е **$0$** и квадратът на дължината на сбора е равен на сбора от квадратите на дължините.`,
      },
      {
        title: 'Най-близка точка (метод на най-малките квадрати)',
        formula: String.raw`\|\vec{v} - \operatorname{proj}_W(\vec{v})\| = \min_{\vec{w} \in W} \|\vec{v} - \vec{w}\|`,
        text: String.raw`Ортогоналната проекция на $\vec{v}$ върху едно подпространство $W$ намира точката от $W$, която се намира на **най-малкото възможно разстояние** от $\vec{v}$. Именно така се намира правата на най-добро приближение в статистиката.`,
      },
      {
        title: 'QR-разлагане на матрици',
        formula: String.raw`A = Q R,\quad Q^T Q = I`,
        text: String.raw`Когато приложим Грам-Шмид върху стълбовете на матрица $A$, я разлагаме на ортогонална матрица $Q$ и горно триъгълна матрица $R$, един от най-стабилните числени методи.`,
      },
    ],
    examples: [
      String.raw`Ортогонализираме $\vec{v}_1 = (3, 4)$ и $\vec{v}_2 = (2, -1)$. Оставяме **$\vec{u}_1 = (3, 4)$**, чийто квадрат на дължината е $3^2 + 4^2 =$ **$25$**. Проекцията на $\vec{v}_2$ върху $\vec{u}_1$ е $\frac{3 \cdot 2 + 4 \cdot (-1)}{25}(3, 4) = \frac{2}{25}(3, 4) =$ **$(0.24, 0.32)$**. Изваждаме я: **$\vec{u}_2 = (2, -1) - (0.24, 0.32) = (1.76, -1.32)$**. Проверка: $3 \cdot 1.76 + 4 \cdot (-1.32) = 5.28 - 5.28 =$ **$0$**.`,
      String.raw`За $\vec{v}_1 = (1, 1)$ и $\vec{v}_2 = (2, 0)$ получаваме $\vec{u}_1 = (1, 1)$, проекция $\frac{1 \cdot 2 + 1 \cdot 0}{1^2 + 1^2}(1, 1) = (1, 1)$ и перпендикулярен остатък **$\vec{u}_2 = (1, -1)$**. След разделяне на дължината **$\sqrt{2}$** получаваме ортонормирания базис **$\vec{e}_1 = \frac{1}{\sqrt{2}}(1, 1)$** и **$\vec{e}_2 = \frac{1}{\sqrt{2}}(1, -1)$**.`,
    ],
    exercises: [
      {
        question: String.raw`Приложи процеса на Грам-Шмид към векторите $\vec{v}_1 = (2, 0)$ и $\vec{v}_2 = (3, 4)$ и намери ортонормирания базис $(\vec{e}_1, \vec{e}_2)$.`,
        solution: String.raw`Избираме $\vec{u}_1 = (2, 0)$ с $\langle \vec{u}_1, \vec{u}_1 \rangle =$ **$4$**. Проекцията на $\vec{v}_2$ върху $\vec{u}_1$ е $\frac{3 \cdot 2 + 4 \cdot 0}{4}(2, 0) = \frac{6}{4}(2, 0) =$ **$(3, 0)$**. Изваждаме я: $\vec{u}_2 = (3, 4) - (3, 0) =$ **$(0, 4)$**. Делим $\vec{u}_1$ на дължината му **$2$**, а $\vec{u}_2$ на дължината му **$4$**, и получаваме **$\vec{e}_1 = (1, 0)$** и **$\vec{e}_2 = (0, 1)$**.`,
      },
      {
        question: String.raw`Намери ортогоналната проекция на $\vec{v} = (5, 1)$ върху $\vec{u} = (2, 1)$ и провери перпендикулярността на остатъка.`,
        solution: String.raw`Пресмятаме скаларните произведения: $\langle \vec{v}, \vec{u} \rangle = 5 \cdot 2 + 1 \cdot 1 =$ **$11$** и $\langle \vec{u}, \vec{u} \rangle = 2^2 + 1^2 =$ **$5$**. Проекцията е **$\operatorname{proj}_{\vec{u}}(\vec{v}) = \frac{11}{5}(2, 1) = (4.4, 2.2)$**. Остатъкът е $\vec{r} = (5, 1) - (4.4, 2.2) =$ **$(0.6, -1.2)$**. Проверка: $\vec{r} \cdot \vec{u} = 0.6 \cdot 2 + (-1.2) \cdot 1 = 1.2 - 1.2 =$ **$0$**, тоест остатъкът наистина е перпендикулярен на $\vec{u}$.`,
      },
    ],
  },
  en: {
    title: 'Orthogonality, Projections, and the Gram-Schmidt Process',
    history: String.raw`When coordinate axes are **tilted** at an oblique angle, finding the coordinates of a [[mathematics/geometry/analytic/vectors-in-the-plane|vector]] requires solving a full linear system. When the axes are **perpendicular** and have length **$1$**, each coordinate is just a single [[mathematics/geometry/analytic/vectors-in-the-plane|dot product]]. Danish mathematician Jørgen Pedersen Gram introduced a procedure for straightening oblique vectors in **1883**, and in **1907** Erhard Schmidt presented the clear geometric method known today as the **Gram-Schmidt process**.`,
    notation: [
      {
        symbol: String.raw`\langle \vec{u}, \vec{v} \rangle`,
        meaning: String.raw`**Inner (dot) product** of $\vec{u}$ and $\vec{v}$ (also written $\vec{u} \cdot \vec{v}$): multiply matching coordinates in pairs and add the products ($\sum u_i v_i$).`,
      },
      {
        symbol: String.raw`\|\vec{v}\|`,
        meaning: String.raw`**Length (Euclidean norm)** of $\vec{v}$: computed as the square root of the inner product of $\vec{v}$ with itself ($\sqrt{\langle \vec{v}, \vec{v} \rangle}$).`,
      },
      {
        symbol: String.raw`\vec{u} \perp \vec{v}`,
        meaning: String.raw`The symbol $\perp$ means **perpendicular (orthogonal)**, the vectors meet at a **$90^\circ$** angle, so **$\langle \vec{u}, \vec{v} \rangle = 0$**.`,
      },
      {
        symbol: String.raw`\operatorname{proj}_{\vec{u}}(\vec{v})`,
        meaning: String.raw`**Orthogonal projection** of $\vec{v}$ onto the line of $\vec{u}$: the perpendicular shadow $\vec{v}$ casts onto $\vec{u}$.`,
      },
      {
        symbol: String.raw`\vec{e}_k`,
        meaning: String.raw`**Unit (normalized) vector**: obtained by dividing a nonzero vector $\vec{u}_k$ by its own length $\|\vec{u}_k\|$ so its new length is **$1$**.`,
      },
      {
        symbol: String.raw`Q^T Q = I`,
        meaning: String.raw`Defining property of an **orthogonal matrix** $Q$: its columns form an orthonormal basis and its inverse equals its transpose (**$Q^{-1} = Q^T$**).`,
      },
    ],
    axiomsAndDefinitions: String.raw`Adding an **inner product** to a [[mathematics/algebra/linear/matrices/vector-spaces-and-linear-independence|vector space]] lets us measure lengths, angles, and shortest distances:`,
    axiomsList: [
      String.raw`**Inner product rules**: order does not matter ($\langle \vec{u}, \vec{v} \rangle = \langle \vec{v}, \vec{u} \rangle$), scalars factor out and sums distribute, and **$\langle \vec{v}, \vec{v} \rangle > 0$** for every $\vec{v} \neq \vec{0}$.`,
      String.raw`**Orthonormal basis**: $(\vec{e}_1, \dots, \vec{e}_n)$ is **orthonormal** when every pair of distinct vectors is perpendicular (**$\langle \vec{e}_i, \vec{e}_j \rangle = 0$** for $i \neq j$) and every vector has length **$1$** (**$\|\vec{e}_i\| = 1$**).`,
      String.raw`**Projection formula**: the part of $\vec{v}$ pointing along $\vec{u}$ is **$\operatorname{proj}_{\vec{u}}(\vec{v}) = \frac{\langle \vec{v}, \vec{u} \rangle}{\langle \vec{u}, \vec{u} \rangle}\,\vec{u}$**. Subtracting that projection from $\vec{v}$ leaves only the piece **perpendicular** to $\vec{u}$.`,
      String.raw`**Cauchy-Schwarz inequality**: **$|\langle \vec{u}, \vec{v} \rangle| \le \|\vec{u}\|\,\|\vec{v}\|$**, with equality only when the vectors lie on the same line.`,
    ],
    theorem: String.raw`Gram-Schmidt Theorem: starting from any [[mathematics/algebra/linear/matrices/vector-spaces-and-linear-independence|linearly independent]] tuple $(\vec{v}_1, \dots, \vec{v}_m)$, the rule **$\vec{u}_1 = \vec{v}_1$** and **$\vec{u}_k = \vec{v}_k - \sum_{j=1}^{k-1} \frac{\langle \vec{v}_k, \vec{u}_j \rangle}{\langle \vec{u}_j, \vec{u}_j \rangle}\,\vec{u}_j$** builds nonzero **mutually perpendicular** vectors $(\vec{u}_1, \dots, \vec{u}_m)$ with the exact same span.`,
    proof: [
      {
        step: String.raw`Keep the first vector unchanged: $\vec{u}_1 = \vec{v}_1 \neq \vec{0}$. Subtract from $\vec{v}_2$ its projection (shadow) onto $\vec{u}_1$.`,
        formula: String.raw`\vec{u}_2 = \vec{v}_2 - \frac{\langle \vec{v}_2, \vec{u}_1 \rangle}{\langle \vec{u}_1, \vec{u}_1 \rangle}\,\vec{u}_1`,
        reason: String.raw`Since $\vec{v}_1$ and $\vec{v}_2$ are linearly independent, $\vec{v}_2$ is not a scalar multiple of $\vec{u}_1$, so the residual $\vec{u}_2$ cannot be zero ($\vec{u}_2 \neq \vec{0}$).`,
      },
      {
        step: String.raw`Verify that $\vec{u}_2$ is truly **perpendicular** to $\vec{u}_1$ by computing their inner product.`,
        formula: String.raw`\langle \vec{u}_2, \vec{u}_1 \rangle = \langle \vec{v}_2, \vec{u}_1 \rangle - \frac{\langle \vec{v}_2, \vec{u}_1 \rangle}{\langle \vec{u}_1, \vec{u}_1 \rangle}\,\langle \vec{u}_1, \vec{u}_1 \rangle = \langle \vec{v}_2, \vec{u}_1 \rangle - \langle \vec{v}_2, \vec{u}_1 \rangle = 0`,
        reason: String.raw`Canceling $\langle \vec{u}_1, \vec{u}_1 \rangle$ leaves the difference of two equal quantities, giving **$0$** and proving $\vec{u}_2 \perp \vec{u}_1$.`,
      },
      {
        step: String.raw`At step $k$, assuming $\vec{u}_1, \dots, \vec{u}_{k-1}$ are already nonzero and mutually perpendicular, subtract from $\vec{v}_k$ its shadows along all earlier directions and compute $\langle \vec{u}_k, \vec{u}_i \rangle$ for any $i < k$.`,
        formula: String.raw`\langle \vec{u}_k, \vec{u}_i \rangle = \langle \vec{v}_k, \vec{u}_i \rangle - \sum_{j=1}^{k-1} \frac{\langle \vec{v}_k, \vec{u}_j \rangle}{\langle \vec{u}_j, \vec{u}_j \rangle}\,\langle \vec{u}_j, \vec{u}_i \rangle = \langle \vec{v}_k, \vec{u}_i \rangle - \frac{\langle \vec{v}_k, \vec{u}_i \rangle}{\langle \vec{u}_i, \vec{u}_i \rangle}\,\langle \vec{u}_i, \vec{u}_i \rangle = 0`,
        reason: String.raw`Every term with $j \neq i$ vanishes because $\langle \vec{u}_j, \vec{u}_i \rangle = 0$, and the single remaining term $j = i$ cancels $\langle \vec{v}_k, \vec{u}_i \rangle$ cleanly to **$0$**.`,
      },
      {
        step: String.raw`Finally, $\vec{u}_k$ combines $\vec{v}_k$ with coefficient **$1$** and earlier $\vec{v}_1, \dots, \vec{v}_{k-1}$, so independence guarantees $\vec{u}_k \neq \vec{0}$ and preserves the span. Dividing each vector by its length scales every basis vector to length **$1$**.`,
        formula: String.raw`\operatorname{span}(\vec{e}_1, \dots, \vec{e}_k) = \operatorname{span}(\vec{v}_1, \dots, \vec{v}_k),\qquad \vec{e}_k = \frac{\vec{u}_k}{\|\vec{u}_k\|}`,
        reason: String.raw`Dividing by the positive scalar $\|\vec{u}_k\|$ changes neither perpendicular angles nor the spanned subspace, yielding an orthonormal frame.`,
      },
    ],
    keyProperties: [
      {
        title: 'Instant orthonormal coordinates',
        formula: String.raw`\vec{w} = \sum_{i=1}^{n} \langle \vec{w}, \vec{e}_i \rangle\,\vec{e}_i`,
        text: String.raw`In an orthonormal basis, no linear system is needed, the $i$-th coordinate of $\vec{w}$ is simply the dot product $\langle \vec{w}, \vec{e}_i \rangle$.`,
      },
      {
        title: 'Generalized Pythagorean theorem',
        formula: String.raw`\vec{u} \perp \vec{v} \implies \|\vec{u} + \vec{v}\|^2 = \|\vec{u}\|^2 + \|\vec{v}\|^2`,
        text: String.raw`Generalizes the [[mathematics/geometry/euclidean/pythagorean-theorem|Pythagorean theorem]]: when two vectors meet at **$90^\circ$**, the cross term $2\langle \vec{u}, \vec{v} \rangle$ is **$0$** and squared lengths add directly.`,
      },
      {
        title: 'Closest point (least squares)',
        formula: String.raw`\|\vec{v} - \operatorname{proj}_W(\vec{v})\| = \min_{\vec{w} \in W} \|\vec{v} - \vec{w}\|`,
        text: String.raw`Orthogonal projection finds the point inside subspace $W$ at the **smallest possible distance** from $\vec{v}$, the mathematical foundation of linear regression.`,
      },
      {
        title: 'QR factorization',
        formula: String.raw`A = Q R,\quad Q^T Q = I`,
        text: String.raw`Running Gram-Schmidt on the columns of $A$ factors $A$ into an orthogonal matrix $Q$ and an upper-triangular matrix $R$.`,
      },
    ],
    examples: [
      String.raw`Orthogonalize $\vec{v}_1 = (3, 4)$ and $\vec{v}_2 = (2, -1)$. Keep **$\vec{u}_1 = (3, 4)$** with $\|\vec{u}_1\|^2 = 3^2 + 4^2 =$ **$25$**. The projection is $\frac{3 \cdot 2 + 4 \cdot (-1)}{25}(3, 4) = \frac{2}{25}(3, 4) =$ **$(0.24, 0.32)$**, leaving **$\vec{u}_2 = (2, -1) - (0.24, 0.32) = (1.76, -1.32)$**. Check: $3 \cdot 1.76 + 4 \cdot (-1.32) = 5.28 - 5.28 =$ **$0$**.`,
      String.raw`For $\vec{v}_1 = (1, 1)$ and $\vec{v}_2 = (2, 0)$, we get $\vec{u}_1 = (1, 1)$, projection $\frac{2}{2}(1, 1) = (1, 1)$, and perpendicular residual **$\vec{u}_2 = (1, -1)$**. Dividing by length **$\sqrt{2}$** yields **$\vec{e}_1 = \frac{1}{\sqrt{2}}(1, 1)$** and **$\vec{e}_2 = \frac{1}{\sqrt{2}}(1, -1)$**.`,
    ],
    exercises: [
      {
        question: String.raw`Apply Gram-Schmidt to $\vec{v}_1 = (2, 0)$ and $\vec{v}_2 = (3, 4)$ to find the orthonormal basis $(\vec{e}_1, \vec{e}_2)$.`,
        solution: String.raw`Set $\vec{u}_1 = (2, 0)$ with $\langle \vec{u}_1, \vec{u}_1 \rangle =$ **$4$**. The projection of $\vec{v}_2$ onto $\vec{u}_1$ is $\frac{6}{4}(2, 0) =$ **$(3, 0)$**, so $\vec{u}_2 = (3, 4) - (3, 0) =$ **$(0, 4)$**. Dividing $\vec{u}_1$ by **$2$** and $\vec{u}_2$ by **$4$** gives **$\vec{e}_1 = (1, 0)$** and **$\vec{e}_2 = (0, 1)$**.`,
      },
      {
        question: String.raw`Find the orthogonal projection of $\vec{v} = (5, 1)$ onto $\vec{u} = (2, 1)$ and verify that the residual is perpendicular to $\vec{u}$.`,
        solution: String.raw`Compute $\langle \vec{v}, \vec{u} \rangle = 5 \cdot 2 + 1 \cdot 1 =$ **$11$** and $\langle \vec{u}, \vec{u} \rangle = 2^2 + 1^2 =$ **$5$**. Thus **$\operatorname{proj}_{\vec{u}}(\vec{v}) = \frac{11}{5}(2, 1) = (4.4, 2.2)$**. The residual is $\vec{r} = (5, 1) - (4.4, 2.2) =$ **$(0.6, -1.2)$**, and $\vec{r} \cdot \vec{u} = 1.2 - 1.2 =$ **$0$**.`,
      },
    ],
  },
  interactive: {
    type: 'gram-schmidt-lab',
    title: {
      bg: 'Ортогонализация на Грам-Шмид в равнината ℝ²',
      en: 'Gram-Schmidt orthogonalization in the plane ℝ²',
    },
    intro: {
      bg: String.raw`Промени координатите на $\vec{v}_1$ и $\vec{v}_2$, за да видиш как изваждането на проекцията $\operatorname{proj}_{\vec{u}_1}(\vec{v}_2)$ превръща наклонения вектор $\vec{v}_2$ в перпендикулярния $\vec{u}_2$ и ортонормираната двойка $(\vec{e}_1, \vec{e}_2)$.`,
      en: String.raw`Adjust the coordinates of $\vec{v}_1$ and $\vec{v}_2$ to watch subtracting $\operatorname{proj}_{\vec{u}_1}(\vec{v}_2)$ turn a skewed pair into perpendicular $\vec{u}_1 \perp \vec{u}_2$ and orthonormal unit vectors $(\vec{e}_1, \vec{e}_2)$.`,
    },
  },
};
