// Lesson: LCM, GCD & Divisibility Rules (2, 3, 4, 5, 9, 11) — BG + EN
export default {
  meta: {
    id: 'lcm-and-divisibility-rules',
    order: 2.5,
    year: 1664,
    yearLabel: { bg: '1664 г.', en: '1664' },
    figure: { bg: 'Блез Паскал', en: 'Blaise Pascal' },
    timelineNote: {
      bg: 'Публикуван е трактатът на Паскал за делимостта, в който са доказани общите признаци за делимост по остатъците на степените на 10.',
      en: 'Pascal’s treatise on divisibility is published, proving universal divisibility criteria from the remainders of powers of 10.',
    },
    historyImage: {
      wikiTitle: 'Blaise_Pascal',
      caption: {
        bg: 'Блез Паскал (1623 - 1662), доказал общия признак за делимост в произволна бройна система.',
        en: 'Blaise Pascal (1623 - 1662), who proved the general divisibility criterion in any number base.',
      },
    },
    prerequisites: [
      'mathematics/arithmetic/integers/divisibility',
      'mathematics/arithmetic/integers/primes-and-factorization',
    ],
    next: ['mathematics/arithmetic/integers/euclidean-algorithm'],
  },
  bg: {
    title: 'НОК, НОД и признаци за делимост (2, 3, 4, 5, 9, 11)',
    history: String.raw`Как да разберем за секунда дали числото $73\,854$ се дели на $9$ или на $11$, без да правим дълго деление, и как да намерим най-малкия общ знаменател на две [[mathematics/arithmetic/rational/fractions|дроби]]? Още средновековните счетоводители са използвали **признака за делимост на $9$** („проверка с деветки“), а през **$1664$ г.** излиза трактатът на **Блез Паскал** *За делимостта на числата*, в който той доказва общ критерий за **всеки делител** чрез остатъците на $10^k$. Заедно с [[mathematics/arithmetic/integers/primes-and-factorization|разлагането на прости множители]], тези правила дават пълния инструмент за **НОД** и **НОК**.`,
    notation: [
      {
        symbol: String.raw`\text{НОД}(a, b) = \gcd(a, b)`,
        meaning: String.raw`**Най-голям общ делител**: най-голямото естествено число, което дели едновременно и $a$, и $b$.`,
      },
      {
        symbol: String.raw`\text{НОК}(a, b) = \operatorname{lcm}(a, b)`,
        meaning: String.raw`**Най-малко общо кратно**: най-малкото положително число, което се дели едновременно на $a$ и на $b$.`,
      },
      {
        symbol: String.raw`S(n) = d_k + \dots + d_1 + d_0`,
        meaning: String.raw`**Сбор на цифрите** на числото $n$ в десетичен запис, който определя делимостта на $3$ и на $9$.`,
      },
      {
        symbol: String.raw`A(n) = d_0 - d_1 + d_2 - \dots`,
        meaning: String.raw`**Алтернативен сбор на цифрите** (с редуващи се знаци отдясно наляво), определящ делимостта на $11$.`,
      },
    ],
    axiomsAndDefinitions: String.raw`Връзката между **НОД**, **НОК** и **признаците за делимост** стъпва директно върху разлагането на прости множители и десетичния запис:`,
    axiomsList: [
      String.raw`**НОД чрез прости множители**: ако $a = \prod p_i^{\alpha_i}$ и $b = \prod p_i^{\beta_i}$, то **$\text{НОД}(a, b) = \prod p_i^{\min(\alpha_i, \beta_i)}$** (взимаме **общите** прости с **по-малкия** показател).`,
      String.raw`**НОК чрез прости множители**: **$\text{НОК}(a, b) = \prod p_i^{\max(\alpha_i, \beta_i)}$** (взимаме **всички** прости с **по-големия** показател).`,
      String.raw`**Признаци по последни цифри**: $2 \mid n \iff 2 \mid d_0$, $5 \mid n \iff d_0 \in \{0, 5\}$, $4 \mid n \iff 4 \mid \overline{d_1 d_0}$, $8 \mid n \iff 8 \mid \overline{d_2 d_1 d_0}$.`,
      String.raw`**Признаци по цифрен сбор**: $3 \mid n \iff 3 \mid S(n)$, $9 \mid n \iff 9 \mid S(n)$, а $11 \mid n \iff 11 \mid A(n)$.`,
    ],
    theorem: String.raw`**Основна теорема за НОД, НОК и делимост на 9 и 11**: за всяка двойка положителни цели числа $a, b$ е изпълнено $\text{НОД}(a, b) \cdot \text{НОК}(a, b) = a \cdot b$, а за всяко естествено число $n = \sum_{j=0}^{k} d_j 10^j$ важи $9 \mid n \iff 9 \mid \sum d_j$ и $11 \mid n \iff 11 \mid \sum (-1)^j d_j$.`,
    proof: [
      {
        step: String.raw`**Стъпка 1 (Сравняване на показателите при НОД и НОК)**: за всяка двойка неотрицателни цели числа $\alpha_i, \beta_i$ важи тъждеството за минимум и максимум.`,
        formula: String.raw`\min(\alpha_i, \beta_i) + \max(\alpha_i, \beta_i) = \alpha_i + \beta_i`,
        reason: String.raw`Едното от числата $\alpha_i, \beta_i$ е по-малкото, а другото е по-голямото, затова сборът им винаги е $\alpha_i + \beta_i$.`,
      },
      {
        step: String.raw`**Стъпка 2 (Умножаване по всички прости множители)**: умножаваме формулите за $\text{НОД}(a,b)$ и $\text{НОК}(a,b)$.`,
        formula: String.raw`\text{НОД}(a,b) \cdot \text{НОК}(a,b) = \prod_i p_i^{\min(\alpha_i,\beta_i) + \max(\alpha_i,\beta_i)} = \prod_i p_i^{\alpha_i + \beta_i} = a \cdot b`,
        reason: String.raw`Така веднага получаваме бързата формула $\text{НОК}(a,b) = \frac{a \cdot b}{\text{НОД}(a,b)}$.`,
      },
      {
        step: String.raw`**Стъпка 3 (Доказателство на признака за 9 и 3)**: записваме $10^j = (10^j - 1) + 1$, където $10^j - 1 = \underbrace{99\dots9}_{j}$ винаги се дели на $9$ (и на $3$).`,
        formula: String.raw`n = \sum_{j=0}^{k} d_j (10^j - 1) + \sum_{j=0}^{k} d_j = 9M + S(n)`,
        reason: String.raw`Понеже $9M$ се дели на $9$ (и на $3$), числото $n$ има точно същия остатък при деление на $9$ и на $3$, какъвто има сборът на цифрите му $S(n)$.`,
      },
      {
        step: String.raw`**Стъпка 4 (Доказателство на признака за 11)**: използваме $10 \equiv -1 \pmod{11}$, откъдето $10^j - (-1)^j$ винаги се дели на $11$.`,
        formula: String.raw`n = \sum_{j=0}^{k} d_j \bigl(10^j - (-1)^j\bigr) + \sum_{j=0}^{k} (-1)^j d_j = 11K + A(n)`,
        reason: String.raw`Следователно $11 \mid n$ точно тогава, когато алтернативният сбор $A(n) = d_0 - d_1 + d_2 - \dots$ се дели на $11$.`,
      },
    ],
    keyProperties: [
      {
        title: 'Връзка на НОК с НОД',
        formula: String.raw`\text{НОК}(a, b) = \frac{a \cdot b}{\text{НОД}(a, b)}`,
        text: String.raw`За да избегнем големи числа, първо делим $a$ на $\text{НОД}(a,b)$ и после умножаваме по $b$.`,
      },
      {
        title: 'Взаимно прости числа',
        formula: String.raw`\text{НОД}(a, b) = 1 \implies \text{НОК}(a, b) = a \cdot b`,
        text: String.raw`Когато две числа нямат общи прости делители (напр. $8$ и $9$), най-малкото им общо кратно е просто произведението им ($72$).`,
      },
      {
        title: 'Съставен признак (напр. за 6 и 12)',
        formula: String.raw`6 \mid n \iff (2 \mid n \text{ и } 3 \mid n), \qquad 12 \mid n \iff (3 \mid n \text{ и } 4 \mid n)`,
        text: String.raw`Правилото работи само когато двата делителя са **взаимно прости** ($\text{НОД}(3, 4) = 1$, но $2 \mid 6$ и $4 \mid 12$ не дават $8 \mid 12$).`,
      },
      {
        title: 'Периодични събития и дроби',
        formula: String.raw`\frac{1}{a} + \frac{1}{b} = \frac{\text{НОК}/a + \text{НОК}/b}{\text{НОК}(a, b)}`,
        text: String.raw`НОК дава **най-малкия общ знаменател (НОЗ)** на дроби и момента на едновременно съвпадение на два цикъла (напр. два автобуса).`,
      },
    ],
    examples: [
      String.raw`**Намиране на НОД и НОК на $24$ и $36$**: разлагаме $24 = 2^3 \cdot 3^1$ и $36 = 2^2 \cdot 3^2$. Взимаме по-малките показатели за НОД: **$\text{НОД}(24, 36) = 2^2 \cdot 3^1 = 12$**. Взимаме по-големите показатели за НОК: **$\text{НОК}(24, 36) = 2^3 \cdot 3^2 = 72$**. Проверка: $12 \cdot 72 = 864 = 24 \cdot 36$.`,
      String.raw`**Проверка за делимост на $396$**: завършва на $6$ (четна $\implies 2 \mid 396$), последните две цифри са $96 = 4 \cdot 24 \implies 4 \mid 396$, сборът на цифрите е $3 + 9 + 6 = 18 \implies 9 \mid 396$, а алтернативният сбор е $6 - 9 + 3 = 0 \implies 11 \mid 396$. Така веднага откриваме, че $396 = 4 \cdot 9 \cdot 11$.`,
    ],
    exercises: [
      {
        question: String.raw`Два фара проблясват съответно на всеки $18$ секунди и на всеки $30$ секунди. Ако пробляснат едновременно в $20:00$, след колко секунди ще пробляснат отново заедно?`,
        solution: String.raw`Търсим $\text{НОК}(18, 30)$. Разлагаме $18 = 2 \cdot 3^2$ и $30 = 2 \cdot 3 \cdot 5$. Тогава $\text{НОД}(18, 30) = 6$, а **$\text{НОК}(18, 30) = 2 \cdot 3^2 \cdot 5 = 90$ секунди** (след $1$ минута и $30$ секунди).`,
      },
      {
        question: String.raw`Намери цифрата $x$, така че петцифреното число $\overline{47x52}$ да се дели на $9$, и провери дали полученото число се дели на $4$ и на $11$.`,
        solution: String.raw`Сборът на цифрите е $4 + 7 + x + 5 + 2 = 18 + x$. За да се дели на $9$ при $0 \le x \le 9$, има две решения: **$x = 0$** ($47052$) или **$x = 9$** ($47952$). Последните две цифри са $52 = 4 \cdot 13$, затова и двете числа се делят на $4$. За $11$: при $47052$ имаме $2 - 5 + 0 - 7 + 4 = -6$ (не се дели на $11$), а при $47952$ имаме $2 - 5 + 9 - 7 + 4 = 3$ (също не се дели на $11$).`,
      },
    ],
  },
  en: {
    title: 'LCM, GCD & Divisibility Rules (2, 3, 4, 5, 9, 11)',
    history: String.raw`How can you tell in a second whether $73\,854$ is divisible by $9$ or $11$ without long division, or find the least common denominator of two [[mathematics/arithmetic/rational/fractions|fractions]]? Medieval bookkeepers relied on **casting out nines**, and in **$1664$**, **Blaise Pascal’s** treatise *On Divisibility of Numbers* was published, proving a universal divisibility test for **any divisor** using the remainders of powers of $10$. Together with [[mathematics/arithmetic/integers/primes-and-factorization|prime factorization]], these rules power **GCD** and **LCM**.`,
    notation: [
      {
        symbol: String.raw`\gcd(a, b)`,
        meaning: String.raw`**Greatest common divisor (GCD)**: the largest positive integer dividing both $a$ and $b$.`,
      },
      {
        symbol: String.raw`\operatorname{lcm}(a, b)`,
        meaning: String.raw`**Least common multiple (LCM)**: the smallest positive integer divisible by both $a$ and $b$.`,
      },
      {
        symbol: String.raw`S(n) = d_k + \dots + d_1 + d_0`,
        meaning: String.raw`**Digit sum** of $n$ in base $10$, which governs divisibility by $3$ and $9$.`,
      },
      {
        symbol: String.raw`A(n) = d_0 - d_1 + d_2 - \dots`,
        meaning: String.raw`**Alternating digit sum** (signs alternating from right to left), which governs divisibility by $11$.`,
      },
    ],
    axiomsAndDefinitions: String.raw`Both **GCD/LCM** and the **divisibility tests** follow directly from prime factorization and base-$10$ place value:`,
    axiomsList: [
      String.raw`**GCD from prime factors**: for $a = \prod p_i^{\alpha_i}$ and $b = \prod p_i^{\beta_i}$, **$\gcd(a, b) = \prod p_i^{\min(\alpha_i, \beta_i)}$** (common primes with the **smaller** exponent).`,
      String.raw`**LCM from prime factors**: **$\operatorname{lcm}(a, b) = \prod p_i^{\max(\alpha_i, \beta_i)}$** (all primes with the **larger** exponent).`,
      String.raw`**Last-digit rules**: $2 \mid n \iff 2 \mid d_0$, $5 \mid n \iff d_0 \in \{0, 5\}$, $4 \mid n \iff 4 \mid \overline{d_1 d_0}$, $8 \mid n \iff 8 \mid \overline{d_2 d_1 d_0}$.`,
      String.raw`**Digit-sum rules**: $3 \mid n \iff 3 \mid S(n)$, $9 \mid n \iff 9 \mid S(n)$, and $11 \mid n \iff 11 \mid A(n)$.`,
    ],
    theorem: String.raw`**GCD-LCM Product & 9/11 Divisibility Theorem**: for any positive integers $a, b$, $\gcd(a, b) \cdot \operatorname{lcm}(a, b) = a \cdot b$, and for any base-$10$ integer $n = \sum_{j=0}^{k} d_j 10^j$, $9 \mid n \iff 9 \mid \sum d_j$ and $11 \mid n \iff 11 \mid \sum (-1)^j d_j$.`,
    proof: [
      {
        step: String.raw`**Step 1 (Compare exponents in GCD and LCM)**: for every pair of nonnegative integers $\alpha_i, \beta_i$, min plus max equals the sum.`,
        formula: String.raw`\min(\alpha_i, \beta_i) + \max(\alpha_i, \beta_i) = \alpha_i + \beta_i`,
        reason: String.raw`One of $\alpha_i, \beta_i$ is the minimum and the other is the maximum, so their sum is always $\alpha_i + \beta_i$.`,
      },
      {
        step: String.raw`**Step 2 (Multiply over all primes)**: multiply the prime-factor formulas for $\gcd(a,b)$ and $\operatorname{lcm}(a,b)$.`,
        formula: String.raw`\gcd(a,b) \cdot \operatorname{lcm}(a,b) = \prod_i p_i^{\min(\alpha_i,\beta_i) + \max(\alpha_i,\beta_i)} = \prod_i p_i^{\alpha_i + \beta_i} = a \cdot b`,
        reason: String.raw`This yields the fast formula $\operatorname{lcm}(a,b) = \frac{a \cdot b}{\gcd(a,b)}$.`,
      },
      {
        step: String.raw`**Step 3 (Proof of the rules for 9 and 3)**: write $10^j = (10^j - 1) + 1$, where $10^j - 1 = \underbrace{99\dots9}_{j}$ is always a multiple of $9$ (and $3$).`,
        formula: String.raw`n = \sum_{j=0}^{k} d_j (10^j - 1) + \sum_{j=0}^{k} d_j = 9M + S(n)`,
        reason: String.raw`Because $9M$ is divisible by $9$ (and $3$), $n$ and its digit sum $S(n)$ leave the exact same remainder modulo $9$ and $3$.`,
      },
      {
        step: String.raw`**Step 4 (Proof of the rule for 11)**: since $10 \equiv -1 \pmod{11}$, every difference $10^j - (-1)^j$ is divisible by $11$.`,
        formula: String.raw`n = \sum_{j=0}^{k} d_j \bigl(10^j - (-1)^j\bigr) + \sum_{j=0}^{k} (-1)^j d_j = 11K + A(n)`,
        reason: String.raw`Hence $11 \mid n$ if and only if the alternating digit sum $A(n) = d_0 - d_1 + d_2 - \dots$ is divisible by $11$.`,
      },
    ],
    keyProperties: [
      {
        title: 'Computing LCM via GCD',
        formula: String.raw`\operatorname{lcm}(a, b) = \frac{a \cdot b}{\gcd(a, b)}`,
        text: String.raw`Divide $a$ by $\gcd(a,b)$ first before multiplying by $b$ to keep intermediate numbers small.`,
      },
      {
        title: 'Coprime numbers',
        formula: String.raw`\gcd(a, b) = 1 \implies \operatorname{lcm}(a, b) = a \cdot b`,
        text: String.raw`When two numbers share no prime factors (like $8$ and $9$), their LCM is simply their product ($72$).`,
      },
      {
        title: 'Composite tests (e.g. 6 and 12)',
        formula: String.raw`6 \mid n \iff (2 \mid n \text{ and } 3 \mid n), \qquad 12 \mid n \iff (3 \mid n \text{ and } 4 \mid n)`,
        text: String.raw`Combining tests works only when the factors are **coprime** ($\gcd(3,4)=1$, whereas $2 \mid 12$ and $4 \mid 12$ does not imply $8 \mid 12$).`,
      },
      {
        title: 'Syncing cycles & common denominators',
        formula: String.raw`\frac{1}{a} + \frac{1}{b} = \frac{\operatorname{lcm}/a + \operatorname{lcm}/b}{\operatorname{lcm}(a, b)}`,
        text: String.raw`The LCM gives the **least common denominator (LCD)** of fractions and the exact interval when repeating cycles realign.`,
      },
    ],
    examples: [
      String.raw`**Find GCD and LCM of $24$ and $36$**: factor $24 = 2^3 \cdot 3^1$ and $36 = 2^2 \cdot 3^2$. Taking minimum exponents gives **$\gcd(24, 36) = 2^2 \cdot 3^1 = 12$**, and taking maximum exponents gives **$\operatorname{lcm}(24, 36) = 2^3 \cdot 3^2 = 72$**. Check: $12 \cdot 72 = 864 = 24 \cdot 36$.`,
      String.raw`**Instant divisibility scan of $396$**: ends in $6$ (even $\implies 2 \mid 396$), last two digits $96 = 4 \cdot 24 \implies 4 \mid 396$, digit sum $3 + 9 + 6 = 18 \implies 9 \mid 396$, alternating sum $6 - 9 + 3 = 0 \implies 11 \mid 396$, revealing $396 = 4 \cdot 9 \cdot 11$.`,
    ],
    exercises: [
      {
        question: String.raw`Two lighthouses flash every $18$ seconds and every $30$ seconds. If they flash together at $20:00$, after how many seconds will they flash together again?`,
        solution: String.raw`We need $\operatorname{lcm}(18, 30)$. Factoring $18 = 2 \cdot 3^2$ and $30 = 2 \cdot 3 \cdot 5$ gives $\gcd(18, 30) = 6$ and **$\operatorname{lcm}(18, 30) = 2 \cdot 3^2 \cdot 5 = 90$ seconds**.`,
      },
      {
        question: String.raw`Find the digit $x$ so that the five-digit number $\overline{47x52}$ is divisible by $9$, and check divisibility by $4$ and $11$.`,
        solution: String.raw`The digit sum is $4 + 7 + x + 5 + 2 = 18 + x$, which is a multiple of $9$ for **$x = 0$** ($47052$) or **$x = 9$** ($47952$). Both end in $52 = 4 \cdot 13$, so both are divisible by $4$. For $11$: $2 - 5 + 0 - 7 + 4 = -6$ and $2 - 5 + 9 - 7 + 4 = 3$, so neither is divisible by $11$.`,
      },
    ],
  },
  interactive: {
    type: 'lcm-divisibility-lab',
    title: {
      bg: 'Лаборатория за НОД, НОК (Вен на простите множители) и признаци за делимост',
      en: 'GCD, LCM Prime-Factor Venn Diagram & Divisibility Rules Lab',
    },
    intro: {
      bg: String.raw`Избери две естествени числа $a$ и $b$, за да видиш разлагането им в диаграма на Вен ($\text{НОД}$ в сечението, $\text{НОК}$ в обединението) и автоматична проверка на признаците за делимост на $2, 3, 4, 5, 6, 9, 10$ и $11$.`,
      en: String.raw`Pick two positive integers $a$ and $b$ to explore their prime-factor Venn diagram ($\gcd$ in the overlap, $\operatorname{lcm}$ in the union) alongside live divisibility tests for $2, 3, 4, 5, 6, 9, 10$, and $11$.`,
    },
  },
};
