// Lesson: Indefinite Integrals, Substitution, and Integration by Parts (BG + EN, clear human language)
export default {
  meta: {
    id: 'indefinite-integrals-and-techniques',
    order: 2,
    year: 1768,
    yearLabel: { bg: '1768 г.', en: '1768' },
    figure: { bg: 'Леонард Ойлер', en: 'Leonhard Euler' },
    timelineNote: {
      bg: 'В „Наставления по интегрално смятане“ Ойлер систематизира примитивните функции, субституцията и интегрирането по части.',
      en: 'In Institutiones calculi integralis, Euler systematizes antiderivatives, substitution, and integration by parts.',
    },
    historyImage: {
      wikiTitle: 'Leonhard_Euler',
      caption: {
        bg: 'Леонард Ойлер (1707 - 1783), автор на тритомния трактат „Наставления по интегрално смятане“ (1768)',
        en: 'Leonhard Euler (1707 - 1783), author of the three-volume treatise Institutiones calculi integralis (1768)',
      },
    },
    prerequisites: [
      'mathematics/analysis/differential/differentiation-rules-and-chain-rule',
      'mathematics/analysis/integral/definite-integrals',
    ],
    next: [],
  },
  bg: {
    title: 'Неопределен интеграл, смяна на променливата и интегриране по части',
    history: String.raw`При диференцирането следваме преки правила, докато интегрирането е обратната задача: дадена е производната $f(x)$ и търсим **първообразната** $F(x)$, от която тя е получена. През **$1768$ г.** Леонард Ойлер систематизира основните методи за това в своя учебник по интегрално смятане. В центъра стоят два ключови метода: **смяната на променливата** (**субституция**, обратна на [[mathematics/analysis/differential/differentiation-rules-and-chain-rule|верижното правило]]) и **интегрирането по части** (обратно на правилото за произведение).`,
    notation: [
      {
        symbol: String.raw`\int f(x)\,dx`,
        meaning: String.raw`**Неопределен интеграл** (без долна и горна граница на знака $\int$): означава цялото семейство от функции $F(x) + C$, чиято производна е $f(x)$.`,
      },
      {
        symbol: String.raw`F(x)`,
        meaning: String.raw`**Първообразна** (**примитивна функция**) на $f(x)$, всяка функция, за която $F'(x) = f(x)$, както в [[mathematics/analysis/integral/definite-integrals|определения интеграл]].`,
      },
      {
        symbol: String.raw`C`,
        meaning: String.raw`**Интеграционна константа** ($+C$). Понеже производната на всяко постоянно число е **$0$**, функциите $x^2$, $x^2 + 5$ и $x^2 - 100$ имат една и съща производна $2x$.`,
      },
      {
        symbol: String.raw`u`,
        meaning: String.raw`**Нова помощна променлива** $u = g(x)$, с която заместваме сложна вътрешна част на израза при смяна на променливата.`,
      },
      {
        symbol: String.raw`du`,
        meaning: String.raw`**Диференциалът на новата променлива**: $du = g'(x)\,dx$, който заменя $g'(x)\,dx$ под знака на интеграла.`,
      },
      {
        symbol: String.raw`|x|`,
        meaning: String.raw`[[mathematics/arithmetic/integers/absolute-value|Абсолютната стойност]] (**модулът**) на $x$, осигурява положителен аргумент, за да бъде определен [[mathematics/arithmetic/real/logarithms|логаритъмът]] $\ln|x|$ за всяко $x \neq 0$.`,
      },
      {
        symbol: String.raw`u\,dv`,
        meaning: String.raw`Разделяне на произведение под интеграла на множител $u$ (който диференцираме) и диференциал $dv = v'(x)\,dx$ (който интегрираме).`,
      },
    ],
    axiomsAndDefinitions: String.raw`За да намерим функция по дадена нейна производна, съчетаваме таблица от **основни интеграли** с двата главни метода за преобразуване:`,
    axiomsList: [
      String.raw`**Линейност**: постоянните множители излизат пред знака $\int$, а сборът се интегрира събираемо по събираемо: $\int (a f(x) + b g(x))\,dx = a\int f(x)\,dx + b\int g(x)\,dx$.`,
      String.raw`**Основна таблица на интегралите**: за $n \neq -1$ имаме $\int x^n\,dx = \frac{x^{n+1}}{n+1} + C$, а за $n = -1$ ($\frac{1}{x}$) резултатът е $\ln|x| + C$. Също $\int e^x\,dx = e^x + C$, $\int \cos x\,dx = \sin x + C$ и $\int \sin x\,dx = -\cos x + C$ от свойствата на [[mathematics/geometry/trigonometry/sine-and-cosine|тригонометричните функции]].`,
      String.raw`**Смяна на променливата** (**субституция**): при съставна функция $f(g(x))$, умножена по вътрешната производна $g'(x)$, полагаме $u = g(x)$ (откъдето $du = g'(x)\,dx$) и интегралът се свежда до $\int f(u)\,du$.`,
      String.raw`**Интегриране по части**: при произведение на два различни множителя формулата $\int u\,dv = uv - \int v\,du$ прехвърля диференцирането от единия множител върху другия.`,
    ],
    theorem: String.raw`**Формула за интегриране по части**: за всеки две диференцируеми функции $u(x)$ и $v(x)$ е в сила тъждеството $\int u(x)v'(x)\,dx = u(x)v(x) - \int u'(x)v(x)\,dx$.`,
    proof: [
      {
        step: String.raw`Започваме от правилото за производна на произведение, доказано в урока за [[mathematics/analysis/differential/differentiation-rules-and-chain-rule|правилата за диференциране]].`,
        formula: String.raw`(u(x)v(x))' = u'(x)v(x) + u(x)v'(x)`,
        reason: String.raw`Производната на произведение е сбор от две произведения.`,
      },
      {
        step: String.raw`Изолираме събираемото $u(x)v'(x)$, като извадим $u'(x)v(x)$ от двете страни.`,
        formula: String.raw`u(x)v'(x) = (u(x)v(x))' - u'(x)v(x)`,
        reason: String.raw`Прехвърляне на израз от другата страна на равенството.`,
      },
      {
        step: String.raw`Интегрираме двете страни спрямо $x$ и използваме линейността на интеграла.`,
        formula: String.raw`\int u(x)v'(x)\,dx = \int (u(x)v(x))'\,dx - \int u'(x)v(x)\,dx`,
        reason: String.raw`Интегралът от разлика е равен на разликата от интегралите.`,
      },
      {
        step: String.raw`Тъй като интегрирането и диференцирането са взаимно обратни действия, $\int (u(x)v(x))'\,dx$ възстановява $u(x)v(x)$ (до точност на константа $C$, която вече се съдържа в интеграла отдясно).`,
        formula: String.raw`\int u(x)v'(x)\,dx = u(x)v(x) - \int u'(x)v(x)\,dx`,
        reason: String.raw`С кратките диференциални означения $du = u'(x)\,dx$ и $dv = v'(x)\,dx$ равенството се записва като $\int u\,dv = uv - \int v\,du$.`,
      },
    ],
    keyProperties: [
      {
        title: 'Проверка чрез диференциране',
        formula: String.raw`\frac{d}{dx}\left(\int f(x)\,dx\right) = f(x)`,
        text: String.raw`Всеки неопределен интеграл се проверява пряко: **диференцираме** получения отговор и трябва да получим точната начална функция $f(x)$.`,
      },
      {
        title: 'Линеен аргумент ax + b',
        formula: String.raw`\int f(ax + b)\,dx = \frac{1}{a} F(ax + b) + C \qquad (a \neq 0)`,
        text: String.raw`Например $\int \cos(5x)\,dx = \frac{1}{5}\sin(5x) + C$, делим на **$5$**, за да се съкрати множителят, който излиза при верижното правило.`,
      },
      {
        title: 'Логаритмичен интеграл',
        formula: String.raw`\int \frac{g'(x)}{g(x)}\,dx = \ln|g(x)| + C`,
        text: String.raw`Когато числителят е производната на знаменателя, полагането $u = g(x)$ веднага води до **естествения логаритъм** $\ln|g(x)| + C$.`,
      },
      {
        title: 'Избор на u при интегриране по части',
        formula: String.raw`u = x, \quad dv = e^x\,dx \implies \int x e^x\,dx = x e^x - e^x + C`,
        text: String.raw`Избираме за $u$ множителя, който се опростява при диференциране ($x$ става **$1$**, а $\ln x$ става $\frac{1}{x}$), и за $dv$, частта с лесна първообразна.`,
      },
    ],
    examples: [
      String.raw`**Смяна на променливата**: да пресметнем $\int 2x\cos(x^2)\,dx$. В косинуса стои $x^2$, а пред него е производната му $2x$. Полагаме $u = x^2$, откъдето $du = 2x\,dx$. Интегралът се свежда до $\int \cos u\,du = \sin u + C =$ **$\sin(x^2) + C$**.`,
      String.raw`**Интегриране по части**: да пресметнем $\int x e^x\,dx$. Избираме $u = x$ ($du = dx$) и $dv = e^x\,dx$ ($v = e^x$). Формулата $uv - \int v\,du$ дава $x e^x - \int e^x\,dx = x e^x - e^x + C =$ **$(x - 1)e^x + C$**.`,
    ],
    exercises: [
      {
        question: String.raw`Намери $\int (3x^2 - 4x + 5)\,dx$, а после определи константата $C$, при която $F(1) = 6$.`,
        solution: String.raw`Интегрираме събираемо по събираемо: $\int 3x^2\,dx = x^3$, $\int (-4x)\,dx = -2x^2$, $\int 5\,dx = 5x$, тоест $F(x) = x^3 - 2x^2 + 5x + C$. Заместваме $x = 1$: $1 - 2 + 5 + C = 4 + C = 6 \implies C =$ **$2$**. Отговор: **$F(x) = x^3 - 2x^2 + 5x + 2$**.`,
      },
      {
        question: String.raw`Пресметни $\int \frac{2x}{x^2 + 1}\,dx$ чрез смяна на променливата.`,
        solution: String.raw`Полагаме знаменателя $u = x^2 + 1$. Тогава $du = 2x\,dx$, което съвпада точно с числителя. Интегралът става $\int \frac{1}{u}\,du = \ln|u| + C =$ **$\ln(x^2 + 1) + C$** (модулът може да се изпусне, понеже $x^2 + 1 > 0$).`,
      },
    ],
  },
  en: {
    title: 'Indefinite Integrals, Substitution, and Integration by Parts',
    history: String.raw`Differentiation follows direct forward rules, whereas integration solves the reverse problem: given the derivative $f(x)$, we seek the **antiderivative** $F(x)$ that produced it. In **$1768$**, Leonhard Euler organized the main integration methods in his classic treatise. At the core stand two central techniques: **substitution** (reversing the [[mathematics/analysis/differential/differentiation-rules-and-chain-rule|chain rule]]) and **integration by parts** (reversing the product rule).`,
    notation: [
      {
        symbol: String.raw`\int f(x)\,dx`,
        meaning: String.raw`**Indefinite integral** (no limits on $\int$): denotes the whole family of functions $F(x) + C$ whose derivative is $f(x)$.`,
      },
      {
        symbol: String.raw`F(x)`,
        meaning: String.raw`An **antiderivative** of $f(x)$, any function satisfying $F'(x) = f(x)$, as introduced in [[mathematics/analysis/integral/definite-integrals|definite integrals]].`,
      },
      {
        symbol: String.raw`C`,
        meaning: String.raw`**Constant of integration** ($+C$). Because the derivative of any constant is **$0$**, $x^2$, $x^2 + 5$, and $x^2 - 100$ all share the derivative $2x$.`,
      },
      {
        symbol: String.raw`u`,
        meaning: String.raw`**Auxiliary variable** $u = g(x)$ used to replace a nested inner expression during substitution.`,
      },
      {
        symbol: String.raw`du`,
        meaning: String.raw`**Differential of the new variable**: $du = g'(x)\,dx$, which replaces $g'(x)\,dx$ inside the integral.`,
      },
      {
        symbol: String.raw`|x|`,
        meaning: String.raw`[[mathematics/arithmetic/integers/absolute-value|Absolute value]] of $x$, ensures a positive argument so the [[mathematics/arithmetic/real/logarithms|logarithm]] $\ln|x|$ is defined for every $x \neq 0$.`,
      },
      {
        symbol: String.raw`u\,dv`,
        meaning: String.raw`Splitting a product inside an integral into $u$ (the factor to differentiate) and $dv = v'(x)\,dx$ (the factor to integrate).`,
      },
    ],
    axiomsAndDefinitions: String.raw`To recover a function from its derivative, we combine a table of **basic antiderivatives** with two general transformation rules:`,
    axiomsList: [
      String.raw`**Linearity**: constants factor outside $\int$, and sums split term by term: $\int (a f(x) + b g(x))\,dx = a\int f(x)\,dx + b\int g(x)\,dx$.`,
      String.raw`**Core integral table**: for $n \neq -1$, $\int x^n\,dx = \frac{x^{n+1}}{n+1} + C$, while for $n = -1$ ($\frac{1}{x}$) the result is $\ln|x| + C$. Also $\int e^x\,dx = e^x + C$, $\int \cos x\,dx = \sin x + C$, and $\int \sin x\,dx = -\cos x + C$ from [[mathematics/geometry/trigonometry/sine-and-cosine|sine and cosine]].`,
      String.raw`**Substitution** (**change of variables**): given a composite function $f(g(x))$ multiplied by the inner derivative $g'(x)$, setting $u = g(x)$ (so $du = g'(x)\,dx$) reduces the integral to $\int f(u)\,du$.`,
      String.raw`**Integration by parts**: for a product of two factors, $\int u\,dv = uv - \int v\,du$ shifts the derivative from one factor onto the other.`,
    ],
    theorem: String.raw`**Integration by Parts Formula**: for any two differentiable functions $u(x)$ and $v(x)$, $\int u(x)v'(x)\,dx = u(x)v(x) - \int u'(x)v(x)\,dx$.`,
    proof: [
      {
        step: String.raw`Start from the product rule proved in the lesson on [[mathematics/analysis/differential/differentiation-rules-and-chain-rule|differentiation rules]].`,
        formula: String.raw`(u(x)v(x))' = u'(x)v(x) + u(x)v'(x)`,
        reason: String.raw`The derivative of a product is the sum of two product terms.`,
      },
      {
        step: String.raw`Isolate $u(x)v'(x)$ by subtracting $u'(x)v(x)$ from both sides.`,
        formula: String.raw`u(x)v'(x) = (u(x)v(x))' - u'(x)v(x)`,
        reason: String.raw`Algebraic rearrangement moving one term across the equals sign.`,
      },
      {
        step: String.raw`Integrate both sides with respect to $x$ and apply linearity.`,
        formula: String.raw`\int u(x)v'(x)\,dx = \int (u(x)v(x))'\,dx - \int u'(x)v(x)\,dx`,
        reason: String.raw`The integral of a difference equals the difference of the integrals.`,
      },
      {
        step: String.raw`Because integration undoes differentiation, $\int (u(x)v(x))'\,dx$ recovers $u(x)v(x)$ up to a constant $C$, which is already included in the remaining indefinite integral.`,
        formula: String.raw`\int u(x)v'(x)\,dx = u(x)v(x) - \int u'(x)v(x)\,dx`,
        reason: String.raw`With $du = u'(x)\,dx$ and $dv = v'(x)\,dx$, this takes the compact form $\int u\,dv = uv - \int v\,du$.`,
      },
    ],
    keyProperties: [
      {
        title: 'Verification by differentiation',
        formula: String.raw`\frac{d}{dx}\left(\int f(x)\,dx\right) = f(x)`,
        text: String.raw`Every indefinite integral can be checked directly: **differentiate** your answer and verify that it equals the original function $f(x)$.`,
      },
      {
        title: 'Linear inner argument ax + b',
        formula: String.raw`\int f(ax + b)\,dx = \frac{1}{a} F(ax + b) + C \qquad (a \neq 0)`,
        text: String.raw`For instance, $\int \cos(5x)\,dx = \frac{1}{5}\sin(5x) + C$, dividing by **$5$** cancels the factor produced by the chain rule.`,
      },
      {
        title: 'Logarithmic integral form',
        formula: String.raw`\int \frac{g'(x)}{g(x)}\,dx = \ln|g(x)| + C`,
        text: String.raw`Whenever the numerator equals the derivative of the denominator, substituting $u = g(x)$ gives the **natural logarithm** $\ln|g(x)| + C$.`,
      },
      {
        title: 'Choosing u in integration by parts',
        formula: String.raw`u = x, \quad dv = e^x\,dx \implies \int x e^x\,dx = x e^x - e^x + C`,
        text: String.raw`Choose $u$ as the factor that simplifies upon differentiation ($x$ becomes **$1$**, $\ln x$ becomes $\frac{1}{x}$), and $dv$ as the factor that integrates easily.`,
      },
    ],
    examples: [
      String.raw`**Substitution**: evaluate $\int 2x\cos(x^2)\,dx$. Inside cosine sits $x^2$, while its derivative $2x$ multiplies it. Setting $u = x^2$ gives $du = 2x\,dx$, reducing the integral to $\int \cos u\,du = \sin u + C =$ **$\sin(x^2) + C$**.`,
      String.raw`**Integration by parts**: evaluate $\int x e^x\,dx$. Choose $u = x$ ($du = dx$) and $dv = e^x\,dx$ ($v = e^x$). Then $uv - \int v\,du = x e^x - \int e^x\,dx =$ **$(x - 1)e^x + C$**.`,
    ],
    exercises: [
      {
        question: String.raw`Compute $\int (3x^2 - 4x + 5)\,dx$, then find the constant $C$ such that $F(1) = 6$.`,
        solution: String.raw`Integrating term by term gives $F(x) = x^3 - 2x^2 + 5x + C$. Evaluating at $x = 1$ gives $1 - 2 + 5 + C = 4 + C = 6 \implies C =$ **$2$**. Answer: **$F(x) = x^3 - 2x^2 + 5x + 2$**.`,
      },
      {
        question: String.raw`Evaluate $\int \frac{2x}{x^2 + 1}\,dx$ by substitution.`,
        solution: String.raw`Set $u = x^2 + 1$. Then $du = 2x\,dx$, matching the numerator exactly. The integral becomes $\int \frac{1}{u}\,du = \ln|u| + C =$ **$\ln(x^2 + 1) + C$** (the absolute value is unnecessary because $x^2 + 1 > 0$).`,
      },
    ],
  },
  interactive: {
    type: 'antiderivative-lab',
    title: {
      bg: 'Семейство примитивни функции F(x) + C за f(x) = ax² + bx',
      en: 'Family of antiderivatives F(x) + C for f(x) = ax² + bx',
    },
    intro: {
      bg: String.raw`Промени коефициентите $a$, $b$ и константата $C$, за да видиш как всички криви $F(x) + C$ са вертикално отместени копия с абсолютно еднакъв наклон $f(1) = a + b$ в $x = 1$.`,
      en: String.raw`Adjust $a$, $b$, and the constant $C$ to see how every curve $F(x) + C$ is a vertical copy sharing the exact same tangent slope $f(1) = a + b$ at $x = 1$.`,
    },
  },
};
