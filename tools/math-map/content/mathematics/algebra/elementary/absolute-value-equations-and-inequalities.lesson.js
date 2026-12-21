// Lesson: Absolute Value Equations and Inequalities (BG + EN)
export default {
  meta: {
    id: 'absolute-value-equations-and-inequalities',
    order: 1.35,
    year: 1841,
    yearLabel: { bg: '1841 г.', en: '1841' },
    figure: { bg: 'Карл Вайерщрас', en: 'Karl Weierstrass' },
    timelineNote: {
      bg: 'Карл Вайерщрас въвежда съвременния запис |x| за абсолютна стойност и превръща модулните неравенства в основа на анализа.',
      en: 'Karl Weierstrass introduces the modern vertical-bar notation |x| and builds analysis on absolute value inequalities.',
    },
    historyImage: {
      wikiTitle: 'Karl_Weierstrass',
      caption: {
        bg: 'Карл Вайерщрас (1815 - 1897), въвел съвременните вертикални черти |x| през 1841 г.',
        en: 'Karl Weierstrass (1815 - 1897), who introduced the modern vertical bars |x| in 1841.',
      },
    },
    prerequisites: [
      'mathematics/arithmetic/integers/absolute-value',
      'mathematics/algebra/elementary/linear-equations',
      'mathematics/algebra/elementary/linear-inequalities-and-intervals',
    ],
    next: [
      'mathematics/algebra/elementary/algebraic-inequalities',
      'mathematics/analysis/functions/limits-and-continuity',
    ],
  },
  bg: {
    title: 'Модулни уравнения и неравенства',
    history: String.raw`В урока за [[mathematics/arithmetic/integers/absolute-value|абсолютната стойност]] видяхме, че $|x - a|$ измерва **разстоянието** между $x$ и $a$ върху числовата ос. През **$1841$ г.** немският математик **Карл Вайерщрас** въвежда познатия ни знак с две вертикални черти $|x|$, с който днес записваме инженерни допуски (например „детайл с дължина $50\text{ мм} \pm 0.2\text{ мм}$“ е точно неравенството $|x - 50| \le 0.2$). В училищната алгебра модулните уравнения и неравенства се решават светкавично, щом ги преведем на езика на **разстоянието** или ги разцепим по критичните точки.`,
    notation: [
      {
        symbol: String.raw`|x - a| = r \quad (r > 0)`,
        meaning: String.raw`**Точно на разстояние $r$ от центъра $a$**: дава точно **две решения** $x = a - r$ и $x = a + r$ (при $r = 0$ има едно решение $x = a$, а при $r < 0$ няма решение).`,
      },
      {
        symbol: String.raw`|x - a| < r \iff a - r < x < a + r`,
        meaning: String.raw`**Вътре в интервала около $a$**: всички точки на разстояние по-малко от $r$ от $a$ образуват един **ограничен интервал** $(a - r,\, a + r)$.`,
      },
      {
        symbol: String.raw`|x - a| > r \iff x < a - r \text{ или } x > a + r`,
        meaning: String.raw`**Извън интервала около $a$**: всички точки по-далеч от $r$ от центъра $a$ образуват **два лъча** $(-\infty, a - r) \cup (a + r, +\infty)$.`,
      },
      {
        symbol: String.raw`|A| = |B| \iff A = B \text{ или } A = -B`,
        meaning: String.raw`**Равенство на два модула**: две числа имат еднаква абсолютна стойност точно когато са **равни** или **противоположни**.`,
      },
    ],
    axiomsAndDefinitions: String.raw`Четири основни правила решават всички училищни модулни уравнения и неравенства:`,
    axiomsList: [
      String.raw`**Неотрицателност на модула**: за всяко реално число $A$ е вярно $|A| \ge 0$. Затова $|A| = -5$ и $|A| < -2$ нямат решение ($\varnothing$), докато $|A| > -2$ е вярно за **всяко $x \in \mathbb{R}$**.`,
      String.raw`**Освобождаване от един модул**: при $r \ge 0$ уравнението $|A| = r$ се разпада на $A = r$ или $A = -r$, неравенството $|A| \le r$ е системата $-r \le A \le r$, а $|A| \ge r$ е обединението $A \le -r$ или $A \ge r$.`,
      String.raw`**Равенство на два модула**: $|A| = |B| \iff A = B$ или $A = -B$ (еквивалентно на $A^2 = B^2$, без да въвеждаме чужди корени!).`,
      String.raw`**Метод на интервалите при сума от модули**: при уравнения като $|x - 1| + |x - 5| = 6$ намираме **критичните точки** ($x = 1$ и $x = 5$), в които подмодулните изрази се нулират, и разкриваме модулите поотделно във всеки от получените интервали.`,
    ],
    theorem: String.raw`**Теорема (Еквивалентни преобразувания на модулни уравнения и неравенства)**: за произволен израз $A$ и положително число $r > 0$ са в сила равносилностите **$|A| < r \iff -r < A < r$** и **$|A| > r \iff A < -r \text{ или } A > r$**.`,
    proof: [
      {
        step: String.raw`Изхождаме от точната дефиниция на абсолютната стойност чрез два случая според знака на $A$.`,
        formula: String.raw`|A| = \begin{cases} A, & \text{ако } A \ge 0 \\ -A, & \text{ако } A < 0 \end{cases}`,
        reason: String.raw`Знакът на $A$ разделя всички реални стойности на две несъвместими области.`,
      },
      {
        step: String.raw`Решаваме неравенството $|A| < r$ поотделно в двата случая при $r > 0$.`,
        formula: String.raw`\text{Случай 1: } A \ge 0 \text{ и } A < r \iff 0 \le A < r \qquad \text{Случай 2: } A < 0 \text{ и } -A < r \iff -r < A < 0`,
        reason: String.raw`Умножаването на $-A < r$ по $-1$ обръща знака на неравенството в $A > -r$.`,
      },
      {
        step: String.raw`Обединяваме решенията от двата случая върху числовата ос.`,
        formula: String.raw`(-r, 0) \cup [0, r) = (-r, r) \iff -r < A < r`,
        reason: String.raw`Двата съседни интервала се слепват без прекъсване при $0$ в един общ интервал $(-r, r)$.`,
      },
      {
        step: String.raw`За неравенството $|A| > r$ разглеждаме същите два случая (или вземаме допълнението на $|A| \le r$).`,
        formula: String.raw`(A \ge 0 \text{ и } A > r) \quad\text{ или }\quad (A < 0 \text{ и } -A > r) \iff A > r \text{ или } A < -r`,
        reason: String.raw`Тъй като $r > 0$, условието $A > r$ автоматично гарантира $A \ge 0$, а $A < -r$ гарантира $A < 0$, с което и двете равносилности са доказани.`,
      },
    ],
    keyProperties: [
      {
        title: 'Капанът с отрицателната дясна страна',
        formula: String.raw`|2x - 3| = -4 \implies x \in \varnothing, \qquad |2x - 3| > -4 \implies x \in \mathbb{R}`,
        text: String.raw`Винаги проверявай знака на дясната страна преди да разкриваш скобите, защото модулът никога не е отрицателен.`,
      },
      {
        title: 'Геометрия на допуските',
        formula: String.raw`|x - a| \le r \iff x \in [a - r,\, a + r]`,
        text: String.raw`Всеки симетричен интервал $[p, q]$ се записва кратко с модул около средата си $a = \frac{p+q}{2}$ и радиус $r = \frac{q-p}{2}$.`,
      },
      {
        title: 'Сравнение на два модула',
        formula: String.raw`|A| < |B| \iff A^2 < B^2 \iff (A - B)(A + B) < 0`,
        text: String.raw`Понеже двете страни са неотрицателни, повдигането на квадрат е напълно еквивалентно и веднага се разлага на множители.`,
      },
      {
        title: 'Плато при сума от два модула',
        formula: String.raw`|x - 1| + |x - 5| = 4 \iff x \in [1, 5]`,
        text: String.raw`Сумата на разстоянията от $x$ до $1$ и до $5$ е най-малка (и равна на $4$) за всяка точка между $1$ и $5$!`,
      },
    ],
    examples: [
      String.raw`**Модулно уравнение**: реши $|2x - 5| = 7$. Тъй като $7 > 0$, разцепваме на два случая: $2x - 5 = 7 \implies 2x = 12 \implies x_1 = \mathbf{6}$, или $2x - 5 = -7 \implies 2x = -2 \implies x_2 = \mathbf{-1}$.`,
      String.raw`**Модулно неравенство**: реши $|3x + 1| \le 8$. Записваме двойното неравенство $-8 \le 3x + 1 \le 8$. Изваждаме $1$ от трите части: $-9 \le 3x \le 7$, и делим на $3$: **$-3 \le x \le \frac{7}{3}$**, тоест $x \in \left[-3,\, \frac{7}{3}\right]$.`,
      String.raw`**Сума от два модула по интервали**: реши $|x - 1| + |x - 5| = 6$. Критичните точки са $1$ и $5$. При $x < 1$: $(1-x) + (5-x) = 6 \implies 6 - 2x = 6 \implies x = \mathbf{0}$ (принадлежи на $x < 1$). При $1 \le x \le 5$: $(x-1) + (5-x) = 6 \implies 4 = 6$ (няма решение). При $x > 5$: $(x-1) + (x-5) = 6 \implies 2x = 12 \implies x = \mathbf{6}$ (принадлежи на $x > 5$). Отговор: **$x \in \{0, 6\}$**.`,
    ],
    exercises: [
      {
        question: String.raw`Реши модулното неравенство **$|2x - 3| > 5$** и запиши отговора с интервали.`,
        solution: String.raw`Разпада се на две линейни неравенства: $2x - 3 < -5 \implies 2x < -2 \implies x < -1$, или $2x - 3 > 5 \implies 2x > 8 \implies x > 4$. Отговор: **$x \in (-\infty, -1) \cup (4, +\infty)$**.`,
      },
      {
        question: String.raw`Реши уравнението **$|3x - 2| = |x + 6|$**.`,
        solution: String.raw`От $|A| = |B|$ получаваме $3x - 2 = x + 6 \implies 2x = 8 \implies x_1 = \mathbf{4}$, или $3x - 2 = -(x + 6) \implies 4x = -4 \implies x_2 = \mathbf{-1}$. Отговор: **$x \in \{-1, 4\}$**.`,
      },
    ],
  },
  en: {
    title: 'Absolute Value Equations and Inequalities',
    history: String.raw`In the [[mathematics/arithmetic/integers/absolute-value|absolute value lesson]], we saw that $|x - a|$ measures the **distance** between $x$ and $a$ on the number line. In **$1841$**, German mathematician **Karl Weierstrass** introduced the modern vertical bars $|x|$, now used everywhere from manufacturing tolerances ($50\text{ mm} \pm 0.2\text{ mm}$ is simply $|x - 50| \le 0.2$) to calculus limits. In school algebra, translating absolute value expressions into **distance** or splitting at critical points solves them cleanly every time.`,
    notation: [
      {
        symbol: String.raw`|x - a| = r \quad (r > 0)`,
        meaning: String.raw`**At exact distance $r$ from center $a$**: gives **two solutions** $x = a - r$ and $x = a + r$ (one solution $x = a$ if $r = 0$, and $\varnothing$ if $r < 0$).`,
      },
      {
        symbol: String.raw`|x - a| < r \iff a - r < x < a + r`,
        meaning: String.raw`**Inside the neighborhood around $a$**: all points closer than $r$ to $a$ form one **bounded interval** $(a - r,\, a + r)$.`,
      },
      {
        symbol: String.raw`|x - a| > r \iff x < a - r \text{ or } x > a + r`,
        meaning: String.raw`**Outside the neighborhood around $a$**: all points farther than $r$ from $a$ form **two rays** $(-\infty, a - r) \cup (a + r, +\infty)$.`,
      },
      {
        symbol: String.raw`|A| = |B| \iff A = B \text{ or } A = -B`,
        meaning: String.raw`**Equality of two moduli**: two expressions share the same absolute value exactly when they are **equal** or **opposites**.`,
      },
    ],
    axiomsAndDefinitions: String.raw`Four core principles cover every school absolute value equation and inequality:`,
    axiomsList: [
      String.raw`**Non-negativity**: $|A| \ge 0$ for every real $A$. Hence $|A| = -5$ and $|A| < -2$ have no solution ($\varnothing$), whereas $|A| > -2$ holds for **all $x \in \mathbb{R}$**.`,
      String.raw`**Removing a single modulus**: for $r \ge 0$, $|A| = r$ splits into $A = \pm r$, $|A| \le r$ becomes $-r \le A \le r$, and $|A| \ge r$ becomes $A \le -r$ or $A \ge r$.`,
      String.raw`**Two absolute values**: $|A| = |B| \iff A = B$ or $A = -B$ (equivalently $A^2 = B^2$, introducing no extraneous roots).`,
      String.raw`**Critical-point splitting**: for sums like $|x - 1| + |x - 5| = 6$, find the zeros ($x = 1, 5$) where the insides change sign, and solve separately on each resulting interval.`,
    ],
    theorem: String.raw`**Theorem (Equivalent Transformations of Absolute Value Inequalities)**: for any real expression $A$ and any positive number $r > 0$, **$|A| < r \iff -r < A < r$** and **$|A| > r \iff A < -r \text{ or } A > r$**.`,
    proof: [
      {
        step: String.raw`Start from the piecewise definition of $|A|$ according to the sign of $A$.`,
        formula: String.raw`|A| = \begin{cases} A, & \text{if } A \ge 0 \\ -A, & \text{if } A < 0 \end{cases}`,
        reason: String.raw`The sign of $A$ partitions all real numbers into two disjoint cases.`,
      },
      {
        step: String.raw`Solve $|A| < r$ separately in both cases for $r > 0$.`,
        formula: String.raw`\text{Case 1: } A \ge 0 \text{ and } A < r \iff 0 \le A < r \qquad \text{Case 2: } A < 0 \text{ and } -A < r \iff -r < A < 0`,
        reason: String.raw`Multiplying $-A < r$ by $-1$ reverses the inequality to $A > -r$.`,
      },
      {
        step: String.raw`Take the union of both solution pieces on the number line.`,
        formula: String.raw`(-r, 0) \cup [0, r) = (-r, r) \iff -r < A < r`,
        reason: String.raw`The two adjacent intervals join seamlessly at $0$ into the single interval $(-r, r)$.`,
      },
      {
        step: String.raw`For $|A| > r$, evaluate the same two cases (or take the complement of $|A| \le r$).`,
        formula: String.raw`(A \ge 0 \text{ and } A > r) \quad\text{ or }\quad (A < 0 \text{ and } -A > r) \iff A > r \text{ or } A < -r`,
        reason: String.raw`Because $r > 0$, $A > r$ automatically satisfies $A \ge 0$ and $A < -r$ satisfies $A < 0$, completing both equivalences.`,
      },
    ],
    keyProperties: [
      {
        title: 'Negative right-hand side trap',
        formula: String.raw`|2x - 3| = -4 \implies x \in \varnothing, \qquad |2x - 3| > -4 \implies x \in \mathbb{R}`,
        text: String.raw`Always inspect the sign of the right-hand side before removing bars, since an absolute value is never negative.`,
      },
      {
        title: 'Tolerance interval geometry',
        formula: String.raw`|x - a| \le r \iff x \in [a - r,\, a + r]`,
        text: String.raw`Every closed interval $[p, q]$ can be rewritten using its midpoint $a = \frac{p+q}{2}$ and half-width $r = \frac{q-p}{2}$.`,
      },
      {
        title: 'Comparing two moduli',
        formula: String.raw`|A| < |B| \iff A^2 < B^2 \iff (A - B)(A + B) < 0`,
        text: String.raw`Since both sides are non-negative, squaring preserves equivalence and immediately factors as a difference of squares.`,
      },
      {
        title: 'Flat minimum for a sum of two moduli',
        formula: String.raw`|x - 1| + |x - 5| = 4 \iff x \in [1, 5]`,
        text: String.raw`The sum of distances from $x$ to $1$ and $5$ reaches its minimum value $4$ on the entire segment $[1, 5]$.`,
      },
    ],
    examples: [
      String.raw`**Equation**: solve $|2x - 5| = 7$. Since $7 > 0$, either $2x - 5 = 7 \implies x_1 = \mathbf{6}$ or $2x - 5 = -7 \implies x_2 = \mathbf{-1}$.`,
      String.raw`**Bounded inequality**: solve $|3x + 1| \le 8$. Rewrite as $-8 \le 3x + 1 \le 8$, subtract $1$ to get $-9 \le 3x \le 7$, and divide by $3$: **$x \in \left[-3,\, \frac{7}{3}\right]$**.`,
      String.raw`**Sum of two moduli**: solve $|x - 1| + |x - 5| = 6$. Split at $1$ and $5$. For $x < 1$, $6 - 2x = 6 \implies x = \mathbf{0}$. For $1 \le x \le 5$, $4 = 6$ (impossible). For $x > 5$, $2x - 6 = 6 \implies x = \mathbf{6}$. Solution: **$x \in \{0, 6\}$**.`,
    ],
    exercises: [
      {
        question: String.raw`Solve **$|2x - 3| > 5$** and express the solution in interval notation.`,
        solution: String.raw`Split into $2x - 3 < -5 \implies x < -1$ or $2x - 3 > 5 \implies x > 4$. Answer: **$x \in (-\infty, -1) \cup (4, +\infty)$**.`,
      },
      {
        question: String.raw`Solve the equation **$|3x - 2| = |x + 6|$**.`,
        solution: String.raw`Either $3x - 2 = x + 6 \implies x_1 = \mathbf{4}$ or $3x - 2 = -(x + 6) \implies 4x = -4 \implies x_2 = \mathbf{-1}$. Answer: **$x \in \{-1, 4\}$**.`,
      },
    ],
  },
  interactive: {
    type: 'abs-eq-ineq-lab',
    title: {
      bg: 'Лаборатория за модулни уравнения и неравенства |x − a| ⋚ r',
      en: 'Absolute Value Equations & Inequalities Lab |x − a| ⋚ r',
    },
    intro: {
      bg: String.raw`Избери център $a$, радиус $r$ (включително $0$ или отрицателно число) и знак ($=, <, \le, >, \ge$), за да видиш множеството от решения директно върху числовата ос.`,
      en: String.raw`Adjust center $a$, radius $r$ (including $0$ or negative values), and operator ($=, <, \le, >, \ge$) to watch the solution set update live on the number line.`,
    },
  },
};
