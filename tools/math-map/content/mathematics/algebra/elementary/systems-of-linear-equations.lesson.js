// Lesson: Systems of Linear Equations (BG + EN, sequential plain-language foundation)
export default {
  meta: {
    id: 'systems-of-linear-equations',
    order: 3,
    year: 1750,
    yearLabel: { bg: '1750 г.', en: '1750' },
    figure: { bg: 'Габриел Крамер', en: 'Gabriel Cramer' },
    timelineNote: {
      bg: 'Габриел Крамер публикува общо алгебрично правило за решаване на системи линейни уравнения чрез определители.',
      en: 'Gabriel Cramer publishes a general algebraic rule for solving systems of linear equations using determinants.',
    },
    historyImage: {
      wikiTitle: 'Gabriel_Cramer',
      caption: {
        bg: 'Габриел Крамер (1704 - 1752), формулирал правилото за системи линейни уравнения през 1750 г.',
        en: 'Gabriel Cramer (1704 - 1752), who published his rule for linear systems in 1750',
      },
    },
    prerequisites: [
      'mathematics/algebra/elementary/linear-equations',
      'mathematics/geometry/analytic/coordinate-plane',
    ],
    next: ['mathematics/algebra/linear/matrices/rank'],
  },
  bg: {
    title: 'Системи линейни уравнения',
    history: String.raw`В [[mathematics/algebra/elementary/linear-equations|линейните уравнения]] търсихме **едно** неизвестно число $x$ по едно условие. Много често обаче в една задача имаме **две** неизвестни числа, например $x$ и $y$, и две отделни условия, които трябва да са верни **едновременно**. В [[mathematics/geometry/analytic/coordinate-plane|координатната равнина]] всяко линейно уравнение с две неизвестни $a x + b y = c$ описва една **права линия**, а общото решение на двете уравнения е **точката, в която тези две прави се пресичат**. През **$1750$ г.** швейцарският математик Габриел Крамер намира директни формули, които изчисляват решението направо от числата пред неизвестните.`,
    notation: [
      {
        symbol: String.raw`x, \ y`,
        meaning: String.raw`Двете **неизвестни числа**, които търсим. Едното условие само по себе си не е достатъчно, за да ги определи еднозначно.`,
      },
      {
        symbol: String.raw`(x_0, y_0)`,
        meaning: String.raw`Подредена **двойка числа** (координатите на една точка), която при заместване прави верни **и двете** равенства едновременно.`,
      },
      {
        symbol: String.raw`\begin{cases} a_1 x + b_1 y = c_1 \\ a_2 x + b_2 y = c_2 \end{cases}`,
        meaning: String.raw`**Система от две линейни уравнения**: числата $a_1, b_1, c_1$ и $a_2, b_2, c_2$ са дадени, а голямата **фигурна скоба** отляво означава, че двете уравнения трябва да са изпълнени **заедно**.`,
      },
      {
        symbol: String.raw`\Delta = a_1 b_2 - a_2 b_1`,
        meaning: String.raw`**Главният определител (детерминанта)** на системата: число, съставено от коефициентите на кръст. Както ще видим в доказателството, точно то застава пред $x$ и пред $y$, когато ги разделим едно от друго.`,
      },
      {
        symbol: String.raw`\Delta_x = c_1 b_2 - c_2 b_1, \quad \Delta_y = a_1 c_2 - a_2 c_1`,
        meaning: String.raw`**Помощните определители** $\Delta_x$ и $\Delta_y$: получават се по същото кръстосано правило, като заменим съответно стълба пред $x$ (или пред $y$) със свободните числа $c_1$ и $c_2$.`,
      },
      {
        symbol: String.raw`x = \frac{\Delta_x}{\Delta}, \quad y = \frac{\Delta_y}{\Delta}`,
        meaning: String.raw`**Формулите на Крамер**: готови формули за единственото решение $(x, y)$, когато главният определител не е нула ($\Delta \neq 0$).`,
      },
    ],
    axiomsAndDefinitions: String.raw`Да решим система от две уравнения означава да намерим **всички двойки $(x, y)$**, при които и двете равенства са верни наведнъж. За да се справим с две неизвестни, идеята винаги е една и съща: **временно да махнем едното неизвестно**, така че да остане обикновено уравнение само с другото:`,
    axiomsList: [
      String.raw`**Метод на заместването**: от едното уравнение изразяваме едното неизвестно чрез другото (например $y = c_1 - a_1 x$) и го поставяме на негово място във второто уравнение. Така остава линейно уравнение само с едно неизвестно.`,
      String.raw`**Метод на събирането (елиминирането)**: умножаваме уравненията с подходящи ненулеви числа така, че пред $x$ (или пред $y$) да се появят равни или противоположни числа. Когато съберем или извадим двете уравнения почленно, едното неизвестно изчезва.`,
      String.raw`**Трите геометрични случая**: тъй като всяко от двете уравнения рисува права линия (виж [[mathematics/geometry/analytic/coordinate-plane|координатната равнина]]), две прави в равнината могат или **да се пресекат в точно една точка** (**$1$** решение), или **да са успоредни** (**$0$** решения), или **да съвпаднат изцяло** (**безброй много** решения).`,
    ],
    theorem: String.raw`За системата линейни уравнения $\begin{cases} a_1 x + b_1 y = c_1 \\ a_2 x + b_2 y = c_2 \end{cases}$, ако числото $\Delta = a_1 b_2 - a_2 b_1$ е различно от нула ($\Delta \neq 0$), системата има **точно едно решение**, което се дава от формулите $x = \frac{c_1 b_2 - c_2 b_1}{a_1 b_2 - a_2 b_1}$ и $y = \frac{a_1 c_2 - a_2 c_1}{a_1 b_2 - a_2 b_1}$.`,
    proof: [
      {
        step: String.raw`Искаме първо да намерим $x$, като **премахнем $y$** чрез метода на събирането. За да направим коефициента пред $y$ еднакъв и в двете уравнения, умножаваме първото уравнение по $b_2$, а второто по $b_1$.`,
        formula: String.raw`a_1 b_2 x + b_1 b_2 y = c_1 b_2, \qquad a_2 b_1 x + b_1 b_2 y = c_2 b_1`,
        reason: String.raw`Сега и в двете уравнения пред $y$ стои едно и също число $b_1 b_2$.`,
      },
      {
        step: String.raw`Изваждаме второто равенство от първото лява страна от лява страна и дясна от дясна.`,
        formula: String.raw`(a_1 b_2 - a_2 b_1) x = c_1 b_2 - c_2 b_1`,
        reason: String.raw`Членовете $b_1 b_2 y$ се унищожават ($b_1 b_2 y - b_1 b_2 y = 0$). Така остава линейно уравнение само за $x$, пред което точно се появява числото $\Delta = a_1 b_2 - a_2 b_1$.`,
      },
      {
        step: String.raw`По същия начин искаме да намерим $y$, като **премахнем $x$**: умножаваме първото уравнение по $a_2$, второто по $a_1$, и изваждаме първото от второто.`,
        formula: String.raw`a_1 a_2 x + a_2 b_1 y = a_2 c_1, \quad a_1 a_2 x + a_1 b_2 y = a_1 c_2 \implies (a_1 b_2 - a_2 b_1) y = a_1 c_2 - a_2 c_1`,
        reason: String.raw`Членовете $a_1 a_2 x$ се съкращават и пред $y$ отново застава същото число $\Delta = a_1 b_2 - a_2 b_1$.`,
      },
      {
        step: String.raw`Тъй като по условие $\Delta = a_1 b_2 - a_2 b_1 \neq 0$, имаме право да разделим и двете получени уравнения на $\Delta$.`,
        formula: String.raw`x = \frac{\Delta_x}{\Delta} = \frac{c_1 b_2 - c_2 b_1}{a_1 b_2 - a_2 b_1}, \qquad y = \frac{\Delta_y}{\Delta} = \frac{a_1 c_2 - a_2 c_1}{a_1 b_2 - a_2 b_1}`,
        reason: String.raw`Това са точно формулите на Крамер. Директното заместване в двете изходни уравнения проверява, че тази двойка наистина ги превръща във верни равенства и няма друго решение.`,
      },
    ],
    keyProperties: [
      {
        title: 'Единствено решение (пресичащи се прави)',
        formula: String.raw`\Delta = a_1 b_2 - a_2 b_1 \neq 0`,
        text: String.raw`Двете прави имат различен наклон и се пресичат в **точно една** точка $(x_0, y_0)$, дадена от формулите на Крамер.`,
      },
      {
        title: 'Няма решение (успоредни прави)',
        formula: String.raw`\Delta = 0, \quad \Delta_x \neq 0 \text{ или } \Delta_y \neq 0`,
        text: String.raw`При $\Delta = 0$ в доказателството получаваме равенство от вида **$0 \cdot x = \text{ненулево число}$**, което е невъзможно. Геометрично правите са **успоредни** и никога не се срещат.`,
      },
      {
        title: 'Безброй много решения (съвпадащи прави)',
        formula: String.raw`\Delta = 0, \quad \Delta_x = 0, \quad \Delta_y = 0`,
        text: String.raw`Всички коефициенти са пропорционални, второто уравнение е просто умножено копие на първото. Двете уравнения описват **една и съща права** и всяка точка по нея е решение.`,
      },
      {
        title: 'Пътят към матриците',
        formula: String.raw`\begin{cases} a_1 x + b_1 y = c_1 \\ a_2 x + b_2 y = c_2 \end{cases} \longrightarrow \left(\begin{array}{cc|c} a_1 & b_1 & c_1 \\ a_2 & b_2 & c_2 \end{array}\right)`,
        text: String.raw`Когато неизвестните станат **$3$**, **$10$** или **$1000$**, табличният запис само на коефициентите води към [[mathematics/algebra/linear/matrices/rank|матриците и линейната алгебра]].`,
      },
    ],
    examples: [
      String.raw`Решаваме $\begin{cases} x + y = 7 \\ x - y = 1 \end{cases}$ с метода на събирането. Събираме двете уравнения почленно: $(x + y) + (x - y) = 7 + 1$, тоест **$2x = 8$**, откъдето **$x = 4$**. Заместваме в първото уравнение: $4 + y = 7$, тоест **$y = 3$**. Единственото решение е **$(4, 3)$**.`,
      String.raw`Решаваме $\begin{cases} 2x + y = 5 \\ x - y = 1 \end{cases}$ с формулите на Крамер: **$\Delta = 2 \cdot (-1) - 1 \cdot 1 = -3$**, **$\Delta_x = 5 \cdot (-1) - 1 \cdot 1 = -6$**, **$\Delta_y = 2 \cdot 1 - 1 \cdot 5 = -3$**. Делим на $\Delta$: **$x = \frac{-6}{-3} = 2$** и **$y = \frac{-3}{-3} = 1$**.`,
    ],
    exercises: [
      {
        question: String.raw`Реши системата $\begin{cases} 3x + y = 11 \\ x + y = 5 \end{cases}$ чрез изваждане на уравненията и провери отговора.`,
        solution: String.raw`Изваждаме второто уравнение от първото: $(3x + y) - (x + y) = 11 - 5$, тоест **$2x = 6$**, откъдето **$x = 3$**. Заместваме във второто: $3 + y = 5$, следователно **$y = 2$**. Проверка: $3 \cdot 3 + 2 = 11$ и $3 + 2 = 5$.`,
      },
      {
        question: String.raw`Определи колко решения има системата $\begin{cases} x + 2y = 4 \\ 2x + 4y = 10 \end{cases}$.`,
        solution: String.raw`Умножаваме първото уравнение по **$2$** и получаваме $2x + 4y = 8$. Второто уравнение обаче изисква $2x + 4y = 10$. Едно и също число не може едновременно да е **$8$** и **$10$** (тук $\Delta = 0$, $\Delta_x = -4 \neq 0$), затова правите са **успоредни** и системата **няма решение**.`,
      },
    ],
  },
  en: {
    title: 'Systems of Linear Equations',
    history: String.raw`In [[mathematics/algebra/elementary/linear-equations|linear equations]] we solved for **one** unknown $x$ from a single condition. Often, however, a problem involves **two** unknown numbers, say $x$ and $y$, that must satisfy two conditions **at the same time**. In the [[mathematics/geometry/analytic/coordinate-plane|coordinate plane]], each linear equation $a x + b y = c$ represents a **straight line**, so a shared solution is simply **the point where both lines intersect**. In **$1750$**, Swiss mathematician Gabriel Cramer published direct formulas computing the solution straight from the coefficients.`,
    notation: [
      {
        symbol: String.raw`x, \ y`,
        meaning: String.raw`The two **unknown numbers** we want to find, a single condition alone is not enough to pin both down.`,
      },
      {
        symbol: String.raw`(x_0, y_0)`,
        meaning: String.raw`An **ordered pair** of numbers (coordinates of one point) that makes **both** equalities true simultaneously.`,
      },
      {
        symbol: String.raw`\begin{cases} a_1 x + b_1 y = c_1 \\ a_2 x + b_2 y = c_2 \end{cases}`,
        meaning: String.raw`A **system of two linear equations**: $a_1, b_1, c_1$ and $a_2, b_2, c_2$ are known constants, and the **left brace** means both conditions hold **together**.`,
      },
      {
        symbol: String.raw`\Delta = a_1 b_2 - a_2 b_1`,
        meaning: String.raw`The **main determinant** of the system, simply a cross-multiplied number built from the coefficients. As the proof shows, it is the exact coefficient that appears in front of $x$ and $y$ once the other variable is eliminated.`,
      },
      {
        symbol: String.raw`\Delta_x = c_1 b_2 - c_2 b_1, \quad \Delta_y = a_1 c_2 - a_2 c_1`,
        meaning: String.raw`The **auxiliary determinants** $\Delta_x$ and $\Delta_y$, formed by replacing the column of coefficients for $x$ (or $y$) with the constants $c_1, c_2$.`,
      },
      {
        symbol: String.raw`x = \frac{\Delta_x}{\Delta}, \quad y = \frac{\Delta_y}{\Delta}`,
        meaning: String.raw`**Cramer’s formulas**, giving the unique solution $(x, y)$ whenever the main determinant is nonzero ($\Delta \neq 0$).`,
      },
    ],
    axiomsAndDefinitions: String.raw`Solving a system means finding **every pair $(x, y)$** that satisfies both equations at once. The central idea is always to **eliminate one unknown temporarily** so that a single-variable equation remains:`,
    axiomsList: [
      String.raw`**Substitution method**: express one unknown in terms of the other from one equation (e.g., $y = c_1 - a_1 x$) and plug it into the second equation to obtain one equation in one unknown.`,
      String.raw`**Elimination (addition) method**: multiply the equations by suitable nonzero factors so the coefficients of $x$ (or $y$) match, then add or subtract the equations to cancel that unknown.`,
      String.raw`**Three geometric outcomes**: since each equation draws a straight line (see the [[mathematics/geometry/analytic/coordinate-plane|coordinate plane]]), two lines in the plane either **meet at one point** (**$1$** solution), run **parallel** (**$0$** solutions), or **coincide completely** (**infinitely many** solutions).`,
    ],
    theorem: String.raw`For the system $\begin{cases} a_1 x + b_1 y = c_1 \\ a_2 x + b_2 y = c_2 \end{cases}$, if the determinant $\Delta = a_1 b_2 - a_2 b_1$ is nonzero ($\Delta \neq 0$), then the system has **exactly one solution**, given by $x = \frac{c_1 b_2 - c_2 b_1}{a_1 b_2 - a_2 b_1}$ and $y = \frac{a_1 c_2 - a_2 c_1}{a_1 b_2 - a_2 b_1}$.`,
    proof: [
      {
        step: String.raw`First eliminate $y$ to solve for $x$: multiply the first equation by $b_2$ and the second by $b_1$.`,
        formula: String.raw`a_1 b_2 x + b_1 b_2 y = c_1 b_2, \qquad a_2 b_1 x + b_1 b_2 y = c_2 b_1`,
        reason: String.raw`Now both equations share the exact same coefficient $b_1 b_2$ in front of $y$.`,
      },
      {
        step: String.raw`Subtract the second equation from the first, left side from left side and right from right.`,
        formula: String.raw`(a_1 b_2 - a_2 b_1) x = c_1 b_2 - c_2 b_1`,
        reason: String.raw`Since $b_1 b_2 y - b_1 b_2 y = 0$, $y$ vanishes and leaves an equation in $x$ alone whose coefficient is precisely $\Delta = a_1 b_2 - a_2 b_1$.`,
      },
      {
        step: String.raw`Similarly eliminate $x$ to solve for $y$: multiply the first equation by $a_2$, the second by $a_1$, and subtract the first from the second.`,
        formula: String.raw`a_1 a_2 x + a_2 b_1 y = a_2 c_1, \quad a_1 a_2 x + a_1 b_2 y = a_1 c_2 \implies (a_1 b_2 - a_2 b_1) y = a_1 c_2 - a_2 c_1`,
        reason: String.raw`The $a_1 a_2 x$ terms cancel, leaving the exact same number $\Delta = a_1 b_2 - a_2 b_1$ in front of $y$.`,
      },
      {
        step: String.raw`Because $\Delta = a_1 b_2 - a_2 b_1 \neq 0$, divide both equations by $\Delta$ to isolate $x$ and $y$.`,
        formula: String.raw`x = \frac{\Delta_x}{\Delta} = \frac{c_1 b_2 - c_2 b_1}{a_1 b_2 - a_2 b_1}, \qquad y = \frac{\Delta_y}{\Delta} = \frac{a_1 c_2 - a_2 c_1}{a_1 b_2 - a_2 b_1}`,
        reason: String.raw`Direct substitution confirms that this pair satisfies both original equations and is the unique solution.`,
      },
    ],
    keyProperties: [
      {
        title: 'Unique solution (intersecting lines)',
        formula: String.raw`\Delta = a_1 b_2 - a_2 b_1 \neq 0`,
        text: String.raw`The two lines have distinct slopes and cross at **exactly one** point $(x_0, y_0)$.`,
      },
      {
        title: 'No solution (parallel lines)',
        formula: String.raw`\Delta = 0, \quad \Delta_x \neq 0 \text{ or } \Delta_y \neq 0`,
        text: String.raw`With $\Delta = 0$, elimination leads to **$0 \cdot x = \text{nonzero}$**, which is impossible: the lines are **parallel** and never intersect.`,
      },
      {
        title: 'Infinitely many solutions (coinciding lines)',
        formula: String.raw`\Delta = 0, \quad \Delta_x = 0, \quad \Delta_y = 0`,
        text: String.raw`One equation is a scaled copy of the other: both describe the **same line**, so every point on it solves the system.`,
      },
      {
        title: 'Bridge to matrices',
        formula: String.raw`\begin{cases} a_1 x + b_1 y = c_1 \\ a_2 x + b_2 y = c_2 \end{cases} \longrightarrow \left(\begin{array}{cc|c} a_1 & b_1 & c_1 \\ a_2 & b_2 & c_2 \end{array}\right)`,
        text: String.raw`When systems grow to **$3$**, **$10$**, or **$1000$** unknowns, arranging coefficients into a table leads straight to [[mathematics/algebra/linear/matrices/rank|matrices and linear algebra]].`,
      },
    ],
    examples: [
      String.raw`Solve $\begin{cases} x + y = 7 \\ x - y = 1 \end{cases}$ by addition. Adding both equations gives **$2x = 8$**, so **$x = 4$**. Substituting into $4 + y = 7$ gives **$y = 3$**. The unique intersection is **$(4, 3)$**.`,
      String.raw`Solve $\begin{cases} 2x + y = 5 \\ x - y = 1 \end{cases}$ via Cramer’s rule: **$\Delta = 2(-1) - 1(1) = -3$**, **$\Delta_x = 5(-1) - 1(1) = -6$**, **$\Delta_y = 2(1) - 1(5) = -3$**. Dividing gives **$x = \frac{-6}{-3} = 2$** and **$y = \frac{-3}{-3} = 1$**.`,
    ],
    exercises: [
      {
        question: String.raw`Solve $\begin{cases} 3x + y = 11 \\ x + y = 5 \end{cases}$ by subtracting the equations and verify your result.`,
        solution: String.raw`Subtract the second equation from the first: **$2x = 6$**, so **$x = 3$**. From $3 + y = 5$ we obtain **$y = 2$**. Check: $3 \cdot 3 + 2 = 11$ and $3 + 2 = 5$.`,
      },
      {
        question: String.raw`How many solutions does $\begin{cases} x + 2y = 4 \\ 2x + 4y = 10 \end{cases}$ have?`,
        solution: String.raw`Doubling the first equation gives $2x + 4y = 8$, which contradicts the second equation $2x + 4y = 10$ (here $\Delta = 0$, $\Delta_x = -4 \neq 0$). The lines are **parallel** and there is **no solution**.`,
      },
    ],
  },
  interactive: {
    type: 'linear-system-lab',
    title: {
      bg: 'Пресичане на две прави и правило на Крамер',
      en: 'Intersection of two lines and Cramer’s rule',
    },
    intro: {
      bg: String.raw`Задай коефициентите на двете линейни уравнения, за да видиш графиките на двете прави, главния определител $\Delta = a_1 b_2 - a_2 b_1$ и пресечната им точка $(x, y)$.`,
      en: String.raw`Adjust the coefficients of both linear equations to see both lines graphed live alongside determinant $\Delta = a_1 b_2 - a_2 b_1$ and their intersection $(x, y)$.`,
    },
  },
};
