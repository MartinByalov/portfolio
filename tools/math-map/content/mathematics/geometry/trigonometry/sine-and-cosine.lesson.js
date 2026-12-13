// Lesson: Sine, Cosine, and Tangent (BG + EN, sequential plain-language foundation)
export default {
  meta: {
    id: 'sine-and-cosine',
    order: 1,
    year: -140,
    yearLabel: { bg: 'ок. 140 пр.н.е.', en: 'c. 140 BCE' },
    figure: { bg: 'Хипарх от Никея', en: 'Hipparchus of Nicaea' },
    timelineNote: {
      bg: 'Астрономът Хипарх съставя първата таблица с хорди, поставяйки началото на тригонометрията.',
      en: 'Astronomer Hipparchus compiles the first table of chords, founding trigonometry.',
    },
    historyImage: {
      wikiTitle: 'Hipparchus',
      caption: {
        bg: 'Хипарх от Никея (ок. 190 - 120 пр.н.е.), създател на първите тригонометрични таблици',
        en: 'Hipparchus of Nicaea (c. 190 - 120 BCE), creator of the earliest trigonometric tables',
      },
    },
    prerequisites: [
      'mathematics/geometry/euclidean/pythagorean-theorem',
      'mathematics/geometry/euclidean/similar-triangles',
    ],
    next: ['mathematics/geometry/analytic/coordinate-plane'],
  },
  bg: {
    title: 'Синус, косинус и тангенс',
    history: String.raw`Древните астрономи искали да измерват разстояния до Луната и Слънцето, макар да можели да мерят само **ъгли** с уреди от Земята. Около **$140$ г. пр.н.е.** Хипарх от Никея забелязва ключово следствие от [[mathematics/geometry/euclidean/similar-triangles|подобните триъгълници]]: ако фиксираме един остър ъгъл $\alpha$ в правоъгълен триъгълник, то отношенията между страните му винаги са **едни и същи числа**, без значение дали триъгълникът е малък на лист хартия, или огромен между две звезди. Така се ражда **тригонометрията** („измерване на триъгълници“) с трите главни отношения: **синус**, **косинус** и **тангенс**.`,
    notation: [
      {
        symbol: String.raw`\alpha`,
        meaning: String.raw`Остър ъгъл в правоъгълен триъгълник ($0^\circ < \alpha < 90^\circ$).`,
      },
      {
        symbol: String.raw`a, \quad b, \quad c`,
        meaning: String.raw`Дължините на страните на правоъгълния триъгълник (от [[mathematics/geometry/euclidean/pythagorean-theorem|Питагоровата теорема]]): $a$ е катетът **срещу** ъгъл $\alpha$, $b$ е катетът **до** ъгъл $\alpha$, а $c$ е най-дългата страна (**хипотенузата**).`,
      },
      {
        symbol: String.raw`\sin \alpha = \frac{a}{c}`,
        meaning: String.raw`**Синус** на ъгъл $\alpha$: отношението (дробта) на **срещулежащия** катет $a$ към хипотенузата $c$.`,
      },
      {
        symbol: String.raw`\cos \alpha = \frac{b}{c}`,
        meaning: String.raw`**Косинус** на ъгъл $\alpha$: отношението на **прилежащия** катет $b$ към хипотенузата $c$.`,
      },
      {
        symbol: String.raw`\tan \alpha = \frac{a}{b}`,
        meaning: String.raw`**Тангенс** на ъгъл $\alpha$: отношението на срещулежащия катет $a$ към прилежащия катет $b$.`,
      },
      {
        symbol: String.raw`\sin^2 \alpha + \cos^2 \alpha = 1`,
        meaning: String.raw`**Основното тригонометрично тъждество**: съкратеният запис $\sin^2 \alpha$ означава $(\sin \alpha)^2$ (синусът, повдигнат на втора степен), а не $\sin(\alpha^2)$.`,
      },
    ],
    axiomsAndDefinitions: String.raw`Синусът, косинусът и тангенсът превръщат **ъгъла** в точни **числа** ([[mathematics/arithmetic/rational/ratios-and-proportions|отношения]] на страни), опирайки се на две неща, които вече доказахме:`,
    axiomsList: [
      String.raw`**Защо зависят само от ъгъла**: в два правоъгълни триъгълника с един и същ остър ъгъл $\alpha$, третите им ъгли също съвпадат ($90^\circ - \alpha$). По [[mathematics/geometry/euclidean/similar-triangles|подобие]] отношенията $\frac{a}{c}$, $\frac{b}{c}$ и $\frac{a}{b}$ са абсолютно еднакви независимо от размера на триъгълника.`,
      String.raw`**Граници на стойностите**: понеже всеки катет е по-къс от хипотенузата ($0 < a < c$ и $0 < b < c$), за всеки остър ъгъл важат **$0 < \sin \alpha < 1$** и **$0 < \cos \alpha < 1$**.`,
      String.raw`**Единична окръжност (радиус $c = 1$)**: ако начертаем окръжност с радиус **$1$** и перпендикулярни оси през центъра ѝ, хипотенузата става $c = 1$. Тогава височината на точката е директно $\sin \alpha$, а хоризонталното ѝ разстояние е $\cos \alpha$, така по-късно дефинираме синус и косинус и за тъпи и отрицателни ъгли.`,
    ],
    theorem: String.raw`За всеки остър ъгъл $\alpha$ в правоъгълен триъгълник е изпълнено **основното тригонометрично тъждество** **$\sin^2 \alpha + \cos^2 \alpha = 1$** и връзката **$\tan \alpha = \frac{\sin \alpha}{\cos \alpha}$**.`,
    proof: [
      {
        step: String.raw`Вземаме произволен правоъгълен триъгълник с катети $a$ (срещу $\alpha$), $b$ (до $\alpha$) и хипотенуза $c$, и записваме [[mathematics/geometry/euclidean/pythagorean-theorem|Питагоровата теорема]].`,
        formula: String.raw`a^2 + b^2 = c^2`,
        reason: String.raw`Сборът от квадратите на двата катета е равен на квадрата на хипотенузата.`,
      },
      {
        step: String.raw`Понеже хипотенузата $c$ е положителна дължина ($c > 0$), делим двете страни на равенството на $c^2$.`,
        formula: String.raw`\frac{a^2}{c^2} + \frac{b^2}{c^2} = \frac{c^2}{c^2} = 1`,
        reason: String.raw`Всяка страна се дели на ненулевото число $c^2$, затова равенството остава вярно.`,
      },
      {
        step: String.raw`Обединяваме квадратите в $\left(\frac{a}{c}\right)^2 + \left(\frac{b}{c}\right)^2 = 1$ и заместваме по дефиниция $\frac{a}{c} = \sin \alpha$ и $\frac{b}{c} = \cos \alpha$.`,
        formula: String.raw`\left(\frac{a}{c}\right)^2 + \left(\frac{b}{c}\right)^2 = 1 \implies \sin^2 \alpha + \cos^2 \alpha = 1`,
        reason: String.raw`Така виждаме, че основното тригонометрично тъждество е всъщност самата Питагорова теорема, записана за триъгълник с хипотенуза **$1$**.`,
      },
      {
        step: String.raw`Разделяме $\sin \alpha$ на $\cos \alpha$ и съкращаваме общата хипотенуза $c$.`,
        formula: String.raw`\frac{\sin \alpha}{\cos \alpha} = \frac{a / c}{b / c} = \frac{a}{b} = \tan \alpha`,
        reason: String.raw`Умножаваме числителя и знаменателя по $c$ и получаваме точно отношението $\frac{a}{b}$, което е тангенсът на $\alpha$.`,
      },
    ],
    keyProperties: [
      {
        title: 'Точните стойности за 30°, 45° и 60°',
        formula: String.raw`\sin 30^\circ = \frac{1}{2}, \quad \sin 45^\circ = \frac{\sqrt{2}}{2}, \quad \sin 60^\circ = \frac{\sqrt{3}}{2}`,
        text: String.raw`Тези три основни числа се получават без калкулатор: от разрязан наполовина квадрат ($45^\circ$) и разрязан наполовина равностранен триъгълник ($30^\circ$ и $60^\circ$).`,
      },
      {
        title: 'Допълващи се ъгли (сбор 90°)',
        formula: String.raw`\sin(90^\circ - \alpha) = \cos \alpha, \qquad \cos(90^\circ - \alpha) = \sin \alpha`,
        text: String.raw`Катетът, който стои *срещу* ъгъл $\alpha$, стои точно *до* другия остър ъгъл $90^\circ - \alpha$. Оттук идва и думата „косинус“ (синус на допълващия ъгъл).`,
      },
      {
        title: 'Намиране на катети по хипотенуза и ъгъл',
        formula: String.raw`a = c \cdot \sin \alpha, \qquad b = c \cdot \cos \alpha`,
        text: String.raw`Ако знаем наклонена дължина $c$ и ъгъла ѝ $\alpha$ с хоризонта, веднага изчисляваме височината $a$ и хоризонталната проекция $b$.`,
      },
      {
        title: 'Тангенсът и наклонът на права',
        formula: String.raw`k = \frac{\Delta y}{\Delta x} = \tan \alpha`,
        text: String.raw`В [[mathematics/geometry/analytic/line-equation|уравнението на права]] наклонът $k = \frac{\Delta y}{\Delta x}$ е точно тангенсът на ъгъла, който правата сключва с хоризонталата.`,
      },
    ],
    examples: [
      String.raw`В правоъгълен триъгълник със страни $a = 3$, $b = 4$ и $c = 5$ имаме **$\sin \alpha = \frac{3}{5} = 0.6$**, **$\cos \alpha = \frac{4}{5} = 0.8$** и **$\tan \alpha = \frac{3}{4} = 0.75$**. Проверка: $0.6^2 + 0.8^2 = 0.36 + 0.64 = \mathbf{1}$.`,
      String.raw`Стълба с дължина **$c = 6\text{ м}$** е опряна под ъгъл **$\alpha = 30^\circ$** към земята. Височината, до която стига, е $a = 6 \cdot \sin 30^\circ = 6 \cdot \frac{1}{2} = \mathbf{3\text{ м}}$.`,
    ],
    exercises: [
      {
        question: String.raw`Ако за остър ъгъл $\alpha$ знаем, че $\sin \alpha = \frac{5}{13}$, намери **$\cos \alpha$** и **$\tan \alpha$**.`,
        solution: String.raw`От $\sin^2 \alpha + \cos^2 \alpha = 1$ имаме $\cos^2 \alpha = 1 - \left(\frac{5}{13}\right)^2 = 1 - \frac{25}{169} = \frac{144}{169}$, тоест **$\cos \alpha = \frac{12}{13}$**. Тогава **$\tan \alpha = \frac{5/13}{12/13} = \frac{5}{12}$**.`,
      },
      {
        question: String.raw`Равнобедрен правоъгълен триъгълник има катети $a = b = 5\text{ см}$. Колко е **$\tan 45^\circ$** и колко е хипотенузата **$c$**?`,
        solution: String.raw`Тангенсът е $\tan 45^\circ = \frac{5}{5} = \mathbf{1}$. По Питагор хипотенузата е $c = \sqrt{5^2 + 5^2} = \sqrt{50} = \mathbf{5\sqrt{2}\text{ см}}$.`,
      },
    ],
  },
  en: {
    title: 'Sine, Cosine, and Tangent',
    history: String.raw`Ancient astronomers wanted to find distances to the Moon and Sun while only able to measure **angles** from Earth. Around **$140\text{ BCE}$**, Hipparchus of Nicaea applied [[mathematics/geometry/euclidean/similar-triangles|similar triangles]] and realized that fixing an acute angle $\alpha$ in a right triangle locks all ratios between its sides to **fixed numbers**, regardless of how large or small the triangle is drawn. That insight founded **trigonometry** ("triangle measurement") around three core ratios: **sine**, **cosine**, and **tangent**.`,
    notation: [
      {
        symbol: String.raw`\alpha`,
        meaning: String.raw`An acute angle inside a right triangle ($0^\circ < \alpha < 90^\circ$).`,
      },
      {
        symbol: String.raw`a, \quad b, \quad c`,
        meaning: String.raw`Sides of the right triangle (from the [[mathematics/geometry/euclidean/pythagorean-theorem|Pythagorean theorem]]): $a$ is **opposite** $\alpha$, $b$ is **adjacent** to $\alpha$, and $c$ is the **hypotenuse**.`,
      },
      {
        symbol: String.raw`\sin \alpha = \frac{a}{c}`,
        meaning: String.raw`**Sine** of $\alpha$: the ratio of the **opposite** leg $a$ to the hypotenuse $c$.`,
      },
      {
        symbol: String.raw`\cos \alpha = \frac{b}{c}`,
        meaning: String.raw`**Cosine** of $\alpha$: the ratio of the **adjacent** leg $b$ to the hypotenuse $c$.`,
      },
      {
        symbol: String.raw`\tan \alpha = \frac{a}{b}`,
        meaning: String.raw`**Tangent** of $\alpha$: the ratio of the opposite leg $a$ to the adjacent leg $b$.`,
      },
      {
        symbol: String.raw`\sin^2 \alpha + \cos^2 \alpha = 1`,
        meaning: String.raw`The **Pythagorean trigonometric identity**: $\sin^2 \alpha$ is shorthand for $(\sin \alpha)^2$ (the square of $\sin \alpha$), not $\sin(\alpha^2)$.`,
      },
    ],
    axiomsAndDefinitions: String.raw`Sine, cosine, and tangent convert **angles** into exact **numbers** ([[mathematics/arithmetic/rational/ratios-and-proportions|side ratios]]), grounded directly in two results already proved:`,
    axiomsList: [
      String.raw`**Size independence**: any two right triangles sharing acute angle $\alpha$ also share third angle $90^\circ - \alpha$, so by [[mathematics/geometry/euclidean/similar-triangles|similarity]] the ratios $\frac{a}{c}$, $\frac{b}{c}$, and $\frac{a}{b}$ never depend on triangle size.`,
      String.raw`**Bounds for acute angles**: because each leg is shorter than the hypotenuse ($0 < a < c$ and $0 < b < c$), every acute angle satisfies **$0 < \sin \alpha < 1$** and **$0 < \cos \alpha < 1$**.`,
      String.raw`**Unit circle (radius $c = 1$)**: setting hypotenuse $c = 1$ on a circle around perpendicular axes makes vertical height equal $\sin \alpha$ and horizontal reach equal $\cos \alpha$, extending both functions smoothly to all angles.`,
    ],
    theorem: String.raw`For every acute angle $\alpha$ in a right triangle, the **fundamental identity** **$\sin^2 \alpha + \cos^2 \alpha = 1$** holds alongside **$\tan \alpha = \frac{\sin \alpha}{\cos \alpha}$**.`,
    proof: [
      {
        step: String.raw`Take any right triangle with legs $a$ (opposite $\alpha$), $b$ (adjacent to $\alpha$), and hypotenuse $c$, and apply the [[mathematics/geometry/euclidean/pythagorean-theorem|Pythagorean theorem]].`,
        formula: String.raw`a^2 + b^2 = c^2`,
        reason: String.raw`The sum of the squares of the legs equals the square of the hypotenuse.`,
      },
      {
        step: String.raw`Since $c > 0$, divide both sides by $c^2$.`,
        formula: String.raw`\frac{a^2}{c^2} + \frac{b^2}{c^2} = \frac{c^2}{c^2} = 1`,
        reason: String.raw`Dividing by the positive quantity $c^2$ preserves equality.`,
      },
      {
        step: String.raw`Rewrite each fraction as a square and substitute $\frac{a}{c} = \sin \alpha$ and $\frac{b}{c} = \cos \alpha$.`,
        formula: String.raw`\left(\frac{a}{c}\right)^2 + \left(\frac{b}{c}\right)^2 = 1 \implies \sin^2 \alpha + \cos^2 \alpha = 1`,
        reason: String.raw`Thus the fundamental identity is simply the Pythagorean theorem scaled to hypotenuse **$1$**.`,
      },
      {
        step: String.raw`Divide $\sin \alpha$ by $\cos \alpha$ and cancel the shared hypotenuse $c$.`,
        formula: String.raw`\frac{\sin \alpha}{\cos \alpha} = \frac{a / c}{b / c} = \frac{a}{b} = \tan \alpha`,
        reason: String.raw`Canceling $c$ leaves $\frac{a}{b}$, which is $\tan \alpha$ by definition.`,
      },
    ],
    keyProperties: [
      {
        title: 'Exact values at 30°, 45°, and 60°',
        formula: String.raw`\sin 30^\circ = \frac{1}{2}, \quad \sin 45^\circ = \frac{\sqrt{2}}{2}, \quad \sin 60^\circ = \frac{\sqrt{3}}{2}`,
        text: String.raw`Computed cleanly from half a square ($45^\circ$) and half an equilateral triangle ($30^\circ$, $60^\circ$).`,
      },
      {
        title: 'Complementary angles (summing to 90°)',
        formula: String.raw`\sin(90^\circ - \alpha) = \cos \alpha, \qquad \cos(90^\circ - \alpha) = \sin \alpha`,
        text: String.raw`The side *opposite* $\alpha$ sits *adjacent* to $90^\circ - \alpha$, giving cosine its name ("complement’s sine").`,
      },
      {
        title: 'Finding legs from hypotenuse and angle',
        formula: String.raw`a = c \cdot \sin \alpha, \qquad b = c \cdot \cos \alpha`,
        text: String.raw`A tilted segment of length $c$ at angle $\alpha$ immediately gives vertical height $a$ and horizontal reach $b$.`,
      },
      {
        title: 'Tangent and line slope',
        formula: String.raw`k = \frac{\Delta y}{\Delta x} = \tan \alpha`,
        text: String.raw`In the [[mathematics/geometry/analytic/line-equation|equation of a line]], slope $k$ equals the tangent of the angle the line makes with the horizontal axis.`,
      },
    ],
    examples: [
      String.raw`In a $3$-$4$-$5$ right triangle, **$\sin \alpha = \frac{3}{5} = 0.6$**, **$\cos \alpha = \frac{4}{5} = 0.8$**, and **$\tan \alpha = \frac{3}{4} = 0.75$**. Check: $0.6^2 + 0.8^2 = 0.36 + 0.64 = \mathbf{1}$.`,
      String.raw`A **$6\text{ m}$** ladder leans at **$\alpha = 30^\circ$** to the ground. It reaches height $a = 6 \cdot \sin 30^\circ = 6 \cdot \frac{1}{2} = \mathbf{3\text{ m}}$.`,
    ],
    exercises: [
      {
        question: String.raw`If an acute angle $\alpha$ has $\sin \alpha = \frac{5}{13}$, find **$\cos \alpha$** and **$\tan \alpha$**.`,
        solution: String.raw`From $\sin^2 \alpha + \cos^2 \alpha = 1$, $\cos^2 \alpha = 1 - \frac{25}{169} = \frac{144}{169}$, so **$\cos \alpha = \frac{12}{13}$** and **$\tan \alpha = \frac{5}{12}$**.`,
      },
      {
        question: String.raw`An isosceles right triangle has legs $a = b = 5\text{ cm}$. Find **$\tan 45^\circ$** and hypotenuse **$c$**.`,
        solution: String.raw`$\tan 45^\circ = \frac{5}{5} = \mathbf{1}$, and $c = \sqrt{5^2 + 5^2} = \mathbf{5\sqrt{2}\text{ cm}}$.`,
      },
    ],
  },
  interactive: {
    type: 'trig-triangle-lab',
    title: {
      bg: 'Единична окръжност и правоъгълен триъгълник: sin α, cos α, tan α',
      en: 'Unit circle and right triangle: sin α, cos α, tan α',
    },
    intro: {
      bg: String.raw`Промени острия ъгъл $\alpha$, за да видиш как се променят $\sin \alpha$ (вертикалният катет) и $\cos \alpha$ (хоризонталният катет) при хипотенуза $c = 1$, докато $\sin^2 \alpha + \cos^2 \alpha$ винаги остава равно на $1$.`,
      en: String.raw`Change the acute angle $\alpha$ to watch $\sin \alpha$ (vertical leg) and $\cos \alpha$ (horizontal leg) update on hypotenuse $c = 1$ while $\sin^2 \alpha + \cos^2 \alpha$ remains exactly $1$.`,
    },
  },
};
