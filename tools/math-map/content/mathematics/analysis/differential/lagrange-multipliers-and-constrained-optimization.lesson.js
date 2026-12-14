export default {
  meta: {
    id: 'lagrange-multipliers-and-constrained-optimization',
    order: 7,
    year: 1788,
    mathematician: { bg: 'Жозеф-Луи Лагранж', en: 'Joseph-Louis Lagrange' },
    historyImage: {
      wikiTitle: 'Joseph-Louis_Lagrange',
      caption: {
        bg: 'Жозеф-Луи Лагранж (1736 - 1813), въвел метода на множителите в „Аналитична механика“ през 1788 г.',
        en: 'Joseph-Louis Lagrange (1736 - 1813), who introduced the multiplier method in Mécanique Analytique in 1788.',
      },
    },
    prerequisites: [
      'mathematics/analysis/differential/multivariable-calculus-and-gradients',
      'mathematics/analysis/differential/extrema-concavity-and-optimization',
    ],
    next: [],
  },
  bg: {
    title: 'Множители на Лагранж и условни екстремуми',
    history: String.raw`В реалните задачи рядко търсим максимум или минимум свободно по цялата равнина: почти винаги имаме бюджет, фиксирана дължина на ограда, постоянна енергия или дадена повърхнина. През **$1788$ г.** в своя труд „Аналитична механика“ **Жозеф-Луи Лагранж** открива елегантен начин да сведе условната оптимизация до система уравнения. Вместо да изразява една променлива чрез друга, той въвежда ново число $\lambda$, наречено **множител на Лагранж**, което измерва колко силно ограничението спира целевата функция да расте. Днес методът стои в основата на микроикономиката, механиката, опорновекторните машини и вариационното смятане.`,
    notation: [
      {
        symbol: String.raw`f(x, y),\quad g(x, y) = c`,
        meaning: String.raw`**Целева функция и ограничение**: търсим екстремум на $f$ само по кривата $g(x, y) = c$.`,
      },
      {
        symbol: String.raw`\nabla f = \lambda \nabla g`,
        meaning: String.raw`**Условие на Лагранж**: в точка на условен екстремум градиентите на $f$ и $g$ са колинеарни.`,
      },
      {
        symbol: String.raw`\mathcal{L}(x, y, \lambda) = f(x, y) - \lambda(g(x, y) - c)`,
        meaning: String.raw`**Функция на Лагранж (лагранжиан)**: обединява целта и ограничението в една функция без условия.`,
      },
      {
        symbol: String.raw`\lambda = \frac{\partial f^*}{\partial c}`,
        meaning: String.raw`**Сенчеста цена**: показва с колко се променя оптималната стойност $f^*$ при единично отпускане на ограничението $c$.`,
      },
    ],
    axiomsAndDefinitions: String.raw`За да намерим екстремумите на гладка функция върху крива на ограничение, използваме геометрията на градиента:`,
    axiomsList: [
      String.raw`**Градиент и линии на ниво**: векторът **$\nabla f(x, y)$** е перпендикулярен на линията на ниво $f(x, y) = k$ и сочи посоката на най-бърз растеж.`,
      String.raw`**Регулярна точка на ограничението**: точка $(x_0, y_0)$ с $g(x_0, y_0) = c$, в която **$\nabla g(x_0, y_0) \neq \mathbf{0}$**, така че кривата има добре определена допирателна.`,
      String.raw`**Геометрична допирателност**: докато линията на ниво на $f$ пресича кривата $g = c$ под ненулев ъгъл, можем да се придвижим по $g = c$ и да увеличим или намалим $f$.`,
      String.raw`**Стационарна точка на лагранжиана**: точка $(x, y, \lambda)$, в която трите частни производни $\mathcal{L}_x = 0$, $\mathcal{L}_y = 0$ и $\mathcal{L}_\lambda = 0$ се анулират едновременно.`,
    ],
    theorem: String.raw`**Теорема за множителите на Лагранж**: ако непрекъснато диференцируемата функция $f(x, y)$ достига локален екстремум при ограничение $g(x, y) = c$ в регулярна точка $(x_0, y_0)$ с $\nabla g(x_0, y_0) \neq \mathbf{0}$, то съществува реално число $\lambda \in \mathbb{R}$, такова че **$\nabla f(x_0, y_0) = \lambda\,\nabla g(x_0, y_0)$**.`,
    proof: [
      {
        step: String.raw`**Стъпка 1 (Параметризиране на кривата на ограничение)**: тъй като $\nabla g(x_0, y_0) \neq \mathbf{0}$, около $(x_0, y_0)$ кривата $g(x, y) = c$ може да се опише с гладка крива $\mathbf{r}(t) = (x(t), y(t))$ с $\mathbf{r}(0) = (x_0, y_0)$ и ненулев допирателен вектор $\mathbf{r}'(0)$.`,
        formula: String.raw`g(x(t), y(t)) = c \quad \text{за } t \in (-\varepsilon, \varepsilon)`,
        reason: String.raw`Теоремата за неявната функция гарантира съществуването на гладка локална параметризация.`,
      },
      {
        step: String.raw`**Стъпка 2 (Ортогоналност на $\nabla g$ към допирателната)**: диференцираме тъждеството $g(\mathbf{r}(t)) = c$ в $t = 0$ чрез правилото за сложна функция.`,
        formula: String.raw`\left.\frac{d}{dt} g(\mathbf{r}(t))\right|_{t=0} = \nabla g(x_0, y_0) \cdot \mathbf{r}'(0) = 0`,
        reason: String.raw`Градиентът $\nabla g(x_0, y_0)$ е перпендикулярен на допирателния вектор $\mathbf{r}'(0)$.`,
      },
      {
        step: String.raw`**Стъпка 3 (Екстремум по кривата)**: функцията на една променлива $h(t) = f(\mathbf{r}(t))$ има локален екстремум в $t = 0$, затова $h'(0) = 0$.`,
        formula: String.raw`h'(0) = \nabla f(x_0, y_0) \cdot \mathbf{r}'(0) = 0`,
        reason: String.raw`Градиентът $\nabla f(x_0, y_0)$ също е перпендикулярен на същия допирателен вектор $\mathbf{r}'(0)$.`,
      },
      {
        step: String.raw`**Стъпка 4 (Колинеарност на двата градиента)**: в двумерната равнина всички вектори, перпендикулярни на ненулевия вектор $\mathbf{r}'(0)$, лежат на една права. Понеже $\nabla g(x_0, y_0) \neq \mathbf{0}$, векторът $\nabla f(x_0, y_0)$ е скаларно кратен на $\nabla g(x_0, y_0)$.`,
        formula: String.raw`\nabla f(x_0, y_0) = \lambda\,\nabla g(x_0, y_0)`,
        reason: String.raw`Това е точно условието на Лагранж, което заедно с $g(x_0, y_0) = c$ определя кандидатите за екстремум.`,
      },
    ],
    keyProperties: [
      {
        title: 'Еквивалентност с лагранжиана',
        formula: String.raw`\nabla_{x,y,\lambda}\mathcal{L} = \mathbf{0} \iff \begin{cases} \nabla f = \lambda \nabla g \\ g(x, y) = c \end{cases}`,
        text: String.raw`Условието $\partial \mathcal{L}/\partial \lambda = 0$ автоматично възстановява ограничението $g(x, y) = c$.`,
      },
      {
        title: 'Линейна цел върху окръжност',
        formula: String.raw`\max_{x^2+y^2=R^2} (ax + by) = R\sqrt{a^2 + b^2}`,
        text: String.raw`Максимумът се достига в точката $(x, y) = \frac{R}{\sqrt{a^2+b^2}}(a, b)$, където радиус-векторът съвпада с посоката на $(a, b)$.`,
      },
      {
        title: 'Обобщение за $n$ променливи и $m$ ограничения',
        formula: String.raw`\nabla f = \lambda_1 \nabla g_1 + \dots + \lambda_m \nabla g_m`,
        text: String.raw`При няколко независими ограничения градиентът на $f$ лежи в линейната обвивка на градиентите на ограниченията.`,
      },
      {
        title: 'Необходимо, но не достатъчно условие',
        formula: String.raw`\nabla f = \lambda\nabla g \implies \text{кандидат за екстремум}`,
        text: String.raw`Върху компактна (затворена и ограничена) крива сравняваме стойностите на $f$ във всички стационарни точки, за да отделим максимума от минимума.`,
      },
    ],
    examples: [
      String.raw`**Правоъгълник с максимално лице при фиксиран периметър $2x + 2y = P$**: максимизираме $f(x, y) = xy$ при $g(x, y) = 2x + 2y = P$. От $\nabla f = \lambda \nabla g$ получаваме $y = 2\lambda$ и $x = 2\lambda$, следователно $x = y = \frac{P}{4}$ (квадрат).`,
      String.raw`**Екстремуми на $f(x, y) = 3x + 4y$ върху окръжността $x^2 + y^2 = 25$**: от $(3, 4) = \lambda(2x, 2y)$ намираме $(x, y) = \pm(3, 4)$, което дава максимум **$25$** и минимум **$-25$**.`,
    ],
    exercises: [
      {
        question: String.raw`Намери максимума и минимума на $f(x, y) = 4x + 3y$ върху окръжността $x^2 + y^2 = 100$.`,
        solution: String.raw`Условието $\nabla f = \lambda \nabla g$ дава $4 = 2\lambda x$ и $3 = 2\lambda y$, откъдето $(x, y)$ е колинеарен на $(4, 3)$. С $\sqrt{4^2 + 3^2} = 5$ и $R = 10$ получаваме точките $(8, 6)$ и $(-8, -6)$, максимум **$50$** и минимум **$-50$**.`,
      },
      {
        question: String.raw`Намери най-близката точка от правата $x + 2y = 5$ до началото $(0, 0)$ чрез множител на Лагранж.`,
        solution: String.raw`Минимизираме $f(x, y) = x^2 + y^2$ при $g(x, y) = x + 2y = 5$. От $2x = \lambda$ и $2y = 2\lambda$ следва $y = 2x$. Заместваме в $x + 4x = 5$ и получаваме **$(x, y) = (1, 2)$** с разстояние $\sqrt{5}$.`,
      },
    ],
  },
  en: {
    title: 'Lagrange Multipliers & Constrained Optimization',
    history: String.raw`Real problems rarely ask for an unconstrained peak over the entire plane: we almost always work within a budget, a fixed perimeter, constant energy, or a surface constraint. In **$1788$**, in his “Mécanique Analytique”, **Joseph-Louis Lagrange** turned constrained optimization into a clean system of equations. Rather than eliminating variables, he introduced a scalar $\lambda$, the **Lagrange multiplier**, measuring how strongly the constraint resists further improvement of the objective. Today the method powers microeconomics, classical mechanics, support vector machines, and the calculus of variations.`,
    notation: [
      {
        symbol: String.raw`f(x, y),\quad g(x, y) = c`,
        meaning: String.raw`**Objective and constraint**: maximize or minimize $f$ restricted to the curve $g(x, y) = c$.`,
      },
      {
        symbol: String.raw`\nabla f = \lambda \nabla g`,
        meaning: String.raw`**Lagrange condition**: at a constrained extremum, the gradients of $f$ and $g$ are collinear.`,
      },
      {
        symbol: String.raw`\mathcal{L}(x, y, \lambda) = f(x, y) - \lambda(g(x, y) - c)`,
        meaning: String.raw`**Lagrangian function**: merges objective and constraint into a single unconstrained expression.`,
      },
      {
        symbol: String.raw`\lambda = \frac{\partial f^*}{\partial c}`,
        meaning: String.raw`**Shadow price**: rate of change of the optimal value $f^*$ per unit relaxation of the constraint $c$.`,
      },
    ],
    axiomsAndDefinitions: String.raw`To locate extrema of a smooth function along a constraint curve, we use the geometry of gradients:`,
    axiomsList: [
      String.raw`**Gradient and level curves**: the vector **$\nabla f(x, y)$** is perpendicular to the level curve $f(x, y) = k$ and points in the direction of steepest ascent.`,
      String.raw`**Regular constraint point**: a point $(x_0, y_0)$ on $g(x, y) = c$ with **$\nabla g(x_0, y_0) \neq \mathbf{0}$**, ensuring a well-defined tangent line.`,
      String.raw`**Geometric tangency**: wherever a level curve of $f$ crosses $g = c$ transversely, moving along $g = c$ can still raise or lower $f$.`,
      String.raw`**Stationary point of the Lagrangian**: a triple $(x, y, \lambda)$ solving $\mathcal{L}_x = 0$, $\mathcal{L}_y = 0$, and $\mathcal{L}_\lambda = 0$ simultaneously.`,
    ],
    theorem: String.raw`**Lagrange Multiplier Theorem**: if a continuously differentiable function $f(x, y)$ attains a local extremum subject to $g(x, y) = c$ at a regular point $(x_0, y_0)$ with $\nabla g(x_0, y_0) \neq \mathbf{0}$, then there exists a real scalar $\lambda \in \mathbb{R}$ such that **$\nabla f(x_0, y_0) = \lambda\,\nabla g(x_0, y_0)$**.`,
    proof: [
      {
        step: String.raw`**Step 1 (Parametrize the constraint curve)**: since $\nabla g(x_0, y_0) \neq \mathbf{0}$, near $(x_0, y_0)$ the curve $g(x, y) = c$ admits a smooth parametrization $\mathbf{r}(t) = (x(t), y(t))$ with $\mathbf{r}(0) = (x_0, y_0)$ and nonzero tangent vector $\mathbf{r}'(0)$.`,
        formula: String.raw`g(x(t), y(t)) = c \quad \text{for } t \in (-\varepsilon, \varepsilon)`,
        reason: String.raw`The implicit function theorem guarantees a smooth local curve through $(x_0, y_0)$.`,
      },
      {
        step: String.raw`**Step 2 (Orthogonality of $\nabla g$ to the tangent)**: differentiate $g(\mathbf{r}(t)) = c$ at $t = 0$ using the chain rule.`,
        formula: String.raw`\left.\frac{d}{dt} g(\mathbf{r}(t))\right|_{t=0} = \nabla g(x_0, y_0) \cdot \mathbf{r}'(0) = 0`,
        reason: String.raw`The gradient $\nabla g(x_0, y_0)$ is orthogonal to the tangent vector $\mathbf{r}'(0)$.`,
      },
      {
        step: String.raw`**Step 3 (1D extremum along the curve)**: the single-variable composite $h(t) = f(\mathbf{r}(t))$ has a local extremum at $t = 0$, so $h'(0) = 0$.`,
        formula: String.raw`h'(0) = \nabla f(x_0, y_0) \cdot \mathbf{r}'(0) = 0`,
        reason: String.raw`The gradient $\nabla f(x_0, y_0)$ is also orthogonal to the same tangent vector $\mathbf{r}'(0)$.`,
      },
      {
        step: String.raw`**Step 4 (Collinearity of gradients)**: in the plane, every vector orthogonal to the nonzero vector $\mathbf{r}'(0)$ lies on the same line. Because $\nabla g(x_0, y_0) \neq \mathbf{0}$, $\nabla f(x_0, y_0)$ must be a scalar multiple of $\nabla g(x_0, y_0)$.`,
        formula: String.raw`\nabla f(x_0, y_0) = \lambda\,\nabla g(x_0, y_0)`,
        reason: String.raw`Combined with $g(x_0, y_0) = c$, this yields the system identifying all candidate extrema.`,
      },
    ],
    keyProperties: [
      {
        title: 'Equivalence with the Lagrangian',
        formula: String.raw`\nabla_{x,y,\lambda}\mathcal{L} = \mathbf{0} \iff \begin{cases} \nabla f = \lambda \nabla g \\ g(x, y) = c \end{cases}`,
        text: String.raw`Setting $\partial\mathcal{L}/\partial\lambda = 0$ automatically enforces the constraint equation $g(x, y) = c$.`,
      },
      {
        title: 'Linear objective on a circle',
        formula: String.raw`\max_{x^2+y^2=R^2} (ax + by) = R\sqrt{a^2 + b^2}`,
        text: String.raw`The maximum occurs at $(x, y) = \frac{R}{\sqrt{a^2+b^2}}(a, b)$, where the position vector aligns with $(a, b)$.`,
      },
      {
        title: 'Extension to $n$ variables and $m$ constraints',
        formula: String.raw`\nabla f = \lambda_1 \nabla g_1 + \dots + \lambda_m \nabla g_m`,
        text: String.raw`With multiple independent constraints, $\nabla f$ lies in the linear span of the constraint gradients.`,
      },
      {
        title: 'Necessary rather than sufficient',
        formula: String.raw`\nabla f = \lambda\nabla g \implies \text{candidate extremum}`,
        text: String.raw`On a closed bounded constraint curve, evaluate $f$ at every stationary point to distinguish maxima from minima.`,
      },
    ],
    examples: [
      String.raw`**Maximum-area rectangle of fixed perimeter $2x + 2y = P$**: maximizing $f(x, y) = xy$ subject to $2x + 2y = P$ yields $y = 2\lambda$ and $x = 2\lambda$, hence $x = y = \frac{P}{4}$ (a square).`,
      String.raw`**Extrema of $f(x, y) = 3x + 4y$ on $x^2 + y^2 = 25$**: solving $(3, 4) = \lambda(2x, 2y)$ gives $(x, y) = \pm(3, 4)$, yielding maximum **$25$** and minimum **$-25$**.`,
    ],
    exercises: [
      {
        question: String.raw`Find the maximum and minimum of $f(x, y) = 4x + 3y$ on the circle $x^2 + y^2 = 100$.`,
        solution: String.raw`The condition $\nabla f = \lambda \nabla g$ gives $4 = 2\lambda x$ and $3 = 2\lambda y$, so $(x, y)$ is parallel to $(4, 3)$. With $\sqrt{4^2 + 3^2} = 5$ and $R = 10$, the extremal points are $(8, 6)$ and $(-8, -6)$, giving maximum **$50$** and minimum **$-50$**.`,
      },
      {
        question: String.raw`Use a Lagrange multiplier to find the point on the line $x + 2y = 5$ closest to the origin $(0, 0)$.`,
        solution: String.raw`Minimize $f(x, y) = x^2 + y^2$ subject to $x + 2y = 5$. From $2x = \lambda$ and $2y = 2\lambda$, we obtain $y = 2x$. Substituting into $x + 4x = 5$ gives **$(x, y) = (1, 2)$** at distance $\sqrt{5}$.`,
      },
    ],
  },
  interactive: {
    type: 'lagrange-multipliers-lab',
    title: {
      bg: 'Лаборатория за множители на Лагранж и допирателни нива',
      en: 'Lagrange Multipliers & Tangent Level Curves Lab',
    },
    intro: {
      bg: String.raw`Настрой коефициентите $a, b$ на линейната цел $f(x, y) = ax + by$ и радиуса $R$ на окръжността $x^2 + y^2 = R^2$, за да видиш как в точките на максимум и минимум градиентите $\nabla f$ и $\nabla g$ стават колинеарни.`,
      en: String.raw`Adjust coefficients $a, b$ of $f(x, y) = ax + by$ and radius $R$ of the circle $x^2 + y^2 = R^2$ to see $\nabla f$ and $\nabla g$ align at the tangent extrema.`,
    },
  },
};
