// Lesson: Quadratic Equations and the Discriminant (BG + EN, sequential natural language, cross-links, bold key terms)
export default {
  meta: {
    id: 'quadratic-equations',
    order: 2,
    year: 830,
    yearLabel: { bg: 'ок. 830 г.', en: 'c. 830 CE' },
    figure: { bg: 'Ал-Хорезми и Бхаскара II', en: 'Al-Khwarizmi & Bhaskara II' },
    timelineNote: {
      bg: 'Ал-Хорезми решава квадратни уравнения чрез геометрично допълване до квадрат, а по-късно Бхаскара II описва общата формула за двата корена.',
      en: 'Al-Khwarizmi solves quadratic equations by completing a geometric square, and Bhaskara II later states the general two-root formula.',
    },
    historyImage: {
      wikiTitle: 'Quadratic_formula',
      caption: {
        bg: 'Допълване до точен квадрат: методът, с който се извежда формулата за квадратното уравнение',
        en: 'Completing the square: the method behind the quadratic formula',
      },
    },
    prerequisites: [
      'mathematics/algebra/elementary/linear-equations',
      'mathematics/arithmetic/real/powers-and-roots',
    ],
    next: ['mathematics/algebra/elementary/systems-of-linear-equations'],
  },
  bg: {
    title: 'Квадратни уравнения и дискриминанта',
    history: String.raw`В [[mathematics/algebra/elementary/linear-equations|линейните уравнения]] неизвестното $x$ се среща само на първа степен и се отделя с просто прехвърляне. Когато обаче в уравнението се появи и **$x^2$** (втора степен), прехвърлянето вече не помага, защото не можем да съберем $x^2$ и $x$ в един член. Около **830 г.** Ал-Хорезми решава този проблем с красива идея: към израза $x^2 + px$ прибавяме подходящо число, за да се свие в един-единствен **точен квадрат** от [[mathematics/algebra/elementary/polynomials-and-identities|формулите за съкратено умножение]]. По-късно индийският математик Бхаскара II и европейските алгебристи превръщат този метод в една обща формула.`,
    notation: [
      {
        symbol: String.raw`a,\, b,\, c`,
        meaning: String.raw`Трите известни числа в уравнението: $a$ е коефициентът пред $x^2$ (**$a \neq 0$**, иначе уравнението става линейно), $b$ е пред $x$, а $c$ е свободният член.`,
      },
      {
        symbol: String.raw`\sqrt{D}`,
        meaning: String.raw`**Квадратен корен** от числото $D$ (виж [[mathematics/arithmetic/real/powers-and-roots|степени и корени]]): неотрицателното число, чийто квадрат е равен на $D$. Има смисъл за реални числа само при **$D \ge 0$**.`,
      },
      {
        symbol: String.raw`D`,
        meaning: String.raw`**Дискриминантата** на квадратното уравнение, равна на $b^2 - 4ac$. Името идва от думата „разграничавам“, защото знакът на $D$ веднага разграничава дали уравнението има **$2$**, **$1$** или **$0$** реални корена.`,
      },
      {
        symbol: String.raw`\pm`,
        meaning: String.raw`Знак **„плюс или минус“**: съкратен запис на две отделни числа, едното се пресмята със знак $+$, другото със знак $-$.`,
      },
      {
        symbol: String.raw`x_1,\, x_2`,
        meaning: String.raw`Двата възможни **корена (решения)** на квадратното уравнение.`,
      },
    ],
    axiomsAndDefinitions: String.raw`Основната идея за решаване на $a x^2 + b x + c = 0$ е да съберем $x^2$ и $x$ в един-единствен точен квадрат, след което да извлечем [[mathematics/arithmetic/real/powers-and-roots|квадратен корен]]:`,
    axiomsList: [
      String.raw`**Квадратно уравнение**: равенство от вида **$a x^2 + b x + c = 0$**, където **$a \neq 0$**.`,
      String.raw`**Точен квадрат**: по формулата $(u + v)^2 = u^2 + 2uv + v^2$ от [[mathematics/algebra/elementary/polynomials-and-identities|предишния урок]] всеки израз $x^2 + 2px$ става точен квадрат $(x + p)^2$, щом добавим $p^2$.`,
      String.raw`**Решения на $t^2 = q$**: ако **$q > 0$**, има две реални решения ($t = \sqrt{q}$ и $t = -\sqrt{q}$), ако **$q = 0$**, има едно решение ($t = 0$), ако **$q < 0$**, няма реално решение, понеже квадратът на никое реално число не е отрицателен.`,
      String.raw`**Геометрична картина (парабола)**: графиката на $y = a x^2 + b x + c$ е плавна U-образна крива (**парабола**), а реалните корени са точките, в които тя пресича хоризонталната ос $Ox$ (там $y = 0$).`,
    ],
    theorem: String.raw`Всяко квадратно уравнение **$a x^2 + b x + c = 0$** (**$a \neq 0$**) с дискриминанта **$D = b^2 - 4ac$**: при **$D > 0$** има **два** различни реални корена **$x_{1,2} = \frac{-b \pm \sqrt{D}}{2a}$**, при **$D = 0$** има **един** корен **$x = -\frac{b}{2a}$**, при **$D < 0$** няма реални корени.`,
    proof: [
      {
        step: String.raw`Искаме пред $x^2$ да стои само $1$, затова делим двете страни на ненулевото число $a$ и прехвърляме свободния член $\frac{c}{a}$ отдясно.`,
        formula: String.raw`x^2 + \frac{b}{a} x = -\frac{c}{a}`,
        reason: String.raw`Тъй като $a \neq 0$, делението на $a$ и изваждането на $\frac{c}{a}$ са напълно обратими равносилни действия, решенията остават същите.`,
      },
      {
        step: String.raw`Искаме лявата страна $x^2 + \frac{b}{a} x$ да стане точен квадрат $(x + v)^2 = x^2 + 2vx + v^2$. Сравняваме $2v = \frac{b}{a}$, тоест $v = \frac{b}{2a}$, и прибавяме $v^2 = \left(\frac{b}{2a}\right)^2 = \frac{b^2}{4a^2}$ към двете страни.`,
        formula: String.raw`x^2 + 2 \cdot x \cdot \frac{b}{2a} + \left(\frac{b}{2a}\right)^2 = \frac{b^2}{4a^2} - \frac{c}{a}`,
        reason: String.raw`Прибавянето на едно и също число към двете страни запазва равенството и допълва лявата страна точно до формулата $(u + v)^2$.`,
      },
      {
        step: String.raw`Свиваме лявата страна като квадрат $(x + \frac{b}{2a})^2$, а в дясната страна привеждаме дробите под общ знаменател $4a^2$ (умножаваме числителя и знаменателя на $\frac{c}{a}$ по $4a$).`,
        formula: String.raw`\left(x + \frac{b}{2a}\right)^2 = \frac{b^2 - 4ac}{4a^2} = \frac{D}{4a^2}`,
        reason: String.raw`Числителят отдясно е точно **$D = b^2 - 4ac$**. Понеже знаменателят $4a^2$ винаги е положителен ($a \neq 0$), знакът на цялата дроб отдясно зависи само от знака на $D$.`,
      },
      {
        step: String.raw`Ако **$D < 0$**, дясната страна е отрицателна и няма как да е равна на квадрат $\left(x + \frac{b}{2a}\right)^2 \ge 0$, няма реални корени. При **$D \ge 0$** извличаме квадратен корен от двете страни и прехвърляме $\frac{b}{2a}$.`,
        formula: String.raw`x + \frac{b}{2a} = \pm \frac{\sqrt{D}}{2a} \iff x_{1,2} = \frac{-b \pm \sqrt{D}}{2a}`,
        reason: String.raw`Знаците $+$ и $-$ при $D > 0$ дават **два** различни корена. При $D = 0$ имаме $\sqrt{0} = 0$, затова двата корена се сливат в един: **$x = -\frac{b}{2a}$**.`,
      },
    ],
    keyProperties: [
      {
        title: 'Брой реални корени според знака на D',
        formula: String.raw`D > 0 \implies 2 \text{ корена}, \quad D = 0 \implies 1 \text{ корен}, \quad D < 0 \implies 0 \text{ реални корена}`,
        text: String.raw`Преди да смятаме корени, изчисляваме първо $D = b^2 - 4ac$. Ако $D < 0$, спираме веднага, уравнението няма реални решения.`,
      },
      {
        title: 'Формули на Виет',
        formula: String.raw`x_1 + x_2 = -\frac{b}{a}, \qquad x_1 \cdot x_2 = \frac{c}{a}`,
        text: String.raw`Когато корените съществуват, сборът им винаги е **$-\frac{b}{a}$**, а произведението им е **$\frac{c}{a}$**. Това служи и за светкавична проверка, и за намиране на цели корени наум.`,
      },
      {
        title: 'Разлагане на квадратен тричлен',
        formula: String.raw`a x^2 + b x + c = a(x - x_1)(x - x_2)`,
        text: String.raw`Щом знаем корените $x_1$ и $x_2$, квадратният израз се записва като произведение от два линейни множителя, основа за [[mathematics/algebra/elementary/algebraic-inequalities|решаване на квадратни неравенства]].`,
      },
      {
        title: 'Връх на параболата',
        formula: String.raw`x_V = -\frac{b}{2a}, \qquad y_V = -\frac{D}{4a}`,
        text: String.raw`Точката с абсциса $x_V = -\frac{b}{2a}$ лежи точно по средата между корените и показва най-ниската (при $a > 0$) или най-високата (при $a < 0$) точка на параболата.`,
      },
    ],
    examples: [
      String.raw`Решаваме **$x^2 - 5x + 6 = 0$**. Тук **$a = 1$**, **$b = -5$**, **$c = 6$**. Дискриминантата е $D = (-5)^2 - 4 \cdot 1 \cdot 6 = 25 - 24 = \mathbf{1} > 0$. По формулата намираме $x_1 = \frac{5 - 1}{2} = \mathbf{2}$ и $x_2 = \frac{5 + 1}{2} = \mathbf{3}$. Проверка по Виет: $2 + 3 = 5$ и $2 \cdot 3 = 6$.`,
      String.raw`За уравнението **$x^2 - 4x + 4 = 0$** намираме $D = (-4)^2 - 4 \cdot 1 \cdot 4 = 16 - 16 = \mathbf{0}$, затова има един двоен корен **$x = \frac{4}{2} = 2$** (изразът е точният квадрат $(x - 2)^2 = 0$).`,
    ],
    exercises: [
      {
        question: String.raw`Реши квадратното уравнение $2x^2 - 3x - 2 = 0$ и провери корените по формулите на Виет.`,
        solution: String.raw`Коефициентите са **$a = 2$**, **$b = -3$**, **$c = -2$**. Дискриминантата е $D = (-3)^2 - 4 \cdot 2 \cdot (-2) = 9 + 16 = \mathbf{25}$ ($\sqrt{D} = 5$). Тогава **$x_1 = \frac{3 - 5}{4} = -\frac{1}{2}$** и **$x_2 = \frac{3 + 5}{4} = 2$**. Проверка по Виет: $-\frac{1}{2} + 2 = \frac{3}{2} = -\frac{b}{a}$ и $-\frac{1}{2} \cdot 2 = -1 = \frac{c}{a}$.`,
      },
      {
        question: String.raw`Колко реални корена има уравнението $x^2 + 2x + 5 = 0$?`,
        solution: String.raw`Пресмятаме дискриминантата: $D = 2^2 - 4 \cdot 1 \cdot 5 = 4 - 20 = \mathbf{-16} < 0$. Тъй като $D$ е отрицателно, уравнението има **$0$ реални корена**.`,
      },
    ],
  },
  en: {
    title: 'Quadratic Equations and the Discriminant',
    history: String.raw`In [[mathematics/algebra/elementary/linear-equations|linear equations]], $x$ appears only to the first power and can be isolated directly. Once **$x^2$** enters the equation, moving terms across the equals sign can no longer merge $x^2$ and $x$ into one term. Around **830 CE**, Al-Khwarizmi found a clean solution: add a carefully chosen constant to $x^2 + px$ so it collapses into a single **perfect square** via [[mathematics/algebra/elementary/polynomials-and-identities|special product identities]]. Later, Bhaskara II in India and European algebraists compressed this method into one general formula.`,
    notation: [
      {
        symbol: String.raw`a,\, b,\, c`,
        meaning: String.raw`The three known numbers: $a$ is the coefficient of $x^2$ (requiring **$a \neq 0$** so the equation stays quadratic), $b$ multiplies $x$, and $c$ is the constant term.`,
      },
      {
        symbol: String.raw`\sqrt{D}`,
        meaning: String.raw`The **square root** of $D$ (see [[mathematics/arithmetic/real/powers-and-roots|powers and roots]]): the nonnegative number whose square equals $D$. Real-valued only when **$D \ge 0$**.`,
      },
      {
        symbol: String.raw`D`,
        meaning: String.raw`The **discriminant**, equal to $b^2 - 4ac$. Its name comes from "discriminate" because its sign distinguishes between **$2$**, **$1$**, or **$0$** real roots.`,
      },
      {
        symbol: String.raw`\pm`,
        meaning: String.raw`The **"plus or minus"** symbol: compactly gives two separate values, one taking $+$ and one taking $-$.`,
      },
      {
        symbol: String.raw`x_1,\, x_2`,
        meaning: String.raw`The two possible **roots (solutions)** of the quadratic equation.`,
      },
    ],
    axiomsAndDefinitions: String.raw`To solve $a x^2 + b x + c = 0$, we combine $x^2$ and $x$ inside one perfect square and then take a [[mathematics/arithmetic/real/powers-and-roots|square root]]:`,
    axiomsList: [
      String.raw`**Quadratic equation**: an equation of the form **$a x^2 + b x + c = 0$** where **$a \neq 0$**.`,
      String.raw`**Completing a square**: from $(u + v)^2 = u^2 + 2uv + v^2$ in [[mathematics/algebra/elementary/polynomials-and-identities|special identities]], any $x^2 + 2px$ turns into $(x + p)^2$ once we add $p^2$.`,
      String.raw`**Solving $t^2 = q$**: if **$q > 0$**, there are two real solutions ($t = \pm\sqrt{q}$), if **$q = 0$**, one solution ($t = 0$), if **$q < 0$**, zero real solutions because a real square is never negative.`,
      String.raw`**Geometric meaning (parabola)**: the graph of $y = a x^2 + b x + c$ is a smooth U-shaped curve (**parabola**), and real roots are the exact points where it crosses the $x$-axis ($y = 0$).`,
    ],
    theorem: String.raw`Every quadratic equation **$a x^2 + b x + c = 0$** (**$a \neq 0$**) with discriminant **$D = b^2 - 4ac$**: has **two** distinct real roots **$x_{1,2} = \frac{-b \pm \sqrt{D}}{2a}$** when **$D > 0$**, **one** root **$x = -\frac{b}{2a}$** when **$D = 0$**, and **zero** real roots when **$D < 0$**.`,
    proof: [
      {
        step: String.raw`To give $x^2$ a coefficient of $1$, divide both sides by the nonzero number $a$ and move $\frac{c}{a}$ to the right.`,
        formula: String.raw`x^2 + \frac{b}{a} x = -\frac{c}{a}`,
        reason: String.raw`Because $a \neq 0$, dividing by $a$ and subtracting $\frac{c}{a}$ are reversible steps preserving the exact solutions.`,
      },
      {
        step: String.raw`Turn $x^2 + \frac{b}{a}x$ into a perfect square $(x + v)^2 = x^2 + 2vx + v^2$. Matching $2v = \frac{b}{a}$ gives $v = \frac{b}{2a}$, so add $v^2 = \left(\frac{b}{2a}\right)^2 = \frac{b^2}{4a^2}$ to both sides.`,
        formula: String.raw`x^2 + 2 \cdot x \cdot \frac{b}{2a} + \left(\frac{b}{2a}\right)^2 = \frac{b^2}{4a^2} - \frac{c}{a}`,
        reason: String.raw`Adding the exact same term to both sides preserves equality while completing $(u + v)^2$ on the left.`,
      },
      {
        step: String.raw`Collapse the left side into one square and place the right side over the common denominator $4a^2$ (multiplying top and bottom of $\frac{c}{a}$ by $4a$).`,
        formula: String.raw`\left(x + \frac{b}{2a}\right)^2 = \frac{b^2 - 4ac}{4a^2} = \frac{D}{4a^2}`,
        reason: String.raw`The numerator on the right is **$D = b^2 - 4ac$**. Since $4a^2 > 0$, the sign of the right side depends strictly on the sign of $D$.`,
      },
      {
        step: String.raw`If **$D < 0$**, the right side is negative and cannot equal a square $\left(x + \frac{b}{2a}\right)^2 \ge 0$, so there are no real roots. When **$D \ge 0$**, take square roots and subtract $\frac{b}{2a}$.`,
        formula: String.raw`x + \frac{b}{2a} = \pm \frac{\sqrt{D}}{2a} \iff x_{1,2} = \frac{-b \pm \sqrt{D}}{2a}`,
        reason: String.raw`When $D > 0$, the $+$ and $-$ signs produce **two** distinct roots. When $D = 0$, $\sqrt{0} = 0$, so both collapse to the single root **$x = -\frac{b}{2a}$**.`,
      },
    ],
    keyProperties: [
      {
        title: 'Counting real roots from D',
        formula: String.raw`D > 0 \implies 2 \text{ roots}, \quad D = 0 \implies 1 \text{ root}, \quad D < 0 \implies 0 \text{ real roots}`,
        text: String.raw`Always evaluate $D = b^2 - 4ac$ first. If $D < 0$, stop immediately, there are no real solutions.`,
      },
      {
        title: 'Vieta’s formulas',
        formula: String.raw`x_1 + x_2 = -\frac{b}{a}, \qquad x_1 \cdot x_2 = \frac{c}{a}`,
        text: String.raw`Whenever roots exist, their sum equals **$-\frac{b}{a}$** and their product equals **$\frac{c}{a}$**, ideal both for quick checking and mental factoring.`,
      },
      {
        title: 'Factoring a quadratic',
        formula: String.raw`a x^2 + b x + c = a(x - x_1)(x - x_2)`,
        text: String.raw`Knowing roots $x_1$ and $x_2$ factors the quadratic into linear brackets, paving the way for [[mathematics/algebra/elementary/algebraic-inequalities|quadratic inequalities]].`,
      },
      {
        title: 'Vertex of the parabola',
        formula: String.raw`x_V = -\frac{b}{2a}, \qquad y_V = -\frac{D}{4a}`,
        text: String.raw`The line $x_V = -\frac{b}{2a}$ sits halfway between the roots and marks the parabola’s lowest ($a > 0$) or highest ($a < 0$) point.`,
      },
    ],
    examples: [
      String.raw`Solve **$x^2 - 5x + 6 = 0$**. Here **$a = 1$**, **$b = -5$**, **$c = 6$**, giving $D = (-5)^2 - 4(1)(6) = \mathbf{1} > 0$. Thus $x_1 = \frac{5 - 1}{2} = \mathbf{2}$ and $x_2 = \frac{5 + 1}{2} = \mathbf{3}$. Vieta check: $2 + 3 = 5$ and $2 \cdot 3 = 6$.`,
      String.raw`For **$x^2 - 4x + 4 = 0$**, we get $D = (-4)^2 - 4(1)(4) = \mathbf{0}$, leaving the single repeated root **$x = \frac{4}{2} = 2$** because $(x - 2)^2 = 0$.`,
    ],
    exercises: [
      {
        question: String.raw`Solve $2x^2 - 3x - 2 = 0$ and verify your roots using Vieta’s formulas.`,
        solution: String.raw`Here **$a = 2$**, **$b = -3$**, **$c = -2$**. Compute $D = (-3)^2 - 4(2)(-2) = 9 + 16 = \mathbf{25}$ ($\sqrt{D} = 5$). Hence **$x_1 = \frac{3 - 5}{4} = -\frac{1}{2}$** and **$x_2 = \frac{3 + 5}{4} = 2$**. Check: $-\frac{1}{2} + 2 = \frac{3}{2} = -\frac{b}{a}$ and $-\frac{1}{2} \cdot 2 = -1 = \frac{c}{a}$.`,
      },
      {
        question: String.raw`How many real roots does $x^2 + 2x + 5 = 0$ have?`,
        solution: String.raw`Evaluate the discriminant: $D = 2^2 - 4(1)(5) = 4 - 20 = \mathbf{-16} < 0$. Since $D$ is negative, there are **$0$ real roots**.`,
      },
    ],
  },
  interactive: {
    type: 'quadratic-lab',
    title: {
      bg: 'Парабола и дискриминанта: a·x² + b·x + c = 0',
      en: 'Parabola and discriminant explorer: a·x² + b·x + c = 0',
    },
    intro: {
      bg: String.raw`Промени коефициентите $a$, $b$ и $c$, за да видиш как се движи параболата, как се променя дискриминантата $D = b^2 - 4ac$ и кога кривата пресича оста $Ox$ в две, в една или в нула точки.`,
      en: String.raw`Adjust coefficients $a$, $b$, and $c$ to watch the parabola shift, see $D = b^2 - 4ac$ update live, and observe two, one, or zero $x$-intercepts.`,
    },
  },
};
