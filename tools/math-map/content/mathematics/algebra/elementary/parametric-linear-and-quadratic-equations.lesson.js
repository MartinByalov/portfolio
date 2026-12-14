// Lesson: Parametric Linear & Quadratic Equations (BG + EN)
export default {
  meta: {
    id: 'parametric-linear-and-quadratic-equations',
    order: 2.4,
    year: 1591,
    yearLabel: { bg: '1591 г.', en: '1591' },
    figure: { bg: 'Франсоа Виет', en: 'François Viète' },
    timelineNote: {
      bg: 'Франсоа Виет въвежда буквени параметри за коефициентите на уравненията, позволявайки да се изследва цяло семейство уравнения наведнъж.',
      en: 'François Viète introduces letter parameters for coefficients, enabling the analysis of entire families of equations at once.',
    },
    historyImage: {
      wikiTitle: 'François_Viète',
      caption: {
        bg: 'Франсоа Виет (1540 - 1603), бащата на буквените параметри в алгебрата.',
        en: 'François Viète (1540 - 1603), pioneer of symbolic parameters in algebra.',
      },
    },
    prerequisites: [
      'mathematics/algebra/elementary/linear-equations',
      'mathematics/algebra/elementary/quadratic-equations',
      'mathematics/algebra/elementary/vietas-formulas-and-quadratic-factoring',
    ],
    next: [
      'mathematics/algebra/elementary/algebraic-inequalities',
      'mathematics/algebra/elementary/quadratic-functions-and-parabolas',
    ],
  },
  bg: {
    title: 'Параметрични линейни и квадратни уравнения (изследване на корените)',
    history: String.raw`До **$1591$ г.** математиците решавали всяко уравнение поотделно с конкретни числа. Тогава **Франсоа Виет** прави революция: означава неизвестното с гласна буква, а **коефициентите със съгласни (параметри)**! Така едно-единствено **параметрично уравнение** като $(a-2)x = a^2 - 4$ или $m x^2 - 4x + 1 = 0$ описва безкрайно много уравнения наведнъж. Нашата задача вече не е просто да намерим $x$, а да **разгледаме всички възможни случаи** за стойността на параметъра: любимата тема на всички изпити след 7., 8. и 9. клас!`,
    notation: [
      {
        symbol: String.raw`A(a) \cdot x = B(a)`,
        meaning: String.raw`**Параметрично линейно уравнение**: разделяме на два главни случая: $A(a) \neq 0$ (единствен корен $x = B/A$) и $A(a) = 0$ (проверяваме $B(a) = 0$ или $B(a) \neq 0$).`,
      },
      {
        symbol: String.raw`A(m)x^2 + B(m)x + C(m) = 0`,
        meaning: String.raw`**Параметрично квадратно уравнение**: **винаги** първо проверяваме дали старшият коефициент $A(m)$ може да стане $0$ (тогава уравнението е линейно!).`,
      },
      {
        symbol: String.raw`D(m) = B(m)^2 - 4A(m)C(m)`,
        meaning: String.raw`**Дискриминанта като функция на параметъра**: знакът на $D(m)$ ($>0$, $=0$ или $<0$) определя броя на реалните корени при $A(m) \neq 0$.`,
      },
      {
        symbol: String.raw`x_1 x_2 = \frac{C}{A}, \quad x_1 + x_2 = -\frac{B}{A}`,
        meaning: String.raw`**Знаци на корените по Виет**: при $D \ge 0$ двата корена са положителни точно когато $x_1 x_2 > 0$ и $x_1 + x_2 > 0$.`,
      },
    ],
    axiomsAndDefinitions: String.raw`Железният алгоритъм за пълно и безгрешно изследване на параметрично уравнение:`,
    axiomsList: [
      String.raw`**Никога не дели на израз с параметър без проверка!**: преди да напишеш $x = \frac{B}{A}$, отдели случая $A = 0$ и го замести директно в уравнението.`,
      String.raw`**Трите случая при линейно $A x = B$**: (1) $A \neq 0 \implies x = \frac{B}{A}$, (2) $A = 0$ и $B = 0 \implies \forall x \in \mathbb{R}$ (всяко $x$ е решение), (3) $A = 0$ и $B \neq 0 \implies x \in \emptyset$ (няма решение).`,
      String.raw`**Израждане на квадратно в линейно**: в $A(m)x^2 + B(m)x + C(m) = 0$ случаят $A(m) = 0$ дава линейно уравнение с $1$ корен (или $0$/безброй): **не прилагай дискриминанта при $A = 0$**!`,
      String.raw`**Знаци на корените при $A \neq 0, D \ge 0$**: двата корена са положителни $\iff x_1x_2 > 0$ и $x_1+x_2 > 0$, отрицателни $\iff x_1x_2 > 0$ и $x_1+x_2 < 0$, а с различни знаци $\iff x_1x_2 < 0$ (тук $D > 0$ е автоматично!).`,
    ],
    theorem: String.raw`**Теорема (Пълна класификация на параметричното квадратно уравнение)**: за $p(m)x^2 + q(m)x + r(m) = 0$ множеството на реалните корени зависи изцяло от (i) нулирането $p(m) = 0$ (израждане до линейно) и (ii) знака на дискриминантата $D(m) = q(m)^2 - 4p(m)r(m)$ при $p(m) \neq 0$.`,
    proof: [
      {
        step: String.raw`**Стъпка 1 (Проверка за израждане $p(m) = 0$)**: заместваме $p(m) = 0$ в уравнението и го решаваме като линейно.`,
        formula: String.raw`p(m) = 0 \implies q(m)x + r(m) = 0 \implies x = -\frac{r(m)}{q(m)} \quad (\text{ако } q(m) \neq 0)`,
        reason: String.raw`Този случай често дава един-единствен корен, въпреки че уравнението „изглежда“ квадратно!`,
      },
      {
        step: String.raw`**Стъпка 2 (Истински квадратен случай $p(m) \neq 0$)**: отделяме точен квадрат и изразяваме дискриминантата $D(m)$.`,
        formula: String.raw`\left(x + \frac{q}{2p}\right)^2 = \frac{D(m)}{4p^2}, \qquad D(m) = q(m)^2 - 4p(m)r(m)`,
        reason: String.raw`Тъй като $4p^2 > 0$, съществуването на корени зависи единствено от знака на $D(m)$.`,
      },
      {
        step: String.raw`**Стъпка 3 (Разделяне по знака на $D(m)$)**: решаваме неравенствата $D(m) > 0$, $D(m) = 0$ и $D(m) < 0$.`,
        formula: String.raw`D > 0 \implies 2\text{ корена},\quad D = 0 \implies 1\text{ двоен},\quad D < 0 \implies x \in \emptyset`,
        reason: String.raw`Всяка критична стойност на параметъра разделя числовата ос на интервали с постоянен брой корени.`,
      },
      {
        step: String.raw`**Стъпка 4 (Критерий на Виет за знаците на корените)**: при $p \neq 0$ и $D \ge 0$ проверяваме произведението $P = r/p$ и сбора $S = -q/p$.`,
        formula: String.raw`x_1, x_2 > 0 \iff \begin{cases} D \ge 0 \\ P > 0 \\ S > 0 \end{cases}, \qquad x_1 \cdot x_2 < 0 \iff \frac{r}{p} < 0`,
        reason: String.raw`При $r/p < 0$ имаме $-4pr > 0$, следователно $D = q^2 - 4pr > 0$ е изпълнено автоматично!`,
      },
    ],
    keyProperties: [
      {
        title: 'Скритият „единствен корен“',
        formula: String.raw`p(m) = 0 \quad \text{или} \quad (p(m) \neq 0 \text{ и } D(m) = 0)`,
        text: String.raw`Ако задачата пита „за кои $m$ уравнението има **точно един корен**“, **не забравяй** линейния случай $p(m) = 0$!`,
      },
      {
        title: 'Линейно параметрично с разлагане',
        formula: String.raw`(a^2 - 1)x = a - 1 \implies (a-1)(a+1)x = a - 1`,
        text: String.raw`При $a = 1$: $0 \cdot x = 0$ ($\forall x \in \mathbb{R}$). При $a = -1$: $0 \cdot x = -2$ ($\emptyset$). Иначе $x = \frac{1}{a+1}$.`,
      },
      {
        title: 'Корени с противоположни знаци',
        formula: String.raw`x_1 < 0 < x_2 \iff \frac{r(m)}{p(m)} < 0`,
        text: String.raw`Едно-единствено условие! Не е нужно да проверяваш $D > 0$, защото $p \cdot r < 0 \implies -4pr > 0 \implies D > 0$.`,
      },
      {
        title: 'Симетрично условие по Виет',
        formula: String.raw`x_1^2 + x_2^2 = (x_1 + x_2)^2 - 2 x_1 x_2`,
        text: String.raw`Комбинирай условието за $x_1^2 + x_2^2$ със задължителната проверка $D(m) \ge 0$ за реалност на корените.`,
      },
    ],
    examples: [
      String.raw`**Линейно параметрично уравнение**: реши $(a - 3)x = a^2 - 9$ спрямо $x$. Разлагаме дясната страна: $(a - 3)x = (a - 3)(a + 3)$. Случай 1: при **$a \neq 3$** делим на $a - 3$ и получаваме **$x = a + 3$**. Случай 2: при **$a = 3$** уравнението става $0 \cdot x = 0$, следователно **всяко $x \in \mathbb{R}$** е решение.`,
      String.raw`**Точно един корен на квадратно уравнение**: за кои стойности на $m$ уравнението $m x^2 - 4x + 1 = 0$ има точно един реален корен? Случай 1 ($m = 0$): $-4x + 1 = 0 \implies x = \frac{1}{4}$ (**подходящо!**). Случай 2 ($m \neq 0$): $D = 16 - 4m = 0 \implies m = 4$. Отговор: **$m \in \{0, 4\}$**.`,
      String.raw`**Два положителни корена**: за кои $m$ уравнението $x^2 - 2mx + (m + 2) = 0$ има два различни положителни корена? Искаме: (1) $D/4 = m^2 - m - 2 > 0 \implies m \in (-\infty, -1) \cup (2, +\infty)$, (2) $x_1 + x_2 = 2m > 0 \implies m > 0$, (3) $x_1 x_2 = m + 2 > 0 \implies m > -2$. Сечението дава **$m > 2$**.`,
    ],
    exercises: [
      {
        question: String.raw`Реши параметричното уравнение $(a^2 - 4)x = a + 2$ за всички реални стойности на параметъра $a$.`,
        solution: String.raw`Записваме $(a - 2)(a + 2)x = a + 2$. При $a \neq \pm 2$: **$x = \frac{1}{a - 2}$**. При $a = -2$: $0 \cdot x = 0 \implies$ **всяко $x \in \mathbb{R}$**. При $a = 2$: $0 \cdot x = 4 \implies$ **няма решение ($x \in \emptyset$)**.`,
      },
      {
        question: String.raw`За кои стойности на параметъра $m$ уравнението $m x^2 - 6x + 3 = 0$ има поне един реален корен?`,
        solution: String.raw`При $m = 0$: $-6x + 3 = 0 \implies x = \frac{1}{2}$ (има корен!). При $m \neq 0$: искаме $D = 36 - 12m \ge 0 \implies m \le 3$. Обединявайки двата случая ($m = 0$ вече е в $m \le 3$), получаваме **$m \le 3$**.`,
      },
    ],
  },
  en: {
    title: 'Parametric Linear & Quadratic Equations (Case Analysis of Roots)',
    history: String.raw`Before **$1591$**, mathematicians solved each numerical equation separately. Then **François Viète** revolutionized algebra by representing coefficients with **letter parameters**! A single **parametric equation** such as $(a-2)x = a^2 - 4$ or $mx^2 - 4x + 1 = 0$ encodes infinitely many equations at once. Solving it means performing a complete **case analysis** over all possible parameter values, a hallmark of high-school algebra.`,
    notation: [
      {
        symbol: String.raw`A(a) \cdot x = B(a)`,
        meaning: String.raw`**Parametric linear equation**: split into $A(a) \neq 0$ (unique root $x = B/A$) and $A(a) = 0$ (check whether $B(a) = 0$ or $B(a) \neq 0$).`,
      },
      {
        symbol: String.raw`A(m)x^2 + B(m)x + C(m) = 0`,
        meaning: String.raw`**Parametric quadratic equation**: **always** check the degenerate linear case $A(m) = 0$ first!`,
      },
      {
        symbol: String.raw`D(m) = B(m)^2 - 4A(m)C(m)`,
        meaning: String.raw`**Parametric discriminant**: when $A(m) \neq 0$, the sign of $D(m)$ determines whether there are $2$, $1$, or $0$ real roots.`,
      },
      {
        symbol: String.raw`x_1 x_2 = \frac{C}{A}, \quad x_1 + x_2 = -\frac{B}{A}`,
        meaning: String.raw`**Vieta root-sign test**: for $D \ge 0$, both roots are positive iff $x_1 x_2 > 0$ and $x_1 + x_2 > 0$.`,
      },
    ],
    axiomsAndDefinitions: String.raw`The systematic case-analysis checklist for parametric equations:`,
    axiomsList: [
      String.raw`**Never divide by an expression containing the parameter without splitting cases!** Check $A = 0$ separately.`,
      String.raw`**Three linear cases for $Ax = B$**: (1) $A \neq 0 \implies x = B/A$, (2) $A = 0, B = 0 \implies \forall x \in \mathbb{R}$, (3) $A = 0, B \neq 0 \implies \emptyset$.`,
      String.raw`**Degenerate quadratic ($A(m) = 0$)**: collapses to a linear equation, so do not apply the discriminant formula there!`,
      String.raw`**Root signs for $A \neq 0, D \ge 0$**: both positive $\iff P > 0, S > 0$, both negative $\iff P > 0, S < 0$, and opposite signs $\iff P < 0$ ($D > 0$ is automatic!).`,
    ],
    theorem: String.raw`**Theorem (Complete Classification of a Parametric Quadratic)**: for $p(m)x^2 + q(m)x + r(m) = 0$, the real solution set is completely governed by (i) whether $p(m) = 0$ (linear collapse) and (ii) the sign of $D(m) = q(m)^2 - 4p(m)r(m)$ when $p(m) \neq 0$.`,
    proof: [
      {
        step: String.raw`**Step 1 (Linear collapse $p(m) = 0$)**: substitute $p(m) = 0$ directly into the equation.`,
        formula: String.raw`p(m) = 0 \implies q(m)x + r(m) = 0 \implies x = -\frac{r(m)}{q(m)} \quad (\text{if } q(m) \neq 0)`,
        reason: String.raw`This case often contributes an extra parameter value with exactly one root.`,
      },
      {
        step: String.raw`**Step 2 (True quadratic $p(m) \neq 0$)**: complete the square to isolate $D(m)$.`,
        formula: String.raw`\left(x + \frac{q}{2p}\right)^2 = \frac{D(m)}{4p^2}, \qquad D(m) = q(m)^2 - 4p(m)r(m)`,
        reason: String.raw`Since $4p^2 > 0$, real solvability depends solely on the sign of $D(m)$.`,
      },
      {
        step: String.raw`**Step 3 (Split by sign of $D(m)$)**: solve $D(m) > 0$, $D(m) = 0$, and $D(m) < 0$.`,
        formula: String.raw`D > 0 \implies 2\text{ roots},\quad D = 0 \implies 1\text{ double root},\quad D < 0 \implies \emptyset`,
        reason: String.raw`Critical values of $m$ partition the real line into intervals with a constant root count.`,
      },
      {
        step: String.raw`**Step 4 (Vieta sign criteria)**: when $p \neq 0$ and $D \ge 0$, combine $P = r/p$ and $S = -q/p$.`,
        formula: String.raw`x_1, x_2 > 0 \iff \begin{cases} D \ge 0 \\ P > 0 \\ S > 0 \end{cases}, \qquad x_1 \cdot x_2 < 0 \iff \frac{r}{p} < 0`,
        reason: String.raw`Whenever $r/p < 0$, we automatically get $-4pr > 0$, so $D = q^2 - 4pr > 0$ holds for free.`,
      },
    ],
    keyProperties: [
      {
        title: 'The hidden “exactly one root” case',
        formula: String.raw`p(m) = 0 \quad \text{or} \quad (p(m) \neq 0 \text{ and } D(m) = 0)`,
        text: String.raw`Never forget $p(m) = 0$ when asked for parameter values yielding exactly one root!`,
      },
      {
        title: 'Factoring parametric linear equations',
        formula: String.raw`(a^2 - 1)x = a - 1 \implies (a-1)(a+1)x = a - 1`,
        text: String.raw`$a = 1$: all $x \in \mathbb{R}$. $a = -1$: no solution. Otherwise $x = \frac{1}{a+1}$.`,
      },
      {
        title: 'Opposite-sign roots',
        formula: String.raw`x_1 < 0 < x_2 \iff \frac{r(m)}{p(m)} < 0`,
        text: String.raw`One condition suffices because $pr < 0$ forces $D = q^2 - 4pr > 0$.`,
      },
      {
        title: 'Vieta plus reality check',
        formula: String.raw`x_1^2 + x_2^2 = (x_1 + x_2)^2 - 2x_1 x_2`,
        text: String.raw`Always intersect any Vieta condition with $D(m) \ge 0$ to guarantee real roots.`,
      },
    ],
    examples: [
      String.raw`**Parametric linear equation**: solve $(a - 3)x = a^2 - 9 = (a - 3)(a + 3)$. For $a \neq 3$, **$x = a + 3$**. For $a = 3$, $0 \cdot x = 0$, so **every $x \in \mathbb{R}$** is a solution.`,
      String.raw`**Exactly one real root**: solve $mx^2 - 4x + 1 = 0$ for one root. Case $m = 0$ gives $-4x + 1 = 0 \implies x = \frac{1}{4}$ (valid!). Case $m \neq 0$ with $D = 16 - 4m = 0$ gives $m = 4$. Answer: **$m \in \{0, 4\}$**.`,
      String.raw`**Two distinct positive roots**: for $x^2 - 2mx + (m + 2) = 0$, require $D/4 = m^2 - m - 2 > 0$, $2m > 0$, and $m + 2 > 0$, whose intersection is **$m > 2$**.`,
    ],
    exercises: [
      {
        question: String.raw`Solve $(a^2 - 4)x = a + 2$ for all real values of parameter $a$.`,
        solution: String.raw`For $a \neq \pm 2$: **$x = \frac{1}{a - 2}$**. For $a = -2$: **every $x \in \mathbb{R}$**. For $a = 2$: **no solution ($\emptyset$)**.`,
      },
      {
        question: String.raw`For which $m$ does $mx^2 - 6x + 3 = 0$ have at least one real root?`,
        solution: String.raw`$m = 0$ gives $x = \frac{1}{2}$, and $m \neq 0$ requires $D = 36 - 12m \ge 0 \implies m \le 3$. Combined answer: **$m \le 3$**.`,
      },
    ],
  },
  interactive: {
    type: 'parametric-eq-lab',
    title: {
      bg: 'Лаборатория за параметрично уравнение $m x^2 - 4x + 1 = 0$',
      en: 'Parametric Equation Explorer $m x^2 - 4x + 1 = 0$',
    },
    intro: {
      bg: 'Плъзгай параметъра $m$ през критичните точки $m = 0$ (израждане до права!) и $m = 4$ ($D = 0$), за да видиш как графиката и броят на реалните корени се променят на живо.',
      en: 'Slide parameter $m$ through the critical values $m = 0$ (linear collapse!) and $m = 4$ ($D = 0$) to watch the graph and real root count change live.',
    },
  },
};
