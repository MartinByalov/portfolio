// Lesson: Trapezoids & Special Quadrilaterals — Rectangle, Rhombus, Square (BG + EN)
export default {
  meta: {
    id: 'trapezoids-and-special-quadrilaterals',
    order: 2.65,
    year: 450,
    yearLabel: { bg: 'ок. 450 г.', en: 'c. 450 CE' },
    figure: { bg: 'Прокъл Диадох', en: 'Proclus' },
    timelineNote: {
      bg: 'В своя коментар към "Елементи" на Евклид (ок. 450 г.) Прокъл подрежда точната класификация на специалните четириъгълници: правоъгълник, ромб, квадрат и трапец.',
      en: 'In his Commentary on Euclid’s Elements (c. 450 CE), Proclus organizes the exact classification of special quadrilaterals: rectangle, rhombus, square, and trapezoid.',
    },
    historyImage: {
      wikiTitle: 'Proclus',
      caption: {
        bg: 'Прокъл (412 - 485), античен коментатор на Евклид, систематизирал свойствата на трапеца и специалните успоредници.',
        en: 'Proclus (412 - 485), ancient commentator on Euclid who systematized trapezoids and special parallelograms.',
      },
    },
    prerequisites: [
      'mathematics/geometry/euclidean/quadrilaterals',
      'mathematics/geometry/euclidean/isosceles-triangle-and-triangle-inequality',
      'mathematics/geometry/euclidean/pythagorean-theorem',
    ],
    next: [
      'mathematics/geometry/euclidean/polygons-and-regular-polygons',
      'mathematics/geometry/euclidean/thales-theorem-and-midsegment',
    ],
  },
  bg: {
    title: 'Правоъгълник, ромб, квадрат и трапец (равнобедрен и правоъгълен)',
    history: String.raw`След общия [[mathematics/geometry/euclidean/quadrilaterals|успоредник]] идва цялото семейство от специални четириъгълници, които срещаме навсякъде в архитектурата, дизайна и инженерството. Още през **$450$ г.** **Прокъл** систематизира в коментарите си към Евклид родословното им дърво: добавим ли прав ъгъл към успоредника, получаваме **правоъгълник**, направим ли страните му равни, получаваме **ромб**, а съчетаем ли двете, ражда се **квадратът**. Отделно стои **трапецът** с точно една двойка успоредни основи, чийто най-симетричен представител е **равнобедреният трапец**.`,
    notation: [
      {
        symbol: String.raw`AB \parallel CD,\quad AD \nparallel BC`,
        meaning: String.raw`**Трапец $ABCD$**: $AB = a$ и $CD = b$ са **основите**, $AD$ и $BC$ са **бедрата**, а $h$ е височината между основите.`,
      },
      {
        symbol: String.raw`S_{\text{трапец}} = \frac{a + b}{2} \cdot h`,
        meaning: String.raw`**Лице на трапец**: полусборът от двете основи (средната отсечка $m$), умножен по височината $h$.`,
      },
      {
        symbol: String.raw`S_{\text{ромб}} = a \cdot h = \frac{d_1 \cdot d_2}{2}`,
        meaning: String.raw`**Ромб**: диагоналите $d_1 \perp d_2$ са взаимно перпендикулярни и са ъглополовящи на ъглите му.`,
      },
      {
        symbol: String.raw`\text{Равнобедрен трапец: } AH = \frac{a - b}{2}`,
        meaning: String.raw`**Проекция на бедрото**: при спускане на двете височини $DH$ и $CK$ основата $a$ се разделя на $b$ и две равни отсечки по $\frac{a-b}{2}$.`,
      },
    ],
    axiomsAndDefinitions: String.raw`Как се различават и какви ключови свойства на диагоналите имат четирите специални четириъгълника:`,
    axiomsList: [
      String.raw`**Правоъгълник**: успоредник с четири прави ъгъла. Неговите диагонали са **равни** ($AC = BD$) и се разполовяват взаимно.`,
      String.raw`**Ромб**: успоредник с четири равни страни ($a$). Неговите диагонали са **перпендикулярни** ($AC \perp BD$), разполовяват се и **разполовяват ъглите** му. Страната и полудиагоналите образуват правоъгълен триъгълник: $\left(\frac{d_1}{2}\right)^2 + \left(\frac{d_2}{2}\right)^2 = a^2$.`,
      String.raw`**Квадрат**: едновременно правоъгълник и ромб. Диагоналите му са **равни, перпендикулярни**, сключват $45^\circ$ със страните и имат дължина $d = a\sqrt{2}$.`,
      String.raw`**Трапец**: четириъгълник с две успоредни страни ($a \parallel b$). При **равнобедрения трапец** ($AD = BC$) ъглите при всяка основа са равни ($\angle A = \angle B$), диагоналите са равни ($AC = BD$), а при **правоъгълния трапец** едното бедро съвпада с височината $h$.`,
    ],
    theorem: String.raw`**Теорема (Лице на трапец чрез дублиране до успоредник)**: лицето на всеки трапец с основи $a$ и $b$ и височина $h$ е равно на $S = \dfrac{a + b}{2} \cdot h$.`,
    proof: [
      {
        step: String.raw`**Стъпка 1 (Изходен трапец $ABCD$)**: разглеждаме трапец с основи $AB = a$, $CD = b$ ($AB \parallel CD$) и височина $h$.`,
        formula: String.raw`AB = a,\quad CD = b,\quad h \perp AB`,
        reason: String.raw`Търсим площта $S$ между двете успоредни основи $a$ и $b$.`,
      },
      {
        step: String.raw`**Стъпка 2 (Завъртане на $180^\circ$)**: долепяме второ еднакво копие $B'A'D'C'$ обърнато наопаки по бедрото $BC$.`,
        formula: String.raw`S_{\text{общо}} = 2 \cdot S_{\text{трапец}}`,
        reason: String.raw`Понеже ъглите $\angle B + \angle C = 180^\circ$ (прилежащи при успоредни прави), долната и горната основа се продължават в прави отсечки!`,
      },
      {
        step: String.raw`**Стъпка 3 (Образуване на успоредник)**: двете фигури заедно образуват голям успоредник с основа $a + b$ и същата височина $h$.`,
        formula: String.raw`S_{\text{успоредник}} = (a + b) \cdot h`,
        reason: String.raw`И долната, и горната страна на голямата фигура имат дължина $a + b$ и са успоредни.`,
      },
      {
        step: String.raw`**Стъпка 4 (Деление на $2$)**: понеже успоредникът е съставен от два еднакви трапеца, делим лицето му на $2$.`,
        formula: String.raw`S_{\text{трапец}} = \frac{(a + b) \cdot h}{2} = \frac{a + b}{2} \cdot h`,
        reason: String.raw`Числото $m = \frac{a + b}{2}$ е точно дължината на средната отсечка на трапеца, така че $S = m \cdot h$.`,
      },
    ],
    keyProperties: [
      {
        title: 'Сравнение на диагоналите',
        formula: String.raw`d_1 = d_2 \text{ (правоъг.)},\qquad d_1 \perp d_2 \text{ (ромб)}`,
        text: String.raw`Правоъгълникът има равни диагонали, ромбът има перпендикулярни диагонали, а квадратът съчетава и двете.`,
      },
      {
        title: 'Средна основа на трапец',
        formula: String.raw`m = \frac{a + b}{2},\qquad S = m \cdot h`,
        text: String.raw`Отсечката, свързваща средите на бедрата, е успоредна на основите и равна на техния полусбор.`,
      },
      {
        title: 'Равнобедрен трапец и Питагор',
        formula: String.raw`AH = \frac{a - b}{2},\qquad c^2 = h^2 + \left(\frac{a - b}{2}\right)^2`,
        text: String.raw`Двете височини отсичат от голямата основа два еднакви правоъгълни триъгълника с катет $\frac{a-b}{2}$.`,
      },
      {
        title: 'Питагорова връзка в ромб',
        formula: String.raw`\left(\frac{d_1}{2}\right)^2 + \left(\frac{d_2}{2}\right)^2 = a^2,\qquad S = \frac{d_1 d_2}{2}`,
        text: String.raw`Диагоналите разделят ромба на четири еднакви правоъгълни триъгълника с хипотенуза страната $a$.`,
      },
    ],
    examples: [
      String.raw`**Равнобедрен трапец с Питагор**: равнобедрен трапец има основи $a = 16\text{ cm}$, $b = 10\text{ cm}$ и бедро $c = 5\text{ cm}$. Намери височината и лицето. Спускаме височината $DH$: $AH = \frac{16 - 10}{2} = 3\text{ cm}$. От правоъгълния $\triangle AHD$ по [[mathematics/geometry/euclidean/pythagorean-theorem|Питагор]] имаме $h = \sqrt{5^2 - 3^2} = 4\text{ cm}$. Лицето е $S = \frac{16 + 10}{2} \cdot 4 = 13 \cdot 4 = 52\text{ cm}^2$.`,
      String.raw`**Ромб по два диагонала**: диагоналите на ромб са $d_1 = 12\text{ cm}$ и $d_2 = 16\text{ cm}$. Намери страната и лицето му. Полудиагоналите са $6\text{ cm}$ и $8\text{ cm}$ и са перпендикулярни, затова страната е $a = \sqrt{6^2 + 8^2} = 10\text{ cm}$, а лицето е $S = \frac{12 \cdot 16}{2} = 96\text{ cm}^2$.`,
    ],
    exercises: [
      {
        question: String.raw`В равнобедрен трапец основите са $a = 18\text{ cm}$ и $b = 6\text{ cm}$, а острият ъгъл при голямата основа е $45^\circ$. Намери височината и лицето на трапеца.`,
        solution: String.raw`Спускаме височината $DH$. Отсечката $AH = \frac{18 - 6}{2} = 6\text{ cm}$. В правоъгълния $\triangle AHD$ с ъгъл $45^\circ$ катетите са равни, затова $h = AH = 6\text{ cm}$. Лицето е $S = \frac{18 + 6}{2} \cdot 6 = 12 \cdot 6 = 72\text{ cm}^2$.`,
      },
      {
        question: String.raw`Периметърът на ромб е $52\text{ cm}$, а единият му диагонал е $10\text{ cm}$. Намери другия диагонал и лицето на ромба.`,
        solution: String.raw`Страната е $a = 52 : 4 = 13\text{ cm}$, а полудиагоналът е $\frac{d_1}{2} = 5\text{ cm}$. По Питагор другият полудиагонал е $\sqrt{13^2 - 5^2} = \sqrt{169 - 25} = 12\text{ cm}$, така че $d_2 = 24\text{ cm}$. Лицето е $S = \frac{10 \cdot 24}{2} = 120\text{ cm}^2$.`,
      },
    ],
  },
  en: {
    title: 'Rectangle, Rhombus, Square & Trapezoid (Isosceles and Right)',
    history: String.raw`Beyond the general [[mathematics/geometry/euclidean/quadrilaterals|parallelogram]] lies the family of special quadrilaterals seen across architecture and engineering. Around **$450$ CE**, **Proclus** organized their hierarchy in his commentary on Euclid: add a right angle to a parallelogram to get a **rectangle**, make all sides equal to get a **rhombus**, or combine both to get a **square**. Alongside them stands the **trapezoid** with one pair of parallel bases, whose most symmetric form is the **isosceles trapezoid**.`,
    notation: [
      {
        symbol: String.raw`AB \parallel CD,\quad AD \nparallel BC`,
        meaning: String.raw`**Trapezoid $ABCD$**: $AB = a$ and $CD = b$ are the **bases**, $AD, BC$ are the **legs**, and $h$ is the height.`,
      },
      {
        symbol: String.raw`S_{\text{trapezoid}} = \frac{a + b}{2} \cdot h`,
        meaning: String.raw`**Trapezoid area**: the average of the two bases (the midsegment $m$) times the height $h$.`,
      },
      {
        symbol: String.raw`S_{\text{rhombus}} = a \cdot h = \frac{d_1 \cdot d_2}{2}`,
        meaning: String.raw`**Rhombus**: diagonals $d_1 \perp d_2$ bisect each other at right angles and bisect the vertex angles.`,
      },
      {
        symbol: String.raw`\text{Isosceles trapezoid: } AH = \frac{a - b}{2}`,
        meaning: String.raw`**Leg projection**: dropping both heights $DH$ and $CK$ splits the bottom base $a$ into $b$ plus two equal segments $\frac{a - b}{2}$.`,
      },
    ],
    axiomsAndDefinitions: String.raw`Key side, angle, and diagonal properties of the four special quadrilaterals:`,
    axiomsList: [
      String.raw`**Rectangle**: a parallelogram with four right angles. Its diagonals are **equal** ($AC = BD$) and bisect each other.`,
      String.raw`**Rhombus**: a parallelogram with four equal sides ($a$). Its diagonals are **perpendicular** ($AC \perp BD$), bisect each other, and **bisect the angles**, forming right triangles with $\left(\frac{d_1}{2}\right)^2 + \left(\frac{d_2}{2}\right)^2 = a^2$.`,
      String.raw`**Square**: both a rectangle and a rhombus. Its diagonals are **equal, perpendicular**, meet the sides at $45^\circ$, and measure $d = a\sqrt{2}$.`,
      String.raw`**Trapezoid**: a quadrilateral with one pair of parallel sides ($a \parallel b$). An **isosceles trapezoid** ($AD = BC$) has equal base angles ($\angle A = \angle B$) and equal diagonals ($AC = BD$), while a **right trapezoid** has one leg perpendicular to both bases.`,
    ],
    theorem: String.raw`**Theorem (Area of a Trapezoid by Doubling into a Parallelogram)**: the area of any trapezoid with parallel bases $a$ and $b$ and height $h$ is $S = \dfrac{a + b}{2} \cdot h$.`,
    proof: [
      {
        step: String.raw`**Step 1 (Original trapezoid $ABCD$)**: start with bases $AB = a$, $CD = b$ ($AB \parallel CD$) and height $h$.`,
        formula: String.raw`AB = a,\quad CD = b,\quad h \perp AB`,
        reason: String.raw`We want the area $S$ enclosed between the parallel bases $a$ and $b$.`,
      },
      {
        step: String.raw`**Step 2 ($180^\circ$ rotation)**: attach a congruent copy rotated by $180^\circ$ along leg $BC$.`,
        formula: String.raw`S_{\text{total}} = 2 \cdot S_{\text{trapezoid}}`,
        reason: String.raw`Because $\angle B + \angle C = 180^\circ$ (co-interior angles between parallels), the top and bottom edges align into straight segments.`,
      },
      {
        step: String.raw`**Step 3 (Parallelogram formed)**: together the two trapezoids form a parallelogram of base $a + b$ and height $h$.`,
        formula: String.raw`S_{\text{parallelogram}} = (a + b) \cdot h`,
        reason: String.raw`Both top and bottom sides have total length $a + b$ and remain parallel.`,
      },
      {
        step: String.raw`**Step 4 (Divide by $2$)**: half the parallelogram gives one trapezoid.`,
        formula: String.raw`S_{\text{trapezoid}} = \frac{(a + b) \cdot h}{2} = \frac{a + b}{2} \cdot h`,
        reason: String.raw`Since $m = \frac{a + b}{2}$ is the midsegment, the area is simply $S = m \cdot h$.`,
      },
    ],
    keyProperties: [
      {
        title: 'Diagonal comparison',
        formula: String.raw`d_1 = d_2 \text{ (rect.)},\qquad d_1 \perp d_2 \text{ (rhombus)}`,
        text: String.raw`Rectangles have equal diagonals, rhombuses have perpendicular diagonals, and squares have both.`,
      },
      {
        title: 'Trapezoid midsegment',
        formula: String.raw`m = \frac{a + b}{2},\qquad S = m \cdot h`,
        text: String.raw`The segment joining the leg midpoints is parallel to the bases and equals their average.`,
      },
      {
        title: 'Isosceles trapezoid & Pythagoras',
        formula: String.raw`AH = \frac{a - b}{2},\qquad c^2 = h^2 + \left(\frac{a - b}{2}\right)^2`,
        text: String.raw`Dropping both altitudes carves off two congruent right triangles of horizontal leg $\frac{a-b}{2}$.`,
      },
      {
        title: 'Pythagorean relation in a rhombus',
        formula: String.raw`\left(\frac{d_1}{2}\right)^2 + \left(\frac{d_2}{2}\right)^2 = a^2,\qquad S = \frac{d_1 d_2}{2}`,
        text: String.raw`The diagonals split any rhombus into four congruent right triangles with hypotenuse $a$.`,
      },
    ],
    examples: [
      String.raw`**Isosceles trapezoid via Pythagoras**: bases $a = 16\text{ cm}$, $b = 10\text{ cm}$, leg $c = 5\text{ cm}$. Dropping height $DH$ gives $AH = \frac{16 - 10}{2} = 3\text{ cm}$. By [[mathematics/geometry/euclidean/pythagorean-theorem|Pythagoras]], $h = \sqrt{5^2 - 3^2} = 4\text{ cm}$, and $S = \frac{16 + 10}{2} \cdot 4 = 52\text{ cm}^2$.`,
      String.raw`**Rhombus from diagonals**: given $d_1 = 12\text{ cm}$ and $d_2 = 16\text{ cm}$, the half-diagonals $6$ and $8$ meet at $90^\circ$, so $a = \sqrt{6^2 + 8^2} = 10\text{ cm}$ and $S = \frac{12 \cdot 16}{2} = 96\text{ cm}^2$.`,
    ],
    exercises: [
      {
        question: String.raw`An isosceles trapezoid has bases $a = 18\text{ cm}$ and $b = 6\text{ cm}$, and base angle $45^\circ$. Find its height and area.`,
        solution: String.raw`Drop height $DH$: $AH = \frac{18 - 6}{2} = 6\text{ cm}$. In right triangle $AHD$ with a $45^\circ$ angle, $h = AH = 6\text{ cm}$. Thus $S = \frac{18 + 6}{2} \cdot 6 = 72\text{ cm}^2$.`,
      },
      {
        question: String.raw`A rhombus has perimeter $52\text{ cm}$ and one diagonal $10\text{ cm}$. Find the other diagonal and the area.`,
        solution: String.raw`Each side is $a = 52 \div 4 = 13\text{ cm}$ and $\frac{d_1}{2} = 5\text{ cm}$. By Pythagoras, $\frac{d_2}{2} = \sqrt{13^2 - 5^2} = 12\text{ cm}$, so $d_2 = 24\text{ cm}$ and $S = \frac{10 \cdot 24}{2} = 120\text{ cm}^2$.`,
      },
    ],
  },
  interactive: {
    type: 'trapezoid-quad-lab',
    title: {
      bg: String.raw`Лаборатория за трапец, ромб и правоъгълник`,
      en: String.raw`Trapezoid, Rhombus & Rectangle Lab`,
    },
    intro: {
      bg: String.raw`Избери фигура (равнобедрен трапец, правоъгълен трапец или ромб) и променяй размерите, за да видиш височините, проекцията $\frac{a-b}{2}$, диагоналите и лицето на живо.`,
      en: String.raw`Switch between isosceles trapezoid, right trapezoid, and rhombus and tune the dimensions to inspect heights, projection $\frac{a - b}{2}$, diagonals, and area live.`,
    },
  },
};
