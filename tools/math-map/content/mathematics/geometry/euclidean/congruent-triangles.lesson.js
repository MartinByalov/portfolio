// Lesson: Congruent Triangles and Congruence Criteria (BG + EN, complete rigorous foundation in clear literary prose)
export default {
  meta: {
    id: 'congruent-triangles',
    order: 1.5,
    year: -298,
    yearLabel: { bg: 'ок. 298 пр.н.е.', en: 'c. 298 BCE' },
    figure: { bg: 'Евклид', en: 'Euclid' },
    timelineNote: {
      bg: 'Евклид формулира трите основни признака за еднаквост на триъгълници в Книга I на „Начала“.',
      en: 'Euclid proves the core triangle congruence criteria in Book I of the Elements.',
    },
    historyImage: {
      wikiTitle: 'Euclid',
      caption: {
        bg: 'Евклид от Александрия (ок. 300 пр.н.е.), систематизирал признаците за еднаквост на триъгълници',
        en: 'Euclid of Alexandria (c. 300 BCE), who systematized triangle congruence criteria',
      },
    },
    prerequisites: ['mathematics/geometry/euclidean/lines-and-angles'],
    next: ['mathematics/geometry/euclidean/pythagorean-theorem'],
  },
  bg: {
    title: 'Еднакви триъгълници и признаци за еднаквост',
    history: String.raw`Ако строиш мост от стоманени пръти, защо инженерите винаги сглобяват конструкцията от **триъгълници**, а не от правоъгълници? Защото четири пръта, съединени с панти, могат лесно да се наклонят и деформират, докато **три пръта** с фиксирани дължини образуват единствена, напълно неподвижна форма. Около **$298$ г. пр.н.е.** **Евклид** превръща това свойство в основа на геометрията: той доказва, че не е нужно да проверяваме всички **шест** елемента на два триъгълника, за да сме сигурни, че съвпадат, достатъчни са само **три** правилно подбрани елемента.`,
    notation: [
      {
        symbol: String.raw`\triangle ABC`,
        meaning: String.raw`Триъгълник с върхове точките $A$, $B$ и $C$ и страни отсечките $AB$, $BC$ и $CA$.`,
      },
      {
        symbol: String.raw`\cong`,
        meaning: String.raw`Знак за **еднаквост**: $\triangle ABC \cong \triangle A'B'C'$ означава, че единият триъгълник съвпада напълно с другия при преместване и налагане.`,
      },
      {
        symbol: String.raw`AB = A'B'`,
        meaning: String.raw`Равенство на **съответни страни** (редът на буквите в записа на еднаквостта показва кой връх и коя страна на кого отговаря).`,
      },
      {
        symbol: String.raw`\iff`,
        meaning: String.raw`Чете се „**тогава и само тогава, когато**“ и означава, че двете твърдения са взаимно равносилни в двете посоки.`,
      },
      {
        symbol: String.raw`s_{AB}`,
        meaning: String.raw`**Симетрала** на отсечката $AB$, правата, която минава през средата на $AB$ под прав ъгъл ($90^\circ$).`,
      },
      {
        symbol: String.raw`|a - b|`,
        meaning: String.raw`Положителната **разлика** между две дължини $a$ и $b$ (по-голямата минус по-малката), без значение коя е написана първа.`,
      },
    ],
    axiomsAndDefinitions: String.raw`След като вече познаваме [[mathematics/geometry/euclidean/lines-and-angles|ъглите в триъгълника и правите линии]], казваме, че два триъгълника са **еднакви**, ако при преместване, завъртане или обръщане единият съвпада напълно с другия. Ето основните понятия и **трите признака** за еднаквост:`,
    axiomsList: [
      String.raw`**Равнобедрен триъгълник и основни отсечки**: триъгълник с две равни страни $CA = CB$ (**бедра**) и трета страна $AB$ (**основа**) е равнобедрен. **Ъглополовящата** дели ъгъла на две равни половини, **медианата** свързва връх със средата на срещуположната страна, а **височината** се спуска от връх под прав ъгъл ($90^\circ$) към срещуположната страна.`,
      String.raw`**Първи признак (две страни и ъгъл между тях)**: ако $AB = A'B'$, $AC = A'C'$ и заключеният между тях ъгъл $\angle A = \angle A'$, то $\triangle ABC \cong \triangle A'B'C'$.`,
      String.raw`**Втори признак (страна и два прилежащи ъгъла)**: ако $AB = A'B'$ и ъглите в двата края на страната са равни ($\angle A = \angle A'$ и $\angle B = \angle B'$), то $\triangle ABC \cong \triangle A'B'C'$.`,
      String.raw`**Трети признак (три страни)**: ако $AB = A'B'$, $BC = B'C'$ и $CA = C'A'$, то триъгълниците имат напълно еднакви форми и $\triangle ABC \cong \triangle A'B'C'$.`,
    ],
    theorem: String.raw`Във всеки **равнобедрен триъгълник** $\triangle ABC$ с бедра $CA = CB$ **ъглите при основата са равни** ($\angle A = \angle B$), а **ъглополовящата** $CD$ към основата е едновременно **медиана** и **височина**.`,
    proof: [
      {
        step: String.raw`Прекарваме **ъглополовящата** $CD$ на ъгъла при върха $C$, където точката $D$ лежи върху основата $AB$.`,
        formula: String.raw`\angle ACD = \angle BCD`,
        reason: String.raw`По определение ъглополовящата разделя ъгъла $\angle ACB$ на две напълно **равни части**.`,
      },
      {
        step: String.raw`Сравняваме двата по-малки триъгълника $\triangle ACD$ и $\triangle BCD$.`,
        formula: String.raw`CA = CB, \qquad CD = CD, \qquad \angle ACD = \angle BCD`,
        reason: String.raw`Бедрата $CA$ и $CB$ са равни по условие, отсечката $CD$ е **обща страна**, а ъглите между тези две двойки страни са равни.`,
      },
      {
        step: String.raw`Прилагаме **Първия признак за еднаквост** (две страни и ъгъл между тях) за $\triangle ACD$ и $\triangle BCD$.`,
        formula: String.raw`\triangle ACD \cong \triangle BCD`,
        reason: String.raw`Двата триъгълника съвпадат напълно, затова всичките им **съответни страни и ъгли са равни**.`,
      },
      {
        step: String.raw`От еднаквостта получаваме едновременно и трите твърдения на теоремата.`,
        formula: String.raw`\angle A = \angle B, \qquad AD = BD, \qquad \angle ADC = \angle BDC = 90^\circ`,
        reason: String.raw`Получаваме $\angle A = \angle B$ и $AD = BD$ ($CD$ е медиана). Равните [[mathematics/geometry/euclidean/lines-and-angles|съседни ъгли]] $\angle ADC$ и $\angle BDC$ имат сбор **$180^\circ$**, затова всеки от тях е **$90^\circ$** ($CD$ е височина).`,
      },
    ],
    keyProperties: [
      {
        title: 'Срещу равни страни лежат равни ъгли',
        formula: String.raw`CA = CB \iff \angle A = \angle B`,
        text: String.raw`Това важи и в двете посоки: ако два ъгъла в триъгълник са равни, триъгълникът задължително е **равнобедрен**.`,
      },
      {
        title: 'Неравенство на триъгълника',
        formula: String.raw`|a - b| < c < a + b`,
        text: String.raw`Три отсечки с дължини $a$, $b$ и $c$ могат да се докоснат в триъгълник само ако всяка страна е по-малка от **сбора на другите две** (и по-голяма от разликата им).`,
      },
      {
        title: 'Симетрала на отсечка',
        formula: String.raw`M \in s_{AB} \iff MA = MB`,
        text: String.raw`Всяка точка $M$ от перпендикуляра през средата на отсечка $AB$ се намира на **едно и също разстояние** от краищата $A$ и $B$.`,
      },
      {
        title: 'Защо две страни и неключен ъгъл не са достатъчни',
        formula: String.raw`\text{При остър неключен ъгъл са възможни } 2 \text{ триъгълника}`,
        text: String.raw`Ако известният ъгъл **не лежи между** двете дадени страни, понякога по-късата страна може да се наклони на две места и да образува **два различни триъгълника** (изключение прави правият ъгъл от **$90^\circ$**).`,
      },
    ],
    examples: [
      String.raw`Триъгълниците $\triangle ABC$ и $\triangle DEF$ имат $AB = DE =$ **$6$ см**, $AC = DF =$ **$8$ см** и $\angle A = \angle D =$ **$50^\circ$**. По **Първия признак** $\triangle ABC \cong \triangle DEF$, затова и третите им страни $BC$ и $EF$ са **равни**.`,
      String.raw`Могат ли отсечки с дължини **$4$ см**, **$5$ см** и **$10$ см** да образуват триъгълник? Проверяваме: $4 + 5 =$ **$9 < 10$**, затова отговорът е **не**, краищата не могат да се докоснат.`,
    ],
    exercises: [
      {
        question: String.raw`В равнобедрен триъгълник $\triangle ABC$ ($CA = CB$) ъгълът при върха $C$ е **$40^\circ$**. Намери ъглите $\angle A$ и $\angle B$ при основата.`,
        solution: String.raw`Сборът на ъглите е **$180^\circ$** и $\angle A = \angle B$, затова $\angle A = \angle B = \frac{180^\circ - 40^\circ}{2} =$ **$70^\circ$**.`,
      },
      {
        question: String.raw`Две отсечки $AB$ и $CD$ се пресичат в общата си среда $O$. Докажи, че $AC = BD$.`,
        solution: String.raw`В $\triangle AOC$ и $\triangle BOD$ имаме $OA = OB$, $OC = OD$ и равните [[mathematics/geometry/euclidean/lines-and-angles|връхни ъгли]] $\angle AOC = \angle BOD$. По **Първия признак** $\triangle AOC \cong \triangle BOD$, откъдето **$AC = BD$**.`,
      },
    ],
  },
  en: {
    title: 'Congruent Triangles and Congruence Criteria',
    history: String.raw`When engineers build a steel bridge, why do they truss it out of **triangles** instead of rectangles? Four hinged bars can lean and collapse, whereas **three bars** of fixed length lock into a single rigid shape. Around **298 BCE** **Euclid** turned this rigidity into a pillar of geometry: he proved that you never need to measure all **six** parts of two triangles to confirm they match, just **three** well-chosen measurements lock down the whole triangle.`,
    notation: [
      {
        symbol: String.raw`\triangle ABC`,
        meaning: String.raw`Triangle with vertices $A$, $B$, and $C$ and sides formed by segments $AB$, $BC$, and $CA$.`,
      },
      {
        symbol: String.raw`\cong`,
        meaning: String.raw`Sign for **congruence**: $\triangle ABC \cong \triangle A'B'C'$ means one triangle matches the other completely under rigid motion.`,
      },
      {
        symbol: String.raw`AB = A'B'`,
        meaning: String.raw`Equality of **corresponding sides** (vertex order in the congruence statement shows which parts pair up).`,
      },
      {
        symbol: String.raw`\iff`,
        meaning: String.raw`Read "**if and only if**", meaning both statements imply each other in both directions.`,
      },
      {
        symbol: String.raw`s_{AB}`,
        meaning: String.raw`The **perpendicular bisector** of segment $AB$, the line passing through the midpoint of $AB$ at a $90^\circ$ angle.`,
      },
      {
        symbol: String.raw`|a - b|`,
        meaning: String.raw`The nonnegative **difference** between two lengths $a$ and $b$ (longer minus shorter), regardless of which is written first.`,
      },
    ],
    axiomsAndDefinitions: String.raw`Building on [[mathematics/geometry/euclidean/lines-and-angles|triangle angles and straight lines]], two triangles are **congruent** when sliding, rotating, or flipping one places it directly on top of the other. Here are the key segments and the **three congruence criteria**:`,
    axiomsList: [
      String.raw`**Isosceles triangle and key segments**: a triangle with two equal legs $CA = CB$ and third side $AB$ (the **base**) is **isosceles**. An **angle bisector** cuts an angle in half, a **median** joins a vertex to the opposite midpoint, and an **altitude** drops from a vertex at **$90^\circ$** to the opposite side.`,
      String.raw`**SAS Criterion (two sides and included angle)**: if $AB = A'B'$, $AC = A'C'$, and the angle between them satisfies $\angle A = \angle A'$, then $\triangle ABC \cong \triangle A'B'C'$.`,
      String.raw`**ASA Criterion (one side and two adjacent angles)**: if $AB = A'B'$ and the angles at both ends match ($\angle A = \angle A'$ and $\angle B = \angle B'$), then $\triangle ABC \cong \triangle A'B'C'$.`,
      String.raw`**SSS Criterion (all three sides)**: if $AB = A'B'$, $BC = B'C'$, and $CA = C'A'$, then $\triangle ABC \cong \triangle A'B'C'$.`,
    ],
    theorem: String.raw`In any **isosceles triangle** $\triangle ABC$ with equal legs $CA = CB$, the **base angles are equal** ($\angle A = \angle B$), and the **angle bisector** $CD$ from vertex $C$ is simultaneously the **median** and the **altitude** to base $AB$.`,
    proof: [
      {
        step: String.raw`Draw the **angle bisector** $CD$ of vertex angle $C$, meeting base $AB$ at point $D$.`,
        formula: String.raw`\angle ACD = \angle BCD`,
        reason: String.raw`By definition, an angle bisector splits $\angle ACB$ into two **equal halves**.`,
      },
      {
        step: String.raw`Compare the two smaller triangles $\triangle ACD$ and $\triangle BCD$.`,
        formula: String.raw`CA = CB, \qquad CD = CD, \qquad \angle ACD = \angle BCD`,
        reason: String.raw`Legs $CA$ and $CB$ are equal by hypothesis, segment $CD$ is a **shared side**, and the included angles match.`,
      },
      {
        step: String.raw`Apply the **SAS congruence criterion** to $\triangle ACD$ and $\triangle BCD$.`,
        formula: String.raw`\triangle ACD \cong \triangle BCD`,
        reason: String.raw`Because two pairs of sides and their included angle match, all **corresponding parts are equal**.`,
      },
      {
        step: String.raw`Read off all three conclusions directly from congruence.`,
        formula: String.raw`\angle A = \angle B, \qquad AD = BD, \qquad \angle ADC = \angle BDC = 90^\circ`,
        reason: String.raw`Congruence gives $\angle A = \angle B$ and $AD = BD$ ($CD$ is a median). Equal [[mathematics/geometry/euclidean/lines-and-angles|supplementary angles]] $\angle ADC$ and $\angle BDC$ sum to **$180^\circ$**, so each equals **$90^\circ$** ($CD$ is an altitude).`,
      },
    ],
    keyProperties: [
      {
        title: 'Equal sides face equal angles',
        formula: String.raw`CA = CB \iff \angle A = \angle B`,
        text: String.raw`This works both ways: if two angles of a triangle are equal, the triangle must be **isosceles**.`,
      },
      {
        title: 'Triangle inequality',
        formula: String.raw`|a - b| < c < a + b`,
        text: String.raw`Three segments of lengths $a$, $b$, and $c$ can close into a triangle only when each side is strictly shorter than the **sum of the other two** (and longer than their difference).`,
      },
      {
        title: 'Perpendicular bisector locus',
        formula: String.raw`M \in s_{AB} \iff MA = MB`,
        text: String.raw`Every point $M$ on the perpendicular through the midpoint of $AB$ sits at the **exact same distance** from endpoints $A$ and $B$.`,
      },
      {
        title: 'Why two sides and a non-included angle fall short',
        formula: String.raw`\text{An acute non-included angle can allow } 2 \text{ triangles}`,
        text: String.raw`When the known angle does **not** lie between the two given sides, swinging the shorter side can create **two distinct triangles** (unless the angle is **$90^\circ$**).`,
      },
    ],
    examples: [
      String.raw`Triangles $\triangle ABC$ and $\triangle DEF$ satisfy $AB = DE =$ **$6\text{ cm}$**, $AC = DF =$ **$8\text{ cm}$**, and $\angle A = \angle D =$ **$50^\circ$**. By **SAS**, $\triangle ABC \cong \triangle DEF$, so $BC = EF$ as well.`,
      String.raw`Can segments of lengths **$4\text{ cm}$**, **$5\text{ cm}$**, and **$10\text{ cm}$** form a triangle? Check $4 + 5 =$ **$9 < 10$**: **no**, the shorter segments cannot meet.`,
    ],
    exercises: [
      {
        question: String.raw`In isosceles triangle $\triangle ABC$ ($CA = CB$), the apex angle is $\angle C =$ **$40^\circ$**. Find the base angles $\angle A$ and $\angle B$.`,
        solution: String.raw`Angles sum to **$180^\circ$** and $\angle A = \angle B$, so $\angle A = \angle B = \frac{180^\circ - 40^\circ}{2} =$ **$70^\circ$**.`,
      },
      {
        question: String.raw`Two segments $AB$ and $CD$ intersect at their shared midpoint $O$. Prove that $AC = BD$.`,
        solution: String.raw`In $\triangle AOC$ and $\triangle BOD$, we have $OA = OB$, $OC = OD$, and equal [[mathematics/geometry/euclidean/lines-and-angles|vertical angles]] $\angle AOC = \angle BOD$. By **SAS**, $\triangle AOC \cong \triangle BOD$, giving **$AC = BD$**.`,
      },
    ],
  },
  interactive: {
    type: 'congruent-triangles-lab',
    title: {
      bg: 'Лаборатория за еднаквост (I признак СУС): две страни и ъгъл между тях',
      en: 'Triangle congruence lab (SAS): two sides and their included angle',
    },
    intro: {
      bg: String.raw`Задай две страни $a$ и $b$ и ъгъла $\gamma$ между тях, за да видиш как двата триъгълника (единият завъртян) автоматично имат напълно еднаква трета страна $c$, периметър и лице.`,
      en: String.raw`Set two sides $a$ and $b$ and their included angle $\gamma$ to see how both triangles (one rotated) automatically share the exact same third side $c$, perimeter, and area.`,
    },
  },
};
