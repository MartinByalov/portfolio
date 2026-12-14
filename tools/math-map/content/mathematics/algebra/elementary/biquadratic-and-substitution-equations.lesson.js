// Lesson: Biquadratic Equations & Equations Reducible by Substitution (BG + EN)
export default {
  meta: {
    id: 'biquadratic-and-substitution-equations',
    order: 2.35,
    year: 1540,
    yearLabel: { bg: '1540 г.', en: '1540' },
    figure: { bg: 'Лудовико Ферари', en: 'Lodovico Ferrari' },
    timelineNote: {
      bg: 'През 1540 г. Лудовико Ферари открива как уравненията от четвърта степен (и най-вече биквадратните) се свеждат чрез полагане до квадратни уравнения.',
      en: 'In 1540 Lodovico Ferrari shows how fourth-degree equations (and especially biquadratic equations) reduce via substitution to quadratic equations.',
    },
    historyImage: {
      wikiTitle: 'Lodovico_Ferrari',
      caption: {
        bg: 'Лудовико Ферари (1522 - 1565), ученик на Кардано, решил уравнението от четвърта степен чрез свеждане до квадратни.',
        en: 'Lodovico Ferrari (1522 - 1565), Cardano’s student who solved the quartic by reducing it to quadratics.',
      },
    },
    prerequisites: [
      'mathematics/algebra/elementary/quadratic-equations',
      'mathematics/algebra/elementary/vietas-formulas-and-quadratic-factoring',
      'mathematics/algebra/elementary/polynomial-roots-bezout-and-horner',
    ],
    next: [
      'mathematics/algebra/elementary/algebraic-inequalities',
      'mathematics/algebra/elementary/rational-and-radical-equations',
    ],
  },
  bg: {
    title: 'Биквадратни уравнения и уравнения, свеждащи се до квадратни чрез полагане',
    history: String.raw`Уравненията от четвърта степен изглеждат плашещи, докато не забележиш скритата симетрия в тях. През **$1540$ г.** младият италиански математик **Лудовико Ферари** (едва $18$-годишен!) намира как четвъртата степен се разбива на [[mathematics/algebra/elementary/quadratic-equations|квадратни уравнения]]. Най-красивият и най-често срещан случай в училище е **биквадратното уравнение** $ax^4 + bx^2 + c = 0$: с едно-единствено **полагане $t = x^2 \ge 0$** четвъртата степен мигновено се превръща в обикновено квадратно уравнение $at^2 + bt + c = 0$!`,
    notation: [
      {
        symbol: String.raw`ax^4 + bx^2 + c = 0 \quad (a \neq 0)`,
        meaning: String.raw`**Биквадратно уравнение**: съдържа само четни степени на $x$ ($x^4$, $x^2$ и свободен член $c$).`,
      },
      {
        symbol: String.raw`t = x^2 \ge 0 \implies at^2 + bt + c = 0`,
        meaning: String.raw`**Полагане с условие**: $t$ задължително е **неотрицателно** ($t \ge 0$), защото квадратът на реално число никога не е отрицателен!`,
      },
      {
        symbol: String.raw`t > 0 \implies x = \pm\sqrt{t},\quad t = 0 \implies x = 0,\quad t < 0 \implies \varnothing`,
        meaning: String.raw`**Връщане в полагането**: всеки положителен корен $t > 0$ ражда **два** симетрични корена $\pm\sqrt{t}$, а отрицателните $t < 0$ се отхвърлят.`,
      },
      {
        symbol: String.raw`u = f(x) \implies au^2 + bu + c = 0`,
        meaning: String.raw`**Общо полагане**: повтарящ се блок като $(x^2 - 3x)$ или $(x + \frac{1}{x})$ се заменя с нова буква $u$.`,
      },
    ],
    axiomsAndDefinitions: String.raw`Трите най-важни правила при решаване на уравнения чрез полагане:`,
    axiomsList: [
      String.raw`**Брой на корените на биквадратно уравнение**: $ax^4 + bx^2 + c = 0$ може да има **$0$, $1$, $2$, $3$ или $4$** реални корена (в зависимост от знаците на $t_1$ и $t_2$!).`,
      String.raw`**Никога не забравяй знака $\pm$**: от $x^2 = 9$ следват **два** корена $x = 3$ и $x = -3$, а от $x^2 = -4$ няма реални решения.`,
      String.raw`**Повтарящ се квадратен блок**: при уравнение като $(x^2 + 2x)^2 - 5(x^2 + 2x) + 6 = 0$ НЕ разкривай четвъртата степен! Положи $u = x^2 + 2x$, реши $u^2 - 5u + 6 = 0$ ($u_1 = 2, u_2 = 3$) и после реши двете лесни квадратни уравнения.`,
      String.raw`**Симетрични (реципрочни) уравнения**: при $x^4 + ax^3 + bx^2 + ax + 1 = 0$ делим на $x^2$ ($x \neq 0$) и полагаме $u = x + \frac{1}{x}$, като използваме $x^2 + \frac{1}{x^2} = u^2 - 2$.`,
    ],
    theorem: String.raw`**Теорема (Пълен критерий за четирите корена на биквадратно уравнение)**: биквадратното уравнение $ax^4 + bx^2 + c = 0$ ($a \neq 0$) има точно $4$ различни реални корена тогава и само тогава, когато помощното уравнение $at^2 + bt + c = 0$ има два различни положителни корена: $D = b^2 - 4ac > 0$, $-\frac{b}{a} > 0$ и $\frac{c}{a} > 0$.`,
    proof: [
      {
        step: String.raw`**Стъпка 1 (Полагане $t = x^2$)**: заместваме $x^2 = t$ и $x^4 = t^2$, за да получим помощното квадратно уравнение.`,
        formula: String.raw`at^2 + bt + c = 0,\quad t = x^2 \ge 0`,
        reason: String.raw`Всяко реално решение $x$ поражда неотрицателен корен $t = x^2$ на квадратното уравнение.`,
      },
      {
        step: String.raw`**Стъпка 2 (Условие за два различни корена $t_1 \neq t_2$)**: дискриминантата на помощното уравнение трябва да е строго положителна.`,
        formula: String.raw`D = b^2 - 4ac > 0 \implies t_1 \neq t_2 \in \mathbb{R}`,
        reason: String.raw`При $D \le 0$ има най-много един корен $t$, който може да даде най-много $2$ стойности за $x$.`,
      },
      {
        step: String.raw`**Стъпка 3 (И двата корена да са строго положителни)**: по [[mathematics/algebra/elementary/vietas-formulas-and-quadratic-factoring|формулите на Виет]] две числа $t_1, t_2$ са едновременно положителни точно когато сборът и произведението им са положителни.`,
        formula: String.raw`t_1 + t_2 = -\frac{b}{a} > 0,\qquad t_1 \cdot t_2 = \frac{c}{a} > 0`,
        reason: String.raw`Ако $t_1 \cdot t_2 > 0$, двата корена имат еднакъв знак, а $t_1 + t_2 > 0$ гарантира, че този знак е плюс.`,
      },
      {
        step: String.raw`**Стъпка 4 (Четирите корена)**: извличаме квадратен корен от двата различни положителни корена $t_1 > 0$ и $t_2 > 0$.`,
        formula: String.raw`x_{1,2} = \pm\sqrt{t_1},\quad x_{3,4} = \pm\sqrt{t_2}`,
        reason: String.raw`Получаваме точно $4$ различни реални корена, разположени симетрично спрямо нулата.`,
      },
    ],
    keyProperties: [
      {
        title: 'Филтърът t ≥ 0',
        formula: String.raw`t > 0 \to 2 \text{ корена},\quad t = 0 \to 1 \text{ корен},\quad t < 0 \to 0`,
        text: String.raw`Броят на реалните корени на $ax^4 + bx^2 + c = 0$ се определя мигновено от знаците на $t_1$ и $t_2$.`,
      },
      {
        title: 'Симетрия на графиката',
        formula: String.raw`f(-x) = f(x) \implies \text{четна функция}`,
        text: String.raw`Биквадратната крива е огледална спрямо оста $Oy$, затова ненулевите корени винаги идват по двойки $\pm r$.`,
      },
      {
        title: 'Полагане на повтарящ се блок',
        formula: String.raw`(x^2 + px)^2 + A(x^2 + px) + B = 0 \xrightarrow{u = x^2 + px} u^2 + Au + B = 0`,
        text: String.raw`Разпознаването на общ квадратен блок спестява разкриване до $4$-та степен.`,
      },
      {
        title: 'Симетрично (реципрочно) полагане',
        formula: String.raw`u = x + \frac{1}{x} \implies x^2 + \frac{1}{x^2} = u^2 - 2`,
        text: String.raw`Делението на $x^2$ превръща всяко симетрично уравнение от $4$-та степен в квадратно уравнение за $u$.`,
      },
    ],
    examples: [
      String.raw`**Класическо биквадратно уравнение**: реши $x^4 - 13x^2 + 36 = 0$. Полагаме $t = x^2 \ge 0$: $t^2 - 13t + 36 = 0$. По Виет $t_1 = 4$ и $t_2 = 9$ (и двата са положителни). Връщаме се: $x^2 = 4 \implies x = \pm 2$ и $x^2 = 9 \implies x = \pm 3$. Общо $4$ корена: **$\{-3, -2, 2, 3\}$**.`,
      String.raw`**Отхвърляне на отрицателен корен $t$**: реши $x^4 - 5x^2 - 36 = 0$. Полагаме $t = x^2 \ge 0$: $t^2 - 5t - 36 = 0$, откъдето $t_1 = 9$ и $t_2 = -4$. Коренът $t_2 = -4 < 0$ не дава реални решения ($x^2 = -4$ е невъзможно). Остава само $x^2 = 9 \implies x = \pm 3$.`,
      String.raw`**Полагане на цял израз**: реши $(x^2 - 3x)^2 - 2(x^2 - 3x) - 8 = 0$. Полагаме $u = x^2 - 3x$: $u^2 - 2u - 8 = 0 \implies u_1 = 4$ или $u_2 = -2$. Решаваме двете квадратни: $x^2 - 3x - 4 = 0 \implies x \in \{-1, 4\}$ и $x^2 - 3x + 2 = 0 \implies x \in \{1, 2\}$. Отговор: **$\{-1, 1, 2, 4\}$**.`,
    ],
    exercises: [
      {
        question: String.raw`Реши биквадратното уравнение $x^4 - 10x^2 + 9 = 0$.`,
        solution: String.raw`Полагаме $t = x^2 \ge 0$: $t^2 - 10t + 9 = 0 \implies t_1 = 1$, $t_2 = 9$. И двата са положителни, затова $x^2 = 1 \implies x = \pm 1$ и $x^2 = 9 \implies x = \pm 3$. Решенията са $\{-3, -1, 1, 3\}$.`,
      },
      {
        question: String.raw`Реши чрез полагане уравнението $(x^2 + x)^2 - 8(x^2 + x) + 12 = 0$.`,
        solution: String.raw`Полагаме $u = x^2 + x$: $u^2 - 8u + 12 = 0 \implies u_1 = 2$, $u_2 = 6$. Първо: $x^2 + x - 2 = 0 \implies x_1 = -2, x_2 = 1$. Второ: $x^2 + x - 6 = 0 \implies x_3 = -3, x_4 = 2$. Отговор: $\{-3, -2, 1, 2\}$.`,
      },
    ],
  },
  en: {
    title: 'Biquadratic Equations & Equations Reducible by Substitution',
    history: String.raw`Fourth-degree equations look daunting until you spot their hidden symmetry. In **$1540$**, the $18$-year-old Italian mathematician **Lodovico Ferrari** discovered how quartics split into [[mathematics/algebra/elementary/quadratic-equations|quadratic equations]]. The most classic school case is the **biquadratic equation** $ax^4 + bx^2 + c = 0$: one clean **substitution $t = x^2 \ge 0$** immediately collapses degree $4$ into the ordinary quadratic $at^2 + bt + c = 0$!`,
    notation: [
      {
        symbol: String.raw`ax^4 + bx^2 + c = 0 \quad (a \neq 0)`,
        meaning: String.raw`**Biquadratic equation**: contains only even powers of $x$ ($x^4$, $x^2$, and constant $c$).`,
      },
      {
        symbol: String.raw`t = x^2 \ge 0 \implies at^2 + bt + c = 0`,
        meaning: String.raw`**Constrained substitution**: $t$ must be **nonnegative** ($t \ge 0$) because a real square is never negative.`,
      },
      {
        symbol: String.raw`t > 0 \implies x = \pm\sqrt{t},\quad t = 0 \implies x = 0,\quad t < 0 \implies \varnothing`,
        meaning: String.raw`**Back-substitution**: each $t > 0$ yields **two** symmetric roots $\pm\sqrt{t}$, while any $t < 0$ is discarded.`,
      },
      {
        symbol: String.raw`u = f(x) \implies au^2 + bu + c = 0`,
        meaning: String.raw`**General substitution**: replace any repeating block like $(x^2 - 3x)$ or $(x + \frac{1}{x})$ with a single variable $u$.`,
      },
    ],
    axiomsAndDefinitions: String.raw`Key rules for solving higher-degree equations by substitution:`,
    axiomsList: [
      String.raw`**Root count**: $ax^4 + bx^2 + c = 0$ can have **$0, 1, 2, 3,$ or $4$** real roots depending on the signs of $t_1$ and $t_2$.`,
      String.raw`**Never drop $\pm$**: $x^2 = 9$ produces **two** roots $x = 3$ and $x = -3$, whereas $x^2 = -4$ has no real roots.`,
      String.raw`**Repeating blocks**: for $(x^2 + 2x)^2 - 5(x^2 + 2x) + 6 = 0$, never expand the quartic! Substitute $u = x^2 + 2x$, solve $u^2 - 5u + 6 = 0$ ($u = 2, 3$), then solve two simple quadratics.`,
      String.raw`**Reciprocal quartics**: divide $x^4 + ax^3 + bx^2 + ax + 1 = 0$ by $x^2$ and set $u = x + \frac{1}{x}$ using $x^2 + \frac{1}{x^2} = u^2 - 2$.`,
    ],
    theorem: String.raw`**Theorem (Exact Criterion for Four Real Roots of a Biquadratic)**: the biquadratic $ax^4 + bx^2 + c = 0$ ($a \neq 0$) has $4$ distinct real roots if and only if $at^2 + bt + c = 0$ has two distinct positive roots: $D = b^2 - 4ac > 0$, $-\frac{b}{a} > 0$, and $\frac{c}{a} > 0$.`,
    proof: [
      {
        step: String.raw`**Step 1 (Substitute $t = x^2$)**: rewrite $x^4 = t^2$ and $x^2 = t$ to form the auxiliary quadratic.`,
        formula: String.raw`at^2 + bt + c = 0,\quad t = x^2 \ge 0`,
        reason: String.raw`Every real root $x$ corresponds to a nonnegative root $t = x^2$ of the quadratic.`,
      },
      {
        step: String.raw`**Step 2 (Two distinct roots $t_1 \neq t_2$)**: require a strictly positive discriminant.`,
        formula: String.raw`D = b^2 - 4ac > 0 \implies t_1 \neq t_2 \in \mathbb{R}`,
        reason: String.raw`If $D \le 0$, at most one $t$-value exists, yielding at most $2$ real $x$-roots.`,
      },
      {
        step: String.raw`**Step 3 (Both $t_1, t_2$ strictly positive)**: by [[mathematics/algebra/elementary/vietas-formulas-and-quadratic-factoring|Vieta’s formulas]], two real numbers are both positive iff their sum and product are positive.`,
        formula: String.raw`t_1 + t_2 = -\frac{b}{a} > 0,\qquad t_1 \cdot t_2 = \frac{c}{a} > 0`,
        reason: String.raw`Positive product forces equal signs, and positive sum forces both to be positive.`,
      },
      {
        step: String.raw`**Step 4 (Four symmetric roots)**: take square roots of $t_1 > 0$ and $t_2 > 0$.`,
        formula: String.raw`x_{1,2} = \pm\sqrt{t_1},\quad x_{3,4} = \pm\sqrt{t_2}`,
        reason: String.raw`This produces exactly $4$ distinct real roots placed symmetrically around $0$.`,
      },
    ],
    keyProperties: [
      {
        title: 'The t ≥ 0 filter',
        formula: String.raw`t > 0 \to 2 \text{ roots},\quad t = 0 \to 1 \text{ root},\quad t < 0 \to 0`,
        text: String.raw`The number of real roots of $ax^4 + bx^2 + c = 0$ is read directly from the signs of $t_1$ and $t_2$.`,
      },
      {
        title: 'Even-function symmetry',
        formula: String.raw`f(-x) = f(x)`,
        text: String.raw`Biquadratic curves are symmetric across the $y$-axis, so nonzero real roots always come in $\pm r$ pairs.`,
      },
      {
        title: 'Repeating-block substitution',
        formula: String.raw`(x^2 + px)^2 + A(x^2 + px) + B = 0 \xrightarrow{u = x^2 + px} u^2 + Au + B = 0`,
        text: String.raw`Spotting a shared quadratic block avoids expanding to degree $4$.`,
      },
      {
        title: 'Reciprocal substitution',
        formula: String.raw`u = x + \frac{1}{x} \implies x^2 + \frac{1}{x^2} = u^2 - 2`,
        text: String.raw`Dividing a symmetric quartic by $x^2$ turns it directly into a quadratic in $u$.`,
      },
    ],
    examples: [
      String.raw`**Classic biquadratic**: solve $x^4 - 13x^2 + 36 = 0$. Set $t = x^2 \ge 0$: $t^2 - 13t + 36 = 0 \implies t_1 = 4, t_2 = 9$. Back-substituting gives $x = \pm 2$ and $x = \pm 3$, so **$\{-3, -2, 2, 3\}$**.`,
      String.raw`**Discarding a negative $t$**: solve $x^4 - 5x^2 - 36 = 0$. Then $t^2 - 5t - 36 = 0 \implies t_1 = 9, t_2 = -4$. Reject $t_2 = -4 < 0$ ($x^2 = -4$ has no real roots), leaving only $x = \pm 3$.`,
      String.raw`**Block substitution**: solve $(x^2 - 3x)^2 - 2(x^2 - 3x) - 8 = 0$. Set $u = x^2 - 3x$: $u^2 - 2u - 8 = 0 \implies u = 4$ or $u = -2$. Solving $x^2 - 3x - 4 = 0$ and $x^2 - 3x + 2 = 0$ yields **$\{-1, 1, 2, 4\}$**.`,
    ],
    exercises: [
      {
        question: String.raw`Solve the biquadratic equation $x^4 - 10x^2 + 9 = 0$.`,
        solution: String.raw`Set $t = x^2 \ge 0$: $t^2 - 10t + 9 = 0 \implies t_1 = 1, t_2 = 9$. Hence $x \in \{-3, -1, 1, 3\}$.`,
      },
      {
        question: String.raw`Solve $(x^2 + x)^2 - 8(x^2 + x) + 12 = 0$ by substitution.`,
        solution: String.raw`Set $u = x^2 + x$: $u^2 - 8u + 12 = 0 \implies u = 2$ or $u = 6$. Solving $x^2 + x - 2 = 0$ gives $-2, 1$ and $x^2 + x - 6 = 0$ gives $-3, 2$. Answer: $\{-3, -2, 1, 2\}$.`,
      },
    ],
  },
  interactive: {
    type: 'biquadratic-sub-lab',
    title: {
      bg: String.raw`Лаборатория за биквадратно уравнение $ax^4 + bx^2 + c = 0$`,
      en: String.raw`Biquadratic Substitution Lab $ax^4 + bx^2 + c = 0$`,
    },
    intro: {
      bg: String.raw`Изменяй коефициентите $a, b, c$, за да видиш помощното уравнение за $t = x^2$, кои корени $t \ge 0$ оцеляват и колко ($0, 1, 2, 3$ или $4$) реални корена пресичат оста $Ox$.`,
      en: String.raw`Tune $a, b, c$ to inspect the auxiliary quadratic in $t = x^2$, which roots $t \ge 0$ survive, and how many ($0, 1, 2, 3,$ or $4$) real roots cross the $x$-axis.`,
    },
  },
};
