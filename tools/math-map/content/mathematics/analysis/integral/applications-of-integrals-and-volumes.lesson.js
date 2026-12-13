// Lesson: Applications of Integrals: Areas and Volumes of Revolution (BG + EN, clear human language)
export default {
  meta: {
    id: 'applications-of-integrals-and-volumes',
    order: 3,
    year: 1635,
    yearLabel: { bg: '1635 г.', en: '1635' },
    figure: { bg: 'Бонавентура Кавалиери', en: 'Bonaventura Cavalieri' },
    timelineNote: {
      bg: 'Кавалиери формулира метода на неделимите (1635), полагайки геометричната основа за изчисляване на обеми чрез интегриране на напречни сечения.',
      en: 'Cavalieri introduces the method of indivisibles (1635), laying the geometric foundation for computing volumes by integrating cross-sections.',
    },
    historyImage: {
      wikiTitle: 'Bonaventura_Cavalieri',
      caption: {
        bg: 'Бонавентура Кавалиери (1598 - 1647), италиански математик, създал принципа за обеми чрез напречни сечения',
        en: 'Bonaventura Cavalieri (1598 - 1647), Italian mathematician who pioneered volumes via cross-sectional slices',
      },
    },
    prerequisites: [
      'mathematics/geometry/euclidean/solid-geometry-and-volumes',
      'mathematics/analysis/integral/indefinite-integrals-and-techniques',
    ],
    next: [],
  },
  bg: {
    title: 'Приложения на интегралите: лица и обеми на ротационни тела',
    history: String.raw`Ако подредим купчина еднакви монети в права колонка и след това наклоним купчината леко настрани, общият **обем** на метала не се променя, тъй като всяка монета запазва същата площ и дебелина. През **$1635$ г.** италианският математик Бонавентура Кавалиери превръща това наблюдение в общ геометричен принцип: за да намерим обема на едно тримерно тяло от урока за [[mathematics/geometry/euclidean/solid-geometry-and-volumes|стереометрия и обеми]], го разделяме на безкрайно тънки напречни сечения и събираме обемите им чрез [[mathematics/analysis/integral/definite-integrals|определен интеграл]]. Когато завъртим плоска крива около оста $Ox$, всяко сечение е кръг с [[mathematics/geometry/euclidean/area-and-circle|лице]] $\pi r^2$, което дава точните формули за обемите на конус, параболоид и сфера.`,
    notation: [
      {
        symbol: String.raw`S`,
        meaning: String.raw`**Лице** на равнинна област, затворена между горна крива $f(x)$ и долна крива $g(x)$ в интервала от $a$ до $b$.`,
      },
      {
        symbol: String.raw`V`,
        meaning: String.raw`**Обем** на тримерно тяло, получен чрез интегриране на площите на напречните му сечения.`,
      },
      {
        symbol: String.raw`A(x)`,
        meaning: String.raw`**Площ на напречното сечение**, получено чрез разрез в точката $x$ перпендикулярно на оста $Ox$.`,
      },
      {
        symbol: String.raw`\pi [f(x)]^2`,
        meaning: String.raw`**Лице на кръглия диск**, получен при завъртане на отсечка с дължина $f(x)$ около оста $Ox$ (формулата $\pi r^2$ с радиус $r = f(x)$).`,
      },
      {
        symbol: String.raw`R(x)`,
        meaning: String.raw`**Външен радиус** при кухо ротационно тяло с отвор по оста на въртене.`,
      },
      {
        symbol: String.raw`r(x)`,
        meaning: String.raw`**Вътрешен радиус** (радиус на вътрешния отвор) при кухо ротационно тяло, чието сечение има форма на пръстен.`,
      },
      {
        symbol: String.raw`\bar{f}`,
        meaning: String.raw`Чете се „еф черта“: **средната стойност** на функцията $f(x)$ в интервала $[a, b]$.`,
      },
    ],
    axiomsAndDefinitions: String.raw`Чрез [[mathematics/analysis/integral/indefinite-integrals-and-techniques|интегриране]] на тънки вертикални ленти, кръгли дискове и пръстени получаваме точни формули за лица и обеми:`,
    axiomsList: [
      String.raw`**Лице между две криви**: когато в интервала $[a, b]$ кривата $f(x)$ лежи над $g(x)$, всяка вертикална лента има височина $f(x) - g(x)$ и лицето е $S = \int_a^b (f(x) - g(x))\,dx$ (в общия случай пишем $|f(x) - g(x)|$).`,
      String.raw`**Обем чрез сечения** (**принцип на Кавалиери**): ако напречното сечение на позиция $x$ има площ $A(x)$ и безкрайно малка дебелина $dx$, неговият елементарен обем е $A(x)\,dx$, а общият обем е $V = \int_a^b A(x)\,dx$.`,
      String.raw`**Метод на дисковете** (**плътно ротационно тяло**): при въртене на $y = f(x)$ около оста $Ox$ всяко сечение е диск с радиус $f(x)$ и площ $\pi [f(x)]^2$, затова $V = \pi \int_a^b [f(x)]^2\,dx$.`,
      String.raw`**Метод на пръстените** (**кухо ротационно тяло**): от площта на външния кръг $\pi R(x)^2$ изваждаме площта на вътрешния кръг $\pi r(x)^2$, откъдето $V = \pi \int_a^b \left(R(x)^2 - r(x)^2\right)dx$.`,
    ],
    theorem: String.raw`**Обем на прав кръгов конус**: при завъртане на правата отсечка $y = \frac{R}{h}x$ (за $0 \le x \le h$) около оста $Ox$ се образува прав кръгов конус с радиус на основата $R$ и височина $h$, чийто обем е $V = \frac{1}{3}\pi R^2 h$.`,
    proof: [
      {
        step: String.raw`Поставяме върха на конуса в началото $(0, 0)$, а оста му по хоризонталната ос $Ox$ до $x = h$. На разстояние $x$ от върха радиусът на кръговото сечение расте линейно и е $f(x) = \frac{R}{h}x$.`,
        formula: String.raw`A(x) = \pi [f(x)]^2 = \pi \left(\frac{R}{h}x\right)^2 = \pi \frac{R^2}{h^2} x^2`,
        reason: String.raw`При $x = 0$ радиусът е $0$ (върхът на конуса), а при $x = h$ достига $R$ (основата), като лицето на кръга е $\pi r^2$.`,
      },
      {
        step: String.raw`Всяко тънко сечение с дебелина $dx$ има обем $A(x)\,dx$. Интегрираме от $x = 0$ до $x = h$, за да получим пълния обем на конуса.`,
        formula: String.raw`V = \int_{0}^{h} \pi \frac{R^2}{h^2} x^2\,dx`,
        reason: String.raw`Определеният интеграл сумира обемите на безкрайно много тънки дискове по височината $h$.`,
      },
      {
        step: String.raw`Изнасяме постоянните множители $\pi$, $R^2$ и $\frac{1}{h^2}$ пред знака на интеграла и пресмятаме $\int_0^h x^2\,dx$.`,
        formula: String.raw`V = \pi \frac{R^2}{h^2} \int_{0}^{h} x^2\,dx = \pi \frac{R^2}{h^2} \left[\frac{x^3}{3}\right]_{0}^{h} = \pi \frac{R^2}{h^2} \cdot \frac{h^3}{3}`,
        reason: String.raw`Първообразната на $x^2$ е $\frac{x^3}{3}$, при $x = h$ получаваме $\frac{h^3}{3}$, а при $x = 0$ стойността е нула.`,
      },
      {
        step: String.raw`Съкращаваме $h^2$ в знаменателя с $h^3$ в числителя.`,
        formula: String.raw`V = \frac{1}{3}\pi R^2 h`,
        reason: String.raw`Това извежда директно множителя $\frac{1}{3}$ във формулата за обем на конус.`,
      },
    ],
    keyProperties: [
      {
        title: 'Обем на сфера чрез интеграл',
        formula: String.raw`V = \pi \int_{-R}^{R} (R^2 - x^2)\,dx = \frac{4}{3}\pi R^3`,
        text: String.raw`Завъртаме полуокръжността $y = \sqrt{R^2 - x^2}$ около $Ox$. Повдигането на квадрат премахва [[mathematics/arithmetic/real/powers-and-roots|корена]] и дава точния обем $\frac{4}{3}\pi R^3$.`,
      },
      {
        title: 'Лице между две пресичащи се криви',
        formula: String.raw`\int_{0}^{1} (x - x^2)\,dx = \left[\frac{x^2}{2} - \frac{x^3}{3}\right]_0^1 = \frac{1}{6}`,
        text: String.raw`Първата стъпка е да решим $f(x) = g(x)$, за да намерим **пресечните точки**, които определят границите на интегриране.`,
      },
      {
        title: 'Параболоид (y = √x)',
        formula: String.raw`V = \pi \int_{0}^{h} (\sqrt{x})^2\,dx = \pi \int_{0}^{h} x\,dx = \frac{1}{2}\pi h^2`,
        text: String.raw`Обемът на **параболоида** е точно **половината** от обема на описания около него цилиндър със същата основа и височина.`,
      },
      {
        title: 'Средна стойност на функция',
        formula: String.raw`\bar{f} = \frac{1}{b - a} \int_{a}^{b} f(x)\,dx`,
        text: String.raw`Разделяме интеграла на дължината $(b - a)$ на интервала, например средната температура за **$24$ часа** е интегралът от температурата, разделен на **$24$**.`,
      },
    ],
    examples: [
      String.raw`Намираме лицето между правата $y = x$ и параболата $y = x^2$. Пресечните точки са решенията на $x = x^2 \implies x(x - 1) = 0$, тоест $x = 0$ и $x = 1$. В интервала $[0, 1]$ имаме $x \ge x^2$, затова $S = \int_0^1 (x - x^2)\,dx = \frac{1}{2} - \frac{1}{3} =$ **$\frac{1}{6}$**.`,
      String.raw`Завъртаме кривата $y = x^2$ от $0$ до $2$ около оста $Ox$. Радиусът на всяко кръгово сечение е $x^2$, следователно площта му е $\pi (x^2)^2 = \pi x^4$. Обемът е $V = \pi \int_0^2 x^4\,dx = \pi \left[\frac{x^5}{5}\right]_0^2 =$ **$\frac{32\pi}{5}$**.`,
    ],
    exercises: [
      {
        question: String.raw`Намери лицето на областта, затворена между параболата $y = 4 - x^2$ и хоризонталната ос $y = 0$.`,
        solution: String.raw`Параболата пресича оста при $4 - x^2 = 0 \implies x =$ **$-2$** и $x =$ **$2$**. Интегрираме от $-2$ до $2$: $S = \int_{-2}^{2} (4 - x^2)\,dx = \left[4x - \frac{x^3}{3}\right]_{-2}^{2} = \left(8 - \frac{8}{3}\right) - \left(-8 + \frac{8}{3}\right) = \frac{16}{3} + \frac{16}{3} =$ **$\frac{32}{3}$**.`,
      },
      {
        question: String.raw`Намери обема на тялото, получено при завъртане на $y = \sqrt{x}$ за $0 \le x \le 4$ около оста $Ox$.`,
        solution: String.raw`Всяко напречно сечение е диск с радиус $\sqrt{x}$ и площ $\pi (\sqrt{x})^2 = \pi x$. Интегрираме от $0$ до $4$: $V = \pi \int_0^4 x\,dx = \pi \left[\frac{x^2}{2}\right]_0^4 = \pi \cdot \frac{16}{2} =$ **$8\pi$**.`,
      },
    ],
  },
  en: {
    title: 'Applications of Integrals: Areas and Volumes of Revolution',
    history: String.raw`If a straight stack of identical coins is tilted slightly sideways, the total **volume** of metal remains unchanged because every coin keeps the exact same face area and thickness. In **$1635$**, the Italian mathematician Bonaventura Cavalieri formulated this insight as a general principle: to find the volume of a solid from [[mathematics/geometry/euclidean/solid-geometry-and-volumes|solid geometry]], slice it into infinitesimally thin cross-sections and sum their volumes with a [[mathematics/analysis/integral/definite-integrals|definite integral]]. Spinning a plane curve around the $x$-axis produces circular cross-sections of [[mathematics/geometry/euclidean/area-and-circle|area]] $\pi r^2$, yielding exact volume formulas for cones, paraboloids, and spheres.`,
    notation: [
      {
        symbol: String.raw`S`,
        meaning: String.raw`**Area** of a plane region bounded between an upper curve $f(x)$ and a lower curve $g(x)$ from $a$ to $b$.`,
      },
      {
        symbol: String.raw`V`,
        meaning: String.raw`**Volume** of a 3D solid obtained by integrating the areas of its cross-sectional slices.`,
      },
      {
        symbol: String.raw`A(x)`,
        meaning: String.raw`**Cross-sectional area** of the slice cut at position $x$, perpendicular to the $x$-axis.`,
      },
      {
        symbol: String.raw`\pi [f(x)]^2`,
        meaning: String.raw`**Area of a circular disk** formed by rotating height $f(x)$ around the $x$-axis (circle area $\pi r^2$ with radius $r = f(x)$).`,
      },
      {
        symbol: String.raw`R(x)`,
        meaning: String.raw`**Outer radius** of a hollow solid of revolution measured from the axis of rotation.`,
      },
      {
        symbol: String.raw`r(x)`,
        meaning: String.raw`**Inner radius** (radius of the central opening) of a hollow solid whose cross-section is a ring.`,
      },
      {
        symbol: String.raw`\bar{f}`,
        meaning: String.raw`Read as "f bar": the **average value** of the function $f(x)$ on $[a, b]$.`,
      },
    ],
    axiomsAndDefinitions: String.raw`Using [[mathematics/analysis/integral/indefinite-integrals-and-techniques|integration]] over thin strips, disks, and washers gives exact formulas for areas and volumes:`,
    axiomsList: [
      String.raw`**Area between two curves**: when $f(x) \ge g(x)$ on $[a, b]$, each vertical strip has height $f(x) - g(x)$, so $S = \int_a^b (f(x) - g(x))\,dx$ (or $\int_a^b |f(x) - g(x)|\,dx$ in general).`,
      String.raw`**Volume by cross-sections** (**Cavalieri's principle**): a slice of cross-sectional area $A(x)$ and thickness $dx$ has volume $A(x)\,dx$, so the total volume is $V = \int_a^b A(x)\,dx$.`,
      String.raw`**Disk method** (**solid of revolution**): rotating $y = f(x)$ around the $x$-axis produces circular disks of radius $f(x)$ and area $\pi [f(x)]^2$, giving $V = \pi \int_a^b [f(x)]^2\,dx$.`,
      String.raw`**Washer method** (**hollow solid of revolution**): subtracting the inner disk area $\pi r(x)^2$ from the outer disk area $\pi R(x)^2$ gives $V = \pi \int_a^b \left(R(x)^2 - r(x)^2\right)dx$.`,
    ],
    theorem: String.raw`**Volume of a Right Circular Cone**: rotating the line segment $y = \frac{R}{h}x$ ($0 \le x \le h$) around the $x$-axis generates a right circular cone of base radius $R$ and height $h$ with exact volume $V = \frac{1}{3}\pi R^2 h$.`,
    proof: [
      {
        step: String.raw`Place the apex of the cone at the origin $(0, 0)$ with its axis along the $x$-axis up to $x = h$. At distance $x$ from the apex, the radius grows linearly as $f(x) = \frac{R}{h}x$.`,
        formula: String.raw`A(x) = \pi [f(x)]^2 = \pi \left(\frac{R}{h}x\right)^2 = \pi \frac{R^2}{h^2} x^2`,
        reason: String.raw`At $x = 0$ the radius is $0$ (the apex), and at $x = h$ it reaches $R$ (the base), with circular cross-section area $\pi r^2$.`,
      },
      {
        step: String.raw`Each thin slice of thickness $dx$ has volume $A(x)\,dx$. Integrate from $x = 0$ to $x = h$ to sum all slices.`,
        formula: String.raw`V = \int_{0}^{h} \pi \frac{R^2}{h^2} x^2\,dx`,
        reason: String.raw`The definite integral accumulates infinitely many thin disks along the height $h$.`,
      },
      {
        step: String.raw`Factor the constants $\pi$, $R^2$, and $\frac{1}{h^2}$ outside the integral and evaluate $\int_0^h x^2\,dx$.`,
        formula: String.raw`V = \pi \frac{R^2}{h^2} \int_{0}^{h} x^2\,dx = \pi \frac{R^2}{h^2} \left[\frac{x^3}{3}\right]_{0}^{h} = \pi \frac{R^2}{h^2} \cdot \frac{h^3}{3}`,
        reason: String.raw`An antiderivative of $x^2$ is $\frac{x^3}{3}$, evaluating at $h$ gives $\frac{h^3}{3}$ and at $0$ gives zero.`,
      },
      {
        step: String.raw`Simplify by canceling $h^2$ in the denominator against $h^3$ in the numerator.`,
        formula: String.raw`V = \frac{1}{3}\pi R^2 h`,
        reason: String.raw`This derives directly the factor $\frac{1}{3}$ in the cone volume formula.`,
      },
    ],
    keyProperties: [
      {
        title: 'Volume of a sphere via integration',
        formula: String.raw`V = \pi \int_{-R}^{R} (R^2 - x^2)\,dx = \frac{4}{3}\pi R^3`,
        text: String.raw`Rotating the semicircle $y = \sqrt{R^2 - x^2}$ around the $x$-axis squares away the [[mathematics/arithmetic/real/powers-and-roots|square root]] and yields $\frac{4}{3}\pi R^3$.`,
      },
      {
        title: 'Area between intersecting curves',
        formula: String.raw`\int_{0}^{1} (x - x^2)\,dx = \left[\frac{x^2}{2} - \frac{x^3}{3}\right]_0^1 = \frac{1}{6}`,
        text: String.raw`First solve $f(x) = g(x)$ to find the **intersection points**, which set the limits of integration.`,
      },
      {
        title: 'Paraboloid volume (y = √x)',
        formula: String.raw`V = \pi \int_{0}^{h} (\sqrt{x})^2\,dx = \pi \int_{0}^{h} x\,dx = \frac{1}{2}\pi h^2`,
        text: String.raw`The volume of a **paraboloid** is exactly **half** the volume of the enclosing cylinder with the same base and height.`,
      },
      {
        title: 'Average value of a function',
        formula: String.raw`\bar{f} = \frac{1}{b - a} \int_{a}^{b} f(x)\,dx`,
        text: String.raw`Divide the accumulated integral by the interval length $(b - a)$, just as the average temperature over **$24$ hours** is the integral of temperature divided by **$24$**.`,
      },
    ],
    examples: [
      String.raw`Area between $y = x$ and $y = x^2$: solving $x = x^2 \implies x(x - 1) = 0$ gives intersection points $x = 0$ and $x = 1$. On $[0, 1]$, $x \ge x^2$, so $S = \int_0^1 (x - x^2)\,dx = \frac{1}{2} - \frac{1}{3} =$ **$\frac{1}{6}$**.`,
      String.raw`Rotating $y = x^2$ on $[0, 2]$ around the $x$-axis: each disk has radius $x^2$ and face area $\pi(x^2)^2 = \pi x^4$, so $V = \pi \int_0^2 x^4\,dx = \pi \left[\frac{x^5}{5}\right]_0^2 =$ **$\frac{32\pi}{5}$**.`,
    ],
    exercises: [
      {
        question: String.raw`Find the area of the region bounded between the parabola $y = 4 - x^2$ and the $x$-axis $y = 0$.`,
        solution: String.raw`The curve crosses the axis where $4 - x^2 = 0$, giving $x =$ **$-2$** and $x =$ **$2$**. Integrating gives $S = \int_{-2}^{2} (4 - x^2)\,dx = \left[4x - \frac{x^3}{3}\right]_{-2}^{2} = \left(8 - \frac{8}{3}\right) - \left(-8 + \frac{8}{3}\right) =$ **$\frac{32}{3}$**.`,
      },
      {
        question: String.raw`Find the volume formed by rotating $y = \sqrt{x}$ for $0 \le x \le 4$ around the $x$-axis.`,
        solution: String.raw`Each disk has radius $\sqrt{x}$ and area $\pi(\sqrt{x})^2 = \pi x$. Integrating from $0$ to $4$ gives $V = \pi \int_0^4 x\,dx = \pi \left[\frac{x^2}{2}\right]_0^4 =$ **$8\pi$**.`,
      },
    ],
  },
  interactive: {
    type: 'volume-rev-lab',
    title: {
      bg: 'Метод на дисковете: обем на конус и параболоид чрез N диска',
      en: 'Disk method: cone and paraboloid volume via N circular disks',
    },
    intro: {
      bg: String.raw`Избери профил (конус $y = \frac{R}{h}x$ или параболоид $y = R\sqrt{x/h}$), радиус $R$, височина $h$ и брой дискове $N$, за да видиш как сумата от обемите на дисковете клони към точния интеграл.`,
      en: String.raw`Pick a profile (cone $y = \frac{R}{h}x$ or paraboloid $y = R\sqrt{x/h}$), radius $R$, height $h$, and disk count $N$ to watch the stacked disks converge to the exact volume integral.`,
    },
  },
};
