// Lesson: Mean Value Theorem and L'Hopital's Rule (BG + EN, clear human language)
export default {
  meta: {
    id: 'mean-value-theorem-and-lhopital',
    order: 4,
    year: 1797,
    yearLabel: { bg: '1797 г.', en: '1797' },
    figure: { bg: 'Жозеф-Луи Лагранж', en: 'Joseph-Louis Lagrange' },
    timelineNote: {
      bg: 'Лагранж поставя теоремата за крайните нараствания в сърцето на анализа, свързвайки средната скорост с мигновената производна.',
      en: 'Lagrange places the Mean Value Theorem at the center of calculus, linking average rate of change to instantaneous slope.',
    },
    historyImage: {
      wikiTitle: 'Joseph-Louis_Lagrange',
      caption: {
        bg: 'Жозеф-Луи Лагранж (1736 - 1813), автор на „Теория на аналитичните функции“ (1797) и теоремата за крайните нараствания',
        en: 'Joseph-Louis Lagrange (1736 - 1813), author of Théorie des fonctions analytiques (1797) and the Mean Value Theorem',
      },
    },
    prerequisites: ['mathematics/analysis/differential/extrema-concavity-and-optimization'],
    next: ['mathematics/analysis/differential/taylor-series-and-approximations'],
  },
  bg: {
    title: 'Теорема на Лагранж и правило на Лопитал',
    history: String.raw`Ако кола измине участък от **$180$** километра точно за **$2$** часа, **средната ѝ скорост** е **$90$** км/ч. Може ли през цялото време тя да се е движила само по-бавно или само по-бързо от **$90$** км/ч? **Не**, защото тогава би изминала съответно по-малко или повече от **$180$** км. Следователно поне в един миг мигновената ѝ скорост е била точно **$90$** км/ч. През **$1797$** г. Жозеф-Луи Лагранж доказва това строго за всяка диференцируема функция: между две точки винаги има междинна точка $c$, в която **допирателната** е успоредна на правата през краищата. От същата теорема следва и **правилото на Лопитал** за [[mathematics/analysis/functions/limits-and-continuity|граници]] от вида $\frac{0}{0}$ и $\frac{\infty}{\infty}$.`,
    notation: [
      {
        symbol: String.raw`[a, b]`,
        meaning: String.raw`**Затворен интервал** от $a$ до $b$: включва всички числа между $a$ и $b$, заедно с двата края $a$ и $b$.`,
      },
      {
        symbol: String.raw`(a, b)`,
        meaning: String.raw`**Отворен интервал** от $a$ до $b$: включва само вътрешните точки строго между $a$ и $b$, без краищата.`,
      },
      {
        symbol: String.raw`c \in (a, b)`,
        meaning: String.raw`Чете се „це принадлежи на отворения интервал $(a, b)$“, точка $c$ лежи строго между $a$ и $b$.`,
      },
      {
        symbol: String.raw`\frac{f(b) - f(a)}{b - a}`,
        meaning: String.raw`**Средната скорост на промяна** на функцията от $a$ до $b$, геометрично това е наклонът на **секущата права**, свързваща краищата $(a, f(a))$ и $(b, f(b))$.`,
      },
      {
        symbol: String.raw`f'(c)`,
        meaning: String.raw`**Мигновената скорост** (наклонът на допирателната) точно в междинната точка $c$.`,
      },
      {
        symbol: String.raw`\frac{0}{0}`,
        meaning: String.raw`**Неопределена форма**, при която и числителят, и знаменателят клонят към **$0$**, затова границата на дробта не може да се определи само чрез директно заместване.`,
      },
      {
        symbol: String.raw`\frac{\infty}{\infty}`,
        meaning: String.raw`**Неопределена форма**, при която и числителят, и знаменателят растат неограничено към [[mathematics/analysis/functions/asymptotes-and-limits-at-infinity|безкрайност]].`,
      },
      {
        symbol: String.raw`C`,
        meaning: String.raw`Произволно **постоянно число** (**константа**), което не зависи от $x$.`,
      },
    ],
    axiomsAndDefinitions: String.raw`Теоремата на Лагранж свързва **локалното поведение** (производната $f'$ в отделните точки) с **глобалната промяна** на функцията от $a$ до $b$. Ето основните твърдения, които произтичат от нея:`,
    axiomsList: [
      String.raw`**Теорема на Рол** (частен случай с равни краища): ако функцията $f$ е [[mathematics/analysis/functions/limits-and-continuity|непрекъсната]] в $[a, b]$, диференцируема в $(a, b)$ и има равни стойности в краищата $f(a) = f(b)$, то поне в една точка $c \in (a, b)$ допирателната е хоризонтална: $f'(c) = 0$. Това следва от [[mathematics/analysis/differential/extrema-concavity-and-optimization|теоремата на Ферма]], приложена в точката на максимум или минимум.`,
      String.raw`**Теорема на Лагранж** (общият случай): ако $f$ е непрекъсната в $[a, b]$ и диференцируема в $(a, b)$, то поне в една точка $c \in (a, b)$ мигновеният наклон съвпада със средния: $f'(c) = \frac{f(b) - f(a)}{b - a}$.`,
      String.raw`**Монотонност и константи**: за всеки две точки $x_1 < x_2$ по Лагранж имаме $f(x_2) - f(x_1) = f'(c)(x_2 - x_1)$. Затова при $f' > 0$ функцията **расте**, а ако $f'(x) = 0$ навсякъде в интервала, тя е **константа**: $f(x) = C$.`,
      String.raw`**Правило на Лопитал**: когато при $x \to a$ дробта $\frac{f(x)}{g(x)}$ води до неопределеност $\frac{0}{0}$ или $\frac{\infty}{\infty}$, сравняваме скоростите на изменение на числителя и знаменателя поотделно: $\lim_{x \to a} \frac{f(x)}{g(x)} = \lim_{x \to a} \frac{f'(x)}{g'(x)}$ (диференцираме числителя и знаменателя отделно, **а не** по [[mathematics/analysis/differential/differentiation-rules-and-chain-rule|правилото за частно]]).`,
    ],
    theorem: String.raw`Теорема на Лагранж: ако функцията $f$ е непрекъсната в $[a, b]$ и диференцируема в $(a, b)$, то съществува поне една точка $c \in (a, b)$, в която $f'(c) = \frac{f(b) - f(a)}{b - a}$.`,
    proof: [
      {
        step: String.raw`Идеята е да сведем наклонената крива към хоризонтално положение, за да приложим теоремата на Рол. Записваме наклона $m$ и уравнението на секущата права $s(x)$, която свързва краищата $(a, f(a))$ и $(b, f(b))$.`,
        formula: String.raw`m = \frac{f(b) - f(a)}{b - a}, \qquad s(x) = f(a) + m(x - a)`,
        reason: String.raw`Правата $s(x)$ минава точно през двата края на кривата и има постоянен наклон $m$.`,
      },
      {
        step: String.raw`Въвеждаме помощна функция $h(x)$, която измерва вертикалната разлика между кривата $f(x)$ и секущата $s(x)$ във всяка точка $x$.`,
        formula: String.raw`h(x) = f(x) - s(x) = f(x) - f(a) - m(x - a)`,
        reason: String.raw`Тъй като и $f(x)$, и линейната функция $s(x)$ са непрекъснати в $[a, b]$ и диференцируеми в $(a, b)$, разликата им $h(x)$ има същите свойства.`,
      },
      {
        step: String.raw`Пресмятаме стойностите на $h(x)$ в двата края $a$ и $b$.`,
        formula: String.raw`h(a) = f(a) - f(a) - 0 = 0, \qquad h(b) = f(b) - f(a) - \frac{f(b) - f(a)}{b - a}(b - a) = 0`,
        reason: String.raw`В двата края кривата и правата съвпадат, тоест **$h(a) = h(b) = 0$** и са изпълнени условията на теоремата на Рол.`,
      },
      {
        step: String.raw`По **теоремата на Рол** съществува вътрешна точка $c \in (a, b)$, в която $h'(c) = 0$. Намираме производната на $h(x)$ и я приравняваме на нула в точката $c$.`,
        formula: String.raw`h'(x) = f'(x) - m \implies h'(c) = f'(c) - m = 0`,
        reason: String.raw`Производната на постоянната $f(a)$ е **$0$**, а производната на $m(x - a)$ е **$m$**.`,
      },
      {
        step: String.raw`Прехвърляме $m$ от другата страна на равенството и заместваме израза за $m$.`,
        formula: String.raw`f'(c) = m = \frac{f(b) - f(a)}{b - a}`,
        reason: String.raw`В точката $c$ допирателната към кривата има точно същия наклон като секущата права през двата края.`,
      },
    ],
    keyProperties: [
      {
        title: 'Основната граница на синуса при x → 0',
        formula: String.raw`\lim_{x \to 0} \frac{\sin x}{x} = \lim_{x \to 0} \frac{\cos x}{1} = 1`,
        text: String.raw`При $x = 0$ получаваме неопределеност $\frac{0}{0}$. С **правилото на Лопитал** диференцираме числителя ($\cos x$) и знаменателя ($1$) и получаваме границата **$1$**.`,
      },
      {
        title: 'Сравнение между степени и експонента',
        formula: String.raw`\lim_{x \to \infty} \frac{x^2}{e^x} = \lim_{x \to \infty} \frac{2x}{e^x} = \lim_{x \to \infty} \frac{2}{e^x} = 0`,
        text: String.raw`Прилагаме Лопитал два пъти, докато степента в числителя стане константа **$2$**. Това показва, че $e^x$ расте по-бързо от всеки полином при [[mathematics/analysis/functions/asymptotes-and-limits-at-infinity|граница в безкрайност]].`,
      },
      {
        title: 'Задължителна проверка преди Лопитал',
        formula: String.raw`\lim_{x \to 1} \frac{x + 1}{x + 2} = \frac{2}{3} \neq \lim_{x \to 1} \frac{1}{1} = 1`,
        text: String.raw`Правилото на Лопитал се прилага само при неопределености $\frac{0}{0}$ или $\frac{\infty}{\infty}$. Тук при $x = 1$ дробта има директна стойност **$\frac{2}{3}$**, затова диференцирането би дало грешен резултат.`,
      },
      {
        title: 'Произволна константа при интегралите (+ C)',
        formula: String.raw`F'(x) = G'(x) \implies (F - G)'(x) = 0 \implies F(x) = G(x) + C`,
        text: String.raw`Ако две функции имат еднаква производна навсякъде в интервала, разликата им има производна **$0$**, следователно по теоремата на Лагранж те се различават най-много с константа $C$.`,
      },
    ],
    examples: [
      String.raw`Нека приложим **теоремата на Лагранж** за $f(x) = x^2$ в интервала $[1, 3]$. Средният наклон между $(1, 1)$ и $(3, 9)$ е $\frac{9 - 1}{3 - 1} = \frac{8}{2} =$ **$4$**. Търсим точка $c \in (1, 3)$ с мигновен наклон $f'(c) = 2c = 4$, откъдето получаваме **$c = 2$**, средата на интервала.`,
      String.raw`Да пресметнем $\lim_{x \to 0} \frac{e^x - 1}{x}$. При директно заместване с $x = 0$ получаваме неопределената форма $\frac{1 - 1}{0} = \frac{0}{0}$. Прилагаме **правилото на Лопитал**, като диференцираме числителя ($e^x$) и знаменателя ($1$): $\lim_{x \to 0} \frac{e^x}{1} = e^0 =$ **$1$**.`,
    ],
    exercises: [
      {
        question: String.raw`Намери междинната точка $c \in (0, 3)$ от теоремата на Лагранж за $f(x) = x^3$ в интервала **$[0, 3]$**.`,
        solution: String.raw`Средният наклон е $\frac{f(3) - f(0)}{3 - 0} = \frac{27 - 0}{3} =$ **$9$**. Производната е $f'(c) = 3c^2$. Приравняваме $3c^2 = 9 \implies c^2 = 3$. Тъй като $c$ лежи в $(0, 3)$, избираме положителния корен **$c = \sqrt{3} \approx 1.732$**.`,
      },
      {
        question: String.raw`Пресметни границата $\lim_{x \to \infty} \frac{\ln x}{x}$ с помощта на **правилото на Лопитал**.`,
        solution: String.raw`Когато $x \to \infty$, и $\ln x$, и $x$ клонят към $\infty$ (форма $\frac{\infty}{\infty}$). Диференцираме числителя ($\frac{1}{x}$) и знаменателя ($1$): $\lim_{x \to \infty} \frac{1/x}{1} = \lim_{x \to \infty} \frac{1}{x} =$ **$0$**. Логаритъмът расте безкрайно по-бавно от $x$.`,
      },
    ],
  },
  en: {
    title: 'Mean Value Theorem and L’Hôpital’s Rule',
    history: String.raw`If a car travels **$180$** kilometers in exactly **$2$** hours, its **average speed** is **$90$** km/h. Could it travel strictly slower than **$90$** km/h or strictly faster than **$90$** km/h the entire time? **No**, because then it would cover strictly less or more than **$180$** km. Therefore, at least once, its instantaneous speed had to equal **$90$** km/h. In **$1797$** Joseph-Louis Lagrange proved this rigorously for every differentiable function: between any two endpoints there is an interior point $c$ whose **tangent line** is parallel to the line through the endpoints. From the same idea follows **L’Hôpital’s Rule** for [[mathematics/analysis/functions/limits-and-continuity|limits]] of the form $\frac{0}{0}$ and $\frac{\infty}{\infty}$.`,
    notation: [
      {
        symbol: String.raw`[a, b]`,
        meaning: String.raw`A **closed interval** from $a$ to $b$: includes all numbers between $a$ and $b$, together with both endpoints $a$ and $b$.`,
      },
      {
        symbol: String.raw`(a, b)`,
        meaning: String.raw`An **open interval** from $a$ to $b$: includes only the interior points strictly between $a$ and $b$, excluding the endpoints.`,
      },
      {
        symbol: String.raw`c \in (a, b)`,
        meaning: String.raw`Read as "c belongs to the open interval $(a, b)$", point $c$ lies strictly between $a$ and $b$.`,
      },
      {
        symbol: String.raw`\frac{f(b) - f(a)}{b - a}`,
        meaning: String.raw`The **average rate of change** of $f$ from $a$ to $b$, geometrically, the slope of the **secant line** joining $(a, f(a))$ and $(b, f(b))$.`,
      },
      {
        symbol: String.raw`f'(c)`,
        meaning: String.raw`The **instantaneous rate of change** (tangent slope) right at the interior point $c$.`,
      },
      {
        symbol: String.raw`\frac{0}{0}`,
        meaning: String.raw`An **indeterminate form** where both numerator and denominator approach **$0$**, so direct substitution cannot determine the limit.`,
      },
      {
        symbol: String.raw`\frac{\infty}{\infty}`,
        meaning: String.raw`An **indeterminate form** where both numerator and denominator grow without bound toward [[mathematics/analysis/functions/asymptotes-and-limits-at-infinity|infinity]].`,
      },
      {
        symbol: String.raw`C`,
        meaning: String.raw`An arbitrary **constant** number that does not depend on $x$.`,
      },
    ],
    axiomsAndDefinitions: String.raw`The Mean Value Theorem connects **local behavior** (the derivative $f'$ at individual points) to **global change** from $a$ to $b$. Here are its central consequences:`,
    axiomsList: [
      String.raw`**Rolle’s Theorem** (the equal-endpoints case): if $f$ is [[mathematics/analysis/functions/limits-and-continuity|continuous]] on $[a, b]$, differentiable on $(a, b)$, and satisfies $f(a) = f(b)$, then at least one point $c \in (a, b)$ has a horizontal tangent: $f'(c) = 0$. This follows from [[mathematics/analysis/differential/extrema-concavity-and-optimization|Fermat’s theorem]] at a maximum or minimum.`,
      String.raw`**Mean Value Theorem (Lagrange)** (general case): if $f$ is continuous on $[a, b]$ and differentiable on $(a, b)$, then at some $c \in (a, b)$ the instantaneous slope equals the average slope: $f'(c) = \frac{f(b) - f(a)}{b - a}$.`,
      String.raw`**Monotonicity and constants**: for any $x_1 < x_2$, Lagrange gives $f(x_2) - f(x_1) = f'(c)(x_2 - x_1)$. Hence $f' > 0$ implies $f$ is **increasing**, while $f'(x) = 0$ everywhere implies $f$ is **constant**: $f(x) = C$.`,
      String.raw`**L’Hôpital’s Rule**: when $\frac{f(x)}{g(x)}$ gives $\frac{0}{0}$ or $\frac{\infty}{\infty}$ as $x \to a$, compare the individual rates of change of numerator and denominator: $\lim_{x \to a} \frac{f(x)}{g(x)} = \lim_{x \to a} \frac{f'(x)}{g'(x)}$ (differentiate top and bottom separately, **not** by the [[mathematics/analysis/differential/differentiation-rules-and-chain-rule|quotient rule]]).`,
    ],
    theorem: String.raw`Mean Value Theorem (Lagrange): if $f$ is continuous on $[a, b]$ and differentiable on $(a, b)$, then there exists at least one point $c \in (a, b)$ such that $f'(c) = \frac{f(b) - f(a)}{b - a}$.`,
    proof: [
      {
        step: String.raw`The idea is to reduce the slanted secant picture to a horizontal one so we can apply Rolle’s Theorem. Write the slope $m$ and equation of the secant line $s(x)$ connecting $(a, f(a))$ and $(b, f(b))$.`,
        formula: String.raw`m = \frac{f(b) - f(a)}{b - a}, \qquad s(x) = f(a) + m(x - a)`,
        reason: String.raw`This line passes through both endpoints of the curve with constant slope $m$.`,
      },
      {
        step: String.raw`Define a helper function $h(x)$ measuring the vertical difference between $f(x)$ and the secant line $s(x)$ at every point $x$.`,
        formula: String.raw`h(x) = f(x) - s(x) = f(x) - f(a) - m(x - a)`,
        reason: String.raw`Since both $f(x)$ and the linear function $s(x)$ are continuous on $[a, b]$ and differentiable on $(a, b)$, their difference $h(x)$ shares those properties.`,
      },
      {
        step: String.raw`Evaluate $h(x)$ at both endpoints $a$ and $b$.`,
        formula: String.raw`h(a) = f(a) - f(a) - 0 = 0, \qquad h(b) = f(b) - f(a) - \frac{f(b) - f(a)}{b - a}(b - a) = 0`,
        reason: String.raw`Curve and line coincide at the endpoints, so **$h(a) = h(b) = 0$**, satisfying Rolle’s Theorem.`,
      },
      {
        step: String.raw`By **Rolle’s Theorem**, there is an interior point $c \in (a, b)$ where $h'(c) = 0$. Differentiate $h(x)$ and set it to zero at $c$.`,
        formula: String.raw`h'(x) = f'(x) - m \implies h'(c) = f'(c) - m = 0`,
        reason: String.raw`The constant $f(a)$ has derivative **$0$**, and $m(x - a)$ has derivative **$m$**.`,
      },
      {
        step: String.raw`Move $m$ to the right side and substitute back the expression for $m$.`,
        formula: String.raw`f'(c) = m = \frac{f(b) - f(a)}{b - a}`,
        reason: String.raw`At point $c$, the tangent line to the curve has the exact same slope as the secant line through the endpoints.`,
      },
    ],
    keyProperties: [
      {
        title: 'The fundamental sine limit as x → 0',
        formula: String.raw`\lim_{x \to 0} \frac{\sin x}{x} = \lim_{x \to 0} \frac{\cos x}{1} = 1`,
        text: String.raw`Plugging in $x = 0$ yields the indeterminate form $\frac{0}{0}$. By **L’Hôpital’s Rule**, differentiating numerator ($\cos x$) and denominator ($1$) gives **$1$**.`,
      },
      {
        title: 'Comparing powers and exponentials',
        formula: String.raw`\lim_{x \to \infty} \frac{x^2}{e^x} = \lim_{x \to \infty} \frac{2x}{e^x} = \lim_{x \to \infty} \frac{2}{e^x} = 0`,
        text: String.raw`Applying L’Hôpital twice reduces the numerator to the constant **$2$**, proving that $e^x$ grows faster than any polynomial in [[mathematics/analysis/functions/asymptotes-and-limits-at-infinity|limits at infinity]].`,
      },
      {
        title: 'Checking for an indeterminate form first',
        formula: String.raw`\lim_{x \to 1} \frac{x + 1}{x + 2} = \frac{2}{3} \neq \lim_{x \to 1} \frac{1}{1} = 1`,
        text: String.raw`L’Hôpital’s Rule applies only to $\frac{0}{0}$ or $\frac{\infty}{\infty}$. Here direct substitution at $x = 1$ gives **$\frac{2}{3}$**, so differentiating would produce an incorrect value.`,
      },
      {
        title: 'Arbitrary constant in antiderivatives (+ C)',
        formula: String.raw`F'(x) = G'(x) \implies (F - G)'(x) = 0 \implies F(x) = G(x) + C`,
        text: String.raw`If two functions have the same derivative everywhere on an interval, their difference has derivative **$0$**, so by Lagrange they differ only by a constant $C$.`,
      },
    ],
    examples: [
      String.raw`Apply the **Mean Value Theorem** to $f(x) = x^2$ on $[1, 3]$. The average slope between $(1, 1)$ and $(3, 9)$ is $\frac{9 - 1}{3 - 1} =$ **$4$**. Solving $f'(c) = 2c = 4$ yields **$c = 2$**, the midpoint of the interval.`,
      String.raw`Evaluate $\lim_{x \to 0} \frac{e^x - 1}{x}$. Plugging in $x = 0$ yields the indeterminate form $\frac{1 - 1}{0} = \frac{0}{0}$. Applying **L’Hôpital’s Rule** by differentiating numerator ($e^x$) and denominator ($1$) gives $\lim_{x \to 0} \frac{e^x}{1} = e^0 =$ **$1$**.`,
    ],
    exercises: [
      {
        question: String.raw`Find the interior point $c \in (0, 3)$ guaranteed by Lagrange’s theorem for $f(x) = x^3$ on **$[0, 3]$**.`,
        solution: String.raw`The average slope is $\frac{f(3) - f(0)}{3 - 0} = \frac{27}{3} =$ **$9$**. Solving $f'(c) = 3c^2 = 9$ gives $c^2 = 3$, and the positive root inside $(0, 3)$ is **$c = \sqrt{3} \approx 1.732$**.`,
      },
      {
        question: String.raw`Evaluate $\lim_{x \to \infty} \frac{\ln x}{x}$ using **L’Hôpital’s Rule**.`,
        solution: String.raw`As $x \to \infty$, both $\ln x$ and $x$ tend to $\infty$ (form $\frac{\infty}{\infty}$). Differentiating numerator ($\frac{1}{x}$) and denominator ($1$) gives $\lim_{x \to \infty} \frac{1/x}{1} = \lim_{x \to \infty} \frac{1}{x} =$ **$0$**.`,
      },
    ],
  },
  interactive: {
    type: 'mvt-lab',
    title: {
      bg: 'Успоредна допирателна на Лагранж за f(x) = x³ върху [a, b]',
      en: 'Lagrange parallel tangent for f(x) = x³ on [a, b]',
    },
    intro: {
      bg: String.raw`Задай краищата $a$ и $b$ на интервала, за да видиш секущата права и точно изчислената вътрешна точка $c \in (a, b)$, в която допирателната е идеално успоредна на секущата.`,
      en: String.raw`Set the interval endpoints $a$ and $b$ to see the secant line and the exact interior point $c \in (a, b)$ where the tangent runs perfectly parallel to the secant.`,
    },
  },
};
