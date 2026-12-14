// Lesson: Inverse Trigonometric Functions & Trigonometric Equations (BG + EN, sequential plain-language foundation)
export default {
  meta: {
    id: 'inverse-trig-and-equations',
    order: 4,
    year: 1729,
    yearLabel: { bg: '1729 г.', en: '1729' },
    figure: { bg: 'Леонард Ойлер и Даниел Бернули', en: 'Leonhard Euler & Daniel Bernoulli' },
    timelineNote: {
      bg: 'Даниел Бернули и Леонард Ойлер въвеждат обратните тригонометрични функции и описват безкрайните семейства решения на тригонометричните уравнения.',
      en: 'Daniel Bernoulli and Leonhard Euler introduce inverse trigonometric functions and classify the periodic solution families of trigonometric equations.',
    },
    historyImage: {
      wikiTitle: 'Daniel_Bernoulli',
      caption: {
        bg: 'Даниел Бернули (1700 - 1782), въвел през 1729 г. първото означение за обратния синус при решаване на уравнения за ъгли',
        en: 'Daniel Bernoulli (1700 - 1782), who introduced the first notation for inverse sine in 1729 while solving angle equations',
      },
    },
    prerequisites: [
      'mathematics/geometry/trigonometry/sine-and-cosine',
      'mathematics/geometry/trigonometry/trigonometric-identities',
    ],
    next: ['mathematics/geometry/trigonometry/trigonometric-graphs-and-waves'],
  },
  bg: {
    title: 'Обратни тригонометрични функции и тригонометрични уравнения',
    history: String.raw`В [[mathematics/geometry/trigonometry/sine-and-cosine|синус и косинус]] започваме от известен ъгъл $x$ и намираме неговата стойност $\sin x$ или $\cos x$. В реалните задачи обаче много често знаем стойността (например височината на слънцето или наклона на рампа) и търсим **обратния въпрос**: кой ъгъл $x$ дава точно $\sin x = 0.5$? Веднага се появява важна особеност: не само **$30^\circ$**, но и **$150^\circ$**, **$390^\circ$** и безброй други ъгли имат синус $0.5$. През **$1729$ г.** **Даниел Бернули** въвежда първото означение за обратния синус, а **Леонард Ойлер** подрежда как да избираме **един главен ъгъл** (обратна функция) и как от него да запишем **всички решения** на тригонометричното уравнение.`,
    notation: [
      {
        symbol: String.raw`\arcsin c`,
        meaning: String.raw`**Аркуссинус** на $c \in [-1, 1]$: единственият ъгъл $x$ в затворения интервал **$[-\frac{\pi}{2}, \frac{\pi}{2}]$** (от $-90^\circ$ до $+90^\circ$), за който $\sin x = c$.`,
      },
      {
        symbol: String.raw`\arccos c`,
        meaning: String.raw`**Аркускосинус** на $c \in [-1, 1]$: единственият ъгъл $x$ в затворения интервал **$[0, \pi]$** (от $0^\circ$ до $180^\circ$), за който $\cos x = c$.`,
      },
      {
        symbol: String.raw`\arctan c`,
        meaning: String.raw`**Аркустангенс** на произволно реално число $c \in \mathbb{R}$: единственият ъгъл $x$ в отворения интервал **$(-\frac{\pi}{2}, \frac{\pi}{2})$**, за който $\tan x = c$.`,
      },
      {
        symbol: String.raw`2k\pi,\ k \in \mathbb{Z}`,
        meaning: String.raw`**Пълни завъртания**: добавянето на цял брой пълни обороти $2\pi$ ($360^\circ$) връща точката на същото място върху единичната окръжност.`,
      },
      {
        symbol: String.raw`(-1)^k`,
        meaning: String.raw`**Знаков множител**: равен е на **$+1$** при четно $k$ и на **$-1$** при нечетно $k$, което позволява двете серии решения на $\sin x = c$ да се запишат с една формула.`,
      },
    ],
    axiomsAndDefinitions: String.raw`За да има една [[mathematics/discrete/logic-and-sets/sets-relations-and-functions|функция обратна]], всеки резултат трябва да идва от **един-единствен** аргумент. Понеже $\sin x$, $\cos x$ и $\tan x$ са периодични и повтарят стойностите си безброй пъти, ние първо **ограничаваме областта им** до най-естествения интервал около нулата, в който функцията е строго монотонна и минава през всички свои стойности точно веднъж:`,
    axiomsList: [
      String.raw`**Област на главната стойност за $\arcsin$**: ограничаваме $\sin x$ до **$[-\frac{\pi}{2}, \frac{\pi}{2}]$**, където синусът расте строго от **$-1$** до **$+1$**. Така $\arcsin: [-1, 1] \to [-\frac{\pi}{2}, \frac{\pi}{2}]$.`,
      String.raw`**Област на главната стойност за $\arccos$**: ограничаваме $\cos x$ до **$[0, \pi]$**, където косинусът намалява строго от **$+1$** до **$-1$**. Така $\arccos: [-1, 1] \to [0, \pi]$.`,
      String.raw`**Област на главната стойност за $\arctan$**: ограничаваме $\tan x$ до **$(-\frac{\pi}{2}, \frac{\pi}{2})$**, където тангенсът расте строго от $-\infty$ до $+\infty$. Така $\arctan: \mathbb{R} \to (-\frac{\pi}{2}, \frac{\pi}{2})$.`,
      String.raw`**Условие за съществуване на решения**: уравненията $\sin x = c$ и $\cos x = c$ имат реални решения точно когато **$|c| \le 1$**. При $|c| > 1$ множеството от решения е празно, докато $\tan x = c$ има решение за **всяко** реално $c$.`,
    ],
    theorem: String.raw`**Теорема за общото решение на основните тригонометрични уравнения**: за всяко $c \in [-1, 1]$ и произволно цяло число $k \in \mathbb{Z}$, всички реални решения на $\sin x = c$ са **$x_1 = \arcsin c + 2k\pi$** и **$x_2 = \pi - \arcsin c + 2k\pi$** (общо $x = (-1)^k \arcsin c + k\pi$), всички решения на $\cos x = c$ са **$x = \pm \arccos c + 2k\pi$**, а за всяко $c \in \mathbb{R}$ всички решения на $\tan x = c$ са **$x = \arctan c + k\pi$**.`,
    proof: [
      {
        step: String.raw`**Стъпка 1 (Геометричен смисъл върху единичната окръжност)**: на [[mathematics/geometry/analytic/circle-equation|единичната окръжност]] $u^2 + v^2 = 1$ точката под ъгъл $x$ има координати $(\cos x, \sin x)$.`,
        formula: String.raw`\sin x = c \iff v = c,\qquad \cos x = c \iff u = c`,
        reason: String.raw`Решаването на $\sin x = c$ означава да пресечем окръжността с хоризонталната права $v = c$, а $\cos x = c$ означава да я пресечем с вертикалната права $u = c$.`,
      },
      {
        step: String.raw`**Стъпка 2 (Двете точки на пресичане за синуса)**: при $|c| < 1$ хоризонталната права $v = c$ пресича окръжността в две симетрични спрямо оста $Ov$ точки.`,
        formula: String.raw`\alpha = \arcsin c \in \left[-\frac{\pi}{2}, \frac{\pi}{2}\right],\qquad \beta = \pi - \alpha`,
        reason: String.raw`Ако дясната точка е на ъгъл $\alpha$, то огледалната точка отляво е на ъгъл $\pi - \alpha$, защото по [[mathematics/geometry/trigonometry/trigonometric-identities|формулата за разлика]] $\sin(\pi - \alpha) = \sin \alpha = c$.`,
      },
      {
        step: String.raw`**Стъпка 3 (Двете точки за косинуса и периода на тангенса)**: при $|c| < 1$ вертикалната права $u = c$ пресича окръжността в две симетрични спрямо оста $Ou$ точки с ъгли $+\gamma$ и $-\gamma$.`,
        formula: String.raw`\gamma = \arccos c \in [0, \pi],\qquad \cos(-\gamma) = \cos \gamma = c`,
        reason: String.raw`За тангенса правата с наклон $c$ през началото $O(0, 0)$ пресича окръжността в две диаметрално противоположни точки, отдалечени точно на ъгъл **$\pi$**.`,
      },
      {
        step: String.raw`**Стъпка 4 (Добавяне на всички периоди)**: две точки върху окръжността съвпадат точно когато ъглите им се различават с цяло кратно на $2\pi$.`,
        formula: String.raw`x = \begin{cases} \arcsin c + 2k\pi \text{ или } \pi - \arcsin c + 2k\pi & (\sin x = c) \\ \pm \arccos c + 2k\pi & (\cos x = c) \\ \arctan c + k\pi & (\tan x = c) \end{cases}`,
        reason: String.raw`Тъй като при четно $k = 2m$ изразът $(-1)^k \alpha + k\pi$ дава $\alpha + 2m\pi$, а при нечетно $k = 2m + 1$ дава $\pi - \alpha + 2m\pi$, обединената формула обхваща всички решения на $\sin x = c$.`,
      },
    ],
    keyProperties: [
      {
        title: 'Сбор на аркуссинус и аркускосинус',
        formula: String.raw`\arcsin c + \arccos c = \frac{\pi}{2} \qquad (c \in [-1, 1])`,
        text: String.raw`В правоъгълен триъгълник двата остри ъгъла се допълват до **$90^\circ$**, като синусът на единия е косинус на другия.`,
      },
      {
        title: 'Симетрия при отрицателни аргументи',
        formula: String.raw`\arcsin(-c) = -\arcsin c,\qquad \arccos(-c) = \pi - \arccos c,\qquad \arctan(-c) = -\arctan c`,
        text: String.raw`Аркуссинусът и аркустангенсът са **нечетни** функции, докато аркускосинусът е симетричен около $\frac{\pi}{2}$.`,
      },
      {
        title: 'Внимание при композицията arcsin(sin x)',
        formula: String.raw`\sin(\arcsin c) = c,\qquad \text{но } \arcsin(\sin x) = x \text{ само за } x \in \left[-\frac{\pi}{2}, \frac{\pi}{2}\right]`,
        text: String.raw`Например $\arcsin(\sin 150^\circ) = \arcsin(0.5) =$ **$30^\circ$**, а не $150^\circ$, защото $\arcsin$ винаги връща ъгъл в главния интервал.`,
      },
      {
        title: 'Специални гранични уравнения',
        formula: String.raw`\sin x = 0 \iff x = k\pi,\qquad \cos x = 0 \iff x = \frac{\pi}{2} + k\pi,\qquad \sin x = 1 \iff x = \frac{\pi}{2} + 2k\pi`,
        text: String.raw`При стойностите **$0, 1, -1$** двете серии решения се сливат в една по-кратка формула.`,
      },
    ],
    examples: [
      String.raw`Решаваме **$\sin x = \frac{1}{2}$**. Главната стойност е $\arcsin\frac{1}{2} = \frac{\pi}{6}$ ($30^\circ$). Втората точка на единичната окръжност е $\pi - \frac{\pi}{6} = \frac{5\pi}{6}$ ($150^\circ$). Всички решения са **$x = \frac{\pi}{6} + 2k\pi$** и **$x = \frac{5\pi}{6} + 2k\pi$** ($k \in \mathbb{Z}$).`,
      String.raw`Решаваме **$\cos(2x) = -\frac{\sqrt{2}}{2}$**. Главната стойност е $\arccos\left(-\frac{\sqrt{2}}{2}\right) = \frac{3\pi}{4}$ ($135^\circ$). Записваме $2x = \pm \frac{3\pi}{4} + 2k\pi$ и делим двете страни на **$2$**, за да получим **$x = \pm \frac{3\pi}{8} + k\pi$** ($k \in \mathbb{Z}$).`,
    ],
    exercises: [
      {
        question: String.raw`Намери всички решения на уравнението $\cos x = \frac{1}{2}$ в интервала $[0, 2\pi]$.`,
        solution: String.raw`Главната стойност е $\arccos\frac{1}{2} = \frac{\pi}{3}$ ($60^\circ$). Общата формула е $x = \pm \frac{\pi}{3} + 2k\pi$. В интервала $[0, 2\pi]$ попадат точно две решения: **$x_1 = \frac{\pi}{3}$** ($60^\circ$) при $k = 0$ и **$x_2 = 2\pi - \frac{\pi}{3} = \frac{5\pi}{3}$** ($300^\circ$) при $k = 1$.`,
      },
      {
        question: String.raw`Изчисли точната стойност на израза $\tan\left(\arcsin\frac{3}{5}\right)$ без калкулатор.`,
        solution: String.raw`Нека $\alpha = \arcsin\frac{3}{5}$. Тъй като $\frac{3}{5} > 0$, ъгълът $\alpha$ е в $(0, \frac{\pi}{2})$, където $\cos\alpha > 0$. От основното тъждество $\cos\alpha = \sqrt{1 - \left(\frac{3}{5}\right)^2} = \sqrt{\frac{16}{25}} = \frac{4}{5}$. Тогава $\tan\alpha = \frac{\sin\alpha}{\cos\alpha} = \frac{3/5}{4/5} =$ **$\frac{3}{4}$**.`,
      },
    ],
  },
  en: {
    title: 'Inverse Trigonometric Functions & Trigonometric Equations',
    history: String.raw`In [[mathematics/geometry/trigonometry/sine-and-cosine|sine and cosine]], we start from a known angle $x$ and compute $\sin x$ or $\cos x$. Real applications frequently ask the **reverse question**: knowing a ratio or height, which angle $x$ satisfies $\sin x = 0.5$? Immediately a subtle fact appears: not only **$30^\circ$**, but also **$150^\circ$**, **$390^\circ$**, and infinitely many other angles have sine $0.5$. In **$1729$**, **Daniel Bernoulli** introduced the first symbol for inverse sine, and **Leonhard Euler** systematized how to pick a **single principal angle** (an inverse function) and use it to describe **every solution** of a trigonometric equation.`,
    notation: [
      {
        symbol: String.raw`\arcsin c`,
        meaning: String.raw`**Arcsine** of $c \in [-1, 1]$: the unique angle $x$ in the closed interval **$[-\frac{\pi}{2}, \frac{\pi}{2}]$** ($-90^\circ$ to $+90^\circ$) satisfying $\sin x = c$.`,
      },
      {
        symbol: String.raw`\arccos c`,
        meaning: String.raw`**Arccosine** of $c \in [-1, 1]$: the unique angle $x$ in the closed interval **$[0, \pi]$** ($0^\circ$ to $180^\circ$) satisfying $\cos x = c$.`,
      },
      {
        symbol: String.raw`\arctan c`,
        meaning: String.raw`**Arctangent** of any real number $c \in \mathbb{R}$: the unique angle $x$ in the open interval **$(-\frac{\pi}{2}, \frac{\pi}{2})$** satisfying $\tan x = c$.`,
      },
      {
        symbol: String.raw`2k\pi,\ k \in \mathbb{Z}`,
        meaning: String.raw`**Full rotations**: adding any integer multiple of $2\pi$ ($360^\circ$) lands on the exact same point of the unit circle.`,
      },
      {
        symbol: String.raw`(-1)^k`,
        meaning: String.raw`**Alternating sign factor**: equals **$+1$** for even $k$ and **$-1$** for odd $k$, compressing both solution branches of $\sin x = c$ into one compact expression.`,
      },
    ],
    axiomsAndDefinitions: String.raw`For a [[mathematics/discrete/logic-and-sets/sets-relations-and-functions|function to have an inverse]], each output must come from **one unique** input. Because $\sin x$, $\cos x$, and $\tan x$ repeat periodically, we first **restrict their domains** to the most natural interval around zero where each function is strictly monotonic and hits every output once:`,
    axiomsList: [
      String.raw`**Principal branch of $\arcsin$**: restrict $\sin x$ to **$[-\frac{\pi}{2}, \frac{\pi}{2}]$**, where sine increases strictly from **$-1$** to **$+1$**. Thus $\arcsin: [-1, 1] \to [-\frac{\pi}{2}, \frac{\pi}{2}]$.`,
      String.raw`**Principal branch of $\arccos$**: restrict $\cos x$ to **$[0, \pi]$**, where cosine decreases strictly from **$+1$** to **$-1$**. Thus $\arccos: [-1, 1] \to [0, \pi]$.`,
      String.raw`**Principal branch of $\arctan$**: restrict $\tan x$ to **$(-\frac{\pi}{2}, \frac{\pi}{2})$**, where tangent increases strictly from $-\infty$ to $+\infty$. Thus $\arctan: \mathbb{R} \to (-\frac{\pi}{2}, \frac{\pi}{2})$.`,
      String.raw`**Existence condition**: the equations $\sin x = c$ and $\cos x = c$ have real solutions if and only if **$|c| \le 1$**. For $|c| > 1$ there are no real solutions, whereas $\tan x = c$ has solutions for **every** real $c$.`,
    ],
    theorem: String.raw`**General Solution Theorem for Elementary Trigonometric Equations**: for any $c \in [-1, 1]$ and integer $k \in \mathbb{Z}$, all real solutions of $\sin x = c$ are **$x_1 = \arcsin c + 2k\pi$** and **$x_2 = \pi - \arcsin c + 2k\pi$** (compactly $x = (-1)^k \arcsin c + k\pi$), all solutions of $\cos x = c$ are **$x = \pm \arccos c + 2k\pi$**, and for any $c \in \mathbb{R}$ all solutions of $\tan x = c$ are **$x = \arctan c + k\pi$**.`,
    proof: [
      {
        step: String.raw`**Step 1 (Unit-circle interpretation)**: on the [[mathematics/geometry/analytic/circle-equation|unit circle]] $u^2 + v^2 = 1$, the point at angle $x$ has coordinates $(\cos x, \sin x)$.`,
        formula: String.raw`\sin x = c \iff v = c,\qquad \cos x = c \iff u = c`,
        reason: String.raw`Solving $\sin x = c$ means intersecting the circle with the horizontal line $v = c$, while solving $\cos x = c$ means intersecting it with the vertical line $u = c$.`,
      },
      {
        step: String.raw`**Step 2 (Two intersections for sine)**: for $|c| < 1$, the horizontal line $v = c$ cuts the unit circle in two points symmetric across the vertical axis $Ov$.`,
        formula: String.raw`\alpha = \arcsin c \in \left[-\frac{\pi}{2}, \frac{\pi}{2}\right],\qquad \beta = \pi - \alpha`,
        reason: String.raw`If the right point lies at angle $\alpha$, its mirror image on the left lies at $\pi - \alpha$, since by the [[mathematics/geometry/trigonometry/trigonometric-identities|difference identity]] $\sin(\pi - \alpha) = \sin \alpha = c$.`,
      },
      {
        step: String.raw`**Step 3 (Two intersections for cosine and period of tangent)**: for $|c| < 1$, the vertical line $u = c$ cuts the circle in two points symmetric across the horizontal axis $Ou$, at angles $+\gamma$ and $-\gamma$.`,
        formula: String.raw`\gamma = \arccos c \in [0, \pi],\qquad \cos(-\gamma) = \cos \gamma = c`,
        reason: String.raw`For tangent, the line of slope $c$ through the origin $O(0, 0)$ meets the unit circle at two diametrically opposite points separated by exactly **$\pi$**.`,
      },
      {
        step: String.raw`**Step 4 (Adding all full periods)**: two angles represent the same point on the unit circle if and only if they differ by an integer multiple of $2\pi$.`,
        formula: String.raw`x = \begin{cases} \arcsin c + 2k\pi \text{ or } \pi - \arcsin c + 2k\pi & (\sin x = c) \\ \pm \arccos c + 2k\pi & (\cos x = c) \\ \arctan c + k\pi & (\tan x = c) \end{cases}`,
        reason: String.raw`For even $k = 2m$, $(-1)^k \alpha + k\pi$ gives $\alpha + 2m\pi$, while for odd $k = 2m + 1$ it gives $\pi - \alpha + 2m\pi$, capturing both sine branches cleanly.`,
      },
    ],
    keyProperties: [
      {
        title: 'Complementary sum identity',
        formula: String.raw`\arcsin c + \arccos c = \frac{\pi}{2} \qquad (c \in [-1, 1])`,
        text: String.raw`In a right triangle, the two acute angles sum to **$90^\circ$**, and the sine of one equals the cosine of the other.`,
      },
      {
        title: 'Negative argument symmetry',
        formula: String.raw`\arcsin(-c) = -\arcsin c,\qquad \arccos(-c) = \pi - \arccos c,\qquad \arctan(-c) = -\arctan c`,
        text: String.raw`Arcsine and arctangent are **odd** functions, while arccosine reflects around $\frac{\pi}{2}$.`,
      },
      {
        title: 'Care with arcsin(sin x)',
        formula: String.raw`\sin(\arcsin c) = c,\qquad \text{yet } \arcsin(\sin x) = x \text{ only for } x \in \left[-\frac{\pi}{2}, \frac{\pi}{2}\right]`,
        text: String.raw`For instance $\arcsin(\sin 150^\circ) = \arcsin(0.5) =$ **$30^\circ$**, not $150^\circ$, because $\arcsin$ always returns the principal angle.`,
      },
      {
        title: 'Special boundary equations',
        formula: String.raw`\sin x = 0 \iff x = k\pi,\qquad \cos x = 0 \iff x = \frac{\pi}{2} + k\pi,\qquad \sin x = 1 \iff x = \frac{\pi}{2} + 2k\pi`,
        text: String.raw`At **$0, 1$**, and **$-1$**, the two solution families merge into a single compact sequence.`,
      },
    ],
    examples: [
      String.raw`Solve **$\sin x = \frac{1}{2}$**. The principal value is $\arcsin\frac{1}{2} = \frac{\pi}{6}$ ($30^\circ$). The second point on the unit circle is $\pi - \frac{\pi}{6} = \frac{5\pi}{6}$ ($150^\circ$). Hence all solutions are **$x = \frac{\pi}{6} + 2k\pi$** and **$x = \frac{5\pi}{6} + 2k\pi$** ($k \in \mathbb{Z}$).`,
      String.raw`Solve **$\cos(2x) = -\frac{\sqrt{2}}{2}$**. The principal value is $\arccos\left(-\frac{\sqrt{2}}{2}\right) = \frac{3\pi}{4}$ ($135^\circ$). Write $2x = \pm \frac{3\pi}{4} + 2k\pi$ and divide by **$2$** to obtain **$x = \pm \frac{3\pi}{8} + k\pi$** ($k \in \mathbb{Z}$).`,
    ],
    exercises: [
      {
        question: String.raw`Find all solutions of $\cos x = \frac{1}{2}$ in the interval $[0, 2\pi]$.`,
        solution: String.raw`The principal angle is $\arccos\frac{1}{2} = \frac{\pi}{3}$ ($60^\circ$). The general solution is $x = \pm \frac{\pi}{3} + 2k\pi$. Inside $[0, 2\pi]$ we obtain exactly two solutions: **$x_1 = \frac{\pi}{3}$** ($60^\circ$) for $k = 0$ and **$x_2 = 2\pi - \frac{\pi}{3} = \frac{5\pi}{3}$** ($300^\circ$) for $k = 1$.`,
      },
      {
        question: String.raw`Evaluate $\tan\left(\arcsin\frac{3}{5}\right)$ exactly without a calculator.`,
        solution: String.raw`Let $\alpha = \arcsin\frac{3}{5}$. Because $\frac{3}{5} > 0$, we have $\alpha \in (0, \frac{\pi}{2})$, so $\cos\alpha > 0$. By the Pythagorean identity, $\cos\alpha = \sqrt{1 - \left(\frac{3}{5}\right)^2} = \sqrt{\frac{16}{25}} = \frac{4}{5}$. Therefore $\tan\alpha = \frac{\sin\alpha}{\cos\alpha} = \frac{3/5}{4/5} =$ **$\frac{3}{4}$**.`,
      },
    ],
  },
  interactive: {
    type: 'trig-equations-lab',
    title: {
      bg: 'Решаване на тригонометрични уравнения върху единичната окръжност',
      en: 'Unit-Circle Trigonometric Equation Solver',
    },
    intro: {
      bg: String.raw`Избери функция ($\sin x$, $\cos x$ или $\tan x$) и дясна страна $c$, за да видиш главната стойност, втората точка върху единичната окръжност и пълната формула с периода.`,
      en: String.raw`Choose a function ($\sin x$, $\cos x$, or $\tan x$) and value $c$ to inspect the principal angle, the second unit-circle intersection, and the complete periodic formula.`,
    },
  },
};
