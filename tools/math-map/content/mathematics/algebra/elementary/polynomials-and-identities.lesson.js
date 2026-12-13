// Lesson: Polynomials and Special Algebraic Identities (BG + EN, sequential natural language, cross-links, bold key terms)
export default {
  meta: {
    id: 'polynomials-and-identities',
    order: 1.5,
    year: 1591,
    yearLabel: { bg: '1591 г.', en: '1591' },
    figure: { bg: 'Франсоа Виет', en: 'François Viète' },
    timelineNote: {
      bg: 'Франсоа Виет въвежда системния буквен запис в алгебрата, превръщайки многочлените и тъждествата в универсален език.',
      en: 'François Viète introduces systematic symbolic algebra, turning polynomials and identities into a universal language.',
    },
    historyImage: {
      wikiTitle: 'François_Viète',
      caption: {
        bg: 'Франсоа Виет (1540 - 1603), бащата на съвременния буквен запис в алгебрата',
        en: 'François Viète (1540 - 1603), pioneer of modern symbolic algebra',
      },
    },
    prerequisites: [
      'mathematics/algebra/elementary/linear-equations',
      'mathematics/arithmetic/natural/addition-and-multiplication',
    ],
    next: ['mathematics/algebra/elementary/quadratic-equations'],
  },
  bg: {
    title: 'Многочлени и формули за съкратено умножение',
    history: String.raw`След като в [[mathematics/algebra/elementary/linear-equations|линейните уравнения]] научихме да работим с неизвестно $x$ на първа степен, следващата естествена стъпка са изразите, в които буквите се умножават помежду си на втора, трета и по-висока степен. Дълги векове математиците описвали тези правила с думи или чрез чертежи на квадрати. През **1591 г.** френският математик Франсоа Виет въвежда системния буквен запис и за известните параметри $a$ и $b$. Така кратките формули като **$(a + b)^2 = a^2 + 2ab + b^2$** и **$a^2 - b^2 = (a - b)(a + b)$** стават общ език за цялата алгебра.`,
    notation: [
      {
        symbol: String.raw`x^2,\, x^3,\, \dots`,
        meaning: String.raw`**Степен** на буквата $x$: $x^2 = x \cdot x$, $x^3 = x \cdot x \cdot x$, показва колко пъти $x$ е умножено само по себе си.`,
      },
      {
        symbol: String.raw`P(x)`,
        meaning: String.raw`Име на **многочлен (полином)** от буквата $x$, краен сбор от едночлени с неотрицателни цели степени, например $P(x) = 3x^2 - 5x + 2$.`,
      },
      {
        symbol: String.raw`\deg(P)`,
        meaning: String.raw`**Степен** на многочлена $P$: най-големият степенен показател на $x$, който има ненулев коефициент (например $\deg(3x^2 - 5x + 2) = \mathbf{2}$).`,
      },
      {
        symbol: String.raw`\pm`,
        meaning: String.raw`Знак **„плюс или минус“**: позволява да запишем едновременно две сродни формули (например $(a \pm b)^2$ обединява $(a + b)^2$ и $(a - b)^2$, като отдясно горният знак $+$ съответства на $+$, а долният $-$ на $-$).`,
      },
      {
        symbol: String.raw`\equiv`,
        meaning: String.raw`Знак за **тъждество**: означава, че левият и десният израз дават напълно еднаква стойност за всяко $a$ и $b$.`,
      },
    ],
    axiomsAndDefinitions: String.raw`Всеки многочлен е сбор от отделни блокчета, наречени едночлени, а формулите за съкратено умножение следват направо от [[mathematics/arithmetic/natural/addition-and-multiplication|разпределителния закон на умножението]]:`,
    axiomsList: [
      String.raw`**Едночлен и подобни едночлени**: едночленът е произведение от число и степени на букви (като $5x^2y$). Едночлени с **еднаква буквена част** ($3ab$ и $4ab$) се наричат подобни и се събират: $3ab + 4ab = 7ab$.`,
      String.raw`**Многочлен (полином)**: сбор или разлика на няколко едночлена, например $a^2 + 2ab + b^2$.`,
      String.raw`**Умножение на скоби**: за да умножим две скоби $(u + v)(w + z)$, умножаваме **всеки** член от първата скоба по **всеки** член от втората: $u w + u z + v w + v z$.`,
      String.raw`**Разлагане на множители**: обратната посока на разкриването на скоби, записваме един многочлен като произведение от по-прости скоби (например $a^2 - b^2 = (a - b)(a + b)$).`,
    ],
    theorem: String.raw`За произволни реални числа **$a$** и **$b$** са верни трите основни формули за съкратено умножение: **$(a + b)^2 = a^2 + 2ab + b^2$**, **$(a - b)^2 = a^2 - 2ab + b^2$** и **$a^2 - b^2 = (a - b)(a + b)$**.`,
    proof: [
      {
        step: String.raw`Започваме с квадрата на сбор **$(a + b)^2$**. Втора степен означава да умножим скобата сама по себе си и да приложим разпределителния закон.`,
        formula: String.raw`(a + b)^2 = (a + b)(a + b) = a(a + b) + b(a + b)`,
        reason: String.raw`Умножаваме първо $a$ по цялата втора скоба $(a + b)$, а после и $+b$ по цялата втора скоба $(a + b)$.`,
      },
      {
        step: String.raw`Разкриваме двете скоби и събираме подобните едночлени в средата.`,
        formula: String.raw`a \cdot a + a \cdot b + b \cdot a + b \cdot b = a^2 + ab + ba + b^2 = a^2 + 2ab + b^2`,
        reason: String.raw`Тъй като при умножение редът няма значение ($ba = ab$), двете средни събираеми са еднакви и се събират в **$2ab$**. Важно е да помним това удвоено произведение, $(a + b)^2$ **не е** равно на $a^2 + b^2$, освен ако $a = 0$ или $b = 0$.`,
      },
      {
        step: String.raw`За квадрата на разлика **$(a - b)^2$** заместваме буквата $b$ с противоположното число $(-b)$ в току-що доказаната формула.`,
        formula: String.raw`(a - b)^2 = (a + (-b))^2 = a^2 + 2a(-b) + (-b)^2 = a^2 - 2ab + b^2`,
        reason: String.raw`Удвоеното произведение става отрицателно ($-2ab$), докато квадратът на отрицателно число $(-b) \cdot (-b) = +b^2$ винаги е положителен.`,
      },
      {
        step: String.raw`Накрая разкриваме произведението **$(a - b)(a + b)$** по същия разпределителен закон.`,
        formula: String.raw`(a - b)(a + b) = a(a + b) - b(a + b) = a^2 + ab - ba - b^2 = a^2 - b^2`,
        reason: String.raw`Двете средни произведения $+ab$ и $-ba$ са противоположни числа ($ab - ab = 0$), затова се унищожават взаимно и остава чистата разлика от квадрати **$a^2 - b^2$**.`,
      },
    ],
    keyProperties: [
      {
        title: 'Квадрат на сбор и разлика (геометричен смисъл)',
        formula: String.raw`(a \pm b)^2 = a^2 \pm 2ab + b^2`,
        text: String.raw`Геометрично квадрат със страна **$a + b$** се дели на два по-малки квадрата ($a^2$ и $b^2$) и **два** правоъгълника с лице $ab$, точно това е членът **$2ab$**.`,
      },
      {
        title: 'Разлика от квадрати (бързо смятане наум)',
        formula: String.raw`a^2 - b^2 = (a - b)(a + b)`,
        text: String.raw`Формулата превръща умножението на близки числа в елементарно изваждане: например **$51 \cdot 49 = (50 + 1)(50 - 1) = 50^2 - 1^2 = 2500 - 1 = 2499$**.`,
      },
      {
        title: 'Куб на сбор и разлика',
        formula: String.raw`(a \pm b)^3 = a^3 \pm 3a^2b + 3ab^2 \pm b^3`,
        text: String.raw`Получава се, като умножим $(a \pm b)^2$ по още една скоба $(a \pm b)$. Числата отпред, **$1, 3, 3, 1$**, са третият ред в [[mathematics/combinatorics/counting-methods/permutations-and-combinations|триъгълника на Паскал]].`,
      },
      {
        title: 'Сбор и разлика на кубове',
        formula: String.raw`a^3 \pm b^3 = (a \pm b)(a^2 \mp ab + b^2)`,
        text: String.raw`Втората скоба се нарича **непълен квадрат**, защото пред $ab$ липсва двойката. Тази формула разлага кубични изрази на множители веднага.`,
      },
    ],
    examples: [
      String.raw`Пресмятаме **$98^2$** без калкулатор, като запишем $98 = 100 - 2$: $(100 - 2)^2 = 100^2 - 2 \cdot 100 \cdot 2 + 2^2 = 10\,000 - 400 + 4 = \mathbf{9604}$.`,
      String.raw`Разлагаме на множители **$4x^2 - 9y^2$**: виждаме, че $4x^2 = (2x)^2$ и $9y^2 = (3y)^2$, тоест по формулата за разлика от квадрати получаваме **$(2x - 3y)(2x + 3y)$**.`,
    ],
    exercises: [
      {
        question: String.raw`Разкрий скобите и опрости израза: $(3x - 2)^2 - (x + 4)(x - 4)$.`,
        solution: String.raw`Първият израз е $(3x - 2)^2 = 9x^2 - 12x + 4$, а вторият е разлика от квадрати $(x + 4)(x - 4) = x^2 - 16$. Изваждаме внимателно, като сменяме знаците втората скоба: $(9x^2 - 12x + 4) - (x^2 - 16) = \mathbf{8x^2 - 12x + 20}$.`,
      },
      {
        question: String.raw`Разложи на множители многочлените $x^3 - 8$ и $x^2 + 6x + 9$.`,
        solution: String.raw`В първия многочлен $8 = 2^3$, затова по разлика на кубове получаваме **$x^3 - 2^3 = (x - 2)(x^2 + 2x + 4)$**. Вторият е точен квадрат на сбор ($2 \cdot x \cdot 3 = 6x$ и $3^2 = 9$), тоест **$(x + 3)^2$**.`,
      },
    ],
  },
  en: {
    title: 'Polynomials and Special Algebraic Identities',
    history: String.raw`After mastering first-power unknowns in [[mathematics/algebra/elementary/linear-equations|linear equations]], the next step is working with expressions where letters multiply together to second, third, and higher powers. For centuries, algebraists wrote out these rules in full prose or drew geometric squares. In **1591**, French mathematician François Viète introduced letters for general coefficients $a$ and $b$ as well, turning rules like **$(a + b)^2 = a^2 + 2ab + b^2$** and **$a^2 - b^2 = (a - b)(a + b)$** into algebra’s universal shorthand.`,
    notation: [
      {
        symbol: String.raw`x^2,\, x^3,\, \dots`,
        meaning: String.raw`**Powers** of variable $x$: $x^2 = x \cdot x$, $x^3 = x \cdot x \cdot x$, showing how many copies of $x$ multiply together.`,
      },
      {
        symbol: String.raw`P(x)`,
        meaning: String.raw`Name for a **polynomial** in $x$, a finite sum of terms with nonnegative whole-number powers, such as $P(x) = 3x^2 - 5x + 2$.`,
      },
      {
        symbol: String.raw`\deg(P)`,
        meaning: String.raw`**Degree** of polynomial $P$: the highest power of $x$ that has a nonzero coefficient (for example, $\deg(3x^2 - 5x + 2) = \mathbf{2}$).`,
      },
      {
        symbol: String.raw`\pm`,
        meaning: String.raw`The **"plus or minus"** sign: lets us write two closely related formulas on one line (in $(a \pm b)^2$, choosing $+$ on the left chooses $+$ on the right, and choosing $-$ picks $-$).`,
      },
      {
        symbol: String.raw`\equiv`,
        meaning: String.raw`**Identity** sign: means the left and right sides give the exact same value for every number $a$ and $b$.`,
      },
    ],
    axiomsAndDefinitions: String.raw`A polynomial is built from single building-block terms called monomials, and every special product identity follows straight from the [[mathematics/arithmetic/natural/addition-and-multiplication|distributive law]]:`,
    axiomsList: [
      String.raw`**Monomials and like terms**: a monomial multiplies a number and powers of letters (like $5x^2y$). Terms with the **same variable part** ($3ab$ and $4ab$) are like terms and add cleanly: $3ab + 4ab = 7ab$.`,
      String.raw`**Polynomial**: a sum or difference of monomials, such as $a^2 + 2ab + b^2$.`,
      String.raw`**Multiplying parentheses**: to expand $(u + v)(w + z)$, multiply **every** term in the first factor by **every** term in the second: $uw + uz + vw + vz$.`,
      String.raw`**Factoring**: the reverse of expanding, writing a polynomial as a product of simpler parentheses (such as $a^2 - b^2 = (a - b)(a + b)$).`,
    ],
    theorem: String.raw`For all real numbers **$a$** and **$b$**, the three core special product identities hold: **$(a + b)^2 = a^2 + 2ab + b^2$**, **$(a - b)^2 = a^2 - 2ab + b^2$**, and **$a^2 - b^2 = (a - b)(a + b)$**.`,
    proof: [
      {
        step: String.raw`Start with the square of a sum **$(a + b)^2$**. Squaring multiplies the bracket by itself, and the distributive law spreads it across both terms.`,
        formula: String.raw`(a + b)^2 = (a + b)(a + b) = a(a + b) + b(a + b)`,
        reason: String.raw`First $a$ multiplies the entire second factor $(a + b)$, and then $+b$ multiplies the entire second factor $(a + b)$.`,
      },
      {
        step: String.raw`Expand both pieces and combine the identical middle terms.`,
        formula: String.raw`a \cdot a + a \cdot b + b \cdot a + b \cdot b = a^2 + ab + ba + b^2 = a^2 + 2ab + b^2`,
        reason: String.raw`Because multiplication order does not matter ($ba = ab$), the two middle terms combine into **$2ab$**. This middle term is why $(a + b)^2$ does **not** equal $a^2 + b^2$ whenever $a, b \neq 0$.`,
      },
      {
        step: String.raw`For **$(a - b)^2$**, replace $b$ with its opposite $(-b)$ inside the identity we just proved.`,
        formula: String.raw`(a - b)^2 = (a + (-b))^2 = a^2 + 2a(-b) + (-b)^2 = a^2 - 2ab + b^2`,
        reason: String.raw`The middle term turns negative ($-2ab$), while squaring a negative number $(-b) \cdot (-b) = +b^2$ stays positive.`,
      },
      {
        step: String.raw`Finally, expand **$(a - b)(a + b)$** by the same distributive law.`,
        formula: String.raw`(a - b)(a + b) = a(a + b) - b(a + b) = a^2 + ab - ba - b^2 = a^2 - b^2`,
        reason: String.raw`The opposite middle terms $+ab$ and $-ba$ cancel ($ab - ab = 0$), leaving the pure difference of squares **$a^2 - b^2$**.`,
      },
    ],
    keyProperties: [
      {
        title: 'Square of a sum and geometric area',
        formula: String.raw`(a \pm b)^2 = a^2 \pm 2ab + b^2`,
        text: String.raw`A square of side **$a + b$** splits naturally into two squares ($a^2$ and $b^2$) plus **two** $a \times b$ rectangles, matching the **$2ab$** cross term.`,
      },
      {
        title: 'Difference of squares for mental math',
        formula: String.raw`a^2 - b^2 = (a - b)(a + b)`,
        text: String.raw`Turns products of balanced numbers into easy subtraction: for instance, **$51 \cdot 49 = (50 + 1)(50 - 1) = 50^2 - 1^2 = 2500 - 1 = 2499$**.`,
      },
      {
        title: 'Cube of a sum and difference',
        formula: String.raw`(a \pm b)^3 = a^3 \pm 3a^2b + 3ab^2 \pm b^3`,
        text: String.raw`Follows by multiplying $(a \pm b)^2$ by $(a \pm b)$. Its coefficients **$1, 3, 3, 1$** match row $3$ of [[mathematics/combinatorics/counting-methods/permutations-and-combinations|Pascal’s triangle]].`,
      },
      {
        title: 'Sum and difference of cubes',
        formula: String.raw`a^3 \pm b^3 = (a \pm b)(a^2 \mp ab + b^2)`,
        text: String.raw`Notice there is no factor of $2$ in front of $ab$ in the second bracket. This formula factors cubic expressions directly.`,
      },
    ],
    examples: [
      String.raw`Compute **$98^2$** mentally using $98 = 100 - 2$: $(100 - 2)^2 = 100^2 - 2 \cdot 100 \cdot 2 + 2^2 = 10\,000 - 400 + 4 = \mathbf{9604}$.`,
      String.raw`Factor **$4x^2 - 9y^2$**: recognize $4x^2 = (2x)^2$ and $9y^2 = (3y)^2$, so the difference of squares gives **$(2x - 3y)(2x + 3y)$**.`,
    ],
    exercises: [
      {
        question: String.raw`Expand and simplify $(3x - 2)^2 - (x + 4)(x - 4)$.`,
        solution: String.raw`First $(3x - 2)^2 = 9x^2 - 12x + 4$, and $(x + 4)(x - 4) = x^2 - 16$. Subtracting flips the signs in the second bracket: $(9x^2 - 12x + 4) - (x^2 - 16) = \mathbf{8x^2 - 12x + 20}$.`,
      },
      {
        question: String.raw`Factor $x^3 - 8$ and $x^2 + 6x + 9$.`,
        solution: String.raw`Because $8 = 2^3$, difference of cubes gives **$x^3 - 2^3 = (x - 2)(x^2 + 2x + 4)$**. The second is a perfect square ($2 \cdot x \cdot 3 = 6x$ and $3^2 = 9$), namely **$(x + 3)^2$**.`,
      },
    ],
  },
  interactive: {
    type: 'polynomial-identities-lab',
    title: {
      bg: 'Геометрично разрязване на (a + b)² и a² − b²',
      en: 'Geometric dissection of (a + b)² and a² − b²',
    },
    intro: {
      bg: String.raw`Задай дължините $a$ и $b$ и превключи между $(a + b)^2$ и $a^2 - b^2$, за да видиш точно как всяко алгебрично събираемо съответства на реално лице.`,
      en: String.raw`Adjust lengths $a$ and $b$ and switch between $(a + b)^2$ and $a^2 - b^2$ to see each algebraic term appear as an exact geometric area.`,
    },
  },
};
