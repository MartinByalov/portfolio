// Lesson: Taylor Series and Polynomial Approximations (BG + EN, clear human language)
export default {
  meta: {
    id: 'taylor-series-and-approximations',
    order: 5,
    year: 1715,
    yearLabel: { bg: '1715 г.', en: '1715' },
    figure: { bg: 'Брук Тейлър', en: 'Brook Taylor' },
    timelineNote: {
      bg: 'Брук Тейлър публикува общата формула за представяне на гладки функции чрез полиноми и безкрайни степенни редове от техните производни.',
      en: 'Brook Taylor publishes the general formula representing smooth functions as polynomials and power series built from their derivatives.',
    },
    historyImage: {
      wikiTitle: 'Brook_Taylor',
      caption: {
        bg: 'Брук Тейлър (1685 - 1731), английски математик, формулирал общата теорема за полиномното развитие на функции (1715)',
        en: 'Brook Taylor (1685 - 1731), English mathematician who formulated the general Taylor series expansion (1715)',
      },
    },
    prerequisites: [
      'mathematics/analysis/functions/infinite-series-and-convergence',
      'mathematics/analysis/differential/mean-value-theorem-and-lhopital',
    ],
    next: [],
  },
  bg: {
    title: 'Редове на Тейлър и полиномни приближения',
    history: String.raw`Как калкулаторът пресмята $\sin(0.5)$ или $e^{0.2}$ с голяма точност, при положение че процесорът му извършва основно събиране и умножение? През **$1715$** г. английският математик Брук Тейлър формулира общия метод за това: около избрана точка $x_0$ приближаваме гладката функция чрез обикновен [[mathematics/algebra/elementary/polynomials-and-identities|полином]]. Нагласяме полинома да има същата стойност, същата първа [[mathematics/analysis/differential/derivatives|производна]], същата втора производна и така нататък. С увеличаване на степента полиномът прилепва все по-плътно към кривата, а при преминаване към [[mathematics/analysis/functions/infinite-series-and-convergence|безкраен ред]] получаваме **реда на Тейлър**.`,
    notation: [
      {
        symbol: String.raw`T_n(x)`,
        meaning: String.raw`**Полиномът на Тейлър** от степен $n$: приближението на функцията $f(x)$, съставено от степени на $(x - x_0)$ до степен $n$.`,
      },
      {
        symbol: String.raw`f^{(k)}(x_0)`,
        meaning: String.raw`$k$-тата **производна** на функцията $f$ в точката $x_0$ (диференцирали сме $k$ пъти). За $k = 0$ това означава самата стойност $f(x_0)$.`,
      },
      {
        symbol: String.raw`k!`,
        meaning: String.raw`Чете се „ка факториел“: [[mathematics/combinatorics/counting-methods/permutations-and-combinations|произведението]] на всички естествени числа от **$1$** до $k$ (например $3! = 1 \cdot 2 \cdot 3 = 6$, $4! = 24$, а по определение $0! = 1$).`,
      },
      {
        symbol: String.raw`\sum_{k=0}^{n}`,
        meaning: String.raw`Знак за **сума** (гръцката буква сигма): събираме всички членове, докато индексът $k$ пробягва последователно стойностите $0, 1, 2, \dots, n$.`,
      },
      {
        symbol: String.raw`R_n(x)`,
        meaning: String.raw`**Остатъчният член** (грешката на приближението): разликата $f(x) - T_n(x)$ между точната функция и полинома от степен $n$.`,
      },
      {
        symbol: String.raw`\xi`,
        meaning: String.raw`Гръцката буква „кси“: обозначава междинна точка между центъра $x_0$ и $x$, която участва в оценката на остатъка.`,
      },
    ],
    axiomsAndDefinitions: String.raw`Формулата за **полинома на Тейлър** от степен $n$ около $x_0$ е $T_n(x) = \sum_{k=0}^{n} \frac{f^{(k)}(x_0)}{k!}(x - x_0)^k$. Когато центърът е $x_0 = 0$, той се нарича **полином на Маклорен** (или **ред на Маклорен**). Приближението се изгражда последователно:`,
    axiomsList: [
      String.raw`**Линейно приближение** ($n = 1$): $T_1(x) = f(x_0) + f'(x_0)(x - x_0)$. Това е допирателната права, съвпада по стойност и наклон с кривата в $x_0$.`,
      String.raw`**Квадратично приближение** ($n = 2$): добавяме $\frac{f''(x_0)}{2}(x - x_0)^2$, така че полиномът да има и същата втора производна (извивка) около $x_0$.`,
      String.raw`**Оценка на грешката**: формулата на [[mathematics/analysis/differential/mean-value-theorem-and-lhopital|Лагранж]] за остатъка показва, че $R_n(x) = \frac{f^{(n+1)}(\xi)}{(n+1)!}(x - x_0)^{n+1}$ за някаква междинна точка $\xi$ между $x_0$ и $x$.`,
      String.raw`**Сходимост на реда на Тейлър**: безкрайният ред е равен на функцията $f(x)$ точно когато грешката клони към нула при неограничено нарастване на $n$: $\lim_{n \to \infty} R_n(x) = 0$.`,
    ],
    theorem: String.raw`Теорема за коефициентите на Тейлър: ако полином $P(x) = c_0 + c_1 x + c_2 x^2 + \cdots + c_n x^n$ има същата стойност и същите производни до ред $n$ при $x = 0$ като функцията $f(x)$, то неговите коефициенти са еднозначно определени и са равни на $c_k = \frac{f^{(k)}(0)}{k!}$.`,
    proof: [
      {
        step: String.raw`Записваме полинома с неизвестни коефициенти $c_0, c_1, c_2, \dots, c_n$, които трябва да удовлетворяват $P(0) = f(0)$, $P'(0) = f'(0)$, $P''(0) = f''(0)$ и така нататък до $n$-та производна.`,
        formula: String.raw`P(x) = c_0 + c_1 x + c_2 x^2 + c_3 x^3 + \cdots + c_k x^k + \cdots + c_n x^n`,
        reason: String.raw`При $x = 0$ всички степени на $x$ се нулират и веднага получаваме $P(0) = c_0 = f(0)$.`,
      },
      {
        step: String.raw`Проследяваме ефекта на многократното диференциране. Ако диференцираме $c_3 x^3$ три пъти, получаваме $3 c_3 x^2$, после $3 \cdot 2 c_3 x$ и накрая $3 \cdot 2 \cdot 1 c_3 = 3!\, c_3$. По същия начин след $k$ диференцирания от $c_k x^k$ остава точно $k!\, c_k$.`,
        formula: String.raw`P^{(k)}(x) = k! \cdot c_k + \frac{(k+1)!}{1!} c_{k+1} x + \cdots + \frac{n!}{(n-k)!} c_n x^{n-k}`,
        reason: String.raw`Всички по-ниски степени ($x^0, x^1, \dots, x^{k-1}$) са станали **$0$**, а всички по-високи степени все още съдържат множител $x$.`,
      },
      {
        step: String.raw`Сега заместваме $x = 0$ в получената $k$-та производна. Всеки член, който все още съдържа $x$, се нулира.`,
        formula: String.raw`P^{(k)}(0) = k! \cdot c_k + 0 + \cdots + 0 = k! \cdot c_k`,
        reason: String.raw`Остава единствено свободният член $k! \cdot c_k$, с което изолираме коефициента $c_k$.`,
      },
      {
        step: String.raw`Приравняваме $P^{(k)}(0) = f^{(k)}(0)$ и делим двете страни на $k!$.`,
        formula: String.raw`k! \cdot c_k = f^{(k)}(0) \implies c_k = \frac{f^{(k)}(0)}{k!}`,
        reason: String.raw`Деленето на $k!$ компенсира множителя $k(k-1)\cdots 1$, който се натрупва при $k$ поредни прилагания на степенното правило.`,
      },
    ],
    keyProperties: [
      {
        title: 'Основни редове на Маклорен',
        formula: String.raw`e^x = 1 + x + \frac{x^2}{2!} + \frac{x^3}{3!} + \cdots, \qquad \sin x = x - \frac{x^3}{3!} + \frac{x^5}{5!} - \cdots`,
        text: String.raw`За $\cos x$ участват четните степени ($1 - \frac{x^2}{2!} + \frac{x^4}{4!} - \cdots$), а $\frac{1}{1 - x} = 1 + x + x^2 + x^3 + \cdots$ при $|x| < 1$. Първите три реда се схождат за всяко реално число $x$.`,
      },
      {
        title: 'Формула на Ойлер',
        formula: String.raw`e^{ix} = \cos x + i\sin x \implies e^{i\pi} + 1 = 0`,
        text: String.raw`Ако в реда за $e^x$ заместим $x$ с $ix$, където $i$ е [[mathematics/algebra/elementary/complex-numbers|имагинерната единица]] ($i^2 = -1$), четните степени образуват $\cos x$, а нечетните образуват $i\sin x$. При $x = \pi$ следва **тъждеството на Ойлер** $e^{i\pi} + 1 = 0$.`,
      },
      {
        title: 'Приближение за малки ъгли',
        formula: String.raw`\sin x \approx x, \qquad \cos x \approx 1 - \frac{x^2}{2} \qquad (\text{за малки } x \text{ в радиани})`,
        text: String.raw`Когато ъгълът $x$ е малък, членът $\frac{x^3}{6}$ е много по-малък от $x$, затова в механиката и оптиката $\sin x$ често се заменя с $x$.`,
      },
      {
        title: 'Ред на Маклорен за естествения логаритъм',
        formula: String.raw`\ln(1 + x) = x - \frac{x^2}{2} + \frac{x^3}{3} - \frac{x^4}{4} + \cdots \qquad (-1 < x \le 1)`,
        text: String.raw`В реда за [[mathematics/arithmetic/real/logarithms|естествения логаритъм]] в знаменателите стоят числата $1, 2, 3, 4, \dots$ без факториел и с редуващи се знаци.`,
      },
    ],
    examples: [
      String.raw`Нека пресметнем приближено числото $e = e^1$ до четвърта степен. Заместваме $x = 1$ в полинома на Маклорен за $e^x$: $T_4(1) = 1 + 1 + \frac{1}{2} + \frac{1}{6} + \frac{1}{24} = \frac{65}{24} \approx$ **$2.7083$**, вече на по-малко от **$0.01$** от точната стойност $2.7183$.`,
      String.raw`За $\cos(0.5)$ радиана първите два члена дават $T_2(0.5) = 1 - \frac{0.25}{2} =$ **$0.875$**. Добавяме следващия член: $T_4(0.5) = 0.875 + \frac{0.0625}{24} \approx$ **$0.87760$**, докато точната стойност е $0.87758$, грешката е около две стохилядни.`,
    ],
    exercises: [
      {
        question: String.raw`Запиши полинома на Маклорен от трета степен за $f(x) = e^{2x}$ и с него пресметни приближено **$e^{0.2}$** (при $x = 0.1$).`,
        solution: String.raw`Заместваме $u = 2x$ в $1 + u + \frac{u^2}{2} + \frac{u^3}{6}$: получаваме **$T_3(x) = 1 + 2x + 2x^2 + \frac{4}{3}x^3$**. При **$x = 0.1$** имаме $1 + 0.2 + 0.02 + 0.00133 \approx$ **$1.22133$** (точната стойност на $e^{0.2}$ е около $1.22140$).`,
      },
      {
        question: String.raw`Използвай реда за $\sin x$, за да намериш границата $\lim_{x \to 0} \frac{\sin x - x}{x^3}$.`,
        solution: String.raw`Заместваме $\sin x = x - \frac{x^3}{6} + \frac{x^5}{120} - \cdots$. В числителя $x$ и $-x$ се съкращават и остава $-\frac{x^3}{6} + \frac{x^5}{120} - \cdots$. Делим на $x^3$: получаваме $-\frac{1}{6} + \frac{x^2}{120} - \cdots$, което при $x \to 0$ клони към **$-\frac{1}{6}$**.`,
      },
    ],
  },
  en: {
    title: 'Taylor Series and Polynomial Approximations',
    history: String.raw`How does a calculator compute $\sin(0.5)$ or $e^{0.2}$ accurately when its processor fundamentally performs addition and multiplication? In **$1715$** the English mathematician Brook Taylor stated the general method: around a chosen point $x_0$, approximate a smooth function using an ordinary [[mathematics/algebra/elementary/polynomials-and-identities|polynomial]]. Match the value, the first [[mathematics/analysis/differential/derivatives|derivative]], the second derivative, and so on. As the degree grows, the polynomial hugs the curve ever more closely, and taking an [[mathematics/analysis/functions/infinite-series-and-convergence|infinite series]] yields the **Taylor series**.`,
    notation: [
      {
        symbol: String.raw`T_n(x)`,
        meaning: String.raw`The degree-$n$ **Taylor polynomial**: our polynomial approximation to $f(x)$, built from powers of $(x - x_0)$ up to degree $n$.`,
      },
      {
        symbol: String.raw`f^{(k)}(x_0)`,
        meaning: String.raw`The $k$-th **derivative** of $f$ at $x_0$ (differentiated $k$ times). For $k = 0$, this is the function value $f(x_0)$ itself.`,
      },
      {
        symbol: String.raw`k!`,
        meaning: String.raw`Read as "k factorial": the [[mathematics/combinatorics/counting-methods/permutations-and-combinations|product]] of all whole numbers from **$1$** to $k$ (for instance $3! = 1 \cdot 2 \cdot 3 = 6$, $4! = 24$, and by convention $0! = 1$).`,
      },
      {
        symbol: String.raw`\sum_{k=0}^{n}`,
        meaning: String.raw`**Summation** sign (Greek sigma): add up all terms as the index $k$ runs from $0$ to $n$.`,
      },
      {
        symbol: String.raw`R_n(x)`,
        meaning: String.raw`The **remainder** (approximation error): the difference $f(x) - T_n(x)$ between the true function and the degree-$n$ polynomial.`,
      },
      {
        symbol: String.raw`\xi`,
        meaning: String.raw`The Greek letter "xi": denotes an intermediate point between the center $x_0$ and $x$, used in estimating the remainder.`,
      },
    ],
    axiomsAndDefinitions: String.raw`The formula for the degree-$n$ **Taylor polynomial** centered at $x_0$ is $T_n(x) = \sum_{k=0}^{n} \frac{f^{(k)}(x_0)}{k!}(x - x_0)^k$. When centered at $x_0 = 0$, it is called a **Maclaurin polynomial** (or **Maclaurin series**). The approximation builds step by step:`,
    axiomsList: [
      String.raw`**Linear approximation** ($n = 1$): $T_1(x) = f(x_0) + f'(x_0)(x - x_0)$. This is the tangent line, matching both height and slope at $x_0$.`,
      String.raw`**Quadratic approximation** ($n = 2$): adding $\frac{f''(x_0)}{2}(x - x_0)^2$ matches the second derivative (curvature) around $x_0$ as well.`,
      String.raw`**Error bound**: [[mathematics/analysis/differential/mean-value-theorem-and-lhopital|Lagrange’s]] remainder formula states that $R_n(x) = \frac{f^{(n+1)}(\xi)}{(n+1)!}(x - x_0)^{n+1}$ for some intermediate point $\xi$ between $x_0$ and $x$.`,
      String.raw`**Convergence to the function**: the infinite Taylor series equals $f(x)$ precisely when the remainder shrinks to zero as $n$ grows: $\lim_{n \to \infty} R_n(x) = 0$.`,
    ],
    theorem: String.raw`Taylor Coefficient Theorem: if a polynomial $P(x) = c_0 + c_1 x + c_2 x^2 + \cdots + c_n x^n$ matches $f(x)$ and all its derivatives up to order $n$ at $x = 0$, then its coefficients are uniquely determined and equal $c_k = \frac{f^{(k)}(0)}{k!}$.`,
    proof: [
      {
        step: String.raw`Write the polynomial with unknown coefficients $c_0, c_1, \dots, c_n$ chosen to satisfy $P(0) = f(0)$, $P'(0) = f'(0)$, $P''(0) = f''(0)$, and so on up to order $n$.`,
        formula: String.raw`P(x) = c_0 + c_1 x + c_2 x^2 + c_3 x^3 + \cdots + c_k x^k + \cdots + c_n x^n`,
        reason: String.raw`Evaluating at $x = 0$ eliminates every positive power of $x$ and gives $P(0) = c_0 = f(0)$.`,
      },
      {
        step: String.raw`Track repeated differentiation. Differentiating $c_3 x^3$ three times gives $3 c_3 x^2$, then $3 \cdot 2 c_3 x$, and finally $3 \cdot 2 \cdot 1 c_3 = 3!\, c_3$. Similarly, differentiating $k$ times turns $c_k x^k$ into $k!\, c_k$.`,
        formula: String.raw`P^{(k)}(x) = k! \cdot c_k + \frac{(k+1)!}{1!} c_{k+1} x + \cdots + \frac{n!}{(n-k)!} c_n x^{n-k}`,
        reason: String.raw`All lower powers ($x^0, \dots, x^{k-1}$) have vanished to **$0$**, while all higher powers still contain a factor of $x$.`,
      },
      {
        step: String.raw`Substitute $x = 0$ into this $k$-th derivative. Every term that still contains $x$ becomes zero.`,
        formula: String.raw`P^{(k)}(0) = k! \cdot c_k + 0 + \cdots + 0 = k! \cdot c_k`,
        reason: String.raw`Only the constant term $k! \cdot c_k$ survives, isolating $c_k$.`,
      },
      {
        step: String.raw`Set $P^{(k)}(0) = f^{(k)}(0)$ and divide both sides by $k!$.`,
        formula: String.raw`k! \cdot c_k = f^{(k)}(0) \implies c_k = \frac{f^{(k)}(0)}{k!}`,
        reason: String.raw`Dividing by $k!$ cancels the factor $k(k-1)\cdots 1$ produced by applying the power rule $k$ times.`,
      },
    ],
    keyProperties: [
      {
        title: 'Standard Maclaurin series around zero',
        formula: String.raw`e^x = 1 + x + \frac{x^2}{2!} + \frac{x^3}{3!} + \cdots, \qquad \sin x = x - \frac{x^3}{3!} + \frac{x^5}{5!} - \cdots`,
        text: String.raw`Cosine uses the even powers ($1 - \frac{x^2}{2!} + \frac{x^4}{4!} - \cdots$), while $\frac{1}{1 - x} = 1 + x + x^2 + x^3 + \cdots$ for $|x| < 1$. The first three converge for every real number $x$.`,
      },
      {
        title: 'Euler’s formula',
        formula: String.raw`e^{ix} = \cos x + i\sin x \implies e^{i\pi} + 1 = 0`,
        text: String.raw`Substituting $ix$ into the series for $e^x$, where $i$ is the [[mathematics/algebra/elementary/complex-numbers|imaginary unit]] ($i^2 = -1$), groups even powers into $\cos x$ and odd powers into $i\sin x$. Setting $x = \pi$ yields **Euler’s identity** $e^{i\pi} + 1 = 0$.`,
      },
      {
        title: 'Small-angle approximation',
        formula: String.raw`\sin x \approx x, \qquad \cos x \approx 1 - \frac{x^2}{2} \qquad (\text{for small } x \text{ in radians})`,
        text: String.raw`For a small angle $x$ in radians, $\frac{x^3}{6}$ is much smaller than $x$, so mechanics and optics frequently replace $\sin x$ by $x$.`,
      },
      {
        title: 'Maclaurin series for the natural logarithm',
        formula: String.raw`\ln(1 + x) = x - \frac{x^2}{2} + \frac{x^3}{3} - \frac{x^4}{4} + \cdots \qquad (-1 < x \le 1)`,
        text: String.raw`In the series for the [[mathematics/arithmetic/real/logarithms|natural logarithm]], the denominators are $1, 2, 3, 4, \dots$ without factorials and with alternating signs.`,
      },
    ],
    examples: [
      String.raw`Estimate $e = e^1$ using degree $4$. Plug $x = 1$ into the Maclaurin polynomial of $e^x$: $T_4(1) = 1 + 1 + \frac{1}{2} + \frac{1}{6} + \frac{1}{24} = \frac{65}{24} \approx$ **$2.7083$**, already within **$0.01$** of $2.7183$.`,
      String.raw`For $\cos(0.5)$ radians, two terms give $T_2(0.5) = 1 - \frac{0.25}{2} =$ **$0.875$**. Adding the next term gives $T_4(0.5) = 0.875 + \frac{0.0625}{24} \approx$ **$0.87760$**, compared to the exact value $0.87758$.`,
    ],
    exercises: [
      {
        question: String.raw`Write the degree-$3$ Maclaurin polynomial for $f(x) = e^{2x}$ and use it to estimate **$e^{0.2}$** (at $x = 0.1$).`,
        solution: String.raw`Substitute $u = 2x$ into $1 + u + \frac{u^2}{2} + \frac{u^3}{6}$ to obtain **$T_3(x) = 1 + 2x + 2x^2 + \frac{4}{3}x^3$**. At **$x = 0.1$**: $1 + 0.2 + 0.02 + 0.00133 \approx$ **$1.22133$** (exact $e^{0.2} \approx 1.22140$).`,
      },
      {
        question: String.raw`Use the series for $\sin x$ to compute $\lim_{x \to 0} \frac{\sin x - x}{x^3}$.`,
        solution: String.raw`Substitute $\sin x = x - \frac{x^3}{6} + \frac{x^5}{120} - \cdots$. The $x$ and $-x$ cancel, leaving $-\frac{x^3}{6} + \frac{x^5}{120} - \cdots$. Dividing by $x^3$ gives $-\frac{1}{6} + \frac{x^2}{120} - \cdots$, which approaches **$-\frac{1}{6}$** as $x \to 0$.`,
      },
    ],
  },
  interactive: {
    type: 'taylor-lab',
    title: {
      bg: 'Полиноми на Тейлър Tₙ(x), обгръщащи sin(x) и eˣ',
      en: 'Taylor polynomials Tₙ(x) hugging sin(x) and eˣ',
    },
    intro: {
      bg: String.raw`Избери функция ($\sin x$ или $e^x$) и увеличавай степента $n$ на полинома на Маклорен $T_n(x)$, за да видиш как оранжевата крива все по-плътно съвпада с истинската функция.`,
      en: String.raw`Choose a target function ($\sin x$ or $e^x$) and raise the Maclaurin polynomial degree $n$ to watch the copper polynomial hug the true curve over a wider interval.`,
    },
  },
};
