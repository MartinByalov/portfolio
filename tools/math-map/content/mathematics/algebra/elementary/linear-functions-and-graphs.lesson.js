// Lesson: Linear Functions, Slope & Graphs — BG + EN
export default {
  meta: {
    id: 'linear-functions-and-graphs',
    order: 1.25,
    year: 1350,
    yearLabel: { bg: 'ок. 1350 г.', en: 'c. 1350' },
    figure: { bg: 'Никола Орем', en: 'Nicole Oresme' },
    timelineNote: {
      bg: 'Никола Орем за пръв път изобразява равномерната промяна на величина чрез права линия в координатна мрежа („геометрия на качествата“).',
      en: 'Nicole Oresme pioneers representing uniform rates of change as straight-line graphs on perpendicular axes.',
    },
    historyImage: {
      wikiTitle: 'Nicole_Oresme',
      caption: {
        bg: 'Никола Орем (ок. 1320 - 1382), средновековен математик, изобразил пръв графично линейната зависимост.',
        en: 'Nicole Oresme (c. 1320 - 1382), medieval mathematician who pioneered graphical plots of linear change.',
      },
    },
    prerequisites: [
      'mathematics/algebra/elementary/linear-equations',
      'mathematics/geometry/analytic/coordinate-plane',
    ],
    next: ['mathematics/algebra/elementary/systems-of-linear-equations'],
  },
  bg: {
    title: 'Линейна функция y = ax + b, наклон и графика',
    history: String.raw`Около **$1350$ г.** френският мислител **Никола Орем** прави революционна крачка, като рисува скоростта на равномерно ускоряващо се тяло като **наклонена права линия** над хоризонталната ос на времето, столетия преди Декарт да формализира [[mathematics/geometry/analytic/coordinate-plane|координатната равнина]]. Днес **линейната функция $f(x) = ax + b$** е най-важният модел на равномерна промяна в училищната алгебра: тя свързва [[mathematics/algebra/elementary/linear-equations|линейните уравнения]] с геометрията чрез две прости числа, **ъгловия коефициент (наклона) $a$** и **отреза $b$**.`,
    notation: [
      {
        symbol: String.raw`f(x) = ax + b`,
        meaning: String.raw`**Линейна функция**: за всяко реално $x$ стойността $y$ се променя с постоянна скорост $a$.`,
      },
      {
        symbol: String.raw`a = \frac{y_2 - y_1}{x_2 - x_1} = \frac{\Delta y}{\Delta x}`,
        meaning: String.raw`**Ъглов коефициент (наклон)**: показва с колко се изменя $y$, когато $x$ нарасне с $1$ единица.`,
      },
      {
        symbol: String.raw`(0,\, b)`,
        meaning: String.raw`**Пресечна точка с оста $Oy$ (отрез)**: началната стойност $f(0) = b$, където правата пресича вертикалната ос.`,
      },
      {
        symbol: String.raw`x_0 = -\frac{b}{a} \quad (a \neq 0)`,
        meaning: String.raw`**Нула на линейната функция**: пресечната точка $\left(-\frac{b}{a}, 0\right)$ с абсцисната ос $Ox$.`,
      },
    ],
    axiomsAndDefinitions: String.raw`Поведението и положението на графиката на $y = ax + b$ се определят напълно от знаците и стойностите на $a$ и $b$:`,
    axiomsList: [
      String.raw`**Монотонност по знака на $a$**: при **$a > 0$** функцията е **строго растяща** (правата се изкачва нагоре), при **$a < 0$** е **строго намаляваща** (слиза надолу), а при **$a = 0$** е **константна** ($y = b$, хоризонтална права).`,
      String.raw`**Определяне на права през две точки**: всяка линейна функция се намира еднозначно по две свои точки $(x_1, y_1)$ и $(x_2, y_2)$ с $x_1 \neq x_2$.`,
      String.raw`**Успоредни прави**: две графики $y = a_1 x + b_1$ и $y = a_2 x + b_2$ са **успоредни** точно тогава, когато имат равен наклон **$a_1 = a_2$** (и $b_1 \neq b_2$).`,
      String.raw`**Перпендикулярни прави**: две нехоризонтални прави са **перпендикулярни** точно тогава, когато произведението на наклоните им е **$a_1 \cdot a_2 = -1$**.`,
    ],
    theorem: String.raw`**Теорема за постоянната скорост на изменение и знака на линейната функция**: за $f(x) = ax + b$ отношението $\frac{f(x_2) - f(x_1)}{x_2 - x_1} = a$ не зависи от избора на $x_1 \neq x_2$, а при $a \neq 0$ функцията сменя знака си единствено в нулата $x_0 = -\frac{b}{a}$.`,
    proof: [
      {
        step: String.raw`**Стъпка 1 (Постоянство на наклона)**: пресмятаме разликата $f(x_2) - f(x_1)$ за произволни $x_1 \neq x_2$.`,
        formula: String.raw`\frac{f(x_2) - f(x_1)}{x_2 - x_1} = \frac{(a x_2 + b) - (a x_1 + b)}{x_2 - x_1} = \frac{a(x_2 - x_1)}{x_2 - x_1} = a`,
        reason: String.raw`Константата $b$ се унищожава, а множителят $(x_2 - x_1) \neq 0$ се съкращава, което доказва, че графиката е права линия.`,
      },
      {
        step: String.raw`**Стъпка 2 (Монотонност)**: нека $x_2 > x_1$, така че $x_2 - x_1 > 0$. Тогава знакът на $f(x_2) - f(x_1) = a(x_2 - x_1)$ съвпада със знака на $a$.`,
        formula: String.raw`a > 0 \implies f(x_2) > f(x_1), \qquad a < 0 \implies f(x_2) < f(x_1)`,
        reason: String.raw`Затова $a > 0$ гарантира растяща права, а $a < 0$ гарантира намаляваща права.`,
      },
      {
        step: String.raw`**Стъпка 3 (Единствена нула и разлагане)**: при $a \neq 0$ изнасяме $a$ пред скоби.`,
        formula: String.raw`f(x) = a\left(x + \frac{b}{a}\right) = a(x - x_0), \quad \text{където } x_0 = -\frac{b}{a}`,
        reason: String.raw`Уравнението $f(x) = 0$ има единствен корен $x = x_0$, където правата пресича оста $Ox$.`,
      },
      {
        step: String.raw`**Стъпка 4 (Интервали на постоянен знак)**: от $f(x) = a(x - x_0)$ четем веднага знака вляво и вдясно от $x_0$.`,
        formula: String.raw`x > x_0 \implies \operatorname{sgn} f(x) = \operatorname{sgn}(a), \qquad x < x_0 \implies \operatorname{sgn} f(x) = -\operatorname{sgn}(a)`,
        reason: String.raw`Вдясно от нулата $x_0$ линейната функция винаги има знака на $a$, а вляво има противоположния знак.`,
      },
    ],
    keyProperties: [
      {
        title: 'Стъпаловидно чертане по (0, b) и наклона a',
        formula: String.raw`(0,\, b) \xrightarrow{\Delta x = 1,\, \Delta y = a} (1,\, b + a)`,
        text: String.raw`За да начертаем $y = 2x - 3$, поставяме точката $(0, -3)$, местим $1$ единица надясно и $2$ нагоре до $(1, -1)$ и прекарваме правата.`,
      },
      {
        title: 'Пресечна точка на две линейни функции',
        formula: String.raw`a_1 x + b_1 = a_2 x + b_2 \implies x = \frac{b_2 - b_1}{a_1 - a_2} \quad (a_1 \neq a_2)`,
        text: String.raw`Графично решение на [[mathematics/algebra/elementary/systems-of-linear-equations|система от две линейни уравнения]]: координатите на пресечната точка удовлетворяват и двете уравнения.`,
      },
      {
        title: 'Влияние на |a| върху стръмността',
        formula: String.raw`|a_1| > |a_2| \implies \text{правата с } a_1 \text{ е по-стръмна}`,
        text: String.raw`Колкото по-голяма е абсолютната стойност $|a|$, толкова по-близо е правата до вертикалата.`,
      },
      {
        title: 'Квадранти, през които минава правата',
        formula: String.raw`a > 0,\, b > 0 \implies \text{I, II, III квадрант (не минава през IV)}`,
        text: String.raw`Знаците на $a$ и $b$ мигновено показват през кои три квадранта минава графиката.`,
      },
    ],
    examples: [
      String.raw`**Пълно изследване на $f(x) = 2x - 4$**: наклонът е $a = 2 > 0$ (**строго растяща**), пресича $Oy$ в **$(0, -4)$** и пресича $Ox$ при $2x - 4 = 0 \implies$ **$(2, 0)$**. Положителна е за $x > 2$ и отрицателна за $x < 2$.`,
      String.raw`**Намиране на линейна функция през $A(1, 5)$ и $B(4, -1)$**: наклонът е $a = \frac{-1 - 5}{4 - 1} = \frac{-6}{3} = -2$. Заместваме точка $A(1, 5)$ в $y = -2x + b$: $5 = -2(1) + b \implies b = 7$. Търсената функция е **$y = -2x + 7$**.`,
    ],
    exercises: [
      {
        question: String.raw`Намери пресечните точки на графиката на $y = -3x + 6$ с координатните оси $Ox$ и $Oy$ и пресметни лицето на триъгълника, който тя образува с тях.`,
        solution: String.raw`С оста $Oy$ ($x = 0$): **$(0, 6)$**. С оста $Ox$ ($y = 0$): $-3x + 6 = 0 \implies$ **$(2, 0)$**. Полученият правоъгълен триъгълник има катети $2$ и $6$, следователно лицето му е $S = \frac{2 \cdot 6}{2} =$ **$6$ кв. единици**.`,
      },
      {
        question: String.raw`Определи параметъра $k$ така, че графиката на $y = (k - 1)x + 5$ да е успоредна на правата $y = 4x - 2$.`,
        solution: String.raw`Две прави са успоредни точно когато ъгловите им коефициенти са равни: $k - 1 = 4 \implies$ **$k = 5$**.`,
      },
    ],
  },
  en: {
    title: 'Linear Functions y = ax + b, Slope & Graphs',
    history: String.raw`Around **$1350$**, French scholar **Nicole Oresme** made a visionary leap by drawing uniform acceleration as a **slanted straight line** above a horizontal time axis, centuries before Descartes formalized the [[mathematics/geometry/analytic/coordinate-plane|coordinate plane]]. Today, the **linear function $f(x) = ax + b$** is the primary model of steady change in school algebra, linking [[mathematics/algebra/elementary/linear-equations|linear equations]] to geometry through just two numbers: the **slope $a$** and the **y-intercept $b$**.`,
    notation: [
      {
        symbol: String.raw`f(x) = ax + b`,
        meaning: String.raw`**Linear function**: output $y$ changes at a constant rate $a$ with respect to $x$.`,
      },
      {
        symbol: String.raw`a = \frac{y_2 - y_1}{x_2 - x_1} = \frac{\Delta y}{\Delta x}`,
        meaning: String.raw`**Slope (gradient)**: rise over run, measuring how much $y$ changes when $x$ increases by $1$.`,
      },
      {
        symbol: String.raw`(0,\, b)`,
        meaning: String.raw`**y-intercept**: the starting point $f(0) = b$ where the line crosses the vertical axis.`,
      },
      {
        symbol: String.raw`x_0 = -\frac{b}{a} \quad (a \neq 0)`,
        meaning: String.raw`**Zero (x-intercept)**: the unique point $\left(-\frac{b}{a}, 0\right)$ where the line crosses the horizontal axis.`,
      },
    ],
    axiomsAndDefinitions: String.raw`The shape, direction, and position of $y = ax + b$ are completely controlled by $a$ and $b$:`,
    axiomsList: [
      String.raw`**Direction from the sign of $a$**: **$a > 0$** is **strictly increasing** (rises right), **$a < 0$** is **strictly decreasing** (falls right), and **$a = 0$** is **constant** ($y = b$, horizontal line).`,
      String.raw`**Two-point uniqueness**: any two points $(x_1, y_1)$ and $(x_2, y_2)$ with $x_1 \neq x_2$ uniquely determine a linear function.`,
      String.raw`**Parallel lines**: $y = a_1 x + b_1$ and $y = a_2 x + b_2$ are **parallel** if and only if **$a_1 = a_2$** (and $b_1 \neq b_2$).`,
      String.raw`**Perpendicular lines**: two slanted lines are **perpendicular** if and only if their slopes satisfy **$a_1 \cdot a_2 = -1$**.`,
    ],
    theorem: String.raw`**Constant Rate & Sign Theorem for Linear Functions**: for $f(x) = ax + b$, the difference quotient $\frac{f(x_2) - f(x_1)}{x_2 - x_1} = a$ is independent of $x_1 \neq x_2$, and for $a \neq 0$ the function changes sign solely at $x_0 = -\frac{b}{a}$.`,
    proof: [
      {
        step: String.raw`**Step 1 (Slope invariance)**: compute the ratio of change for any two distinct inputs $x_1 \neq x_2$.`,
        formula: String.raw`\frac{f(x_2) - f(x_1)}{x_2 - x_1} = \frac{(a x_2 + b) - (a x_1 + b)}{x_2 - x_1} = \frac{a(x_2 - x_1)}{x_2 - x_1} = a`,
        reason: String.raw`The constant $b$ cancels and $(x_2 - x_1) \neq 0$ divides out, proving the graph has constant tilt (a straight line).`,
      },
      {
        step: String.raw`**Step 2 (Monotonicity)**: for $x_2 > x_1$, we have $x_2 - x_1 > 0$, so $f(x_2) - f(x_1) = a(x_2 - x_1)$ shares the sign of $a$.`,
        formula: String.raw`a > 0 \implies f(x_2) > f(x_1), \qquad a < 0 \implies f(x_2) < f(x_1)`,
        reason: String.raw`Thus $a > 0$ guarantees a rising graph and $a < 0$ guarantees a falling graph.`,
      },
      {
        step: String.raw`**Step 3 (Unique x-intercept & factored form)**: for $a \neq 0$, factor $a$ out of the expression.`,
        formula: String.raw`f(x) = a\left(x + \frac{b}{a}\right) = a(x - x_0), \quad \text{where } x_0 = -\frac{b}{a}`,
        reason: String.raw`Setting $f(x) = 0$ yields the unique zero $x = x_0$ where the graph crosses the $x$-axis.`,
      },
      {
        step: String.raw`**Step 4 (Sign intervals)**: read the sign of $f(x) = a(x - x_0)$ on either side of $x_0$.`,
        formula: String.raw`x > x_0 \implies \operatorname{sgn} f(x) = \operatorname{sgn}(a), \qquad x < x_0 \implies \operatorname{sgn} f(x) = -\operatorname{sgn}(a)`,
        reason: String.raw`To the right of $x_0$, $f(x)$ always carries the sign of $a$, and to the left it carries the opposite sign.`,
      },
    ],
    keyProperties: [
      {
        title: 'Quick plotting from (0, b) and slope a',
        formula: String.raw`(0,\, b) \xrightarrow{\Delta x = 1,\, \Delta y = a} (1,\, b + a)`,
        text: String.raw`To graph $y = 2x - 3$, plot $(0, -3)$, step $1$ unit right and $2$ units up to $(1, -1)$, and draw the line.`,
      },
      {
        title: 'Intersection of two linear functions',
        formula: String.raw`a_1 x + b_1 = a_2 x + b_2 \implies x = \frac{b_2 - b_1}{a_1 - a_2} \quad (a_1 \neq a_2)`,
        text: String.raw`Gives the geometric solution of a [[mathematics/algebra/elementary/systems-of-linear-equations|2×2 linear system]] where both lines cross.`,
      },
      {
        title: 'Steepness from |a|',
        formula: String.raw`|a_1| > |a_2| \implies \text{line with } a_1 \text{ is steeper}`,
        text: String.raw`A larger absolute value $|a|$ tilts the line closer to vertical.`,
      },
      {
        title: 'Quadrants crossed by the graph',
        formula: String.raw`a > 0,\, b > 0 \implies \text{Quadrants I, II, III (skips IV)}`,
        text: String.raw`The signs of $a$ and $b$ immediately tell you which three quadrants the line visits.`,
      },
    ],
    examples: [
      String.raw`**Full analysis of $f(x) = 2x - 4$**: slope $a = 2 > 0$ (**increasing**), $y$-intercept **$(0, -4)$**, $x$-intercept from $2x - 4 = 0$ is **$(2, 0)$**. Positive for $x > 2$ and negative for $x < 2$.`,
      String.raw`**Finding a line through $A(1, 5)$ and $B(4, -1)$**: slope $a = \frac{-1 - 5}{4 - 1} = -2$. Plugging $(1, 5)$ into $y = -2x + b$ gives $5 = -2 + b \implies b = 7$, so **$y = -2x + 7$**.`,
    ],
    exercises: [
      {
        question: String.raw`Find the axis intercepts of $y = -3x + 6$ and compute the area of the triangle it forms with the coordinate axes.`,
        solution: String.raw`The $y$-intercept ($x = 0$) is **$(0, 6)$**, and the $x$-intercept ($y = 0$) is **$(2, 0)$**. The resulting right triangle has legs $2$ and $6$, so its area is $S = \frac{2 \cdot 6}{2} =$ **$6$ square units**.`,
      },
      {
        question: String.raw`Find the parameter $k$ so that $y = (k - 1)x + 5$ is parallel to $y = 4x - 2$.`,
        solution: String.raw`Parallel lines share equal slopes: $k - 1 = 4 \implies$ **$k = 5$**.`,
      },
    ],
  },
  interactive: {
    type: 'linear-function-lab',
    title: {
      bg: 'Лаборатория за линейна функция $y = ax + b$ (наклон, пресечни точки и знак)',
      en: 'Linear Function $y = ax + b$ Lab (Slope Triangle, Intercepts & Sign)',
    },
    intro: {
      bg: String.raw`Настройвай наклона $a$ и отреза $b$, за да видиш триъгълника на наклона ($\Delta x = 1, \Delta y = a$), пресечните точки с осите $Ox$ и $Oy$, интервалите на знака и лицето на триъгълника с осите.`,
      en: String.raw`Adjust slope $a$ and intercept $b$ to explore the live slope triangle ($\Delta x = 1, \Delta y = a$), axis intercepts, positive/negative sign intervals, and the coordinate-axis triangle area.`,
    },
  },
};
