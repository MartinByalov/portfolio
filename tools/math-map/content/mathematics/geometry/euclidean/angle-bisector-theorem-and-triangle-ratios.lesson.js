// Lesson: Angle Bisector Theorem & Median/Bisector Formulas (BG + EN)
export default {
  meta: {
    id: 'angle-bisector-theorem-and-triangle-ratios',
    order: 4.1,
    year: -295,
    yearLabel: { bg: 'ок. 295 пр.н.е.', en: 'c. 295 BCE' },
    figure: { bg: 'Евклид и Аполоний Пергски', en: 'Euclid & Apollonius of Perga' },
    timelineNote: {
      bg: 'В Книга VI на „Елементи“ Евклид доказва теоремата за ъглополовящата, а Аполоний извежда формулата за дължината на медианата.',
      en: 'In Book VI of the Elements Euclid proves the Angle Bisector Theorem, and Apollonius derives the median length formula.',
    },
    historyImage: {
      wikiTitle: 'Apollonius_of_Perga',
      caption: {
        bg: 'Аполоний Пергски (ок. 240 - 190 пр.н.е.), формулирал теоремата за дължината на медианата в триъгълника.',
        en: 'Apollonius of Perga (c. 240 - 190 BCE), who formulated the theorem for the length of a triangle median.',
      },
    },
    prerequisites: [
      'mathematics/geometry/euclidean/similar-triangles',
      'mathematics/geometry/euclidean/thales-theorem-and-midsegment',
      'mathematics/geometry/euclidean/triangle-centers-and-lines',
    ],
    next: [
      'mathematics/geometry/trigonometry/law-of-cosines-and-sines',
      'mathematics/geometry/euclidean/metric-relations-in-circle-and-power-of-a-point',
    ],
  },
  bg: {
    title: 'Свойство на ъглополовящата в триъгълник и формули за медиана и ъглополовяща',
    history: String.raw`В [[mathematics/geometry/euclidean/triangle-centers-and-lines|урока за забележителните линии]] видяхме къде се пресичат медианите и ъглополовящите. Но **на какви отсечки** ъглополовящата разделя срещуположната страна и **колко точно са дълги** самите медиана и ъглополовяща? Около **$295$ г. пр.н.е.** **Евклид** (Книга VI, Предложение 3) доказва знаменитото **свойство на ъглополовящата** чрез [[mathematics/geometry/euclidean/thales-theorem-and-midsegment|теоремата на Талес]], а по-късно **Аполоний Пергски** намира точната формула за дължината на медианата $m_c$ чрез трите страни $a, b, c$.`,
    notation: [
      {
        symbol: String.raw`\frac{AD}{DB} = \frac{CA}{CB} = \frac{b}{a}`,
        meaning: String.raw`**Свойство на ъглополовящата** $CD$ ($\angle ACD = \angle BCD$): дели срещуположната страна $AB = c$ в отношение, равно на прилежащите страни $b$ и $a$.`,
      },
      {
        symbol: String.raw`m = \frac{bc}{a+b}, \quad n = \frac{ac}{a+b}`,
        meaning: String.raw`**Дължините на двете части** $m = AD$ и $n = DB$, на които ъглополовящата $l_c$ разделя страната $c$.`,
      },
      {
        symbol: String.raw`l_c^2 = a \cdot b - m \cdot n`,
        meaning: String.raw`**Дължина на ъглополовящата** $l_c = CD$ към страната $c$, изразена чрез страните $a, b$ и отсечките $m, n$.`,
      },
      {
        symbol: String.raw`m_c = \frac{1}{2}\sqrt{2a^2 + 2b^2 - c^2}`,
        meaning: String.raw`**Формула на Аполоний за медианата** $m_c = CM$ към страната $c$ ($AM = MB = c/2$).`,
      },
    ],
    axiomsAndDefinitions: String.raw`Трите основни метрични инструмента за вътрешни отсечки в произволен триъгълник $ABC$ със страни $a = BC, b = CA, c = AB$:`,
    axiomsList: [
      String.raw`**Вътрешна ъглополовяща $CD$**: разделя страната $AB$ на отсечки, пропорционални на прилежащите страни: $\frac{AD}{DB} = \frac{b}{a}$.`,
      String.raw`**Формула за дължината на ъглополовящата**: $l_c = \sqrt{ab - mn}$, където $m = AD$ и $n = DB$ са частите от страната $c$.`,
      String.raw`**Формула на Аполоний за медианата**: $4m_c^2 = 2a^2 + 2b^2 - c^2$ (еквивалентна на правилото на успоредника $d_1^2 + d_2^2 = 2a^2 + 2b^2$!).`,
      String.raw`**Медиана в правоъгълен триъгълник**: при $a^2 + b^2 = c^2$ формулата на Аполоний дава $m_c = \frac{1}{2}\sqrt{2c^2 - c^2} = \frac{c}{2}$!`,
    ],
    theorem: String.raw`**Теорема (Свойство на ъглополовящата, Евклид VI.3)**: вътрешната ъглополовяща $CD$ на ъгъл $C$ в триъгълника $ABC$ разделя срещуположната страна $AB$ на отсечки $AD$ и $DB$, чието отношение е равно на отношението на прилежащите страни: $\frac{AD}{DB} = \frac{CA}{CB}$.`,
    proof: [
      {
        step: String.raw`**Стъпка 1 (Дадено)**: в $\triangle ABC$ отсечката $CD$ е ъглополовяща на $\angle C$, т.е. $\angle ACD = \angle BCD = \gamma/2$.`,
        formula: String.raw`\angle 1 = \angle 2 = \frac{\gamma}{2}`,
        reason: String.raw`Искаме да свържем отношението $\frac{AD}{DB}$ с дължините на страните $CA = b$ и $CB = a$.`,
      },
      {
        step: String.raw`**Стъпка 2 (Допълнително построение)**: през върха $B$ прекарваме права $BE$, успоредна на ъглополовящата $CD$, която пресича продължението на $AC$ в точка $E$.`,
        formula: String.raw`BE \parallel CD, \qquad E = AC \cap BE`,
        reason: String.raw`Успоредната права създава конфигурация за теоремата на Талес и равни ъгли при пресичане.`,
      },
      {
        step: String.raw`**Стъпка 3 (Равнобедрен $\triangle CBE$)**: от $CD \parallel BE$ имаме съответни ъгли $\angle 1 = \angle CEB$ и кръстни ъгли $\angle 2 = \angle CBE$.`,
        formula: String.raw`\angle CEB = \angle 1 = \angle 2 = \angle CBE \implies CE = CB = a`,
        reason: String.raw`Триъгълникът $CBE$ има два равни ъгъла при основата $BE$, следователно е равнобедрен с $CE = CB$.`,
      },
      {
        step: String.raw`**Стъпка 4 (Теорема на Талес в $\triangle ABE$)**: тъй като $CD \parallel BE$, прилагаме Талес за страните $AE$ и $AB$ и заместваме $CE = CB$.`,
        formula: String.raw`\frac{AD}{DB} = \frac{AC}{CE} = \frac{AC}{CB} = \frac{b}{a}`,
        reason: String.raw`Свойството на ъглополовящата е доказано строго с едно-единствено успоредно построение!`,
      },
    ],
    keyProperties: [
      {
        title: 'Пропорция на частите',
        formula: String.raw`AD : DB = b : a \implies AD = \frac{bc}{a+b}, \quad DB = \frac{ac}{a+b}`,
        text: String.raw`По-голямата отсечка винаги е от страната на по-дългата прилежаща страна.`,
      },
      {
        title: 'Дължина на ъглополовящата',
        formula: String.raw`l_c = \sqrt{a b - m n}`,
        text: String.raw`Доказва се с [[mathematics/geometry/euclidean/metric-relations-in-circle-and-power-of-a-point|степен на точка]] и описаната окръжност на $\triangle ABC$.`,
      },
      {
        title: 'Формула на Аполоний',
        formula: String.raw`m_c = \frac{1}{2}\sqrt{2a^2 + 2b^2 - c^2}`,
        text: String.raw`Позволява да намерим всяка медиана само от трите страни, без да знаем нито един ъгъл.`,
      },
      {
        title: 'Сбор от квадратите на медианите',
        formula: String.raw`m_a^2 + m_b^2 + m_c^2 = \frac{3}{4}(a^2 + b^2 + c^2)`,
        text: String.raw`Получава се директно, като съберем трите формули на Аполоний за $m_a, m_b, m_c$.`,
      },
    ],
    examples: [
      String.raw`**Отсечките от ъглополовящата**: в $\triangle ABC$ със страни $a = BC = 6$, $b = CA = 9$ и $c = AB = 10$ е построена ъглополовящата $CD$. От $\frac{AD}{DB} = \frac{9}{6} = \frac{3}{2}$ полагаме $AD = 3x, DB = 2x$. Тъй като $3x + 2x = 10 \implies x = 2$, получаваме **$AD = 6$** и **$DB = 4$**.`,
      String.raw`**Дължина на ъглополовящата**: за същия триъгълник ($a = 6, b = 9, m = 6, n = 4$) пресмятаме $l_c = \sqrt{ab - mn} = \sqrt{6 \cdot 9 - 6 \cdot 4} = \sqrt{54 - 24} = \mathbf{\sqrt{30}} \approx 5.48$.`,
      String.raw`**Дължина на медианата по Аполоний**: в триъгълник със страни $a = 7, b = 5, c = 6$ намери медианата $m_c$. Заместваме: $m_c = \frac{1}{2}\sqrt{2 \cdot 49 + 2 \cdot 25 - 36} = \frac{1}{2}\sqrt{98 + 50 - 36} = \frac{1}{2}\sqrt{112} = \mathbf{2\sqrt{7}} \approx 5.29$.`,
    ],
    exercises: [
      {
        question: String.raw`В $\triangle ABC$ със страни $a = 8$, $b = 12$ и $c = 15$ намери отсечките $AD$ и $DB$, на които ъглополовящата $CD$ разделя $AB$, както и дължината на $CD$.`,
        solution: String.raw`От $\frac{AD}{DB} = \frac{b}{a} = \frac{12}{8} = \frac{3}{2}$ имаме $3x + 2x = 15 \implies x = 3$, следователно **$AD = 9$** и **$DB = 6$**. Тогава $l_c = \sqrt{ab - mn} = \sqrt{8 \cdot 12 - 9 \cdot 6} = \sqrt{96 - 54} = \mathbf{\sqrt{42}}$.`,
      },
      {
        question: String.raw`Намери медианата $m_c$ към страната $c = 10$ в триъгълник със страни $a = 8$ и $b = 6$. Какъв е този триъгълник?`,
        solution: String.raw`По формулата на Аполоний: $m_c = \frac{1}{2}\sqrt{2 \cdot 64 + 2 \cdot 36 - 100} = \frac{1}{2}\sqrt{128 + 72 - 100} = \frac{1}{2}\sqrt{100} = \mathbf{5}$. Тъй като $6^2 + 8^2 = 10^2$, триъгълникът е правоъгълен и $m_c = c/2 = 5$.`,
      },
    ],
  },
  en: {
    title: 'Angle Bisector Theorem and Median & Bisector Length Formulas',
    history: String.raw`In the [[mathematics/geometry/euclidean/triangle-centers-and-lines|triangle centers lesson]], we saw where medians and angle bisectors meet. Now we ask two metric questions: **in what ratio** does an angle bisector split the opposite side, and **how long** are the bisector and median? Around **$295$ BCE**, **Euclid** (Elements, Book VI, Prop. 3) proved the **Angle Bisector Theorem** using [[mathematics/geometry/euclidean/thales-theorem-and-midsegment|Thales’s theorem]], and **Apollonius of Perga** derived the exact formula for median length $m_c$ from sides $a, b, c$.`,
    notation: [
      {
        symbol: String.raw`\frac{AD}{DB} = \frac{CA}{CB} = \frac{b}{a}`,
        meaning: String.raw`**Angle Bisector Theorem** for $CD$ ($\angle ACD = \angle BCD$): divides $AB = c$ in the ratio of adjacent sides $b$ and $a$.`,
      },
      {
        symbol: String.raw`m = \frac{bc}{a+b}, \quad n = \frac{ac}{a+b}`,
        meaning: String.raw`**Split segments** $m = AD$ and $n = DB$ created by the angle bisector on side $c$.`,
      },
      {
        symbol: String.raw`l_c^2 = a \cdot b - m \cdot n`,
        meaning: String.raw`**Angle bisector length** $l_c = CD$ in terms of adjacent sides $a, b$ and segments $m, n$.`,
      },
      {
        symbol: String.raw`m_c = \frac{1}{2}\sqrt{2a^2 + 2b^2 - c^2}`,
        meaning: String.raw`**Apollonius’s median formula** for median $m_c = CM$ to side $c$.`,
      },
    ],
    axiomsAndDefinitions: String.raw`Three metric tools for internal cevians in any triangle $ABC$ with sides $a = BC, b = CA, c = AB$:`,
    axiomsList: [
      String.raw`**Internal angle bisector $CD$**: splits side $AB$ proportionally to the adjacent sides: $\frac{AD}{DB} = \frac{b}{a}$.`,
      String.raw`**Bisector length formula**: $l_c = \sqrt{ab - mn}$, where $m = AD$ and $n = DB$.`,
      String.raw`**Apollonius’s median formula**: $4m_c^2 = 2a^2 + 2b^2 - c^2$ (directly equivalent to the parallelogram law $d_1^2 + d_2^2 = 2a^2 + 2b^2$).`,
      String.raw`**Right-triangle special case**: when $a^2 + b^2 = c^2$, Apollonius gives $m_c = \frac{1}{2}\sqrt{c^2} = \frac{c}{2}$.`,
    ],
    theorem: String.raw`**Theorem (Angle Bisector Theorem, Euclid VI.3)**: the internal angle bisector $CD$ of $\angle C$ in $\triangle ABC$ divides opposite side $AB$ into segments $AD$ and $DB$ satisfying $\frac{AD}{DB} = \frac{CA}{CB}$.`,
    proof: [
      {
        step: String.raw`**Step 1 (Given)**: in $\triangle ABC$, segment $CD$ bisects $\angle C$, so $\angle ACD = \angle BCD = \gamma/2$.`,
        formula: String.raw`\angle 1 = \angle 2 = \frac{\gamma}{2}`,
        reason: String.raw`We want to relate the ratio $\frac{AD}{DB}$ to the side lengths $CA = b$ and $CB = a$.`,
      },
      {
        step: String.raw`**Step 2 (Auxiliary parallel line)**: through $B$, draw line $BE \parallel CD$ meeting the extension of $AC$ at point $E$.`,
        formula: String.raw`BE \parallel CD, \qquad E = AC \cap BE`,
        reason: String.raw`This parallel line sets up both equal angles and a Thales proportion.`,
      },
      {
        step: String.raw`**Step 3 (Isosceles $\triangle CBE$)**: since $CD \parallel BE$, corresponding angles give $\angle 1 = \angle CEB$ and alternate interior angles give $\angle 2 = \angle CBE$.`,
        formula: String.raw`\angle CEB = \angle 1 = \angle 2 = \angle CBE \implies CE = CB = a`,
        reason: String.raw`Equal base angles make $\triangle CBE$ isosceles with $CE = CB$.`,
      },
      {
        step: String.raw`**Step 4 (Thales in $\triangle ABE$)**: applying Thales’s theorem to $CD \parallel BE$ and substituting $CE = CB$ completes the proof.`,
        formula: String.raw`\frac{AD}{DB} = \frac{AC}{CE} = \frac{AC}{CB} = \frac{b}{a}`,
        reason: String.raw`One auxiliary parallel line yields the exact proportion immediately!`,
      },
    ],
    keyProperties: [
      {
        title: 'Segment formulas',
        formula: String.raw`AD : DB = b : a \implies AD = \frac{bc}{a+b}, \quad DB = \frac{ac}{a+b}`,
        text: String.raw`The longer segment always lies next to the longer adjacent side.`,
      },
      {
        title: 'Angle bisector length',
        formula: String.raw`l_c = \sqrt{a b - m n}`,
        text: String.raw`Follows cleanly from [[mathematics/geometry/euclidean/metric-relations-in-circle-and-power-of-a-point|power of a point]] and the circumcircle.`,
      },
      {
        title: 'Apollonius’s median formula',
        formula: String.raw`m_c = \frac{1}{2}\sqrt{2a^2 + 2b^2 - c^2}`,
        text: String.raw`Computes any median directly from the three side lengths without angles.`,
      },
      {
        title: 'Sum of squared medians',
        formula: String.raw`m_a^2 + m_b^2 + m_c^2 = \frac{3}{4}(a^2 + b^2 + c^2)`,
        text: String.raw`Adding Apollonius’s formula for all three medians yields this elegant invariant.`,
      },
    ],
    examples: [
      String.raw`**Bisector segments**: in $\triangle ABC$ with $a = 6, b = 9, c = 10$, $\frac{AD}{DB} = \frac{9}{6} = \frac{3}{2}$, so $3x + 2x = 10 \implies x = 2$, giving **$AD = 6$** and **$DB = 4$**.`,
      String.raw`**Bisector length**: for the same triangle, $l_c = \sqrt{6 \cdot 9 - 6 \cdot 4} = \mathbf{\sqrt{30}} \approx 5.48$.`,
      String.raw`**Median length**: for $a = 7, b = 5, c = 6$, $m_c = \frac{1}{2}\sqrt{98 + 50 - 36} = \frac{1}{2}\sqrt{112} = \mathbf{2\sqrt{7}} \approx 5.29$.`,
    ],
    exercises: [
      {
        question: String.raw`In $\triangle ABC$ with $a = 8, b = 12, c = 15$, find segments $AD, DB$ formed by angle bisector $CD$ and compute $l_c = CD$.`,
        solution: String.raw`From $\frac{AD}{DB} = \frac{12}{8} = \frac{3}{2}$ and $AD + DB = 15$, we get **$AD = 9$**, **$DB = 6$**, and $l_c = \sqrt{8 \cdot 12 - 9 \cdot 6} = \mathbf{\sqrt{42}}$.`,
      },
      {
        question: String.raw`Compute median $m_c$ to side $c = 10$ in a triangle with $a = 8, b = 6$. What kind of triangle is it?`,
        solution: String.raw`$m_c = \frac{1}{2}\sqrt{128 + 72 - 100} = \mathbf{5}$. Since $6^2 + 8^2 = 10^2$, it is a right triangle and $m_c = c/2 = 5$.`,
      },
    ],
  },
  interactive: {
    type: 'angle-bisector-lab',
    title: {
      bg: 'Лаборатория за ъглополовяща и медиана в триъгълник',
      en: 'Angle Bisector & Median Lab',
    },
    intro: {
      bg: 'Изменяй страните $a, b, c$ на триъгълника, за да видиш точното деление $AD : DB = b : a$, дължината на ъглополовящата $l_c$ и дължината на медианата $m_c$.',
      en: 'Adjust triangle sides $a, b, c$ to inspect the exact split $AD : DB = b : a$, angle bisector length $l_c$, and median length $m_c$.',
    },
  },
};
