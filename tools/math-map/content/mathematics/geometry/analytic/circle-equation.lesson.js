// Lesson: Equation of a Circle in the Coordinate Plane (BG + EN, sequential plain-language foundation)
export default {
  meta: {
    id: 'circle-equation',
    order: 3,
    year: 1639,
    yearLabel: { bg: '1639 г.', en: '1639' },
    figure: { bg: 'Рене Декарт', en: 'René Descartes' },
    timelineNote: {
      bg: 'Аналитичната геометрия превръща окръжността в алгебрично уравнение от втора степен (x - a)² + (y - b)² = R².',
      en: 'Analytic geometry turns the circle into the quadratic coordinate equation (x - a)² + (y - b)² = R².',
    },
    historyImage: {
      wikiTitle: 'René_Descartes',
      caption: {
        bg: 'Рене Декарт (1596 - 1650), превърнал геометричните криви като окръжността в координатни уравнения',
        en: 'René Descartes (1596 - 1650), who translated geometric curves like the circle into coordinate equations',
      },
    },
    prerequisites: [
      'mathematics/geometry/analytic/coordinate-plane',
      'mathematics/geometry/analytic/line-equation',
      'mathematics/geometry/euclidean/pythagorean-theorem',
    ],
    next: ['mathematics/geometry/trigonometry/sine-and-cosine'],
  },
  bg: {
    title: 'Уравнение на окръжност в координатната равнина',
    history: String.raw`В класическата [[mathematics/geometry/euclidean/area-and-circle|геометрия]] окръжността се чертае с пергел: избираме център $O$ и описваме всички точки на точно едно и също разстояние $R$ от него. Как обаче навигация, компютърна игра или радар разбира дали дадена точка $(x, y)$ е вътре в обхвата, точно на границата или извън нея? Веднага след появата на [[mathematics/geometry/analytic/coordinate-plane|координатната равнина]] през **$1637$ г.** математиците записват това разстояние с [[mathematics/geometry/euclidean/pythagorean-theorem|Питагоровата теорема]] и получават **уравнението на окръжността**.`,
    notation: [
      {
        symbol: String.raw`O(a, b)`,
        meaning: String.raw`**Център на окръжността**: точката с абсциса $a$ и ордината $b$, спрямо която измерваме разстоянията.`,
      },
      {
        symbol: String.raw`R > 0`,
        meaning: String.raw`**Радиус**: положителното разстояние от центъра $O$ до всяка точка по окръжността.`,
      },
      {
        symbol: String.raw`(x - a)^2 + (y - b)^2 = R^2`,
        meaning: String.raw`**Канонично (стандартно) уравнение на окръжност**: казва, че квадратът на разстоянието от $(x, y)$ до центъра $(a, b)$ е точно $R^2$.`,
      },
      {
        symbol: String.raw`x^2 + y^2 = R^2`,
        meaning: String.raw`Окръжност с център в самото **начало на координатната система** $O(0, 0)$ (при $a = 0$, $b = 0$).`,
      },
      {
        symbol: String.raw`d^2 = (x_0 - a)^2 + (y_0 - b)^2`,
        meaning: String.raw`**Квадрат на разстоянието** от пробна точка $P(x_0, y_0)$ до центъра $O(a, b)$, с който проверяваме дали $P$ е вътре ($< R^2$), на ($= R^2$) или извън ($> R^2$) окръжността.`,
      },
      {
        symbol: String.raw`x^2 + y^2 + Dx + Ey + F = 0`,
        meaning: String.raw`**Разгърнато (общо) уравнение** на окръжност: получава се, когато разкрием скобите в $(x - a)^2 + (y - b)^2 = R^2$ и съберем числата.`,
      },
    ],
    axiomsAndDefinitions: String.raw`**Окръжността** с център $O(a, b)$ и радиус $R > 0$ е множеството от **всички точки $M(x, y)$ на разстояние $R$ от $O$**. Оттук следват четири ясни правила:`,
    axiomsList: [
      String.raw`**Условие за точка по окръжността**: точка $M(x, y)$ лежи на окръжността точно когато $|OM| = R$, което е равносилно на **$(x - a)^2 + (y - b)^2 = R^2$**.`,
      String.raw`**Вътре, на или извън**: за точка $P(x_0, y_0)$ смятаме $d^2 = (x_0 - a)^2 + (y_0 - b)^2$. При **$d^2 < R^2$** тя е вътре в кръга, при **$d^2 = R^2$** е върху окръжността, а при **$d^2 > R^2$** е извън нея.`,
      String.raw`**От общ вид към център и радиус**: чрез [[mathematics/algebra/elementary/polynomials-and-identities|отделяне на точен квадрат]] превръщаме $x^2 + y^2 + Dx + Ey + F = 0$ обратно в $(x - a)^2 + (y - b)^2 = R^2$.`,
      String.raw`**Допирателна**: допирателната в точка $T$ от окръжността винаги е перпендикулярна на радиуса $OT$ (вижте [[mathematics/geometry/euclidean/circle-angles-and-tangents|окръжност и допирателни]]).`,
    ],
    theorem: String.raw`Точка $M(x, y)$ лежи върху окръжността с център $O(a, b)$ и радиус $R > 0$ точно когато **$(x - a)^2 + (y - b)^2 = R^2$**, а разгърнатото уравнение $x^2 + y^2 + Dx + Ey + F = 0$ описва реална окръжност точно когато **$D^2 + E^2 - 4F > 0$**.`,
    proof: [
      {
        step: String.raw`Записваме разстоянието $|OM|$ между произволна точка $M(x, y)$ и центъра $O(a, b)$ чрез формулата от [[mathematics/geometry/analytic/coordinate-plane|координатната равнина]].`,
        formula: String.raw`|OM| = \sqrt{(x - a)^2 + (y - b)^2}`,
        reason: String.raw`Хоризонталният катет между $M$ и $O$ е $|x - a|$, а вертикалният е $|y - b|$.`,
      },
      {
        step: String.raw`Приравняваме разстоянието $|OM|$ на радиуса $R > 0$ и повдигаме двете положителни страни на квадрат.`,
        formula: String.raw`|OM| = R \iff (x - a)^2 + (y - b)^2 = R^2`,
        reason: String.raw`Тъй като и $|OM| \ge 0$, и $R > 0$, повдигането на квадрат не добавя никакви излишни решения.`,
      },
      {
        step: String.raw`За да намерим центъра и радиуса от разгърнатото уравнение $x^2 + y^2 + Dx + Ey + F = 0$, групираме членовете с $x$ и тези с $y$ и допълваме до точни квадрати.`,
        formula: String.raw`\left(x + \frac{D}{2}\right)^2 - \frac{D^2}{4} + \left(y + \frac{E}{2}\right)^2 - \frac{E^2}{4} + F = 0`,
        reason: String.raw`Прилагаме тъждеството $t^2 + pt = \left(t + \frac{p}{2}\right)^2 - \frac{p^2}{4}$ поотделно за $x$ и за $y$.`,
      },
      {
        step: String.raw`Прехвърляме свободните числа вдясно и сравняваме с каноничното уравнение.`,
        formula: String.raw`\left(x + \frac{D}{2}\right)^2 + \left(y + \frac{E}{2}\right)^2 = \frac{D^2 + E^2 - 4F}{4} = R^2`,
        reason: String.raw`Центърът е $\left(-\frac{D}{2}, -\frac{E}{2}\right)$, а положителен радиус $R > 0$ съществува точно когато дясната страна е положителна, тоест **$D^2 + E^2 - 4F > 0$**.`,
      },
    ],
    keyProperties: [
      {
        title: 'Внимавайте със знаците в скобите',
        formula: String.raw`(x - 3)^2 + (y + 2)^2 = 25 \implies O(3, -2), \quad R = 5`,
        text: String.raw`Записът $y + 2$ е всъщност $y - (-2)$, затова координатите на центъра имат **противоположния знак** на числата в скобите.`,
      },
      {
        title: 'Цял затворен кръг',
        formula: String.raw`(x - a)^2 + (y - b)^2 \le R^2`,
        text: String.raw`Ако заменим знака $=$ със знака **$\le$**, описваме целия запълнен кръг, и вътрешността, и самата окръжност.`,
      },
      {
        title: 'Окръжност по даден диаметър AB',
        formula: String.raw`O = \left(\frac{x_1 + x_2}{2}, \frac{y_1 + y_2}{2}\right), \qquad R = \frac{|AB|}{2}`,
        text: String.raw`Ако краищата $A$ и $B$ са дадени като диаметър, центърът е средата на отсечката $AB$, а радиусът е половината от дължината ѝ.`,
      },
      {
        title: 'Допирателна чрез наклони',
        formula: String.raw`k_{OT} \cdot k_{\text{доп}} = -1`,
        text: String.raw`От [[mathematics/geometry/analytic/line-equation|уравнението на права]] наклонът на допирателната в точка $T$ е отрицателно реципрочен на наклона на радиуса $OT$.`,
      },
    ],
    examples: [
      String.raw`Окръжността $(x - 2)^2 + (y + 1)^2 = 25$ има център **$O(2, -1)$** и радиус **$R = \sqrt{25} = 5$**. За точката $P(5, 3)$ получаваме $(5 - 2)^2 + (3 + 1)^2 = 9 + 16 = \mathbf{25}$, тоест $P$ лежи точно върху окръжността.`,
      String.raw`От $x^2 + y^2 - 6x + 4y - 3 = 0$ отделяме точни квадрати: $(x - 3)^2 - 9 + (y + 2)^2 - 4 - 3 = 0 \implies (x - 3)^2 + (y + 2)^2 = \mathbf{16}$. Центърът е **$(3, -2)$**, а радиусът е **$R = 4$**.`,
    ],
    exercises: [
      {
        question: String.raw`Напиши уравнението на окръжността с център **$O(-1, 4)$** и радиус **$R = 3$** и провери къде се намира точката $P(1, 2)$.`,
        solution: String.raw`Уравнението е **$(x + 1)^2 + (y - 4)^2 = 9$**. Заместваме $P(1, 2)$: $(1 + 1)^2 + (2 - 4)^2 = 4 + 4 = \mathbf{8} < 9$, следователно $P$ лежи **вътре** в окръжността.`,
      },
      {
        question: String.raw`Намери центъра и радиуса на окръжността $x^2 + y^2 + 8x - 2y + 8 = 0$.`,
        solution: String.raw`Допълваме до квадрати: $(x + 4)^2 - 16 + (y - 1)^2 - 1 + 8 = 0 \implies (x + 4)^2 + (y - 1)^2 = \mathbf{9}$. Центърът е **$O(-4, 1)$**, а радиусът е **$R = 3$**.`,
      },
    ],
  },
  en: {
    title: 'Equation of a Circle in the Coordinate Plane',
    history: String.raw`In classical [[mathematics/geometry/euclidean/area-and-circle|geometry]], a circle is traced with a compass: pick a center $O$ and sweep out every point at exact distance $R$ from it. Yet how does a GPS receiver, game engine, or radar know whether a point $(x, y)$ lies inside a range, right on the boundary, or outside? Soon after the [[mathematics/geometry/analytic/coordinate-plane|coordinate plane]] appeared in **$1637$**, mathematicians wrote that constant distance using the [[mathematics/geometry/euclidean/pythagorean-theorem|Pythagorean theorem]] to produce the **equation of a circle**.`,
    notation: [
      {
        symbol: String.raw`O(a, b)`,
        meaning: String.raw`**Center of the circle**: the reference point with coordinates $a$ and $b$.`,
      },
      {
        symbol: String.raw`R > 0`,
        meaning: String.raw`**Radius**: the constant positive distance from center $O$ to every point on the circle.`,
      },
      {
        symbol: String.raw`(x - a)^2 + (y - b)^2 = R^2`,
        meaning: String.raw`**Standard (center-radius) equation**: states that the squared distance from $(x, y)$ to center $(a, b)$ equals $R^2$.`,
      },
      {
        symbol: String.raw`x^2 + y^2 = R^2`,
        meaning: String.raw`A circle centered directly at the **origin** $O(0, 0)$ ($a = 0$, $b = 0$).`,
      },
      {
        symbol: String.raw`d^2 = (x_0 - a)^2 + (y_0 - b)^2`,
        meaning: String.raw`**Squared distance** from a test point $P(x_0, y_0)$ to center $O(a, b)$, telling whether $P$ is inside ($< R^2$), on ($= R^2$), or outside ($> R^2$).`,
      },
      {
        symbol: String.raw`x^2 + y^2 + Dx + Ey + F = 0`,
        meaning: String.raw`**General expanded equation**: formed by expanding $(x - a)^2 + (y - b)^2 = R^2$ and collecting constants.`,
      },
    ],
    axiomsAndDefinitions: String.raw`The **circle** of center $O(a, b)$ and radius $R > 0$ is the set of **all points $M(x, y)$ at distance $R$ from $O$**, giving four clear rules:`,
    axiomsList: [
      String.raw`**Point-on-circle rule**: $M(x, y)$ lies on the circle if and only if $|OM| = R$, equivalently **$(x - a)^2 + (y - b)^2 = R^2$**.`,
      String.raw`**Inside, on, or outside**: compute $d^2 = (x_0 - a)^2 + (y_0 - b)^2$. If **$d^2 < R^2$** it lies inside, if **$d^2 = R^2$** on the rim, and if **$d^2 > R^2$** outside.`,
      String.raw`**Recovering center and radius**: by [[mathematics/algebra/elementary/polynomials-and-identities|completing the square]], $x^2 + y^2 + Dx + Ey + F = 0$ folds back into $(x - a)^2 + (y - b)^2 = R^2$.`,
      String.raw`**Tangent perpendicularity**: the tangent line at any circle point $T$ is perpendicular to radius $OT$ (see [[mathematics/geometry/euclidean/circle-angles-and-tangents|circles and tangents]]).`,
    ],
    theorem: String.raw`A point $M(x, y)$ lies on the circle of center $O(a, b)$ and radius $R > 0$ if and only if **$(x - a)^2 + (y - b)^2 = R^2$**, and the general equation $x^2 + y^2 + Dx + Ey + F = 0$ represents a real circle if and only if **$D^2 + E^2 - 4F > 0$**.`,
    proof: [
      {
        step: String.raw`Express $|OM|$ between $M(x, y)$ and $O(a, b)$ using the distance formula from the [[mathematics/geometry/analytic/coordinate-plane|coordinate plane]].`,
        formula: String.raw`|OM| = \sqrt{(x - a)^2 + (y - b)^2}`,
        reason: String.raw`The horizontal leg has length $|x - a|$ and the vertical leg has length $|y - b|$.`,
      },
      {
        step: String.raw`Set $|OM| = R > 0$ and square both positive sides.`,
        formula: String.raw`|OM| = R \iff (x - a)^2 + (y - b)^2 = R^2`,
        reason: String.raw`Because $|OM| \ge 0$ and $R > 0$, squaring preserves exact equivalence.`,
      },
      {
        step: String.raw`To invert the expanded form $x^2 + y^2 + Dx + Ey + F = 0$, group the $x$-terms and $y$-terms and complete both squares.`,
        formula: String.raw`\left(x + \frac{D}{2}\right)^2 - \frac{D^2}{4} + \left(y + \frac{E}{2}\right)^2 - \frac{E^2}{4} + F = 0`,
        reason: String.raw`Apply $t^2 + pt = \left(t + \frac{p}{2}\right)^2 - \frac{p^2}{4}$ separately in $x$ and $y$.`,
      },
      {
        step: String.raw`Move constants to the right-hand side and match the center-radius equation.`,
        formula: String.raw`\left(x + \frac{D}{2}\right)^2 + \left(y + \frac{E}{2}\right)^2 = \frac{D^2 + E^2 - 4F}{4} = R^2`,
        reason: String.raw`The center is $\left(-\frac{D}{2}, -\frac{E}{2}\right)$, and a real positive radius exists precisely when **$D^2 + E^2 - 4F > 0$**.`,
      },
    ],
    keyProperties: [
      {
        title: 'Watch the signs inside parentheses',
        formula: String.raw`(x - 3)^2 + (y + 2)^2 = 25 \implies O(3, -2), \quad R = 5`,
        text: String.raw`Since $y + 2 = y - (-2)$, the center coordinates always carry the **opposite sign** of the numbers inside the squares.`,
      },
      {
        title: 'Closed disk inequality',
        formula: String.raw`(x - a)^2 + (y - b)^2 \le R^2`,
        text: String.raw`Replacing $=$ with **$\le$** captures the entire filled disk (interior plus boundary).`,
      },
      {
        title: 'Circle from diameter endpoints AB',
        formula: String.raw`O = \left(\frac{x_1 + x_2}{2}, \frac{y_1 + y_2}{2}\right), \qquad R = \frac{|AB|}{2}`,
        text: String.raw`The center is the midpoint of diameter $AB$, and the radius is half its length.`,
      },
      {
        title: 'Tangent slope relation',
        formula: String.raw`k_{OT} \cdot k_{\text{tan}} = -1`,
        text: String.raw`From the [[mathematics/geometry/analytic/line-equation|equation of a line]], the tangent slope at $T$ is the negative reciprocal of radius $OT$’s slope.`,
      },
    ],
    examples: [
      String.raw`The circle $(x - 2)^2 + (y + 1)^2 = 25$ has center **$O(2, -1)$** and radius **$R = 5$**. At $P(5, 3)$, $(5 - 2)^2 + (3 + 1)^2 = 9 + 16 = \mathbf{25}$, so $P$ lies on the circle.`,
      String.raw`Complete the square on $x^2 + y^2 - 6x + 4y - 3 = 0$: $(x - 3)^2 - 9 + (y + 2)^2 - 4 - 3 = 0 \implies (x - 3)^2 + (y + 2)^2 = \mathbf{16}$, giving center **$(3, -2)$** and **$R = 4$**.`,
    ],
    exercises: [
      {
        question: String.raw`Write the equation of the circle centered at **$O(-1, 4)$** with radius **$R = 3$**, and test $P(1, 2)$.`,
        solution: String.raw`Equation: **$(x + 1)^2 + (y - 4)^2 = 9$**. At $P(1, 2)$, $(1 + 1)^2 + (2 - 4)^2 = 4 + 4 = \mathbf{8} < 9$, so $P$ lies **inside** the circle.`,
      },
      {
        question: String.raw`Find the center and radius of $x^2 + y^2 + 8x - 2y + 8 = 0$.`,
        solution: String.raw`Completing squares gives $(x + 4)^2 - 16 + (y - 1)^2 - 1 + 8 = 0 \implies (x + 4)^2 + (y - 1)^2 = \mathbf{9}$, so center **$O(-4, 1)$** and radius **$R = 3$**.`,
      },
    ],
  },
  interactive: {
    type: 'circle-equation-lab',
    title: {
      bg: 'Окръжност в координатната равнина и тест за точка P(x₀, y₀)',
      en: 'Coordinate circle equation and point-position tester P(x₀, y₀)',
    },
    intro: {
      bg: String.raw`Промени центъра $O(a, b)$, радиуса $R$ и пробната точка $P(x_0, y_0)$, за да видиш каноничното уравнение и дали точката попада вътре, върху или извън окръжността.`,
      en: String.raw`Adjust center $O(a, b)$, radius $R$, and test point $P(x_0, y_0)$ to inspect the equation and see whether the point lies inside, on, or outside the circle.`,
    },
  },
};
