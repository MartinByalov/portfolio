// Lesson: Decimals and Periodicity (BG + EN, complete rigorous foundation in clear literary prose)
export default {
  meta: {
    id: 'decimals-and-percentages',
    order: 2,
    year: 1585,
    yearLabel: { bg: '1585 г.', en: '1585' },
    figure: { bg: 'Симон Стевин', en: 'Simon Stevin' },
    timelineNote: {
      bg: 'Фламандският математик Симон Стевин популяризира десетичните дроби и показва как всяка част от цялото се записва в основа 10.',
      en: 'Flemish mathematician Simon Stevin popularizes decimal fractions, uniting parts of a whole with base-10 place value.',
    },
    historyImage: {
      wikiTitle: 'Simon_Stevin',
      caption: {
        bg: 'Симон Стевин (1548 - 1620), автор на трактата „Десетата“, 1585 г.',
        en: 'Simon Stevin (1548 - 1620), author of De Thiende ("The Tenth"), 1585',
      },
    },
    prerequisites: [
      'mathematics/arithmetic/natural/zero-and-place-value',
      'mathematics/arithmetic/rational/fractions',
    ],
    next: ['mathematics/arithmetic/real/irrational-numbers'],
  },
  bg: {
    title: 'Десетични дроби и периодичност',
    history: String.raw`[[mathematics/arithmetic/rational/fractions|Обикновените дроби]] са точни, но събирането и сравняването им изискват общ знаменател. През **$1585$ г.** фламандският инженер и математик Симон Стевин издава книгата „Десетата“, в която предлага да продължим [[mathematics/arithmetic/natural/zero-and-place-value|позиционния запис с основа $10$]] и надясно от единиците: **десети**, **стотни**, **хилядни**. Така **десетичните дроби** и **процентите** правят пресмятанията толкова прости, колкото при целите числа, и разкриват забележителната **периодичност** на рационалните числа.`,
    notation: [
      {
        symbol: String.raw`0.25`,
        meaning: String.raw`**Десетична дроб**: цифрите след точката показват десети ($\frac{1}{10}$), стотни ($\frac{1}{100}$), хилядни ($\frac{1}{1000}$) и така нататък.`,
      },
      {
        symbol: String.raw`0.\overline{3}`,
        meaning: String.raw`Чертичката над цифрата (или групата цифри) означава **период**, който се повтаря безкрайно: $0.\overline{3} = 0.3333\dots$`,
      },
      {
        symbol: String.raw`p\%`,
        meaning: String.raw`**Процент** означава стотна част от цялото: $p\% = \frac{p}{100}$, например $25\% = \frac{25}{100} = 0.25$.`,
      },
      {
        symbol: String.raw`r_k`,
        meaning: String.raw`**Остатъкът** при $k$-тата стъпка от [[mathematics/arithmetic/natural/division-with-remainder|делението с остатък]] на $a$ на $b$. Винаги е цяло число между $0$ и $b - 1$.`,
      },
      {
        symbol: String.raw`10^{-k}`,
        meaning: String.raw`Десетична позиция на $k$-то място след точката, равна на $\frac{1}{10^k}$ ([[mathematics/arithmetic/real/powers-and-roots|отрицателна степен]] на $10$).`,
      },
      {
        symbol: String.raw`2^m \cdot 5^n`,
        meaning: String.raw`Произведение, съставено само от [[mathematics/arithmetic/integers/primes-and-factorization|простите множители]] **$2$** и **$5$**, които са единствените прости делители на основата **$10$**.`,
      },
    ],
    axiomsAndDefinitions: String.raw`Десетичният запис продължава [[mathematics/arithmetic/natural/zero-and-place-value|десетичната бройна система]] надясно от единиците, като всяка следваща позиция е **$10$ пъти по-малка** от предходната. Основните правила са:`,
    axiomsList: [
      String.raw`**Крайна десетична дроб** е дроб, чийто знаменател е степен на $10$: например $0.375 = \frac{3}{10} + \frac{7}{100} + \frac{5}{1000} = \frac{375}{1000}$.`,
      String.raw`Превръщането на обикновена дроб $\frac{a}{b}$ ($b > 0$) в десетична става чрез последователно [[mathematics/arithmetic/natural/division-with-remainder|деление с остатък]], като на всяка стъпка умножаваме текущия остатък $r$ по **$10$** и делим на $b$.`,
      String.raw`Един **процент** (**$1\%$**) е точно една стотна ($\frac{1}{100} = 0.01$), затова всяко число се превръща в проценти чрез умножение по **$100\%$**.`,
      String.raw`При деление на положително цяло число $b$ възможните остатъци са **краен брой**: точно $b$ стойности $0, 1, 2, \dots, b - 1$.`,
    ],
    theorem: String.raw`Всяко **рационално число** $\frac{a}{b}$ (при цели $a$ и $b > 0$) има или **краен**, или **безкраен периодичен** десетичен запис.`,
    proof: [
      {
        step: String.raw`Отделяме цялата част чрез деление на $a$ на $b$ с остатък $r_0$, където $0 \le r_0 < b$.`,
        formula: String.raw`a = b \cdot q_0 + r_0, \qquad 0 \le r_0 < b`,
        reason: String.raw`Ако $r_0 = 0$, числото е цяло и десетичният му запис **завършва веднага**. В противен случай преминаваме към цифрите след точката.`,
      },
      {
        step: String.raw`На всяка стъпка $k$ умножаваме остатъка $r_{k-1}$ по **$10$** и го делим на $b$, за да получим следващата цифра $d_k$ и новия остатък $r_k$.`,
        formula: String.raw`10 \cdot r_{k-1} = b \cdot d_k + r_k, \qquad 0 \le d_k \le 9, \quad 0 \le r_k < b`,
        reason: String.raw`Тъй като $r_{k-1} < b$, имаме $10 \cdot r_{k-1} < 10 \cdot b$, затова частното $d_k$ винаги е единична десетична цифра от **$0$** до **$9$**.`,
      },
      {
        step: String.raw`Проследяваме редицата от остатъци $r_0, r_1, r_2, \dots$ и проверяваме двата възможни случая.`,
        formula: String.raw`r_k \in \{0, 1, 2, \dots, b - 1\}`,
        reason: String.raw`Ако някой остатък стане **$0$**, всички следващи цифри са нули и десетичната дроб е **крайна**. Ако никой остатък не стане $0$, остават само $b - 1$ възможни ненулеви остатъка.`,
      },
      {
        step: String.raw`По [[mathematics/combinatorics/counting-methods/counting-and-pigeonhole-principles|принципа на Дирихле]] сред първите $b$ остатъка два задължително съвпадат: $r_i = r_j$ при $i < j$.`,
        formula: String.raw`r_i = r_j \implies d_{i+1} = d_{j+1}, \quad r_{i+1} = r_{j+1}, \dots`,
        reason: String.raw`Щом **остатъкът се повтори**, същото деление $10 \cdot r_i$ на $b$ започва отначало и възпроизвежда същата поредица цифри безкрайно. Така десетичният запис е **периодичен** с период най-много **$b - 1$** цифри.`,
      },
    ],
    keyProperties: [
      {
        title: 'Кога десетичната дроб е крайна',
        formula: String.raw`\frac{a}{b} \text{ е крайна} \iff b = 2^m \cdot 5^n \text{ (в несъкратим вид)}`,
        text: String.raw`Несъкратима дроб завършва точно тогава, когато знаменателят $b$ има само прости делители **$2$** и **$5$**, защото $10 = 2 \cdot 5$.`,
      },
      {
        title: 'Обратен преход от период към обикновена дроб',
        formula: String.raw`x = 0.\overline{3} \implies 10x - x = 3 \implies x = \frac{3}{9} = \frac{1}{3}`,
        text: String.raw`И обратното е вярно: **всяка безкрайна периодична десетична дроб е рационално число**, защото умножението по степен на $10$ и изваждането премахват безкрайната опашка.`,
      },
      {
        title: 'Дължина на периода',
        formula: String.raw`\text{период на } \frac{a}{b} \le b - 1`,
        text: String.raw`При знаменател **$7$** има само **$6$** ненулеви остатъка ($1$ до $6$), затова $\frac{1}{7} = 0.\overline{142857}$ достига максималната възможна дължина на периода **$6$**.`,
      },
      {
        title: 'Проценти като десетични дроби',
        formula: String.raw`\frac{3}{4} = 0.75 = 75\%, \qquad \frac{1}{8} = 0.125 = 12.5\%`,
        text: String.raw`Преместването на десетичната точка с **две позиции надясно** превръща всяка десетична дроб директно в проценти.`,
      },
    ],
    examples: [
      String.raw`За $\frac{3}{8}$ знаменателят е $8 = 2^3$, който съдържа само простия делител **$2$**. Умножаваме числителя и знаменателя по $5^3 =$ **$125$** и получаваме $\frac{375}{1000} =$ **$0.375$**.`,
      String.raw`При $\frac{1}{7}$ остатъците са $1 \to 3 \to 2 \to 6 \to 4 \to 5 \to 1$. Връщането към остатък **$1$** затваря цикъла и дава **$\frac{1}{7} = 0.\overline{142857}$**.`,
    ],
    exercises: [
      {
        question: String.raw`Определи без да делиш коя от дробите $\frac{7}{20}$ и $\frac{5}{12}$ има краен десетичен запис, а след това намери точния запис и на двете.`,
        solution: String.raw`Знаменателят $20 = 2^2 \cdot 5$ има само множители $2$ и $5$, затова $\frac{7}{20} = \frac{35}{100} =$ **$0.35$** е **крайна**. Знаменателят $12 = 2^2 \cdot 3$ съдържа $3$, затова $\frac{5}{12} =$ **$0.41\overline{6}$** е **периодична**.`,
      },
      {
        question: String.raw`Представи периодичната дроб $x = 0.\overline{27}$ като несъкратима обикновена дроб.`,
        solution: String.raw`Умножаваме по **$100$**: $100x = 27.\overline{27}$. Изваждаме $x = 0.\overline{27}$ и получаваме $99x = 27$, откъдето $x = \frac{27}{99} =$ **$\frac{3}{11}$**.`,
      },
    ],
  },
  en: {
    title: 'Decimals and Periodicity',
    history: String.raw`[[mathematics/arithmetic/rational/fractions|Common fractions]] are exact, yet adding or comparing them requires finding common denominators. In **$1585$**, Flemish engineer and mathematician Simon Stevin published De Thiende ("The Tenth"), extending [[mathematics/arithmetic/natural/zero-and-place-value|base-10 place value]] to the right of the ones place into **tenths**, **hundredths**, and **thousandths**. **Decimals** and **percentages** made fractional arithmetic as effortless as whole-number arithmetic and revealed the **repeating structure** of rational numbers.`,
    notation: [
      {
        symbol: String.raw`0.25`,
        meaning: String.raw`A **decimal fraction** where digits after the point count tenths ($\frac{1}{10}$), hundredths ($\frac{1}{100}$), thousandths ($\frac{1}{1000}$), and so on.`,
      },
      {
        symbol: String.raw`0.\overline{3}`,
        meaning: String.raw`The bar over a digit or block of digits marks a **repeating period**: $0.\overline{3} = 0.3333\dots$`,
      },
      {
        symbol: String.raw`p\%`,
        meaning: String.raw`**Percent** means parts per hundred: $p\% = \frac{p}{100}$, so $25\% = \frac{25}{100} = 0.25$.`,
      },
      {
        symbol: String.raw`r_k`,
        meaning: String.raw`The **remainder** at step $k$ of [[mathematics/arithmetic/natural/division-with-remainder|dividing]] $a$ by $b$. It is always a whole number from $0$ to $b - 1$.`,
      },
      {
        symbol: String.raw`10^{-k}`,
        meaning: String.raw`The weight of the $k$-th decimal place to the right of the point, equal to $\frac{1}{10^k}$ ([[mathematics/arithmetic/real/powers-and-roots|negative power]] of $10$).`,
      },
      {
        symbol: String.raw`2^m \cdot 5^n`,
        meaning: String.raw`A product built solely from [[mathematics/arithmetic/integers/primes-and-factorization|prime factors]] **$2$** and **$5$**, the only prime divisors of base **$10$**.`,
      },
    ],
    axiomsAndDefinitions: String.raw`Decimal notation extends [[mathematics/arithmetic/natural/zero-and-place-value|base-10 place value]] to the right of the ones digit, where every step right divides the place weight by **$10$**. The foundational rules are:`,
    axiomsList: [
      String.raw`A **terminating decimal** represents a fraction whose denominator is a power of $10$: for instance $0.375 = \frac{3}{10} + \frac{7}{100} + \frac{5}{1000} = \frac{375}{1000}$.`,
      String.raw`Converting a fraction $\frac{a}{b}$ ($b > 0$) to a decimal works by repeated [[mathematics/arithmetic/natural/division-with-remainder|division with remainder]], multiplying each remainder $r$ by **$10$** and dividing by $b$.`,
      String.raw`One **percent** (**$1\%$**) equals one hundredth ($\frac{1}{100} = 0.01$), so multiplying any number by **$100\%$** expresses it as a percentage.`,
      String.raw`When dividing by a positive integer $b$, only a **finite number** of remainders are possible: $0, 1, 2, \dots, b - 1$.`,
    ],
    theorem: String.raw`Every **rational number** $\frac{a}{b}$ (with integers $a$ and $b > 0$) has either a **terminating decimal** or an **infinite repeating decimal** expansion.`,
    proof: [
      {
        step: String.raw`Separate the integer part by dividing $a$ by $b$ with remainder $r_0$, where $0 \le r_0 < b$.`,
        formula: String.raw`a = b \cdot q_0 + r_0, \qquad 0 \le r_0 < b`,
        reason: String.raw`If $r_0 = 0$, the number is an integer and its decimal **ends immediately**. Otherwise we compute the digits after the decimal point.`,
      },
      {
        step: String.raw`At each step $k$, multiply the previous remainder $r_{k-1}$ by **$10$** and divide by $b$ to obtain digit $d_k$ and new remainder $r_k$.`,
        formula: String.raw`10 \cdot r_{k-1} = b \cdot d_k + r_k, \qquad 0 \le d_k \le 9, \quad 0 \le r_k < b`,
        reason: String.raw`Because $r_{k-1} < b$, we have $10 \cdot r_{k-1} < 10 \cdot b$, so the quotient $d_k$ is guaranteed to be a single base-10 digit between **$0$** and **$9$**.`,
      },
      {
        step: String.raw`Track the sequence of remainders $r_0, r_1, r_2, \dots$ across the two possible outcomes.`,
        formula: String.raw`r_k \in \{0, 1, 2, \dots, b - 1\}`,
        reason: String.raw`If any remainder hits **$0$**, all following digits are zero and the decimal **terminates**. If zero never appears, every remainder must come from the $b - 1$ nonzero values $1, \dots, b - 1$.`,
      },
      {
        step: String.raw`By the [[mathematics/combinatorics/counting-methods/counting-and-pigeonhole-principles|pigeonhole principle]], among the first $b$ remainders two must match: $r_i = r_j$ for some $i < j$.`,
        formula: String.raw`r_i = r_j \implies d_{i+1} = d_{j+1}, \quad r_{i+1} = r_{j+1}, \dots`,
        reason: String.raw`Once a **remainder repeats**, the exact same division $10 \cdot r_i$ by $b$ runs again and locks the digits into an **endless cycle** of length at most **$b - 1$**.`,
      },
    ],
    keyProperties: [
      {
        title: 'Terminating decimal test',
        formula: String.raw`\frac{a}{b} \text{ terminates} \iff b = 2^m \cdot 5^n \text{ (in lowest terms)}`,
        text: String.raw`A reduced fraction terminates if and only if its denominator $b$ has no prime factors other than **$2$** and **$5$**, since $10 = 2 \cdot 5$.`,
      },
      {
        title: 'Converting repeating decimals back to fractions',
        formula: String.raw`x = 0.\overline{3} \implies 10x - x = 3 \implies x = \frac{3}{9} = \frac{1}{3}`,
        text: String.raw`The converse also holds: **every repeating decimal is rational** because shifting by a power of $10$ and subtracting cancels the infinite tail.`,
      },
      {
        title: 'Maximum period length',
        formula: String.raw`\text{period length of } \frac{a}{b} \le b - 1`,
        text: String.raw`For denominator **$7$**, there are only **$6$** nonzero remainders ($1$ through $6$), and $\frac{1}{7} = 0.\overline{142857}$ achieves the full cycle length of **$6$**.`,
      },
      {
        title: 'Percentages as decimals',
        formula: String.raw`\frac{3}{4} = 0.75 = 75\%, \qquad \frac{1}{8} = 0.125 = 12.5\%`,
        text: String.raw`Shifting the decimal point **two places right** converts any decimal directly into a percentage.`,
      },
    ],
    examples: [
      String.raw`For $\frac{3}{8}$, the denominator is $8 = 2^3$, containing only prime factor **$2$**. Multiplying top and bottom by $5^3 =$ **$125$** gives $\frac{375}{1000} =$ **$0.375$**.`,
      String.raw`For $\frac{1}{7}$, the remainders cycle as $1 \to 3 \to 2 \to 6 \to 4 \to 5 \to 1$. Returning to **$1$** closes the loop and gives **$\frac{1}{7} = 0.\overline{142857}$**.`,
    ],
    exercises: [
      {
        question: String.raw`Without dividing first, decide which of $\frac{7}{20}$ and $\frac{5}{12}$ terminates, then find both exact decimal expansions.`,
        solution: String.raw`Since $20 = 2^2 \cdot 5$ uses only $2$ and $5$, $\frac{7}{20} = \frac{35}{100} =$ **$0.35$** **terminates**. Since $12 = 2^2 \cdot 3$ includes $3$, $\frac{5}{12} =$ **$0.41\overline{6}$** **repeats**.`,
      },
      {
        question: String.raw`Convert the repeating decimal $x = 0.\overline{27}$ into a fraction in lowest terms.`,
        solution: String.raw`Multiply by **$100$** to get $100x = 27.\overline{27}$. Subtract $x = 0.\overline{27}$ to obtain $99x = 27$, so $x = \frac{27}{99} =$ **$\frac{3}{11}$**.`,
      },
    ],
  },
  interactive: {
    type: 'decimal-expander',
    title: {
      bg: 'Проследяване на остатъците и периода на дроб',
      en: 'Tracing remainders and repeating cycles of a fraction',
    },
    intro: {
      bg: String.raw`Задай числител $a$ и знаменател $b$, за да видиш точния десетичен запис на $\frac{a}{b}$, неговия процент и веригата от остатъци, която определя дали дробта завършва или влиза в цикъл.`,
      en: String.raw`Pick numerator $a$ and denominator $b$ to see the exact decimal expansion of $\frac{a}{b}$, its percentage, and the remainder chain that determines whether it terminates or loops.`,
    },
  },
};
