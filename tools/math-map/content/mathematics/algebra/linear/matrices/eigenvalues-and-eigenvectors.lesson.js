// Lesson: Eigenvalues and Eigenvectors (2x2) (BG + EN, clear human explanations, bold key terms, complete step-by-step proofs)
export default {
  meta: {
    id: 'eigenvalues-and-eigenvectors',
    order: 2,
    year: 1904,
    yearLabel: { bg: '1904 г.', en: '1904' },
    figure: { bg: 'Давид Хилберт', en: 'David Hilbert' },
    timelineNote: {
      bg: 'Давид Хилберт въвежда термина „собствена стойност“ (Eigenwert) и превръща спектралния анализ в сърцето на линейната алгебра и физиката.',
      en: 'David Hilbert introduces the term Eigenwert (eigenvalue), placing spectral theory at the core of linear algebra and physics.',
    },
    historyImage: {
      wikiTitle: 'David_Hilbert',
      caption: {
        bg: 'Давид Хилберт (1862 - 1943), популяризирал понятието собствена стойност и спектралната теория',
        en: 'David Hilbert (1862 - 1943), who coined Eigenwert and founded modern spectral theory',
      },
    },
    prerequisites: [
      'mathematics/algebra/linear/matrices/determinants-and-inverses',
      'mathematics/algebra/linear/matrices/rank',
      'mathematics/algebra/elementary/quadratic-equations',
    ],
    next: ['mathematics/combinatorics/counting-methods/permutations-and-combinations'],
  },
  bg: {
    title: 'Собствени стойности и собствени вектори',
    history: String.raw`Когато умножим един [[mathematics/geometry/analytic/vectors-in-the-plane|вектор]] по квадратна [[mathematics/algebra/linear/matrices/determinants-and-inverses|матрица]] $A$, той обикновено се **завърта** в нова посока и променя **дължината** си. Математиците забелязват, че за почти всяка матрица има специални посоки, в които векторите **не се завъртат изобщо**, матрицата само ги разтяга, свива или обръща по същата права. През **1904 г.** немският математик Давид Хилберт въвежда за числото на разтягане името *Eigenwert* (**собствена стойност**). Днес тази идея стои зад изследването на вибрации в мостове и сгради, класирането на страници в търсачките, квантовата механика и анализа на данни.`,
    notation: [
      {
        symbol: String.raw`A \vec{v}`,
        meaning: String.raw`Образът на вектора $\vec{v}$, получен след умножаването му с матрицата $A$ отляво.`,
      },
      {
        symbol: String.raw`\lambda`,
        meaning: String.raw`Гръцката буква „ламбда“: означава **собствената стойност**, обикновено число, което показва колко пъти се разтяга ($\lambda > 1$), свива ($0 < \lambda < 1$) или обръща ($\lambda < 0$) собственият вектор.`,
      },
      {
        symbol: String.raw`\vec{v} \neq \vec{0}`,
        meaning: String.raw`**Собствен вектор**: ненулев вектор, чиято права (посока) остава неизменна след действието на матрицата $A$.`,
      },
      {
        symbol: String.raw`I_2`,
        meaning: String.raw`**Единичната матрица** **$2 \times 2$**, $\begin{pmatrix} 1 & 0 \\ 0 & 1 \end{pmatrix}$, за която $I_2 \vec{v} = \vec{v}$. Използваме я, за да превърнем числото $\lambda$ в матрица $\lambda I_2$.`,
      },
      {
        symbol: String.raw`\det(A - \lambda I_2)`,
        meaning: String.raw`**Характеристичният полином** на матрицата $A$: израз от $\lambda$, чиито корени дават собствените стойности.`,
      },
      {
        symbol: String.raw`\operatorname{tr}(A)`,
        meaning: String.raw`**Следа** на матрицата $A$ (от trace): сборът от числата по главния диагонал (**$\operatorname{tr}(A) = a + d$**).`,
      },
    ],
    axiomsAndDefinitions: String.raw`За квадратна матрица $A = \begin{pmatrix} a & b \\ c & d \end{pmatrix}$ търсим ненулеви вектори $\vec{v}$, за които умножението с $A$ действа точно като умножение с число $\lambda$:`,
    axiomsList: [
      String.raw`**Определение**: числото $\lambda$ е **собствена стойност** на $A$, ако съществува ненулев **собствен вектор** $\vec{v} \neq \vec{0}$, за който **$A\vec{v} = \lambda\vec{v}$**. Изключваме нулевия вектор $\vec{0}$, защото $A\vec{0} = \lambda\vec{0} = \vec{0}$ е вярно винаги и не носи информация.`,
      String.raw`**Цяла права от собствени вектори**: ако $\vec{v}$ е собствен вектор за $\lambda$, то всяко негово кратно $k\vec{v}$ ($k \neq 0$) също удовлетворява $A(k\vec{v}) = k(A\vec{v}) = \lambda(k\vec{v})$. Затова собствените вектори винаги вървят на цели прави през началото.`,
      String.raw`**Кога има ненулево решение**: [[mathematics/algebra/elementary/systems-of-linear-equations|системата]] $(A - \lambda I_2)\vec{v} = \vec{0}$ има ненулево решение $\vec{v} \neq \vec{0}$ точно когато [[mathematics/algebra/linear/matrices/determinants-and-inverses|детерминантата]] на матрицата ѝ е нула: **$\det(A - \lambda I_2) = 0$**.`,
      String.raw`**Следа и детерминанта**: за всяка **$2 \times 2$** матрица сборът от собствените стойности винаги е равен на следата **$a + d$**, а произведението им е равно на детерминантата **$ad - bc$**.`,
    ],
    theorem: String.raw`Собствените стойности на матрица $A = \begin{pmatrix} a & b \\ c & d \end{pmatrix}$ са точно корените на **характеристичното [[mathematics/algebra/elementary/quadratic-equations|квадратно уравнение]]** **$\lambda^2 - \operatorname{tr}(A)\lambda + \det(A) = 0$**, където $\operatorname{tr}(A) = a + d$ и $\det(A) = ad - bc$.`,
    proof: [
      {
        step: String.raw`Започваме от условието $A\vec{v} = \lambda\vec{v}$, прехвърляме всичко отляво и вмъкваме единичната матрица $I_2$, за да можем да изнесем $\vec{v}$ пред скоби.`,
        formula: String.raw`A\vec{v} = \lambda\vec{v} \iff A\vec{v} - (\lambda I_2)\vec{v} = \vec{0} \iff (A - \lambda I_2)\vec{v} = \vec{0}`,
        reason: String.raw`Не можем директно да извадим число $\lambda$ от матрица $A$, но понеже $I_2\vec{v} = \vec{v}$, произведението $\lambda\vec{v}$ е напълно равно на матричното произведение $(\lambda I_2)\vec{v}$. Така получаваме една обща матрица $A - \lambda I_2$.`,
      },
      {
        step: String.raw`Търсим кога хомогенната система $(A - \lambda I_2)\vec{v} = \vec{0}$ допуска **ненулев** вектор $\vec{v} \neq \vec{0}$.`,
        formula: String.raw`\text{съществува } \vec{v} \neq \vec{0} \text{ с } (A - \lambda I_2)\vec{v} = \vec{0} \iff \det(A - \lambda I_2) = 0`,
        reason: String.raw`Ако детерминантата беше различна от нула, матрицата $A - \lambda I_2$ щеше да има обратна матрица $(A - \lambda I_2)^{-1}$. Умножаването по нея би дало единствено $\vec{v} = (A - \lambda I_2)^{-1}\vec{0} = \vec{0}$, което е забранено за собствен вектор.`,
      },
      {
        step: String.raw`Записваме явно матрицата $A - \lambda I_2 = \begin{pmatrix} a - \lambda & b \\ c & d - \lambda \end{pmatrix}$ и пресмятаме нейната **$2 \times 2$ детерминанта**.`,
        formula: String.raw`\det(A - \lambda I_2) = (a - \lambda)(d - \lambda) - bc = ad - a\lambda - d\lambda + \lambda^2 - bc`,
        reason: String.raw`Прилагаме директно формулата за детерминанта $2 \times 2$ и разкриваме скобите $(a - \lambda)(d - \lambda)$.`,
      },
      {
        step: String.raw`Подреждаме членовете по степените на $\lambda$ и приравняваме на **$0$**.`,
        formula: String.raw`\lambda^2 - (a + d)\lambda + (ad - bc) = 0 \iff \lambda^2 - \operatorname{tr}(A)\lambda + \det(A) = 0`,
        reason: String.raw`В коефициента пред $\lambda$ разпознаваме следата $\operatorname{tr}(A) = a + d$, а в свободния член, детерминантата $\det(A) = ad - bc$. По формулите на Виет оттук веднага следва и че $\lambda_1 + \lambda_2 = \operatorname{tr}(A)$ и $\lambda_1 \lambda_2 = \det(A)$.`,
      },
    ],
    keyProperties: [
      {
        title: 'Бърза проверка с формулите на Виет',
        formula: String.raw`\lambda_1 + \lambda_2 = \operatorname{tr}(A),\quad \lambda_1 \lambda_2 = \det(A)`,
        text: String.raw`Винаги проверявайте сметките: **сборът** на намерените собствени стойности трябва да е равен на $a + d$, а **произведението** им, на $ad - bc$.`,
      },
      {
        title: 'Диагонални и триъгълни матрици',
        formula: String.raw`A = \begin{pmatrix} a & b \\ 0 & d \end{pmatrix} \implies \lambda_1 = a,\quad \lambda_2 = d`,
        text: String.raw`При диагонална или триъгълна матрица детерминантата на $A - \lambda I_2$ е просто $(a - \lambda)(d - \lambda)$, затова собствените стойности се четат направо от **главния диагонал**.`,
      },
      {
        title: 'Кога няма реални собствени посоки',
        formula: String.raw`D = (\operatorname{tr}(A))^2 - 4\det(A) < 0`,
        text: String.raw`Чистото завъртане на **$90^\circ$** с матрица $\begin{pmatrix} 0 & -1 \\ 1 & 0 \end{pmatrix}$ завърта всяка права в равнината. Характеристичното уравнение е $\lambda^2 + 1 = 0$ и има само **[[mathematics/algebra/elementary/complex-numbers|комплексни]]** корени **$\lambda = \pm i$**.`,
      },
      {
        title: 'Бързо пресмятане на високи степени Aⁿ',
        formula: String.raw`A\vec{v} = \lambda\vec{v} \implies A^n\vec{v} = \lambda^n\vec{v}`,
        text: String.raw`Върху собствен вектор повторното умножаване по матрицата $A$ цели **$n$ пъти** се свежда до повдигане на числото $\lambda$ на степен $n$.`,
      },
    ],
    examples: [
      String.raw`Намираме собствените стойности и вектори на $A = \begin{pmatrix} 3 & 1 \\ 0 & 2 \end{pmatrix}$. Следата е $3 + 2 =$ **$5$**, а детерминантата е $3 \cdot 2 - 1 \cdot 0 =$ **$6$**. Решаваме $\lambda^2 - 5\lambda + 6 = 0$, откъдето **$\lambda_1 = 3$** и **$\lambda_2 = 2$**. За **$\lambda_1 = 3$** решаваме $(A - 3I)\vec{v} = \vec{0}$ и получаваме **$\vec{v}_1 = (1, 0)$**, за **$\lambda_2 = 2$** получаваме **$\vec{v}_2 = (1, -1)$**.`,
      String.raw`За симетричната матрица $A = \begin{pmatrix} 2 & 1 \\ 1 & 2 \end{pmatrix}$ имаме **$\operatorname{tr}(A) = 4$** и **$\det(A) = 3$**. Корените на $\lambda^2 - 4\lambda + 3 = 0$ са **$\lambda_1 = 3$** със собствен вектор **$(1, 1)$** и **$\lambda_2 = 1$** със собствен вектор **$(1, -1)$**. Векторите $(1, 1)$ и $(1, -1)$ са **перпендикулярни**, както е при всяка симетрична матрица.`,
    ],
    exercises: [
      {
        question: String.raw`Намери собствените стойности на матрицата $A = \begin{pmatrix} 4 & 1 \\ 2 & 3 \end{pmatrix}$ и провери сумата и произведението им.`,
        solution: String.raw`Пресмятаме следата **$\operatorname{tr}(A) = 4 + 3 = 7$** и детерминантата **$\det(A) = 4 \cdot 3 - 1 \cdot 2 = 10$**. Характеристичното уравнение $\lambda^2 - 7\lambda + 10 = 0$ се разлага на $(\lambda - 5)(\lambda - 2) = 0$. Собствените стойности са **$\lambda_1 = 5$** и **$\lambda_2 = 2$**. Проверка: $5 + 2 =$ **$7$** $= \operatorname{tr}(A)$ и $5 \cdot 2 =$ **$10$** $= \det(A)$.`,
      },
      {
        question: String.raw`За матрицата $A = \begin{pmatrix} 4 & 1 \\ 2 & 3 \end{pmatrix}$ намери собствен вектор за $\lambda_1 = 5$.`,
        solution: String.raw`Заместваме **$\lambda = 5$** в системата $(A - 5I_2)\vec{v} = \vec{0}$: получаваме $\begin{pmatrix} 4-5 & 1 \\ 2 & 3-5 \end{pmatrix}\begin{pmatrix} x \\ y \end{pmatrix} = \begin{pmatrix} -1 & 1 \\ 2 & -2 \end{pmatrix}\begin{pmatrix} x \\ y \end{pmatrix} = \begin{pmatrix} 0 \\ 0 \end{pmatrix}$. И двата реда дават $-x + y = 0$, тоест **$y = x$**. Избираме удобен ненулев вектор **$\vec{v}_1 = (1, 1)$**. Проверка: $A\vec{v}_1 = (4 \cdot 1 + 1 \cdot 1,\, 2 \cdot 1 + 3 \cdot 1) = (5, 5) = 5\vec{v}_1$.`,
      },
    ],
  },
  en: {
    title: 'Eigenvalues and Eigenvectors',
    history: String.raw`When a [[mathematics/geometry/analytic/vectors-in-the-plane|vector]] is multiplied by a square [[mathematics/algebra/linear/matrices/determinants-and-inverses|matrix]] $A$, it usually **rotates** into a new direction and changes **length**. Mathematicians noticed that almost every matrix has special directions along which vectors **do not rotate at all**, the matrix only stretches, shrinks, or reverses them along the same line. In **1904**, German mathematician David Hilbert named that scaling factor *Eigenwert* (**eigenvalue**). Today eigenvalues lie behind vibration analysis in bridges, search-engine ranking, quantum mechanics, and data analysis.`,
    notation: [
      {
        symbol: String.raw`A \vec{v}`,
        meaning: String.raw`The transformed vector obtained by multiplying $\vec{v}$ on the left by matrix $A$.`,
      },
      {
        symbol: String.raw`\lambda`,
        meaning: String.raw`The Greek letter "lambda": denotes an **eigenvalue**, an ordinary scalar measuring whether the eigenvector stretches ($\lambda > 1$), shrinks ($0 < \lambda < 1$), or flips ($\lambda < 0$).`,
      },
      {
        symbol: String.raw`\vec{v} \neq \vec{0}`,
        meaning: String.raw`**Eigenvector**: a nonzero vector whose line through the origin remains unchanged under $A$.`,
      },
      {
        symbol: String.raw`I_2`,
        meaning: String.raw`The **$2 \times 2$ identity matrix** $\begin{pmatrix} 1 & 0 \\ 0 & 1 \end{pmatrix}$, where $I_2 \vec{v} = \vec{v}$. It converts the scalar $\lambda$ into the matrix $\lambda I_2$.`,
      },
      {
        symbol: String.raw`\det(A - \lambda I_2)`,
        meaning: String.raw`The **characteristic polynomial** of $A$: an expression in $\lambda$ whose roots are the eigenvalues.`,
      },
      {
        symbol: String.raw`\operatorname{tr}(A)`,
        meaning: String.raw`The **trace** of matrix $A$: the sum of the main diagonal entries (**$\operatorname{tr}(A) = a + d$**).`,
      },
    ],
    axiomsAndDefinitions: String.raw`For a square matrix $A = \begin{pmatrix} a & b \\ c & d \end{pmatrix}$, we seek nonzero vectors $\vec{v}$ on which multiplying by $A$ acts purely like multiplying by a scalar $\lambda$:`,
    axiomsList: [
      String.raw`**Definition**: $\lambda$ is an **eigenvalue** of $A$ if there exists a nonzero **eigenvector** $\vec{v} \neq \vec{0}$ such that **$A\vec{v} = \lambda\vec{v}$**. We exclude $\vec{0}$ because $A\vec{0} = \lambda\vec{0} = \vec{0}$ holds automatically for every $\lambda$.`,
      String.raw`**Whole eigenlines**: if $\vec{v}$ is an eigenvector for $\lambda$, then every nonzero multiple $k\vec{v}$ also satisfies $A(k\vec{v}) = \lambda(k\vec{v})$. Eigenvectors always come in full lines through the origin.`,
      String.raw`**Condition for a nonzero solution**: the [[mathematics/algebra/elementary/systems-of-linear-equations|system]] $(A - \lambda I_2)\vec{v} = \vec{0}$ has a nonzero solution $\vec{v} \neq \vec{0}$ precisely when its [[mathematics/algebra/linear/matrices/determinants-and-inverses|determinant]] is zero: **$\det(A - \lambda I_2) = 0$**.`,
      String.raw`**Trace and determinant**: for every **$2 \times 2$** matrix, the sum of its eigenvalues equals **$\operatorname{tr}(A) = a + d$**, and their product equals **$\det(A) = ad - bc$**.`,
    ],
    theorem: String.raw`The eigenvalues of $A = \begin{pmatrix} a & b \\ c & d \end{pmatrix}$ are exactly the roots of the **characteristic [[mathematics/algebra/elementary/quadratic-equations|quadratic equation]]** **$\lambda^2 - \operatorname{tr}(A)\lambda + \det(A) = 0$**, where $\operatorname{tr}(A) = a + d$ and $\det(A) = ad - bc$.`,
    proof: [
      {
        step: String.raw`Start from $A\vec{v} = \lambda\vec{v}$, move everything to the left side, and insert the identity matrix $I_2$ so we can factor out $\vec{v}$.`,
        formula: String.raw`A\vec{v} = \lambda\vec{v} \iff A\vec{v} - (\lambda I_2)\vec{v} = \vec{0} \iff (A - \lambda I_2)\vec{v} = \vec{0}`,
        reason: String.raw`We cannot directly subtract a scalar $\lambda$ from a matrix $A$, but because $I_2\vec{v} = \vec{v}$, $\lambda\vec{v}$ equals the matrix product $(\lambda I_2)\vec{v}$, yielding one combined matrix $A - \lambda I_2$.`,
      },
      {
        step: String.raw`Determine when the homogeneous system $(A - \lambda I_2)\vec{v} = \vec{0}$ admits a **nonzero** vector $\vec{v} \neq \vec{0}$.`,
        formula: String.raw`\text{there exists } \vec{v} \neq \vec{0} \text{ with } (A - \lambda I_2)\vec{v} = \vec{0} \iff \det(A - \lambda I_2) = 0`,
        reason: String.raw`If the determinant were nonzero, $(A - \lambda I_2)$ would have an inverse, forcing $\vec{v} = (A - \lambda I_2)^{-1}\vec{0} = \vec{0}$, which cannot be an eigenvector.`,
      },
      {
        step: String.raw`Write $A - \lambda I_2 = \begin{pmatrix} a - \lambda & b \\ c & d - \lambda \end{pmatrix}$ explicitly and expand its **$2 \times 2$ determinant**.`,
        formula: String.raw`\det(A - \lambda I_2) = (a - \lambda)(d - \lambda) - bc = ad - a\lambda - d\lambda + \lambda^2 - bc`,
        reason: String.raw`Apply the $2 \times 2$ determinant rule directly and expand $(a - \lambda)(d - \lambda)$.`,
      },
      {
        step: String.raw`Group powers of $\lambda$ and set the expression equal to **$0$**.`,
        formula: String.raw`\lambda^2 - (a + d)\lambda + (ad - bc) = 0 \iff \lambda^2 - \operatorname{tr}(A)\lambda + \det(A) = 0`,
        reason: String.raw`We recognize $\operatorname{tr}(A) = a + d$ and $\det(A) = ad - bc$. By Vieta’s formulas, this also proves $\lambda_1 + \lambda_2 = \operatorname{tr}(A)$ and $\lambda_1 \lambda_2 = \det(A)$.`,
      },
    ],
    keyProperties: [
      {
        title: 'Quick Vieta arithmetic check',
        formula: String.raw`\lambda_1 + \lambda_2 = \operatorname{tr}(A),\quad \lambda_1 \lambda_2 = \det(A)`,
        text: String.raw`Always verify your answers: the **sum** of the eigenvalues must equal $a + d$ and their **product** must equal $ad - bc$.`,
      },
      {
        title: 'Diagonal and triangular matrices',
        formula: String.raw`A = \begin{pmatrix} a & b \\ 0 & d \end{pmatrix} \implies \lambda_1 = a,\quad \lambda_2 = d`,
        text: String.raw`For any diagonal or triangular matrix, $\det(A - \lambda I_2)$ is simply $(a - \lambda)(d - \lambda)$, so the eigenvalues sit directly on the **main diagonal**.`,
      },
      {
        title: 'When no real eigendirections exist',
        formula: String.raw`D = (\operatorname{tr}(A))^2 - 4\det(A) < 0`,
        text: String.raw`A pure **$90^\circ$ rotation** $\begin{pmatrix} 0 & -1 \\ 1 & 0 \end{pmatrix}$ turns every line through the origin. Its characteristic equation $\lambda^2 + 1 = 0$ has only **[[mathematics/algebra/elementary/complex-numbers|complex]]** eigenvalues **$\lambda = \pm i$**.`,
      },
      {
        title: 'Fast matrix powers Aⁿ',
        formula: String.raw`A\vec{v} = \lambda\vec{v} \implies A^n\vec{v} = \lambda^n\vec{v}`,
        text: String.raw`Along an eigenvector, multiplying by $A$ **$n$ times** reduces simply to raising the number $\lambda$ to the $n$-th power.`,
      },
    ],
    examples: [
      String.raw`Find the eigenvalues and eigenvectors of $A = \begin{pmatrix} 3 & 1 \\ 0 & 2 \end{pmatrix}$. Here **$\operatorname{tr}(A) = 5$** and **$\det(A) = 6$**, so $\lambda^2 - 5\lambda + 6 = 0$ gives **$\lambda_1 = 3$** and **$\lambda_2 = 2$**. Solving $(A - 3I)\vec{v} = \vec{0}$ yields **$\vec{v}_1 = (1, 0)$**, and $(A - 2I)\vec{v} = \vec{0}$ yields **$\vec{v}_2 = (1, -1)$**.`,
      String.raw`For the symmetric matrix $A = \begin{pmatrix} 2 & 1 \\ 1 & 2 \end{pmatrix}$, we have **$\operatorname{tr}(A) = 4$** and **$\det(A) = 3$**. Solving $\lambda^2 - 4\lambda + 3 = 0$ gives **$\lambda_1 = 3$** with eigenvector **$(1, 1)$** and **$\lambda_2 = 1$** with eigenvector **$(1, -1)$**, which are **perpendicular**, true for every symmetric matrix.`,
    ],
    exercises: [
      {
        question: String.raw`Find the eigenvalues of $A = \begin{pmatrix} 4 & 1 \\ 2 & 3 \end{pmatrix}$ and check their sum and product.`,
        solution: String.raw`We have **$\operatorname{tr}(A) = 4 + 3 = 7$** and **$\det(A) = 4 \cdot 3 - 1 \cdot 2 = 10$**. The characteristic equation $\lambda^2 - 7\lambda + 10 = 0$ factors as $(\lambda - 5)(\lambda - 2) = 0$, giving **$\lambda_1 = 5$** and **$\lambda_2 = 2$**. Check: $5 + 2 =$ **$7$** $= \operatorname{tr}(A)$ and $5 \cdot 2 =$ **$10$** $= \det(A)$.`,
      },
      {
        question: String.raw`For $A = \begin{pmatrix} 4 & 1 \\ 2 & 3 \end{pmatrix}$, find an eigenvector corresponding to $\lambda_1 = 5$.`,
        solution: String.raw`Substitute **$\lambda = 5$** into $(A - 5I_2)\vec{v} = \vec{0}$: $\begin{pmatrix} -1 & 1 \\ 2 & -2 \end{pmatrix}\begin{pmatrix} x \\ y \end{pmatrix} = \begin{pmatrix} 0 \\ 0 \end{pmatrix}$. Both rows say $-x + y = 0$, so **$y = x$**. Pick **$\vec{v}_1 = (1, 1)$**. Check: $A\vec{v}_1 = (5, 5) = 5\vec{v}_1$.`,
      },
    ],
  },
  interactive: {
    type: 'eigen-lab',
    title: {
      bg: 'Собствени направления и разтягане на 2×2 матрица',
      en: 'Invariant eigendirections and scaling of a 2×2 matrix',
    },
    intro: {
      bg: String.raw`Промени елементите на матрицата $A$, за да видиш инвариантните собствени прави, върху които $A\vec{v} = \lambda\vec{v}$ само разтяга или обръща вектора, както и случая на завъртане без реални собствени вектори.`,
      en: String.raw`Adjust the entries of matrix $A$ to see the invariant eigenlines where $A\vec{v} = \lambda\vec{v}$ scales or flips vectors without rotation, as well as pure rotations with complex eigenvalues.`,
    },
  },
};
