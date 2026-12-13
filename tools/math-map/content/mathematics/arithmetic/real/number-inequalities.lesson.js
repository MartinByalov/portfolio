// Lesson: Number Inequalities and the AM-GM Inequality (BG + EN, complete rigorous foundation in clear literary prose)
export default {
  meta: {
    id: 'number-inequalities',
    order: 4,
    year: 1829,
    yearLabel: { bg: '1829 г.', en: '1829' },
    figure: { bg: 'Огюстен-Луи Коши', en: 'Augustin-Louis Cauchy' },
    timelineNote: {
      bg: 'Коши превръща неравенството между средното аритметично и средното геометрично в универсален инструмент за оценки и екстремуми.',
      en: 'Cauchy elevates the inequality between arithmetic and geometric means into a universal tool for bounds and optimization.',
    },
    historyImage: {
      wikiTitle: 'Augustin-Louis_Cauchy',
      caption: {
        bg: 'Огюстен-Луи Коши (1789 - 1857), автор на прочутото доказателство на неравенството между средните',
        en: 'Augustin-Louis Cauchy (1789 - 1857), who popularized elegant proofs of the AM-GM inequality',
      },
    },
    prerequisites: [
      'mathematics/arithmetic/real/powers-and-roots',
      'mathematics/arithmetic/integers/absolute-value',
    ],
    next: [
      'mathematics/algebra/elementary/quadratic-equations',
      'mathematics/analysis/functions/functions-and-graphs',
    ],
  },
  bg: {
    title: 'Числови неравенства и неравенство между средните',
    history: String.raw`В математиката често не търсим точно число, а **най-добра възможна граница**: например кой правоъгълник с даден периметър има най-голямо лице. Отговорът е квадратът, а причината се крие в едно от най-важните неравенства в математиката: [[mathematics/arithmetic/rational/percentages-and-means|средното аритметично]] на две неотрицателни числа винаги е по-голямо или равно на тяхното **средно геометрично**. Геометричният му вариант се среща още при Евклид, а през **XIX век** Огюстен-Луи Коши му придава съвременния алгебричен вид, превръщайки **числовите неравенства** в основа за оптимизацията, статистиката и анализа.`,
    notation: [
      {
        symbol: String.raw`a < b \quad \text{и} \quad a \le b`,
        meaning: String.raw`**Строго** ($<$) и **нестрого** ($\le$) неравенство: $a$ стои наляво от $b$ върху числовата ос (или съвпада с $b$ при $\le$).`,
      },
      {
        symbol: String.raw`a - b > 0`,
        meaning: String.raw`Алгебрично определение на $a > b$: едно число е **по-голямо** от друго точно когато разликата им е **положителна**.`,
      },
      {
        symbol: String.raw`x^2 \ge 0`,
        meaning: String.raw`**Неотрицателност на квадрата**: квадратът на всяко реално число е нула или положително число.`,
      },
      {
        symbol: String.raw`\frac{a + b}{2}`,
        meaning: String.raw`**Средно аритметично (AM)** на две числа $a$ и $b$: средата на отсечката между тях.`,
      },
      {
        symbol: String.raw`\sqrt{a \cdot b}`,
        meaning: String.raw`**Средно геометрично (GM)** на две неотрицателни числа $a$ и $b$: страната на квадрат със същото лице като правоъгълник $a \times b$.`,
      },
      {
        symbol: String.raw`\text{AM} \ge \text{GM}`,
        meaning: String.raw`**Неравенство между средното аритметично и средното геометрично**, като равенство се достига точно при **$a = b$**.`,
      },
    ],
    axiomsAndDefinitions: String.raw`Работата с реални числови неравенства се подчинява на четири основни правила, като особено внимание изисква знакът на множителя:`,
    axiomsList: [
      String.raw`**Прибавяне на число**: ако $a \le b$, то за всяко реално $c$ е вярно **$a + c \le b + c$** (изместването запазва реда).`,
      String.raw`**Умножение по положително число ($c > 0$)**: посоката на неравенството се **запазва** (**$a \cdot c \le b \cdot c$**).`,
      String.raw`**Умножение по [[mathematics/arithmetic/integers/negative-numbers|отрицателно число]] ($c < 0$)**: посоката на неравенството се **обръща** (**$a \cdot c \ge b \cdot c$**).`,
      String.raw`**Събиране на еднопосочни неравенства**: от $a \le b$ и $c \le d$ следва **$a + c \le b + d$**.`,
    ],
    theorem: String.raw`**Неравенство между средното аритметично и средното геометрично (AM-GM)**: за всеки две неотрицателни реални числа $a \ge 0$ и $b \ge 0$ е вярно **$\frac{a + b}{2} \ge \sqrt{a \cdot b}$**, като равенство се достига тогава и само тогава, когато **$a = b$**.`,
    proof: [
      {
        step: String.raw`Тъй като $a \ge 0$ и $b \ge 0$, [[mathematics/arithmetic/real/powers-and-roots|квадратните корени]] $\sqrt{a}$ и $\sqrt{b}$ са реални числа. Образуваме квадрата на разликата им.`,
        formula: String.raw`\left(\sqrt{a} - \sqrt{b}\right)^2 \ge 0`,
        reason: String.raw`Квадратът на всяко реално число е **неотрицателен** (поне **$0$**).`,
      },
      {
        step: String.raw`Разкриваме квадрата на разликата по [[mathematics/algebra/elementary/polynomials-and-identities|формулата за съкратено умножение]] $(u - v)^2 = u^2 - 2uv + v^2$.`,
        formula: String.raw`a - 2\sqrt{a \cdot b} + b \ge 0`,
        reason: String.raw`Използваме $(\sqrt{a})^2 = a$, $(\sqrt{b})^2 = b$ и $\sqrt{a} \cdot \sqrt{b} = \sqrt{a \cdot b}$.`,
      },
      {
        step: String.raw`Прехвърляме $2\sqrt{a \cdot b}$ отдясно и разделяме двете страни на положителното число **$2$**.`,
        formula: String.raw`a + b \ge 2\sqrt{a \cdot b} \implies \frac{a + b}{2} \ge \sqrt{a \cdot b}`,
        reason: String.raw`Прибавянето на $2\sqrt{a \cdot b}$ и делението на $2 > 0$ **запазват посоката** на неравенството.`,
      },
      {
        step: String.raw`Проверяваме кога се достига равенство: точната разлика между двете средни е $\frac{(\sqrt{a} - \sqrt{b})^2}{2}$.`,
        formula: String.raw`\frac{a + b}{2} - \sqrt{a \cdot b} = \frac{(\sqrt{a} - \sqrt{b})^2}{2} = 0 \iff a = b`,
        reason: String.raw`Квадрат е равен на **$0$** само когато основата му е **$0$**, тоест $\sqrt{a} = \sqrt{b}$, откъдето **$a = b$**.`,
      },
    ],
    keyProperties: [
      {
        title: 'Сбор на число и реципрочното му',
        formula: String.raw`x + \frac{1}{x} \ge 2 \quad (x > 0)`,
        text: String.raw`От AM-GM за $x$ и $\frac{1}{x}$ получаваме минимум **$2$**, който се достига точно при **$x = 1$**.`,
      },
      {
        title: 'Най-голямо лице при даден периметър',
        formula: String.raw`a \cdot b \le \left(\frac{a + b}{2}\right)^2`,
        text: String.raw`Сред всички правоъгълници с еднакъв периметър най-голямо лице има **квадратът** ($a = b$).`,
      },
      {
        title: 'Обръщане при реципрочни',
        formula: String.raw`0 < a < b \implies \frac{1}{a} > \frac{1}{b}`,
        text: String.raw`При положителни числа по-големият знаменател дава **по-малка дроб**.`,
      },
      {
        title: 'Средно квадратично над аритметично',
        formula: String.raw`\sqrt{\frac{a^2 + b^2}{2}} \ge \frac{a + b}{2} \ge \sqrt{a \cdot b}`,
        text: String.raw`Класическата верига на средните: **средно квадратично $\ge$ средно аритметично $\ge$ средно геометрично**.`,
      },
    ],
    examples: [
      String.raw`За $a = 4$ и $b = 9$: средното аритметично е $\frac{4 + 9}{2} =$ **$6.5$**, а средното геометрично е $\sqrt{4 \cdot 9} =$ **$6$**. Виждаме **$6.5 > 6$** с точна разлика $\frac{(3 - 2)^2}{2} = 0.5$.`,
      String.raw`Ако имаме **$20$** метра ограда за правоъгълна градина, полупериметърът е $a + b = 10$. По AM-GM лицето е $a \cdot b \le 5^2 =$ **$25$ кв. м**, като максимумът се достига при квадрат **$5 \times 5$**.`,
    ],
    exercises: [
      {
        question: String.raw`Докажи, че за всяко положително число $x > 0$ е вярно $x + \frac{9}{x} \ge 6$, и намери при кое $x$ има равенство.`,
        solution: String.raw`Прилагаме AM-GM за $a = x$ и $b = \frac{9}{x}$: $\frac{x + 9/x}{2} \ge \sqrt{x \cdot \frac{9}{x}} = \sqrt{9} = 3$, откъдето **$x + \frac{9}{x} \ge 6$**. Равенство има при $x = \frac{9}{x}$, тоест **$x = 3$**.`,
      },
      {
        question: String.raw`Реши числовото неравенство $-3x + 7 \ge 1$ и провери защо се обръща знакът.`,
        solution: String.raw`Изваждаме $7$: $-3x \ge -6$. Делим двете страни на отрицателното число **$-3$**, което обръща знака: **$x \le 2$**.`,
      },
    ],
  },
  en: {
    title: 'Number Inequalities and the AM-GM Inequality',
    history: String.raw`In mathematics we often seek the **sharpest possible bound** rather than a single number: for example, which rectangle with a fixed perimeter encloses the largest area? The answer is always a square, explained by one of the central inequalities in mathematics: the [[mathematics/arithmetic/rational/percentages-and-means|arithmetic mean]] of two non-negative numbers is always greater than or equal to their **geometric mean**. A geometric version appears in Euclid, and in the **nineteenth century** Augustin-Louis Cauchy gave it its modern algebraic form, turning **number inequalities** into the foundation of optimization, statistics, and analysis.`,
    notation: [
      {
        symbol: String.raw`a < b \quad \text{and} \quad a \le b`,
        meaning: String.raw`**Strict** ($<$) and **non-strict** ($\le$) inequality: $a$ lies to the left of $b$ on the number line (or coincides with $b$ under $\le$).`,
      },
      {
        symbol: String.raw`a - b > 0`,
        meaning: String.raw`Algebraic definition of $a > b$: one real number is **greater** than another precisely when their difference is **positive**.`,
      },
      {
        symbol: String.raw`x^2 \ge 0`,
        meaning: String.raw`**Non-negativity of squares**: squaring any real number gives zero or a positive number.`,
      },
      {
        symbol: String.raw`\frac{a + b}{2}`,
        meaning: String.raw`**Arithmetic mean (AM)** of $a$ and $b$: the midpoint between them on the number line.`,
      },
      {
        symbol: String.raw`\sqrt{a \cdot b}`,
        meaning: String.raw`**Geometric mean (GM)** of non-negative $a$ and $b$: the side of a square matching the area of an $a \times b$ rectangle.`,
      },
      {
        symbol: String.raw`\text{AM} \ge \text{GM}`,
        meaning: String.raw`The **arithmetic-geometric mean inequality**, with equality holding precisely when **$a = b$**.`,
      },
    ],
    axiomsAndDefinitions: String.raw`Working with real number inequalities follows four core rules, paying close attention to the sign of any multiplier:`,
    axiomsList: [
      String.raw`**Adding any number**: if $a \le b$, then **$a + c \le b + c$** for every real $c$ (shifting preserves order).`,
      String.raw`**Multiplying by a positive number ($c > 0$)**: the direction stays the **same** (**$a \cdot c \le b \cdot c$**).`,
      String.raw`**Multiplying by a [[mathematics/arithmetic/integers/negative-numbers|negative number]] ($c < 0$)**: the inequality **reverses** (**$a \cdot c \ge b \cdot c$**).`,
      String.raw`**Adding same-direction inequalities**: $a \le b$ and $c \le d$ imply **$a + c \le b + d$**.`,
    ],
    theorem: String.raw`**Arithmetic-Geometric Mean Inequality (AM-GM)**: for any two non-negative real numbers $a \ge 0$ and $b \ge 0$, **$\frac{a + b}{2} \ge \sqrt{a \cdot b}$**, with equality if and only if **$a = b$**.`,
    proof: [
      {
        step: String.raw`Because $a \ge 0$ and $b \ge 0$, both [[mathematics/arithmetic/real/powers-and-roots|square roots]] $\sqrt{a}$ and $\sqrt{b}$ are real. Form the square of their difference.`,
        formula: String.raw`\left(\sqrt{a} - \sqrt{b}\right)^2 \ge 0`,
        reason: String.raw`The square of any real number is **non-negative** (at least **$0$**).`,
      },
      {
        step: String.raw`Expand the square using the [[mathematics/algebra/elementary/polynomials-and-identities|algebraic identity]] $(u - v)^2 = u^2 - 2uv + v^2$.`,
        formula: String.raw`a - 2\sqrt{a \cdot b} + b \ge 0`,
        reason: String.raw`Here $(\sqrt{a})^2 = a$, $(\sqrt{b})^2 = b$, and $\sqrt{a} \cdot \sqrt{b} = \sqrt{a \cdot b}$.`,
      },
      {
        step: String.raw`Add $2\sqrt{a \cdot b}$ to both sides and divide by the positive number **$2$**.`,
        formula: String.raw`a + b \ge 2\sqrt{a \cdot b} \implies \frac{a + b}{2} \ge \sqrt{a \cdot b}`,
        reason: String.raw`Adding a term and dividing by $2 > 0$ **preserve the inequality direction**.`,
      },
      {
        step: String.raw`Check equality: the exact gap between the two means is $\frac{(\sqrt{a} - \sqrt{b})^2}{2}$.`,
        formula: String.raw`\frac{a + b}{2} - \sqrt{a \cdot b} = \frac{(\sqrt{a} - \sqrt{b})^2}{2} = 0 \iff a = b`,
        reason: String.raw`A square equals **$0$** only when its base is **$0$**, so $\sqrt{a} = \sqrt{b}$, hence **$a = b$**.`,
      },
    ],
    keyProperties: [
      {
        title: 'Number plus its reciprocal',
        formula: String.raw`x + \frac{1}{x} \ge 2 \quad (x > 0)`,
        text: String.raw`Applying AM-GM to $x$ and $\frac{1}{x}$ yields minimum **$2$**, achieved uniquely at **$x = 1$**.`,
      },
      {
        title: 'Maximum area for fixed perimeter',
        formula: String.raw`a \cdot b \le \left(\frac{a + b}{2}\right)^2`,
        text: String.raw`Among all rectangles sharing the same perimeter, the **square** ($a = b$) encloses the greatest area.`,
      },
      {
        title: 'Reciprocals reverse order',
        formula: String.raw`0 < a < b \implies \frac{1}{a} > \frac{1}{b}`,
        text: String.raw`For positive numbers, a larger denominator produces a **smaller fraction**.`,
      },
      {
        title: 'Chain of means',
        formula: String.raw`\sqrt{\frac{a^2 + b^2}{2}} \ge \frac{a + b}{2} \ge \sqrt{a \cdot b}`,
        text: String.raw`The classic ordering of means: **root-mean-square $\ge$ arithmetic mean $\ge$ geometric mean**.`,
      },
    ],
    examples: [
      String.raw`For $a = 4$ and $b = 9$: the arithmetic mean is $\frac{4 + 9}{2} =$ **$6.5$** and the geometric mean is $\sqrt{4 \cdot 9} =$ **$6$**. Indeed **$6.5 > 6$** with exact gap $\frac{(3 - 2)^2}{2} = 0.5$.`,
      String.raw`With **$20$** meters of fencing around a rectangular garden, $a + b = 10$. By AM-GM the area satisfies $a \cdot b \le 5^2 =$ **$25$ sq m**, maximized by a **$5 \times 5$** square.`,
    ],
    exercises: [
      {
        question: String.raw`Prove that $x + \frac{9}{x} \ge 6$ for every positive $x > 0$, and find when equality occurs.`,
        solution: String.raw`Apply AM-GM to $x$ and $\frac{9}{x}$: $\frac{x + 9/x}{2} \ge \sqrt{x \cdot \frac{9}{x}} = 3$, so **$x + \frac{9}{x} \ge 6$**. Equality occurs when $x = \frac{9}{x}$, giving **$x = 3$**.`,
      },
      {
        question: String.raw`Solve the inequality $-3x + 7 \ge 1$ and explain why the sign flips.`,
        solution: String.raw`Subtract $7$ to get $-3x \ge -6$. Dividing both sides by the negative number **$-3$** reverses the direction: **$x \le 2$**.`,
      },
    ],
  },
  interactive: {
    type: 'am-gm-lab',
    title: {
      bg: 'Геометрия на AM ≥ GM: полуокръжност на диаметър a + b',
      en: 'Geometry of AM ≥ GM: semicircle of diameter a + b',
    },
    intro: {
      bg: String.raw`Промени положителните дължини $a$ и $b$, за да видиш върху полуокръжността защо радиусът $\frac{a+b}{2}$ винаги е по-голям или равен на височината $\sqrt{a \cdot b}$.`,
      en: String.raw`Adjust positive segments $a$ and $b$ on a semicircle to see why the radius $\frac{a+b}{2}$ always matches or exceeds the altitude $\sqrt{a \cdot b}$.`,
    },
  },
};
