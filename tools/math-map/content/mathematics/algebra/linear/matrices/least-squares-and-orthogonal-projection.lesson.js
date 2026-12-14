export default {
  meta: {
    id: 'least-squares-and-orthogonal-projection',
    order: 8,
    year: 1805,
    mathematician: { bg: 'Адриен-Мари Льожандър и Карл Фридрих Гаус', en: 'Adrien-Marie Legendre & Carl Friedrich Gauss' },
    historyImage: {
      wikiTitle: 'Adrien-Marie_Legendre',
      caption: {
        bg: 'Адриен-Мари Льожандър (1752 - 1833), публикувал метода на най-малките квадрати през 1805 г. за пресмятане на орбити на комети.',
        en: 'Adrien-Marie Legendre (1752 - 1833), who published the method of least squares in 1805 for determining comet orbits.',
      },
    },
    prerequisites: [
      'mathematics/algebra/linear/matrices/orthogonality-and-gram-schmidt',
      'mathematics/algebra/linear/matrices/determinants-and-inverses',
    ],
    next: [],
  },
  bg: {
    title: 'Метод на най-малките квадрати и ортогонална проекция',
    history: String.raw`Когато астрономите измерват десетки позиции на комета, всяка снимка има малка грешка и системата уравнения $Ax = b$ има много повече уравнения от неизвестни, затова **няма точно решение**. През **$1805$ г.** френският математик **Адриен-Мари Льожандър** публикува **метода на най-малките квадрати**, а **Карл Фридрих Гаус** го използва независимо още през $1801$ г., за да открие отново изчезналата планета джудже Церера. Геометричният смисъл е поразително прост: най-доброто приближение $\hat{x}$ е точно **ортогоналната проекция** на вектора $b$ върху стълбовото пространство на матрицата $A$.`,
    notation: [
      {
        symbol: String.raw`A\hat{x} \approx b`,
        meaning: String.raw`**Преопределена система**: $A$ има $m$ реда и $n$ стълба с $m > n$, затова търсим $\hat{x}$, който минимизира грешката.`,
      },
      {
        symbol: String.raw`r = b - A\hat{x}`,
        meaning: String.raw`**Вектор на остатъците (грешките)**: разликата между измерените стойности $b$ и предсказаните $A\hat{x}$.`,
      },
      {
        symbol: String.raw`A^T A \hat{x} = A^T b`,
        meaning: String.raw`**Нормални уравнения**: квадратна $n \times n$ система, чието решение дава минимума на $\|Ax - b\|^2$.`,
      },
      {
        symbol: String.raw`P = A(A^T A)^{-1}A^T`,
        meaning: String.raw`**Матрица на ортогоналната проекция**: проектира всеки вектор $b$ перпендикулярно върху $\operatorname{Col}(A)$.`,
      },
    ],
    axiomsAndDefinitions: String.raw`Разглеждаме матрица $A \in \mathbb{R}^{m \times n}$ с линейно независими стълбове и вектор на наблюденията $b \in \mathbb{R}^m$:`,
    axiomsList: [
      String.raw`**Сума от квадратите на грешките**: измерваме несъответствието чрез квадрата на евклидовата норма **$E(x) = \|Ax - b\|^2 = \sum_{i=1}^{m} ( (Ax)_i - b_i )^2$**.`,
      String.raw`**Стълбово пространство $\operatorname{Col}(A)$**: множеството от всички възможни вектори $Ax$ образува подпространство в $\mathbb{R}^m$.`,
      String.raw`**Ортогоналност на остатъка**: най-близката точка $p = A\hat{x}$ в подпространството $\operatorname{Col}(A)$ до $b$ има остатък **$r = b - A\hat{x}$**, който е [[mathematics/algebra/linear/matrices/orthogonality-and-gram-schmidt|ортогонален]] на всеки стълб на $A$.`,
      String.raw`**Линейна регресия**: намирането на най-добрата права $y = c_0 + c_1 x$ през $m$ точки $(x_i, y_i)$ е частен случай с двустълбова матрица $A = [1, x]$.`,
    ],
    theorem: String.raw`**Теорема за нормалните уравнения (метод на най-малките квадрати)**: векторът $\hat{x} \in \mathbb{R}^n$ минимизира $\|Ax - b\|^2$ тогава и само тогава, когато удовлетворява **$A^T A \hat{x} = A^T b$**. Ако стълбовете на $A$ са линейно независими, $A^T A$ е обратима и решението е единствено: **$\hat{x} = (A^T A)^{-1} A^T b$**.`,
    proof: [
      {
        step: String.raw`**Стъпка 1 (Разлагане на произволна грешка)**: за произволен вектор $x \in \mathbb{R}^n$ записваме $Ax - b = (A\hat{x} - b) + A(x - \hat{x})$.`,
        formula: String.raw`\|Ax - b\|^2 = \|(A\hat{x} - b) + A(x - \hat{x})\|^2`,
        reason: String.raw`Добавяме и изваждаме кандидата за минимум $A\hat{x}$.`,
      },
      {
        step: String.raw`**Стъпка 2 (Разкриване на скаларното произведение)**: използваме $\|u + v\|^2 = \|u\|^2 + 2u^T v + \|v\|^2$.`,
        formula: String.raw`\|Ax - b\|^2 = \|A\hat{x} - b\|^2 + 2(x - \hat{x})^T A^T(A\hat{x} - b) + \|A(x - \hat{x})\|^2`,
        reason: String.raw`Кръстосаният член съдържа точно израза $A^T(A\hat{x} - b)$.`,
      },
      {
        step: String.raw`**Стъпка 3 (Нулиране чрез нормалните уравнения)**: ако $A^T A\hat{x} = A^T b$, то $A^T(A\hat{x} - b) = 0$ и кръстосаният член изчезва.`,
        formula: String.raw`\|Ax - b\|^2 = \|A\hat{x} - b\|^2 + \|A(x - \hat{x})\|^2 \ge \|A\hat{x} - b\|^2`,
        reason: String.raw`Това е теоремата на Питагор в $\mathbb{R}^m$: всяка промяна на $x$ добавя неотрицателното $\|A(x - \hat{x})\|^2$.`,
      },
      {
        step: String.raw`**Стъпка 4 (Единственост при независими стълбове)**: ако $A^T A v = 0$, то $v^T A^T A v = \|Av\|^2 = 0$, откъдето $Av = 0$ и $v = 0$.`,
        formula: String.raw`\ker(A^T A) = \ker(A) = \{0\} \implies \hat{x} = (A^T A)^{-1}A^T b`,
        reason: String.raw`Квадратната матрица $A^T A$ е обратима и нормалната система има единствено решение.`,
      },
    ],
    keyProperties: [
      {
        title: 'Свойства на проекционната матрица P',
        formula: String.raw`P^2 = P,\qquad P^T = P`,
        text: String.raw`Повторното проектиране не променя вече проектиран вектор, а симетричността гарантира ортогоналност на остатъка.`,
      },
      {
        title: 'Средна точка на регресионната права',
        formula: String.raw`\bar{y} = c_0 + c_1 \bar{x}`,
        text: String.raw`Правата на най-малките квадрати винаги минава точно през центъра на тежестта $(\bar{x}, \bar{y})$ на данните.`,
      },
      {
        title: 'Формула за наклона при права',
        formula: String.raw`c_1 = \frac{\sum (x_i - \bar{x})(y_i - \bar{y})}{\sum (x_i - \bar{x})^2}`,
        text: String.raw`Наклонът е ковариацията между $x$ и $y$, разделена на дисперсията на $x$.`,
      },
      {
        title: 'Връзка с QR разлагането',
        formula: String.raw`A = QR \implies R\hat{x} = Q^T b`,
        text: String.raw`В числената линейна алгебра QR разлагането решава най-малките квадрати по-устойчиво без формиране на $A^T A$.`,
      },
    ],
    examples: [
      String.raw`**Права през 3 неколинеарни точки**: за $(0, 1)$, $(1, 2)$, $(2, 2)$ имаме $A = \begin{pmatrix}1 & 0 \\ 1 & 1 \\ 1 & 2\end{pmatrix}$ и $b = (1, 2, 2)^T$. Получаваме $A^T A = \begin{pmatrix}3 & 3 \\ 3 & 5\end{pmatrix}$ и $A^T b = \begin{pmatrix}5 \\ 6\end{pmatrix}$, откъдето $\hat{x} = \left(\frac{7}{6}, \frac{1}{2}\right)^T$, тоест правата **$y = \frac{7}{6} + 0.5x$**.`,
      String.raw`**Ортогоналност на остатъците**: за същия пример предсказаните стойности са $\left(\frac{7}{6}, \frac{10}{6}, \frac{13}{6}\right)$, а остатъците са $r = \left(-\frac{1}{6}, \frac{2}{6}, -\frac{1}{6}\right)$. Сумата им е $0$, а скаларното им произведение с $(0, 1, 2)$ е точно $0 + \frac{2}{6} - \frac{2}{6} =$ **$0$**.`,
    ],
    exercises: [
      {
        question: String.raw`Намери най-добрата хоризонтална права $y = c$ по метода на най-малките квадрати за стойностите $b = (2, 5, 8)^T$.`,
        solution: String.raw`Тук $A = (1, 1, 1)^T$, затова $A^T A = 3$ и $A^T b = 2 + 5 + 8 = 15$. Следователно **$c = \frac{15}{3} = 5$**, което е точно средното аритметично на данните.`,
      },
      {
        question: String.raw`Намери правата $y = c_1 x$ през началото, която минимизира сумата от квадратите на грешките за точките $(1, 2)$ и $(2, 3)$.`,
        solution: String.raw`Матрицата е $A = (1, 2)^T$, $A^T A = 1^2 + 2^2 = 5$, а $A^T b = 1\cdot 2 + 2\cdot 3 = 8$. Оттук **$c_1 = \frac{8}{5} = 1.6$**, тоест правата $y = 1.6x$.`,
      },
    ],
  },
  en: {
    title: 'Least Squares & Orthogonal Projection',
    history: String.raw`When astronomers record dozens of positions of a comet, every observation carries small measurement noise and the resulting linear system $Ax = b$ has far more equations than unknowns, leaving **no exact solution**. In **$1805$**, the French mathematician **Adrien-Marie Legendre** published the **method of least squares**, while **Carl Friedrich Gauss** had independently applied it in $1801$ to recover the lost dwarf planet Ceres. Geometrically, the best fit $\hat{x}$ is simply the **orthogonal projection** of the observation vector $b$ onto the column space of $A$.`,
    notation: [
      {
        symbol: String.raw`A\hat{x} \approx b`,
        meaning: String.raw`**Overdetermined system**: $A$ is $m \times n$ with $m > n$, so we seek $\hat{x}$ minimizing total error.`,
      },
      {
        symbol: String.raw`r = b - A\hat{x}`,
        meaning: String.raw`**Residual vector**: difference between measured data $b$ and model predictions $A\hat{x}$.`,
      },
      {
        symbol: String.raw`A^T A \hat{x} = A^T b`,
        meaning: String.raw`**Normal equations**: square $n \times n$ linear system whose solution minimizes $\|Ax - b\|^2$.`,
      },
      {
        symbol: String.raw`P = A(A^T A)^{-1}A^T`,
        meaning: String.raw`**Orthogonal projection matrix**: drops any vector $b$ perpendicularly onto $\operatorname{Col}(A)$.`,
      },
    ],
    axiomsAndDefinitions: String.raw`Consider a matrix $A \in \mathbb{R}^{m \times n}$ with linearly independent columns and an observation vector $b \in \mathbb{R}^m$:`,
    axiomsList: [
      String.raw`**Sum of squared residuals**: we measure misfit by the squared Euclidean norm **$E(x) = \|Ax - b\|^2 = \sum_{i=1}^{m} ((Ax)_i - b_i)^2$**.`,
      String.raw`**Column space $\operatorname{Col}(A)$**: all achievable model vectors $Ax$ form a subspace inside $\mathbb{R}^m$.`,
      String.raw`**Residual orthogonality**: the closest point $p = A\hat{x}$ in $\operatorname{Col}(A)$ to $b$ produces a residual **$r = b - A\hat{x}$** that is [[mathematics/algebra/linear/matrices/orthogonality-and-gram-schmidt|orthogonal]] to every column of $A$.`,
      String.raw`**Linear regression**: fitting the best line $y = c_0 + c_1 x$ to $m$ points $(x_i, y_i)$ is the special case with two-column design matrix $A = [1, x]$.`,
    ],
    theorem: String.raw`**Normal Equations Theorem (Least Squares)**: a vector $\hat{x} \in \mathbb{R}^n$ minimizes $\|Ax - b\|^2$ if and only if **$A^T A \hat{x} = A^T b$**. When the columns of $A$ are linearly independent, $A^T A$ is invertible and the unique solution is **$\hat{x} = (A^T A)^{-1} A^T b$**.`,
    proof: [
      {
        step: String.raw`**Step 1 (Decompose an arbitrary error)**: for any $x \in \mathbb{R}^n$, rewrite $Ax - b = (A\hat{x} - b) + A(x - \hat{x})$.`,
        formula: String.raw`\|Ax - b\|^2 = \|(A\hat{x} - b) + A(x - \hat{x})\|^2`,
        reason: String.raw`We add and subtract the candidate minimizer $A\hat{x}$.`,
      },
      {
        step: String.raw`**Step 2 (Expand the inner product)**: apply $\|u + v\|^2 = \|u\|^2 + 2u^T v + \|v\|^2$.`,
        formula: String.raw`\|Ax - b\|^2 = \|A\hat{x} - b\|^2 + 2(x - \hat{x})^T A^T(A\hat{x} - b) + \|A(x - \hat{x})\|^2`,
        reason: String.raw`The cross term isolates the exact factor $A^T(A\hat{x} - b)$.`,
      },
      {
        step: String.raw`**Step 3 (Cancel via the normal equations)**: when $A^T A\hat{x} = A^T b$, we have $A^T(A\hat{x} - b) = 0$ and the cross term vanishes.`,
        formula: String.raw`\|Ax - b\|^2 = \|A\hat{x} - b\|^2 + \|A(x - \hat{x})\|^2 \ge \|A\hat{x} - b\|^2`,
        reason: String.raw`By the Pythagorean theorem in $\mathbb{R}^m$, moving away from $\hat{x}$ adds the nonnegative term $\|A(x - \hat{x})\|^2$.`,
      },
      {
        step: String.raw`**Step 4 (Uniqueness for independent columns)**: if $A^T A v = 0$, then $v^T A^T A v = \|Av\|^2 = 0$, forcing $Av = 0$ and thus $v = 0$.`,
        formula: String.raw`\ker(A^T A) = \ker(A) = \{0\} \implies \hat{x} = (A^T A)^{-1}A^T b`,
        reason: String.raw`Therefore $A^T A$ is invertible and the least-squares solution is unique.`,
      },
    ],
    keyProperties: [
      {
        title: 'Properties of projection matrix P',
        formula: String.raw`P^2 = P,\qquad P^T = P`,
        text: String.raw`Projecting twice leaves a projected vector unchanged, and symmetry guarantees orthogonal residuals.`,
      },
      {
        title: 'Centroid on the regression line',
        formula: String.raw`\bar{y} = c_0 + c_1 \bar{x}`,
        text: String.raw`The least-squares line always passes through the mean point $(\bar{x}, \bar{y})$ of the observations.`,
      },
      {
        title: 'Closed-form slope formula',
        formula: String.raw`c_1 = \frac{\sum (x_i - \bar{x})(y_i - \bar{y})}{\sum (x_i - \bar{x})^2}`,
        text: String.raw`The optimal slope equals the sample covariance of $x$ and $y$ divided by the variance of $x$.`,
      },
      {
        title: 'Connection to QR factorization',
        formula: String.raw`A = QR \implies R\hat{x} = Q^T b`,
        text: String.raw`In numerical linear algebra, QR decomposition solves least squares with better conditioning than forming $A^T A$.`,
      },
    ],
    examples: [
      String.raw`**Fitting a line to 3 non-collinear points**: for $(0, 1)$, $(1, 2)$, $(2, 2)$, we have $A^T A = \begin{pmatrix}3 & 3 \\ 3 & 5\end{pmatrix}$ and $A^T b = \begin{pmatrix}5 \\ 6\end{pmatrix}$, giving $\hat{x} = \left(\frac{7}{6}, \frac{1}{2}\right)^T$, i.e. **$y = \frac{7}{6} + 0.5x$**.`,
      String.raw`**Checking residual orthogonality**: the fitted values are $\left(\frac{7}{6}, \frac{10}{6}, \frac{13}{6}\right)$ and the residuals are $r = \left(-\frac{1}{6}, \frac{2}{6}, -\frac{1}{6}\right)$, which sum to $0$ and have dot product $0 + \frac{2}{6} - \frac{2}{6} =$ **$0$** with $(0, 1, 2)$.`,
    ],
    exercises: [
      {
        question: String.raw`Find the best horizontal line $y = c$ in the least-squares sense for the data values $b = (2, 5, 8)^T$.`,
        solution: String.raw`Here $A = (1, 1, 1)^T$, so $A^T A = 3$ and $A^T b = 15$, yielding **$c = \frac{15}{3} = 5$**, the exact arithmetic mean.`,
      },
      {
        question: String.raw`Find the line $y = c_1 x$ through the origin minimizing squared vertical errors for $(1, 2)$ and $(2, 3)$.`,
        solution: String.raw`With $A = (1, 2)^T$, we have $A^T A = 5$ and $A^T b = 1\cdot 2 + 2\cdot 3 = 8$, giving **$c_1 = \frac{8}{5} = 1.6$**.`,
      },
    ],
  },
  interactive: {
    type: 'least-squares-lab',
    title: {
      bg: 'Лаборатория за линейна регресия и остатъчни квадрати',
      en: 'Linear Regression & Residual Squares Lab',
    },
    intro: {
      bg: String.raw`Промени височините $y_1, y_2, y_3, y_4$ на четири експериментални точки и виж как нормалните уравнения мигновено намират правата с минимална сума от квадратите на остатъците.`,
      en: String.raw`Adjust the vertical positions $y_1, y_2, y_3, y_4$ of four data points and watch the normal equations find the unique line minimizing the sum of squared residuals.`,
    },
  },
};
