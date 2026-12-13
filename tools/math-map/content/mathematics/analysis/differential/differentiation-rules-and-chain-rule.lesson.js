// Lesson: Differentiation Rules and the Chain Rule (BG + EN, clear human language)
export default {
  meta: {
    id: 'differentiation-rules-and-chain-rule',
    order: 2,
    year: 1691,
    yearLabel: { bg: '1691 г.', en: '1691' },
    figure: { bg: 'Йохан Бернули', en: 'Johann Bernoulli' },
    timelineNote: {
      bg: 'Йохан Бернули систематизира правилата за диференциране на произведения, частни и сложни функции в първите лекции по анализ.',
      en: 'Johann Bernoulli systematizes differentiation rules for products, quotients, and composite functions in the earliest calculus lectures.',
    },
    historyImage: {
      wikiTitle: 'Johann_Bernoulli',
      caption: {
        bg: 'Йохан Бернули (1667 - 1748), швейцарски математик, систематизирал диференцирането на елементарни и сложни функции',
        en: 'Johann Bernoulli (1667 - 1748), Swiss mathematician who systematized differentiation of elementary and composite functions',
      },
    },
    prerequisites: ['mathematics/analysis/differential/derivatives'],
    next: ['mathematics/analysis/differential/extrema-concavity-and-optimization'],
  },
  bg: {
    title: 'Правила за диференциране и сложна функция',
    history: String.raw`[[mathematics/analysis/differential/derivatives|Степенното правило]] се справя с изрази като $x^3 - 5x$ за секунди, но формулите във физиката, медицината и финансите съчетават функциите по-сложно, умножават ги, делят ги или ги влагат една в друга (например $\sin(3x + 1)$ или $e^{-x^2}$). Ако всеки път смятахме границата от определението, пресмятането щеше да е твърде бавно. В края на XVII век Лайбниц и Йохан Бернули (**$1691$** г.) систематизират три основни правила: **правило за произведение**, **правило за частно** и **верижно правило** за **сложна функция**.`,
    notation: [
      {
        symbol: String.raw`u(x)`,
        meaning: String.raw`Първата гладка **функция** на $x$ в произведение $u \cdot v$ или частно $\frac{u}{v}$. За краткост често пишем само $u$.`,
      },
      {
        symbol: String.raw`v(x)`,
        meaning: String.raw`Втората гладка **функция** на $x$ (знаменателят при деление, затова при частно изискваме $v(x) \neq 0$).`,
      },
      {
        symbol: String.raw`f(g(x))`,
        meaning: String.raw`**Сложна (съставна) функция**: първо прилагаме вътрешната функция $g$ върху $x$, а получения резултат подаваме на външната функция $f$.`,
      },
      {
        symbol: String.raw`\frac{dy}{du}`,
        meaning: String.raw`Скоростта, с която се променя крайният резултат $y$, когато междинната величина $u = g(x)$ се променя.`,
      },
      {
        symbol: String.raw`e^x`,
        meaning: String.raw`**Експоненциалната функция** с основа [[mathematics/analysis/functions/asymptotes-and-limits-at-infinity|Ойлеровото число]] $e \approx 2.718$. Във всяка точка нейната производна е равна на самата нея: $(e^x)' = e^x$.`,
      },
      {
        symbol: String.raw`\ln x`,
        meaning: String.raw`[[mathematics/arithmetic/real/logarithms|Естественият логаритъм]] на положително число $x$ (обратната функция на $e^x$). Неговата производна е $\frac{1}{x}$.`,
      },
      {
        symbol: String.raw`\sin x`,
        meaning: String.raw`[[mathematics/geometry/trigonometry/sine-and-cosine|Тригонометричната функция синус]], когато ъгълът $x$ е измерен в радиани. Производната ѝ е $\cos x$.`,
      },
      {
        symbol: String.raw`\cos x`,
        meaning: String.raw`[[mathematics/geometry/trigonometry/sine-and-cosine|Тригонометричната функция косинус]] (с ъгъл $x$ в радиани). Производната ѝ е $-\sin x$.`,
      },
    ],
    axiomsAndDefinitions: String.raw`Можем да си представим правоъгълник със страни $u$ и $v$, или предавка с две свързани зъбни колела. Тези две геометрични идеи стоят в основата на правилата за **диференциране** на гладки функции:`,
    axiomsList: [
      String.raw`**Правило за произведение**: $(u \cdot v)' = u'v + uv'$. Производната на произведение **не е** равна на $u' \cdot v'$. Диференцираме първия множител при непроменен втори, после втория при непроменен първи и събираме.`,
      String.raw`**Правило за частно** (когато $v \neq 0$): $\left(\frac{u}{v}\right)' = \frac{u'v - uv'}{v^2}$. В числителя има знак минус, а отдолу делим на квадрата на знаменателя.`,
      String.raw`**Верижно правило**: ако междинната променлива $u = g(x)$ се променя $\frac{du}{dx}$ пъти по-бързо от $x$, а $y = f(u)$ се променя $\frac{dy}{du}$ пъти по-бързо от $u$, скоростите се умножават: $\frac{dy}{dx} = \frac{dy}{du} \cdot \frac{du}{dx}$, или $(f(g(x)))' = f'(g(x)) \cdot g'(x)$.`,
      String.raw`**Основни производни**: $(x^n)' = nx^{n-1}$, $(e^x)' = e^x$, $(\ln x)' = \frac{1}{x}$, $(\sin x)' = \cos x$, $(\cos x)' = -\sin x$.`,
    ],
    theorem: String.raw`Ако две функции $u(x)$ и $v(x)$ са диференцируеми в точката $x$, то тяхното произведение също е диференцируемо в $x$ и производната му е равна на $(u(x)v(x))' = u'(x)v(x) + u(x)v'(x)$.`,
    proof: [
      {
        step: String.raw`Тръгваме от определението за [[mathematics/analysis/differential/derivatives|производна]] на $u(x)v(x)$ при малка стъпка $h \neq 0$.`,
        formula: String.raw`\frac{u(x+h)v(x+h) - u(x)v(x)}{h}`,
        reason: String.raw`Това е средната скорост на промяна на произведението в интервала между $x$ и $x + h$.`,
      },
      {
        step: String.raw`За да разделим промяната на $u$ и на $v$, изваждаме и веднага прибавяме междинния член $u(x+h)v(x)$ в числителя.`,
        formula: String.raw`\frac{u(x+h)v(x+h) - u(x+h)v(x) + u(x+h)v(x) - u(x)v(x)}{h}`,
        reason: String.raw`Тъй като изваждаме и добавяме едно и също число, стойността на дробта не се променя.`,
      },
      {
        step: String.raw`Разделяме дробта на две части: от първите два члена изнасяме $u(x+h)$, а от вторите два изнасяме $v(x)$.`,
        formula: String.raw`u(x+h) \cdot \frac{v(x+h) - v(x)}{h} + v(x) \cdot \frac{u(x+h) - u(x)}{h}`,
        reason: String.raw`Така в двете дроби се отделят средните скорости на промяна на $v$ и на $u$ поотделно.`,
      },
      {
        step: String.raw`Вземаме границата при $h \to 0$. Тъй като $u$ е диференцируема, тя е [[mathematics/analysis/functions/limits-and-continuity|непрекъсната]] в $x$, затова $\lim_{h \to 0} u(x+h) = u(x)$.`,
        formula: String.raw`(u(x)v(x))' = u(x)v'(x) + v(x)u'(x) = u'(x)v(x) + u(x)v'(x)`,
        reason: String.raw`Двете дроби клонят към $v'(x)$ и $u'(x)$, с което получаваме търсената формула за произведението.`,
      },
    ],
    keyProperties: [
      {
        title: 'Производна на a^x (например 2^x или 10^x)',
        formula: String.raw`(a^x)' = a^x \ln a \qquad (a > 0)`,
        text: String.raw`Записваме $a^x = e^{x \ln a}$ и прилагаме **верижното правило**. Единствено при основа $e$ имаме $\ln e = 1$, затова $(e^x)' = e^x$ няма допълнителен множител.`,
      },
      {
        title: 'Производна на тангенс',
        formula: String.raw`(\tan x)' = \left(\frac{\sin x}{\cos x}\right)' = \frac{\cos^2 x + \sin^2 x}{\cos^2 x} = \frac{1}{\cos^2 x}`,
        text: String.raw`Прилагаме **правилото за частно** и използваме [[mathematics/geometry/trigonometry/trigonometric-identities|основното тригонометрично тъждество]] $\sin^2 x + \cos^2 x = 1$.`,
      },
      {
        title: 'Степен на сложна функция',
        formula: String.raw`\left((g(x))^n\right)' = n (g(x))^{n-1} \cdot g'(x)`,
        text: String.raw`След като приложим степенното правило за външния показател $n$, задължително умножаваме и по **вътрешната производна** $g'(x)$.`,
      },
      {
        title: 'Производна на квадратен корен',
        formula: String.raw`(\sqrt{x})' = \frac{1}{2\sqrt{x}}, \qquad (\sqrt{g(x)})' = \frac{g'(x)}{2\sqrt{g(x)}}`,
        text: String.raw`[[mathematics/arithmetic/real/powers-and-roots|Квадратният корен]] е степен $\frac{1}{2}$, затова формулата следва веднага от степенното и верижното правило (при $g(x) > 0$).`,
      },
    ],
    examples: [
      String.raw`Търсим производната на $f(x) = x^2 \sin x$. Тук имаме произведение на $u = x^2$ (с $u' = 2x$) и $v = \sin x$ (с $v' = \cos x$). По правилото $u'v + uv'$ получаваме **$f'(x) = 2x\sin x + x^2\cos x$**.`,
      String.raw`Търсим производната на $h(x) = (3x - 2)^4$. Външната функция е $u^4$ (с производна $4u^3$), а вътрешната е $u = 3x - 2$ (с производна **$3$**). Умножаваме двете: $h'(x) = 4(3x - 2)^3 \cdot 3 =$ **$12(3x - 2)^3$**.`,
    ],
    exercises: [
      {
        question: String.raw`Намери производната на дробта $f(x) = \frac{2x + 1}{x^2 + 1}$.`,
        solution: String.raw`Тук числителят е $u = 2x + 1$ ($u' = 2$), а знаменателят е $v = x^2 + 1$ ($v' = 2x$). По **правилото за частно**: $f'(x) = \frac{2(x^2 + 1) - (2x + 1)(2x)}{(x^2 + 1)^2} = \frac{2x^2 + 2 - 4x^2 - 2x}{(x^2 + 1)^2} =$ **$\frac{-2x^2 - 2x + 2}{(x^2 + 1)^2}$**.`,
      },
      {
        question: String.raw`Намери производната на сложната функция $g(x) = e^{2x^2 - 5x}$ и пресметни **$g'(0)$**.`,
        solution: String.raw`Външната функция е $e^u$ (производната ѝ е $e^u$), а вътрешната е $u = 2x^2 - 5x$ (производната ѝ е $4x - 5$). По **верижното правило** **$g'(x) = e^{2x^2 - 5x} \cdot (4x - 5)$**. При **$x = 0$** заместваме: $g'(0) = e^0 \cdot (-5) = 1 \cdot (-5) =$ **$-5$**.`,
      },
    ],
  },
  en: {
    title: 'Differentiation Rules and the Chain Rule',
    history: String.raw`The [[mathematics/analysis/differential/derivatives|power rule]] handles expressions like $x^3 - 5x$ in seconds, yet formulas in physics, medicine, and finance combine functions in richer ways, multiplying them, dividing them, or nesting one inside another (such as $\sin(3x + 1)$ or $e^{-x^2}$). Computing the limit definition from scratch every time would take too long. In the late seventeenth century, Leibniz and Johann Bernoulli (**$1691$**) systematized three general rules: the **product rule**, the **quotient rule**, and the **chain rule** for **composite functions**.`,
    notation: [
      {
        symbol: String.raw`u(x)`,
        meaning: String.raw`The first smooth **function** of $x$ in a product $u \cdot v$ or quotient $\frac{u}{v}$. Often shortened to $u$.`,
      },
      {
        symbol: String.raw`v(x)`,
        meaning: String.raw`The second smooth **function** of $x$ (when dividing in $\frac{u}{v}$, we require $v(x) \neq 0$).`,
      },
      {
        symbol: String.raw`f(g(x))`,
        meaning: String.raw`A **composite (nested) function**: first apply the inner function $g$ to $x$, then pass that result into the outer function $f$.`,
      },
      {
        symbol: String.raw`\frac{dy}{du}`,
        meaning: String.raw`The rate at which the final output $y$ changes as the intermediate quantity $u = g(x)$ changes.`,
      },
      {
        symbol: String.raw`e^x`,
        meaning: String.raw`The **exponential function** with [[mathematics/analysis/functions/asymptotes-and-limits-at-infinity|Euler’s base]] $e \approx 2.718$. At every point its derivative equals itself: $(e^x)' = e^x$.`,
      },
      {
        symbol: String.raw`\ln x`,
        meaning: String.raw`The [[mathematics/arithmetic/real/logarithms|natural logarithm]] of a positive number $x$ (the inverse of $e^x$). Its derivative is $\frac{1}{x}$.`,
      },
      {
        symbol: String.raw`\sin x`,
        meaning: String.raw`The [[mathematics/geometry/trigonometry/sine-and-cosine|sine function]], with angle $x$ measured in radians. Its derivative is $\cos x$.`,
      },
      {
        symbol: String.raw`\cos x`,
        meaning: String.raw`The [[mathematics/geometry/trigonometry/sine-and-cosine|cosine function]] (with angle $x$ in radians). Its derivative is $-\sin x$.`,
      },
    ],
    axiomsAndDefinitions: String.raw`Picture a rectangle of width $u$ and height $v$, or a system of two linked gears. Those two geometric ideas yield the three rules for **differentiating** combinations of smooth functions:`,
    axiomsList: [
      String.raw`**Product rule**: $(u \cdot v)' = u'v + uv'$. The derivative of a product **is not** equal to $u' \cdot v'$. Differentiate the first factor while holding the second fixed, then the reverse, and add both terms.`,
      String.raw`**Quotient rule** (when $v \neq 0$): $\left(\frac{u}{v}\right)' = \frac{u'v - uv'}{v^2}$. There is a minus sign in the numerator and the square of the denominator below.`,
      String.raw`**Chain rule**: if $u = g(x)$ changes $\frac{du}{dx}$ times as fast as $x$, and $y = f(u)$ changes $\frac{dy}{du}$ times as fast as $u$, the rates multiply: $\frac{dy}{dx} = \frac{dy}{du} \cdot \frac{du}{dx}$, or $(f(g(x)))' = f'(g(x)) \cdot g'(x)$.`,
      String.raw`**Essential derivatives**: $(x^n)' = nx^{n-1}$, $(e^x)' = e^x$, $(\ln x)' = \frac{1}{x}$, $(\sin x)' = \cos x$, $(\cos x)' = -\sin x$.`,
    ],
    theorem: String.raw`If two functions $u(x)$ and $v(x)$ are both differentiable at $x$, then their product is also differentiable at $x$, with derivative $(u(x)v(x))' = u'(x)v(x) + u(x)v'(x)$.`,
    proof: [
      {
        step: String.raw`Start from the definition of the [[mathematics/analysis/differential/derivatives|derivative]] for $u(x)v(x)$ over a small nonzero step $h \neq 0$.`,
        formula: String.raw`\frac{u(x+h)v(x+h) - u(x)v(x)}{h}`,
        reason: String.raw`This is the average rate of change of the product between $x$ and $x + h$.`,
      },
      {
        step: String.raw`To separate the change in $u$ from the change in $v$, subtract and immediately add back the intermediate term $u(x+h)v(x)$ in the numerator.`,
        formula: String.raw`\frac{u(x+h)v(x+h) - u(x+h)v(x) + u(x+h)v(x) - u(x)v(x)}{h}`,
        reason: String.raw`Subtracting and adding the same quantity leaves the fraction unchanged.`,
      },
      {
        step: String.raw`Split into two fractions: factor out $u(x+h)$ from the first pair and $v(x)$ from the second pair.`,
        formula: String.raw`u(x+h) \cdot \frac{v(x+h) - v(x)}{h} + v(x) \cdot \frac{u(x+h) - u(x)}{h}`,
        reason: String.raw`Now the individual average rates of change of $v$ and $u$ appear separately.`,
      },
      {
        step: String.raw`Take the limit as $h \to 0$. Because $u$ is differentiable, it is [[mathematics/analysis/functions/limits-and-continuity|continuous]] at $x$, so $\lim_{h \to 0} u(x+h) = u(x)$.`,
        formula: String.raw`(u(x)v(x))' = u(x)v'(x) + v(x)u'(x) = u'(x)v(x) + u(x)v'(x)`,
        reason: String.raw`The two difference quotients approach $v'(x)$ and $u'(x)$, completing the proof of the product rule.`,
      },
    ],
    keyProperties: [
      {
        title: 'Derivative of a^x (such as 2^x or 10^x)',
        formula: String.raw`(a^x)' = a^x \ln a \qquad (a > 0)`,
        text: String.raw`Rewrite $a^x = e^{x \ln a}$ and apply the **chain rule**. Only base $e$ satisfies $\ln e = 1$, which is why $(e^x)' = e^x$ carries no extra factor.`,
      },
      {
        title: 'Derivative of tangent',
        formula: String.raw`(\tan x)' = \left(\frac{\sin x}{\cos x}\right)' = \frac{\cos^2 x + \sin^2 x}{\cos^2 x} = \frac{1}{\cos^2 x}`,
        text: String.raw`Follows directly from the **quotient rule** together with the [[mathematics/geometry/trigonometry/trigonometric-identities|Pythagorean trigonometric identity]] $\sin^2 x + \cos^2 x = 1$.`,
      },
      {
        title: 'Power of a composite function',
        formula: String.raw`\left((g(x))^n\right)' = n (g(x))^{n-1} \cdot g'(x)`,
        text: String.raw`After applying the power rule to the outer exponent $n$, multiply by the **inner derivative** $g'(x)$.`,
      },
      {
        title: 'Derivative of square roots',
        formula: String.raw`(\sqrt{x})' = \frac{1}{2\sqrt{x}}, \qquad (\sqrt{g(x)})' = \frac{g'(x)}{2\sqrt{g(x)}}`,
        text: String.raw`A [[mathematics/arithmetic/real/powers-and-roots|square root]] is the $\frac{1}{2}$ power, so this follows straight from the power rule and the chain rule (for $g(x) > 0$).`,
      },
    ],
    examples: [
      String.raw`Differentiate $f(x) = x^2 \sin x$. Here $u = x^2$ ($u' = 2x$) and $v = \sin x$ ($v' = \cos x$). Using $u'v + uv'$ gives **$f'(x) = 2x\sin x + x^2\cos x$**.`,
      String.raw`Differentiate $h(x) = (3x - 2)^4$. The outer function is $u^4$ with derivative $4u^3$, and the inner function is $u = 3x - 2$ with derivative **$3$**. Multiplying them gives $h'(x) = 4(3x - 2)^3 \cdot 3 =$ **$12(3x - 2)^3$**.`,
    ],
    exercises: [
      {
        question: String.raw`Find the derivative of the fraction $f(x) = \frac{2x + 1}{x^2 + 1}$.`,
        solution: String.raw`With $u = 2x + 1$ ($u' = 2$) and $v = x^2 + 1$ ($v' = 2x$), the **quotient rule** gives $f'(x) = \frac{2(x^2 + 1) - (2x + 1)(2x)}{(x^2 + 1)^2} = \frac{2x^2 + 2 - 4x^2 - 2x}{(x^2 + 1)^2} =$ **$\frac{-2x^2 - 2x + 2}{(x^2 + 1)^2}$**.`,
      },
      {
        question: String.raw`Differentiate $g(x) = e^{2x^2 - 5x}$ and evaluate **$g'(0)$**.`,
        solution: String.raw`The outer layer $e^u$ differentiates to $e^u$, and the inner layer $u = 2x^2 - 5x$ has derivative $4x - 5$. By the **chain rule**, **$g'(x) = (4x - 5)e^{2x^2 - 5x}$**. At **$x = 0$**, $g'(0) = (-5) \cdot e^0 =$ **$-5$**.`,
      },
    ],
  },
  interactive: {
    type: 'chain-rule-lab',
    title: {
      bg: 'Верижно правило като двустепенна предавка: y = (ax + b)ⁿ',
      en: 'Chain rule as a two-stage gear train: y = (ax + b)ⁿ',
    },
    intro: {
      bg: String.raw`Задай коефициентите $a$, $b$, степента $n$ и точката $x_0$, за да видиш как вътрешната скорост $\frac{du}{dx}$ и външната скорост $\frac{dy}{du}$ се умножават в общата производна $\frac{dy}{dx}$.`,
      en: String.raw`Set $a$, $b$, exponent $n$, and point $x_0$ to see how the inner rate $\frac{du}{dx}$ and outer rate $\frac{dy}{du}$ multiply into the overall derivative $\frac{dy}{dx}$.`,
    },
  },
};
