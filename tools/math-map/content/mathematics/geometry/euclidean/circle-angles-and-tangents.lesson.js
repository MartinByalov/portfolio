// Lesson: Circles, Inscribed Angles, and Tangents (BG + EN, complete rigorous foundation in clear literary prose)
export default {
  meta: {
    id: 'circle-angles-and-tangents',
    order: 3.5,
    year: -275,
    yearLabel: { bg: 'ок. 275 пр.н.е.', en: 'c. 275 BCE' },
    figure: { bg: 'Евклид', en: 'Euclid' },
    timelineNote: {
      bg: 'В Книга III на „Начала“ Евклид доказва теоремата за вписания ъгъл, перпендикулярността на допирателната и свойствата на хордите.',
      en: 'In Book III of the Elements, Euclid proves the inscribed angle theorem, tangent perpendicularity, and chord laws.',
    },
    historyImage: {
      wikiTitle: 'Euclid',
      caption: {
        bg: 'Евклид от Александрия (ок. 300 пр.н.е.), посветил цялата Книга III на „Начала“ на окръжността и вписаните ъгли',
        en: 'Euclid of Alexandria (c. 300 BCE), who dedicated all of Book III of the Elements to circles and inscribed angles',
      },
    },
    prerequisites: [
      'mathematics/geometry/euclidean/lines-and-angles',
      'mathematics/geometry/euclidean/congruent-triangles',
      'mathematics/geometry/euclidean/area-and-circle',
    ],
    next: ['mathematics/geometry/euclidean/similar-triangles'],
  },
  bg: {
    title: 'Окръжност, вписани ъгли и допирателни',
    history: String.raw`Ако застанеш където и да е по ръба на кръгъл амфитеатър и погледнеш към двата края на сцената, под какъв ъгъл ще я виждаш? Удивителният отговор е **един и същ**, независимо къде по окръжността седиш. Около **$275$ г. пр.н.е.** **Евклид** посвещава цялата Книга III на своите „Начала“ на окръжността, доказвайки защо всеки **вписан ъгъл** е точно **половината** от съответния **централен ъгъл**, защо ъгълът срещу диаметъра е винаги прав (**$90^\circ$**) и защо допирателната винаги сключва прав ъгъл с радиуса в допирната точка.`,
    notation: [
      {
        symbol: String.raw`k(O, R)`,
        meaning: String.raw`Окръжност $k$ с център точката $O$ и **радиус** $R$ (всички точки на разстояние $R$ от $O$).`,
      },
      {
        symbol: String.raw`\widehat{AB}`,
        meaning: String.raw`**Дъгата** $AB$, частта от окръжността между точките $A$ и $B$, измервана в градуси чрез централния ъгъл $\angle AOB$.`,
      },
      {
        symbol: String.raw`\angle AOB`,
        meaning: String.raw`**Централен ъгъл**, връхът му е центърът $O$, а двете му рамене са радиусите $OA$ и $OB$.`,
      },
      {
        symbol: String.raw`\angle ACB`,
        meaning: String.raw`**Вписан ъгъл**, връхът $C$ лежи върху самата окръжност, а раменете му пресичат окръжността в $A$ и $B$.`,
      },
      {
        symbol: String.raw`t`,
        meaning: String.raw`**Допирателна права**, която докосва окръжността само в **една точка** $T$ ($OT \perp t$).`,
      },
      {
        symbol: String.raw`\pm`,
        meaning: String.raw`Знак „**плюс или минус**“, означава, че формулата важи със знак $+$ в единия случай и със знак $-$ в другия.`,
      },
    ],
    axiomsAndDefinitions: String.raw`Стъпвайки на [[mathematics/geometry/euclidean/lines-and-angles|ъглите в триъгълник]] и [[mathematics/geometry/euclidean/congruent-triangles|равнобедрения триъгълник]], разглеждаме права и окръжност: правата може да не докосва окръжността, да я докосва в **една точка** (**допирателна**) или да я пресича в **две точки** (**секуща**, а отсечката вътре между двете точки се нарича **хорда**). Ето четирите основни факта:`,
    axiomsList: [
      String.raw`**Централен ъгъл**: градусната мярка на централния ъгъл $\angle AOB$ е **равна** на градусната мярка на дъгата $\widehat{AB}$, към която гледа.`,
      String.raw`**Вписан ъгъл**: ъгъл $\angle ACB$ с връх $C$ върху окръжността има мярка, равна на **половината** от дъгата $\widehat{AB}$.`,
      String.raw`**Теорема на Талес**: всеки вписан ъгъл, чиито краища са двата края на **диаметър** (дъга **$180^\circ$**), е прав ъгъл (**$90^\circ$**).`,
      String.raw`**Допирателна**: допирателната $t$ в точка $T$ е **перпендикулярна** на радиуса $OT$ ($OT \perp t$), а двете допирателни отсечки от външна точка $P$ до окръжността са **равни** ($PA = PB$).`,
    ],
    theorem: String.raw`Всеки **вписан ъгъл** $\angle ACB$ в окръжност $k(O, R)$ е равен на **половината от централния ъгъл** $\angle AOB$, опиращ се на същата дъга $\widehat{AB}$: **$\angle ACB = \frac{1}{2}\angle AOB$**.`,
    proof: [
      {
        step: String.raw`Разглеждаме първо основния случай, когато едната страна на вписания ъгъл (например $CB$) е **диаметър** и минава през центъра $O$.`,
        formula: String.raw`OA = OC = R`,
        reason: String.raw`Отсечките $OA$ и $OC$ са радиуси на една и съща окръжност, затова $\triangle AOC$ е **равнобедрен**.`,
      },
      {
        step: String.raw`В [[mathematics/geometry/euclidean/congruent-triangles|равнобедрения $\triangle AOC$]] ъглите при основата са **равни**, а $\angle AOB$ е [[mathematics/geometry/euclidean/lines-and-angles|външен ъгъл]] при върха $O$.`,
        formula: String.raw`\angle OAC = \angle OCA = \beta, \qquad \angle AOB = \angle OAC + \angle OCA = 2\beta`,
        reason: String.raw`Външният ъгъл на всеки триъгълник е равен на **сбора от двата несъседни на него вътрешни ъгли**.`,
      },
      {
        step: String.raw`От $\angle AOB = 2\beta$ получаваме веднага $\beta = \frac{1}{2}\angle AOB$ за случая с диаметър.`,
        formula: String.raw`\angle ACB = \frac{1}{2}\angle AOB`,
        reason: String.raw`Разделяме двете страни на равенството на **$2$**.`,
      },
      {
        step: String.raw`За произволен вписан ъгъл $\angle ACB$ прекарваме помощния диаметър $CD$ през $O$ и прилагаме доказания случай за двете части.`,
        formula: String.raw`\angle ACB = \angle ACD \pm \angle BCD = \frac{1}{2}\angle AOD \pm \frac{1}{2}\angle BOD = \frac{1}{2}\angle AOB`,
        reason: String.raw`Когато центърът $O$ е вътре в ъгъла, събираме двете половини ($+$), когато е извън него, изваждаме ги ($-$) и винаги получаваме **$\frac{1}{2}\angle AOB$**.`,
      },
    ],
    keyProperties: [
      {
        title: 'Вписани ъгли върху една и съща дъга',
        formula: String.raw`\angle AC_1B = \angle AC_2B = \frac{1}{2}\widehat{AB}`,
        text: String.raw`Всички вписани ъгли, които гледат към една и съща дъга $\widehat{AB}$ от произволна точка на окръжността, са **напълно равни** помежду си.`,
      },
      {
        title: 'Вписан четириъгълник',
        formula: String.raw`\angle A + \angle C = \angle B + \angle D = 180^\circ`,
        text: String.raw`Когато четирите върха на четириъгълник лежат върху окръжност, срещуположните му ъгли се опират на две допълващи се дъги със сбор **$360^\circ$**, затова сборът им е **$180^\circ$**.`,
      },
      {
        title: 'Равни допирателни от външна точка',
        formula: String.raw`PA = PB, \qquad \angle APO = \angle BPO`,
        text: String.raw`Правоъгълните $\triangle OAP$ и $\triangle OBP$ са еднакви (имат равни катети $OA = OB = R$ и обща хипотенуза $OP$), затова **$PA = PB$**.`,
      },
      {
        title: 'Свойство на пресичащите се хорди',
        formula: String.raw`AP \cdot PB = CP \cdot PD`,
        text: String.raw`Когато две хорди $AB$ и $CD$ се пресичат в точка $P$ вътре в окръжността, $\triangle APC$ и $\triangle DPB$ имат равни вписани ъгли (тоест са [[mathematics/geometry/euclidean/similar-triangles|подобни триъгълници]]), откъдето $\frac{AP}{PD} = \frac{CP}{PB}$ и **$AP \cdot PB = CP \cdot PD$**.`,
      },
    ],
    examples: [
      String.raw`Ако централният ъгъл е $\angle AOB =$ **$130^\circ$**, то всеки вписан ъгъл $\angle ACB$ върху същата дъга $\widehat{AB}$ е $\frac{130^\circ}{2} =$ **$65^\circ$**.`,
      String.raw`Точка $P$ е на разстояние $OP =$ **$13$ см** от центъра на окръжност с радиус $R =$ **$5$ см**. Тъй като $OT \perp PT$, по [[mathematics/geometry/euclidean/pythagorean-theorem|Питагоровата теорема]] дължината на допирателната е $PT = \sqrt{13^2 - 5^2} = \sqrt{144} =$ **$12$ см**.`,
    ],
    exercises: [
      {
        question: String.raw`Вписаният ъгъл $\angle ACB$ е с **$38^\circ$** по-малък от централния ъгъл $\angle AOB$, който се опира на същата дъга. Намери двата ъгъла.`,
        solution: String.raw`Тъй като $\angle AOB = 2\angle ACB$, разликата им е $2\beta - \beta = \beta =$ **$38^\circ$**. Следователно $\angle ACB =$ **$38^\circ$** и $\angle AOB =$ **$76^\circ$**.`,
      },
      {
        question: String.raw`Две хорди $AB$ и $CD$ се пресичат в точка $P$ така, че $AP =$ **$6$ см**, $PB =$ **$4$ см** и $CP =$ **$3$ см**. Намери дължината на отсечката $PD$.`,
        solution: String.raw`От свойството на пресичащите се хорди $AP \cdot PB = CP \cdot PD$ имаме $6 \cdot 4 = 3 \cdot PD$, откъдето $PD = \frac{24}{3} =$ **$8$ см**.`,
      },
    ],
  },
  en: {
    title: 'Circles, Inscribed Angles, and Tangents',
    history: String.raw`If you sit anywhere along the circular rim of an amphitheater looking at the two ends of the stage, how does your viewing angle change as you move seats? Remarkably, it stays **the exact same** anywhere along the arc. Around **275 BCE**, **Euclid** devoted all of Book III of the Elements to circles, proving why every **inscribed angle** is exactly **half** the matching **central angle**, why any angle standing on a diameter is **$90^\circ$**, and why a tangent line always meets the radius at a right angle.`,
    notation: [
      {
        symbol: String.raw`k(O, R)`,
        meaning: String.raw`A **circle** $k$ centered at point $O$ with **radius** $R$ (every point at distance $R$ from $O$).`,
      },
      {
        symbol: String.raw`\widehat{AB}`,
        meaning: String.raw`Circular **arc** $AB$, the part of the circle between $A$ and $B$, measured in degrees by central angle $\angle AOB$.`,
      },
      {
        symbol: String.raw`\angle AOB`,
        meaning: String.raw`**Central angle**: its vertex sits at center $O$ and its sides are radii $OA$ and $OB$.`,
      },
      {
        symbol: String.raw`\angle ACB`,
        meaning: String.raw`**Inscribed angle**: its vertex $C$ lies directly on the circle and its sides meet the circle at $A$ and $B$.`,
      },
      {
        symbol: String.raw`t`,
        meaning: String.raw`**Tangent line** touching the circle at **one single point** $T$ ($OT \perp t$).`,
      },
      {
        symbol: String.raw`\pm`,
        meaning: String.raw`Sign "**plus or minus**", indicates adding ($+$) in one configuration and subtracting ($-$) in the other.`,
      },
    ],
    axiomsAndDefinitions: String.raw`Building on [[mathematics/geometry/euclidean/lines-and-angles|triangle angles]] and [[mathematics/geometry/euclidean/congruent-triangles|isosceles triangles]], a straight line can miss a circle, touch it at **one point** (a **tangent**), or cross it at **two points** (a **secant**, whose inner segment is called a **chord**). Four core rules follow:`,
    axiomsList: [
      String.raw`**Central angle**: the degree measure of central angle $\angle AOB$ **equals** the degree measure of its intercepted arc $\widehat{AB}$.`,
      String.raw`**Inscribed angle**: an angle $\angle ACB$ with vertex $C$ on the circle equals **half** the measure of arc $\widehat{AB}$.`,
      String.raw`**Thales’ theorem**: every inscribed angle spanning a **diameter** (**$180^\circ$** arc) is a right angle (**$90^\circ$**).`,
      String.raw`**Tangent property**: tangent $t$ at point $T$ is **perpendicular** to radius $OT$ ($OT \perp t$), and two tangent segments from an outside point $P$ are **equal** ($PA = PB$).`,
    ],
    theorem: String.raw`Every **inscribed angle** $\angle ACB$ in circle $k(O, R)$ equals **half the central angle** $\angle AOB$ subtending the same arc $\widehat{AB}$: **$\angle ACB = \frac{1}{2}\angle AOB$**.`,
    proof: [
      {
        step: String.raw`Start with the core case where one side of the inscribed angle (say $CB$) is a **diameter** passing through center $O$.`,
        formula: String.raw`OA = OC = R`,
        reason: String.raw`Segments $OA$ and $OC$ are both radii of the circle, making $\triangle AOC$ **isosceles**.`,
      },
      {
        step: String.raw`In [[mathematics/geometry/euclidean/congruent-triangles|isosceles $\triangle AOC$]], the base angles are **equal** and $\angle AOB$ is the [[mathematics/geometry/euclidean/lines-and-angles|exterior angle]] at $O$.`,
        formula: String.raw`\angle OAC = \angle OCA = \beta, \qquad \angle AOB = \angle OAC + \angle OCA = 2\beta`,
        reason: String.raw`An exterior angle of any triangle equals the **sum of the two non-adjacent interior angles**.`,
      },
      {
        step: String.raw`Dividing $\angle AOB = 2\beta$ by **$2$** immediately proves the diameter case.`,
        formula: String.raw`\angle ACB = \frac{1}{2}\angle AOB`,
        reason: String.raw`Both sides are divided by **$2$**.`,
      },
      {
        step: String.raw`For any general inscribed angle $\angle ACB$, draw diameter $CD$ through $O$ and apply the diameter case to the two pieces.`,
        formula: String.raw`\angle ACB = \angle ACD \pm \angle BCD = \frac{1}{2}\angle AOD \pm \frac{1}{2}\angle BOD = \frac{1}{2}\angle AOB`,
        reason: String.raw`Adding ($+$ when $O$ lies inside) or subtracting ($-$ when $O$ lies outside) always produces **$\frac{1}{2}\angle AOB$**.`,
      },
    ],
    keyProperties: [
      {
        title: 'Inscribed angles on the same arc',
        formula: String.raw`\angle AC_1B = \angle AC_2B = \frac{1}{2}\widehat{AB}`,
        text: String.raw`Every inscribed angle viewing the same arc $\widehat{AB}$ from anywhere else on the circle has the **exact same measure**.`,
      },
      {
        title: 'Cyclic quadrilateral angles',
        formula: String.raw`\angle A + \angle C = \angle B + \angle D = 180^\circ`,
        text: String.raw`When all four corners of a quadrilateral lie on a circle, opposite angles face two arcs adding up to **$360^\circ$**, so those angles sum to **$180^\circ$**.`,
      },
      {
        title: 'Equal tangents from an outside point',
        formula: String.raw`PA = PB, \qquad \angle APO = \angle BPO`,
        text: String.raw`Right triangles $\triangle OAP$ and $\triangle OBP$ share hypotenuse $OP$ and have equal legs $OA = OB = R$, so they are congruent and **$PA = PB$**.`,
      },
      {
        title: 'Intersecting chords theorem',
        formula: String.raw`AP \cdot PB = CP \cdot PD`,
        text: String.raw`When chords $AB$ and $CD$ cross at interior point $P$, equal inscribed angles make $\triangle APC$ and $\triangle DPB$ [[mathematics/geometry/euclidean/similar-triangles|similar triangles]], so $\frac{AP}{PD} = \frac{CP}{PB}$ and **$AP \cdot PB = CP \cdot PD$**.`,
      },
    ],
    examples: [
      String.raw`If central angle $\angle AOB =$ **$130^\circ$**, then every inscribed angle $\angle ACB$ subtending arc $\widehat{AB}$ equals $\frac{130^\circ}{2} =$ **$65^\circ$**.`,
      String.raw`Point $P$ sits at distance $OP =$ **$13\text{ cm}$** from the center of a circle with radius $R =$ **$5\text{ cm}$**. Since $OT \perp PT$, the [[mathematics/geometry/euclidean/pythagorean-theorem|Pythagorean theorem]] gives tangent length $PT = \sqrt{13^2 - 5^2} =$ **$12\text{ cm}$**.`,
    ],
    exercises: [
      {
        question: String.raw`An inscribed angle $\angle ACB$ is **$38^\circ$** smaller than the central angle $\angle AOB$ on the same arc. Find both angles.`,
        solution: String.raw`Since $\angle AOB = 2\angle ACB$, their difference is $2\beta - \beta = \beta =$ **$38^\circ$**. Hence $\angle ACB =$ **$38^\circ$** and $\angle AOB =$ **$76^\circ$**.`,
      },
      {
        question: String.raw`Chords $AB$ and $CD$ intersect at point $P$ with $AP =$ **$6\text{ cm}$**, $PB =$ **$4\text{ cm}$**, and $CP =$ **$3\text{ cm}$**. Find $PD$.`,
        solution: String.raw`By the intersecting chords theorem, $6 \cdot 4 = 3 \cdot PD$, giving $PD = \frac{24}{3} =$ **$8\text{ cm}$**.`,
      },
    ],
  },
  interactive: {
    type: 'circle-angles-lab',
    title: {
      bg: 'Централен и вписан ъгъл върху една дъга (β = α / 2)',
      en: 'Central and inscribed angles on the same arc (β = α / 2)',
    },
    intro: {
      bg: String.raw`Променяй централния ъгъл $\alpha = \angle AOB$, за да наблюдаваш как вписаният ъгъл $\beta = \angle ACB$ винаги остава точно $\frac{\alpha}{2}$, а при $\alpha = 180^\circ$ става прав ($90^\circ$).`,
      en: String.raw`Adjust the central angle $\alpha = \angle AOB$ to watch the inscribed angle $\beta = \angle ACB$ stay locked at $\frac{\alpha}{2}$, becoming a $90^\circ$ right angle when $\alpha = 180^\circ$.`,
    },
  },
};
