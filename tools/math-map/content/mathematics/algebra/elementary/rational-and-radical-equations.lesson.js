// Lesson: Rational and Radical Equations (BG + EN, sequential plain-language foundation)
export default {
  meta: {
    id: 'rational-and-radical-equations',
    order: 3.5,
    year: 1545,
    yearLabel: { bg: '1545 г.', en: '1545' },
    figure: { bg: 'Джероламо Кардано', en: 'Gerolamo Cardano' },
    timelineNote: {
      bg: 'В „Ars Magna“ Джероламо Кардано систематизира решаването на уравнения с радикали и поставя основите на строгия контрол върху корените.',
      en: 'In Ars Magna, Gerolamo Cardano systematizes solving equations with radicals and highlights careful verification of roots.',
    },
    historyImage: {
      wikiTitle: 'Gerolamo_Cardano',
      caption: {
        bg: 'Джероламо Кардано (1501 - 1576), автор на „Ars Magna“, класическия труд върху уравненията с радикали',
        en: 'Gerolamo Cardano (1501 - 1576), author of Ars Magna, the landmark treatise on radical equations',
      },
    },
    prerequisites: [
      'mathematics/algebra/elementary/quadratic-equations',
      'mathematics/arithmetic/real/powers-and-roots',
    ],
    next: ['mathematics/algebra/elementary/sequences-and-progressions'],
  },
  bg: {
    title: 'Рационални и ирационални уравнения',
    history: String.raw`Докато решавахме [[mathematics/algebra/elementary/linear-equations|линейни]] и [[mathematics/algebra/elementary/quadratic-equations|квадратни уравнения]], неизвестното $x$ се появяваше само в чисти многочлени, които съществуват за **всяко** реално число. Много често обаче $x$ попада в **знаменателя на дроб** (като $\frac{1}{x - 2}$) или **под знака на квадратен корен** (като $\sqrt{x + 3}$), за който си припомняме от [[mathematics/arithmetic/real/powers-and-roots|степените и корените]]. Още през **$1545$ г.** италианският математик Джероламо Кардано описва как да свеждаме такива уравнения до полиноми, но отбелязва ключов капан: премахването на знаменател или повдигането на квадрат може да ни подхвърли **фалшиви (излишни) числа**, които трябва внимателно да отсеем.`,
    notation: [
      {
        symbol: String.raw`\text{ДМ}`,
        meaning: String.raw`**Дефиниционно множество** (наричано още **допустими стойности**): списъкът от всички реални числа $x$, при които изразите в уравнението изобщо имат смисъл, никой знаменател не е **$0$** и под никой четен корен не стои **отрицателно число**.`,
      },
      {
        symbol: String.raw`\frac{P(x)}{Q(x)} = 0`,
        meaning: String.raw`**Дробно-рационално уравнение**, уравнение с неизвестно в знаменателя $Q(x)$. Една дроб е равна на **$0$** точно когато числителят $P(x) = 0$, а знаменателят $Q(x) \neq 0$ (на нула не се дели).`,
      },
      {
        symbol: String.raw`\sqrt{f(x)}`,
        meaning: String.raw`**Аритметичен квадратен корен**: както знаем от [[mathematics/arithmetic/real/powers-and-roots|степените и корените]], изразът $\sqrt{f(x)}$ съществува в реалните числа само при **$f(x) \ge 0$** и самият му резултат винаги е **неотрицателен** ($\sqrt{f(x)} \ge 0$).`,
      },
      {
        symbol: String.raw`\Longrightarrow`,
        meaning: String.raw`Знак за **еднопосочно следствие** („от първото следва второто“): всяко решение на първото уравнение удовлетворява и второто, но новото уравнение може да е „по-широко“ и да съдържа **допълнителни излишни числа**.`,
      },
      {
        symbol: String.raw`\Longleftrightarrow`,
        meaning: String.raw`Знак за **еквивалентност** (**равносилен преход**): двете записи имат **абсолютно едни и същи решения**, нито един истински корен не се губи и нито един фалшив не се добавя.`,
      },
      {
        symbol: String.raw`x_{\text{изл}}`,
        meaning: String.raw`**Излишен (привнесен) корен**: число, което решава опростеното полиномно уравнение, но при проверка не принадлежи на $\text{ДМ}$ или прави двете страни на изходното уравнение с **различни знаци**.`,
      },
    ],
    axiomsAndDefinitions: String.raw`Когато преобразуваме дробно или ирационално (кореново) уравнение до обикновено полиномно уравнение, се водим от **четири ясни правила**:`,
    axiomsList: [
      String.raw`**Правило за дроб**: дробта $\frac{P(x)}{Q(x)}$ е равна на **$0$** точно когато числителят е нула ($P(x) = 0$) и знаменателят не е нула ($Q(x) \neq 0$).`,
      String.raw`**Забрана за отрицателен резултат от корен**: квадратният корен $\sqrt{u}$ има смисъл само при **$u \ge 0$** и резултатът му никога не е отрицателен ($\sqrt{u} \ge 0$). Например $\sqrt{x + 1} = -3$ няма никакво решение.`,
      String.raw`**Защо повдигането на квадрат може да излъже**: равенството $A = B$ води до $A^2 = B^2$ ($\Longrightarrow$), но обратното не винаги е вярно. Например $(-5)^2 = 5^2$, въпреки че $-5 \neq 5$. Повдигането на квадрат смесва $A = B$ и **$A = -B$**.`,
      String.raw`**Как правим повдигането на квадрат напълно точно**: равенството $\sqrt{f(x)} = g(x)$ е напълно равносилно ($\Longleftrightarrow$) на това **дясната страна да е неотрицателна ($g(x) \ge 0$)** и **$f(x) = (g(x))^2$**.`,
    ],
    theorem: String.raw`За произволни реални изрази $f(x)$ и $g(x)$ ирационалното уравнение $\sqrt{f(x)} = g(x)$ е **напълно еквивалентно** ($\Longleftrightarrow$) на системата от две условия: **$g(x) \ge 0$** и **$f(x) = (g(x))^2$**, при което условието за дефиниционното множество **$f(x) \ge 0$ се изпълнява автоматично**.`,
    proof: [
      {
        step: String.raw`Първо показваме, че всяко решение $x_0$ на $\sqrt{f(x)} = g(x)$ задължително изпълнява двете условия на системата.`,
        formula: String.raw`\sqrt{f(x_0)} = g(x_0) \quad \text{и} \quad \sqrt{f(x_0)} \ge 0 \implies g(x_0) \ge 0`,
        reason: String.raw`Аритметичният квадратен корен $\sqrt{f(x_0)}$ по дефиниция е $\ge 0$. Щом $g(x_0)$ е равно на него, то и $g(x_0)$ задължително е неотрицателно.`,
      },
      {
        step: String.raw`След като $x_0$ прави двете страни на $\sqrt{f(x_0)} = g(x_0)$ равни, повдигаме ги на квадрат.`,
        formula: String.raw`(\sqrt{f(x_0)})^2 = (g(x_0))^2 \implies f(x_0) = (g(x_0))^2`,
        reason: String.raw`Тъй като $x_0$ е решение, коренът съществува ($f(x_0) \ge 0$), така че $(\sqrt{f(x_0)})^2 = f(x_0)$.`,
      },
      {
        step: String.raw`Сега проверяваме обратното: да допуснем, че число $x_0$ изпълнява едновременно **$g(x_0) \ge 0$** и **$f(x_0) = (g(x_0))^2$**.`,
        formula: String.raw`f(x_0) = (g(x_0))^2 \ge 0 \implies \sqrt{f(x_0)} \text{ съществува}`,
        reason: String.raw`Квадратът на всяко реално число е $\ge 0$, затова от $f(x_0) = (g(x_0))^2$ автоматично следва $f(x_0) \ge 0$, няма нужда да го проверяваме отделно.`,
      },
      {
        step: String.raw`Взимаме квадратен корен от двете страни на $f(x_0) = (g(x_0))^2$, като помним правилото за [[mathematics/arithmetic/integers/absolute-value|абсолютна стойност]] $\sqrt{t^2} = |t|$.`,
        formula: String.raw`\sqrt{f(x_0)} = \sqrt{(g(x_0))^2} = |g(x_0)| = g(x_0)`,
        reason: String.raw`Понеже сме изискали **$g(x_0) \ge 0$**, абсолютната стойност $|g(x_0)|$ е просто $g(x_0)$. Ако вместо това $g(x_0)$ беше отрицателно, бихме получили $\sqrt{f(x_0)} = -g(x_0) \neq g(x_0)$, точно така се раждат излишните корени.`,
      },
    ],
    keyProperties: [
      {
        title: 'Дроб, равна на нула',
        formula: String.raw`\frac{P(x)}{Q(x)} = 0 \iff P(x) = 0 \text{ и } Q(x) \neq 0`,
        text: String.raw`Винаги изключвайте числата, при които знаменателят $Q(x)$ става **$0$**, преди да напишете крайния отговор.`,
      },
      {
        title: 'Къде се крият излишните корени',
        formula: String.raw`A^2 = B^2 \iff A = B \text{ или } A = -B`,
        text: String.raw`Геометрично повдигането на квадрат слива горния клон $y = +\sqrt{f(x)}$ с огледалния долен клон $y = -\sqrt{f(x)}$. Пресечните точки на правата с долния клон са **излишните корени**.`,
      },
      {
        title: 'Уравнение с два квадратни корена',
        formula: String.raw`\sqrt{f(x)} = \sqrt{g(x)} \iff f(x) = g(x) \text{ и } f(x) \ge 0`,
        text: String.raw`Тук и двете страни са корени ($\ge 0$), затова след приравняването $f(x) = g(x)$ е достатъчно само **единият** израз под корена да е неотрицателен.`,
      },
      {
        title: 'Проверка чрез директно заместване',
        formula: String.raw`\sqrt{x + a} = x + b \quad (x + b \ge 0)`,
        text: String.raw`Когато неравенството за допустимите стойности е неудобно за решаване, най-сигурният начин е накрая **да заместим всяко получено число в началното уравнение** и да видим дали се получава вярно равенство.`,
      },
    ],
    examples: [
      String.raw`Решаваме $\frac{x^2 - 4}{x - 2} = 0$. Първо намираме $\text{ДМ}$: знаменателят $x - 2 \neq 0$, тоест **$x \neq 2$**. Приравняваме числителя на нула: $x^2 - 4 = 0$, което дава **$x_1 = 2$** и **$x_2 = -2$**. Тъй като **$2$** нулира знаменателя и не е в $\text{ДМ}$, единственото решение е **$x = -2$**.`,
      String.raw`Решаваме $\sqrt{x + 3} = x + 1$. По теоремата изискваме дясната страна да е неотрицателна: $x + 1 \ge 0$, тоест **$x \ge -1$**. Повдигаме на квадрат: $x + 3 = x^2 + 2x + 1$, откъдето $x^2 + x - 2 = 0$ с корени **$x_1 = 1$** и **$x_2 = -2$**. Проверяваме: $x_1 = 1 \ge -1$ дава $\sqrt{4} = 2$ (вярно), а $x_2 = -2 < -1$ дава $\sqrt{1} = 1 \neq -1$ (**излишен корен**). Отговор: **$x = 1$**.`,
    ],
    exercises: [
      {
        question: String.raw`Реши дробното уравнение $\frac{x}{x - 3} = \frac{3}{x - 3} + 2$, като задължително запишеш $\text{ДМ}$.`,
        solution: String.raw`$\text{ДМ}$: знаменателят $x - 3 \neq 0$, тоест **$x \neq 3$**. Умножаваме двете страни по $(x - 3)$: $x = 3 + 2(x - 3) = 2x - 3$, откъдето получаваме **$x = 3$**. Но **$x = 3$** е извън $\text{ДМ}$ (дели на нула), затова уравнението **няма решение**.`,
      },
      {
        question: String.raw`Намери всички реални решения на ирационалното уравнение $\sqrt{2x + 5} = x + 1$.`,
        solution: String.raw`Изискваме $x + 1 \ge 0$, тоест **$x \ge -1$**. Повдигаме на квадрат: $2x + 5 = x^2 + 2x + 1$, откъдето $x^2 = 4$, тоест **$x_1 = 2$** и **$x_2 = -2$**. Условието $x \ge -1$ оставя само **$x = 2$** (проверка: $\sqrt{9} = 3$), докато **$x = -2$** е излишен корен.`,
      },
    ],
  },
  en: {
    title: 'Rational and Radical Equations',
    history: String.raw`When solving [[mathematics/algebra/elementary/linear-equations|linear]] and [[mathematics/algebra/elementary/quadratic-equations|quadratic equations]], the unknown $x$ sat cleanly inside polynomials defined for **every** real number. Often, however, $x$ enters a **denominator** (such as $\frac{1}{x - 2}$) or sits under a **square root** (such as $\sqrt{x + 3}$), studied in [[mathematics/arithmetic/real/powers-and-roots|powers and roots]]. In **$1545$**, Italian mathematician Gerolamo Cardano showed how to reduce such equations to polynomials, uncovering an essential trap: clearing a denominator or squaring both sides can introduce **extraneous (false) roots** that must be filtered out.`,
    notation: [
      {
        symbol: String.raw`\mathcal{D}`,
        meaning: String.raw`**Domain of definition**: the set of all real values of $x$ for which the original equation makes sense, no denominator equals **$0$** and no even root has a **negative** expression inside.`,
      },
      {
        symbol: String.raw`\frac{P(x)}{Q(x)} = 0`,
        meaning: String.raw`**Rational equation** with unknown $x$ in denominator $Q(x)$. A fraction equals **$0$** precisely when $P(x) = 0$ and $Q(x) \neq 0$ (division by zero is undefined).`,
      },
      {
        symbol: String.raw`\sqrt{f(x)}`,
        meaning: String.raw`**Principal square root**: defined in the real numbers only for **$f(x) \ge 0$**, and its value is always **nonnegative** ($\sqrt{f(x)} \ge 0$).`,
      },
      {
        symbol: String.raw`\Longrightarrow`,
        meaning: String.raw`**One-way implication**: every solution of the first statement satisfies the second, but the new equation may be wider and admit **extra false roots**.`,
      },
      {
        symbol: String.raw`\Longleftrightarrow`,
        meaning: String.raw`**Logical equivalence**: both statements have the **exact same solution set**, no valid root is lost and no false root is added.`,
      },
      {
        symbol: String.raw`x_{\text{ext}}`,
        meaning: String.raw`**Extraneous root**: a number solving the simplified polynomial equation that lies outside $\mathcal{D}$ or gives the original sides **opposite signs**.`,
      },
    ],
    axiomsAndDefinitions: String.raw`Converting a rational or radical equation into a polynomial equation relies on **four exact rules**:`,
    axiomsList: [
      String.raw`**Zero of a fraction**: $\frac{P(x)}{Q(x)} = 0$ holds if and only if the numerator vanishes ($P(x) = 0$) and the denominator stays nonzero ($Q(x) \neq 0$).`,
      String.raw`**Nonnegativity of square roots**: $\sqrt{u}$ exists only for **$u \ge 0$** and can never output a negative number ($\sqrt{u} \ge 0$). For example, $\sqrt{x + 1} = -3$ immediately has no solution.`,
      String.raw`**Why squaring is one-way**: $A = B \Longrightarrow A^2 = B^2$ cannot always be reversed, for instance $(-5)^2 = 5^2$ even though $-5 \neq 5$. Squaring merges $A = B$ with **$A = -B$**.`,
      String.raw`**Exact equivalence for a radical**: $\sqrt{f(x)} = g(x)$ is equivalent ($\Longleftrightarrow$) to requiring **$g(x) \ge 0$** together with **$f(x) = (g(x))^2$**.`,
    ],
    theorem: String.raw`For any real expressions $f(x)$ and $g(x)$, the radical equation $\sqrt{f(x)} = g(x)$ is **completely equivalent** ($\Longleftrightarrow$) to the system **$g(x) \ge 0$** and **$f(x) = (g(x))^2$**, with the domain inequality **$f(x) \ge 0$ guaranteed automatically**.`,
    proof: [
      {
        step: String.raw`Forward direction: let $x_0$ be any solution of $\sqrt{f(x)} = g(x)$.`,
        formula: String.raw`\sqrt{f(x_0)} = g(x_0) \quad \text{and} \quad \sqrt{f(x_0)} \ge 0 \implies g(x_0) \ge 0`,
        reason: String.raw`By definition the principal square root is $\ge 0$, so $g(x_0)$ must be nonnegative as well.`,
      },
      {
        step: String.raw`Square both sides of the true equality $\sqrt{f(x_0)} = g(x_0)$.`,
        formula: String.raw`(\sqrt{f(x_0)})^2 = (g(x_0))^2 \implies f(x_0) = (g(x_0))^2`,
        reason: String.raw`Because $x_0$ solves the original equation, $f(x_0) \ge 0$, so $(\sqrt{f(x_0)})^2 = f(x_0)$.`,
      },
      {
        step: String.raw`Converse direction: assume $x_0$ satisfies both **$g(x_0) \ge 0$** and **$f(x_0) = (g(x_0))^2$**.`,
        formula: String.raw`f(x_0) = (g(x_0))^2 \ge 0 \implies \sqrt{f(x_0)} \text{ is defined}`,
        reason: String.raw`Every real square is nonnegative, so $f(x_0) \ge 0$ holds automatically without needing a separate check.`,
      },
      {
        step: String.raw`Take the principal square root of $f(x_0) = (g(x_0))^2$, recalling [[mathematics/arithmetic/integers/absolute-value|absolute value]] $\sqrt{t^2} = |t|$.`,
        formula: String.raw`\sqrt{f(x_0)} = \sqrt{(g(x_0))^2} = |g(x_0)| = g(x_0)`,
        reason: String.raw`Because **$g(x_0) \ge 0$**, we have $|g(x_0)| = g(x_0)$. Had $g(x_0)$ been negative, we would get $\sqrt{f(x_0)} = -g(x_0) \neq g(x_0)$, which explains where extraneous roots arise.`,
      },
    ],
    keyProperties: [
      {
        title: 'Fraction equal to zero',
        formula: String.raw`\frac{P(x)}{Q(x)} = 0 \iff P(x) = 0 \text{ and } Q(x) \neq 0`,
        text: String.raw`Always discard any candidate that makes the denominator $Q(x)$ equal to **$0$**.`,
      },
      {
        title: 'Where extraneous roots live geometrically',
        formula: String.raw`A^2 = B^2 \iff A = B \text{ or } A = -B`,
        text: String.raw`Squaring merges the true upper curve $y = +\sqrt{f(x)}$ with its mirror $y = -\sqrt{f(x)}$. Crossings on the lower branch are **extraneous roots**.`,
      },
      {
        title: 'Equating two square roots',
        formula: String.raw`\sqrt{f(x)} = \sqrt{g(x)} \iff f(x) = g(x) \text{ and } f(x) \ge 0`,
        text: String.raw`Once both sides under the radicals are equal, requiring just **one** of them to be nonnegative suffices for both.`,
      },
      {
        title: 'Direct substitution check',
        formula: String.raw`\sqrt{x + a} = x + b \quad (x + b \ge 0)`,
        text: String.raw`Whenever sign inequalities look messy, **plugging every candidate straight back into the original equation** is the safest filter.`,
      },
    ],
    examples: [
      String.raw`Solve $\frac{x^2 - 4}{x - 2} = 0$. The domain requires $x - 2 \neq 0$, so **$x \neq 2$**. Setting the numerator $x^2 - 4 = 0$ gives **$x_1 = 2$** and **$x_2 = -2$**. Rejecting $x_1 = 2$ leaves the sole solution **$x = -2$**.`,
      String.raw`Solve $\sqrt{x + 3} = x + 1$. Require $x + 1 \ge 0$, so **$x \ge -1$**. Squaring yields $x + 3 = x^2 + 2x + 1$, or $x^2 + x - 2 = 0$, giving **$x_1 = 1$** and **$x_2 = -2$**. Checking shows $\sqrt{4} = 2$ holds for **$x = 1$**, while $x = -2$ gives $\sqrt{1} = 1 \neq -1$ (**extraneous**).`,
    ],
    exercises: [
      {
        question: String.raw`Solve $\frac{x}{x - 3} = \frac{3}{x - 3} + 2$ and state its domain.`,
        solution: String.raw`Domain: **$x \neq 3$**. Multiplying by $(x - 3)$ gives $x = 3 + 2(x - 3) = 2x - 3$, so **$x = 3$**. Because **$3$** violates the domain, the equation has **no solution**.`,
      },
      {
        question: String.raw`Find all real solutions of $\sqrt{2x + 5} = x + 1$.`,
        solution: String.raw`Require $x + 1 \ge 0$, i.e., **$x \ge -1$**. Squaring gives $2x + 5 = x^2 + 2x + 1$, so $x^2 = 4$ and **$x_1 = 2$**, **$x_2 = -2$**. Only **$x = 2$** satisfies $x \ge -1$ (check: $\sqrt{9} = 3$), **$x = -2$** is extraneous.`,
      },
    ],
  },
  interactive: {
    type: 'radical-eq-lab',
    title: {
      bg: 'Истински срещу излишни корени на √(x + a) = x + b',
      en: 'Valid vs. extraneous roots of √(x + a) = x + b',
    },
    intro: {
      bg: String.raw`Промени параметрите $a$ и $b$, за да видиш как правата $y = x + b$ пресича истинския горен клон $y = +\sqrt{x + a}$ и скрития долен клон $y = -\sqrt{x + a}$, който ражда излишните корени.`,
      en: String.raw`Adjust $a$ and $b$ to see how the line $y = x + b$ intersects the true upper branch $y = +\sqrt{x + a}$ versus the hidden lower branch $y = -\sqrt{x + a}$ that produces extraneous roots.`,
    },
  },
};
