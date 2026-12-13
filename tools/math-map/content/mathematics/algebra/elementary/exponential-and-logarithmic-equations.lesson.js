// Lesson: Exponential and Logarithmic Equations (BG + EN, sequential plain-language foundation)
export default {
  meta: {
    id: 'exponential-and-logarithmic-equations',
    order: 5,
    year: 1747,
    yearLabel: { bg: '1747 г.', en: '1747' },
    figure: { bg: 'Леонард Ойлер', en: 'Leonhard Euler' },
    timelineNote: {
      bg: 'Леонард Ойлер обединява показателните и логаритмичните функции като взаимно обратни операции и систематизира решаването на уравнения с тях.',
      en: 'Leonhard Euler unifies exponential and logarithmic functions as exact inverses and formalizes solving equations with them.',
    },
    historyImage: {
      wikiTitle: 'Leonhard_Euler',
      caption: {
        bg: 'Леонард Ойлер (1707 - 1783), формулирал съвременната теория на показателните и логаритмичните функции',
        en: 'Leonhard Euler (1707 - 1783), architect of the modern theory of exponential and logarithmic functions',
      },
    },
    prerequisites: [
      'mathematics/arithmetic/real/logarithms',
      'mathematics/algebra/elementary/rational-and-radical-equations',
    ],
    next: ['mathematics/algebra/elementary/complex-numbers'],
  },
  bg: {
    title: 'Показателни и логаритмични уравнения',
    history: String.raw`Какво става, когато неизвестното $x$ се озове **горе в степенния показател** (например $2^x = 10$) или **вътре в [[mathematics/arithmetic/real/logarithms|логаритъм]]** ($\log_2(x - 1) = 3$)? Обикновените действия с полиноми тук не помагат. През **$1747$ г.** Леонард Ойлер показва, че показателният израз $a^x$ и логаритъмът $\log_a x$ са **взаимно обратни действия**, точно както събирането и изваждането или повдигането на квадрат и коренуването се отменят едно друго. Тази връзка ни позволява да „свалим“ $x$ от степента и да го намерим точно, стига да спазваме [[mathematics/algebra/elementary/rational-and-radical-equations|допустимите стойности ($\text{ДМ}$)]].`,
    notation: [
      {
        symbol: String.raw`a^x = b`,
        meaning: String.raw`**Основно показателно уравнение**: основата $a$ е положително число, различно от **$1$** ($a > 0,\ a \neq 1$), а неизвестното $x$ е в показателя.`,
      },
      {
        symbol: String.raw`\log_a f(x) = c`,
        meaning: String.raw`**Основно логаритмично уравнение**: пита каква степен $c$ трябва да сложим на основата $a$, за да получим $f(x)$, тоест $f(x) = a^c$.`,
      },
      {
        symbol: String.raw`a^{\log_a b} = b`,
        meaning: String.raw`**Основно логаритмично тъждество** (вижте [[mathematics/arithmetic/real/logarithms|логаритмите]]): за $a > 0$, $a \neq 1$ и $b > 0$ степенуването и логаритмуването при една и съща основа се отменят напълно.`,
      },
      {
        symbol: String.raw`t = a^x > 0`,
        meaning: String.raw`**Полагане (въвеждане на ново неизвестно)**: заменяме $a^x$ с буква $t$, за да превърнем по-сложно уравнение в обикновено [[mathematics/algebra/elementary/quadratic-equations|квадратно уравнение]], като помним, че **$t$ винаги е положително**.`,
      },
      {
        symbol: String.raw`e \approx 2.71828,\quad \ln x = \log_e x`,
        meaning: String.raw`**Ойлеровото число $e$** и **натуралният логаритъм $\ln x$** (логаритъм с основа $e$), които се появяват навсякъде при непрекъснат растеж.`,
      },
      {
        symbol: String.raw`\text{ДМ}: f(x) > 0`,
        meaning: String.raw`**Допустими стойности (дефиниционно множество)** за логаритъм: изразът под всеки логаритъм трябва да е **строго положителен** (по-голям от **$0$**).`,
      },
    ],
    axiomsAndDefinitions: String.raw`Всички методи за показателни и логаритмични уравнения се опират на **четири ясни свойства** при основа $a > 0$, $a \neq 1$:`,
    axiomsList: [
      String.raw`**Положителност на степента**: за всяко реално $x$ числото $a^x$ е **строго положително** ($a^x > 0$). Затова уравнението $a^x = b$ **няма решение**, когато $b \le 0$.`,
      String.raw`**Строга монотонност на $a^x$**: при $a > 1$ степента $a^x$ само **расте** с увеличаването на $x$, а при $0 < a < 1$ само **намалява**. Затова две степени с еднаква основа са равни точно когато показателите им са равни: **$a^u = a^v \iff u = v$**.`,
      String.raw`**Дефиниционно множество на логаритъма**: $\log_a x$ съществува само за **$x > 0$** и също само расте (при $a > 1$) или само намалява (при $0 < a < 1$). Следователно при $u > 0$, $v > 0$ имаме **$\log_a u = \log_a v \iff u = v$**.`,
      String.raw`**Внимание при обединяване на логаритми**: равенството $\log_a u + \log_a v = \log_a(uv)$ важи само когато **и двата** израза $u$ и $v$ са положителни поотделно. Затова винаги определяйте $\text{ДМ}$ от **началния** вид на уравнението.`,
    ],
    theorem: String.raw`За всяка основа $a > 0$, $a \neq 1$ са в сила точните еквивалентности: **$a^{f(x)} = a^{g(x)} \iff f(x) = g(x)$**, при $b > 0$ уравнението **$a^x = b$** има **единствено реално решение $x = \log_a b$**, а **$\log_a f(x) = \log_a g(x) \iff f(x) = g(x)$ и $f(x) > 0$**.`,
    proof: [
      {
        step: String.raw`Първо обясняваме защо при еднаква основа $a$ равенството $a^{f(x)} = a^{g(x)}$ означава точно $f(x) = g(x)$.`,
        formula: String.raw`u < v \implies \begin{cases} a^u < a^v, & a > 1 \\ a^u > a^v, & 0 < a < 1 \end{cases}`,
        reason: String.raw`Тъй като функцията $a^t$ е строго монотонна, две различни числа $u \neq v$ никога не могат да дадат един и същ резултат $a^u = a^v$. Обратно, ако $f(x) = g(x)$, двата израза са напълно равни.`,
      },
      {
        step: String.raw`За произволно положително число $b > 0$ записваме $b$ като степен на $a$ чрез основното логаритмично тъждество $b = a^{\log_a b}$.`,
        formula: String.raw`a^x = b \iff a^x = a^{\log_a b} \iff x = \log_a b`,
        reason: String.raw`Така и двете страни получават една и съща основа $a$, след което приравняваме показателите по първата стъпка.`,
      },
      {
        step: String.raw`За логаритмичното уравнение $\log_a f(x) = \log_a g(x)$ първо изискваме двата аргумента да са положителни ($f(x) > 0$ и $g(x) > 0$). После използваме двете страни като показатели на основата $a$.`,
        formula: String.raw`a^{\log_a f(x)} = a^{\log_a g(x)} \implies f(x) = g(x)`,
        reason: String.raw`По тъждеството $a^{\log_a u} = u$ логаритмите се отменят и остава равенството $f(x) = g(x)$.`,
      },
      {
        step: String.raw`Проверяваме обратната посока: ако $f(x) = g(x)$ и **$f(x) > 0$**, дали задължително и $g(x) > 0$?`,
        formula: String.raw`f(x) = g(x) > 0 \implies \log_a f(x) = \log_a g(x)`,
        reason: String.raw`Щом $g(x)$ е равно на положителното число $f(x)$, то и $g(x) > 0$ е автоматично изпълнено. И двата логаритъма съществуват и са равни.`,
      },
    ],
    keyProperties: [
      {
        title: 'Свеждане към еднаква основа',
        formula: String.raw`a^{f(x)} = a^{g(x)} \iff f(x) = g(x)`,
        text: String.raw`Когато числата в уравнението са степени на една и съща основа (например $8 = 2^3$, $16 = 2^4$), приравняваме показателите и получаваме обикновено уравнение.`,
      },
      {
        title: 'Полагане t = a^x > 0',
        formula: String.raw`a^{2x} - (u + v)a^x + uv = 0 \implies t^2 - (u + v)t + uv = 0`,
        text: String.raw`Ако квадратното уравнение за $t$ даде корен **$t \le 0$**, го **отхвърляме веднага**, защото $a^x$ винаги е положително.`,
      },
      {
        title: 'Освобождаване от един логаритъм',
        formula: String.raw`\log_a f(x) = c \iff f(x) = a^c`,
        text: String.raw`Тук условието $f(x) > 0$ се изпълнява **автоматично**, защото $a^c > 0$ за всяко реално $c$.`,
      },
      {
        title: 'Капанът при сбор на логаритми',
        formula: String.raw`\log_a u + \log_a v = \log_a(uv) \quad (u > 0,\ v > 0)`,
        text: String.raw`Произведението $(-2)(-3) = 6 > 0$, макар че $\log_a(-2)$ не съществува. Затова винаги проверявайте **$\text{ДМ}$ на началното уравнение** и изхвърляйте излишните корени.`,
      },
    ],
    examples: [
      String.raw`Решаваме $4^x - 3 \cdot 2^x - 4 = 0$. Забелязваме, че $4^x = (2^2)^x = (2^x)^2$, и полагаме **$t = 2^x > 0$**. Получаваме $t^2 - 3t - 4 = 0$ с корени **$t_1 = 4$** и **$t_2 = -1$**. Отхвърляме $t_2 = -1$ (защото $t > 0$). От $2^x = 4 = 2^2$ получаваме единственото решение **$x = 2$**.`,
      String.raw`Решаваме $\log_2(x - 1) + \log_2(x + 1) = 3$. Намираме $\text{ДМ}$: $x - 1 > 0$ и $x + 1 > 0$, което дава **$x > 1$**. Обединяваме логаритмите: $\log_2((x - 1)(x + 1)) = 3$, тоест $x^2 - 1 = 2^3 = 8$, тоест $x^2 = 9$ и **$x = 3$** или **$x = -3$**. Заради условието $x > 1$ остава само **$x = 3$**.`,
    ],
    exercises: [
      {
        question: String.raw`Реши показателното уравнение $9^x - 4 \cdot 3^x + 3 = 0$.`,
        solution: String.raw`Тъй като $9^x = (3^x)^2$, полагаме **$t = 3^x > 0$**. Решаваме $t^2 - 4t + 3 = 0$ и намираме **$t_1 = 1$** и **$t_2 = 3$** (и двата са положителни). От $3^x = 1 = 3^0$ следва **$x_1 = 0$**, а от $3^x = 3 = 3^1$ следва **$x_2 = 1$**.`,
      },
      {
        question: String.raw`Намери всички реални решения на $\log_3(x + 6) = 2$.`,
        solution: String.raw`$\text{ДМ}$ е $x + 6 > 0$, тоест **$x > -6$**. По дефиницията на логаритъм $x + 6 = 3^2 = 9$, откъдето **$x = 3$**. Стойността $3 > -6$ е допустима, така че **$x = 3$** е единственото решение.`,
      },
    ],
  },
  en: {
    title: 'Exponential and Logarithmic Equations',
    history: String.raw`What happens when the unknown $x$ sits **up inside an exponent** (such as $2^x = 10$) or **inside a [[mathematics/arithmetic/real/logarithms|logarithm]]** ($\log_2(x - 1) = 3$)? Standard polynomial algebra can no longer reach it. In **$1747$**, Leonhard Euler demonstrated that the exponential $a^x$ and logarithm $\log_a x$ are **exact inverse operations**, just as addition undoes subtraction or squaring undoes a square root. That symmetry lets us pull $x$ out cleanly as long as we guard the [[mathematics/algebra/elementary/rational-and-radical-equations|domain]].`,
    notation: [
      {
        symbol: String.raw`a^x = b`,
        meaning: String.raw`**Canonical exponential equation**: base $a$ is positive and unequal to **$1$** ($a > 0,\ a \neq 1$), while $x$ sits in the exponent.`,
      },
      {
        symbol: String.raw`\log_a f(x) = c`,
        meaning: String.raw`**Canonical logarithmic equation**: asks what exponent $c$ placed on base $a$ yields $f(x)$, meaning $f(x) = a^c$.`,
      },
      {
        symbol: String.raw`a^{\log_a b} = b`,
        meaning: String.raw`**Fundamental logarithmic identity** (see [[mathematics/arithmetic/real/logarithms|logarithms]]): for $a > 0$, $a \neq 1$, and $b > 0$, exponentiation and logarithm with the same base cancel completely.`,
      },
      {
        symbol: String.raw`t = a^x > 0`,
        meaning: String.raw`**Exponential substitution**: replace $a^x$ with $t$ to convert more intricate equations into a standard [[mathematics/algebra/elementary/quadratic-equations|quadratic equation]], remembering that **$t$ must remain positive**.`,
      },
      {
        symbol: String.raw`e \approx 2.71828,\quad \ln x = \log_e x`,
        meaning: String.raw`**Euler’s number $e$** and the **natural logarithm $\ln x$** (base-$e$ log), central to continuous growth and decay.`,
      },
      {
        symbol: String.raw`\mathcal{D}: f(x) > 0`,
        meaning: String.raw`**Domain** of a logarithmic equation: every argument inside a logarithm must be **strictly positive** ($> 0$).`,
      },
    ],
    axiomsAndDefinitions: String.raw`Every method for solving exponential and logarithmic equations relies on **four clear properties** for base $a > 0$, $a \neq 1$:`,
    axiomsList: [
      String.raw`**Positivity of exponentials**: for every real $x$, $a^x$ is **strictly positive** ($a^x > 0$). Thus $a^x = b$ has **no real solution** when $b \le 0$.`,
      String.raw`**Strict monotonicity of $a^x$**: $a^x$ only **increases** when $a > 1$ and only **decreases** when $0 < a < 1$. Therefore two powers with equal base match if and only if their exponents match: **$a^u = a^v \iff u = v$**.`,
      String.raw`**Domain and monotonicity of logs**: $\log_a x$ is defined only for **$x > 0$** and is strictly monotonic as well, so **$\log_a u = \log_a v \iff u = v$** for $u > 0$, $v > 0$.`,
      String.raw`**Care when merging logs**: $\log_a u + \log_a v = \log_a(uv)$ holds only where **both** $u > 0$ and $v > 0$. Always compute the domain from the **original** equation.`,
    ],
    theorem: String.raw`For any base $a > 0$, $a \neq 1$, the exact equivalences hold: **$a^{f(x)} = a^{g(x)} \iff f(x) = g(x)$**, for $b > 0$, **$a^x = b$** has the **unique real solution $x = \log_a b$**, and **$\log_a f(x) = \log_a g(x) \iff f(x) = g(x)$ with $f(x) > 0$**.`,
    proof: [
      {
        step: String.raw`First show why matching bases in $a^{f(x)} = a^{g(x)}$ forces $f(x) = g(x)$.`,
        formula: String.raw`u < v \implies \begin{cases} a^u < a^v, & a > 1 \\ a^u > a^v, & 0 < a < 1 \end{cases}`,
        reason: String.raw`Because $a^t$ is strictly monotonic, two distinct exponents $u \neq v$ can never output the same value $a^u = a^v$.`,
      },
      {
        step: String.raw`For any $b > 0$, rewrite $b$ using the identity $b = a^{\log_a b}$.`,
        formula: String.raw`a^x = b \iff a^x = a^{\log_a b} \iff x = \log_a b`,
        reason: String.raw`Both sides now share base $a$, so equating exponents yields the unique real root.`,
      },
      {
        step: String.raw`For $\log_a f(x) = \log_a g(x)$, start inside the domain ($f(x) > 0$ and $g(x) > 0$) and raise base $a$ to both sides.`,
        formula: String.raw`a^{\log_a f(x)} = a^{\log_a g(x)} \implies f(x) = g(x)`,
        reason: String.raw`By $a^{\log_a u} = u$, both logarithms undo exponentiation and leave $f(x) = g(x)$.`,
      },
      {
        step: String.raw`Verify the converse: if $f(x) = g(x)$ and **$f(x) > 0$**, does $g(x) > 0$ hold automatically?`,
        formula: String.raw`f(x) = g(x) > 0 \implies \log_a f(x) = \log_a g(x)`,
        reason: String.raw`Because $g(x)$ equals the positive quantity $f(x)$, $g(x) > 0$ holds automatically, so both logs exist and match.`,
      },
    ],
    keyProperties: [
      {
        title: 'Rewriting to a common base',
        formula: String.raw`a^{f(x)} = a^{g(x)} \iff f(x) = g(x)`,
        text: String.raw`When constants share a base (like $8 = 2^3$ and $16 = 2^4$), equating exponents reduces the problem to polynomial algebra.`,
      },
      {
        title: 'Substitution t = a^x > 0',
        formula: String.raw`a^{2x} - (u + v)a^x + uv = 0 \implies t^2 - (u + v)t + uv = 0`,
        text: String.raw`Any nonpositive quadratic root **$t \le 0$** is **immediately discarded** because $a^x > 0$ for all real $x$.`,
      },
      {
        title: 'Unlocking a single logarithm',
        formula: String.raw`\log_a f(x) = c \iff f(x) = a^c`,
        text: String.raw`Positivity $f(x) > 0$ holds **automatically** because $a^c > 0$ for every real $c$.`,
      },
      {
        title: 'Domain trap when combining logs',
        formula: String.raw`\log_a u + \log_a v = \log_a(uv) \quad (u > 0,\ v > 0)`,
        text: String.raw`Note $(-2)(-3) = 6 > 0$ even though $\log_a(-2)$ does not exist. Always check the **original domain** to filter extraneous roots.`,
      },
    ],
    examples: [
      String.raw`Solve $4^x - 3 \cdot 2^x - 4 = 0$. Since $4^x = (2^x)^2$, substitute **$t = 2^x > 0$** to get $t^2 - 3t - 4 = 0$, giving **$t_1 = 4$** and **$t_2 = -1$**. Discard $t_2 = -1 \le 0$. From $2^x = 4 = 2^2$, the unique root is **$x = 2$**.`,
      String.raw`Solve $\log_2(x - 1) + \log_2(x + 1) = 3$. The domain requires $x - 1 > 0$ and $x + 1 > 0$, i.e., **$x > 1$**. Merging gives $\log_2(x^2 - 1) = 3$, so $x^2 - 1 = 8$, $x^2 = 9$, and **$x = \pm 3$**. Applying $x > 1$ leaves only **$x = 3$**.`,
    ],
    exercises: [
      {
        question: String.raw`Solve $9^x - 4 \cdot 3^x + 3 = 0$.`,
        solution: String.raw`Let **$t = 3^x > 0$**. Then $t^2 - 4t + 3 = 0$ gives **$t_1 = 1$** and **$t_2 = 3$** (both positive). Thus **$x_1 = 0$** and **$x_2 = 1$**.`,
      },
      {
        question: String.raw`Find all real solutions of $\log_3(x + 6) = 2$.`,
        solution: String.raw`The domain is **$x > -6$**. Rewriting gives $x + 6 = 3^2 = 9$, so **$x = 3$** (valid since $3 > -6$).`,
      },
    ],
  },
  interactive: {
    type: 'exp-log-eq-lab',
    title: {
      bg: 'Графично решаване на aˣ = b и x = logₐ(b)',
      en: 'Graphical solver for aˣ = b and x = logₐ(b)',
    },
    intro: {
      bg: String.raw`Избери основа $a$ и целева стойност $b$, за да видиш пресечната точка на кривата $y = a^x$ с хоризонталната права $y = b$ и защо при $b \le 0$ решение не съществува.`,
      en: String.raw`Choose base $a$ and target $b$ to see the intersection of $y = a^x$ with the horizontal line $y = b$, and why no real solution exists when $b \le 0$.`,
    },
  },
};
