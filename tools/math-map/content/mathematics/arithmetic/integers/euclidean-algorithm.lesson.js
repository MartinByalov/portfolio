// Lesson: Greatest Common Divisor and the Euclidean Algorithm (BG + EN, complete rigorous foundation in clear literary prose)
export default {
  meta: {
    id: 'euclidean-algorithm',
    order: 3,
    year: -295,
    yearLabel: { bg: 'ок. 295 пр.н.е.', en: 'c. 295 BCE' },
    figure: { bg: 'Евклид', en: 'Euclid' },
    timelineNote: {
      bg: 'В Книга VII на „Начала“ Евклид описва бързия алгоритъм за намиране на най-голям общ делител чрез последователни остатъци.',
      en: 'In Book VII of the Elements, Euclid presents the fast remainder-stepping algorithm for finding the greatest common divisor.',
    },
    historyImage: {
      wikiTitle: 'Euclidean_algorithm',
      caption: {
        bg: 'Алгоритъмът на Евклид за измерване на две отсечки с най-голяма обща мярка, ок. 295 пр.н.е.',
        en: 'Euclid’s algorithm for measuring two segments by their greatest common measure, c. 295 BCE',
      },
    },
    prerequisites: [
      'mathematics/arithmetic/integers/divisibility',
      'mathematics/arithmetic/integers/primes-and-factorization',
    ],
    next: ['mathematics/arithmetic/rational/fractions'],
  },
  bg: {
    title: 'Най-голям общ делител и алгоритъм на Евклид',
    history: String.raw`Когато [[mathematics/arithmetic/rational/fractions|съкращаваме дроб]] с големи числа като **$\frac{252}{105}$**, [[mathematics/arithmetic/integers/primes-and-factorization|разлагането на прости множители]] може да отнеме много време. В Книга VII на „Начала“ (около **295 г. пр.н.е.**) Евклид описва забележителен метод, който намира **най-големия общ делител** без нито едно разлагане на множители. Като заменяме по-голямото число с остатъка от [[mathematics/arithmetic/natural/division-with-remainder|делението му с остатък]] на по-малкото, стигаме до отговора само за няколко стъпки. Това е един от най-старите и най-важни алгоритми в историята на математиката.`,
    notation: [
      {
        symbol: String.raw`\gcd(a, b)`,
        meaning: String.raw`**Най-голям общ делител (НОД)** на целите числа $a$ и $b$: най-голямото положително цяло число, което дели едновременно и $a$, и $b$.`,
      },
      {
        symbol: String.raw`\operatorname{lcm}(a, b)`,
        meaning: String.raw`**Най-малко общо кратно (НОК)** на положителните числа $a$ и $b$: най-малкото положително число, което се дели едновременно на $a$ и на $b$.`,
      },
      {
        symbol: String.raw`a = b \cdot q + r`,
        meaning: String.raw`[[mathematics/arithmetic/natural/division-with-remainder|Деление с остатък]]: $a$ е делимото, $b$ е делителят, $q$ е частното, а $r$ е остатъкът ($0 \le r < b$).`,
      },
      {
        symbol: String.raw`d \mid a`,
        meaning: String.raw`Чете се „$d$ **дели** $a$“ и означава, че $a$ се дели на $d$ без остатък (виж [[mathematics/arithmetic/integers/divisibility|делимостта]]).`,
      },
      {
        symbol: String.raw`\gcd(a, b) = 1`,
        meaning: String.raw`Числата $a$ и $b$ са **взаимно прости**, тоест нямат друг положителен общ делител освен **$1$**.`,
      },
      {
        symbol: String.raw`r_k \to 0`,
        meaning: String.raw`Поредицата от остатъци намалява строго на всяка стъпка, докато достигне **$0$**.`,
      },
    ],
    axiomsAndDefinitions: String.raw`За всяка двойка положителни цели числа търсим както най-голямата обща мярка, която се нанася точно и в двете, така и най-малкото число, в което се нанасят те:`,
    axiomsList: [
      String.raw`**Общ делител** на $a$ и $b$ е всяко цяло число $d$, за което $d \mid a$ и $d \mid b$. Най-големият сред тях се нарича **най-голям общ делител** и се бележи с $\gcd(a, b)$.`,
      String.raw`За всяко положително цяло число $a$ е вярно **$\gcd(a, 0) = a$**, защото всяко число дели $0$, а най-големият делител на $a$ е самото $a$.`,
      String.raw`Две числа $a$ и $b$ се наричат **взаимно прости**, когато **$\gcd(a, b) = 1$**.`,
      String.raw`**Най-малкото общо кратно** $\operatorname{lcm}(a, b)$ е най-малкото положително цяло число, което се дели както на $a$, така и на $b$.`,
    ],
    theorem: String.raw`Ако при [[mathematics/arithmetic/natural/division-with-remainder|деление с остатък]] на положителните числа $a$ и $b$ е изпълнено $a = b \cdot q + r$, тогава **$\gcd(a, b) = \gcd(b, r)$**.`,
    proof: [
      {
        step: String.raw`Нека $d$ е произволен общ делител на $a$ и $b$, тоест $d \mid a$ и $d \mid b$.`,
        formula: String.raw`r = a - b \cdot q \implies d \mid r`,
        reason: String.raw`От основните свойства на [[mathematics/arithmetic/integers/divisibility|делимостта]], щом $d$ дели $a$ и $b$, то $d$ дели и кратното $b \cdot q$, както и разликата $a - b \cdot q = r$. Следователно всеки общ делител на $a$ и $b$ е общ делител и на $b$ и $r$.`,
      },
      {
        step: String.raw`Обратно, нека $c$ е произволен общ делител на $b$ и $r$, тоест $c \mid b$ и $c \mid r$.`,
        formula: String.raw`a = b \cdot q + r \implies c \mid a`,
        reason: String.raw`Щом $c$ дели $b$ и $r$, то $c$ дели и сбора $b \cdot q + r = a$. Следователно всеки общ делител на $b$ и $r$ е общ делител и на $a$ и $b$.`,
      },
      {
        step: String.raw`Двойките $(a, b)$ и $(b, r)$ имат **напълно едно и също множество от общи делители**.`,
        formula: String.raw`\{d : d \mid a \text{ и } d \mid b\} = \{d : d \mid b \text{ и } d \mid r\}`,
        reason: String.raw`Когато две множества от числа са напълно еднакви, техните най-големи елементи също съвпадат: $\gcd(a, b) = \gcd(b, r)$.`,
      },
      {
        step: String.raw`Прилагаме равенството многократно: тъй като остатъците намаляват строго ($b > r_1 > r_2 > \dots \ge 0$), алгоритъмът задължително спира след **краен брой стъпки**.`,
        formula: String.raw`\gcd(a, b) = \gcd(b, r_1) = \dots = \gcd(r_k, 0) = r_k`,
        reason: String.raw`**Последният ненулев остатък** $r_k$ преди появата на $0$ е точно търсеният най-голям общ делител $\gcd(a, b)$.`,
      },
    ],
    keyProperties: [
      {
        title: 'Връзка между НОД и НОК',
        formula: String.raw`\gcd(a, b) \cdot \operatorname{lcm}(a, b) = a \cdot b`,
        text: String.raw`Произведението на най-големия общ делител и най-малкото общо кратно винаги е равно на произведението на самите две числа. Това позволява да намерим $\operatorname{lcm}(a, b) = \frac{a \cdot b}{\gcd(a, b)}$ веднага след алгоритъма на Евклид.`,
      },
      {
        title: 'Геометрично паважиране с квадрати',
        formula: String.raw`a \times b \to b \times r_1 \to r_1 \times r_2 \to \dots`,
        text: String.raw`Алгоритъмът на Евклид има нагледен геометричен смисъл: в правоъгълник $a \times b$ нанасяме възможно най-много **квадрати** със страна $b$, а после повтаряме същото в останалия правоъгълник $b \times r$. Страната на последния квадрат, който запълва остатъка без пролука, е $\gcd(a, b)$.`,
      },
      {
        title: 'Линейно представяне (тъждество на Безу)',
        formula: String.raw`\gcd(a, b) = a \cdot u + b \cdot v \qquad (u, v \in \mathbb{Z})`,
        text: String.raw`Като изразим остатъците от алгоритъма на Евклид в обратен ред, винаги можем да запишем $\gcd(a, b)$ като сбор от кратни на $a$ и $b$.`,
      },
      {
        title: 'Съкращаване на дроб с една стъпка',
        formula: String.raw`\gcd\left(\frac{a}{d}, \frac{b}{d}\right) = 1 \qquad (d = \gcd(a, b))`,
        text: String.raw`Когато разделим числителя и знаменателя на дробта $\frac{a}{b}$ на $d = \gcd(a, b)$, получените числа са **взаимно прости** и [[mathematics/arithmetic/rational/fractions|дробта]] е в несъкратим вид.`,
      },
    ],
    examples: [
      String.raw`Намираме **$\gcd(252, 105)$**: $252 = 105 \cdot 2 + 42$, после $105 = 42 \cdot 2 + 21$ и накрая $42 = 21 \cdot 2 + 0$. Последният ненулев остатък е **$21$**, затова **$\gcd(252, 105) = 21$**.`,
      String.raw`За числата **$12$** и **$18$** имаме $\gcd(12, 18) =$ **$6$**. Тогава най-малкото им общо кратно е $\operatorname{lcm}(12, 18) = \frac{12 \cdot 18}{6} =$ **$36$**.`,
    ],
    exercises: [
      {
        question: String.raw`Използвай алгоритъма на Евклид, за да намериш **$\gcd(1071, 462)$**.`,
        solution: String.raw`Делим последователно: $1071 = 462 \cdot 2 + 147$, след това $462 = 147 \cdot 3 + 21$ и $147 = 21 \cdot 7 + 0$. Последният ненулев остатък е **$21$**, следователно **$\gcd(1071, 462) = 21$**.`,
      },
      {
        question: String.raw`Намери най-големия общ делител и най-малкото общо кратно на числата **$48$** и **$18$**.`,
        solution: String.raw`По алгоритъма на Евклид: $48 = 18 \cdot 2 + 12$, после $18 = 12 \cdot 1 + 6$ и $12 = 6 \cdot 2 + 0$, откъдето **$\gcd(48, 18) = 6$**. Тогава $\operatorname{lcm}(48, 18) = \frac{48 \cdot 18}{6} =$ **$144$**.`,
      },
    ],
  },
  en: {
    title: 'Greatest Common Divisor and the Euclidean Algorithm',
    history: String.raw`When [[mathematics/arithmetic/rational/fractions|reducing a fraction]] with large numbers like **$\frac{252}{105}$**, [[mathematics/arithmetic/integers/primes-and-factorization|factoring both numbers into primes]] can be slow. In Book VII of the Elements (around **295 BCE**), Euclid described a remarkable method that finds the **greatest common divisor** without factoring at all. By repeatedly replacing the larger number with its remainder upon [[mathematics/arithmetic/natural/division-with-remainder|division with remainder]] by the smaller, we reach the exact answer in just a few steps. It stands as one of the oldest and most important algorithms in mathematics.`,
    notation: [
      {
        symbol: String.raw`\gcd(a, b)`,
        meaning: String.raw`**Greatest common divisor** of integers $a$ and $b$: the largest positive integer that divides both $a$ and $b$.`,
      },
      {
        symbol: String.raw`\operatorname{lcm}(a, b)`,
        meaning: String.raw`**Least common multiple** of positive integers $a$ and $b$: the smallest positive integer divisible by both $a$ and $b$.`,
      },
      {
        symbol: String.raw`a = b \cdot q + r`,
        meaning: String.raw`[[mathematics/arithmetic/natural/division-with-remainder|Division with remainder]]: $a$ is the dividend, $b$ is the divisor, $q$ is the quotient, and $r$ is the remainder ($0 \le r < b$).`,
      },
      {
        symbol: String.raw`d \mid a`,
        meaning: String.raw`Read as "$d$ **divides** $a$", meaning $a$ is a multiple of $d$ with zero remainder (see [[mathematics/arithmetic/integers/divisibility|Divisibility]]).`,
      },
      {
        symbol: String.raw`\gcd(a, b) = 1`,
        meaning: String.raw`The integers $a$ and $b$ are **coprime** (relatively prime), sharing no positive common factor other than **$1$**.`,
      },
      {
        symbol: String.raw`r_k \to 0`,
        meaning: String.raw`The sequence of remainders strictly decreases at every step until it hits **$0$**.`,
      },
    ],
    axiomsAndDefinitions: String.raw`For any pair of positive integers, we look for both the largest common unit that measures both numbers evenly and the smallest common multiple they both measure:`,
    axiomsList: [
      String.raw`A **common divisor** of $a$ and $b$ is any integer $d$ satisfying $d \mid a$ and $d \mid b$. The largest among them is the **greatest common divisor**, denoted $\gcd(a, b)$.`,
      String.raw`For every positive integer $a$, we have **$\gcd(a, 0) = a$**, because every integer divides $0$ while the largest divisor of $a$ is $a$ itself.`,
      String.raw`Two integers $a$ and $b$ are called **coprime** when **$\gcd(a, b) = 1$**.`,
      String.raw`The **least common multiple** $\operatorname{lcm}(a, b)$ is the smallest positive integer divisible by both $a$ and $b$.`,
    ],
    theorem: String.raw`If [[mathematics/arithmetic/natural/division-with-remainder|dividing]] positive integers $a$ by $b$ leaves quotient $q$ and remainder $r$ with $a = b \cdot q + r$, then **$\gcd(a, b) = \gcd(b, r)$**.`,
    proof: [
      {
        step: String.raw`Let $d$ be any common divisor of $a$ and $b$, so $d \mid a$ and $d \mid b$.`,
        formula: String.raw`r = a - b \cdot q \implies d \mid r`,
        reason: String.raw`By basic [[mathematics/arithmetic/integers/divisibility|divisibility properties]], since $d$ divides $a$ and $b$, it also divides $b \cdot q$ and the difference $a - b \cdot q = r$. Thus every common divisor of $a$ and $b$ is also a common divisor of $b$ and $r$.`,
      },
      {
        step: String.raw`Conversely, let $c$ be any common divisor of $b$ and $r$, so $c \mid b$ and $c \mid r$.`,
        formula: String.raw`a = b \cdot q + r \implies c \mid a`,
        reason: String.raw`Because $c$ divides both $b$ and $r$, it divides the sum $b \cdot q + r = a$. Thus every common divisor of $b$ and $r$ is also a common divisor of $a$ and $b$.`,
      },
      {
        step: String.raw`The pairs $(a, b)$ and $(b, r)$ share the **exact same set of common divisors**.`,
        formula: String.raw`\{d : d \mid a \text{ and } d \mid b\} = \{d : d \mid b \text{ and } d \mid r\}`,
        reason: String.raw`Since the two sets of common divisors are identical, their largest elements must be equal: $\gcd(a, b) = \gcd(b, r)$.`,
      },
      {
        step: String.raw`Repeat the reduction: because the remainders strictly decrease ($b > r_1 > r_2 > \dots \ge 0$), the chain must terminate in **finitely many steps**.`,
        formula: String.raw`\gcd(a, b) = \gcd(b, r_1) = \dots = \gcd(r_k, 0) = r_k`,
        reason: String.raw`The **last nonzero remainder** $r_k$ right before $0$ appears is the exact greatest common divisor $\gcd(a, b)$.`,
      },
    ],
    keyProperties: [
      {
        title: 'Product identity for GCD and LCM',
        formula: String.raw`\gcd(a, b) \cdot \operatorname{lcm}(a, b) = a \cdot b`,
        text: String.raw`The product of the greatest common divisor and least common multiple always equals the product of the two numbers, giving $\operatorname{lcm}(a, b) = \frac{a \cdot b}{\gcd(a, b)}$ right away.`,
      },
      {
        title: 'Geometric square tiling',
        formula: String.raw`a \times b \to b \times r_1 \to r_1 \times r_2 \to \dots`,
        text: String.raw`Geometrically, Euclid’s algorithm tiles an $a \times b$ rectangle with as many **$b \times b$ squares** as fit, then repeats inside the leftover $b \times r$ strip. The side length of the final square that tiles cleanly is $\gcd(a, b)$.`,
      },
      {
        title: 'Linear combination (Bézout’s identity)',
        formula: String.raw`\gcd(a, b) = a \cdot u + b \cdot v \qquad (u, v \in \mathbb{Z})`,
        text: String.raw`Substituting the remainder equations backward expresses $\gcd(a, b)$ as an integer combination of $a$ and $b$.`,
      },
      {
        title: 'One-step fraction reduction',
        formula: String.raw`\gcd\left(\frac{a}{d}, \frac{b}{d}\right) = 1 \qquad (d = \gcd(a, b))`,
        text: String.raw`Dividing numerator and denominator of $\frac{a}{b}$ by $d = \gcd(a, b)$ leaves **coprime** numbers, putting the [[mathematics/arithmetic/rational/fractions|fraction]] in lowest terms immediately.`,
      },
    ],
    examples: [
      String.raw`To find **$\gcd(252, 105)$**: $252 = 105 \cdot 2 + 42$, then $105 = 42 \cdot 2 + 21$, and $42 = 21 \cdot 2 + 0$. The last nonzero remainder is **$21$**, so **$\gcd(252, 105) = 21$**.`,
      String.raw`For **$12$** and **$18$**, we have $\gcd(12, 18) =$ **$6$**. Their least common multiple is $\operatorname{lcm}(12, 18) = \frac{12 \cdot 18}{6} =$ **$36$**.`,
    ],
    exercises: [
      {
        question: String.raw`Use the Euclidean algorithm to compute **$\gcd(1071, 462)$**.`,
        solution: String.raw`Divide step by step: $1071 = 462 \cdot 2 + 147$, then $462 = 147 \cdot 3 + 21$, and $147 = 21 \cdot 7 + 0$. The last nonzero remainder is **$21$**, so **$\gcd(1071, 462) = 21$**.`,
      },
      {
        question: String.raw`Find both the greatest common divisor and the least common multiple of **$48$** and **$18$**.`,
        solution: String.raw`By Euclid’s algorithm: $48 = 18 \cdot 2 + 12$, then $18 = 12 \cdot 1 + 6$, and $12 = 6 \cdot 2 + 0$, giving **$\gcd(48, 18) = 6$**. Then $\operatorname{lcm}(48, 18) = \frac{48 \cdot 18}{6} =$ **$144$**.`,
      },
    ],
  },
  interactive: {
    type: 'euclid-gcd-lab',
    title: {
      bg: 'Стъпки на алгоритъма на Евклид за НОД и НОК',
      en: 'Euclidean algorithm steps for GCD and LCM',
    },
    intro: {
      bg: String.raw`Въведи две положителни числа $a$ и $b$, за да проследиш всички стъпки на деление с остатък до достигане на $\gcd(a, b)$ и да видиш най-малкото общо кратно $\operatorname{lcm}(a, b)$.`,
      en: String.raw`Enter two positive integers $a$ and $b$ to trace every remainder step down to $\gcd(a, b)$ and compute their least common multiple $\operatorname{lcm}(a, b)$.`,
    },
  },
};
