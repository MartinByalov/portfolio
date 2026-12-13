// Lesson: Coordinate Plane and Distance (BG + EN, sequential plain-language foundation)
export default {
  meta: {
    id: 'coordinate-plane',
    order: 1,
    year: 1636,
    yearLabel: { bg: '1636 г.', en: '1636' },
    figure: { bg: 'Пиер дьо Ферма и Рене Декарт', en: 'Pierre de Fermat & René Descartes' },
    timelineNote: {
      bg: 'Ферма и Декарт описват точките в равнината с двойки числа (x, y) и обединяват алгебрата с геометрията.',
      en: 'Fermat and Descartes describe plane points with number pairs (x, y), uniting algebra with geometry.',
    },
    historyImage: {
      wikiTitle: 'Pierre_de_Fermat',
      caption: {
        bg: 'Пиер дьо Ферма (1607 - 1665), съосновател на аналитичната геометрия заедно с Рене Декарт',
        en: 'Pierre de Fermat (1607 - 1665), co-founder of analytic geometry alongside René Descartes',
      },
    },
    prerequisites: [
      'mathematics/geometry/euclidean/pythagorean-theorem',
      'mathematics/arithmetic/integers/negative-numbers',
    ],
    next: ['mathematics/algebra/elementary/systems-of-linear-equations'],
  },
  bg: {
    title: 'Координатна система и разстояние',
    history: String.raw`Близо две хилядолетия геометрията и алгебрата живеят отделно: едната работи с чертежи и линии, а другата с числа и уравнения. През **$1636$** и **$1637$ г.** Пиер дьо Ферма и Рене Декарт независимо един от друг ги обединяват завинаги. Те поставят в равнината две перпендикулярни числови оси (познати от [[mathematics/arithmetic/integers/negative-numbers|отрицателните числа]]) и дават на всяка точка точен адрес от **две числа $(x, y)$**. Така разстоянията, средите на отсечки и кривите се превръщат в обикновени сметки, които днес стоят зад всяка карта, екран и навигация.`,
    notation: [
      {
        symbol: String.raw`O(0, 0)`,
        meaning: String.raw`**Начало на координатната система**: точката, в която хоризонталната ос $Ox$ и вертикалната ос $Oy$ се пресичат под прав ъгъл при своите нули.`,
      },
      {
        symbol: String.raw`A(x_1, y_1)`,
        meaning: String.raw`**Координати на точка $A$**: подредена двойка от две числа. Първото число $x_1$ (**абсциса**) показва колко стъпки наляво или надясно сме от $O$, а второто число $y_1$ (**ордината**) показва колко стъпки нагоре или надолу сме.`,
      },
      {
        symbol: String.raw`\Delta x = x_2 - x_1, \quad \Delta y = y_2 - y_1`,
        meaning: String.raw`Гръцката буква $\Delta$ („делта“) означава **промяна (нарастване)**: $\Delta x$ е преместването по хоризонтала, а $\Delta y$ е преместването по вертикала, когато тръгнем от $A(x_1, y_1)$ и стигнем до $B(x_2, y_2)$.`,
      },
      {
        symbol: String.raw`|x_2 - x_1|`,
        meaning: String.raw`[[mathematics/arithmetic/integers/absolute-value|Абсолютна стойност]] на разликата: дава винаги **неотрицателната дължина** на хоризонталната отсечка, без значение дали $x_2$ е по-надясно или по-наляво от $x_1$.`,
      },
      {
        symbol: String.raw`d(A, B)`,
        meaning: String.raw`**Разстоянието** по права линия между точките $A$ и $B$ в координатната равнина (от латинското *distantia*).`,
      },
      {
        symbol: String.raw`M\left(\frac{x_1 + x_2}{2}, \frac{y_1 + y_2}{2}\right)`,
        meaning: String.raw`**Средата $M$** на отсечката $AB$: всяка от двете ѝ координати е точно по средата (средното аритметично) на координатите на краищата $A$ и $B$.`,
      },
    ],
    axiomsAndDefinitions: String.raw`**Правоъгълната (декартова) координатна система** превръща всяка геометрична точка в двойка числа и обратно чрез четири прости правила:`,
    axiomsList: [
      String.raw`**Четири квадранта**: двете перпендикулярни числови оси $Ox$ (хоризонтална) и $Oy$ (вертикална), пресичащи се в $O(0, 0)$, разделят равнината на **четири части (квадранта)**.`,
      String.raw`**Четене на адреса**: за да намерим координатите на точка $P$, спускаме перпендикуляр към $Ox$ (там четем $x$) и перпендикуляр към $Oy$ (там четем $y$).`,
      String.raw`**Редът има значение**: в подредената двойка $(x, y)$ първото число винаги е по $Ox$, а второто по $Oy$. Например **$(2, 5)$** и **$(5, 2)$** са две различни точки.`,
      String.raw`**Дължини по осите**: отсечка, успоредна на $Ox$, има дължина $|x_2 - x_1|$, а отсечка, успоредна на $Oy$, има дължина $|y_2 - y_1|$.`,
    ],
    theorem: String.raw`Разстоянието между произволни две точки $A(x_1, y_1)$ и $B(x_2, y_2)$ в правоъгълната координатна равнина е **$d(A, B) = \sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}$**, а средата на отсечката $AB$ е точката **$M\left(\frac{x_1 + x_2}{2}, \frac{y_1 + y_2}{2}\right)$**.`,
    proof: [
      {
        step: String.raw`Свързваме $A(x_1, y_1)$ и $B(x_2, y_2)$ и въвеждаме помощната точка $C(x_2, y_1)$, която стои на една хоризонтала с $A$ и под $B$.`,
        formula: String.raw`AC \parallel Ox, \qquad BC \parallel Oy \implies \angle ACB = 90^\circ`,
        reason: String.raw`Тъй като осите $Ox$ и $Oy$ са перпендикулярни, хоризонталната отсечка $AC$ и вертикалната отсечка $BC$ сключват **прав ъгъл ($90^\circ$)** при точка $C$.`,
      },
      {
        step: String.raw`Измерваме дължините на двата катета $AC$ и $BC$ директно по координатните оси.`,
        formula: String.raw`AC = |x_2 - x_1|, \qquad BC = |y_2 - y_1|`,
        reason: String.raw`Точките $A$ и $C$ имат една и съща височина $y_1$, затова разстоянието между тях е хоризонталната разлика $|x_2 - x_1|$. Аналогично $B$ и $C$ са на една вертикала $x_2$ и $BC = |y_2 - y_1|$.`,
      },
      {
        step: String.raw`Прилагаме [[mathematics/geometry/euclidean/pythagorean-theorem|Питагоровата теорема]] за правоъгълния триъгълник $\triangle ACB$ с хипотенуза $AB = d(A, B)$.`,
        formula: String.raw`d(A, B)^2 = |x_2 - x_1|^2 + |y_2 - y_1|^2 = (x_2 - x_1)^2 + (y_2 - y_1)^2`,
        reason: String.raw`Тъй като квадратът на всяко число премахва минуса ($|-3|^2 = 3^2 = 9$), имаме $|t|^2 = t^2$ и скобите за абсолютна стойност отпадат.`,
      },
      {
        step: String.raw`Тъй като разстоянието никога не може да е отрицателно ($d \ge 0$), взимаме аритметичния квадратен корен от двете страни.`,
        formula: String.raw`d(A, B) = \sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}`,
        reason: String.raw`За средата $M$: перпендикулярите от краищата и от средата разделят хоризонталния и вертикалния катет на две равни части (по [[mathematics/geometry/euclidean/similar-triangles|подобие на триъгълници]]), така че координатите на $M$ са $\frac{x_1 + x_2}{2}$ и $\frac{y_1 + y_2}{2}$.`,
      },
    ],
    keyProperties: [
      {
        title: 'Среда на отсечка',
        formula: String.raw`M = \left(\frac{x_1 + x_2}{2}, \frac{y_1 + y_2}{2}\right)`,
        text: String.raw`За да намерите средата между две точки, просто съберете съответните им координати и разделете на **$2$**.`,
      },
      {
        title: 'Четирите квадранта по знаците',
        formula: String.raw`\text{I: } (+,+), \quad \text{II: } (-,+), \quad \text{III: } (-,-), \quad \text{IV: } (+,-)`,
        text: String.raw`Номерираме квадрантите обратно на часовниковата стрелка, започвайки от горния десен ъгъл (**I квадрант**), където и $x > 0$, и $y > 0$.`,
      },
      {
        title: 'Пътят към уравнението на окръжност',
        formula: String.raw`(x - x_0)^2 + (y - y_0)^2 = R^2`,
        text: String.raw`Като запишем, че разстоянието от $(x, y)$ до центъра $(x_0, y_0)$ е равно на радиуса $R$, получаваме [[mathematics/geometry/analytic/circle-equation|уравнението на окръжност]].`,
      },
      {
        title: 'Пътят към наклона на права',
        formula: String.raw`k = \frac{y_2 - y_1}{x_2 - x_1} \quad (x_2 \neq x_1)`,
        text: String.raw`Отношението на вертикалната стъпка $\Delta y$ към хоризонталната стъпка $\Delta x$ задава стръмността в [[mathematics/geometry/analytic/line-equation|уравнението на права]].`,
      },
    ],
    examples: [
      String.raw`Намираме разстоянието между $A(1, 2)$ и $B(4, 6)$: хоризонталната стъпка е $\Delta x = 4 - 1 = \mathbf{3}$, а вертикалната е $\Delta y = 6 - 2 = \mathbf{4}$. Тогава $d(A, B) = \sqrt{3^2 + 4^2} = \sqrt{25} = \mathbf{5}$.`,
      String.raw`Средата на отсечката с краища $A(-2, 5)$ и $B(6, -1)$ е $M\left(\frac{-2 + 6}{2}, \frac{5 + (-1)}{2}\right) = M\left(\frac{4}{2}, \frac{4}{2}\right) = \mathbf{M(2, 2)}$.`,
    ],
    exercises: [
      {
        question: String.raw`Намери разстоянието между $A(-1, -2)$ и $B(5, 6)$ и координатите на средата **$M$** на отсечката $AB$.`,
        solution: String.raw`Пресмятаме $\Delta x = 5 - (-1) = \mathbf{6}$ и $\Delta y = 6 - (-2) = \mathbf{8}$. Разстоянието е $d(A, B) = \sqrt{6^2 + 8^2} = \sqrt{36 + 64} = \sqrt{100} = \mathbf{10}$. Средата е $M\left(\frac{-1 + 5}{2}, \frac{-2 + 6}{2}\right) = \mathbf{M(2, 2)}$.`,
      },
      {
        question: String.raw`На какво разстояние от началото $O(0, 0)$ се намира точката $P(3, 4)$? Лежи ли тя върху окръжност с център $O$ и радиус $R = \mathbf{5}$?`,
        solution: String.raw`Разстоянието е $d(O, P) = \sqrt{(3 - 0)^2 + (4 - 0)^2} = \sqrt{9 + 16} = \mathbf{5}$. Понеже разстоянието е точно равно на радиуса $R = \mathbf{5}$, точката $P$ лежи върху окръжността.`,
      },
    ],
  },
  en: {
    title: 'Coordinate Plane and Distance',
    history: String.raw`For almost two millennia, geometry and algebra developed separately: one worked with shapes and lines, the other with numbers and equations. In **$1636$** and **$1637$**, Pierre de Fermat and René Descartes independently united them forever. Placing two perpendicular number lines in the plane (using [[mathematics/arithmetic/integers/negative-numbers|negative numbers]]), they assigned every point a precise address of **two numbers $(x, y)$**. Distances, midpoints, and curves immediately became exact calculations powering maps, screens, and navigation.`,
    notation: [
      {
        symbol: String.raw`O(0, 0)`,
        meaning: String.raw`The **origin**: the intersection of the horizontal axis $Ox$ and vertical axis $Oy$ where both number lines read zero.`,
      },
      {
        symbol: String.raw`A(x_1, y_1)`,
        meaning: String.raw`**Coordinates of point $A$**: an ordered pair of numbers. The first ($x_1$, abscissa) tracks horizontal position left or right, the second ($y_1$, ordinate) tracks vertical position up or down.`,
      },
      {
        symbol: String.raw`\Delta x = x_2 - x_1, \quad \Delta y = y_2 - y_1`,
        meaning: String.raw`The Greek letter $\Delta$ ("delta") means **change**: $\Delta x$ is the horizontal step and $\Delta y$ is the vertical step when moving from $A(x_1, y_1)$ to $B(x_2, y_2)$.`,
      },
      {
        symbol: String.raw`|x_2 - x_1|`,
        meaning: String.raw`[[mathematics/arithmetic/integers/absolute-value|Absolute value]] of the difference, giving the **nonnegative length** of a horizontal segment regardless of which point lies farther left.`,
      },
      {
        symbol: String.raw`d(A, B)`,
        meaning: String.raw`The straight-line **distance** between points $A$ and $B$ in the plane.`,
      },
      {
        symbol: String.raw`M\left(\frac{x_1 + x_2}{2}, \frac{y_1 + y_2}{2}\right)`,
        meaning: String.raw`The **midpoint $M$** of segment $AB$: each coordinate is the average of the corresponding endpoint coordinates.`,
      },
    ],
    axiomsAndDefinitions: String.raw`The **rectangular (Cartesian) coordinate system** pairs every point in the plane with a unique pair of real numbers through four simple rules:`,
    axiomsList: [
      String.raw`**Four quadrants**: perpendicular axes $Ox$ (horizontal) and $Oy$ (vertical) meeting at $O(0, 0)$ split the plane into **four quadrants**.`,
      String.raw`**Reading an address**: drop a perpendicular from point $P$ to $Ox$ to read $x$, and to $Oy$ to read $y$.`,
      String.raw`**Order matters**: the first coordinate is always along $Ox$ and the second along $Oy$, for instance, **$(2, 5)$** and **$(5, 2)$** are two different points.`,
      String.raw`**Axis-aligned lengths**: a segment parallel to $Ox$ has length $|x_2 - x_1|$, and one parallel to $Oy$ has length $|y_2 - y_1|$.`,
    ],
    theorem: String.raw`The distance between any two points $A(x_1, y_1)$ and $B(x_2, y_2)$ in the coordinate plane is **$d(A, B) = \sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}$**, and the midpoint of segment $AB$ is **$M\left(\frac{x_1 + x_2}{2}, \frac{y_1 + y_2}{2}\right)$**.`,
    proof: [
      {
        step: String.raw`Introduce helper point $C(x_2, y_1)$, level horizontally with $A$ and vertically aligned with $B$.`,
        formula: String.raw`AC \parallel Ox, \qquad BC \parallel Oy \implies \angle ACB = 90^\circ`,
        reason: String.raw`Because $Ox$ and $Oy$ are perpendicular, horizontal segment $AC$ and vertical segment $BC$ meet at a **right angle ($90^\circ$)** at $C$.`,
      },
      {
        step: String.raw`Read the lengths of both right-triangle legs $AC$ and $BC$ straight from the axes.`,
        formula: String.raw`AC = |x_2 - x_1|, \qquad BC = |y_2 - y_1|`,
        reason: String.raw`Points $A$ and $C$ share height $y_1$, so $AC$ is simply horizontal distance $|x_2 - x_1|$, likewise $B$ and $C$ share $x_2$, giving $BC = |y_2 - y_1|$.`,
      },
      {
        step: String.raw`Apply the [[mathematics/geometry/euclidean/pythagorean-theorem|Pythagorean theorem]] to right triangle $\triangle ACB$ with hypotenuse $AB = d(A, B)$.`,
        formula: String.raw`d(A, B)^2 = |x_2 - x_1|^2 + |y_2 - y_1|^2 = (x_2 - x_1)^2 + (y_2 - y_1)^2`,
        reason: String.raw`Squaring eliminates any minus sign ($|-3|^2 = 3^2 = 9$), so $|t|^2 = t^2$ cleanly.`,
      },
      {
        step: String.raw`Because distance is never negative ($d \ge 0$), take the principal square root of both sides.`,
        formula: String.raw`d(A, B) = \sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}`,
        reason: String.raw`For the midpoint $M$: perpendiculars from $A$, $M$, and $B$ cut the horizontal and vertical legs in half (by [[mathematics/geometry/euclidean/similar-triangles|similar triangles]]), yielding coordinates $\frac{x_1 + x_2}{2}$ and $\frac{y_1 + y_2}{2}$.`,
      },
    ],
    keyProperties: [
      {
        title: 'Midpoint of a segment',
        formula: String.raw`M = \left(\frac{x_1 + x_2}{2}, \frac{y_1 + y_2}{2}\right)`,
        text: String.raw`To locate the exact halfway point between $A$ and $B$, average their $x$-coordinates and average their $y$-coordinates.`,
      },
      {
        title: 'Four quadrants by sign',
        formula: String.raw`\text{I: } (+,+), \quad \text{II: } (-,+), \quad \text{III: } (-,-), \quad \text{IV: } (+,-)`,
        text: String.raw`Quadrants run counterclockwise starting from **Quadrant I** (top right), where both $x > 0$ and $y > 0$.`,
      },
      {
        title: 'Bridge to the circle equation',
        formula: String.raw`(x - x_0)^2 + (y - y_0)^2 = R^2`,
        text: String.raw`Requiring the distance from $(x, y)$ to center $(x_0, y_0)$ to equal radius $R$ yields the [[mathematics/geometry/analytic/circle-equation|equation of a circle]].`,
      },
      {
        title: 'Bridge to line slope',
        formula: String.raw`k = \frac{y_2 - y_1}{x_2 - x_1} \quad (x_2 \neq x_1)`,
        text: String.raw`Dividing vertical rise $\Delta y$ by horizontal run $\Delta x$ defines steepness in the [[mathematics/geometry/analytic/line-equation|equation of a line]].`,
      },
    ],
    examples: [
      String.raw`Distance from $A(1, 2)$ to $B(4, 6)$: $\Delta x = 4 - 1 = \mathbf{3}$ and $\Delta y = 6 - 2 = \mathbf{4}$, so $d(A, B) = \sqrt{3^2 + 4^2} = \sqrt{25} = \mathbf{5}$.`,
      String.raw`Midpoint between $A(-2, 5)$ and $B(6, -1)$: $M\left(\frac{-2 + 6}{2}, \frac{5 + (-1)}{2}\right) = \mathbf{M(2, 2)}$.`,
    ],
    exercises: [
      {
        question: String.raw`Find the distance between $A(-1, -2)$ and $B(5, 6)$ and the midpoint **$M$** of $AB$.`,
        solution: String.raw`Here $\Delta x = 5 - (-1) = \mathbf{6}$ and $\Delta y = 6 - (-2) = \mathbf{8}$, so $d(A, B) = \sqrt{6^2 + 8^2} = \sqrt{100} = \mathbf{10}$. The midpoint is $M\left(\frac{-1 + 5}{2}, \frac{-2 + 6}{2}\right) = \mathbf{M(2, 2)}$.`,
      },
      {
        question: String.raw`How far is $P(3, 4)$ from the origin $O(0, 0)$? Does it lie on the circle centered at $O$ of radius $R = \mathbf{5}$?`,
        solution: String.raw`Distance $d(O, P) = \sqrt{3^2 + 4^2} = \sqrt{25} = \mathbf{5}$. Because this matches radius $R = \mathbf{5}$, yes, $P$ lies on the circle.`,
      },
    ],
  },
  interactive: {
    type: 'coordinate-distance-lab',
    title: {
      bg: 'Координатна равнина: правоъгълен триъгълник, разстояние и среда',
      en: 'Coordinate plane: right triangle legs, distance, and midpoint',
    },
    intro: {
      bg: String.raw`Задай координатите на точките $A(x_1, y_1)$ и $B(x_2, y_2)$, за да видиш катетите $\Delta x$ и $\Delta y$, средата $M$ и точното разстояние $d(A, B)$ върху координатната мрежа.`,
      en: String.raw`Set coordinates for points $A(x_1, y_1)$ and $B(x_2, y_2)$ to visualize legs $\Delta x$ and $\Delta y$, midpoint $M$, and exact distance $d(A, B)$ on the coordinate grid.`,
    },
  },
};
