// Lesson: Right Triangles — Altitude-on-Hypotenuse Metric Relations & Special Triangles — BG + EN
export default {
  meta: {
    id: 'right-triangle-metric-relations',
    order: 2.1,
    year: -290,
    yearLabel: { bg: 'ок. 290 г. пр.н.е.', en: 'c. 290 BCE' },
    figure: { bg: 'Евклид Александрийски', en: 'Euclid of Alexandria' },
    timelineNote: {
      bg: 'В Книга VI, Предложение 8 на „Елементи“ Евклид доказва, че височината към хипотенузата разделя правоъгълния триъгълник на два подобни триъгълника и дава метричните зависимости.',
      en: 'In Book VI, Proposition 8 of “Elements”, Euclid proves that the altitude to the hypotenuse splits a right triangle into two similar right triangles, yielding the geometric-mean relations.',
    },
    historyImage: {
      wikiTitle: 'Euclid',
      caption: {
        bg: 'Евклид Александрийски (ок. 300 г. пр.н.е.), доказал метричните зависимости в правоъгълния триъгълник в Книга VI на „Елементи“.',
        en: 'Euclid of Alexandria (c. 300 BCE), who proved the altitude-on-hypotenuse metric relations in Book VI of “Elements”.',
      },
    },
    prerequisites: [
      'mathematics/geometry/euclidean/pythagorean-theorem',
      'mathematics/geometry/euclidean/similar-triangles',
    ],
    next: ['mathematics/geometry/euclidean/heron-formula-and-triangle-area'],
  },
  bg: {
    title: 'Правоъгълен триъгълник: метрични зависимости и специални ъгли',
    history: String.raw`[[mathematics/geometry/euclidean/pythagorean-theorem|Питагоровата теорема]] свързва трите страни на правоъгълния триъгълник, но в Книга VI на *Елементи* (ок. **$290$ г. пр.н.е.**) **Евклид** показва още по-дълбока симетрия: когато спуснем височината $h_c$ от правия ъгъл към хипотенузата, получаваме **два по-малки правоъгълни триъгълника, подобни на големия и помежду си**. От това единствено построение следват теоремата за височината ($h_c^2 = a_1 b_1$), теоремите за катетите ($a^2 = c a_1$, $b^2 = c b_1$), ново доказателство на Питагор, както и прочутите геометрични конструкции на средно геометрично $\sqrt{a_1 b_1}$ с пергел и линийка.`,
    notation: [
      {
        symbol: String.raw`a,\, b,\, c`,
        meaning: String.raw`**Катети $a, b$ и хипотенуза $c$** в правоъгълен триъгълник $\triangle ABC$ с $\angle C = 90^\circ$.`,
      },
      {
        symbol: String.raw`h_c = CD`,
        meaning: String.raw`**Височина към хипотенузата**: перпендикулярът от върха $C$ към $AB$, делящ хипотенузата на две проекции.`,
      },
      {
        symbol: String.raw`a_1 = BD,\, b_1 = AD`,
        meaning: String.raw`**Ортогонални проекции** на катетите $a$ и $b$ върху хипотенузата $c$, като $a_1 + b_1 = c$.`,
      },
      {
        symbol: String.raw`m_c = \frac{c}{2}`,
        meaning: String.raw`**Медиана към хипотенузата**: равна на половината хипотенуза и на радиуса $R$ на описаната окръжност.`,
      },
    ],
    axiomsAndDefinitions: String.raw`В правоъгълен триъгълник $\triangle ABC$ ($\angle C = 90^\circ$) с височина $CD = h_c \perp AB$ определяме следните елементи:`,
    axiomsList: [
      String.raw`**Остри ъгли**: $\alpha + \beta = 90^\circ$, което кара ъглите на двата вътрешни триъгълника $\triangle ACD$ и $\triangle CBD$ да съвпаднат с $\alpha$ и $\beta$.`,
      String.raw`**Проекции на катетите**: петата $D$ на височината $h_c$ лежи на отсечката $AB$ и я разделя на $b_1 = AD$ и $a_1 = BD$ с **$a_1 + b_1 = c$**.`,
      String.raw`**Средно геометрично**: числото $h_c = \sqrt{a_1 b_1}$ е геометричното средно на двете проекции $a_1$ и $b_1$.`,
      String.raw`**Специални правоъгълни триъгълници**: триъгълникът **$30^\circ$-$60^\circ$-$90^\circ$** има страни в отношение $1 : \sqrt{3} : 2$, а **$45^\circ$-$45^\circ$-$90^\circ$** е в отношение $1 : 1 : \sqrt{2}$.`,
    ],
    theorem: String.raw`**Теорема за метричните зависимости в правоъгълния триъгълник (Евклид VI.8)**: в правоъгълен $\triangle ABC$ ($\angle C = 90^\circ$) с височина $h_c$ към хипотенузата $c = a_1 + b_1$ са в сила равенствата $h_c^2 = a_1 b_1$, $a^2 = c \cdot a_1$, $b^2 = c \cdot b_1$ и $a \cdot b = c \cdot h_c$.`,
    proof: [
      {
        step: String.raw`**Стъпка 1 (Тройно подобие на триъгълниците)**: означаваме $\angle A = \alpha$ и $\angle B = \beta = 90^\circ - \alpha$. В $\triangle ACD$ имаме $\angle ACD = 90^\circ - \alpha = \beta$, а в $\triangle CBD$ имаме $\angle BCD = \alpha$.`,
        formula: String.raw`\triangle ABC \sim \triangle CBD \sim \triangle ACD \quad (\text{по два равни ъгъла})`,
        reason: String.raw`И трите триъгълника имат ъгли $\alpha$, $\beta$ и $90^\circ$, затова са [[mathematics/geometry/euclidean/similar-triangles|подобни]].`,
      },
      {
        step: String.raw`**Стъпка 2 (Теорема за височината)**: от подобието $\triangle ACD \sim \triangle CBD$ приравняваме отношенията на съответните катети.`,
        formula: String.raw`\frac{CD}{AD} = \frac{BD}{CD} \implies \frac{h_c}{b_1} = \frac{a_1}{h_c} \implies h_c^2 = a_1 \cdot b_1`,
        reason: String.raw`Кръстосаното умножение веднага показва, че височината е средно геометрично на проекциите.`,
      },
      {
        step: String.raw`**Стъпка 3 (Теореми за катетите)**: от $\triangle ABC \sim \triangle CBD$ и $\triangle ABC \sim \triangle ACD$ записваме съотношенията хипотенуза към катет.`,
        formula: String.raw`\frac{c}{a} = \frac{a}{a_1} \implies a^2 = c \cdot a_1, \qquad \frac{c}{b} = \frac{b}{b_1} \implies b^2 = c \cdot b_1`,
        reason: String.raw`Забележително следствие: като съберем двете равенства, получаваме $a^2 + b^2 = c(a_1 + b_1) = c^2$, тоест Питагоровата теорема!`,
      },
      {
        step: String.raw`**Стъпка 4 (Връзка чрез лицето)**: пресмятаме лицето на $\triangle ABC$ по два начина (с двата катета и с хипотенузата и височината към нея).`,
        formula: String.raw`S = \frac{a \cdot b}{2} = \frac{c \cdot h_c}{2} \implies a \cdot b = c \cdot h_c \implies h_c = \frac{a \cdot b}{c}`,
        reason: String.raw`Същото следва и от $\triangle ABC \sim \triangle CBD$: $\frac{h_c}{b} = \frac{a}{c}$.`,
      },
    ],
    keyProperties: [
      {
        title: 'Медиана към хипотенузата',
        formula: String.raw`m_c = \frac{c}{2} = R`,
        text: String.raw`Върхът $C$ лежи върху полуокръжността с диаметър $AB$ (теорема на Талес), затова разстоянието от средата $M$ на $AB$ до $A, B$ и $C$ е равно на радиуса $\frac{c}{2}$.`,
      },
      {
        title: 'Катет срещу ъгъл 30°',
        formula: String.raw`\alpha = 30^\circ \implies a = \frac{c}{2}, \quad b = \frac{c\sqrt{3}}{2}`,
        text: String.raw`Триъгълникът $30^\circ$-$60^\circ$-$90^\circ$ е точно половината от равностранен триъгълник със страна $c$.`,
      },
      {
        title: 'Равнобедрен правоъгълен (45°)',
        formula: String.raw`\alpha = \beta = 45^\circ \implies a = b, \quad c = a\sqrt{2}, \quad h_c = \frac{c}{2}`,
        text: String.raw`Представлява половината от квадрат със страна $a$, разрязан по диагонала му $c = a\sqrt{2}$.`,
      },
      {
        title: 'Обратна питагорова формула за височината',
        formula: String.raw`\frac{1}{h_c^2} = \frac{1}{a^2} + \frac{1}{b^2}`,
        text: String.raw`Следва директно от $h_c = \frac{ab}{c}$ и $c^2 = a^2 + b^2$: $\frac{1}{h_c^2} = \frac{a^2 + b^2}{a^2 b^2} = \frac{1}{a^2} + \frac{1}{b^2}$.`,
      },
    ],
    examples: [
      String.raw`**Намиране на всички елементи по проекциите**: проекциите на катетите върху хипотенузата са $a_1 = 4\text{ cm}$ и $b_1 = 9\text{ cm}$. Тогава хипотенузата е $c = 4 + 9 = 13\text{ cm}$, височината е **$h_c = \sqrt{4 \cdot 9} = 6\text{ cm}$**, катетите са **$a = \sqrt{13 \cdot 4} = 2\sqrt{13}\text{ cm}$** и **$b = \sqrt{13 \cdot 9} = 3\sqrt{13}\text{ cm}$**, а медианата е $m_c = 6.5\text{ cm}$.`,
      String.raw`**Триъгълник $3$-$4$-$5$**: за катети $a = 3$, $b = 4$ и хипотенуза $c = 5$ намираме височината **$h_c = \frac{3 \cdot 4}{5} = 2.4$**, а проекциите са $a_1 = \frac{3^2}{5} = 1.8$ и $b_1 = \frac{4^2}{5} = 3.2$ (проверка: $1.8 \cdot 3.2 = 5.76 = 2.4^2$).`,
    ],
    exercises: [
      {
        question: String.raw`В правоъгълен триъгълник с катети $a = 6\text{ cm}$ и $b = 8\text{ cm}$ намери хипотенузата $c$, височината $h_c$, медианата $m_c$ и проекциите $a_1, b_1$.`,
        solution: String.raw`По Питагор $c = \sqrt{6^2 + 8^2} =$ **$10\text{ cm}$**. Медианата е $m_c = \frac{10}{2} =$ **$5\text{ cm}$**. Височината е $h_c = \frac{6 \cdot 8}{10} =$ **$4.8\text{ cm}$**. Проекциите са $a_1 = \frac{6^2}{10} =$ **$3.6\text{ cm}$** и $b_1 = \frac{8^2}{10} =$ **$6.4\text{ cm}$**.`,
      },
      {
        question: String.raw`В правоъгълен триъгълник с $\angle A = 30^\circ$ и хипотенуза $c = 12\text{ cm}$ намери катетите $a, b$ и височината $h_c$ към хипотенузата.`,
        solution: String.raw`Катетът срещу $30^\circ$ е половината хипотенуза: **$a = 6\text{ cm}$**. Другият катет е **$b = 6\sqrt{3}\text{ cm}$**. Височината е $h_c = \frac{a \cdot b}{c} = \frac{6 \cdot 6\sqrt{3}}{12} =$ **$3\sqrt{3}\text{ cm}$**.`,
      },
    ],
  },
  en: {
    title: 'Right Triangles: Altitude-on-Hypotenuse & Special Triangles',
    history: String.raw`While the [[mathematics/geometry/euclidean/pythagorean-theorem|Pythagorean theorem]] connects the three sides of a right triangle, **Euclid** revealed an even deeper symmetry in Book VI of *Elements* (c. **$290$ BCE**): dropping the altitude $h_c$ from the right angle to the hypotenuse splits the triangle into **two smaller right triangles similar to the original and to each other**. That single line produces the geometric-mean altitude theorem ($h_c^2 = a_1 b_1$), the leg-projection theorems ($a^2 = c a_1$, $b^2 = c b_1$), a lightning proof of Pythagoras, and classic compass constructions of $\sqrt{a_1 b_1}$.`,
    notation: [
      {
        symbol: String.raw`a,\, b,\, c`,
        meaning: String.raw`**Legs $a, b$ and hypotenuse $c$** of right triangle $\triangle ABC$ with $\angle C = 90^\circ$.`,
      },
      {
        symbol: String.raw`h_c = CD`,
        meaning: String.raw`**Altitude to the hypotenuse**: perpendicular from $C$ to $AB$, splitting $c$ into two segments.`,
      },
      {
        symbol: String.raw`a_1 = BD,\, b_1 = AD`,
        meaning: String.raw`**Orthogonal projections** of legs $a$ and $b$ onto the hypotenuse $c$, satisfying $a_1 + b_1 = c$.`,
      },
      {
        symbol: String.raw`m_c = \frac{c}{2}`,
        meaning: String.raw`**Median to the hypotenuse**: equals half the hypotenuse and the circumradius $R$.`,
      },
    ],
    axiomsAndDefinitions: String.raw`In right triangle $\triangle ABC$ ($\angle C = 90^\circ$) with altitude $CD = h_c \perp AB$, the key structures are:`,
    axiomsList: [
      String.raw`**Complementary acute angles**: $\alpha + \beta = 90^\circ$, forcing the inner triangles $\triangle ACD$ and $\triangle CBD$ to share the exact same angles $\alpha, \beta, 90^\circ$.`,
      String.raw`**Leg projections**: the foot $D$ of $h_c$ lies inside segment $AB$, splitting it into $b_1 = AD$ and $a_1 = BD$ with **$a_1 + b_1 = c$**.`,
      String.raw`**Geometric mean**: $h_c = \sqrt{a_1 b_1}$ is the geometric mean of the two hypotenuse segments $a_1$ and $b_1$.`,
      String.raw`**Special right triangles**: a **$30^\circ$-$60^\circ$-$90^\circ$** triangle has side ratio $1 : \sqrt{3} : 2$, and a **$45^\circ$-$45^\circ$-$90^\circ$** triangle has side ratio $1 : 1 : \sqrt{2}$.`,
    ],
    theorem: String.raw`**Altitude-on-Hypotenuse Theorem (Euclid VI.8)**: in a right triangle $\triangle ABC$ ($\angle C = 90^\circ$) with altitude $h_c$ dividing hypotenuse $c = a_1 + b_1$, we have $h_c^2 = a_1 b_1$, $a^2 = c \cdot a_1$, $b^2 = c \cdot b_1$, and $a \cdot b = c \cdot h_c$.`,
    proof: [
      {
        step: String.raw`**Step 1 (Triple similarity)**: let $\angle A = \alpha$ and $\angle B = \beta = 90^\circ - \alpha$. Then $\angle ACD = \beta$ in $\triangle ACD$ and $\angle BCD = \alpha$ in $\triangle CBD$.`,
        formula: String.raw`\triangle ABC \sim \triangle CBD \sim \triangle ACD \quad (\text{AA similarity})`,
        reason: String.raw`All three right triangles have angles $\alpha$, $\beta$, and $90^\circ$, so they are [[mathematics/geometry/euclidean/similar-triangles|similar]].`,
      },
      {
        step: String.raw`**Step 2 (Geometric-mean altitude theorem)**: equate corresponding leg ratios from $\triangle ACD \sim \triangle CBD$.`,
        formula: String.raw`\frac{CD}{AD} = \frac{BD}{CD} \implies \frac{h_c}{b_1} = \frac{a_1}{h_c} \implies h_c^2 = a_1 \cdot b_1`,
        reason: String.raw`Cross-multiplying immediately shows $h_c$ is the geometric mean of $a_1$ and $b_1$.`,
      },
      {
        step: String.raw`**Step 3 (Leg projection theorems)**: match hypotenuse-to-leg ratios in $\triangle ABC \sim \triangle CBD$ and $\triangle ABC \sim \triangle ACD$.`,
        formula: String.raw`\frac{c}{a} = \frac{a}{a_1} \implies a^2 = c \cdot a_1, \qquad \frac{c}{b} = \frac{b}{b_1} \implies b^2 = c \cdot b_1`,
        reason: String.raw`Bonus: adding the two equations yields $a^2 + b^2 = c(a_1 + b_1) = c^2$, a two-line proof of Pythagoras!`,
      },
      {
        step: String.raw`**Step 4 (Area identity)**: compute the area of $\triangle ABC$ in two ways (from the legs and from the hypotenuse with its altitude).`,
        formula: String.raw`S = \frac{a \cdot b}{2} = \frac{c \cdot h_c}{2} \implies a \cdot b = c \cdot h_c \implies h_c = \frac{a \cdot b}{c}`,
        reason: String.raw`This also follows directly from $\triangle ABC \sim \triangle CBD$: $\frac{h_c}{b} = \frac{a}{c}$.`,
      },
    ],
    keyProperties: [
      {
        title: 'Median to the hypotenuse',
        formula: String.raw`m_c = \frac{c}{2} = R`,
        text: String.raw`By Thales’ theorem, $C$ lies on the semicircle with diameter $AB$, so the midpoint $M$ is equidistant from $A$, $B$, and $C$.`,
      },
      {
        title: 'The 30°-60°-90° triangle',
        formula: String.raw`\alpha = 30^\circ \implies a = \frac{c}{2}, \quad b = \frac{c\sqrt{3}}{2}`,
        text: String.raw`Exact half of an equilateral triangle of side $c$: the leg opposite $30^\circ$ is always half the hypotenuse.`,
      },
      {
        title: 'The 45°-45°-90° isosceles right triangle',
        formula: String.raw`\alpha = \beta = 45^\circ \implies a = b, \quad c = a\sqrt{2}, \quad h_c = \frac{c}{2}`,
        text: String.raw`Exact half of a square of side $a$ cut along its diagonal $c = a\sqrt{2}$.`,
      },
      {
        title: 'Inverse Pythagorean altitude law',
        formula: String.raw`\frac{1}{h_c^2} = \frac{1}{a^2} + \frac{1}{b^2}`,
        text: String.raw`Follows from $h_c = \frac{ab}{c}$ and $c^2 = a^2 + b^2$: $\frac{1}{h_c^2} = \frac{a^2 + b^2}{a^2 b^2} = \frac{1}{a^2} + \frac{1}{b^2}$.`,
      },
    ],
    examples: [
      String.raw`**Solving from hypotenuse projections**: given $a_1 = 4\text{ cm}$ and $b_1 = 9\text{ cm}$, the hypotenuse is $c = 13\text{ cm}$, altitude **$h_c = \sqrt{4 \cdot 9} = 6\text{ cm}$**, legs **$a = \sqrt{13 \cdot 4} = 2\sqrt{13}\text{ cm}$** and **$b = \sqrt{13 \cdot 9} = 3\sqrt{13}\text{ cm}$**, and median $m_c = 6.5\text{ cm}$.`,
      String.raw`**The $3$-$4$-$5$ right triangle**: legs $a = 3$, $b = 4$, hypotenuse $c = 5$ give altitude **$h_c = \frac{3 \cdot 4}{5} = 2.4$** and projections $a_1 = \frac{9}{5} = 1.8$, $b_1 = \frac{16}{5} = 3.2$ (check: $1.8 \cdot 3.2 = 5.76 = 2.4^2$).`,
    ],
    exercises: [
      {
        question: String.raw`A right triangle has legs $a = 6\text{ cm}$ and $b = 8\text{ cm}$. Find the hypotenuse $c$, altitude $h_c$, median $m_c$, and projections $a_1, b_1$.`,
        solution: String.raw`By Pythagoras, $c = \sqrt{6^2 + 8^2} =$ **$10\text{ cm}$**. The median is $m_c = \frac{10}{2} =$ **$5\text{ cm}$**. The altitude is $h_c = \frac{6 \cdot 8}{10} =$ **$4.8\text{ cm}$**. The projections are $a_1 = \frac{36}{10} =$ **$3.6\text{ cm}$** and $b_1 = \frac{64}{10} =$ **$6.4\text{ cm}$**.`,
      },
      {
        question: String.raw`In a right triangle with $\angle A = 30^\circ$ and hypotenuse $c = 12\text{ cm}$, find the legs $a, b$ and altitude $h_c$.`,
        solution: String.raw`The leg opposite $30^\circ$ is half the hypotenuse: **$a = 6\text{ cm}$**, the other leg is **$b = 6\sqrt{3}\text{ cm}$**, and $h_c = \frac{6 \cdot 6\sqrt{3}}{12} =$ **$3\sqrt{3}\text{ cm}$**.`,
      },
    ],
  },
  interactive: {
    type: 'right-triangle-metric-lab',
    title: {
      bg: 'Лаборатория за правоъгълен триъгълник (полуокръжност на Талес, $h_c^2 = a_1 b_1$ и специални ъгли)',
      en: 'Right Triangle Metric Lab (Thales Semicircle, $h_c^2 = a_1 b_1$ & Special Angles)',
    },
    intro: {
      bg: String.raw`Променяй проекциите $a_1$ и $b_1$ или избери специален триъгълник ($3$-$4$-$5$, $30^\circ$-$60^\circ$-$90^\circ$, $45^\circ$-$45^\circ$-$90^\circ$), за да провериш на живо $h_c^2 = a_1 b_1$, $a^2 = c a_1$, $b^2 = c b_1$ и медианата $m_c = c/2$.`,
      en: String.raw`Adjust projections $a_1$ and $b_1$ or pick a special preset ($3$-$4$-$5$, $30^\circ$-$60^\circ$-$90^\circ$, $45^\circ$-$45^\circ$-$90^\circ$) to verify $h_c^2 = a_1 b_1$, $a^2 = c a_1$, $b^2 = c b_1$, and $m_c = c/2$ live.`,
    },
  },
};
