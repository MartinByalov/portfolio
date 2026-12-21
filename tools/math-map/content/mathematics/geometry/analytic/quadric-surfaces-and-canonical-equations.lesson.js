// Lesson: Quadric Surfaces & Canonical Equations (BG + EN)
export default {
  meta: {
    id: 'quadric-surfaces-and-canonical-equations',
    order: 6.8,
    year: 1748,
    yearLabel: { bg: '1748 г.', en: '1748' },
    figure: { bg: 'Леонард Ойлер', en: 'Leonhard Euler' },
    timelineNote: {
      bg: 'Леонард Ойлер класифицира повърхнините от втора степен в пространството (елипсоиди, хиперболоиди и параболоиди) в приложението към „Въведение в анализа на безкрайните“.',
      en: 'Leonhard Euler classifies all second-degree surfaces in 3D space (ellipsoids, hyperboloids, and paraboloids) in the appendix to his Introductio in analysin infinitorum.',
    },
    historyImage: {
      wikiTitle: 'Leonhard_Euler',
      caption: {
        bg: 'Леонард Ойлер (1707 - 1783), пръв систематизирал каноничните уравнения на повърхнините от втора степен',
        en: 'Leonhard Euler (1707 - 1783), who first classified the canonical equations of quadric surfaces',
      },
    },
    prerequisites: [
      'mathematics/geometry/analytic/conic-sections',
      'mathematics/geometry/analytic/analytic-geometry-3d',
      'mathematics/algebra/linear/matrices/quadratic-forms-and-sylvester',
    ],
    next: [
      'mathematics/analysis/differential/multivariable-extrema-and-hessian',
      'mathematics/analysis/integral/triple-integrals-cylindrical-and-spherical-coordinates',
    ],
  },
  bg: {
    title: 'Повърхнини от втора степен: елипсоид, хиперболоид и параболоид',
    history: String.raw`В равнината уравненията от втора степен задават [[mathematics/geometry/analytic/conic-sections|коничните сечения]]: елипса, хипербола и парабола. Какви форми се раждат, когато добавим третата координата $z$ в [[mathematics/geometry/analytic/analytic-geometry-3d|тримерното пространство]]? През **$1748$ г.** **Леонард Ойлер** доказва, че всяко общо квадратно уравнение в $x, y, z$ чрез ротация (диагонализация на [[mathematics/algebra/linear/matrices/quadratic-forms-and-sylvester|квадратичната форма]]) и транслация се свежда до едно от петте основни **канонични уравнения**: елипсоид, еднолистен и двулистен хиперболоид, елиптичен параболоид и хиперболичен параболоид (седло).`,
    notation: [
      {
        symbol: String.raw`\frac{x^2}{a^2} + \frac{y^2}{b^2} + \frac{z^2}{c^2} = 1`,
        meaning: String.raw`**Елипсоид**: ограничена затворена повърхнина с полуоси $a, b, c > 0$ (при $a = b = c$ е сфера).`,
      },
      {
        symbol: String.raw`\frac{x^2}{a^2} + \frac{y^2}{b^2} - \frac{z^2}{c^2} = \pm 1`,
        meaning: String.raw`**Хиперболоид**: знакът $+1$ дава **еднолистен** хиперболоид (охладителна кула), а $-1$ дава **двулистен** (две отделни чаши).`,
      },
      {
        symbol: String.raw`z = \frac{x^2}{a^2} + \frac{y^2}{b^2}`,
        meaning: String.raw`**Елиптичен параболоид**: безкрайна чаша (сателитна антена), чиито хоризонтални сечения при $z > 0$ са елипси.`,
      },
      {
        symbol: String.raw`z = \frac{x^2}{a^2} - \frac{y^2}{b^2}`,
        meaning: String.raw`**Хиперболичен параболоид (седло)**: има параболи с противоположни вдлъбнатини по $x$ и $y$ и две семейства прави образувателни.`,
      },
    ],
    axiomsAndDefinitions: String.raw`Ключовият метод в аналитичната геометрия за разпознаване на тримерна повърхнина е **методът на сеченията** с координатни равнини $z = h$, $x = h$ и $y = h$:`,
    axiomsList: [
      String.raw`**Общо уравнение от втора степен**: $Q(x,y,z) + L(x,y,z) + d = 0$, където $Q$ е симетрична квадратична форма на три променливи.`,
      String.raw`**Свеждане до каноничен вид**: ортогонална смяна на базиса премахва смесените произведения $xy, xz, yz$, а отделянето на точни квадрати премахва линейните членове.`,
      String.raw`**Праволинейни образувателни**: еднолистният хиперболоид и хиперболичният параболоид са **двойно линейчати** повърхнини: през всяка тяхна точка минават две прави, лежащи изцяло върху повърхнината.`,
      String.raw`**Конуси и цилиндри**: ако константният член е $0$, $\frac{x^2}{a^2} + \frac{y^2}{b^2} - \frac{z^2}{c^2} = 0$ е **конус**, а липсата на една променлива (напр. $z$) задава **цилиндър**.`,
    ],
    theorem: String.raw`**Теорема за класификация и линейчатост**: Всяка неизродена централна повърхнина от втора степен се определя еднозначно от знаците на каноничните си коефициенти, а **еднолистният хиперболоид** $\frac{x^2}{a^2} + \frac{y^2}{b^2} - \frac{z^2}{c^2} = 1$ се покрива изцяло от две семейства прави линии.`,
    proof: [
      {
        step: String.raw`Пренасяме члена с $y^2$ вдясно в каноничното уравнение на еднолистния хиперболоид.`,
        formula: String.raw`\frac{x^2}{a^2} - \frac{z^2}{c^2} = 1 - \frac{y^2}{b^2}`,
        reason: String.raw`И двете страни придобиват вида на разлика на квадрати $U^2 - V^2$.`,
      },
      {
        step: String.raw`Разлагаме и лявата, и дясната страна на множители.`,
        formula: String.raw`\left(\frac{x}{a} - \frac{z}{c}\right)\left(\frac{x}{a} + \frac{z}{c}\right) = \left(1 - \frac{y}{b}\right)\left(1 + \frac{y}{b}\right)`,
        reason: String.raw`Това равенство позволява да разделим квадратното уравнение на две линейни зависимости с общ параметър.`,
      },
      {
        step: String.raw`Въвеждаме произволен параметър $\lambda \in \mathbb{R}$ (и аналогично $\mu$) за първото семейство линейни уравнения.`,
        formula: String.raw`\begin{cases} \frac{x}{a} - \frac{z}{c} = \lambda\left(1 - \frac{y}{b}\right) \\ \lambda\left(\frac{x}{a} + \frac{z}{c}\right) = 1 + \frac{y}{b} \end{cases}`,
        reason: String.raw`Всяко от двете уравнения задава равнина в $\mathbb{R}^3$, а пресечницата на две непаралелни равнини е права линия.`,
      },
      {
        step: String.raw`Умножаваме двете уравнения и съкращаваме $\lambda \neq 0$, за да проверим принадлежността на цялата права към повърхнината.`,
        formula: String.raw`\lambda\left(\frac{x^2}{a^2} - \frac{z^2}{c^2}\right) = \lambda\left(1 - \frac{y^2}{b^2}\right) \implies \text{цялата права лежи на хиперболоида}`,
        reason: String.raw`Разменяйки множителите $(1 - y/b)$ и $(1 + y/b)$, получаваме и второто семейство прави, което обяснява решетъчните конструкции на Шуховите кули.`,
      },
    ],
    keyProperties: [
      {
        title: 'Хоризонтални сечения $z = h$ на елипсоид',
        formula: String.raw`\frac{x^2}{a^2} + \frac{y^2}{b^2} = 1 - \frac{h^2}{c^2}\quad (|h| \le c)`,
        text: String.raw`Сечението е елипса, която се свива до точка при $h = \pm c$ и е празно множество при $|h| > c$.`,
      },
      {
        title: 'Гърловина на еднолистния хиперболоид',
        formula: String.raw`z = 0 \implies \frac{x^2}{a^2} + \frac{y^2}{b^2} = 1`,
        text: String.raw`За всяко реално $h$ сечението $z = h$ е непразна елипса с полуоси $a\sqrt{1 + h^2/c^2}$ и $b\sqrt{1 + h^2/c^2}$, най-тясна при $z = 0$.`,
      },
      {
        title: 'Забранена ивица при двулистния хиперболоид',
        formula: String.raw`\frac{x^2}{a^2} + \frac{y^2}{b^2} = \frac{h^2}{c^2} - 1 \implies |h| \ge c`,
        text: String.raw`За $|h| < c$ дясната страна е отрицателна и няма реални точки: повърхнината се разделя на две несвързани части.`,
      },
      {
        title: 'Сечения на хиперболичния параболоид (седло)',
        formula: String.raw`z = h \neq 0 \implies \text{хипербола},\quad z = 0 \implies y = \pm \frac{b}{a}x`,
        text: String.raw`При $h > 0$ и $h < 0$ клоновете на хиперболата обръщат посоката си, а в равнината $z = 0$ се пресичат двете прави през седловата точка.`,
      },
    ],
    examples: [
      String.raw`**Определяне на вида по сечения**: За повърхнината $4x^2 + y^2 - z^2 = 4$ делим на $4$ и получаваме $\frac{x^2}{1^2} + \frac{y^2}{2^2} - \frac{z^2}{2^2} = 1$. Два знака са $+$, един е $-$, а вдясно е $+1$, следователно това е **еднолистен хиперболоид** с гърловина $x^2 + \frac{y^2}{4} = 1$ при $z = 0$.`,
      String.raw`**Седлова повърхнина**: За $z = x^2 - 4y^2$ при $y = 0$ получаваме парабола нагоре $z = x^2$, а при $x = 0$ получаваме парабола надолу $z = -4y^2$. В равнината $z = 0$ имаме две прави **$x = \pm 2y$**, лежащи изцяло на повърхнината.`,
    ],
    exercises: [
      {
        question: String.raw`Определи вида на повърхнината $x^2 - 4y^2 - 4z^2 = 4$ и опиши сеченията с равнините $x = h$.`,
        solution: String.raw`Делим на $4$: $\frac{x^2}{4} - y^2 - z^2 = 1$, тоест $y^2 + z^2 = \frac{x^2}{4} - 1$. Имаме един знак $+$ и два знака $-$, следователно повърхнината е **двулистен хиперболоид** по оста $Ox$. Сеченията $x = h$ са празни при $|h| < 2$, точки при $h = \pm 2$ и **окръжности** с радиус $\sqrt{h^2/4 - 1}$ при $|h| > 2$.`,
      },
      {
        question: String.raw`Намери двете прави образувателни на хиперболичния параболоид $z = x^2 - y^2$, които минават през точката $P(2, 1, 3)$.`,
        solution: String.raw`Разлагаме $z = (x - y)(x + y)$. Първото семейство е $x - y = \lambda,\ z = \lambda(x + y)$: заместваме $P(2,1,3)$ и получаваме $\lambda = 2 - 1 = 1$, откъдето правата е **$x - y = 1,\ z = x + y$**. Второто семейство е $x + y = \mu,\ z = \mu(x - y)$: получаваме $\mu = 3$, тоест правата е **$x + y = 3,\ z = 3(x - y)$**.`,
      },
    ],
  },
  en: {
    title: 'Quadric Surfaces: Ellipsoids, Hyperboloids & Paraboloids',
    history: String.raw`In the plane, degree-two equations produce the [[mathematics/geometry/analytic/conic-sections|conic sections]]: ellipses, hyperbolas, and parabolas. What shapes emerge when we add a third coordinate $z$ in [[mathematics/geometry/analytic/analytic-geometry-3d|3D space]]? In **$1748$**, **Leonhard Euler** proved that every quadratic equation in $x, y, z$ can be rotated (diagonalizing its [[mathematics/algebra/linear/matrices/quadratic-forms-and-sylvester|quadratic form]]) and translated into one of five core **canonical equations**: the ellipsoid, one-sheet and two-sheet hyperboloids, elliptic paraboloid, and hyperbolic paraboloid (saddle).`,
    notation: [
      {
        symbol: String.raw`\frac{x^2}{a^2} + \frac{y^2}{b^2} + \frac{z^2}{c^2} = 1`,
        meaning: String.raw`**Ellipsoid**: bounded closed surface with semi-axes $a, b, c > 0$ (a sphere when $a = b = c$).`,
      },
      {
        symbol: String.raw`\frac{x^2}{a^2} + \frac{y^2}{b^2} - \frac{z^2}{c^2} = \pm 1`,
        meaning: String.raw`**Hyperboloid**: $+1$ yields a **one-sheet** hyperboloid (cooling tower), while $-1$ yields a **two-sheet** hyperboloid (two separate bowls).`,
      },
      {
        symbol: String.raw`z = \frac{x^2}{a^2} + \frac{y^2}{b^2}`,
        meaning: String.raw`**Elliptic paraboloid**: infinite dish (satellite antenna) whose horizontal slices $z > 0$ are ellipses.`,
      },
      {
        symbol: String.raw`z = \frac{x^2}{a^2} - \frac{y^2}{b^2}`,
        meaning: String.raw`**Hyperbolic paraboloid (saddle)**: bends upward in $x$, downward in $y$, and contains two families of straight lines.`,
      },
    ],
    axiomsAndDefinitions: String.raw`The standard tool for identifying any 3D quadric surface is the **method of cross-sections (traces)** by planes $z = h$, $x = h$, and $y = h$:`,
    axiomsList: [
      String.raw`**General degree-two equation**: $Q(x,y,z) + L(x,y,z) + d = 0$, where $Q$ is a symmetric quadratic form in three variables.`,
      String.raw`**Reduction to canonical form**: an orthogonal basis change removes cross terms $xy, xz, yz$, and completing the square removes linear shifts.`,
      String.raw`**Doubly ruled surfaces**: the one-sheet hyperboloid and hyperbolic paraboloid contain two distinct straight lines through every single point on the surface.`,
      String.raw`**Cones and cylinders**: setting the constant to $0$ gives a **cone** $\frac{x^2}{a^2} + \frac{y^2}{b^2} - \frac{z^2}{c^2} = 0$, while omitting one variable produces a **cylinder**.`,
    ],
    theorem: String.raw`**Classification & Ruled Surface Theorem**: Every nondegenerate central quadric is uniquely determined by the signs of its canonical coefficients, and the **one-sheet hyperboloid** $\frac{x^2}{a^2} + \frac{y^2}{b^2} - \frac{z^2}{c^2} = 1$ is completely swept out by two families of straight lines.`,
    proof: [
      {
        step: String.raw`Move the $y^2$ term to the right-hand side of the canonical one-sheet hyperboloid equation.`,
        formula: String.raw`\frac{x^2}{a^2} - \frac{z^2}{c^2} = 1 - \frac{y^2}{b^2}`,
        reason: String.raw`Both sides now take the difference-of-squares form $U^2 - V^2$.`,
      },
      {
        step: String.raw`Factor both sides into linear expressions.`,
        formula: String.raw`\left(\frac{x}{a} - \frac{z}{c}\right)\left(\frac{x}{a} + \frac{z}{c}\right) = \left(1 - \frac{y}{b}\right)\left(1 + \frac{y}{b}\right)`,
        reason: String.raw`Factorization lets us split the quadratic surface into coupled pairs of linear planes.`,
      },
      {
        step: String.raw`Introduce a real parameter $\lambda$ (and similarly $\mu$) linking the factors linearly.`,
        formula: String.raw`\begin{cases} \frac{x}{a} - \frac{z}{c} = \lambda\left(1 - \frac{y}{b}\right) \\ \lambda\left(\frac{x}{a} + \frac{z}{c}\right) = 1 + \frac{y}{b} \end{cases}`,
        reason: String.raw`Each equation defines a plane in $\mathbb{R}^3$, and two non-parallel planes intersect in a straight line.`,
      },
      {
        step: String.raw`Multiply the two equations and cancel $\lambda \neq 0$ to confirm the entire line lies on the surface.`,
        formula: String.raw`\lambda\left(\frac{x^2}{a^2} - \frac{z^2}{c^2}\right) = \lambda\left(1 - \frac{y^2}{b^2}\right) \implies \text{entire line lies on the hyperboloid}`,
        reason: String.raw`Swapping $(1 - y/b)$ with $(1 + y/b)$ yields the second ruling family, which enables rigid straight-beam lattice towers.`,
      },
    ],
    keyProperties: [
      {
        title: 'Horizontal Slices $z = h$ of an Ellipsoid',
        formula: String.raw`\frac{x^2}{a^2} + \frac{y^2}{b^2} = 1 - \frac{h^2}{c^2}\quad (|h| \le c)`,
        text: String.raw`Slices are ellipses that shrink to single points at $h = \pm c$ and vanish for $|h| > c$.`,
      },
      {
        title: 'Throat Ellipse of a One-Sheet Hyperboloid',
        formula: String.raw`z = 0 \implies \frac{x^2}{a^2} + \frac{y^2}{b^2} = 1`,
        text: String.raw`Every horizontal plane $z = h$ intersects in a nonempty ellipse with semi-axes $a\sqrt{1 + h^2/c^2}$ and $b\sqrt{1 + h^2/c^2}$, narrowest at $z = 0$.`,
      },
      {
        title: 'Forbidden Gap of a Two-Sheet Hyperboloid',
        formula: String.raw`\frac{x^2}{a^2} + \frac{y^2}{b^2} = \frac{h^2}{c^2} - 1 \implies |h| \ge c`,
        text: String.raw`For $|h| < c$ the right-hand side is negative, leaving no real points and splitting the surface into two disconnected sheets.`,
      },
      {
        title: 'Saddle Traces of a Hyperbolic Paraboloid',
        formula: String.raw`z = h \neq 0 \implies \text{hyperbola},\quad z = 0 \implies y = \pm \frac{b}{a}x`,
        text: String.raw`Positive and negative $h$ flip the hyperbola orientation, while $z = 0$ reveals the two straight lines crossing at the saddle point.`,
      },
    ],
    examples: [
      String.raw`**Identifying by traces**: Divide $4x^2 + y^2 - z^2 = 4$ by $4$ to obtain $\frac{x^2}{1^2} + \frac{y^2}{2^2} - \frac{z^2}{2^2} = 1$. Two plus signs, one minus sign, and $+1$ on the right identify a **one-sheet hyperboloid** with throat ellipse $x^2 + \frac{y^2}{4} = 1$ at $z = 0$.`,
      String.raw`**Saddle surface**: For $z = x^2 - 4y^2$, setting $y = 0$ gives an upward parabola $z = x^2$, while $x = 0$ gives a downward parabola $z = -4y^2$. At $z = 0$ the trace splits into two straight lines **$x = \pm 2y$** on the surface.`,
    ],
    exercises: [
      {
        question: String.raw`Identify the surface $x^2 - 4y^2 - 4z^2 = 4$ and describe its cross-sections by planes $x = h$.`,
        solution: String.raw`Dividing by $4$ gives $\frac{x^2}{4} - y^2 - z^2 = 1$, or $y^2 + z^2 = \frac{x^2}{4} - 1$. One plus and two minus signs yield a **two-sheet hyperboloid** along the $x$-axis. Slices $x = h$ are empty for $|h| < 2$, single points at $h = \pm 2$, and **circles** of radius $\sqrt{h^2/4 - 1}$ for $|h| > 2$.`,
      },
      {
        question: String.raw`Find the two straight ruling lines of the hyperbolic paraboloid $z = x^2 - y^2$ passing through $P(2, 1, 3)$.`,
        solution: String.raw`Factor $z = (x - y)(x + y)$. First family: $x - y = \lambda,\ z = \lambda(x + y)$ gives $\lambda = 2 - 1 = 1$, so **$x - y = 1,\ z = x + y$**. Second family: $x + y = \mu,\ z = \mu(x - y)$ gives $\mu = 3$, so **$x + y = 3,\ z = 3(x - y)$**.`,
      },
    ],
  },
  interactive: {
    type: 'quadric-surfaces-lab',
    title: {
      bg: 'Интерактивна лаборатория: повърхнини от втора степен и сечения z = h',
      en: 'Interactive Lab: Quadric Surfaces & Horizontal Traces z = h',
    },
    intro: {
      bg: 'Изберете канонична повърхнина и плъзгайте равнината z = h, за да виждате едновременно 3D профила и точното хоризонтално сечение в равнината Oxy.',
      en: 'Select a canonical quadric surface and slide the horizontal plane z = h to compare its 3D profile with the exact cross-section conic in the xy-plane.',
    },
  },
};
