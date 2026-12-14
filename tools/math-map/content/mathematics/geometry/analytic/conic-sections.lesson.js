// Lesson: Conic Sections — Ellipse, Parabola & Hyperbola (BG + EN, sequential plain-language foundation)
export default {
  meta: {
    id: 'conic-sections',
    order: 5,
    year: -210,
    yearLabel: { bg: 'ок. 210 пр.н.е.', en: 'c. 210 BC' },
    figure: { bg: 'Аполоний Пергски', en: 'Apollonius of Perga' },
    timelineNote: {
      bg: 'Аполоний Пергски обединява елипсата, параболата и хиперболата като сечения на един двоен конус и им дава съвременните им имена.',
      en: 'Apollonius of Perga unifies the ellipse, parabola, and hyperbola as plane slices of a double cone and gives them their modern names.',
    },
    historyImage: {
      wikiTitle: 'Apollonius_of_Perga',
      caption: {
        bg: 'Аполоний Пергски (ок. 240 - 190 пр.н.е.), автор на трактата „Конични сечения“, дал имената на елипсата, параболата и хиперболата',
        en: 'Apollonius of Perga (c. 240 - 190 BC), author of Conics, who named the ellipse, parabola, and hyperbola',
      },
    },
    prerequisites: [
      'mathematics/geometry/analytic/coordinate-plane',
      'mathematics/geometry/analytic/circle-equation',
      'mathematics/algebra/elementary/quadratic-equations',
    ],
    next: ['mathematics/geometry/analytic/analytic-geometry-3d'],
  },
  bg: {
    title: 'Конични сечения: елипса, парабола и хипербола',
    history: String.raw`Представи си светлинен конус от фенерче, насочен към стена. Когато светиш право напред, петното е [[mathematics/geometry/analytic/circle-equation|окръжност]]. Наклониш ли фенерчето леко, окръжността се издължава в **елипса**. Наклониш ли го точно успоредно на ръба на конуса, петното се отваря в **парабола**, а при още по-голям наклон кривата се превръща в **хипербола**. Около **$210$ г. пр.н.е.** **Аполоний Пергски** доказва в осемтомния си труд, че тези четири криви принадлежат на едно семейство. Хиляда и осемстотин години по-късно Йоханес Кеплер и Исак Нютон откриват, че точно по тези криви се движат **всички планети и комети** под действието на гравитацията.`,
    notation: [
      {
        symbol: String.raw`e = \frac{|PF|}{\operatorname{dist}(P, \ell)}`,
        meaning: String.raw`**Ексцентрицитет** $e \ge 0$: единственото число, което класифицира коничното сечение като отношение между разстоянието до фокуса $F$ и разстоянието до правата директриса $\ell$.`,
      },
      {
        symbol: String.raw`\frac{x^2}{a^2} + \frac{y^2}{b^2} = 1`,
        meaning: String.raw`**Канонично уравнение на елипса** с полуоси $a \ge b > 0$. При $a = b = r$ получаваме окръжност с радиус $r$.`,
      },
      {
        symbol: String.raw`y^2 = 4px`,
        meaning: String.raw`**Канонично уравнение на парабола** с връх в началото $(0, 0)$, фокус $F(p, 0)$ и директриса $x = -p$.`,
      },
      {
        symbol: String.raw`\frac{x^2}{a^2} - \frac{y^2}{b^2} = 1`,
        meaning: String.raw`**Канонично уравнение на хипербола** с два клона, фокуси на разстояние $c = \sqrt{a^2 + b^2}$ и наклонени асимптоти $y = \pm \frac{b}{a}x$.`,
      },
      {
        symbol: String.raw`F_1(-c, 0),\ F_2(c, 0)`,
        meaning: String.raw`**Фокуси** на елипсата и хиперболата: специални точки върху главната ос, спрямо които разстоянията на всяка точка от кривата са постоянен сбор или постоянна разлика.`,
      },
    ],
    axiomsAndDefinitions: String.raw`Всяко конично сечение може да се опише по два равностойни начина: като пресичане на двоен конус с равнина или чрез **фокус $F$ и директриса $\ell$** в [[mathematics/geometry/analytic/coordinate-plane|координатната равнина]]. Ексцентрицитетът $e$ разделя четирите форми без никакво припокриване:`,
    axiomsList: [
      String.raw`**Окръжност ($e = 0$)**: всички точки на равно разстояние $r$ от центъра. Може да се разглежда като елипса, при която двата фокуса са се слели в центъра ($c = 0$).`,
      String.raw`**Елипса ($0 < e < 1$)**: множеството от точки $P$, за които **сборът** от разстоянията до двата фокуса е постоянен: **$|PF_1| + |PF_2| = 2a$**, където $c^2 = a^2 - b^2$ и $e = \frac{c}{a}$.`,
      String.raw`**Парабола ($e = 1$)**: множеството от точки $P$, равноотдалечени от фокуса $F(p, 0)$ и от директрисата $x = -p$, тоест **$|PF| = \operatorname{dist}(P, \ell)$**.`,
      String.raw`**Хипербола ($e > 1$)**: множеството от точки $P$, за които абсолютната **разлика** на разстоянията до двата фокуса е постоянна: **$\big||PF_1| - |PF_2|\big| = 2a$**, където $c^2 = a^2 + b^2$ и $e = \frac{c}{a}$.`,
    ],
    theorem: String.raw`**Единна фокус-директрисна теорема**: множеството от всички точки $P(x, y)$ в равнината, за които отношението $|PF| / \operatorname{dist}(P, \ell) = e$ е постоянно, винаги е **елипса** при $0 < e < 1$, **парабола** при $e = 1$ и **хипербола** при $e > 1$, и се описва от квадратно уравнение от втора степен по $x$ и $y$.`,
    proof: [
      {
        step: String.raw`**Стъпка 1 (Случай на параболата, $e = 1$)**: поставяме фокуса в $F(p, 0)$ и директрисата в $x = -p$. Условието $|PF| = \operatorname{dist}(P, \ell)$ се записва с формулата за разстояние.`,
        formula: String.raw`\sqrt{(x - p)^2 + y^2} = |x + p|`,
        reason: String.raw`Разстоянието от $P(x, y)$ до вертикалната права $x = -p$ е точно $|x - (-p)| = |x + p|$.`,
      },
      {
        step: String.raw`**Стъпка 2 (Повдигане на квадрат за параболата)**: повдигаме двете неотрицателни страни на квадрат и разкриваме скобите.`,
        formula: String.raw`x^2 - 2px + p^2 + y^2 = x^2 + 2px + p^2 \implies y^2 = 4px`,
        reason: String.raw`Членовете $x^2$ и $p^2$ се съкращават от двете страни, оставяйки точно каноничното уравнение на параболата.`,
      },
      {
        step: String.raw`**Стъпка 3 (Случай на елипсата и хиперболата, $e \ne 1$)**: за симетричен запис поставяме фокуса в $F(ae, 0)$ и директрисата в $x = \frac{a}{e}$ и записваме $|PF|^2 = e^2 \operatorname{dist}(P, \ell)^2$.`,
        formula: String.raw`(x - ae)^2 + y^2 = e^2\left(x - \frac{a}{e}\right)^2 = (ex - a)^2`,
        reason: String.raw`Разкриваме квадратите: $x^2 - 2aex + a^2e^2 + y^2 = e^2x^2 - 2aex + a^2$. Смесеният член $-2aex$ се съкращава веднага.`,
      },
      {
        step: String.raw`**Стъпка 4 (Прегрупиране и отделяне по знака на $1 - e^2$)**: прехвърляме $x^2$ отляво и делим двете страни на $a^2(1 - e^2)$.`,
        formula: String.raw`\frac{x^2}{a^2} + \frac{y^2}{a^2(1 - e^2)} = 1`,
        reason: String.raw`При **$0 < e < 1$** имаме $1 - e^2 > 0$, полагаме $b^2 = a^2(1 - e^2)$ и получаваме **елипса** $\frac{x^2}{a^2} + \frac{y^2}{b^2} = 1$. При **$e > 1$** имаме $1 - e^2 < 0$, полагаме $b^2 = a^2(e^2 - 1)$ и получаваме **хипербола** $\frac{x^2}{a^2} - \frac{y^2}{b^2} = 1$.`,
      },
    ],
    keyProperties: [
      {
        title: 'Оптично свойство на параболата',
        formula: String.raw`\text{успореден лъч} \longrightarrow \text{фокус } F(p, 0)`,
        text: String.raw`Всеки лъч, успореден на оста на параболата, се отразява точно във фокуса $F$. Затова сателитните чинии и автомобилните фарове са параболични.`,
      },
      {
        title: 'Оптично свойство на елипсата',
        formula: String.raw`F_1 \longrightarrow P \longrightarrow F_2`,
        text: String.raw`Всеки лъч, тръгнал от единия фокус $F_1$, след отражение от елипсата преминава точно през другия фокус $F_2$ (принципът на шепнещите галерии и медицинските литотриптери).`,
      },
      {
        title: 'Асимптоти на хиперболата',
        formula: String.raw`y = \pm \frac{b}{a}x \qquad \text{за } \frac{x^2}{a^2} - \frac{y^2}{b^2} = 1`,
        text: String.raw`Далеч от центъра клоновете на хиперболата се приближават неограничено до двете прави $y = \pm \frac{b}{a}x$, без никога да ги пресичат.`,
      },
      {
        title: 'Дискриминанта на общото уравнение от втора степен',
        formula: String.raw`Ax^2 + Bxy + Cy^2 + Dx + Ey + F = 0,\qquad \Delta = B^2 - 4AC`,
        text: String.raw`За неизродено сечение знакът на $\Delta$ веднага определя вида му: **$\Delta < 0$** дава елипса, **$\Delta = 0$** дава парабола, а **$\Delta > 0$** дава хипербола.`,
      },
    ],
    examples: [
      String.raw`Разглеждаме елипсата **$\frac{x^2}{25} + \frac{y^2}{9} = 1$**. Полуосите са $a = 5$ и $b = 3$. Намираме фокусното разстояние $c = \sqrt{a^2 - b^2} = \sqrt{25 - 9} =$ **$4$**, фокусите са $F_1(-4, 0)$ и $F_2(4, 0)$, а ексцентрицитетът е $e = \frac{4}{5} =$ **$0.8$**.`,
      String.raw`Разглеждаме хиперболата **$\frac{x^2}{9} - \frac{y^2}{16} = 1$**. Тук $a = 3$ и $b = 4$, затова $c = \sqrt{9 + 16} =$ **$5$**, фокусите са $(\pm 5, 0)$, ексцентрицитетът е $e = \frac{5}{3} \approx$ **$1.67$**, а асимптотите са правите **$y = \pm \frac{4}{3}x$**.`,
    ],
    exercises: [
      {
        question: String.raw`Намери координатите на фокуса и уравнението на директрисата на параболата $y^2 = 12x$.`,
        solution: String.raw`Сравняваме $y^2 = 12x$ с каноничното уравнение $y^2 = 4px$. Получаваме $4p = 12$, откъдето $p =$ **$3$**. Следователно фокусът е точката **$F(3, 0)$**, а директрисата е вертикалната права **$x = -3$**.`,
      },
      {
        question: String.raw`Определи вида на коничното сечение $4x^2 - 9y^2 = 36$, намери полуосите, фокусите и асимптотите му.`,
        solution: String.raw`Делим двете страни на **$36$** и получаваме $\frac{x^2}{9} - \frac{y^2}{4} = 1$, което е **хипербола** с $a = 3$ и $b = 2$. Фокусното разстояние е $c = \sqrt{9 + 4} =$ **$\sqrt{13}$**, фокусите са $(\pm\sqrt{13}, 0)$, а асимптотите са **$y = \pm \frac{2}{3}x$**.`,
      },
    ],
  },
  en: {
    title: 'Conic Sections: Ellipse, Parabola & Hyperbola',
    history: String.raw`Shine a flashlight straight at a wall and its cone of light casts a [[mathematics/geometry/analytic/circle-equation|circle]]. Tilt the flashlight slightly and the circle stretches into an **ellipse**. Tilt it parallel to the edge of the light cone and the boundary opens into a **parabola**, and tilting it even farther turns the curve into a **hyperbola**. Around **$210$ BC**, **Apollonius of Perga** proved in his eight-book treatise *Conics* that all four curves belong to one unified geometric family. Eighteen centuries later, Johannes Kepler and Isaac Newton discovered that **every planet and comet** travels along one of these exact curves under gravity.`,
    notation: [
      {
        symbol: String.raw`e = \frac{|PF|}{\operatorname{dist}(P, \ell)}`,
        meaning: String.raw`**Eccentricity** $e \ge 0$: the single number classifying a conic section as the ratio of distance to focus $F$ over distance to directrix line $\ell$.`,
      },
      {
        symbol: String.raw`\frac{x^2}{a^2} + \frac{y^2}{b^2} = 1`,
        meaning: String.raw`**Standard ellipse equation** with semi-axes $a \ge b > 0$. Setting $a = b = r$ recovers a circle of radius $r$.`,
      },
      {
        symbol: String.raw`y^2 = 4px`,
        meaning: String.raw`**Standard parabola equation** with vertex at the origin $(0, 0)$, focus $F(p, 0)$, and directrix $x = -p$.`,
      },
      {
        symbol: String.raw`\frac{x^2}{a^2} - \frac{y^2}{b^2} = 1`,
        meaning: String.raw`**Standard hyperbola equation** with two branches, foci at distance $c = \sqrt{a^2 + b^2}$, and slant asymptotes $y = \pm \frac{b}{a}x$.`,
      },
      {
        symbol: String.raw`F_1(-c, 0),\ F_2(c, 0)`,
        meaning: String.raw`**Foci** of an ellipse or hyperbola: special points along the principal axis whose distances to any point on the curve have constant sum or constant difference.`,
      },
    ],
    axiomsAndDefinitions: String.raw`Every conic section can be defined either by slicing a double cone with a plane or via a **focus $F$ and directrix $\ell$** in the [[mathematics/geometry/analytic/coordinate-plane|coordinate plane]]. The eccentricity $e$ partitions the four shapes cleanly:`,
    axiomsList: [
      String.raw`**Circle ($e = 0$)**: all points at fixed radius $r$ from the center, viewed as an ellipse whose two foci coincide at the center ($c = 0$).`,
      String.raw`**Ellipse ($0 < e < 1$)**: the set of points $P$ whose **sum** of distances to two foci is constant: **$|PF_1| + |PF_2| = 2a$**, with $c^2 = a^2 - b^2$ and $e = \frac{c}{a}$.`,
      String.raw`**Parabola ($e = 1$)**: the set of points $P$ equidistant from focus $F(p, 0)$ and directrix $x = -p$, meaning **$|PF| = \operatorname{dist}(P, \ell)$**.`,
      String.raw`**Hyperbola ($e > 1$)**: the set of points $P$ whose absolute **difference** of distances to two foci is constant: **$\big||PF_1| - |PF_2|\big| = 2a$**, with $c^2 = a^2 + b^2$ and $e = \frac{c}{a}$.`,
    ],
    theorem: String.raw`**Unified Focus-Directrix Theorem**: the locus of all points $P(x, y)$ satisfying $|PF| / \operatorname{dist}(P, \ell) = e$ is an **ellipse** for $0 < e < 1$, a **parabola** for $e = 1$, and a **hyperbola** for $e > 1$, and always obeys a second-degree polynomial equation in $x$ and $y$.`,
    proof: [
      {
        step: String.raw`**Step 1 (Parabola case, $e = 1$)**: place the focus at $F(p, 0)$ and directrix along $x = -p$, then write $|PF| = \operatorname{dist}(P, \ell)$ using the distance formula.`,
        formula: String.raw`\sqrt{(x - p)^2 + y^2} = |x + p|`,
        reason: String.raw`The perpendicular distance from $P(x, y)$ to the vertical line $x = -p$ is $|x - (-p)| = |x + p|$.`,
      },
      {
        step: String.raw`**Step 2 (Squaring for the parabola)**: square both nonnegative sides and expand.`,
        formula: String.raw`x^2 - 2px + p^2 + y^2 = x^2 + 2px + p^2 \implies y^2 = 4px`,
        reason: String.raw`Both $x^2$ and $p^2$ cancel identically, yielding the canonical parabola equation.`,
      },
      {
        step: String.raw`**Step 3 (Ellipse and hyperbola cases, $e \ne 1$)**: place the focus symmetrically at $F(ae, 0)$ and directrix at $x = \frac{a}{e}$, then write $|PF|^2 = e^2 \operatorname{dist}(P, \ell)^2$.`,
        formula: String.raw`(x - ae)^2 + y^2 = e^2\left(x - \frac{a}{e}\right)^2 = (ex - a)^2`,
        reason: String.raw`Expanding gives $x^2 - 2aex + a^2e^2 + y^2 = e^2x^2 - 2aex + a^2$, so the cross term $-2aex$ cancels immediately.`,
      },
      {
        step: String.raw`**Step 4 (Grouping by the sign of $1 - e^2$)**: move $x^2$ terms left and divide by $a^2(1 - e^2)$.`,
        formula: String.raw`\frac{x^2}{a^2} + \frac{y^2}{a^2(1 - e^2)} = 1`,
        reason: String.raw`When **$0 < e < 1$**, $1 - e^2 > 0$, so setting $b^2 = a^2(1 - e^2)$ yields the **ellipse** $\frac{x^2}{a^2} + \frac{y^2}{b^2} = 1$. When **$e > 1$**, $1 - e^2 < 0$, so setting $b^2 = a^2(e^2 - 1)$ yields the **hyperbola** $\frac{x^2}{a^2} - \frac{y^2}{b^2} = 1$.`,
      },
    ],
    keyProperties: [
      {
        title: 'Parabolic reflection property',
        formula: String.raw`\text{parallel ray} \longrightarrow \text{focus } F(p, 0)`,
        text: String.raw`Every incoming ray parallel to a parabola’s axis reflects straight into the focus $F$, powering satellite dishes, radio telescopes, and headlights.`,
      },
      {
        title: 'Elliptic reflection property',
        formula: String.raw`F_1 \longrightarrow P \longrightarrow F_2`,
        text: String.raw`Every ray emitted from focus $F_1$ bounces off the ellipse directly through focus $F_2$, explaining whispering galleries and medical lithotripters.`,
      },
      {
        title: 'Hyperbola asymptotes',
        formula: String.raw`y = \pm \frac{b}{a}x \qquad \text{for } \frac{x^2}{a^2} - \frac{y^2}{b^2} = 1`,
        text: String.raw`Far from the origin, both branches of the hyperbola hug the two lines $y = \pm \frac{b}{a}x$ arbitrarily closely without touching them.`,
      },
      {
        title: 'Discriminant of a general quadratic curve',
        formula: String.raw`Ax^2 + Bxy + Cy^2 + Dx + Ey + F = 0,\qquad \Delta = B^2 - 4AC`,
        text: String.raw`For any non-degenerate conic, the sign of $\Delta$ classifies it instantly: **$\Delta < 0$** is an ellipse, **$\Delta = 0$** is a parabola, and **$\Delta > 0$** is a hyperbola.`,
      },
    ],
    examples: [
      String.raw`Consider the ellipse **$\frac{x^2}{25} + \frac{y^2}{9} = 1$**. Its semi-axes are $a = 5$ and $b = 3$. The focal distance is $c = \sqrt{a^2 - b^2} = \sqrt{25 - 9} =$ **$4$**, giving foci $F_1(-4, 0)$, $F_2(4, 0)$ and eccentricity $e = \frac{4}{5} =$ **$0.8$**.`,
      String.raw`Consider the hyperbola **$\frac{x^2}{9} - \frac{y^2}{16} = 1$**. Here $a = 3$ and $b = 4$, so $c = \sqrt{9 + 16} =$ **$5$**, the foci sit at $(\pm 5, 0)$, the eccentricity is $e = \frac{5}{3} \approx$ **$1.67$**, and the asymptotes are **$y = \pm \frac{4}{3}x$**.`,
    ],
    exercises: [
      {
        question: String.raw`Find the focus coordinates and directrix equation of the parabola $y^2 = 12x$.`,
        solution: String.raw`Match $y^2 = 12x$ against $y^2 = 4px$ to get $4p = 12$, so $p =$ **$3$**. Hence the focus is **$F(3, 0)$** and the directrix is the vertical line **$x = -3$**.`,
      },
      {
        question: String.raw`Classify the conic $4x^2 - 9y^2 = 36$, and find its semi-axes, foci, and asymptotes.`,
        solution: String.raw`Divide both sides by **$36$** to get $\frac{x^2}{9} - \frac{y^2}{4} = 1$, a **hyperbola** with $a = 3$ and $b = 2$. Its focal distance is $c = \sqrt{9 + 4} =$ **$\sqrt{13}$**, foci are $(\pm\sqrt{13}, 0)$, and asymptotes are **$y = \pm \frac{2}{3}x$**.`,
      },
    ],
  },
  interactive: {
    type: 'conic-sections-lab',
    title: {
      bg: 'Конични сечения и ексцентрицитет e',
      en: 'Conic Sections & Eccentricity Explorer',
    },
    intro: {
      bg: String.raw`Променяй ексцентрицитета $e$, за да наблюдаваш как една и съща геометрична крива преминава плавно от окръжност ($e = 0$) през елипса ($0 < e < 1$) и парабола ($e = 1$) до хипербола ($e > 1$).`,
      en: String.raw`Vary the eccentricity $e$ to watch a single unified conic morph smoothly from circle ($e = 0$) through ellipse ($0 < e < 1$) and parabola ($e = 1$) into hyperbola ($e > 1$).`,
    },
  },
};
