// Lesson: Linear and Quadratic Inequalities and the Sign-Chart Method (BG + EN, sequential natural language, cross-links, bold key terms)
export default {
  meta: {
    id: 'algebraic-inequalities',
    order: 2.5,
    year: 1631,
    yearLabel: { bg: '1631 г.', en: '1631' },
    figure: { bg: 'Томас Хариот', en: 'Thomas Harriot' },
    timelineNote: {
      bg: 'Томас Хариот въвежда модерните знаци за неравенство < и > и систематизира изследването на знака на многочлените.',
      en: 'Thomas Harriot introduces the modern inequality symbols < and > and systematizes polynomial sign analysis.',
    },
    historyImage: {
      wikiTitle: 'Thomas_Harriot',
      caption: {
        bg: 'Томас Хариот (1560 - 1621), въвел знаците < и > в алгебрата',
        en: 'Thomas Harriot (1560 - 1621), creator of the modern < and > signs',
      },
    },
    prerequisites: [
      'mathematics/algebra/elementary/quadratic-equations',
      'mathematics/arithmetic/real/number-inequalities',
    ],
    next: ['mathematics/algebra/elementary/systems-of-linear-equations'],
  },
  bg: {
    title: 'Линейни и квадратни неравенства (метод на интервалите)',
    history: String.raw`Докато уравненията намират само отделни стойности на $x$, много реални задачи питат за **цели диапазони** от числа, например при какви скорости спирачният път остава под $50$ метра или при какви размери лицето е поне $100$. Затова използваме [[mathematics/arithmetic/real/number-inequalities|неравенства]]. През **1631 г.** излиза книгата на английския математик Томас Хариот, в която за пръв път се появяват знаците **$< $** и **$> $** и идеята да разложим един квадратен израз на множители от [[mathematics/algebra/elementary/quadratic-equations|квадратни уравнения]], за да видим веднага къде той е положителен ($+$) и къде е отрицателен ($-$).`,
    notation: [
      {
        symbol: String.raw`<,\, >,\, \le,\, \ge`,
        meaning: String.raw`Знаците за неравенство: **строго по-малко** ($<$), **строго по-голямо** ($>$), **по-малко или равно** ($\le$) и **по-голямо или равно** ($\ge$).`,
      },
      {
        symbol: String.raw`(x_1, x_2)`,
        meaning: String.raw`**Отворен интервал**: всички числа между $x_1$ и $x_2$, **без** самите краища $x_1$ и $x_2$ (използва се при строги знаци $<$ и $>$).`,
      },
      {
        symbol: String.raw`[x_1, x_2]`,
        meaning: String.raw`**Затворен интервал**: всички числа между $x_1$ и $x_2$, **включително** краищата $x_1$ и $x_2$ (използва се при знаците $\le$ и $\ge$).`,
      },
      {
        symbol: String.raw`-\infty,\, +\infty`,
        meaning: String.raw`**Минус безкрайност** и **плюс безкрайност**, означават, че числата продължават неограничено наляво или надясно по числовата ос (пред $\infty$ скобата винаги е кръгла, защото безкрайността не е число).`,
      },
      {
        symbol: String.raw`\cup`,
        meaning: String.raw`Знак за **обединение**: събира два отделни интервала в едно общо решение, например $(-\infty, x_1) \cup (x_2, +\infty)$.`,
      },
      {
        symbol: String.raw`\mathbb{R},\, \emptyset`,
        meaning: String.raw`Кратки записи за два крайни случая: **$x \in \mathbb{R}$** означава, че **всяко реално число** е решение, а **$x \in \emptyset$**, че **няма нито едно** решение.`,
      },
    ],
    axiomsAndDefinitions: String.raw`Всеки многочлен сменя знака си само там, където минава през $0$ (корените му). Затова методът на интервалите се опира на четири ясни правила от [[mathematics/arithmetic/real/number-inequalities|числовите неравенства]]:`,
    axiomsList: [
      String.raw`**Прехвърляне на членове**: прибавянето или изваждането на едно и също число към двете страни не променя посоката на знака (ако $A < B$, то $A + c < B + c$).`,
      String.raw`**Внимание с отрицателния знак**: умножението или делението на двете страни с **положително** число запазва знака, но с **отрицателно** число **обръща посоката на знака** (например от $2 < 5$ след умножение по $-1$ получаваме $-2 > -5$).`,
      String.raw`**Разлагане чрез корените**: по теоремата от [[mathematics/algebra/elementary/quadratic-equations|квадратните уравнения]], ако $f(x) = ax^2 + bx + c$ има два корена $x_1 < x_2$, то се записва като **$f(x) = a(x - x_1)(x - x_2)$**.`,
      String.raw`**Постоянен знак в интервал**: наляво от $x_1$, между $x_1$ и $x_2$, и надясно от $x_2$ скобите $(x - x_1)$ и $(x - x_2)$ не стават $0$, затова знакът на $f(x)$ в целия съответен интервал остава един и същ.`,
    ],
    theorem: String.raw`Ако квадратният тричлен **$f(x) = ax^2 + bx + c$** (**$a \neq 0$**) има два различни реални корена **$x_1 < x_2$**, то той има **знака на $a$** извън корените, в интервалите $(-\infty, x_1)$ и $(x_2, +\infty)$, и **обратния знак на $a$** между корените, в интервала $(x_1, x_2)$.`,
    proof: [
      {
        step: String.raw`Започваме от разложения вид на квадратния тричлен с неговите два корена $x_1 < x_2$.`,
        formula: String.raw`f(x) = a(x - x_1)(x - x_2)`,
        reason: String.raw`Знакът на произведението от три числа, $a$, $(x - x_1)$ и $(x - x_2)$, зависи само от знака на всяко от тях. Проверяваме поотделно трите интервала върху числовата ос.`,
      },
      {
        step: String.raw`**Първи интервал** ($x > x_2$, надясно от по-големия корен): тъй като $x > x_2 > x_1$, и двете разлики са положителни.`,
        formula: String.raw`x - x_1 > 0 \quad \text{и} \quad x - x_2 > 0 \implies (x - x_1)(x - x_2) > 0`,
        reason: String.raw`Произведението на две положителни числа е **положително** ($+$). Умножено по $a$, то запазва знака на $a$ (ако $a > 0$, $f(x) > 0$, ако $a < 0$, $f(x) < 0$).`,
      },
      {
        step: String.raw`**Втори интервал** ($x_1 < x < x_2$, между двата корена): тук $x$ е по-голямо от $x_1$, но по-малко от $x_2$.`,
        formula: String.raw`x - x_1 > 0 \quad \text{и} \quad x - x_2 < 0 \implies (x - x_1)(x - x_2) < 0`,
        reason: String.raw`Едната скоба е положителна ($+$), а другата е отрицателна ($-$), тоест произведението им е **отрицателно** ($-$). Когато го умножим по $a$, знакът се обръща на **противоположния на $a$**.`,
      },
      {
        step: String.raw`**Трети интервал** ($x < x_1$, наляво от по-малкия корен): тук $x$ е по-малко и от $x_1$, и от $x_2$.`,
        formula: String.raw`x - x_1 < 0 \quad \text{и} \quad x - x_2 < 0 \implies (x - x_1)(x - x_2) > 0`,
        reason: String.raw`Произведението на две отрицателни числа е **положително** ($-$ по $-$ дава $+$), тоест $f(x)$ отново има **знака на $a$**. Така знаците по оста винаги се редуват по реда $(a, -a, a)$.`,
      },
    ],
    keyProperties: [
      {
        title: 'Схемата с параболата при a > 0',
        formula: String.raw`a > 0:\quad (+)\ \text{наляво от } x_1,\quad (-)\ \text{между } x_1 \text{ и } x_2,\quad (+)\ \text{надясно от } x_2`,
        text: String.raw`При **$a > 0$** клоните на параболата сочат нагоре: кривата е над оста $Ox$ ($+$) извън корените и пада под оста $Ox$ ($-$) между тях.`,
      },
      {
        title: 'Какво става при отрицателна дискриминанта (D < 0)',
        formula: String.raw`D < 0 \implies f(x) \text{ има знака на } a \text{ за всяко } x \in \mathbb{R}`,
        text: String.raw`Ако няма реални корени, параболата не пресича оста $Ox$ никъде, тя е изцяло от едната страна. Тогава решението е или **всяко $x \in \mathbb{R}$**, или **празно множество $\emptyset$**.`,
      },
      {
        title: 'Когато има един двоен корен (D = 0)',
        formula: String.raw`f(x) = a(x - x_0)^2`,
        text: String.raw`Тъй като квадратът $(x - x_0)^2 \ge 0$ никога не сменя знака си, параболата само докосва оста $Ox$ в точката $x_0$ без да минава от другата страна.`,
      },
      {
        title: 'Правило за отрицателен коефициент пред x²',
        formula: String.raw`-x^2 + 5x - 6 > 0 \iff x^2 - 5x + 6 < 0`,
        text: String.raw`Ако пред $x^2$ има минус, първо умножете цялото неравенство по **$-1$** и **обърнете знака** ($>$ става $<$). Така винаги работите удобно с $a > 0$.`,
      },
    ],
    examples: [
      String.raw`Решаваме **$x^2 - 5x + 6 < 0$**. Намираме корените $x_1 = 2$ и $x_2 = 3$. Коефициентът пред $x^2$ е $a = 1 > 0$, затова знаците отляво надясно са $+$, $-$, $+$. Търсим $< 0$ (знака $-$ без краищата), тоест **$x \in (2, 3)$**.`,
      String.raw`Решаваме **$x^2 - 4x + 3 \ge 0$**. Корените са **$1$** и **$3$**, а $a = 1 > 0$. Търсим знака $+$ включително нулите, тоест отговорът е **$x \in (-\infty, 1] \cup [3, +\infty)$**.`,
    ],
    exercises: [
      {
        question: String.raw`Реши квадратното неравенство $x^2 - 2x - 8 \le 0$.`,
        solution: String.raw`Намираме корените на $x^2 - 2x - 8 = 0$: $D = (-2)^2 - 4 \cdot 1 \cdot (-8) = 36$, откъдето **$x_1 = -2$** и **$x_2 = 4$**. Понеже $a = 1 > 0$, отрицателният интервал е между корените, а заради знака $\le$ включваме и самите краища: **$x \in [-2, 4]$**.`,
      },
      {
        question: String.raw`Реши неравенството $-x^2 + 6x - 9 < 0$.`,
        solution: String.raw`Умножаваме двете страни по **$-1$** и обръщаме знака: $x^2 - 6x + 9 > 0$, тоест **$(x - 3)^2 > 0$**. Квадратът на всяко ненулево число е положителен, само при $x = 3$ става $0$. Тоест решение са всички числа без $3$: **$x \in (-\infty, 3) \cup (3, +\infty)$**.`,
      },
    ],
  },
  en: {
    title: 'Linear and Quadratic Inequalities (Sign-Chart Method)',
    history: String.raw`While equations pinpoint isolated values of $x$, real-world questions often ask for **entire ranges** of valid values, safe speeds below a threshold or dimensions producing at least a target area. That is why we use [[mathematics/arithmetic/real/number-inequalities|inequalities]]. In **1631**, English mathematician Thomas Harriot’s posthumous book introduced the modern symbols **$< $** and **$> $** alongside factoring polynomials from [[mathematics/algebra/elementary/quadratic-equations|quadratic equations]] so we can read immediately where a polynomial is positive ($+$) or negative ($-$).`,
    notation: [
      {
        symbol: String.raw`<,\, >,\, \le,\, \ge`,
        meaning: String.raw`Inequality symbols: **strictly less than** ($<$), **strictly greater than** ($>$), **less than or equal** ($\le$), and **greater than or equal** ($\ge$).`,
      },
      {
        symbol: String.raw`(x_1, x_2)`,
        meaning: String.raw`**Open interval**: all numbers between $x_1$ and $x_2$ **excluding** the endpoints $x_1$ and $x_2$ (used with strict $<$ and $>$).`,
      },
      {
        symbol: String.raw`[x_1, x_2]`,
        meaning: String.raw`**Closed interval**: all numbers between $x_1$ and $x_2$ **including** both endpoints $x_1$ and $x_2$ (used with $\le$ and $\ge$).`,
      },
      {
        symbol: String.raw`-\infty,\, +\infty`,
        meaning: String.raw`**Minus infinity** and **plus infinity**, indicating numbers continuing endlessly left or right along the number line (always paired with a round parenthesis because infinity is not a number).`,
      },
      {
        symbol: String.raw`\cup`,
        meaning: String.raw`**Union** symbol: combines two separate intervals into one solution set, such as $(-\infty, x_1) \cup (x_2, +\infty)$.`,
      },
      {
        symbol: String.raw`\mathbb{R},\, \emptyset`,
        meaning: String.raw`Shorthand for extreme cases: **$x \in \mathbb{R}$** means **every real number** works, whereas **$x \in \emptyset$** means **no solution exists**.`,
      },
    ],
    axiomsAndDefinitions: String.raw`A polynomial can change sign only when it passes through $0$ (at its roots). The sign-chart method rests on four clear rules from [[mathematics/arithmetic/real/number-inequalities|number inequalities]]:`,
    axiomsList: [
      String.raw`**Shifting terms**: adding or subtracting the same number on both sides never changes the inequality direction ($A < B \iff A + c < B + c$).`,
      String.raw`**Watch negative multipliers**: multiplying or dividing by a **positive** number preserves the inequality sign, while multiplying or dividing by a **negative** number **reverses the direction** (e.g., $2 < 5$ multiplied by $-1$ becomes $-2 > -5$).`,
      String.raw`**Root factorization**: from [[mathematics/algebra/elementary/quadratic-equations|quadratic equations]], if $f(x) = ax^2 + bx + c$ has roots $x_1 < x_2$, then **$f(x) = a(x - x_1)(x - x_2)$**.`,
      String.raw`**Constant sign per interval**: strictly to the left of $x_1$, between $x_1$ and $x_2$, and to the right of $x_2$, neither $(x - x_1)$ nor $(x - x_2)$ hits $0$, so $f(x)$ holds one constant sign across the entire interval.`,
    ],
    theorem: String.raw`If **$f(x) = ax^2 + bx + c$** (**$a \neq 0$**) has two distinct real roots **$x_1 < x_2$**, then $f(x)$ carries the **sign of $a$** outside the roots, on $(-\infty, x_1)$ and $(x_2, +\infty)$, and the **opposite sign of $a$** between the roots, on $(x_1, x_2)$.`,
    proof: [
      {
        step: String.raw`Write the quadratic in factored form using its two real roots $x_1 < x_2$.`,
        formula: String.raw`f(x) = a(x - x_1)(x - x_2)`,
        reason: String.raw`The sign of this three-factor product, $a$, $(x - x_1)$, and $(x - x_2)$, follows directly from checking the sign of each factor on the three intervals.`,
      },
      {
        step: String.raw`**First interval** ($x > x_2$, right of the larger root): since $x > x_2 > x_1$, both differences are positive.`,
        formula: String.raw`x - x_1 > 0 \quad \text{and} \quad x - x_2 > 0 \implies (x - x_1)(x - x_2) > 0`,
        reason: String.raw`Two positive numbers multiply to a **positive** ($+$) product. Multiplying by $a$ preserves the sign of $a$.`,
      },
      {
        step: String.raw`**Second interval** ($x_1 < x < x_2$, between the roots): here $x$ lies above $x_1$ but below $x_2$.`,
        formula: String.raw`x - x_1 > 0 \quad \text{and} \quad x - x_2 < 0 \implies (x - x_1)(x - x_2) < 0`,
        reason: String.raw`One factor is positive ($+$) and the other is negative ($-$), so their product is **negative** ($-$). Multiplying by $a$ flips the result to the **opposite sign of $a$**.`,
      },
      {
        step: String.raw`**Third interval** ($x < x_1$, left of the smaller root): here $x$ sits below both $x_1$ and $x_2$.`,
        formula: String.raw`x - x_1 < 0 \quad \text{and} \quad x - x_2 < 0 \implies (x - x_1)(x - x_2) > 0`,
        reason: String.raw`Two negative factors multiply to a **positive** number, so $f(x)$ again carries the **sign of $a$**, producing the alternating pattern $(a, -a, a)$.`,
      },
    ],
    keyProperties: [
      {
        title: 'Parabola picture when a > 0',
        formula: String.raw`a > 0:\quad (+)\ \text{left of } x_1,\quad (-)\ \text{between } x_1 \text{ and } x_2,\quad (+)\ \text{right of } x_2`,
        text: String.raw`With **$a > 0$**, the parabola opens upward: above the $x$-axis ($+$) outside the roots and dipping below ($-$) between them.`,
      },
      {
        title: 'Negative discriminant case (D < 0)',
        formula: String.raw`D < 0 \implies f(x) \text{ keeps the sign of } a \text{ for every } x \in \mathbb{R}`,
        text: String.raw`With no real roots, the parabola never touches the $x$-axis and sits entirely on one side, making the solution set either **all of $\mathbb{R}$** or **$\emptyset$**.`,
      },
      {
        title: 'Repeated root case (D = 0)',
        formula: String.raw`f(x) = a(x - x_0)^2`,
        text: String.raw`Because $(x - x_0)^2 \ge 0$ never flips sign, the parabola merely touches the $x$-axis at $x_0$ without crossing.`,
      },
      {
        title: 'Make a > 0 first when a is negative',
        formula: String.raw`-x^2 + 5x - 6 > 0 \iff x^2 - 5x + 6 < 0`,
        text: String.raw`Multiply both sides by **$-1$** and **flip the inequality sign** ($>$ becomes $<$) so you can always work comfortably with $a > 0$.`,
      },
    ],
    examples: [
      String.raw`Solve **$x^2 - 5x + 6 < 0$**. The roots are $x_1 = 2$ and $x_2 = 3$ with $a = 1 > 0$, giving signs $+, -, +$. Selecting the strictly negative interval yields **$x \in (2, 3)$**.`,
      String.raw`Solve **$x^2 - 4x + 3 \ge 0$**. Roots are **$1$** and **$3$** with $a = 1 > 0$. Selecting the $+$ intervals including endpoints gives **$x \in (-\infty, 1] \cup [3, +\infty)$**.`,
    ],
    exercises: [
      {
        question: String.raw`Solve $x^2 - 2x - 8 \le 0$.`,
        solution: String.raw`Find the roots of $x^2 - 2x - 8 = 0$: $D = 4 + 32 = 36$, giving **$x_1 = -2$** and **$x_2 = 4$**. With $a = 1 > 0$, the negative region lies between the roots, and $\le$ includes both endpoints: **$x \in [-2, 4]$**.`,
      },
      {
        question: String.raw`Solve $-x^2 + 6x - 9 < 0$.`,
        solution: String.raw`Multiply by **$-1$** and reverse the sign: $x^2 - 6x + 9 > 0$, which factors as **$(x - 3)^2 > 0$**. A square is positive everywhere except at $x = 3$, giving **$x \in (-\infty, 3) \cup (3, +\infty)$**.`,
      },
    ],
  },
  interactive: {
    type: 'inequalities-lab',
    title: {
      bg: 'Метод на интервалите за a(x − r₁)(x − r₂)',
      en: 'Sign-chart explorer for a(x − r₁)(x − r₂)',
    },
    intro: {
      bg: String.raw`Задай корените $r_1$, $r_2$ и вида на неравенството ($> 0$ или $< 0$), за да видиш оцветените интервали на решението върху числовата ос и графиката на параболата.`,
      en: String.raw`Set roots $r_1$, $r_2$ and the inequality sign ($> 0$ or $< 0$) to see the shaded solution intervals on the number line together with the parabola.`,
    },
  },
};
