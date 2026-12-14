// Lesson: Negative & Fractional Exponents and n-th Roots (BG + EN)
export default {
  meta: {
    id: 'integer-and-fractional-exponents',
    order: 2.2,
    year: 1360,
    yearLabel: { bg: 'ок. 1360 г.', en: 'c. 1360' },
    figure: { bg: 'Никол Орем', en: 'Nicole Oresme' },
    timelineNote: {
      bg: 'Френският мислител Никол Орем за първи път въвежда дробни степенни показатели и свързва коренуването със степенуването.',
      en: 'French scholar Nicole Oresme first introduces fractional exponents, unifying roots with powers.',
    },
    historyImage: {
      wikiTitle: 'Nicole_Oresme',
      caption: {
        bg: 'Никол Орем (ок. 1320 - 1382), първият математик, въвел дробни степенни показатели.',
        en: 'Nicole Oresme (c. 1320 - 1382), the first mathematician to introduce fractional exponents.',
      },
    },
    prerequisites: [
      'mathematics/arithmetic/real/powers-and-roots',
      'mathematics/arithmetic/real/square-roots-and-rationalization',
    ],
    next: [
      'mathematics/arithmetic/real/logarithms',
      'mathematics/algebra/elementary/exponential-and-logarithmic-equations',
    ],
  },
  bg: {
    title: 'Степени с отрицателен и рационален показател и корен n-ти',
    history: String.raw`Какво изобщо означават записите $2^0$, $5^{-2}$ или $8^{2/3}$, след като не можем да умножим едно число със себе си „минус два пъти“ или „две трети пъти“? Около **$1360$ г.** френският математик **Никол Орем** забелязва гениална идея: новите [[mathematics/arithmetic/real/powers-and-roots|степени]] трябва да се дефинират така, че **основното правило $a^p \cdot a^q = a^{p+q}$ да остане в сила за всички числа**. От това единствено изискване автоматично следват и нулевата, и отрицателната, и дробната степен!`,
    notation: [
      {
        symbol: String.raw`a^0 = 1 \quad (a \neq 0)`,
        meaning: String.raw`**Нулева степен**: всяко ненулево число на степен нула е равно на $1$.`,
      },
      {
        symbol: String.raw`a^{-n} = \frac{1}{a^n} \quad (a \neq 0)`,
        meaning: String.raw`**Отрицателен показател**: обръща основата в реципрочната ѝ дроб $\left(\frac{a}{b}\right)^{-n} = \left(\frac{b}{a}\right)^n$, но **не** сменя знака пред числото!`,
      },
      {
        symbol: String.raw`\sqrt[n]{a} = b \iff b^n = a`,
        meaning: String.raw`**Корен $n$-ти**: при четно $n$ изискваме $a \ge 0, b \ge 0$, а при нечетно $n$ съществува за всяко $a \in \mathbb{R}$ ($\sqrt[3]{-8} = -2$).`,
      },
      {
        symbol: String.raw`a^{\frac{m}{n}} = \sqrt[n]{a^m} = (\sqrt[n]{a})^m`,
        meaning: String.raw`**Рационален (дробен) показател** (за $a > 0, n \in \mathbb{N}$): числителят $m$ е степен, а знаменателят $n$ е показателят на корена.`,
      },
    ],
    axiomsAndDefinitions: String.raw`Основни правила за степени с цял и рационален показател и за корен $n$-ти:`,
    axiomsList: [
      String.raw`**Закон за събиране и изваждане на показателите**: $a^p \cdot a^q = a^{p+q}$ и $\frac{a^p}{a^q} = a^{p-q}$ важат за всички рационални $p, q \in \mathbb{Q}$ ($a > 0$).`,
      String.raw`**Степен на степен и произведение**: $(a^p)^q = a^{p \cdot q}$ и $(a \cdot b)^p = a^p \cdot b^p$.`,
      String.raw`**Четни и нечетни корени**: $\sqrt[2k]{a^{2k}} = |a|$ (задължителен модул!), докато $\sqrt[2k+1]{a^{2k+1}} = a$ запазва знака на $a$.`,
      String.raw`**Действия с радикали**: $\sqrt[n]{a} \cdot \sqrt[n]{b} = \sqrt[n]{ab}$, $\sqrt[m]{\sqrt[n]{a}} = \sqrt[mn]{a}$ и $\sqrt[nk]{a^{mk}} = \sqrt[n]{a^m}$ (при $a \ge 0$).`,
    ],
    theorem: String.raw`**Теорема (Единственост на разширението на степените)**: ако искаме законът $a^p \cdot a^q = a^{p+q}$ и $(a^p)^q = a^{pq}$ да важат за всяко $a > 0$ и всички $p, q \in \mathbb{Q}$, то единствените възможни стойности са $a^0 = 1$, $a^{-n} = \frac{1}{a^n}$ и $a^{m/n} = \sqrt[n]{a^m}$.`,
    proof: [
      {
        step: String.raw`**Стъпка 1 (Извеждане на $a^0 = 1$)**: прилагаме правилото за събиране на показателите при $q = 0$.`,
        formula: String.raw`a^n \cdot a^0 = a^{n+0} = a^n \implies a^0 = \frac{a^n}{a^n} = 1 \quad (a \neq 0)`,
        reason: String.raw`Единственото число, което при умножение с $a^n \neq 0$ дава $a^n$, е единицата.`,
      },
      {
        step: String.raw`**Стъпка 2 (Извеждане на $a^{-n} = \frac{1}{a^n}$)**: поставяме $p = n$ и $q = -n$ в закона за събиране на показателите.`,
        formula: String.raw`a^n \cdot a^{-n} = a^{n + (-n)} = a^0 = 1 \implies a^{-n} = \frac{1}{a^n}`,
        reason: String.raw`Отрицателната степен $a^{-n}$ е реципрочното число на $a^n$, а не отрицателно число!`,
      },
      {
        step: String.raw`**Стъпка 3 (Извеждане на $a^{1/n} = \sqrt[n]{a}$)**: повдигаме $a^{1/n}$ на $n$-та степен по правилото $(a^p)^q = a^{pq}$.`,
        formula: String.raw`\left(a^{1/n}\right)^n = a^{\frac{1}{n} \cdot n} = a^1 = a \implies a^{1/n} = \sqrt[n]{a} \quad (a > 0)`,
        reason: String.raw`Тъй като положителното число $a^{1/n}$, повдигнато на $n$-та степен, дава $a$, то по дефиниция е $\sqrt[n]{a}$.`,
      },
      {
        step: String.raw`**Стъпка 4 (Обща дробна степен $a^{m/n}$)**: записваме $\frac{m}{n} = \frac{1}{n} \cdot m$ и обединяваме степента с корена.`,
        formula: String.raw`a^{m/n} = \left(a^{1/n}\right)^m = (\sqrt[n]{a})^m = \sqrt[n]{a^m}`,
        reason: String.raw`В практиката почти винаги е по-лесно първо да коренуваме ($\sqrt[n]{a}$), а после да повдигнем на степен $m$.`,
      },
    ],
    keyProperties: [
      {
        title: 'Обръщане на дроб при минус',
        formula: String.raw`\left(\frac{a}{b}\right)^{-n} = \left(\frac{b}{a}\right)^n`,
        text: String.raw`Например $\left(\frac{2}{3}\right)^{-2} = \left(\frac{3}{2}\right)^2 = \frac{9}{4}$, като знакът на основата остава положителен.`,
      },
      {
        title: 'Първо корен, после степен',
        formula: String.raw`27^{2/3} = (\sqrt[3]{27})^2 = 3^2 = 9`,
        text: String.raw`Вместо да смяташ $27^2 = 729$ и да търсиш $\sqrt[3]{729}$, извади корена първо!`,
      },
      {
        title: 'Модул при четен корен',
        formula: String.raw`\sqrt[4]{(-3)^4} = |-3| = 3,\qquad \sqrt[3]{(-2)^3} = -2`,
        text: String.raw`Четният корен винаги връща неотрицателна стойност, докато нечетният запазва минуса.`,
      },
      {
        title: 'Привеждане към общ показател',
        formula: String.raw`\sqrt{2} \cdot \sqrt[3]{2} = 2^{1/2} \cdot 2^{1/3} = 2^{5/6} = \sqrt[6]{32}`,
        text: String.raw`Преминаването към дробни степени превръща трудни изрази с различни корени в обикновено събиране на дроби.`,
      },
    ],
    examples: [
      String.raw`**Отрицателен показател на дроб**: пресметни $2^{-3} + \left(\frac{3}{4}\right)^{-2} - (-5)^0$. Имаме $2^{-3} = \frac{1}{8}$, $\left(\frac{3}{4}\right)^{-2} = \frac{16}{9}$ и $(-5)^0 = 1$. Тогава $\frac{1}{8} + \frac{16}{9} - 1 = \frac{1}{8} + \frac{7}{9} = \frac{9 + 56}{72} = \mathbf{\frac{65}{72}}$.`,
      String.raw`**Пресмятане на дробна степен**: намери $16^{-3/4}$. Първо обръщаме заради минуса: $16^{-3/4} = \frac{1}{16^{3/4}}$. След това изваждаме четвъртия корен: $\sqrt[4]{16} = 2$, и повдигаме на куб: $2^3 = 8$. Отговор: **$\frac{1}{8}$**.`,
      String.raw`**Опростяване на корени с дробни степени**: опрости $\frac{\sqrt[3]{x^2} \cdot \sqrt{x}}{\sqrt[6]{x}}$ за $x > 0$. Записваме с дробни показатели: $x^{2/3} \cdot x^{1/2} : x^{1/6} = x^{\frac{4 + 3 - 1}{6}} = x^{6/6} = \mathbf{x}$.`,
    ],
    exercises: [
      {
        question: String.raw`Пресметни точната стойност на $81^{3/4} - 8^{-2/3} \cdot 4$.`,
        solution: String.raw`Имаме $81^{3/4} = (\sqrt[4]{81})^3 = 3^3 = 27$ и $8^{-2/3} = \frac{1}{(\sqrt[3]{8})^2} = \frac{1}{2^2} = \frac{1}{4}$. Тогава $27 - \frac{1}{4} \cdot 4 = 27 - 1 = \mathbf{26}$.`,
      },
      {
        question: String.raw`Опрости израза $\sqrt[4]{(-2)^4} + \sqrt[3]{-27} + 5^{-1} \cdot 10$.`,
        solution: String.raw`Пресмятаме всяко събираемо: $\sqrt[4]{(-2)^4} = |-2| = 2$, $\sqrt[3]{-27} = -3$ и $5^{-1} \cdot 10 = \frac{10}{5} = 2$. Сборът е $2 + (-3) + 2 = \mathbf{1}$.`,
      },
    ],
  },
  en: {
    title: 'Negative & Fractional Exponents and n-th Roots',
    history: String.raw`What could $2^0$, $5^{-2}$, or $8^{2/3}$ possibly mean when you cannot multiply a number by itself “minus two times” or “two-thirds of a time”? Around **$1360$**, French scholar **Nicole Oresme** discovered the guiding principle: new [[mathematics/arithmetic/real/powers-and-roots|exponents]] must be defined so that the **product law $a^p \cdot a^q = a^{p+q}$ stays true for every exponent**. From that single rule, zero, negative, and fractional powers follow automatically!`,
    notation: [
      {
        symbol: String.raw`a^0 = 1 \quad (a \neq 0)`,
        meaning: String.raw`**Zero exponent**: every nonzero number raised to the power $0$ equals $1$.`,
      },
      {
        symbol: String.raw`a^{-n} = \frac{1}{a^n} \quad (a \neq 0)`,
        meaning: String.raw`**Negative exponent**: flips the base to its reciprocal $\left(\frac{a}{b}\right)^{-n} = \left(\frac{b}{a}\right)^n$, without changing the sign of the base!`,
      },
      {
        symbol: String.raw`\sqrt[n]{a} = b \iff b^n = a`,
        meaning: String.raw`**$n$-th root**: for even $n$ we require $a \ge 0, b \ge 0$, while for odd $n$ it works for all real $a$ ($\sqrt[3]{-8} = -2$).`,
      },
      {
        symbol: String.raw`a^{\frac{m}{n}} = \sqrt[n]{a^m} = (\sqrt[n]{a})^m`,
        meaning: String.raw`**Rational exponent** (for $a > 0, n \in \mathbb{N}$): numerator $m$ is the power, and denominator $n$ is the root index.`,
      },
    ],
    axiomsAndDefinitions: String.raw`Core laws of integer and rational exponents and $n$-th roots:`,
    axiomsList: [
      String.raw`**Product & quotient laws**: $a^p \cdot a^q = a^{p+q}$ and $\frac{a^p}{a^q} = a^{p-q}$ hold for all rational $p, q \in \mathbb{Q}$ ($a > 0$).`,
      String.raw`**Power of a power & product**: $(a^p)^q = a^{pq}$ and $(ab)^p = a^p b^p$.`,
      String.raw`**Even vs. odd roots**: $\sqrt[2k]{a^{2k}} = |a|$ (absolute value required!), whereas $\sqrt[2k+1]{a^{2k+1}} = a$ preserves the sign.`,
      String.raw`**Radical rules**: $\sqrt[n]{a}\sqrt[n]{b} = \sqrt[n]{ab}$, $\sqrt[m]{\sqrt[n]{a}} = \sqrt[mn]{a}$, and $\sqrt[nk]{a^{mk}} = \sqrt[n]{a^m}$ for $a \ge 0$.`,
    ],
    theorem: String.raw`**Theorem (Uniqueness of Exponent Extensions)**: if $a^p \cdot a^q = a^{p+q}$ and $(a^p)^q = a^{pq}$ hold for all $a > 0$ and $p, q \in \mathbb{Q}$, then necessarily $a^0 = 1$, $a^{-n} = \frac{1}{a^n}$, and $a^{m/n} = \sqrt[n]{a^m}$.`,
    proof: [
      {
        step: String.raw`**Step 1 (Derive $a^0 = 1$)**: substitute $q = 0$ into the product rule.`,
        formula: String.raw`a^n \cdot a^0 = a^{n+0} = a^n \implies a^0 = \frac{a^n}{a^n} = 1 \quad (a \neq 0)`,
        reason: String.raw`The only number that leaves $a^n \neq 0$ unchanged under multiplication is $1$.`,
      },
      {
        step: String.raw`**Step 2 (Derive $a^{-n} = \frac{1}{a^n}$)**: set $p = n$ and $q = -n$ in the product rule.`,
        formula: String.raw`a^n \cdot a^{-n} = a^{n + (-n)} = a^0 = 1 \implies a^{-n} = \frac{1}{a^n}`,
        reason: String.raw`A negative exponent produces the reciprocal of $a^n$, not a negative number!`,
      },
      {
        step: String.raw`**Step 3 (Derive $a^{1/n} = \sqrt[n]{a}$)**: raise $a^{1/n}$ to the $n$-th power using $(a^p)^q = a^{pq}$.`,
        formula: String.raw`\left(a^{1/n}\right)^n = a^{\frac{1}{n} \cdot n} = a^1 = a \implies a^{1/n} = \sqrt[n]{a} \quad (a > 0)`,
        reason: String.raw`The unique positive number whose $n$-th power is $a$ is by definition $\sqrt[n]{a}$.`,
      },
      {
        step: String.raw`**Step 4 (General fractional exponent $a^{m/n}$)**: split $\frac{m}{n} = \frac{1}{n} \cdot m$.`,
        formula: String.raw`a^{m/n} = \left(a^{1/n}\right)^m = (\sqrt[n]{a})^m = \sqrt[n]{a^m}`,
        reason: String.raw`Taking the $n$-th root first keeps intermediate numbers small before raising to $m$.`,
      },
    ],
    keyProperties: [
      {
        title: 'Flipping fractions on negative powers',
        formula: String.raw`\left(\frac{a}{b}\right)^{-n} = \left(\frac{b}{a}\right)^n`,
        text: String.raw`For instance, $\left(\frac{2}{3}\right)^{-2} = \left(\frac{3}{2}\right)^2 = \frac{9}{4}$, which stays positive!`,
      },
      {
        title: 'Root first, power second',
        formula: String.raw`27^{2/3} = (\sqrt[3]{27})^2 = 3^2 = 9`,
        text: String.raw`Taking the cube root first avoids computing $27^2 = 729$.`,
      },
      {
        title: 'Absolute value for even roots',
        formula: String.raw`\sqrt[4]{(-3)^4} = |-3| = 3,\qquad \sqrt[3]{(-2)^3} = -2`,
        text: String.raw`Even roots are always non-negative, whereas odd roots keep the original sign.`,
      },
      {
        title: 'Combining mixed roots',
        formula: String.raw`\sqrt{2} \cdot \sqrt[3]{2} = 2^{1/2} \cdot 2^{1/3} = 2^{5/6} = \sqrt[6]{32}`,
        text: String.raw`Converting radicals to fractional powers turns root algebra into fraction addition.`,
      },
    ],
    examples: [
      String.raw`**Negative exponents**: evaluate $2^{-3} + \left(\frac{3}{4}\right)^{-2} - (-5)^0$. We get $\frac{1}{8} + \frac{16}{9} - 1 = \frac{1}{8} + \frac{7}{9} = \mathbf{\frac{65}{72}}$.`,
      String.raw`**Negative fractional power**: evaluate $16^{-3/4}$. Flip first: $\frac{1}{16^{3/4}}$. Since $\sqrt[4]{16} = 2$ and $2^3 = 8$, the answer is **$\frac{1}{8}$**.`,
      String.raw`**Simplifying radicals**: simplify $\frac{\sqrt[3]{x^2}\sqrt{x}}{\sqrt[6]{x}}$ for $x > 0$: $x^{2/3 + 1/2 - 1/6} = x^{6/6} = \mathbf{x}$.`,
    ],
    exercises: [
      {
        question: String.raw`Evaluate $81^{3/4} - 8^{-2/3} \cdot 4$.`,
        solution: String.raw`We have $81^{3/4} = 3^3 = 27$ and $8^{-2/3} = \frac{1}{2^2} = \frac{1}{4}$, so $27 - \frac{1}{4}\cdot 4 = \mathbf{26}$.`,
      },
      {
        question: String.raw`Simplify $\sqrt[4]{(-2)^4} + \sqrt[3]{-27} + 5^{-1} \cdot 10$.`,
        solution: String.raw`Each term evaluates to $2$, $-3$, and $2$, giving $2 - 3 + 2 = \mathbf{1}$.`,
      },
    ],
  },
  interactive: {
    type: 'fractional-exponents-lab',
    title: {
      bg: 'Лаборатория за отрицателни и дробни степени $a^{m/n}$',
      en: 'Negative & Fractional Exponents Lab $a^{m/n}$',
    },
    intro: {
      bg: 'Избери основа $a > 0$, числител $m$ (включително отрицателен или $0$) и корен $n$, за да видиш стъпка по стъпка преобразуването на $a^{m/n}$ в радикал и десетична стойност.',
      en: 'Choose base $a > 0$, numerator $m$ (including negative or $0$), and root index $n$ to see $a^{m/n}$ converted step by step into radical form and decimal value.',
    },
  },
};
