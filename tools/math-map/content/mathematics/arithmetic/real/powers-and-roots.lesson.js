// Lesson: Powers and Roots (BG + EN, complete rigorous foundation in clear literary prose)
export default {
  meta: {
    id: 'powers-and-roots',
    order: 2,
    year: 1637,
    yearLabel: { bg: '1637 г.', en: '1637' },
    figure: { bg: 'Рене Декарт', en: 'René Descartes' },
    timelineNote: {
      bg: 'В „Геометрия“ (1637 г.) Рене Декарт въвежда съвременния запис на степените с горен индекс, който обединява аритметиката и алгебрата.',
      en: 'In La Géométrie (1637), René Descartes establishes modern superscript exponent notation, uniting arithmetic with algebra.',
    },
    historyImage: {
      wikiTitle: 'René_Descartes',
      caption: {
        bg: 'Рене Декарт (1596 - 1650), въвел съвременния запис на степените aⁿ, 1637 г.',
        en: 'René Descartes (1596 - 1650), who introduced modern exponent notation aⁿ, 1637',
      },
    },
    prerequisites: [
      'mathematics/arithmetic/natural/addition-and-multiplication',
      'mathematics/arithmetic/integers/negative-numbers',
      'mathematics/arithmetic/real/irrational-numbers',
    ],
    next: ['mathematics/arithmetic/real/logarithms'],
  },
  bg: {
    title: 'Степени и корени',
    history: String.raw`Както [[mathematics/arithmetic/natural/addition-and-multiplication|умножението]] съкращава многократното събиране, така **степенуването** съкращава многократното умножение на едно и също число. Векове наред математиците изписвали степените с цели думи като „квадрат“ и „куб“, докато през **1637 г.** Рене Декарт в своята „Геометрия“ налага ясния съвременен запис с горен индекс **$a^n$**. Този запис позволява веднага да разширим степените от естествени към нулеви, [[mathematics/arithmetic/integers/negative-numbers|отрицателни]] и дробни показатели, свързвайки степените с **корените**.`,
    notation: [
      {
        symbol: String.raw`a^n`,
        meaning: String.raw`**Степен** с **основа $a$** и **показател $n$**. Когато $n$ е естествено число, означава произведение от **$n$** равни множителя $a$.`,
      },
      {
        symbol: String.raw`a^0 = 1`,
        meaning: String.raw`**Нулева степен** на всяко ненулево число $a \neq 0$, определена да бъде **$1$**, за да се запази законът за степените.`,
      },
      {
        symbol: String.raw`a^{-n}`,
        meaning: String.raw`**Отрицателна степен** на $a \neq 0$, равна на реципрочната стойност **$\frac{1}{a^n}$**.`,
      },
      {
        symbol: String.raw`\sqrt[n]{a}`,
        meaning: String.raw`**Корен $n$-ти** от $a$: числото $x$, чиято $n$-та степен е равна на $a$ ($x^n = a$). При $n = 2$ пишем кратко $\sqrt{a}$ (**квадратен корен**).`,
      },
      {
        symbol: String.raw`a^{1/n}`,
        meaning: String.raw`**Дробен показател** за $a > 0$, който е друг запис на $n$-тия корен $\sqrt[n]{a}$.`,
      },
      {
        symbol: String.raw`m, n \in \mathbb{Z}`,
        meaning: String.raw`Знакът $\in$ се чете **„принадлежи на“**, а $\mathbb{Z}$ е множеството на **целите числа**: показателите $m$ и $n$ могат да бъдат произволни цели числа (положителни, нула или отрицателни).`,
      },
    ],
    axiomsAndDefinitions: String.raw`Степенуването тръгва от повторно [[mathematics/arithmetic/natural/addition-and-multiplication|умножение]] и се разширява стъпка по стъпка към нулеви, отрицателни и [[mathematics/arithmetic/rational/fractions|дробни]] показатели така, че всички закони да останат непроменени:`,
    axiomsList: [
      String.raw`**Естествен показател ($n \ge 1$)**: дефинираме $a^n = \underbrace{a \cdot a \cdot \dots \cdot a}_{n \text{ пъти}}$ (умножаваме $a$ само по себе си $n$ пъти).`,
      String.raw`**Нулев показател ($a \neq 0$)**: полагаме **$a^0 = 1$**, защото делението на $a^1$ на $a$ дава **$1$**.`,
      String.raw`**Отрицателен показател ($a \neq 0$)**: за всяко естествено $k$ полагаме **$a^{-k} = \frac{1}{a^k}$**, така че всяка стъпка надолу по показателя дели резултата на $a$.`,
      String.raw`**Коренуване**: обратно действие на степенуването. За $a \ge 0$ и $n \ge 2$ пишем **$x = \sqrt[n]{a}$** (или $a^{1/n}$), когато $x \ge 0$ и **$x^n = a$** (за някои $a$ резултатът е [[mathematics/arithmetic/real/irrational-numbers|ирационално число]]).`,
    ],
    theorem: String.raw`За всяко ненулево реално число $a \neq 0$ и произволни цели показатели $m$ и $n$ важат **законите за степените**: $a^m \cdot a^n = a^{m+n}$, $\frac{a^m}{a^n} = a^{m-n}$ и $(a^m)^n = a^{m \cdot n}$.`,
    proof: [
      {
        step: String.raw`Първо проверяваме **умножението** за положителни цели показатели $m, n \ge 1$, като просто преброим множителите $a$.`,
        formula: String.raw`a^m \cdot a^n = (\underbrace{a \cdots a}_{m}) \cdot (\underbrace{a \cdots a}_{n}) = \underbrace{a \cdots a}_{m+n} = a^{m+n}`,
        reason: String.raw`По [[mathematics/arithmetic/natural/addition-and-multiplication|съдружителния закон]] за умножението можем да обединим двете групи множители в една верига с общо **$m + n$** копия на $a$.`,
      },
      {
        step: String.raw`Проверяваме **делението** $\frac{a^m}{a^n}$ чрез съкращаване на общи множители.`,
        formula: String.raw`\frac{a^m}{a^n} = a^{m-n} \qquad (a \neq 0)`,
        reason: String.raw`Ако $m > n$, съкращаваме $n$ множителя $a$ и остават **$m - n$** отгоре. Ако $m = n$, получаваме **$1 = a^0$**. Ако $m < n$, в знаменателя остават $n - m$ множителя, което по дефиниция е $\frac{1}{a^{n-m}} = a^{m-n}$.`,
      },
      {
        step: String.raw`Уверяваме се, че законът $a^m \cdot a^n = a^{m+n}$ важи и при **отрицателни показатели**.`,
        formula: String.raw`a^m \cdot a^{-k} = a^m \cdot \frac{1}{a^k} = \frac{a^m}{a^k} = a^{m-k} = a^{m + (-k)}`,
        reason: String.raw`Благодарение на определенията **$a^0 = 1$** и **$a^{-k} = \frac{1}{a^k}$** умножението с отрицателна степен се свежда точно до делението от предходната стъпка.`,
      },
      {
        step: String.raw`Накрая извеждаме **степен на степен** $(a^m)^n = a^{m \cdot n}$.`,
        formula: String.raw`(a^m)^n = \underbrace{a^m \cdot a^m \cdots a^m}_{n \text{ пъти}} = a^{\overbrace{m + m + \dots + m}^{n \text{ пъти}}} = a^{m \cdot n}`,
        reason: String.raw`Прилагаме многократно закона за умножение на степени: показателите се събират $n$ пъти, което дава **$m \cdot n$**. При отрицателно $n = -k$ взимаме реципрочната стойност $\frac{1}{(a^m)^k} = \frac{1}{a^{mk}} = a^{-mk}$.`,
      },
    ],
    keyProperties: [
      {
        title: 'Степен на произведение и частно',
        formula: String.raw`(a \cdot b)^n = a^n \cdot b^n, \qquad \left(\frac{a}{b}\right)^n = \frac{a^n}{b^n} \quad (b \neq 0)`,
        text: String.raw`Степенуването се разпределя върху умножението и делението, но **не** и върху събирането: $(a + b)^2 \neq a^2 + b^2$ за ненулеви $a$ и $b$.`,
      },
      {
        title: 'Защо нулевата степен е 1',
        formula: String.raw`a^3 \xrightarrow{:a} a^2 \xrightarrow{:a} a^1 \xrightarrow{:a} a^0 = 1 \xrightarrow{:a} a^{-1} = \frac{1}{a}`,
        text: String.raw`Намаляването на показателя с **$1$** винаги дели стойността на основата $a$. От $a^1 = a$ следва **$a^0 = \frac{a}{a} = 1$**.`,
      },
      {
        title: 'Корените като дробни степени',
        formula: String.raw`\left(a^{1/n}\right)^n = a^{n/n} = a^1 = a \implies a^{1/n} = \sqrt[n]{a}`,
        text: String.raw`За да важи законът $(a^m)^n = a^{mn}$ и при дробни показатели, числото $a^{1/2}$ трябва да удовлетворява $(a^{1/2})^2 = a$, следователно е точно **$\sqrt{a}$**.`,
      },
      {
        title: 'Умножение на квадратни корени',
        formula: String.raw`\sqrt{a \cdot b} = \sqrt{a} \cdot \sqrt{b} \qquad (a \ge 0, \quad b \ge 0)`,
        text: String.raw`Корен от произведение е произведение от корените, което позволява да опростяваме изрази като **$\sqrt{18} = \sqrt{9 \cdot 2} = 3\sqrt{2}$**.`,
      },
    ],
    examples: [
      String.raw`Пресмятаме $2^3 \cdot 2^{-1}$. Събираме показателите: $2^{3 + (-1)} = 2^2 =$ **$4$**, което съвпада с $8 \cdot \frac{1}{2} = 4$.`,
      String.raw`Опростяваме $\sqrt{50} = \sqrt{25 \cdot 2} = \sqrt{25} \cdot \sqrt{2} =$ **$5\sqrt{2}$**.`,
    ],
    exercises: [
      {
        question: String.raw`Пресметни стойността на израза $\frac{3^5 \cdot 3^{-2}}{3^4}$ и запиши отговора като обикновена дроб.`,
        solution: String.raw`В числителя събираме показателите: $3^{5 + (-2)} = 3^3$. След деление на $3^4$ изваждаме показателите: $3^{3 - 4} = 3^{-1} =$ **$\frac{1}{3}$**.`,
      },
      {
        question: String.raw`Намери стойността на $\sqrt[3]{27} + 16^{1/2} - 5^0$.`,
        solution: String.raw`Имаме $\sqrt[3]{27} = 3$ (понеже $3^3 = 27$), $16^{1/2} = \sqrt{16} = 4$ и $5^0 = 1$. Резултатът е $3 + 4 - 1 =$ **$6$**.`,
      },
    ],
  },
  en: {
    title: 'Powers and Roots',
    history: String.raw`Just as [[mathematics/arithmetic/natural/addition-and-multiplication|multiplication]] condenses repeated addition, **exponentiation** condenses repeated multiplication of the same number. For centuries mathematicians wrote powers out in words such as "square" and "cube", until René Descartes popularized clean superscript notation **$a^n$** in his **1637** treatise La Géométrie. That notation made it natural to extend exponents to zero, [[mathematics/arithmetic/integers/negative-numbers|negative integers]], and fractions, uniting **powers** and **roots** under one set of laws.`,
    notation: [
      {
        symbol: String.raw`a^n`,
        meaning: String.raw`A **power** with **base $a$** and **exponent $n$**. When $n$ is a natural number, it multiplies **$n$** copies of $a$ together.`,
      },
      {
        symbol: String.raw`a^0 = 1`,
        meaning: String.raw`The **zero power** of any nonzero base $a \neq 0$, defined as **$1$** so the exponent laws remain unbroken.`,
      },
      {
        symbol: String.raw`a^{-n}`,
        meaning: String.raw`A **negative exponent** for $a \neq 0$, equal to the reciprocal **$\frac{1}{a^n}$**.`,
      },
      {
        symbol: String.raw`\sqrt[n]{a}`,
        meaning: String.raw`The **$n$-th root** of $a$: the number $x$ whose $n$-th power equals $a$ ($x^n = a$). For $n = 2$ we write $\sqrt{a}$ (**square root**).`,
      },
      {
        symbol: String.raw`a^{1/n}`,
        meaning: String.raw`**Fractional exponent** notation for $a > 0$, representing the $n$-th root $\sqrt[n]{a}$.`,
      },
      {
        symbol: String.raw`m, n \in \mathbb{Z}`,
        meaning: String.raw`The symbol $\in$ reads **"belongs to"** and $\mathbb{Z}$ is the set of **integers**: exponents $m$ and $n$ may be positive, zero, or negative integers.`,
      },
    ],
    axiomsAndDefinitions: String.raw`Exponentiation starts with repeated [[mathematics/arithmetic/natural/addition-and-multiplication|multiplication]] and extends step by step to zero, negative, and [[mathematics/arithmetic/rational/fractions|fractional]] exponents while preserving every arithmetic law:`,
    axiomsList: [
      String.raw`**Positive integer exponent ($n \ge 1$)**: define $a^n = \underbrace{a \cdot a \cdot \dots \cdot a}_{n \text{ copies}}$.`,
      String.raw`**Zero exponent ($a \neq 0$)**: define **$a^0 = 1$**, because dividing $a^1$ by $a$ yields **$1$**.`,
      String.raw`**Negative exponent ($a \neq 0$)**: for any positive integer $k$, define **$a^{-k} = \frac{1}{a^k}$**, so each step down in the exponent divides the value by $a$.`,
      String.raw`**Roots**: taking roots reverses raising to a power. For $a \ge 0$ and $n \ge 2$, **$x = \sqrt[n]{a}$** (or $a^{1/n}$) means $x \ge 0$ and **$x^n = a$** (for many inputs $x$ is an [[mathematics/arithmetic/real/irrational-numbers|irrational number]]).`,
    ],
    theorem: String.raw`For any nonzero real number $a \neq 0$ and any integer exponents $m$ and $n$, the **exponent laws** hold: $a^m \cdot a^n = a^{m+n}$, $\frac{a^m}{a^n} = a^{m-n}$, and $(a^m)^n = a^{m \cdot n}$.`,
    proof: [
      {
        step: String.raw`First verify **multiplication** for positive integer exponents $m, n \ge 1$ by counting factors.`,
        formula: String.raw`a^m \cdot a^n = (\underbrace{a \cdots a}_{m}) \cdot (\underbrace{a \cdots a}_{n}) = \underbrace{a \cdots a}_{m+n} = a^{m+n}`,
        reason: String.raw`By the [[mathematics/arithmetic/natural/addition-and-multiplication|associative law]] of multiplication, joining a chain of $m$ copies of $a$ with $n$ copies gives a single product of **$m + n$** copies.`,
      },
      {
        step: String.raw`Verify **division** $\frac{a^m}{a^n}$ by canceling shared factors of $a$.`,
        formula: String.raw`\frac{a^m}{a^n} = a^{m-n} \qquad (a \neq 0)`,
        reason: String.raw`If $m > n$, canceling $n$ copies leaves **$m - n$** factors on top. If $m = n$, we get **$1 = a^0$**. If $m < n$, $n - m$ copies remain in the denominator, which by definition is $\frac{1}{a^{n-m}} = a^{m-n}$.`,
      },
      {
        step: String.raw`Confirm that $a^m \cdot a^n = a^{m+n}$ extends cleanly to **negative exponents**.`,
        formula: String.raw`a^m \cdot a^{-k} = a^m \cdot \frac{1}{a^k} = \frac{a^m}{a^k} = a^{m-k} = a^{m + (-k)}`,
        reason: String.raw`Because **$a^0 = 1$** and **$a^{-k} = \frac{1}{a^k}$**, multiplying by a negative power reduces directly to the division law just proved.`,
      },
      {
        step: String.raw`Finally, deduce the **power-of-a-power** law $(a^m)^n = a^{m \cdot n}$.`,
        formula: String.raw`(a^m)^n = \underbrace{a^m \cdot a^m \cdots a^m}_{n \text{ copies}} = a^{\overbrace{m + m + \dots + m}^{n \text{ copies}}} = a^{m \cdot n}`,
        reason: String.raw`Applying the product law repeatedly adds $m$ to itself $n$ times, giving **$m \cdot n$**. When $n = -k$ is negative, taking the reciprocal gives $\frac{1}{(a^m)^k} = \frac{1}{a^{mk}} = a^{-mk}$.`,
      },
    ],
    keyProperties: [
      {
        title: 'Power of a product and quotient',
        formula: String.raw`(a \cdot b)^n = a^n \cdot b^n, \qquad \left(\frac{a}{b}\right)^n = \frac{a^n}{b^n} \quad (b \neq 0)`,
        text: String.raw`Exponents distribute over multiplication and division, but **not** over addition: $(a + b)^2 \neq a^2 + b^2$ for nonzero $a$ and $b$.`,
      },
      {
        title: 'Why the zero power equals 1',
        formula: String.raw`a^3 \xrightarrow{:a} a^2 \xrightarrow{:a} a^1 \xrightarrow{:a} a^0 = 1 \xrightarrow{:a} a^{-1} = \frac{1}{a}`,
        text: String.raw`Decreasing the exponent by **$1$** always divides by the base $a$. Stepping down from $a^1 = a$ forces **$a^0 = \frac{a}{a} = 1$**.`,
      },
      {
        title: 'Roots as fractional exponents',
        formula: String.raw`\left(a^{1/n}\right)^n = a^{n/n} = a^1 = a \implies a^{1/n} = \sqrt[n]{a}`,
        text: String.raw`For $(a^m)^n = a^{mn}$ to stay true with fractions, $a^{1/2}$ must satisfy $(a^{1/2})^2 = a$, so it must equal **$\sqrt{a}$**.`,
      },
      {
        title: 'Product rule for square roots',
        formula: String.raw`\sqrt{a \cdot b} = \sqrt{a} \cdot \sqrt{b} \qquad (a \ge 0, \quad b \ge 0)`,
        text: String.raw`The square root of a product splits into the product of square roots, simplifying expressions like **$\sqrt{18} = \sqrt{9 \cdot 2} = 3\sqrt{2}$**.`,
      },
    ],
    examples: [
      String.raw`Compute $2^3 \cdot 2^{-1}$ by adding exponents: $2^{3 + (-1)} = 2^2 =$ **$4$**, matching $8 \cdot \frac{1}{2} = 4$.`,
      String.raw`Simplify $\sqrt{50} = \sqrt{25 \cdot 2} = \sqrt{25} \cdot \sqrt{2} =$ **$5\sqrt{2}$**.`,
    ],
    exercises: [
      {
        question: String.raw`Evaluate $\frac{3^5 \cdot 3^{-2}}{3^4}$ and write the answer as a simplified fraction.`,
        solution: String.raw`In the numerator, $3^{5 + (-2)} = 3^3$. Dividing by $3^4$ subtracts exponents: $3^{3 - 4} = 3^{-1} =$ **$\frac{1}{3}$**.`,
      },
      {
        question: String.raw`Find the exact value of $\sqrt[3]{27} + 16^{1/2} - 5^0$.`,
        solution: String.raw`We have $\sqrt[3]{27} = 3$ (since $3^3 = 27$), $16^{1/2} = \sqrt{16} = 4$, and $5^0 = 1$, giving $3 + 4 - 1 =$ **$6$**.`,
      },
    ],
  },
  interactive: {
    type: 'power-ladder',
    title: {
      bg: 'Стълбица на степените и закон за показателите',
      en: 'Power ladder and the integer exponent law',
    },
    intro: {
      bg: String.raw`Избери основа $a$ и цели показатели $m$ и $n$, за да провериш закона $a^m \cdot a^n = a^{m+n}$ и да проследиш как всяка стъпка надолу по стълбицата дели на $a$.`,
      en: String.raw`Choose base $a$ and integer exponents $m$ and $n$ to test $a^m \cdot a^n = a^{m+n}$ and watch how each step down the ladder divides by $a$.`,
    },
  },
};
