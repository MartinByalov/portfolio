// Lesson: Algebraic Expressions and Linear Equations (BG + EN, sequential natural language, cross-links, bold key terms)
export default {
  meta: {
    id: 'linear-equations',
    order: 1,
    year: 820,
    yearLabel: { bg: 'ок. 820 г.', en: 'c. 820 CE' },
    figure: { bg: 'Мохамед ал-Хорезми', en: 'Muhammad al-Khwarizmi' },
    timelineNote: {
      bg: 'В Багдад Ал-Хорезми написва „Китаб ал-джабр ва-л-мукабала“, от чието заглавие произлиза думата „алгебра“.',
      en: 'In Baghdad, Al-Khwarizmi writes Kitab al-Jabr wa-l-Muqabala, giving the discipline of algebra its name.',
    },
    historyImage: {
      wikiTitle: 'Al-Khwarizmi',
      caption: {
        bg: 'Страница от трактата по алгебра на Мохамед ал-Хорезми, ок. 820 г.',
        en: 'Page from Muhammad al-Khwarizmi’s treatise on algebra, c. 820 CE',
      },
    },
    prerequisites: [
      'mathematics/arithmetic/integers/negative-numbers',
      'mathematics/arithmetic/rational/fractions',
    ],
    next: ['mathematics/algebra/linear/matrices/rank'],
  },
  bg: {
    title: 'Буквени изрази и линейни уравнения',
    history: String.raw`Докато в аритметиката смятаме с познати [[mathematics/arithmetic/integers/negative-numbers|цели числа]] и [[mathematics/arithmetic/rational/fractions|дроби]], често в една задача не знаем търсеното число от самото начало. Вместо да го налучкваме, го означаваме с буква, най-често **$x$**, и работим с нея точно като с обикновено число. Около **820 г.** математикът Мохамед ал-Хорезми пише в Багдад книгата „Ал-джабр“, в която описва как да уравновесяваме двете страни на едно равенство. От „ал-джабр“ (прехвърляне на член от другата страна с обратен знак) идва името на науката **алгебра**, а от името на Ал-Хорезми, думата **алгоритъм**.`,
    notation: [
      {
        symbol: String.raw`x`,
        meaning: String.raw`**Неизвестно** (променлива), буква, която замества търсеното число в задачата.`,
      },
      {
        symbol: String.raw`a,\, b,\, c`,
        meaning: String.raw`Известни числа в уравнението: числото $a$ пред $x$ се нарича **коефициент**, а $b$ и $c$ са **свободни членове**.`,
      },
      {
        symbol: String.raw`a x + b = c`,
        meaning: String.raw`**Линейно уравнение**, равенство, в което неизвестното $x$ участва само на първа степен (няма $x^2$, $x^3$ или $\frac{1}{x}$).`,
      },
      {
        symbol: String.raw`\iff`,
        meaning: String.raw`Знак за **равносилност** (чете се **„тогава и само тогава“**): показва, че новото уравнение има точно същите решения като предишното.`,
      },
      {
        symbol: String.raw`a \neq 0`,
        meaning: String.raw`Условие числото $a$ да **не е нула**, за да можем да делим на $a$ (делението на $0$ не е позволено).`,
      },
    ],
    axiomsAndDefinitions: String.raw`Представете си уравнението като **везна в равновесие**: лявата и дясната страна тежат еднакво и остават в равновесие само ако правим едно и също обратимо действие и от двете страни:`,
    axiomsList: [
      String.raw`**Алгебричен израз**: запис от числа, букви и аритметични знаци (например $3x - 5$), чиято стойност можем да пресметнем, щом заместим буквата $x$ с конкретно число.`,
      String.raw`**Тъждество**: равенство, което е вярно за **всяко** число, което сложим на мястото на буквите, например разпределителния закон $2(x + 3) = 2x + 6$.`,
      String.raw`**Уравнение и корен**: уравнение е равенство с неизвестно $x$. Число, което при заместване на $x$ прави двете страни равни, се нарича **корен** (или **решение**) на уравнението.`,
      String.raw`**Равносилни действия**: можем да **прибавим** или **извадим** едно и също число от двете страни, както и да **умножим** или **разделим** двете страни с едно и също **ненулево** число ($k \neq 0$), решенията остават точно същите.`,
    ],
    theorem: String.raw`Всяко линейно уравнение от вида **$a x + b = c$**, в което коефициентът **$a \neq 0$**, има **точно един** корен и той е равен на **$x = \frac{c - b}{a}$**.`,
    proof: [
      {
        step: String.raw`Искаме буквата $x$ да остане сама от лявата страна. Затова първо премахваме $+b$ отляво, като **прибавяме противоположното число $(-b)$** и към двете страни.`,
        formula: String.raw`a x + b = c \iff (a x + b) + (-b) = c + (-b)`,
        reason: String.raw`Прибавянето на едно и също число $(-b)$ към двете страни запазва равновесието на везната и е обратимо (винаги можем да върнем $+b$), затова новите решения са точно същите.`,
      },
      {
        step: String.raw`Опростяваме двете страни, като използваме факта от [[mathematics/arithmetic/integers/negative-numbers|отрицателните числа]], че $b + (-b) = 0$.`,
        formula: String.raw`a x + 0 = c - b \iff a x = c - b`,
        reason: String.raw`Така $+b$ изчезва отляво и се появява като $-b$ отдясно, именно това прехвърляне с обратен знак Ал-Хорезми нарича „ал-джабр“.`,
      },
      {
        step: String.raw`Сега пред $x$ стои умножение по $a$. По условие **$a \neq 0$**, затова можем да **разделим двете страни на $a$** (което е същото като да умножим по реципрочната [[mathematics/arithmetic/rational/fractions|дроб]] $\frac{1}{a}$).`,
        formula: String.raw`a x = c - b \iff \frac{a x}{a} = \frac{c - b}{a}`,
        reason: String.raw`Деленето на ненулево число $a$ също е напълно обратимо (обратното действие е умножение по $a$), затова равносилността ($\iff$) се запазва.`,
      },
      {
        step: String.raw`Тъй като $\frac{a}{a} = 1$, а $1 \cdot x = x$, отляво остава само $x$.`,
        formula: String.raw`1 \cdot x = \frac{c - b}{a} \iff x = \frac{c - b}{a}`,
        reason: String.raw`Понеже всяка стъпка напред е напълно обратима и назад, числото $x = \frac{c - b}{a}$ не само удовлетворява уравнението, но е и **единственото** възможно решение. При $c = 0$ формулата става **$x = -\frac{b}{a}$**.`,
      },
    ],
    keyProperties: [
      {
        title: 'Събиране на подобни членове',
        formula: String.raw`m x + n x = (m + n) x`,
        text: String.raw`Когато в израза има няколко члена с една и съща буква $x$, събираме техните коефициенти: например **$5x - 2x = (5 - 2)x = 3x$**.`,
      },
      {
        title: 'Неизвестни от двете страни на равенството',
        formula: String.raw`a x + b = d x + c \iff (a - d) x = c - b`,
        text: String.raw`Ако $x$ се среща и отляво, и отдясно, изваждаме $d x$ от двете страни, така всички членове с $x$ се събират от едната страна, а числата остават от другата.`,
      },
      {
        title: 'Какво става при a = 0',
        formula: String.raw`0 \cdot x = k \implies \begin{cases} \text{няма решение}, & k \neq 0 \\ \text{всяко } x \in \mathbb{R}, & k = 0 \end{cases}`,
        text: String.raw`Ако след прехвърляне пред $x$ остане **$0$**: при $0 \cdot x = 5$ никое число не дава $5$ (няма решение), а при $0 \cdot x = 0$ **всяко** число е решение.`,
      },
      {
        title: 'Проверка на намерения корен',
        formula: String.raw`a \cdot \left(\frac{c - b}{a}\right) + b = (c - b) + b = c`,
        text: String.raw`След като намерим стойност за $x$, заместваме я обратно в началното уравнение. Ако двете страни дадат едно и също число, решението е вярно.`,
      },
    ],
    examples: [
      String.raw`Решаваме **$3x - 7 = 11$**. Прибавяме **$7$** към двете страни, за да остане членът с $x$ сам: $3x = 11 + 7 = 18$. Делим двете страни на **$3$** и получаваме **$x = 6$**. Проверка: $3 \cdot 6 - 7 = 18 - 7 = 11$.`,
      String.raw`Решаваме **$5x + 2 = 2x + 14$**. Изваждаме $2x$ от двете страни: $3x + 2 = 14$. После изваждаме $2$: $3x = 12$. Делим на $3$ и намираме **$x = 4$**.`,
    ],
    exercises: [
      {
        question: String.raw`Реши уравнението $4x + 9 = 1$ и направи проверка.`,
        solution: String.raw`Изваждаме **$9$** от двете страни: $4x = 1 - 9 = -8$. Делим двете страни на **$4$**: **$x = -2$**. Проверка: $4 \cdot (-2) + 9 = -8 + 9 = 1$.`,
      },
      {
        question: String.raw`Реши уравнението $7x - 3 = 3x + 17$.`,
        solution: String.raw`Изваждаме $3x$ от двете страни: $4x - 3 = 17$. Прибавяме $3$ към двете страни: $4x = 20$. Делим на **$4$** и получаваме **$x = 5$**.`,
      },
    ],
  },
  en: {
    title: 'Algebraic Expressions and Linear Equations',
    history: String.raw`While arithmetic calculates with known [[mathematics/arithmetic/integers/negative-numbers|integers]] and [[mathematics/arithmetic/rational/fractions|fractions]], word problems often ask for a number we do not know yet. Instead of guessing, we give that unknown number a letter name, usually **$x$**, and manipulate it by the same rules of arithmetic. Around **820 CE**, mathematician Muhammad al-Khwarizmi wrote a book in Baghdad on balancing equations. From *al-jabr* (moving a subtracted term to the other side with opposite sign) comes the word **algebra**, and from his name comes the word **algorithm**.`,
    notation: [
      {
        symbol: String.raw`x`,
        meaning: String.raw`The **unknown** (variable), a letter standing in for the number we want to find.`,
      },
      {
        symbol: String.raw`a,\, b,\, c`,
        meaning: String.raw`Known constant numbers: $a$ multiplying $x$ is the **coefficient**, and $b, c$ are **constant terms**.`,
      },
      {
        symbol: String.raw`a x + b = c`,
        meaning: String.raw`A **linear equation**, an equality where the unknown $x$ appears only to the first power (no $x^2$, $x^3$, or $\frac{1}{x}$).`,
      },
      {
        symbol: String.raw`\iff`,
        meaning: String.raw`**Equivalence arrow** (read **"if and only if"**): means the new equation has the exact same solutions as the old one.`,
      },
      {
        symbol: String.raw`a \neq 0`,
        meaning: String.raw`Condition that $a$ is **not zero**, needed so we are allowed to divide by $a$.`,
      },
    ],
    axiomsAndDefinitions: String.raw`Picture an equation as a **balanced scale**: both sides carry the same weight and stay equal as long as you perform the exact same reversible operation on both sides:`,
    axiomsList: [
      String.raw`**Algebraic expression**: a combination of numbers, letters, and operations (like $3x - 5$) that evaluates to a number once $x$ is given a value.`,
      String.raw`**Identity**: an equality true for **every** number plugged in for its letters, for instance, $2(x + 3) = 2x + 6$.`,
      String.raw`**Equation and root**: an equation states that two expressions are equal for certain values of $x$. Any number making both sides equal is called a **root** (or **solution**).`,
      String.raw`**Balance moves**: **adding** or **subtracting** the same number on both sides, or **multiplying** or **dividing** both sides by the same **nonzero** number ($k \neq 0$), preserves the exact solution set.`,
    ],
    theorem: String.raw`Every linear equation of the form **$a x + b = c$** with nonzero coefficient **$a \neq 0$** has **exactly one** solution, given by **$x = \frac{c - b}{a}$**.`,
    proof: [
      {
        step: String.raw`We want $x$ alone on the left. Start by removing $+b$ from the left by **adding its opposite $(-b)$** to both sides.`,
        formula: String.raw`a x + b = c \iff (a x + b) + (-b) = c + (-b)`,
        reason: String.raw`Adding the same number $(-b)$ to both pans keeps the scale balanced and is completely reversible (adding $+b$ undoes it), so solutions stay unchanged.`,
      },
      {
        step: String.raw`Simplify both sides using $b + (-b) = 0$ from [[mathematics/arithmetic/integers/negative-numbers|negative numbers]].`,
        formula: String.raw`a x + 0 = c - b \iff a x = c - b`,
        reason: String.raw`$+b$ vanishes on the left and reappears as $-b$ on the right, the classic balancing step.`,
      },
      {
        step: String.raw`Now $x$ is multiplied by $a$. Because **$a \neq 0$**, we can **divide both sides by $a$** (the same as multiplying by the reciprocal [[mathematics/arithmetic/rational/fractions|fraction]] $\frac{1}{a}$).`,
        formula: String.raw`a x = c - b \iff \frac{a x}{a} = \frac{c - b}{a}`,
        reason: String.raw`Dividing by a nonzero number $a$ is reversible (multiplying by $a$ undoes it), so equivalence ($\iff$) holds in both directions.`,
      },
      {
        step: String.raw`Since $\frac{a}{a} = 1$ and $1 \cdot x = x$, only $x$ remains on the left.`,
        formula: String.raw`1 \cdot x = \frac{c - b}{a} \iff x = \frac{c - b}{a}`,
        reason: String.raw`Because every step works forwards and backwards, $x = \frac{c - b}{a}$ both solves the equation and is its **unique** solution. When $c = 0$, this reads **$x = -\frac{b}{a}$**.`,
      },
    ],
    keyProperties: [
      {
        title: 'Combining like terms',
        formula: String.raw`m x + n x = (m + n) x`,
        text: String.raw`Terms containing the same variable $x$ combine by adding their coefficients: for example, **$5x - 2x = (5 - 2)x = 3x$**.`,
      },
      {
        title: 'Variables on both sides',
        formula: String.raw`a x + b = d x + c \iff (a - d) x = c - b`,
        text: String.raw`When $x$ appears on both sides, subtract $d x$ from both sides so all $x$ terms gather on one side and constants on the other.`,
      },
      {
        title: 'What happens when a = 0',
        formula: String.raw`0 \cdot x = k \implies \begin{cases} \text{no solution}, & k \neq 0 \\ \text{all } x \in \mathbb{R}, & k = 0 \end{cases}`,
        text: String.raw`If **$0$** ends up multiplying $x$: $0 \cdot x = 5$ has **no solution**, whereas $0 \cdot x = 0$ holds for **every** number.`,
      },
      {
        title: 'Checking your solution',
        formula: String.raw`a \cdot \left(\frac{c - b}{a}\right) + b = (c - b) + b = c`,
        text: String.raw`Plug your found number back into the original equation. If both sides evaluate to the same number, your answer is verified.`,
      },
    ],
    examples: [
      String.raw`Solve **$3x - 7 = 11$**. Add **$7$** to both sides: $3x = 18$. Divide both sides by **$3$** to get **$x = 6$**. Check: $3 \cdot 6 - 7 = 18 - 7 = 11$.`,
      String.raw`Solve **$5x + 2 = 2x + 14$**. Subtract $2x$ from both sides: $3x + 2 = 14$. Subtract $2$: $3x = 12$. Divide by $3$ to find **$x = 4$**.`,
    ],
    exercises: [
      {
        question: String.raw`Solve $4x + 9 = 1$ and check your answer.`,
        solution: String.raw`Subtract **$9$** from both sides: $4x = 1 - 9 = -8$. Divide both sides by **$4$**: **$x = -2$**. Check: $4 \cdot (-2) + 9 = -8 + 9 = 1$.`,
      },
      {
        question: String.raw`Solve $7x - 3 = 3x + 17$.`,
        solution: String.raw`Subtract $3x$ from both sides: $4x - 3 = 17$. Add $3$: $4x = 20$. Divide by **$4$** to obtain **$x = 5$**.`,
      },
    ],
  },
  interactive: {
    type: 'linear-balance-lab',
    title: {
      bg: 'Везна на равносилните преобразувания: a·x + b = c',
      en: 'Equation balance scale: solving a·x + b = c step by step',
    },
    intro: {
      bg: String.raw`Задай коефициентите $a$, $b$ и $c$, за да проследиш двете равносилни стъпки на Ал-Хорезми (изваждане на $b$ и деление на $a$) и да видиш везната в пълно равновесие.`,
      en: String.raw`Set coefficients $a$, $b$, and $c$ to follow Al-Khwarizmi’s two balancing steps (subtracting $b$ and dividing by $a$) and see the scale in equilibrium.`,
    },
  },
};
