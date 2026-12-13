// Lesson: Definite Integrals and Area Under a Curve (BG + EN, clear human language)
export default {
  meta: {
    id: 'definite-integrals',
    order: 1,
    year: 1684,
    yearLabel: { bg: '1684 г.', en: '1684' },
    figure: { bg: 'Готфрид Вилхелм Лайбниц', en: 'Gottfried Wilhelm Leibniz' },
    timelineNote: {
      bg: 'Лайбниц въвежда знака ∫ за интеграл и свързва лицето под крива с обратното действие на производната.',
      en: 'Leibniz introduces the integral sign ∫ and links area under a curve to the reverse of differentiation.',
    },
    historyImage: {
      wikiTitle: 'Gottfried_Wilhelm_Leibniz',
      caption: {
        bg: 'Готфрид Вилхелм Лайбниц (1646 - 1716), въвел знака ∫ и публикувал основите на анализа',
        en: 'Gottfried Wilhelm Leibniz (1646 - 1716), who created the ∫ symbol and published the foundations of calculus',
      },
    },
    prerequisites: [
      'mathematics/geometry/euclidean/area-and-circle',
      'mathematics/analysis/differential/derivatives',
    ],
    next: [],
  },
  bg: {
    title: 'Определен интеграл и лице под крива',
    history: String.raw`В урока за [[mathematics/geometry/euclidean/area-and-circle|лице и окръжност]] намираме лесно **лицето** на правоъгълник или триъгълник, защото страните им са прави. Но как да измерим точното лице под огъната крива като параболата $y = x^2$? Нарязваме областта на тънки вертикални ленти, почти като правоъгълници, събираме лицата им и правим лентите все по-тесни чрез [[mathematics/analysis/functions/limits-and-continuity|граничен преход]], докато стъпалата изчезнат напълно. През **$1684$ г.** Готфрид Лайбниц въвежда издълженото латинско S, знака $\int$ (от думата **Summa**, „сбор“), за да означава точно това сумиране. Нютон и Лайбниц доказват и още по-важна връзка: лицето под кривата се намира без рязане на правоъгълници, като приложим [[mathematics/analysis/differential/derivatives|производната]] в обратна посока.`,
    notation: [
      {
        symbol: String.raw`\int_a^b f(x)\,dx`,
        meaning: String.raw`Чете се „**определен интеграл** от $a$ до $b$ на $f(x)$ по $dx$“: точната **площ** между кривата $f(x)$ и хоризонталната ос от $x = a$ до $x = b$.`,
      },
      {
        symbol: String.raw`dx`,
        meaning: String.raw`**Диференциал** по $x$: показва по коя променлива сумираме ($x$) и означава безкрайно тънката **ширина** на всяка вертикална лентичка.`,
      },
      {
        symbol: String.raw`\Delta x`,
        meaning: String.raw`Чете се „делта хикс“: **ширината на един правоъгълник**, когато разделим интервала от $a$ до $b$ на $N$ равни части ($\Delta x = \frac{b - a}{N}$).`,
      },
      {
        symbol: String.raw`\sum_{i=1}^{N}`,
        meaning: String.raw`**Знак за сума**: събираме лицата на всички $N$ правоъгълника от индекса $i = 1$ до $i = N$.`,
      },
      {
        symbol: String.raw`F(x)`,
        meaning: String.raw`**Първообразна** (**примитивна функция**) на $f(x)$: функция, чиято [[mathematics/analysis/differential/derivatives|производна]] връща обратно $f(x)$, тоест $F'(x) = f(x)$.`,
      },
      {
        symbol: String.raw`\Big[F(x)\Big]_a^b`,
        meaning: String.raw`Съкратен запис за **разликата на Нютон и Лайбниц** $F(b) - F(a)$: първо заместваме с горната граница $b$, а после изваждаме стойността при долната граница $a$.`,
      },
    ],
    axiomsAndDefinitions: String.raw`**Определеният интеграл** е математически инструмент за натрупване, той обединява безкрайно много тънки ивици в едно **точно число** (лице, изминат път или обем). Четирите му основни правила следват пряко от геометрията:`,
    axiomsList: [
      String.raw`**Знак на интеграла спрямо оста**: когато кривата стои над хоризонталната ос ($f(x) \ge 0$), интегралът $\int_a^b f(x)\,dx$ е точно обикновеното **лице** под нея. Когато кривата слиза под оста, тази част влиза с **знак минус**.`,
      String.raw`**Линейност** (**сбор и умножение с число**): интегралът от сбор е сбор от интегралите, $\int_a^b (f(x) + g(x))\,dx = \int_a^b f(x)\,dx + \int_a^b g(x)\,dx$, а постоянен множител $c$ излиза пред знака $\int$.`,
      String.raw`**Адитивност по интервала**: лицето от $a$ до $b$ е сбор от лицето от $a$ до междинна точка $c$ и лицето от $c$ до $b$: $\int_a^b f(x)\,dx = \int_a^c f(x)\,dx + \int_c^b f(x)\,dx$.`,
      String.raw`**Независимост от константата $+C$**: ако $F'(x) = f(x)$, то и $(F(x) + C)' = f(x)$, а при изваждането $F(b) - F(a)$ всяка постоянна добавка $C$ се съкращава.`,
    ],
    theorem: String.raw`**Основна теорема на анализа** (**формула на Нютон и Лайбниц**): ако функцията $f$ е **непрекъсната** в затворения интервал $[a, b]$ и $F$ е нейна **първообразна** ($F'(x) = f(x)$), то $\int_a^b f(x)\,dx = F(b) - F(a)$. В частност лицето под $y = x^2$ от $0$ до $b$ е равно на $\frac{b^3}{3}$.`,
    proof: [
      {
        step: String.raw`Нека $A(x) = \int_a^x f(t)\,dt$ е **функцията на натрупаното лице** от началото $a$ до текущата позиция $x$. Колко ново лице се добавя, ако преместим дясната граница с малко положително число $h$?`,
        formula: String.raw`A(x + h) - A(x) = \int_x^{x+h} f(t)\,dt`,
        reason: String.raw`Разликата представлява тясната ивица между $x$ и $x + h$ с ширина $h$.`,
      },
      {
        step: String.raw`В този тесен интервал непрекъснатата крива достига своята **най-малка стойност** $m$ и **най-голяма стойност** $M$ (по [[mathematics/analysis/differential/extrema-concavity-and-optimization|теоремата за екстремумите]]). Затова лицето на ивицата лежи между лицата на по-ниския правоъгълник $m \cdot h$ и по-високия правоъгълник $M \cdot h$.`,
        formula: String.raw`m \cdot h \le A(x + h) - A(x) \le M \cdot h`,
        reason: String.raw`По-ниският правоъгълник се побира изцяло под кривата, а по-високият я покрива изцяло.`,
      },
      {
        step: String.raw`Делим трите части на положителната ширина $h$, за да получим **средната скорост на нарастване** на лицето $A(x)$.`,
        formula: String.raw`m \le \frac{A(x + h) - A(x)}{h} \le M`,
        reason: String.raw`Средното отношение остава затворено между минималната и максималната височина на $f$ в ивицата.`,
      },
      {
        step: String.raw`Сега извършваме граничен преход $h \to 0$. Тъй като функцията $f$ е [[mathematics/analysis/functions/limits-and-continuity|непрекъсната]], при свиване на интервала и $m$, и $M$ клонят към една и съща височина $f(x)$.`,
        formula: String.raw`A'(x) = \lim_{h \to 0} \frac{A(x + h) - A(x)}{h} = f(x)`,
        reason: String.raw`Скоростта, с която нараства лицето $A(x)$, е равна на височината на кривата $f(x)$, следователно $A(x)$ е **първообразна** на $f(x)$.`,
      },
      {
        step: String.raw`По следствието от [[mathematics/analysis/differential/mean-value-theorem-and-lhopital|теоремата на Лагранж]] две функции с една и съща производна се различават само с константа: $A(x) = F(x) + C$. При $x = a$ лицето е нула, тоест $A(a) = 0 \implies C = -F(a)$, откъдето при $x = b$ получаваме крайната формула.`,
        formula: String.raw`\int_a^b f(x)\,dx = A(b) = F(b) - F(a), \qquad \int_0^b x^2\,dx = \left[\frac{x^3}{3}\right]_0^b = \frac{b^3}{3}`,
        reason: String.raw`За $f(x) = x^2$ проверяваме директно чрез диференциране: $\left(\frac{x^3}{3}\right)' = x^2$, следователно лицето от $0$ до $b$ е точно $\frac{b^3}{3}$.`,
      },
    ],
    keyProperties: [
      {
        title: 'Обратно степенно правило',
        formula: String.raw`\int_a^b x^n\,dx = \left[\frac{x^{n+1}}{n+1}\right]_a^b \quad (n \neq -1)`,
        text: String.raw`При производната сваляхме степента и я намалявахме с **$1$**. При интегрирането правим **обратното**: увеличаваме степента с **$1$** и делим на новия степенен показател.`,
      },
      {
        title: 'Крива под оста и ориентирано лице',
        formula: String.raw`f(x) < 0 \implies \int_a^b f(x)\,dx < 0`,
        text: String.raw`За да намерим **обикновеното геометрично лице** (което винаги е неотрицателно) в участък, където графиката пада под оста $Ox$, взимаме интеграла с **обратен знак**.`,
      },
      {
        title: 'Интеграл от скоростта е изминатият път',
        formula: String.raw`s(b) - s(a) = \int_a^b v(t)\,dt`,
        text: String.raw`Когато движението е с променлива **скорост** $v(t)$, площта под графиката на скоростта между момент $a$ и момент $b$ дава точно **изминатия път**.`,
      },
      {
        title: 'Средна височина на крива',
        formula: String.raw`f_{\text{ср}} = \frac{1}{b - a} \int_a^b f(x)\,dx`,
        text: String.raw`Ако преобразуваме областта под кривата в правоъгълник със същата ширина $(b - a)$ и същото лице, това е неговата **средна височина**.`,
      },
    ],
    examples: [
      String.raw`Намираме лицето под параболата $y = x^2$ от **$0$** до **$3$**. Първообразната на $x^2$ е $\frac{x^3}{3}$. Заместваме горната и долната граница: $\int_0^3 x^2\,dx = \frac{3^3}{3} - \frac{0^3}{3} = \frac{27}{3} - 0 =$ **$9$**.`,
      String.raw`Пресмятаме $\int_1^4 2x\,dx$. Първообразна на $2x$ е функцията $x^2$, защото $(x^2)' = 2x$. Затова $\int_1^4 2x\,dx = 4^2 - 1^2 = 16 - 1 =$ **$15$**.`,
    ],
    exercises: [
      {
        question: String.raw`Пресметни определения интеграл $\int_0^2 3x^2\,dx$.`,
        solution: String.raw`Търсим функция с производна $3x^2$, това е $x^3$, тъй като $(x^3)' = 3x^2$. Заместваме границите **$2$** и **$0$**: $\left[x^3\right]_0^2 = 2^3 - 0^3 =$ **$8$**.`,
      },
      {
        question: String.raw`Намери лицето под правата $f(x) = x + 1$ от $x = 0$ до $x = 4$ чрез интеграл и провери отговора като обикновен трапец.`,
        solution: String.raw`Първообразна на $x + 1$ е $\frac{x^2}{2} + x$. Заместваме **$4$** и **$0$**: $\left(\frac{4^2}{2} + 4\right) - 0 = 8 + 4 =$ **$12$**. Проверка чрез лице на трапец: лявата основа е $f(0) = 1$, дясната е $f(4) = 5$, а височината е ширината $4$, затова лицето е $\frac{1 + 5}{2} \cdot 4 =$ **$12$**. Двата начина дават една и съща стойност.`,
      },
    ],
  },
  en: {
    title: 'Definite Integrals and Area Under a Curve',
    history: String.raw`In the lesson on [[mathematics/geometry/euclidean/area-and-circle|area and circles]], finding the **area** of a rectangle or triangle is straightforward because their edges are straight. But how do we find the exact area beneath a curved boundary like $y = x^2$? We slice the region into thin vertical strips, nearly rectangles, sum their areas, and shrink their widths via a [[mathematics/analysis/functions/limits-and-continuity|limit]] until the stair-steps vanish. In **$1684$**, Gottfried Wilhelm Leibniz introduced an elongated S, the symbol $\int$ (from **Summa**, "sum"), for this continuous summation. Newton and Leibniz also proved an even deeper link: the exact area can be found directly by applying the [[mathematics/analysis/differential/derivatives|derivative]] in reverse.`,
    notation: [
      {
        symbol: String.raw`\int_a^b f(x)\,dx`,
        meaning: String.raw`Read as "the **definite integral** from $a$ to $b$ of $f(x)$ dx": the exact **signed area** between the curve $f(x)$ and the horizontal axis from $x = a$ to $x = b$.`,
      },
      {
        symbol: String.raw`dx`,
        meaning: String.raw`The **differential** in $x$: tells us which variable we are summing along ($x$) and represents the infinitesimally thin **width** of each vertical strip.`,
      },
      {
        symbol: String.raw`\Delta x`,
        meaning: String.raw`Read as "delta x": the **width of one rectangle** when we divide the interval $[a, b]$ into $N$ equal slices ($\Delta x = \frac{b - a}{N}$).`,
      },
      {
        symbol: String.raw`\sum_{i=1}^{N}`,
        meaning: String.raw`**Summation sign**: adds up the areas of all $N$ rectangles from index $i = 1$ through $i = N$.`,
      },
      {
        symbol: String.raw`F(x)`,
        meaning: String.raw`An **antiderivative** of $f(x)$: a function whose [[mathematics/analysis/differential/derivatives|derivative]] gives back $f(x)$, meaning $F'(x) = f(x)$.`,
      },
      {
        symbol: String.raw`\Big[F(x)\Big]_a^b`,
        meaning: String.raw`Shorthand for the **evaluation difference** $F(b) - F(a)$: substitute the upper bound $b$ first, then subtract the value at the lower bound $a$.`,
      },
    ],
    axiomsAndDefinitions: String.raw`A **definite integral** is a continuous accumulation tool, it sums infinitely many thin slices into one **exact number** (area, distance traveled, or volume). Its four core rules follow directly from geometry:`,
    axiomsList: [
      String.raw`**Sign relative to the axis**: when $f(x) \ge 0$, $\int_a^b f(x)\,dx$ equals the ordinary **area** under the curve. Wherever the graph drops below the axis, that portion contributes with a **minus sign**.`,
      String.raw`**Linearity** (**sums and scaling**): the integral of a sum is the sum of the integrals, $\int_a^b (f(x) + g(x))\,dx = \int_a^b f(x)\,dx + \int_a^b g(x)\,dx$, and a constant factor $c$ factors outside $\int$.`,
      String.raw`**Interval additivity**: the area from $a$ to $b$ equals the area from $a$ to an intermediate point $c$ plus the area from $c$ to $b$: $\int_a^b f(x)\,dx = \int_a^c f(x)\,dx + \int_c^b f(x)\,dx$.`,
      String.raw`**Independence of $+C$**: if $F'(x) = f(x)$, then $(F(x) + C)' = f(x)$ as well, and when subtracting $F(b) - F(a)$ any constant $C$ cancels out.`,
    ],
    theorem: String.raw`**Fundamental Theorem of Calculus** (**Newton-Leibniz formula**): if $f$ is **continuous** on $[a, b]$ and $F$ is an **antiderivative** of $f$ ($F'(x) = f(x)$), then $\int_a^b f(x)\,dx = F(b) - F(a)$. In particular, the area under $y = x^2$ from $0$ to $b$ equals $\frac{b^3}{3}$.`,
    proof: [
      {
        step: String.raw`Let $A(x) = \int_a^x f(t)\,dt$ denote the **accumulated area function** from $a$ up to position $x$. How much extra area is added if we shift the right endpoint by a small positive amount $h$?`,
        formula: String.raw`A(x + h) - A(x) = \int_x^{x+h} f(t)\,dt`,
        reason: String.raw`This difference is the narrow vertical strip between $x$ and $x + h$ of width $h$.`,
      },
      {
        step: String.raw`On this narrow interval, the continuous function attains a **minimum value** $m$ and a **maximum value** $M$ (by the [[mathematics/analysis/differential/extrema-concavity-and-optimization|extreme value theorem]]). Hence the strip's area lies between the shorter rectangle $m \cdot h$ and the taller rectangle $M \cdot h$.`,
        formula: String.raw`m \cdot h \le A(x + h) - A(x) \le M \cdot h`,
        reason: String.raw`The short rectangle fits inside the strip, while the tall rectangle covers it completely.`,
      },
      {
        step: String.raw`Divide all three expressions by the positive width $h$ to isolate the **average rate of growth** of the area $A(x)$.`,
        formula: String.raw`m \le \frac{A(x + h) - A(x)}{h} \le M`,
        reason: String.raw`The difference quotient remains bounded between the lowest and highest values of $f$ on the strip.`,
      },
      {
        step: String.raw`Now take the limit as $h \to 0$. Because $f$ is [[mathematics/analysis/functions/limits-and-continuity|continuous]], both $m$ and $M$ converge to the exact height $f(x)$.`,
        formula: String.raw`A'(x) = \lim_{h \to 0} \frac{A(x + h) - A(x)}{h} = f(x)`,
        reason: String.raw`The rate at which area grows equals the height $f(x)$, so $A(x)$ is an **antiderivative** of $f(x)$.`,
      },
      {
        step: String.raw`By a corollary of the [[mathematics/analysis/differential/mean-value-theorem-and-lhopital|Mean Value Theorem]], any two antiderivatives differ only by a constant: $A(x) = F(x) + C$. At $x = a$ the area is zero, so $A(a) = 0 \implies C = -F(a)$, and evaluating at $x = b$ yields the formula.`,
        formula: String.raw`\int_a^b f(x)\,dx = A(b) = F(b) - F(a), \qquad \int_0^b x^2\,dx = \left[\frac{x^3}{3}\right]_0^b = \frac{b^3}{3}`,
        reason: String.raw`Differentiating backwards confirms $\left(\frac{x^3}{3}\right)' = x^2$, so the area under $y = x^2$ from $0$ to $b$ is $\frac{b^3}{3}$.`,
      },
    ],
    keyProperties: [
      {
        title: 'Reverse power rule',
        formula: String.raw`\int_a^b x^n\,dx = \left[\frac{x^{n+1}}{n+1}\right]_a^b \quad (n \neq -1)`,
        text: String.raw`Differentiation brings down the exponent and decreases it by **$1$**. Integration reverses this: increase the exponent by **$1$** and divide by the new exponent.`,
      },
      {
        title: 'Regions below the axis count negatively',
        formula: String.raw`f(x) < 0 \implies \int_a^b f(x)\,dx < 0`,
        text: String.raw`To find the **unsigned geometric area** where a curve lies below the $x$-axis, reverse the sign of the integral over that interval.`,
      },
      {
        title: 'Integrating velocity gives displacement',
        formula: String.raw`s(b) - s(a) = \int_a^b v(t)\,dt`,
        text: String.raw`When motion has variable **velocity** $v(t)$, the area under its graph from time $a$ to time $b$ equals the exact **distance traveled**.`,
      },
      {
        title: 'Average height of a curve',
        formula: String.raw`f_{\text{avg}} = \frac{1}{b - a} \int_a^b f(x)\,dx`,
        text: String.raw`Reshaping the area under the curve into a rectangle of the same width $(b - a)$ yields this **average value**.`,
      },
    ],
    examples: [
      String.raw`Area under $y = x^2$ from **$0$** to **$3$**: an antiderivative of $x^2$ is $\frac{x^3}{3}$. Evaluating upper bound minus lower bound gives $\frac{3^3}{3} - \frac{0^3}{3} = \frac{27}{3} - 0 =$ **$9$**.`,
      String.raw`Compute $\int_1^4 2x\,dx$. Since $(x^2)' = 2x$, an antiderivative of $2x$ is $x^2$. Therefore $\int_1^4 2x\,dx = 4^2 - 1^2 = 16 - 1 =$ **$15$**.`,
    ],
    exercises: [
      {
        question: String.raw`Evaluate the definite integral $\int_0^2 3x^2\,dx$.`,
        solution: String.raw`We seek a function whose derivative is $3x^2$: this is $x^3$, since $(x^3)' = 3x^2$. Evaluating at **$2$** and **$0$** gives $2^3 - 0^3 =$ **$8$**.`,
      },
      {
        question: String.raw`Find the area under $f(x) = x + 1$ from $x = 0$ to $x = 4$ using an integral, then verify it as a trapezoid.`,
        solution: String.raw`An antiderivative of $x + 1$ is $\frac{x^2}{2} + x$. Evaluating at **$4$** minus **$0$** gives $\left(\frac{16}{2} + 4\right) - 0 =$ **$12$**. Trapezoid check: left base $f(0) = 1$, right base $f(4) = 5$, and width $4$, giving $\frac{1 + 5}{2} \cdot 4 =$ **$12$**. Both methods give the exact same result.`,
      },
    ],
  },
  interactive: {
    type: 'riemann-integral-lab',
    title: {
      bg: 'Риманови правоъгълници под y = x² и точен интеграл',
      en: 'Riemann rectangles under y = x² vs exact integral',
    },
    intro: {
      bg: String.raw`Избери горната граница $b$ и увеличавай броя на правоъгълниците $N$, за да видиш как сумата им се приближава все по-точно до интеграла $\frac{b^3}{3}$.`,
      en: String.raw`Choose the upper bound $b$ and increase the rectangle count $N$ to watch the Riemann sum converge toward the exact integral $\frac{b^3}{3}$.`,
    },
  },
};
