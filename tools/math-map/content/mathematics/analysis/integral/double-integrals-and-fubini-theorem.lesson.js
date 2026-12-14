export default {
  meta: {
    id: 'double-integrals-and-fubini-theorem',
    order: 7,
    year: 1907,
    mathematician: { bg: 'Гуидо Фубини', en: 'Guido Fubini' },
    historyImage: {
      wikiTitle: 'Guido_Fubini',
      caption: {
        bg: 'Гуидо Фубини (1879 - 1943), доказал общата теорема за свеждане на кратен интеграл към повторен през 1907 г.',
        en: 'Guido Fubini (1879 - 1943), who proved the general theorem reducing multiple integrals to iterated integrals in 1907.',
      },
    },
    prerequisites: [
      'mathematics/analysis/integral/definite-integrals',
      'mathematics/analysis/differential/multivariable-calculus-and-gradients',
    ],
    next: ['mathematics/analysis/integral/line-integrals-and-greens-theorem'],
  },
  bg: {
    title: 'Двойни интеграли и теорема на Фубини',
    history: String.raw`Определеният интеграл $\int_a^b f(x)\,dx$ измерва лице под крива, но как намираме **обем под повърхнина** $z = f(x, y)$, масата на нееднородна плоча или средната температура над правоъгълна карта? Разрязваме областта на тънки филии по оста $x$, интегрираме всяко сечение по $y$, и сумираме получените лица - или правим същото в обратния ред. През **$1907$ г.** италианският математик **Гуидо Фубини** доказва при какви условия двойният интеграл е точно равен на двата повторни интеграла. Тази теорема е мостът между едномерното интегриране и многомерните закони във физиката, вероятностите и теоремата на Грийн.`,
    notation: [
      {
        symbol: String.raw`\iint_R f(x, y) \, dA`,
        meaning: String.raw`**Двоен интеграл върху област $R$**: граница на двумерните Риманови суми от обеми на паралелепипеди $f(x_i, y_j)\,\Delta x\,\Delta y$.`,
      },
      {
        symbol: String.raw`A(x) = \int_c^d f(x, y) \, dy`,
        meaning: String.raw`**Лице на напречното сечение при фиксирано $x$**: едномерният интеграл по $y$, докато $x$ играе ролята на константа.`,
      },
      {
        symbol: String.raw`\int_a^b \!\left(\int_c^d f(x, y) \, dy\right) dx`,
        meaning: String.raw`**Повторен (итериран) интеграл**: първо интегрираме вътрешната променлива, после външната.`,
      },
      {
        symbol: String.raw`dA = dx \, dy = r \, dr \, d\theta`,
        meaning: String.raw`**Елемент на лице**: в декартови координати е $dx\,dy$, а при смяна към полярни координати се умножава по якобиана $r$.`,
      },
    ],
    axiomsAndDefinitions: String.raw`За непрекъсната функция $f(x, y)$ върху правоъгълника $R = [a, b] \times [c, d]$ разширяваме [[mathematics/analysis/integral/definite-integrals|определения интеграл]] в две измерения:`,
    axiomsList: [
      String.raw`**Двумерна Риманова сума**: разделяме $[a, b]$ на $m$ части и $[c, d]$ на $n$ части, получавайки сумата **$\sum_{i=1}^m \sum_{j=1}^n f(x_i^*, y_j^*) \, \Delta x \, \Delta y$**.`,
      String.raw`**Геометричен смисъл**: при $f(x, y) \ge 0$ двойният интеграл $\iint_R f(x, y)\,dA$ е **обемът** на тялото между равнината $Oxy$ и повърхнината $z = f(x, y)$.`,
      String.raw`**Линейност и адитивност**: двойният интеграл е линеен по $f$ и се събира при разбиване на областта $R = R_1 \cup R_2$ с обща граница.`,
      String.raw`**Разделими функции**: ако $f(x, y) = g(x)h(y)$ върху правоъгълник, двойният интеграл се разпада на произведение: **$\iint_R g(x)h(y)\,dA = \left(\int_a^b g(x)\,dx\right)\left(\int_c^d h(y)\,dy\right)$**.`,
    ],
    theorem: String.raw`**Теорема на Фубини**: ако $f(x, y)$ е непрекъсната върху правоъгълника $R = [a, b] \times [c, d]$, то двойният интеграл може да се пресметне като повторен интеграл в **който и да е от двата реда**: **$\iint_R f(x, y)\,dA = \int_a^b \!\left(\int_c^d f(x, y)\,dy\right) dx = \int_c^d \!\left(\int_a^b f(x, y)\,dx\right) dy$**.`,
    proof: [
      {
        step: String.raw`**Стъпка 1 (Групиране на двойната Риманова сума по редове и стълбове)**: разбиваме $R$ на $m \times n$ клетки с размери $\Delta x = \frac{b-a}{m}$ и $\Delta y = \frac{d-c}{n}$.`,
        formula: String.raw`S_{m,n} = \sum_{i=1}^{m} \left(\sum_{j=1}^{n} f(x_i, y_j)\,\Delta y\right) \Delta x = \sum_{j=1}^{n} \left(\sum_{i=1}^{m} f(x_i, y_j)\,\Delta x\right) \Delta y`,
        reason: String.raw`Крайните суми винаги могат да се пренареждат свободно: сумиране по стълбове и после по редове дава същия резултат като обратното.`,
      },
      {
        step: String.raw`**Стъпка 2 (Оценка чрез долна и горна вътрешна интегрална сума)**: за всяко фиксирано $x_i$ вътрешната сума се загражда между минимума и максимума на $A(x) = \int_c^d f(x, y)\,dy$ с грешка, която клони към $0$ равномерно.`,
        formula: String.raw`\left|\sum_{j=1}^{n} f(x_i, y_j)\,\Delta y - \int_c^d f(x_i, y)\,dy\right| \le \omega(\Delta y)\,(d - c)`,
        reason: String.raw`Непрекъсната функция върху компактния правоъгълник $R$ е равномерно непрекъсната, затова модулът на непрекъснатост $\omega(\Delta y) \to 0$.`,
      },
      {
        step: String.raw`**Стъпка 3 (Граничен преход при $m, n \to \infty$)**: умножаваме по $\Delta x$ и сумираме по $i = 1, \dots, m$.`,
        formula: String.raw`\lim_{m,n \to \infty} S_{m,n} = \lim_{m \to \infty} \sum_{i=1}^{m} A(x_i)\,\Delta x = \int_a^b \!\left(\int_c^d f(x, y)\,dy\right) dx`,
        reason: String.raw`Функцията на сеченията $A(x)$ е непрекъсната върху $[a, b]$, затова Римановата ѝ сума клони към външния интеграл.`,
      },
      {
        step: String.raw`**Стъпка 4 (Симетрия между $x$ и $y$)**: повтаряйки същия граничен преход за втората подредба в Стъпка 1, получаваме равенството с другия ред на интегриране.`,
        formula: String.raw`\iint_R f(x, y)\,dA = \int_a^b \!\left(\int_c^d f(x, y)\,dy\right) dx = \int_c^d \!\left(\int_a^b f(x, y)\,dx\right) dy`,
        reason: String.raw`Това позволява винаги да избираме реда на интегриране, при който примитивната се намира по-лесно.`,
      },
    ],
    keyProperties: [
      {
        title: 'Области от тип I (между две криви)',
        formula: String.raw`\iint_D f(x, y)\,dA = \int_a^b \!\left(\int_{g_1(x)}^{g_2(x)} f(x, y)\,dy\right) dx`,
        text: String.raw`Когато $y$ се мени между две графики $g_1(x) \le y \le g_2(x)$, границите на вътрешния интеграл зависят от $x$.`,
      },
      {
        title: 'Смяна на реда на интегриране',
        formula: String.raw`\int_0^1 \int_x^1 e^{y^2}\,dy\,dx = \int_0^1 \int_0^y e^{y^2}\,dx\,dy = \frac{e - 1}{2}`,
        text: String.raw`Често интеграл без елементарна примитивна в единия ред става съвсем директен след обръщане на реда.`,
      },
      {
        title: 'Средна стойност на функция върху област',
        formula: String.raw`\bar{f} = \frac{1}{\operatorname{Area}(R)} \iint_R f(x, y)\,dA`,
        text: String.raw`Разделянето на обема на лицето на основата дава точната средна височина на повърхнината.`,
      },
      {
        title: 'Гаусов интеграл чрез полярни координати',
        formula: String.raw`\left(\int_{-\infty}^{\infty} e^{-x^2}\,dx\right)^2 = \iint_{\mathbb{R}^2} e^{-(x^2+y^2)}\,dA = \pi`,
        text: String.raw`Фубини плюс полярния елемент $r\,dr\,d\theta$ дават класическото доказателство, че $\int_{-\infty}^{\infty} e^{-x^2}\,dx = \sqrt{\pi}$.`,
      },
    ],
    examples: [
      String.raw`**Обем под $f(x, y) = x + 2y$ върху $R = [0, 2] \times [0, 1]$**: първо по $y$ получаваме $\int_0^1 (x + 2y)\,dy = [xy + y^2]_0^1 = x + 1$, а след това $\int_0^2 (x + 1)\,dx = [\frac{x^2}{2} + x]_0^2 =$ **$4$**. В обратния ред: $\int_0^2 (x+2y)\,dx = 2 + 4y$, и $\int_0^1 (2 + 4y)\,dy =$ **$4$**.`,
      String.raw`**Разделим интеграл $\iint_{[0,1]\times[0,\pi/2]} x^2 \sin y\,dA$**: разпада се на $\left(\int_0^1 x^2\,dx\right)\left(\int_0^{\pi/2} \sin y\,dy\right) = \frac{1}{3} \cdot 1 =$ **$\frac{1}{3}$**.`,
    ],
    exercises: [
      {
        question: String.raw`Пресметни двойния интеграл $\iint_R (3x^2 + 2y)\,dA$ върху правоъгълника $R = [0, 1] \times [0, 2]$ по двата реда на Фубини.`,
        solution: String.raw`Първо по $y$: $\int_0^2 (3x^2 + 2y)\,dy = 6x^2 + 4$, после $\int_0^1 (6x^2 + 4)\,dx = [2x^3 + 4x]_0^1 =$ **$6$**. Първо по $x$: $\int_0^1 (3x^2 + 2y)\,dx = 1 + 2y$, после $\int_0^2 (1 + 2y)\,dy = [y + y^2]_0^2 =$ **$6$**.`,
      },
      {
        question: String.raw`Пресметни $\int_0^1 \int_x^1 \cos(y^2)\,dy\,dx$, като смениш реда на интегриране.`,
        solution: String.raw`Областта $0 \le x \le y \le 1$ се описва като $0 \le y \le 1$ и $0 \le x \le y$. Получаваме $\int_0^1 \!\left(\int_0^y \cos(y^2)\,dx\right) dy = \int_0^1 y\cos(y^2)\,dy = \left[\frac{1}{2}\sin(y^2)\right]_0^1 =$ **$\frac{1}{2}\sin(1)$**.`,
      },
    ],
  },
  en: {
    title: 'Double Integrals & Fubini’s Theorem',
    history: String.raw`A single definite integral $\int_a^b f(x)\,dx$ measures area under a curve, but how do we find the **volume under a surface** $z = f(x, y)$, the mass of a variable-density plate, or average temperature across a map? We slice the solid along the $x$-axis, integrate each cross-section along $y$, and sum the slice areas - or slice in the reverse order. In **$1907$**, Italian mathematician **Guido Fubini** established when a multiple integral equals both iterated integrals. This theorem connects single-variable calculus to physics, probability, and Green’s theorem.`,
    notation: [
      {
        symbol: String.raw`\iint_R f(x, y) \, dA`,
        meaning: String.raw`**Double integral over a region $R$**: limit of 2D Riemann sums of box volumes $f(x_i, y_j)\,\Delta x\,\Delta y$.`,
      },
      {
        symbol: String.raw`A(x) = \int_c^d f(x, y) \, dy`,
        meaning: String.raw`**Cross-sectional slice area at fixed $x$**: single-variable integral in $y$ holding $x$ constant.`,
      },
      {
        symbol: String.raw`\int_a^b \!\left(\int_c^d f(x, y) \, dy\right) dx`,
        meaning: String.raw`**Iterated integral**: integrate the inner variable first, then the outer variable.`,
      },
      {
        symbol: String.raw`dA = dx \, dy = r \, dr \, d\theta`,
        meaning: String.raw`**Area element**: $dx\,dy$ in Cartesian coordinates, or $r\,dr\,d\theta$ after switching to polar coordinates.`,
      },
    ],
    axiomsAndDefinitions: String.raw`For a continuous function $f(x, y)$ on a rectangle $R = [a, b] \times [c, d]$, we extend the [[mathematics/analysis/integral/definite-integrals|definite integral]] to two variables:`,
    axiomsList: [
      String.raw`**2D Riemann sum**: subdivide $[a, b]$ into $m$ parts and $[c, d]$ into $n$ parts to form **$\sum_{i=1}^m \sum_{j=1}^n f(x_i^*, y_j^*) \, \Delta x \, \Delta y$**.`,
      String.raw`**Geometric meaning**: when $f(x, y) \ge 0$, $\iint_R f(x, y)\,dA$ is the **volume** beneath $z = f(x, y)$ above the base $R$.`,
      String.raw`**Linearity and additivity**: double integrals are linear in $f$ and add over non-overlapping subregions $R = R_1 \cup R_2$.`,
      String.raw`**Separable functions**: if $f(x, y) = g(x)h(y)$ on a rectangle, the double integral factors as **$\left(\int_a^b g(x)\,dx\right)\left(\int_c^d h(y)\,dy\right)$**.`,
    ],
    theorem: String.raw`**Fubini’s Theorem**: if $f(x, y)$ is continuous on the rectangle $R = [a, b] \times [c, d]$, then the double integral equals both iterated integrals: **$\iint_R f(x, y)\,dA = \int_a^b \!\left(\int_c^d f(x, y)\,dy\right) dx = \int_c^d \!\left(\int_a^b f(x, y)\,dx\right) dy$**.`,
    proof: [
      {
        step: String.raw`**Step 1 (Regroup the finite 2D Riemann sum)**: partition $R$ into $m \times n$ cells of sizes $\Delta x = \frac{b-a}{m}$ and $\Delta y = \frac{d-c}{n}$.`,
        formula: String.raw`S_{m,n} = \sum_{i=1}^{m} \left(\sum_{j=1}^{n} f(x_i, y_j)\,\Delta y\right) \Delta x = \sum_{j=1}^{n} \left(\sum_{i=1}^{m} f(x_i, y_j)\,\Delta x\right) \Delta y`,
        reason: String.raw`Finite sums commute: summing columns first then rows matches summing rows first then columns.`,
      },
      {
        step: String.raw`**Step 2 (Uniform bound on the inner integral)**: for each fixed $x_i$, the inner sum approximates $A(x_i) = \int_c^d f(x_i, y)\,dy$ uniformly.`,
        formula: String.raw`\left|\sum_{j=1}^{n} f(x_i, y_j)\,\Delta y - \int_c^d f(x_i, y)\,dy\right| \le \omega(\Delta y)\,(d - c)`,
        reason: String.raw`A continuous function on the compact rectangle $R$ is uniformly continuous, so its modulus $\omega(\Delta y) \to 0$.`,
      },
      {
        step: String.raw`**Step 3 (Pass to the limit $m, n \to \infty$)**: multiply by $\Delta x$ and sum over $i = 1, \dots, m$.`,
        formula: String.raw`\lim_{m,n \to \infty} S_{m,n} = \lim_{m \to \infty} \sum_{i=1}^{m} A(x_i)\,\Delta x = \int_a^b \!\left(\int_c^d f(x, y)\,dy\right) dx`,
        reason: String.raw`Because the slice-area function $A(x)$ is continuous on $[a, b]$, its Riemann sum converges to the outer integral.`,
      },
      {
        step: String.raw`**Step 4 (Symmetry in $x$ and $y$)**: repeating the same limit for the reversed grouping in Step 1 yields the opposite order.`,
        formula: String.raw`\iint_R f(x, y)\,dA = \int_a^b \!\left(\int_c^d f(x, y)\,dy\right) dx = \int_c^d \!\left(\int_a^b f(x, y)\,dx\right) dy`,
        reason: String.raw`We can always pick whichever integration order makes the antiderivative easiest.`,
      },
    ],
    keyProperties: [
      {
        title: 'Type I regions (between two curves)',
        formula: String.raw`\iint_D f(x, y)\,dA = \int_a^b \!\left(\int_{g_1(x)}^{g_2(x)} f(x, y)\,dy\right) dx`,
        text: String.raw`When $y$ ranges between $g_1(x)$ and $g_2(x)$, the inner limits depend on the outer variable $x$.`,
      },
      {
        title: 'Reversing the order of integration',
        formula: String.raw`\int_0^1 \int_x^1 e^{y^2}\,dy\,dx = \int_0^1 \int_0^y e^{y^2}\,dx\,dy = \frac{e - 1}{2}`,
        text: String.raw`An integral with no elementary antiderivative in one order often evaluates cleanly once flipped.`,
      },
      {
        title: 'Average value over a region',
        formula: String.raw`\bar{f} = \frac{1}{\operatorname{Area}(R)} \iint_R f(x, y)\,dA`,
        text: String.raw`Dividing total volume by base area produces the exact mean height of the surface.`,
      },
      {
        title: 'Gaussian integral via polar coordinates',
        formula: String.raw`\left(\int_{-\infty}^{\infty} e^{-x^2}\,dx\right)^2 = \iint_{\mathbb{R}^2} e^{-(x^2+y^2)}\,dA = \pi`,
        text: String.raw`Combining Fubini’s theorem with $dA = r\,dr\,d\theta$ proves $\int_{-\infty}^{\infty} e^{-x^2}\,dx = \sqrt{\pi}$.`,
      },
    ],
    examples: [
      String.raw`**Volume under $f(x, y) = x + 2y$ on $R = [0, 2] \times [0, 1]$**: integrating in $y$ first gives $\int_0^1 (x + 2y)\,dy = x + 1$, then $\int_0^2 (x + 1)\,dx =$ **$4$**. Reversing the order gives $\int_0^2 (x + 2y)\,dx = 2 + 4y$, then $\int_0^1 (2 + 4y)\,dy =$ **$4$**.`,
      String.raw`**Separable integral $\iint_{[0,1]\times[0,\pi/2]} x^2 \sin y\,dA$**: factors directly into $\left(\int_0^1 x^2\,dx\right)\left(\int_0^{\pi/2} \sin y\,dy\right) = \frac{1}{3} \cdot 1 =$ **$\frac{1}{3}$**.`,
    ],
    exercises: [
      {
        question: String.raw`Evaluate $\iint_R (3x^2 + 2y)\,dA$ over $R = [0, 1] \times [0, 2]$ in both Fubini orders.`,
        solution: String.raw`Integrating $y$ first: $\int_0^2 (3x^2 + 2y)\,dy = 6x^2 + 4$, then $\int_0^1 (6x^2 + 4)\,dx =$ **$6$**. Integrating $x$ first: $\int_0^1 (3x^2 + 2y)\,dx = 1 + 2y$, then $\int_0^2 (1 + 2y)\,dy =$ **$6$**.`,
      },
      {
        question: String.raw`Evaluate $\int_0^1 \int_x^1 \cos(y^2)\,dy\,dx$ by reversing the order of integration.`,
        solution: String.raw`The triangle $0 \le x \le y \le 1$ becomes $0 \le y \le 1$ and $0 \le x \le y$. Thus $\int_0^1 \!\left(\int_0^y \cos(y^2)\,dx\right) dy = \int_0^1 y\cos(y^2)\,dy = \left[\frac{1}{2}\sin(y^2)\right]_0^1 =$ **$\frac{1}{2}\sin(1)$**.`,
      },
    ],
  },
  interactive: {
    type: 'double-integral-fubini-lab',
    title: {
      bg: 'Лаборатория за двойни интеграли и Риманова мрежа (Фубини)',
      en: 'Double Integral & Fubini Riemann Grid Lab',
    },
    intro: {
      bg: String.raw`Избери функция $f(x, y)$, размери на правоъгълника $[0, a] \times [0, b]$ и гъстота на мрежата $n \times n$, за да сравниш двумерната Риманова сума с точния обем по теоремата на Фубини.`,
      en: String.raw`Choose a surface $f(x, y)$, rectangle dimensions $[0, a] \times [0, b]$, and grid resolution $n \times n$ to compare the 2D Riemann sum against the exact Fubini volume.`,
    },
  },
};
