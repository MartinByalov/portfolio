// Lesson: Derivatives and Instantaneous Rate of Change (BG + EN, clear human language)
export default {
  meta: {
    id: 'derivatives',
    order: 1,
    year: 1666,
    yearLabel: { bg: '1666 г.', en: '1666' },
    figure: { bg: 'Исак Нютон и Готфрид Лайбниц', en: 'Isaac Newton & Gottfried Leibniz' },
    timelineNote: {
      bg: 'Нютон и Лайбниц създават диференциалното смятане, измервайки мигновената скорост и наклона на допирателната към крива.',
      en: 'Newton and Leibniz create differential calculus to measure instantaneous speed and the tangent slope of a curve.',
    },
    historyImage: {
      wikiTitle: 'Isaac_Newton',
      caption: {
        bg: 'Исак Нютон (1643 - 1727), съосновател на диференциалното смятане заедно с Готфрид Лайбниц',
        en: 'Isaac Newton (1643 - 1727), co-creator of differential calculus alongside Gottfried Leibniz',
      },
    },
    prerequisites: [
      'mathematics/geometry/analytic/line-equation',
      'mathematics/analysis/functions/limits-and-continuity',
    ],
    next: ['mathematics/analysis/integral/definite-integrals'],
  },
  bg: {
    title: 'Производна и мигновена скорост',
    history: String.raw`Ако кола измине **$120$** километра за **$2$** часа, веднага знаем, че **средната ѝ скорост** е **$60$** км/ч. Но колата не се е движила с **$60$** км/ч през цялото време, спирала е на светофари и е ускорявала по магистралата. Как тогава стрелката на скоростомера показва **мигновената скорост** точно в даден миг? В края на XVII век Исак Нютон в Англия (**$1666$** г.) и Готфрид Вилхелм Лайбниц в Германия (**$1675$** г.) независимо намират отговора: измерваме средната скорост за все по-кратък интервал, една секунда, стотна от секундата, милионна от секундата, и с помощта на [[mathematics/analysis/functions/limits-and-continuity|границата]] гледаме към кое число се приближава резултатът. Върху графика това означава да вземем две близки точки, да прокараме [[mathematics/geometry/analytic/line-equation|права през тях]] и да ги приближаваме една до друга, докато правата докосва кривата само в една точка. Нейният **наклон** е **производната**.`,
    notation: [
      {
        symbol: String.raw`f'(x)`,
        meaning: String.raw`Чете се „еф прим от хикс“: **производната** на функцията $f$ в точка $x$. Показва колко бързо расте или намалява функцията в точката $x$, тоест какъв е **наклонът на кривата** там.`,
      },
      {
        symbol: String.raw`\frac{df}{dx}`,
        meaning: String.raw`Записът на Лайбниц за същата **производна**. Чете се „де еф по де хикс“ и напомня, че делим малка промяна в стойността на функцията на малка промяна в $x$.`,
      },
      {
        symbol: String.raw`h`,
        meaning: String.raw`Малката **хоризонтална стъпка**, с която се отместваме от точката $x$ до съседната точка $x + h$. Ще я свиваме все повече към нула.`,
      },
      {
        symbol: String.raw`\lim_{h \to 0}`,
        meaning: String.raw`Чете се „граница при аш, клонящо към нула“: наблюдаваме към кое точно число се приближава изразът, когато стъпката $h$ стане произволно малка, без да е буквално **$0$**.`,
      },
      {
        symbol: String.raw`x_0`,
        meaning: String.raw`Чете се „хикс нулево“: една конкретна, избрана от нас **точка** върху хоризонталната ос (например $x_0 = 2$), в която измерваме наклона.`,
      },
      {
        symbol: String.raw`\neq`,
        meaning: String.raw`Знакът **„не е равно на“**. Пишем $h \neq 0$, защото не можем да делим на **$0$**, докато още имаме $h$ в знаменателя.`,
      },
    ],
    axiomsAndDefinitions: String.raw`За да намерим **мигновения наклон** в точка $x$, първо смятаме **средния наклон** между $x$ и близката точка $x + h$ чрез дробта $\frac{f(x + h) - f(x)}{h}$, това е наклонът на правата, която пресича кривата в тези две точки и се нарича **секуща**. След това пускаме $h \to 0$ и така получаваме **производната** $f'(x) = \lim_{h \to 0} \frac{f(x + h) - f(x)}{h}$. Ето четирите основни правила, които произтичат веднага от това определение:`,
    axiomsList: [
      String.raw`**Производна на константа**: постоянно число не се променя. Ако $f(x) = c$ (например $f(x) = 7$), графиката е хоризонтална права, затова наклонът ѝ е **$0$** и $(c)' = 0$.`,
      String.raw`**Постоянен множител**: число пред функцията се запазва пред производната. Ако умножим кривата по **$3$**, тя става **$3$** пъти по-стръмна, затова $(c \cdot f(x))' = c \cdot f'(x)$.`,
      String.raw`**Правило за сбор**: ако събираме две функции, общата им скорост на промяна е сбор от двете скорости, $(f(x) + g(x))' = f'(x) + g'(x)$.`,
      String.raw`**Знакът показва посоката**: където $f'(x) > 0$, кривата **расте**, където $f'(x) < 0$, тя **намалява**, а където $f'(x) = 0$, **допирателната** за миг е хоризонтална.`,
    ],
    theorem: String.raw`За квадратната функция $f(x) = x^2$ наклонът на допирателната в произволна точка $x$ е равен на $2x$, тоест $f'(x) = 2x$.`,
    proof: [
      {
        step: String.raw`Избираме точка $x$ на параболата и съседна точка $x + h$ (със стъпка $h \neq 0$). Смятаме **средния наклон** между тях, разликата във височините, разделена на хоризонталната стъпка $h$.`,
        formula: String.raw`\frac{f(x + h) - f(x)}{h} = \frac{(x + h)^2 - x^2}{h}`,
        reason: String.raw`Точно това е наклонът на **секущата права**, която свързва точките $(x, x^2)$ и $(x + h, (x + h)^2)$.`,
      },
      {
        step: String.raw`Не можем директно да заместим $h = 0$, защото бихме получили неопределената форма $\frac{0}{0}$. Затова първо разкриваме скобите чрез [[mathematics/algebra/elementary/polynomials-and-identities|формулата за квадрат на сбор]] $(x + h)^2 = x^2 + 2xh + h^2$.`,
        formula: String.raw`\frac{(x^2 + 2xh + h^2) - x^2}{h} = \frac{2xh + h^2}{h}`,
        reason: String.raw`Началното $x^2$ и $-x^2$ се унищожават взаимно, а в числителя остават само членове, в които участва $h$.`,
      },
      {
        step: String.raw`Изнасяме общия множител $h$ пред скоби в числителя и го **съкращаваме** с $h$ в знаменателя.`,
        formula: String.raw`\frac{h(2x + h)}{h} = 2x + h`,
        reason: String.raw`Това съкращаване е напълно допустимо, защото стъпката $h$ е малка, но все още различна от нула ($h \neq 0$).`,
      },
      {
        step: String.raw`Деленето на $h$ вече е премахнато. Например при $x = 3$ и стъпка $h = 0.01$ секущата има наклон $2 \cdot 3 + 0.01 = 6.01$, а при $h = 0.0001$ наклонът е $6.0001$. Сега вземаме границата при $h \to 0$.`,
        formula: String.raw`f'(x) = \lim_{h \to 0} (2x + h) = 2x`,
        reason: String.raw`Когато стъпката $h$ клони към **$0$**, остава точно **$2x$**, мигновеният наклон на параболата във всяка точка $x$.`,
      },
    ],
    keyProperties: [
      {
        title: 'Степенното правило',
        formula: String.raw`(x^n)' = n \cdot x^{n-1}`,
        text: String.raw`Основното пряко правило за степени на $x$: сваляме **степенния показател** $n$ отпред като множител и го намаляваме с **$1$**. Така $(x)' = 1$, $(x^2)' = 2x$, $(x^3)' = 3x^2$.`,
      },
      {
        title: 'Уравнение на допирателната',
        formula: String.raw`y = f(x_0) + f'(x_0)(x - x_0)`,
        text: String.raw`Това е [[mathematics/geometry/analytic/line-equation|правата]], която минава през точката $(x_0, f(x_0))$ и има наклон $f'(x_0)$. В малка околност около $x_0$ тя дава **линейното приближение** на кривата.`,
      },
      {
        title: 'Върхове и дъна',
        formula: String.raw`f'(x_0) = 0`,
        text: String.raw`На върха на хълм или на дъното на долина кривата за миг е хоризонтална, затова там **допирателната** има наклон **$0$**.`,
      },
      {
        title: 'Скорост и ускорение в практиката',
        formula: String.raw`v(t) = s'(t), \qquad a(t) = v'(t)`,
        text: String.raw`Ако $s(t)$ е изминатият път за време $t$, първата му производна е **скоростта** $v(t)$, а производната на скоростта е **ускорението** $a(t)$.`,
      },
    ],
    examples: [
      String.raw`Нека намерим производната на $f(x) = 3x^2 - 4x + 7$. Минаваме през всяко събираемо поотделно: $(3x^2)' = 3 \cdot 2x = 6x$, $(-4x)' = -4 \cdot 1 = -4$, а постоянната **$7$** има производна **$0$**. Така **$f'(x) = 6x - 4$**.`,
      String.raw`Какво е уравнението на **допирателната** към $f(x) = x^2$ в точката $(2, 4)$? Знаем, че $f'(x) = 2x$, тоест в $x_0 = 2$ наклонът е **$f'(2) = 2 \cdot 2 = 4$**. Заместваме във формулата за допирателна: $y = 4 + 4(x - 2)$, което се опростява до **$y = 4x - 4$**.`,
    ],
    exercises: [
      {
        question: String.raw`Намери производната на $f(x) = x^3 - 5x^2 + 2x - 9$ и пресметни наклона на графиката при **$x = 2$**.`,
        solution: String.raw`Прилагаме **степенното правило** за всяко събираемо: $(x^3)' = 3x^2$, $(-5x^2)' = -10x$, $(2x)' = 2$ и $(-9)' = 0$, тоест **$f'(x) = 3x^2 - 10x + 2$**. Заместваме **$x = 2$**: $f'(2) = 3 \cdot 4 - 10 \cdot 2 + 2 = 12 - 20 + 2 =$ **$-6$** (там кривата намалява).`,
      },
      {
        question: String.raw`В коя точка на параболата $f(x) = x^2 - 6x + 5$ допирателната е хоризонтална (кривата спира да намалява и започва да расте)?`,
        solution: String.raw`Търсим къде наклонът е **$0$**: $f'(x) = 2x - 6 = 0$, откъдето $2x = 6$ и **$x = 3$**. Намираме и стойността на функцията там: $f(3) = 3^2 - 6 \cdot 3 + 5 = 9 - 18 + 5 =$ **$-4$**. Тоест най-ниската точка на параболата е **$(3, -4)$**.`,
      },
    ],
  },
  en: {
    title: 'Derivatives and Instantaneous Rate of Change',
    history: String.raw`If a car drives **$120$** kilometers in **$2$** hours, its **average speed** is clearly **$60$** km/h. Yet the car did not stay at **$60$** km/h the whole trip, it stopped at red lights and accelerated on the highway. How, then, do we define its **instantaneous speed** at a single moment? In the late seventeenth century, Isaac Newton in England (**$1666$**) and Gottfried Wilhelm Leibniz in Germany (**$1675$**) independently answered this question: measure average speed over shorter and shorter intervals, a second, a hundredth of a second, a millionth, and use [[mathematics/analysis/functions/limits-and-continuity|a limit]] to see what number the ratio settles toward. On a graph, a [[mathematics/geometry/analytic/line-equation|straight line]] through two nearby points rotates until it touches the curve at one point. Its **slope** is the **derivative**.`,
    notation: [
      {
        symbol: String.raw`f'(x)`,
        meaning: String.raw`Read as "f prime of x": the **derivative** of $f$ at $x$. It tells how fast the function is rising or falling at that exact point, the **slope of the curve** there.`,
      },
      {
        symbol: String.raw`\frac{df}{dx}`,
        meaning: String.raw`Leibniz’s notation for the same **derivative**, read "df over dx". It reminds us that a derivative divides a small change in output by a small change in $x$.`,
      },
      {
        symbol: String.raw`h`,
        meaning: String.raw`The small **horizontal step** from $x$ to a neighboring point $x + h$. We let this step shrink toward zero.`,
      },
      {
        symbol: String.raw`\lim_{h \to 0}`,
        meaning: String.raw`Read as "the limit as h approaches zero": the exact number an expression closes in on as $h$ becomes arbitrarily small, without literally equaling **$0$**.`,
      },
      {
        symbol: String.raw`x_0`,
        meaning: String.raw`Read as "x naught" or "x zero": one specific chosen **point** on the horizontal axis (such as $x_0 = 2$) where we measure the slope.`,
      },
      {
        symbol: String.raw`\neq`,
        meaning: String.raw`Means **"is not equal to"**. We require $h \neq 0$ because we cannot divide by **$0$** while $h$ is still in the denominator.`,
      },
    ],
    axiomsAndDefinitions: String.raw`To find the **instantaneous slope** at $x$, we first compute the **average slope** between $x$ and $x + h$ using $\frac{f(x + h) - f(x)}{h}$, the slope of the **secant line** cutting through both points, and then take $h \to 0$ to obtain the **derivative** $f'(x) = \lim_{h \to 0} \frac{f(x + h) - f(x)}{h}$. Four basic rules follow directly from this definition:`,
    axiomsList: [
      String.raw`**Derivative of a constant**: a constant never changes. If $f(x) = c$ (say $f(x) = 7$), its graph is flat, so its slope is **$0$** everywhere: $(c)' = 0$.`,
      String.raw`**Constant multiple**: scaling a curve scales its slope. Making a curve **$3$** times taller makes every slope **$3$** times steeper, so $(c \cdot f(x))' = c \cdot f'(x)$.`,
      String.raw`**Sum rule**: when two functions are added, their rates of change add as well: $(f(x) + g(x))' = f'(x) + g'(x)$.`,
      String.raw`**Sign gives direction**: wherever $f'(x) > 0$, the graph **increases**, wherever $f'(x) < 0$, it **decreases**, wherever $f'(x) = 0$, the **tangent line** is momentarily horizontal.`,
    ],
    theorem: String.raw`For the quadratic function $f(x) = x^2$, the slope of the tangent line at any point $x$ is $2x$, that is, $f'(x) = 2x$.`,
    proof: [
      {
        step: String.raw`Pick a point $x$ on the parabola and a nearby point $x + h$ (with $h \neq 0$). Write the **average slope** between them: change in height divided by the horizontal step $h$.`,
        formula: String.raw`\frac{f(x + h) - f(x)}{h} = \frac{(x + h)^2 - x^2}{h}`,
        reason: String.raw`This fraction is the exact slope of the **secant line** joining $(x, x^2)$ and $(x + h, (x + h)^2)$.`,
      },
      {
        step: String.raw`We cannot plug in $h = 0$ yet, because that yields the indeterminate form $\frac{0}{0}$. Instead, expand $(x + h)^2 = x^2 + 2xh + h^2$ using the [[mathematics/algebra/elementary/polynomials-and-identities|square-of-a-sum identity]].`,
        formula: String.raw`\frac{(x^2 + 2xh + h^2) - x^2}{h} = \frac{2xh + h^2}{h}`,
        reason: String.raw`The $x^2$ and $-x^2$ cancel out completely, leaving only terms containing $h$.`,
      },
      {
        step: String.raw`Factor the common $h$ out of the numerator and **cancel** it with the $h$ in the denominator.`,
        formula: String.raw`\frac{h(2x + h)}{h} = 2x + h`,
        reason: String.raw`Canceling $h$ is completely valid because the step $h$ is small yet still nonzero ($h \neq 0$).`,
      },
      {
        step: String.raw`Division by $h$ has been removed. At $x = 3$, a step $h = 0.01$ gives slope $6.01$, and $h = 0.0001$ gives $6.0001$. Now take the limit as $h \to 0$.`,
        formula: String.raw`f'(x) = \lim_{h \to 0} (2x + h) = 2x`,
        reason: String.raw`As $h$ approaches **$0$**, only **$2x$** remains, the instantaneous slope of the parabola at every point $x$.`,
      },
    ],
    keyProperties: [
      {
        title: 'The power rule',
        formula: String.raw`(x^n)' = n \cdot x^{n-1}`,
        text: String.raw`The main rule for powers of $x$: bring the **exponent** $n$ down in front as a multiplier and subtract **$1$** from the exponent. So $(x)' = 1$, $(x^2)' = 2x$, and $(x^3)' = 3x^2$.`,
      },
      {
        title: 'The tangent line equation',
        formula: String.raw`y = f(x_0) + f'(x_0)(x - x_0)`,
        text: String.raw`This is the [[mathematics/geometry/analytic/line-equation|straight line]] through $(x_0, f(x_0))$ with slope $f'(x_0)$. Close to $x_0$, it gives the **linear approximation** of the curve.`,
      },
      {
        title: 'Peaks and valleys',
        formula: String.raw`f'(x_0) = 0`,
        text: String.raw`At the crest of a hill or bottom of a valley, the curve is momentarily horizontal, so the **tangent slope** equals **$0$**.`,
      },
      {
        title: 'Speed and acceleration in physics',
        formula: String.raw`v(t) = s'(t), \qquad a(t) = v'(t)`,
        text: String.raw`If $s(t)$ tracks distance over time $t$, its derivative is **speed** $v(t)$, and the derivative of speed is **acceleration** $a(t)$.`,
      },
    ],
    examples: [
      String.raw`Differentiate $f(x) = 3x^2 - 4x + 7$. Working term by term: $(3x^2)' = 3 \cdot 2x = 6x$, $(-4x)' = -4 \cdot 1 = -4$, and the constant **$7$** has derivative **$0$**. Together, **$f'(x) = 6x - 4$**.`,
      String.raw`What is the **tangent line** to $f(x) = x^2$ at $(2, 4)$? Since $f'(x) = 2x$, the slope at $x_0 = 2$ is **$f'(2) = 4$**. Substituting into the tangent formula gives $y = 4 + 4(x - 2)$, which simplifies to **$y = 4x - 4$**.`,
    ],
    exercises: [
      {
        question: String.raw`Find the derivative of $f(x) = x^3 - 5x^2 + 2x - 9$ and compute the slope of the graph at **$x = 2$**.`,
        solution: String.raw`Apply the **power rule** to each term: $(x^3)' = 3x^2$, $(-5x^2)' = -10x$, $(2x)' = 2$, and $(-9)' = 0$, giving **$f'(x) = 3x^2 - 10x + 2$**. At **$x = 2$**, $f'(2) = 3 \cdot 4 - 10 \cdot 2 + 2 = 12 - 20 + 2 =$ **$-6$** (the curve is decreasing there).`,
      },
      {
        question: String.raw`At which point on the parabola $f(x) = x^2 - 6x + 5$ is the tangent line horizontal (where the curve stops falling and starts rising)?`,
        solution: String.raw`Set the slope to **$0$**: $f'(x) = 2x - 6 = 0$, so **$x = 3$**. The value there is $f(3) = 9 - 18 + 5 =$ **$-4$**, meaning the lowest point is **$(3, -4)$**.`,
      },
    ],
  },
  interactive: {
    type: 'derivative-tangent-lab',
    title: {
      bg: 'От секуща към допирателна върху f(x) = x²',
      en: 'From secant line to tangent line on f(x) = x²',
    },
    intro: {
      bg: String.raw`Избери точка $x_0$ и намалявай стъпката $h$, за да видиш как пунктираната секуща се завърта към плътната допирателна с наклон $f'(x_0) = 2x_0$.`,
      en: String.raw`Pick a point $x_0$ and shrink step $h$ to watch the dashed secant line swing onto the solid tangent line with slope $f'(x_0) = 2x_0$.`,
    },
  },
};
