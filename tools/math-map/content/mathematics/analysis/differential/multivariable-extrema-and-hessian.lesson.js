// Lesson: Local Extrema of Two-Variable Functions & the Hessian Matrix (BG + EN)
export default {
  meta: {
    id: 'multivariable-extrema-and-hessian',
    order: 6.5,
    year: 1844,
    yearLabel: { bg: '1844 г.', en: '1844' },
    figure: { bg: 'Лудвиг Ото Хесе и Херман Шварц', en: 'Ludwig Otto Hesse & Hermann Schwarz' },
    timelineNote: {
      bg: 'Ото Хесе въвежда детерминантата от вторите частни производни за класифициране на локални минимуми, максимуми и седлови точки.',
      en: 'Otto Hesse introduces the determinant of second partial derivatives to classify local minima, maxima, and saddle points.',
    },
    historyImage: {
      wikiTitle: 'Otto_Hesse',
      caption: {
        bg: 'Лудвиг Ото Хесе (1811 - 1874), въвел матрицата и детерминантата на Хесе в многомерния анализ.',
        en: 'Ludwig Otto Hesse (1811 - 1874), who introduced the Hessian matrix and determinant in multivariable calculus.',
      },
    },
    prerequisites: [
      'mathematics/analysis/differential/extrema-concavity-and-optimization',
      'mathematics/analysis/differential/multivariable-calculus-and-gradients',
      'mathematics/algebra/linear/matrices/quadratic-forms-and-sylvester',
    ],
    next: [
      'mathematics/analysis/differential/lagrange-multipliers-and-constrained-optimization',
      'mathematics/analysis/integral/double-integrals-and-fubini-theorem',
    ],
  },
  bg: {
    title: 'Локални екстремуми на функции на две променливи и матрица на Хесе',
    history: String.raw`При функция на една променлива знакът на втората производна $f''(x_0)$ веднага различава локален минимум от максимум. Но върху 3D повърхнина $z = f(x, y)$ една стационарна точка с $\nabla f = \vec{0}$ може да бъде **дъно на чаша (минимум)**, **връх на купол (максимум)** или **планински проход (седлова точка)**, където повърхнината се извива нагоре в една посока и надолу в друга! През **$1844$ г.** немският математик **Ото Хесе** обединява вторите частни производни в симетрична матрица (благодарение на теоремата на **Шварц** $f_{xy} = f_{yx}$) и превръща анализа на кривината в [[mathematics/algebra/linear/matrices/quadratic-forms-and-sylvester|критерия на Силвестър]].`,
    notation: [
      {
        symbol: String.raw`\nabla f(x_0, y_0) = \left(f_x,\, f_y\right) = (0, 0)`,
        meaning: String.raw`**Стационарна (критична) точка**: хоризонтална допирателна равнина към повърхнината $z = f(x, y)$.`,
      },
      {
        symbol: String.raw`H_f = \begin{pmatrix} f_{xx} & f_{xy} \\ f_{yx} & f_{yy} \end{pmatrix}`,
        meaning: String.raw`**Матрица на Хесе (Хесиан)**: симетричната $2\times 2$ матрица от вторите частни производни при $f_{xy} = f_{yx}$.`,
      },
      {
        symbol: String.raw`\Delta = \det(H_f) = f_{xx} f_{yy} - f_{xy}^2`,
        meaning: String.raw`**Детерминанта на Хесе**: определя дали кривината има еднакъв знак във всички посоки ($\Delta > 0$) или противоположни знаци ($\Delta < 0$).`,
      },
      {
        symbol: String.raw`d^2 f = A\,h^2 + 2B\,hk + C\,k^2`,
        meaning: String.raw`**Втори диференциал** с $A = f_{xx}$, $B = f_{xy}$, $C = f_{yy}$ и отмествания $h = \Delta x$, $k = \Delta y$.`,
      },
    ],
    axiomsAndDefinitions: String.raw`Нека $f(x, y)$ има непрекъснати втори частни производни в околност на точката $P_0(x_0, y_0)$ (клас $C^2$). По теоремата на **Шварц** смесените производни са равни: $f_{xy}(P_0) = f_{yx}(P_0)$.`,
    axiomsList: [
      String.raw`**Необходимо условие (Ферма в 2D)**: ако $P_0$ е локален екстремум на диференцируемата функция $f$, то $f_x(P_0) = 0$ и $f_y(P_0) = 0$.`,
      String.raw`**Локален минимум**: $\Delta = AC - B^2 > 0$ и $A = f_{xx}(P_0) > 0$ (квадратичната форма $d^2 f$ е положително определена).`,
      String.raw`**Локален максимум**: $\Delta = AC - B^2 > 0$ и $A = f_{xx}(P_0) < 0$ (квадратичната форма $d^2 f$ е отрицателно определена).`,
      String.raw`**Седлова точка**: $\Delta = AC - B^2 < 0$ (формата $d^2 f$ мени знака си, затова $P_0$ не е екстремум). При $\Delta = 0$ тестът е неопределен.`,
    ],
    theorem: String.raw`**Достатъчно условие на Хесе**: Нека $P_0(x_0, y_0)$ е стационарна точка на $f \in C^2$ с $A = f_{xx}(P_0)$, $B = f_{xy}(P_0)$, $C = f_{yy}(P_0)$ и $\Delta = AC - B^2$. Ако $\Delta > 0$ и $A > 0$, $P_0$ е строг локален минимум. Ако $\Delta > 0$ и $A < 0$, $P_0$ е строг локален максимум. Ако $\Delta < 0$, $P_0$ е седлова точка.`,
    proof: [
      {
        step: String.raw`Развиваме $f(x_0 + h, y_0 + k)$ по [[mathematics/analysis/differential/taylor-series-and-approximations|формулата на Тейлър]] до втори ред около стационарната точка $P_0$.`,
        formula: String.raw`f(x_0 + h, y_0 + k) - f(x_0, y_0) = \frac{1}{2}\left(A h^2 + 2B hk + C k^2\right) + o(h^2 + k^2)`,
        reason: String.raw`Първият диференциал $f_x h + f_y k$ изчезва, защото $P_0$ е стационарна точка ($\nabla f(P_0) = \vec{0}$).`,
      },
      {
        step: String.raw`При $A \ne 0$ допълваме квадратичната форма $Q(h, k) = A h^2 + 2B hk + C k^2$ до точен квадрат по метода на Лагранж.`,
        formula: String.raw`Q(h, k) = \frac{1}{A}\left[(A h + B k)^2 + (AC - B^2) k^2\right] = \frac{1}{A}\left[(A h + B k)^2 + \Delta k^2\right]`,
        reason: String.raw`Това тъждество отделя знака на водещия коефициент $A$ и знака на детерминантата $\Delta = AC - B^2$.`,
      },
      {
        step: String.raw`Ако $\Delta > 0$, сумата от двата квадрата $(Ah + Bk)^2 + \Delta k^2$ е строго положителна за всяко $(h, k) \ne (0, 0)$, затова знакът на $Q(h, k)$ съвпада изцяло със знака на $A$.`,
        formula: String.raw`\Delta > 0,\ A > 0 \implies Q > 0 \ (\text{мин}),\qquad \Delta > 0,\ A < 0 \implies Q < 0 \ (\text{макс})`,
        reason: String.raw`За достатъчно малки $(h, k)$ квадратичният член доминира над остатъка $o(h^2 + k^2)$ и фиксира знака на нарастването.`,
      },
      {
        step: String.raw`Ако $\Delta < 0$, избираме две посоки: $(h, k) = (1, 0)$ дава знак $A$, а $(h, k) = (-B, A)$ дава $Q = A\Delta$ с обратен знак на $A$. Следователно повърхнината се изкачва по едната посока и слиза по другата.`,
        formula: String.raw`Q(1, 0) = A,\qquad Q(-B, A) = A(AC - B^2) = A\Delta \quad (\text{обратен знак})`,
        reason: String.raw`Във всяка околност на $P_0$ има стойности по-големи и по-малки от $f(P_0)$, тоест $P_0$ е седлова точка.`,
      },
    ],
    keyProperties: [
      {
        title: 'Връзка със собствените стойности на Хесиана',
        text: String.raw`Тъй като $\Delta = \lambda_1 \lambda_2$ и $\operatorname{tr}(H_f) = A + C = \lambda_1 + \lambda_2$, при $\Delta > 0$ двете главни кривини имат един и същ знак, а при $\Delta < 0$ са противоположни.`,
        formula: String.raw`\lambda_1 \lambda_2 = \Delta,\qquad \lambda_1 + \lambda_2 = f_{xx} + f_{yy}`,
      },
      {
        title: 'Изроден случай Δ = 0',
        text: String.raw`Функциите $f_1(x, y) = x^4 + y^4$ (минимум) и $f_2(x, y) = x^3 + y^3$ (без екстремум) имат нулев Хесиан в $(0, 0)$, затова при $\Delta = 0$ е нужно директно изследване.`,
        formula: String.raw`H_{f_1}(0,0) = H_{f_2}(0,0) = \begin{pmatrix} 0 & 0 \\ 0 & 0 \end{pmatrix}`,
      },
      {
        title: 'Необходимост от теоремата на Шварц',
        text: String.raw`Симетрията $f_{xy} = f_{yx}$ намалява броя на независимите втори производни от $4$ на $3$ и гарантира, че собствените стойности на $H_f$ са реални.`,
        formula: String.raw`\frac{\partial^2 f}{\partial x \partial y} = \frac{\partial^2 f}{\partial y \partial x}`,
      },
    ],
    examples: [
      String.raw`**Класическа изпитна задача (ФМИ ДИС 2)**: За $f(x, y) = x^3 + y^3 - 6xy + 1$ решаваме системата $f_x = 3x^2 - 6y = 0$ и $f_y = 3y^2 - 6x = 0$, откъдето $y = \frac{x^2}{2}$ и $x(x^3 - 8) = 0$. Стационарните точки са $P_1(0, 0)$ и $P_2(2, 2)$. С $f_{xx} = 6x$, $f_{xy} = -6$, $f_{yy} = 6y$: в $P_1(0, 0)$ имаме $\Delta = 0\cdot 0 - (-6)^2 = -36 < 0$ (**седлова точка**), а в $P_2(2, 2)$ имаме $A = 12 > 0$ и $\Delta = 12\cdot 12 - 36 = 108 > 0$ (**строг локален минимум $f(2, 2) = -7$**).`,
      String.raw`**Квадратична повърхнина**: За $g(x, y) = x^2 - 2xy + 3y^2 - 4y$ намираме $g_x = 2x - 2y = 0 \implies x = y$ и $g_y = -2x + 6y - 4 = 0 \implies 4y = 4 \implies P_0(1, 1)$. Хесианът е постоянен: $A = 2$, $B = -2$, $C = 6$, $\Delta = 12 - 4 = 8 > 0$. Тъй като $A > 0$, $P_0(1, 1)$ е **локален (и глобален) минимум $g(1, 1) = -2$**.`,
    ],
    exercises: [
      {
        question: String.raw`Намерете и класифицирайте стационарната точка на функцията $f(x, y) = -x^2 - 2y^2 + 4x + 8y - 5$.`,
        solution: String.raw`Решаваме $f_x = -2x + 4 = 0 \implies x = 2$ и $f_y = -4y + 8 = 0 \implies y = 2$, тоест $P_0(2, 2)$. Вторите производни са $A = -2$, $B = 0$, $C = -4$, откъдето $\Delta = (-2)(-4) - 0 = 8 > 0$. Понеже $\Delta > 0$ и $A = -2 < 0$, точката $(2, 2)$ е **строг локален максимум** със стойност **$f(2, 2) = 7$**.`,
      },
      {
        question: String.raw`Изследвайте за локални екстремуми функцията $f(x, y) = x^2 - y^2 + 2x + 4y$.`,
        solution: String.raw`От $f_x = 2x + 2 = 0$ и $f_y = -2y + 4 = 0$ получаваме единствената стационарна точка $P_0(-1, 2)$. Хесианът е с $A = 2$, $B = 0$, $C = -2$, така че $\Delta = 2(-2) - 0 = -4 < 0$. Следователно $P_0(-1, 2)$ е **седлова точка** и функцията няма локални екстремуми.`,
      },
    ],
  },
  en: {
    title: 'Local Extrema of Two-Variable Functions & the Hessian',
    history: String.raw`For a single-variable function, the sign of $f''(x_0)$ distinguishes a minimum from a maximum right away. On a 3D surface $z = f(x, y)$, however, a stationary point with $\nabla f = \vec{0}$ can be a **bowl bottom (minimum)**, a **dome peak (maximum)**, or a **mountain pass (saddle point)** curving up along one direction and down along another! In **$1844$**, **Otto Hesse** assembled the second partial derivatives into a symmetric matrix (via **Schwarz’s theorem** $f_{xy} = f_{yx}$), connecting surface curvature directly to [[mathematics/algebra/linear/matrices/quadratic-forms-and-sylvester|Sylvester’s criterion]].`,
    notation: [
      {
        symbol: String.raw`\nabla f(x_0, y_0) = \left(f_x,\, f_y\right) = (0, 0)`,
        meaning: String.raw`**Stationary (critical) point**: a horizontal tangent plane on the surface $z = f(x, y)$.`,
      },
      {
        symbol: String.raw`H_f = \begin{pmatrix} f_{xx} & f_{xy} \\ f_{yx} & f_{yy} \end{pmatrix}`,
        meaning: String.raw`**Hessian matrix**: the symmetric $2\times 2$ matrix of second partial derivatives when $f_{xy} = f_{yx}$.`,
      },
      {
        symbol: String.raw`\Delta = \det(H_f) = f_{xx} f_{yy} - f_{xy}^2`,
        meaning: String.raw`**Hessian determinant**: tests whether curvature has one sign in all directions ($\Delta > 0$) or opposite signs ($\Delta < 0$).`,
      },
      {
        symbol: String.raw`d^2 f = A\,h^2 + 2B\,hk + C\,k^2`,
        meaning: String.raw`**Second differential** with $A = f_{xx}$, $B = f_{xy}$, $C = f_{yy}$ and shifts $h = \Delta x$, $k = \Delta y$.`,
      },
    ],
    axiomsAndDefinitions: String.raw`Let $f(x, y)$ have continuous second partial derivatives near $P_0(x_0, y_0)$ (class $C^2$). By **Schwarz’s theorem**, mixed partials coincide: $f_{xy}(P_0) = f_{yx}(P_0)$.`,
    axiomsList: [
      String.raw`**Necessary condition (2D Fermat)**: at any local extremum $P_0$ of differentiable $f$, both $f_x(P_0) = 0$ and $f_y(P_0) = 0$.`,
      String.raw`**Local minimum**: $\Delta = AC - B^2 > 0$ and $A = f_{xx}(P_0) > 0$ (positive definite $d^2 f$).`,
      String.raw`**Local maximum**: $\Delta = AC - B^2 > 0$ and $A = f_{xx}(P_0) < 0$ (negative definite $d^2 f$).`,
      String.raw`**Saddle point**: $\Delta = AC - B^2 < 0$ ($d^2 f$ changes sign, so no extremum). When $\Delta = 0$, the test is inconclusive.`,
    ],
    theorem: String.raw`**Second-Derivative (Hessian) Test**: Let $P_0(x_0, y_0)$ be a stationary point of $f \in C^2$ with $A = f_{xx}(P_0)$, $B = f_{xy}(P_0)$, $C = f_{yy}(P_0)$, and $\Delta = AC - B^2$. If $\Delta > 0$ and $A > 0$, $P_0$ is a strict local minimum. If $\Delta > 0$ and $A < 0$, $P_0$ is a strict local maximum. If $\Delta < 0$, $P_0$ is a saddle point.`,
    proof: [
      {
        step: String.raw`Expand $f(x_0 + h, y_0 + k)$ by [[mathematics/analysis/differential/taylor-series-and-approximations|Taylor’s formula]] to second order around the stationary point $P_0$.`,
        formula: String.raw`f(x_0 + h, y_0 + k) - f(x_0, y_0) = \frac{1}{2}\left(A h^2 + 2B hk + C k^2\right) + o(h^2 + k^2)`,
        reason: String.raw`The linear term $f_x h + f_y k$ vanishes because $P_0$ is stationary ($\nabla f(P_0) = \vec{0}$).`,
      },
      {
        step: String.raw`When $A \ne 0$, complete the square on the quadratic form $Q(h, k) = A h^2 + 2B hk + C k^2$.`,
        formula: String.raw`Q(h, k) = \frac{1}{A}\left[(A h + B k)^2 + (AC - B^2) k^2\right] = \frac{1}{A}\left[(A h + B k)^2 + \Delta k^2\right]`,
        reason: String.raw`This algebraic identity isolates the sign of $A$ and the sign of the Hessian determinant $\Delta = AC - B^2$.`,
      },
      {
        step: String.raw`If $\Delta > 0$, then $(Ah + Bk)^2 + \Delta k^2 > 0$ for every $(h, k) \ne (0, 0)$, so the sign of $Q(h, k)$ strictly matches the sign of $A$.`,
        formula: String.raw`\Delta > 0,\ A > 0 \implies Q > 0 \ (\text{min}),\qquad \Delta > 0,\ A < 0 \implies Q < 0 \ (\text{max})`,
        reason: String.raw`For sufficiently small $(h, k)$, the quadratic term dominates the remainder $o(h^2 + k^2)$ and locks the sign of $f - f(P_0)$.`,
      },
      {
        step: String.raw`If $\Delta < 0$, testing $(h, k) = (1, 0)$ yields $Q = A$ whereas $(h, k) = (-B, A)$ yields $Q = A\Delta$ with the opposite sign. The surface rises in one direction and drops in the other.`,
        formula: String.raw`Q(1, 0) = A,\qquad Q(-B, A) = A(AC - B^2) = A\Delta \quad (\text{opposite sign})`,
        reason: String.raw`Every neighborhood of $P_0$ contains values both above and below $f(P_0)$, classifying $P_0$ as a saddle point.`,
      },
    ],
    keyProperties: [
      {
        title: 'Eigenvalue view of the Hessian',
        text: String.raw`Since $\Delta = \lambda_1 \lambda_2$ and $\operatorname{tr}(H_f) = A + C = \lambda_1 + \lambda_2$, $\Delta > 0$ means both principal curvatures share a sign while $\Delta < 0$ means opposite signs.`,
        formula: String.raw`\lambda_1 \lambda_2 = \Delta,\qquad \lambda_1 + \lambda_2 = f_{xx} + f_{yy}`,
      },
      {
        title: 'Degenerate case Δ = 0',
        text: String.raw`Both $f_1(x, y) = x^4 + y^4$ (minimum) and $f_2(x, y) = x^3 + y^3$ (no extremum) have a zero Hessian at $(0, 0)$, requiring higher-order inspection.`,
        formula: String.raw`H_{f_1}(0,0) = H_{f_2}(0,0) = \begin{pmatrix} 0 & 0 \\ 0 & 0 \end{pmatrix}`,
      },
      {
        title: 'Role of Schwarz’s symmetry',
        text: String.raw`Equality $f_{xy} = f_{yx}$ reduces four second partials to three independent entries and guarantees real eigenvalues for $H_f$.`,
        formula: String.raw`\frac{\partial^2 f}{\partial x \partial y} = \frac{\partial^2 f}{\partial y \partial x}`,
      },
    ],
    examples: [
      String.raw`**Classic university exam problem**: For $f(x, y) = x^3 + y^3 - 6xy + 1$, solving $f_x = 3x^2 - 6y = 0$ and $f_y = 3y^2 - 6x = 0$ yields $P_1(0, 0)$ and $P_2(2, 2)$. With $f_{xx} = 6x$, $f_{xy} = -6$, $f_{yy} = 6y$: at $P_1(0, 0)$, $\Delta = 0 - 36 = -36 < 0$ (**saddle point**). At $P_2(2, 2)$, $A = 12 > 0$ and $\Delta = 144 - 36 = 108 > 0$ (**strict local minimum $f(2, 2) = -7$**).`,
      String.raw`**Quadratic surface**: For $g(x, y) = x^2 - 2xy + 3y^2 - 4y$, $g_x = 2x - 2y = 0$ and $g_y = -2x + 6y - 4 = 0$ give $P_0(1, 1)$. Its constant Hessian has $A = 2$, $B = -2$, $C = 6$, and $\Delta = 12 - 4 = 8 > 0$, making $P_0(1, 1)$ a **local (and global) minimum $g(1, 1) = -2$**.`,
    ],
    exercises: [
      {
        question: String.raw`Find and classify the stationary point of $f(x, y) = -x^2 - 2y^2 + 4x + 8y - 5$.`,
        solution: String.raw`Setting $f_x = -2x + 4 = 0$ and $f_y = -4y + 8 = 0$ gives $P_0(2, 2)$. Second partials are $A = -2$, $B = 0$, $C = -4$, so $\Delta = (-2)(-4) = 8 > 0$. Since $\Delta > 0$ and $A < 0$, $(2, 2)$ is a **strict local maximum** with value **$f(2, 2) = 7$**.`,
      },
      {
        question: String.raw`Classify all stationary points of $f(x, y) = x^2 - y^2 + 2x + 4y$.`,
        solution: String.raw`From $f_x = 2x + 2 = 0$ and $f_y = -2y + 4 = 0$, the unique critical point is $P_0(-1, 2)$. Here $A = 2$, $B = 0$, $C = -2$, giving $\Delta = -4 < 0$, so $P_0(-1, 2)$ is a **saddle point** and $f$ has no local extrema.`,
      },
    ],
  },
  interactive: {
    type: 'hessian-extrema-lab',
    title: {
      bg: 'Интерактивна лаборатория: Хесиан и контурна карта на z = A/2 x² + Bxy + C/2 y²',
      en: 'Interactive Lab: Hessian & Contour Map of z = A/2 x² + Bxy + C/2 y²',
    },
    intro: {
      bg: 'Променяйте вторите частни производни A = f_xx, B = f_xy и C = f_yy и наблюдавайте как линиите на ниво преминават от елиптична чаша (минимум/максимум) в хиперболично седло.',
      en: 'Adjust the second partials A = f_xx, B = f_xy, and C = f_yy to watch the contour lines morph between an elliptic bowl (min/max) and a hyperbolic saddle.',
    },
  },
};
