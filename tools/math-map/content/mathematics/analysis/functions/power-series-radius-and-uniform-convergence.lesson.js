// Lesson: Power Series, Radius of Convergence & Uniform Convergence (BG + EN)
export default {
  meta: {
    id: 'power-series-radius-and-uniform-convergence',
    order: 4.5,
    year: 1826,
    yearLabel: { bg: '1826 г.', en: '1826' },
    figure: { bg: 'Нилс Хенрик Абел', en: 'Niels Henrik Abel' },
    timelineNote: {
      bg: 'Нилс Хенрик Абел доказва фундаменталната теорема за областта на сходимост на степенните редове, поставяйки основите на строгия анализ на функционални редове.',
      en: 'Niels Henrik Abel proves the fundamental theorem on the convergence domain of power series, launching rigorous function-series analysis.',
    },
    historyImage: {
      wikiTitle: 'Niels_Henrik_Abel',
      caption: {
        bg: 'Нилс Хенрик Абел (1802 - 1829), доказал строгата теорема за сходимостта на степенните редове',
        en: 'Niels Henrik Abel (1802 - 1829), who proved the rigorous convergence theorem for power series',
      },
    },
    prerequisites: [
      'mathematics/analysis/functions/sequences-bolzano-weierstrass-and-cauchy',
      'mathematics/analysis/functions/infinite-series-and-convergence',
    ],
    next: [
      'mathematics/analysis/differential/taylor-series-and-approximations',
      'mathematics/analysis/functions/fourier-series-and-harmonics',
    ],
  },
  bg: {
    title: 'Степенни редове, радиус на сходимост и равномерна сходимост',
    history: String.raw`В [[mathematics/analysis/functions/infinite-series-and-convergence|числовите редове]] събирахме безкрайно много числа, но какво става, когато всяко събираемо зависи от променливата $x$, както в безкрайния полином $\sum_{n=0}^{\infty} a_n (x - x_0)^n$? Можем ли да диференцираме и интегрираме такъв ред член по член? През **$1826$ г.** норвежкият математик **Нилс Хенрик Абел** доказва, че областта на сходимост на всеки степенен ред е симетричен интервал $(x_0 - R, x_0 + R)$, а по-късно **Коши, Адамар и Вайерщрас** показват как точният **радиус на сходимост $R$** и **равномерната сходимост** гарантират непрекъснатост, диференцируемост и интегрируемост на сумата.`,
    notation: [
      {
        symbol: String.raw`\sum_{n=0}^{\infty} a_n (x - x_0)^n`,
        meaning: String.raw`**Степенен ред** с център $x_0$ и числови коефициенти $a_0, a_1, a_2, \dots$`,
      },
      {
        symbol: String.raw`R = \frac{1}{\limsup_{n\to\infty}\sqrt[n]{|a_n|}}`,
        meaning: String.raw`**Радиус на сходимост** (формула на Коши-Адамар): редът е абсолютно сходящ при $|x - x_0| < R$ и разходящ при $|x - x_0| > R$.`,
      },
      {
        symbol: String.raw`S_N(x) \rightrightarrows S(x)`,
        meaning: String.raw`**Равномерна сходимост** върху интервал $I$: максималната грешка $\sup_{x \in I} |S_N(x) - S(x)|$ клони към $0$ едновременно за всички $x \in I$.`,
      },
      {
        symbol: String.raw`|u_n(x)| \le M_n`,
        meaning: String.raw`**М-признак на Вайерщрас**: ако $\sum M_n < \infty$ е сходящ числов ред, то функционалният ред $\sum u_n(x)$ е равномерно сходящ.`,
      },
    ],
    axiomsAndDefinitions: String.raw`Разликата между обикновена (поточкова) и **равномерна сходимост** е сърцето на анализа на функционални редове:`,
    axiomsList: [
      String.raw`**Поточкова срещу равномерна сходимост**: поточковата сходимост позволява индексът $N(\varepsilon, x)$ да расте безкрайно за различни $x$, докато при равномерната един общ праг $N(\varepsilon)$ вкарва цялата графика на $S_N(x)$ в $\varepsilon$-коридор около $S(x)$.`,
      String.raw`**М-признак на Вайерщрас**: ако за всяко $x \in I$ важи $|u_n(x)| \le M_n$ и числовият ред $\sum M_n$ е сходящ, то $\sum u_n(x)$ е абсолютно и равномерно сходящ върху $I$.`,
      String.raw`**Радиус на сходимост (Даламбер и Коши-Адамар)**: когато границата съществува, $R = \lim_{n\to\infty}\left|\frac{a_n}{a_{n+1}}\right| = \frac{1}{\lim_{n\to\infty}\sqrt[n]{|a_n|}}$, а граничните точки $x_0 \pm R$ се проверяват отделно.`,
      String.raw`**Почленно диференциране и интегриране**: вътре в интервала $(x_0 - R, x_0 + R)$ степенният ред може да се диференцира и интегрира член по член със същия радиус на сходимост $R$.`,
    ],
    theorem: String.raw`**Теорема на Абел и равномерна сходимост**: Ако степенният ред $\sum_{n=0}^{\infty} a_n x^n$ е сходящ в точка $x_1 \neq 0$, то той е абсолютно сходящ за всяко $|x| < |x_1|$ и **равномерно сходящ** върху всеки затворен подинтервал $[-r, r]$ с $0 < r < |x_1|$.`,
    proof: [
      {
        step: String.raw`Използваме, че числовият ред $\sum_{n=0}^{\infty} a_n x_1^n$ е сходящ, затова общият му член клони към $0$ и е ограничен.`,
        formula: String.raw`\lim_{n\to\infty} a_n x_1^n = 0 \implies \exists M > 0:\quad |a_n x_1^n| \le M\ \ (\forall n \ge 0)`,
        reason: String.raw`Всяка сходяща редица е ограничена, така че съществува константа $M$, която ограничава отгоре всички $|a_n x_1^n|$.`,
      },
      {
        step: String.raw`Фиксираме произволен радиус $r \in (0, |x_1|)$ и за всяко $x \in [-r, r]$ отделяме геометричното отношение $q = \frac{r}{|x_1|} < 1$.`,
        formula: String.raw`|a_n x^n| = |a_n x_1^n| \cdot \left|\frac{x}{x_1}\right|^n \le M \cdot \left(\frac{r}{|x_1|}\right)^n = M q^n`,
        reason: String.raw`Понеже $|x| \le r < |x_1|$, множителят $q = r / |x_1|$ не зависи от $x$ и удовлетворява $0 < q < 1$.`,
      },
      {
        step: String.raw`Мажориращият геометричен ред $\sum_{n=0}^{\infty} M q^n$ е сходящ, защото $0 < q < 1$.`,
        formula: String.raw`\sum_{n=0}^{\infty} M q^n = \frac{M}{1 - q} < \infty`,
        reason: String.raw`Сходящият геометричен ред дава независима от $x$ числова граница $M_n = M q^n$ за всеки член $|a_n x^n|$.`,
      },
      {
        step: String.raw`Прилагаме М-признака на Вайерщрас върху $[-r, r]$, откъдето следва абсолютната и равномерна сходимост и съществуването на радиуса $R$.`,
        formula: String.raw`|a_n x^n| \le M_n\ \text{ и }\ \sum M_n < \infty \implies \sum_{n=0}^{\infty} a_n x^n \rightrightarrows S(x)\ \text{ на } [-r, r]`,
        reason: String.raw`Равномерната сходимост върху всяко $[-r, r] \subset (-R, R)$ гарантира, че сумата $S(x)$ е безкрайно диференцируема вътре в интервала на сходимост.`,
      },
    ],
    keyProperties: [
      {
        title: 'Гранични точки $x_0 - R$ и $x_0 + R$',
        formula: String.raw`(-R, R),\ [-R, R),\ (-R, R],\ [-R, R]`,
        text: String.raw`Формулата за $R$ определя отворения интервал, а в двата края $x = x_0 \pm R$ се проверяват получените числови редове (напр. хармоничен и редуващ се).`,
      },
      {
        title: 'Три типични радиуса: $0$, краен $R$, $\infty$',
        formula: String.raw`\sum n! x^n\ (R=0),\quad \sum x^n\ (R=1),\quad \sum \frac{x^n}{n!}\ (R=\infty)`,
        text: String.raw`Бързината на намаляване на $a_n$ директно задава колко далеч от центъра $x_0$ важи представянето.`,
      },
      {
        title: 'Почленно интегриране дава нови суми',
        formula: String.raw`\ln(1+x) = \int_0^x \frac{dt}{1+t} = \sum_{n=1}^{\infty} (-1)^{n-1}\frac{x^n}{n}\quad (|x| < 1)`,
        text: String.raw`Равномерната сходимост позволява да интегрираме геометричния ред член по член и веднага да получим реда за $\ln(1+x)$ и $\arctan x$.`,
      },
      {
        title: 'Непрекъснатост на равномерната граница',
        formula: String.raw`S_N \text{ непрекъснати и } S_N \rightrightarrows S \implies S \text{ е непрекъсната}`,
        text: String.raw`За разлика от поточковата граница (като $x^n$ върху $[0, 1]$, която има скок при $x = 1$), равномерната граница винаги запазва непрекъснатостта.`,
      },
    ],
    examples: [
      String.raw`**Област на сходимост на $\sum_{n=1}^{\infty} \frac{x^n}{n}$**: По Даламбер $R = \lim \frac{1/n}{1/(n+1)} = 1$. При $x = 1$ получаваме разходящия хармоничен ред $\sum \frac{1}{n}$, а при $x = -1$ получаваме сходящия по Лайбниц $\sum \frac{(-1)^n}{n}$. Следователно областта е **$[-1, 1)$**.`,
      String.raw`**Радиус $R = 2$**: За реда $\sum_{n=0}^{\infty} \frac{(x - 1)^n}{2^n}$ имаме $a_n = 2^{-n}$, затова $R = \frac{1}{\lim \sqrt[n]{2^{-n}}} = 2$. Редът е сходящ точно за $|x - 1| < 2$, тоест **$x \in (-1, 3)$**, а сумата му е $\frac{2}{3 - x}$.`,
    ],
    exercises: [
      {
        question: String.raw`Намери радиуса и областта на сходимост на степенния ред $\sum_{n=1}^{\infty} \frac{x^n}{n \cdot 3^n}$.`,
        solution: String.raw`Коефициентите са $a_n = \frac{1}{n \cdot 3^n}$, затова $R = \lim_{n\to\infty}\frac{(n+1)\cdot 3^{n+1}}{n \cdot 3^n} =$ **$3$**. При $x = 3$ получаваме разходящия $\sum \frac{1}{n}$, а при $x = -3$ получаваме сходящия по Лайбниц $\sum \frac{(-1)^n}{n}$. Областта на сходимост е **$[-3, 3)$**.`,
      },
      {
        question: String.raw`Докажи чрез М-признака на Вайерщрас, че редът $\sum_{n=1}^{\infty} \frac{\cos(nx)}{n^2}$ е равномерно сходящ за всяко $x \in \mathbb{R}$.`,
        solution: String.raw`За всяко реално $x$ важи $\left|\frac{\cos(nx)}{n^2}\right| \le \frac{1}{n^2} = M_n$. Тъй като $p$-редът $\sum_{n=1}^{\infty} \frac{1}{n^2}$ ($p = 2 > 1$) е сходящ, по **М-признака на Вайерщрас** даденият функционален ред е **равномерно сходящ върху цялото $\mathbb{R}$**.`,
      },
    ],
  },
  en: {
    title: 'Power Series, Radius of Convergence & Uniform Convergence',
    history: String.raw`In [[mathematics/analysis/functions/infinite-series-and-convergence|numerical series]] we summed constants, but what happens when each term depends on $x$, forming an infinite polynomial $\sum_{n=0}^{\infty} a_n (x - x_0)^n$? When can we differentiate or integrate term by term? In **$1826$**, Norwegian mathematician **Niels Henrik Abel** proved that every power series converges on a symmetric interval $(x_0 - R, x_0 + R)$, and **Cauchy, Hadamard, and Weierstrass** established the exact **radius of convergence $R$** and **uniform convergence** needed to preserve continuity, derivatives, and integrals.`,
    notation: [
      {
        symbol: String.raw`\sum_{n=0}^{\infty} a_n (x - x_0)^n`,
        meaning: String.raw`**Power series** centered at $x_0$ with numerical coefficients $a_0, a_1, a_2, \dots$`,
      },
      {
        symbol: String.raw`R = \frac{1}{\limsup_{n\to\infty}\sqrt[n]{|a_n|}}`,
        meaning: String.raw`**Radius of convergence** (Cauchy-Hadamard formula): absolute convergence holds for $|x - x_0| < R$ and divergence for $|x - x_0| > R$.`,
      },
      {
        symbol: String.raw`S_N(x) \rightrightarrows S(x)`,
        meaning: String.raw`**Uniform convergence** on an interval $I$: the worst-case error $\sup_{x \in I} |S_N(x) - S(x)| \to 0$ simultaneously across all $x \in I$.`,
      },
      {
        symbol: String.raw`|u_n(x)| \le M_n`,
        meaning: String.raw`**Weierstrass M-test**: if $\sum M_n < \infty$ is a convergent numerical series, then $\sum u_n(x)$ converges uniformly.`,
      },
    ],
    axiomsAndDefinitions: String.raw`The distinction between pointwise and **uniform convergence** underpins the calculus of function series:`,
    axiomsList: [
      String.raw`**Pointwise vs. uniform convergence**: pointwise convergence lets the threshold $N(\varepsilon, x)$ blow up as $x$ varies, whereas uniform convergence gives one universal $N(\varepsilon)$ pulling the entire curve $S_N(x)$ inside an $\varepsilon$-band around $S(x)$.`,
      String.raw`**Weierstrass M-test**: if $|u_n(x)| \le M_n$ for all $x \in I$ and $\sum M_n < \infty$, then $\sum u_n(x)$ converges absolutely and uniformly on $I$.`,
      String.raw`**Radius of convergence (Ratio & Cauchy-Hadamard)**: whenever the limit exists, $R = \lim_{n\to\infty}\left|\frac{a_n}{a_{n+1}}\right| = \frac{1}{\lim_{n\to\infty}\sqrt[n]{|a_n|}}$, while endpoints $x_0 \pm R$ are tested separately.`,
      String.raw`**Term-by-term calculus**: inside $(x_0 - R, x_0 + R)$, a power series can be differentiated and integrated term by term without changing its radius $R$.`,
    ],
    theorem: String.raw`**Abel’s Theorem & Uniform Convergence**: If a power series $\sum_{n=0}^{\infty} a_n x^n$ converges at a point $x_1 \neq 0$, then it converges absolutely for every $|x| < |x_1|$ and **uniformly** on every closed subinterval $[-r, r]$ with $0 < r < |x_1|$.`,
    proof: [
      {
        step: String.raw`Because the numerical series $\sum_{n=0}^{\infty} a_n x_1^n$ converges, its terms approach $0$ and are therefore bounded.`,
        formula: String.raw`\lim_{n\to\infty} a_n x_1^n = 0 \implies \exists M > 0:\quad |a_n x_1^n| \le M\ \ (\forall n \ge 0)`,
        reason: String.raw`Every convergent sequence is bounded, supplying a single constant $M$ above all $|a_n x_1^n|$.`,
      },
      {
        step: String.raw`Fix any $r \in (0, |x_1|)$ and factor out the geometric ratio $q = \frac{r}{|x_1|} < 1$ for every $x \in [-r, r]$.`,
        formula: String.raw`|a_n x^n| = |a_n x_1^n| \cdot \left|\frac{x}{x_1}\right|^n \le M \cdot \left(\frac{r}{|x_1|}\right)^n = M q^n`,
        reason: String.raw`Since $|x| \le r < |x_1|$, the ratio $q = r / |x_1|$ is independent of $x$ and strictly less than $1$.`,
      },
      {
        step: String.raw`The dominating geometric series $\sum_{n=0}^{\infty} M q^n$ converges because $0 < q < 1$.`,
        formula: String.raw`\sum_{n=0}^{\infty} M q^n = \frac{M}{1 - q} < \infty`,
        reason: String.raw`This convergent geometric series provides $x$-independent numerical bounds $M_n = M q^n$.`,
      },
      {
        step: String.raw`Apply the Weierstrass M-test on $[-r, r]$ to conclude absolute and uniform convergence on every compact subinterval inside $(-R, R)$.`,
        formula: String.raw`|a_n x^n| \le M_n\ \text{ and }\ \sum M_n < \infty \implies \sum_{n=0}^{\infty} a_n x^n \rightrightarrows S(x)\ \text{ on } [-r, r]`,
        reason: String.raw`Uniform convergence on each $[-r, r] \subset (-R, R)$ guarantees that the sum $S(x)$ is infinitely differentiable inside the interval of convergence.`,
      },
    ],
    keyProperties: [
      {
        title: 'Endpoint Behavior at $x_0 \pm R$',
        formula: String.raw`(-R, R),\ [-R, R),\ (-R, R],\ [-R, R]`,
        text: String.raw`The radius fixes the open interval, while the two endpoints $x_0 \pm R$ are checked as numerical series.`,
      },
      {
        title: 'Three Regimes: $R = 0$, Finite $R$, $R = \infty$',
        formula: String.raw`\sum n! x^n\ (R=0),\quad \sum x^n\ (R=1),\quad \sum \frac{x^n}{n!}\ (R=\infty)`,
        text: String.raw`The decay rate of $a_n$ directly determines how far from $x_0$ the series converges.`,
      },
      {
        title: 'Term-by-Term Integration Yields New Series',
        formula: String.raw`\ln(1+x) = \int_0^x \frac{dt}{1+t} = \sum_{n=1}^{\infty} (-1)^{n-1}\frac{x^n}{n}\quad (|x| < 1)`,
        text: String.raw`Uniform convergence justifies integrating the geometric series term by term to derive $\ln(1+x)$ and $\arctan x$.`,
      },
      {
        title: 'Continuity of Uniform Limits',
        formula: String.raw`S_N \text{ continuous and } S_N \rightrightarrows S \implies S \text{ is continuous}`,
        text: String.raw`Unlike pointwise limits (such as $x^n$ on $[0, 1]$, which jumps at $x = 1$), uniform limits always preserve continuity.`,
      },
    ],
    examples: [
      String.raw`**Interval of convergence for $\sum_{n=1}^{\infty} \frac{x^n}{n}$**: By the ratio test, $R = \lim \frac{n+1}{n} = 1$. At $x = 1$ the harmonic series $\sum \frac{1}{n}$ diverges, while at $x = -1$ the alternating series $\sum \frac{(-1)^n}{n}$ converges. Thus the interval is **$[-1, 1)$**.`,
      String.raw`**Radius $R = 2$**: For $\sum_{n=0}^{\infty} \frac{(x - 1)^n}{2^n}$, we have $a_n = 2^{-n}$ and $R = 2$. Convergence holds for $|x - 1| < 2$, i.e. **$x \in (-1, 3)$**, summing to $\frac{2}{3 - x}$.`,
    ],
    exercises: [
      {
        question: String.raw`Find the radius and interval of convergence of $\sum_{n=1}^{\infty} \frac{x^n}{n \cdot 3^n}$.`,
        solution: String.raw`With $a_n = \frac{1}{n \cdot 3^n}$, the ratio test gives $R = \lim_{n\to\infty}\frac{(n+1)\cdot 3^{n+1}}{n \cdot 3^n} =$ **$3$**. At $x = 3$ we get the divergent harmonic series, and at $x = -3$ the convergent alternating harmonic series, so the interval is **$[-3, 3)$**.`,
      },
      {
        question: String.raw`Use the Weierstrass M-test to prove that $\sum_{n=1}^{\infty} \frac{\cos(nx)}{n^2}$ converges uniformly on all of $\mathbb{R}$.`,
        solution: String.raw`For all $x \in \mathbb{R}$, $\left|\frac{\cos(nx)}{n^2}\right| \le \frac{1}{n^2} = M_n$. Since the $p$-series $\sum_{n=1}^{\infty} \frac{1}{n^2}$ converges ($p = 2 > 1$), the **Weierstrass M-test** guarantees **uniform convergence on all of $\mathbb{R}$**.`,
      },
    ],
  },
  interactive: {
    type: 'power-series-radius-lab',
    title: {
      bg: 'Интерактивна лаборатория: степенни редове и радиус на сходимост',
      en: 'Interactive Lab: Power Series & Radius of Convergence',
    },
    intro: {
      bg: 'Изберете степенен ред, променяйте степента N на частичната сума и точката x, за да видите как вътре в (−R, R) графиката прилепва равномерно към точната функция, а извън (−R, R) полиномите се откъсват.',
      en: 'Choose a power series, vary the partial-sum degree N and test point x, and watch S_N(x) lock onto the target curve inside (−R, R) while blowing up outside.',
    },
  },
};
