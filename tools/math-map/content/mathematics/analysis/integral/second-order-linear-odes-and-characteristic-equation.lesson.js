// Lesson: Second-Order Linear ODEs & Harmonic Oscillations (BG + EN)
export default {
  meta: {
    id: 'second-order-linear-odes-and-characteristic-equation',
    order: 5.5,
    year: 1743,
    yearLabel: { bg: '1743 г.', en: '1743' },
    figure: { bg: 'Леонард Ойлер', en: 'Leonhard Euler' },
    timelineNote: {
      bg: 'Леонард Ойлер открива характеристичното уравнение, превръщайки линейните диференциални уравнения от втори ред с постоянни коефициенти в чиста алгебра.',
      en: 'Leonhard Euler discovers the characteristic polynomial, reducing constant-coefficient linear differential equations to pure algebra.',
    },
    historyImage: {
      wikiTitle: 'Leonhard_Euler',
      caption: {
        bg: 'Леонард Ойлер (1707 - 1783), въвел експоненциалната субституция y = e^(rt) и характеристичното уравнение през 1743 г.',
        en: 'Leonhard Euler (1707 - 1783), who introduced the exponential ansatz y = e^(rt) and characteristic equation in 1743',
      },
    },
    prerequisites: [
      'mathematics/analysis/integral/ordinary-differential-equations',
      'mathematics/algebra/elementary/complex-numbers',
      'mathematics/geometry/trigonometry/trigonometric-graphs-and-waves',
    ],
    next: [
      'mathematics/analysis/functions/fourier-series-and-harmonics',
      'mathematics/algebra/linear/matrices/eigenvalues-and-eigenvectors',
    ],
  },
  bg: {
    title: 'Линейни диференциални уравнения от втори ред и хармонични трептения',
    history: String.raw`Вторият закон на Нютон $F = ma$ свързва силата с **втората производна** (ускорението $y''$), затова почти всички трептения в природата (пружини, махала, мостове, електрически RLC вериги) се подчиняват на линейно диференциално уравнение от втори ред $y'' + py' + qy = 0$. През **$1743$ г.** **Леонард Ойлер** прави гениална догадка: опитва решение във вида $y = e^{rt}$ и открива, че диференцирането просто умножава по $r$. Така диференциалното уравнение мигновено се превръща в обикновено [[mathematics/algebra/elementary/quadratic-equations|квадратно уравнение]] $r^2 + pr + q = 0$, чиято дискриминанта $\Delta = p^2 - 4q$ разделя всички физични движения на три режима: затихващи трептения, критично затихване и апериодично затихване.`,
    notation: [
      {
        symbol: String.raw`y'' + p y' + q y = 0`,
        meaning: String.raw`**Хомогенно линейно ОДУ от втори ред** с постоянни коефициенти $p$ (затихване) и $q$ (еластичност).`,
      },
      {
        symbol: String.raw`r^2 + p r + q = 0`,
        meaning: String.raw`**Характеристично уравнение**, получено след заместване на $y = e^{rt}$ и съкращаване на $e^{rt} \neq 0$.`,
      },
      {
        symbol: String.raw`W(y_1, y_2) = y_1 y_2' - y_1' y_2`,
        meaning: String.raw`**Вронскиан**: детерминантата, която проверява дали две решения $y_1, y_2$ са линейно независими (образуват фундаментална система).`,
      },
      {
        symbol: String.raw`\Delta = p^2 - 4q`,
        meaning: String.raw`**Дискриминанта на характеристичния полином**: знакът ѝ определя дали корените $r_1, r_2$ са реални различни, двоен корен или комплексно спрегнати.`,
      },
    ],
    axiomsAndDefinitions: String.raw`Линейността на оператора $L[y] = y'' + py' + qy$ означава, че множеството от всички решения образува двумерно [[mathematics/algebra/linear/matrices/vector-spaces-and-linear-independence|векторно пространство]]:`,
    axiomsList: [
      String.raw`**Принцип на суперпозицията**: ако $y_1(t)$ и $y_2(t)$ са решения на $y'' + py' + qy = 0$, то всяка линейна комбинация $y(t) = C_1 y_1(t) + C_2 y_2(t)$ също е решение.`,
      String.raw`**Задача на Коши**: началните условия $y(0) = y_0$ (начално отклонение) и $y'(0) = v_0$ (начална скорост) определят единствено константите $C_1$ и $C_2$.`,
      String.raw`**Формула на Ойлер за комплексни корени**: когато $r_{1,2} = \alpha \pm i\beta$, формулата $e^{(\alpha + i\beta)t} = e^{\alpha t}(\cos\beta t + i\sin\beta t)$ дава две реални независими решения $e^{\alpha t}\cos\beta t$ и $e^{\alpha t}\sin\beta t$.`,
      String.raw`**Нехомогенно уравнение**: общото решение на $y'' + py' + qy = g(t)$ е сбор от общото хомогенно решение $y_h$ и едно частно решение $y_p$.`,
    ],
    theorem: String.raw`**Теорема за характеристичното уравнение**: Общото решение на $y'' + py' + qy = 0$ се определя напълно от корените на $r^2 + pr + q = 0$: при $\Delta > 0$ е $C_1 e^{r_1 t} + C_2 e^{r_2 t}$, при $\Delta = 0$ е $(C_1 + C_2 t)e^{rt}$, а при $\Delta < 0$ ($r = \alpha \pm i\beta$) е $e^{\alpha t}(C_1\cos\beta t + C_2\sin\beta t)$.`,
    proof: [
      {
        step: String.raw`Търсим ненулеви решения във вида $y(t) = e^{rt}$ и заместваме $y' = r e^{rt}$ и $y'' = r^2 e^{rt}$ в уравнението.`,
        formula: String.raw`(r^2 + p r + q)\,e^{rt} = 0 \iff r^2 + p r + q = 0`,
        reason: String.raw`Понеже експонентата $e^{rt}$ никога не е нула, уравнението се свежда точно до квадратното характеристично уравнение.`,
      },
      {
        step: String.raw`При $\Delta = p^2 - 4q > 0$ имаме два различни реални корена $r_1 \neq r_2$, чийто вронскиан $W(e^{r_1 t}, e^{r_2 t}) = (r_2 - r_1)e^{(r_1+r_2)t} \neq 0$.`,
        formula: String.raw`y(t) = C_1 e^{r_1 t} + C_2 e^{r_2 t} \qquad (\Delta > 0)`,
        reason: String.raw`Ненулевият вронскиан доказва линейната независимост на $e^{r_1 t}$ и $e^{r_2 t}$, затова те пораждат двумерното пространство от решения.`,
      },
      {
        step: String.raw`При двоен корен $\Delta = 0$ ($r = -p/2$, т.е. $2r + p = 0$) проверяваме второто решение $y_2(t) = t e^{rt}$ с $y_2' = (1 + rt)e^{rt}$ и $y_2'' = (2r + r^2 t)e^{rt}$.`,
        formula: String.raw`L[t e^{rt}] = \bigl[(r^2 + pr + q)t + (2r + p)\bigr]e^{rt} = 0 \implies y(t) = (C_1 + C_2 t)e^{rt}`,
        reason: String.raw`И двата скобни израза се нулират едновременно при двоен корен, а вронскианът $W(e^{rt}, t e^{rt}) = e^{2rt} \neq 0$ потвърждава независимостта.`,
      },
      {
        step: String.raw`При $\Delta < 0$ корените са комплексно спрегнати $r_{1,2} = \alpha \pm i\beta$ ($\beta = \frac{\sqrt{4q - p^2}}{2} > 0$). Вземаме реалната и имагинерната част по формулата на Ойлер.`,
        formula: String.raw`y(t) = e^{\alpha t}(C_1 \cos\beta t + C_2 \sin\beta t) \qquad (\Delta < 0)`,
        reason: String.raw`Линейността гарантира, че реалната и имагинерната част на комплексното решение $e^{(\alpha + i\beta)t}$ са две реални решения с вронскиан $\beta e^{2\alpha t} \neq 0$.`,
      },
    ],
    keyProperties: [
      {
        title: 'Свободен хармоничен осцилатор ($p = 0,\ q = \omega^2$)',
        formula: String.raw`y'' + \omega^2 y = 0 \implies y(t) = A\cos(\omega t - \varphi)`,
        text: String.raw`Без триене корените са чисто имагинерни $r = \pm i\omega$ и системата трепти вечно с постоянна амплитуда и период $T = \frac{2\pi}{\omega}$.`,
      },
      {
        title: 'Три физични режима на затихване',
        formula: String.raw`p^2 < 4q \text{ (трептене)},\quad p^2 = 4q \text{ (критично)},\quad p^2 > 4q \text{ (апериодично)}`,
        text: String.raw`Амортисьорите на автомобил се настройват близо до критичното затихване $p = 2\sqrt{q}$, за да гасят удара най-бързо без излишно люлеене.`,
      },
      {
        title: 'Устойчивост при $p > 0,\ q > 0$',
        formula: String.raw`\operatorname{Re}(r_1) < 0 \text{ и } \operatorname{Re}(r_2) < 0 \implies \lim_{t\to\infty} y(t) = 0`,
        text: String.raw`Когато и двата корена са в лявата комплексна полуравнина, всяко решение затихва към равновесието $y = 0$.`,
      },
      {
        title: 'Резонанс при външна сила',
        formula: String.raw`y'' + \omega^2 y = \cos(\omega t) \implies y_p(t) = \frac{t}{2\omega}\sin(\omega t)`,
        text: String.raw`Когато честотата на външната сила съвпадне със собствената честота $\omega$, амплитудата нараства линейно с времето $t$.`,
      },
    ],
    examples: [
      String.raw`**Два реални корена ($\Delta > 0$)**: За $y'' - 5y' + 6y = 0$ характеристичното уравнение е $r^2 - 5r + 6 = (r - 2)(r - 3) = 0$ с корени $r_1 = 2$, $r_2 = 3$. Общото решение е **$y(t) = C_1 e^{2t} + C_2 e^{3t}$**.`,
      String.raw`**Затихващ осцилатор ($\Delta < 0$)**: За $y'' + 2y' + 5y = 0$ при $y(0) = 1$, $y'(0) = -1$ имаме $r^2 + 2r + 5 = 0 \implies r = -1 \pm 2i$. Общото решение е $e^{-t}(C_1\cos 2t + C_2\sin 2t)$. От $y(0) = 1$ следва $C_1 = 1$, а от $y'(0) = -C_1 + 2C_2 = -1$ получаваме $C_2 = 0$, следователно **$y(t) = e^{-t}\cos(2t)$**.`,
    ],
    exercises: [
      {
        question: String.raw`Реши задачата на Коши $y'' + 4y' + 4y = 0$ с начални условия $y(0) = 2$ и $y'(0) = -1$.`,
        solution: String.raw`Характеристичното уравнение е $r^2 + 4r + 4 = (r + 2)^2 = 0$ с двоен корен $r = -2$. Общото решение е $y(t) = (C_1 + C_2 t)e^{-2t}$. От $y(0) = 2$ следва $C_1 = 2$, а от $y'(0) = C_2 - 2C_1 = -1$ получаваме $C_2 = 3$. Краен отговор: **$y(t) = (2 + 3t)e^{-2t}$**.`,
      },
      {
        question: String.raw`Намери общото решение на $y'' + 9y = 0$ и частното решение при $y(0) = 0$, $y'(0) = 6$.`,
        solution: String.raw`Уравнението $r^2 + 9 = 0$ има корени $r = \pm 3i$, затова общото решение е $y(t) = C_1 \cos 3t + C_2 \sin 3t$. От $y(0) = 0 \implies C_1 = 0$ и $y'(0) = 3C_2 = 6 \implies C_2 = 2$, следователно **$y(t) = 2\sin(3t)$**.`,
      },
    ],
  },
  en: {
    title: 'Second-Order Linear ODEs & Harmonic Oscillations',
    history: String.raw`Newton’s second law $F = ma$ links force to acceleration (the **second derivative $y''$**), so springs, pendulums, bridges, and RLC circuits all obey second-order linear equations $y'' + py' + qy = 0$. In **$1743$**, **Leonhard Euler** tested the exponential trial $y = e^{rt}$ and saw that differentiation simply multiplies by $r$. Instantly the differential equation collapses into a [[mathematics/algebra/elementary/quadratic-equations|quadratic equation]] $r^2 + pr + q = 0$, whose discriminant $\Delta = p^2 - 4q$ splits all physical dynamics into underdamped oscillations, critical damping, and overdamping.`,
    notation: [
      {
        symbol: String.raw`y'' + p y' + q y = 0`,
        meaning: String.raw`**Homogeneous second-order linear ODE** with constant coefficients $p$ (damping) and $q$ (stiffness).`,
      },
      {
        symbol: String.raw`r^2 + p r + q = 0`,
        meaning: String.raw`**Characteristic equation**, obtained by substituting $y = e^{rt}$ and dividing out $e^{rt} \neq 0$.`,
      },
      {
        symbol: String.raw`W(y_1, y_2) = y_1 y_2' - y_1' y_2`,
        meaning: String.raw`**Wronskian**: the determinant certifying whether two solutions $y_1, y_2$ are linearly independent.`,
      },
      {
        symbol: String.raw`\Delta = p^2 - 4q`,
        meaning: String.raw`**Characteristic discriminant**: its sign decides between distinct real roots, a repeated root, or complex conjugate roots.`,
      },
    ],
    axiomsAndDefinitions: String.raw`Linearity of $L[y] = y'' + py' + qy$ means the solution set is a two-dimensional [[mathematics/algebra/linear/matrices/vector-spaces-and-linear-independence|vector space]]:`,
    axiomsList: [
      String.raw`**Superposition principle**: if $y_1(t)$ and $y_2(t)$ solve $y'' + py' + qy = 0$, every linear combination $y(t) = C_1 y_1(t) + C_2 y_2(t)$ is also a solution.`,
      String.raw`**Initial value problem**: initial position $y(0) = y_0$ and initial velocity $y'(0) = v_0$ uniquely determine $C_1$ and $C_2$.`,
      String.raw`**Euler’s formula for complex roots**: when $r_{1,2} = \alpha \pm i\beta$, $e^{(\alpha + i\beta)t} = e^{\alpha t}(\cos\beta t + i\sin\beta t)$ splits into real solutions $e^{\alpha t}\cos\beta t$ and $e^{\alpha t}\sin\beta t$.`,
      String.raw`**Nonhomogeneous ODE**: the general solution of $y'' + py' + qy = g(t)$ is $y_h + y_p$, the homogeneous solution plus one particular solution.`,
    ],
    theorem: String.raw`**Characteristic Equation Theorem**: The general solution of $y'' + py' + qy = 0$ is governed by $r^2 + pr + q = 0$: for $\Delta > 0$, $C_1 e^{r_1 t} + C_2 e^{r_2 t}$, for $\Delta = 0$, $(C_1 + C_2 t)e^{rt}$, and for $\Delta < 0$ ($r = \alpha \pm i\beta$), $e^{\alpha t}(C_1\cos\beta t + C_2\sin\beta t)$.`,
    proof: [
      {
        step: String.raw`Try an exponential solution $y(t) = e^{rt}$ and substitute $y' = r e^{rt}$ and $y'' = r^2 e^{rt}$ into the ODE.`,
        formula: String.raw`(r^2 + p r + q)\,e^{rt} = 0 \iff r^2 + p r + q = 0`,
        reason: String.raw`Since $e^{rt}$ never vanishes, the differential equation reduces directly to the quadratic characteristic polynomial.`,
      },
      {
        step: String.raw`When $\Delta = p^2 - 4q > 0$, the two real roots satisfy $r_1 \neq r_2$ and their Wronskian is $W(e^{r_1 t}, e^{r_2 t}) = (r_2 - r_1)e^{(r_1+r_2)t} \neq 0$.`,
        formula: String.raw`y(t) = C_1 e^{r_1 t} + C_2 e^{r_2 t} \qquad (\Delta > 0)`,
        reason: String.raw`The nonzero Wronskian proves linear independence, so $e^{r_1 t}$ and $e^{r_2 t}$ span the entire 2D solution space.`,
      },
      {
        step: String.raw`When $\Delta = 0$, the repeated root $r = -p/2$ satisfies $2r + p = 0$. Test the second solution $y_2(t) = t e^{rt}$ with $y_2' = (1 + rt)e^{rt}$ and $y_2'' = (2r + r^2 t)e^{rt}$.`,
        formula: String.raw`L[t e^{rt}] = \bigl[(r^2 + pr + q)t + (2r + p)\bigr]e^{rt} = 0 \implies y(t) = (C_1 + C_2 t)e^{rt}`,
        reason: String.raw`Both bracketed terms vanish at a double root, and $W(e^{rt}, t e^{rt}) = e^{2rt} \neq 0$ confirms independence.`,
      },
      {
        step: String.raw`When $\Delta < 0$, the roots are complex conjugates $r_{1,2} = \alpha \pm i\beta$ ($\beta = \frac{\sqrt{4q - p^2}}{2} > 0$). Take real and imaginary parts via Euler’s formula.`,
        formula: String.raw`y(t) = e^{\alpha t}(C_1 \cos\beta t + C_2 \sin\beta t) \qquad (\Delta < 0)`,
        reason: String.raw`By linearity, the real and imaginary parts of $e^{(\alpha + i\beta)t}$ are independent real solutions with Wronskian $\beta e^{2\alpha t} \neq 0$.`,
      },
    ],
    keyProperties: [
      {
        title: 'Undamped Harmonic Oscillator ($p = 0,\ q = \omega^2$)',
        formula: String.raw`y'' + \omega^2 y = 0 \implies y(t) = A\cos(\omega t - \varphi)`,
        text: String.raw`Purely imaginary roots $r = \pm i\omega$ produce eternal oscillation with period $T = \frac{2\pi}{\omega}$.`,
      },
      {
        title: 'Three Physical Damping Regimes',
        formula: String.raw`p^2 < 4q \text{ (underdamped)},\quad p^2 = 4q \text{ (critical)},\quad p^2 > 4q \text{ (overdamped)}`,
        text: String.raw`Car shock absorbers target critical damping $p = 2\sqrt{q}$ to settle fastest without bouncing.`,
      },
      {
        title: 'Asymptotic Stability ($p > 0,\ q > 0$)',
        formula: String.raw`\operatorname{Re}(r_1) < 0 \text{ and } \operatorname{Re}(r_2) < 0 \implies \lim_{t\to\infty} y(t) = 0`,
        text: String.raw`Whenever both roots lie in the left half-plane, every trajectory decays smoothly back to equilibrium.`,
      },
      {
        title: 'Resonance Under Periodic Forcing',
        formula: String.raw`y'' + \omega^2 y = \cos(\omega t) \implies y_p(t) = \frac{t}{2\omega}\sin(\omega t)`,
        text: String.raw`Driving an undamped oscillator at its natural frequency $\omega$ makes amplitude grow linearly in $t$.`,
      },
    ],
    examples: [
      String.raw`**Distinct real roots ($\Delta > 0$)**: For $y'' - 5y' + 6y = 0$, the characteristic equation $r^2 - 5r + 6 = (r - 2)(r - 3) = 0$ gives $r_1 = 2,\ r_2 = 3$, so **$y(t) = C_1 e^{2t} + C_2 e^{3t}$**.`,
      String.raw`**Damped oscillator ($\Delta < 0$)**: For $y'' + 2y' + 5y = 0$ with $y(0) = 1$, $y'(0) = -1$, we find $r = -1 \pm 2i$, so $y(t) = e^{-t}(C_1\cos 2t + C_2\sin 2t)$. Matching $y(0) = 1 \implies C_1 = 1$ and $y'(0) = -C_1 + 2C_2 = -1 \implies C_2 = 0$ yields **$y(t) = e^{-t}\cos(2t)$**.`,
    ],
    exercises: [
      {
        question: String.raw`Solve the initial value problem $y'' + 4y' + 4y = 0$ with $y(0) = 2$ and $y'(0) = -1$.`,
        solution: String.raw`The characteristic polynomial $(r + 2)^2 = 0$ has double root $r = -2$, giving $y(t) = (C_1 + C_2 t)e^{-2t}$. Using $y(0) = 2 \implies C_1 = 2$ and $y'(0) = C_2 - 2C_1 = -1 \implies C_2 = 3$ gives **$y(t) = (2 + 3t)e^{-2t}$**.`,
      },
      {
        question: String.raw`Find the general solution of $y'' + 9y = 0$ and the particular solution with $y(0) = 0$, $y'(0) = 6$.`,
        solution: String.raw`From $r^2 + 9 = 0 \implies r = \pm 3i$, the general solution is $y(t) = C_1\cos 3t + C_2\sin 3t$. Then $y(0) = 0 \implies C_1 = 0$ and $y'(0) = 3C_2 = 6 \implies C_2 = 2$, so **$y(t) = 2\sin(3t)$**.`,
      },
    ],
  },
  interactive: {
    type: 'second-order-ode-lab',
    title: {
      bg: 'Интерактивна лаборатория: затихващ осцилатор и корени на характеристичното уравнение',
      en: 'Interactive Lab: Damped Oscillator & Characteristic Roots',
    },
    intro: {
      bg: 'Настройвайте затихването p и еластичността q в y″ + py′ + qy = 0, за да видите едновременно разположението на корените r₁, r₂ в комплексната равнина и формата на решението y(t).',
      en: 'Adjust damping p and stiffness q in y″ + py′ + qy = 0 to watch the characteristic roots r₁, r₂ move in the complex plane alongside the solution curve y(t).',
    },
  },
};
