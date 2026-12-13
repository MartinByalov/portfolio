// Lesson: Negative Numbers and the Number Line (BG + EN, complete rigorous foundation in clear literary prose)
export default {
  meta: {
    id: 'negative-numbers',
    order: 0,
    year: -200,
    yearLabel: { bg: 'ок. 200 пр.н.е.', en: 'c. 200 BCE' },
    figure: { bg: 'Девет глави по математическо изкуство', en: 'The Nine Chapters' },
    timelineNote: {
      bg: 'Китайският трактат „Девет глави по математическо изкуство“ въвежда положителни и отрицателни числа с червени и черни пръчици.',
      en: 'The Chinese treatise The Nine Chapters introduces positive and negative numbers using red and black counting rods.',
    },
    historyImage: {
      wikiTitle: 'The_Nine_Chapters_on_the_Mathematical_Art',
      caption: {
        bg: 'Страница от „Девет глави по математическо изкуство“ с правила за положителни и отрицателни числа, ок. 200 пр.н.е.',
        en: 'Page from The Nine Chapters on the Mathematical Art with rules for signed numbers, c. 200 BCE',
      },
    },
    prerequisites: ['mathematics/arithmetic/natural/zero-and-place-value'],
    next: ['mathematics/arithmetic/integers/divisibility'],
  },
  bg: {
    title: 'Отрицателни числа и числова ос',
    history: String.raw`С естествените числа можем да извадим **$3$** от **$5$**, но не можем да извадим **$5$** от **$3$**. В практиката обаче постоянно срещаме посока и недостиг: дълг спрямо печалба, температура под [[mathematics/arithmetic/natural/zero-and-place-value|нулата]] или височина под морското равнище. Около **200 г. пр.н.е.** китайският трактат „Девет глави по математическо изкуство“ описва пресмятане с червени пръчици за положителни и черни за отрицателни числа. По-късно индийският математик Брахмагупта формулира пълните правила за знаците и така се оформя множеството на **целите числа $\mathbb{Z}$**.`,
    notation: [
      {
        symbol: String.raw`\mathbb{Z}`,
        meaning: String.raw`Множеството на всички **цели числа**: $\dots, -3, -2, -1, 0, 1, 2, 3, \dots$`,
      },
      {
        symbol: String.raw`-a`,
        meaning: String.raw`**Противоположното число** на $a$: стои на същото разстояние от нулата, но от другата страна на числовата ос.`,
      },
      {
        symbol: String.raw`|a|`,
        meaning: String.raw`**Абсолютна стойност (модул)** на $a$: разстоянието от числото $a$ до $0$, което никога не е отрицателно (подробно в [[mathematics/arithmetic/integers/absolute-value|следващия урок]]).`,
      },
      {
        symbol: String.raw`a < b`,
        meaning: String.raw`Чете се „$a$ е **по-малко от** $b$“ и означава, че на числовата ос $a$ стои наляво от $b$.`,
      },
      {
        symbol: String.raw`\cdot`,
        meaning: String.raw`Знак за **умножение** между две числа (от [[mathematics/arithmetic/natural/addition-and-multiplication|урока за умножение]]), например $(-2) \cdot (-3) = 6$.`,
      },
      {
        symbol: String.raw`\implies`,
        meaning: String.raw`Логическа стрелка „**следователно**“, която показва извода от предходното равенство.`,
      },
    ],
    axiomsAndDefinitions: String.raw`Представяме **целите числа** като равномерно разположени точки върху права, наречена **числова ос**, с начало в **$0$**. Надясно стоят **положителните числа**, а наляво стоят **отрицателните**. Основните правила са:`,
    axiomsList: [
      String.raw`За всяко цяло число $a$ съществува точно едно **противоположно число** $-a$, за което **$a + (-a) = 0$**.`,
      String.raw`**Изваждането** на число $b$ се определя като събиране с неговото противоположно число: **$a - b = a + (-b)$**.`,
      String.raw`Числото $a$ е **по-малко от** $b$ ($a < b$), когато $a$ лежи наляво от $b$ на числовата ос, например **$-5 < -2 < 0 < 3$**.`,
      String.raw`Всички основни закони на естествените числа (разместителен, съдружителен и [[mathematics/arithmetic/natural/addition-and-multiplication|разпределителен закон]] $a \cdot (b + c) = a \cdot b + a \cdot c$) се запазват за всички цели числа $\mathbb{Z}$.`,
    ],
    theorem: String.raw`За всяка двойка цели числа $a$ и $b$ е вярно **правилото за умножение на противоположни числа**: $(-a) \cdot (-b) = a \cdot b$.`,
    proof: [
      {
        step: String.raw`Първо показваме, че $(-a) \cdot b$ е противоположното число на $a \cdot b$.`,
        formula: String.raw`a \cdot b + (-a) \cdot b = (a + (-a)) \cdot b = 0 \cdot b = 0`,
        reason: String.raw`Изнасяме общия множител $b$ по [[mathematics/arithmetic/natural/addition-and-multiplication|разпределителния закон]] и използваме, че $a + (-a) = 0$. Щом сборът им е **$0$**, то $(-a) \cdot b = -(a \cdot b)$.`,
      },
      {
        step: String.raw`Записваме произведението $(-a) \cdot (b + (-b))$, което е равно на **$0$**.`,
        formula: String.raw`(-a) \cdot (b + (-b)) = (-a) \cdot 0 = 0`,
        reason: String.raw`В скобите стои сборът на две противоположни числа $b + (-b) = 0$, а умножението с $0$ винаги дава **$0$**.`,
      },
      {
        step: String.raw`Разкриваме скобите в лявата страна по разпределителния закон.`,
        formula: String.raw`(-a) \cdot b + (-a) \cdot (-b) = 0`,
        reason: String.raw`Разпределителният закон важи за всички цели числа, включително за отрицателните.`,
      },
      {
        step: String.raw`Прибавяме $a \cdot b$ към двете страни и използваме равенството от първата стъпка.`,
        formula: String.raw`a \cdot b + (-a) \cdot b + (-a) \cdot (-b) = a \cdot b \implies (-a) \cdot (-b) = a \cdot b`,
        reason: String.raw`Първите две събираеми дават **$0$**, затова остава точно **$(-a) \cdot (-b) = a \cdot b$**. Правилото „минус по минус дава плюс“ следва неизбежно от законите на аритметиката.`,
      },
    ],
    keyProperties: [
      {
        title: 'Двойно обръщане на знака',
        formula: String.raw`-(-a) = a`,
        text: String.raw`Противоположното на противоположното число ни връща в изходната точка $a$, защото $(-a) + a = 0$.`,
      },
      {
        title: 'Абсолютна стойност (разстояние до нулата)',
        formula: String.raw`|a| = |-a| \ge 0`,
        text: String.raw`Числата **$4$** и **$-4$** стоят от различни страни на $0$, но са на еднакво разстояние **$4$** от началото на числовата ос.`,
      },
      {
        title: 'Знаци при умножение',
        formula: String.raw`(+)\cdot(+) = (+), \quad (+)\cdot(-) = (-), \quad (-)\cdot(-) = (+)`,
        text: String.raw`Умножението с **$-1$** завърта всяко число огледално спрямо $0$. Две огледални обръщания подред връщат **положителната посока**.`,
      },
      {
        title: 'Затвореност при изваждане',
        formula: String.raw`a, b \in \mathbb{Z} \implies a - b \in \mathbb{Z}`,
        text: String.raw`В множеството на целите числа **всяко изваждане** вече има точен отговор, без да се налага да проверяваме кое число е по-голямо.`,
      },
    ],
    examples: [
      String.raw`Температурата сутринта е **$-3^\circ$**, а до обед се покачва с **$5^\circ$**. Новата температура е **$(-3) + 5 = 2^\circ$**, защото правим **$5$ стъпки надясно** от $-3$ по числовата ос.`,
      String.raw`Пресмятаме **$(-4) \cdot (-3)$**. По доказаното правило за знаците получаваме $4 \cdot 3 =$ **$12$**.`,
    ],
    exercises: [
      {
        question: String.raw`Подреди по големина от най-малкото към най-голямото числата **$3$**, **$-5$**, **$0$**, **$-1$** и **$2$**.`,
        solution: String.raw`Колкото по-наляво стои числото на числовата ос, толкова е по-малко. Правилният ред е **$-5 < -1 < 0 < 2 < 3$**.`,
      },
      {
        question: String.raw`Пресметни израза **$(-2) \cdot (4 - 7)$** по два начина: първо в скобите, а после чрез разкриване на скобите.`,
        solution: String.raw`Първи начин: $4 - 7 = -3$, след това $(-2) \cdot (-3) =$ **$6$**. Втори начин: $(-2) \cdot 4 + (-2) \cdot (-7) = -8 + 14 =$ **$6$**.`,
      },
    ],
  },
  en: {
    title: 'Negative Numbers and the Number Line',
    history: String.raw`With natural numbers we can subtract **$3$** from **$5$**, but not **$5$** from **$3$**. Yet everyday life is full of opposite directions: debt versus credit, temperatures below [[mathematics/arithmetic/natural/zero-and-place-value|zero]], or elevation below sea level. Around **200 BCE**, the Chinese treatise The Nine Chapters on the Mathematical Art computed with red rods for positive numbers and black rods for negative ones. Later, the Indian mathematician Brahmagupta stated complete sign rules, establishing the **integers $\mathbb{Z}$**.`,
    notation: [
      {
        symbol: String.raw`\mathbb{Z}`,
        meaning: String.raw`The set of all **integers**: $\dots, -3, -2, -1, 0, 1, 2, 3, \dots$`,
      },
      {
        symbol: String.raw`-a`,
        meaning: String.raw`The **additive inverse (opposite)** of $a$, sitting at the same distance from $0$ on the opposite side of the number line.`,
      },
      {
        symbol: String.raw`|a|`,
        meaning: String.raw`The **absolute value** of $a$, measuring its distance from $0$ and therefore never negative (explored in the [[mathematics/arithmetic/integers/absolute-value|next lesson]]).`,
      },
      {
        symbol: String.raw`a < b`,
        meaning: String.raw`Read as "$a$ **is less than** $b$", meaning $a$ lies to the left of $b$ on the number line.`,
      },
      {
        symbol: String.raw`\cdot`,
        meaning: String.raw`**Multiplication dot** between two numbers (from [[mathematics/arithmetic/natural/addition-and-multiplication|Addition and Multiplication]]), such as $(-2) \cdot (-3) = 6$.`,
      },
      {
        symbol: String.raw`\implies`,
        meaning: String.raw`Logical implication arrow, read as "**therefore**".`,
      },
    ],
    axiomsAndDefinitions: String.raw`We picture the **integers** as evenly spaced points along a straight **number line** centered at **$0$**. **Positive numbers** extend to the right and **negative numbers** extend to the left. The core rules are:`,
    axiomsList: [
      String.raw`Every integer $a$ has a unique **opposite** $-a$ satisfying **$a + (-a) = 0$**.`,
      String.raw`**Subtraction** is defined as adding the opposite: **$a - b = a + (-b)$**.`,
      String.raw`We write $a < b$ whenever $a$ lies to the left of $b$ on the number line, for example **$-5 < -2 < 0 < 3$**.`,
      String.raw`All core laws of natural numbers (commutative, associative, and [[mathematics/arithmetic/natural/addition-and-multiplication|distributive law]] $a \cdot (b + c) = a \cdot b + a \cdot c$) continue to hold across all integers $\mathbb{Z}$.`,
    ],
    theorem: String.raw`For any two integers $a$ and $b$, the product of their opposites equals the product of the numbers themselves: **$(-a) \cdot (-b) = a \cdot b$**.`,
    proof: [
      {
        step: String.raw`First show that $(-a) \cdot b$ is the additive opposite of $a \cdot b$.`,
        formula: String.raw`a \cdot b + (-a) \cdot b = (a + (-a)) \cdot b = 0 \cdot b = 0`,
        reason: String.raw`Factor out $b$ using the [[mathematics/arithmetic/natural/addition-and-multiplication|distributive law]] and use $a + (-a) = 0$. Since their sum is **$0$**, we have $(-a) \cdot b = -(a \cdot b)$.`,
      },
      {
        step: String.raw`Consider the product $(-a) \cdot (b + (-b))$, which must equal **$0$**.`,
        formula: String.raw`(-a) \cdot (b + (-b)) = (-a) \cdot 0 = 0`,
        reason: String.raw`Inside the parentheses we have $b + (-b) = 0$, and multiplying any number by $0$ yields **$0$**.`,
      },
      {
        step: String.raw`Expand the left side using the distributive law.`,
        formula: String.raw`(-a) \cdot b + (-a) \cdot (-b) = 0`,
        reason: String.raw`The distributive law holds for all integers, including negative ones.`,
      },
      {
        step: String.raw`Add $a \cdot b$ to both sides and substitute the cancellation from step 1.`,
        formula: String.raw`a \cdot b + (-a) \cdot b + (-a) \cdot (-b) = a \cdot b \implies (-a) \cdot (-b) = a \cdot b`,
        reason: String.raw`The first two terms sum to **$0$**, leaving **$(-a) \cdot (-b) = a \cdot b$**. Thus "negative times negative is positive" is a forced consequence of arithmetic laws.`,
      },
    ],
    keyProperties: [
      {
        title: 'Double negation',
        formula: String.raw`-(-a) = a`,
        text: String.raw`Taking the opposite of an opposite returns to the starting point $a$, because $(-a) + a = 0$.`,
      },
      {
        title: 'Absolute value as distance',
        formula: String.raw`|a| = |-a| \ge 0`,
        text: String.raw`Both **$4$** and **$-4$** sit on opposite sides of $0$, yet both lie at distance **$4$** from the origin.`,
      },
      {
        title: 'Sign rules for multiplication',
        formula: String.raw`(+)\cdot(+) = (+), \quad (+)\cdot(-) = (-), \quad (-)\cdot(-) = (+)`,
        text: String.raw`Multiplying by **$-1$** reflects any number across $0$. Two reflections in a row restore the **positive direction**.`,
      },
      {
        title: 'Closure under subtraction',
        formula: String.raw`a, b \in \mathbb{Z} \implies a - b \in \mathbb{Z}`,
        text: String.raw`Within the integers, **every subtraction** has an exact answer regardless of which number is larger.`,
      },
    ],
    examples: [
      String.raw`The morning temperature is **$-3^\circ$** and rises by **$5^\circ$** by noon. Moving **$5$ steps right** from $-3$ gives **$(-3) + 5 = 2^\circ$**.`,
      String.raw`To compute **$(-4) \cdot (-3)$**, the proved sign rule gives $4 \cdot 3 =$ **$12$**.`,
    ],
    exercises: [
      {
        question: String.raw`Order the integers **$3$**, **$-5$**, **$0$**, **$-1$**, and **$2$** from least to greatest.`,
        solution: String.raw`Numbers further left on the number line are smaller, so **$-5 < -1 < 0 < 2 < 3$**.`,
      },
      {
        question: String.raw`Evaluate **$(-2) \cdot (4 - 7)$** in two ways: inside the parentheses first, and by distributing.`,
        solution: String.raw`First way: $4 - 7 = -3$, then $(-2) \cdot (-3) =$ **$6$**. Second way: $(-2) \cdot 4 + (-2) \cdot (-7) = -8 + 14 =$ **$6$**.`,
      },
    ],
  },
  interactive: {
    type: 'signed-number-line',
    title: {
      bg: 'Движение и обръщане на знака по числовата ос',
      en: 'Steps and sign reflections on the number line',
    },
    intro: {
      bg: String.raw`Избери цели числа $a$ и $b$ и превключи между събиране ($a + b$) и умножение ($a \cdot b$), за да проследиш посоката на скоковете и отражението спрямо нулата.`,
      en: String.raw`Choose integers $a$ and $b$ and switch between addition ($a + b$) and multiplication ($a \cdot b$) to watch how jumps and reflections across zero behave.`,
    },
  },
};
