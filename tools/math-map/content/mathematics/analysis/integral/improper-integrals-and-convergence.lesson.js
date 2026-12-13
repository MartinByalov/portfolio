// Lesson: Improper Integrals and Convergence (BG + EN, clear human language)
export default {
  meta: {
    id: 'improper-integrals-and-convergence',
    order: 4,
    year: 1823,
    yearLabel: { bg: '1823 г.', en: '1823' },
    figure: { bg: 'Огюстен-Луи Коши', en: 'Augustin-Louis Cauchy' },
    timelineNote: {
      bg: 'Коши дава строга дефиниция на несобствения интеграл като граница на определени интеграли и свързва сходимостта с безкрайните редове.',
      en: 'Cauchy gives the rigorous limit definition of improper integrals and links their convergence directly to infinite series.',
    },
    historyImage: {
      wikiTitle: 'Augustin-Louis_Cauchy',
      caption: {
        bg: 'Огюстен-Луи Коши (1789 - 1857), положил строгите основи на границите, редовете и несобствените интеграли',
        en: 'Augustin-Louis Cauchy (1789 - 1857), who established the rigorous foundations of limits, series, and improper integrals',
      },
    },
    prerequisites: [
      'mathematics/analysis/integral/definite-integrals',
      'mathematics/analysis/functions/infinite-series-and-convergence',
    ],
    next: ['mathematics/analysis/integral/ordinary-differential-equations'],
  },
  bg: {
    title: 'Несобствени интеграли и сходимост',
    history: String.raw`Може ли безкрайно дълго тяло да има краен обем? През **$1641$ г.** италианският учен Еванджелиста Торичели показва такъв пример, наречен **Тръба на Гавриил**: завъртаме кривата $y = \frac{1}{x}$ (за $x \ge 1$) около оста $Ox$ и получаваме безкрайна повърхнина с краен обем $\pi \approx$ **$3.14$**. Почти два века по-късно, през **$1823$ г.**, Огюстен-Луи Коши дава строго определение на **несобствените интеграли**: вместо да заместваме директно безкрайност, пресмятаме [[mathematics/analysis/integral/definite-integrals|определения интеграл]] до крайна граница $b$ и след това взимаме [[mathematics/analysis/functions/limits-and-continuity|границата]] при $b \to \infty$.`,
    notation: [
      {
        symbol: String.raw`\int_a^{\infty} f(x)\,dx`,
        meaning: String.raw`**Несобствен интеграл** по безкраен интервал: пресмятаме интеграла от $a$ до крайна граница $b$ и взимаме границата $\lim_{b \to \infty} \int_a^b f(x)\,dx$.`,
      },
      {
        symbol: String.raw`b \to \infty`,
        meaning: String.raw`Чете се „бе клони към безкрайност“: дясната граница $b$ расте неограничено (както при [[mathematics/analysis/functions/asymptotes-and-limits-at-infinity|границите в безкрайност]]).`,
      },
      {
        symbol: String.raw`c \to a^+`,
        meaning: String.raw`Приближаване към гранична точка $a$ **отдясно**, в която функцията има вертикална асимптота.`,
      },
      {
        symbol: String.raw`p`,
        meaning: String.raw`**Степенният показател** в еталонния интеграл $\int_1^{\infty} \frac{dx}{x^p}$, който определя скоростта на намаляване към нулата.`,
      },
      {
        symbol: String.raw`\iff`,
        meaning: String.raw`Чете се „**точно тогава и само тогава, когато**“, означава логическа еквивалентност на двете условия.`,
      },
      {
        symbol: String.raw`\arctan x`,
        meaning: String.raw`**Аркустангенс**, обратната функция на тангенса. Производната му е $\frac{1}{x^2 + 1}$, а при $x \to \infty$ клони към $\frac{\pi}{2}$.`,
      },
    ],
    axiomsAndDefinitions: String.raw`Когато дясната граница $b$ расте неограничено, площта под кривата или клони към конкретно крайно число (**сходящ интеграл**), или расте неограничено и не се приближава към граница (**разходящ интеграл**):`,
    axiomsList: [
      String.raw`**Сходящ интеграл**: когато границата $\lim_{b \to \infty} \int_a^b f(x)\,dx$ съществува и е крайно число, несобственият интеграл е **сходящ**.`,
      String.raw`**Разходящ интеграл**: когато границата е $\infty$ или не съществува (както при $\int_0^{\infty} \cos x\,dx$, където стойността се колебае безкрайно), интегралът е **разходящ**.`,
      String.raw`**Сравнителен признак**: ако за две неотрицателни функции е в сила $0 \le f(x) \le g(x)$ и интегралът от по-голямата $g(x)$ е **сходящ**, то и интегралът от по-малката $f(x)$ е **сходящ**.`,
      String.raw`**Интегрален критерий на Коши**: за положителна и намаляваща функция $f$, [[mathematics/analysis/functions/infinite-series-and-convergence|безкрайният ред]] $\sum_{n=1}^{\infty} f(n)$ и несобственият интеграл $\int_1^{\infty} f(x)\,dx$ са едновременно сходящи или едновременно разходящи.`,
    ],
    theorem: String.raw`**Критерий за сходимост на степенен несобствен интеграл**: интегралът $\int_1^{\infty} \frac{dx}{x^p}$ е **сходящ** точно тогава, когато $p > 1$, и в този случай стойността му е $\frac{1}{p - 1}$. При $p \le 1$ (включително при $p = 1$) интегралът е **разходящ**.`,
    proof: [
      {
        step: String.raw`Първо разглеждаме граничния случай $p = 1$, тоест функцията $\frac{1}{x}$. Интегрираме от $1$ до крайно $b > 1$, като използваме [[mathematics/arithmetic/real/logarithms|естествения логаритъм]].`,
        formula: String.raw`\int_1^b \frac{dx}{x} = \Big[\ln x\Big]_1^b = \ln b - \ln 1 = \ln b`,
        reason: String.raw`Първообразната на $\frac{1}{x}$ за $x > 0$ е $\ln x$, а $\ln 1 = 0$.`,
      },
      {
        step: String.raw`Взимаме границата при $b \to \infty$. Логаритъмът $\ln b$ расте бавно, но неограничено.`,
        formula: String.raw`\lim_{b \to \infty} \ln b = +\infty`,
        reason: String.raw`Следователно при $p = 1$ интегралът $\int_1^{\infty} \frac{dx}{x}$ е **разходящ**.`,
      },
      {
        step: String.raw`Нека сега $p \neq 1$. Записваме $\frac{1}{x^p} = x^{-p}$ и интегрираме по обратното степенно правило от $1$ до $b$.`,
        formula: String.raw`\int_1^b x^{-p}\,dx = \left[\frac{x^{1 - p}}{1 - p}\right]_1^b = \frac{b^{1 - p} - 1}{1 - p} = \frac{1}{p - 1}\left(1 - \frac{1}{b^{p - 1}}\right)`,
        reason: String.raw`Умножихме числителя и знаменателя по $-1$, за да отделим дробта $\frac{1}{b^{p - 1}}$.`,
      },
      {
        step: String.raw`Изследваме границата на $\frac{1}{b^{p - 1}}$ при $b \to \infty$. Когато $p > 1$, показателят $p - 1$ е положителен, затова $b^{p - 1} \to \infty$ и дробта клони към $0$.`,
        formula: String.raw`p > 1 \implies \int_1^{\infty} \frac{dx}{x^p} = \frac{1}{p - 1}(1 - 0) = \frac{1}{p - 1}`,
        reason: String.raw`Така при $p = 2$ интегралът е равен на **$1$**, а при $p = 1.01$ е равен на **$100$**, крайна стойност за всяко $p > 1$.`,
      },
      {
        step: String.raw`Когато $p < 1$, разликата $1 - p$ е положителна, затова $b^{1 - p}$ расте неограничено при $b \to \infty$.`,
        formula: String.raw`p < 1 \implies \lim_{b \to \infty} \frac{b^{1 - p} - 1}{1 - p} = +\infty`,
        reason: String.raw`Стойността $p = 1$ отделя сходящите интеграли ($p > 1$) от разходящите ($p \le 1$).`,
      },
    ],
    keyProperties: [
      {
        title: 'Граница на сходимост около нулата',
        formula: String.raw`\int_1^{\infty} \frac{dx}{x^p} \text{ сходящ } \iff p > 1, \qquad \int_0^1 \frac{dx}{x^p} \text{ сходящ } \iff p < 1`,
        text: String.raw`Към $\infty$ кривата трябва да намалява достатъчно бързо ($p > 1$), а близо до $x = 0$ трябва да **не** расте твърде стръмно ($p < 1$).`,
      },
      {
        title: 'Експоненциалната опашка е винаги сходяща',
        formula: String.raw`\int_0^{\infty} e^{-kx}\,dx = \frac{1}{k} \qquad (k > 0)`,
        text: String.raw`Показателната функция $e^{-kx}$ спада достатъчно бързо към нулата, така че цялото лице от **$0$** до $\infty$ е равно на $\frac{1}{k}$.`,
      },
      {
        title: 'Обем и повърхнина на Тръбата на Гавриил',
        formula: String.raw`V = \pi \int_1^{\infty} \frac{dx}{x^2} = \pi, \qquad S > 2\pi \int_1^{\infty} \frac{dx}{x} = +\infty`,
        text: String.raw`Обемът съдържа квадрата на радиуса ($\frac{1}{x^2}$, $p = 2 > 1$, **краен**), докато повърхнината съдържа самия радиус ($\frac{1}{x}$, $p = 1$, **безкрайна**).`,
      },
      {
        title: 'Интеграл на Гаус във вероятностите',
        formula: String.raw`\int_{-\infty}^{\infty} e^{-x^2}\,dx = \sqrt{\pi}`,
        text: String.raw`Общото лице под кривата на [[mathematics/combinatorics/probability/normal-distribution-and-central-limit|нормалното разпределение]] е крайно, затова след нормиране с $\sqrt{\pi}$ общата вероятност става **$1$**.`,
      },
    ],
    examples: [
      String.raw`Пресмятаме $\int_1^{\infty} \frac{dx}{x^3}$. Тук $p = 3 > 1$, следователно интегралът е **сходящ**: $\lim_{b \to \infty} \left[-\frac{1}{2x^2}\right]_1^b = \lim_{b \to \infty}\left(-\frac{1}{2b^2} + \frac{1}{2}\right) = 0 + \frac{1}{2} =$ **$\frac{1}{2}$**.`,
      String.raw`Несобствен интеграл при вертикална асимптота: $\int_0^1 \frac{dx}{\sqrt{x}}$. При $x = 0$ функцията не е дефинирана, но $p = \frac{1}{2} < 1$. Взимаме граница отдясно с $c \to 0^+$: $\lim_{c \to 0^+} \Big[2\sqrt{x}\Big]_c^1 = \lim_{c \to 0^+} (2 - 2\sqrt{c}) =$ **$2$**.`,
    ],
    exercises: [
      {
        question: String.raw`Пресметни $\int_0^{\infty} e^{-2x}\,dx$ и определи дали интегралът е сходящ.`,
        solution: String.raw`Първо интегрираме до крайно $b$: $\int_0^b e^{-2x}\,dx = \left[-\frac{1}{2}e^{-2x}\right]_0^b = -\frac{1}{2}e^{-2b} - \left(-\frac{1}{2}e^0\right) = \frac{1}{2}(1 - e^{-2b})$. Когато $b \to \infty$, имаме $e^{-2b} \to 0$, следователно интегралът е **сходящ** и равен на **$\frac{1}{2}$**.`,
      },
      {
        question: String.raw`Обясни защо $\int_1^{\infty} \frac{dx}{x^2 + 1}$ е сходящ и намери точната му стойност.`,
        solution: String.raw`Тъй като $x^2 + 1 > x^2$, имаме $0 < \frac{1}{x^2 + 1} < \frac{1}{x^2}$, а $\int_1^{\infty} \frac{dx}{x^2} = 1$ е сходящ, следователно по сравнителния признак и нашият интеграл е **сходящ**. Първообразната на $\frac{1}{x^2 + 1}$ е $\arctan x$, затова $\lim_{b \to \infty} (\arctan b - \arctan 1) = \frac{\pi}{2} - \frac{\pi}{4} =$ **$\frac{\pi}{4}$**.`,
      },
    ],
  },
  en: {
    title: 'Improper Integrals and Convergence',
    history: String.raw`Can an infinitely long solid have a finite volume? In **$1641$**, the Italian mathematician Evangelista Torricelli constructed **Gabriel's Horn** by rotating $y = \frac{1}{x}$ ($x \ge 1$) around the $x$-axis, obtaining an unbounded surface with finite volume $\pi \approx$ **$3.14$**. Nearly two centuries later, in **$1823$**, Augustin-Louis Cauchy gave a rigorous definition of **improper integrals**: evaluate the [[mathematics/analysis/integral/definite-integrals|definite integral]] up to a finite bound $b$, and then take the [[mathematics/analysis/functions/limits-and-continuity|limit]] as $b \to \infty$.`,
    notation: [
      {
        symbol: String.raw`\int_a^{\infty} f(x)\,dx`,
        meaning: String.raw`**Improper integral** over an unbounded interval: integrate from $a$ to a finite bound $b$ and take $\lim_{b \to \infty} \int_a^b f(x)\,dx$.`,
      },
      {
        symbol: String.raw`b \to \infty`,
        meaning: String.raw`Read as "b tends to infinity": the upper endpoint $b$ grows without bound (as in [[mathematics/analysis/functions/asymptotes-and-limits-at-infinity|limits at infinity]]).`,
      },
      {
        symbol: String.raw`c \to a^+`,
        meaning: String.raw`Approaching a singular point $a$ **from the right**, where the function has a vertical asymptote.`,
      },
      {
        symbol: String.raw`p`,
        meaning: String.raw`**Exponent** in the benchmark integral $\int_1^{\infty} \frac{dx}{x^p}$, governing how rapidly the curve decays toward zero.`,
      },
      {
        symbol: String.raw`\iff`,
        meaning: String.raw`Read as "**if and only if**", indicating that two mathematical conditions are logically equivalent.`,
      },
      {
        symbol: String.raw`\arctan x`,
        meaning: String.raw`**Inverse tangent** function. Its derivative is $\frac{1}{x^2 + 1}$, and as $x \to \infty$ it approaches $\frac{\pi}{2}$.`,
      },
    ],
    axiomsAndDefinitions: String.raw`As the upper bound $b$ grows without limit, the integral either approaches a specific finite number (**convergent integral**) or grows without bound / fails to settle (**divergent integral**):`,
    axiomsList: [
      String.raw`**Convergent integral**: when $\lim_{b \to \infty} \int_a^b f(x)\,dx$ exists and is finite, the improper integral **converges**.`,
      String.raw`**Divergent integral**: when the limit is $\infty$ or does not exist (as in $\int_0^{\infty} \cos x\,dx$, which oscillates indefinitely), the integral **diverges**.`,
      String.raw`**Comparison test**: if two non-negative functions satisfy $0 \le f(x) \le g(x)$ and the integral of $g(x)$ **converges**, then the integral of $f(x)$ also **converges**.`,
      String.raw`**Cauchy integral test**: for a positive decreasing function $f$, the [[mathematics/analysis/functions/infinite-series-and-convergence|infinite series]] $\sum_{n=1}^{\infty} f(n)$ and the improper integral $\int_1^{\infty} f(x)\,dx$ either both converge or both diverge.`,
    ],
    theorem: String.raw`**Convergence Criterion for Improper $p$-Integrals**: the integral $\int_1^{\infty} \frac{dx}{x^p}$ **converges** if and only if $p > 1$, in which case its value equals $\frac{1}{p - 1}$. Whenever $p \le 1$ (including $p = 1$), the integral **diverges**.`,
    proof: [
      {
        step: String.raw`First test the boundary case $p = 1$, i.e., $\frac{1}{x}$. Integrate from $1$ to a finite $b > 1$ using the [[mathematics/arithmetic/real/logarithms|natural logarithm]].`,
        formula: String.raw`\int_1^b \frac{dx}{x} = \Big[\ln x\Big]_1^b = \ln b - \ln 1 = \ln b`,
        reason: String.raw`For $x > 0$, an antiderivative of $\frac{1}{x}$ is $\ln x$, and $\ln 1 = 0$.`,
      },
      {
        step: String.raw`Take the limit as $b \to \infty$. Although $\ln b$ grows slowly, it grows without bound.`,
        formula: String.raw`\lim_{b \to \infty} \ln b = +\infty`,
        reason: String.raw`Therefore at $p = 1$, $\int_1^{\infty} \frac{dx}{x}$ **diverges**.`,
      },
      {
        step: String.raw`Now let $p \neq 1$. Rewrite $\frac{1}{x^p} = x^{-p}$ and integrate via the reverse power rule from $1$ to $b$.`,
        formula: String.raw`\int_1^b x^{-p}\,dx = \left[\frac{x^{1 - p}}{1 - p}\right]_1^b = \frac{b^{1 - p} - 1}{1 - p} = \frac{1}{p - 1}\left(1 - \frac{1}{b^{p - 1}}\right)`,
        reason: String.raw`Multiplying numerator and denominator by $-1$ isolates the term $\frac{1}{b^{p - 1}}$.`,
      },
      {
        step: String.raw`Examine $\frac{1}{b^{p - 1}}$ as $b \to \infty$. When $p > 1$, the exponent $p - 1$ is positive, so $b^{p - 1} \to \infty$ and $\frac{1}{b^{p - 1}} \to 0$.`,
        formula: String.raw`p > 1 \implies \int_1^{\infty} \frac{dx}{x^p} = \frac{1}{p - 1}(1 - 0) = \frac{1}{p - 1}`,
        reason: String.raw`For example, $p = 2$ gives **$1$** and $p = 1.01$ gives **$100$**, finite for every $p > 1$.`,
      },
      {
        step: String.raw`When $p < 1$, we have $1 - p > 0$, so $b^{1 - p}$ grows unboundedly as $b \to \infty$.`,
        formula: String.raw`p < 1 \implies \lim_{b \to \infty} \frac{b^{1 - p} - 1}{1 - p} = +\infty`,
        reason: String.raw`The threshold $p = 1$ separates convergent integrals ($p > 1$) from divergent ones ($p \le 1$).`,
      },
    ],
    keyProperties: [
      {
        title: 'Convergence threshold near zero vs. infinity',
        formula: String.raw`\int_1^{\infty} \frac{dx}{x^p} \text{ finite } \iff p > 1, \qquad \int_0^1 \frac{dx}{x^p} \text{ finite } \iff p < 1`,
        text: String.raw`Toward $\infty$ the curve must decay quickly ($p > 1$), whereas near $x = 0$ it must not grow too steeply ($p < 1$).`,
      },
      {
        title: 'Exponential tails always converge',
        formula: String.raw`\int_0^{\infty} e^{-kx}\,dx = \frac{1}{k} \qquad (k > 0)`,
        text: String.raw`The exponential function $e^{-kx}$ decays rapidly enough that the total area from **$0$** to $\infty$ equals $\frac{1}{k}$.`,
      },
      {
        title: 'Volume and surface area of Gabriel’s Horn',
        formula: String.raw`V = \pi \int_1^{\infty} \frac{dx}{x^2} = \pi, \qquad S > 2\pi \int_1^{\infty} \frac{dx}{x} = +\infty`,
        text: String.raw`Volume involves the squared radius ($\frac{1}{x^2}$, $p = 2 > 1$, **finite**), while surface area involves the unsquared radius ($\frac{1}{x}$, $p = 1$, **infinite**).`,
      },
      {
        title: 'Gaussian integral in probability',
        formula: String.raw`\int_{-\infty}^{\infty} e^{-x^2}\,dx = \sqrt{\pi}`,
        text: String.raw`The total area under the [[mathematics/combinatorics/probability/normal-distribution-and-central-limit|normal distribution]] curve is finite, so dividing by $\sqrt{\pi}$ normalizes total probability to **$1$**.`,
      },
    ],
    examples: [
      String.raw`Evaluate $\int_1^{\infty} \frac{dx}{x^3}$. Since $p = 3 > 1$, it **converges**: $\lim_{b \to \infty} \left[-\frac{1}{2x^2}\right]_1^b = \lim_{b \to \infty}\left(-\frac{1}{2b^2} + \frac{1}{2}\right) =$ **$\frac{1}{2}$**.`,
      String.raw`Improper integral at a vertical asymptote: $\int_0^1 \frac{dx}{\sqrt{x}}$. At $x = 0$ the integrand is undefined, yet $p = \frac{1}{2} < 1$. Taking the right-hand limit ($c \to 0^+$) gives $\lim_{c \to 0^+} \Big[2\sqrt{x}\Big]_c^1 = \lim_{c \to 0^+} (2 - 2\sqrt{c}) =$ **$2$**.`,
    ],
    exercises: [
      {
        question: String.raw`Compute $\int_0^{\infty} e^{-2x}\,dx$ and state whether it converges.`,
        solution: String.raw`Integrate up to $b$: $\int_0^b e^{-2x}\,dx = \left[-\frac{1}{2}e^{-2x}\right]_0^b = \frac{1}{2}(1 - e^{-2b})$. As $b \to \infty$, $e^{-2b} \to 0$, so the integral **converges** to **$\frac{1}{2}$**.`,
      },
      {
        question: String.raw`Explain why $\int_1^{\infty} \frac{dx}{x^2 + 1}$ converges and find its exact value.`,
        solution: String.raw`Because $x^2 + 1 > x^2$, we have $0 < \frac{1}{x^2 + 1} < \frac{1}{x^2}$, and since $\int_1^{\infty} \frac{dx}{x^2} = 1$ converges, our integral also **converges** by comparison. Since $(\arctan x)' = \frac{1}{x^2 + 1}$, its value is $\lim_{b \to \infty} (\arctan b - \arctan 1) = \frac{\pi}{2} - \frac{\pi}{4} =$ **$\frac{\pi}{4}$**.`,
      },
    ],
  },
  interactive: {
    type: 'improper-3d-lab',
    title: {
      bg: '3D Тръба на Гавриил и сходимост на несобствения интеграл',
      en: '3D Gabriel’s Horn and improper integral convergence',
    },
    intro: {
      bg: String.raw`Завърти 3D ротационната тръба $r(x) = x^{-p/2}$ с мишката, променяй показателя $p$ и пусни анимацията за границата $b \to \infty$, за да видиш как обемът $\pi \int_1^b x^{-p}\,dx$ се стабилизира при $p > 1$ и нараства неограничено при $p \le 1$.`,
      en: String.raw`Orbit the 3D trumpet $r(x) = x^{-p/2}$ with your mouse, tune the exponent $p$, and animate the upper bound $b \to \infty$ to watch the volume $\pi \int_1^b x^{-p}\,dx$ settle to a finite limit for $p > 1$ or grow without bound for $p \le 1$.`,
    },
  },
};
