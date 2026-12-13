// Lesson: Complex Numbers and the Complex Plane (BG + EN, sequential plain-language foundation)
export default {
  meta: {
    id: 'complex-numbers',
    order: 6,
    year: 1572,
    yearLabel: { bg: '1572 г.', en: '1572' },
    figure: { bg: 'Рафаел Бомбели', en: 'Rafael Bombelli' },
    timelineNote: {
      bg: 'Рафаел Бомбели формулира правилата за аритметика с имагинерната единица i, превръщайки комплексните числа в пълноценна числова система.',
      en: 'Rafael Bombelli formulates exact arithmetic rules for the imaginary unit i, turning complex numbers into a full number system.',
    },
    historyImage: {
      wikiTitle: 'Rafael_Bombelli',
      caption: {
        bg: 'Рафаел Бомбели (1526 - 1572), автор на „L’Algebra“, пръв въвел правилата за смятане с имагинерни числа',
        en: 'Rafael Bombelli (1526 - 1572), author of L’Algebra, who first formalized arithmetic with imaginary numbers',
      },
    },
    prerequisites: [
      'mathematics/algebra/elementary/quadratic-equations',
      'mathematics/geometry/trigonometry/sine-and-cosine',
    ],
    next: ['mathematics/algebra/linear/matrices/determinants-and-inverses'],
  },
  bg: {
    title: 'Комплексни числа и комплексна равнина',
    history: String.raw`В [[mathematics/algebra/elementary/quadratic-equations|квадратните уравнения]] видяхме, че уравнението $x^2 + 1 = 0$ няма никакво реално решение, защото квадратът на всяко реално число е поне **$0$**, а тук търсим $x^2 = -1$. През **$1572$ г.** италианският инженер Рафаел Бомбели забелязва, че при решаване на по-сложни кубични уравнения междинните формули преминават през корени от отрицателни числа, които после се съкращават и дават истински реални отговори. Вместо да ги избягва, Бомбели въвежда ново число $i$ със свойството **$i^2 = -1$** и описва точните правила за смятане с него, а по-късно Арган и Гаус показват, че тези нови числа лежат не на една права, а в **цяла равнина**.`,
    notation: [
      {
        symbol: String.raw`i`,
        meaning: String.raw`**Имагинерната единица**: ново число, чието единствено определящо правило е **$i^2 = -1$** (така уравнението $x^2 + 1 = 0$ вече има корени $i$ и $-i$).`,
      },
      {
        symbol: String.raw`z = a + bi`,
        meaning: String.raw`**Комплексно число** в алгебричен вид: съставено е от две обикновени реални числа, **реална част** $a = \operatorname{Re}(z)$ и **имагинерна част** $b = \operatorname{Im}(z)$ пред $i$.`,
      },
      {
        symbol: String.raw`\mathbb{C}`,
        meaning: String.raw`Множеството на **всички комплексни числа**: всяко реално число $a \in \mathbb{R}$ е частен случай на комплексно число с $b = 0$ ($a + 0i$).`,
      },
      {
        symbol: String.raw`\bar{z} = a - bi`,
        meaning: String.raw`**Комплексно спрегнатото** на $z = a + bi$: получава се само като сменим знака пред имагинерната част $b$. То е огледалният образ на $z$ спрямо хоризонталната реална ос.`,
      },
      {
        symbol: String.raw`|z| = \sqrt{a^2 + b^2}`,
        meaning: String.raw`**Модул (дължина)** на $z$: по [[mathematics/geometry/euclidean/pythagorean-theorem|Питагоровата теорема]] в [[mathematics/geometry/analytic/coordinate-plane|координатната равнина]] това е точно разстоянието от началото $(0, 0)$ до точката $(a, b)$.`,
      },
      {
        symbol: String.raw`\varphi = \arg(z)`,
        meaning: String.raw`**Аргумент (ъгъл)** на ненулево комплексно число $z$: ъгълът от положителната хоризонтална ос надясно до лъча през $(0, 0)$ и $(a, b)$, с чиято помощ записваме $z$ чрез [[mathematics/geometry/trigonometry/sine-and-cosine|синус и косинус]].`,
      },
    ],
    axiomsAndDefinitions: String.raw`Комплексните числа $\mathbb{C}$ разширяват реалните числа така, че **всички познати правила за събиране, умножение и разкриване на скоби остават в сила**, стига навсякъде да заменяме $i^2$ с **$-1$**:`,
    axiomsList: [
      String.raw`**Равенство**: две комплексни числа $a + bi$ и $c + di$ са равни точно когато съвпадат и реалните им части ($a = c$), и имагинерните им части ($b = d$).`,
      String.raw`**Събиране и изваждане**: събираме реално с реално и имагинерно с имагинерно: $(a + bi) \pm (c + di) = (a \pm c) + (b \pm d)i$.`,
      String.raw`**Умножение**: разкриваме скобите нормално и заменяме $i^2 = -1$: $(a + bi)(c + di) = ac + adi + bci + bdi^2 = (ac - bd) + (ad + bc)i$.`,
      String.raw`**Комплексна равнина**: всяко $z = a + bi$ изобразяваме като точка $(a, b)$, хоризонталната ос показва реалната част $a$, а вертикалната ос показва имагинерната част $b$.`,
    ],
    theorem: String.raw`За произволни комплексни числа $z = a + bi$ и $w = c + di$ произведението на $z$ с неговото спрегнато $\bar{z} = a - bi$ е **реалното число** **$z \cdot \bar{z} = |z|^2 = a^2 + b^2$**, а модулът на произведение е равен на произведението на модулите: **$|z \cdot w| = |z| \cdot |w|$**.`,
    proof: [
      {
        step: String.raw`Първо пресмятаме директно произведението $z \cdot \bar{z} = (a + bi)(a - bi)$, като разкриваме скобите или ползваме формулата $(u + v)(u - v) = u^2 - v^2$.`,
        formula: String.raw`z \cdot \bar{z} = (a + bi)(a - bi) = a^2 - (bi)^2 = a^2 - b^2 i^2 = a^2 + b^2 = |z|^2`,
        reason: String.raw`Имагинерните членове $+abi$ и $-abi$ се съкращават, а $i^2 = -1$ превръща $-b^2 i^2$ в $+b^2$. Резултатът $a^2 + b^2$ е чисто реално неотрицателно число, точно квадратът на модула $|z|$.`,
      },
      {
        step: String.raw`Сега проверяваме второто твърдение за произведението $z \cdot w = (ac - bd) + (ad + bc)i$. Записваме квадрата на неговия модул по дефиницията $|u + vi|^2 = u^2 + v^2$.`,
        formula: String.raw`|z \cdot w|^2 = (ac - bd)^2 + (ad + bc)^2`,
        reason: String.raw`Реалната част на $z \cdot w$ е $ac - bd$, а имагинерната е $ad + bc$.`,
      },
      {
        step: String.raw`Разкриваме двата квадрата по [[mathematics/algebra/elementary/polynomials-and-identities|формулите за съкратено умножение]] и събираме подобните членове.`,
        formula: String.raw`(a^2 c^2 - 2abcd + b^2 d^2) + (a^2 d^2 + 2abcd + b^2 c^2) = a^2 c^2 + a^2 d^2 + b^2 c^2 + b^2 d^2`,
        reason: String.raw`Противоположните членове $-2abcd$ и $+2abcd$ се унищожават напълно.`,
      },
      {
        step: String.raw`Изнасяме общите множители $a^2$ и $b^2$, разлагаме на произведение и коренуваме двете неотрицателни страни.`,
        formula: String.raw`a^2(c^2 + d^2) + b^2(c^2 + d^2) = (a^2 + b^2)(c^2 + d^2) = |z|^2 |w|^2 \implies |z \cdot w| = |z| \cdot |w|`,
        reason: String.raw`Тъй като дължините $|z \cdot w|$, $|z|$ и $|w|$ не са отрицателни, равенството на квадратите им дава точно $|z \cdot w| = |z| \cdot |w|$.`,
      },
    ],
    keyProperties: [
      {
        title: 'Степените на i се повтарят на всеки 4 стъпки',
        formula: String.raw`i^1 = i,\quad i^2 = -1,\quad i^3 = -i,\quad i^4 = 1`,
        text: String.raw`Умножението по $i$ превръща $(a, b)$ в $(-b, a)$, геометрично това **завърта точката на $90^\circ$** обратно на часовниковата стрелка, а четири завъртания връщат точката в началото.`,
      },
      {
        title: 'Деление на две комплексни числа',
        formula: String.raw`\frac{a + bi}{c + di} = \frac{(a + bi)(c - di)}{c^2 + d^2}`,
        text: String.raw`За да махнем $i$ от знаменателя, умножаваме горе и долу по спрегнатото $c - di$: по теоремата знаменателят става обикновеното положително число **$c^2 + d^2$**.`,
      },
      {
        title: 'Тригонометричен вид и правило за ъглите',
        formula: String.raw`z = r(\cos \varphi + i \sin \varphi),\quad r = |z|`,
        text: String.raw`Като изразим $a = r\cos\varphi$ и $b = r\sin\varphi$ (вижте [[mathematics/geometry/trigonometry/sine-and-cosine|синус и косинус]]), умножението на две комплексни числа **умножава дължините им и събира ъглите им**.`,
      },
      {
        title: 'Всяко квадратно уравнение вече има корени',
        formula: String.raw`x_{1,2} = \frac{-b \pm i\sqrt{|D|}}{2a} \quad (D < 0)`,
        text: String.raw`Когато дискриминантата $D < 0$, в $\mathbb{C}$ уравнението просто има **два комплексно спрегнати корена** вместо нула реални.`,
      },
    ],
    examples: [
      String.raw`Умножаваме $z_1 = 2 + i$ и $z_2 = 1 + 2i$: $z_1 z_2 = (2 \cdot 1 - 1 \cdot 2) + (2 \cdot 2 + 1 \cdot 1)i = 0 + 5i = \mathbf{5i}$. Модулите са $|z_1| = \sqrt{5}$, $|z_2| = \sqrt{5}$, а $|z_1 z_2| = \mathbf{5} = \sqrt{5} \cdot \sqrt{5}$.`,
      String.raw`Решаваме $x^2 - 2x + 5 = 0$ в $\mathbb{C}$. Дискриминантата е **$D = 4 - 20 = -16$**. Записваме $\sqrt{-16} = \sqrt{16 \cdot i^2} = \mathbf{4i}$, затова корените са $x_{1,2} = \frac{2 \pm 4i}{2} = \mathbf{1 \pm 2i}$.`,
    ],
    exercises: [
      {
        question: String.raw`Пресметни частното $\frac{3 + i}{1 - i}$ в алгебричен вид $a + bi$ и намери модула му.`,
        solution: String.raw`Умножаваме числителя и знаменателя по спрегнатото $1 + i$: $\frac{(3 + i)(1 + i)}{(1 - i)(1 + i)} = \frac{3 + 3i + i + i^2}{1^2 + 1^2} = \frac{2 + 4i}{2} = \mathbf{1 + 2i}$. Модулът му е $|1 + 2i| = \sqrt{1^2 + 2^2} = \mathbf{\sqrt{5}}$.`,
      },
      {
        question: String.raw`Пресметни стойността на $i^{27} + (1 + i)^2$.`,
        solution: String.raw`Делим показателя на **$4$**: $27 = 4 \cdot 6 + 3$, затова $i^{27} = (i^4)^6 \cdot i^3 = 1 \cdot i^3 = \mathbf{-i}$. Освен това $(1 + i)^2 = 1 + 2i + i^2 = \mathbf{2i}$. Сборът е $-i + 2i = \mathbf{i}$.`,
      },
    ],
  },
  en: {
    title: 'Complex Numbers and the Complex Plane',
    history: String.raw`In [[mathematics/algebra/elementary/quadratic-equations|quadratic equations]], $x^2 + 1 = 0$ had no real solution because every real square is at least **$0$**, leaving $x^2 = -1$ impossible on the real number line. In **$1572$**, Italian engineer Rafael Bombelli observed that solving certain cubic equations naturally passes through square roots of negative numbers whose imaginary pieces cancel out to yield completely real roots. Instead of rejecting them, he introduced the number $i$ with **$i^2 = -1$** and codified exact arithmetic rules, and later Argand and Gauss pictured these numbers not on a line, but across a **two-dimensional plane**.`,
    notation: [
      {
        symbol: String.raw`i`,
        meaning: String.raw`The **imaginary unit**: a new number defined completely by the rule **$i^2 = -1$** (making $i$ and $-i$ exact solutions of $x^2 + 1 = 0$).`,
      },
      {
        symbol: String.raw`z = a + bi`,
        meaning: String.raw`A **complex number** in algebraic form, built from two real numbers: the **real part** $a = \operatorname{Re}(z)$ and the **imaginary part** $b = \operatorname{Im}(z)$ multiplying $i$.`,
      },
      {
        symbol: String.raw`\mathbb{C}`,
        meaning: String.raw`The set of **all complex numbers**, extending the real numbers $\mathbb{R}$ as the special case $b = 0$ ($a + 0i$).`,
      },
      {
        symbol: String.raw`\bar{z} = a - bi`,
        meaning: String.raw`The **complex conjugate** of $z = a + bi$: flip only the sign in front of $b$. Geometrically, it mirrors $z$ across the horizontal real axis.`,
      },
      {
        symbol: String.raw`|z| = \sqrt{a^2 + b^2}`,
        meaning: String.raw`The **modulus (length)** of $z$: by the [[mathematics/geometry/euclidean/pythagorean-theorem|Pythagorean theorem]] in the [[mathematics/geometry/analytic/coordinate-plane|coordinate plane]], the exact distance from $(0, 0)$ to $(a, b)$.`,
      },
      {
        symbol: String.raw`\varphi = \arg(z)`,
        meaning: String.raw`The **argument (angle)** of a nonzero complex number $z$: the counterclockwise angle from the positive real axis to the ray through $(a, b)$, connecting complex numbers to [[mathematics/geometry/trigonometry/sine-and-cosine|sine and cosine]].`,
      },
    ],
    axiomsAndDefinitions: String.raw`Complex numbers $\mathbb{C}$ extend the real numbers while keeping **every familiar rule of addition, multiplication, and distribution**, simply replacing $i^2$ with **$-1$** wherever it appears:`,
    axiomsList: [
      String.raw`**Equality**: $a + bi = c + di$ if and only if both real parts match ($a = c$) and both imaginary parts match ($b = d$).`,
      String.raw`**Addition and subtraction**: add real to real and imaginary to imaginary: $(a + bi) \pm (c + di) = (a \pm c) + (b \pm d)i$.`,
      String.raw`**Multiplication**: expand brackets normally and apply $i^2 = -1$: $(a + bi)(c + di) = ac + adi + bci + bdi^2 = (ac - bd) + (ad + bc)i$.`,
      String.raw`**Complex plane**: every $z = a + bi$ maps uniquely to the point $(a, b)$, horizontal axis for real part $a$ and vertical axis for imaginary part $b$.`,
    ],
    theorem: String.raw`For any complex numbers $z = a + bi$ and $w = c + di$, multiplying $z$ by its conjugate $\bar{z} = a - bi$ yields the **real number** **$z \cdot \bar{z} = |z|^2 = a^2 + b^2$**, and the modulus of a product equals the product of the moduli: **$|z \cdot w| = |z| \cdot |w|$**.`,
    proof: [
      {
        step: String.raw`Compute $z \cdot \bar{z} = (a + bi)(a - bi)$ directly by expanding the brackets.`,
        formula: String.raw`z \cdot \bar{z} = (a + bi)(a - bi) = a^2 - (bi)^2 = a^2 - b^2 i^2 = a^2 + b^2 = |z|^2`,
        reason: String.raw`The cross terms $+abi$ and $-abi$ cancel, while $i^2 = -1$ turns $-b^2 i^2$ into $+b^2$, producing the nonnegative real number $|z|^2$.`,
      },
      {
        step: String.raw`Next check the product $z \cdot w = (ac - bd) + (ad + bc)i$ by writing its squared modulus.`,
        formula: String.raw`|z \cdot w|^2 = (ac - bd)^2 + (ad + bc)^2`,
        reason: String.raw`The real part of $z \cdot w$ is $ac - bd$ and the imaginary part is $ad + bc$.`,
      },
      {
        step: String.raw`Expand both squares using [[mathematics/algebra/elementary/polynomials-and-identities|algebraic identities]] and simplify.`,
        formula: String.raw`(a^2 c^2 - 2abcd + b^2 d^2) + (a^2 d^2 + 2abcd + b^2 c^2) = a^2 c^2 + a^2 d^2 + b^2 c^2 + b^2 d^2`,
        reason: String.raw`The opposite middle terms $-2abcd$ and $+2abcd$ cancel completely.`,
      },
      {
        step: String.raw`Factor out $a^2$ and $b^2$, group $(c^2 + d^2)$, and take the principal square root of both nonnegative sides.`,
        formula: String.raw`a^2(c^2 + d^2) + b^2(c^2 + d^2) = (a^2 + b^2)(c^2 + d^2) = |z|^2 |w|^2 \implies |z \cdot w| = |z| \cdot |w|`,
        reason: String.raw`Since lengths $|z \cdot w|$, $|z|$, and $|w|$ are nonnegative, equality of their squares directly gives $|z \cdot w| = |z| \cdot |w|$.`,
      },
    ],
    keyProperties: [
      {
        title: 'Powers of i cycle every 4 steps',
        formula: String.raw`i^1 = i,\quad i^2 = -1,\quad i^3 = -i,\quad i^4 = 1`,
        text: String.raw`Multiplying by $i$ maps $(a, b) \mapsto (-b, a)$, which **rotates the point by $90^\circ$** counterclockwise, four rotations return home.`,
      },
      {
        title: 'Division using the conjugate',
        formula: String.raw`\frac{a + bi}{c + di} = \frac{(a + bi)(c - di)}{c^2 + d^2}`,
        text: String.raw`Multiplying numerator and denominator by $c - di$ turns the denominator into the real positive number **$c^2 + d^2$**.`,
      },
      {
        title: 'Trigonometric form and angle addition',
        formula: String.raw`z = r(\cos \varphi + i \sin \varphi),\quad r = |z|`,
        text: String.raw`Writing $a = r\cos\varphi$ and $b = r\sin\varphi$ (via [[mathematics/geometry/trigonometry/sine-and-cosine|sine and cosine]]) reveals that multiplying complex numbers **multiplies lengths and adds angles**.`,
      },
      {
        title: 'Every quadratic now has roots',
        formula: String.raw`x_{1,2} = \frac{-b \pm i\sqrt{|D|}}{2a} \quad (D < 0)`,
        text: String.raw`Whenever $D < 0$, a real quadratic has **two complex conjugate roots** in $\mathbb{C}$ instead of zero real roots.`,
      },
    ],
    examples: [
      String.raw`Multiply $z_1 = 2 + i$ and $z_2 = 1 + 2i$: $z_1 z_2 = (2 - 2) + (4 + 1)i = \mathbf{5i}$. Note $|z_1| = |z_2| = \sqrt{5}$, and $|z_1 z_2| = \mathbf{5} = \sqrt{5} \cdot \sqrt{5}$.`,
      String.raw`Solve $x^2 - 2x + 5 = 0$ in $\mathbb{C}$. Here **$D = 4 - 20 = -16$**, so $\sqrt{-16} = \mathbf{4i}$ and $x_{1,2} = \frac{2 \pm 4i}{2} = \mathbf{1 \pm 2i}$.`,
    ],
    exercises: [
      {
        question: String.raw`Express $\frac{3 + i}{1 - i}$ in standard form $a + bi$ and find its modulus.`,
        solution: String.raw`Multiply top and bottom by $1 + i$: $\frac{(3 + i)(1 + i)}{(1 - i)(1 + i)} = \frac{3 + 4i + i^2}{2} = \frac{2 + 4i}{2} = \mathbf{1 + 2i}$. Its modulus is $|1 + 2i| = \sqrt{1^2 + 2^2} = \mathbf{\sqrt{5}}$.`,
      },
      {
        question: String.raw`Evaluate $i^{27} + (1 + i)^2$.`,
        solution: String.raw`Since $27 = 4 \cdot 6 + 3$, $i^{27} = i^3 = \mathbf{-i}$. Also $(1 + i)^2 = 1 + 2i + i^2 = \mathbf{2i}$, so the sum is $-i + 2i = \mathbf{i}$.`,
      },
    ],
  },
  interactive: {
    type: 'complex-plane-lab',
    title: {
      bg: 'Умножение и събиране в комплексната равнина (Re, Im)',
      en: 'Multiplication and addition in the complex plane (Re, Im)',
    },
    intro: {
      bg: String.raw`Задай две комплексни числа $z_1 = a + bi$ и $z_2 = c + di$, за да видиш на Аргановата равнина как произведението $z_1 \cdot z_2$ умножава модулите и събира ъглите.`,
      en: String.raw`Set $z_1 = a + bi$ and $z_2 = c + di$ to observe in the Argand plane how $z_1 \cdot z_2$ multiplies lengths and adds angles.`,
    },
  },
};
