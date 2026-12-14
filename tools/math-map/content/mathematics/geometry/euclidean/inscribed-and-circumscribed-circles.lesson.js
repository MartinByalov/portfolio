// Lesson: Inscribed & Circumscribed Circles, Cyclic & Tangential Quadrilaterals (BG + EN)
export default {
  meta: {
    id: 'inscribed-and-circumscribed-circles',
    order: 3.6,
    year: 1725,
    yearLabel: { bg: '1725 г.', en: '1725' },
    figure: { bg: 'Анри Пито', en: 'Henri Pitot' },
    timelineNote: {
      bg: 'Френският математик и инженер Анри Пито доказва теоремата за описаните четириъгълници: a + c = b + d.',
      en: 'French mathematician and engineer Henri Pitot proves the tangential quadrilateral theorem: a + c = b + d.',
    },
    historyImage: {
      wikiTitle: 'Henri_Pitot',
      caption: {
        bg: 'Анри Пито (1695 - 1771), доказал критерия за четириъгълник, описан около окръжност.',
        en: 'Henri Pitot (1695 - 1771), who proved the side-sum criterion for tangential quadrilaterals.',
      },
    },
    prerequisites: [
      'mathematics/geometry/euclidean/circle-angles-and-tangents',
      'mathematics/geometry/euclidean/triangle-centers-and-lines',
    ],
    next: [
      'mathematics/geometry/euclidean/thales-theorem-and-midsegment',
      'mathematics/geometry/euclidean/similar-triangles',
    ],
  },
  bg: {
    title: 'Вписана и описана окръжност. Вписан и описан четириъгълник',
    history: String.raw`Още в Книга IV на *„Елементи“* Евклид показва, че **около всеки триъгълник** може да се опише окръжност и **във всеки триъгълник** може да се впише окръжност. При четириъгълниците обаче това е специална привилегия! Античните геометри откриват ъгловото условие за **вписан четириъгълник** ($\alpha + \gamma = 180^\circ$), а през **$1725$ г.** френският математик и хидроинженер **Анри Пито** (известен и с тръбата на Пито за скорост на самолети) доказва огледалното условие за **описан четириъгълник**: сборовете от срещуположните страни са равни ($a + c = b + d$). Тази тема обединява [[mathematics/geometry/euclidean/circle-angles-and-tangents|ъглите и допирателните в окръжност]] с [[mathematics/geometry/euclidean/triangle-centers-and-lines|центровете $I$ и $O$ на триъгълника]].`,
    notation: [
      {
        symbol: String.raw`S = p \cdot r \implies r = \frac{S}{p}`,
        meaning: String.raw`**Радиус на вписаната окръжност ($r$)**: лицето $S$ е равно на полупериметъра $p = \frac{a+b+c}{2}$, умножен по $r$.`,
      },
      {
        symbol: String.raw`R = \frac{c}{2} \,\text{ (при прав } \angle C\text{)}, \quad r = \frac{a + b - c}{2}`,
        meaning: String.raw`**Правоъгълен триъгълник**: центърът $O$ е средата на хипотенузата $c$, а вписаният радиус е $\frac{a+b-c}{2}$.`,
      },
      {
        symbol: String.raw`\angle A + \angle C = \angle B + \angle D = 180^\circ`,
        meaning: String.raw`**Вписан четириъгълник**: четириъгълник има описана окръжност точно когато сборът на срещуположните ъгли е $180^\circ$.`,
      },
      {
        symbol: String.raw`a + c = b + d`,
        meaning: String.raw`**Описан четириъгълник (Теорема на Пито)**: четириъгълник има вписана окръжност точно когато сборовете на срещуположните страни са равни.`,
      },
    ],
    axiomsAndDefinitions: String.raw`Двете ключови конструкции и двата критерия за четириъгълници с окръжност:`,
    axiomsList: [
      String.raw`**Равни допирателни от външна точка**: двете допирателни отсечки от външна точка $P$ до окръжност са **равни** ($PA = PB$) и правата $PO$ разполовява $\angle APB$.`,
      String.raw`**Описана окръжност $k(O, R)$ на $\triangle ABC$**: минава през трите върха $A, B, C$, а центърът $O$ е пресечната точка на **симетралите** на страните.`,
      String.raw`**Вписана окръжност $k(I, r)$ на $\triangle ABC$**: допира се вътрешно до трите страни, центърът $I$ е пресечната точка на **ъглополовящите**, а допирните отсечки от върховете са $p - a$, $p - b$ и $p - c$.`,
      String.raw`**Специални четириъгълници**: всеки **правоъгълник** и **равнобедрен трапец** е вписан, а всеки **ромб** е описан. **Квадратът** е едновременно вписан и описан.`,
    ],
    theorem: String.raw`**Теореми за вписаната окръжност и описан четириъгълник (Пито, 1725)**: лицето на всеки многоъгълник с вписана окръжност е $S = p \cdot r$, а четириъгълник $ABCD$ е описан около окръжност тогава и само тогава, когато $AB + CD = BC + AD$.`,
    proof: [
      {
        step: String.raw`**Стъпка 1 (Равенство на допирателните от всеки връх)**: нека вписаната окръжност се допира до страните $AB, BC, CD, DA$ съответно в точките $M, N, P, Q$.`,
        formula: String.raw`AM = AQ = x, \quad BM = BN = y, \quad CN = CP = z, \quad DP = DQ = w`,
        reason: String.raw`От всеки връх излизат по две допирателни към окръжността, които образуват еднакви правоъгълни триъгълници с радиуса $r$.`,
      },
      {
        step: String.raw`**Стъпка 2 (Изразяване на четирите страни)**: всяка страна на четириъгълника е сбор от две съседни допирателни отсечки.`,
        formula: String.raw`a = x + y, \quad b = y + z, \quad c = z + w, \quad d = w + x`,
        reason: String.raw`Допирните точки $M, N, P, Q$ лежат строго вътре в съответните страни.`,
      },
      {
        step: String.raw`**Стъпка 3 (Събиране на срещуположните страни)**: намираме $a + c$ и $b + d$ чрез $x, y, z, w$.`,
        formula: String.raw`a + c = (x + y) + (z + w) = x + y + z + w = (y + z) + (w + x) = b + d`,
        reason: String.raw`И двата сбора съдържат по веднъж всяка от четирите допирателни отсечки $x, y, z, w$, затова са тъждествено равни.`,
      },
      {
        step: String.raw`**Стъпка 4 (Лице чрез вписания радиус $r$)**: свързваме центъра $I$ с всички върхове, като височината на всеки от образуваните триъгълници е точно $r$.`,
        formula: String.raw`S = \frac{a \cdot r}{2} + \frac{b \cdot r}{2} + \frac{c \cdot r}{2} + \frac{d \cdot r}{2} = \frac{a + b + c + d}{2} \cdot r = p \cdot r`,
        reason: String.raw`Същото разлагане на три триъгълника $\triangle AIB, \triangle BIC, \triangle CIA$ дава $S = p \cdot r$ за всеки триъгълник.`,
      },
    ],
    keyProperties: [
      {
        title: 'Допирателни отсечки в триъгълник',
        formula: String.raw`x = p - a, \quad y = p - b, \quad z = p - c \quad \left(p = \frac{a+b+c}{2}\right)`,
        text: String.raw`Отсечката от връх на триъгълника до допирната точка на вписаната окръжност е равна на полупериметъра минус срещуположната страна.`,
      },
      {
        title: 'Равностранен триъгълник със страна a',
        formula: String.raw`R = \frac{a\sqrt{3}}{3} = \frac{2}{3}h, \qquad r = \frac{a\sqrt{3}}{6} = \frac{1}{3}h, \qquad R = 2r`,
        text: String.raw`В равностранния триъгълник центровете $O$ и $I$ съвпадат и описаният радиус е точно два пъти по-голям от вписания.`,
      },
      {
        title: 'Външен ъгъл на вписан четириъгълник',
        formula: String.raw`\angle_{\text{външ}}(C) = 180^\circ - \angle C = \angle A`,
        text: String.raw`Във вписания четириъгълник всеки външен ъгъл е равен на срещуположния вътрешен ъгъл.`,
      },
      {
        title: 'Връзка с лицето и синусовата теорема',
        formula: String.raw`S = \frac{abc}{4R} = p \cdot r`,
        text: String.raw`Двете универсални формули позволяват веднага да намерим $R$ и $r$ само от трите страни $a, b, c$ на триъгълника.`,
      },
    ],
    examples: [
      String.raw`**Радиуси в правоъгълен триъгълник $6\text{-}8\text{-}10$**: хипотенузата е $c = 10$, затова описаният радиус е **$R = \frac{10}{2} = 5$**. Полупериметърът е $p = \frac{6+8+10}{2} = 12$, лицето е $S = \frac{6 \cdot 8}{2} = 24$, а вписаният радиус е **$r = \frac{S}{p} = \frac{24}{12} = 2$** (същото дава и $\frac{6 + 8 - 10}{2} = 2$).`,
      String.raw`**Описан трапец (Пито)**: в равнобедрен трапец, описан около окръжност, основите са $a = 14\text{ cm}$ и $b = 6\text{ cm}$. По теоремата на Пито $c + c = a + b \implies 2c = 20 \implies$ всяко бедро е **$c = 10\text{ cm}$**. Височината (диаметърът $2r$) е $h = \sqrt{10^2 - 4^2} = \sqrt{84} = 2\sqrt{21}\text{ cm}$, така че **$r = \sqrt{21}\text{ cm}$**.`,
    ],
    exercises: [
      {
        question: String.raw`Три последователни страни на описан четириъгълник са $5\text{ cm}$, $9\text{ cm}$ и $11\text{ cm}$. Намери четвъртата страна и лицето му, ако вписаният радиус е $r = 3\text{ cm}$.`,
        solution: String.raw`По теоремата на Пито $a + c = b + d$, следователно $5 + 11 = 9 + d \implies$ **$d = 7\text{ cm}$**. Полупериметърът е $p = \frac{5 + 9 + 11 + 7}{2} = 16\text{ cm}$, а лицето е **$S = p \cdot r = 16 \cdot 3 = 48\text{ cm}^2$**.`,
      },
      {
        question: String.raw`Вписан четириъгълник $ABCD$ има $\angle A = 72^\circ$ и $\angle B = 105^\circ$. Намери $\angle C$ и $\angle D$.`,
        solution: String.raw`Във вписания четириъгълник сборовете на срещуположните ъгли са $180^\circ$: **$\angle C = 180^\circ - 72^\circ = 108^\circ$** и **$\angle D = 180^\circ - 105^\circ = 75^\circ$**.`,
      },
    ],
  },
  en: {
    title: 'Inscribed & Circumscribed Circles, Cyclic & Tangential Quadrilaterals',
    history: String.raw`In Book IV of the *Elements*, Euclid proved that **every triangle** admits both a circumscribed circle and an inscribed circle. For quadrilaterals, however, fitting a circle is a special geometric privilege! Ancient geometers discovered the angle condition for a **cyclic quadrilateral** ($\alpha + \gamma = 180^\circ$), and in **$1725$** French mathematician and hydraulic engineer **Henri Pitot** (famed also for the Pitot tube measuring aircraft airspeed) proved the dual side-sum criterion for a **tangential quadrilateral**: opposite sides have equal sums ($a + c = b + d$). This lesson unites [[mathematics/geometry/euclidean/circle-angles-and-tangents|circle angles and tangents]] with [[mathematics/geometry/euclidean/triangle-centers-and-lines|the triangle centers $I$ and $O$]].`,
    notation: [
      {
        symbol: String.raw`S = p \cdot r \implies r = \frac{S}{p}`,
        meaning: String.raw`**Inradius ($r$)**: area $S$ equals the semiperimeter $p = \frac{a+b+c}{2}$ times the inradius $r$.`,
      },
      {
        symbol: String.raw`R = \frac{c}{2} \,\text{ (right } \angle C\text{)}, \quad r = \frac{a + b - c}{2}`,
        meaning: String.raw`**Right triangle shortcuts**: circumcenter $O$ is the midpoint of hypotenuse $c$, and inradius is $\frac{a+b-c}{2}$.`,
      },
      {
        symbol: String.raw`\angle A + \angle C = \angle B + \angle D = 180^\circ`,
        meaning: String.raw`**Cyclic quadrilateral**: a quadrilateral can be inscribed in a circle iff opposite angles sum to $180^\circ$.`,
      },
      {
        symbol: String.raw`a + c = b + d`,
        meaning: String.raw`**Tangential quadrilateral (Pitot's theorem)**: a quadrilateral has an incircle iff opposite side sums are equal.`,
      },
    ],
    axiomsAndDefinitions: String.raw`Two fundamental circle constructions and two quadrilateral criteria:`,
    axiomsList: [
      String.raw`**Equal tangents from an external point**: the two tangent segments from an external point $P$ to a circle have **equal length** ($PA = PB$) and ray $PO$ bisects $\angle APB$.`,
      String.raw`**Circumcircle $k(O, R)$ of $\triangle ABC$**: passes through all three vertices $A, B, C$, and its center $O$ is the intersection of the **perpendicular bisectors**.`,
      String.raw`**Incircle $k(I, r)$ of $\triangle ABC$**: touches all three sides internally, its center $I$ is the intersection of the **angle bisectors**, and its vertex tangent segments are $p - a$, $p - b$, and $p - c$.`,
      String.raw`**Classic examples**: every **rectangle** and **isosceles trapezoid** is cyclic, while every **rhombus** is tangential. A **square** is bicentric (both cyclic and tangential).`,
    ],
    theorem: String.raw`**Incircle Area & Pitot's Theorem (1725)**: any tangential polygon has area $S = p \cdot r$, and a convex quadrilateral $ABCD$ admits an incircle if and only if $AB + CD = BC + AD$.`,
    proof: [
      {
        step: String.raw`**Step 1 (Equal tangent pairs at every vertex)**: let the incircle touch sides $AB, BC, CD, DA$ at points $M, N, P, Q$ respectively.`,
        formula: String.raw`AM = AQ = x, \quad BM = BN = y, \quad CN = CP = z, \quad DP = DQ = w`,
        reason: String.raw`Each vertex sends two tangents to the incircle, forming congruent right triangles with radius $r$.`,
      },
      {
        step: String.raw`**Step 2 (Express all four sides)**: each side is the sum of two adjacent tangent segments.`,
        formula: String.raw`a = x + y, \quad b = y + z, \quad c = z + w, \quad d = w + x`,
        reason: String.raw`The four tangency points $M, N, P, Q$ lie strictly inside the four sides.`,
      },
      {
        step: String.raw`**Step 3 (Sum opposite sides)**: compare $a + c$ and $b + d$ in terms of $x, y, z, w$.`,
        formula: String.raw`a + c = (x + y) + (z + w) = x + y + z + w = (y + z) + (w + x) = b + d`,
        reason: String.raw`Both sums contain each tangent length $x, y, z, w$ exactly once, so they are identically equal.`,
      },
      {
        step: String.raw`**Step 4 (Area via the inradius $r$)**: connect incenter $I$ to every vertex, giving triangles each with altitude $r$ perpendicular to its side.`,
        formula: String.raw`S = \frac{a \cdot r}{2} + \frac{b \cdot r}{2} + \frac{c \cdot r}{2} + \frac{d \cdot r}{2} = \frac{a + b + c + d}{2} \cdot r = p \cdot r`,
        reason: String.raw`The identical decomposition into $\triangle AIB, \triangle BIC, \triangle CIA$ yields $S = p \cdot r$ for every triangle.`,
      },
    ],
    keyProperties: [
      {
        title: 'Tangent segments in a triangle',
        formula: String.raw`x = p - a, \quad y = p - b, \quad z = p - c \quad \left(p = \frac{a+b+c}{2}\right)`,
        text: String.raw`The distance from any triangle vertex to its adjacent incircle touchpoints equals the semiperimeter minus the opposite side.`,
      },
      {
        title: 'Equilateral triangle of side a',
        formula: String.raw`R = \frac{a\sqrt{3}}{3} = \frac{2}{3}h, \qquad r = \frac{a\sqrt{3}}{6} = \frac{1}{3}h, \qquad R = 2r`,
        text: String.raw`In an equilateral triangle, centers $O$ and $I$ coincide and the circumradius is exactly twice the inradius.`,
      },
      {
        title: 'Exterior angle of a cyclic quadrilateral',
        formula: String.raw`\angle_{\text{ext}}(C) = 180^\circ - \angle C = \angle A`,
        text: String.raw`Every exterior angle of a cyclic quadrilateral equals the opposite interior angle.`,
      },
      {
        title: 'Exact R and r from side lengths',
        formula: String.raw`S = \frac{abc}{4R} = p \cdot r`,
        text: String.raw`Together with Heron's formula, these relations yield both $R$ and $r$ directly from sides $a, b, c$.`,
      },
    ],
    examples: [
      String.raw`**Radii of a $6\text{-}8\text{-}10$ right triangle**: the hypotenuse is $c = 10$, so **$R = \frac{10}{2} = 5$**. Semiperimeter is $p = 12$ and area is $S = 24$, giving **$r = \frac{S}{p} = \frac{24}{12} = 2$** (matching $\frac{6 + 8 - 10}{2} = 2$).`,
      String.raw`**Tangential isosceles trapezoid (Pitot)**: an isosceles trapezoid circumscribed around a circle has bases $a = 14\text{ cm}$ and $b = 6\text{ cm}$. By Pitot's theorem $2c = 14 + 6 = 20 \implies$ each leg is **$c = 10\text{ cm}$**. Its height (diameter $2r$) is $h = \sqrt{10^2 - 4^2} = 2\sqrt{21}\text{ cm}$, so **$r = \sqrt{21}\text{ cm}$**.`,
    ],
    exercises: [
      {
        question: String.raw`Three consecutive sides of a tangential quadrilateral measure $5\text{ cm}$, $9\text{ cm}$, and $11\text{ cm}$. Find the fourth side and its area if the inradius is $r = 3\text{ cm}$.`,
        solution: String.raw`By Pitot's theorem $a + c = b + d$, so $5 + 11 = 9 + d \implies$ **$d = 7\text{ cm}$**. Semiperimeter is $p = \frac{5 + 9 + 11 + 7}{2} = 16\text{ cm}$, and the area is **$S = p \cdot r = 16 \cdot 3 = 48\text{ cm}^2$**.`,
      },
      {
        question: String.raw`A cyclic quadrilateral $ABCD$ has $\angle A = 72^\circ$ and $\angle B = 105^\circ$. Find $\angle C$ and $\angle D$.`,
        solution: String.raw`Opposite angles of a cyclic quadrilateral are supplementary: **$\angle C = 180^\circ - 72^\circ = 108^\circ$** and **$\angle D = 180^\circ - 105^\circ = 75^\circ$**.`,
      },
    ],
  },
  interactive: {
    type: 'inscribed-circles-lab',
    title: {
      bg: 'Лаборатория за вписана ($r$) и описана ($R$) окръжност и теоремата на Пито',
      en: 'Incircle ($r$), Circumcircle ($R$) & Pitot Quadrilateral Lab',
    },
    intro: {
      bg: String.raw`Въведи трите страни $a, b, c$ на триъгълник, за да изчислиш на живо $r = S/p$, $R = abc/(4S)$, допирните отсечки $p - a, p - b, p - c$ и да сравниш двете окръжности визуално.`,
      en: String.raw`Enter triangle sides $a, b, c$ to compute $r = S/p$, $R = abc/(4S)$, and tangent segments $p - a, p - b, p - c$, while comparing both circles live.`,
    },
  },
};
