// Lesson: Recurrence Relations, Fibonacci Numbers, and Generating Functions (BG + EN, clear human explanations, bold key terms, complete step-by-step proofs)
export default {
  meta: {
    id: 'recurrence-relations-and-generating-functions',
    order: 4,
    year: 1202,
    yearLabel: { bg: '1202 г.', en: '1202' },
    figure: { bg: 'Леонардо Фибоначи', en: 'Leonardo Fibonacci' },
    timelineNote: {
      bg: 'В „Книга за смятането“ Фибоначи въвежда прочутата рекурентна редица 1, 1, 2, 3, 5, 8, ... и поставя началото на теорията на рекурентните зависимости.',
      en: 'In Liber Abaci, Fibonacci introduces the sequence 1, 1, 2, 3, 5, 8, ... and launches the systematic study of recurrence relations.',
    },
    historyImage: {
      wikiTitle: 'Fibonacci',
      caption: {
        bg: 'Леонардо от Пиза, известен като Фибоначи (ок. 1170 - 1250), автор на „Liber Abaci“ (1202)',
        en: 'Leonardo of Pisa, known as Fibonacci (c. 1170 - 1250), author of Liber Abaci (1202)',
      },
    },
    prerequisites: [
      'mathematics/algebra/elementary/sequences-and-progressions',
      'mathematics/algebra/elementary/quadratic-equations',
      'mathematics/combinatorics/counting-methods/inclusion-exclusion-and-derangements',
    ],
    next: ['mathematics/combinatorics/probability/classical-probability'],
  },
  bg: {
    title: 'Рекурентни редици, числа на Фибоначи и пораждащи функции',
    history: String.raw`Понякога е много по-лесно да опишем как се получава следващото число от предишните, вместо веднага да налучкваме готова формула за $n$-тата стъпка. През **1202 г.** италианският математик Фибоначи описва редицата **$1, 1, 2, 3, 5, 8, 13, \dots$**, в която всяко число е сбор на двете преди него. Такъв тип правило се нарича **рекурентна връзка**. По-късно математиците намират точни начини да превръщат рекурентни правила в директни формули, като прочутата **формула на Бине** за числата на Фибоначи.`,
    notation: [
      {
        symbol: String.raw`a_n`,
        meaning: String.raw`Членът на редицата на позиция **$n$** (например $a_0$ е началният член, $a_1$ е вторият и т.н.).`,
      },
      {
        symbol: String.raw`c_1,\, c_2`,
        meaning: String.raw`Постоянните числа (коефициенти), с които умножаваме предишните членове $a_{n-1}$ и $a_{n-2}$, за да намерим $a_n$.`,
      },
      {
        symbol: String.raw`F_n`,
        meaning: String.raw`$n$-тото **число на Фибоначи**: започва с $F_0 = 0$, $F_1 = 1$, а всяко следващо е $F_n = F_{n-1} + F_{n-2}$.`,
      },
      {
        symbol: String.raw`r_1,\, r_2`,
        meaning: String.raw`Решенията (корените) на квадратното **характеристично уравнение** $r^2 - c_1 r - c_2 = 0$, които задават как расте редицата.`,
      },
      {
        symbol: String.raw`\varphi,\, \psi`,
        meaning: String.raw`Двата корена за редицата на Фибоначи: **златното сечение $\varphi = \frac{1 + \sqrt{5}}{2} \approx 1.618$** и спътникът му $\psi = \frac{1 - \sqrt{5}}{2} \approx -0.618$.`,
      },
      {
        symbol: String.raw`G(x)`,
        meaning: String.raw`**Пораждаща функция** $G(x) = a_0 + a_1 x + a_2 x^2 + \dots$: подрежда цялата безкрайна редица като коефициенти на един степенен израз.`,
      },
    ],
    axiomsAndDefinitions: String.raw`Една рекурентна редица е напълно определена, щом знаем стартовите числа и правилото за преход към следващия член:`,
    axiomsList: [
      String.raw`**Правило и начални условия**: за връзка от втори ред **$a_n = c_1 a_{n-1} + c_2 a_{n-2}$** са нужни точно **две** начални стойности ($a_0$ и $a_1$), за да изчислим всяко следващо число.`,
      String.raw`**Търсене на степенна форма $r^n$**: ако пробваме решение от вида $a_n = r^n$ ($r \ne 0$) и разделим на $r^{n-2}$, веднага получаваме квадратното уравнение **$r^2 - c_1 r - c_2 = 0$**.`,
      String.raw`**Линейност**: ако две редици $r_1^n$ и $r_2^n$ изпълняват правилото, то и всяка тяхна комбинация **$A r_1^n + B r_2^n$** го изпълнява, като $A$ и $B$ се нагласят да съвпаднат с $a_0$ и $a_1$.`,
      String.raw`**Роля на пораждащата функция**: умножението на $G(x)$ по $x$ измества всеки член $a_n x^n$ към $a_n x^{n+1}$, което подравнява съседните членове един под друг за директно събиране и изваждане.`,
    ],
    theorem: String.raw`Ако уравнението $r^2 - c_1 r - c_2 = 0$ има два различни корена $r_1 \ne r_2$, всяко решение на $a_n = c_1 a_{n-1} + c_2 a_{n-2}$ има вида **$a_n = A r_1^n + B r_2^n$**. В частност за числата на Фибоначи важи **формулата на Бине**: **$F_n = \frac{\varphi^n - \psi^n}{\sqrt{5}}$**, където $\varphi = \frac{1 + \sqrt{5}}{2}$ и $\psi = \frac{1 - \sqrt{5}}{2}$.`,
    proof: [
      {
        step: String.raw`Записваме пораждащата функция на редицата на Фибоначи $G(x) = \sum_{n=0}^{\infty} F_n x^n$, след това записваме под нея $x G(x)$ и $x^2 G(x)$ и изваждаме.`,
        formula: String.raw`(1 - x - x^2) G(x) = F_0 + (F_1 - F_0)x + \sum_{n=2}^{\infty} (F_n - F_{n-1} - F_{n-2}) x^n`,
        reason: String.raw`Всяка степен $x^n$ за $n \ge 2$ събира пред себе си разликата $F_n - F_{n-1} - F_{n-2}$, защото $x G(x)$ измества индексите с $1$, а $x^2 G(x)$ ги измества с $2$.`,
      },
      {
        step: String.raw`Заместваме началните числа **$F_0 = 0$**, **$F_1 = 1$** и използваме, че **$F_n - F_{n-1} - F_{n-2} = 0$** за всяко $n \ge 2$.`,
        formula: String.raw`G(x) = \frac{x}{1 - x - x^2} = \frac{x}{(1 - \varphi x)(1 - \psi x)}`,
        reason: String.raw`Цялата безкрайна сума изчезва. Понеже $\varphi + \psi = 1$ и $\varphi \psi = -1$, проверяваме директно: $(1 - \varphi x)(1 - \psi x) = 1 - (\varphi + \psi)x + \varphi\psi x^2 = 1 - x - x^2$.`,
      },
      {
        step: String.raw`Разделяме тази дроб на разлика от две по-прости дроби, за да можем да ги разпишем като геометрични редове.`,
        formula: String.raw`G(x) = \frac{1}{\sqrt{5}} \left( \frac{1}{1 - \varphi x} - \frac{1}{1 - \psi x} \right)`,
        reason: String.raw`Проверяваме с общ знаменател: $\frac{(1 - \psi x) - (1 - \varphi x)}{(1 - \varphi x)(1 - \psi x)} = \frac{(\varphi - \psi)x}{1 - x - x^2}$. Тъй като $\varphi - \psi = \sqrt{5}$, деленето на $\sqrt{5}$ оставя точно $\frac{x}{1 - x - x^2}$.`,
      },
      {
        step: String.raw`Всяка дроб от вида $\frac{1}{1 - qx}$ е сумата на безкрайната геометрична прогресия $1 + qx + q^2 x^2 + \dots = \sum_{n=0}^{\infty} q^n x^n$. Заместваме и сравняваме коефициента пред **$x^n$**.`,
        formula: String.raw`G(x) = \sum_{n=0}^{\infty} \frac{\varphi^n - \psi^n}{\sqrt{5}} x^n \implies F_n = \frac{\varphi^n - \psi^n}{\sqrt{5}}`,
        reason: String.raw`Отляво коефициентът пред $x^n$ по дефиниция е $F_n$, а отдясно е **$\frac{\varphi^n - \psi^n}{\sqrt{5}}$**. Въпреки че формулата съдържа $\sqrt{5}$, всички корени се унищожават и резултатът винаги е точно цяло число.`,
      },
    ],
    keyProperties: [
      {
        title: 'Отношението клони към златното сечение',
        formula: String.raw`\lim_{n \to \infty} \frac{F_{n+1}}{F_n} = \varphi = \frac{1 + \sqrt{5}}{2} \approx 1.61803`,
        text: String.raw`Понеже $|\psi| \approx 0.618 < 1$, при големи $n$ степента $\psi^n$ става нищожно малка и **$\frac{F_{n+1}}{F_n}$** се стабилизира плътно около **$1.618$**.`,
      },
      {
        title: 'Покриване на пътека 2 × n с плочки домино',
        formula: String.raw`T_n = T_{n-1} + T_{n-2} \implies T_n = F_{n+1}`,
        text: String.raw`Последната колонка се покрива или с **$1$** вертикално домино (остава $2 \times (n-1)$), или с **$2$** хоризонтални домина (остава $2 \times (n-2)$), точно правилото на Фибоначи.`,
      },
      {
        title: 'Случай на повтарящ се корен r₁ = r₂ = r',
        formula: String.raw`a_n = (A + B n) r^n`,
        text: String.raw`Когато квадратното уравнение има само един двоен корен **$r$**, второто решение получава множител **$n$**, за да могат да се нагласят двете начални стойности.`,
      },
      {
        title: 'Числа на Каталан',
        formula: String.raw`C_n = \frac{1}{n + 1}\binom{2n}{n}, \quad C_0 = 1, 1, 2, 5, 14, 42, \dots`,
        text: String.raw`Рекурентната зависимост $C_{n+1} = \sum_{k=0}^{n} C_k C_{n-k}$ брои правилните подредби на $n$ двойки скоби и начините да разделим многоъгълник на триъгълници.`,
      },
    ],
    examples: [
      String.raw`Решаваме **$a_n = 5 a_{n-1} - 6 a_{n-2}$** с **$a_0 = 2$**, **$a_1 = 5$**. Уравнението $r^2 - 5r + 6 = 0$ има корени **$r_1 = 2$** и **$r_2 = 3$**, тоест $a_n = A\cdot 2^n + B\cdot 3^n$. От $A + B = 2$ и $2A + 3B = 5$ намираме $A = 1$, $B = 1$, тоест **$a_n = 2^n + 3^n$**.`,
      String.raw`По колко начина можем да изкачим стълба от **$6$** стъпала, ако правим крачка от **$1$** или **$2$** стъпала? Последното стъпало идва от $5$-ото (остават $s_5$ начина) или от $4$-ото ($s_4$ начина). От **$s_1 = 1$**, **$s_2 = 2$** намираме $s_3 = 3, s_4 = 5, s_5 = 8$, тоест **$s_6 = 13$** начина.`,
    ],
    exercises: [
      {
        question: String.raw`Намери пряка формула за редицата $a_n = 3 a_{n-1} - 2 a_{n-2}$, ако $a_0 = 1$ и $a_1 = 3$.`,
        solution: String.raw`Характеристичното уравнение $r^2 - 3r + 2 = 0$ има корени **$r_1 = 1$** и **$r_2 = 2$**, затова $a_n = A\cdot 1^n + B \cdot 2^n = A + B \cdot 2^n$. От $A + B = 1$ и $A + 2B = 3$ получаваме **$B = 2$** и **$A = -1$**, тоест **$a_n = 2^{n+1} - 1$**.`,
      },
      {
        question: String.raw`Използвай приблизителната формула $F_n \approx \frac{\varphi^n}{\sqrt{5}}$, за да пресметнеш $F_6$.`,
        solution: String.raw`При $\varphi \approx 1.61803$ имаме $\varphi^6 \approx 17.9443$, а $\sqrt{5} \approx 2.2361$. Делението дава $\frac{17.9443}{2.2361} \approx 8.025$, чието най-близко цяло число е точно **$F_6 = 8$**.`,
      },
    ],
  },
  en: {
    title: 'Recurrence Relations, Fibonacci Numbers, and Generating Functions',
    history: String.raw`Sometimes it is far easier to describe how each number is built from the previous ones than to guess a standalone formula right away. In **1202**, Italian mathematician Fibonacci introduced the sequence **$1, 1, 2, 3, 5, 8, 13, \dots$**, where every term is the sum of the two before it, a rule called a **recurrence relation**. Later, algebraic tools like characteristic equations and **generating functions** turned recurrences into closed-form expressions such as **Binet’s formula**.`,
    notation: [
      {
        symbol: String.raw`a_n`,
        meaning: String.raw`The term of the sequence at step **$n$** (with $a_0$ as the start, $a_1$ next, and so on).`,
      },
      {
        symbol: String.raw`c_1,\, c_2`,
        meaning: String.raw`Constant multipliers applied to the previous two terms $a_{n-1}$ and $a_{n-2}$ to produce $a_n$.`,
      },
      {
        symbol: String.raw`F_n`,
        meaning: String.raw`The $n$-th **Fibonacci number**: $F_0 = 0$, $F_1 = 1$, and $F_n = F_{n-1} + F_{n-2}$ thereafter.`,
      },
      {
        symbol: String.raw`r_1,\, r_2`,
        meaning: String.raw`Roots of the quadratic **characteristic equation** $r^2 - c_1 r - c_2 = 0$, which determine how fast the sequence grows.`,
      },
      {
        symbol: String.raw`\varphi,\, \psi`,
        meaning: String.raw`The Fibonacci roots: the **golden ratio $\varphi = \frac{1 + \sqrt{5}}{2} \approx 1.618$** and its companion $\psi = \frac{1 - \sqrt{5}}{2} \approx -0.618$.`,
      },
      {
        symbol: String.raw`G(x)`,
        meaning: String.raw`**Generating function** $G(x) = a_0 + a_1 x + a_2 x^2 + \dots$: packs an entire infinite sequence as coefficients of powers of $x$.`,
      },
    ],
    axiomsAndDefinitions: String.raw`A recurrence sequence is pinned down completely once its starting values and step rule are given:`,
    axiomsList: [
      String.raw`**Rule and initial seeds**: a second-order recurrence **$a_n = c_1 a_{n-1} + c_2 a_{n-2}$** needs **two** initial terms ($a_0, a_1$) to fix all future values.`,
      String.raw`**Trying exponential solutions $r^n$**: plugging $a_n = r^n$ ($r \ne 0$) into the recurrence and dividing by $r^{n-2}$ produces the quadratic **$r^2 - c_1 r - c_2 = 0$**.`,
      String.raw`**Linearity**: if $r_1^n$ and $r_2^n$ both satisfy the recurrence, then every combination **$A r_1^n + B r_2^n$** satisfies it too, and $A, B$ are chosen to match $a_0, a_1$.`,
      String.raw`**Shifting with $G(x)$**: multiplying $G(x)$ by $x$ turns $a_n x^n$ into $a_n x^{n+1}$, aligning neighboring terms vertically so the recurrence cancels almost all of them.`,
    ],
    theorem: String.raw`If $r^2 - c_1 r - c_2 = 0$ has two distinct roots $r_1 \ne r_2$, every solution of $a_n = c_1 a_{n-1} + c_2 a_{n-2}$ has the form **$a_n = A r_1^n + B r_2^n$**. In particular, Fibonacci numbers satisfy **Binet’s formula**: **$F_n = \frac{\varphi^n - \psi^n}{\sqrt{5}}$**, where $\varphi = \frac{1 + \sqrt{5}}{2}$ and $\psi = \frac{1 - \sqrt{5}}{2}$.`,
    proof: [
      {
        step: String.raw`Write the Fibonacci generating function $G(x) = \sum_{n=0}^{\infty} F_n x^n$, line up $x G(x)$ and $x^2 G(x)$ beneath it, and subtract.`,
        formula: String.raw`(1 - x - x^2) G(x) = F_0 + (F_1 - F_0)x + \sum_{n=2}^{\infty} (F_n - F_{n-1} - F_{n-2}) x^n`,
        reason: String.raw`For every $n \ge 2$, the coefficient of $x^n$ collects $F_n - F_{n-1} - F_{n-2}$ because $x G(x)$ shifts indices by $1$ and $x^2 G(x)$ shifts by $2$.`,
      },
      {
        step: String.raw`Plug in **$F_0 = 0$**, **$F_1 = 1$**, and the Fibonacci rule **$F_n - F_{n-1} - F_{n-2} = 0$**.`,
        formula: String.raw`G(x) = \frac{x}{1 - x - x^2} = \frac{x}{(1 - \varphi x)(1 - \psi x)}`,
        reason: String.raw`The entire infinite tail drops to zero. Since $\varphi + \psi = 1$ and $\varphi \psi = -1$, $(1 - \varphi x)(1 - \psi x) = 1 - x - x^2$.`,
      },
      {
        step: String.raw`Split that rational expression into two simpler fractions so each becomes a geometric series.`,
        formula: String.raw`G(x) = \frac{1}{\sqrt{5}} \left( \frac{1}{1 - \varphi x} - \frac{1}{1 - \psi x} \right)`,
        reason: String.raw`Over a common denominator, $(1 - \psi x) - (1 - \varphi x) = (\varphi - \psi)x = \sqrt{5}\,x$, and dividing by $\sqrt{5}$ restores $\frac{x}{1 - x - x^2}$.`,
      },
      {
        step: String.raw`Expand each fraction using $\frac{1}{1 - qx} = 1 + qx + q^2 x^2 + \dots = \sum_{n=0}^{\infty} q^n x^n$ and match the coefficient of **$x^n$**.`,
        formula: String.raw`G(x) = \sum_{n=0}^{\infty} \frac{\varphi^n - \psi^n}{\sqrt{5}} x^n \implies F_n = \frac{\varphi^n - \psi^n}{\sqrt{5}}`,
        reason: String.raw`Matching coefficients of $x^n$ on both sides yields **$\frac{\varphi^n - \psi^n}{\sqrt{5}}$**. Even though $\sqrt{5}$ appears, every square root cancels completely for every whole number $n$.`,
      },
    ],
    keyProperties: [
      {
        title: 'Ratios converge to the golden ratio',
        formula: String.raw`\lim_{n \to \infty} \frac{F_{n+1}}{F_n} = \varphi = \frac{1 + \sqrt{5}}{2} \approx 1.61803`,
        text: String.raw`Because $|\psi| \approx 0.618 < 1$, $\psi^n$ shrinks toward zero, pulling **$\frac{F_{n+1}}{F_n}$** smoothly onto **$1.618$**.`,
      },
      {
        title: 'Domino tilings of a 2 × n walkway',
        formula: String.raw`T_n = T_{n-1} + T_{n-2} \implies T_n = F_{n+1}`,
        text: String.raw`The last column uses either **$1$** vertical domino (leaving $2 \times (n-1)$) or **$2$** horizontal dominoes (leaving $2 \times (n-2)$), reproducing the Fibonacci rule.`,
      },
      {
        title: 'Repeated-root case r₁ = r₂ = r',
        formula: String.raw`a_n = (A + B n) r^n`,
        text: String.raw`When the characteristic equation has a single repeated root **$r$**, the second solution picks up a factor of **$n$** so both initial conditions can be met.`,
      },
      {
        title: 'Catalan numbers',
        formula: String.raw`C_n = \frac{1}{n + 1}\binom{2n}{n}, \quad C_0 = 1, 1, 2, 5, 14, 42, \dots`,
        text: String.raw`The recurrence $C_{n+1} = \sum_{k=0}^{n} C_k C_{n-k}$ counts balanced parentheses strings and polygon triangulations.`,
      },
    ],
    examples: [
      String.raw`Solve **$a_n = 5 a_{n-1} - 6 a_{n-2}$** with **$a_0 = 2$**, **$a_1 = 5$**. From $r^2 - 5r + 6 = 0$, the roots are **$r_1 = 2$** and **$r_2 = 3$**, so $a_n = A\cdot 2^n + B\cdot 3^n$. Solving $A + B = 2$ and $2A + 3B = 5$ gives $A = 1, B = 1$, hence **$a_n = 2^n + 3^n$**.`,
      String.raw`In how many ways can you climb **$6$** stairs taking **$1$** or **$2$** steps at a time? Reaching step $n$ comes from step $n - 1$ or $n - 2$. Starting with **$s_1 = 1$**, **$s_2 = 2$**, we get $3, 5, 8$, and finally **$s_6 = 13$** ways.`,
    ],
    exercises: [
      {
        question: String.raw`Find a direct formula for $a_n = 3 a_{n-1} - 2 a_{n-2}$ when $a_0 = 1$ and $a_1 = 3$.`,
        solution: String.raw`The characteristic equation $r^2 - 3r + 2 = 0$ has roots **$r_1 = 1$** and **$r_2 = 2$**, so $a_n = A + B \cdot 2^n$. From $A + B = 1$ and $A + 2B = 3$ we find **$B = 2$** and **$A = -1$**, giving **$a_n = 2^{n+1} - 1$**.`,
      },
      {
        question: String.raw`Use Binet’s estimate $F_n \approx \frac{\varphi^n}{\sqrt{5}}$ to check $F_6$.`,
        solution: String.raw`With $\varphi^6 \approx 17.9443$ and $\sqrt{5} \approx 2.2361$, dividing gives $\frac{17.9443}{2.2361} \approx 8.025$, whose nearest integer is **$F_6 = 8$**.`,
      },
    ],
  },
  interactive: {
    type: 'recurrence-lab',
    title: {
      bg: 'Обобщена рекуренция на Фибоначи и сходимост към φ',
      en: 'Generalized Fibonacci recurrence and convergence to φ',
    },
    intro: {
      bg: String.raw`Избери началните числа $a_0$ и $a_1$ и броя стъпки $N$ за рекуренцията $a_n = a_{n-1} + a_{n-2}$, за да видиш как отношението $\frac{a_n}{a_{n-1}}$ неизменно се свива около златното сечение $\varphi \approx 1.6180$.`,
      en: String.raw`Choose initial seeds $a_0, a_1$ and step count $N$ for $a_n = a_{n-1} + a_{n-2}$ to watch consecutive ratios $\frac{a_n}{a_{n-1}}$ lock onto the golden ratio $\varphi \approx 1.6180$.`,
    },
  },
};
