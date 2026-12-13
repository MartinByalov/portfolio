// Lesson: Equation of a Line and Slope (BG + EN, sequential plain-language foundation)
export default {
  meta: {
    id: 'line-equation',
    order: 2,
    year: 1638,
    yearLabel: { bg: '1638 г.', en: '1638' },
    figure: { bg: 'Рене Декарт', en: 'René Descartes' },
    timelineNote: {
      bg: 'С координатната система всяка права в равнината получава просто уравнение y = k·x + n, където k задава наклона ѝ.',
      en: 'Inside the coordinate plane, every non-vertical line becomes the clean equation y = k·x + n, where k fixes its slope.',
    },
    historyImage: {
      wikiTitle: 'René_Descartes',
      caption: {
        bg: 'Рене Декарт (1596 - 1650), превърнал правите и кривите в алгебрични уравнения',
        en: 'René Descartes (1596 - 1650), who translated lines and curves into algebraic equations',
      },
    },
    prerequisites: [
      'mathematics/geometry/analytic/coordinate-plane',
      'mathematics/algebra/elementary/linear-equations',
    ],
    next: ['mathematics/algebra/elementary/systems-of-linear-equations'],
  },
  bg: {
    title: 'Уравнение на права и наклон',
    history: String.raw`В [[mathematics/geometry/analytic/coordinate-plane|координатната равнина]] дадохме на всяка отделна точка адрес от две числа $(x, y)$. Но как да опишем с едно правило не само една точка, а **цяла безкрайна права линия**? В края на **$1630$-те години** Рене Декарт и Пиер дьо Ферма показват, че всяка права (която не е строго вертикална) е просто множеството от всички точки $(x, y)$, чиито координати изпълняват [[mathematics/algebra/elementary/linear-equations|линейната връзка]] **$y = k x + n$**. Само две числа, $k$ и $n$, определят напълно колко е стръмна правата и откъде минава.`,
    notation: [
      {
        symbol: String.raw`y = k x + n`,
        meaning: String.raw`**Уравнение на невертикална права**: правило, което за всяко число $x$ пресмята на каква височина $y$ лежи точката от правата.`,
      },
      {
        symbol: String.raw`k = \frac{y_2 - y_1}{x_2 - x_1} = \frac{\Delta y}{\Delta x}`,
        meaning: String.raw`**Наклон (ъглов коефициент)** на правата: показва с колко единици се изкачва или спуска $y$, когато мръднем надясно с **$1$** единица по $x$.`,
      },
      {
        symbol: String.raw`n`,
        meaning: String.raw`**Свободен член (отрез по вертикалната ос $Oy$)**: точно височината, на която правата пресича оста $Oy$ (при $x = 0$), тоест в точката **$(0, n)$**.`,
      },
      {
        symbol: String.raw`l_1 \parallel l_2 \iff k_1 = k_2`,
        meaning: String.raw`Знакът $\parallel$ означава „успоредни“ (от [[mathematics/geometry/euclidean/lines-and-angles|прави и ъгли]]): две невертикални прави са **успоредни** точно когато имат **еднакъв наклон** $k_1 = k_2$.`,
      },
      {
        symbol: String.raw`l_1 \perp l_2 \iff k_1 \cdot k_2 = -1`,
        meaning: String.raw`Знакът $\perp$ означава „перпендикулярни“: две невертикални прави сключват **прав ъгъл ($90^\circ$)** точно когато произведението от наклоните им е **$-1$**.`,
      },
      {
        symbol: String.raw`y - y_1 = k(x - x_1)`,
        meaning: String.raw`**Уравнение през точка и наклон**: удобен запис на права, когато знаем една точка $A(x_1, y_1)$ от нея и наклона ѝ $k$.`,
      },
    ],
    axiomsAndDefinitions: String.raw`Защо правата линия се описва толкова просто? Защото измежду всички линии **единствено правата има еднаква стръмност навсякъде по цялата си дължина**:`,
    axiomsList: [
      String.raw`**Постоянен наклон**: които и две различни точки $A(x_1, y_1)$ и $B(x_2, y_2)$ да изберем върху една невертикална права ($x_1 \neq x_2$), отношението $k = \frac{y_2 - y_1}{x_2 - x_1}$ дава **едно и също число**.`,
      String.raw`**Посока на правата**: при **$k > 0$** правата се изкачва отляво надясно, при **$k < 0$** се спуска надолу, а при **$k = 0$** правата $y = n$ е хоризонтална.`,
      String.raw`**Вертикална права**: права, успоредна на вертикалната ос $Oy$, има постоянен $x$ и $\Delta x = 0$ (не може да делим на нула), затова тя няма краен наклон $k$ и се пише просто **$x = c$**.`,
      String.raw`**Проверка за точка**: точка $P(x_0, y_0)$ лежи върху правата $y = k x + n$ точно когато при заместване получим вярно равенство **$y_0 = k x_0 + n$**.`,
    ],
    theorem: String.raw`Всяка невертикална права, минаваща през две различни точки $A(x_1, y_1)$ и $B(x_2, y_2)$ ($x_1 \neq x_2$), се описва с **единственото уравнение** **$y = k x + n$**, където **$k = \frac{y_2 - y_1}{x_2 - x_1}$** и **$n = y_1 - k x_1$**.`,
    proof: [
      {
        step: String.raw`Избираме произволна точка $P(x, y)$ върху правата през $A$ и $B$ (различна от $A$) и образуваме два правоъгълни триъгълника със страни по хоризонтала и вертикала.`,
        formula: String.raw`\Delta x_1 = x - x_1, \quad \Delta y_1 = y - y_1, \qquad \Delta x_2 = x_2 - x_1, \quad \Delta y_2 = y_2 - y_1`,
        reason: String.raw`Понеже $A$, $B$ и $P$ лежат на една и съща права, двата правоъгълни триъгълника имат равни съответни ъгли и са [[mathematics/geometry/euclidean/similar-triangles|подобни триъгълници]].`,
      },
      {
        step: String.raw`От подобието на двата триъгълника отношението на вертикалния към хоризонталния катет е едно и също число $k$.`,
        formula: String.raw`\frac{y - y_1}{x - x_1} = \frac{y_2 - y_1}{x_2 - x_1} = k`,
        reason: String.raw`Това доказва, че $k$ не зависи от избора на точка $P$, стръмността е постоянна по цялата права.`,
      },
      {
        step: String.raw`Умножаваме двете страни по $(x - x_1)$, за да получим уравнението без дроб.`,
        formula: String.raw`y - y_1 = k(x - x_1)`,
        reason: String.raw`Това равенство важи и за самата точка $A(x_1, y_1)$, понеже при $x = x_1$ и $y = y_1$ и двете страни стават **$0 = 0$**.`,
      },
      {
        step: String.raw`Разкриваме скобите отдясно, прехвърляме $y_1$ и означаваме числото $y_1 - k x_1$ с буквата $n$.`,
        formula: String.raw`y = k x + (y_1 - k x_1) = k x + n`,
        reason: String.raw`При $x = 0$ веднага виждаме, че $y = n$, тоест $n$ е точно височината, на която правата пресича оста $Oy$.`,
      },
    ],
    keyProperties: [
      {
        title: 'Знак и големина на наклона k',
        formula: String.raw`k > 0 \text{ (растяща)}, \quad k = 0 \text{ (хоризонтална)}, \quad k < 0 \text{ (намаляваща)}`,
        text: String.raw`Колкото по-голяма е абсолютната стойност $|k|$, толкова **по-стръмна** е правата.`,
      },
      {
        title: 'Къде правата пресича двете оси',
        formula: String.raw`\text{с } Oy: (0, n), \qquad \text{с } Ox: \left(-\frac{n}{k}, 0\right) \quad (k \neq 0)`,
        text: String.raw`За пресечната точка с вертикалната ос заместваме **$x = 0$**, а за пресечната точка с хоризонталната ос заместваме **$y = 0$**.`,
      },
      {
        title: 'Успоредни прави',
        formula: String.raw`y = k x + n_1 \quad \parallel \quad y = k x + n_2`,
        text: String.raw`Когато две прави имат еднакъв наклон $k$ и различен отрез ($n_1 \neq n_2$), те са успоредни и нямат обща точка, случай, който видяхме и в [[mathematics/algebra/elementary/systems-of-linear-equations|системите линейни уравнения]].`,
      },
      {
        title: 'Перпендикулярни прави',
        formula: String.raw`k_2 = -\frac{1}{k_1} \iff k_1 \cdot k_2 = -1`,
        text: String.raw`Ако завъртим стъпка $(\Delta x, \Delta y)$ на **$90^\circ$**, тя става $(-\Delta y, \Delta x)$, което превръща наклона $\frac{\Delta y}{\Delta x}$ в $-\frac{\Delta x}{\Delta y} = -\frac{1}{k_1}$.`,
      },
    ],
    examples: [
      String.raw`Намираме уравнението на правата през $A(1, 3)$ и $B(3, 7)$. Наклонът е $k = \frac{7 - 3}{3 - 1} = \frac{4}{2} = \mathbf{2}$. Свободният член е $n = 3 - 2 \cdot 1 = \mathbf{1}$. Уравнението е **$y = 2x + 1$**.`,
      String.raw`Права, перпендикулярна на $y = 2x + 1$ и минаваща през $(0, 0)$, има наклон $k_2 = -\frac{1}{2}$ и уравнение **$y = -\frac{1}{2} x$**.`,
    ],
    exercises: [
      {
        question: String.raw`Намери уравнението на правата през точките $A(0, -2)$ и $B(4, 6)$ и точката, в която тя пресича оста $Ox$.`,
        solution: String.raw`Наклонът е $k = \frac{6 - (-2)}{4 - 0} = \frac{8}{4} = \mathbf{2}$. Понеже минава през $(0, -2)$, имаме **$n = -2$** и уравнение **$y = 2x - 2$**. При $y = 0$ получаваме $2x - 2 = 0$, тоест **$x = 1$**, тоест пресича $Ox$ в **$(1, 0)$**.`,
      },
      {
        question: String.raw`Успоредни или перпендикулярни са правите $y = 3x - 1$ и $y = -\frac{1}{3} x + 4$?`,
        solution: String.raw`Произведението на наклоните им е $k_1 \cdot k_2 = 3 \cdot \left(-\frac{1}{3}\right) = \mathbf{-1}$, следователно двете прави са **перпендикулярни**.`,
      },
    ],
  },
  en: {
    title: 'Equation of a Line and Slope',
    history: String.raw`In the [[mathematics/geometry/analytic/coordinate-plane|coordinate plane]] every individual point received a numeric address $(x, y)$. Yet how can one single rule describe an **entire infinite straight line**? In the late **$1630$s**, René Descartes and Pierre de Fermat showed that every non-vertical line is simply the set of all points $(x, y)$ satisfying the [[mathematics/algebra/elementary/linear-equations|linear relation]] **$y = k x + n$**. Just two numbers, $k$ and $n$, capture both how steeply the line tilts and where it sits.`,
    notation: [
      {
        symbol: String.raw`y = k x + n`,
        meaning: String.raw`**Slope-intercept equation of a non-vertical line**: for any $x$, this formula outputs the height $y$ of the point on the line.`,
      },
      {
        symbol: String.raw`k = \frac{y_2 - y_1}{x_2 - x_1} = \frac{\Delta y}{\Delta x}`,
        meaning: String.raw`The **slope** of the line: how many units $y$ rises or drops when $x$ advances **$1$** unit to the right.`,
      },
      {
        symbol: String.raw`n`,
        meaning: String.raw`The **$y$-intercept**: the exact height where the line crosses the vertical axis $Oy$ (at $x = 0$), i.e., **$(0, n)$**.`,
      },
      {
        symbol: String.raw`l_1 \parallel l_2 \iff k_1 = k_2`,
        meaning: String.raw`From [[mathematics/geometry/euclidean/lines-and-angles|lines and angles]], $\parallel$ means "parallel": two non-vertical lines are **parallel** precisely when they share the **same slope** $k_1 = k_2$.`,
      },
      {
        symbol: String.raw`l_1 \perp l_2 \iff k_1 \cdot k_2 = -1`,
        meaning: String.raw`The symbol $\perp$ means "perpendicular": two non-vertical lines meet at **$90^\circ$** precisely when the product of their slopes is **$-1$**.`,
      },
      {
        symbol: String.raw`y - y_1 = k(x - x_1)`,
        meaning: String.raw`**Point-slope form**: convenient when we know one point $A(x_1, y_1)$ on the line and its slope $k$.`,
      },
    ],
    axiomsAndDefinitions: String.raw`A straight line has such a clean equation because **among all curves, only a straight line has constant steepness everywhere**:`,
    axiomsList: [
      String.raw`**Constant slope**: whichever two distinct points $A(x_1, y_1)$ and $B(x_2, y_2)$ we pick along a non-vertical line ($x_1 \neq x_2$), the ratio $k = \frac{y_2 - y_1}{x_2 - x_1}$ gives the **exact same number**.`,
      String.raw`**Direction of climb**: when **$k > 0$** the line rises left to right, when **$k < 0$** it falls, and when **$k = 0$** the line $y = n$ is horizontal.`,
      String.raw`**Vertical lines**: a line parallel to $Oy$ has constant $x$ and $\Delta x = 0$ (no division by zero), so it has no finite slope and is written simply **$x = c$**.`,
      String.raw`**Point membership**: point $P(x_0, y_0)$ lies on $y = k x + n$ if and only if substituting its coordinates produces **$y_0 = k x_0 + n$**.`,
    ],
    theorem: String.raw`Every non-vertical line through two distinct points $A(x_1, y_1)$ and $B(x_2, y_2)$ ($x_1 \neq x_2$) has the **unique equation** **$y = k x + n$**, where **$k = \frac{y_2 - y_1}{x_2 - x_1}$** and **$n = y_1 - k x_1$**.`,
    proof: [
      {
        step: String.raw`Pick any point $P(x, y)$ on line $AB$ (distinct from $A$) and draw horizontal and vertical legs to build two right triangles.`,
        formula: String.raw`\Delta x_1 = x - x_1, \quad \Delta y_1 = y - y_1, \qquad \Delta x_2 = x_2 - x_1, \quad \Delta y_2 = y_2 - y_1`,
        reason: String.raw`Since $A$, $B$, and $P$ lie on the same straight line, the two right triangles have equal angles and are [[mathematics/geometry/euclidean/similar-triangles|similar triangles]].`,
      },
      {
        step: String.raw`By similarity, the ratio of vertical rise to horizontal run equals the same constant $k$.`,
        formula: String.raw`\frac{y - y_1}{x - x_1} = \frac{y_2 - y_1}{x_2 - x_1} = k`,
        reason: String.raw`This confirms that slope $k$ never depends on which point $P$ along the line is chosen.`,
      },
      {
        step: String.raw`Multiply both sides by $(x - x_1)$ to clear the denominator.`,
        formula: String.raw`y - y_1 = k(x - x_1)`,
        reason: String.raw`Notice this also holds at $A(x_1, y_1)$ itself, where both sides equal **$0 = 0$**.`,
      },
      {
        step: String.raw`Expand the right side, move $y_1$ across, and set $n = y_1 - k x_1$.`,
        formula: String.raw`y = k x + (y_1 - k x_1) = k x + n`,
        reason: String.raw`Plugging in $x = 0$ immediately gives $y = n$, proving that $n$ is the $y$-intercept.`,
      },
    ],
    keyProperties: [
      {
        title: 'Sign and size of slope k',
        formula: String.raw`k > 0 \text{ (rising)}, \quad k = 0 \text{ (horizontal)}, \quad k < 0 \text{ (falling)}`,
        text: String.raw`The larger the magnitude $|k|$, the **steeper** the line climbs or drops.`,
      },
      {
        title: 'Where a line crosses both axes',
        formula: String.raw`Oy: (0, n), \qquad Ox: \left(-\frac{n}{k}, 0\right) \quad (k \neq 0)`,
        text: String.raw`Set **$x = 0$** for the vertical-axis intercept and **$y = 0$** for the horizontal-axis intercept.`,
      },
      {
        title: 'Parallel lines',
        formula: String.raw`y = k x + n_1 \quad \parallel \quad y = k x + n_2`,
        text: String.raw`Equal slope $k$ with $n_1 \neq n_2$ gives parallel lines with no solution, the case seen in [[mathematics/algebra/elementary/systems-of-linear-equations|systems of linear equations]].`,
      },
      {
        title: 'Perpendicular lines',
        formula: String.raw`k_2 = -\frac{1}{k_1} \iff k_1 \cdot k_2 = -1`,
        text: String.raw`Rotating a step $(\Delta x, \Delta y)$ by **$90^\circ$** gives $(-\Delta y, \Delta x)$, flipping slope $\frac{\Delta y}{\Delta x}$ to $-\frac{\Delta x}{\Delta y} = -\frac{1}{k_1}$.`,
      },
    ],
    examples: [
      String.raw`Find the line through $A(1, 3)$ and $B(3, 7)$: slope $k = \frac{7 - 3}{3 - 1} = \mathbf{2}$ and $n = 3 - 2 \cdot 1 = \mathbf{1}$, giving **$y = 2x + 1$**.`,
      String.raw`A line perpendicular to $y = 2x + 1$ passing through $(0, 0)$ has slope $k_2 = -\frac{1}{2}$ and equation **$y = -\frac{1}{2} x$**.`,
    ],
    exercises: [
      {
        question: String.raw`Find the equation of the line through $A(0, -2)$ and $B(4, 6)$ and where it crosses the $x$-axis.`,
        solution: String.raw`Slope $k = \frac{6 - (-2)}{4 - 0} = \mathbf{2}$ and **$n = -2$**, giving **$y = 2x - 2$**. Setting $y = 0$ gives $2x = 2$, so **$x = 1$** and the $x$-intercept is **$(1, 0)$**.`,
      },
      {
        question: String.raw`Are $y = 3x - 1$ and $y = -\frac{1}{3} x + 4$ parallel or perpendicular?`,
        solution: String.raw`Their slopes multiply to $3 \cdot \left(-\frac{1}{3}\right) = \mathbf{-1}$, so the lines are **perpendicular**.`,
      },
    ],
  },
  interactive: {
    type: 'line-slope-lab',
    title: {
      bg: 'Наклон и уравнение на права: y = k·x + n',
      en: 'Slope and line equation explorer: y = k·x + n',
    },
    intro: {
      bg: String.raw`Промени наклона $k$ и свободния член $n$, за да видиш как правата се завърта и измества, къде пресича двете оси и как изглежда перпендикулярната ѝ права.`,
      en: String.raw`Adjust slope $k$ and intercept $n$ to rotate and shift the line, inspect both axis intercepts, and see its perpendicular counterpart.`,
    },
  },
};
