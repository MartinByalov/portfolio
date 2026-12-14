// Lesson: Metric Relations in a Circle & Power of a Point (BG + EN)
export default {
  meta: {
    id: 'metric-relations-in-circle-and-power-of-a-point',
    order: 3.7,
    year: 1826,
    yearLabel: { bg: '1826 г.', en: '1826' },
    figure: { bg: 'Якоб Щайнер', en: 'Jakob Steiner' },
    timelineNote: {
      bg: 'През 1826 г. швейцарският геометър Якоб Щайнер въвежда понятието "степен на точка спрямо окръжност" (d² - R²), обединявайки теоремите за пресичащи се хорди, секущи и допирателни.',
      en: 'In 1826, Swiss geometer Jakob Steiner introduces the "power of a point" (d² - R²), unifying Euclid’s intersecting chords, secants, and tangent-secant theorems.',
    },
    historyImage: {
      wikiTitle: 'Jakob_Steiner',
      caption: {
        bg: 'Якоб Щайнер (1796 - 1863), обединил метричните зависимости в окръжност чрез понятието степен на точка.',
        en: 'Jakob Steiner (1796 - 1863), who unified circle metric relations via the power of a point.',
      },
    },
    prerequisites: [
      'mathematics/geometry/euclidean/circle-angles-and-tangents',
      'mathematics/geometry/euclidean/inscribed-and-circumscribed-circles',
      'mathematics/geometry/euclidean/similar-triangles',
    ],
    next: [
      'mathematics/geometry/analytic/circle-equation',
      'mathematics/geometry/trigonometry/law-of-cosines-and-sines',
    ],
  },
  bg: {
    title: 'Метрични зависимости в окръжност: хорди, секущи, допирателни и степен на точка',
    history: String.raw`Ако прокараш произволна права през точка $P$, която пресича окръжност $k(O, R)$ в точките $A$ и $B$, произведението $PA \cdot PB$ **изобщо не зависи от наклона на правата**! Още Евклид доказва поотделно трите случая (пресичащи се хорди, две секущи, допирателна и секуща), използвайки [[mathematics/geometry/euclidean/circle-angles-and-tangents|вписани ъгли]] и [[mathematics/geometry/euclidean/similar-triangles|подобни триъгълници]]. През **$1826$ г.** **Якоб Щайнер** ги обединява в едно-единствено число, наречено **степен на точката $P$ спрямо окръжността**: $|OP^2 - R^2|$.`,
    notation: [
      {
        symbol: String.raw`PA \cdot PB = PC \cdot PD`,
        meaning: String.raw`**Пресичащи се хорди** (или **две секущи**): произведението от отсечките на едната хорда (секуща) е равно на произведението при другата.`,
      },
      {
        symbol: String.raw`PT^2 = PA \cdot PB`,
        meaning: String.raw`**Допирателна и секуща**: квадратът на допирателната $PT$ е равен на произведението на цялата секуща $PB$ по външната ѝ част $PA$.`,
      },
      {
        symbol: String.raw`\Pi(P) = OP^2 - R^2 = d^2 - R^2`,
        meaning: String.raw`**Степен на точка $P$**: при $d > R$ тя е $PT^2 = PA \cdot PB$, а при вътрешна точка ($d < R$) имаме $PA \cdot PB = R^2 - d^2$.`,
      },
      {
        symbol: String.raw`d = OP,\quad R = \text{радиус}`,
        meaning: String.raw`**Разстояние до центъра**: определя колко далеч е $P$ от центъра $O$ на окръжността.`,
      },
    ],
    axiomsAndDefinitions: String.raw`Трите класически метрични теореми в окръжност $k(O, R)$ са три лица на един и същ инвариант:`,
    axiomsList: [
      String.raw`**Теорема за пресичащи се хорди**: ако хордите $AB$ и $CD$ се пресичат във вътрешна точка $P$, то $PA \cdot PB = PC \cdot PD = R^2 - OP^2$.`,
      String.raw`**Теорема за две секущи**: ако от външна точка $P$ са прекарани две секущи, пресичащи окръжността съответно в $A, B$ и $C, D$, то $PA \cdot PB = PC \cdot PD = OP^2 - R^2$.`,
      String.raw`**Теорема за допирателна и секуща**: ако $PT$ е допирателна ($T \in k$), а $PAB$ е секуща, то $PT^2 = PA \cdot PB = OP^2 - R^2$.`,
      String.raw`**Внимание към отсечките при секуща**: в произведението $PA \cdot PB$ участват **външната част $PA$** и **цялата отсечка $PB = PA + AB$**, а НЕ хордата $AB$!`,
    ],
    theorem: String.raw`**Теорема (Допирателна и секуща: $PT^2 = PA \cdot PB$)**: ако от външна точка $P$ са прекарани допирателна $PT$ (с допирна точка $T$) и секуща, пресичаща окръжността в $A$ и $B$, то $PT^2 = PA \cdot PB$.`,
    proof: [
      {
        step: String.raw`**Стъпка 1 (Допълнителни хорди $TA$ и $TB$)**: построяваме хордите $TA$ и $TB$, с което получаваме два триъгълника: малкия $\triangle PTA$ и големия $\triangle PBT$.`,
        formula: String.raw`\triangle PTA,\qquad \triangle PBT`,
        reason: String.raw`Двата триъгълника споделят общия връх $P$ и имат по един връх върху окръжността ($A$ и $B$).`,
      },
      {
        step: String.raw`**Стъпка 2 (Равни ъгли от дъгата $\widehat{AT}$)**: ъгълът между допирателната $PT$ и хордата $TA$ е периферен и мери $\frac{1}{2}\widehat{AT}$, точно колкото вписания $\angle PBT$.`,
        formula: String.raw`\angle PTA = \angle PBT = \frac{1}{2}\widehat{AT}`,
        reason: String.raw`Периферният ъгъл и вписаният ъгъл, които се опират на една и съща дъга $\widehat{AT}$, са винаги равни.`,
      },
      {
        step: String.raw`**Стъпка 3 (Подобие по първи признак)**: двата триъгълника имат общ ъгъл при $P$ и равна двойка ъгли $\angle PTA = \angle PBT$.`,
        formula: String.raw`\angle P = \angle P,\quad \angle PTA = \angle PBT \implies \triangle PTA \sim \triangle PBT`,
        reason: String.raw`Внимавай за реда на върховете: на $T$ от малкия триъгълник съответства $B$ от големия, а на $A$ съответства $T$.`,
      },
      {
        step: String.raw`**Стъпка 4 (Пропорция и заключение)**: от съответните страни на подобните триъгълници получаваме точната формула.`,
        formula: String.raw`\frac{PT}{PB} = \frac{PA}{PT} \implies PT^2 = PA \cdot PB`,
        reason: String.raw`По същата логика, ако секущата минава през центъра $O$, имаме $PA = d - R$ и $PB = d + R$, така че $PT^2 = (d - R)(d + R) = d^2 - R^2$.`,
      },
    ],
    keyProperties: [
      {
        title: 'Вътрешна точка (хорди)',
        formula: String.raw`PA \cdot PB = PC \cdot PD = R^2 - d^2`,
        text: String.raw`При вътрешна точка степента $d^2 - R^2$ е отрицателна, а произведението на двете части на всяка хорда е $R^2 - d^2$.`,
      },
      {
        title: 'Външна точка (две секущи)',
        formula: String.raw`PA \cdot PB = PC \cdot PD = d^2 - R^2`,
        text: String.raw`Винаги умножавай външната част $PA$ по цялата отсечка $PB = PA + AB$.`,
      },
      {
        title: 'Допирателна и радиус',
        formula: String.raw`PT = \sqrt{d^2 - R^2},\qquad OT \perp PT`,
        text: String.raw`Допирателната е граничният случай на секуща, когато $A$ и $B$ се слеят в допирната точка $T$.`,
      },
      {
        title: 'Най-къса хорда през вътрешна точка',
        formula: String.raw`AB_{\min} = 2\sqrt{R^2 - d^2}`,
        text: String.raw`Перпендикулярната на $OP$ хорда се разполовява от $P$ ($PA = PB = \sqrt{R^2 - d^2}$) и е най-късата хорда през $P$.`,
      },
    ],
    examples: [
      String.raw`**Пресичащи се хорди**: две хорди $AB$ и $CD$ се пресичат в точка $P$, като $PA = 4\text{ cm}$, $PB = 9\text{ cm}$ и $PC = 6\text{ cm}$. Намери $PD$. От $PA \cdot PB = PC \cdot PD$ имаме $4 \cdot 9 = 6 \cdot PD \implies 36 = 6 \cdot PD \implies PD = 6\text{ cm}$.`,
      String.raw`**Допирателна и секуща**: от точка $P$ е прекарана допирателна $PT = 6\text{ cm}$ и секуща с външна част $PA = 4\text{ cm}$. Намери хордата $AB$. От $PT^2 = PA \cdot PB$ получаваме $36 = 4 \cdot PB \implies PB = 9\text{ cm}$. Следователно вътрешната хорда е $AB = PB - PA = 9 - 4 = 5\text{ cm}$.`,
    ],
    exercises: [
      {
        question: String.raw`От външна точка $P$ са прекарани две секущи $PAB$ и $PCD$, като $PA = 3\text{ cm}$, $AB = 9\text{ cm}$ и $PC = 4\text{ cm}$. Намери дължината на хордата $CD$.`,
        solution: String.raw`Първо намираме цялата първа секуща: $PB = PA + AB = 3 + 9 = 12\text{ cm}$. От $PA \cdot PB = PC \cdot PD$ имаме $3 \cdot 12 = 4 \cdot PD \implies PD = 9\text{ cm}$. Тогава $CD = PD - PC = 9 - 4 = 5\text{ cm}$.`,
      },
      {
        question: String.raw`Точка $P$ е на разстояние $d = 5\text{ cm}$ от центъра на окръжност с радиус $R = 13\text{ cm}$. През $P$ е прекарана хорда $AB$ с $PA = 8\text{ cm}$. Намери $PB$.`,
        solution: String.raw`Точката е вътре в окръжността ($d < R$). По теоремата за степен на точка $PA \cdot PB = R^2 - d^2 = 13^2 - 5^2 = 169 - 25 = 144$. Затова $8 \cdot PB = 144 \implies PB = 18\text{ cm}$.`,
      },
    ],
  },
  en: {
    title: 'Metric Relations in a Circle: Chords, Secants, Tangents & Power of a Point',
    history: String.raw`Draw any line through a fixed point $P$ meeting a circle $k(O, R)$ at $A$ and $B$: the product $PA \cdot PB$ is **completely independent of the line’s angle**! Euclid proved the three cases separately (intersecting chords, two secants, tangent and secant) using [[mathematics/geometry/euclidean/circle-angles-and-tangents|inscribed angles]] and [[mathematics/geometry/euclidean/similar-triangles|similar triangles]]. In **$1826$**, **Jakob Steiner** unified all three into one invariant called the **power of point $P$**: $|OP^2 - R^2|$.`,
    notation: [
      {
        symbol: String.raw`PA \cdot PB = PC \cdot PD`,
        meaning: String.raw`**Intersecting chords** (or **two secants**): the segment products along any two lines through $P$ are equal.`,
      },
      {
        symbol: String.raw`PT^2 = PA \cdot PB`,
        meaning: String.raw`**Tangent-secant theorem**: the squared tangent $PT^2$ equals the outer segment $PA$ times the full secant $PB$.`,
      },
      {
        symbol: String.raw`\Pi(P) = OP^2 - R^2 = d^2 - R^2`,
        meaning: String.raw`**Power of $P$**: outside ($d > R$) it equals $PT^2 = PA \cdot PB$, while inside ($d < R$) we have $PA \cdot PB = R^2 - d^2$.`,
      },
      {
        symbol: String.raw`d = OP,\quad R = \text{radius}`,
        meaning: String.raw`**Center distance**: measures how far $P$ lies from the circle’s center $O$.`,
      },
    ],
    axiomsAndDefinitions: String.raw`Three classical circle theorems are manifestations of one single invariant:`,
    axiomsList: [
      String.raw`**Intersecting chords**: if chords $AB$ and $CD$ meet at interior point $P$, then $PA \cdot PB = PC \cdot PD = R^2 - OP^2$.`,
      String.raw`**Two secants**: if two secants from exterior point $P$ hit the circle at $A, B$ and $C, D$, then $PA \cdot PB = PC \cdot PD = OP^2 - R^2$.`,
      String.raw`**Tangent and secant**: if $PT$ is tangent at $T$ and $PAB$ is a secant, then $PT^2 = PA \cdot PB = OP^2 - R^2$.`,
      String.raw`**Watch the secant segments**: the product $PA \cdot PB$ uses the **outer part $PA$** times the **whole secant $PB = PA + AB$**, NOT the chord $AB$!`,
    ],
    theorem: String.raw`**Theorem (Tangent-Secant Relation: $PT^2 = PA \cdot PB$)**: if $PT$ is tangent to a circle at $T$ and a secant through $P$ cuts the circle at $A$ and $B$, then $PT^2 = PA \cdot PB$.`,
    proof: [
      {
        step: String.raw`**Step 1 (Auxiliary chords $TA$ and $TB$)**: draw chords $TA$ and $TB$ to form two triangles: $\triangle PTA$ and $\triangle PBT$.`,
        formula: String.raw`\triangle PTA,\qquad \triangle PBT`,
        reason: String.raw`Both triangles share vertex $P$ and place one vertex on the circle ($A$ and $B$).`,
      },
      {
        step: String.raw`**Step 2 (Equal angles on arc $\widehat{AT}$)**: the tangent-chord angle $\angle PTA$ and the inscribed angle $\angle PBT$ both subtend arc $\widehat{AT}$.`,
        formula: String.raw`\angle PTA = \angle PBT = \frac{1}{2}\widehat{AT}`,
        reason: String.raw`Any tangent-chord angle equals the inscribed angle intercepting the same arc.`,
      },
      {
        step: String.raw`**Step 3 (AA similarity)**: both triangles share angle $\angle P$ and have equal angles $\angle PTA = \angle PBT$.`,
        formula: String.raw`\angle P = \angle P,\quad \angle PTA = \angle PBT \implies \triangle PTA \sim \triangle PBT`,
        reason: String.raw`Match vertices carefully: $T$ in the small triangle corresponds to $B$ in the large one, and $A$ corresponds to $T$.`,
      },
      {
        step: String.raw`**Step 4 (Ratio & conclusion)**: equate corresponding side ratios and cross-multiply.`,
        formula: String.raw`\frac{PT}{PB} = \frac{PA}{PT} \implies PT^2 = PA \cdot PB`,
        reason: String.raw`Choosing the secant through the center $O$ gives $PA = d - R$ and $PB = d + R$, yielding $PT^2 = d^2 - R^2$.`,
      },
    ],
    keyProperties: [
      {
        title: 'Interior point (chords)',
        formula: String.raw`PA \cdot PB = PC \cdot PD = R^2 - d^2`,
        text: String.raw`Inside the circle $d^2 - R^2 < 0$, and the segment product on every chord through $P$ equals $R^2 - d^2$.`,
      },
      {
        title: 'Exterior point (two secants)',
        formula: String.raw`PA \cdot PB = PC \cdot PD = d^2 - R^2`,
        text: String.raw`Always multiply the outer segment $PA$ by the entire secant $PB = PA + AB$.`,
      },
      {
        title: 'Tangent & radius',
        formula: String.raw`PT = \sqrt{d^2 - R^2},\qquad OT \perp PT`,
        text: String.raw`The tangent is the limiting case of a secant when $A$ and $B$ merge at $T$.`,
      },
      {
        title: 'Shortest chord through an interior point',
        formula: String.raw`AB_{\min} = 2\sqrt{R^2 - d^2}`,
        text: String.raw`The chord perpendicular to $OP$ is bisected at $P$ ($PA = PB = \sqrt{R^2 - d^2}$) and has minimum length.`,
      },
    ],
    examples: [
      String.raw`**Intersecting chords**: chords $AB$ and $CD$ meet at $P$ with $PA = 4$, $PB = 9$, and $PC = 6$. Then $4 \cdot 9 = 6 \cdot PD \implies PD = 6$.`,
      String.raw`**Tangent & secant**: tangent $PT = 6$ and outer secant segment $PA = 4$. From $PT^2 = PA \cdot PB$, we get $36 = 4 \cdot PB \implies PB = 9$, so the interior chord is $AB = 9 - 4 = 5$.`,
    ],
    exercises: [
      {
        question: String.raw`Two secants $PAB$ and $PCD$ leave exterior point $P$ with $PA = 3$, $AB = 9$, and $PC = 4$. Find the chord length $CD$.`,
        solution: String.raw`Full first secant: $PB = PA + AB = 12$. From $PA \cdot PB = PC \cdot PD$, we get $3 \cdot 12 = 4 \cdot PD \implies PD = 9$. Thus $CD = 9 - 4 = 5$.`,
      },
      {
        question: String.raw`Point $P$ lies at distance $d = 5$ from the center of a circle of radius $R = 13$. A chord $AB$ through $P$ has $PA = 8$. Find $PB$.`,
        solution: String.raw`Since $P$ is inside ($d < R$), $PA \cdot PB = R^2 - d^2 = 169 - 25 = 144$, so $PB = 144 / 8 = 18$.`,
      },
    ],
  },
  interactive: {
    type: 'power-of-point-lab',
    title: {
      bg: String.raw`Лаборатория за степен на точка: $PA \cdot PB = |d^2 - R^2|$`,
      en: String.raw`Power of a Point Lab: $PA \cdot PB = |d^2 - R^2|$`,
    },
    intro: {
      bg: String.raw`Премествай точката $P$ (разстоянието $d = OP$ вътре или извън окръжността) и завъртай правата под ъгъл $\varphi$, за да се увериш, че произведението $PA \cdot PB$ остава напълно постоянно.`,
      en: String.raw`Move point $P$ inside or outside the circle (distance $d = OP$) and rotate the line by angle $\varphi$ to watch $PA \cdot PB$ stay strictly invariant.`,
    },
  },
};
