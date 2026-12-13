// Lesson: Divisibility of Integers (BG + EN, complete rigorous foundation in clear literary prose)
export default {
  meta: {
    id: 'divisibility',
    order: 1,
    year: -300,
    yearLabel: { bg: 'ок. 300 пр.н.е.', en: 'c. 300 BCE' },
    figure: { bg: 'Евклид', en: 'Euclid' },
    timelineNote: {
      bg: 'В „Начала“ Евклид систематизира делимостта, най-големия общ делител и простите числа.',
      en: 'In the Elements, Euclid organized divisibility, greatest common divisors, and prime numbers.',
    },
    historyImage: {
      wikiTitle: 'Euclid',
      caption: {
        bg: 'Евклид от Александрия, автор на „Начала“',
        en: 'Euclid of Alexandria, author of the Elements',
      },
    },
    prerequisites: ['mathematics/arithmetic/natural/peano-axioms'],
    next: ['mathematics/arithmetic/integers/primes-and-factorization'],
  },
  bg: {
    title: 'Делимост на цели числа',
    history:
      'Още около **300 г. пр.н.е.** Евклид описва делимостта в книгата си „Начала“. Там тя служи като основа за намиране на най-голям общ делител и за разбиране на простите числа.',
    notation: [
      {
        symbol: String.raw`\mathbb{Z}`,
        meaning: String.raw`Множеството на всички [[mathematics/arithmetic/integers/negative-numbers|цели числа]]: отрицателни, нулата и положителни ($\dots, -2, -1, 0, 1, 2, \dots$).`,
      },
      {
        symbol: String.raw`d \mid a`,
        meaning: String.raw`Вертикалната черта се чете „**дели**“: $d \mid a$ означава, че $d$ дели $a$ точно и без остатък. (Да не се бърка с наклонената черта за деление.)`,
      },
      {
        symbol: String.raw`d \neq 0`,
        meaning: String.raw`Чете се „$d$ не е равно на нула“, защото [[mathematics/arithmetic/natural/zero-and-place-value|делението на нула]] е невъзможно.`,
      },
      {
        symbol: String.raw`k \in \mathbb{Z}`,
        meaning: String.raw`Чете се „$k$ принадлежи на $\mathbb{Z}$“, тоест $k$ е някакво цяло число.`,
      },
      {
        symbol: String.raw`|a|`,
        meaning: String.raw`[[mathematics/arithmetic/integers/absolute-value|Абсолютна стойност]] (разстоянието на $a$ до нулата, без знака му). Например $|-6| = 6$ и $|6| = 6$.`,
      },
      {
        symbol: String.raw`\le,\ \ge,\ <`,
        meaning: String.raw`Знаци за **сравнение**: $\le$ означава „по-малко или равно“, $\ge$ означава „по-голямо или равно“, а $<$ означава „строго по-малко“.`,
      },
      {
        symbol: String.raw`\implies`,
        meaning: String.raw`Чете се „**следователно**“ и показва, че от лявото условие следва дясното заключение.`,
      },
      {
        symbol: String.raw`\gcd(a, b)`,
        meaning: String.raw`**Най-големият общ делител** на $a$ и $b$ (от английското greatest common divisor), тоест най-голямото положително цяло число, което дели и двете (виж [[mathematics/arithmetic/integers/euclidean-algorithm|алгоритъма на Евклид]]).`,
      },
    ],
    axiomsAndDefinitions: String.raw`Казваме, че цялото число $d \neq 0$ **дели** цялото число $a$ (пишем **$d \mid a$**), когато съществува цяло число $k$, за което **$a = d \cdot k$**. С други думи, числото $a$ се разделя на равни дялове по $d$ точно и без остатък (при [[mathematics/arithmetic/natural/division-with-remainder|деление с остатък]] остатъкът е **$0$**). Множеството на всички [[mathematics/arithmetic/integers/negative-numbers|цели числа]] означаваме с $\mathbb{Z}$.`,
    theorem: String.raw`Ако цялото число $d \neq 0$ дели едновременно $a$ и $b$, то $d$ дели техния сбор **$a + b$**, тяхната разлика **$a - b$** и изобщо всяко число от вида **$a \cdot x + b \cdot y$**, където $x$ и $y$ са цели числа.`,
    proof: [
      {
        step: String.raw`Записваме какво означават двете условия $d \mid a$ и $d \mid b$.`,
        formula: String.raw`a = d \cdot k \quad \text{и} \quad b = d \cdot m \qquad (k, m \in \mathbb{Z})`,
        reason: String.raw`Щом $d$ дели $a$ и $b$, съществуват цели числа $k$ и $m$, с които $a$ и $b$ се получават чрез умножение с $d$.`,
      },
      {
        step: String.raw`Умножаваме първото равенство по $x$, второто по $y$ и ги събираме.`,
        formula: String.raw`a \cdot x + b \cdot y = (d \cdot k) \cdot x + (d \cdot m) \cdot y`,
        reason: String.raw`Заместваме $a$ и $b$ с техните записи чрез $d$. При **$x = 1$** и **$y = 1$** получаваме сбора $a + b$, а при **$x = 1$** и **$y = -1$** получаваме разликата $a - b$.`,
      },
      {
        step: String.raw`Изнасяме общия множител $d$ пред скоби по [[mathematics/arithmetic/natural/addition-and-multiplication|разпределителния закон]].`,
        formula: String.raw`a \cdot x + b \cdot y = d \cdot (k \cdot x + m \cdot y)`,
        reason: String.raw`Правилата за умножение и събиране позволяват да прегрупираме двете събираеми и да ги обединим в едно общо кратно на $d$.`,
      },
      {
        step: String.raw`Проверяваме, че числото в скобите $q = k \cdot x + m \cdot y$ е **цяло число**.`,
        formula: String.raw`q = k \cdot x + m \cdot y \in \mathbb{Z} \implies a \cdot x + b \cdot y = d \cdot q \implies d \mid (a \cdot x + b \cdot y)`,
        reason: String.raw`Произведението и сборът на цели числа винаги дават цяло число. Щом $a \cdot x + b \cdot y$ се записва като $d \cdot q$, числото $d$ го дели без остатък.`,
      },
    ],
    keyProperties: [
      {
        title: 'Делимост на себе си и по верига',
        formula: String.raw`a \mid a, \qquad (a \mid b \text{ и } b \mid c) \implies a \mid c`,
        text: String.raw`Всяко ненулево число дели себе си, защото $a = a \cdot 1$. Ако $b = a \cdot k$ и $c = b \cdot m$, заместваме $b$ и получаваме $c = a \cdot (k \cdot m)$, следователно $a \mid c$.`,
      },
      {
        title: 'Делителите не надхвърлят самото число',
        formula: String.raw`d \mid a \text{ и } a \neq 0 \implies 1 \le |d| \le |a|`,
        text: String.raw`От $a = d \cdot k$ при $a \neq 0$ следва $|k| \ge 1$, затова $|a| = |d| \cdot |k| \ge |d|$. Така всяко ненулево число има **краен брой делители**.`,
      },
      {
        title: 'Делене с остатък',
        formula: String.raw`a = b \cdot q + r, \qquad 0 \le r < b`,
        text: String.raw`По [[mathematics/arithmetic/natural/division-with-remainder|теоремата за деление с остатък]] за всяко цяло $a$ и $b > 0$ има единствени $q$ и $r$. Случаят **$r = 0$** е точно делимостта **$b \mid a$**.`,
      },
      {
        title: 'Най-голям общ делител и методът на Евклид',
        formula: String.raw`a = b \cdot q + r \implies \gcd(a, b) = \gcd(b, r)`,
        text: String.raw`Тъй като остатъкът $r = a - b \cdot q$ се изразява чрез $a$ и $b$, общите делители на $a$ и $b$ са същите като общите делители на $b$ и $r$. Това дава бързия [[mathematics/arithmetic/integers/euclidean-algorithm|алгоритъм на Евклид]].`,
      },
    ],
    examples: [
      String.raw`**$6 \mid 24$**, защото $24 = 6 \cdot 4$, а **$4$** е цяло число.`,
      String.raw`**$3 \mid 12$** и **$3 \mid 15$**, затова **$3$** дели и сбора им **$12 + 15 = 27$** $= 3 \cdot 9$, и изрази като $2 \cdot 12 - 15 =$ **$9$** $= 3 \cdot 3$.`,
    ],
    exercises: [
      {
        question: String.raw`Вярно ли е, че **$7 \mid 49$**? Покажи с кое цяло число $k$ се изпълнява правилото $a = d \cdot k$.`,
        solution: String.raw`**Да**, защото $49 = 7 \cdot 7$, следователно търсеното цяло число е **$k = 7$**.`,
      },
      {
        question: String.raw`Ако **$5 \mid a$** и **$5 \mid b$**, дели ли **$5$** и израза **$3a - 2b$**? Покажи защо с формула.`,
        solution: String.raw`**Да**. Щом $a = 5k$ и $b = 5m$ за някакви цели числа $k$ и $m$, тогава $3a - 2b = 5(3k - 2m)$. Числото $3k - 2m$ е цяло, следователно **$5 \mid (3a - 2b)$**.`,
      },
    ],
  },
  en: {
    title: 'Divisibility of Integers',
    history:
      'Around **300 BCE**, Euclid laid out the rules of divisibility in his Elements. From there, he built methods for finding greatest common divisors and studying prime numbers.',
    notation: [
      {
        symbol: String.raw`\mathbb{Z}`,
        meaning: String.raw`The set of all [[mathematics/arithmetic/integers/negative-numbers|integers]]: negative whole numbers, zero, and positive whole numbers ($\dots, -2, -1, 0, 1, 2, \dots$).`,
      },
      {
        symbol: String.raw`d \mid a`,
        meaning: String.raw`The vertical bar reads "**divides**": $d \mid a$ means $d$ divides $a$ evenly with no remainder. (Not to be confused with a fraction slash.)`,
      },
      {
        symbol: String.raw`d \neq 0`,
        meaning: String.raw`Read as "$d$ is not equal to zero", since [[mathematics/arithmetic/natural/zero-and-place-value|division by zero]] is impossible.`,
      },
      {
        symbol: String.raw`k \in \mathbb{Z}`,
        meaning: String.raw`Read as "$k$ belongs to $\mathbb{Z}$", meaning $k$ is an integer.`,
      },
      {
        symbol: String.raw`|a|`,
        meaning: String.raw`[[mathematics/arithmetic/integers/absolute-value|Absolute value]] (the distance of $a$ from zero, without its sign). For example, $|-6| = 6$ and $|6| = 6$.`,
      },
      {
        symbol: String.raw`\le,\ \ge,\ <`,
        meaning: String.raw`**Comparison signs**: $\le$ means "less than or equal to", $\ge$ means "greater than or equal to", and $<$ means "strictly less than".`,
      },
      {
        symbol: String.raw`\implies`,
        meaning: String.raw`Read as "**therefore**", showing that the right statement follows logically from the left statement.`,
      },
      {
        symbol: String.raw`\gcd(a, b)`,
        meaning: String.raw`**Greatest common divisor** of $a$ and $b$, the largest positive integer that divides both numbers evenly (see the [[mathematics/arithmetic/integers/euclidean-algorithm|Euclidean algorithm]]).`,
      },
    ],
    axiomsAndDefinitions: String.raw`We say a nonzero integer $d \neq 0$ **divides** an integer $a$ (written **$d \mid a$**) when there is an integer $k$ with **$a = d \cdot k$**. In plain words, $a$ splits into equal parts of size $d$ with no remainder (under [[mathematics/arithmetic/natural/division-with-remainder|division with remainder]], the remainder is **$0$**). We denote the set of all [[mathematics/arithmetic/integers/negative-numbers|integers]] by $\mathbb{Z}$.`,
    theorem: String.raw`If a nonzero integer $d \neq 0$ divides both $a$ and $b$, then $d$ divides their sum **$a + b$**, their difference **$a - b$**, and every combination **$a \cdot x + b \cdot y$** for any integers $x$ and $y$.`,
    proof: [
      {
        step: String.raw`Write out what the two conditions $d \mid a$ and $d \mid b$ mean.`,
        formula: String.raw`a = d \cdot k \quad \text{and} \quad b = d \cdot m \qquad (k, m \in \mathbb{Z})`,
        reason: String.raw`Because $d$ divides both $a$ and $b$, there are integers $k$ and $m$ that give $a$ and $b$ when multiplied by $d$.`,
      },
      {
        step: String.raw`Multiply the first equation by $x$, the second by $y$, and add them together.`,
        formula: String.raw`a \cdot x + b \cdot y = (d \cdot k) \cdot x + (d \cdot m) \cdot y`,
        reason: String.raw`We replace $a$ and $b$ with their expressions in terms of $d$. Setting **$x = 1$** and **$y = 1$** gives the sum $a + b$, while **$x = 1$** and **$y = -1$** gives the difference $a - b$.`,
      },
      {
        step: String.raw`Factor the common multiplier $d$ out in front of the parentheses using the [[mathematics/arithmetic/natural/addition-and-multiplication|distributive law]].`,
        formula: String.raw`a \cdot x + b \cdot y = d \cdot (k \cdot x + m \cdot y)`,
        reason: String.raw`The basic rules of addition and multiplication let us regroup both terms into one single multiple of $d$.`,
      },
      {
        step: String.raw`Check that the expression in parentheses $q = k \cdot x + m \cdot y$ is an **integer**.`,
        formula: String.raw`q = k \cdot x + m \cdot y \in \mathbb{Z} \implies a \cdot x + b \cdot y = d \cdot q \implies d \mid (a \cdot x + b \cdot y)`,
        reason: String.raw`Products and sums of integers always give an integer. Writing $a \cdot x + b \cdot y = d \cdot q$ directly shows that $d$ divides it without remainder.`,
      },
    ],
    keyProperties: [
      {
        title: 'Self-divisibility and chaining',
        formula: String.raw`a \mid a, \qquad (a \mid b \text{ and } b \mid c) \implies a \mid c`,
        text: String.raw`Every nonzero integer divides itself because $a = a \cdot 1$. If $b = a \cdot k$ and $c = b \cdot m$, substituting $b$ gives $c = a \cdot (k \cdot m)$, so $a \mid c$.`,
      },
      {
        title: 'Divisors never exceed the number itself',
        formula: String.raw`d \mid a \text{ and } a \neq 0 \implies 1 \le |d| \le |a|`,
        text: String.raw`From $a = d \cdot k$ with $a \neq 0$ we have $|k| \ge 1$, so $|a| = |d| \cdot |k| \ge |d|$. This guarantees that every nonzero integer has **finitely many divisors**.`,
      },
      {
        title: 'Division with remainder',
        formula: String.raw`a = b \cdot q + r, \qquad 0 \le r < b`,
        text: String.raw`By [[mathematics/arithmetic/natural/division-with-remainder|division with remainder]], every integer $a$ and $b > 0$ has unique $q$ and $r$. The case **$r = 0$** is exact divisibility **$b \mid a$**.`,
      },
      {
        title: 'Greatest common divisor and Euclid’s method',
        formula: String.raw`a = b \cdot q + r \implies \gcd(a, b) = \gcd(b, r)`,
        text: String.raw`Because the remainder $r = a - b \cdot q$ is built from $a$ and $b$, the common divisors of $a$ and $b$ are the same as those of $b$ and $r$, giving the [[mathematics/arithmetic/integers/euclidean-algorithm|Euclidean algorithm]].`,
      },
    ],
    examples: [
      String.raw`**$6 \mid 24$**, because $24 = 6 \cdot 4$ and **$4$** is an integer.`,
      String.raw`**$3 \mid 12$** and **$3 \mid 15$**, so **$3$** divides both their sum **$12 + 15 = 27$** $= 3 \cdot 9$ and combinations like $2 \cdot 12 - 15 =$ **$9$** $= 3 \cdot 3$.`,
    ],
    exercises: [
      {
        question: String.raw`Is **$7 \mid 49$** true? Show which integer $k$ satisfies $a = d \cdot k$.`,
        solution: String.raw`**Yes**, because $49 = 7 \cdot 7$, so the integer is **$k = 7$**.`,
      },
      {
        question: String.raw`If **$5 \mid a$** and **$5 \mid b$**, does **$5$** also divide **$3a - 2b$**? Show why with a formula.`,
        solution: String.raw`**Yes**. With $a = 5k$ and $b = 5m$ for some integers $k$ and $m$, we get $3a - 2b = 5(3k - 2m)$. Since $3k - 2m$ is an integer, **$5 \mid (3a - 2b)$**.`,
      },
    ],
  },
  interactive: {
    type: 'divisibility-grid',
    title: {
      bg: 'Проверка на делимост и деление с остатък',
      en: 'Checking divisibility and division with remainder',
    },
    intro: {
      bg: String.raw`Въведи две цели числа $a$ и $b$ или избери готов пример, за да провериш дали $b$ дели $a$ без остатък. За положителни числа до $60$ квадратчетата отдолу показват как $a$ се подрежда в равни групи по $b$ и дали остава остатък.`,
      en: String.raw`Enter two integers $a$ and $b$ or choose an example to check whether $b$ divides $a$ without remainder. For positive numbers up to $60$, the tiles show how $a$ splits into equal groups of size $b$ and any remainder.`,
    },
  },
};
