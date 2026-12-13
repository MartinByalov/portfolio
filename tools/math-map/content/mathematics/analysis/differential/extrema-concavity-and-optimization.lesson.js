// Lesson: Extrema, Concavity, and Optimization (BG + EN, clear human language)
export default {
  meta: {
    id: 'extrema-concavity-and-optimization',
    order: 3,
    year: 1629,
    yearLabel: { bg: '1629 г.', en: '1629' },
    figure: { bg: 'Пиер дьо Ферма', en: 'Pierre de Fermat' },
    timelineNote: {
      bg: 'Ферма открива метода за намиране на максимуми и минимуми чрез нулиране на наклона на допирателната, полагайки основата на оптимизацията.',
      en: 'Fermat discovers how to locate maxima and minima where the tangent becomes horizontal, founding mathematical optimization.',
    },
    historyImage: {
      wikiTitle: 'Pierre_de_Fermat',
      caption: {
        bg: 'Пиер дьо Ферма (1607 - 1665), френски математик, формулирал необходимото условие за локален екстремум',
        en: 'Pierre de Fermat (1607 - 1665), French mathematician who formulated the necessary condition for local extrema',
      },
    },
    prerequisites: ['mathematics/analysis/differential/differentiation-rules-and-chain-rule'],
    next: ['mathematics/analysis/integral/definite-integrals'],
  },
  bg: {
    title: 'Екстремуми, изпъкналост и оптимизация',
    history: String.raw`Имаш **$40$** метра мрежа и искаш да оградиш възможно най-голямата правоъгълна градина, или проектираш кутия, която да побира най-много сок с най-малко картон. Още през **$1629$** г., десетилетия преди Нютон и Лайбниц, френският математик Пиер дьо Ферма забелязва основен геометричен факт: когато се изкачваш на гладък хълм и стигнеш върха (или слезеш на дъното на долина), допирателната за миг е хоризонтална, тоест [[mathematics/analysis/differential/derivatives|производната]] е нула. А втората производна показва накъде се огъва кривата, нагоре или надолу.`,
    notation: [
      {
        symbol: String.raw`f'(x_0)`,
        meaning: String.raw`**Наклонът** на кривата в конкретната точка $x_0$. Когато $f'(x_0) = 0$, наричаме $x_0$ **критична точка**, там допирателната е хоризонтална и може да има максимум или минимум.`,
      },
      {
        symbol: String.raw`f''(x)`,
        meaning: String.raw`Чете се „еф два пъти прим от хикс“: **втората производна** (производната на $f'(x)$). При $f''(x) > 0$ кривата е огъната нагоре ($\cup$), а при $f''(x) < 0$ е огъната надолу ($\cap$).`,
      },
      {
        symbol: String.raw`\max_{[a,b]} f`,
        meaning: String.raw`**Най-голямата стойност** (**глобалният максимум**) на функцията $f$ в затворения интервал от $a$ до $b$, включително в краищата му.`,
      },
      {
        symbol: String.raw`\min_{[a,b]} f`,
        meaning: String.raw`**Най-малката стойност** (**глобалният минимум**) на функцията $f$ в затворения интервал от $a$ до $b$.`,
      },
      {
        symbol: String.raw`h \to 0^+`,
        meaning: String.raw`[[mathematics/analysis/functions/limits-and-continuity|Дясна граница]]: приближаване на стъпката $h$ към нулата само през положителни стойности ($h > 0$).`,
      },
      {
        symbol: String.raw`h \to 0^-`,
        meaning: String.raw`[[mathematics/analysis/functions/limits-and-continuity|Лява граница]]: приближаване на стъпката $h$ към нулата само през отрицателни стойности ($h < 0$).`,
      },
      {
        symbol: String.raw`\le`,
        meaning: String.raw`Знакът **„по-малко или равно“**.`,
      },
      {
        symbol: String.raw`\ge`,
        meaning: String.raw`Знакът **„по-голямо или равно“**.`,
      },
      {
        symbol: String.raw`\implies`,
        meaning: String.raw`Чете се **„откъдето следва“** и свързва дадено условие с логическия извод от него.`,
      },
    ],
    axiomsAndDefinitions: String.raw`Думата **екстремум** обединява двете крайни стойности на кривата, **максимум** (връх) и **минимум** (дъно). **Инфлексна точка** е мястото, в което кривата сменя посоката на огъването си, от огъната надолу преминава в огъната нагоре или обратно. Знаците на $f'$ и $f''$ описват пълната форма на графиката:`,
    axiomsList: [
      String.raw`**Растене и намаляване**: където $f'(x) > 0$, функцията **расте**, където $f'(x) < 0$, тя **намалява**.`,
      String.raw`**Критерий с първата производна**: ако преди $x_0$ функцията расте ($f' > 0$), а след $x_0$ намалява ($f' < 0$), в $x_0$ има **локален максимум**. Ако първо намалява, а после расте, в $x_0$ има **локален минимум**.`,
      String.raw`**Критерий с втората производна**: ако $f'(x_0) = 0$ и кривата е огъната нагоре ($f''(x_0) > 0$), точката $x_0$ е **локален минимум**. Ако е огъната надолу ($f''(x_0) < 0$), точката $x_0$ е **локален максимум**.`,
      String.raw`**Инфлексна точка**: точка, в която $f''(x)$ сменя знака си, от едната страна на точката кривата е вдлъбната надолу, а от другата е изпъкнала нагоре.`,
    ],
    theorem: String.raw`Теорема на Ферма: ако диференцируемата функция $f$ достига локален максимум или локален минимум във вътрешна точка $x_0$ на своя интервал, то нейната производна в тази точка е равна на нула: $f'(x_0) = 0$.`,
    proof: [
      {
        step: String.raw`Нека в точката $x_0$ функцията има **локален максимум**. Това означава, че за всяка достатъчно близка точка $x_0 + h$ стойността на функцията не надминава $f(x_0)$, тоест разликата е отрицателна или нула.`,
        formula: String.raw`f(x_0 + h) - f(x_0) \le 0`,
        reason: String.raw`Ако $x_0$ беше **локален минимум**, разсъждението е аналогично, само че с обратния знак $\ge 0$.`,
      },
      {
        step: String.raw`Избираме малка положителна стъпка $h > 0$ и делим [[mathematics/algebra/elementary/algebraic-inequalities|неравенството]] на $h$. Понеже делим на положително число, знакът $\le$ се запазва.`,
        formula: String.raw`\frac{f(x_0 + h) - f(x_0)}{h} \le 0 \implies \lim_{h \to 0^+} \frac{f(x_0 + h) - f(x_0)}{h} \le 0`,
        reason: String.raw`Отдясно на максимума кривата не се изкачва над $f(x_0)$, затова дясната граница не може да бъде положителна.`,
      },
      {
        step: String.raw`Сега избираме малка отрицателна стъпка $h < 0$ и отново делим на $h$. Когато делим неравенство на отрицателно число, посоката на знака се обръща от $\le$ на $\ge$.`,
        formula: String.raw`\frac{f(x_0 + h) - f(x_0)}{h} \ge 0 \implies \lim_{h \to 0^-} \frac{f(x_0 + h) - f(x_0)}{h} \ge 0`,
        reason: String.raw`Отляво на максимума кривата се е изкачвала към $f(x_0)$, затова лявата граница не може да бъде отрицателна.`,
      },
      {
        step: String.raw`По условие функцията е диференцируема в $x_0$, затова лявата и дясната граница съществуват и са равни на едно и също число $f'(x_0)$.`,
        formula: String.raw`0 \le f'(x_0) \le 0 \implies f'(x_0) = 0`,
        reason: String.raw`Единственото число, което е едновременно $\ge 0$ и $\le 0$, е **$0$**.`,
      },
    ],
    keyProperties: [
      {
        title: 'Нулев наклон без екстремум',
        formula: String.raw`f(x) = x^3 \implies f'(0) = 0, \quad f'(x) = 3x^2 \ge 0`,
        text: String.raw`При $f(x) = x^3$ допирателната при $x = 0$ е хоризонтална, но функцията продължава да расте и след нулата. Затова винаги проверяваме дали $f'$ сменя знака си или какъв е знакът на $f''$.`,
      },
      {
        title: 'Най-голяма и най-малка стойност в интервала [a, b]',
        formula: String.raw`\text{Кандидати: } a,\, b \text{ и точките с } f'(x) = 0`,
        text: String.raw`[[mathematics/analysis/functions/limits-and-continuity|Непрекъсната]] функция върху затворен интервал $[a, b]$ достига своя максимум и минимум или в краищата $a$ и $b$, или в някоя критична точка вътре в интервала.`,
      },
      {
        title: 'Геометричен смисъл на втората производна',
        formula: String.raw`f'(x_0) = 0 \text{ и } f''(x_0) > 0 \implies \text{локален минимум}`,
        text: String.raw`Когато $f'' > 0$, наклонът $f'$ нараства и кривата е **изпъкнала надолу** ($\cup$) с минимум на дъното. Когато $f'' < 0$, наклонът намалява и кривата е **вдлъбната надолу** ($\cap$) с максимум на върха.`,
      },
      {
        title: 'Пълно изследване на функция',
        formula: String.raw`\text{Дефиниционна област} \to f'(x) \to f''(x) \to \text{графика}`,
        text: String.raw`Намираме интервалите на растене и намаляване чрез $f'$, посоката на огъване чрез $f''$, екстремумите и инфлексните точки, за да очертаем точната графика.`,
      },
    ],
    examples: [
      String.raw`Нека изследваме $f(x) = x^3 - 3x$. Първата производна е $f'(x) = 3x^2 - 3 = 3(x - 1)(x + 1)$, тоест критичните точки са **$x = -1$** и **$x = 1$**. Втората производна е $f''(x) = 6x$. При $x = -1$ имаме $f''(-1) = -6 < 0$, тоест **$(-1, 2)$** е **локален максимум**. При $x = 1$ имаме $f''(1) = 6 > 0$, тоест **$(1, -2)$** е **локален минимум**. При **$x = 0$** имаме $f''(0) = 0$ и смяна на знака, тоест **$(0, 0)$** е **инфлексна точка**.`,
      String.raw`Задача за **оптимизация**: имаме **$40$** метра ограда за правоъгълна градина със страни $x$ и $y$. Обиколката е $2x + 2y = 40$, тоест $y = 20 - x$. [[mathematics/geometry/euclidean/area-and-circle|Лицето]] е $S(x) = x(20 - x) = 20x - x^2$. Решаваме $S'(x) = 20 - 2x = 0 \implies$ **$x = 10$** м, откъдето и **$y = 10$** м. Тъй като $S''(x) = -2 < 0$, това е **максимум**: квадратът **$10 \times 10$** м има най-голямо лице **$100$** кв. м.`,
    ],
    exercises: [
      {
        question: String.raw`Намери локалните екстремуми и инфлексната точка на $f(x) = x^3 - 6x^2 + 9x + 1$.`,
        solution: String.raw`Смятаме $f'(x) = 3x^2 - 12x + 9 = 3(x - 1)(x - 3)$ и $f''(x) = 6x - 12$. Критичните точки са **$x = 1$** и **$x = 3$**. При $x = 1$ имаме $f''(1) = -6 < 0$, тоест **локален максимум** **$f(1) = 5$**. При $x = 3$ имаме $f''(3) = 6 > 0$, тоест **локален минимум** **$f(3) = 1$**. От $6x - 12 = 0$ намираме **$x = 2$**, където $f''$ сменя знака си, инфлексната точка е **$(2, 3)$**.`,
      },
      {
        question: String.raw`Намери най-голямата и най-малката стойност на $f(x) = x^3 - 3x + 1$ в интервала **$[-2, 2]$**.`,
        solution: String.raw`Критичните точки от $f'(x) = 3x^2 - 3 = 0$ са **$x = -1$** и **$x = 1$** (и двете са вътре в $[-2, 2]$). Проверяваме стойностите в двата края и в двете критични точки: $f(-2) = -1$, $f(-1) = 3$, $f(1) = -1$, $f(2) = 3$. **Най-голямата стойност** е **$3$**, а **най-малката** е **$-1$**.`,
      },
    ],
  },
  en: {
    title: 'Extrema, Concavity, and Optimization',
    history: String.raw`Suppose you have **$40$** meters of fencing and want the largest rectangular garden, or you are designing a container that holds maximum volume using minimum material. Back in **$1629$**, decades before Newton and Leibniz, the French mathematician Pierre de Fermat noted a key geometric fact: at the summit of a smooth hill or the bottom of a valley, the tangent line is momentarily horizontal, meaning the [[mathematics/analysis/differential/derivatives|derivative]] equals zero. Meanwhile, the second derivative reveals which way the curve bends, upward or downward.`,
    notation: [
      {
        symbol: String.raw`f'(x_0)`,
        meaning: String.raw`The **slope** of the curve at a specific point $x_0$. Whenever $f'(x_0) = 0$, we call $x_0$ a **critical point**, the tangent is horizontal there, so a maximum or minimum may occur.`,
      },
      {
        symbol: String.raw`f''(x)`,
        meaning: String.raw`Read as "f double prime of x": the **second derivative** (the derivative of $f'(x)$). When $f''(x) > 0$ the curve bends upward ($\cup$), and when $f''(x) < 0$ it bends downward ($\cap$).`,
      },
      {
        symbol: String.raw`\max_{[a,b]} f`,
        meaning: String.raw`The **largest value** (**global maximum**) of $f$ on the closed interval from $a$ to $b$, including both endpoints.`,
      },
      {
        symbol: String.raw`\min_{[a,b]} f`,
        meaning: String.raw`The **smallest value** (**global minimum**) of $f$ on the closed interval from $a$ to $b$.`,
      },
      {
        symbol: String.raw`h \to 0^+`,
        meaning: String.raw`[[mathematics/analysis/functions/limits-and-continuity|Right-hand limit]]: approaching zero through positive steps only ($h > 0$).`,
      },
      {
        symbol: String.raw`h \to 0^-`,
        meaning: String.raw`[[mathematics/analysis/functions/limits-and-continuity|Left-hand limit]]: approaching zero through negative steps only ($h < 0$).`,
      },
      {
        symbol: String.raw`\le`,
        meaning: String.raw`The **"less than or equal to"** inequality sign.`,
      },
      {
        symbol: String.raw`\ge`,
        meaning: String.raw`The **"greater than or equal to"** inequality sign.`,
      },
      {
        symbol: String.raw`\implies`,
        meaning: String.raw`Read as **"implies"** or **"therefore"**, linking a statement to its logical consequence.`,
      },
    ],
    axiomsAndDefinitions: String.raw`The word **extremum** covers both extreme points of a curve, a **maximum** (peak) and a **minimum** (valley). An **inflection point** is where the curve switches its direction of bending, from concave downward to concave upward or vice versa. The signs of $f'$ and $f''$ describe the full shape of the graph:`,
    axiomsList: [
      String.raw`**Increasing and decreasing**: wherever $f'(x) > 0$, the function **increases**, wherever $f'(x) < 0$, it **decreases**.`,
      String.raw`**First derivative test**: if the curve increases before $x_0$ ($f' > 0$) and decreases after $x_0$ ($f' < 0$), then $x_0$ is a **local maximum**. Decreasing before and increasing after gives a **local minimum**.`,
      String.raw`**Second derivative test**: if $f'(x_0) = 0$ and the curve bends upward ($f''(x_0) > 0$), then $x_0$ is a **local minimum**. If it bends downward ($f''(x_0) < 0$), then $x_0$ is a **local maximum**.`,
      String.raw`**Inflection point**: a point where $f''(x)$ changes sign, switching the graph between concave downward and concave upward.`,
    ],
    theorem: String.raw`Fermat’s Theorem: if a differentiable function $f$ attains a local maximum or local minimum at an interior point $x_0$ of an interval, then its derivative at that point must be zero: $f'(x_0) = 0$.`,
    proof: [
      {
        step: String.raw`Suppose $x_0$ is a **local maximum**. Then for every point $x_0 + h$ sufficiently close to $x_0$, the value $f(x_0 + h)$ cannot exceed $f(x_0)$, so the difference is zero or negative.`,
        formula: String.raw`f(x_0 + h) - f(x_0) \le 0`,
        reason: String.raw`If $x_0$ were a **local minimum**, the reasoning is identical with the inequality reversed to $\ge 0$.`,
      },
      {
        step: String.raw`Take a small positive step $h > 0$ and divide the [[mathematics/algebra/elementary/algebraic-inequalities|inequality]] by $h$. Dividing by a positive number preserves the $\le$ sign.`,
        formula: String.raw`\frac{f(x_0 + h) - f(x_0)}{h} \le 0 \implies \lim_{h \to 0^+} \frac{f(x_0 + h) - f(x_0)}{h} \le 0`,
        reason: String.raw`To the right of a maximum the curve stays at or below $f(x_0)$, so the right-hand limit cannot be positive.`,
      },
      {
        step: String.raw`Now take a small negative step $h < 0$ and divide by $h$. Dividing an inequality by a negative number reverses $\le$ into $\ge$.`,
        formula: String.raw`\frac{f(x_0 + h) - f(x_0)}{h} \ge 0 \implies \lim_{h \to 0^-} \frac{f(x_0 + h) - f(x_0)}{h} \ge 0`,
        reason: String.raw`To the left of a maximum the curve rises toward $f(x_0)$, so the left-hand limit cannot be negative.`,
      },
      {
        step: String.raw`Because $f$ is differentiable at $x_0$, both one-sided limits exist and equal the same number $f'(x_0)$.`,
        formula: String.raw`0 \le f'(x_0) \le 0 \implies f'(x_0) = 0`,
        reason: String.raw`The only number that is simultaneously $\ge 0$ and $\le 0$ is **$0$**.`,
      },
    ],
    keyProperties: [
      {
        title: 'Zero slope without an extremum',
        formula: String.raw`f(x) = x^3 \implies f'(0) = 0, \quad f'(x) = 3x^2 \ge 0`,
        text: String.raw`For $f(x) = x^3$, the tangent at $x = 0$ is horizontal, yet the function keeps increasing past zero. Always verify whether $f'$ changes sign or check $f''$.`,
      },
      {
        title: 'Extreme values on a closed interval [a, b]',
        formula: String.raw`\text{Candidates: } a,\, b \text{ and points where } f'(x) = 0`,
        text: String.raw`A [[mathematics/analysis/functions/limits-and-continuity|continuous]] function on a closed interval $[a, b]$ attains its global maximum and minimum either at the endpoints $a$ and $b$ or at an interior critical point.`,
      },
      {
        title: 'Geometric meaning of the second derivative',
        formula: String.raw`f'(x_0) = 0 \text{ and } f''(x_0) > 0 \implies \text{local minimum}`,
        text: String.raw`When $f'' > 0$, the slope $f'$ is increasing, so the graph is **concave upward** ($\cup$) with a minimum at the bottom. When $f'' < 0$, the slope decreases and the graph is **concave downward** ($\cap$) with a maximum at the top.`,
      },
      {
        title: 'Complete curve sketching workflow',
        formula: String.raw`\text{Domain} \to f'(x) \to f''(x) \to \text{Graph}`,
        text: String.raw`Identify intervals of increase and decrease from $f'$, concavity from $f''$, extrema, and inflection points to trace the accurate graph.`,
      },
    ],
    examples: [
      String.raw`Examine $f(x) = x^3 - 3x$. We get $f'(x) = 3x^2 - 3 = 3(x - 1)(x + 1)$, so the critical points are **$x = -1$** and **$x = 1$**. Since $f''(x) = 6x$, at $x = -1$ we have $f''(-1) = -6 < 0$, giving a **local maximum** **$(-1, 2)$**, at $x = 1$ we have $f''(1) = 6 > 0$, giving a **local minimum** **$(1, -2)$**. At **$x = 0$**, $f''(0) = 0$ and the sign changes, marking the **inflection point** **$(0, 0)$**.`,
      String.raw`**Optimization** example: **$40$** m of fencing encloses a rectangular garden of sides $x$ and $y$, so $2x + 2y = 40$ and $y = 20 - x$. The [[mathematics/geometry/euclidean/area-and-circle|area]] is $S(x) = x(20 - x) = 20x - x^2$. Setting $S'(x) = 20 - 2x = 0$ gives **$x = 10$** m and **$y = 10$** m. Since $S''(x) = -2 < 0$, this is a **maximum**: the **$10 \times 10$** m square yields **$100$** sq m.`,
    ],
    exercises: [
      {
        question: String.raw`Find the local extrema and inflection point of $f(x) = x^3 - 6x^2 + 9x + 1$.`,
        solution: String.raw`Compute $f'(x) = 3x^2 - 12x + 9 = 3(x - 1)(x - 3)$ and $f''(x) = 6x - 12$. Critical points are **$x = 1$** and **$x = 3$**. Since $f''(1) = -6 < 0$, we get a **local maximum** **$f(1) = 5$**. Since $f''(3) = 6 > 0$, we get a **local minimum** **$f(3) = 1$**. Solving $6x - 12 = 0$ gives **$x = 2$**, where $f''$ changes sign, the inflection point is **$(2, 3)$**.`,
      },
      {
        question: String.raw`Find the global maximum and minimum of $f(x) = x^3 - 3x + 1$ on **$[-2, 2]$**.`,
        solution: String.raw`Solving $f'(x) = 3x^2 - 3 = 0$ gives **$x = -1$** and **$x = 1$** (both inside $[-2, 2]$). Checking endpoints and critical points: $f(-2) = -1$, $f(-1) = 3$, $f(1) = -1$, $f(2) = 3$. The **global maximum** is **$3$** and the **global minimum** is **$-1$**.`,
      },
    ],
  },
  interactive: {
    type: 'extrema-lab',
    title: {
      bg: 'Екстремуми и инфлексия на f(x) = x³ − 3ax + b',
      en: 'Extrema and inflection of f(x) = x³ − 3ax + b',
    },
    intro: {
      bg: String.raw`Промени параметрите $a$ и $b$, за да видиш как се появяват локалният максимум и минимум при $x = \pm\sqrt{a}$ и как кривата сменя изпъкналостта си в инфлексната точка $(0, b)$.`,
      en: String.raw`Adjust $a$ and $b$ to watch the local maximum and minimum emerge at $x = \pm\sqrt{a}$ and see the curve reverse concavity at the inflection point $(0, b)$.`,
    },
  },
};
