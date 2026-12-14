// Lesson: Compass & Straightedge Constructions — BG + EN
export default {
  meta: {
    id: 'compass-and-straightedge-constructions',
    order: 1.75,
    year: 1797,
    yearLabel: { bg: '1797 г.', en: '1797' },
    figure: { bg: 'Лоренцо Маскерони', en: 'Lorenzo Mascheroni' },
    timelineNote: {
      bg: 'Лоренцо Маскерони доказва в „Geometria del compasso“, че всяко построение с линийка и пергел може да бъде извършено дори само с пергел.',
      en: 'Lorenzo Mascheroni proves in “Geometria del compasso” that every compass-and-straightedge construction can be accomplished using a compass alone.',
    },
    historyImage: {
      wikiTitle: 'Lorenzo_Mascheroni',
      caption: {
        bg: 'Лоренцо Маскерони (1750 - 1800), изследвал класическите геометрични построения с пергел и линийка.',
        en: 'Lorenzo Mascheroni (1750 - 1800), renowned for his work on classical Euclidean compass constructions.',
      },
    },
    prerequisites: [
      'mathematics/geometry/euclidean/lines-and-angles',
      'mathematics/geometry/euclidean/congruent-triangles',
    ],
    next: ['mathematics/geometry/euclidean/triangle-centers-and-lines'],
  },
  bg: {
    title: 'Построения с линийка и пергел (симетрала, ъглополовяща, перпендикуляр)',
    history: String.raw`В Древна Гърция геометричните построения се смятали за истинското мерило за точност: позволени са единствено **неразграфена линийка** (чертае права през две точки) и **пергел** (чертае окръжност с даден център и радиус). Всяко класическо построение (симетрала на отсечка, ъглополовяща на ъгъл, перпендикуляр, равностранен триъгълник) се доказва строго чрез [[mathematics/geometry/euclidean/congruent-triangles|признаците за еднаквост на триъгълници]]. През **$1797$ г.** италианският геометър **Лоренцо Маскерони** дори изненадва математическия свят, доказвайки, че всички точки на построенията с линийка и пергел могат да се намерят само с пергел.`,
    notation: [
      {
        symbol: String.raw`k(O,\, R)`,
        meaning: String.raw`**Окръжност (дъга)** с център точка $O$ и радиус $R$, начертана с пергела.`,
      },
      {
        symbol: String.raw`s_{AB}`,
        meaning: String.raw`**Симетрала на отсечка $AB$**: правата, перпендикулярна на $AB$, минаваща през средата $M$ на $AB$.`,
      },
      {
        symbol: String.raw`l_{\angle AOB}`,
        meaning: String.raw`**Ъглополовяща на $\angle AOB$**: лъчът, който разделя ъгъла на два равни ъгъла.`,
      },
      {
        symbol: String.raw`CD \perp AB`,
        meaning: String.raw`**Перпендикуляр**: права, сключваща прав ъгъл ($90^\circ$) с дадена права $AB$.`,
      },
    ],
    axiomsAndDefinitions: String.raw`Основните построения с линийка и пергел се свеждат до четири елементарни стъпки, които се комбинират във всяка по-сложна задача:`,
    axiomsList: [
      String.raw`**Инструменти на Евклид**: с линийка чертаем само правата през две построени точки (без измерване на сантиметри), а с пергел пренасяме равни отсечки и чертаем дъги.`,
      String.raw`**Симетрала $s_{AB}$**: чертаем две дъги с центрове $A$ и $B$ и **един и същ радиус $R > \frac{AB}{2}$**. Правата през двете им пресечни точки $P$ и $Q$ разполовява $AB$ под прав ъгъл.`,
      String.raw`**Ъглополовяща на $\angle AOB$**: засичаме раменете с дъга $k(O, r)$ в точки $M$ и $N$, после чертаем две дъги с центрове $M$ и $N$ и равен радиус. Пресечната им точка $K$ лежи на ъглополовящата $OK$.`,
      String.raw`**Ъгъл от $60^\circ$ и $90^\circ$**: две дъги $k(A, AB)$ и $k(B, AB)$ дават равностранен триъгълник ($60^\circ$), а разполовяването на $60^\circ$ дава $30^\circ$ и $15^\circ$.`,
    ],
    theorem: String.raw`**Теорема за точността на симетралата и ъглополовящата**: построената с пергел права $PQ$ през пресечните точки на $k(A, R)$ и $k(B, R)$ ($R > \frac{AB}{2}$) е точно симетралата на $AB$ ($PQ \perp AB$ и $AM = MB$), а лъчът $OK$ е точно ъглополовящата на $\angle AOB$ ($\angle AOK = \angle BOK$).`,
    proof: [
      {
        step: String.raw`**Стъпка 1 (Еднаквост на двата триъгълника при симетралата)**: по построение четириъгълникът $APBQ$ има четири равни страни $AP = BP = AQ = BQ = R$.`,
        formula: String.raw`\triangle APQ \cong \triangle BPQ \quad (\text{по III признак ССС: } AP = BP,\, AQ = BQ,\, PQ \text{ обща})`,
        reason: String.raw`От еднаквостта следва, че съответните ъгли при върха $P$ са равни: $\angle APQ = \angle BPQ$.`,
      },
      {
        step: String.raw`**Стъпка 2 (Перпендикулярност и среда $M = AB \cap PQ$)**: разглеждаме $\triangle APM$ и $\triangle BPM$.`,
        formula: String.raw`\triangle APM \cong \triangle BPM \quad (\text{по I признак СУС: } AP = BP,\, PM \text{ обща},\, \angle APM = \angle BPM)`,
        reason: String.raw`Следователно **$AM = BM$** ($M$ е средата на $AB$) и $\angle AMP = \angle BMP = \frac{180^\circ}{2} = 90^\circ$ ($PQ \perp AB$).`,
      },
      {
        step: String.raw`**Стъпка 3 (Доказателство на ъглополовящата $OK$)**: по построение $OM = ON = r$ и $MK = NK = \rho$, а отсечката $OK$ е обща.`,
        formula: String.raw`\triangle OMK \cong \triangle ONK \quad (\text{по III признак ССС})`,
        reason: String.raw`Трите страни на двата триъгълника са съответно равни, защото са радиуси на еднакви дъги.`,
      },
      {
        step: String.raw`**Стъпка 4 (Равенство на половинъглите)**: от $\triangle OMK \cong \triangle ONK$ следва равенството на съответните ъгли при $O$.`,
        formula: String.raw`\angle MOK = \angle NOK \implies OK \text{ е ъглополовяща на } \angle AOB`,
        reason: String.raw`Всяко построение с пергел превръща геометричното равенство в **ромб или делтоид** и го гарантира чрез ССС.`,
      },
    ],
    keyProperties: [
      {
        title: 'Свойство на точките от симетралата',
        formula: String.raw`X \in s_{AB} \iff XA = XB`,
        text: String.raw`Всяка точка от симетралата е равноотдалечена от краищата $A$ и $B$. Пресечната точка на трите симетрали в триъгълник е центърът на описаната окръжност.`,
      },
      {
        title: 'Свойство на точките от ъглополовящата',
        formula: String.raw`X \in l_{\angle AOB} \iff d(X, OA) = d(X, OB)`,
        text: String.raw`Всяка точка от ъглополовящата е на равни разстояния от двете рамена на ъгъла (центърът на вписаната окръжност).`,
      },
      {
        title: 'Спускане на перпендикуляр от точка P към права g',
        formula: String.raw`k(P, r) \cap g = \{A, B\} \implies s_{AB} \ni P \text{ и } s_{AB} \perp g`,
        text: String.raw`Засичаме правата $g$ с дъга от център $P$ в точки $A$ и $B$, след което построяваме симетралата на $AB$, която автоматично минава през $P$.`,
      },
      {
        title: 'Кои ъгли се строят точно?',
        formula: String.raw`60^\circ,\, 30^\circ,\, 15^\circ,\, 90^\circ,\, 45^\circ,\, 75^\circ = 45^\circ + 30^\circ`,
        text: String.raw`От равностранния триъгълник ($60^\circ$) и перпендикуляра ($90^\circ$) чрез многократно разполовяване и събиране строим всички стандартни ъгли (но не и $20^\circ$, трисекцията на $60^\circ$ е невъзможна с линийка и пергел!).`,
      },
    ],
    examples: [
      String.raw`**Построяване на ъгъл $30^\circ$ без транспортир**: чертаем отсечка $AB$ и дъгите $k(A, AB)$ и $k(B, AB)$, пресичащи се в $C$. Триъгълникът $\triangle ABC$ е равностранен, затова $\angle CAB = 60^\circ$. Построяваме ъглополовящата на $\angle CAB$ и получаваме точно **$30^\circ$**.`,
      String.raw`**Намиране на центъра на дадена окръжност**: избираме три произволни точки $A, B, C$ по окръжността и построяваме симетралите на хордите $AB$ и $BC$. Пресечната им точка $O$ е равноотдалечена от $A, B$ и $C$, следователно е **точният център** на окръжността.`,
    ],
    exercises: [
      {
        question: String.raw`Как ще построиш с линийка и пергел ъгъл точно $45^\circ$, ако разполагаш само с права $g$ и точка $O \in g$?`,
        solution: String.raw`Първо засичаме две равни отсечки $OA = OB$ върху $g$ с дъга $k(O, r)$ и построяваме симетралата на $AB$ (тя минава през $O$ и образува прав ъгъл **$90^\circ$** с $g$). След това построяваме **ъглополовящата** на правия ъгъл и получаваме точно **$45^\circ$**.`,
      },
      {
        question: String.raw`Защо при построяването на симетрала на отсечка $AB$ радиусът на пергела $R$ трябва да е строго по-голям от половината на $AB$?`,
        solution: String.raw`Ако $R < \frac{AB}{2}$, двете окръжности $k(A, R)$ и $k(B, R)$ **не се пресичат** (разстоянието между центровете е по-голямо от $R + R$). Ако $R = \frac{AB}{2}$, те само се допират в една точка $M$, която не е достатъчна, за да прокараме единствена права. При **$R > \frac{AB}{2}$** получаваме две различни пресечни точки $P$ и $Q$, определящи еднозначно симетралата.`,
      },
    ],
  },
  en: {
    title: 'Compass & Straightedge Constructions (Bisectors & Perpendiculars)',
    history: String.raw`In ancient Greece, geometric constructions were the ultimate test of precision: only an **unmarked straightedge** (drawing a line through two points) and a **compass** (drawing a circle with a given center and radius) were allowed. Every classic construction (perpendicular bisector, angle bisector, dropped perpendicular, equilateral triangle) is proved strictly via [[mathematics/geometry/euclidean/congruent-triangles|triangle congruence]]. In **$1797$**, Italian geometer **Lorenzo Mascheroni** surprised Europe by proving that every point constructible with compass and straightedge can even be found using a compass alone.`,
    notation: [
      {
        symbol: String.raw`k(O,\, R)`,
        meaning: String.raw`**Circle (arc)** centered at point $O$ with radius $R$, drawn by the compass.`,
      },
      {
        symbol: String.raw`s_{AB}`,
        meaning: String.raw`**Perpendicular bisector of segment $AB$**: the line perpendicular to $AB$ passing through its midpoint $M$.`,
      },
      {
        symbol: String.raw`l_{\angle AOB}`,
        meaning: String.raw`**Angle bisector of $\angle AOB$**: the ray dividing the angle into two congruent halves.`,
      },
      {
        symbol: String.raw`CD \perp AB`,
        meaning: String.raw`**Perpendicular line**: a line meeting $AB$ at a right angle ($90^\circ$).`,
      },
    ],
    axiomsAndDefinitions: String.raw`All Euclidean constructions reduce to four foundational moves that combine into arbitrarily rich diagrams:`,
    axiomsList: [
      String.raw`**Euclid’s two tools**: the straightedge connects two existing points (no ruler markings allowed), while the compass transfers equal lengths and draws arcs.`,
      String.raw`**Perpendicular bisector $s_{AB}$**: draw two arcs centered at $A$ and $B$ with the **same radius $R > \frac{AB}{2}$**. The line through their intersections $P$ and $Q$ bisects $AB$ at $90^\circ$.`,
      String.raw`**Angle bisector of $\angle AOB$**: mark points $M, N$ on the rays with arc $k(O, r)$, then draw two equal-radius arcs from $M$ and $N$. Their intersection $K$ defines the bisector ray $OK$.`,
      String.raw`**Constructing $60^\circ$ and $90^\circ$**: arcs $k(A, AB)$ and $k(B, AB)$ build an equilateral triangle ($60^\circ$), and bisecting $60^\circ$ gives $30^\circ$ and $15^\circ$.`,
    ],
    theorem: String.raw`**Exactness of Compass Bisectors**: the line $PQ$ joining the intersections of $k(A, R)$ and $k(B, R)$ ($R > \frac{AB}{2}$) is the exact perpendicular bisector of $AB$ ($PQ \perp AB$ and $AM = MB$), and the ray $OK$ is the exact bisector of $\angle AOB$ ($\angle AOK = \angle BOK$).`,
    proof: [
      {
        step: String.raw`**Step 1 (Congruent triangles in the bisector rhombus)**: by construction, quadrilateral $APBQ$ has four equal sides $AP = BP = AQ = BQ = R$.`,
        formula: String.raw`\triangle APQ \cong \triangle BPQ \quad (\text{SSS: } AP = BP,\, AQ = BQ,\, PQ \text{ shared})`,
        reason: String.raw`Corresponding angles at vertex $P$ are therefore equal: $\angle APQ = \angle BPQ$.`,
      },
      {
        step: String.raw`**Step 2 (Right angle & midpoint $M = AB \cap PQ$)**: compare $\triangle APM$ and $\triangle BPM$.`,
        formula: String.raw`\triangle APM \cong \triangle BPM \quad (\text{SAS: } AP = BP,\, PM \text{ shared},\, \angle APM = \angle BPM)`,
        reason: String.raw`Hence **$AM = BM$** ($M$ is the midpoint) and $\angle AMP = \angle BMP = \frac{180^\circ}{2} = 90^\circ$ ($PQ \perp AB$).`,
      },
      {
        step: String.raw`**Step 3 (Proof of the angle bisector $OK$)**: by construction, $OM = ON = r$, $MK = NK = \rho$, and $OK$ is shared.`,
        formula: String.raw`\triangle OMK \cong \triangle ONK \quad (\text{SSS congruence})`,
        reason: String.raw`All three pairs of corresponding sides match because they are radii of equal arcs.`,
      },
      {
        step: String.raw`**Step 4 (Equal half-angles)**: from $\triangle OMK \cong \triangle ONK$, the corresponding angles at $O$ coincide.`,
        formula: String.raw`\angle MOK = \angle NOK \implies OK \text{ bisects } \angle AOB`,
        reason: String.raw`Every compass construction builds a hidden **rhombus or kite** whose symmetry is locked in by SSS congruence.`,
      },
    ],
    keyProperties: [
      {
        title: 'Locus property of the perpendicular bisector',
        formula: String.raw`X \in s_{AB} \iff XA = XB`,
        text: String.raw`Every point on $s_{AB}$ is equidistant from $A$ and $B$. The three perpendicular bisectors of a triangle meet at its circumcenter.`,
      },
      {
        title: 'Locus property of the angle bisector',
        formula: String.raw`X \in l_{\angle AOB} \iff d(X, OA) = d(X, OB)`,
        text: String.raw`Every point on the angle bisector is equidistant from both rays of the angle (producing the incenter of a triangle).`,
      },
      {
        title: 'Dropping a perpendicular from point P to line g',
        formula: String.raw`k(P, r) \cap g = \{A, B\} \implies P \in s_{AB} \text{ and } s_{AB} \perp g`,
        text: String.raw`Cut line $g$ with an arc from $P$ at points $A, B$, then construct $s_{AB}$, which automatically passes through $P$.`,
      },
      {
        title: 'Standard constructible angles',
        formula: String.raw`60^\circ,\, 30^\circ,\, 15^\circ,\, 90^\circ,\, 45^\circ,\, 75^\circ = 45^\circ + 30^\circ`,
        text: String.raw`Combining $60^\circ$ and $90^\circ$ with repeated bisection builds every standard angle (yet trisecting $60^\circ$ to $20^\circ$ is algebraically impossible!).`,
      },
    ],
    examples: [
      String.raw`**Constructing a $30^\circ$ angle without a protractor**: draw segment $AB$ and arcs $k(A, AB)$ and $k(B, AB)$ meeting at $C$. Triangle $\triangle ABC$ is equilateral, so $\angle CAB = 60^\circ$. Bisecting $\angle CAB$ yields exactly **$30^\circ$**.`,
      String.raw`**Finding the center of a drawn circle**: pick any three points $A, B, C$ on the circle and construct the perpendicular bisectors of chords $AB$ and $BC$. Their intersection $O$ is equidistant from $A, B, C$, making it the **exact center**.`,
    ],
    exercises: [
      {
        question: String.raw`How do you construct an exact $45^\circ$ angle given only a line $g$ and a point $O$ on it?`,
        solution: String.raw`Mark equal segments $OA = OB$ on $g$ using arc $k(O, r)$, then construct the perpendicular bisector of $AB$, which passes through $O$ at **$90^\circ$**. Finally, construct the **angle bisector** of that right angle to obtain **$45^\circ$**.`,
      },
      {
        question: String.raw`Why must the compass radius $R$ strictly exceed half of $AB$ when constructing a perpendicular bisector?`,
        solution: String.raw`If $R < \frac{AB}{2}$, the circles $k(A, R)$ and $k(B, R)$ **do not intersect**. If $R = \frac{AB}{2}$, they touch at only a single point $M$, which cannot determine a unique line. Requiring **$R > \frac{AB}{2}$** guarantees two distinct intersections $P$ and $Q$ defining the bisector.`,
      },
    ],
  },
  interactive: {
    type: 'compass-constructions-lab',
    title: {
      bg: 'Интерактивна чертожна лаборатория: симетрала, ъглополовяща и равностранен △',
      en: 'Interactive Compass & Straightedge Lab: Bisectors & Equilateral △',
    },
    intro: {
      bg: String.raw`Избери построение (**симетрала**, **ъглополовяща** или **$60^\circ$ / равностранен триъгълник**) и плъзгай стъпките $1 \to 4$, за да проследиш дъгите на пергела, пресечните точки и скритите еднакви триъгълници.`,
      en: String.raw`Choose a construction (**perpendicular bisector**, **angle bisector**, or **$60^\circ$ equilateral triangle**) and step through stages $1 \to 4$ to inspect each compass arc and the hidden congruent triangles.`,
    },
  },
};
