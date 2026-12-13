// Lesson: Ordinary Differential Equations (BG + EN, clear human language)
export default {
  meta: {
    id: 'ordinary-differential-equations',
    order: 5,
    year: 1690,
    yearLabel: { bg: '1690 г.', en: '1690' },
    figure: { bg: 'Якоб Бернули', en: 'Jacob Bernoulli' },
    timelineNote: {
      bg: 'Якоб Бернули решава първите диференциални уравнения чрез разделяне на променливите и въвежда термина „интеграл“.',
      en: 'Jacob Bernoulli solves the first differential equations by separation of variables and coins the term "integral".',
    },
    historyImage: {
      wikiTitle: 'Jacob_Bernoulli',
      caption: {
        bg: 'Якоб Бернули (1654 - 1705), един от създателите на теорията на диференциалните уравнения',
        en: 'Jacob Bernoulli (1654 - 1705), pioneer of differential equations and separation of variables',
      },
    },
    prerequisites: [
      'mathematics/analysis/differential/derivatives',
      'mathematics/analysis/integral/indefinite-integrals-and-techniques',
    ],
    next: ['mathematics/analysis/differential/multivariable-calculus-and-gradients'],
  },
  bg: {
    title: 'Обикновени диференциални уравнения',
    history: String.raw`Природата рядко задава готова формула за положението на комета след пет години или за температурата на течност след десет минути. Вместо това тя задава правилото за **моментната промяна**: колкото по-голяма е температурната разлика със стаята, толкова по-бързо протича охлаждането, колкото по-многобройна е една популация, толкова по-бързо нараства. Записано с [[mathematics/analysis/differential/derivatives|производна]], неизвестното вече не е число, а цяла функция $y(t)$, свързана със своята скорост $y'(t)$, това се нарича **диференциално уравнение**. Още през **$1690$ г.** Якоб Бернули и Готфрид Лайбниц откриват метода за разделяне на променливите, а Леонард Ойлер създава числения метод за приближено решаване стъпка по стъпка.`,
    notation: [
      {
        symbol: String.raw`\frac{dy}{dt} = f(t, y)`,
        meaning: String.raw`**Обикновено диференциално уравнение** (**ОДУ**) от първи ред: във всяка точка $(t, y)$ задава наклона, с който се променя неизвестната функция $y(t)$.`,
      },
      {
        symbol: String.raw`y(t_0) = y_0`,
        meaning: String.raw`**Начално условие**: стойността на функцията в началния момент $t_0$, която определя една конкретна крива от общото семейство решения.`,
      },
      {
        symbol: String.raw`k`,
        meaning: String.raw`**Коефициент на растеж или разпад**: при $k > 0$ величината нараства експоненциално, а при $k < 0$ затихва към нула.`,
      },
      {
        symbol: String.raw`K`,
        meaning: String.raw`**Капацитет на средата** в логистичния модел, горната граница, към която клони популацията при ограничени ресурси.`,
      },
      {
        symbol: String.raw`h`,
        meaning: String.raw`**Стъпка по времето** в числения метод на Ойлер ($y_{n+1} = y_n + h \cdot f(t_n, y_n)$).`,
      },
      {
        symbol: String.raw`\omega`,
        meaning: String.raw`Гръцката буква „омега“: **ъгловата честота** на трептене в уравнението $y'' + \omega^2 y = 0$.`,
      },
    ],
    axiomsAndDefinitions: String.raw`Всяко диференциално уравнение задава **поле от посоки** в равнината $(t, y)$, а всяко **решение** $y(t)$ е гладка крива, която следва тези допирателни наклони:`,
    axiomsList: [
      String.raw`**Ред на уравнението**: определя се от най-високата производна в него, уравнение с $y'$ е от **първи ред**, а с $y''$ е от **втори ред**.`,
      String.raw`**Общо и частно решение**: **общото решение** съдържа свободна константа $C$ и описва цялото семейство криви, докато **частното решение** удовлетворява зададеното начално условие $y(t_0) = y_0$.`,
      String.raw`**Разделяне на променливите**: когато уравнението има вида $\frac{dy}{dt} = g(t)\,h(y)$, разделяме множителите с $y$ отляво и тези с $t$ отдясно, след което прилагаме [[mathematics/analysis/integral/indefinite-integrals-and-techniques|неопределено интегриране]]: $\int \frac{dy}{h(y)} = \int g(t)\,dt$.`,
      String.raw`**Неограничен и логистичен растеж**: уравнението $y' = ky$ дава $y(t) = y_0 e^{kt}$, докато логистичното уравнение $y' = ky\left(1 - \frac{y}{K}\right)$ описва растеж, който плавно се приближава към капацитета $K$.`,
    ],
    theorem: String.raw`**Закон на експоненциалния растеж и разпад**: ако скоростта на промяна на величината $y(t)$ е пропорционална на самата величина ($\frac{dy}{dt} = k y$) с начално условие $y(0) = y_0$, то единственото решение на задачата е $y(t) = y_0 e^{kt}$.`,
    proof: [
      {
        step: String.raw`Ако началната стойност е нула ($y_0 = 0$), постоянната функция $y(t) = 0$ удовлетворява уравнението. За $y \neq 0$ разделяме променливите: прехвърляме $y$ отляво и $dt$ отдясно.`,
        formula: String.raw`\frac{1}{y}\,dy = k\,dt`,
        reason: String.raw`В лявата страна участва само зависимата променлива $y$, а в дясната, само независимата променлива $t$.`,
      },
      {
        step: String.raw`Интегрираме двете страни на равенството, като използваме [[mathematics/arithmetic/real/logarithms|естествения логаритъм]] отляво.`,
        formula: String.raw`\int \frac{1}{y}\,dy = \int k\,dt \implies \ln|y| = kt + C_1`,
        reason: String.raw`Първообразната на $\frac{1}{y}$ е $\ln|y|$, а на константата $k$ е $kt$, като обединяваме интеграционните константи в $C_1$.`,
      },
      {
        step: String.raw`Повдигаме основата $e$ на степен лявата и дясната страна, като използваме $e^{\ln|y|} = |y|$ и $e^{a + b} = e^a \cdot e^b$.`,
        formula: String.raw`|y| = e^{kt + C_1} = e^{C_1} \cdot e^{kt} \implies y(t) = C e^{kt}`,
        reason: String.raw`Понеже $e^{C_1} > 0$, означаваме $\pm e^{C_1}$ с единна константа $C$, като $C = 0$ обхваща и тривиалното решение $y(t) = 0$.`,
      },
      {
        step: String.raw`Определяме константата $C$ чрез началното условие $y(0) = y_0$.`,
        formula: String.raw`y(0) = C \cdot e^{k \cdot 0} = C \cdot 1 = y_0 \implies C = y_0`,
        reason: String.raw`Оттук получаваме частното решение $y(t) = y_0 e^{kt}$.`,
      },
      {
        step: String.raw`Проверяваме решението чрез диференциране с [[mathematics/analysis/differential/differentiation-rules-and-chain-rule|верижното правило]].`,
        formula: String.raw`y'(t) = (y_0 e^{kt})' = y_0 \cdot k e^{kt} = k \cdot y(t)`,
        reason: String.raw`Функцията удовлетворява както диференциалното уравнение, така и условието $y(0) = y_0$.`,
      },
    ],
    keyProperties: [
      {
        title: 'Поле от посоки',
        formula: String.raw`\text{наклон в } (t, y) = f(t, y)`,
        text: String.raw`Дори когато едно уравнение няма решение в елементарни функции, чертежът на допирателните отсечки с наклон $f(t, y)$ показва хода на решенията.`,
      },
      {
        title: 'Закон на Нютон за охлаждането',
        formula: String.raw`\frac{dT}{dt} = -k(T - T_{\text{стая}}) \implies T(t) = T_{\text{стая}} + (T_0 - T_{\text{стая}})e^{-kt}`,
        text: String.raw`При голяма температурна разлика охлаждането е бързо, а с приближаването към стайната температура процесът се забавя експоненциално.`,
      },
      {
        title: 'Числен метод на Ойлер',
        formula: String.raw`y_{n+1} = y_n + h \cdot f(t_n, y_n)`,
        text: String.raw`Преместваме се с малка стъпка $h$ по допирателната в текущата точка, преизчисляваме наклона и повтаряме процедурата за числено моделиране.`,
      },
      {
        title: 'Равновесни точки',
        formula: String.raw`f(y^*) = 0 \implies y(t) = y^*`,
        text: String.raw`Там, където скоростта на промяна е **$0$**, решението остава постоянно, например популация, достигнала капацитета $K$ на средата.`,
      },
    ],
    examples: [
      String.raw`Решаваме $\frac{dy}{dt} = 2t y$ при начално условие $y(0) = 3$. Разделяме променливите: $\frac{dy}{y} = 2t\,dt$. Интегрираме двете страни: $\ln|y| = t^2 + C_1 \implies y(t) = C e^{t^2}$. От $y(0) = C e^0 = 3$ намираме $C =$ **$3$**, следователно $y(t) =$ **$3e^{t^2}$**.`,
      String.raw`Напитка с температура **$90^\circ\text{C}$** изстива в стая с **$20^\circ\text{C}$** (начална разлика **$70^\circ$**) при коефициент $k = 0.1\text{ min}^{-1}$. По закона на Нютон $T(t) = 20 + 70e^{-0.1t}$. След **$10$ минути** температурата е $T(10) = 20 + 70e^{-1} \approx 20 + 25.8 =$ **$45.8^\circ\text{C}$**.`,
    ],
    exercises: [
      {
        question: String.raw`Намери решението на $\frac{dy}{dt} = -3y$, което удовлетворява началното условие $y(0) = 5$.`,
        solution: String.raw`Уравнението описва експоненциален разпад с $k =$ **$-3$** и начална стойност $y_0 =$ **$5$**. По доказаната формула получаваме **$y(t) = 5e^{-3t}$** (проверка: $y'(t) = -15e^{-3t} = -3y(t)$ и $y(0) = 5$).`,
      },
      {
        question: String.raw`Реши уравнението $\frac{dy}{dx} = \frac{x}{y}$ чрез разделяне на променливите, ако $y(0) = 2$.`,
        solution: String.raw`Умножаваме на кръст, за да съберем $y$ отляво и $x$ отдясно: $y\,dy = x\,dx$. Интегрираме: $\frac{y^2}{2} = \frac{x^2}{2} + C$, или $y^2 = x^2 + 2C$. Заместваме $x = 0, y = 2$: $4 = 0 + 2C \implies 2C =$ **$4$**. Понеже $y(0) = 2 > 0$, избираме положителния корен: **$y(x) = \sqrt{x^2 + 4}$**.`,
      },
    ],
  },
  en: {
    title: 'Ordinary Differential Equations',
    history: String.raw`Physics and biology rarely hand us an explicit formula telling where a comet will be in five years or how warm a liquid will be in ten minutes. Instead, nature specifies the rule of **instantaneous change**: the larger the temperature gap with a room, the faster cooling occurs, the larger a colony, the faster it grows. Written with a [[mathematics/analysis/differential/derivatives|derivative]], the unknown is no longer a number but an entire function $y(t)$ linked to its own rate $y'(t)$, a **differential equation**. In **$1690$**, Jacob Bernoulli and Gottfried Leibniz introduced separation of variables, and Leonhard Euler later devised the step-by-step numerical method for tracing solutions.`,
    notation: [
      {
        symbol: String.raw`\frac{dy}{dt} = f(t, y)`,
        meaning: String.raw`A first-order **ordinary differential equation** (**ODE**): at each point $(t, y)$ it assigns the slope at which the unknown function $y(t)$ changes.`,
      },
      {
        symbol: String.raw`y(t_0) = y_0`,
        meaning: String.raw`**Initial condition**: the starting value at time $t_0$ that selects one specific curve from the general solution family.`,
      },
      {
        symbol: String.raw`k`,
        meaning: String.raw`**Growth or decay rate constant**: $k > 0$ yields exponential growth, while $k < 0$ yields exponential decay toward zero.`,
      },
      {
        symbol: String.raw`K`,
        meaning: String.raw`**Carrying capacity** in the logistic model, the upper bound approached by a population under limited resources.`,
      },
      {
        symbol: String.raw`h`,
        meaning: String.raw`**Step size** in Euler's numerical method ($y_{n+1} = y_n + h \cdot f(t_n, y_n)$).`,
      },
      {
        symbol: String.raw`\omega`,
        meaning: String.raw`Greek letter "omega": the **angular frequency** of oscillation in $y'' + \omega^2 y = 0$.`,
      },
    ],
    axiomsAndDefinitions: String.raw`A differential equation defines a **slope field** in the $(t, y)$-plane, and each **solution** $y(t)$ is a smooth curve tangent to those local slopes:`,
    axiomsList: [
      String.raw`**Order of the equation**: determined by the highest derivative present, containing only $y'$ means **first-order**, whereas $y''$ makes it **second-order**.`,
      String.raw`**General vs. particular solution**: the **general solution** includes a free constant $C$ representing all solution curves, while the **particular solution** satisfies the given initial condition $y(t_0) = y_0$.`,
      String.raw`**Separation of variables**: when an equation factors as $\frac{dy}{dt} = g(t)\,h(y)$, group $y$-terms on the left and $t$-terms on the right, then apply [[mathematics/analysis/integral/indefinite-integrals-and-techniques|indefinite integration]]: $\int \frac{dy}{h(y)} = \int g(t)\,dt$.`,
      String.raw`**Exponential and logistic growth**: $y' = ky$ yields $y(t) = y_0 e^{kt}$, whereas the logistic equation $y' = ky\left(1 - \frac{y}{K}\right)$ models growth that smoothly levels off at capacity $K$.`,
    ],
    theorem: String.raw`**Exponential Growth and Decay Law**: if the rate of change of a quantity $y(t)$ is proportional to its current value ($\frac{dy}{dt} = k y$) with initial value $y(0) = y_0$, then the unique solution is $y(t) = y_0 e^{kt}$.`,
    proof: [
      {
        step: String.raw`If the initial value is zero ($y_0 = 0$), the constant function $y(t) = 0$ solves the equation. For $y \neq 0$, separate the variables by moving $y$ to the left and $dt$ to the right.`,
        formula: String.raw`\frac{1}{y}\,dy = k\,dt`,
        reason: String.raw`Only the dependent variable $y$ appears on the left, and only the independent variable $t$ appears on the right.`,
      },
      {
        step: String.raw`Integrate both sides, using the [[mathematics/arithmetic/real/logarithms|natural logarithm]] on the left.`,
        formula: String.raw`\int \frac{1}{y}\,dy = \int k\,dt \implies \ln|y| = kt + C_1`,
        reason: String.raw`An antiderivative of $\frac{1}{y}$ is $\ln|y|$ and of $k$ is $kt$, combining both constants into $C_1$.`,
      },
      {
        step: String.raw`Exponentiate both sides with base $e$, applying $e^{\ln|y|} = |y|$ and $e^{a + b} = e^a \cdot e^b$.`,
        formula: String.raw`|y| = e^{kt + C_1} = e^{C_1} \cdot e^{kt} \implies y(t) = C e^{kt}`,
        reason: String.raw`Because $e^{C_1} > 0$, we write $\pm e^{C_1}$ as a single constant $C$, where $C = 0$ also covers the zero solution $y(t) = 0$.`,
      },
      {
        step: String.raw`Determine $C$ from the initial condition $y(0) = y_0$.`,
        formula: String.raw`y(0) = C \cdot e^{k \cdot 0} = C \cdot 1 = y_0 \implies C = y_0`,
        reason: String.raw`This yields the particular solution $y(t) = y_0 e^{kt}$.`,
      },
      {
        step: String.raw`Verify the result by differentiating with the [[mathematics/analysis/differential/differentiation-rules-and-chain-rule|chain rule]].`,
        formula: String.raw`y'(t) = (y_0 e^{kt})' = y_0 \cdot k e^{kt} = k \cdot y(t)`,
        reason: String.raw`The function satisfies both the differential equation and $y(0) = y_0$.`,
      },
    ],
    keyProperties: [
      {
        title: 'Slope field',
        formula: String.raw`\text{slope at } (t, y) = f(t, y)`,
        text: String.raw`Even when an ODE has no elementary closed-form formula, plotting short line segments with slope $f(t, y)$ reveals the behavior of all trajectories.`,
      },
      {
        title: 'Newton’s Law of Cooling',
        formula: String.raw`\frac{dT}{dt} = -k(T - T_{\text{room}}) \implies T(t) = T_{\text{room}} + (T_0 - T_{\text{room}})e^{-kt}`,
        text: String.raw`Cooling is fastest when the temperature difference is large and slows exponentially as $T(t)$ approaches room temperature.`,
      },
      {
        title: 'Euler’s numerical method',
        formula: String.raw`y_{n+1} = y_n + h \cdot f(t_n, y_n)`,
        text: String.raw`Advance by a small step $h$ along the tangent slope at the current point, recompute the slope, and repeat to approximate the trajectory numerically.`,
      },
      {
        title: 'Equilibrium solutions',
        formula: String.raw`f(y^*) = 0 \implies y(t) = y^*`,
        text: String.raw`Wherever the rate of change equals **$0$**, the solution remains constant, such as a population resting at carrying capacity $K$.`,
      },
    ],
    examples: [
      String.raw`Solve $\frac{dy}{dt} = 2t y$ with initial condition $y(0) = 3$. Separating variables gives $\frac{dy}{y} = 2t\,dt$. Integrating yields $\ln|y| = t^2 + C_1 \implies y(t) = C e^{t^2}$. Since $y(0) = C = 3$, we have $C =$ **$3$** and $y(t) =$ **$3e^{t^2}$**.`,
      String.raw`A drink starts at **$90^\circ\text{C}$** in a **$20^\circ\text{C}$** room (initial difference **$70^\circ$**) with $k = 0.1\,\text{min}^{-1}$. By Newton's law, $T(t) = 20 + 70e^{-0.1t}$. After **$10$ minutes**, $T(10) = 20 + 70e^{-1} \approx 20 + 25.8 =$ **$45.8^\circ\text{C}$**.`,
    ],
    exercises: [
      {
        question: String.raw`Find the solution to $\frac{dy}{dt} = -3y$ satisfying the initial condition $y(0) = 5$.`,
        solution: String.raw`This represents exponential decay with $k =$ **$-3$** and initial value $y_0 =$ **$5$**. Applying our formula directly gives **$y(t) = 5e^{-3t}$** (check: $y'(t) = -15e^{-3t} = -3y(t)$ and $y(0) = 5$).`,
      },
      {
        question: String.raw`Solve $\frac{dy}{dx} = \frac{x}{y}$ by separation of variables given $y(0) = 2$.`,
        solution: String.raw`Cross-multiplying gives $y\,dy = x\,dx$. Integrating both sides yields $\frac{y^2}{2} = \frac{x^2}{2} + C$, or $y^2 = x^2 + 2C$. Substituting $x = 0, y = 2$ gives $4 = 0 + 2C \implies 2C =$ **$4$**. Since $y(0) = 2 > 0$, we take the positive square root: **$y(x) = \sqrt{x^2 + 4}$**.`,
      },
    ],
  },
  interactive: {
    type: 'ode-flow-lab',
    title: {
      bg: 'Живо поле от посоки и траектории на ОДУ',
      en: 'Live ODE slope field and animated flow trajectories',
    },
    intro: {
      bg: String.raw`Избери диференциален модел, нагласи скоростта $k$ и началната стойност $y_0$, и пусни анимацията, за да наблюдаваш как частиците се носят по полето от посоки редом с точното решение и стъпките на Ойлер.`,
      en: String.raw`Choose a differential model, tune the rate $k$ and initial value $y_0$, and run the animation to watch tracer particles stream through the slope field alongside the exact curve and Euler steps.`,
    },
  },
};
