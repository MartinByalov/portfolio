// Lesson: Vieta's Formulas, Quadratic Factoring & Symmetric Root Expressions (BG + EN)
export default {
  meta: {
    id: 'vietas-formulas-and-quadratic-factoring',
    order: 2.05,
    year: 1615,
    yearLabel: { bg: '1615 г.', en: '1615' },
    figure: { bg: 'Франсоа Виет', en: 'François Viète' },
    timelineNote: {
      bg: 'В посмъртно издадения труд De aequationum recognitione et emendatione са публикувани формулите на Виет за сбора и произведението на корените.',
      en: 'Viète’s posthumous De aequationum recognitione et emendatione publishes Vieta’s formulas linking roots to coefficients.',
    },
    historyImage: {
      wikiTitle: 'François_Viète',
      caption: {
        bg: 'Франсоа Виет (1540 - 1603), открил връзката между корените и коефициентите на уравненията.',
        en: 'François Viète (1540 - 1603), discoverer of the root-coefficient relations.',
      },
    },
    prerequisites: [
      'mathematics/algebra/elementary/quadratic-equations',
      'mathematics/algebra/elementary/factoring-and-rational-expressions',
    ],
    next: [
      'mathematics/algebra/elementary/quadratic-functions-and-parabolas',
      'mathematics/algebra/elementary/nonlinear-and-quadratic-systems',
    ],
  },
  bg: {
    title: 'Формули на Виет, разлагане на квадратен тричлен и симетрични изрази',
    history: String.raw`След като усвоим общата формула за корените на [[mathematics/algebra/elementary/quadratic-equations|квадратното уравнение]], възниква изумителен въпрос: можем ли да разберем **сбора**, **произведението**, знаците и дори сбора от квадратите на корените $x_1^2 + x_2^2$, **без изобщо да изчисляваме самите корени**? През **$1615$ г.** (дванадесет години след смъртта му) излиза знаменитият труд на **Франсоа Виет**, който дава отговор с две кратки формули: $x_1 + x_2 = -\frac{b}{a}$ и $x_1 x_2 = \frac{c}{a}$. Те превръщат решаването на приведени уравнения $x^2 + px + q = 0$ в мигновена умствена игра, дават точното [[mathematics/algebra/elementary/factoring-and-rational-expressions|разлагане на квадратния тричлен]] и са ключът към [[mathematics/algebra/elementary/nonlinear-and-quadratic-systems|симетричните нелинейни системи]].`,
    notation: [
      {
        symbol: String.raw`x_1 + x_2 = -\frac{b}{a}, \qquad x_1 \cdot x_2 = \frac{c}{a}`,
        meaning: String.raw`**Формули на Виет**: връзката между корените $x_1, x_2$ и коефициентите на $ax^2 + bx + c = 0$ ($a \neq 0$, $D \ge 0$).`,
      },
      {
        symbol: String.raw`ax^2 + bx + c = a(x - x_1)(x - x_2)`,
        meaning: String.raw`**Разлагане на квадратен тричлен**: при $D \ge 0$ всеки квадратен тричлен се разлага на два линейни множителя (не забравяй старшия коефициент $a$!).`,
      },
      {
        symbol: String.raw`x^2 - Sx + P = 0 \quad (S = x_1 + x_2,\, P = x_1 x_2)`,
        meaning: String.raw`**Обратна теорема на Виет**: числата $x_1$ и $x_2$ са корени на това уравнение точно когато сборът им е $S$, а произведението им е $P$.`,
      },
      {
        symbol: String.raw`x_1^2 + x_2^2 = (x_1 + x_2)^2 - 2x_1 x_2`,
        meaning: String.raw`**Симетричен израз**: всеки симетричен израз от $x_1, x_2$ се изразява само чрез $S = x_1 + x_2$ и $P = x_1 x_2$.`,
      },
    ],
    axiomsAndDefinitions: String.raw`Четирите най-полезни приложения на формулите на Виет в училищната алгебра:`,
    axiomsList: [
      String.raw`**Бързо устно решаване**: за $x^2 - 7x + 12 = 0$ търсим две числа със сбор $+7$ и произведение $+12$ и веднага виждаме **$3$ и $4$** без дискриминанта.`,
      String.raw`**Определяне знаците на корените (при $D \ge 0$)**: ако $x_1 x_2 > 0$, корените са с **еднакви знаци** (двата положителни при $x_1 + x_2 > 0$, двата отрицателни при $x_1 + x_2 < 0$). Ако $x_1 x_2 < 0$, корените са с **различни знаци**.`,
      String.raw`**Разлагане и съкращаване на дроби**: записът $ax^2 + bx + c = a(x - x_1)(x - x_2)$ позволява мигновено съкращаване на алгебрични дроби и решаване на квадратни неравенства.`,
      String.raw`**Задължителна проверка $D \ge 0$**: формулите на Виет дават **реални** корени само когато дискриминантата $D = b^2 - 4ac \ge 0$!`,
    ],
    theorem: String.raw`**Теорема на Виет и разлагане на квадратния тричлен**: ако $x_1$ и $x_2$ са корените на $ax^2 + bx + c = 0$ ($a \neq 0$, $D \ge 0$), то $x_1 + x_2 = -\frac{b}{a}$, $x_1 x_2 = \frac{c}{a}$ и $ax^2 + bx + c = a(x - x_1)(x - x_2)$ за всяко $x$.`,
    proof: [
      {
        step: String.raw`**Стъпка 1 (Запис на корените с общата формула)**: при $D = b^2 - 4ac \ge 0$ двата корена са $x_1 = \frac{-b + \sqrt{D}}{2a}$ и $x_2 = \frac{-b - \sqrt{D}}{2a}$.`,
        formula: String.raw`x_1 = \frac{-b + \sqrt{D}}{2a}, \qquad x_2 = \frac{-b - \sqrt{D}}{2a}`,
        reason: String.raw`Двата корена са симетрични спрямо $-\frac{b}{2a}$ с противоположни знаци пред $\sqrt{D}$.`,
      },
      {
        step: String.raw`**Стъпка 2 (Сбор на корените)**: събираме двете дроби с общ знаменател $2a$, при което корените $+\sqrt{D}$ и $-\sqrt{D}$ се унищожават взаимно.`,
        formula: String.raw`x_1 + x_2 = \frac{-b + \sqrt{D} - b - \sqrt{D}}{2a} = \frac{-2b}{2a} = -\frac{b}{a}`,
        reason: String.raw`Дискриминантата напълно изчезва и остава чистото отношение $-\frac{b}{a}$.`,
      },
      {
        step: String.raw`**Стъпка 3 (Произведение на корените)**: умножаваме двете дроби и прилагаме формулата за разлика на квадрати $(u + v)(u - v) = u^2 - v^2$.`,
        formula: String.raw`x_1 \cdot x_2 = \frac{(-b)^2 - (\sqrt{D})^2}{4a^2} = \frac{b^2 - (b^2 - 4ac)}{4a^2} = \frac{4ac}{4a^2} = \frac{c}{a}`,
        reason: String.raw`Членовете $b^2$ и $-b^2$ се съкращават, а след делене на $4a$ остава точно $\frac{c}{a}$.`,
      },
      {
        step: String.raw`**Стъпка 4 (Разлагане на тричлена)**: изнасяме $a$ пред скоби и заместваме $\frac{b}{a} = -(x_1 + x_2)$ и $\frac{c}{a} = x_1 x_2$.`,
        formula: String.raw`ax^2 + bx + c = a\bigl(x^2 - (x_1 + x_2)x + x_1 x_2\bigr) = a(x - x_1)(x - x_2)`,
        reason: String.raw`Групирането $x^2 - x_1 x - x_2 x + x_1 x_2 = (x - x_1)(x - x_2)$ завършва доказателството.`,
      },
    ],
    keyProperties: [
      {
        title: 'Сбор от квадратите на корените',
        formula: String.raw`x_1^2 + x_2^2 = (x_1 + x_2)^2 - 2x_1 x_2 = S^2 - 2P`,
        text: String.raw`Не търси корените! Използвай директно $S = -b/a$ и $P = c/a$.`,
      },
      {
        title: 'Сбор от реципрочните стойности',
        formula: String.raw`\frac{1}{x_1} + \frac{1}{x_2} = \frac{x_1 + x_2}{x_1 x_2} = -\frac{b}{c} \quad (c \neq 0)`,
        text: String.raw`Привеждането под общ знаменател $x_1 x_2$ веднага превръща израза в частно на двете формули на Виет.`,
      },
      {
        title: 'Квадрат на разликата на корените',
        formula: String.raw`(x_1 - x_2)^2 = (x_1 + x_2)^2 - 4x_1 x_2 = \frac{D}{a^2}`,
        text: String.raw`Така намираме разстоянието $|x_1 - x_2| = \frac{\sqrt{D}}{|a|}$ между двете пресечни точки с оста $Ox$.`,
      },
      {
        title: 'Съставяне на уравнение по дадени корени',
        formula: String.raw`x_1 = -2,\, x_2 = 5 \implies S = 3,\, P = -10 \implies x^2 - 3x - 10 = 0`,
        text: String.raw`Внимавай за знака минус пред сбора $S$ в уравнението $x^2 - Sx + P = 0$!`,
      },
    ],
    examples: [
      String.raw`**Разлагане с $a \neq 1$**: разложи $2x^2 - 5x - 3$. Намираме $D = 25 + 24 = 49$, корените са $x_1 = \frac{5 + 7}{4} = 3$ и $x_2 = \frac{5 - 7}{4} = -\frac{1}{2}$. Заместваме в $a(x - x_1)(x - x_2)$: $2(x - 3)\!\left(x + \frac{1}{2}\right) = \mathbf{(x - 3)(2x + 1)}$.`,
      String.raw`**Симетрични изрази без корени**: за $x^2 - 5x + 2 = 0$ имаме $D = 17 > 0$, $x_1 + x_2 = 5$ и $x_1 x_2 = 2$. Тогава **$x_1^2 + x_2^2 = 5^2 - 2(2) = 21$**, а **$\frac{1}{x_1} + \frac{1}{x_2} = \frac{5}{2} = 2{,}5$** без нито един квадратен корен!`,
    ],
    exercises: [
      {
        question: String.raw`Без да намираш корените на $x^2 - 6x + 4 = 0$, пресметни $x_1^2 + x_2^2$ и $\frac{1}{x_1} + \frac{1}{x_2}$.`,
        solution: String.raw`Проверяваме $D = 36 - 16 = 20 > 0$. По формулите на Виет $S = x_1 + x_2 = 6$ и $P = x_1 x_2 = 4$. Получаваме **$x_1^2 + x_2^2 = S^2 - 2P = 36 - 8 = 28$** и **$\frac{1}{x_1} + \frac{1}{x_2} = \frac{S}{P} = \frac{6}{4} = \frac{3}{2}$**.`,
      },
      {
        question: String.raw`Разложи на множители квадратния тричлен $3x^2 + 7x - 6$.`,
        solution: String.raw`Намираме $D = 49 + 72 = 121 = 11^2$, корените са $x_1 = \frac{-7 + 11}{6} = \frac{2}{3}$ и $x_2 = \frac{-7 - 11}{6} = -3$. Разлагаме: $3\!\left(x - \frac{2}{3}\right)(x + 3) = \mathbf{(3x - 2)(x + 3)}$.`,
      },
    ],
  },
  en: {
    title: 'Vieta’s Formulas, Quadratic Factoring & Symmetric Root Expressions',
    history: String.raw`Once you master the [[mathematics/algebra/elementary/quadratic-equations|quadratic formula]], a striking question arises: can we know the **sum**, **product**, signs, and even the sum of squares $x_1^2 + x_2^2$ of the roots **without ever computing the roots themselves**? Published posthumously in **$1615$**, **François Viète’s** treatise answered with two compact identities: $x_1 + x_2 = -\frac{b}{a}$ and $x_1 x_2 = \frac{c}{a}$. They turn monic quadratics $x^2 + px + q = 0$ into instant mental math, deliver exact [[mathematics/algebra/elementary/factoring-and-rational-expressions|quadratic factoring]], and unlock [[mathematics/algebra/elementary/nonlinear-and-quadratic-systems|symmetric nonlinear systems]].`,
    notation: [
      {
        symbol: String.raw`x_1 + x_2 = -\frac{b}{a}, \qquad x_1 \cdot x_2 = \frac{c}{a}`,
        meaning: String.raw`**Vieta’s formulas**: connect roots $x_1, x_2$ directly to the coefficients of $ax^2 + bx + c = 0$ ($a \neq 0$, $D \ge 0$).`,
      },
      {
        symbol: String.raw`ax^2 + bx + c = a(x - x_1)(x - x_2)`,
        meaning: String.raw`**Quadratic factorization**: when $D \ge 0$, every quadratic splits into linear factors (never drop the leading factor $a$!).`,
      },
      {
        symbol: String.raw`x^2 - Sx + P = 0 \quad (S = x_1 + x_2,\, P = x_1 x_2)`,
        meaning: String.raw`**Converse of Vieta**: two numbers $x_1, x_2$ solve this monic quadratic iff their sum is $S$ and their product is $P$.`,
      },
      {
        symbol: String.raw`x_1^2 + x_2^2 = (x_1 + x_2)^2 - 2x_1 x_2`,
        meaning: String.raw`**Symmetric root identity**: every symmetric polynomial in $x_1, x_2$ reduces purely to $S = x_1 + x_2$ and $P = x_1 x_2$.`,
      },
    ],
    axiomsAndDefinitions: String.raw`Four high-leverage uses of Vieta’s formulas in elementary algebra:`,
    axiomsList: [
      String.raw`**Instant mental factoring**: for $x^2 - 7x + 12 = 0$, seek two numbers summing to $+7$ and multiplying to $+12$, spotting **$3$ and $4$** immediately.`,
      String.raw`**Reading root signs (when $D \ge 0$)**: $x_1 x_2 > 0$ means **same signs** (both positive if $x_1 + x_2 > 0$, both negative if $x_1 + x_2 < 0$). Meanwhile $x_1 x_2 < 0$ guarantees **opposite signs**.`,
      String.raw`**Factoring & simplifying rational expressions**: writing $ax^2 + bx + c = a(x - x_1)(x - x_2)$ unlocks instant cancellation in algebraic fractions and sign charts.`,
      String.raw`**Always check $D \ge 0$**: Vieta’s relations describe **real** roots only when the discriminant satisfies $D = b^2 - 4ac \ge 0$.`,
    ],
    theorem: String.raw`**Vieta’s Theorem & Quadratic Factoring**: if $x_1, x_2$ are the roots of $ax^2 + bx + c = 0$ ($a \neq 0$, $D \ge 0$), then $x_1 + x_2 = -\frac{b}{a}$, $x_1 x_2 = \frac{c}{a}$, and $ax^2 + bx + c = a(x - x_1)(x - x_2)$ for all $x$.`,
    proof: [
      {
        step: String.raw`**Step 1 (Write both roots via the quadratic formula)**: for $D = b^2 - 4ac \ge 0$, the two roots are $x_1 = \frac{-b + \sqrt{D}}{2a}$ and $x_2 = \frac{-b - \sqrt{D}}{2a}$.`,
        formula: String.raw`x_1 = \frac{-b + \sqrt{D}}{2a}, \qquad x_2 = \frac{-b - \sqrt{D}}{2a}`,
        reason: String.raw`The two roots sit symmetrically around $-\frac{b}{2a}$ with opposite signs in front of $\sqrt{D}$.`,
      },
      {
        step: String.raw`**Step 2 (Sum the roots)**: add the two fractions over common denominator $2a$, cancelling $+\sqrt{D}$ and $-\sqrt{D}$ cleanly.`,
        formula: String.raw`x_1 + x_2 = \frac{-b + \sqrt{D} - b - \sqrt{D}}{2a} = \frac{-2b}{2a} = -\frac{b}{a}`,
        reason: String.raw`The radical vanishes completely, leaving the pure coefficient ratio $-\frac{b}{a}$.`,
      },
      {
        step: String.raw`**Step 3 (Multiply the roots)**: apply difference of squares $(u + v)(u - v) = u^2 - v^2$ to the numerators.`,
        formula: String.raw`x_1 \cdot x_2 = \frac{(-b)^2 - (\sqrt{D})^2}{4a^2} = \frac{b^2 - (b^2 - 4ac)}{4a^2} = \frac{4ac}{4a^2} = \frac{c}{a}`,
        reason: String.raw`Both $b^2$ terms cancel and dividing numerator and denominator by $4a$ yields $\frac{c}{a}$.`,
      },
      {
        step: String.raw`**Step 4 (Factor the trinomial)**: factor out $a$ and substitute $\frac{b}{a} = -(x_1 + x_2)$ and $\frac{c}{a} = x_1 x_2$.`,
        formula: String.raw`ax^2 + bx + c = a\bigl(x^2 - (x_1 + x_2)x + x_1 x_2\bigr) = a(x - x_1)(x - x_2)`,
        reason: String.raw`Grouping $x^2 - x_1 x - x_2 x + x_1 x_2 = (x - x_1)(x - x_2)$ completes the factorization proof.`,
      },
    ],
    keyProperties: [
      {
        title: 'Sum of squared roots',
        formula: String.raw`x_1^2 + x_2^2 = (x_1 + x_2)^2 - 2x_1 x_2 = S^2 - 2P`,
        text: String.raw`Skip computing radicals by plugging $S = -b/a$ and $P = c/a$ straight into $S^2 - 2P$.`,
      },
      {
        title: 'Sum of reciprocals',
        formula: String.raw`\frac{1}{x_1} + \frac{1}{x_2} = \frac{x_1 + x_2}{x_1 x_2} = -\frac{b}{c} \quad (c \neq 0)`,
        text: String.raw`Combining over the common denominator $x_1 x_2$ reduces the expression immediately to $S / P$.`,
      },
      {
        title: 'Squared gap between roots',
        formula: String.raw`(x_1 - x_2)^2 = (x_1 + x_2)^2 - 4x_1 x_2 = \frac{D}{a^2}`,
        text: String.raw`Gives the horizontal distance $|x_1 - x_2| = \frac{\sqrt{D}}{|a|}$ between the two $x$-intercepts.`,
      },
      {
        title: 'Building a quadratic from chosen roots',
        formula: String.raw`x_1 = -2,\, x_2 = 5 \implies S = 3,\, P = -10 \implies x^2 - 3x - 10 = 0`,
        text: String.raw`Remember the minus sign in front of the sum $S$ inside $x^2 - Sx + P = 0$.`,
      },
    ],
    examples: [
      String.raw`**Factoring when $a \neq 1$**: factor $2x^2 - 5x - 3$. Here $D = 25 + 24 = 49$, so $x_1 = 3$ and $x_2 = -\frac{1}{2}$. Plugging into $a(x - x_1)(x - x_2)$ gives $2(x - 3)\!\left(x + \frac{1}{2}\right) = \mathbf{(x - 3)(2x + 1)}$.`,
      String.raw`**Symmetric expressions without roots**: for $x^2 - 5x + 2 = 0$, $D = 17 > 0$, $S = 5$, and $P = 2$. Hence **$x_1^2 + x_2^2 = 5^2 - 2(2) = 21$** and **$\frac{1}{x_1} + \frac{1}{x_2} = \frac{5}{2} = 2.5$** without ever touching $\sqrt{17}$.`,
    ],
    exercises: [
      {
        question: String.raw`Without solving $x^2 - 6x + 4 = 0$, evaluate $x_1^2 + x_2^2$ and $\frac{1}{x_1} + \frac{1}{x_2}$.`,
        solution: String.raw`Check $D = 36 - 16 = 20 > 0$. By Vieta’s formulas $S = 6$ and $P = 4$. Thus **$x_1^2 + x_2^2 = 36 - 8 = 28$** and **$\frac{1}{x_1} + \frac{1}{x_2} = \frac{6}{4} = \frac{3}{2}$**.`,
      },
      {
        question: String.raw`Factor the quadratic trinomial $3x^2 + 7x - 6$.`,
        solution: String.raw`Compute $D = 49 + 72 = 121 = 11^2$, giving $x_1 = \frac{2}{3}$ and $x_2 = -3$. Therefore $3\!\left(x - \frac{2}{3}\right)(x + 3) = \mathbf{(3x - 2)(x + 3)}$.`,
      },
    ],
  },
  interactive: {
    type: 'vieta-factoring-lab',
    title: {
      bg: String.raw`Лаборатория за формули на Виет: корени $x_1, x_2 \leftrightarrow a(x - x_1)(x - x_2)$`,
      en: 'Vieta’s Formulas & Quadratic Factoring Lab',
    },
    intro: {
      bg: String.raw`Избери старшия коефициент $a$ и корените $x_1, x_2$, за да видиш на живо как се сглобява тричленът $ax^2 + bx + c$, формулите на Виет $S = -b/a, P = c/a$ и симетричните изрази $x_1^2 + x_2^2$.`,
      en: String.raw`Tune leading coefficient $a$ and roots $x_1, x_2$ to see the expanded quadratic $ax^2 + bx + c$, Vieta’s sum and product, and symmetric expressions $x_1^2 + x_2^2$ update live.`,
    },
  },
};
