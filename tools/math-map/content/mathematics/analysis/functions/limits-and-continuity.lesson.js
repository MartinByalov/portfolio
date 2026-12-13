// Lesson: Limits and Continuity (BG + EN, clear human explanations and complete step-by-step proofs)
export default {
  meta: {
    id: 'limits-and-continuity',
    order: 2,
    year: 1821,
    yearLabel: { bg: '1821 г.', en: '1821' },
    figure: { bg: 'Огюстен-Луи Коши', en: 'Augustin-Louis Cauchy' },
    timelineNote: {
      bg: 'Коши дава строга основа на анализа чрез понятието граница, описващо към кое число се приближава f(x).',
      en: 'Cauchy places calculus on a rigorous footing through the limit concept describing what value f(x) approaches.',
    },
    historyImage: {
      wikiTitle: 'Augustin-Louis_Cauchy',
      caption: {
        bg: 'Огюстен-Луи Коши (1789 - 1857), формулирал съвременните определения за граница и непрекъснатост',
        en: 'Augustin-Louis Cauchy (1789 - 1857), who formulated the modern definitions of limit and continuity',
      },
    },
    prerequisites: ['mathematics/analysis/functions/functions-and-graphs'],
    next: [
      'mathematics/analysis/differential/derivatives',
      'mathematics/analysis/integral/definite-integrals',
    ],
  },
  bg: {
    title: 'Граници и непрекъснатост',
    history: String.raw`Как да разберем към каква стойност върви една [[mathematics/analysis/functions/functions-and-graphs|функция]] в точка, в която директното заместване дава неразрешеното **$\frac{0}{0}$**? Векове наред математиците работели с неясни представи за „безкрайно малки“ числа, докато през **1821 г.** френският математик Огюстен-Луи Коши формулира точното понятие **граница**. Вместо да питаме какво става в самата точка $x = a$, ние наблюдаваме към кое число **$L$** се приближават стойностите $f(x)$, когато $x$ застава все по-близо до $a$, и отляво, и отдясно.`,
    notation: [
      {
        symbol: String.raw`x \to a`,
        meaning: String.raw`Чете се „хикс клони към $a$“: числото $x$ се приближава все по-близо до $a$ (например $2.9$, $2.99$, $2.999$ към **$3$**), без да става равно на самото $a$.`,
      },
      {
        symbol: String.raw`\lim_{x \to a} f(x)`,
        meaning: String.raw`Чете се „**граница** на $f(x)$, когато $x$ клони към $a$“: числото $L$, към което стойностите $f(x)$ се доближават произволно близо, докато $x$ приближава $a$.`,
      },
      {
        symbol: String.raw`a^-`,
        meaning: String.raw`**Приближаване отляво** към $a$: разглеждаме само числа $x$, които са по-малки от $a$ ($x < a$).`,
      },
      {
        symbol: String.raw`a^+`,
        meaning: String.raw`**Приближаване отдясно** към $a$: разглеждаме само числа $x$, които са по-големи от $a$ ($x > a$).`,
      },
      {
        symbol: String.raw`\varepsilon`,
        meaning: String.raw`Гръцката буква „епсилон“: означава предварително избрана **малка допустима грешка** (например **$0.01$** или **$0.0001$**), в рамките на която искаме $f(x)$ да се доближи до границата $L$.`,
      },
      {
        symbol: String.raw`\frac{0}{0}`,
        meaning: String.raw`**Неопределен вид**: и числителят, и знаменателят клонят към **$0$** едновременно. Това не е число, а сигнал, че трябва да опростим израза, преди да намерим границата.`,
      },
      {
        symbol: String.raw`f(a)`,
        meaning: String.raw`**Стойността на функцията точно в точката $a$**. Ако тя съществува и съвпада с границата $\lim_{x \to a} f(x)$, функцията е **непрекъсната** в $a$.`,
      },
    ],
    axiomsAndDefinitions: String.raw`**Границата** описва поведението на функцията в непосредствена близост до точката $a$, без да зависи от това какво става точно в самата точка $a$. Ето основните правила, по които пресмятаме граници:`,
    axiomsList: [
      String.raw`**Съгласие от двете страни**: границата $\lim_{x \to a} f(x) = L$ съществува само когато при приближаване отляво ($x \to a^-$) и отдясно ($x \to a^+$) функцията клони към **едно и също число $L$**. Ако графиката прави скок в $a$, обща граница няма.`,
      String.raw`**Граница на сбор, разлика и произведение**: ако $f(x)$ клони към $L$, а $g(x)$ клони към $M$, то $f(x) + g(x)$ клони към **$L + M$**, $f(x) - g(x)$ клони към **$L - M$**, а $f(x) \cdot g(x)$ клони към **$L \cdot M$**.`,
      String.raw`**Граница на частно**: при същите условия $\frac{f(x)}{g(x)}$ клони към **$\frac{L}{M}$**, стига границата на знаменателя да не е нула (**$M \neq 0$**).`,
      String.raw`**Непрекъснатост**: една функция е **непрекъсната** в точка $a$, когато точката $(a, f(a))$ съществува и графиката минава плавно през нея без скок или празна дупка, записано кратко: **$\lim_{x \to a} f(x) = f(a)$**. Всички [[mathematics/algebra/elementary/polynomials-and-identities|полиноми]] (например $3x^2 - 2x + 5$) са непрекъснати навсякъде, затова тяхната граница при $x \to a$ се намира чрез пряко заместване на $x$ с $a$.`,
    ],
    theorem: String.raw`За всяко реално число $a$ функцията **$f(x) = \frac{x^2 - a^2}{x - a}$** не може да се пресметне точно при **$x = a$** (знаменателят е нула), но **границата ѝ при $x \to a$** съществува и е равна на **$2a$**: **$\lim_{x \to a} \frac{x^2 - a^2}{x - a} = 2a$**.`,
    proof: [
      {
        step: String.raw`Първо проверяваме какво се случва при директно заместване на $x = a$ в числителя и знаменателя.`,
        formula: String.raw`\frac{a^2 - a^2}{a - a} = \frac{0}{0}`,
        reason: String.raw`Получаваме **неопределения вид $\frac{0}{0}$**. Делението на нула не е позволено, но по определение границата разглежда само числа $x$, които са близо до $a$ и са **различни от $a$**.`,
      },
      {
        step: String.raw`Разлагаме числителя по формулата за [[mathematics/algebra/elementary/polynomials-and-identities|разлика на квадрати]] **$x^2 - a^2 = (x - a)(x + a)$**.`,
        formula: String.raw`f(x) = \frac{(x - a)(x + a)}{x - a}`,
        reason: String.raw`Ако разкрием скобите $(x - a)(x + a) = x^2 + ax - ax - a^2 = x^2 - a^2$, виждаме, че числителят е преписан напълно равностойно, като извежда наяве общия множител **$(x - a)$**.`,
      },
      {
        step: String.raw`Тъй като при търсене на границата **$x \neq a$**, разликата $x - a$ е ненулево число и можем да разделим числителя и знаменателя на нея.`,
        formula: String.raw`f(x) = x + a \quad \text{за всяко } x \neq a`,
        reason: String.raw`Това показва, че навсякъде около точката $a$ стойностите на нашата дроб съвпадат точно със стойностите на правата $y = x + a$. Графиката на $f(x)$ е именно тази права с **1 липсваща точка** при $x = a$.`,
      },
      {
        step: String.raw`Намираме границата на опростения израз **$x + a$**, когато $x$ се приближава към $a$.`,
        formula: String.raw`\lim_{x \to a} \frac{x^2 - a^2}{x - a} = \lim_{x \to a} (x + a) = a + a = 2a`,
        reason: String.raw`Полиномът $x + a$ е непрекъснат навсякъде, затова при $x \to a$ неговата стойност се приближава точно към **$2a$**. Ако пожелаем да запълним липсващата точка, достатъчно е да положим **$f(a) = 2a$**.`,
      },
    ],
    keyProperties: [
      {
        title: 'Стойността в самата точка не влияе на границата',
        formula: String.raw`\lim_{x \to a} f(x) \text{ зависи само от } x \neq a`,
        text: String.raw`Границата може да съществува дори когато $f(a)$ изобщо не е определено или има друга стойност, различна от съседните точки.`,
      },
      {
        title: 'Как се преодолява видът 0/0',
        formula: String.raw`\frac{(x - a)P(x)}{(x - a)Q(x)} = \frac{P(x)}{Q(x)} \quad (x \neq a)`,
        text: String.raw`Когато полиноми в числителя и знаменателя едновременно стават **$0$** при $x = a$, и двата се делят на **$(x - a)$**. След разлагане и съкращаване на $(x - a)$ остава израз, който обикновено се пресмята директно.`,
      },
      {
        title: 'Три условия за непрекъснатост в точка',
        formula: String.raw`f(a) \text{ съществува}, \quad \lim_{x \to a} f(x) \text{ съществува}, \quad \lim_{x \to a} f(x) = f(a)`,
        text: String.raw`Когато и **$3$-те условия** са изпълнени, кривата минава през точката $a$ без прекъсване, можем да я начертаем, без да вдигаме молива от листа.`,
      },
      {
        title: 'Теорема за междинните стойности',
        formula: String.raw`f(a) < 0 < f(b) \implies \text{има } c \in (a, b) \text{ с } f(c) = 0`,
        text: String.raw`Ако една **непрекъсната функция** започва под оста $Ox$ (отрицателна стойност) и завършва над нея (положителна стойност), тя неизбежно пресича оста поне веднъж между $a$ и $b$.`,
      },
    ],
    examples: [
      String.raw`Пресмятаме $\lim_{x \to 3} (2x^2 - 5x + 1)$. Тъй като полиномът е непрекъснат навсякъде, заместваме директно **$x = 3$**: $2 \cdot 3^2 - 5 \cdot 3 + 1 = 18 - 15 + 1 =$ **$4$**.`,
      String.raw`Пресмятаме $\lim_{x \to 2} \frac{x^2 - 4}{x - 2}$. Директното заместване дава $\frac{0}{0}$. Разлагаме $x^2 - 4 = (x - 2)(x + 2)$, съкращаваме $(x - 2)$ за $x \neq 2$ и получаваме $\lim_{x \to 2} (x + 2) = 2 + 2 =$ **$4$**.`,
    ],
    exercises: [
      {
        question: String.raw`Пресметни границата **$\lim_{x \to 5} \frac{x^2 - 25}{x - 5}$**.`,
        solution: String.raw`Разлагаме числителя по разлика на квадрати: $x^2 - 25 = (x - 5)(x + 5)$. Тъй като при $x \to 5$ имаме $x \neq 5$, съкращаваме $(x - 5)$ и пресмятаме $\lim_{x \to 5} (x + 5) = 5 + 5 =$ **$10$**.`,
      },
      {
        question: String.raw`Каква стойност **$k$** трябва да зададем за $f(3) = k$, така че функцията $f(x) = \frac{x^2 - 9}{x - 3}$ (за $x \neq 3$) да стане **непрекъсната** при **$x = 3$**?`,
        solution: String.raw`Намираме границата при $x \to 3$: $\lim_{x \to 3} \frac{(x - 3)(x + 3)}{x - 3} = \lim_{x \to 3} (x + 3) = 6$. За да бъде функцията непрекъсната в **$3$**, стойността $f(3)$ трябва да съвпада с границата, следователно **$k = 6$**.`,
      },
    ],
  },
  en: {
    title: 'Limits and Continuity',
    history: String.raw`How can we tell what value a [[mathematics/analysis/functions/functions-and-graphs|function]] heads toward at a point where direct substitution produces the undefined fraction **$\frac{0}{0}$**? For centuries mathematicians relied on vague ideas of infinitely small quantities, until the French mathematician Augustin-Louis Cauchy gave a precise foundation in **1821**. Instead of asking what happens right at $x = a$, a **limit** asks which target number **$L$** the outputs $f(x)$ approach as $x$ gets closer and closer to $a$ from both the left and the right.`,
    notation: [
      {
        symbol: String.raw`x \to a`,
        meaning: String.raw`Read as "x approaches a": the number $x$ moves arbitrarily close to $a$ (for example $2.9$, $2.99$, $2.999$ toward **$3$**) without actually equaling $a$.`,
      },
      {
        symbol: String.raw`\lim_{x \to a} f(x)`,
        meaning: String.raw`Read as "the **limit** of $f(x)$ as $x$ approaches $a$": the target value $L$ that $f(x)$ gets arbitrarily close to as $x$ nears $a$.`,
      },
      {
        symbol: String.raw`a^-`,
        meaning: String.raw`**Left-hand approach** to $a$: considering only values $x$ smaller than $a$ ($x < a$).`,
      },
      {
        symbol: String.raw`a^+`,
        meaning: String.raw`**Right-hand approach** to $a$: considering only values $x$ larger than $a$ ($x > a$).`,
      },
      {
        symbol: String.raw`\varepsilon`,
        meaning: String.raw`The Greek letter "epsilon": denotes any chosen **positive error tolerance** (such as **$0.01$** or **$0.0001$**) within which we require $f(x)$ to stay around $L$.`,
      },
      {
        symbol: String.raw`\frac{0}{0}`,
        meaning: String.raw`**Indeterminate form**: numerator and denominator both approach **$0$** simultaneously. It is not a number, but a signal that algebraic simplification is needed before taking the limit.`,
      },
      {
        symbol: String.raw`f(a)`,
        meaning: String.raw`The **actual output of the function at $x = a$**. When it exists and matches $\lim_{x \to a} f(x)$, the function is **continuous** at $a$.`,
      },
    ],
    axiomsAndDefinitions: String.raw`A **limit** describes the trend right around a point $a$, independent of what happens at $x = a$ itself. Four basic rules govern how limits behave:`,
    axiomsList: [
      String.raw`**Two-sided agreement**: $\lim_{x \to a} f(x) = L$ exists if and only if approaching from the left ($x \to a^-$) and from the right ($x \to a^+$) lead to the **same number $L$**. If the graph jumps at $a$, no two-sided limit exists.`,
      String.raw`**Sum, difference, and product rules**: if $f(x)$ approaches $L$ and $g(x)$ approaches $M$, then $f(x) + g(x)$ approaches **$L + M$**, $f(x) - g(x)$ approaches **$L - M$**, and $f(x) \cdot g(x)$ approaches **$L \cdot M$**.`,
      String.raw`**Quotient rule**: under the same conditions, $\frac{f(x)}{g(x)}$ approaches **$\frac{L}{M}$**, provided the denominator's limit is nonzero (**$M \neq 0$**).`,
      String.raw`**Continuity**: a function is **continuous** at $a$ when $(a, f(a))$ exists and the graph passes smoothly through it with no jump or hole, written **$\lim_{x \to a} f(x) = f(a)$**. Every [[mathematics/algebra/elementary/polynomials-and-identities|polynomial]] (such as $3x^2 - 2x + 5$) is continuous everywhere, so its limit as $x \to a$ is found simply by substituting $x = a$.`,
    ],
    theorem: String.raw`For any real number $a$, the function **$f(x) = \frac{x^2 - a^2}{x - a}$** is undefined at **$x = a$** (the denominator is zero), yet its **limit as $x \to a$** exists and equals **$2a$**: **$\lim_{x \to a} \frac{x^2 - a^2}{x - a} = 2a$**.`,
    proof: [
      {
        step: String.raw`Check direct substitution at $x = a$ in both numerator and denominator.`,
        formula: String.raw`\frac{a^2 - a^2}{a - a} = \frac{0}{0}`,
        reason: String.raw`This yields the **indeterminate form $\frac{0}{0}$**. Division by zero is undefined, but a limit only considers points $x$ close to $a$ with **$x \neq a$**.`,
      },
      {
        step: String.raw`Factor the numerator using the [[mathematics/algebra/elementary/polynomials-and-identities|difference-of-squares]] identity **$x^2 - a^2 = (x - a)(x + a)$**.`,
        formula: String.raw`f(x) = \frac{(x - a)(x + a)}{x - a}`,
        reason: String.raw`Expanding $(x - a)(x + a) = x^2 + ax - ax - a^2 = x^2 - a^2$ verifies the identity and exposes the shared factor **$(x - a)$**.`,
      },
      {
        step: String.raw`Because **$x \neq a$** while taking the limit, $x - a$ is nonzero, so we may divide numerator and denominator by $(x - a)$.`,
        formula: String.raw`f(x) = x + a \quad \text{for all } x \neq a`,
        reason: String.raw`Everywhere around $a$, our fraction has the exact same values as the straight line $y = x + a$, its graph is that line with **$1$ open hole** at $x = a$.`,
      },
      {
        step: String.raw`Evaluate the limit of the simplified expression **$x + a$** as $x$ approaches $a$.`,
        formula: String.raw`\lim_{x \to a} \frac{x^2 - a^2}{x - a} = \lim_{x \to a} (x + a) = a + a = 2a`,
        reason: String.raw`Since the polynomial $x + a$ is continuous everywhere, its values approach **$2a$**. Setting **$f(a) = 2a$** fills the hole and makes the function continuous.`,
      },
    ],
    keyProperties: [
      {
        title: 'The value at the point does not affect the limit',
        formula: String.raw`\lim_{x \to a} f(x) \text{ depends only on } x \neq a`,
        text: String.raw`A limit can exist even if $f(a)$ is undefined or assigned a completely different value from the surrounding curve.`,
      },
      {
        title: 'Resolving 0/0 forms',
        formula: String.raw`\frac{(x - a)P(x)}{(x - a)Q(x)} = \frac{P(x)}{Q(x)} \quad (x \neq a)`,
        text: String.raw`When polynomials in numerator and denominator both vanish at $x = a$, both share the factor **$(x - a)$**. Factoring and canceling it removes the zero denominator.`,
      },
      {
        title: 'Three conditions for continuity',
        formula: String.raw`f(a) \text{ exists}, \quad \lim_{x \to a} f(x) \text{ exists}, \quad \lim_{x \to a} f(x) = f(a)`,
        text: String.raw`When all **$3$ conditions** hold, the graph passes through $a$ without lifting your pencil from the page.`,
      },
      {
        title: 'Intermediate Value Theorem',
        formula: String.raw`f(a) < 0 < f(b) \implies \text{there is } c \in (a, b) \text{ with } f(c) = 0`,
        text: String.raw`If a **continuous curve** starts below the $x$-axis (negative) and ends above it (positive), it must cross the axis at least once between $a$ and $b$.`,
      },
    ],
    examples: [
      String.raw`Compute $\lim_{x \to 3} (2x^2 - 5x + 1)$. Because polynomials are continuous everywhere, substitute **$x = 3$** directly: $2 \cdot 3^2 - 5 \cdot 3 + 1 = 18 - 15 + 1 =$ **$4$**.`,
      String.raw`Compute $\lim_{x \to 2} \frac{x^2 - 4}{x - 2}$. Direct substitution gives $\frac{0}{0}$. Factor $x^2 - 4 = (x - 2)(x + 2)$, cancel $(x - 2)$ for $x \neq 2$, and evaluate $\lim_{x \to 2} (x + 2) =$ **$4$**.`,
    ],
    exercises: [
      {
        question: String.raw`Compute the limit **$\lim_{x \to 5} \frac{x^2 - 25}{x - 5}$**.`,
        solution: String.raw`Factor the numerator: $x^2 - 25 = (x - 5)(x + 5)$. Since $x \neq 5$ as $x \to 5$, cancel $(x - 5)$ to get $\lim_{x \to 5} (x + 5) = 5 + 5 =$ **$10$**.`,
      },
      {
        question: String.raw`What value **$k$** should we assign to $f(3) = k$ so that $f(x) = \frac{x^2 - 9}{x - 3}$ (for $x \neq 3$) becomes **continuous** at **$x = 3$**?`,
        solution: String.raw`Compute the limit: $\lim_{x \to 3} \frac{(x - 3)(x + 3)}{x - 3} = \lim_{x \to 3} (x + 3) = 6$. Continuity requires $f(3) = \lim_{x \to 3} f(x)$, so **$k = 6$**.`,
      },
    ],
  },
  interactive: {
    type: 'limit-approach-lab',
    title: {
      bg: 'Приближаване към празна точка: (x² − a²) / (x − a)',
      en: 'Approaching a removable hole: (x² − a²) / (x − a)',
    },
    intro: {
      bg: String.raw`Избери точка $a$ и свивай стъпката $h$, за да видиш как стойностите отляво $f(a - h)$ и отдясно $f(a + h)$ се стягат точно около границата $2a$.`,
      en: String.raw`Choose target $a$ and shrink the step $h$ to watch left and right outputs $f(a - h)$ and $f(a + h)$ squeeze around the exact limit $2a$.`,
    },
  },
};
