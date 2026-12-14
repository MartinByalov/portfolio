// Lesson: Nonlinear & Quadratic Systems of Two Equations (BG + EN)
export default {
  meta: {
    id: 'nonlinear-and-quadratic-systems',
    order: 3.25,
    year: 1659,
    yearLabel: { bg: '1659 г.', en: '1659' },
    figure: { bg: 'Йохан Ран и Рене Декарт', en: 'Johann Rahn & René Descartes' },
    timelineNote: {
      bg: 'Средата на XVII век обединява алгебричното заместване с геометрията: система от втора степен описва пресечните точки на права с парабола или окръжност.',
      en: 'Mid-17th-century algebra unites substitution with geometry: a 2nd-degree system locates intersections of a line with a parabola or circle.',
    },
    historyImage: {
      wikiTitle: 'René_Descartes',
      caption: {
        bg: 'Рене Декарт (1596 - 1650), свързал системите уравнения с пресечните точки на криви в равнината.',
        en: 'René Descartes (1596 - 1650), who linked algebraic systems to intersections of plane curves.',
      },
    },
    prerequisites: [
      'mathematics/algebra/elementary/systems-of-linear-equations',
      'mathematics/algebra/elementary/vietas-formulas-and-quadratic-factoring',
    ],
    next: [
      'mathematics/algebra/elementary/rational-and-radical-equations',
      'mathematics/geometry/analytic/circle-equation',
    ],
  },
  bg: {
    title: 'Системи уравнения от втора степен и симетрични системи',
    history: String.raw`Две прави от [[mathematics/algebra/elementary/systems-of-linear-equations|линейната система]] могат да се пресекат най-много в една точка. Но щом едното уравнение е от **втора степен**, на сцената излизат **параболи, окръжности и хиперболи**! Още през XVII век аналитичната геометрия на **Декарт** и алгебричните ръководства на **Йохан Ран** (**$1659$ г.**) показват, че пресечните точки на права и крива от втора степен се намират чрез **метода на заместването** и единствена дискриминанта $D$: $2$ пресечни точки при $D > 0$, **допиране** при $D = 0$ и никакво пресичане при $D < 0$. А класическата симетрична система $x + y = s,\, xy = p$ се решава мигновено чрез [[mathematics/algebra/elementary/vietas-formulas-and-quadratic-factoring|обратната теорема на Виет]].`,
    notation: [
      {
        symbol: String.raw`\begin{cases} y = kx + n \\ y = ax^2 + bx + c \end{cases}`,
        meaning: String.raw`**Права и парабола**: заместването на $y$ свежда системата до едно квадратно уравнение за $x$.`,
      },
      {
        symbol: String.raw`\begin{cases} x + y = s \\ x \cdot y = p \end{cases} \iff t^2 - st + p = 0`,
        meaning: String.raw`**Симетрична система на Виет**: $x$ и $y$ са двата корена на помощното уравнение (и двете наредени двойки $(t_1, t_2)$ и $(t_2, t_1)$ са решения!).`,
      },
      {
        symbol: String.raw`D > 0 \text{ (2 точки)}, \quad D = 0 \text{ (допирателна)}, \quad D < 0 \text{ (0 точки)}`,
        meaning: String.raw`**Геометричен смисъл на $D$**: знакът на дискриминантата след заместване брои пресечните точки на двете криви.`,
      },
      {
        symbol: String.raw`x^2 + y^2 = (x + y)^2 - 2xy`,
        meaning: String.raw`**Ключово преобразуване**: свежда системи с $x^2 + y^2$ и $x + y$ (или $xy$) към симетричната система $u = x + y,\, v = xy$.`,
      },
    ],
    axiomsAndDefinitions: String.raw`Трите основни стратегии за решаване на системи от втора степен с две неизвестни:`,
    axiomsList: [
      String.raw`**Метод на заместването (линейно + квадратно)**: изразяваме по-простата променлива (например $y$) от уравнението от **първа степен** и я заместваме в уравнението от **втора степен**.`,
      String.raw`**Симетрична смяна ($u = x + y$, $v = xy$)**: когато двете уравнения не се променят при размяна на $x$ и $y$, изразяваме всичко чрез $u$ и $v$, намираме ги, а после решаваме $t^2 - ut + v = 0$.`,
      String.raw`**Наредени двойки $(x, y)$**: всяко решение е **двойка числа**! За всяко намерено $x_i$ задължително изчисляваме съответното $y_i$ от линейната връзка (не ги смесвай кръстосано!).`,
      String.raw`**Брой решения**: права и парабола или окръжност имат най-много **$2$** общи точки, а две криви от втора степен могат да имат до **$4$** пресечни точки.`,
    ],
    theorem: String.raw`**Теорема за симетричната система и допирането**: системата $\begin{cases} x + y = s \\ xy = p \end{cases}$ има реални решения тогава и само тогава, когато $D = s^2 - 4p \ge 0$, като решенията са $(t_1, t_2)$ и $(t_2, t_1)$, където $t_{1,2} = \frac{s \pm \sqrt{s^2 - 4p}}{2}$.`,
    proof: [
      {
        step: String.raw`**Стъпка 1 (Изразяване на $y$ от линейното уравнение)**: от $x + y = s$ изразяваме $y$ чрез $x$.`,
        formula: String.raw`y = s - x`,
        reason: String.raw`Това е права с наклон $-1$ в координатната равнина, която пресича осите в $(s, 0)$ и $(0, s)$.`,
      },
      {
        step: String.raw`**Стъпка 2 (Заместване във второто уравнение)**: поставяме $y = s - x$ в произведението $x \cdot y = p$.`,
        formula: String.raw`x(s - x) = p \iff sx - x^2 = p \iff x^2 - sx + p = 0`,
        reason: String.raw`Системата от две уравнения с две неизвестни се сведе до едно квадратно уравнение за $x$.`,
      },
      {
        step: String.raw`**Стъпка 3 (Дискриминанта и корени)**: решаваме $x^2 - sx + p = 0$ чрез $D = s^2 - 4p$.`,
        formula: String.raw`D = s^2 - 4p \ge 0 \implies t_{1,2} = \frac{s \pm \sqrt{s^2 - 4p}}{2}`,
        reason: String.raw`При $D > 0$ правата пресича хиперболата $xy = p$ в $2$ симетрични точки, при $D = 0$ се допира в $1$ точка $(s/2, s/2)$, а при $D < 0$ няма общи точки.`,
      },
      {
        step: String.raw`**Стъпка 4 (Връщане към $y$ и симетрия на двойките)**: за $x = t_1$ получаваме $y = s - t_1 = t_2$, а за $x = t_2$ получаваме $y = s - t_2 = t_1$.`,
        formula: String.raw`(x, y) \in \bigl\{(t_1, t_2),\, (t_2, t_1)\bigr\}`,
        reason: String.raw`Понеже $t_1 + t_2 = s$, двете точки са огледални спрямо ъглополовящата $y = x$.`,
      },
    ],
    keyProperties: [
      {
        title: 'Права и окръжност x² + y² = R²',
        formula: String.raw`\begin{cases} y = kx + n \\ x^2 + y^2 = R^2 \end{cases} \implies (1 + k^2)x^2 + 2knx + (n^2 - R^2) = 0`,
        text: String.raw`Условието за допиране $D = 0$ дава мигновено класическата формула $n^2 = R^2(1 + k^2)$.`,
      },
      {
        title: 'Правоъгълник по периметър и лице',
        formula: String.raw`2(a + b) = P,\, ab = S \implies t^2 - \frac{P}{2}t + S = 0`,
        text: String.raw`Търсенето на страните на правоъгълник по даден периметър и лице е точно симетричната система на Виет.`,
      },
      {
        title: 'Система с x² + y² и x + y',
        formula: String.raw`x^2 + y^2 = 25,\, x + y = 7 \implies xy = \frac{7^2 - 25}{2} = 12`,
        text: String.raw`Веднага щом намерим $xy = 12$ и $x + y = 7$, получаваме двойките $(3, 4)$ и $(4, 3)$.`,
      },
      {
        title: 'Разлагане на хомогенно уравнение',
        formula: String.raw`x^2 - y^2 = 0 \iff (x - y)(x + y) = 0 \implies y = x \text{ или } y = -x`,
        text: String.raw`Разлагането на едното уравнение разделя системата на две по-прости подсистеми.`,
      },
    ],
    examples: [
      String.raw`**Права и парабола**: реши $\begin{cases} y = x + 2 \\ y = x^2 \end{cases}$. Приравняваме $y$: $x^2 = x + 2 \implies x^2 - x - 2 = 0 \implies (x - 2)(x + 1) = 0$. За $x_1 = 2$ намираме $y_1 = 4$, а за $x_2 = -1$ намираме $y_2 = 1$. Двете пресечни точки са **$(2, 4)$** и **$(-1, 1)$**.`,
      String.raw`**Симетрична система с квадрати**: реши $\begin{cases} x + y = 5 \\ x^2 + y^2 = 13 \end{cases}$. Използваме $(x + y)^2 - 2xy = 13 \implies 25 - 2xy = 13 \implies xy = 6$. От $t^2 - 5t + 6 = 0$ намираме $t_1 = 2, t_2 = 3$, следователно решенията са **$(2, 3)$** и **$(3, 2)$**.`,
    ],
    exercises: [
      {
        question: String.raw`Намери пресечните точки на правата $y = 2x + 3$ и параболата $y = x^2$.`,
        solution: String.raw`Заместваме $y$: $x^2 = 2x + 3 \implies x^2 - 2x - 3 = 0 \implies (x - 3)(x + 1) = 0$. Получаваме $x_1 = 3 \implies y_1 = 9$ и $x_2 = -1 \implies y_2 = 1$. Пресечните точки са **$(3, 9)$** и **$(-1, 1)$**.`,
      },
      {
        question: String.raw`Правоъгълник има периметър $26\text{ cm}$ и лице $40\text{ cm}^2$. Намери страните му.`,
        solution: String.raw`Имаме $a + b = 13$ и $a \cdot b = 40$. Решаваме помощното уравнение $t^2 - 13t + 40 = 0 \implies (t - 5)(t - 8) = 0$. Страните на правоъгълника са **$5\text{ cm}$** и **$8\text{ cm}$**.`,
      },
    ],
  },
  en: {
    title: 'Nonlinear & Quadratic Systems of Two Equations',
    history: String.raw`Two lines from a [[mathematics/algebra/elementary/systems-of-linear-equations|linear system]] can intersect in at most one point. The moment one equation climbs to **degree two**, **parabolas, circles, and hyperbolas** enter the plane! Mid-17th-century analytic geometry led by **Descartes** and algebraists like **Johann Rahn** (**$1659$**) showed that intersecting a line with a quadratic curve reduces via **substitution** to a single discriminant $D$: $2$ crossing points when $D > 0$, exact **tangency** when $D = 0$, and no intersection when $D < 0$. Meanwhile, the symmetric system $x + y = s,\, xy = p$ falls instantly to [[mathematics/algebra/elementary/vietas-formulas-and-quadratic-factoring|Vieta’s converse]].`,
    notation: [
      {
        symbol: String.raw`\begin{cases} y = kx + n \\ y = ax^2 + bx + c \end{cases}`,
        meaning: String.raw`**Line & parabola**: substituting $y$ collapses the system into one quadratic equation in $x$.`,
      },
      {
        symbol: String.raw`\begin{cases} x + y = s \\ x \cdot y = p \end{cases} \iff t^2 - st + p = 0`,
        meaning: String.raw`**Symmetric Vieta system**: $x$ and $y$ are the two roots of the auxiliary quadratic (both pairs $(t_1, t_2)$ and $(t_2, t_1)$ solve it!).`,
      },
      {
        symbol: String.raw`D > 0 \text{ (2 points)}, \quad D = 0 \text{ (tangent)}, \quad D < 0 \text{ (0 points)}`,
        meaning: String.raw`**Geometric meaning of $D$**: the discriminant after substitution counts exact intersection points.`,
      },
      {
        symbol: String.raw`x^2 + y^2 = (x + y)^2 - 2xy`,
        meaning: String.raw`**Core rewrite**: reduces systems involving $x^2 + y^2$ to the symmetric pair $u = x + y,\, v = xy$.`,
      },
    ],
    axiomsAndDefinitions: String.raw`Three standard methods crack virtually every 2nd-degree system in two variables:`,
    axiomsList: [
      String.raw`**Substitution (linear + quadratic)**: isolate the simpler variable (like $y$) from the **linear** equation and substitute it into the **quadratic** equation.`,
      String.raw`**Symmetric substitution ($u = x + y$, $v = xy$)**: when swapping $x$ and $y$ leaves both equations unchanged, solve for $u$ and $v$ first, then solve $t^2 - ut + v = 0$.`,
      String.raw`**Ordered pairs $(x, y)$**: every solution is a **matched pair**! Plug each root $x_i$ back into the linear equation to find its partner $y_i$ without cross-mixing.`,
      String.raw`**Intersection counts**: a line meets a parabola or circle in at most **$2$** points, while two quadratic curves can meet in up to **$4$** points.`,
    ],
    theorem: String.raw`**Symmetric System & Tangency Theorem**: the system $\begin{cases} x + y = s \\ xy = p \end{cases}$ has real solutions if and only if $D = s^2 - 4p \ge 0$, given by $(t_1, t_2)$ and $(t_2, t_1)$ where $t_{1,2} = \frac{s \pm \sqrt{s^2 - 4p}}{2}$.`,
    proof: [
      {
        step: String.raw`**Step 1 (Isolate $y$ from the linear equation)**: solve $x + y = s$ for $y$.`,
        formula: String.raw`y = s - x`,
        reason: String.raw`Geometrically this is a slope-$-1$ line connecting $(s, 0)$ and $(0, s)$.`,
      },
      {
        step: String.raw`**Step 2 (Substitute into the product equation)**: replace $y$ with $s - x$ inside $x \cdot y = p$.`,
        formula: String.raw`x(s - x) = p \iff sx - x^2 = p \iff x^2 - sx + p = 0`,
        reason: String.raw`Two coupled equations in two unknowns collapse into one quadratic equation in $x$.`,
      },
      {
        step: String.raw`**Step 3 (Discriminant & root count)**: solve $x^2 - sx + p = 0$ via $D = s^2 - 4p$.`,
        formula: String.raw`D = s^2 - 4p \ge 0 \implies t_{1,2} = \frac{s \pm \sqrt{s^2 - 4p}}{2}`,
        reason: String.raw`For $D > 0$ the line cuts hyperbola $xy = p$ twice, at $D = 0$ it is tangent at $(s/2, s/2)$, and for $D < 0$ they miss.`,
      },
      {
        step: String.raw`**Step 4 (Recover paired $y$-values)**: $x = t_1$ forces $y = s - t_1 = t_2$, and $x = t_2$ forces $y = s - t_2 = t_1$.`,
        formula: String.raw`(x, y) \in \bigl\{(t_1, t_2),\, (t_2, t_1)\bigr\}`,
        reason: String.raw`Because $t_1 + t_2 = s$, the two intersection points mirror each other across the diagonal $y = x$.`,
      },
    ],
    keyProperties: [
      {
        title: 'Line & circle x² + y² = R²',
        formula: String.raw`\begin{cases} y = kx + n \\ x^2 + y^2 = R^2 \end{cases} \implies (1 + k^2)x^2 + 2knx + (n^2 - R^2) = 0`,
        text: String.raw`Setting $D = 0$ yields the classic tangency condition $n^2 = R^2(1 + k^2)$.`,
      },
      {
        title: 'Rectangle from perimeter & area',
        formula: String.raw`2(a + b) = P,\, ab = S \implies t^2 - \frac{P}{2}t + S = 0`,
        text: String.raw`Finding side lengths from fixed perimeter and area is literally Vieta’s symmetric system.`,
      },
      {
        title: 'Systems with x² + y² and x + y',
        formula: String.raw`x^2 + y^2 = 25,\, x + y = 7 \implies xy = \frac{7^2 - 25}{2} = 12`,
        text: String.raw`As soon as $xy = 12$ and $x + y = 7$ appear, the solutions $(3, 4)$ and $(4, 3)$ follow immediately.`,
      },
      {
        title: 'Factoring a difference of squares',
        formula: String.raw`x^2 - y^2 = 0 \iff (x - y)(x + y) = 0 \implies y = x \text{ or } y = -x`,
        text: String.raw`Factoring one equation splits a nonlinear system cleanly into two easier subsystems.`,
      },
    ],
    examples: [
      String.raw`**Line & parabola**: solve $\begin{cases} y = x + 2 \\ y = x^2 \end{cases}$. Equate $y$: $x^2 = x + 2 \implies (x - 2)(x + 1) = 0$. Plugging into $y = x + 2$ gives $x_1 = 2 \implies y_1 = 4$ and $x_2 = -1 \implies y_2 = 1$, i.e. **$(2, 4)$** and **$(-1, 1)$**.`,
      String.raw`**Symmetric system with squares**: solve $\begin{cases} x + y = 5 \\ x^2 + y^2 = 13 \end{cases}$. Rewrite $(x + y)^2 - 2xy = 13 \implies 25 - 2xy = 13 \implies xy = 6$. Solving $t^2 - 5t + 6 = 0$ gives $2$ and $3$, yielding **$(2, 3)$** and **$(3, 2)$**.`,
    ],
    exercises: [
      {
        question: String.raw`Find the intersection points of the line $y = 2x + 3$ and the parabola $y = x^2$.`,
        solution: String.raw`Substitute $y$: $x^2 = 2x + 3 \implies (x - 3)(x + 1) = 0$. Thus $x_1 = 3 \implies y_1 = 9$ and $x_2 = -1 \implies y_2 = 1$, giving **$(3, 9)$** and **$(-1, 1)$**.`,
      },
      {
        question: String.raw`A rectangle has perimeter $26\text{ cm}$ and area $40\text{ cm}^2$. Find its side lengths.`,
        solution: String.raw`We have $a + b = 13$ and $ab = 40$. The auxiliary quadratic $t^2 - 13t + 40 = 0$ factors as $(t - 5)(t - 8) = 0$, so the sides are **$5\text{ cm}$** and **$8\text{ cm}$**.`,
      },
    ],
  },
  interactive: {
    type: 'quadratic-systems-lab',
    title: {
      bg: 'Лаборатория за система права $y = kx + n$ и парабола $y = x^2$',
      en: 'Line $y = kx + n$ & Parabola $y = x^2$ Intersection Lab',
    },
    intro: {
      bg: String.raw`Изменяй наклона $k$ и отреза $n$ на правата, за да видиш на живо заместването $x^2 - kx - n = 0$, дискриминантата $D = k^2 + 4n$ и точните $0$, $1$ или $2$ пресечни точки на графиката.`,
      en: String.raw`Adjust slope $k$ and intercept $n$ to see the substitution $x^2 - kx - n = 0$, discriminant $D = k^2 + 4n$, and the live $0$, $1$, or $2$ intersection points on the graph.`,
    },
  },
};
