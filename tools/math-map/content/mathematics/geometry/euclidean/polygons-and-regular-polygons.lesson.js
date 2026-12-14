// Lesson: Polygons, Angle Sums & Regular Polygons — BG + EN
export default {
  meta: {
    id: 'polygons-and-regular-polygons',
    order: 2.8,
    year: 1619,
    yearLabel: { bg: '1619 г.', en: '1619' },
    figure: { bg: 'Йохан Кеплер', en: 'Johannes Kepler' },
    timelineNote: {
      bg: 'В „Хармония на света“ (1619) Йохан Кеплер изследва систематично правилните многоъгълници и кои от тях могат да покриват равнината без празнини.',
      en: 'In Harmonices Mundi (1619), Johannes Kepler systematically classifies regular polygons and plane tilings.',
    },
    historyImage: {
      wikiTitle: 'Johannes_Kepler',
      caption: {
        bg: 'Йохан Кеплер (1571 - 1630), изследвал правилните многоъгълници и мозайките в равнината в „Хармония на света“ (1619 г.).',
        en: 'Johannes Kepler (1571 - 1630), who classified regular polygons and tessellations in Harmonices Mundi (1619).',
      },
    },
    prerequisites: [
      'mathematics/geometry/euclidean/lines-and-angles',
      'mathematics/geometry/euclidean/quadrilaterals',
    ],
    next: ['mathematics/geometry/euclidean/area-and-circle'],
  },
  bg: {
    title: 'Многоъгълници, сума на ъглите и правилни многоъгълници',
    history: String.raw`Пчелните пити са изградени от правилни шестоъгълници, подовите плочки най-често са квадрати, а снежинките повтарят шестоъгълна симетрия. Вече знаем, че сумата на ъглите в триъгълника е $180^\circ$, а в [[mathematics/geometry/euclidean/quadrilaterals|четириъгълника]] е $360^\circ$. Какво се случва при петоъгълник, осмоъгълник или произволен $n$-ъгълник? Като нарежем всеки изпъкнал многоъгълник на триъгълници от един връх, веднага получаваме общия закон. През **$1619$ г.** **Йохан Кеплер** в своя труд „Хармония на света“ описва пълната геометрия на **правилните многоъгълници** и обяснява защо само три от тях (триъгълник, квадрат и шестоъгълник) могат да нареждат безкрайна мозайка без пролуки.`,
    notation: [
      {
        symbol: String.raw`n`,
        meaning: String.raw`**Брой страни (и върхове)** на многоъгълника ($n \ge 3$): при $n = 3$ триъгълник, $n = 4$ четириъгълник, $n = 5$ петоъгълник, $n = 6$ шестоъгълник.`,
      },
      {
        symbol: String.raw`S_n = (n - 2) \cdot 180^\circ`,
        meaning: String.raw`**Сбор на вътрешните ъгли** на всеки изпъкнал (и дори прост вдлъбнат) $n$-ъгълник.`,
      },
      {
        symbol: String.raw`D_n = \frac{n(n - 3)}{2}`,
        meaning: String.raw`**Брой диагонали** на $n$-ъгълник: отсечки, свързващи два несъседни върха.`,
      },
      {
        symbol: String.raw`a_n,\, r,\, R`,
        meaning: String.raw`**Страна $a_n$, апотема $r$ и радиус на описаната окръжност $R$** на правилен $n$-ъгълник (апотемата е разстоянието от центъра до страната).`,
      },
    ],
    axiomsAndDefinitions: String.raw`Геометрията на многоъгълниците обобщава [[mathematics/geometry/euclidean/lines-and-angles|ъглите в триъгълника]] и подготвя прехода към [[mathematics/geometry/euclidean/area-and-circle|окръжността]]:`,
    axiomsList: [
      String.raw`**Изпъкнал многоъгълник**: всеки вътрешен ъгъл е строго по-малък от $180^\circ$ и всички диагонали лежат изцяло вътре в фигурата.`,
      String.raw`**Правилен $n$-ъгълник**: има **всички страни равни** и **всички вътрешни ъгли равни**. Около всеки правилен многоъгълник може да се опише окръжност (радиус $R$) и в него да се впише окръжност (радиус = апотемата $r$).`,
      String.raw`**Централен и външен ъгъл**: централният ъгъл срещу една страна на правилен $n$-ъгълник е **$\frac{360^\circ}{n}$**, точно колкото и един външен ъгъл.`,
      String.raw`**Лице чрез периметър и апотема**: като свържем центъра с всички $n$ върха, получаваме $n$ еднакви равнобедрени триъгълника с общо лице **$S = \frac{1}{2} P \cdot r$**.`,
    ],
    theorem: String.raw`**Теорема за ъглите и диагоналите на изпъкнал $n$-ъгълник**: във всеки изпъкнал $n$-ъгълник ($n \ge 3$) сборът на вътрешните ъгли е **$(n - 2) \cdot 180^\circ$**, сборът на външните ъгли (по един при всеки връх) винаги е **$360^\circ$**, а броят на диагоналите е **$\frac{n(n - 3)}{2}$**.`,
    proof: [
      {
        step: String.raw`**Стъпка 1 (Триангулация от един връх)**: избираме един връх $A_1$ и прекарваме всички възможни диагонали от него.`,
        formula: String.raw`\text{Диагонали от } A_1: \quad n - 3, \qquad \text{Получени триъгълници: } n - 2`,
        reason: String.raw`От $A_1$ не можем да пуснем диагонал към самия $A_1$ и към двата му съседни върха $A_2$ и $A_n$, затова диагоналите от $A_1$ са точно $n - 3$ и разделят фигурата на $n - 2$ триъгълника.`,
      },
      {
        step: String.raw`**Стъпка 2 (Сбор на вътрешните ъгли)**: ъглите на $n$-ъгълника са точно сборът от ъглите на тези $n - 2$ триъгълника.`,
        formula: String.raw`S_n = (n - 2) \cdot 180^\circ`,
        reason: String.raw`Всеки триъгълник има сбор на ъглите $180^\circ$, а триъгълниците покриват $n$-ъгълника без застъпване.`,
      },
      {
        step: String.raw`**Стъпка 3 (Сбор на външните ъгли)**: при всеки от $n$-те върха вътрешният ъгъл $\alpha_i$ и външният $\beta_i$ са съседни ($\alpha_i + \beta_i = 180^\circ$).`,
        formula: String.raw`\sum_{i=1}^{n} \beta_i = n \cdot 180^\circ - \sum_{i=1}^{n} \alpha_i = n \cdot 180^\circ - (n - 2)\cdot 180^\circ = 360^\circ`,
        reason: String.raw`Геометрично: ако обиколиш периметъра на многоъгълника, завърташ посоката си общо на един пълен оборот от $360^\circ$, независимо от броя на страните $n$.`,
      },
      {
        step: String.raw`**Стъпка 4 (Общ брой диагонали)**: от всеки от $n$-те върха тръгват по $n - 3$ диагонала.`,
        formula: String.raw`D_n = \frac{n(n - 3)}{2}`,
        reason: String.raw`Делим на $2$, защото всеки диагонал $A_i A_j$ е преброен два пъти (веднъж от $A_i$ и веднъж от $A_j$).`,
      },
    ],
    keyProperties: [
      {
        title: 'Вътрешен ъгъл на правилен n-ъгълник',
        formula: String.raw`\alpha_n = \frac{(n - 2) \cdot 180^\circ}{n} = 180^\circ - \frac{360^\circ}{n}`,
        text: String.raw`При $n = 3$: $60^\circ$, при $n = 4$: $90^\circ$, при $n = 5$: $108^\circ$, при $n = 6$: $120^\circ$, при $n = 8$: $135^\circ$.`,
      },
      {
        title: 'Правилни мозайки в равнината',
        formula: String.raw`\frac{360^\circ}{\alpha_n} \in \mathbb{N} \iff n \in \{3, 4, 6\}`,
        text: String.raw`За да се съберат цели еднакви правилни многоъгълници около един връх без пролука, $\alpha_n$ трябва да дели $360^\circ$: това става само при $6 \times 60^\circ$, $4 \times 90^\circ$ и $3 \times 120^\circ$.`,
      },
      {
        title: 'Страна, апотема и лице чрез радиуса R',
        formula: String.raw`a_n = 2 R \sin\frac{180^\circ}{n}, \quad r = R \cos\frac{180^\circ}{n}, \quad S = \frac{1}{2} n R^2 \sin\frac{360^\circ}{n}`,
        text: String.raw`С нарастването на $n$ правилният $n$-ъгълник се приближава неограничено към описаната окръжност с лице $\pi R^2$.`,
      },
      {
        title: 'Правилен шестоъгълник: a = R',
        formula: String.raw`a_6 = R, \qquad S_6 = \frac{3\sqrt{3}}{2} R^2`,
        text: String.raw`Правилният шестоъгълник се разпада на $6$ равностранни триъгълника със страна $R$, затова се чертае само с пергел, като отложим радиуса $6$ пъти по окръжността.`,
      },
    ],
    examples: [
      String.raw`**Правилен осмоъгълник (знакът СТОП, $n = 8$)**: сборът на вътрешните ъгли е $(8 - 2) \cdot 180^\circ = \mathbf{1080^\circ}$, всеки вътрешен ъгъл е $1080^\circ / 8 = \mathbf{135^\circ}$, външният ъгъл е $360^\circ / 8 = \mathbf{45^\circ}$, а диагоналите са $\frac{8 \cdot 5}{2} = \mathbf{20}$.`,
      String.raw`**Колко страни има правилен многоъгълник с вътрешен ъгъл $144^\circ$?**: външният ъгъл е $180^\circ - 144^\circ = 36^\circ$, затова $n = \frac{360^\circ}{36^\circ} = \mathbf{10}$ (правилен десетоъгълник).`,
    ],
    exercises: [
      {
        question: String.raw`Намери сбора на вътрешните ъгли, един вътрешен ъгъл и броя на диагоналите на правилен дванадесетоъгълник ($n = 12$).`,
        solution: String.raw`Сбор на ъглите: $(12 - 2)\cdot 180^\circ = \mathbf{1800^\circ}$. Един вътрешен ъгъл: $1800^\circ / 12 = \mathbf{150^\circ}$ (външен $30^\circ$). Брой диагонали: $\frac{12 \cdot (12 - 3)}{2} = \frac{12 \cdot 9}{2} = \mathbf{54}$.`,
      },
      {
        question: String.raw`Съществува ли правилен многоъгълник с вътрешен ъгъл $140^\circ$? А с вътрешен ъгъл $145^\circ$?`,
        solution: String.raw`При $140^\circ$ външният ъгъл е $40^\circ$, а $360^\circ / 40^\circ = \mathbf{9}$ (да, правилен деветоъгълник). При $145^\circ$ външният ъгъл е $35^\circ$, но $360 / 35 = 10.285\dots$ не е цяло число, затова **не съществува**.`,
      },
    ],
  },
  en: {
    title: 'Polygons, Angle Sums & Regular Polygons',
    history: String.raw`Honeycombs are built from regular hexagons, floor tiles from squares, and snowflakes echo hexagonal symmetry. We already know a triangle’s angles sum to $180^\circ$ and a [[mathematics/geometry/euclidean/quadrilaterals|quadrilateral’s]] to $360^\circ$. What about a pentagon, octagon, or general $n$-gon? Slicing any convex polygon into triangles from one vertex immediately yields the universal law. In **$1619$**, **Johannes Kepler** published “Harmonices Mundi”, systematically classifying **regular polygons** and explaining why only three of them (triangle, square, hexagon) tile the plane without gaps.`,
    notation: [
      {
        symbol: String.raw`n`,
        meaning: String.raw`**Number of sides (and vertices)** of the polygon ($n \ge 3$): triangle ($3$), quadrilateral ($4$), pentagon ($5$), hexagon ($6$).`,
      },
      {
        symbol: String.raw`S_n = (n - 2) \cdot 180^\circ`,
        meaning: String.raw`**Interior angle sum** of every convex (and even simple non-convex) $n$-gon.`,
      },
      {
        symbol: String.raw`D_n = \frac{n(n - 3)}{2}`,
        meaning: String.raw`**Number of diagonals** of an $n$-gon: segments connecting two non-adjacent vertices.`,
      },
      {
        symbol: String.raw`a_n,\, r,\, R`,
        meaning: String.raw`**Side length $a_n$, apothem $r$, and circumradius $R$** of a regular $n$-gon (the apothem is the distance from center to side).`,
      },
    ],
    axiomsAndDefinitions: String.raw`Polygon geometry extends [[mathematics/geometry/euclidean/lines-and-angles|triangle angle sums]] and bridges directly to [[mathematics/geometry/euclidean/area-and-circle|circles]]:`,
    axiomsList: [
      String.raw`**Convex polygon**: every interior angle is strictly less than $180^\circ$, and all diagonals lie entirely inside the polygon.`,
      String.raw`**Regular $n$-gon**: has **all sides equal** and **all interior angles equal**. Every regular polygon admits both a circumcircle (radius $R$) and an incircle (radius = apothem $r$).`,
      String.raw`**Central and exterior angle**: each central angle subtended by one side equals **$\frac{360^\circ}{n}$**, matching each exterior angle.`,
      String.raw`**Area from perimeter and apothem**: joining the center to all $n$ vertices forms $n$ congruent isosceles triangles with total area **$S = \frac{1}{2} P \cdot r$**.`,
    ],
    theorem: String.raw`**Polygon Angle-Sum & Diagonal Theorem**: in every convex $n$-gon ($n \ge 3$), the interior angles sum to **$(n - 2) \cdot 180^\circ$**, the exterior angles (one at each vertex) always sum to **$360^\circ$**, and the total number of diagonals is **$\frac{n(n - 3)}{2}$**.`,
    proof: [
      {
        step: String.raw`**Step 1 (Triangulate from one vertex)**: pick vertex $A_1$ and draw every diagonal starting at $A_1$.`,
        formula: String.raw`\text{Diagonals from } A_1: \quad n - 3, \qquad \text{Triangles formed: } n - 2`,
        reason: String.raw`We cannot draw a diagonal to $A_1$ itself or its two neighbors $A_2, A_n$, leaving $n - 3$ diagonals that partition the polygon into $n - 2$ non-overlapping triangles.`,
      },
      {
        step: String.raw`**Step 2 (Sum of interior angles)**: the polygon’s interior angles are simply the union of the angles of those $n - 2$ triangles.`,
        formula: String.raw`S_n = (n - 2) \cdot 180^\circ`,
        reason: String.raw`Each triangle contributes $180^\circ$ with no overlap.`,
      },
      {
        step: String.raw`**Step 3 (Sum of exterior angles)**: at each vertex, interior angle $\alpha_i$ and exterior angle $\beta_i$ form a straight line ($\alpha_i + \beta_i = 180^\circ$).`,
        formula: String.raw`\sum_{i=1}^{n} \beta_i = n \cdot 180^\circ - \sum_{i=1}^{n} \alpha_i = n \cdot 180^\circ - (n - 2)\cdot 180^\circ = 360^\circ`,
        reason: String.raw`Walking once around the perimeter turns your heading by one full $360^\circ$ revolution regardless of $n$.`,
      },
      {
        step: String.raw`**Step 4 (Count all diagonals)**: each of the $n$ vertices sends out $n - 3$ diagonals.`,
        formula: String.raw`D_n = \frac{n(n - 3)}{2}`,
        reason: String.raw`Dividing by $2$ corrects for counting every diagonal $A_i A_j$ once from each endpoint.`,
      },
    ],
    keyProperties: [
      {
        title: 'Interior angle of a regular n-gon',
        formula: String.raw`\alpha_n = \frac{(n - 2) \cdot 180^\circ}{n} = 180^\circ - \frac{360^\circ}{n}`,
        text: String.raw`Values: $60^\circ$ ($n=3$), $90^\circ$ ($n=4$), $108^\circ$ ($n=5$), $120^\circ$ ($n=6$), $135^\circ$ ($n=8$).`,
      },
      {
        title: 'Only three regular plane tilings',
        formula: String.raw`\frac{360^\circ}{\alpha_n} \in \mathbb{N} \iff n \in \{3, 4, 6\}`,
        text: String.raw`Fitting whole regular polygons around a vertex requires $\alpha_n$ to divide $360^\circ$, which happens only for $6 \times 60^\circ$, $4 \times 90^\circ$, and $3 \times 120^\circ$.`,
      },
      {
        title: 'Side, apothem, and area via circumradius R',
        formula: String.raw`a_n = 2 R \sin\frac{180^\circ}{n}, \quad r = R \cos\frac{180^\circ}{n}, \quad S = \frac{1}{2} n R^2 \sin\frac{360^\circ}{n}`,
        text: String.raw`As $n$ grows, the regular $n$-gon converges smoothly to its circumcircle of area $\pi R^2$.`,
      },
      {
        title: 'Regular hexagon: side equals radius',
        formula: String.raw`a_6 = R, \qquad S_6 = \frac{3\sqrt{3}}{2} R^2`,
        text: String.raw`A regular hexagon splits into $6$ equilateral triangles of side $R$, so stepping the compass radius $6$ times around a circle draws it exactly.`,
      },
    ],
    examples: [
      String.raw`**Regular octagon (STOP sign, $n = 8$)**: interior angle sum $(8 - 2)\cdot 180^\circ = \mathbf{1080^\circ}$, each interior angle $\mathbf{135^\circ}$, exterior angle $\mathbf{45^\circ}$, diagonals $\frac{8 \cdot 5}{2} = \mathbf{20}$.`,
      String.raw`**Which regular polygon has interior angle $144^\circ$?**: exterior angle is $180^\circ - 144^\circ = 36^\circ$, so $n = 360^\circ / 36^\circ = \mathbf{10}$ (regular decagon).`,
    ],
    exercises: [
      {
        question: String.raw`Find the interior angle sum, one interior angle, and diagonal count of a regular dodecagon ($n = 12$).`,
        solution: String.raw`Angle sum: $(12 - 2)\cdot 180^\circ = \mathbf{1800^\circ}$. Interior angle: $1800^\circ / 12 = \mathbf{150^\circ}$ (exterior $30^\circ$). Diagonals: $\frac{12 \cdot 9}{2} = \mathbf{54}$.`,
      },
      {
        question: String.raw`Can a regular polygon have interior angle $140^\circ$? What about $145^\circ$?`,
        solution: String.raw`For $140^\circ$, exterior angle is $40^\circ$ and $360 / 40 = \mathbf{9}$ (yes, regular nonagon). For $145^\circ$, exterior angle is $35^\circ$ and $360 / 35$ is not an integer, so **no**.`,
      },
    ],
  },
  interactive: {
    type: 'regular-polygon-lab',
    title: {
      bg: 'Лаборатория за правилни многоъгълници: триангулация, диагонали и апотема',
      en: 'Regular Polygon Lab: Triangulation, Diagonals & Apothem',
    },
    intro: {
      bg: String.raw`Промени броя на страните $n$ (от $3$ до $12$) и превключвай между триангулация ($n - 2$ триъгълника), всички диагонали и апотема с описана окръжност, за да видиш как ъглите и лицето се променят.`,
      en: String.raw`Vary side count $n$ ($3$ to $12$) and switch between triangulation ($n - 2$ triangles), full diagonals, and apothem/circumcircle view to watch angles and area evolve.`,
    },
  },
};
