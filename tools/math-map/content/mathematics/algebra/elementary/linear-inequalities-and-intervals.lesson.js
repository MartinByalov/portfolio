// Lesson: Linear Inequalities, Number-Line Intervals & Absolute-Value Equations (BG + EN)
export default {
  meta: {
    id: 'linear-inequalities-and-intervals',
    order: 1.15,
    year: 1632,
    yearLabel: { bg: '1631 - 1632 г.', en: '1631 - 1632' },
    figure: { bg: 'Томас Хариът', en: 'Thomas Harriot' },
    timelineNote: {
      bg: 'В посмъртния труд на Томас Хариът за пръв път влизат в широка употреба знаците за неравенство < и >.',
      en: 'Thomas Harriot’s posthumous treatise brings the inequality symbols < and > into standard mathematical use.',
    },
    historyImage: {
      wikiTitle: 'Thomas_Harriot',
      caption: {
        bg: 'Томас Хариът (1560 - 1621), въвел знаците за строго неравенство < и >.',
        en: 'Thomas Harriot (1560 - 1621), who introduced the strict inequality signs < and >.',
      },
    },
    prerequisites: [
      'mathematics/algebra/elementary/linear-equations',
      'mathematics/arithmetic/integers/absolute-value',
    ],
    next: [
      'mathematics/algebra/elementary/linear-functions-and-graphs',
      'mathematics/algebra/elementary/algebraic-inequalities',
    ],
  },
  bg: {
    title: 'Линейни неравенства, числови интервали и модулни уравнения',
    history: String.raw`Докато [[mathematics/algebra/elementary/linear-equations|линейното уравнение]] $ax + b = c$ посочва една-единствена точка върху числовата ос, реалните задачи почти винаги задават **граници**: бюджетът е най-много $50$ лв., температурата е над $0^\circ$, скоростта е между $60$ и $90\text{ km/h}$. През **$1631$ - $1632$ г.** посмъртният труд *Artis Analyticae Praxis* на английския математик **Томас Хариът** популяризира модерните знаци **$<$** и **$>$**, които правят работата с **линейни неравенства** и **числови интервали** кристално ясна. Заедно с [[mathematics/arithmetic/integers/absolute-value|абсолютната стойност]], те подготвят пряко [[mathematics/algebra/elementary/algebraic-inequalities|квадратните и дробните неравенства]].`,
    notation: [
      {
        symbol: String.raw`(a, b),\quad [a, b],\quad [a, +\infty)`,
        meaning: String.raw`**Числови интервали**: кръгла скоба (празно кръгче) изключва края, квадратна скоба (плътно кръгче) го включва.`,
      },
      {
        symbol: String.raw`a < b \text{ и } k < 0 \implies k\cdot a > k\cdot b`,
        meaning: String.raw`**Обръщане на знака**: умножаване или делене на неравенство с **отрицателно** число обръща посоката му.`,
      },
      {
        symbol: String.raw`|ax + b| = c \iff ax + b = c \text{ или } ax + b = -c \quad (c \ge 0)`,
        meaning: String.raw`**Модулно уравнение**: две линейни уравнения за $c > 0$, едно за $c = 0$ и **няма решение** при $c < 0$.`,
      },
      {
        symbol: String.raw`|x - a| \le r \iff x \in [a - r, a + r]`,
        meaning: String.raw`**Модулно неравенство**: точките на разстояние най-много $r$ от центъра $a$ образуват затворен интервал.`,
      },
    ],
    axiomsAndDefinitions: String.raw`Четирите еквивалентни преобразувания, с които решаваме всяко линейно неравенство и система от неравенства:`,
    axiomsList: [
      String.raw`**Прибавяне и прехвърляне**: можем да прибавяме или изваждаме произволно число (или израз) от двете страни на неравенството, **без да сменяме знака му**.`,
      String.raw`**Умножение или делене с $k > 0$**: знакът на неравенството се **запазва** ($3x \le 12 \iff x \le 4$).`,
      String.raw`**Умножение или делене с $k < 0$**: знакът на неравенството се **обръща** ($-2x \le 6 \iff x \ge -3$). Това е най-важното правило в цялата тема!`,
      String.raw`**Система от линейни неравенства**: търсим **сечението** ($\cap$) на двата интервала, т.е. числата, които удовлетворяват едновременно и двете условия.`,
    ],
    theorem: String.raw`**Теорема за обръщане на знака при умножение с отрицателно число**: ако $u < v$ и $k < 0$, то $k \cdot u > k \cdot v$.`,
    proof: [
      {
        step: String.raw`**Стъпка 1 (Превод в положителен вид)**: условието $u < v$ по определение означава, че разликата $v - u$ е строго положителна.`,
        formula: String.raw`u < v \iff v - u > 0`,
        reason: String.raw`Върху числовата ос $v$ лежи строго вдясно от $u$, затова разстоянието $v - u$ е положително число.`,
      },
      {
        step: String.raw`**Стъпка 2 (Знак на отрицателния множител $k$)**: условието $k < 0$ означава, че противоположното число $-k$ е строго положително.`,
        formula: String.raw`k < 0 \iff -k > 0`,
        reason: String.raw`Така и двете числа $(v - u)$ и $(-k)$ са строго положителни.`,
      },
      {
        step: String.raw`**Стъпка 3 (Умножение на две положителни числа)**: произведението на две положителни числа е винаги положително.`,
        formula: String.raw`(-k)(v - u) > 0 \iff -kv + ku > 0`,
        reason: String.raw`Разкриваме скобите с разпределителния закон и правилото $(-k)(-u) = +ku$.`,
      },
      {
        step: String.raw`**Стъпка 4 (Прехвърляне на $kv$)**: прибавяме $kv$ към двете страни и получаваме обърнатото неравенство.`,
        formula: String.raw`ku > kv`,
        reason: String.raw`Геометрично умножението по $-1$ отразява числовата ос огледално около $0$, затова по-дясната точка става по-лява.`,
      },
    ],
    keyProperties: [
      {
        title: 'Сравнение на четирите вида интервали',
        formula: String.raw`x > a \iff (a, +\infty), \qquad x \ge a \iff [a, +\infty)`,
        text: String.raw`При безкрайност ($\pm\infty$) скобата е **винаги кръгла**, защото безкрайността не е число.`,
      },
      {
        title: 'Сечение на два интервала (система)',
        formula: String.raw`x \ge -2 \text{ и } x < 5 \iff x \in [-2, 5)`,
        text: String.raw`Нанеси двата интервала с различни щриховки върху една числова ос: решението е двойно защрихованата част.`,
      },
      {
        title: 'Модулно уравнение |ax + b| = c',
        formula: String.raw`|2x - 3| = 5 \iff 2x - 3 = 5 \text{ или } 2x - 3 = -5 \implies x \in \{4, -1\}`,
        text: String.raw`Винаги първо провери знака на дясната страна $c$: при $c < 0$ веднага пишем $x \in \varnothing$.`,
      },
      {
        title: 'Двойно неравенство',
        formula: String.raw`-3 < 2x - 1 \le 7 \iff -2 < 2x \le 8 \iff -1 < x \le 4`,
        text: String.raw`Действията се прилагат едновременно към трите части: лявата, средната и дясната.`,
      },
    ],
    examples: [
      String.raw`**Линейно неравенство с обръщане на знака**: реши $5 - 3x \ge 14$. Прехвърляме $5$: $-3x \ge 9$. Делим двете страни на **$-3 < 0$** и **обръщаме знака**: **$x \le -3$**, т.е. **$x \in (-\infty, -3]$**. Проверка с $x = -4$: $5 - 3(-4) = 17 \ge 14$.`,
      String.raw`**Система от неравенства**: реши $\begin{cases} 2x - 1 > 3 \\ 10 - x \ge 4 \end{cases}$. Първото дава $2x > 4 \implies x > 2$. Второто дава $-x \ge -6 \implies x \le 6$. Сечението на $(2, +\infty)$ и $(-\infty, 6]$ е **$x \in (2, 6]$** (цели решения: $3, 4, 5, 6$).`,
    ],
    exercises: [
      {
        question: String.raw`Реши неравенството $3(x - 2) - 5x < 4$ и намери най-малкото цяло число, което е негово решение.`,
        solution: String.raw`Разкриваме скобите: $3x - 6 - 5x < 4 \implies -2x - 6 < 4 \implies -2x < 10$. Делим на $-2 < 0$ и обръщаме знака: **$x > -5$**, т.е. **$x \in (-5, +\infty)$**. Понеже $-5$ не влиза в интервала, най-малкото цяло решение е **$-4$**.`,
      },
      {
        question: String.raw`Реши модулното уравнение $|3x - 6| = 9$.`,
        solution: String.raw`Понеже $9 > 0$, разделяме на два случая: $3x - 6 = 9 \implies 3x = 15 \implies \mathbf{x_1 = 5}$ или $3x - 6 = -9 \implies 3x = -3 \implies \mathbf{x_2 = -1}$.`,
      },
    ],
  },
  en: {
    title: 'Linear Inequalities, Number-Line Intervals & Absolute-Value Equations',
    history: String.raw`While a [[mathematics/algebra/elementary/linear-equations|linear equation]] $ax + b = c$ pins down a single point on the number line, real-world problems almost always impose **ranges**: a budget of at most $\$50$, temperature above $0^\circ$, speed between $60$ and $90\text{ km/h}$. In **$1631$ - $1632$**, English mathematician **Thomas Harriot’s** posthumous *Artis Analyticae Praxis* popularized the crisp symbols **$<$** and **$>$**, giving **linear inequalities** and **number-line intervals** their modern voice. Paired with [[mathematics/arithmetic/integers/absolute-value|absolute value]], they lead directly into [[mathematics/algebra/elementary/algebraic-inequalities|quadratic and rational inequalities]].`,
    notation: [
      {
        symbol: String.raw`(a, b),\quad [a, b],\quad [a, +\infty)`,
        meaning: String.raw`**Interval notation**: parentheses (open circle) exclude an endpoint, while brackets (filled circle) include it.`,
      },
      {
        symbol: String.raw`a < b \text{ and } k < 0 \implies k\cdot a > k\cdot b`,
        meaning: String.raw`**Sign-flip law**: multiplying or dividing an inequality by a **negative** number reverses its direction.`,
      },
      {
        symbol: String.raw`|ax + b| = c \iff ax + b = c \text{ or } ax + b = -c \quad (c \ge 0)`,
        meaning: String.raw`**Absolute-value equation**: splits into two linear equations for $c > 0$, one for $c = 0$, and **no solution** for $c < 0$.`,
      },
      {
        symbol: String.raw`|x - a| \le r \iff x \in [a - r, a + r]`,
        meaning: String.raw`**Distance interval**: points within distance $r$ of center $a$ form a closed interval.`,
      },
    ],
    axiomsAndDefinitions: String.raw`Four equivalence rules solve every linear inequality and system of inequalities:`,
    axiomsList: [
      String.raw`**Adding or subtracting**: you may add or subtract any real number on both sides **without changing the inequality sign**.`,
      String.raw`**Multiplying or dividing by $k > 0$**: the inequality direction is **preserved** ($3x \le 12 \iff x \le 4$).`,
      String.raw`**Multiplying or dividing by $k < 0$**: the inequality direction **flips** ($-2x \le 6 \iff x \ge -3$). This is the single most important rule to watch.`,
      String.raw`**System of inequalities**: take the **intersection** ($\cap$) of all solution intervals so every condition holds simultaneously.`,
    ],
    theorem: String.raw`**Negative Multiplier Reversal Theorem**: if $u < v$ and $k < 0$, then $k \cdot u > k \cdot v$.`,
    proof: [
      {
        step: String.raw`**Step 1 (Rewrite as a positive difference)**: by definition, $u < v$ means the difference $v - u$ is strictly positive.`,
        formula: String.raw`u < v \iff v - u > 0`,
        reason: String.raw`On the number line $v$ sits strictly to the right of $u$, so the gap $v - u$ is positive.`,
      },
      {
        step: String.raw`**Step 2 (Negate the negative factor $k$)**: since $k < 0$, its opposite $-k$ is strictly positive.`,
        formula: String.raw`k < 0 \iff -k > 0`,
        reason: String.raw`Now both $(v - u)$ and $(-k)$ are strictly positive numbers.`,
      },
      {
        step: String.raw`**Step 3 (Multiply two positive numbers)**: the product of two positive real numbers is always positive.`,
        formula: String.raw`(-k)(v - u) > 0 \iff -kv + ku > 0`,
        reason: String.raw`Distribute $-k$ across $(v - u)$ using $(-k)(-u) = +ku$.`,
      },
      {
        step: String.raw`**Step 4 (Add $kv$ to both sides)**: isolating $ku$ immediately reverses the inequality sign.`,
        formula: String.raw`ku > kv`,
        reason: String.raw`Geometrically, multiplying by $-1$ mirrors the number line across $0$, reversing left-to-right order.`,
      },
    ],
    keyProperties: [
      {
        title: 'Rays & infinity brackets',
        formula: String.raw`x > a \iff (a, +\infty), \qquad x \ge a \iff [a, +\infty)`,
        text: String.raw`Infinity ($\pm\infty$) **always** takes a round parenthesis because infinity is not a real number.`,
      },
      {
        title: 'Intersecting two intervals',
        formula: String.raw`x \ge -2 \text{ and } x < 5 \iff x \in [-2, 5)`,
        text: String.raw`Shade both rays on one number line: the system solution is the doubly shaded overlap.`,
      },
      {
        title: 'Linear absolute-value equations',
        formula: String.raw`|2x - 3| = 5 \iff 2x - 3 = 5 \text{ or } 2x - 3 = -5 \implies x \in \{4, -1\}`,
        text: String.raw`Check the sign of $c$ first: whenever $c < 0$, the solution set is immediately $\varnothing$.`,
      },
      {
        title: 'Compound (double) inequalities',
        formula: String.raw`-3 < 2x - 1 \le 7 \iff -2 < 2x \le 8 \iff -1 < x \le 4`,
        text: String.raw`Apply each addition or division simultaneously to the left, middle, and right parts.`,
      },
    ],
    examples: [
      String.raw`**Sign-flip linear inequality**: solve $5 - 3x \ge 14$. Subtract $5$: $-3x \ge 9$. Divide by **$-3 < 0$** and **flip the sign**: **$x \le -3$**, i.e. **$x \in (-\infty, -3]$**. Check with $x = -4$: $5 - 3(-4) = 17 \ge 14$.`,
      String.raw`**System of two inequalities**: solve $\begin{cases} 2x - 1 > 3 \\ 10 - x \ge 4 \end{cases}$. The first gives $x > 2$ and the second gives $-x \ge -6 \implies x \le 6$. Intersecting $(2, +\infty)$ and $(-\infty, 6]$ yields **$x \in (2, 6]$** (integers $3, 4, 5, 6$).`,
    ],
    exercises: [
      {
        question: String.raw`Solve the inequality $3(x - 2) - 5x < 4$ and find the smallest integer solution.`,
        solution: String.raw`Expand: $3x - 6 - 5x < 4 \implies -2x < 10$. Divide by $-2 < 0$ and flip the sign: **$x > -5$**, i.e. **$x \in (-5, +\infty)$**. Because $-5$ is excluded, the smallest integer solution is **$-4$**.`,
      },
      {
        question: String.raw`Solve the absolute-value equation $|3x - 6| = 9$.`,
        solution: String.raw`Since $9 > 0$, split into two cases: $3x - 6 = 9 \implies \mathbf{x_1 = 5}$ or $3x - 6 = -9 \implies \mathbf{x_2 = -1}$.`,
      },
    ],
  },
  interactive: {
    type: 'linear-inequalities-lab',
    title: {
      bg: String.raw`Лаборатория за линейни неравенства $ax + b \le c$ и числова ос`,
      en: String.raw`Linear Inequality $ax + b \le c$ & Number-Line Interval Lab`,
    },
    intro: {
      bg: String.raw`Променяй коефициентите $a, b, c$ и знака ($<, \le, >, \ge$), за да видиш на живо обръщането на знака при $a < 0$, интервалния запис и оцветения лъч върху числовата ос.`,
      en: String.raw`Change $a, b, c$ and the relation ($<, \le, >, \ge$) to watch the sign flip when $a < 0$, the exact interval notation, and the shaded ray on the number line.`,
    },
  },
};
