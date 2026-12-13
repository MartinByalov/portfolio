// Lesson: Law of Cosines and Law of Sines (BG + EN, sequential plain-language foundation)
export default {
  meta: {
    id: 'law-of-cosines-and-sines',
    order: 2,
    year: 1579,
    yearLabel: { bg: '1579 г.', en: '1579' },
    figure: { bg: 'Франсоа Виет', en: 'François Viète' },
    timelineNote: {
      bg: 'След формулировката на Ал-Каши (1427 г.), Франсоа Виет систематизира косинусовата и синусовата теорема за решаване на произволен триъгълник.',
      en: 'Building on Al-Kashi (1427), François Viète systematizes the laws of cosines and sines for solving arbitrary triangles.',
    },
    historyImage: {
      wikiTitle: 'François_Viète',
      caption: {
        bg: 'Франсоа Виет (1540 - 1603), систематизирал косинусовата и синусовата теорема в Canon Mathematicus (1579 г.)',
        en: 'François Viète (1540 - 1603), who systematized the laws of cosines and sines in Canon Mathematicus (1579)',
      },
    },
    prerequisites: [
      'mathematics/geometry/trigonometry/sine-and-cosine',
      'mathematics/geometry/euclidean/pythagorean-theorem',
    ],
    next: ['mathematics/algebra/elementary/linear-equations'],
  },
  bg: {
    title: 'Косинусова и синусова теорема',
    history: String.raw`[[mathematics/geometry/euclidean/pythagorean-theorem|Питагоровата теорема]] и определенията от [[mathematics/geometry/trigonometry/sine-and-cosine|синус и косинус]] работят само когато триъгълникът има **прав ъгъл ($90^\circ$)**. Как обаче мореплаватели, геодезисти и астрономи пресмятат разстояния в природата, където триъгълниците почти никога не са правоъгълни? През **$1427$ г.** персийският математик Джамшид ал-Каши формулира общата връзка между трите страни и произволен ъгъл, а през **$1579$ г.** Франсоа Виет я подрежда редом със синусовата теорема. Двете теореми заедно „решават“ **всеки триъгълник**, остър, прав или тъпоъгълен.`,
    notation: [
      {
        symbol: String.raw`a, \quad b, \quad c`,
        meaning: String.raw`Дължините на страните на триъгълник $\triangle ABC$, разположени съответно срещу върховете $A$, $B$ и $C$.`,
      },
      {
        symbol: String.raw`\alpha, \quad \beta, \quad \gamma`,
        meaning: String.raw`Вътрешните ъгли при върховете $A$, $B$ и $C$, чийто сбор винаги е **$180^\circ$** ($\alpha + \beta + \gamma = 180^\circ$).`,
      },
      {
        symbol: String.raw`c^2 = a^2 + b^2 - 2ab\cos\gamma`,
        meaning: String.raw`**Косинусова теорема**: добавя поправъчен член $-2ab\cos\gamma$ към Питагоровата теорема, за да важи за произволен ъгъл $\gamma$.`,
      },
      {
        symbol: String.raw`\frac{a}{\sin\alpha} = \frac{b}{\sin\beta} = \frac{c}{\sin\gamma} = 2R`,
        meaning: String.raw`**Синусова теорема**: отношението между всяка страна и синуса на срещулежащия ѝ ъгъл е едно и също за целия триъгълник и е равно на **диаметъра $2R$**.`,
      },
      {
        symbol: String.raw`R`,
        meaning: String.raw`**Радиус на описаната окръжност**, окръжността, която минава през и трите върха $A$, $B$ и $C$ на триъгълника.`,
      },
      {
        symbol: String.raw`S = \frac{1}{2} a b \sin\gamma`,
        meaning: String.raw`**Тригонометрична формула за лице** на триъгълник (от [[mathematics/geometry/euclidean/area-and-circle|лицето]] $\frac{1}{2} a \cdot h_a$, където височината е $h_a = b\sin\gamma$).`,
      },
    ],
    axiomsAndDefinitions: String.raw`За произволен триъгълник $\triangle ABC$ ъглите са между **$0^\circ$** и **$180^\circ$**. На единичната окръжност синусът на тъп ъгъл $180^\circ - \theta$ остава същият ($\sin(180^\circ - \theta) = \sin\theta$), а косинусът му обръща знака си ($\cos(180^\circ - \theta) = -\cos\theta$). Оттук следват двете основни теореми:`,
    axiomsList: [
      String.raw`**Косинусова теорема**: квадратът на коя да е страна е равен на сбора от квадратите на другите две, минус удвоеното им произведение по косинуса на ъгъла между тях: $c^2 = a^2 + b^2 - 2ab\cos\gamma$.`,
      String.raw`**Питагоровата теорема като частен случай**: при $\gamma = 90^\circ$ имаме $\cos 90^\circ = 0$, така че $-2ab\cos 90^\circ = 0$ и формулата става точно $c^2 = a^2 + b^2$.`,
      String.raw`**Синусова теорема**: в един и същ триъгълник по-голям ъгъл (до $90^\circ$) и съответният синус растат заедно със страната срещу него, като $\frac{a}{\sin\alpha} = \frac{b}{\sin\beta} = \frac{c}{\sin\gamma} = 2R$.`,
      String.raw`**Лице чрез две страни и ъгъл**: височината към страната $a$ е $h_a = b\sin\gamma$, затова $S = \frac{1}{2} a b \sin\gamma$ (и по същия начин за другите две двойки страни).`,
    ],
    theorem: String.raw`Във всеки триъгълник $\triangle ABC$ със страни $a, b, c$, срещулежащи ъгли $\alpha, \beta, \gamma$ и радиус на описаната окръжност $R$ са верни **косинусовата теорема** **$c^2 = a^2 + b^2 - 2ab\cos\gamma$** и **синусовата теорема** **$\frac{a}{\sin\alpha} = \frac{b}{\sin\beta} = \frac{c}{\sin\gamma} = 2R$**.`,
    proof: [
      {
        step: String.raw`Поставяме върха $A$ в началото на [[mathematics/geometry/analytic/coordinate-plane|координатна система]] $(0, 0)$, а страната $c = AB$, по положителната хоризонтална ос.`,
        formula: String.raw`A(0, 0), \qquad B(c, 0), \qquad C(b\cos\alpha,\, b\sin\alpha)`,
        reason: String.raw`Тъй като отсечката $AC$ има дължина $b$ и сключва ъгъл $\alpha$ с оста, координатите на $C$ са $(b\cos\alpha,\, b\sin\alpha)$ независимо дали $\alpha$ е остър, прав или тъп.`,
      },
      {
        step: String.raw`Изчисляваме квадрата на дължината $a = |BC|$ между точките $B(c, 0)$ и $C(b\cos\alpha, b\sin\alpha)$ по формулата за разстояние.`,
        formula: String.raw`a^2 = (b\cos\alpha - c)^2 + (b\sin\alpha - 0)^2`,
        reason: String.raw`Прилагаме разстоянието в равнината, което идва от Питагоровата теорема.`,
      },
      {
        step: String.raw`Разкриваме скобите, изнасяме $b^2$ пред $(\cos^2\alpha + \sin^2\alpha)$ и заместваме $\cos^2\alpha + \sin^2\alpha = 1$.`,
        formula: String.raw`a^2 = b^2(\cos^2\alpha + \sin^2\alpha) + c^2 - 2bc\cos\alpha = b^2 + c^2 - 2bc\cos\alpha`,
        reason: String.raw`По същия начин за страната $c$ срещу ъгъл $\gamma$ получаваме $c^2 = a^2 + b^2 - 2ab\cos\gamma$.`,
      },
      {
        step: String.raw`За **синусовата теорема** първо записваме удвоеното лице $2S$ на $\triangle ABC$ по трите възможни двойки страни, а после разглеждаме диаметъра $BA' = 2R$ на описаната окръжност.`,
        formula: String.raw`2S = ab\sin\gamma = bc\sin\alpha = ca\sin\beta \implies \frac{a}{\sin\alpha} = \frac{b}{\sin\beta} = \frac{c}{\sin\gamma} = 2R`,
        reason: String.raw`Делейки $ab\sin\gamma = bc\sin\alpha = ca\sin\beta$ на $abc$, получаваме равните отношения. Вписаният ъгъл срещу диаметъра $BA' = 2R$ (от [[mathematics/geometry/euclidean/circle-angles-and-tangents|окръжност и вписани ъгли]]) е прав ($90^\circ$), което дава $\sin\alpha = \frac{a}{2R}$, тоест $\frac{a}{\sin\alpha} = 2R$.`,
      },
    ],
    keyProperties: [
      {
        title: 'Определяне на вида на ъгъла по три страни',
        formula: String.raw`\cos\gamma = \frac{a^2 + b^2 - c^2}{2ab}`,
        text: String.raw`При **$c^2 < a^2 + b^2$** имаме $\cos\gamma > 0$ (**остър** ъгъл), при **$c^2 = a^2 + b^2$** имаме **прав** ъгъл, а при **$c^2 > a^2 + b^2$** имаме $\cos\gamma < 0$ (**тъп** ъгъл).`,
      },
      {
        title: 'Кога избираме косинусова теорема',
        formula: String.raw`\text{Две страни и ъгъл между тях, или три страни}`,
        text: String.raw`Дава директно третата страна по две страни и ъгъл между тях, или всеки ъгъл, когато знаем трите страни.`,
      },
      {
        title: 'Кога избираме синусова теорема',
        formula: String.raw`\text{Страна и срещулежащ ъгъл, или радиус } R`,
        text: String.raw`Щом имаме една двойка $(a, \alpha)$, веднага намираме описаната окръжност $R = \frac{a}{2\sin\alpha}$ и останалите страни по техните ъгли.`,
      },
      {
        title: 'Лице чрез трите страни и описан радиус',
        formula: String.raw`S = \frac{a \cdot b \cdot c}{4R}`,
        text: String.raw`Като заместим $\sin\gamma = \frac{c}{2R}$ във формулата $S = \frac{1}{2}ab\sin\gamma$, получаваме $S = \frac{abc}{4R}$.`,
      },
    ],
    examples: [
      String.raw`Триъгълник има страни **$a = 5\text{ см}$**, **$b = 8\text{ см}$** и ъгъл **$\gamma = 60^\circ$** ($\cos 60^\circ = \frac{1}{2}$). По косинусовата теорема $c^2 = 5^2 + 8^2 - 2 \cdot 5 \cdot 8 \cdot \frac{1}{2} = 25 + 64 - 40 = \mathbf{49}$, тоест **$c = 7\text{ см}$**.`,
      String.raw`Ако страна **$a = 10\text{ см}$** лежи срещу ъгъл **$\alpha = 30^\circ$** ($\sin 30^\circ = \frac{1}{2}$), то по синусовата теорема $2R = \frac{10}{0.5} = 20\text{ см}$, тоест радиусът на описаната окръжност е **$R = 10\text{ см}$**.`,
    ],
    exercises: [
      {
        question: String.raw`Намери третата страна **$c$** на триъгълник със страни **$a = 3\text{ см}$**, **$b = 5\text{ см}$** и ъгъл **$\gamma = 120^\circ$** ($\cos 120^\circ = -\frac{1}{2}$).`,
        solution: String.raw`По косинусовата теорема внимаваме със знака минус: $c^2 = 3^2 + 5^2 - 2 \cdot 3 \cdot 5 \cdot \left(-\frac{1}{2}\right) = 9 + 25 + 15 = \mathbf{49}$, следователно **$c = 7\text{ см}$**.`,
      },
      {
        question: String.raw`В $\triangle ABC$ са дадени **$a = 6\sqrt{2}\text{ см}$** и **$\alpha = 45^\circ$** ($\sin 45^\circ = \frac{\sqrt{2}}{2}$). Намери радиуса **$R$** на описаната окръжност.`,
        solution: String.raw`От $\frac{a}{\sin\alpha} = 2R$ получаваме $2R = \frac{6\sqrt{2}}{\sqrt{2}/2} = \mathbf{12\text{ см}}$, затова **$R = 6\text{ см}$**.`,
      },
    ],
  },
  en: {
    title: 'Law of Cosines and Law of Sines',
    history: String.raw`The [[mathematics/geometry/euclidean/pythagorean-theorem|Pythagorean theorem]] and [[mathematics/geometry/trigonometry/sine-and-cosine|right-triangle trigonometry]] apply only when a triangle contains a **$90^\circ$ right angle**. How did navigators, surveyors, and astronomers measure distances when real triangles are almost never right-angled? In **$1427$**, Jamshid al-Kashi formulated the general law connecting three sides and any angle, and in **$1579$** François Viète paired it with the Law of Sines, giving tools to solve **every triangle**, acute, right, or obtuse.`,
    notation: [
      {
        symbol: String.raw`a, \quad b, \quad c`,
        meaning: String.raw`Side lengths of $\triangle ABC$ lying opposite vertices $A$, $B$, and $C$ respectively.`,
      },
      {
        symbol: String.raw`\alpha, \quad \beta, \quad \gamma`,
        meaning: String.raw`Interior angles at $A$, $B$, and $C$, summing to **$180^\circ$** ($\alpha + \beta + \gamma = 180^\circ$).`,
      },
      {
        symbol: String.raw`c^2 = a^2 + b^2 - 2ab\cos\gamma`,
        meaning: String.raw`**Law of Cosines**: adds the exact correction $-2ab\cos\gamma$ to the Pythagorean theorem for an arbitrary included angle $\gamma$.`,
      },
      {
        symbol: String.raw`\frac{a}{\sin\alpha} = \frac{b}{\sin\beta} = \frac{c}{\sin\gamma} = 2R`,
        meaning: String.raw`**Law of Sines**: every side divided by the sine of its opposite angle equals the same constant, the **circumdiameter $2R$**.`,
      },
      {
        symbol: String.raw`R`,
        meaning: String.raw`**Circumradius**: the radius of the unique circle passing through vertices $A$, $B$, and $C$.`,
      },
      {
        symbol: String.raw`S = \frac{1}{2} a b \sin\gamma`,
        meaning: String.raw`**Trigonometric area formula** (from [[mathematics/geometry/euclidean/area-and-circle|triangle area]] $\frac{1}{2} a \cdot h_a$ with altitude $h_a = b\sin\gamma$).`,
      },
    ],
    axiomsAndDefinitions: String.raw`Interior angles of $\triangle ABC$ lie between **$0^\circ$** and **$180^\circ$**. On the unit circle, obtuse angles satisfy $\sin(180^\circ - \theta) = \sin\theta$ and $\cos(180^\circ - \theta) = -\cos\theta$, yielding two universal laws:`,
    axiomsList: [
      String.raw`**Law of Cosines**: $c^2 = a^2 + b^2 - 2ab\cos\gamma$ links any two sides and their included angle to the third side.`,
      String.raw`**Pythagoras as a special case**: at $\gamma = 90^\circ$, $\cos 90^\circ = 0$, leaving $c^2 = a^2 + b^2$.`,
      String.raw`**Law of Sines**: $\frac{a}{\sin\alpha} = \frac{b}{\sin\beta} = \frac{c}{\sin\gamma} = 2R$.`,
      String.raw`**Area via two sides**: since altitude $h_a = b\sin\gamma$, $S = \frac{1}{2} a b \sin\gamma$.`,
    ],
    theorem: String.raw`In any triangle $\triangle ABC$ with sides $a, b, c$, opposite angles $\alpha, \beta, \gamma$, and circumradius $R$, both the **Law of Cosines** **$c^2 = a^2 + b^2 - 2ab\cos\gamma$** and the **Law of Sines** **$\frac{a}{\sin\alpha} = \frac{b}{\sin\beta} = \frac{c}{\sin\gamma} = 2R$** hold.`,
    proof: [
      {
        step: String.raw`Place $A$ at the origin $(0, 0)$ of the [[mathematics/geometry/analytic/coordinate-plane|coordinate plane]] and side $c = AB$ along the positive horizontal axis.`,
        formula: String.raw`A(0, 0), \qquad B(c, 0), \qquad C(b\cos\alpha,\, b\sin\alpha)`,
        reason: String.raw`Because segment $AC$ has length $b$ at angle $\alpha$, $C$ sits at $(b\cos\alpha,\, b\sin\alpha)$ whether $\alpha$ is acute, right, or obtuse.`,
      },
      {
        step: String.raw`Compute the squared distance $a^2 = |BC|^2$ between $B(c, 0)$ and $C(b\cos\alpha, b\sin\alpha)$.`,
        formula: String.raw`a^2 = (b\cos\alpha - c)^2 + (b\sin\alpha - 0)^2`,
        reason: String.raw`Apply the coordinate distance formula directly.`,
      },
      {
        step: String.raw`Expand, factor $b^2(\cos^2\alpha + \sin^2\alpha)$, and substitute $\cos^2\alpha + \sin^2\alpha = 1$.`,
        formula: String.raw`a^2 = b^2(\cos^2\alpha + \sin^2\alpha) + c^2 - 2bc\cos\alpha = b^2 + c^2 - 2bc\cos\alpha`,
        reason: String.raw`By symmetry for vertex $C$ and angle $\gamma$, $c^2 = a^2 + b^2 - 2ab\cos\gamma$.`,
      },
      {
        step: String.raw`For the **Law of Sines**, write $2S$ in all three ways and draw diameter $BA' = 2R$ of the circumcircle.`,
        formula: String.raw`2S = ab\sin\gamma = bc\sin\alpha = ca\sin\beta \implies \frac{a}{\sin\alpha} = \frac{b}{\sin\beta} = \frac{c}{\sin\gamma} = 2R`,
        reason: String.raw`Dividing by $abc$ equates the three ratios, and an inscribed angle on diameter $2R$ (from [[mathematics/geometry/euclidean/circle-angles-and-tangents|inscribed angles]]) is $90^\circ$, giving $\sin\alpha = \frac{a}{2R}$.`,
      },
    ],
    keyProperties: [
      {
        title: 'Classifying angles from three sides',
        formula: String.raw`\cos\gamma = \frac{a^2 + b^2 - c^2}{2ab}`,
        text: String.raw`If **$c^2 < a^2 + b^2$** angle $\gamma$ is **acute**, if **$c^2 = a^2 + b^2$** it is **$90^\circ$**, and if **$c^2 > a^2 + b^2$** it is **obtuse**.`,
      },
      {
        title: 'When to use Law of Cosines',
        formula: String.raw`\text{Two sides and included angle (SAS), or three sides (SSS)}`,
        text: String.raw`Computes the third side from SAS data or any angle from all three side lengths.`,
      },
      {
        title: 'When to use Law of Sines',
        formula: String.raw`\text{A side and opposite angle, or circumradius } R`,
        text: String.raw`Knowing one opposite pair $(a, \alpha)$ immediately gives $R = \frac{a}{2\sin\alpha}$ and the remaining sides.`,
      },
      {
        title: 'Area via circumradius',
        formula: String.raw`S = \frac{a \cdot b \cdot c}{4R}`,
        text: String.raw`Substituting $\sin\gamma = \frac{c}{2R}$ into $S = \frac{1}{2}ab\sin\gamma$ gives $S = \frac{abc}{4R}$.`,
      },
    ],
    examples: [
      String.raw`A triangle has **$a = 5\text{ cm}$**, **$b = 8\text{ cm}$**, and **$\gamma = 60^\circ$** ($\cos 60^\circ = \frac{1}{2}$). Then $c^2 = 25 + 64 - 2 \cdot 5 \cdot 8 \cdot \frac{1}{2} = \mathbf{49}$, so **$c = 7\text{ cm}$**.`,
      String.raw`If side **$a = 10\text{ cm}$** sits opposite **$\alpha = 30^\circ$** ($\sin 30^\circ = \frac{1}{2}$), then $2R = \frac{10}{0.5} = 20\text{ cm}$, so **$R = 10\text{ cm}$**.`,
    ],
    exercises: [
      {
        question: String.raw`Find side **$c$** when **$a = 3\text{ cm}$**, **$b = 5\text{ cm}$**, and included angle **$\gamma = 120^\circ$** ($\cos 120^\circ = -\frac{1}{2}$).`,
        solution: String.raw`$c^2 = 3^2 + 5^2 - 2 \cdot 3 \cdot 5 \cdot \left(-\frac{1}{2}\right) = 9 + 25 + 15 = \mathbf{49}$, so **$c = 7\text{ cm}$**.`,
      },
      {
        question: String.raw`In $\triangle ABC$, **$a = 6\sqrt{2}\text{ cm}$** and **$\alpha = 45^\circ$** ($\sin 45^\circ = \frac{\sqrt{2}}{2}$). Find circumradius **$R$**.`,
        solution: String.raw`From $\frac{a}{\sin\alpha} = 2R$, $2R = \frac{6\sqrt{2}}{\sqrt{2}/2} = \mathbf{12\text{ cm}}$, so **$R = 6\text{ cm}$**.`,
      },
    ],
  },
  interactive: {
    type: 'law-of-cosines-lab',
    title: {
      bg: 'Косинусова и синусова теорема с описана окръжност',
      en: 'Law of Cosines and Law of Sines with circumcircle',
    },
    intro: {
      bg: String.raw`Нагласи страните $a$ и $b$ и ъгъла $\gamma$ между тях, за да наблюдаваш как косинусовата теорема намира $c$, а синусовата теорема определя радиуса $R$ на описаната окръжност.`,
      en: String.raw`Adjust sides $a$, $b$, and included angle $\gamma$ to see the Law of Cosines compute $c$ and the Law of Sines lock in the circumcircle of radius $R$.`,
    },
  },
};
