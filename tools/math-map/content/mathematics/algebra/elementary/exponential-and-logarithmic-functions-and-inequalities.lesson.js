// Lesson: Exponential and Logarithmic Functions: Graphs, Monotonicity & Inequalities (BG + EN)
export default {
  meta: {
    id: 'exponential-and-logarithmic-functions-and-inequalities',
    order: 5.2,
    year: 1697,
    yearLabel: { bg: '1697 г.', en: '1697' },
    figure: { bg: 'Йохан Бернули', en: 'Johann Bernoulli' },
    timelineNote: {
      bg: 'Йохан Бернули изучава систематично показателната функция y = a^x и връзката ѝ с логаритмичната крива като взаимно обратни функции.',
      en: 'Johann Bernoulli systematically studies the exponential function y = a^x alongside its inverse logarithmic curve.',
    },
    historyImage: {
      wikiTitle: 'Johann_Bernoulli',
      caption: {
        bg: 'Йохан Бернули (1667 - 1748), положил основите на системното изследване на показателната и логаритмичната функция.',
        en: 'Johann Bernoulli (1667 - 1748), pioneer in the systematic study of exponential and logarithmic functions.',
      },
    },
    prerequisites: [
      'mathematics/arithmetic/real/logarithms',
      'mathematics/algebra/elementary/exponential-and-logarithmic-equations',
      'mathematics/algebra/elementary/linear-inequalities-and-intervals',
    ],
    next: [
      'mathematics/analysis/functions/functions-and-graphs',
      'mathematics/analysis/differential/derivatives',
    ],
  },
  bg: {
    title: 'Показателна и логаритмична функция: графики, монотонност и неравенства',
    history: String.raw`Когато решаваме [[mathematics/algebra/elementary/exponential-and-logarithmic-equations|показателни и логаритмични уравнения]], основата $a$ може да бъде и $2$, и $\frac{1}{2}$, без това да променя знака „$=$“. При **неравенствата** обаче настъпва най-важният обрат в гимназиалната алгебра! През **$1697$ г.** швейцарският математик **Йохан Бернули** изучава графиките на $y = a^x$ и обратната ѝ функция $y = \log_a x$. При **$a > 1$** и двете криви се изкачват нагоре (**запазват знака** на неравенството), докато при **$0 < a < 1$** те се спускат надолу и **обръщат знака** наобратно!`,
    notation: [
      {
        symbol: String.raw`y = a^x \quad (a > 0,\, a \neq 1)`,
        meaning: String.raw`**Показателна функция**: дефинирана за всяко $x \in \mathbb{R}$, приема само положителни стойности ($y > 0$) и винаги минава през точката **$(0, 1)$**.`,
      },
      {
        symbol: String.raw`y = \log_a x \quad (a > 0,\, a \neq 1)`,
        meaning: String.raw`**Логаритмична функция**: обратната на $a^x$, дефинирана само за **$x > 0$**, с множество от стойности цялото $\mathbb{R}$ и винаги минаваща през **$(1, 0)$**.`,
      },
      {
        symbol: String.raw`a > 1 \implies \text{строго растяща}`,
        meaning: String.raw`**Запазване на знака**: при основа по-голяма от $1$ по-големият аргумент дава по-голяма стойност ($a^u > a^v \iff u > v$).`,
      },
      {
        symbol: String.raw`0 < a < 1 \implies \text{строго намаляваща}`,
        meaning: String.raw`**Обръщане на знака**: при основа между $0$ и $1$ по-големият аргумент дава по-малка стойност ($a^u > a^v \iff u < v$).`,
      },
    ],
    axiomsAndDefinitions: String.raw`Всички графични свойства и правила за показателни и логаритмични неравенства следват от четири ключови факта:`,
    axiomsList: [
      String.raw`**Огледална симетрия спрямо $y = x$**: точката $(u, v)$ лежи на графиката $y = a^x$ точно когато $(v, u)$ лежи на $y = \log_a x$, защото $v = a^u \iff u = \log_a v$.`,
      String.raw`**Асимптоти**: кривата $y = a^x$ се приближава безкрайно до хоризонталната ос $y = 0$, без да я пресича, а $y = \log_a x$ се доближава до вертикалната ос $x = 0$ отдясно.`,
      String.raw`**Правило за показателни неравенства**: свеждаме до еднаква основа $a^{f(x)} > a^{g(x)}$. При **$a > 1$** пишем $f(x) > g(x)$, а при **$0 < a < 1$** обръщаме знака в $f(x) < g(x)$.`,
      String.raw`**Задължително ДМ при логаритмични неравенства**: преди да махнем $\log_a$ в $\log_a f(x) > \log_a g(x)$, **задължително** изискваме $f(x) > 0$ и $g(x) > 0$, и накрая пресичаме с ДМ!`,
    ],
    theorem: String.raw`**Теорема (Монотонност и равносилност на показателни и логаритмични неравенства)**: за основа $a > 0$, $a \neq 1$ показателната функция $a^x$ и логаритмичната функция $\log_a x$ са **строго растящи при $a > 1$** и **строго намаляващи при $0 < a < 1$**. Следователно за $f(x) > 0, g(x) > 0$: **$\log_a f(x) > \log_a g(x) \iff f(x) > g(x)$ при $a > 1$** и **$\iff f(x) < g(x)$ при $0 < a < 1$**.`,
    proof: [
      {
        step: String.raw`Нека $u < v$ са произволни реални числа. Записваме разликата $a^v - a^u$, като изнасяме положителния множител $a^u > 0$ пред скоби.`,
        formula: String.raw`a^v - a^u = a^u \cdot (a^{v - u} - 1), \qquad v - u > 0`,
        reason: String.raw`Тъй като $a^u > 0$, знакът на разликата $a^v - a^u$ зависи единствено от знака на $a^{v-u} - 1$.`,
      },
      {
        step: String.raw`Разделяме двата режима за основата $a$ при положителен показател $d = v - u > 0$.`,
        formula: String.raw`a > 1 \implies a^d > 1 \implies a^v > a^u, \qquad 0 < a < 1 \implies a^d < 1 \implies a^v < a^u`,
        reason: String.raw`Умножаването на число по-голямо от $1$ расте, а на число между $0$ и $1$ намалява, следователно $a^x$ е строго растяща при $a > 1$ и строго намаляваща при $0 < a < 1$.`,
      },
      {
        step: String.raw`За логаритмичната функция полагаме $u = \log_a f(x)$ и $v = \log_a g(x)$ при допустимите стойности $f(x) > 0$ и $g(x) > 0$.`,
        formula: String.raw`f(x) = a^u, \qquad g(x) = a^v`,
        reason: String.raw`По дефиниция на логаритъма това превръща сравнението между $f(x)$ и $g(x)$ обратно в сравнение на две степени с основа $a$.`,
      },
      {
        step: String.raw`Прилагаме доказаната монотонност на $a^x$ в обратна посока, за да сравним $u$ и $v$.`,
        formula: String.raw`\text{При } a > 1: \, u > v \iff a^u > a^v \iff f(x) > g(x) \qquad \text{При } 0 < a < 1: \, u > v \iff a^u < a^v \iff f(x) < g(x)`,
        reason: String.raw`Строгата монотонност гарантира двупосочна равносилност в рамките на ДМ ($f(x) > 0$ и $g(x) > 0$).`,
      },
    ],
    keyProperties: [
      {
        title: 'Общата точка на всички графики',
        formula: String.raw`a^0 = 1 \,\text{ за } y = a^x, \qquad \log_a 1 = 0 \,\text{ за } y = \log_a x`,
        text: String.raw`Без значение каква е допустимата основа $a$, всяка показателна крива минава през $(0, 1)$, а всяка логаритмична през $(1, 0)$.`,
      },
      {
        title: 'Смяна на знака при 0 < a < 1',
        formula: String.raw`\left(\frac{1}{2}\right)^x > \frac{1}{8} = \left(\frac{1}{2}\right)^3 \iff x < 3`,
        text: String.raw`Основата $\frac{1}{2}$ е по-малка от $1$, затова при сваляне на показателите знакът $>$ се обръща в $<$.`,
      },
      {
        title: 'Капанът на забравеното ДМ',
        formula: String.raw`\log_{0.5}(x - 2) > 0 \iff 0 < x - 2 < 1 \iff x \in (2, 3)`,
        text: String.raw`Ако забравим $x - 2 > 0$, ще получим грешно $x < 3$, което включва недопустимите числа $x \le 2$!`,
      },
      {
        title: 'Преход към основа a > 1',
        formula: String.raw`\left(\frac{1}{3}\right)^x = 3^{-x}, \qquad \log_{1/2} x = -\log_2 x`,
        text: String.raw`Винаги можеш да обърнеш дробната основа в цяла, стига да внимаваш със знака минус пред показателя или логаритъма.`,
      },
    ],
    examples: [
      String.raw`**Показателно неравенство с $0 < a < 1$**: реши $\left(\frac{1}{3}\right)^{2x - 1} \ge \frac{1}{27}$. Записваме $\frac{1}{27} = \left(\frac{1}{3}\right)^3$. Тъй като $0 < \frac{1}{3} < 1$, обръщаме знака: $2x - 1 \le 3 \implies 2x \le 4 \implies \mathbf{x \le 2}$, тоест $x \in (-\infty, 2]$.`,
      String.raw`**Логаритмично неравенство с $a > 1$**: реши $\log_2(3x - 5) < 2$. Първо ДМ: $3x - 5 > 0 \implies x > \frac{5}{3}$. Записваме $2 = \log_2 4$. Понеже $a = 2 > 1$, запазваме знака: $3x - 5 < 4 \implies 3x < 9 \implies x < 3$. Пресичаме с ДМ и получаваме **$x \in \left(\frac{5}{3},\, 3\right)$**.`,
      String.raw`**Логаритмично неравенство с $0 < a < 1$**: реши $\log_{0.5}(x + 1) \ge \log_{0.5}(2x - 4)$. ДМ: $x + 1 > 0$ и $2x - 4 > 0 \implies x > 2$. Тъй като $0 < 0.5 < 1$, обръщаме знака: $x + 1 \le 2x - 4 \implies x \ge 5$. Всички $x \ge 5$ изпълняват $x > 2$, затова отговорът е **$x \in [5, +\infty)$**.`,
    ],
    exercises: [
      {
        question: String.raw`Реши показателното неравенство **$0.25^{x - 1} < 8$**.`,
        solution: String.raw`Преминаваме към обща основа $2$: $0.25 = 2^{-2}$ и $8 = 2^3$, затова $2^{-2(x-1)} < 2^3$. Тъй като $2 > 1$, запазваме знака: $-2x + 2 < 3 \implies -2x < 1 \implies \mathbf{x > -\frac{1}{2}}$, тоест $x \in \left(-\frac{1}{2}, +\infty\right)$.`,
      },
      {
        question: String.raw`Реши логаритмичното неравенство **$\log_{1/3}(2x - 1) > -1$**, като спазиш ДМ.`,
        solution: String.raw`ДМ: $2x - 1 > 0 \implies x > \frac{1}{2}$. Записваме $-1 = \log_{1/3} 3$. Понеже $0 < \frac{1}{3} < 1$, обръщаме знака: $2x - 1 < 3 \implies x < 2$. Пресичайки с ДМ, получаваме **$x \in \left(\frac{1}{2},\, 2\right)$**.`,
      },
    ],
  },
  en: {
    title: 'Exponential and Logarithmic Functions: Graphs, Monotonicity, and Inequalities',
    history: String.raw`When solving [[mathematics/algebra/elementary/exponential-and-logarithmic-equations|exponential and logarithmic equations]], bases like $2$ and $\frac{1}{2}$ treat the equals sign identically. With **inequalities**, everything hinges on monotonicity! In **$1697$**, Swiss mathematician **Johann Bernoulli** systematically analyzed the curve $y = a^x$ together with its mirror inverse $y = \log_a x$. When **$a > 1$**, both curves rise steeply (**preserving** inequality direction), while when **$0 < a < 1$**, both curves fall (**reversing** the inequality sign)!`,
    notation: [
      {
        symbol: String.raw`y = a^x \quad (a > 0,\, a \neq 1)`,
        meaning: String.raw`**Exponential function**: defined for all $x \in \mathbb{R}$, strictly positive ($y > 0$), and always passing through **$(0, 1)$**.`,
      },
      {
        symbol: String.raw`y = \log_a x \quad (a > 0,\, a \neq 1)`,
        meaning: String.raw`**Logarithmic function**: inverse of $a^x$, defined only for **$x > 0$**, with range $\mathbb{R}$, always passing through **$(1, 0)$**.`,
      },
      {
        symbol: String.raw`a > 1 \implies \text{strictly increasing}`,
        meaning: String.raw`**Sign preserved**: for a base above $1$, larger inputs give larger outputs ($a^u > a^v \iff u > v$).`,
      },
      {
        symbol: String.raw`0 < a < 1 \implies \text{strictly decreasing}`,
        meaning: String.raw`**Sign reversed**: for a base between $0$ and $1$, larger inputs give smaller outputs ($a^u > a^v \iff u < v$).`,
      },
    ],
    axiomsAndDefinitions: String.raw`Four core properties govern exponential and logarithmic graphs and inequalities:`,
    axiomsList: [
      String.raw`**Mirror symmetry across $y = x$**: $(u, v)$ lies on $y = a^x$ if and only if $(v, u)$ lies on $y = \log_a x$, because $v = a^u \iff u = \log_a v$.`,
      String.raw`**Asymptotes**: $y = a^x$ approaches the horizontal line $y = 0$ without touching it, while $y = \log_a x$ approaches the vertical axis $x = 0$ from the right.`,
      String.raw`**Exponential inequality rule**: match bases to $a^{f(x)} > a^{g(x)}$. Keep $f(x) > g(x)$ when **$a > 1$**, and reverse to $f(x) < g(x)$ when **$0 < a < 1$**.`,
      String.raw`**Mandatory domain for logarithmic inequalities**: before dropping $\log_a$ from $\log_a f(x) > \log_a g(x)$, you **must** enforce $f(x) > 0$ and $g(x) > 0$ and intersect at the end.`,
    ],
    theorem: String.raw`**Theorem (Monotonicity and Equivalence of Exponential & Logarithmic Inequalities)**: for any $a > 0, a \neq 1$, both $a^x$ and $\log_a x$ are **strictly increasing if $a > 1$** and **strictly decreasing if $0 < a < 1$**. Thus for $f(x) > 0, g(x) > 0$: **$\log_a f(x) > \log_a g(x) \iff f(x) > g(x)$ when $a > 1$** and **$\iff f(x) < g(x)$ when $0 < a < 1$**.`,
    proof: [
      {
        step: String.raw`Let $u < v$ be any two real numbers. Factor out the positive quantity $a^u > 0$ from $a^v - a^u$.`,
        formula: String.raw`a^v - a^u = a^u \cdot (a^{v - u} - 1), \qquad v - u > 0`,
        reason: String.raw`Since $a^u > 0$, the sign of $a^v - a^u$ matches the sign of $a^{v - u} - 1$.`,
      },
      {
        step: String.raw`Analyze both base regimes for the positive exponent $d = v - u > 0$.`,
        formula: String.raw`a > 1 \implies a^d > 1 \implies a^v > a^u, \qquad 0 < a < 1 \implies a^d < 1 \implies a^v < a^u`,
        reason: String.raw`Positive powers of numbers above $1$ exceed $1$, while positive powers of numbers in $(0, 1)$ stay below $1$.`,
      },
      {
        step: String.raw`For the logarithmic inequality, set $u = \log_a f(x)$ and $v = \log_a g(x)$ within the domain $f(x) > 0, g(x) > 0$.`,
        formula: String.raw`f(x) = a^u, \qquad g(x) = a^v`,
        reason: String.raw`By the definition of logarithm, comparing $f(x)$ and $g(x)$ translates directly back into comparing powers of $a$.`,
      },
      {
        step: String.raw`Apply the monotonicity of $a^x$ in reverse to compare $u$ and $v$.`,
        formula: String.raw`\text{If } a > 1: \, u > v \iff a^u > a^v \iff f(x) > g(x) \qquad \text{If } 0 < a < 1: \, u > v \iff a^u < a^v \iff f(x) < g(x)`,
        reason: String.raw`Strict monotonicity gives a two-way equivalence inside the valid domain $f(x) > 0$ and $g(x) > 0$.`,
      },
    ],
    keyProperties: [
      {
        title: 'Universal anchor points',
        formula: String.raw`a^0 = 1 \,\text{ on } y = a^x, \qquad \log_a 1 = 0 \,\text{ on } y = \log_a x`,
        text: String.raw`Regardless of the valid base $a$, every exponential curve crosses $(0, 1)$ and every logarithmic curve crosses $(1, 0)$.`,
      },
      {
        title: 'Direction flip for 0 < a < 1',
        formula: String.raw`\left(\frac{1}{2}\right)^x > \frac{1}{8} = \left(\frac{1}{2}\right)^3 \iff x < 3`,
        text: String.raw`Because $\frac{1}{2} < 1$, dropping the base flips $>$ into $<$.`,
      },
      {
        title: 'Never drop the domain bound',
        formula: String.raw`\log_{0.5}(x - 2) > 0 \iff 0 < x - 2 < 1 \iff x \in (2, 3)`,
        text: String.raw`Omitting $x - 2 > 0$ would wrongly yield $x < 3$, including invalid inputs $x \le 2$.`,
      },
      {
        title: 'Rewriting fractional bases',
        formula: String.raw`\left(\frac{1}{3}\right)^x = 3^{-x}, \qquad \log_{1/2} x = -\log_2 x`,
        text: String.raw`You can always rewrite a base in $(0, 1)$ as a base above $1$ at the cost of a minus sign.`,
      },
    ],
    examples: [
      String.raw`**Exponential inequality ($0 < a < 1$)**: solve $\left(\frac{1}{3}\right)^{2x - 1} \ge \frac{1}{27} = \left(\frac{1}{3}\right)^3$. Since $0 < \frac{1}{3} < 1$, flip the sign: $2x - 1 \le 3 \implies \mathbf{x \le 2}$, i.e., $x \in (-\infty, 2]$.`,
      String.raw`**Logarithmic inequality ($a > 1$)**: solve $\log_2(3x - 5) < 2 = \log_2 4$. Domain: $3x - 5 > 0 \implies x > \frac{5}{3}$. Since $2 > 1$, keep the sign: $3x - 5 < 4 \implies x < 3$. Intersecting gives **$x \in \left(\frac{5}{3},\, 3\right)$**.`,
      String.raw`**Logarithmic inequality ($0 < a < 1$)**: solve $\log_{0.5}(x + 1) \ge \log_{0.5}(2x - 4)$. Domain: $x > 2$. Flip the sign: $x + 1 \le 2x - 4 \implies x \ge 5$. Since $x \ge 5$ lies inside $x > 2$, **$x \in [5, +\infty)$**.`,
    ],
    exercises: [
      {
        question: String.raw`Solve the exponential inequality **$0.25^{x - 1} < 8$**.`,
        solution: String.raw`Rewrite in base $2$: $2^{-2(x-1)} < 2^3$. Since $2 > 1$, $-2x + 2 < 3 \implies -2x < 1 \implies \mathbf{x > -\frac{1}{2}}$, or $x \in \left(-\frac{1}{2}, +\infty\right)$.`,
      },
      {
        question: String.raw`Solve **$\log_{1/3}(2x - 1) > -1$**, including the domain restriction.`,
        solution: String.raw`Domain: $2x - 1 > 0 \implies x > \frac{1}{2}$. Since $-1 = \log_{1/3} 3$ and $0 < \frac{1}{3} < 1$, flip the sign: $2x - 1 < 3 \implies x < 2$. Intersecting gives **$x \in \left(\frac{1}{2},\, 2\right)$**.`,
      },
    ],
  },
  interactive: {
    type: 'exp-log-ineq-lab',
    title: {
      bg: 'Лаборатория за y = aˣ, y = logₐ x и неравенства',
      en: 'Exponential & Logarithmic Graphs and Inequalities Lab',
    },
    intro: {
      bg: String.raw`Променяй основата $a$ (над и под $1$) и прага $k$, за да видиш огледалните графики на $a^x$ и $\log_a x$ и как монотонността обръща или запазва знака в $a^x > a^k$.`,
      en: String.raw`Vary the base $a$ (above and below $1$) and threshold $k$ to inspect the mirror curves $y = a^x$ and $y = \log_a x$ and watch how monotonicity preserves or flips $a^x > a^k$.`,
    },
  },
};
