// Lesson: Singular Value Decomposition (SVD) & Low-Rank Approximation (BG + EN)
export default {
  meta: {
    id: 'svd-and-low-rank-approximation',
    order: 7,
    year: 1873,
    yearLabel: { bg: '1873 г.', en: '1873' },
    figure: { bg: 'Еудженио Белтрами и Камий Жордан', en: 'Eugenio Beltrami & Camille Jordan' },
    timelineNote: {
      bg: 'Белтрами и Жордан независимо откриват сингулярното разлагане (SVD), което днес стои в основата на компресията на данни, PCA и машинното обучение.',
      en: 'Beltrami and Jordan independently discover the Singular Value Decomposition (SVD), today a cornerstone of data compression, PCA, and machine learning.',
    },
    historyImage: {
      wikiTitle: 'Eugenio_Beltrami',
      caption: {
        bg: 'Еудженио Белтрами (1835 - 1900), съоткривател на сингулярното разлагане на матрици през 1873 г.',
        en: 'Eugenio Beltrami (1835 - 1900), co-discoverer of the Singular Value Decomposition in 1873',
      },
    },
    prerequisites: [
      'mathematics/algebra/linear/matrices/eigenvalues-and-eigenvectors',
      'mathematics/algebra/linear/matrices/orthogonality-and-gram-schmidt',
      'mathematics/algebra/linear/matrices/rank',
    ],
    next: [],
  },
  bg: {
    title: 'Сингулярно разлагане (SVD) и компресия на матрици',
    history: String.raw`Не всяка матрица е квадратна и не всяка квадратна матрица има хубави собствени вектори. През **$1873$ г.** италианският математик **Еудженио Белтрами** и французинът **Камий Жордан** независимо откриват едно забележително универсално разлагане, валидно за **абсолютно всяка** правоъгълна матрица $A$ с размер $m \times n$: **сингулярното разлагане (SVD)**. Геометрично то показва, че всяко линейно преобразование се разпада на три прости стъпки: завъртане ($V^T$), разтягане по перпендикулярни оси ($\Sigma$) и второ завъртане ($U$). През XX век теоремата на Екарт и Йънг доказва, че запазването само на най-големите сингулярни стойности дава **най-добрата възможна компресия** на изображения, сигнали и големи таблици с данни.`,
    notation: [
      {
        symbol: String.raw`A = U \Sigma V^T`,
        meaning: String.raw`**Сингулярно разлагане (SVD)** на матрица $A \in \mathbb{R}^{m \times n}$: произведение на ортогонална матрица $U$, диагонална матрица $\Sigma$ и ортогонална матрица $V^T$.`,
      },
      {
        symbol: String.raw`\sigma_1 \ge \sigma_2 \ge \dots \ge \sigma_r > 0`,
        meaning: String.raw`**Сингулярни стойности** на $A$: полуосите на елипсата (или елипсоида), в която $A$ превръща единичната окръжност.`,
      },
      {
        symbol: String.raw`A^T A = V (\Sigma^T \Sigma) V^T`,
        meaning: String.raw`**Връзка със собствените стойности**: десните сингулярни вектори $v_i$ са ортонормирани [[mathematics/algebra/linear/matrices/eigenvalues-and-eigenvectors|собствени вектори]] на симетричната матрица $A^T A$, а $\sigma_i = \sqrt{\lambda_i(A^T A)}$.`,
      },
      {
        symbol: String.raw`A = \sum_{i=1}^{r} \sigma_i u_i v_i^T`,
        meaning: String.raw`**Разлагане на слоеве с ранг $1$**: всяка матрица е сбор от $r$ прости матрици с ранг $1$, подредени по тежест $\sigma_i$.`,
      },
      {
        symbol: String.raw`\|A\|_F = \sqrt{\sigma_1^2 + \dots + \sigma_r^2}`,
        meaning: String.raw`**Норма на Фробениус**: общата „енергия“ на матрицата (корен от сбора на квадратите на всички нейни елементи).`,
      },
    ],
    axiomsAndDefinitions: String.raw`За разлика от спектралното разлагане, което изисква квадратна матрица, **SVD** съществува за всяка реална матрица $A \in \mathbb{R}^{m \times n}$ с [[mathematics/algebra/linear/matrices/rank|ранг]] $r$ чрез три ортонормирани елемента:`,
    axiomsList: [
      String.raw`**Входни перпендикулярни оси ($V$)**: стълбовете $v_1, \dots, v_n$ на $V$ образуват [[mathematics/algebra/linear/matrices/orthogonality-and-gram-schmidt|ортонормиран базис]] в $\mathbb{R}^n$, чиито образи $A v_i$ остават взаимно перпендикулярни.`,
      String.raw`**Коефициенти на разтягане ($\Sigma$)**: неотрицателните числа $\sigma_1 \ge \sigma_2 \ge \dots \ge \sigma_r > 0$ измерват точно колко силно $A$ разтяга всяка главна ос: **$\|A v_i\| = \sigma_i$**.`,
      String.raw`**Изходни перпендикулярни оси ($U$)**: за всяко $i \le r$ дефинираме единичния вектор **$u_i = \frac{1}{\sigma_i} A v_i$**, така че $A v_i = \sigma_i u_i$.`,
      String.raw`**Ранг и приближение $A_k$**: броят на ненулевите сингулярни стойности е точно **$\operatorname{rank}(A) = r$**, а отрязаната сума $A_k = \sum_{i=1}^{k} \sigma_i u_i v_i^T$ има ранг $k$.`,
    ],
    theorem: String.raw`**Теорема за SVD и теорема на Екарт и Йънг**: всяка матрица $A \in \mathbb{R}^{m \times n}$ се разлага като **$A = U \Sigma V^T$** с ортогонални матрици $U, V$ и диагонална неотрицателна $\Sigma$. Освен това, сред всички матрици $B$ с ранг най-много $k$, отрязаното SVD приближение **$A_k = \sum_{i=1}^{k} \sigma_i u_i v_i^T$** минимизира грешката: **$\min_{\operatorname{rank}(B) \le k} \|A - B\|_F = \|A - A_k\|_F = \sqrt{\sigma_{k+1}^2 + \dots + \sigma_r^2}$**.`,
    proof: [
      {
        step: String.raw`**Стъпка 1 (Симетрия и неотрицателност на $A^T A$)**: разглеждаме матрицата $S = A^T A \in \mathbb{R}^{n \times n}$.`,
        formula: String.raw`S^T = (A^T A)^T = A^T A,\qquad x^T S x = \|Ax\|^2 \ge 0`,
        reason: String.raw`Тъй като $S$ е симетрична и положително полуопределена, тя има реални неотрицателни собствени стойности $\lambda_1 \ge \dots \ge \lambda_n \ge 0$ и ортонормиран базис от собствени вектори $v_1, \dots, v_n$.`,
      },
      {
        step: String.raw`**Стъпка 2 (Определяне на $\sigma_i$ и проверка за ортогоналност на $A v_i$)**: полагаме $\sigma_i = \sqrt{\lambda_i}$ и пресмятаме скаларното произведение на образите.`,
        formula: String.raw`(A v_i)^T (A v_j) = v_i^T (A^T A) v_j = \lambda_j (v_i^T v_j) = \begin{cases} \sigma_i^2, & i = j \\ 0, & i \ne j \end{cases}`,
        reason: String.raw`Образите $A v_1, \dots, A v_r$ са взаимно перпендикулярни и имат точни дължини $\sigma_1, \dots, \sigma_r > 0$, докато за $i > r$ имаме $A v_i = 0$.`,
      },
      {
        step: String.raw`**Стъпка 3 (Построяване на $U$ и матричното равенство)**: за $i \le r$ полагаме $u_i = \frac{1}{\sigma_i} A v_i$ и допълваме до ортонормиран базис $U$ на $\mathbb{R}^m$.`,
        formula: String.raw`A V = U \Sigma \implies A = U \Sigma V^T`,
        reason: String.raw`Понеже $V$ е ортогонална ($V^{-1} = V^T$), умножаването отдясно с $V^T$ завършва разлагането.`,
      },
      {
        step: String.raw`**Стъпка 4 (Оптималност на $A_k$)**: за произволна матрица $B$ с ранг $\le k$ ядрото на $B$ има размерност поне $n - k$, затова пресича подпространството $\operatorname{span}(v_1, \dots, v_{k+1})$ в единичен вектор $w$.`,
        formula: String.raw`\|A - B\|_2 \ge \|(A - B)w\| = \|Aw\| \ge \sigma_{k+1} = \|A - A_k\|_2`,
        reason: String.raw`Никое приближение с ранг $k$ не може да избегне грешката от $(k+1)$-вата сингулярна стойност, а $A_k$ постига точно тази долна граница.`,
      },
    ],
    keyProperties: [
      {
        title: 'Геометрия: окръжност към елипса',
        formula: String.raw`V^T\ (\text{ротация}) \longrightarrow \Sigma\ (\text{разтягане } \sigma_1, \sigma_2) \longrightarrow U\ (\text{ротация})`,
        text: String.raw`Всяка матрица $2 \times 2$ превръща единичната окръжност в елипса с полуоси точно $\sigma_1$ и $\sigma_2$.`,
      },
      {
        title: 'Обусловеност и стабилност',
        formula: String.raw`\kappa(A) = \frac{\sigma_1}{\sigma_n}`,
        text: String.raw`Отношението на най-голямата към най-малката сингулярна стойност показва колко чувствителна е системата $Ax = b$ към грешки при закръгляне.`,
      },
      {
        title: 'Запазена енергия при компресия',
        formula: String.raw`\text{Енергия}(k) = \frac{\sigma_1^2 + \dots + \sigma_k^2}{\sigma_1^2 + \dots + \sigma_r^2}`,
        text: String.raw`Ако $\sigma_1 \gg \sigma_2$, само първият слой $A_1 = \sigma_1 u_1 v_1^T$ улавя почти цялата информация с малък брой числа.`,
      },
      {
        title: 'Псевдообратна матрица на Мур и Пенроуз',
        formula: String.raw`A^+ = V \Sigma^+ U^T`,
        text: String.raw`Като обърнем само ненулевите сингулярни стойности ($1/\sigma_i$), решаваме задачата на най-малките квадрати дори за правоъгълни или изродени матрици.`,
      },
    ],
    examples: [
      String.raw`**SVD на диагонална матрица с отрицателен елемент**: за $A = \begin{pmatrix} 3 & 0 \\ 0 & -2 \end{pmatrix}$ имаме $A^T A = \begin{pmatrix} 9 & 0 \\ 0 & 4 \end{pmatrix}$. Сингулярните стойности са **$\sigma_1 = 3$** и **$\sigma_2 = 2$** (винаги неотрицателни!), като знакът минус отива в $U = \begin{pmatrix} 1 & 0 \\ 0 & -1 \end{pmatrix}$, докато $V = I$.`,
      String.raw`**Приближение с ранг $1$**: за матрица със сингулярни стойности $\sigma_1 = 5$ и $\sigma_2 = 1$, общата енергия е $5^2 + 1^2 = 26$. Запазването само на първия слой $A_1 = 5 u_1 v_1^T$ улавя **$\frac{25}{26} \approx 96.2\%$** от цялата енергия, а грешката по Фробениус е точно $\|A - A_1\|_F = \sigma_2 = 1$.`,
    ],
    exercises: [
      {
        question: String.raw`Намери сингулярните стойности на матрицата $A = \begin{pmatrix} 3 & 0 \\ 0 & 0 \\ 0 & 4 \end{pmatrix}$ с размер $3 \times 2$.`,
        solution: String.raw`Пресмятаме $A^T A = \begin{pmatrix} 3 & 0 & 0 \\ 0 & 0 & 4 \end{pmatrix}\begin{pmatrix} 3 & 0 \\ 0 & 0 \\ 0 & 4 \end{pmatrix} = \begin{pmatrix} 9 & 0 \\ 0 & 16 \end{pmatrix}$. Собствените стойности са $16$ и $9$, затова сингулярните стойности (подредени в намаляващ ред) са **$\sigma_1 = 4$** и **$\sigma_2 = 3$**.`,
      },
      {
        question: String.raw`Матрица $A$ има сингулярни стойности $\sigma_1 = 10$, $\sigma_2 = 4$, $\sigma_3 = 2$. Колко е минималната грешка по Фробениус $\|A - B\|_F$ при приближаване с матрица $B$ от ранг $1$?`,
        solution: String.raw`По теоремата на Екарт и Йънг минималната грешка е равна на корена от сбора на квадратите на изпуснатите сингулярни стойности: **$\|A - A_1\|_F = \sqrt{4^2 + 2^2} = \sqrt{20} = 2\sqrt{5} \approx 4.47$**.`,
      },
    ],
  },
  en: {
    title: 'Singular Value Decomposition (SVD) & Low-Rank Approximation',
    history: String.raw`Not every matrix is square, and not every square matrix has a full set of eigenvectors. In **$1873$**, the Italian mathematician **Eugenio Beltrami** and the French mathematician **Camille Jordan** independently discovered a universal factorization valid for **every** $m \times n$ matrix $A$: the **Singular Value Decomposition (SVD)**. Geometrically, every linear map decomposes into three elementary actions: a rotation ($V^T$), an axis-aligned stretch ($\Sigma$), and a second rotation ($U$). In the twentieth century, the Eckart-Young theorem proved that keeping only the largest singular values produces the **optimal compression** of images, signals, and high-dimensional data tables.`,
    notation: [
      {
        symbol: String.raw`A = U \Sigma V^T`,
        meaning: String.raw`**Singular Value Decomposition (SVD)** of $A \in \mathbb{R}^{m \times n}$: product of orthogonal $U$, diagonal $\Sigma$, and orthogonal $V^T$.`,
      },
      {
        symbol: String.raw`\sigma_1 \ge \sigma_2 \ge \dots \ge \sigma_r > 0`,
        meaning: String.raw`**Singular values** of $A$: exact semi-axis lengths of the ellipse (or ellipsoid) produced when $A$ transforms the unit circle.`,
      },
      {
        symbol: String.raw`A^T A = V (\Sigma^T \Sigma) V^T`,
        meaning: String.raw`**Link to eigenvalues**: right singular vectors $v_i$ are orthonormal [[mathematics/algebra/linear/matrices/eigenvalues-and-eigenvectors|eigenvectors]] of symmetric $A^T A$, with $\sigma_i = \sqrt{\lambda_i(A^T A)}$.`,
      },
      {
        symbol: String.raw`A = \sum_{i=1}^{r} \sigma_i u_i v_i^T`,
        meaning: String.raw`**Rank-$1$ layer expansion**: every matrix equals a weighted sum of $r$ simple rank-$1$ outer products ordered by importance $\sigma_i$.`,
      },
      {
        symbol: String.raw`\|A\|_F = \sqrt{\sigma_1^2 + \dots + \sigma_r^2}`,
        meaning: String.raw`**Frobenius norm**: total energy of the matrix (square root of the sum of squares of all entries).`,
      },
    ],
    axiomsAndDefinitions: String.raw`Unlike eigendecomposition, which requires a square matrix, **SVD** exists for every real matrix $A \in \mathbb{R}^{m \times n}$ of [[mathematics/algebra/linear/matrices/rank|rank]] $r$ via three orthonormal pieces:`,
    axiomsList: [
      String.raw`**Input orthogonal axes ($V$)**: columns $v_1, \dots, v_n$ form an [[mathematics/algebra/linear/matrices/orthogonality-and-gram-schmidt|orthonormal basis]] of $\mathbb{R}^n$ whose images $A v_i$ stay mutually perpendicular.`,
      String.raw`**Stretch factors ($\Sigma$)**: nonnegative scalars $\sigma_1 \ge \dots \ge \sigma_r > 0$ measure exact axis stretch: **$\|A v_i\| = \sigma_i$**.`,
      String.raw`**Output orthogonal axes ($U$)**: for each $i \le r$, define the unit vector **$u_i = \frac{1}{\sigma_i} A v_i$**, so $A v_i = \sigma_i u_i$.`,
      String.raw`**Rank and truncated sum $A_k$**: the number of nonzero singular values equals **$\operatorname{rank}(A) = r$**, and $A_k = \sum_{i=1}^{k} \sigma_i u_i v_i^T$ has rank $k$.`,
    ],
    theorem: String.raw`**SVD & Eckart-Young Theorem**: every matrix $A \in \mathbb{R}^{m \times n}$ factors as **$A = U \Sigma V^T$** with orthogonal $U, V$ and nonnegative diagonal $\Sigma$. Moreover, among all matrices $B$ with $\operatorname{rank}(B) \le k$, the truncated SVD **$A_k = \sum_{i=1}^{k} \sigma_i u_i v_i^T$** minimizes approximation error: **$\min_{\operatorname{rank}(B) \le k} \|A - B\|_F = \|A - A_k\|_F = \sqrt{\sigma_{k+1}^2 + \dots + \sigma_r^2}$**.`,
    proof: [
      {
        step: String.raw`**Step 1 (Symmetry and nonnegativity of $A^T A$)**: form the $n \times n$ matrix $S = A^T A$.`,
        formula: String.raw`S^T = (A^T A)^T = A^T A,\qquad x^T S x = \|Ax\|^2 \ge 0`,
        reason: String.raw`Because $S$ is symmetric and positive semidefinite, it has real nonnegative eigenvalues $\lambda_1 \ge \dots \ge \lambda_n \ge 0$ and an orthonormal eigenbasis $v_1, \dots, v_n$.`,
      },
      {
        step: String.raw`**Step 2 (Defining $\sigma_i$ and proving orthogonality of $A v_i$)**: set $\sigma_i = \sqrt{\lambda_i}$ and compute the inner products of the images.`,
        formula: String.raw`(A v_i)^T (A v_j) = v_i^T (A^T A) v_j = \lambda_j (v_i^T v_j) = \begin{cases} \sigma_i^2, & i = j \\ 0, & i \ne j \end{cases}`,
        reason: String.raw`The images $A v_1, \dots, A v_r$ are mutually perpendicular with lengths $\sigma_1, \dots, \sigma_r > 0$, while $A v_i = 0$ for all $i > r$.`,
      },
      {
        step: String.raw`**Step 3 (Constructing $U$ and assembling $A$)**: define $u_i = \frac{1}{\sigma_i} A v_i$ for $i \le r$ and extend to an orthonormal basis $U$ of $\mathbb{R}^m$.`,
        formula: String.raw`A V = U \Sigma \implies A = U \Sigma V^T`,
        reason: String.raw`Since $V$ is orthogonal ($V^{-1} = V^T$), multiplying on the right by $V^T$ yields the full SVD.`,
      },
      {
        step: String.raw`**Step 4 (Optimality of $A_k$)**: for any matrix $B$ of rank at most $k$, the null space of $B$ has dimension at least $n - k$, so it meets $\operatorname{span}(v_1, \dots, v_{k+1})$ in a unit vector $w$.`,
        formula: String.raw`\|A - B\|_2 \ge \|(A - B)w\| = \|Aw\| \ge \sigma_{k+1} = \|A - A_k\|_2`,
        reason: String.raw`No rank-$k$ matrix can beat the error dictated by $\sigma_{k+1}$, and $A_k$ achieves that exact lower bound.`,
      },
    ],
    keyProperties: [
      {
        title: 'Geometry: circle to ellipse',
        formula: String.raw`V^T\ (\text{rotate}) \longrightarrow \Sigma\ (\text{stretch } \sigma_1, \sigma_2) \longrightarrow U\ (\text{rotate})`,
        text: String.raw`Every $2 \times 2$ matrix maps the unit circle onto an ellipse whose semi-axes equal $\sigma_1$ and $\sigma_2$.`,
      },
      {
        title: 'Condition number and stability',
        formula: String.raw`\kappa(A) = \frac{\sigma_1}{\sigma_n}`,
        text: String.raw`The ratio of largest to smallest singular value measures how sensitive solving $Ax = b$ is to rounding errors.`,
      },
      {
        title: 'Retained energy under compression',
        formula: String.raw`\text{Energy}(k) = \frac{\sigma_1^2 + \dots + \sigma_k^2}{\sigma_1^2 + \dots + \sigma_r^2}`,
        text: String.raw`When $\sigma_1 \gg \sigma_2$, just the single rank-$1$ layer $A_1 = \sigma_1 u_1 v_1^T$ captures nearly all information.`,
      },
      {
        title: 'Moore-Penrose pseudoinverse',
        formula: String.raw`A^+ = V \Sigma^+ U^T`,
        text: String.raw`Inverting only the nonzero singular values ($1/\sigma_i$) solves least-squares problems even for rectangular or singular matrices.`,
      },
    ],
    examples: [
      String.raw`**SVD of a diagonal matrix with a negative entry**: for $A = \begin{pmatrix} 3 & 0 \\ 0 & -2 \end{pmatrix}$, we get $A^T A = \begin{pmatrix} 9 & 0 \\ 0 & 4 \end{pmatrix}$. Singular values are always nonnegative: **$\sigma_1 = 3$**, **$\sigma_2 = 2$**, while the minus sign is absorbed into $U = \begin{pmatrix} 1 & 0 \\ 0 & -1 \end{pmatrix}$ with $V = I$.`,
      String.raw`**Rank-$1$ compression**: for a matrix with singular values $\sigma_1 = 5$ and $\sigma_2 = 1$, total energy is $5^2 + 1^2 = 26$. Keeping only $A_1 = 5 u_1 v_1^T$ retains **$\frac{25}{26} \approx 96.2\%$** of the total energy with exact Frobenius error $\|A - A_1\|_F = \sigma_2 = 1$.`,
    ],
    exercises: [
      {
        question: String.raw`Find the singular values of the $3 \times 2$ matrix $A = \begin{pmatrix} 3 & 0 \\ 0 & 0 \\ 0 & 4 \end{pmatrix}$.`,
        solution: String.raw`Compute $A^T A = \begin{pmatrix} 9 & 0 \\ 0 & 16 \end{pmatrix}$. Its eigenvalues are $16$ and $9$, so the singular values in descending order are **$\sigma_1 = 4$** and **$\sigma_2 = 3$**.`,
      },
      {
        question: String.raw`A matrix $A$ has singular values $\sigma_1 = 10$, $\sigma_2 = 4$, $\sigma_3 = 2$. What is the minimum Frobenius error $\|A - B\|_F$ achievable by any rank-$1$ matrix $B$?`,
        solution: String.raw`By the Eckart-Young theorem, the minimum error is the square root of the sum of squared discarded singular values: **$\|A - A_1\|_F = \sqrt{4^2 + 2^2} = \sqrt{20} = 2\sqrt{5} \approx 4.47$**.`,
      },
    ],
  },
  interactive: {
    type: 'svd-ellipse-lab',
    title: {
      bg: 'Лаборатория за SVD: окръжност към елипса и ранг-1 компресия',
      en: 'SVD Lab: Circle-to-Ellipse & Rank-1 Compression',
    },
    intro: {
      bg: String.raw`Промени елементите на матрицата $A = \begin{pmatrix} a & b \\ c & d \end{pmatrix}$, за да видиш как тя превръща единичната окръжност в елипса с полуоси $\sigma_1, \sigma_2$ и каква част от енергията улавя ранг-$1$ приближението.`,
      en: String.raw`Adjust entries of $A = \begin{pmatrix} a & b \\ c & d \end{pmatrix}$ to see it deform the unit circle into an ellipse with semi-axes $\sigma_1, \sigma_2$ and measure how much energy the rank-$1$ layer retains.`,
    },
  },
};
