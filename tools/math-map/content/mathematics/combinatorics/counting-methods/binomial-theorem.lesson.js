// Lesson: The Binomial Theorem and Binomial Coefficients (BG + EN, clear human explanations, bold key terms, complete step-by-step proofs)
export default {
  meta: {
    id: 'binomial-theorem',
    order: 2,
    year: 1665,
    yearLabel: { bg: '1665 г.', en: '1665' },
    figure: { bg: 'Исак Нютон', en: 'Isaac Newton' },
    timelineNote: {
      bg: 'Исак Нютон обобщава биномната формула и свързва комбинаторните коефициенти с разлагането на степени и безкрайни редове.',
      en: 'Isaac Newton generalizes the binomial theorem, linking combinatorial coefficients to power expansions and infinite series.',
    },
    historyImage: {
      wikiTitle: 'Isaac_Newton',
      caption: {
        bg: 'Исак Нютон (1643 - 1727), формулирал обобщения Нютонов бином през 1665 г.',
        en: 'Isaac Newton (1643 - 1727), who formulated the generalized binomial theorem in 1665',
      },
    },
    prerequisites: [
      'mathematics/combinatorics/counting-methods/permutations-and-combinations',
      'mathematics/algebra/elementary/polynomials-and-identities',
    ],
    next: ['mathematics/combinatorics/probability/classical-probability'],
  },
  bg: {
    title: 'Нютонов бином и биномни коефициенти',
    history: String.raw`Познавате формулите $(a + b)^2 = a^2 + 2ab + b^2$ и $(a + b)^3 = a^3 + 3a^2b + 3ab^2 + b^3$. А как изглежда $(a + b)^7$ или $(a + b)^{20}$, без да умножаваме десетки скоби на ръка? През **1665 г.**, едва на **$22$** години, Исак Нютон формулира **общата биномна формула**. Тя показва, че числата пред членовете в развитието на **$(a + b)^n$** са точно комбинациите **$\binom{n}{k}$** от триъгълника на Паскал, един и същ механизъм управлява и броенето на отбори, и степенуването на сбор.`,
    notation: [
      {
        symbol: String.raw`a,\, b`,
        meaning: String.raw`Двете събираеми в **бинома** $(a + b)$ (израз с два члена, „би“ означава две).`,
      },
      {
        symbol: String.raw`n`,
        meaning: String.raw`Степента на бинома, показва колко еднакви скоби $(a + b)$ умножаваме помежду им.`,
      },
      {
        symbol: String.raw`\binom{n}{k}`,
        meaning: String.raw`**Биномен коефициент** (чете се „$n$ над $k$“): броят начини да изберем $b$ от точно **$k$** скоби измежду всички **$n$** скоби.`,
      },
      {
        symbol: String.raw`\sum_{k=0}^{n}`,
        meaning: String.raw`Знак за **сума** (гръцката буква сигма): означава да заместим $k = 0$, $k = 1$, ..., $k = n$ и да съберем всички получени членове.`,
      },
      {
        symbol: String.raw`k`,
        meaning: String.raw`Броячът (индексът), който показва на каква степен е вдигнато $b$ в текущия член: от **$0$** до **$n$**.`,
      },
      {
        symbol: String.raw`(-1)^k`,
        meaning: String.raw`Множител, който **редува знака**: дава **$+1$** за четно $k$ ($k = 0, 2, 4, \dots$) и **$-1$** за нечетно $k$ ($k = 1, 3, 5, \dots$).`,
      },
    ],
    axiomsAndDefinitions: String.raw`Когато умножаваме $(a + b)$ само по себе си $n$ пъти, всяка скоба дава по една буква ($a$ или $b$) и така изгражда целия сбор:`,
    axiomsList: [
      String.raw`**Разкриване на скоби**: изразът **$(a + b)^n$** е произведение на **$n$** скоби $(a + b)(a + b)\cdots(a + b)$. Всеки суров член в развитието се получава, като вземем по едно число ($a$ или $b$) от всяка скоба.`,
      String.raw`**Общо сурови събираеми**: преди да съберем подобните членове, има точно **$2^n$** произведения, понеже всяка от $n$-те скоби предлага **$2$** избора.`,
      String.raw`**Подобни членове**: всяко произведение, в което сме избрали $b$ от точно **$k$** скоби, оставя останалите **$n - k$** скоби да дадат $a$, така че се опростява до едночлена **$a^{n-k} b^k$**.`,
      String.raw`**Коефициентът пред $a^{n-k} b^k$**: броят на начините да изберем кои точно **$k$** скоби да дадат $b$ е комбинацията **$\binom{n}{k}$**.`,
    ],
    theorem: String.raw`За произволни числа **$a$** и **$b$** и всяко цяло число **$n \ge 0$** важи **Нютоновият бином**: $(a + b)^n = \sum_{k=0}^{n} \binom{n}{k} a^{n-k} b^k$.`,
    proof: [
      {
        step: String.raw`Разписваме **$(a + b)^n$** като произведение на **$n$** еднакви скоби, за да проследим как се образува всяко събираемо при разкриването.`,
        formula: String.raw`(a + b)^n = \underbrace{(a + b)(a + b)\cdots(a + b)}_{n \text{ скоби}}`,
        reason: String.raw`По разпределителния закон на умножението трябва да изберем по един член ($a$ или $b$) от всяка скоба по всички възможни начини и да съберем получените произведения.`,
      },
      {
        step: String.raw`Например при $n = 2$ имаме $(a + b)(a + b) = aa + ab + ba + bb$. В общия случай всяко сурово произведение съдържа общо $n$ букви: някакъв брой **$k$** пъти буквата $b$ и останалите **$n - k$** пъти буквата $a$.`,
        formula: String.raw`\underbrace{a \cdots a}_{n-k \text{ пъти}} \cdot \underbrace{b \cdots b}_{k \text{ пъти}} = a^{n-k} b^k`,
        reason: String.raw`При умножение редът на множителите не променя резултата ($ab = ba$), затова видът на едночлена зависи единствено от броя $k$ на избраните букви $b$ ($0 \le k \le n$).`,
      },
      {
        step: String.raw`Преброяваме колко отделни избора на скоби дават точно едно и също произведение $a^{n-k} b^k$.`,
        formula: String.raw`\text{брой пъти, в които се получава } a^{n-k} b^k \,=\, \binom{n}{k}`,
        reason: String.raw`За да получим точно $k$ на брой $b$-та, трябва да изберем кои точно **$k$** от наличните **$n$** скоби да дадат $b$ (всички останали $n - k$ скоби задължително дават $a$). Начините за този избор без значение от реда са точно **$\binom{n}{k}$**.`,
      },
      {
        step: String.raw`Събираме приведените членове за всяка възможна стойност на $k$ от **$0$** до **$n$**.`,
        formula: String.raw`(a + b)^n = \binom{n}{0}a^n + \binom{n}{1}a^{n-1}b + \dots + \binom{n}{n}b^n = \sum_{k=0}^{n} \binom{n}{k} a^{n-k} b^k`,
        reason: String.raw`Развитието винаги съдържа **$n + 1$** члена и във всеки от тях сборът от степените на $a$ и $b$ е $(n - k) + k = n$.`,
      },
    ],
    keyProperties: [
      {
        title: 'Сборът на коефициентите в n-тия ред е 2ⁿ',
        formula: String.raw`\sum_{k=0}^{n} \binom{n}{k} = (1 + 1)^n = 2^n`,
        text: String.raw`Ако в Нютоновия бином заместим **$a = 1$** и **$b = 1$**, отляво остава **$2^n$**, а отдясно остава само сборът на биномните коефициенти.`,
      },
      {
        title: 'Редуващият се сбор на коефициентите е 0',
        formula: String.raw`\sum_{k=0}^{n} (-1)^k \binom{n}{k} = (1 - 1)^n = 0 \quad (n \ge 1)`,
        text: String.raw`При **$a = 1$** и **$b = -1$** получаваме $0^n = 0$, което показва, че коефициентите на четни и на нечетни позиции имат точно един и същ сбор (**$2^{n-1}$**).`,
      },
      {
        title: 'Бином на разлика (a - b)ⁿ',
        formula: String.raw`(a - b)^n = \sum_{k=0}^{n} (-1)^k \binom{n}{k} a^{n-k} b^k`,
        text: String.raw`Знаците се редуват **$+, -, +, -, \dots$**, защото нечетните степени на $(-b)$ са отрицателни, а четните са положителни.`,
      },
      {
        title: 'Бързо приближение за (1 + x)ⁿ при малко x',
        formula: String.raw`(1 + x)^n = 1 + nx + \binom{n}{2}x^2 + \dots + x^n`,
        text: String.raw`Когато $|x|$ е много малко (например **$1.01^5 = (1 + 0.01)^5$**), първите два члена $1 + nx = 1 + 5 \cdot 0.01 = 1.05$ дават много точно приближение.`,
      },
    ],
    examples: [
      String.raw`Развиваме **$(x + 2)^4$**, като вземем четвъртия ред от триъгълника на Паскал (**$1, 4, 6, 4, 1$**): $1\cdot x^4 + 4\cdot x^3 \cdot 2 + 6\cdot x^2 \cdot 2^2 + 4\cdot x \cdot 2^3 + 1\cdot 2^4 = x^4 + 8x^3 + 24x^2 + 32x + 16$.`,
      String.raw`Намираме коефициента пред **$x^3$** в **$(2x - 1)^5$**: нужна ни е трета степен за $2x$, тоест $5 - k = 3$, тоест **$k = 2$**. Членът е $\binom{5}{2}(2x)^3(-1)^2 = 10 \cdot 8x^3 \cdot 1 = 80x^3$, тоест коефициентът е **$80$**.`,
    ],
    exercises: [
      {
        question: String.raw`Развий $(a - 1)^4$ и провери отговора чрез заместване с $a = 3$.`,
        solution: String.raw`Използваме коефициентите **$1, 4, 6, 4, 1$** с редуващи се знаци: **$(a - 1)^4 = a^4 - 4a^3 + 6a^2 - 4a + 1$**. Проверка при **$a = 3$**: $81 - 108 + 54 - 12 + 1 = 16$, а директно $(3 - 1)^4 = 2^4 = 16$.`,
      },
      {
        question: String.raw`Намери средния член в развитието на $(x + 1)^6$.`,
        solution: String.raw`Развитието има **$6 + 1 = 7$** члена, затова средният е четвъртият (при **$k = 3$**): $\binom{6}{3} x^3 \cdot 1^3 = \frac{6 \cdot 5 \cdot 4}{3 \cdot 2 \cdot 1} x^3 = \mathbf{20x^3}$, **коефициент $20$**.`,
      },
    ],
  },
  en: {
    title: 'The Binomial Theorem and Binomial Coefficients',
    history: String.raw`You already know $(a + b)^2 = a^2 + 2ab + b^2$ and $(a + b)^3 = a^3 + 3a^2b + 3ab^2 + b^3$. How do you expand $(a + b)^7$ or $(a + b)^{20}$ without multiplying parentheses by hand? In **1665**, at age **$22$**, Isaac Newton formulated the general **Binomial Theorem**. He showed that the coefficients in **$(a + b)^n$** are precisely the combinations **$\binom{n}{k}$** from Pascal’s triangle, linking counting teams and expanding powers under one roof.`,
    notation: [
      {
        symbol: String.raw`a,\, b`,
        meaning: String.raw`The two terms inside the **binomial** $(a + b)$ ("bi" means two).`,
      },
      {
        symbol: String.raw`n`,
        meaning: String.raw`The exponent, the number of identical $(a + b)$ factors multiplied together.`,
      },
      {
        symbol: String.raw`\binom{n}{k}`,
        meaning: String.raw`**Binomial coefficient** (read "$n$ choose $k$"): the number of ways to pick $b$ from exactly **$k$** out of **$n$** factors.`,
      },
      {
        symbol: String.raw`\sum_{k=0}^{n}`,
        meaning: String.raw`**Summation** (Greek letter sigma): substitute $k = 0, 1, \dots, n$ and add every resulting term together.`,
      },
      {
        symbol: String.raw`k`,
        meaning: String.raw`The index counting how many factors contribute $b$, running from **$0$** to **$n$**.`,
      },
      {
        symbol: String.raw`(-1)^k`,
        meaning: String.raw`Sign-alternating factor: equals **$+1$** when $k$ is even and **$-1$** when $k$ is odd.`,
      },
    ],
    axiomsAndDefinitions: String.raw`Multiplying $(a + b)$ by itself $n$ times expands by selecting either $a$ or $b$ from each parenthesis:`,
    axiomsList: [
      String.raw`**Expanding parentheses**: **$(a + b)^n$** is the product of **$n$** copies of $(a + b)$. Each raw term comes from picking one letter ($a$ or $b$) out of each factor.`,
      String.raw`**Total raw products**: before combining like terms, there are **$2^n$** raw products because each of the $n$ parentheses offers **$2$** choices.`,
      String.raw`**Like terms**: every product where $b$ was picked **$k$** times and $a$ the remaining **$n - k$** times simplifies to the monomial **$a^{n-k} b^k$**.`,
      String.raw`**Counting each monomial**: the number of ways to select which **$k$** factors supply $b$ is the combination **$\binom{n}{k}$**.`,
    ],
    theorem: String.raw`For all numbers **$a$** and **$b$** and every integer **$n \ge 0$**, the **Binomial Theorem** gives $(a + b)^n = \sum_{k=0}^{n} \binom{n}{k} a^{n-k} b^k$.`,
    proof: [
      {
        step: String.raw`Write **$(a + b)^n$** explicitly as **$n$** identical parentheses multiplied together.`,
        formula: String.raw`(a + b)^n = \underbrace{(a + b)(a + b)\cdots(a + b)}_{n \text{ factors}}`,
        reason: String.raw`By the distributive law, multiplying out the product means selecting one term ($a$ or $b$) from each factor in every possible way and adding those products.`,
      },
      {
        step: String.raw`Every raw product has $n$ letters in total: **$k$** copies of $b$ and **$n - k$** copies of $a$.`,
        formula: String.raw`\underbrace{a \cdots a}_{n-k \text{ factors}} \cdot \underbrace{b \cdots b}_{k \text{ copies}} = a^{n-k} b^k`,
        reason: String.raw`Since multiplication is commutative ($ab = ba$), order does not change the monomial, only how many times $b$ was chosen ($0 \le k \le n$).`,
      },
      {
        step: String.raw`Count how many distinct parenthesis selections create the exact same monomial $a^{n-k} b^k$.`,
        formula: String.raw`\text{occurrences of } a^{n-k} b^k \,=\, \binom{n}{k}`,
        reason: String.raw`Getting $k$ factors of $b$ means picking which **$k$** out of **$n$** parentheses supply $b$ (the remaining $n - k$ supply $a$). That choice happens in **$\binom{n}{k}$** ways.`,
      },
      {
        step: String.raw`Add the collected monomials over all **$k = 0, 1, \dots, n$**.`,
        formula: String.raw`(a + b)^n = \binom{n}{0}a^n + \binom{n}{1}a^{n-1}b + \dots + \binom{n}{n}b^n = \sum_{k=0}^{n} \binom{n}{k} a^{n-k} b^k`,
        reason: String.raw`The expansion always contains **$n + 1$** terms, and the exponents in every term sum to $(n - k) + k = n$.`,
      },
    ],
    keyProperties: [
      {
        title: 'Row sum equals 2ⁿ',
        formula: String.raw`\sum_{k=0}^{n} \binom{n}{k} = (1 + 1)^n = 2^n`,
        text: String.raw`Plugging **$a = 1$** and **$b = 1$** into the Binomial Theorem leaves **$2^n$** on the left and the pure sum of row $n$ on the right.`,
      },
      {
        title: 'Alternating sum equals 0',
        formula: String.raw`\sum_{k=0}^{n} (-1)^k \binom{n}{k} = (1 - 1)^n = 0 \quad (n \ge 1)`,
        text: String.raw`Plugging **$a = 1$** and **$b = -1$** proves that even-indexed and odd-indexed coefficients always share the same sum (**$2^{n-1}$** each).`,
      },
      {
        title: 'Difference expansion (a - b)ⁿ',
        formula: String.raw`(a - b)^n = \sum_{k=0}^{n} (-1)^k \binom{n}{k} a^{n-k} b^k`,
        text: String.raw`Signs alternate **$+, -, +, -, \dots$** because odd powers of $(-b)$ stay negative while even powers turn positive.`,
      },
      {
        title: 'Quick linear estimate for (1 + x)ⁿ',
        formula: String.raw`(1 + x)^n = 1 + nx + \binom{n}{2}x^2 + \dots + x^n`,
        text: String.raw`When $|x|$ is very small (such as **$1.01^5 = (1 + 0.01)^5$**), the first two terms $1 + nx = 1.05$ give a close fast approximation.`,
      },
    ],
    examples: [
      String.raw`Expand **$(x + 2)^4$** using row $4$ of Pascal’s triangle (**$1, 4, 6, 4, 1$**): $x^4 + 4x^3(2) + 6x^2(4) + 4x(8) + 16 = x^4 + 8x^3 + 24x^2 + 32x + 16$.`,
      String.raw`Find the coefficient of **$x^3$** in **$(2x - 1)^5$**: we need exponent $3$ on $2x$, so $5 - k = 3$ and **$k = 2$**. That term is $\binom{5}{2}(2x)^3(-1)^2 = 10 \cdot 8x^3 = 80x^3$, giving **$80$**.`,
    ],
    exercises: [
      {
        question: String.raw`Expand $(a - 1)^4$ and check your answer at $a = 3$.`,
        solution: String.raw`Using coefficients **$1, 4, 6, 4, 1$** with alternating signs gives **$(a - 1)^4 = a^4 - 4a^3 + 6a^2 - 4a + 1$**. Check at **$a = 3$**: $81 - 108 + 54 - 12 + 1 = 16 = (3 - 1)^4$.`,
      },
      {
        question: String.raw`Find the middle term of $(x + 1)^6$.`,
        solution: String.raw`There are **$6 + 1 = 7$** terms, so the middle one is the $4$-th term (**$k = 3$**): $\binom{6}{3} x^3 \cdot 1^3 = \frac{6 \cdot 5 \cdot 4}{6} x^3 = 20x^3$, so its coefficient is **$20$**.`,
      },
    ],
  },
  interactive: {
    type: 'binomial-theorem-lab',
    title: {
      bg: 'Развитие на (a + b)ⁿ и биномни тегла',
      en: 'Expansion of (a + b)ⁿ and binomial term weights',
    },
    intro: {
      bg: String.raw`Задай степента $n$ и стойностите на $a$ и $b$, за да видиш пълното развитие на $(a + b)^n$, приноса на всеки член $\binom{n}{k} a^{n-k} b^k$ и сумата на коефициентите $2^n$.`,
      en: String.raw`Adjust exponent $n$ and values $a, b$ to inspect the full expansion of $(a + b)^n$, the weight of each term $\binom{n}{k} a^{n-k} b^k$, and the coefficient sum $2^n$.`,
    },
  },
};
