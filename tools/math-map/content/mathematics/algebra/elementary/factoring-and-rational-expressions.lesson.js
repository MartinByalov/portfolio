// Lesson: Factoring Polynomials & Algebraic Fractions — BG + EN
export default {
  meta: {
    id: 'factoring-and-rational-expressions',
    order: 1.65,
    year: 1707,
    yearLabel: { bg: '1707 г.', en: '1707' },
    figure: { bg: 'Исак Нютон', en: 'Isaac Newton' },
    timelineNote: {
      bg: 'В „Arithmetica Universalis“ (1707) Исак Нютон систематизира разлагането на многочлени на множители и опростяването на алгебрични дроби.',
      en: 'In “Arithmetica Universalis” (1707), Isaac Newton systematizes polynomial factorization and the simplification of algebraic fractions.',
    },
    historyImage: {
      wikiTitle: 'Isaac_Newton',
      caption: {
        bg: 'Исак Нютон (1643 - 1727), автор на „Arithmetica Universalis“ (1707), утвърдила системното разлагане на многочлени.',
        en: 'Isaac Newton (1643 - 1727), author of “Arithmetica Universalis” (1707), which codified polynomial factoring.',
      },
    },
    prerequisites: [
      'mathematics/algebra/elementary/polynomials-and-identities',
      'mathematics/arithmetic/rational/fractions',
    ],
    next: ['mathematics/algebra/elementary/rational-and-radical-equations'],
  },
  bg: {
    title: 'Разлагане на многочлени и алгебрични дроби',
    history: String.raw`Разлагането на цяло число на прости множители ни позволява да съкращаваме обикновени [[mathematics/arithmetic/rational/fractions|дроби]] ($\frac{18}{24} = \frac{3}{4}$). В алгебрата същата роля играе **разлагането на многочлени на множители**, обратният процес на разкриването на скоби. През **$1707$ г.** в университетските лекции на **Исак Нютон**, издадени като *Arithmetica Universalis*, са систематизирани методите за намиране на общ множител, групиране, прилагане на [[mathematics/algebra/elementary/polynomials-and-identities|формули за съкратено умножение]] и съкращаване на **алгебрични дроби** при строго спазване на **допустимите стойности (ДМ)**.`,
    notation: [
      {
        symbol: String.raw`\frac{P(x)}{Q(x)}`,
        meaning: String.raw`**Алгебрична (рационална) дроб**: частно на два многочлена $P(x)$ и $Q(x)$ с ненулев знаменател.`,
      },
      {
        symbol: String.raw`\text{ДМ}:\, Q(x) \neq 0`,
        meaning: String.raw`**Дефиниционно множество (допустими стойности)**: всички стойности на $x$, при които знаменателят не се нулира.`,
      },
      {
        symbol: String.raw`a^2 - b^2 = (a - b)(a + b)`,
        meaning: String.raw`**Разлика на квадрати**: най-често използваната формула за разлагане на двучлени и съкращаване на дроби.`,
      },
      {
        symbol: String.raw`x^2 + px + q = (x - x_1)(x - x_2)`,
        meaning: String.raw`**Разлагане на квадратен тричлен**: чрез двата корена $x_1, x_2$ (сбор $x_1 + x_2 = -p$, произведение $x_1 x_2 = q$).`,
      },
    ],
    axiomsAndDefinitions: String.raw`Четирите златни метода за разлагане на многочлен и основното правило за алгебрични дроби са:`,
    axiomsList: [
      String.raw`**1. Изнасяне на общ множител**: **$ab + ac = a(b + c)$** (винаги проверяваме този метод най-напред!).`,
      String.raw`**2. Метод на групирането**: разделяме събираемите на двойки с общ множител: **$ax + ay + bx + by = (a + b)(x + y)$**.`,
      String.raw`**3. Формули за съкратено умножение**: $a^2 \pm 2ab + b^2 = (a \pm b)^2$, $a^2 - b^2 = (a - b)(a + b)$ и $a^3 \pm b^3 = (a \pm b)(a^2 \mp ab + b^2)$.`,
      String.raw`**4. Основно свойство на алгебричната дроб**: **$\frac{P(x) \cdot C(x)}{Q(x) \cdot C(x)} = \frac{P(x)}{Q(x)}$** важи **само в ДМ**, където $Q(x) \neq 0$ **и** $C(x) \neq 0$.`,
    ],
    theorem: String.raw`**Теорема за съкращаване на алгебрични дроби и запазване на ДМ**: ако $P(x) = P_1(x)C(x)$ и $Q(x) = Q_1(x)C(x)$, то $\frac{P(x)}{Q(x)} = \frac{P_1(x)}{Q_1(x)}$ за всяко $x$ от първоначалното дефиниционно множество ($Q_1(x) \neq 0$ и $C(x) \neq 0$). В нулите на съкратения множител $C(x) = 0$ първоначалната дроб има **отстранима дупка**, а не стойност.`,
    proof: [
      {
        step: String.raw`**Стъпка 1 (Определяне на ДМ преди съкращаване)**: записваме знаменателя в разложен вид и изключваме всички негови нули.`,
        formula: String.raw`Q(x) = Q_1(x) \cdot C(x) \neq 0 \iff Q_1(x) \neq 0 \,\text{ и }\, C(x) \neq 0`,
        reason: String.raw`Произведение е различно от нула точно тогава, когато всеки от множителите му е различен от нула.`,
      },
      {
        step: String.raw`**Стъпка 2 (Разделяне на числителя и знаменателя на ненулевото число $C(x)$)**: за всяко допустимо $x$ числото $C(x) \neq 0$ има реципрочно $\frac{1}{C(x)}$.`,
        formula: String.raw`\frac{P_1(x) \cdot C(x)}{Q_1(x) \cdot C(x)} = \frac{P_1(x)}{Q_1(x)} \cdot \frac{C(x)}{C(x)} = \frac{P_1(x)}{Q_1(x)} \cdot 1 = \frac{P_1(x)}{Q_1(x)}`,
        reason: String.raw`Забранено е да съкращаваме **събираеми** (напр. $\frac{x + 3}{x + 5} \neq \frac{3}{5}$), а съкращаваме единствено **общи множители**.`,
      },
      {
        step: String.raw`**Стъпка 3 (Поведение при $C(x_0) = 0$)**: ако $x_0$ нулира $C(x)$, но $Q_1(x_0) \neq 0$, изходната дроб дава неопределения израз $\frac{0}{0}$.`,
        formula: String.raw`\left.\frac{P(x)}{Q(x)}\right|_{x = x_0} = \frac{0}{0}\,\text{(не е дефинирана)}, \qquad \lim_{x \to x_0} \frac{P(x)}{Q(x)} = \frac{P_1(x_0)}{Q_1(x_0)}`,
        reason: String.raw`Затова винаги записваме ДМ **преди** да съкратим дробта: двете функции съвпадат навсякъде освен в дупката $x = x_0$.`,
      },
      {
        step: String.raw`**Стъпка 4 (Събиране и изваждане на алгебрични дроби)**: разлагаме знаменателите на множители и намираме най-малкия им общ знаменател (НОЗ).`,
        formula: String.raw`\frac{A}{B \cdot D} + \frac{E}{C \cdot D} = \frac{A \cdot C + E \cdot B}{B \cdot C \cdot D} \quad (B, C, D \neq 0)`,
        reason: String.raw`Разлагането предварително ни спестява излишно умножаване по повтарящия се множител $D$.`,
      },
    ],
    keyProperties: [
      {
        title: 'Смяна на знака в скоба',
        formula: String.raw`b - a = -(a - b) \implies \frac{b - a}{a - b} = -1 \quad (a \neq b)`,
        text: String.raw`Когато два множителя са с обратен ред на изваждане, изнасяме минус пред единия, за да ги съкратим.`,
      },
      {
        title: 'Забрана за съкращаване на събираеми',
        formula: String.raw`\frac{x^2 + 3x}{x} = \frac{x(x + 3)}{x} = x + 3 \quad (x \neq 0), \qquad \frac{x + 3}{x} \neq 3`,
        text: String.raw`Преди всяко съкращаване числителят и знаменателят трябва да бъдат записани като **произведения**.`,
      },
      {
        title: 'Разлагане на тричлен чрез два корена',
        formula: String.raw`x^2 - 5x + 6 = (x - 2)(x - 3)`,
        text: String.raw`Търсим две числа със сбор $5$ и произведение $6$: това са $2$ и $3$, което разлага тричлена мигновено.`,
      },
      {
        title: 'Разлика между дупка и вертикална асимптота',
        formula: String.raw`\frac{(x - 2)(x - 1)}{(x - 2)(x - 4)} = \frac{x - 1}{x - 4} \quad (x \neq 2,\, x \neq 4)`,
        text: String.raw`При $x = 2$ (съкратен множител) графиката има **дупка** $(2, -0.5)$, а при $x = 4$ (останал множител) стойностите растат неограничено към $\pm\infty$.`,
      },
    ],
    examples: [
      String.raw`**Съкращаване на алгебрична дроб**: опростете $\frac{x^2 - 9}{x^2 - 5x + 6}$. Разлагаме числителя по разлика на квадрати $x^2 - 9 = (x - 3)(x + 3)$ и знаменателя $x^2 - 5x + 6 = (x - 2)(x - 3)$. Записваме **ДМ: $x \neq 2,\, x \neq 3$** и съкращаваме $(x - 3)$: получаваме **$\frac{x + 3}{x - 2}$**.`,
      String.raw`**Изваждане на дроби с общ множител**: $\frac{2}{x^2 - 4} - \frac{1}{x(x - 2)} = \frac{2}{(x - 2)(x + 2)} - \frac{1}{x(x - 2)}$. Общият знаменател е $x(x - 2)(x + 2)$ (**ДМ: $x \neq 0, \pm 2$**). Привеждаме: $\frac{2x - (x + 2)}{x(x - 2)(x + 2)} = \frac{x - 2}{x(x - 2)(x + 2)} =$ **$\frac{1}{x(x + 2)}$**.`,
    ],
    exercises: [
      {
        question: String.raw`Определи ДМ и съкрати алгебричната дроб $\frac{2x^2 - 8}{x^2 + 4x + 4}$.`,
        solution: String.raw`Разлагаме числителя $2(x^2 - 4) = 2(x - 2)(x + 2)$ и знаменателя $(x + 2)^2$. От $(x + 2)^2 \neq 0$ имаме **ДМ: $x \neq -2$**. Съкращаваме един множител $(x + 2)$ и получаваме **$\frac{2(x - 2)}{x + 2}$**.`,
      },
      {
        question: String.raw`Разложи на множители чрез групиране многочлена $x^3 - 3x^2 - 4x + 12$.`,
        solution: String.raw`Групираме по двойки: $x^2(x - 3) - 4(x - 3) = (x - 3)(x^2 - 4)$. Прилагаме разлика на квадрати за $x^2 - 4$ и получаваме **$(x - 3)(x - 2)(x + 2)$**.`,
      },
    ],
  },
  en: {
    title: 'Factoring Polynomials & Algebraic Fractions',
    history: String.raw`Factoring integers into primes lets us reduce numerical [[mathematics/arithmetic/rational/fractions|fractions]] ($\frac{18}{24} = \frac{3}{4}$). In algebra, **factoring polynomials** plays the exact same role, reversing expansion into a product of simpler building blocks. In **$1707$**, **Isaac Newton’s** lectures were published as *Arithmetica Universalis*, codifying common-factor extraction, grouping, [[mathematics/algebra/elementary/polynomials-and-identities|algebraic identities]], and simplifying **rational expressions** while respecting their **domain of definition**.`,
    notation: [
      {
        symbol: String.raw`\frac{P(x)}{Q(x)}`,
        meaning: String.raw`**Algebraic (rational) fraction**: quotient of two polynomials $P(x)$ and $Q(x)$ with $Q(x) \not\equiv 0$.`,
      },
      {
        symbol: String.raw`\text{Domain}:\, Q(x) \neq 0`,
        meaning: String.raw`**Domain of definition**: all real values of $x$ for which the original denominator is nonzero.`,
      },
      {
        symbol: String.raw`a^2 - b^2 = (a - b)(a + b)`,
        meaning: String.raw`**Difference of squares**: the most frequent factoring pattern for simplifying rational expressions.`,
      },
      {
        symbol: String.raw`x^2 + px + q = (x - x_1)(x - x_2)`,
        meaning: String.raw`**Quadratic trinomial factoring**: using roots $x_1, x_2$ with sum $x_1 + x_2 = -p$ and product $x_1 x_2 = q$.`,
      },
    ],
    axiomsAndDefinitions: String.raw`The four core factoring methods and the fundamental cancellation rule for algebraic fractions are:`,
    axiomsList: [
      String.raw`**1. Greatest common factor (GCF)**: **$ab + ac = a(b + c)$** (always check this step first!).`,
      String.raw`**2. Factoring by grouping**: pair terms that share a common factor: **$ax + ay + bx + by = (a + b)(x + y)$**.`,
      String.raw`**3. Special identities**: $a^2 \pm 2ab + b^2 = (a \pm b)^2$, $a^2 - b^2 = (a - b)(a + b)$, and $a^3 \pm b^3 = (a \pm b)(a^2 \mp ab + b^2)$.`,
      String.raw`**4. Fundamental cancellation rule**: **$\frac{P(x) \cdot C(x)}{Q(x) \cdot C(x)} = \frac{P(x)}{Q(x)}$** holds **only on the original domain** where $Q(x) \neq 0$ **and** $C(x) \neq 0$.`,
    ],
    theorem: String.raw`**Cancellation & Domain Preservation Theorem**: if $P(x) = P_1(x)C(x)$ and $Q(x) = Q_1(x)C(x)$, then $\frac{P(x)}{Q(x)} = \frac{P_1(x)}{Q_1(x)}$ for every $x$ in the original domain ($Q_1(x) \neq 0$ and $C(x) \neq 0$). At roots of the canceled factor $C(x) = 0$, the original expression has a **removable hole**, not a defined value.`,
    proof: [
      {
        step: String.raw`**Step 1 (Record the domain before canceling)**: factor the original denominator and exclude all of its roots.`,
        formula: String.raw`Q(x) = Q_1(x) \cdot C(x) \neq 0 \iff Q_1(x) \neq 0 \,\text{ and }\, C(x) \neq 0`,
        reason: String.raw`A product is nonzero if and only if each of its factors is nonzero.`,
      },
      {
        step: String.raw`**Step 2 (Cancel the nonzero common factor $C(x)$)**: for every $x$ in the domain, $C(x) \neq 0$, so $\frac{C(x)}{C(x)} = 1$.`,
        formula: String.raw`\frac{P_1(x) \cdot C(x)}{Q_1(x) \cdot C(x)} = \frac{P_1(x)}{Q_1(x)} \cdot \frac{C(x)}{C(x)} = \frac{P_1(x)}{Q_1(x)}`,
        reason: String.raw`You may cancel only **common factors**, never individual **addends** ($\frac{x + 3}{x + 5} \neq \frac{3}{5}$).`,
      },
      {
        step: String.raw`**Step 3 (Behavior at $C(x_0) = 0$)**: when $C(x_0) = 0$ but $Q_1(x_0) \neq 0$, the original fraction evaluates to $\frac{0}{0}$.`,
        formula: String.raw`\left.\frac{P(x)}{Q(x)}\right|_{x = x_0} = \frac{0}{0}\,\text{(undefined)}, \qquad \lim_{x \to x_0} \frac{P(x)}{Q(x)} = \frac{P_1(x_0)}{Q_1(x_0)}`,
        reason: String.raw`That is why the domain must always be determined **before** canceling: the two formulas agree everywhere except at the hole $x = x_0$.`,
      },
      {
        step: String.raw`**Step 4 (Adding algebraic fractions via LCD)**: factor denominators first to find the least common denominator.`,
        formula: String.raw`\frac{A}{B \cdot D} + \frac{E}{C \cdot D} = \frac{A \cdot C + E \cdot B}{B \cdot C \cdot D} \quad (B, C, D \neq 0)`,
        reason: String.raw`Factoring beforehand avoids multiplying redundantly by the shared factor $D$.`,
      },
    ],
    keyProperties: [
      {
        title: 'Opposite subtraction factors',
        formula: String.raw`b - a = -(a - b) \implies \frac{b - a}{a - b} = -1 \quad (a \neq b)`,
        text: String.raw`When numerator and denominator contain reversed differences, factor out $-1$ to reveal the common factor.`,
      },
      {
        title: 'Never cancel addends',
        formula: String.raw`\frac{x^2 + 3x}{x} = \frac{x(x + 3)}{x} = x + 3 \quad (x \neq 0), \qquad \frac{x + 3}{x} \neq 3`,
        text: String.raw`Always rewrite numerator and denominator completely as **products** before canceling anything.`,
      },
      {
        title: 'Factoring monic quadratics',
        formula: String.raw`x^2 - 5x + 6 = (x - 2)(x - 3)`,
        text: String.raw`Look for two numbers adding to $5$ and multiplying to $6$ ($2$ and $3$) to factor instantly.`,
      },
      {
        title: 'Removable hole vs. vertical asymptote',
        formula: String.raw`\frac{(x - 2)(x - 1)}{(x - 2)(x - 4)} = \frac{x - 1}{x - 4} \quad (x \neq 2,\, x \neq 4)`,
        text: String.raw`The canceled root $x = 2$ creates a **hole** at $(2, -0.5)$, whereas the surviving denominator root $x = 4$ creates a vertical asymptote.`,
      },
    ],
    examples: [
      String.raw`**Simplifying a rational expression**: reduce $\frac{x^2 - 9}{x^2 - 5x + 6}$. Factor numerator $(x - 3)(x + 3)$ and denominator $(x - 2)(x - 3)$. Record **Domain: $x \neq 2,\, x \neq 3$**, then cancel $(x - 3)$ to obtain **$\frac{x + 3}{x - 2}$**.`,
      String.raw`**Subtracting fractions with a shared factor**: $\frac{2}{x^2 - 4} - \frac{1}{x(x - 2)} = \frac{2}{(x - 2)(x + 2)} - \frac{1}{x(x - 2)}$. The LCD is $x(x - 2)(x + 2)$ (**Domain: $x \neq 0, \pm 2$**), giving $\frac{2x - (x + 2)}{x(x - 2)(x + 2)} = \frac{x - 2}{x(x - 2)(x + 2)} =$ **$\frac{1}{x(x + 2)}$**.`,
    ],
    exercises: [
      {
        question: String.raw`State the domain and simplify $\frac{2x^2 - 8}{x^2 + 4x + 4}$.`,
        solution: String.raw`Factor top as $2(x - 2)(x + 2)$ and bottom as $(x + 2)^2$. Setting $(x + 2)^2 \neq 0$ gives **Domain: $x \neq -2$**. Canceling one factor $(x + 2)$ yields **$\frac{2(x - 2)}{x + 2}$**.`,
      },
      {
        question: String.raw`Factor the cubic polynomial $x^3 - 3x^2 - 4x + 12$ completely by grouping.`,
        solution: String.raw`Group in pairs: $x^2(x - 3) - 4(x - 3) = (x - 3)(x^2 - 4)$. Applying difference of squares gives **$(x - 3)(x - 2)(x + 2)$**.`,
      },
    ],
  },
  interactive: {
    type: 'factoring-rational-lab',
    title: {
      bg: 'Лаборатория за разлагане, съкращаване на алгебрични дроби и ДМ',
      en: 'Polynomial Factoring, Cancellation & Domain Lab',
    },
    intro: {
      bg: String.raw`Избери корените $r_1$, общия множител $c$ и полюса $r_3$ в $\frac{(x - r_1)(x - c)}{(x - c)(x - r_3)}$, за да видиш разгърнатия и разложения вид, **ДМ**, съкращаването и графиката с **дупката** при $x = c$ и асимптотата при $x = r_3$.`,
      en: String.raw`Adjust numerator root $r_1$, shared factor $c$, and pole $r_3$ in $\frac{(x - r_1)(x - c)}{(x - c)(x - r_3)}$ to compare expanded vs. factored forms, **Domain**, cancellation, and the graph showing the **hole** at $x = c$ and asymptote at $x = r_3$.`,
    },
  },
};
