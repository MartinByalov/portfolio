// Lesson: The Pythagorean Theorem (BG + EN, complete rigorous foundation in clear literary prose)
export default {
  meta: {
    id: 'pythagorean-theorem',
    order: 2,
    year: -530,
    yearLabel: { bg: 'ок. 530 пр.н.е.', en: 'c. 530 BCE' },
    figure: { bg: 'Питагор от Самос', en: 'Pythagoras' },
    timelineNote: {
      bg: 'Питагорейската школа свързва геометрията с числата чрез равенството $a^2 + b^2 = c^2$ и открива първите ирационални дължини.',
      en: 'The Pythagorean school united geometry and numbers through $a^2 + b^2 = c^2$ and uncovered the first irrational lengths.',
    },
    historyImage: {
      wikiTitle: 'Pythagoras',
      caption: {
        bg: 'Бюст на Питагор от Самос, VI век пр.н.е.',
        en: 'Bust of Pythagoras of Samos, 6th century BCE',
      },
    },
    prerequisites: ['mathematics/geometry/euclidean/lines-and-angles'],
    next: ['mathematics/arithmetic/integers/divisibility'],
  },
  bg: {
    title: 'Питагоровата теорема',
    history:
      'Строителите в Древен Египет и Вавилон познавали триъгълника със страни **$3$**, **$4$** и **$5$**, за да чертаят точни **прави ъгли** на земята. Около **$530$ г. пр.н.е.** **Питагор от Самос** и неговата школа превръщат това практическо правило в обща теорема за **всеки правоъгълен триъгълник**. От същата формула скоро изниква и неочаквано откритие: диагоналът на квадрат със страна **$1$** има дължина **$\\sqrt{2}$**, която не може да се запише като обикновена дроб.',
    notation: [
      {
        symbol: String.raw`x^2`,
        meaning: String.raw`**Квадрат** на числото $x$, тоест $x \cdot x$. Геометрично това е **лицето на квадрат** със страна $x$.`,
      },
      {
        symbol: String.raw`\sqrt{x}`,
        meaning: String.raw`**Корен квадратен** от $x$: неотрицателното число, чийто квадрат е равен на $x$. Например $\sqrt{25} =$ **$5$**, защото $5^2 =$ **$25$**.`,
      },
      {
        symbol: String.raw`\angle C = 90^\circ`,
        meaning: String.raw`Ъгълът при върха $C$ е **прав ъгъл** и има мярка точно **$90$ градуса**.`,
      },
      {
        symbol: String.raw`S_{\text{голям}}`,
        meaning: String.raw`Буквата $S$ означава **лице** на геометрична фигура, а пояснението долу уточнява за коя фигура се отнася.`,
      },
      {
        symbol: String.raw`2ab`,
        meaning: String.raw`В алгебрата точката за умножение между число и букви често се изпуска, затова $2ab$ е кратък запис за $2 \cdot a \cdot b$.`,
      },
      {
        symbol: String.raw`d \notin \mathbb{Q}`,
        meaning: String.raw`Знакът $\notin$ означава „**не принадлежи на**“, а $\mathbb{Q}$ е множеството на **рационалните числа** (обикновените дроби). Така $\sqrt{2} \notin \mathbb{Q}$ казва, че $\sqrt{2}$ не е обикновена дроб.`,
      },
      {
        symbol: String.raw`|x_2 - x_1|`,
        meaning: String.raw`Неотрицателната разлика (**разстоянието**) между две числа по числовата ос, без значение кое от тях е по-голямо.`,
      },
      {
        symbol: String.raw`\neq`,
        meaning: String.raw`Чете се „**не е равно на**“ и показва, че две стойности не съвпадат.`,
      },
    ],
    axiomsAndDefinitions: String.raw`Стъпвайки на свойствата на [[mathematics/geometry/euclidean/lines-and-angles|правите ъгли и сбора от $180^\circ$ в триъгълник]], наричаме **правоъгълен** всеки триъгълник с един прав ъгъл от **$90^\circ$**. Използваме три основни правила:`,
    axiomsList: [
      String.raw`**Катети и хипотенуза**: двете страни $a$ и $b$, които образуват правия ъгъл, се наричат **катети**, а най-дългата страна $c$ срещу правия ъгъл се нарича **хипотенуза**.`,
      String.raw`**Лице на квадрат и правоъгълен триъгълник**: квадрат със страна $x$ има лице **$x^2$**. Два еднакви правоъгълни триъгълника с катети $a$ и $b$ образуват правоъгълник с лице $a \cdot b$, затова лицето на един такъв триъгълник е **$\frac{a \cdot b}{2}$**.`,
      String.raw`**Събиране на лица**: две фигури, съставени от еднакви незастъпващи се части без празнини, винаги имат **равно общо лице**.`,
    ],
    theorem: String.raw`Във всеки **правоъгълен триъгълник** с катети $a$, $b$ и хипотенуза $c$ сборът от квадратите на катетите е равен на квадрата на хипотенузата: **$a^2 + b^2 = c^2$**.`,
    proof: [
      {
        step: String.raw`Построяваме голям квадрат със страна **$a + b$** и разполагаме в четирите му ъгъла **четири** еднакви правоъгълни триъгълника с катети $a$ и $b$ и хипотенуза $c$.`,
        formula: String.raw`S_{\text{голям}} = (a + b)^2`,
        reason: String.raw`Всяка страна на големия квадрат се състои от отсечки с дължини $a$ и $b$, затова общото му лице е **$(a + b)^2$**.`,
      },
      {
        step: String.raw`Проверяваме, че свободната четиристранна фигура в средата, оградена от четирите хипотенузи $c$, е точно **квадрат със страна $c$**.`,
        formula: String.raw`\alpha + \beta = 90^\circ \implies 180^\circ - (\alpha + \beta) = 90^\circ`,
        reason: String.raw`Четирите страни в средата имат равна дължина $c$. По всяка външна страна двата съседни триъгълника допират своите два [[mathematics/geometry/euclidean/lines-and-angles|остри ъгъла]] $\alpha$ и $\beta$, чийто сбор е **$90^\circ$**, така че между тях остава точно **$90^\circ$**.`,
      },
      {
        step: String.raw`Изразяваме лицето на големия квадрат като сбор от вътрешния квадрат $c^2$ и четирите триъгълника.`,
        formula: String.raw`(a + b)^2 = c^2 + 4 \cdot \frac{a \cdot b}{2} = c^2 + 2ab`,
        reason: String.raw`Четирите триъгълника и вътрешният квадрат покриват целия голям квадрат **без припокриване** и без празнини.`,
      },
      {
        step: String.raw`Разделяме същия квадрат със страна $a + b$ по друг начин, на квадрат $a^2$, квадрат $b^2$ и два правоъгълника $a \cdot b$, след което изваждаме **$2ab$** от двете страни.`,
        formula: String.raw`a^2 + 2ab + b^2 = c^2 + 2ab \implies a^2 + b^2 = c^2`,
        reason: String.raw`Тъй като $(a+b)(a+b) = a^2 + 2ab + b^2$, изваждането на еднаквото събираемо **$2ab$** от двете страни оставя точно **$a^2 + b^2 = c^2$**.`,
      },
    ],
    keyProperties: [
      {
        title: 'Обратна Питагорова теорема',
        formula: String.raw`a^2 + b^2 = c^2 \implies \angle C = 90^\circ`,
        text: String.raw`Ако страните $a$, $b$ и $c$ на един триъгълник изпълняват **$a^2 + b^2 = c^2$**, то ъгълът срещу страната $c$ е точно **$90^\circ$**. Така проверяваме дали ъгълът е прав само чрез измерване на дължините.`,
      },
      {
        title: 'Питагорови тройки цели числа',
        formula: String.raw`3^2 + 4^2 = 5^2, \qquad 5^2 + 12^2 = 13^2, \qquad 8^2 + 15^2 = 17^2`,
        text: String.raw`Положителните цели числа $(a, b, c)$, които изпълняват $a^2 + b^2 = c^2$, се наричат **Питагорови тройки**. Умножаването на една тройка с цяло число $k$ дава нови тройки, например **$(6, 8, 10)$**.`,
      },
      {
        title: 'Диагонал на квадрат и ирационални числа',
        formula: String.raw`d^2 = 1^2 + 1^2 = 2 \implies d = \sqrt{2} \notin \mathbb{Q}`,
        text: String.raw`За квадрат със страна **$1$** диагоналът има квадрат **$2$**. Дължината **$\sqrt{2}$** не може да се запише като обикновена дроб, което показва съществуването на ирационални числа.`,
      },
      {
        title: 'Разстояние между две точки в равнината',
        formula: String.raw`d = \sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}`,
        text: String.raw`Отсечката между две точки в равнината с координати $(x_1, y_1)$ и $(x_2, y_2)$ е **хипотенуза** на правоъгълен триъгълник с катети $|x_2 - x_1|$ и $|y_2 - y_1|$.`,
      },
    ],
    examples: [
      String.raw`Правоъгълен триъгълник с катети $a =$ **$3$** и $b =$ **$4$** има хипотенуза $c = \sqrt{3^2 + 4^2} = \sqrt{9 + 16} = \sqrt{25} =$ **$5$**.`,
      String.raw`Ако хипотенузата е $c =$ **$13$**, а единият катет е $a =$ **$5$**, намираме другия катет чрез $b^2 = 13^2 - 5^2 = 169 - 25 =$ **$144$**, следователно $b =$ **$12$**.`,
    ],
    exercises: [
      {
        question: String.raw`Намери дължината на хипотенузата $c$ на правоъгълен триъгълник с катети $a =$ **$6$** и $b =$ **$8$**.`,
        solution: String.raw`Пресмятаме $c^2 = 6^2 + 8^2 = 36 + 64 =$ **$100$**, следователно $c = \sqrt{100} =$ **$10$**.`,
      },
      {
        question: String.raw`Триъгълник има страни **$5$**, **$6$** и **$8$**. Правоъгълен ли е този триъгълник?`,
        solution: String.raw`Проверяваме $5^2 + 6^2 = 25 + 36 =$ **$61$**, докато $8^2 =$ **$64$**. Тъй като **$61 \neq 64$**, триъгълникът **не е правоъгълен**.`,
      },
    ],
  },
  en: {
    title: 'The Pythagorean Theorem',
    history:
      'Builders in Ancient Egypt and Babylon used the **$3$-$4$-$5$** triangle to lay out crisp **right angles** on the ground. Around **530 BCE**, **Pythagoras of Samos** and his school turned this practical craft into a universal theorem for **every right triangle**. From the very same equation came a startling discovery: the diagonal of a square of side **$1$** has length **$\\sqrt{2}$**, which cannot be written as any fraction of whole numbers.',
    notation: [
      {
        symbol: String.raw`x^2`,
        meaning: String.raw`The **square** of $x$, meaning $x \cdot x$. Geometrically it is the **area of a square** with side length $x$.`,
      },
      {
        symbol: String.raw`\sqrt{x}`,
        meaning: String.raw`**Square root** of $x$: the nonnegative number whose square equals $x$. For example, $\sqrt{25} =$ **$5$** because $5^2 =$ **$25$**.`,
      },
      {
        symbol: String.raw`\angle C = 90^\circ`,
        meaning: String.raw`The angle at vertex $C$ is a **right angle** measuring exactly **$90$ degrees**.`,
      },
      {
        symbol: String.raw`A_{\text{large}}`,
        meaning: String.raw`The letter $A$ stands for **area**, and the subscript clarifies which exact shape is being measured.`,
      },
      {
        symbol: String.raw`2ab`,
        meaning: String.raw`In algebra, multiplication dots between numbers and letters are often omitted, so $2ab$ is shorthand for $2 \cdot a \cdot b$.`,
      },
      {
        symbol: String.raw`d \notin \mathbb{Q}`,
        meaning: String.raw`The sign $\notin$ reads "**does not belong to**", and $\mathbb{Q}$ is the set of **rational numbers** (fractions). Thus $\sqrt{2} \notin \mathbb{Q}$ says $\sqrt{2}$ is not a fraction.`,
      },
      {
        symbol: String.raw`|x_2 - x_1|`,
        meaning: String.raw`Nonnegative difference (**distance**) between two numbers on a number line, regardless of which one is larger.`,
      },
      {
        symbol: String.raw`\neq`,
        meaning: String.raw`Read "**is not equal to**", showing that two expressions have different values.`,
      },
    ],
    axiomsAndDefinitions: String.raw`Using [[mathematics/geometry/euclidean/lines-and-angles|right angles and the $180^\circ$ triangle angle sum]], a **right triangle** is a triangle with one **$90^\circ$** angle. We rely on three basic facts:`,
    axiomsList: [
      String.raw`**Legs and hypotenuse**: the two sides $a$ and $b$ meeting at the right angle are called **legs**, and the longest side $c$ opposite the right angle is the **hypotenuse**.`,
      String.raw`**Areas of a square and a right triangle**: a square of side $x$ has area **$x^2$**. Two copies of a right triangle with legs $a$ and $b$ form an $a \times b$ rectangle, so one triangle has area **$\frac{a \cdot b}{2}$**.`,
      String.raw`**Adding areas**: any shape split into non-overlapping pieces without gaps has total area equal to the **sum of the areas of its pieces**.`,
    ],
    theorem: String.raw`In every **right triangle** with legs $a$, $b$ and hypotenuse $c$, the sum of the squares of the legs equals the square of the hypotenuse: **$a^2 + b^2 = c^2$**.`,
    proof: [
      {
        step: String.raw`Construct a large square of side **$a + b$** and place **four** identical copies of the right triangle (legs $a$, $b$ and hypotenuse $c$) in its four corners.`,
        formula: String.raw`A_{\text{large}} = (a + b)^2`,
        reason: String.raw`Each outer edge splits into segments of length $a$ and $b$, so the total area of the large square is **$(a + b)^2$**.`,
      },
      {
        step: String.raw`Verify that the inner four-sided region bounded by the four hypotenuses $c$ is an exact **square of side $c$**.`,
        formula: String.raw`\alpha + \beta = 90^\circ \implies 180^\circ - (\alpha + \beta) = 90^\circ`,
        reason: String.raw`All four inner sides have length $c$. At each corner along the outer straight edge, the two [[mathematics/geometry/euclidean/lines-and-angles|acute angles]] $\alpha$ and $\beta$ of the right triangle add to **$90^\circ$**, leaving an interior angle of exactly **$90^\circ$**.`,
      },
      {
        step: String.raw`Express the area of the large square as the inner square $c^2$ plus the four right triangles.`,
        formula: String.raw`(a + b)^2 = c^2 + 4 \cdot \frac{a \cdot b}{2} = c^2 + 2ab`,
        reason: String.raw`The four triangles and the inner square tile the entire large square **with no overlaps** and no gaps.`,
      },
      {
        step: String.raw`Split the same $(a + b)$ square into an $a^2$ square, a $b^2$ square, and two $a \times b$ rectangles, then subtract **$2ab$** from both sides.`,
        formula: String.raw`a^2 + 2ab + b^2 = c^2 + 2ab \implies a^2 + b^2 = c^2`,
        reason: String.raw`Since $(a + b)(a + b) = a^2 + 2ab + b^2$, removing the matching **$2ab$** term from both sides leaves **$a^2 + b^2 = c^2$**.`,
      },
    ],
    keyProperties: [
      {
        title: 'Converse of the Pythagorean theorem',
        formula: String.raw`a^2 + b^2 = c^2 \implies \angle C = 90^\circ`,
        text: String.raw`If the side lengths $a$, $b$, and $c$ of a triangle satisfy **$a^2 + b^2 = c^2$**, then the angle opposite side $c$ must be **$90^\circ$**. This lets us verify right angles using length measurements alone.`,
      },
      {
        title: 'Pythagorean triples of whole numbers',
        formula: String.raw`3^2 + 4^2 = 5^2, \qquad 5^2 + 12^2 = 13^2, \qquad 8^2 + 15^2 = 17^2`,
        text: String.raw`Positive whole-number triples $(a, b, c)$ satisfying $a^2 + b^2 = c^2$ are called **Pythagorean triples**. Scaling any triple by a whole number $k$ yields further triples such as **$(6, 8, 10)$**.`,
      },
      {
        title: 'Square diagonal and irrational lengths',
        formula: String.raw`d^2 = 1^2 + 1^2 = 2 \implies d = \sqrt{2} \notin \mathbb{Q}`,
        text: String.raw`For a square of side **$1$**, the diagonal has square **$2$**. Because **$\sqrt{2}$** cannot be written as a fraction of whole numbers, geometry reveals irrational lengths.`,
      },
      {
        title: 'Distance between two points in the plane',
        formula: String.raw`d = \sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}`,
        text: String.raw`The segment joining points $(x_1, y_1)$ and $(x_2, y_2)$ in a coordinate grid is the **hypotenuse** of a right triangle with legs $|x_2 - x_1|$ and $|y_2 - y_1|$.`,
      },
    ],
    examples: [
      String.raw`A right triangle with legs $a =$ **$3$** and $b =$ **$4$** has hypotenuse $c = \sqrt{3^2 + 4^2} = \sqrt{9 + 16} = \sqrt{25} =$ **$5$**.`,
      String.raw`If the hypotenuse is $c =$ **$13$** and one leg is $a =$ **$5$**, then $b^2 = 13^2 - 5^2 = 169 - 25 =$ **$144$**, so the other leg is $b =$ **$12$**.`,
    ],
    exercises: [
      {
        question: String.raw`Find the hypotenuse $c$ of a right triangle with legs $a =$ **$6$** and $b =$ **$8$**.`,
        solution: String.raw`Compute $c^2 = 6^2 + 8^2 = 36 + 64 =$ **$100$**, so $c = \sqrt{100} =$ **$10$**.`,
      },
      {
        question: String.raw`A triangle has sides **$5$**, **$6$**, and **$8$**. Is it a right triangle?`,
        solution: String.raw`Check $5^2 + 6^2 = 25 + 36 =$ **$61$**, whereas $8^2 =$ **$64$**. Because **$61 \neq 64$**, the triangle is **not a right triangle**.`,
      },
    ],
  },
  interactive: {
    type: 'pythagoras-lab',
    title: {
      bg: 'Квадрати върху страните на правоъгълен триъгълник',
      en: 'Squares on the sides of a right triangle',
    },
    intro: {
      bg: String.raw`Променяй катетите $a$ и $b$ или избери известна тройка, за да видиш триъгълника и точната връзка между лицата $a^2$, $b^2$ и $c^2$.`,
      en: String.raw`Change legs $a$ and $b$ or choose a classic triple to inspect the scaled triangle and the exact relation between areas $a^2$, $b^2$, and $c^2$.`,
    },
  },
};
