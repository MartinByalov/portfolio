// Lesson: Quadratic Forms, Symmetric Matrices, and Sylvester's Criterion (BG + EN, clear human explanations, bold key terms, complete step-by-step proofs)
export default {
  meta: {
    id: 'quadratic-forms-and-sylvester',
    order: 3,
    year: 1852,
    yearLabel: { bg: '1852 г.', en: '1852' },
    figure: { bg: 'Джеймс Джоузеф Силвестър', en: 'James Joseph Sylvester' },
    timelineNote: {
      bg: 'Джеймс Силвестър доказва закона за инерция на квадратичните форми и критерия с главни ъглови минори за положителна дефинитност.',
      en: 'James Joseph Sylvester proves the Law of Inertia for quadratic forms and the leading principal minors criterion for positive definiteness.',
    },
    historyImage: {
      wikiTitle: 'James_Joseph_Sylvester',
      caption: {
        bg: 'Джеймс Джоузеф Силвестър (1814 - 1897), въвел термина „матрица“ и критерия за дефинитност на квадратични форми',
        en: 'James Joseph Sylvester (1814 - 1897), who coined the word matrix and established Sylvester’s criterion for quadratic forms',
      },
    },
    prerequisites: [
      'mathematics/algebra/linear/matrices/determinants-and-inverses',
      'mathematics/algebra/linear/matrices/eigenvalues-and-eigenvectors',
      'mathematics/algebra/linear/matrices/orthogonality-and-gram-schmidt',
    ],
    next: ['mathematics/analysis/differential/extrema-concavity-and-optimization'],
  },
  bg: {
    title: 'Квадратични форми, симетрични матрици и критерий на Силвестър',
    history: String.raw`Изрази от втора степен като $ax^2 + 2bxy + cy^2$ се появяват навсякъде: при завъртени **елипси и хиперболи**, в кинетичната енергия във физиката и при проверката дали една точка на повърхнина е дъно (минимум), връх или седло. През **1852 г.** английският математик Джеймс Джоузеф Силвестър, същият учен, който две години по-рано въвежда думата „матрица“, доказва две забележителни неща: колкото и да завъртаме координатите, броят на положителните и отрицателните квадрати остава един и същ, а дали формата е винаги положителна може да се провери мигновено по знаците на две малки [[mathematics/algebra/linear/matrices/determinants-and-inverses|детерминанти]].`,
    notation: [
      {
        symbol: String.raw`q(x, y)`,
        meaning: String.raw`**Квадратична форма** на две променливи: многочлен, в който всяко събираемо е точно от **втора степен** ($x^2$, $xy$ или $y^2$), например $ax^2 + 2bxy + cy^2$.`,
      },
      {
        symbol: String.raw`A = A^T`,
        meaning: String.raw`**Симетрична матрица**: числата ѝ са огледални спрямо главния диагонал ($A = \begin{pmatrix} a & b \\ b & c \end{pmatrix}$). Смесеният член **$2bxy$** се разделя по равно на двете места с $b$.`,
      },
      {
        symbol: String.raw`\vec{x}^T A \vec{x}`,
        meaning: String.raw`Съкратеният **матричен запис** на квадратичната форма $q(\vec{x})$ чрез нейната симетрична матрица $A$.`,
      },
      {
        symbol: String.raw`\Delta_1`,
        meaning: String.raw`**Първият главен ъглов минор** на матрицата $A$: горният ляв елемент **$\Delta_1 = a$** ($1 \times 1$ блокът).`,
      },
      {
        symbol: String.raw`\Delta_2`,
        meaning: String.raw`**Вторият главен ъглов минор** на $A$: цялата **$2 \times 2$ детерминанта** **$\Delta_2 = ac - b^2$**.`,
      },
      {
        symbol: String.raw`\lambda_k`,
        meaning: String.raw`[[mathematics/algebra/linear/matrices/eigenvalues-and-eigenvectors|Собствените стойности]] ($\lambda_1, \lambda_2$) на симетричната матрица $A$, показват наклоните и кривината по главните перпендикулярни оси, след като завъртим фигурата.`,
      },
      {
        symbol: String.raw`n_+`,
        meaning: String.raw`**Положителен индекс на инерция**: броят на положителните квадрати ($+$), след като премахнем смесения член $2bxy$.`,
      },
      {
        symbol: String.raw`n_-`,
        meaning: String.raw`**Отрицателен индекс на инерция**: броят на отрицателните квадрати ($-$), след като премахнем смесения член $2bxy$.`,
      },
    ],
    axiomsAndDefinitions: String.raw`Всяка квадратична форма на две променливи се задава еднозначно чрез своята симетрична матрица $A = \begin{pmatrix} a & b \\ b & c \end{pmatrix}$ и се оценява според това какъв знак приема за ненулеви двойки $(x, y) \neq (0, 0)$:`,
    axiomsList: [
      String.raw`**Положително дефинитна форма**: **$q(x, y) > 0$** за всяко $(x, y) \neq (0, 0)$ (графиката в **3D** прилича на купа с дъно в $(0, 0)$, а разрезите на ниво са **елипси**).`,
      String.raw`**Отрицателно дефинитна форма**: **$q(x, y) < 0$** за всяко $(x, y) \neq (0, 0)$ (графиката е обърнат надолу купол с връх в $(0, 0)$).`,
      String.raw`**Неопределена форма**: приема както положителни, така и отрицателни стойности (графиката описва **седлова повърхнина**, а разрезите са хиперболи).`,
      String.raw`**[[mathematics/algebra/elementary/polynomials-and-identities|Отделяне на точен квадрат]] (метод на Лагранж)**: за да разберем знака на $ax^2 + 2bxy + cy^2$, изчистваме смесеното произведение $2bxy$, като съберем членовете с $x$ в един точен квадрат.`,
    ],
    theorem: String.raw`**Критерий на Силвестър** (за **$2 \times 2$**): квадратичната форма $q(x, y) = ax^2 + 2bxy + cy^2$ със симетрична матрица $A = \begin{pmatrix} a & b \\ b & c \end{pmatrix}$ е **положително дефинитна** ($q(x, y) > 0$ за всяко $(x, y) \neq (0, 0)$) тогава и само тогава, когато **$\Delta_1 = a > 0$** и **$\Delta_2 = ac - b^2 > 0$**.`,
    proof: [
      {
        step: String.raw`Първо доказваме, че ако $a > 0$ и $ac - b^2 > 0$, то $q(x, y) > 0$ навсякъде извън $(0, 0)$. Изнасяме $a$ пред първите два члена и отделяме точен квадрат по $x$.`,
        formula: String.raw`q(x, y) = a\left(x^2 + 2\frac{b}{a}xy\right) + cy^2 = a\left(x + \frac{b}{a}y\right)^2 - a \cdot \frac{b^2}{a^2}y^2 + cy^2`,
        reason: String.raw`Добавяме и изваждаме $\left(\frac{b}{a}y\right)^2$ вътре в скобите, а после го умножаваме по $a$, за да го изнесем отвън.`,
      },
      {
        step: String.raw`Обединяваме двата останали члена пред $y^2$ под общ знаменател $a$.`,
        formula: String.raw`q(x, y) = a\left(x + \frac{b}{a}y\right)^2 + \frac{ac - b^2}{a}\,y^2`,
        reason: String.raw`Получаваме сума от два квадрата, чиито коефициенти са точно $a$ и $\frac{\Delta_2}{a}$.`,
      },
      {
        step: String.raw`Тъй като $a > 0$ и $\Delta_2 = ac - b^2 > 0$, и двете числа $a$ и $\frac{\Delta_2}{a}$ са **строго положителни**, а квадратите никога не са отрицателни.`,
        formula: String.raw`q(x, y) \ge 0, \qquad q(x, y) = 0 \iff y = 0 \text{ и } x + \frac{b}{a}y = 0 \iff (x, y) = (0, 0)`,
        reason: String.raw`Сбор от две неотрицателни събираеми с положителни коефициенти може да стане нула единствено ако и двете са нула, което дава $y = 0$, а после и $x = 0$. Тоест за всяко $(x, y) \neq (0, 0)$ важи **$q(x, y) > 0$**.`,
      },
      {
        step: String.raw`Сега доказваме обратната посока: ако вече знаем, че $q(x, y) > 0$ за всяка ненулева точка, заместваме две удобни конкретни точки, за да проверим $\Delta_1$ и $\Delta_2$.`,
        formula: String.raw`q(1, 0) = a \cdot 1^2 = a > 0, \qquad q(-b, a) = a\left(-b + \frac{b}{a}a\right)^2 + \frac{ac - b^2}{a}a^2 = a(ac - b^2) > 0`,
        reason: String.raw`Първата точка $(1, 0)$ дава веднага $\Delta_1 = a > 0$. Втората точка $(-b, a)$ също е ненулева (понеже $a > 0$), а тя нулира първия квадрат и оставя $a(ac - b^2) > 0$. Разделяме на $a > 0$ и получаваме $\Delta_2 = ac - b^2 > 0$.`,
      },
    ],
    keyProperties: [
      {
        title: 'Отрицателна дефинитност (знаците се редуват)',
        formula: String.raw`\Delta_1 = a < 0,\quad \Delta_2 = ac - b^2 > 0`,
        text: String.raw`За **отрицателно дефинитна** форма първият минор $\Delta_1$ е отрицателен, а вторият $\Delta_2$ е положителен (при по-големи матрици знаците се редуват $-, +, -, +$).`,
      },
      {
        title: 'Неопределена форма (седлова повърхнина)',
        formula: String.raw`\Delta_2 = ac - b^2 < 0`,
        text: String.raw`Когато $\Delta_2 < 0$, двете собствени стойности имат **противоположни знаци**, кривата на ниво $q(x, y) = \text{const}$ е хипербола, а повърхнината образува седло.`,
      },
      {
        title: 'Закон за инерция на Силвестър',
        formula: String.raw`n_+ \text{ и } n_- \text{ не зависят от избора на оси}`,
        text: String.raw`Независимо как завъртим или разтеглим координатната система, броят на положителните квадрати ($n_+$) и на отрицателните квадрати ($n_-$) в каноничния вид остава **абсолютно непроменен**.`,
      },
      {
        title: 'Проверка за минимум при функции от две променливи',
        formula: String.raw`q_{\text{втора производна}} > 0 \implies \text{локален минимум}`,
        text: String.raw`В математическия анализ критерият на Силвестър върху матрицата от вторите производни (матрицата на Хесе) показва веднага дали стационарната точка е [[mathematics/analysis/differential/extrema-concavity-and-optimization|минимум, максимум]] или седло.`,
      },
    ],
    examples: [
      String.raw`Изследваме $q(x, y) = 2x^2 + 2xy + 2y^2$. Смесеният коефициент пред $xy$ е **$2$**, тоест **$b = \frac{2}{2} = 1$**, и матрицата е $A = \begin{pmatrix} 2 & 1 \\ 1 & 2 \end{pmatrix}$. Главните минори са **$\Delta_1 = 2 > 0$** и **$\Delta_2 = 2 \cdot 2 - 1^2 = 3 > 0$**. И двата са положителни, затова формата е **положително дефинитна**, а кривите $q(x, y) = 1$ са елипси.`,
      String.raw`За $q(x, y) = x^2 + 4xy + y^2$ имаме **$b = \frac{4}{2} = 2$** и матрица $A = \begin{pmatrix} 1 & 2 \\ 2 & 1 \end{pmatrix}$. Тук **$\Delta_1 = 1 > 0$**, но **$\Delta_2 = 1 \cdot 1 - 2^2 = -3 < 0$**. Тоест формата е **неопределена** и описва седло.`,
    ],
    exercises: [
      {
        question: String.raw`Определи вида на $q(x, y) = 3x^2 - 4xy + 2y^2$ по критерия на Силвестър и я запиши като сума от два квадрата.`,
        solution: String.raw`Смесеният коефициент е $-4 = 2 \cdot (-2)$, тоест **$b = -2$** и матрицата е $A = \begin{pmatrix} 3 & -2 \\ -2 & 2 \end{pmatrix}$. Пресмятаме минорите: **$\Delta_1 = 3 > 0$** и **$\Delta_2 = 3 \cdot 2 - (-2)^2 = 6 - 4 = 2 > 0$**. Следователно формата е **положително дефинитна**. Отделяме точен квадрат: **$q(x, y) = 3\left(x - \frac{2}{3}y\right)^2 + \frac{2}{3}y^2$**.`,
      },
      {
        question: String.raw`За кои стойности на $k$ формата $q(x, y) = 2x^2 + 2kxy + 8y^2$ е положително дефинитна?`,
        solution: String.raw`Матрицата е $A = \begin{pmatrix} 2 & k \\ k & 8 \end{pmatrix}$. Първото условие **$\Delta_1 = 2 > 0$** вече е изпълнено. Второто условие е $\Delta_2 = 2 \cdot 8 - k^2 = 16 - k^2 > 0$, тоест $k^2 < 16$, което дава **$-4 < k < 4$**.`,
      },
    ],
  },
  en: {
    title: 'Quadratic Forms, Symmetric Matrices, and Sylvester’s Criterion',
    history: String.raw`Degree-2 expressions such as $ax^2 + 2bxy + cy^2$ appear everywhere: describing rotated **ellipses and hyperbolas**, kinetic energy in physics, and testing whether a critical point of a surface is a bowl bottom (minimum), peak, or saddle. In **1852**, British mathematician James Joseph Sylvester, who had coined the word "matrix" two years earlier, proved two key facts: no matter how you change coordinates, the counts of positive and negative squares remain unchanged, and positive definiteness can be checked directly from the signs of two small [[mathematics/algebra/linear/matrices/determinants-and-inverses|determinants]].`,
    notation: [
      {
        symbol: String.raw`q(x, y)`,
        meaning: String.raw`A **quadratic form** in two variables: a polynomial where every term has total **degree two** ($x^2$, $xy$, or $y^2$), written $ax^2 + 2bxy + cy^2$.`,
      },
      {
        symbol: String.raw`A = A^T`,
        meaning: String.raw`A **symmetric matrix** mirrored across its main diagonal ($A = \begin{pmatrix} a & b \\ b & c \end{pmatrix}$). The cross coefficient **$2b$** splits equally as $b$ in both off-diagonal spots.`,
      },
      {
        symbol: String.raw`\vec{x}^T A \vec{x}`,
        meaning: String.raw`Compact **matrix notation** representing the quadratic form $q(\vec{x})$ via its symmetric matrix $A$.`,
      },
      {
        symbol: String.raw`\Delta_1`,
        meaning: String.raw`The **first leading principal minor** of $A$: the top-left **$1 \times 1$** entry **$\Delta_1 = a$**.`,
      },
      {
        symbol: String.raw`\Delta_2`,
        meaning: String.raw`The **second leading principal minor** of $A$: the full **$2 \times 2$ determinant** **$\Delta_2 = ac - b^2$**.`,
      },
      {
        symbol: String.raw`\lambda_k`,
        meaning: String.raw`[[mathematics/algebra/linear/matrices/eigenvalues-and-eigenvectors|Eigenvalues]] ($\lambda_1, \lambda_2$) of symmetric matrix $A$, they measure the curvature along perpendicular principal axes after rotating the coordinates.`,
      },
      {
        symbol: String.raw`n_+`,
        meaning: String.raw`**Positive inertia index**: the count of positive squares ($+$) once cross terms $xy$ are eliminated.`,
      },
      {
        symbol: String.raw`n_-`,
        meaning: String.raw`**Negative inertia index**: the count of negative squares ($-$) once cross terms $xy$ are eliminated.`,
      },
    ],
    axiomsAndDefinitions: String.raw`Every two-variable quadratic form corresponds uniquely to a symmetric matrix $A = \begin{pmatrix} a & b \\ b & c \end{pmatrix}$ and is classified by the signs it takes at nonzero points $(x, y) \neq (0, 0)$:`,
    axiomsList: [
      String.raw`**Positive definite**: **$q(x, y) > 0$** for every $(x, y) \neq (0, 0)$ (the **3D** surface opens upward like a bowl and level curves are **ellipses**).`,
      String.raw`**Negative definite**: **$q(x, y) < 0$** for every $(x, y) \neq (0, 0)$ (an inverted dome peaking at $(0, 0)$).`,
      String.raw`**Indefinite**: takes both positive and negative values (shapes like a **saddle surface** with hyperbolic level curves).`,
      String.raw`**[[mathematics/algebra/elementary/polynomials-and-identities|Completing the square]] (Lagrange’s method)**: to reveal the sign of $ax^2 + 2bxy + cy^2$, absorb the cross term $2bxy$ into a single squared expression in $x$.`,
    ],
    theorem: String.raw`**Sylvester’s Criterion** (**$2 \times 2$**): the quadratic form $q(x, y) = ax^2 + 2bxy + cy^2$ with symmetric matrix $A = \begin{pmatrix} a & b \\ b & c \end{pmatrix}$ is **positive definite** ($q(x, y) > 0$ for all $(x, y) \neq (0, 0)$) if and only if **$\Delta_1 = a > 0$** and **$\Delta_2 = ac - b^2 > 0$**.`,
    proof: [
      {
        step: String.raw`First assume $a > 0$ and $ac - b^2 > 0$. Factor $a$ out of the $x$-terms and complete the square in $x$.`,
        formula: String.raw`q(x, y) = a\left(x^2 + 2\frac{b}{a}xy\right) + cy^2 = a\left(x + \frac{b}{a}y\right)^2 - a \cdot \frac{b^2}{a^2}y^2 + cy^2`,
        reason: String.raw`We add and subtract $\left(\frac{b}{a}y\right)^2$ inside the parentheses, then multiply the subtracted term by $a$ to move it outside.`,
      },
      {
        step: String.raw`Combine the remaining two $y^2$ terms over the common denominator $a$.`,
        formula: String.raw`q(x, y) = a\left(x + \frac{b}{a}y\right)^2 + \frac{ac - b^2}{a}\,y^2`,
        reason: String.raw`This writes $q$ as a sum of two squares weighted by $a$ and $\frac{\Delta_2}{a}$.`,
      },
      {
        step: String.raw`Since $a > 0$ and $\Delta_2 = ac - b^2 > 0$, both weights $a$ and $\frac{\Delta_2}{a}$ are **strictly positive**, while squares are never negative.`,
        formula: String.raw`q(x, y) \ge 0, \qquad q(x, y) = 0 \iff y = 0 \text{ and } x + \frac{b}{a}y = 0 \iff (x, y) = (0, 0)`,
        reason: String.raw`A sum of two positively weighted squares vanishes only when both squares vanish, forcing $y = 0$ and hence $x = 0$. So **$q(x, y) > 0$** for all $(x, y) \neq (0, 0)$.`,
      },
      {
        step: String.raw`Conversely, suppose $q(x, y) > 0$ at every nonzero point. Evaluate $q$ at two strategic nonzero vectors to test $\Delta_1$ and $\Delta_2$.`,
        formula: String.raw`q(1, 0) = a \cdot 1^2 = a > 0, \qquad q(-b, a) = a\left(-b + \frac{b}{a}a\right)^2 + \frac{ac - b^2}{a}a^2 = a(ac - b^2) > 0`,
        reason: String.raw`Testing $(1, 0)$ proves $\Delta_1 = a > 0$. Since $a > 0$, $(-b, a)$ is nonzero too, it zeroes the first square and leaves $a(ac - b^2) > 0$. Dividing by $a > 0$ proves $\Delta_2 = ac - b^2 > 0$.`,
      },
    ],
    keyProperties: [
      {
        title: 'Negative definiteness (alternating signs)',
        formula: String.raw`\Delta_1 = a < 0,\quad \Delta_2 = ac - b^2 > 0`,
        text: String.raw`For a **negative definite** form, $\Delta_1$ is negative while $\Delta_2$ is positive (in higher dimensions, signs alternate $-, +, -, +$).`,
      },
      {
        title: 'Indefinite form (saddle surface)',
        formula: String.raw`\Delta_2 = ac - b^2 < 0`,
        text: String.raw`When $\Delta_2 < 0$, the eigenvalues carry **opposite signs**, level curves $q(x, y) = \text{const}$ are hyperbolas, and the surface forms a saddle.`,
      },
      {
        title: 'Sylvester’s Law of Inertia',
        formula: String.raw`n_+ \text{ and } n_- \text{ do not depend on the choice of axes}`,
        text: String.raw`No matter how you rotate or shear the coordinate system, the numbers of positive squares ($n_+$) and negative squares ($n_-$) remain **completely invariant**.`,
      },
      {
        title: 'Second-derivative test in two variables',
        formula: String.raw`q_{\text{Hessian}} > 0 \implies \text{local minimum}`,
        text: String.raw`In multivariable calculus, applying Sylvester’s criterion to the second-derivative (Hessian) matrix distinguishes a [[mathematics/analysis/differential/extrema-concavity-and-optimization|minimum from a maximum]] or saddle point.`,
      },
    ],
    examples: [
      String.raw`Classify $q(x, y) = 2x^2 + 2xy + 2y^2$. Since the cross coefficient is **$2$**, **$b = \frac{2}{2} = 1$**, giving $A = \begin{pmatrix} 2 & 1 \\ 1 & 2 \end{pmatrix}$. Its leading minors are **$\Delta_1 = 2 > 0$** and **$\Delta_2 = 4 - 1 = 3 > 0$**, so the form is **positive definite** and $q(x, y) = 1$ traces an ellipse.`,
      String.raw`For $q(x, y) = x^2 + 4xy + y^2$, **$b = \frac{4}{2} = 2$** and $A = \begin{pmatrix} 1 & 2 \\ 2 & 1 \end{pmatrix}$. Here **$\Delta_1 = 1 > 0$** while **$\Delta_2 = 1 - 4 = -3 < 0$**, so the form is **indefinite** (a saddle).`,
    ],
    exercises: [
      {
        question: String.raw`Classify $q(x, y) = 3x^2 - 4xy + 2y^2$ by Sylvester’s criterion and write it as a sum of two squares.`,
        solution: String.raw`With $2b = -4$, we get **$b = -2$** and $A = \begin{pmatrix} 3 & -2 \\ -2 & 2 \end{pmatrix}$. Compute **$\Delta_1 = 3 > 0$** and **$\Delta_2 = 3 \cdot 2 - (-2)^2 = 2 > 0$**, so the form is **positive definite**. Completing the square gives **$q(x, y) = 3\left(x - \frac{2}{3}y\right)^2 + \frac{2}{3}y^2$**.`,
      },
      {
        question: String.raw`For which values of $k$ is $q(x, y) = 2x^2 + 2kxy + 8y^2$ positive definite?`,
        solution: String.raw`The matrix is $A = \begin{pmatrix} 2 & k \\ k & 8 \end{pmatrix}$. We already have **$\Delta_1 = 2 > 0$**, and $\Delta_2 = 2 \cdot 8 - k^2 = 16 - k^2 > 0$ means $k^2 < 16$, giving **$-4 < k < 4$**.`,
      },
    ],
  },
  interactive: {
    type: 'quadratic-form-lab',
    title: {
      bg: 'Линии на ниво и критерий на Силвестър за q(x, y) = ax² + 2bxy + cy²',
      en: 'Level curves and Sylvester’s criterion for q(x, y) = ax² + 2bxy + cy²',
    },
    intro: {
      bg: String.raw`Промени елементите $a, b, c$ на симетричната матрица $A$, за да проследиш главните минори $\Delta_1, \Delta_2$, собствените оси и прехода между елипси (дефинитна форма) и хиперболи (седло).`,
      en: String.raw`Adjust entries $a, b, c$ of the symmetric matrix $A$ to track leading minors $\Delta_1, \Delta_2$, principal axes, and the shift between ellipses (definite) and hyperbolas (saddle).`,
    },
  },
};
