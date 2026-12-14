// Lesson: Quadratic Functions, Vertex Form & Parabolas — BG + EN
export default {
  meta: {
    id: 'quadratic-functions-and-parabolas',
    order: 2.1,
    year: 1608,
    yearLabel: { bg: '1608 г.', en: '1608' },
    figure: { bg: 'Галилео Галилей', en: 'Galileo Galilei' },
    timelineNote: {
      bg: 'Галилео Галилей доказва, че всяко тяло, хвърлено под ъгъл в гравитационното поле, описва точна парабола y = ax² + bx + c.',
      en: 'Galileo Galilei proves that every projectile launched under gravity traces an exact quadratic parabola y = ax² + bx + c.',
    },
    historyImage: {
      wikiTitle: 'Galileo_Galilei',
      caption: {
        bg: 'Галилео Галилей (1564 - 1642), открил параболичната траектория на хвърлените тела.',
        en: 'Galileo Galilei (1564 - 1642), who discovered the parabolic trajectory of projectiles.',
      },
    },
    prerequisites: [
      'mathematics/algebra/elementary/quadratic-equations',
      'mathematics/algebra/elementary/linear-functions-and-graphs',
    ],
    next: ['mathematics/algebra/elementary/algebraic-inequalities'],
  },
  bg: {
    title: 'Квадратна функция y = ax² + bx + c, парабола и връх',
    history: String.raw`През **$1608$ г.** **Галилео Галилей** открива чрез опити с наклонена равнина, че хоризонталното движение с постоянна скорост, съчетано с вертикалното падане пропорционално на $t^2$, кара всяко хвърлено тяло да описва **парабола**. В училищната алгебра параболата е графиката на **квадратната функция $f(x) = ax^2 + bx + c$ ($a \neq 0$)**. Докато [[mathematics/algebra/elementary/quadratic-equations|квадратното уравнение]] търси само пресечните точки с оста $Ox$, квадратната функция разкрива цялата картина: **върха** (най-малката или най-голямата стойност), **оста на симетрия**, посоката на клоните и задачите за оптимизация.`,
    notation: [
      {
        symbol: String.raw`f(x) = ax^2 + bx + c \quad (a \neq 0)`,
        meaning: String.raw`**Общ вид на квадратна функция**: коефициентът $a$ определя посоката и ширината на параболата, а $c = f(0)$ е отрезът по $Oy$.`,
      },
      {
        symbol: String.raw`f(x) = a(x - x_0)^2 + y_0`,
        meaning: String.raw`**Каноничен (върхов) вид**: разкрива директно координатите на върха $V(x_0, y_0)$ и екстремума.`,
      },
      {
        symbol: String.raw`V\!\left(-\frac{b}{2a},\, -\frac{D}{4a}\right)`,
        meaning: String.raw`**Връх на параболата**: точката на **минимум** (при $a > 0$) или **максимум** (при $a < 0$), където $D = b^2 - 4ac$.`,
      },
      {
        symbol: String.raw`x = -\frac{b}{2a}`,
        meaning: String.raw`**Ос на симетрия**: вертикалната права, спрямо която левият и десният клон на параболата са огледални.`,
      },
    ],
    axiomsAndDefinitions: String.raw`Всяка парабола $y = ax^2 + bx + c$ ($a \neq 0$) се описва напълно от четири основни характеристики:`,
    axiomsList: [
      String.raw`**Посока на клоните**: при **$a > 0$** параболата е обърната **нагоре** ($\cup$) и има **най-малка стойност** $y_0$, а при **$a < 0$** е обърната **надолу** ($\cap$) и има **най-голяма стойност** $y_0$.`,
      String.raw`**Брой пресечни точки с $Ox$ по дискриминантата $D = b^2 - 4ac$**: при $D > 0$ има **две** нули $x_1, x_2$, при $D = 0$ се **допира** в една точка ($x_0$), а при $D < 0$ **не пресича** оста $Ox$.`,
      String.raw`**Симетрия на нулите**: ако параболата има корени $x_1$ и $x_2$, абсцисата на върха е точно тяхното средно аритметично **$x_0 = \frac{x_1 + x_2}{2}$**.`,
      String.raw`**Интервали на монотонност**: при $a > 0$ функцията **намалява** за $x \in (-\infty, x_0]$ и **расте** за $x \in [x_0, +\infty)$ (при $a < 0$ е обратното).`,
    ],
    theorem: String.raw`**Теорема за върха и екстремума на квадратната функция**: всяка квадратна функция $f(x) = ax^2 + bx + c$ ($a \neq 0$) се представя еднозначно във вида $f(x) = a\left(x + \frac{b}{2a}\right)^2 - \frac{D}{4a}$, където $D = b^2 - 4ac$, и достига единствения си екстремум $y_0 = -\frac{D}{4a}$ точно при $x_0 = -\frac{b}{2a}$.`,
    proof: [
      {
        step: String.raw`**Стъпка 1 (Изнасяне на старшия коефициент $a$)**: отделяме $a \neq 0$ пред първите два члена.`,
        formula: String.raw`f(x) = a\left(x^2 + \frac{b}{a}x\right) + c`,
        reason: String.raw`Целта ни е да допълним израза в скобите до точен квадрат на двучлен.`,
      },
      {
        step: String.raw`**Стъпка 2 (Отделяне на точен квадрат)**: прибавяме и изваждаме $\left(\frac{b}{2a}\right)^2 = \frac{b^2}{4a^2}$ в скобите.`,
        formula: String.raw`f(x) = a\left(x^2 + 2 \cdot x \cdot \frac{b}{2a} + \frac{b^2}{4a^2} - \frac{b^2}{4a^2}\right) + c = a\left(x + \frac{b}{2a}\right)^2 - \frac{b^2}{4a} + c`,
        reason: String.raw`Използваме формулата за квадрат на сбор $(u + v)^2 = u^2 + 2uv + v^2$.`,
      },
      {
        step: String.raw`**Стъпка 3 (Привеждане на свободния член към дискриминантата $D$)**: обединяваме $-\frac{b^2}{4a} + c$ под общ знаменател $4a$.`,
        formula: String.raw`f(x) = a\left(x + \frac{b}{2a}\right)^2 - \frac{b^2 - 4ac}{4a} = a(x - x_0)^2 + y_0`,
        reason: String.raw`Така получаваме точните координати на върха $x_0 = -\frac{b}{2a}$ и $y_0 = -\frac{D}{4a} = f(x_0)$.`,
      },
      {
        step: String.raw`**Стъпка 4 (Доказателство за екстремум и симетрия)**: квадратът $(x - x_0)^2$ е винаги $\ge 0$ и се нулира единствено при $x = x_0$.`,
        formula: String.raw`a > 0 \implies f(x) \ge y_0 \text{ (минимум)}, \qquad f(x_0 - t) = a t^2 + y_0 = f(x_0 + t)`,
        reason: String.raw`При $a < 0$ произведението $a(x - x_0)^2 \le 0$, затова $f(x) \le y_0$ е максимум. Равенството $f(x_0 - t) = f(x_0 + t)$ доказва симетрията спрямо $x = x_0$.`,
      },
    ],
    keyProperties: [
      {
        title: 'Най-малка и най-голяма стойност в затворен интервал',
        formula: String.raw`\min_{[p, q]} f(x) = \min\bigl\{f(p),\, f(q),\, f(x_0)\text{ ако } x_0 \in [p, q]\bigr\}`,
        text: String.raw`За да намерим НМС и НГС в интервал $[p, q]$, проверяваме задължително дали върхът $x_0$ попада вътре в интервала!`,
      },
      {
        title: 'Множество от стойности (област на значенията)',
        formula: String.raw`a > 0 \implies y \in [y_0,\, +\infty), \qquad a < 0 \implies y \in (-\infty,\, y_0]`,
        text: String.raw`Параболата никога не слиза под върха си при $a > 0$ и никога не се издига над него при $a < 0$.`,
      },
      {
        title: 'Положителен тричлен навсякъде',
        formula: String.raw`ax^2 + bx + c > 0 \,\forall x \in \mathbb{R} \iff a > 0 \text{ и } D < 0`,
        text: String.raw`Графиката лежи изцяло над оста $Ox$ точно когато клоните сочат нагоре ($a > 0$) и параболата няма реални корени ($D < 0$).`,
      },
      {
        title: 'Три форми на една и съща квадратна функция',
        formula: String.raw`ax^2 + bx + c = a(x - x_0)^2 + y_0 = a(x - x_1)(x - x_2)`,
        text: String.raw`Общият вид дава $Oy$-отреза $c$, върховият вид дава екстремума $(x_0, y_0)$, а разложеният вид дава нулите $x_1, x_2$.`,
      },
    ],
    examples: [
      String.raw`**Пълно изследване на $f(x) = x^2 - 4x + 3$**: имаме $a = 1 > 0$ (клони нагоре), $b = -4$, $c = 3$. Върхът е при $x_0 = -\frac{-4}{2} = 2$ и $y_0 = f(2) = 4 - 8 + 3 = -1$, т.е. **$V(2, -1)$** (минимум). Върховият вид е $(x - 2)^2 - 1$, нулите са $x_1 = 1, x_2 = 3$, а отрезът по $Oy$ е $(0, 3)$.`,
      String.raw`**Оптимизация (най-голямо лице с дадена ограда)**: разполагаме с $40\text{ m}$ ограда за правоъгълен двор. Ако едната страна е $x$, другата е $20 - x$, а лицето е $S(x) = x(20 - x) = -x^2 + 20x$. Понеже $a = -1 < 0$, максимумът е във върха **$x_0 = -\frac{20}{2(-1)} = 10\text{ m}$** (квадрат $10 \times 10\text{ m}$) с лице **$S_{\max} = 100\text{ m}^2$**.`,
    ],
    exercises: [
      {
        question: String.raw`Намери координатите на върха, оста на симетрия и най-голямата стойност на функцията $f(x) = -2x^2 + 8x - 5$.`,
        solution: String.raw`Имаме $a = -2 < 0$, затова параболата е обърната надолу и достига максимум. Абсцисата на върха е **$x_0 = -\frac{8}{2(-2)} = 2$**, а ординатата е **$y_0 = -2(4) + 8(2) - 5 = 3$**. Върхът е **$V(2, 3)$**, оста на симетрия е **$x = 2$**, а най-голямата стойност е **$3$**.`,
      },
      {
        question: String.raw`За кои стойности на реалния параметър $m$ квадратната функция $f(x) = x^2 - 6x + m$ има най-малка стойност, равна на $4$?`,
        solution: String.raw`Върхът е при $x_0 = -\frac{-6}{2} = 3$. Заместваме в $f(3) = 4$: $3^2 - 6 \cdot 3 + m = 4 \implies 9 - 18 + m = 4 \implies$ **$m = 13$**.`,
      },
    ],
  },
  en: {
    title: 'Quadratic Functions y = ax² + bx + c, Vertex Form & Parabolas',
    history: String.raw`In **$1608$**, **Galileo Galilei** used inclined-plane experiments to prove that combining constant horizontal motion with downward acceleration proportional to $t^2$ makes every projectile trace a **parabola**. In school algebra, a parabola is the graph of the **quadratic function $f(x) = ax^2 + bx + c$ ($a \neq 0$)**. While [[mathematics/algebra/elementary/quadratic-equations|quadratic equations]] locate only the $x$-intercepts, the full quadratic function reveals the **vertex** (minimum or maximum), **axis of symmetry**, opening direction, and optimization problems.`,
    notation: [
      {
        symbol: String.raw`f(x) = ax^2 + bx + c \quad (a \neq 0)`,
        meaning: String.raw`**Standard form**: $a$ sets the opening direction and width, and $c = f(0)$ is the $y$-intercept.`,
      },
      {
        symbol: String.raw`f(x) = a(x - x_0)^2 + y_0`,
        meaning: String.raw`**Vertex form**: displays the vertex $V(x_0, y_0)$ and extreme value at a glance.`,
      },
      {
        symbol: String.raw`V\!\left(-\frac{b}{2a},\, -\frac{D}{4a}\right)`,
        meaning: String.raw`**Vertex of the parabola**: the global **minimum** (if $a > 0$) or **maximum** (if $a < 0$), where $D = b^2 - 4ac$.`,
      },
      {
        symbol: String.raw`x = -\frac{b}{2a}`,
        meaning: String.raw`**Axis of symmetry**: the vertical mirror line dividing the parabola into two symmetric halves.`,
      },
    ],
    axiomsAndDefinitions: String.raw`Every parabola $y = ax^2 + bx + c$ ($a \neq 0$) is governed by four visual landmarks:`,
    axiomsList: [
      String.raw`**Opening direction**: **$a > 0$** opens **upward** ($\cup$) with a global **minimum** $y_0$, while **$a < 0$** opens **downward** ($\cap$) with a global **maximum** $y_0$.`,
      String.raw`**x-intercepts from the discriminant $D = b^2 - 4ac$**: $D > 0$ gives **two** zeros, $D = 0$ touches the $x$-axis at **one** point (the vertex), and $D < 0$ **never crosses** the $x$-axis.`,
      String.raw`**Midpoint symmetry of zeros**: whenever real zeros $x_1, x_2$ exist, the vertex sits right halfway between them at **$x_0 = \frac{x_1 + x_2}{2}$**.`,
      String.raw`**Increasing & decreasing intervals**: for $a > 0$, $f$ **decreases** on $(-\infty, x_0]$ and **increases** on $[x_0, +\infty)$ (reversed for $a < 0$).`,
    ],
    theorem: String.raw`**Vertex & Extremum Theorem**: every quadratic function $f(x) = ax^2 + bx + c$ ($a \neq 0$) can be written uniquely as $f(x) = a\left(x + \frac{b}{2a}\right)^2 - \frac{D}{4a}$ ($D = b^2 - 4ac$), attaining its sole extremum $y_0 = -\frac{D}{4a}$ at $x_0 = -\frac{b}{2a}$.`,
    proof: [
      {
        step: String.raw`**Step 1 (Factor out $a$)**: pull the leading coefficient $a \neq 0$ from the quadratic and linear terms.`,
        formula: String.raw`f(x) = a\left(x^2 + \frac{b}{a}x\right) + c`,
        reason: String.raw`This prepares the parenthesis for completing the square.`,
      },
      {
        step: String.raw`**Step 2 (Complete the square)**: add and subtract $\left(\frac{b}{2a}\right)^2 = \frac{b^2}{4a^2}$ inside the parenthesis.`,
        formula: String.raw`f(x) = a\left(x^2 + 2 \cdot x \cdot \frac{b}{2a} + \frac{b^2}{4a^2} - \frac{b^2}{4a^2}\right) + c = a\left(x + \frac{b}{2a}\right)^2 - \frac{b^2}{4a} + c`,
        reason: String.raw`Apply $(u + v)^2 = u^2 + 2uv + v^2$ to collapse the first three terms into a single square.`,
      },
      {
        step: String.raw`**Step 3 (Combine constants into $D$)**: write $-\frac{b^2}{4a} + c$ over the common denominator $4a$.`,
        formula: String.raw`f(x) = a\left(x + \frac{b}{2a}\right)^2 - \frac{b^2 - 4ac}{4a} = a(x - x_0)^2 + y_0`,
        reason: String.raw`We immediately read off the vertex coordinates $x_0 = -\frac{b}{2a}$ and $y_0 = -\frac{D}{4a} = f(x_0)$.`,
      },
      {
        step: String.raw`**Step 4 (Prove extremum & mirror symmetry)**: since $(x - x_0)^2 \ge 0$ with equality solely at $x = x_0$, the extremum follows immediately.`,
        formula: String.raw`a > 0 \implies f(x) \ge y_0 \text{ (minimum)}, \qquad f(x_0 - t) = a t^2 + y_0 = f(x_0 + t)`,
        reason: String.raw`For $a < 0$, $a(x - x_0)^2 \le 0$ gives a global maximum $y_0$. Equal values at $x_0 \pm t$ prove symmetry about $x = x_0$.`,
      },
    ],
    keyProperties: [
      {
        title: 'Extrema on a closed interval [p, q]',
        formula: String.raw`\min_{[p, q]} f(x) = \min\bigl\{f(p),\, f(q),\, f(x_0)\text{ if } x_0 \in [p, q]\bigr\}`,
        text: String.raw`Always check whether the vertex $x_0$ falls inside $[p, q]$ before declaring the endpoints as extrema.`,
      },
      {
        title: 'Range of the function',
        formula: String.raw`a > 0 \implies y \in [y_0,\, +\infty), \qquad a < 0 \implies y \in (-\infty,\, y_0]`,
        text: String.raw`An upward parabola never dips below $y_0$, and a downward parabola never rises above $y_0$.`,
      },
      {
        title: 'Always-positive quadratic condition',
        formula: String.raw`ax^2 + bx + c > 0 \,\forall x \in \mathbb{R} \iff a > 0 \text{ and } D < 0`,
        text: String.raw`The entire parabola hovers strictly above the $x$-axis precisely when $a > 0$ and there are no real roots ($D < 0$).`,
      },
      {
        title: 'Three equivalent forms of a quadratic',
        formula: String.raw`ax^2 + bx + c = a(x - x_0)^2 + y_0 = a(x - x_1)(x - x_2)`,
        text: String.raw`Standard form shows the $y$-intercept $c$, vertex form shows $(x_0, y_0)$, and factored form shows the zeros $x_1, x_2$.`,
      },
    ],
    examples: [
      String.raw`**Full analysis of $f(x) = x^2 - 4x + 3$**: $a = 1 > 0$ (opens up), vertex at $x_0 = -\frac{-4}{2} = 2$ and $y_0 = f(2) = -1$, so **$V(2, -1)$** is the minimum. Vertex form is $(x - 2)^2 - 1$, zeros are $x_1 = 1, x_2 = 3$, and $y$-intercept is $(0, 3)$.`,
      String.raw`**Area optimization with fixed fencing**: with $40\text{ m}$ of fence around a rectangle of width $x$ and length $20 - x$, the area is $S(x) = x(20 - x) = -x^2 + 20x$. Since $a = -1 < 0$, the peak occurs at **$x_0 = -\frac{20}{-2} = 10\text{ m}$** (a $10 \times 10\text{ m}$ square) with **$S_{\max} = 100\text{ m}^2$**.`,
    ],
    exercises: [
      {
        question: String.raw`Find the vertex, axis of symmetry, and maximum value of $f(x) = -2x^2 + 8x - 5$.`,
        solution: String.raw`Since $a = -2 < 0$, the parabola opens downward. Vertex $x$-coordinate is **$x_0 = -\frac{8}{2(-2)} = 2$** and **$y_0 = -2(4) + 16 - 5 = 3$**. Thus **$V(2, 3)$**, axis **$x = 2$**, and maximum value **$3$**.`,
      },
      {
        question: String.raw`For which real parameter $m$ does $f(x) = x^2 - 6x + m$ have minimum value $4$?`,
        solution: String.raw`The vertex occurs at $x_0 = 3$. Setting $f(3) = 4$ gives $9 - 18 + m = 4 \implies$ **$m = 13$**.`,
      },
    ],
  },
  interactive: {
    type: 'parabola-vertex-lab',
    title: {
      bg: 'Лаборатория за квадратна функция $y = ax^2 + bx + c$ (връх, симетрия и нули)',
      en: 'Quadratic Function $y = ax^2 + bx + c$ Lab (Vertex, Symmetry & Zeros)',
    },
    intro: {
      bg: String.raw`Настройвай $a, b, c$ или избери готов пример, за да видиш на живо параболата, **върха $V(x_0, y_0)$**, **оста на симетрия**, каноничния вид $a(x - x_0)^2 + y_0$ и как дискриминантата $D$ управлява нулите.`,
      en: String.raw`Tune $a, b, c$ or pick a preset to inspect the live parabola, **vertex $V(x_0, y_0)$**, **axis of symmetry**, vertex form $a(x - x_0)^2 + y_0$, and how discriminant $D$ controls the $x$-intercepts.`,
    },
  },
};
