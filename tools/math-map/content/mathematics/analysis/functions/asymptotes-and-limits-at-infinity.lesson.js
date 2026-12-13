// Lesson: Limits at Infinity and Asymptotes (BG + EN, clear human explanations and complete step-by-step proofs)
export default {
  meta: {
    id: 'asymptotes-and-limits-at-infinity',
    order: 3,
    year: 1817,
    yearLabel: { bg: '1817 г.', en: '1817' },
    figure: { bg: 'Бернард Болцано', en: 'Bernard Bolzano' },
    timelineNote: {
      bg: 'Болцано формулира строга теория на непрекъснатостта и теоремата за междинните стойности, поставяйки основите на анализа на функции.',
      en: 'Bolzano formulates a rigorous theory of continuity and the intermediate value theorem, laying the groundwork for function analysis.',
    },
    historyImage: {
      wikiTitle: 'Bernard_Bolzano',
      caption: {
        bg: 'Бернард Болцано (1781 - 1848), чешки математик, въвел строгото доказателство за непрекъснатостта и съществуването на корени',
        en: 'Bernard Bolzano (1781 - 1848), Bohemian mathematician who pioneered rigorous proofs of continuity and root existence',
      },
    },
    prerequisites: ['mathematics/analysis/functions/limits-and-continuity'],
    next: ['mathematics/analysis/differential/derivatives'],
  },
  bg: {
    title: 'Граници в безкрайност и асимптоти',
    history: String.raw`Как изглежда графиката на една функция много далеч надясно или наляво, когато $x$ става огромно число, или пък в непосредствена близост до точка, в която знаменателят става нула? В такива области кривата често се приближава все по-плътно до дадена [[mathematics/geometry/analytic/line-equation|права линия]], сякаш се води по нея. Тази права се нарича **асимптота** (от гръцка дума, означаваща „недокосваща се“). През **1817 г.** чешкият математик Бернард Болцано доказва теоремата за междинните стойности и поставя основите на строгото изследване на [[mathematics/analysis/functions/limits-and-continuity|непрекъснатите криви]]. Заедно с асимптотите това ни позволява да очертаем цялата форма на една графика.`,
    notation: [
      {
        symbol: String.raw`+\infty`,
        meaning: String.raw`**Плюс безкрайност**: не е конкретно число, а записва, че дадена величина расте **неограничено в положителна посока**.`,
      },
      {
        symbol: String.raw`-\infty`,
        meaning: String.raw`**Минус безкрайност**: не е конкретно число, а записва, че дадена величина пада **неограничено в отрицателна посока**.`,
      },
      {
        symbol: String.raw`\lim_{x \to \infty} f(x) = L`,
        meaning: String.raw`**Граница в безкрайност**: когато $x$ става все по-голямо число, стойностите на $f(x)$ се доближават все по-плътно до постоянното число $L$.`,
      },
      {
        symbol: String.raw`\lim_{x \to a} f(x) = \pm\infty`,
        meaning: String.raw`**Безкрайна граница** при $x = a$: докато $x$ приближава $a$, височината $f(x)$ расте неограничено нагоре ($+\infty$) или пада неограничено надолу ($-\infty$).`,
      },
      {
        symbol: String.raw`x = a`,
        meaning: String.raw`Уравнение на вертикална права през числото $a$ по оста $Ox$. Когато графиката се изправя покрай нея до безкрайност, тази права е **вертикална асимптота**.`,
      },
      {
        symbol: String.raw`y = L`,
        meaning: String.raw`Уравнение на хоризонтална права на височина $L$. Когато графиката се приближава към нея далеч вляво или вдясно, правата е **хоризонтална асимптота**.`,
      },
      {
        symbol: String.raw`y = kx + n`,
        meaning: String.raw`Уравнение на наклонена права с наклон $k \neq 0$ и пресечна точка $n$ по оста $Oy$. Когато кривата се изравнява с нея при големи $|x|$, тя е **наклонена асимптота**.`,
      },
    ],
    axiomsAndDefinitions: String.raw`**Асимптотите** очертават рамката на графиката: показват къде кривата се прекъсва и отива в безкрайност и накъде се насочва далеч наляво и надясно.`,
    axiomsList: [
      String.raw`**Основната граница в безкрайност**: когато делим **$1$** на все по-голямо число $x$ (например $10$, $1000$, $1\,000\,000$), дробта $\frac{1}{x}$ става все по-близка до **$0$**. Същото важи за $\frac{1}{x^p}$ при всяко [[mathematics/arithmetic/real/powers-and-roots|степенно]] $p > 0$: **$\lim_{x \to \pm\infty} \frac{1}{x^p} = 0$**.`,
      String.raw`**Вертикална асимптота $x = a$**: появява се в точка $a$, около която стойностите $f(x)$ растат неограничено нагоре или надолу (поне от едната страна, $x \to a^-$ или $x \to a^+$). При дробни функции това обикновено се случва, когато **знаменателят става $0$**, а **числителят остава различен от $0$**.`,
      String.raw`**Хоризонтална асимптота $y = L$**: появява се, когато при $x \to +\infty$ или при $x \to -\infty$ функцията клони към **крайно число $L$**.`,
      String.raw`**Наклонена асимптота $y = kx + n$**: ако далеч в безкрайността графиката не се изравнява хоризонтално, а върви покрай наклонена права, намираме наклона чрез **$k = \lim_{x \to \infty} \frac{f(x)}{x}$** ($k \neq 0$) и отместването чрез **$n = \lim_{x \to \infty} (f(x) - kx)$**.`,
    ],
    theorem: String.raw`За всяка **дробно-линейна функция** **$f(x) = \frac{ax + b}{cx + d}$** (където **$c \neq 0$** и **$ad - bc \neq 0$**) правата **$y = \frac{a}{c}$** е **хоризонтална асимптота**, а правата **$x = -\frac{d}{c}$** е **вертикална асимптота**.`,
    proof: [
      {
        step: String.raw`Търсим първо хоризонталната асимптота, като изследваме поведението на $f(x)$ при $x \to \pm\infty$. За $x \neq 0$ делим числителя и знаменателя на $x$.`,
        formula: String.raw`f(x) = \frac{ax + b}{cx + d} = \frac{\frac{ax + b}{x}}{\frac{cx + d}{x}} = \frac{a + \frac{b}{x}}{c + \frac{d}{x}}`,
        reason: String.raw`Директното пускане на $x \to \infty$ дава неопределения вид **$\frac{\infty}{\infty}$**. Деленето на числителя и знаменателя на едно и също ненулево число $x$ не променя дробта, но превръща неизвестното в дроби $\frac{b}{x}$ и $\frac{d}{x}$.`,
      },
      {
        step: String.raw`Пускаме $x \to \pm\infty$ и използваме, че **$\frac{b}{x} \to 0$** и **$\frac{d}{x} \to 0$**.`,
        formula: String.raw`\lim_{x \to \pm\infty} f(x) = \lim_{x \to \pm\infty} \frac{a + \frac{b}{x}}{c + \frac{d}{x}} = \frac{a + 0}{c + 0} = \frac{a}{c}`,
        reason: String.raw`Тъй като **$c \neq 0$**, знаменателят клони към ненулево число и можем да приложим правилото за граница на частно. Получаваме крайно число **$\frac{a}{c}$**, следователно правата **$y = \frac{a}{c}$** е хоризонтална асимптота.`,
      },
      {
        step: String.raw`Сега търсим вертикалната асимптота. Знаменателят $cx + d$ става **$0$** точно при **$x_0 = -\frac{d}{c}$**. Проверяваме стойността на числителя в тази точка.`,
        formula: String.raw`a x_0 + b = a\left(-\frac{d}{c}\right) + b = \frac{-ad + bc}{c} = \frac{bc - ad}{c}`,
        reason: String.raw`Трябва да сме сигурни, че числителят не е също нула (иначе дробта щеше да се съкрати и да остане постоянна). По условие **$ad - bc \neq 0$**, затова числителят в $x_0$ е **ненулево число**.`,
      },
      {
        step: String.raw`Когато $x$ се приближава към $x_0 = -\frac{d}{c}$, числителят клони към ненулевото число $\frac{bc - ad}{c}$, а знаменателят $cx + d$ става все по-близък до **$0$**.`,
        formula: String.raw`\lim_{x \to x_0^{\pm}} |f(x)| = +\infty`,
        reason: String.raw`Когато делим ненулево число на все по-малко число близо до нула, резултатът расте неограничено по големина. Затова правата **$x = -\frac{d}{c}$** е вертикална асимптота.`,
      },
    ],
    keyProperties: [
      {
        title: 'Сравнение на степените при дроб от полиноми',
        formula: String.raw`\deg P < \deg Q \implies y = 0, \qquad \deg P = \deg Q \implies y = \frac{a_n}{b_n}`,
        text: String.raw`Когато делим два [[mathematics/algebra/elementary/polynomials-and-identities|полинома]] $P(x)$ и $Q(x)$ при $x \to \infty$, решаващи са **най-високите степени**: ако знаменателят има по-висока степен, дробта клони към **$0$**, ако степените са равни, границата е **отношението на водещите коефициенти**.`,
      },
      {
        title: 'Наклонена асимптота чрез деление на полиноми',
        formula: String.raw`\frac{x^2 + 1}{x} = x + \frac{1}{x} \implies y = x`,
        text: String.raw`Когато степента на числителя е точно с **$1$** по-голяма от степента на знаменателя, делението с остатък отделя линейна част $kx + n$ плюс дроб, която клони към **$0$**. Именно линейната част е **наклонената асимптота**.`,
      },
      {
        title: 'Теорема на Болцано за съществуване на корен',
        formula: String.raw`f(a) \cdot f(b) < 0 \implies \text{има } c \in (a, b) \text{ с } f(c) = 0`,
        text: String.raw`Условието **$f(a) \cdot f(b) < 0$** означава, че стойностите в $a$ и $b$ имат **противоположни знаци** (едната е положителна, другата, отрицателна). Непрекъсната графика няма как да премине от едната страна на оста $Ox$ към другата, без да я пресече.`,
      },
      {
        title: 'Границата, която определя числото e',
        formula: String.raw`\lim_{x \to \infty} \left(1 + \frac{1}{x}\right)^x = e \approx 2.71828`,
        text: String.raw`Тук основата клони към **$1$**, а степенният показател расте към безкрайност. Резултатът не е $1$, а **Ойлеровото число $e \approx 2.71828$** (основата на [[mathematics/arithmetic/real/logarithms|натуралния логаритъм]]), което управлява непрекъснатия растеж и сложната лихва.`,
      },
    ],
    examples: [
      String.raw`За функцията $f(x) = \frac{2x + 1}{x - 1}$ знаменателят е нула при $x = 1$, а числителят там е $2 \cdot 1 + 1 = 3 \neq 0$, затова **$x = 1$** е вертикална асимптота. Делим числителя и знаменателя на $x$: $\frac{2 + 1/x}{1 - 1/x} \to \frac{2}{1} = 2$, затова **$y = 2$** е хоризонтална асимптота.`,
      String.raw`Функцията $g(x) = x^3 + x - 1$ е полином, тоест е непрекъсната навсякъде. Пресмятаме $g(0) = -1 < 0$ и $g(1) = 1 > 0$. Тъй като знаците са противоположни, по теоремата на Болцано уравнението $x^3 + x - 1 = 0$ има поне **$1$ корен** между **$0$** и **$1$**.`,
    ],
    exercises: [
      {
        question: String.raw`Намери **вертикалната** и **хоризонталната асимптота** на функцията $f(x) = \frac{3x - 5}{x + 2}$.`,
        solution: String.raw`Знаменателят $x + 2$ е нула при $x = -2$, а числителят там е $3(-2) - 5 = -11 \neq 0$, затова **вертикалната асимптота е $x = -2$**. При $x \to \pm\infty$ делим на $x$: $\lim_{x \to \pm\infty} \frac{3 - 5/x}{1 + 2/x} = \frac{3}{1} = 3$, затова **хоризонталната асимптота е $y = 3$**.`,
      },
      {
        question: String.raw`Намери **наклонената асимптота** на функцията $f(x) = \frac{x^2 + 3x + 4}{x + 1}$.`,
        solution: String.raw`Представяме числителя като $x^2 + 3x + 4 = (x + 1)(x + 2) + 2$. След деление на $x + 1$ получаваме $f(x) = x + 2 + \frac{2}{x + 1}$. При $x \to \pm\infty$ остатъкът $\frac{2}{x + 1}$ клони към **$0$**, затова **наклонената асимптота е $y = x + 2$**.`,
      },
    ],
  },
  en: {
    title: 'Limits at Infinity and Asymptotes',
    history: String.raw`How does the graph of a function behave far to the left or right when $x$ becomes huge, or right next to a point where a denominator equals zero? In such regions, the curve often draws closer and closer to a [[mathematics/geometry/analytic/line-equation|straight guide line]]. That line is called an **asymptote** (from a Greek word meaning "not meeting"). In **1817**, the Bohemian mathematician Bernard Bolzano proved the Intermediate Value Theorem and established a rigorous theory of [[mathematics/analysis/functions/limits-and-continuity|continuous curves]]. Together with asymptotes, these ideas let us map out the entire shape of a graph.`,
    notation: [
      {
        symbol: String.raw`+\infty`,
        meaning: String.raw`**Plus infinity**: not a specific number, but shorthand showing that a quantity grows **without bound in the positive direction**.`,
      },
      {
        symbol: String.raw`-\infty`,
        meaning: String.raw`**Minus infinity**: not a specific number, but shorthand showing that a quantity drops **without bound in the negative direction**.`,
      },
      {
        symbol: String.raw`\lim_{x \to \infty} f(x) = L`,
        meaning: String.raw`**Limit at infinity**: as $x$ grows larger and larger without bound, the outputs $f(x)$ get arbitrarily close to the fixed number $L$.`,
      },
      {
        symbol: String.raw`\lim_{x \to a} f(x) = \pm\infty`,
        meaning: String.raw`**Infinite limit** at $x = a$: as $x$ nears $a$, the graph climbs upward without bound ($+\infty$) or drops downward without bound ($-\infty$).`,
      },
      {
        symbol: String.raw`x = a`,
        meaning: String.raw`Equation of a vertical line through $a$ on the $x$-axis. When the curve shoots up or down alongside it, this line is a **vertical asymptote**.`,
      },
      {
        symbol: String.raw`y = L`,
        meaning: String.raw`Equation of a horizontal line at height $L$. When the curve flattens toward it far to the left or right, this line is a **horizontal asymptote**.`,
      },
      {
        symbol: String.raw`y = kx + n`,
        meaning: String.raw`Equation of a slanted line with slope $k \neq 0$ and $y$-intercept $n$. When the curve aligns with it for large $|x|$, it is an **oblique (slant) asymptote**.`,
      },
    ],
    axiomsAndDefinitions: String.raw`**Asymptotes** form the outer framework of a graph: they show where the curve breaks toward infinity and which direction it follows far away from the origin.`,
    axiomsList: [
      String.raw`**Fundamental limit at infinity**: dividing **$1$** by ever larger numbers ($10$, $1000$, $1\,000\,000$) pushes $\frac{1}{x}$ arbitrarily close to **$0$**. The same holds for $\frac{1}{x^p}$ whenever any [[mathematics/arithmetic/real/powers-and-roots|exponent]] satisfies $p > 0$: **$\lim_{x \to \pm\infty} \frac{1}{x^p} = 0$**.`,
      String.raw`**Vertical asymptote $x = a$**: occurs when $f(x)$ grows without bound toward $+\infty$ or $-\infty$ from at least one side ($x \to a^-$ or $x \to a^+$). For fractions, this typically happens where the **denominator is $0$** while the **numerator is nonzero**.`,
      String.raw`**Horizontal asymptote $y = L$**: occurs when $\lim_{x \to +\infty} f(x) = L$ or $\lim_{x \to -\infty} f(x) = L$ for a **finite number $L$**.`,
      String.raw`**Oblique asymptote $y = kx + n$**: when the graph follows a tilted line at infinity, the slope is **$k = \lim_{x \to \infty} \frac{f(x)}{x}$** ($k \neq 0$) and the intercept is **$n = \lim_{x \to \infty} (f(x) - kx)$**.`,
    ],
    theorem: String.raw`For any **fractional-linear function** **$f(x) = \frac{ax + b}{cx + d}$** (with **$c \neq 0$** and **$ad - bc \neq 0$**), the line **$y = \frac{a}{c}$** is a **horizontal asymptote** and the line **$x = -\frac{d}{c}$** is a **vertical asymptote**.`,
    proof: [
      {
        step: String.raw`First find the horizontal asymptote by letting $x \to \pm\infty$. For $x \neq 0$, divide both numerator and denominator by $x$.`,
        formula: String.raw`f(x) = \frac{ax + b}{cx + d} = \frac{\frac{ax + b}{x}}{\frac{cx + d}{x}} = \frac{a + \frac{b}{x}}{c + \frac{d}{x}}`,
        reason: String.raw`Direct evaluation at infinity gives the indeterminate form **$\frac{\infty}{\infty}$**. Dividing top and bottom by the same nonzero $x$ keeps the fraction unchanged while turning the variable terms into $\frac{b}{x}$ and $\frac{d}{x}$.`,
      },
      {
        step: String.raw`Let $x \to \pm\infty$ and apply **$\frac{b}{x} \to 0$** and **$\frac{d}{x} \to 0$**.`,
        formula: String.raw`\lim_{x \to \pm\infty} f(x) = \lim_{x \to \pm\infty} \frac{a + \frac{b}{x}}{c + \frac{d}{x}} = \frac{a + 0}{c + 0} = \frac{a}{c}`,
        reason: String.raw`Since **$c \neq 0$**, the denominator approaches a nonzero limit, so the quotient rule applies. The finite limit **$\frac{a}{c}$** gives the horizontal asymptote **$y = \frac{a}{c}$**.`,
      },
      {
        step: String.raw`Next find the vertical asymptote. The denominator $cx + d$ equals **$0$** at **$x_0 = -\frac{d}{c}$**. Evaluate the numerator there.`,
        formula: String.raw`a x_0 + b = a\left(-\frac{d}{c}\right) + b = \frac{-ad + bc}{c} = \frac{bc - ad}{c}`,
        reason: String.raw`We must verify that the numerator is not also zero (otherwise the fraction would cancel to a constant). Because **$ad - bc \neq 0$**, the numerator at $x_0$ is **strictly nonzero**.`,
      },
      {
        step: String.raw`As $x$ approaches $x_0 = -\frac{d}{c}$, the numerator nears the nonzero value $\frac{bc - ad}{c}$ while the denominator $cx + d$ shrinks toward **$0$**.`,
        formula: String.raw`\lim_{x \to x_0^{\pm}} |f(x)| = +\infty`,
        reason: String.raw`Dividing a nonzero number by numbers arbitrarily close to zero produces magnitudes that grow without bound. Hence **$x = -\frac{d}{c}$** is a vertical asymptote.`,
      },
    ],
    keyProperties: [
      {
        title: 'Comparing polynomial degrees at infinity',
        formula: String.raw`\deg P < \deg Q \implies y = 0, \qquad \deg P = \deg Q \implies y = \frac{a_n}{b_n}`,
        text: String.raw`For a ratio of [[mathematics/algebra/elementary/polynomials-and-identities|polynomials]] $\frac{P(x)}{Q(x)}$ as $x \to \infty$, the **highest powers** dominate: if the denominator has larger degree, the limit is **$0$**, if degrees are equal, the limit is the **ratio of their leading coefficients**.`,
      },
      {
        title: 'Oblique asymptote by polynomial division',
        formula: String.raw`\frac{x^2 + 1}{x} = x + \frac{1}{x} \implies y = x`,
        text: String.raw`When the numerator degree exceeds the denominator degree by **$1$**, dividing out produces a linear part $kx + n$ plus a remainder that vanishes at infinity. That linear part is the **oblique asymptote**.`,
      },
      {
        title: 'Bolzano sign-change theorem',
        formula: String.raw`f(a) \cdot f(b) < 0 \implies \text{there is } c \in (a, b) \text{ with } f(c) = 0`,
        text: String.raw`The condition **$f(a) \cdot f(b) < 0$** means the outputs at $a$ and $b$ have **opposite signs**. A continuous curve cannot cross from one side of the $x$-axis to the other without hitting zero in between.`,
      },
      {
        title: 'The limit defining Euler’s number e',
        formula: String.raw`\lim_{x \to \infty} \left(1 + \frac{1}{x}\right)^x = e \approx 2.71828`,
        text: String.raw`Here the base approaches **$1$** while the exponent grows without bound. The limit is not $1$, but **Euler’s constant $e \approx 2.71828$** (base of the [[mathematics/arithmetic/real/logarithms|natural logarithm]]), which governs continuous growth and compounding.`,
      },
    ],
    examples: [
      String.raw`For $f(x) = \frac{2x + 1}{x - 1}$, the denominator vanishes at $x = 1$ while the numerator equals $2(1) + 1 = 3 \neq 0$, so **$x = 1$** is a vertical asymptote. Dividing top and bottom by $x$ gives $\frac{2 + 1/x}{1 - 1/x} \to 2$, so **$y = 2$** is the horizontal asymptote.`,
      String.raw`The polynomial $g(x) = x^3 + x - 1$ is continuous everywhere, with $g(0) = -1 < 0$ and $g(1) = 1 > 0$. Because the signs are opposite, Bolzano’s theorem guarantees at least **$1$ root** in **$(0, 1)$**.`,
    ],
    exercises: [
      {
        question: String.raw`Find the **vertical** and **horizontal asymptotes** of $f(x) = \frac{3x - 5}{x + 2}$.`,
        solution: String.raw`The denominator $x + 2$ is zero at $x = -2$, where the numerator is $3(-2) - 5 = -11 \neq 0$, giving the **vertical asymptote $x = -2$**. Dividing by $x$ as $x \to \pm\infty$ yields $\lim_{x \to \pm\infty} \frac{3 - 5/x}{1 + 2/x} = 3$, giving the **horizontal asymptote $y = 3$**.`,
      },
      {
        question: String.raw`Find the **oblique asymptote** of $f(x) = \frac{x^2 + 3x + 4}{x + 1}$.`,
        solution: String.raw`Write the numerator as $x^2 + 3x + 4 = (x + 1)(x + 2) + 2$. Dividing by $x + 1$ gives $f(x) = x + 2 + \frac{2}{x + 1}$. As $x \to \pm\infty$, the remainder $\frac{2}{x + 1} \to 0$, so the **oblique asymptote is $y = x + 2$**.`,
      },
    ],
  },
  interactive: {
    type: 'asymptote-lab',
    title: {
      bg: 'Асимптоти на хиперболата f(x) = (ax + b) / (x − c)',
      en: 'Asymptotes of the hyperbola f(x) = (ax + b) / (x − c)',
    },
    intro: {
      bg: String.raw`Промени параметрите $a$, $b$ и $c$, за да видиш как се преместват вертикалната асимптота $x = c$, хоризонталната асимптота $y = a$ и двата клона на графиката.`,
      en: String.raw`Adjust $a$, $b$, and $c$ to watch the vertical asymptote $x = c$, the horizontal asymptote $y = a$, and both branches of the hyperbola shift in real time.`,
    },
  },
};
