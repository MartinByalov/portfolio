// Lesson: Logarithms (BG + EN, complete rigorous foundation in clear literary prose)
export default {
  meta: {
    id: 'logarithms',
    order: 3,
    year: 1614,
    yearLabel: { bg: '1614 г.', en: '1614' },
    figure: { bg: 'Джон Непер', en: 'John Napier' },
    timelineNote: {
      bg: 'Шотландският математик Джон Непер публикува първите таблици с логаритми, които превръщат трудоемкото умножение в събиране.',
      en: 'Scottish mathematician John Napier publishes the first logarithm tables, turning long multiplication into simple addition.',
    },
    historyImage: {
      wikiTitle: 'John_Napier',
      caption: {
        bg: 'Джон Непер (1550 - 1617), откривател на логаритмите, 1614 г.',
        en: 'John Napier (1550 - 1617), discoverer of logarithms, 1614',
      },
    },
    prerequisites: ['mathematics/arithmetic/real/powers-and-roots'],
    next: [],
  },
  bg: {
    title: 'Логаритми',
    history: String.raw`Когато знаем основата $a$ и степенния показател $n$, пресмятането на $a^n$ е [[mathematics/arithmetic/real/powers-and-roots|степенуване]]. Когато търсим основата $a$ от равенството $a^n = b$, използваме [[mathematics/arithmetic/real/powers-and-roots|коренуване]]. Но как да намерим самия **показател $n$**, ако знаем основата и крайния резултат? През **1614 г.** шотландският математик Джон Непер въвежда **логаритмите**. Тъй като при умножение на степени показателите се събират, логаритмите превръщат дългото умножение на многоцифрени числа в бързо събиране.`,
    notation: [
      {
        symbol: String.raw`\log_a(x)`,
        meaning: String.raw`**Логаритъм** от положителното число $x$ при **основа $a$** ($a > 0$, $a \neq 1$): степенният показател, на който трябва да повдигнем $a$, за да получим $x$.`,
      },
      {
        symbol: String.raw`a^c = x \iff c = \log_a(x)`,
        meaning: String.raw`Двойната стрелка $\iff$ означава **„тогава и само тогава, когато“** (пълна равносилност): двете равенства казват едно и също нещо по два начина.`,
      },
      {
        symbol: String.raw`\lg(x) \text{ или } \log_{10}(x)`,
        meaning: String.raw`**Десетичен логаритъм** с основа **$10$**, който показва с каква степен на $10$ се измерва числото $x$.`,
      },
      {
        symbol: String.raw`\ln(x) \text{ или } \log_e(x)`,
        meaning: String.raw`**Естествен логаритъм** с основа ирационалното число **$e \approx 2.71828$**.`,
      },
      {
        symbol: String.raw`a > 0, \quad a \neq 1`,
        meaning: String.raw`Основата на логаритъма е **положителна** и **различна от $1$**, защото $1^c = 1$ за всяко $c$ и не може да достигне други числа.`,
      },
      {
        symbol: String.raw`x > 0`,
        meaning: String.raw`Аргументът на логаритъма е винаги **строго положителен**, защото всяка степен $a^c$ на положителна основа е положителна.`,
      },
    ],
    axiomsAndDefinitions: String.raw`Логаритмуването е второто обратно действие на [[mathematics/arithmetic/real/powers-and-roots|степенуването]], насочено към намиране на неизвестния степенен показател:`,
    axiomsList: [
      String.raw`**Определение**: за основа **$a > 0$ ($a \neq 1$)** и положително число **$x > 0$** логаритъмът **$\log_a(x)$** е единственото реално число $c$, за което **$a^c = x$**.`,
      String.raw`**Основно тъждество**: от самото определение следва **$a^{\log_a(x)} = x$** (логаритъмът отменя степенуването при основа $a$).`,
      String.raw`**Специални стойности**: тъй като $a^0 = 1$ и $a^1 = a$, за всяка допустима основа $a$ винаги е вярно **$\log_a(1) = 0$** и **$\log_a(a) = 1$**.`,
      String.raw`**Дефиниционна област**: за отрицателни числа и за **$0$** логаритъм не съществува в реалните числа, тъй като $a^c > 0$ за всяко реално $c$.`,
    ],
    theorem: String.raw`За всяка основа $a > 0$ ($a \neq 1$) и всички положителни числа $x > 0$ и $y > 0$ логаритъмът от произведение е равен на **сбора от логаритмите**: **$\log_a(x \cdot y) = \log_a(x) + \log_a(y)$**.`,
    proof: [
      {
        step: String.raw`Означаваме двата логаритъма с **$m$** и **$n$** и ги записваме чрез определението за степен.`,
        formula: String.raw`m = \log_a(x) \implies a^m = x, \qquad n = \log_a(y) \implies a^n = y`,
        reason: String.raw`По дефиниция $m$ е показателят, за който **$a^m = x$**, а $n$ е показателят, за който **$a^n = y$**.`,
      },
      {
        step: String.raw`Умножаваме двете числа $x$ и $y$, като заместваме техните степени с основа $a$.`,
        formula: String.raw`x \cdot y = a^m \cdot a^n`,
        reason: String.raw`Заместваме равните величини от първата стъпка.`,
      },
      {
        step: String.raw`Прилагаме основния [[mathematics/arithmetic/real/powers-and-roots|закон за умножение на степени]] с еднаква основа.`,
        formula: String.raw`x \cdot y = a^{m + n}`,
        reason: String.raw`При умножение на степени с една и съща основа $a$ показателите $m$ и $n$ се **събират**.`,
      },
      {
        step: String.raw`Преминаваме обратно към запис с логаритъм и заместваме $m$ и $n$.`,
        formula: String.raw`\log_a(x \cdot y) = m + n = \log_a(x) + \log_a(y)`,
        reason: String.raw`Щом $a^{m+n} = x \cdot y$, показателят **$m + n$** е точно логаритъмът на $x \cdot y$ при основа $a$.`,
      },
    ],
    keyProperties: [
      {
        title: 'Логаритъм от частно',
        formula: String.raw`\log_a\left(\frac{x}{y}\right) = \log_a(x) - \log_a(y)`,
        text: String.raw`Тъй като при деление на степени показателите се изваждат ($\frac{a^m}{a^n} = a^{m-n}$), логаритъмът превръща **делението в изваждане**.`,
      },
      {
        title: 'Логаритъм от степен и корен',
        formula: String.raw`\log_a(x^k) = k \cdot \log_a(x), \qquad \log_a(\sqrt[n]{x}) = \frac{1}{n} \log_a(x)`,
        text: String.raw`От закона $(a^m)^k = a^{k \cdot m}$ следва, че показателят **$k$** излиза като множител пред логаритъма.`,
      },
      {
        title: 'Смяна на основата',
        formula: String.raw`\log_a(x) = \frac{\log_b(x)}{\log_b(a)}`,
        text: String.raw`Тази формула позволява да пресметнем логаритъм при всяка основа $a$, като използваме само десетичен ($\log_{10}$) или естествен ($\ln$) логаритъм.`,
      },
      {
        title: 'Мост между геометрична и аритметична прогресия',
        formula: String.raw`1, \quad a, \quad a^2, \quad a^3, \dots \quad \xrightarrow{\log_a} \quad 0, \quad 1, \quad 2, \quad 3, \dots`,
        text: String.raw`Докато числата от [[mathematics/algebra/elementary/sequences-and-progressions|геометричната редица]] отляво растат чрез умножение по $a$, техните логаритми отдясно растат равномерно чрез прибавяне на **$1$**.`,
      },
    ],
    examples: [
      String.raw`Пресмятаме $\log_2(32)$. Тъй като $2^5 = 32$, търсеният показател е **$\log_2(32) = 5$**.`,
      String.raw`Пресмятаме $\log_3(9 \cdot 27)$ по два начина: $\log_3(243) =$ **$5$** или чрез сбора $\log_3(9) + \log_3(27) = 2 + 3 =$ **$5$**.`,
    ],
    exercises: [
      {
        question: String.raw`Намери стойността на израза $\log_2(8) + \log_2(16) - \log_2(4)$.`,
        solution: String.raw`Тъй като $2^3 = 8$, $2^4 = 16$ и $2^2 = 4$, получаваме $3 + 4 - 2 =$ **$5$**. Същият отговор следва и от $\log_2\left(\frac{8 \cdot 16}{4}\right) = \log_2(32) = 5$.`,
      },
      {
        question: String.raw`Намери $x$, ако $\log_5(x) = -2$.`,
        solution: String.raw`По определението за логаритъм $x = 5^{-2} = \frac{1}{5^2} =$ **$\frac{1}{25}$**.`,
      },
    ],
  },
  en: {
    title: 'Logarithms',
    history: String.raw`When we know the base $a$ and the exponent $n$, computing $a^n$ is [[mathematics/arithmetic/real/powers-and-roots|exponentiation]]. When we know $a^n = b$ and seek the base $a$, we take a [[mathematics/arithmetic/real/powers-and-roots|root]]. But how do we recover the **exponent $n$** itself when the base and final value are known? In **1614**, Scottish mathematician John Napier introduced **logarithms**. Because multiplying powers adds their exponents, logarithms turn tedious multi-digit multiplication into quick addition.`,
    notation: [
      {
        symbol: String.raw`\log_a(x)`,
        meaning: String.raw`**Logarithm** of $x > 0$ to **base $a$** ($a > 0$, $a \neq 1$): the exponent to which $a$ must be raised to produce $x$.`,
      },
      {
        symbol: String.raw`a^c = x \iff c = \log_a(x)`,
        meaning: String.raw`The double arrow $\iff$ reads **"if and only if"** (complete equivalence): both equations state the exact same relationship.`,
      },
      {
        symbol: String.raw`\lg(x) \text{ or } \log_{10}(x)`,
        meaning: String.raw`**Common (base-10) logarithm**, telling what power of **$10$** equals $x$.`,
      },
      {
        symbol: String.raw`\ln(x) \text{ or } \log_e(x)`,
        meaning: String.raw`**Natural logarithm** using the irrational base **$e \approx 2.71828$**.`,
      },
      {
        symbol: String.raw`a > 0, \quad a \neq 1`,
        meaning: String.raw`The base must be **positive** and **not $1$**, because $1^c = 1$ for all $c$ and can never reach other values.`,
      },
      {
        symbol: String.raw`x > 0`,
        meaning: String.raw`The input $x$ must be **strictly positive**, because any power $a^c$ of a positive base is positive.`,
      },
    ],
    axiomsAndDefinitions: String.raw`Taking a logarithm is the inverse operation of [[mathematics/arithmetic/real/powers-and-roots|exponentiation]] that extracts the unknown exponent:`,
    axiomsList: [
      String.raw`**Definition**: for base **$a > 0$ ($a \neq 1$)** and positive **$x > 0$**, the logarithm **$\log_a(x)$** is the unique real number $c$ satisfying **$a^c = x$**.`,
      String.raw`**Fundamental identity**: directly from the definition follows **$a^{\log_a(x)} = x$**.`,
      String.raw`**Boundary values**: because $a^0 = 1$ and $a^1 = a$, every valid base $a$ satisfies **$\log_a(1) = 0$** and **$\log_a(a) = 1$**.`,
      String.raw`**Domain**: logarithms of **$0$** or negative numbers are undefined in the real numbers, since $a^c > 0$ for every real $c$.`,
    ],
    theorem: String.raw`For any valid base $a > 0$ ($a \neq 1$) and any positive numbers $x > 0$ and $y > 0$, the logarithm of a product equals the **sum of the logarithms**: **$\log_a(x \cdot y) = \log_a(x) + \log_a(y)$**.`,
    proof: [
      {
        step: String.raw`Name the two logarithms **$m$** and **$n$** and rewrite them in exponential form.`,
        formula: String.raw`m = \log_a(x) \implies a^m = x, \qquad n = \log_a(y) \implies a^n = y`,
        reason: String.raw`By definition, $m$ is the exponent such that **$a^m = x$**, and $n$ is the exponent such that **$a^n = y$**.`,
      },
      {
        step: String.raw`Multiply $x$ and $y$ by substituting their powers of $a$.`,
        formula: String.raw`x \cdot y = a^m \cdot a^n`,
        reason: String.raw`Replace $x$ and $y$ with their equal exponential expressions from step 1.`,
      },
      {
        step: String.raw`Apply the [[mathematics/arithmetic/real/powers-and-roots|product law of exponents]] for a common base.`,
        formula: String.raw`x \cdot y = a^{m + n}`,
        reason: String.raw`Multiplying powers of the same base $a$ **adds** their exponents $m$ and $n$.`,
      },
      {
        step: String.raw`Translate the exponential equation back into logarithm form and substitute $m$ and $n$.`,
        formula: String.raw`\log_a(x \cdot y) = m + n = \log_a(x) + \log_a(y)`,
        reason: String.raw`Since $a^{m+n} = x \cdot y$, the exponent **$m + n$** is by definition $\log_a(x \cdot y)$.`,
      },
    ],
    keyProperties: [
      {
        title: 'Logarithm of a quotient',
        formula: String.raw`\log_a\left(\frac{x}{y}\right) = \log_a(x) - \log_a(y)`,
        text: String.raw`Because dividing powers subtracts exponents ($\frac{a^m}{a^n} = a^{m-n}$), logarithms turn **division into subtraction**.`,
      },
      {
        title: 'Logarithm of a power and a root',
        formula: String.raw`\log_a(x^k) = k \cdot \log_a(x), \qquad \log_a(\sqrt[n]{x}) = \frac{1}{n} \log_a(x)`,
        text: String.raw`From $(a^m)^k = a^{k \cdot m}$, raising the argument to power **$k$** pulls $k$ out in front as a multiplier.`,
      },
      {
        title: 'Change of base formula',
        formula: String.raw`\log_a(x) = \frac{\log_b(x)}{\log_b(a)}`,
        text: String.raw`This rule computes logarithms in any base $a$ using only base-$10$ ($\log_{10}$) or natural ($\ln$) logarithms.`,
      },
      {
        title: 'Bridge between geometric and arithmetic growth',
        formula: String.raw`1, \quad a, \quad a^2, \quad a^3, \dots \quad \xrightarrow{\log_a} \quad 0, \quad 1, \quad 2, \quad 3, \dots`,
        text: String.raw`While the [[mathematics/algebra/elementary/sequences-and-progressions|geometric sequence]] on the left grows by multiplying by $a$, its logarithms on the right step evenly by adding **$1$**.`,
      },
    ],
    examples: [
      String.raw`To evaluate $\log_2(32)$, notice that $2^5 = 32$, so the required exponent is **$\log_2(32) = 5$**.`,
      String.raw`Compute $\log_3(9 \cdot 27)$ either as $\log_3(243) =$ **$5$** or by adding $\log_3(9) + \log_3(27) = 2 + 3 =$ **$5$**.`,
    ],
    exercises: [
      {
        question: String.raw`Evaluate $\log_2(8) + \log_2(16) - \log_2(4)$.`,
        solution: String.raw`Since $2^3 = 8$, $2^4 = 16$, and $2^2 = 4$, we get $3 + 4 - 2 =$ **$5$**. Equivalently, $\log_2\left(\frac{8 \cdot 16}{4}\right) = \log_2(32) = 5$.`,
      },
      {
        question: String.raw`Find $x$ if $\log_5(x) = -2$.`,
        solution: String.raw`By the definition of a logarithm, $x = 5^{-2} = \frac{1}{5^2} =$ **$\frac{1}{25}$**.`,
      },
    ],
  },
  interactive: {
    type: 'logarithm-scale',
    title: {
      bg: 'Логаритмична скала: от умножение към събиране',
      en: 'Logarithmic scale: turning multiplication into addition',
    },
    intro: {
      bg: String.raw`Избери основа $a$ и показатели $m$ и $n$, за да видиш как умножението на числата $x = a^m$ и $y = a^n$ на горната скала отговаря точно на събирането на техните логаритми $m + n$ на долната скала.`,
      en: String.raw`Choose base $a$ and exponents $m$ and $n$ to see how multiplying $x = a^m$ and $y = a^n$ on the top scale corresponds to adding their logarithms $m + n$ on the bottom scale.`,
    },
  },
};
