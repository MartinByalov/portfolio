// Lesson: Vectors in the Plane and the Dot Product (BG + EN, sequential plain-language foundation)
export default {
  meta: {
    id: 'vectors-in-the-plane',
    order: 4,
    year: 1881,
    yearLabel: { bg: '1881 г.', en: '1881' },
    figure: { bg: 'Джозая Уилард Гибс', en: 'Josiah Willard Gibbs' },
    timelineNote: {
      bg: 'Джозая Уилард Гибс въвежда съвременния векторен анализ и скаларното произведение за описание на посоки и сили.',
      en: 'Josiah Willard Gibbs introduces modern vector analysis and the dot product for geometry and physics.',
    },
    historyImage: {
      wikiTitle: 'Josiah_Willard_Gibbs',
      caption: {
        bg: 'Джозая Уилард Гибс (1839 - 1903), създал съвременния запис на векторите и скаларното произведение през 1881 г.',
        en: 'Josiah Willard Gibbs (1839 - 1903), who established modern vector notation and the dot product in 1881',
      },
    },
    prerequisites: [
      'mathematics/geometry/analytic/coordinate-plane',
      'mathematics/geometry/trigonometry/law-of-cosines-and-sines',
    ],
    next: ['mathematics/geometry/trigonometry/sine-and-cosine'],
  },
  bg: {
    title: 'Вектори в равнината и скаларно произведение',
    history: String.raw`Ако кажем на пилот само, че вятърът духа с **$40\text{ км/ч}$**, това стига ли му да сметне курса на самолета? Не, трябва му и **посоката** на вятъра. Величините, които имат едновременно **големина (дължина)** и **посока**, се наричат **вектори**, представяме си ги като насочени стрелки в [[mathematics/geometry/analytic/coordinate-plane|координатната равнина]]. След идеите на Грасман и Хамилтън, през **$1881$ г.** американецът Джозая Уилард Гибс създава ясния съвременен език на векторите и **скаларното произведение**, който обединява геометрията, физиката и компютърната графика.`,
    notation: [
      {
        symbol: String.raw`\vec{u} = (x_1, y_1)`,
        meaning: String.raw`**Вектор $\vec{u}$**: насочена стрелка, описана с две числа, колко стъпки мести надясно ($x_1$) и колко нагоре ($y_1$), независимо от къде започва.`,
      },
      {
        symbol: String.raw`|\vec{u}| = \sqrt{x_1^2 + y_1^2}`,
        meaning: String.raw`**Дължина (модул) на вектора**: смята се с [[mathematics/geometry/euclidean/pythagorean-theorem|Питагоровата теорема]] точно като разстоянието от $(0, 0)$ до $(x_1, y_1)$.`,
      },
      {
        symbol: String.raw`\vec{u} + \vec{v} = (x_1 + x_2,\, y_1 + y_2)`,
        meaning: String.raw`**Събиране на два вектора**: събираме поотделно хоризонталните и вертикалните им стъпки. Геометрично това е преместването „първо по $\vec{u}$, после по $\vec{v}$“ (диагоналът на успоредника).`,
      },
      {
        symbol: String.raw`k \cdot \vec{u} = (kx_1,\, ky_1)`,
        meaning: String.raw`**Умножение на вектор с число $k$ (скалар)**: разтяга или свива дължината му $|k|$ пъти, а при $k < 0$ обръща стрелката наобратно.`,
      },
      {
        symbol: String.raw`\vec{u} \cdot \vec{v} = x_1 x_2 + y_1 y_2`,
        meaning: String.raw`**Скаларно произведение** на два вектора, получава се **едно число** (а не нов вектор), което измерва доколко двете стрелки сочат в обща посока.`,
      },
      {
        symbol: String.raw`\vec{u} \perp \vec{v} \iff \vec{u} \cdot \vec{v} = 0`,
        meaning: String.raw`**Проверка за прав ъгъл ($90^\circ$)**: два ненулеви вектора са перпендикулярни точно когато скаларното им произведение е **$0$**.`,
      },
    ],
    axiomsAndDefinitions: String.raw`Насочената отсечка $\overrightarrow{AB}$ от точка $A(x_A, y_A)$ до $B(x_B, y_B)$ има координати $(x_B - x_A,\, y_B - y_A)$. Всички стрелки с еднаква дължина и посока са един и същ вектор, за който важат четири правила:`,
    axiomsList: [
      String.raw`**Правило на триъгълника и успоредника**: преместване по $\vec{u}$, последвано от преместване по $\vec{v}$, дава общото преместване $\vec{u} + \vec{v} = (x_1 + x_2,\, y_1 + y_2)$.`,
      String.raw`**Дължина и скаларен квадрат**: $\vec{u} \cdot \vec{u} = x_1^2 + y_1^2 = |\vec{u}|^2$, тоест скаларното произведение на вектор със самия него е квадратът на дължината му.`,
      String.raw`**Две лица на скаларното произведение**: можем да го сметнем алгебрично като $x_1 x_2 + y_1 y_2$, а геометрично то е равно на $|\vec{u}|\,|\vec{v}|\cos\theta$, където $\theta$ е ъгълът между векторите (виж [[mathematics/geometry/trigonometry/sine-and-cosine|косинус]]).`,
      String.raw`**Определяне на ъгъла по знака**: скаларното произведение е **положително ($> 0$)** при остър ъгъл, **нула ($= 0$)** при прав ъгъл и **отрицателно ($< 0$)** при тъп ъгъл.`,
    ],
    theorem: String.raw`За всеки два ненулеви вектора $\vec{u} = (x_1, y_1)$ и $\vec{v} = (x_2, y_2)$ с ъгъл $\theta$ между тях ($0^\circ \le \theta \le 180^\circ$) е изпълнено равенството **$x_1 x_2 + y_1 y_2 = |\vec{u}|\,|\vec{v}|\cos\theta$**, откъдето следва **$\vec{u} \perp \vec{v} \iff x_1 x_2 + y_1 y_2 = 0$**.`,
    proof: [
      {
        step: String.raw`Поставяме началото на $\vec{u}$ и $\vec{v}$ в една и съща точка $O$. Отсечката между върховете им е векторът разлика $\vec{u} - \vec{v} = (x_1 - x_2,\, y_1 - y_2)$, така че трите вектора образуват триъгълник с ъгъл $\theta$ между $\vec{u}$ и $\vec{v}$.`,
        formula: String.raw`|\vec{u} - \vec{v}|^2 = |\vec{u}|^2 + |\vec{v}|^2 - 2|\vec{u}|\,|\vec{v}|\cos\theta`,
        reason: String.raw`Прилагаме [[mathematics/geometry/trigonometry/law-of-cosines-and-sines|косинусовата теорема]] за страната срещу ъгъла $\theta$.`,
      },
      {
        step: String.raw`Сега записваме квадрата на дължината $|\vec{u} - \vec{v}|^2$ директно чрез координатите $(x_1 - x_2,\, y_1 - y_2)$.`,
        formula: String.raw`|\vec{u} - \vec{v}|^2 = (x_1 - x_2)^2 + (y_1 - y_2)^2`,
        reason: String.raw`Използваме формулата за дължина на вектор по Питагоровата теорема.`,
      },
      {
        step: String.raw`Разкриваме скобите в $(x_1 - x_2)^2 + (y_1 - y_2)^2$ и групираме $x_1^2 + y_1^2 = |\vec{u}|^2$ и $x_2^2 + y_2^2 = |\vec{v}|^2$.`,
        formula: String.raw`|\vec{u} - \vec{v}|^2 = (x_1^2 + y_1^2) + (x_2^2 + y_2^2) - 2(x_1 x_2 + y_1 y_2) = |\vec{u}|^2 + |\vec{v}|^2 - 2(x_1 x_2 + y_1 y_2)`,
        reason: String.raw`Смесените членове $-2x_1 x_2$ и $-2y_1 y_2$ дават точно $-2(x_1 x_2 + y_1 y_2)$.`,
      },
      {
        step: String.raw`Сравняваме двата равносилни записа за $|\vec{u} - \vec{v}|^2$, съкращаваме $|\vec{u}|^2 + |\vec{v}|^2$ и делим на $-2$.`,
        formula: String.raw`x_1 x_2 + y_1 y_2 = |\vec{u}|\,|\vec{v}|\cos\theta`,
        reason: String.raw`Понеже $|\vec{u}| > 0$ и $|\vec{v}| > 0$, дясната страна е нула точно когато $\cos\theta = 0$, тоест при **$\theta = 90^\circ$**.`,
      },
    ],
    keyProperties: [
      {
        title: 'Точно намиране на ъгъла между два вектора',
        formula: String.raw`\cos\theta = \frac{x_1 x_2 + y_1 y_2}{\sqrt{x_1^2 + y_1^2}\cdot\sqrt{x_2^2 + y_2^2}}`,
        text: String.raw`Само с четири умножения и едно деление изчисляваме косинуса на ъгъла между произволни два вектора.`,
      },
      {
        title: 'Успоредни (колинеарни) вектори',
        formula: String.raw`\vec{u} \parallel \vec{v} \iff x_1 y_2 - x_2 y_1 = 0`,
        text: String.raw`Два вектора сочат по една и съща или успоредни прави точно когато координатите им са пропорционални ($\vec{v} = k\vec{u}$).`,
      },
      {
        title: 'Как завъртаме вектор на 90° мигновено',
        formula: String.raw`\vec{u} = (a, b) \implies \vec{u}_{\perp} = (-b, a)`,
        text: String.raw`Проверяваме скаларното произведение: $a(-b) + b \cdot a = \mathbf{0}$. Тоест размяната на двете числа и смяната на единия знак обръща вектора точно на **$90^\circ$**.`,
      },
      {
        title: 'Лице на успоредник от два вектора',
        formula: String.raw`S = |x_1 y_2 - x_2 y_1|`,
        text: String.raw`Абсолютната стойност на числото $x_1 y_2 - x_2 y_1$ дава точно лицето на успоредника, построен върху стрелките $\vec{u}$ и $\vec{v}$.`,
      },
    ],
    examples: [
      String.raw`Векторите $\vec{u} = (3, 4)$ и $\vec{v} = (-4, 3)$ имат дължини **$|\vec{u}| = |\vec{v}| = 5$**, а скаларното им произведение е $3 \cdot (-4) + 4 \cdot 3 = -12 + 12 = \mathbf{0}$. Тоест те са **перпендикулярни**.`,
      String.raw`За $\vec{u} = (2, 1)$ и $\vec{v} = (1, 3)$ сборът е **$\vec{u} + \vec{v} = (3, 4)$**, а скаларното произведение е $2 \cdot 1 + 1 \cdot 3 = \mathbf{5} > 0$, затова ъгълът е остър ($\cos\theta = \frac{5}{\sqrt{5}\sqrt{10}} = \frac{\sqrt{2}}{2}$, тоест **$\theta = 45^\circ$**).`,
    ],
    exercises: [
      {
        question: String.raw`Дадени са $\vec{u} = (4, -2)$ и $\vec{v} = (3, m)$. За коя стойност на **$m$** двата вектора са перпендикулярни?`,
        solution: String.raw`Приравняваме скаларното произведение на нула: $4 \cdot 3 + (-2) \cdot m = 0 \implies 12 - 2m = 0 \implies \mathbf{m = 6}$.`,
      },
      {
        question: String.raw`Намери дължината на сбора $\vec{u} + \vec{v}$, ако $\vec{u} = (1, 5)$ и $\vec{v} = (5, 3)$.`,
        solution: String.raw`Събираме съответните координати: $\vec{u} + \vec{v} = (1 + 5,\, 5 + 3) = \mathbf{(6, 8)}$. Дължината му е $\sqrt{6^2 + 8^2} = \sqrt{100} = \mathbf{10}$.`,
      },
    ],
  },
  en: {
    title: 'Vectors in the Plane and the Dot Product',
    history: String.raw`Telling a pilot only that the wind blows at **$40\text{ km/h}$** is not enough to plan a flight, the pilot also needs its **direction**. Quantities combining both **magnitude (length)** and **direction** are called **vectors**, drawn as directed arrows in the [[mathematics/geometry/analytic/coordinate-plane|coordinate plane]]. Building on Grassmann and Hamilton, in **$1881$** American physicist Josiah Willard Gibbs forged modern vector notation and the **dot product**, unifying geometry, physics, and 3D graphics.`,
    notation: [
      {
        symbol: String.raw`\vec{u} = (x_1, y_1)`,
        meaning: String.raw`**Vector $\vec{u}$**: an arrow described by two steps, $x_1$ horizontally and $y_1$ vertically, regardless of starting point.`,
      },
      {
        symbol: String.raw`|\vec{u}| = \sqrt{x_1^2 + y_1^2}`,
        meaning: String.raw`**Magnitude (length)** of $\vec{u}$, computed by the [[mathematics/geometry/euclidean/pythagorean-theorem|Pythagorean theorem]].`,
      },
      {
        symbol: String.raw`\vec{u} + \vec{v} = (x_1 + x_2,\, y_1 + y_2)`,
        meaning: String.raw`**Vector addition**: add horizontal and vertical steps separately, geometrically, walking along $\vec{u}$ then $\vec{v}$ (parallelogram diagonal).`,
      },
      {
        symbol: String.raw`k \cdot \vec{u} = (kx_1,\, ky_1)`,
        meaning: String.raw`**Scalar multiplication**: stretches or shrinks length by $|k|$, reversing direction when $k < 0$.`,
      },
      {
        symbol: String.raw`\vec{u} \cdot \vec{v} = x_1 x_2 + y_1 y_2`,
        meaning: String.raw`**Dot product** of two vectors, outputs a **single number** (not a vector!) measuring how strongly two arrows align.`,
      },
      {
        symbol: String.raw`\vec{u} \perp \vec{v} \iff \vec{u} \cdot \vec{v} = 0`,
        meaning: String.raw`**Right-angle test ($90^\circ$)**: two nonzero vectors are perpendicular if and only if their dot product equals **$0$**.`,
      },
    ],
    axiomsAndDefinitions: String.raw`The displacement $\overrightarrow{AB}$ from $A(x_A, y_A)$ to $B(x_B, y_B)$ has components $(x_B - x_A,\, y_B - y_A)$. Arrows with equal length and direction define one free vector governed by four rules:`,
    axiomsList: [
      String.raw`**Triangle and parallelogram rule**: moving along $\vec{u}$ then $\vec{v}$ yields $\vec{u} + \vec{v} = (x_1 + x_2,\, y_1 + y_2)$.`,
      String.raw`**Length squared**: $\vec{u} \cdot \vec{u} = x_1^2 + y_1^2 = |\vec{u}|^2$.`,
      String.raw`**Two forms of the dot product**: algebraically $x_1 x_2 + y_1 y_2$, and geometrically $|\vec{u}|\,|\vec{v}|\cos\theta$, where $\theta$ is the angle between them (using [[mathematics/geometry/trigonometry/sine-and-cosine|cosine]]).`,
      String.raw`**Angle sign test**: the dot product is **positive ($> 0$)** for acute angles, **zero ($= 0$)** for $90^\circ$, and **negative ($< 0$)** for obtuse angles.`,
    ],
    theorem: String.raw`For any two nonzero vectors $\vec{u} = (x_1, y_1)$ and $\vec{v} = (x_2, y_2)$ separated by angle $\theta$ ($0^\circ \le \theta \le 180^\circ$), **$x_1 x_2 + y_1 y_2 = |\vec{u}|\,|\vec{v}|\cos\theta$**, and therefore **$\vec{u} \perp \vec{v} \iff x_1 x_2 + y_1 y_2 = 0$**.`,
    proof: [
      {
        step: String.raw`Place the tails of $\vec{u}$ and $\vec{v}$ at a shared origin $O$. Their tips are joined by $\vec{u} - \vec{v} = (x_1 - x_2,\, y_1 - y_2)$, forming a triangle with angle $\theta$ between $\vec{u}$ and $\vec{v}$.`,
        formula: String.raw`|\vec{u} - \vec{v}|^2 = |\vec{u}|^2 + |\vec{v}|^2 - 2|\vec{u}|\,|\vec{v}|\cos\theta`,
        reason: String.raw`Apply the [[mathematics/geometry/trigonometry/law-of-cosines-and-sines|Law of Cosines]] to the side opposite $\theta$.`,
      },
      {
        step: String.raw`Write the same squared length $|\vec{u} - \vec{v}|^2$ directly in coordinates.`,
        formula: String.raw`|\vec{u} - \vec{v}|^2 = (x_1 - x_2)^2 + (y_1 - y_2)^2`,
        reason: String.raw`Apply the Pythagorean length formula to $(x_1 - x_2,\, y_1 - y_2)$.`,
      },
      {
        step: String.raw`Expand the squares and group $x_1^2 + y_1^2 = |\vec{u}|^2$ and $x_2^2 + y_2^2 = |\vec{v}|^2$.`,
        formula: String.raw`|\vec{u} - \vec{v}|^2 = |\vec{u}|^2 + |\vec{v}|^2 - 2(x_1 x_2 + y_1 y_2)`,
        reason: String.raw`The cross terms $-2x_1 x_2 - 2y_1 y_2$ factor cleanly as $-2(x_1 x_2 + y_1 y_2)$.`,
      },
      {
        step: String.raw`Equate both expressions for $|\vec{u} - \vec{v}|^2$, cancel $|\vec{u}|^2 + |\vec{v}|^2$, and divide by $-2$.`,
        formula: String.raw`x_1 x_2 + y_1 y_2 = |\vec{u}|\,|\vec{v}|\cos\theta`,
        reason: String.raw`Since $|\vec{u}| > 0$ and $|\vec{v}| > 0$, the product vanishes exactly when $\cos\theta = 0$, i.e., **$\theta = 90^\circ$**.`,
      },
    ],
    keyProperties: [
      {
        title: 'Computing the angle between two vectors',
        formula: String.raw`\cos\theta = \frac{x_1 x_2 + y_1 y_2}{\sqrt{x_1^2 + y_1^2}\cdot\sqrt{x_2^2 + y_2^2}}`,
        text: String.raw`Coordinate arithmetic gives the exact angle between any pair of vectors.`,
      },
      {
        title: 'Parallel (collinear) vectors',
        formula: String.raw`\vec{u} \parallel \vec{v} \iff x_1 y_2 - x_2 y_1 = 0`,
        text: String.raw`Two vectors align along parallel lines precisely when their components are proportional ($\vec{v} = k\vec{u}$).`,
      },
      {
        title: 'Instant 90-degree rotation',
        formula: String.raw`\vec{u} = (a, b) \implies \vec{u}_{\perp} = (-b, a)`,
        text: String.raw`Since $a(-b) + b \cdot a = \mathbf{0}$, swapping components and flipping one sign rotates any vector by **$90^\circ$**.`,
      },
      {
        title: 'Parallelogram area',
        formula: String.raw`S = |x_1 y_2 - x_2 y_1|`,
        text: String.raw`The absolute value $|x_1 y_2 - x_2 y_1|$ equals the exact area spanned by $\vec{u}$ and $\vec{v}$.`,
      },
    ],
    examples: [
      String.raw`Vectors $\vec{u} = (3, 4)$ and $\vec{v} = (-4, 3)$ each have length **$5$**, and their dot product is $3(-4) + 4(3) = \mathbf{0}$, so they are **perpendicular**.`,
      String.raw`For $\vec{u} = (2, 1)$ and $\vec{v} = (1, 3)$, the sum is **$(3, 4)$** and dot product is $2 + 3 = \mathbf{5} > 0$, giving an acute angle ($\cos\theta = \frac{\sqrt{2}}{2}$, **$\theta = 45^\circ$**).`,
    ],
    exercises: [
      {
        question: String.raw`For what value of **$m$** are $\vec{u} = (4, -2)$ and $\vec{v} = (3, m)$ perpendicular?`,
        solution: String.raw`Set dot product to zero: $4 \cdot 3 + (-2)m = 0 \implies 12 - 2m = 0 \implies \mathbf{m = 6}$.`,
      },
      {
        question: String.raw`Find the magnitude of $\vec{u} + \vec{v}$ when $\vec{u} = (1, 5)$ and $\vec{v} = (5, 3)$.`,
        solution: String.raw`Add components: $\vec{u} + \vec{v} = \mathbf{(6, 8)}$, whose length is $\sqrt{6^2 + 8^2} = \sqrt{100} = \mathbf{10}$.`,
      },
    ],
  },
  interactive: {
    type: 'vectors-plane-lab',
    title: {
      bg: 'Вектори в равнината: сбор, скаларно произведение и ъгъл θ',
      en: 'Plane vectors lab: sum, dot product, and angle θ',
    },
    intro: {
      bg: String.raw`Задай координатите на $\vec{u} = (u_x, u_y)$ и $\vec{v} = (v_x, v_y)$, за да видиш успоредника на сбора $\vec{u} + \vec{v}$, скаларното произведение $\vec{u} \cdot \vec{v}$ и ъгъла между тях.`,
      en: String.raw`Set components for $\vec{u} = (u_x, u_y)$ and $\vec{v} = (v_x, v_y)$ to inspect their parallelogram sum $\vec{u} + \vec{v}$, dot product $\vec{u} \cdot \vec{v}$, and exact angle.`,
    },
  },
};
