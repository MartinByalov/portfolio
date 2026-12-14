export default {
  meta: {
    id: 'polar-coordinates-and-parametric-curves',
    order: 7,
    year: 1694,
    mathematician: { bg: 'Якоб Бернули', en: 'Jacob Bernoulli' },
    historyImage: {
      wikiTitle: 'Jakob_Bernoulli',
      caption: {
        bg: 'Якоб Бернули (1654 - 1705), систематизирал полярните координати и описал спирали и лемниската през 1694 г.',
        en: 'Jacob Bernoulli (1654 - 1705), who systematized polar coordinates and described spirals and the lemniscate in 1694.',
      },
    },
    prerequisites: [
      'mathematics/geometry/analytic/coordinate-plane',
      'mathematics/geometry/trigonometry/sine-and-cosine',
      'mathematics/analysis/integral/definite-integrals',
    ],
    next: [],
  },
  bg: {
    title: 'Полярни координати и параметрични криви',
    history: String.raw`В декартовата равнина описваме точка чрез две перпендикулярни отсечки $x$ и $y$, но природата често се движи по кръгове, спирали и орбити. През **$1694$ г.** швейцарският математик **Якоб Бернули** въвежда системно **полярните координати**, в които всяка точка се задава с разстояние $r$ от полюса и ъгъл $\theta$. С тях сложни уравнения на спирали, кардиоиди, рози и лемнискатата на Бернули се свиват до един ред. Заедно с **параметричните криви** $(x(t), y(t))$, този език описва траекториите на планетите, радиолокаторите, зъбните колела и компютърната графика.`,
    notation: [
      {
        symbol: String.raw`(r, \theta)`,
        meaning: String.raw`**Полярни координати**: $r$ е разстоянието от началото (полюса), а $\theta$ е ъгълът спрямо положителната полуос $Ox$.`,
      },
      {
        symbol: String.raw`x = r\cos\theta,\quad y = r\sin\theta`,
        meaning: String.raw`**Преход към декартови координати**: превръща полярната двойка $(r, \theta)$ в координати $(x, y)$.`,
      },
      {
        symbol: String.raw`r = \sqrt{x^2 + y^2},\quad \tan\theta = \frac{y}{x}`,
        meaning: String.raw`**Обратен преход**: определя радиуса и ъгъла по дадени декартови координати $(x, y)$.`,
      },
      {
        symbol: String.raw`A = \frac{1}{2}\int_{\alpha}^{\beta} r(\theta)^2\,d\theta`,
        meaning: String.raw`**Лице в полярни координати**: сумира тънки кръгови сектори с радиус $r(\theta)$ и ъгъл $d\theta$.`,
      },
    ],
    axiomsAndDefinitions: String.raw`Вместо да изразяваме $y$ директно като функция на $x$, задаваме кривата чрез ъгъл $\theta$ или време $t$:`,
    axiomsList: [
      String.raw`**Полярно уравнение $r = f(\theta)$**: за всеки ъгъл $\theta$ лъчът от началото се проточва на дължина $r(\theta)$. Така окръжност с радиус $R$ е просто **$r = R$**.`,
      String.raw`**Класически полярни криви**: кардиоида **$r = a(1 + \cos\theta)$**, роза **$r = a\cos(k\theta)$** и архимедова спирала **$r = a\theta$**.`,
      String.raw`**Параметрично задаване**: двете координати зависят от общ параметър $t$, като $(x(t), y(t))$ описва точната позиция на движеща се точка в момент $t$.`,
      String.raw`**Кръгов сектор като елемент на лице**: тънък клин между ъгли $\theta$ и $\theta + \Delta\theta$ има лице **$\Delta A \approx \frac{1}{2}r(\theta)^2\Delta\theta$**.`,
    ],
    theorem: String.raw`**Теорема за лице в полярни координати**: ако $r = f(\theta)$ е непрекъсната и неотрицателна функция върху $[\alpha, \beta]$ с $0 < \beta - \alpha \le 2\pi$, то лицето на сектора, ограничен от кривата и лъчите $\theta = \alpha$, $\theta = \beta$, е **$A = \frac{1}{2}\int_{\alpha}^{\beta} r(\theta)^2\,d\theta$**.`,
    proof: [
      {
        step: String.raw`**Стъпка 1 (Разделяне на ъглови сектори)**: разделяме интервала $[\alpha, \beta]$ на $n$ равни подинтервала с ширина $\Delta\theta = \frac{\beta - \alpha}{n}$.`,
        formula: String.raw`\alpha = \theta_0 < \theta_1 < \dots < \theta_n = \beta`,
        reason: String.raw`Всяка тънка ивица между лъчите $\theta_{i-1}$ и $\theta_i$ е почти кръгов сектор.`,
      },
      {
        step: String.raw`**Стъпка 2 (Лице на един кръгов сектор)**: кръгов сектор с радиус $R$ и централен ъгъл $\Delta\theta$ заема част $\frac{\Delta\theta}{2\pi}$ от целия кръг $\pi R^2$.`,
        formula: String.raw`A_{\text{сектор}} = \frac{\Delta\theta}{2\pi}\cdot \pi R^2 = \frac{1}{2}R^2\Delta\theta`,
        reason: String.raw`Множителят $\frac{1}{2}$ идва от съкращаването на $\pi$ и формата на триъгълния клин.`,
      },
      {
        step: String.raw`**Стъпка 3 (Сума на Риман)**: избираме представителен ъгъл $\theta_i^*$ във всеки подинтервал и сумираме лицата на всички $n$ сектора.`,
        formula: String.raw`A \approx \sum_{i=1}^{n} \frac{1}{2} r(\theta_i^*)^2\,\Delta\theta`,
        reason: String.raw`Понеже $r(\theta)$ е непрекъсната, грешката във всеки сектор клони към нула по-бързо от $\Delta\theta$.`,
      },
      {
        step: String.raw`**Стъпка 4 (Граничен преход)**: при $n \to \infty$ римановата сума клони към [[mathematics/analysis/integral/definite-integrals|определения интеграл]].`,
        formula: String.raw`A = \lim_{n \to \infty} \sum_{i=1}^{n} \frac{1}{2}r(\theta_i^*)^2\,\Delta\theta = \frac{1}{2}\int_{\alpha}^{\beta} r(\theta)^2\,d\theta`,
        reason: String.raw`Това дава точната формула за лице на произволна полярна област.`,
      },
    ],
    keyProperties: [
      {
        title: 'Брой листа на полярната роза',
        formula: String.raw`r = a\cos(k\theta) \implies \begin{cases} k \text{ листа}, & k \text{ нечетно} \\ 2k \text{ листа}, & k \text{ четно} \end{cases}`,
        text: String.raw`При нечетно $k$ кривата проследява листата си два пъти за $\theta \in [0, 2\pi]$, затова остават $k$ листа, а при четно $k$ листата са точно $2k$.`,
      },
      {
        title: 'Лице на кардиоидата',
        formula: String.raw`r = a(1 + \cos\theta) \implies A = \frac{3}{2}\pi a^2`,
        text: String.raw`Лицето на кардиоидата е точно $1.5$ пъти лицето на окръжността с радиус $a$.`,
      },
      {
        title: 'Дължина на параметрична крива',
        formula: String.raw`L = \int_{t_1}^{t_2} \sqrt{\left(\frac{dx}{dt}\right)^2 + \left(\frac{dy}{dt}\right)^2}\,dt`,
        text: String.raw`Дължината на дъгата е интегралът от модула на вектора на скоростта по времето.`,
      },
      {
        title: 'Циклоида на търкалящо се колело',
        formula: String.raw`x(t) = R(t - \sin t),\quad y(t) = R(1 - \cos t)`,
        text: String.raw`Една арка на циклоидата има лице точно $3\pi R^2$ и решава задачата за брахистохроната (най-бързото спускане).`,
      },
    ],
    examples: [
      String.raw`**Преход от полярни към декартови координати**: за точката $(r, \theta) = (4, \frac{\pi}{3})$ имаме $x = 4\cos\frac{\pi}{3} = 4 \cdot \frac{1}{2} =$ **$2$** и $y = 4\sin\frac{\pi}{3} = 4 \cdot \frac{\sqrt{3}}{2} =$ **$2\sqrt{3}$**.`,
      String.raw`**Лице на кардиоидата $r = 2(1 + \cos\theta)$**: прилагаме $A = \frac{1}{2}\int_0^{2\pi} 4(1 + 2\cos\theta + \cos^2\theta)\,d\theta = 2\left(2\pi + 0 + \pi\right) =$ **$6\pi$**.`,
    ],
    exercises: [
      {
        question: String.raw`Намери полярните координати $(r, \theta)$ с $r > 0$ и $\theta \in [0, 2\pi)$ на декартовата точка $(-3, 3)$.`,
        solution: String.raw`Радиусът е $r = \sqrt{(-3)^2 + 3^2} = \sqrt{18} = 3\sqrt{2}$. Точката е във втори квадрант с $\tan\theta = -1$, следователно **$(r, \theta) = \left(3\sqrt{2}, \frac{3\pi}{4}\right)$**.`,
      },
      {
        question: String.raw`Пресметни общото лице вътре в четирилистната роза $r = 2\cos(2\theta)$ за $\theta \in [0, 2\pi]$.`,
        solution: String.raw`По формулата за полярно лице $A = \frac{1}{2}\int_0^{2\pi} 4\cos^2(2\theta)\,d\theta = 2\int_0^{2\pi} \frac{1 + \cos(4\theta)}{2}\,d\theta = 2 \cdot \pi =$ **$2\pi$**.`,
      },
    ],
  },
  en: {
    title: 'Polar Coordinates & Parametric Curves',
    history: String.raw`Cartesian coordinates locate a point by two perpendicular distances $x$ and $y$, yet nature moves in circles, spirals, and orbits. In **$1694$**, the Swiss mathematician **Jacob Bernoulli** systematically developed **polar coordinates**, naming every point by its distance $r$ from the pole and its angle $\theta$. Equations for spirals, cardioids, roses, and Bernoulli’s lemniscate collapse to a single line. Paired with **parametric curves** $(x(t), y(t))$, this language describes planetary motion, radar sweeps, gear profiles, and computer graphics.`,
    notation: [
      {
        symbol: String.raw`(r, \theta)`,
        meaning: String.raw`**Polar coordinates**: $r$ is the distance from the origin (pole) and $\theta$ is the angle from the positive $x$-axis.`,
      },
      {
        symbol: String.raw`x = r\cos\theta,\quad y = r\sin\theta`,
        meaning: String.raw`**Polar to Cartesian conversion**: converts a polar pair $(r, \theta)$ into rectangular coordinates $(x, y)$.`,
      },
      {
        symbol: String.raw`r = \sqrt{x^2 + y^2},\quad \tan\theta = \frac{y}{x}`,
        meaning: String.raw`**Cartesian to polar conversion**: recovers radius and angle from rectangular coordinates $(x, y)$.`,
      },
      {
        symbol: String.raw`A = \frac{1}{2}\int_{\alpha}^{\beta} r(\theta)^2\,d\theta`,
        meaning: String.raw`**Polar area formula**: sums thin circular sectors of radius $r(\theta)$ and angle $d\theta$.`,
      },
    ],
    axiomsAndDefinitions: String.raw`Instead of expressing $y$ directly as a function of $x$, we describe a curve by angle $\theta$ or time $t$:`,
    axiomsList: [
      String.raw`**Polar equation $r = f(\theta)$**: along each ray at angle $\theta$, plot a point at radius $r(\theta)$. A circle of radius $R$ becomes simply **$r = R$**.`,
      String.raw`**Classic polar curves**: the cardioid **$r = a(1 + \cos\theta)$**, the rose **$r = a\cos(k\theta)$**, and the Archimedean spiral **$r = a\theta$**.`,
      String.raw`**Parametric form**: both coordinates depend on a shared parameter $t$, so $(x(t), y(t))$ tracks the exact position of a moving particle at time $t$.`,
      String.raw`**Sector area element**: a thin wedge between angles $\theta$ and $\theta + \Delta\theta$ has area **$\Delta A \approx \frac{1}{2}r(\theta)^2\Delta\theta$**.`,
    ],
    theorem: String.raw`**Polar Area Theorem**: if $r = f(\theta)$ is continuous and nonnegative on $[\alpha, \beta]$ with $0 < \beta - \alpha \le 2\pi$, the area swept between the curve and the rays $\theta = \alpha$ and $\theta = \beta$ is **$A = \frac{1}{2}\int_{\alpha}^{\beta} r(\theta)^2\,d\theta$**.`,
    proof: [
      {
        step: String.raw`**Step 1 (Partition into angular wedges)**: divide $[\alpha, \beta]$ into $n$ equal subintervals of width $\Delta\theta = \frac{\beta - \alpha}{n}$.`,
        formula: String.raw`\alpha = \theta_0 < \theta_1 < \dots < \theta_n = \beta`,
        reason: String.raw`Each thin slice between rays $\theta_{i-1}$ and $\theta_i$ is closely approximated by a circular sector.`,
      },
      {
        step: String.raw`**Step 2 (Area of a circular sector)**: a sector of radius $R$ and central angle $\Delta\theta$ occupies fraction $\frac{\Delta\theta}{2\pi}$ of the full disk $\pi R^2$.`,
        formula: String.raw`A_{\text{sector}} = \frac{\Delta\theta}{2\pi}\cdot \pi R^2 = \frac{1}{2}R^2\Delta\theta`,
        reason: String.raw`The factor $\frac{1}{2}$ reflects the triangular shape of a narrow wedge.`,
      },
      {
        step: String.raw`**Step 3 (Riemann sum)**: pick a sample angle $\theta_i^*$ in each subinterval and sum all $n$ sectors.`,
        formula: String.raw`A \approx \sum_{i=1}^{n} \frac{1}{2} r(\theta_i^*)^2\,\Delta\theta`,
        reason: String.raw`By continuity of $r(\theta)$, the error in each wedge shrinks faster than $\Delta\theta$.`,
      },
      {
        step: String.raw`**Step 4 (Take the limit)**: as $n \to \infty$, the Riemann sum converges to the [[mathematics/analysis/integral/definite-integrals|definite integral]].`,
        formula: String.raw`A = \lim_{n \to \infty} \sum_{i=1}^{n} \frac{1}{2}r(\theta_i^*)^2\,\Delta\theta = \frac{1}{2}\int_{\alpha}^{\beta} r(\theta)^2\,d\theta`,
        reason: String.raw`This establishes the exact polar area integral.`,
      },
    ],
    keyProperties: [
      {
        title: 'Petal count of a polar rose',
        formula: String.raw`r = a\cos(k\theta) \implies \begin{cases} k \text{ petals}, & k \text{ odd} \\ 2k \text{ petals}, & k \text{ even} \end{cases}`,
        text: String.raw`For odd $k$ the curve traces each petal twice over $[0, 2\pi]$ leaving $k$ petals, whereas even $k$ produces $2k$ distinct petals.`,
      },
      {
        title: 'Area of the cardioid',
        formula: String.raw`r = a(1 + \cos\theta) \implies A = \frac{3}{2}\pi a^2`,
        text: String.raw`The area enclosed by a cardioid is exactly $1.5$ times the area of a circle of radius $a$.`,
      },
      {
        title: 'Parametric arc length',
        formula: String.raw`L = \int_{t_1}^{t_2} \sqrt{\left(\frac{dx}{dt}\right)^2 + \left(\frac{dy}{dt}\right)^2}\,dt`,
        text: String.raw`Arc length integrates the speed magnitude along the curve over time.`,
      },
      {
        title: 'Cycloid of a rolling wheel',
        formula: String.raw`x(t) = R(t - \sin t),\quad y(t) = R(1 - \cos t)`,
        text: String.raw`One arch of a cycloid encloses area $3\pi R^2$ and solves the brachistochrone curve of fastest descent.`,
      },
    ],
    examples: [
      String.raw`**Polar to Cartesian conversion**: for $(r, \theta) = (4, \frac{\pi}{3})$, we obtain $x = 4\cos\frac{\pi}{3} =$ **$2$** and $y = 4\sin\frac{\pi}{3} =$ **$2\sqrt{3}$**.`,
      String.raw`**Area of the cardioid $r = 2(1 + \cos\theta)$**: $A = \frac{1}{2}\int_0^{2\pi} 4(1 + 2\cos\theta + \cos^2\theta)\,d\theta = 2(2\pi + 0 + \pi) =$ **$6\pi$**.`,
    ],
    exercises: [
      {
        question: String.raw`Find polar coordinates $(r, \theta)$ with $r > 0$ and $\theta \in [0, 2\pi)$ for the Cartesian point $(-3, 3)$.`,
        solution: String.raw`The radius is $r = \sqrt{(-3)^2 + 3^2} = 3\sqrt{2}$. Since the point lies in quadrant II with $\tan\theta = -1$, we get **$(r, \theta) = \left(3\sqrt{2}, \frac{3\pi}{4}\right)$**.`,
      },
      {
        question: String.raw`Compute the total area enclosed by the four-petaled rose $r = 2\cos(2\theta)$ over $\theta \in [0, 2\pi]$.`,
        solution: String.raw`Applying the polar area formula gives $A = \frac{1}{2}\int_0^{2\pi} 4\cos^2(2\theta)\,d\theta = 2\int_0^{2\pi} \frac{1 + \cos(4\theta)}{2}\,d\theta =$ **$2\pi$**.`,
      },
    ],
  },
  interactive: {
    type: 'polar-curves-lab',
    title: {
      bg: 'Лаборатория за полярни криви и полярно лице',
      en: 'Polar Curves & Sector Area Lab',
    },
    intro: {
      bg: String.raw`Избери полярно семейство (роза, кардиоида, спирала или окръжност), промени параметрите $a$ и $k$ и наблюдавай как кривата се изчертава с полярния си сектор и точното лице.`,
      en: String.raw`Pick a polar family (rose, cardioid, spiral, or circle), adjust parameters $a$ and $k$, and inspect the swept curve along with its exact polar area.`,
    },
  },
};
