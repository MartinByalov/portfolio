// Lesson: Quadrilaterals and Parallelogram Properties (BG + EN, complete rigorous foundation in clear literary prose)
export default {
  meta: {
    id: 'quadrilaterals',
    order: 2.5,
    year: -280,
    yearLabel: { bg: 'ок. 280 пр.н.е.', en: 'c. 280 BCE' },
    figure: { bg: 'Евклид', en: 'Euclid' },
    timelineNote: {
      bg: 'Евклид доказва свойствата на успоредниците и връзката между лицата на успоредник и триъгълник.',
      en: 'Euclid establishes the properties of parallelograms and their exact area equivalence with triangles.',
    },
    historyImage: {
      wikiTitle: 'Euclid',
      caption: {
        bg: 'Евклид от Александрия (ок. 300 пр.н.е.), описал свойствата и лицата на успоредниците в „Начала“',
        en: 'Euclid of Alexandria (c. 300 BCE), who proved the core properties and area laws of parallelograms',
      },
    },
    prerequisites: [
      'mathematics/geometry/euclidean/lines-and-angles',
      'mathematics/geometry/euclidean/congruent-triangles',
    ],
    next: ['mathematics/geometry/euclidean/area-and-circle'],
  },
  bg: {
    title: 'Четириъгълници и свойства на успоредника',
    history: String.raw`Погледни листа хартия, екрана пред теб, диагоналния ромб на пътен знак или трапецовидния покрив на къща: почти всички изкуствени форми около нас са **четириъгълници**. Още около **$280$ г. пр.н.е.** **Евклид** показва как един **диагонал** разрязва всеки четириъгълник на **два триъгълника**. Така свойствата на успоредника, правоъгълника, ромба, квадрата и трапеца произтичат естествено едно от друго.`,
    notation: [
      {
        symbol: String.raw`ABCD`,
        meaning: String.raw`Четириъгълник с върхове $A$, $B$, $C$ и $D$, изброени последователно по обиколката му.`,
      },
      {
        symbol: String.raw`AC`,
        meaning: String.raw`**Диагонал**, отсечка, която свързва два срещуположни (несъседни) върха на четириъгълника.`,
      },
      {
        symbol: String.raw`h_a`,
        meaning: String.raw`**Височина** към страната $a$, перпендикулярното разстояние от срещуположната страна до $a$.`,
      },
      {
        symbol: String.raw`\perp`,
        meaning: String.raw`Чете се „**е перпендикулярна на**“: отсечките $AC \perp BD$ се пресичат под прав ъгъл (**$90^\circ$**).`,
      },
      {
        symbol: String.raw`S`,
        meaning: String.raw`**Лице** на фигурата (колко единични квадратчета я покриват).`,
      },
      {
        symbol: String.raw`m`,
        meaning: String.raw`**Средна основа** на трапец, отсечката, която свързва средите на двете непаралелни страни (бедрата).`,
      },
    ],
    axiomsAndDefinitions: String.raw`След като познаваме [[mathematics/geometry/euclidean/lines-and-angles|успоредните прави и ъглите]] и [[mathematics/geometry/euclidean/congruent-triangles|признаците за еднакви триъгълници]], виждаме, че всеки изпъкнал четириъгълник има сбор на вътрешните ъгли **$360^\circ$** (разделя се на **два** триъгълника по **$180^\circ$**). Ето основните видове четириъгълници:`,
    axiomsList: [
      String.raw`**Трапец**: четириъгълник с точно една двойка успоредни страни (**основи** $a$ и $b$) и височина $h$ между тях.`,
      String.raw`**Успоредник**: четириъгълник, на който **и двете двойки** срещуположни страни са успоредни ($AB \parallel CD$ и $AD \parallel BC$).`,
      String.raw`**Правоъгълник и ромб**: **правоъгълникът** е успоредник с четири прави ъгъла (**$90^\circ$**), а **ромбът** е успоредник с четири равни страни ($a = b$).`,
      String.raw`**Квадрат**: четириъгълник, който е едновременно правоъгълник и ромб (**четири равни страни** и **четири прави ъгъла**).`,
    ],
    theorem: String.raw`Във всеки **успоредник** $ABCD$ срещуположните страни са **равни** ($AB = CD$, $AD = BC$), срещуположните ъгли са **равни** ($\angle A = \angle C$, $\angle B = \angle D$), а **диагоналите** $AC$ и $BD$ се **разполовяват** в пресечната си точка $O$.`,
    proof: [
      {
        step: String.raw`Построяваме диагонала $AC$, който разделя успоредника $ABCD$ на **два триъгълника**: $\triangle ABC$ и $\triangle CDA$.`,
        formula: String.raw`AC = CA`,
        reason: String.raw`Диагоналът $AC$ е **обща страна** и за двата триъгълника.`,
      },
      {
        step: String.raw`Използваме успоредността $AB \parallel CD$ и $AD \parallel BC$, за да сравним [[mathematics/geometry/euclidean/lines-and-angles|кръстните ъгли]] при пресичащата права $AC$.`,
        formula: String.raw`\angle BAC = \angle DCA, \qquad \angle BCA = \angle DAC`,
        reason: String.raw`Кръстните ъгли при успоредни прави и пресичаща права са **винаги равни**.`,
      },
      {
        step: String.raw`По [[mathematics/geometry/euclidean/congruent-triangles|Втория признак за еднаквост]] (страна и два прилежащи ъгъла) двата триъгълника са **еднакви**.`,
        formula: String.raw`\triangle ABC \cong \triangle CDA \implies AB = CD, \quad BC = DA, \quad \angle B = \angle D`,
        reason: String.raw`Съответните страни и ъгли в еднакви триъгълници са равни, а сборът от равните части при $A$ и $C$ дава и $\angle A = \angle C$.`,
      },
      {
        step: String.raw`Сега сравняваме $\triangle AOB$ и $\triangle COD$, където $O$ е пресечната точка на диагоналите $AC$ и $BD$.`,
        formula: String.raw`AB = CD, \quad \angle OAB = \angle OCD, \quad \angle OBA = \angle ODC \implies OA = OC, \quad OB = OD`,
        reason: String.raw`Отново по Втория признак $\triangle AOB \cong \triangle COD$, затова точката $O$ е **среда и на двата диагонала**.`,
      },
    ],
    keyProperties: [
      {
        title: 'Диагонали в правоъгълник',
        formula: String.raw`AC = BD, \qquad OA = OB = OC = OD`,
        text: String.raw`Освен че се разполовяват, диагоналите на всеки **правоъгълник** имат **еднаква дължина**.`,
      },
      {
        title: 'Диагонали в ромб',
        formula: String.raw`AC \perp BD, \qquad S_{\text{ромб}} = \frac{d_1 \cdot d_2}{2}`,
        text: String.raw`В **ромба** диагоналите с дължини $d_1$ и $d_2$ са **взаимно перпендикулярни** ($90^\circ$) и са ъглополовящи на ъглите му.`,
      },
      {
        title: 'Лице на успоредник чрез височина',
        formula: String.raw`S = a \cdot h_a = b \cdot h_b`,
        text: String.raw`Ако отрежем правоъгълния триъгълник от единия край на успоредника и го преместим от другата страна, фигурата става **правоъгълник** със страни $a$ и $h_a$.`,
      },
      {
        title: 'Средна основа и лице на трапец',
        formula: String.raw`m = \frac{a + b}{2}, \qquad S_{\text{трапец}} = \frac{a + b}{2} \cdot h = m \cdot h`,
        text: String.raw`Отсечката $m$, свързваща средите на бедрата на трапеца, е успоредна на основите $a$ и $b$ и е равна на **полусбора им**.`,
      },
    ],
    examples: [
      String.raw`Успоредник има основа $a =$ **$8$ см**, височина към нея $h_a =$ **$3.5$ см** и остър ъгъл **$50^\circ$**. Лицето му е $S = 8 \cdot 3.5 =$ **$28\text{ см}^2$**, а съседният тъп ъгъл е $180^\circ - 50^\circ =$ **$130^\circ$**.`,
      String.raw`Ромб има диагонали $d_1 =$ **$10$ см** и $d_2 =$ **$24$ см**. Половините им са **$5$ см** и **$12$ см** и сключват прав ъгъл, затова по [[mathematics/geometry/euclidean/pythagorean-theorem|Питагоровата теорема]] страната е $\sqrt{5^2 + 12^2} =$ **$13$ см**, а лицето е $\frac{10 \cdot 24}{2} =$ **$120\text{ см}^2$**.`,
    ],
    exercises: [
      {
        question: String.raw`Единият ъгъл на успоредник е с **$40^\circ$** по-голям от съседния му. Намери четирите ъгъла на успоредника.`,
        solution: String.raw`Означаваме по-малкия ъгъл с $x$, а съседния с $x + 40^\circ$. От $x + (x + 40^\circ) = 180^\circ$ намираме $2x = 140^\circ$, $x =$ **$70^\circ$**. Ъглите са **$70^\circ$**, **$110^\circ$**, **$70^\circ$** и **$110^\circ$**.`,
      },
      {
        question: String.raw`Трапец има основи $a =$ **$14$ см** и $b =$ **$8$ см** и височина $h =$ **$6$ см**. Намери средната му основа $m$ и лицето му $S$.`,
        solution: String.raw`Средната основа е $m = \frac{14 + 8}{2} =$ **$11$ см**, а лицето е $S = m \cdot h = 11 \cdot 6 =$ **$66\text{ см}^2$**.`,
      },
    ],
  },
  en: {
    title: 'Quadrilaterals and Parallelogram Properties',
    history: String.raw`Look at a sheet of paper, the screen in front of you, a diamond-shaped road sign, or the sloped roof of a house: almost every human-made outline is a **quadrilateral**. Around **280 BCE**, **Euclid** showed how a single **diagonal** cuts any quadrilateral into **two triangles**. Consequently, the properties of parallelograms, rectangles, rhombuses, squares, and trapezoids follow naturally one from another.`,
    notation: [
      {
        symbol: String.raw`ABCD`,
        meaning: String.raw`A quadrilateral with vertices $A$, $B$, $C$, and $D$ listed in order around its perimeter.`,
      },
      {
        symbol: String.raw`AC`,
        meaning: String.raw`**Diagonal**, a segment joining two opposite (non-adjacent) corners of a quadrilateral.`,
      },
      {
        symbol: String.raw`h_a`,
        meaning: String.raw`**Altitude** to side $a$, the perpendicular distance from the opposite side to $a$.`,
      },
      {
        symbol: String.raw`\perp`,
        meaning: String.raw`Read "**is perpendicular to**": segments $AC \perp BD$ cross at a right angle (**$90^\circ$**).`,
      },
      {
        symbol: String.raw`S`,
        meaning: String.raw`**Area** of the shape (how many unit squares cover it).`,
      },
      {
        symbol: String.raw`m`,
        meaning: String.raw`**Midsegment** of a trapezoid, the segment joining the midpoints of its two non-parallel legs.`,
      },
    ],
    axiomsAndDefinitions: String.raw`Building on [[mathematics/geometry/euclidean/lines-and-angles|parallel lines and angles]] and [[mathematics/geometry/euclidean/congruent-triangles|congruent triangles]], every convex quadrilateral has interior angles summing to **$360^\circ$** (two **$180^\circ$** triangles). Here is the main family of quadrilaterals:`,
    axiomsList: [
      String.raw`**Trapezoid**: a quadrilateral with **one** pair of parallel sides (**bases** $a$ and $b$) separated by height $h$.`,
      String.raw`**Parallelogram**: a quadrilateral whose **both pairs** of opposite sides are parallel ($AB \parallel CD$ and $AD \parallel BC$).`,
      String.raw`**Rectangle and Rhombus**: a **rectangle** is a parallelogram with four right angles (**$90^\circ$**), while a **rhombus** is a parallelogram with four equal sides ($a = b$).`,
      String.raw`**Square**: a quadrilateral that is simultaneously a rectangle and a rhombus (**four equal sides** and **four $90^\circ$ angles**).`,
    ],
    theorem: String.raw`In every **parallelogram** $ABCD$, opposite sides are **equal** ($AB = CD$, $AD = BC$), opposite angles are **equal** ($\angle A = \angle C$, $\angle B = \angle D$), and **diagonals** $AC$ and $BD$ **bisect each other** at their intersection $O$.`,
    proof: [
      {
        step: String.raw`Draw diagonal $AC$, splitting parallelogram $ABCD$ into **two triangles**: $\triangle ABC$ and $\triangle CDA$.`,
        formula: String.raw`AC = CA`,
        reason: String.raw`Diagonal $AC$ is a **shared side** common to both triangles.`,
      },
      {
        step: String.raw`Use $AB \parallel CD$ and $AD \parallel BC$ to equate [[mathematics/geometry/euclidean/lines-and-angles|alternate interior angles]] along transversal $AC$.`,
        formula: String.raw`\angle BAC = \angle DCA, \qquad \angle BCA = \angle DAC`,
        reason: String.raw`Alternate interior angles formed by parallel lines and a crossing line are **always equal**.`,
      },
      {
        step: String.raw`By the [[mathematics/geometry/euclidean/congruent-triangles|ASA congruence criterion]], the two triangles are **congruent**.`,
        formula: String.raw`\triangle ABC \cong \triangle CDA \implies AB = CD, \quad BC = DA, \quad \angle B = \angle D`,
        reason: String.raw`Matching sides and angles of congruent triangles are equal, and adding matching parts at $A$ and $C$ yields $\angle A = \angle C$.`,
      },
      {
        step: String.raw`Now compare $\triangle AOB$ and $\triangle COD$, where $O$ is the intersection of diagonals $AC$ and $BD$.`,
        formula: String.raw`AB = CD, \quad \angle OAB = \angle OCD, \quad \angle OBA = \angle ODC \implies OA = OC, \quad OB = OD`,
        reason: String.raw`By ASA, $\triangle AOB \cong \triangle COD$, proving that $O$ is the exact **midpoint of both diagonals**.`,
      },
    ],
    keyProperties: [
      {
        title: 'Rectangle diagonals',
        formula: String.raw`AC = BD, \qquad OA = OB = OC = OD`,
        text: String.raw`In addition to bisecting each other, the diagonals of every **rectangle** have **equal length**.`,
      },
      {
        title: 'Rhombus diagonals',
        formula: String.raw`AC \perp BD, \qquad S_{\text{rhombus}} = \frac{d_1 \cdot d_2}{2}`,
        text: String.raw`In a **rhombus**, diagonals of lengths $d_1$ and $d_2$ are **perpendicular** ($90^\circ$) and bisect all four vertex angles.`,
      },
      {
        title: 'Parallelogram area by shearing',
        formula: String.raw`S = a \cdot h_a = b \cdot h_b`,
        text: String.raw`Slicing off the right triangle on one end and sliding it to the opposite end turns the parallelogram into an $a \times h_a$ **rectangle**.`,
      },
      {
        title: 'Trapezoid midsegment and area',
        formula: String.raw`m = \frac{a + b}{2}, \qquad S_{\text{trapezoid}} = \frac{a + b}{2} \cdot h = m \cdot h`,
        text: String.raw`Segment $m$ joining the midpoints of a trapezoid’s non-parallel legs is parallel to bases $a$ and $b$ and equals their **average**.`,
      },
    ],
    examples: [
      String.raw`A parallelogram has base $a =$ **$8\text{ cm}$**, altitude $h_a =$ **$3.5\text{ cm}$**, and acute angle **$50^\circ$**. Its area is $S = 8 \cdot 3.5 =$ **$28\text{ cm}^2$** and its adjacent obtuse angle is $180^\circ - 50^\circ =$ **$130^\circ$**.`,
      String.raw`A rhombus has diagonals $d_1 =$ **$10\text{ cm}$** and $d_2 =$ **$24\text{ cm}$**. Their half-lengths **$5\text{ cm}$** and **$12\text{ cm}$** meet at $90^\circ$, so by the [[mathematics/geometry/euclidean/pythagorean-theorem|Pythagorean theorem]] each side is $\sqrt{5^2 + 12^2} =$ **$13\text{ cm}$** and its area is $\frac{10 \cdot 24}{2} =$ **$120\text{ cm}^2$**.`,
    ],
    exercises: [
      {
        question: String.raw`One angle of a parallelogram is **$40^\circ$** larger than its adjacent angle. Find all four interior angles.`,
        solution: String.raw`Let the smaller angle be $x$ and the adjacent angle be $x + 40^\circ$. Solving $x + (x + 40^\circ) = 180^\circ$ gives $2x = 140^\circ$, $x =$ **$70^\circ$**. The angles are **$70^\circ$**, **$110^\circ$**, **$70^\circ$**, and **$110^\circ$**.`,
      },
      {
        question: String.raw`A trapezoid has bases $a =$ **$14\text{ cm}$** and $b =$ **$8\text{ cm}$** with height $h =$ **$6\text{ cm}$**. Find its midsegment $m$ and area $S$.`,
        solution: String.raw`The midsegment is $m = \frac{14 + 8}{2} =$ **$11\text{ cm}$**, and the area is $S = m \cdot h = 11 \cdot 6 =$ **$66\text{ cm}^2$**.`,
      },
    ],
  },
  interactive: {
    type: 'quadrilaterals-lab',
    title: {
      bg: 'Семейство на успоредника: страни, ъгъл, диагонали и лице',
      en: 'Parallelogram family lab: sides, angle, diagonals, and area',
    },
    intro: {
      bg: String.raw`Променяй страните $a$ и $b$ и ъгъла $\alpha$, за да видиш как успоредникът се превръща в правоъгълник, ромб или квадрат и как се променят височината, диагоналите и лицето.`,
      en: String.raw`Adjust sides $a$, $b$, and angle $\alpha$ to morph a general parallelogram into a rectangle, rhombus, or square while tracking its altitude, diagonals, and area.`,
    },
  },
};
