// Lesson: Polynomial Division, Bezout's Theorem, and Horner's Method (BG + EN, sequential natural language, cross-links, bold key terms)
export default {
  meta: {
    id: 'polynomial-roots-bezout-and-horner',
    order: 2.2,
    year: 1764,
    yearLabel: { bg: '1764 г.', en: '1764' },
    figure: { bg: 'Етиен Безу', en: 'Étienne Bézout' },
    timelineNote: {
      bg: 'Етиен Безу систематизира делимостта и корените на полиноми, а по-късно схемата на Хорнер превръща делението на (x - c) в светкавичен табличен алгоритъм.',
      en: 'Étienne Bézout systematizes polynomial divisibility and roots, while Horner’s method turns division by (x - c) into a rapid synthetic table algorithm.',
    },
    historyImage: {
      wikiTitle: 'Étienne_Bézout',
      caption: {
        bg: 'Етиен Безу (1730 - 1783), автор на теоремата за остатъка при деление на полином на линеен множител',
        en: 'Étienne Bézout (1730 - 1783), author of the polynomial remainder theorem for linear divisors',
      },
    },
    prerequisites: [
      'mathematics/algebra/elementary/polynomials-and-identities',
      'mathematics/algebra/elementary/quadratic-equations',
      'mathematics/arithmetic/natural/division-with-remainder',
    ],
    next: [
      'mathematics/algebra/elementary/rational-and-radical-equations',
      'mathematics/algebra/elementary/complex-numbers',
    ],
  },
  bg: {
    title: 'Деление на полиноми, теорема на Безу и схема на Хорнер',
    history: String.raw`За [[mathematics/algebra/elementary/quadratic-equations|квадратни уравнения]] от втора степен имаме дискриминантата. Но как да намерим корените на [[mathematics/algebra/elementary/polynomials-and-identities|многочлен]] от трета, четвърта или пета степен? Точно както при [[mathematics/arithmetic/natural/division-with-remainder|делението с остатък на числа]], многочлените също могат да се делят с частно и остатък. През **1764 г.** френският математик Етиен Безу доказва, че остатъкът от делението на многочлена $P(x)$ на $(x - c)$ е равен направо на стойността **$P(c)$**. А през **1819 г.** Уилям Хорнер описва бърза таблица (**схема на Хорнер**), с която само за няколко събирания и умножения разделяме на $(x - c)$ и сваляме степента на задачата.`,
    notation: [
      {
        symbol: String.raw`P(x)`,
        meaning: String.raw`Многочлен (полином) от $x$, подреден по намаляващи степени: $P(x) = a_n x^n + a_{n-1} x^{n-1} + \dots + a_1 x + a_0$ (с коефициенти $a_n, \dots, a_0$).`,
      },
      {
        symbol: String.raw`c`,
        meaning: String.raw`Конкретно число, което проверяваме дали е корен на $P(x)$, като делим на скобата $(x - c)$.`,
      },
      {
        symbol: String.raw`Q(x)`,
        meaning: String.raw`**Частното** при делението на $P(x)$ на $(x - c)$, многочлен със степен с **$1$ по-ниска** (ако $P$ е от $3$-та степен, $Q$ е от $2$-ра).`,
      },
      {
        symbol: String.raw`R`,
        meaning: String.raw`**Остатъкът** от делението на $P(x)$ на $(x - c)$. Понеже делим на многочлен от $1$-ва степен, остатъкът $R$ винаги е обикновено число (без $x$).`,
      },
      {
        symbol: String.raw`b_k`,
        meaning: String.raw`Числата в долния ред на **таблицата на Хорнер**: всяко следващо се намира по правилото $b_k = a_k + c \cdot b_{k+1}$, като $b_n, \dots, b_1$ са коефициентите на $Q(x)$, а последното $b_0$ е остатъкът $R$.`,
      },
    ],
    axiomsAndDefinitions: String.raw`Делението на многочлени работи на същия принцип като [[mathematics/arithmetic/natural/division-with-remainder|делението на цели числа с остатък]]:`,
    axiomsList: [
      String.raw`**Равенство за деление с остатък**: за всеки многочлен $P(x)$ и число $c$ съществуват единствено частно $Q(x)$ и числов остатък $R$, така че **$P(x) = (x - c)\,Q(x) + R$**.`,
      String.raw`**Кога остатъкът е число**: при деление на числа остатъкът е по-малък от делителя, при многочлени степента на остатъка е по-малка от степента на делителя $(x - c)$, която е $1$, тоест остатъкът има степен $0$ (константа).`,
      String.raw`**Делимост без остатък**: казваме, че $(x - c)$ дели точно $P(x)$, когато **$R = 0$**, тоест $P(x) = (x - c)\,Q(x)$.`,
      String.raw`**Как работи таблицата на Хорнер**: записваме коефициентите $a_n, a_{n-1}, \dots, a_0$ в един ред. Спускаме $b_n = a_n$, а всяко следващо число получаваме, като умножим предишното получено число по $c$ и го съберем с коефициента над него.`,
    ],
    theorem: String.raw`**Теорема на Безу и схема на Хорнер**: за всеки многочлен $P(x) = \sum_{k=0}^{n} a_k x^k$ и число $c$ остатъкът от делението на $P(x)$ на $(x - c)$ е равен на **$R = P(c)$** ( тоест $c$ е корен точно когато $P(x)$ се дели на $(x - c)$), а коефициентите на частното $Q(x) = \sum_{k=1}^{n} b_k x^{k-1}$ и остатъкът $R = b_0$ се пресмятат чрез **$b_n = a_n$** и **$b_k = a_k + c\,b_{k+1}$**.`,
    proof: [
      {
        step: String.raw`Първо доказваме **теоремата на Безу**. Записваме равенството за деление на $P(x)$ на линейния делител $(x - c)$ с частно $Q(x)$ и числов остатък $R$.`,
        formula: String.raw`P(x) = (x - c)\,Q(x) + R`,
        reason: String.raw`Това равенство е тъждество, то е вярно за всяка числова стойност, която поставим на мястото на $x$.`,
      },
      {
        step: String.raw`Заместваме **$x = c$** навсякъде в равенството.`,
        formula: String.raw`P(c) = (c - c)\,Q(c) + R = 0 \cdot Q(c) + R = R`,
        reason: String.raw`Първата скоба $(c - c)$ става нула и поглъща цялото произведение $0 \cdot Q(c) = 0$. Така остава точно **$R = P(c)$**. В частност $c$ е корен ($P(c) = 0$) **тогава и само тогава**, когато $R = 0$, тоест $P(x)$ се дели на $(x - c)$.`,
      },
      {
        step: String.raw`Сега проверяваме **схемата на Хорнер**. Вземаме многочлена $Q(x) = b_n x^{n-1} + b_{n-1} x^{n-2} + \dots + b_1$ и разкриваме израза $(x - c)\,Q(x) + b_0$.`,
        formula: String.raw`(x - c)\sum_{k=1}^{n} b_k x^{k-1} + b_0 = b_n x^n + \sum_{k=1}^{n-1} (b_k - c\,b_{k+1}) x^k + (b_0 - c\,b_1)`,
        reason: String.raw`Когато умножим $Q(x)$ веднъж по $x$ (което качва степените с $1$) и веднъж по $-c$, пред всяка степен $x^k$ се събират членът $b_k$ (от $x \cdot b_k x^{k-1}$) и членът $-c\,b_{k+1}$ (от $-c \cdot b_{k+1} x^k$).`,
      },
      {
        step: String.raw`За да съвпада този резултат с $P(x) = a_n x^n + a_{n-1} x^{n-1} + \dots + a_0$, приравняваме коефициентите пред всяка еднаква степен на $x$.`,
        formula: String.raw`b_n = a_n,\quad b_k - c\,b_{k+1} = a_k \implies b_k = a_k + c\,b_{k+1},\quad R = b_0 = P(c)`,
        reason: String.raw`Прехвърлянето на $-c\,b_{k+1}$ отдясно веднага дава правилото на Хорнер **$b_k = a_k + c\,b_{k+1}$** за всяко $k$ от $n - 1$ надолу до $0$, а последната получена стойност $b_0$ е точният остатък $R = P(c)$.`,
      },
    ],
    keyProperties: [
      {
        title: 'Сваляне на степента при намерен корен',
        formula: String.raw`P(c) = 0 \implies P(x) = (x - c)\,Q(x)`,
        text: String.raw`Щом намерим един корен $c$ на кубичен многочлен, редът на Хорнер веднага ни дава **квадратния** многочлен $Q(x)$, който вече решаваме с дискриминантата от [[mathematics/algebra/elementary/quadratic-equations|квадратните уравнения]].`,
      },
      {
        title: 'Къде да търсим цели или дробни корени',
        formula: String.raw`c = \pm \frac{p}{q}, \quad p \mid a_0,\quad q \mid a_n`,
        text: String.raw`Ако $P(x)$ има цели коефициенти, всеки рационален корен $\frac{p}{q}$ (несъкратима дроб) има числител $p$, делящ свободния член **$a_0$**, и знаменател $q$, делящ старшия коефициент **$a_n$**. При $a_n = 1$ проверяваме само целите делители на $a_0$.`,
      },
      {
        title: 'Формули на Виет за 3-та степен',
        formula: String.raw`x_1 + x_2 + x_3 = -\frac{a_2}{a_3},\quad x_1 x_2 x_3 = -\frac{a_0}{a_3}`,
        text: String.raw`Коефициентите на кубичния многочлен крият сбора и произведението на трите корена, много удобна бърза проверка след разлагане.`,
      },
      {
        title: 'Вложеният запис за бързо смятане',
        formula: String.raw`((a_3 c + a_2)c + a_1)c + a_0`,
        text: String.raw`Таблицата на Хорнер прави само **$n$** умножения и **$n$** събирания, без да повдига $c$ на високи степени $c^2, c^3, \dots, c^n$, затова се използва и в компютрите.`,
      },
    ],
    examples: [
      String.raw`Разлагаме **$P(x) = x^3 - 6x^2 + 11x - 6$**. Целите делители на $-6$ са $\pm 1, \pm 2, \pm 3, \pm 6$. Пробваме **$c = 1$** по Хорнер с коефициентите $1, -6, 11, -6$: спускаме $1$, после $-6 + 1 \cdot 1 = -5$, после $11 + 1 \cdot (-5) = 6$, накрая $-6 + 1 \cdot 6 = \mathbf{0}$. Остатъкът е $0$, тоест **$P(x) = (x - 1)(x^2 - 5x + 6) = (x - 1)(x - 2)(x - 3)$**.`,
      String.raw`Намираме остатъка от делението на **$P(x) = 2x^3 - 3x^2 + 4x - 5$** на **$(x - 2)$**. По теоремата на Безу $R = P(2) = 2 \cdot 8 - 3 \cdot 4 + 4 \cdot 2 - 5 = 16 - 12 + 8 - 5 = \mathbf{7}$. По Хорнер ($c = 2$): $2 \to (-3 + 4 = 1) \to (4 + 2 = 6) \to (-5 + 12 = \mathbf{7})$, тоест частното е **$Q(x) = 2x^2 + x + 6$** с остатък **$7$**.`,
    ],
    exercises: [
      {
        question: String.raw`Чрез схемата на Хорнер раздели $P(x) = x^3 - 2x^2 - 5x + 6$ на $(x - 3)$ и разложи полинома докрай.`,
        solution: String.raw`Коефициентите са **$1, -2, -5, 6$** при **$c = 3$**: спускаме $b_3 = 1$, после $b_2 = -2 + 3 \cdot 1 = 1$, $b_1 = -5 + 3 \cdot 1 = -2$, $R = 6 + 3 \cdot (-2) = \mathbf{0}$. Тоест $P(x) = (x - 3)(x^2 + x - 2)$. Решаваме $x^2 + x - 2 = 0$ ($x_1 = 1, x_2 = -2$) и получаваме **$P(x) = (x - 3)(x + 2)(x - 1)$**.`,
      },
      {
        question: String.raw`Намери числото $m$, така че $P(x) = x^3 + mx^2 - 4x + 4$ да се дели без остатък на $(x + 2)$.`,
        solution: String.raw`Записваме $(x + 2) = (x - (-2))$, тоест **$c = -2$**. По теоремата на Безу делимост без остатък има точно при $P(-2) = 0$. Заместваме: $(-2)^3 + m(-2)^2 - 4(-2) + 4 = -8 + 4m + 8 + 4 = 4m + 4 = 0$, откъдето **$m = -1$**.`,
      },
    ],
  },
  en: {
    title: 'Polynomial Division, Bézout’s Theorem, and Horner’s Method',
    history: String.raw`For second-degree [[mathematics/algebra/elementary/quadratic-equations|quadratic equations]], we have the discriminant. What about a [[mathematics/algebra/elementary/polynomials-and-identities|polynomial]] of degree $3$, $4$, or $5$? Just like [[mathematics/arithmetic/natural/division-with-remainder|integer division with remainder]], polynomials divide with a quotient and a remainder. In **1764**, French mathematician Étienne Bézout proved that dividing $P(x)$ by $(x - c)$ always leaves remainder **$P(c)$**. In **1819**, William Horner popularized a fast synthetic table (**Horner’s method**) that divides by $(x - c)$ in a single row of additions and multiplications, stepping down the degree of the equation.`,
    notation: [
      {
        symbol: String.raw`P(x)`,
        meaning: String.raw`A **polynomial** in $x$, written from highest power down: $P(x) = a_n x^n + a_{n-1} x^{n-1} + \dots + a_1 x + a_0$ with coefficients $a_n, \dots, a_0$.`,
      },
      {
        symbol: String.raw`c`,
        meaning: String.raw`A test number checked as a candidate root by dividing $P(x)$ by $(x - c)$.`,
      },
      {
        symbol: String.raw`Q(x)`,
        meaning: String.raw`The **quotient** when $P(x)$ is divided by $(x - c)$, a polynomial of degree **$1$ lower** (if $P$ is cubic, $Q$ is quadratic).`,
      },
      {
        symbol: String.raw`R`,
        meaning: String.raw`The **remainder** upon dividing $P(x)$ by $(x - c)$. Because the divisor $(x - c)$ has degree $1$, $R$ is always a plain number (degree $0$).`,
      },
      {
        symbol: String.raw`b_k`,
        meaning: String.raw`Entries of the bottom row in **Horner’s table**, built left to right via $b_k = a_k + c \cdot b_{k+1}$: $b_n, \dots, b_1$ are the coefficients of $Q(x)$, and the final number $b_0$ is $R$.`,
      },
    ],
    axiomsAndDefinitions: String.raw`Dividing polynomials works in direct parallel to [[mathematics/arithmetic/natural/division-with-remainder|dividing integers with remainder]]:`,
    axiomsList: [
      String.raw`**Division identity**: for every polynomial $P(x)$ and number $c$, there exist a unique quotient $Q(x)$ and number $R$ satisfying **$P(x) = (x - c)\,Q(x) + R$**.`,
      String.raw`**Why the remainder is a number**: for integers, the remainder is smaller than the divisor, for polynomials, the remainder’s degree is strictly smaller than $\deg(x - c) = 1$, forcing $R$ to be a constant number.`,
      String.raw`**Exact divisibility**: $(x - c)$ divides $P(x)$ evenly precisely when **$R = 0$**, i.e., $P(x) = (x - c)\,Q(x)$.`,
      String.raw`**How Horner’s table works**: list the coefficients $a_n, a_{n-1}, \dots, a_0$ across the top. Drop $b_n = a_n$ down, then build each next entry by multiplying the previous bottom number by $c$ and adding the coefficient above.`,
    ],
    theorem: String.raw`**Bézout’s Theorem and Horner’s Scheme**: for any polynomial $P(x) = \sum_{k=0}^{n} a_k x^k$ and number $c$, dividing $P(x)$ by $(x - c)$ leaves remainder **$R = P(c)$** (so $c$ is a root if and only if $(x - c)$ divides $P(x)$), and the quotient $Q(x) = \sum_{k=1}^{n} b_k x^{k-1}$ plus remainder $R = b_0$ obey **$b_n = a_n$** and **$b_k = a_k + c\,b_{k+1}$**.`,
    proof: [
      {
        step: String.raw`First prove **Bézout’s remainder theorem**. Write the division identity for $P(x)$ divided by $(x - c)$ with quotient $Q(x)$ and constant remainder $R$.`,
        formula: String.raw`P(x) = (x - c)\,Q(x) + R`,
        reason: String.raw`This is an algebraic identity holding for every real number substituted for $x$.`,
      },
      {
        step: String.raw`Plug in **$x = c$** on both sides of the identity.`,
        formula: String.raw`P(c) = (c - c)\,Q(c) + R = 0 \cdot Q(c) + R = R`,
        reason: String.raw`The factor $(c - c)$ equals zero and wipes out $0 \cdot Q(c) = 0$, leaving **$R = P(c)$**. In particular, $c$ is a root ($P(c) = 0$) **if and only if** $R = 0$, meaning $(x - c)$ divides $P(x)$.`,
      },
      {
        step: String.raw`Next verify **Horner’s rule**. Expand $(x - c)\,Q(x) + b_0$ using $Q(x) = b_n x^{n-1} + b_{n-1} x^{n-2} + \dots + b_1$.`,
        formula: String.raw`(x - c)\sum_{k=1}^{n} b_k x^{k-1} + b_0 = b_n x^n + \sum_{k=1}^{n-1} (b_k - c\,b_{k+1}) x^k + (b_0 - c\,b_1)`,
        reason: String.raw`Multiplying $Q(x)$ by $x$ raises each power by $1$, while multiplying by $-c$ shifts coefficients, collecting each power $x^k$ pairs $b_k$ with $-c\,b_{k+1}$.`,
      },
      {
        step: String.raw`For this product to match $P(x) = a_n x^n + a_{n-1} x^{n-1} + \dots + a_0$, equate coefficients of each power of $x$.`,
        formula: String.raw`b_n = a_n,\quad b_k - c\,b_{k+1} = a_k \implies b_k = a_k + c\,b_{k+1},\quad R = b_0 = P(c)`,
        reason: String.raw`Moving $-c\,b_{k+1}$ to the right produces Horner’s recurrence **$b_k = a_k + c\,b_{k+1}$** down to $k = 0$, and the final entry $b_0$ equals $R = P(c)$.`,
      },
    ],
    keyProperties: [
      {
        title: 'Stepping down the degree',
        formula: String.raw`P(c) = 0 \implies P(x) = (x - c)\,Q(x)`,
        text: String.raw`Finding one root $c$ of a cubic polynomial immediately produces the **quadratic** factor $Q(x)$, ready to solve via [[mathematics/algebra/elementary/quadratic-equations|the quadratic formula]].`,
      },
      {
        title: 'Rational Root Theorem',
        formula: String.raw`c = \pm \frac{p}{q}, \quad p \mid a_0,\quad q \mid a_n`,
        text: String.raw`When $P(x)$ has integer coefficients, any reduced rational root $\frac{p}{q}$ must have numerator $p$ dividing the constant **$a_0$** and denominator $q$ dividing the leading coefficient **$a_n$**.`,
      },
      {
        title: 'Vieta’s formulas for cubics',
        formula: String.raw`x_1 + x_2 + x_3 = -\frac{a_2}{a_3},\quad x_1 x_2 x_3 = -\frac{a_0}{a_3}`,
        text: String.raw`Cubic coefficients encode the sum and product of all three roots, giving an instant sanity check after factoring.`,
      },
      {
        title: 'Minimal operation count',
        formula: String.raw`((a_3 c + a_2)c + a_1)c + a_0`,
        text: String.raw`Horner’s nested form uses only **$n$** multiplications and **$n$** additions without computing high powers $c^2, c^3, \dots, c^n$.`,
      },
    ],
    examples: [
      String.raw`Factor **$P(x) = x^3 - 6x^2 + 11x - 6$**. Integer divisors of $-6$ are $\pm 1, \pm 2, \pm 3, \pm 6$. Test **$c = 1$** with coefficients $1, -6, 11, -6$: drop $1$, $-6 + 1(1) = -5$, $11 + 1(-5) = 6$, $-6 + 1(6) = \mathbf{0}$. Zero remainder means **$P(x) = (x - 1)(x^2 - 5x + 6) = (x - 1)(x - 2)(x - 3)$**.`,
      String.raw`Find the remainder when **$P(x) = 2x^3 - 3x^2 + 4x - 5$** is divided by **$(x - 2)$**. By Bézout’s theorem, $R = P(2) = 16 - 12 + 8 - 5 = \mathbf{7}$. Horner’s row at $c = 2$ gives $2 \to 1 \to 6 \to \mathbf{7}$, so **$Q(x) = 2x^2 + x + 6$** and **$R = 7$**.`,
    ],
    exercises: [
      {
        question: String.raw`Use Horner’s method to divide $P(x) = x^3 - 2x^2 - 5x + 6$ by $(x - 3)$ and factor $P(x)$ completely.`,
        solution: String.raw`Using coefficients **$1, -2, -5, 6$** with **$c = 3$**: $b_3 = 1$, $b_2 = -2 + 3(1) = 1$, $b_1 = -5 + 3(1) = -2$, and $R = 6 + 3(-2) = \mathbf{0}$. Thus $P(x) = (x - 3)(x^2 + x - 2)$, and factoring the quadratic yields **$P(x) = (x - 3)(x + 2)(x - 1)$**.`,
      },
      {
        question: String.raw`Find $m$ so that $P(x) = x^3 + mx^2 - 4x + 4$ is divisible by $(x + 2)$.`,
        solution: String.raw`Rewrite $(x + 2) = (x - (-2))$, so **$c = -2$**. By Bézout’s theorem, exact divisibility requires $P(-2) = 0$: $(-2)^3 + m(-2)^2 - 4(-2) + 4 = -8 + 4m + 8 + 4 = 4m + 4 = 0$, giving **$m = -1$**.`,
      },
    ],
  },
  interactive: {
    type: 'horner-lab',
    title: {
      bg: 'Схема на Хорнер и остатък на кубичен полином',
      en: 'Horner synthetic division and cubic remainder',
    },
    intro: {
      bg: String.raw`Промени коефициентите на $P(x) = x^3 + b x^2 + d x + e$ и тестовата точка $c$, за да видиш таблицата на Хорнер, частното $Q(x)$ и кога остатъкът $R = P(c)$ става нула.`,
      en: String.raw`Adjust the coefficients of $P(x) = x^3 + b x^2 + d x + e$ and test value $c$ to inspect Horner’s row, the deflated quotient $Q(x)$, and exact roots where $R = P(c) = 0$.`,
    },
  },
};
