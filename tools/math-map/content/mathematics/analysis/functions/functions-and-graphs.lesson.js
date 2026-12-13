// Lesson: Functions and Graphs (BG + EN, clear human explanations and complete step-by-step proofs)
export default {
  meta: {
    id: 'functions-and-graphs',
    order: 1,
    year: 1748,
    yearLabel: { bg: '1748 г.', en: '1748' },
    figure: { bg: 'Леонард Ойлер', en: 'Leonhard Euler' },
    timelineNote: {
      bg: 'Ойлер въвежда записа f(x) и поставя понятието функция в центъра на целия математически анализ.',
      en: 'Euler introduces the notation f(x) and places the concept of a function at the center of mathematical analysis.',
    },
    historyImage: {
      wikiTitle: 'Leonhard_Euler',
      caption: {
        bg: 'Леонард Ойлер (1707 - 1783), въвел съвременния запис f(x) и систематизирал теорията на функциите',
        en: 'Leonhard Euler (1707 - 1783), who introduced modern f(x) notation and organized the theory of functions',
      },
    },
    prerequisites: [
      'mathematics/geometry/analytic/coordinate-plane',
      'mathematics/geometry/analytic/line-equation',
      'mathematics/algebra/elementary/quadratic-equations',
    ],
    next: [
      'mathematics/analysis/functions/limits-and-continuity',
      'mathematics/analysis/differential/derivatives',
    ],
  },
  bg: {
    title: 'Функции и графики',
    history: String.raw`В природата и ежедневието величините постоянно зависят една от друга: изминатият път зависи от времето, сметката за ток зависи от изразходваните киловатчасове, а температурата на въздуха се мени през денонощието. През **1734** и **1748 г.** швейцарският математик Леонард Ойлер въвежда краткия запис **$f(x)$** и поставя **функцията** в центъра на съвременната наука. Когато нанесем всички двойки „вход и резултат“ **$(x, f(x))$** като точки в [[mathematics/geometry/analytic/coordinate-plane|координатната равнина]], формулата се превръща в **графика**, на която веднага се вижда къде величината расте, къде намалява и къде достига най-високата или най-ниската си точка.`,
    notation: [
      {
        symbol: String.raw`f(x)`,
        meaning: String.raw`Чете се „еф от хикс“: **резултатът**, който правилото $f$ дава, когато в него поставим входното число $x$. Тук скобите показват вход, а не умножение на $f$ по $x$.`,
      },
      {
        symbol: String.raw`x`,
        meaning: String.raw`**Входното (независимото) число**, което избираме свободно и нанасяме по хоризонталната ос.`,
      },
      {
        symbol: String.raw`y`,
        meaning: String.raw`**Полученият резултат (зависимата величина)** $y = f(x)$, който нанасяме по вертикалната ос.`,
      },
      {
        symbol: String.raw`D_f`,
        meaning: String.raw`**Дефиниционно множество** на функцията $f$: всички позволени входни числа $x$, за които формулата може да се пресметне без забранени действия (като деление на **$0$**).`,
      },
      {
        symbol: String.raw`\mathbb{R}`,
        meaning: String.raw`Множеството на всички [[mathematics/arithmetic/real/irrational-numbers|реални числа]], всички числа върху числовата права (положителни, отрицателни, нула, дроби и ирационални числа).`,
      },
      {
        symbol: String.raw`(x, f(x))`,
        meaning: String.raw`**Точка от графиката** на функцията: първата координата $x$ се отчита по хоризонталната ос $Ox$, а височината $f(x)$, по вертикалната ос $Oy$.`,
      },
      {
        symbol: String.raw`V(x_v, y_v)`,
        meaning: String.raw`**Върхът на параболата**: най-ниската точка (ако параболата е обърната нагоре) или най-високата точка (ако е обърната надолу), с координати $x_v$ и $y_v = f(x_v)$.`,
      },
    ],
    axiomsAndDefinitions: String.raw`**Функцията** е точно правило за пресмятане: подаваме позволено число $x$ и получаваме **точно един определен резултат** $y = f(x)$.`,
    axiomsList: [
      String.raw`**Единственост на резултата**: за всяко позволено входно число $x$ функцията връща **точно една стойност** $y$, а не две различни. На чертеж това означава, че всяка вертикална права пресича графиката най-много в **$1$** точка.`,
      String.raw`**Допустими стойности ($D_f$)**: преди да работим с една формула, проверяваме кои числа $x$ са забранени, най-често онези, които правят знаменател равен на **$0$** или поставят отрицателно число под [[mathematics/arithmetic/real/powers-and-roots|квадратен корен]]. Например за $f(x) = \frac{1}{x}$ е забранено единствено **$x = 0$**.`,
      String.raw`**Нули (корени) на функцията**: числата $x$, при които резултатът е нула, тоест **$f(x) = 0$**. Върху графиката това са точките, в които кривата пресича хоризонталната ос $Ox$.`,
      String.raw`**Квадратна функция**: функция от вида **$f(x) = a x^2 + b x + c$** с **$a \neq 0$**. Графиката ѝ е симетрична крива, наречена **парабола**, при **$a > 0$** рамената ѝ сочат нагоре (има най-ниска точка), а при **$a < 0$** сочат надолу (има най-висока точка).`,
    ],
    theorem: String.raw`Всяка [[mathematics/algebra/elementary/quadratic-equations|квадратна функция]] **$f(x) = a x^2 + b x + c$** ($a \neq 0$) може да се запише във вида **$f(x) = a(x - x_v)^2 + y_v$**, където **$x_v = -\frac{b}{2a}$** и **$y_v = f(x_v)$**. От този запис следва, че точката **$V(x_v, y_v)$** е **върхът на параболата**: **най-малката стойност** на функцията при $a > 0$ и **най-голямата** при $a < 0$.`,
    proof: [
      {
        step: String.raw`Изнасяме коефициента $a$ пред скоби от първите два члена, които съдържат $x$, а свободния член $c$ оставяме отвън.`,
        formula: String.raw`f(x) = a\left(x^2 + \frac{b}{a} x\right) + c`,
        reason: String.raw`По условие **$a \neq 0$**, затова делението на $a$ е позволено. Така пред $x^2$ остава коефициент **$1$**, което улеснява отделянето на [[mathematics/algebra/elementary/polynomials-and-identities|точен квадрат]].`,
      },
      {
        step: String.raw`Записваме $\frac{b}{a}x$ като удвоено произведение $2 \cdot x \cdot \frac{b}{2a}$, за да видим кое число липсва за формулата $(u + v)^2 = u^2 + 2uv + v^2$.`,
        formula: String.raw`f(x) = a\left(x^2 + 2 \cdot x \cdot \frac{b}{2a} + \left(\frac{b}{2a}\right)^2 - \left(\frac{b}{2a}\right)^2\right) + c`,
        reason: String.raw`Прибавяме и веднага изваждаме едно и също число $\left(\frac{b}{2a}\right)^2 = \frac{b^2}{4a^2}$ вътре в скобите, така че стойността на израза не се променя.`,
      },
      {
        step: String.raw`Свиваме първите три члена в скобите в един квадрат $\left(x + \frac{b}{2a}\right)^2$ и умножаваме останалия член $-\frac{b^2}{4a^2}$ по $a$, за да го извадим извън скобите.`,
        formula: String.raw`f(x) = a\left(x + \frac{b}{2a}\right)^2 - a \cdot \frac{b^2}{4a^2} + c = a\left(x + \frac{b}{2a}\right)^2 + \left(c - \frac{b^2}{4a}\right)`,
        reason: String.raw`В произведението $a \cdot \frac{b^2}{4a^2}$ едното $a$ в числителя и знаменателя се съкращават и остава $\frac{b^2}{4a}$.`,
      },
      {
        step: String.raw`Въвеждаме кратките означения **$x_v = -\frac{b}{2a}$** и **$y_v = c - \frac{b^2}{4a}$**. Тогава $x + \frac{b}{2a} = x - x_v$ и формулата добива вида на теоремата.`,
        formula: String.raw`f(x) = a(x - x_v)^2 + y_v, \qquad f(x_v) = a \cdot 0^2 + y_v = y_v`,
        reason: String.raw`Заместването $x = x_v$ нулира квадрата и потвърждава, че $y_v$ е точно стойността на функцията в точката $x_v$.`,
      },
      {
        step: String.raw`Използваме факта, че квадратът на всяко реално число е **неотрицателен**: **$(x - x_v)^2 \ge 0$**, и става равен на **$0$** единствено при **$x = x_v$**.`,
        formula: String.raw`a > 0 \implies a(x - x_v)^2 \ge 0 \implies f(x) \ge y_v, \qquad a < 0 \implies a(x - x_v)^2 \le 0 \implies f(x) \le y_v`,
        reason: String.raw`Следователно при **$a > 0$** функцията никога не пада под **$y_v$**, а при **$a < 0$** никога не се качва над **$y_v$**. Освен това за две точки на равно разстояние от $x_v$ квадратът дава една и съща стойност, затова правата **$x = x_v$** е **ос на симетрия**.`,
      },
    ],
    keyProperties: [
      {
        title: 'Проверка с вертикална права',
        formula: String.raw`\text{за всяко } x \in D_f \text{ има точно едно } y = f(x)`,
        text: String.raw`Една крива в равнината е **графика на функция** само ако никоя вертикална права не я пресича в **$2$** или повече точки. Окръжността например не е графика на една функция, защото вертикалната права я пресича на **$2$** места.`,
      },
      {
        title: 'Четни и нечетни функции',
        formula: String.raw`f(-x) = f(x) \text{ (четна)}, \qquad f(-x) = -f(x) \text{ (нечетна)}`,
        text: String.raw`**Четната функция** (като $x^2$) дава еднакъв резултат за $x$ и $-x$, затова графиката ѝ е огледална спрямо оста $Oy$. **Нечетната функция** (като $x^3$) сменя знака на резултата при смяна на знака на $x$, затова графиката ѝ е симетрична спрямо точката **$(0, 0)$**.`,
      },
      {
        title: 'Растене и намаляване (монотонност)',
        formula: String.raw`x_1 < x_2 \implies f(x_1) < f(x_2) \text{ (растяща)}`,
        text: String.raw`Когато следим графиката отляво надясно, **растящата функция** върви нагоре, а **намаляващата** слиза надолу.`,
      },
      {
        title: 'Преместване на графика',
        formula: String.raw`g(x) = f(x - p) + q`,
        text: String.raw`Ако заменим $x$ с $x - p$, цялата графика се премества **надясно с $p$ единици** (или наляво при $p < 0$). Прибавянето на $q$ я повдига **нагоре с $q$ единици** (или я сваля надолу при $q < 0$).`,
      },
    ],
    examples: [
      String.raw`Нека $f(x) = 2x - 5$ ([[mathematics/geometry/analytic/line-equation|линейна функция]]). За вход **$x = 4$** пресмятаме $f(4) = 2 \cdot 4 - 5 = 3$, тоест точката **$(4, 3)$** лежи на графиката. За да намерим нулата (където графиката пресича оста $Ox$), решаваме $2x - 5 = 0$ и получаваме **$x = 2.5$**.`,
      String.raw`За квадратната функция $f(x) = x^2 - 4x + 3$ коефициентите са **$a = 1$**, **$b = -4$**, **$c = 3$**. Намираме върха: $x_v = -\frac{-4}{2 \cdot 1} = 2$ и $y_v = f(2) = 2^2 - 4 \cdot 2 + 3 = -1$. Върхът е **$V(2, -1)$** и понеже $a = 1 > 0$, **най-малката стойност** на функцията е **$-1$**.`,
    ],
    exercises: [
      {
        question: String.raw`Намери **дефиниционното множество** на функцията $f(x) = \frac{1}{x - 3}$ и пресметни **$f(5)$**.`,
        solution: String.raw`Знаменателят не може да бъде нула, затова поставяме условие $x - 3 \neq 0$, откъдето **$x \neq 3$** (всички реални числа без **$3$**). За $x = 5$ заместваме във формулата: $f(5) = \frac{1}{5 - 3} = \mathbf{\frac{1}{2}}$.`,
      },
      {
        question: String.raw`Намери **върха** и **най-малката стойност** на функцията $f(x) = x^2 - 6x + 11$.`,
        solution: String.raw`Коефициентите са $a = 1 > 0$ и $b = -6$, затова $x_v = -\frac{-6}{2 \cdot 1} = 3$. Заместваме $x = 3$ във формулата: $y_v = f(3) = 3^2 - 6 \cdot 3 + 11 = 9 - 18 + 11 = 2$. Върхът е **$V(3, 2)$**, а най-малката стойност е **$2$**.`,
      },
    ],
  },
  en: {
    title: 'Functions and Graphs',
    history: String.raw`In nature and everyday life, quantities constantly depend on one another: distance depends on travel time, an electricity bill depends on kilowatt-hours used, and air temperature varies over the course of a day. In **1734** and **1748**, the Swiss mathematician Leonhard Euler introduced the compact notation **$f(x)$** and placed **functions** at the center of modern science. Plotting every input-output pair **$(x, f(x))$** in the [[mathematics/geometry/analytic/coordinate-plane|coordinate plane]] turns a formula into a **graph** where rises, drops, peaks, and lowest points are visible at a glance.`,
    notation: [
      {
        symbol: String.raw`f(x)`,
        meaning: String.raw`Read as "f of x": the **output** returned by rule $f$ when given the input $x$. The parentheses denote an input, not multiplication of $f$ by $x$.`,
      },
      {
        symbol: String.raw`x`,
        meaning: String.raw`The **input (independent variable)** that we choose freely along the horizontal axis.`,
      },
      {
        symbol: String.raw`y`,
        meaning: String.raw`The **resulting output (dependent variable)** $y = f(x)$, plotted along the vertical axis.`,
      },
      {
        symbol: String.raw`D_f`,
        meaning: String.raw`**Domain** of $f$: the collection of all allowed input numbers $x$ for which the formula can be computed without forbidden operations such as dividing by **$0$**.`,
      },
      {
        symbol: String.raw`\mathbb{R}`,
        meaning: String.raw`The set of all [[mathematics/arithmetic/real/irrational-numbers|real numbers]], every point on the number line (positive, negative, zero, fractions, and irrational numbers).`,
      },
      {
        symbol: String.raw`(x, f(x))`,
        meaning: String.raw`A **point on the graph** of $f$: the horizontal coordinate is $x$ along the $x$-axis and the vertical height is $f(x)$ along the $y$-axis.`,
      },
      {
        symbol: String.raw`V(x_v, y_v)`,
        meaning: String.raw`**Vertex of a parabola**: its lowest point (when opening upward) or highest point (when opening downward), with coordinates $x_v$ and $y_v = f(x_v)$.`,
      },
    ],
    axiomsAndDefinitions: String.raw`A **function** is an unambiguous calculation rule: for every allowed input $x$, it produces **one and only one output** $y = f(x)$.`,
    axiomsList: [
      String.raw`**Uniqueness of the output**: a single allowed input $x$ cannot yield two different outputs $y$. On a graph, every vertical line crosses the curve at most **$1$** time.`,
      String.raw`**Allowed inputs (domain $D_f$)**: before working with a formula, we exclude any $x$ that causes division by **$0$** or takes a [[mathematics/arithmetic/real/powers-and-roots|square root]] of a negative number. For example, $f(x) = \frac{1}{x}$ excludes only **$x = 0$**.`,
      String.raw`**Zeros (roots) of a function**: the inputs $x$ where **$f(x) = 0$**. Geometrically, these are the points where the graph crosses the horizontal $x$-axis.`,
      String.raw`**Quadratic function**: a rule of the form **$f(x) = a x^2 + b x + c$** with **$a \neq 0$**. Its graph is a symmetric curve called a **parabola**, opening upward with a lowest point when **$a > 0$**, and downward with a highest point when **$a < 0$**.`,
    ],
    theorem: String.raw`Every [[mathematics/algebra/elementary/quadratic-equations|quadratic function]] **$f(x) = a x^2 + b x + c$** ($a \neq 0$) can be rewritten in **vertex form** **$f(x) = a(x - x_v)^2 + y_v$**, where **$x_v = -\frac{b}{2a}$** and **$y_v = f(x_v)$**. Therefore **$V(x_v, y_v)$** is the **vertex of the parabola**: the **global minimum** when $a > 0$ and the **global maximum** when $a < 0$.`,
    proof: [
      {
        step: String.raw`Factor the leading coefficient $a$ out of the two terms containing $x$, leaving the constant $c$ outside.`,
        formula: String.raw`f(x) = a\left(x^2 + \frac{b}{a} x\right) + c`,
        reason: String.raw`Because **$a \neq 0$**, dividing by $a$ is valid and leaves coefficient **$1$** in front of $x^2$, which prepares the parentheses for [[mathematics/algebra/elementary/polynomials-and-identities|completing the square]].`,
      },
      {
        step: String.raw`Rewrite $\frac{b}{a}x$ as $2 \cdot x \cdot \frac{b}{2a}$ so we can see which constant completes $(u + v)^2 = u^2 + 2uv + v^2$.`,
        formula: String.raw`f(x) = a\left(x^2 + 2 \cdot x \cdot \frac{b}{2a} + \left(\frac{b}{2a}\right)^2 - \left(\frac{b}{2a}\right)^2\right) + c`,
        reason: String.raw`Adding and immediately subtracting the same quantity $\left(\frac{b}{2a}\right)^2 = \frac{b^2}{4a^2}$ inside the parentheses keeps the expression identical.`,
      },
      {
        step: String.raw`Group the first three terms inside the parentheses into a single square $\left(x + \frac{b}{2a}\right)^2$, and multiply the remaining term $-\frac{b^2}{4a^2}$ by $a$ to move it outside.`,
        formula: String.raw`f(x) = a\left(x + \frac{b}{2a}\right)^2 - a \cdot \frac{b^2}{4a^2} + c = a\left(x + \frac{b}{2a}\right)^2 + \left(c - \frac{b^2}{4a}\right)`,
        reason: String.raw`In $a \cdot \frac{b^2}{4a^2}$, one factor of $a$ cancels between numerator and denominator, leaving $\frac{b^2}{4a}$.`,
      },
      {
        step: String.raw`Introduce the shorthand **$x_v = -\frac{b}{2a}$** and **$y_v = c - \frac{b^2}{4a}$**. Then $x + \frac{b}{2a} = x - x_v$, giving the vertex form.`,
        formula: String.raw`f(x) = a(x - x_v)^2 + y_v, \qquad f(x_v) = a \cdot 0^2 + y_v = y_v`,
        reason: String.raw`Evaluating at $x = x_v$ makes the squared term zero and confirms that $y_v$ is indeed $f(x_v)$.`,
      },
      {
        step: String.raw`Use the fact that the square of any real number is **nonnegative**: **$(x - x_v)^2 \ge 0$**, equaling **$0$** only when **$x = x_v$**.`,
        formula: String.raw`a > 0 \implies a(x - x_v)^2 \ge 0 \implies f(x) \ge y_v, \qquad a < 0 \implies a(x - x_v)^2 \le 0 \implies f(x) \le y_v`,
        reason: String.raw`Thus $f(x)$ never falls below **$y_v$** when **$a > 0$** and never rises above **$y_v$** when **$a < 0$**. Moreover, inputs at equal distances from $x_v$ produce the same square, so **$x = x_v$** is the **axis of symmetry**.`,
      },
    ],
    keyProperties: [
      {
        title: 'Vertical line test',
        formula: String.raw`\text{each } x \in D_f \text{ has exactly one } y = f(x)`,
        text: String.raw`A curve in the plane is the **graph of a function** if and only if no vertical line meets it at **$2$** or more points. A circle, for instance, is not a single function because vertical lines cross it **$2$** times.`,
      },
      {
        title: 'Even and odd functions',
        formula: String.raw`f(-x) = f(x) \text{ (even)}, \qquad f(-x) = -f(x) \text{ (odd)}`,
        text: String.raw`An **even function** (like $x^2$) gives the same output for $x$ and $-x$, making its graph mirror-symmetric across the $y$-axis. An **odd function** (like $x^3$) reverses sign when $x$ reverses sign, giving $180^\circ$ symmetry around **$(0, 0)$**.`,
      },
      {
        title: 'Increasing and decreasing',
        formula: String.raw`x_1 < x_2 \implies f(x_1) < f(x_2) \text{ (increasing)}`,
        text: String.raw`Moving from left to right along the graph, an **increasing function** climbs upward while a **decreasing function** slopes downward.`,
      },
      {
        title: 'Shifting a graph',
        formula: String.raw`g(x) = f(x - p) + q`,
        text: String.raw`Replacing $x$ with $x - p$ shifts the graph **right by $p$ units** (or left if $p < 0$). Adding $q$ shifts it **up by $q$ units** (or down if $q < 0$).`,
      },
    ],
    examples: [
      String.raw`Let $f(x) = 2x - 5$ (a [[mathematics/geometry/analytic/line-equation|linear function]]). For input **$x = 4$** we get $f(4) = 2 \cdot 4 - 5 = 3$, so **$(4, 3)$** lies on the graph. Solving $2x - 5 = 0$ gives the zero **$x = 2.5$**, where the line crosses the $x$-axis.`,
      String.raw`For $f(x) = x^2 - 4x + 3$, we have **$a = 1$**, **$b = -4$**, **$c = 3$**. The vertex is $x_v = -\frac{-4}{2 \cdot 1} = 2$ and $y_v = f(2) = 4 - 8 + 3 = -1$, so **$V(2, -1)$** is the lowest point and **$-1$** is the **minimum value**.`,
    ],
    exercises: [
      {
        question: String.raw`Find the **domain** of $f(x) = \frac{1}{x - 3}$ and evaluate **$f(5)$**.`,
        solution: String.raw`The denominator cannot be zero, so $x - 3 \neq 0$, meaning **$x \neq 3$** (all real numbers except **$3$**). Substituting $x = 5$ gives $f(5) = \frac{1}{5 - 3} = \mathbf{\frac{1}{2}}$.`,
      },
      {
        question: String.raw`Find the **vertex** and **minimum value** of $f(x) = x^2 - 6x + 11$.`,
        solution: String.raw`Here $a = 1 > 0$ and $b = -6$, so $x_v = -\frac{-6}{2 \cdot 1} = 3$. Plugging $x = 3$ into the formula gives $y_v = f(3) = 9 - 18 + 11 = 2$. The vertex is **$V(3, 2)$** and the minimum value is **$2$**.`,
      },
    ],
  },
  interactive: {
    type: 'function-explorer-lab',
    title: {
      bg: 'Изследовател на парабола: f(x) = a·x² + b·x + c',
      en: 'Quadratic function explorer: f(x) = a·x² + b·x + c',
    },
    intro: {
      bg: String.raw`Промени коефициентите $a$, $b$, $c$ и точката $x_0$, за да видиш как се движи върхът $V(x_v, y_v)$, формата на параболата и стойността $f(x_0)$.`,
      en: String.raw`Adjust coefficients $a$, $b$, $c$, and input $x_0$ to watch the vertex $V(x_v, y_v)$, parabola shape, and value $f(x_0)$ update live.`,
    },
  },
};
