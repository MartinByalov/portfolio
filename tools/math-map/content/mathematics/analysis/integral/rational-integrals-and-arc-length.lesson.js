// Lesson: Partial Fractions Integration & Arc Length (BG + EN)
export default {
  meta: {
    id: 'rational-integrals-and-arc-length',
    order: 2.5,
    year: 1702,
    yearLabel: { bg: '1702 г.', en: '1702' },
    figure: { bg: 'Йохан Бернули и Готфрид Лайбниц', en: 'Johann Bernoulli & Gottfried Leibniz' },
    timelineNote: {
      bg: 'Йохан Бернули и Лайбниц разработват разлагането на елементарни дроби за интегриране на всяка рационална функция, както и интегралната формула за дължина на крива.',
      en: 'Johann Bernoulli and Leibniz develop partial fraction decomposition for integrating every rational function, alongside the arc-length integral.',
    },
    historyImage: {
      wikiTitle: 'Johann_Bernoulli',
      caption: {
        bg: 'Йохан Бернули (1667 - 1748), който през 1702 г. систематизира интегрирането на рационални функции чрез елементарни дроби.',
        en: 'Johann Bernoulli (1667 - 1748), who systematized rational function integration via partial fractions in 1702.',
      },
    },
    prerequisites: [
      'mathematics/analysis/integral/indefinite-integrals-and-techniques',
      'mathematics/algebra/elementary/polynomial-roots-bezout-and-horner',
      'mathematics/geometry/euclidean/pythagorean-theorem',
    ],
    next: [
      'mathematics/analysis/integral/applications-of-integrals-and-volumes',
      'mathematics/analysis/integral/improper-integrals-and-convergence',
    ],
  },
  bg: {
    title: 'Интегриране на рационални функции и дължина на дъга',
    history: String.raw`В интегралното смятане съществува един забележителен клас функции, чийто [[mathematics/analysis/integral/indefinite-integrals-and-techniques|неопределен интеграл]] **винаги** може да се намери в елементарни функции: това са **рационалните функции** $\frac{P(x)}{Q(x)}$. През **$1702$ г.** **Йохан Бернули** и **Готфрид Лайбниц** показват, че чрез разлагане на $Q(x)$ на множители и представяне в **елементарни дроби**, всеки такъв интеграл се свежда до логаритми и аркустангенси. Същата интегрална логика (разбиване на безкрайно малки прави отсечки $ds = \sqrt{dx^2 + dy^2}$) позволява да изчислим точната **дължина на гладка крива**.`,
    notation: [
      {
        symbol: String.raw`\frac{P(x)}{Q(x)} = S(x) + \frac{R(x)}{Q(x)},\quad \deg R < \deg Q`,
        meaning: String.raw`**Отделяне на цялата част**: при $\deg P \ge \deg Q$ първо делим полиномите с остатък, за да получим правилна дроб.`,
      },
      {
        symbol: String.raw`\frac{A}{x - a} + \frac{B}{x - b}`,
        meaning: String.raw`**Разлагане на елементарни дроби** при прости реални корени $a \ne b$ на знаменателя $Q(x)$.`,
      },
      {
        symbol: String.raw`ds = \sqrt{1 + \left(f'(x)\right)^2}\,dx`,
        meaning: String.raw`**Диференциал на дъгата**: питагоровата хипотенуза на безкрайно малкия триъгълник с катети $dx$ и $dy = f'(x)\,dx$.`,
      },
      {
        symbol: String.raw`L = \int_a^b \sqrt{1 + \left(f'(x)\right)^2}\,dx`,
        meaning: String.raw`**Дължина на графиката** на гладка функция $y = f(x)$ върху интервала $[a, b]$.`,
      },
    ],
    axiomsAndDefinitions: String.raw`Всяка правилна рационална дроб $\frac{R(x)}{Q(x)}$ с реални коефициенти се разлага еднозначно на сума от четири вида елементарни дроби, съответстващи на реалните и комплексно-спрегнатите корени на $Q(x)$. Дължината на гладка крива $y = f(x)$ ($f \in C^1[a, b]$) е границата на дължините на вписаните начупени линии.`,
    axiomsList: [
      String.raw`**Линеен множител $(x - a)$**: дава елементарен интеграл $\int \frac{A}{x - a}\,dx = A \ln|x - a| + C$.`,
      String.raw`**Кратен линеен множител $(x - a)^k$**: добавя членове $\frac{A_1}{x-a} + \cdots + \frac{A_k}{(x-a)^k}$, които се интегрират степенно.`,
      String.raw`**Неразложим квадратен множител $x^2 + px + q$ ($\Delta < 0$)**: след допълване до точен квадрат дава $\ln(x^2 + px + q)$ и $\arctan$.`,
      String.raw`**Параметрична форма на дъгата**: за $(x(t), y(t))$ при $t \in [\alpha, \beta]$ дължината е $L = \int_\alpha^\beta \sqrt{(x'(t))^2 + (y'(t))^2}\,dt$.`,
    ],
    theorem: String.raw`**Теорема за елементарните дроби и дължина на дъга**: Всяка правилна рационална дроб с прости корени $x_1, \dots, x_n$ се представя еднозначно като $\sum_{i=1}^n \frac{A_i}{x - x_i}$ с $A_i = \frac{R(x_i)}{Q'(x_i)}$, а дължината на всяка крива $y = f(x) \in C^1[a, b]$ се дава от точния интеграл $L = \int_a^b \sqrt{1 + (f'(x))^2}\,dx$.`,
    proof: [
      {
        step: String.raw`Разбиваме интервала $[a, b]$ на $n$ малки подинтервала с точки $a = x_0 < x_1 < \cdots < x_n = b$ и свързваме съседните точки по кривата $P_{k-1}P_k$ в начупена линия.`,
        formula: String.raw`L_n = \sum_{k=1}^{n} \sqrt{(\Delta x_k)^2 + (\Delta y_k)^2}`,
        reason: String.raw`По [[mathematics/geometry/euclidean/pythagorean-theorem|Питагоровата теорема]] всяка хорда $P_{k-1}P_k$ има точна дължина $\sqrt{(\Delta x_k)^2 + (\Delta y_k)^2}$.`,
      },
      {
        step: String.raw`Прилагаме [[mathematics/analysis/differential/mean-value-theorem-and-lhopital|теоремата на Лагранж за крайните нараствания]] върху всеки подинтервал $[x_{k-1}, x_k]$.`,
        formula: String.raw`\Delta y_k = f(x_k) - f(x_{k-1}) = f'(\xi_k)\,\Delta x_k,\qquad \xi_k \in (x_{k-1}, x_k)`,
        reason: String.raw`Тъй като $f \in C^1[a, b]$, наклонът на хордата съвпада с производната в някоя вътрешна точка $\xi_k$.`,
      },
      {
        step: String.raw`Заместваме $\Delta y_k = f'(\xi_k)\,\Delta x_k$ и изнасяме положителния множител $\Delta x_k > 0$ пред корена.`,
        formula: String.raw`L_n = \sum_{k=1}^{n} \sqrt{1 + \left(f'(\xi_k)\right)^2}\,\Delta x_k`,
        reason: String.raw`Получената сума е точно интегрална сума на Риман за непрекъснатата функция $g(x) = \sqrt{1 + (f'(x))^2}$.`,
      },
      {
        step: String.raw`При сгъстяване на разбиването ($\max \Delta x_k \to 0$) сумата клони към определения интеграл за дължината на дъгата.`,
        formula: String.raw`L = \lim_{\max \Delta x_k \to 0} L_n = \int_a^b \sqrt{1 + \left(f'(x)\right)^2}\,dx`,
        reason: String.raw`Непрекъснатостта на $f'$ гарантира интегрируемостта на $\sqrt{1 + (f')^2}$ по Риман. Същият принцип води и до точната формула за параметрични криви.`,
      },
    ],
    keyProperties: [
      {
        title: 'Бърз метод на Хевисайд за коефициентите',
        text: String.raw`При прости корени $Q(x) = (x - a)(x - b)$ намираме $A$ директно като закрием $(x - a)$ и заместим $x = a$ в останалата част.`,
        formula: String.raw`A = \left.\frac{R(x)}{x - b}\right|_{x=a} = \frac{R(a)}{a - b}`,
      },
      {
        title: 'Неразложим квадратен знаменател',
        text: String.raw`За знаменател $x^2 + a^2$ без реални корени основният интеграл е аркустангенс, който се появява при почти всички рационални дроби от трета и по-висока степен.`,
        formula: String.raw`\int \frac{dx}{x^2 + a^2} = \frac{1}{a}\arctan\!\left(\frac{x}{a}\right) + C`,
      },
      {
        title: 'Дължина на окръжност чрез параметричния интеграл',
        text: String.raw`За $x(t) = R\cos t$, $y(t) = R\sin t$ при $t \in [0, 2\pi]$ имаме $(x')^2 + (y')^2 = R^2(\sin^2 t + \cos^2 t) = R^2$, откъдето $L = \int_0^{2\pi} R\,dt = 2\pi R$.`,
        formula: String.raw`L = \int_0^{2\pi} \sqrt{R^2\sin^2 t + R^2\cos^2 t}\,dt = 2\pi R`,
      },
    ],
    examples: [
      String.raw`**Интегриране с елементарни дроби**: За $\int \frac{3x + 3}{(x - 1)(x + 2)}\,dx$ записваме $\frac{3x + 3}{(x - 1)(x + 2)} = \frac{A}{x - 1} + \frac{B}{x + 2}$. При $x = 1$ получаваме $A = \frac{6}{3} = 2$, а при $x = -2$ получаваме $B = \frac{-3}{-3} = 1$. Така $\int \frac{3x + 3}{(x - 1)(x + 2)}\,dx = \int \left(\frac{2}{x - 1} + \frac{1}{x + 2}\right)dx =$ **$2\ln|x - 1| + \ln|x + 2| + C$**.`,
      String.raw`**Дължина на полукубична парабола**: За $y = \frac{2}{3}x^{3/2}$ върху $[0, 3]$ имаме $y' = x^{1/2}$, затова $1 + (y')^2 = 1 + x$. Тогава $L = \int_0^3 \sqrt{1 + x}\,dx = \left[\frac{2}{3}(1 + x)^{3/2}\right]_0^3 = \frac{2}{3}(8 - 1) =$ **$\frac{14}{3}$**.`,
    ],
    exercises: [
      {
        question: String.raw`Разложете на елементарни дроби и пресметнете $\int \frac{2x + 4}{x^2 - 1}\,dx$.`,
        solution: String.raw`Знаменателят е $(x - 1)(x + 1)$. Записваме $\frac{2x + 4}{(x - 1)(x + 1)} = \frac{A}{x - 1} + \frac{B}{x + 1}$. При $x = 1$: $A = \frac{6}{2} = 3$. При $x = -1$: $B = \frac{2}{-2} = -1$. Интегрираме почленно и получаваме **$3\ln|x - 1| - \ln|x + 1| + C$**.`,
      },
      {
        question: String.raw`Намерете точната дължина на дъгата на кривата $y = \frac{2}{3}x^{3/2}$ в интервала $[0, 8]$.`,
        solution: String.raw`Производната е $y' = \sqrt{x}$, затова $\sqrt{1 + (y')^2} = \sqrt{1 + x}$. Интегрираме: $$L = \int_0^8 (1 + x)^{1/2}\,dx = \left[\frac{2}{3}(1 + x)^{3/2}\right]_0^8 = \frac{2}{3}(9^{3/2} - 1) = \frac{2}{3}(27 - 1) = \mathbf{\frac{52}{3}}.$$`,
      },
    ],
  },
  en: {
    title: 'Partial Fractions Integration & Arc Length',
    history: String.raw`In integral calculus, one remarkable family of functions can **always** be integrated in elementary terms: **rational functions** $\frac{P(x)}{Q(x)}$. In **$1702$**, **Johann Bernoulli** and **Gottfried Leibniz** showed that factoring $Q(x)$ and splitting into **partial fractions** reduces every rational [[mathematics/analysis/integral/indefinite-integrals-and-techniques|indefinite integral]] to logarithms and arctangents. The exact same infinitesimal sum idea ($ds = \sqrt{dx^2 + dy^2}$) yields the exact **arc length of a smooth curve**.`,
    notation: [
      {
        symbol: String.raw`\frac{P(x)}{Q(x)} = S(x) + \frac{R(x)}{Q(x)},\quad \deg R < \deg Q`,
        meaning: String.raw`**Polynomial long division**: when $\deg P \ge \deg Q$, extract the polynomial part first to obtain a proper fraction.`,
      },
      {
        symbol: String.raw`\frac{A}{x - a} + \frac{B}{x - b}`,
        meaning: String.raw`**Partial fraction decomposition** for distinct simple real roots $a \ne b$ of $Q(x)$.`,
      },
      {
        symbol: String.raw`ds = \sqrt{1 + \left(f'(x)\right)^2}\,dx`,
        meaning: String.raw`**Arc-length element**: the Pythagorean hypotenuse of an infinitesimal step $(dx, f'(x)\,dx)$.`,
      },
      {
        symbol: String.raw`L = \int_a^b \sqrt{1 + \left(f'(x)\right)^2}\,dx`,
        meaning: String.raw`**Arc length** of a continuously differentiable curve $y = f(x)$ over $[a, b]$.`,
      },
    ],
    axiomsAndDefinitions: String.raw`Every proper real rational function $\frac{R(x)}{Q(x)}$ splits uniquely into elementary fractions determined by the real and irreducible quadratic factors of $Q(x)$. The arc length of $y = f(x)$ ($f \in C^1[a, b]$) is the limit of inscribed polygonal path lengths.`,
    axiomsList: [
      String.raw`**Simple linear factor $(x - a)$**: integrates directly as $\int \frac{A}{x - a}\,dx = A \ln|x - a| + C$.`,
      String.raw`**Repeated factor $(x - a)^k$**: contributes terms $\frac{A_1}{x-a} + \cdots + \frac{A_k}{(x-a)^k}$, integrated by the power rule.`,
      String.raw`**Irreducible quadratic $x^2 + px + q$ ($\Delta < 0$)**: completing the square yields $\ln(x^2 + px + q)$ and $\arctan$.`,
      String.raw`**Parametric arc length**: for $(x(t), y(t))$ on $[\alpha, \beta]$, $L = \int_\alpha^\beta \sqrt{(x'(t))^2 + (y'(t))^2}\,dt$.`,
    ],
    theorem: String.raw`**Partial Fractions & Arc-Length Formula**: Every proper fraction with simple roots $x_1, \dots, x_n$ decomposes uniquely as $\sum_{i=1}^n \frac{A_i}{x - x_i}$ with $A_i = \frac{R(x_i)}{Q'(x_i)}$, and the length of any smooth curve $y = f(x) \in C^1[a, b]$ equals $L = \int_a^b \sqrt{1 + (f'(x))^2}\,dx$.`,
    proof: [
      {
        step: String.raw`Partition $[a, b]$ into $n$ subintervals $a = x_0 < x_1 < \cdots < x_n = b$ and connect consecutive curve points $P_{k-1}P_k$ into a polygonal chain.`,
        formula: String.raw`L_n = \sum_{k=1}^{n} \sqrt{(\Delta x_k)^2 + (\Delta y_k)^2}`,
        reason: String.raw`By the [[mathematics/geometry/euclidean/pythagorean-theorem|Pythagorean theorem]], each chord $P_{k-1}P_k$ has length $\sqrt{(\Delta x_k)^2 + (\Delta y_k)^2}$.`,
      },
      {
        step: String.raw`Apply the [[mathematics/analysis/differential/mean-value-theorem-and-lhopital|Mean Value Theorem]] to $f$ on each subinterval $[x_{k-1}, x_k]$.`,
        formula: String.raw`\Delta y_k = f(x_k) - f(x_{k-1}) = f'(\xi_k)\,\Delta x_k,\qquad \xi_k \in (x_{k-1}, x_k)`,
        reason: String.raw`Because $f \in C^1[a, b]$, each chord’s slope equals $f'(\xi_k)$ at some interior point $\xi_k$.`,
      },
      {
        step: String.raw`Substitute $\Delta y_k = f'(\xi_k)\,\Delta x_k$ and factor out the positive width $\Delta x_k > 0$ from the square root.`,
        formula: String.raw`L_n = \sum_{k=1}^{n} \sqrt{1 + \left(f'(\xi_k)\right)^2}\,\Delta x_k`,
        reason: String.raw`This sum is an exact Riemann sum for the continuous integrand $g(x) = \sqrt{1 + (f'(x))^2}$.`,
      },
      {
        step: String.raw`Let the partition mesh $\max \Delta x_k \to 0$: the polygonal length converges to the definite arc-length integral.`,
        formula: String.raw`L = \lim_{\max \Delta x_k \to 0} L_n = \int_a^b \sqrt{1 + \left(f'(x)\right)^2}\,dx`,
        reason: String.raw`Continuity of $f'$ ensures $\sqrt{1 + (f')^2}$ is Riemann integrable, and the same argument establishes the parametric formula.`,
      },
    ],
    keyProperties: [
      {
        title: 'Heaviside cover-up shortcut',
        text: String.raw`For simple factors $Q(x) = (x - a)(x - b)$, find $A$ instantly by covering $(x - a)$ and plugging $x = a$ into the rest.`,
        formula: String.raw`A = \left.\frac{R(x)}{x - b}\right|_{x=a} = \frac{R(a)}{a - b}`,
      },
      {
        title: 'Irreducible quadratic denominator',
        text: String.raw`When $x^2 + a^2$ has no real roots, its integral produces the arctangent term ubiquitous in higher-degree rational integrals.`,
        formula: String.raw`\int \frac{dx}{x^2 + a^2} = \frac{1}{a}\arctan\!\left(\frac{x}{a}\right) + C`,
      },
      {
        title: 'Circle circumference from the parametric integral',
        text: String.raw`For $x(t) = R\cos t$, $y(t) = R\sin t$ on $[0, 2\pi]$, $(x')^2 + (y')^2 = R^2$, yielding $L = \int_0^{2\pi} R\,dt = 2\pi R$.`,
        formula: String.raw`L = \int_0^{2\pi} \sqrt{R^2\sin^2 t + R^2\cos^2 t}\,dt = 2\pi R`,
      },
    ],
    examples: [
      String.raw`**Partial fraction integration**: Split $\frac{3x + 3}{(x - 1)(x + 2)} = \frac{A}{x - 1} + \frac{B}{x + 2}$. Cover-up gives $A = \frac{6}{3} = 2$ at $x = 1$ and $B = \frac{-3}{-3} = 1$ at $x = -2$. Therefore $\int \frac{3x + 3}{(x - 1)(x + 2)}\,dx =$ **$2\ln|x - 1| + \ln|x + 2| + C$**.`,
      String.raw`**Arc length of a semicubical parabola**: For $y = \frac{2}{3}x^{3/2}$ on $[0, 3]$, $y' = x^{1/2}$ so $1 + (y')^2 = 1 + x$. Thus $L = \int_0^3 \sqrt{1 + x}\,dx = \left[\frac{2}{3}(1 + x)^{3/2}\right]_0^3 = \frac{2}{3}(8 - 1) =$ **$\frac{14}{3}$**.`,
    ],
    exercises: [
      {
        question: String.raw`Decompose into partial fractions and compute $\int \frac{2x + 4}{x^2 - 1}\,dx$.`,
        solution: String.raw`Factor $x^2 - 1 = (x - 1)(x + 1)$ and write $\frac{2x + 4}{(x - 1)(x + 1)} = \frac{A}{x - 1} + \frac{B}{x + 1}$. At $x = 1$, $A = \frac{6}{2} = 3$. At $x = -1$, $B = \frac{2}{-2} = -1$. Integrating term by term gives **$3\ln|x - 1| - \ln|x + 1| + C$**.`,
      },
      {
        question: String.raw`Find the exact arc length of the curve $y = \frac{2}{3}x^{3/2}$ over the interval $[0, 8]$.`,
        solution: String.raw`Since $y' = \sqrt{x}$, we have $\sqrt{1 + (y')^2} = \sqrt{1 + x}$. Integrating gives $$L = \int_0^8 (1 + x)^{1/2}\,dx = \left[\frac{2}{3}(1 + x)^{3/2}\right]_0^8 = \frac{2}{3}(9^{3/2} - 1) = \frac{2}{3}(27 - 1) = \mathbf{\frac{52}{3}}.$$`,
      },
    ],
  },
  interactive: {
    type: 'rational-arc-lab',
    title: {
      bg: 'Интерактивна лаборатория: Начупена линия и дължина на дъга',
      en: 'Interactive Lab: Polygonal Chords & Exact Arc Length',
    },
    intro: {
      bg: 'Увеличавайте броя на хордите n върху гладка крива и наблюдавайте как сумата от питагорови отсечки L_n се доближава до точния интеграл L = ∫√(1 + f′(x)²) dx.',
      en: 'Increase the chord count n along a smooth curve and watch the Pythagorean polygonal sum L_n converge to the exact arc-length integral L = ∫√(1 + f′(x)²) dx.',
    },
  },
};
