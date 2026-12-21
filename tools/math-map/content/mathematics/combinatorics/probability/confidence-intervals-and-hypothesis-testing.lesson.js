// Lesson: Confidence Intervals & Hypothesis Testing (BG + EN)
export default {
  meta: {
    id: 'confidence-intervals-and-hypothesis-testing',
    order: 5.5,
    year: 1937,
    yearLabel: { bg: '1937 г.', en: '1937' },
    figure: { bg: 'Йежи Нейман и Егон Пиърсън', en: 'Jerzy Neyman & Egon Pearson' },
    timelineNote: {
      bg: 'Йежи Нейман формулира строгата математическа теория на доверителните интервали, допълвайки рамката на Нейман-Пиърсън за проверка на статистически хипотези.',
      en: 'Jerzy Neyman establishes the rigorous mathematical theory of confidence intervals, completing the Neyman-Pearson hypothesis testing framework.',
    },
    historyImage: {
      wikiTitle: 'Jerzy_Neyman',
      caption: {
        bg: 'Йежи Нейман (1894 - 1981), създател на съвременната теория на доверителните интервали и проверката на хипотези.',
        en: 'Jerzy Neyman (1894 - 1981), founder of modern confidence interval theory and hypothesis testing.',
      },
    },
    prerequisites: [
      'mathematics/combinatorics/probability/normal-distribution-and-central-limit',
      'mathematics/combinatorics/probability/law-of-large-numbers-and-statistics',
      'mathematics/combinatorics/probability/descriptive-statistics-charts-and-averages',
    ],
    next: [
      'mathematics/combinatorics/probability/markov-chains-and-stationary-distributions',
      'mathematics/combinatorics/probability/poisson-distribution-and-rare-events',
    ],
  },
  bg: {
    title: 'Доверителни интервали и проверка на хипотези',
    history: String.raw`Извадковото средно $\bar{X}$ рядко съвпада точно с неизвестното истинско средно $\mu$ на цялата популация. Как да кажем колко близо сме до истината и кога една наблюдавана разлика е реално откритие, а не случаен шум? През **1933 - 1937 г.** **Йежи Нейман** и **Егон Пиърсън** изграждат фундамента на съвременната математическа статистика, превръщайки [[mathematics/combinatorics/probability/normal-distribution-and-central-limit|Централната гранична теорема]] в два точни инструмента: **доверителни интервали** и **$z$-тест за проверка на хипотези**.`,
    notation: [
      {
        symbol: String.raw`\bar{X} \pm z_{\alpha/2}\frac{\sigma}{\sqrt{n}}`,
        meaning: String.raw`**Двустранен доверителен интервал** за неизвестното средно $\mu$ с ниво на доверие $1 - \alpha$ при известно $\sigma$.`,
      },
      {
        symbol: String.raw`Z = \frac{\bar{X} - \mu_0}{\sigma / \sqrt{n}}`,
        meaning: String.raw`**Тестова статистика ($z$-статистика)**: измерва с колко стандартни грешки $\bar{X}$ се отклонява от нулевата хипотеза $H_0: \mu = \mu_0$.`,
      },
      {
        symbol: String.raw`\alpha \quad \text{и} \quad 1 - \alpha`,
        meaning: String.raw`**Ниво на значимост $\alpha$** (риск от грешка от I род, напр. $0.05$) и **ниво на доверие $1 - \alpha$** (напр. $95\%$).`,
      },
      {
        symbol: String.raw`p\text{-value} = 2\left(1 - \Phi(|z_{\text{набл}}|)\right)`,
        meaning: String.raw`**$p$-стойност** при двустранен тест: вероятността да видим толкова крайно или по-крайно отклонение, ако $H_0$ е вярна.`,
      },
    ],
    axiomsAndDefinitions: String.raw`За независима извадка $X_1, \dots, X_n$ от нормално разпределение $\mathcal{N}(\mu, \sigma^2)$ (или голяма извадка по ЦГТ), извадковото средно $\bar{X} = \frac{1}{n}\sum X_i$ има разпределение $\mathcal{N}\!\left(\mu, \frac{\sigma^2}{n}\right)$ със **стандартна грешка** $\mathrm{SE} = \frac{\sigma}{\sqrt{n}}$.`,
    axiomsList: [
      String.raw`**Нулева и алтернативна хипотеза**: $H_0: \mu = \mu_0$ (статукво / липса на ефект) срещу $H_1: \mu \ne \mu_0$ (реална разлика).`,
      String.raw`**Грешка от I род ($\alpha$)**: отхвърляме вярна нулева хипотеза $H_0$ (фалшива тревога). **Грешка от II род ($\beta$)**: не отхвърляме невярна $H_0$.`,
      String.raw`**Правило за решение**: отхвърляме $H_0$ на ниво $\alpha$ точно когато $|z_{\text{набл}}| > z_{\alpha/2}$ (еквивалентно: $p\text{-value} < \alpha$).`,
      String.raw`**Закон на $\sqrt{n}$**: за да намалим ширината на доверителния интервал $2$ пъти, трябва да увеличим обема на извадката $n$ точно **$4$ пъти**.`,
    ],
    theorem: String.raw`**Двойственост между доверителен интервал и $z$-тест**: За $\bar{X} \sim \mathcal{N}(\mu, \sigma^2/n)$ интервалът $I = \left[\bar{X} - z_{\alpha/2}\frac{\sigma}{\sqrt{n}},\, \bar{X} + z_{\alpha/2}\frac{\sigma}{\sqrt{n}}\right]$ покрива истинското $\mu$ с вероятност $1 - \alpha$. Освен това двустранният тест отхвърля $H_0: \mu = \mu_0$ на ниво $\alpha$ тогава и само тогава, когато $\mu_0 \notin I$.`,
    proof: [
      {
        step: String.raw`Стандартизираме извадковото средно $\bar{X}$, като извадим $\mu$ и разделим на стандартната грешка $\frac{\sigma}{\sqrt{n}}$.`,
        formula: String.raw`Z = \frac{\bar{X} - \mu}{\sigma / \sqrt{n}} \sim \mathcal{N}(0, 1)`,
        reason: String.raw`Нормираната величина $Z$ е пивотна: разпределението ѝ $\mathcal{N}(0, 1)$ не зависи от неизвестния параметър $\mu$.`,
      },
      {
        step: String.raw`По дефиницията на критичната стойност $z_{\alpha/2}$ (напр. $1.96$ за $95\%$) централният интервал $[-z_{\alpha/2}, z_{\alpha/2}]$ съдържа точно вероятност $1 - \alpha$.`,
        formula: String.raw`P\left(-z_{\alpha/2} \le \frac{\bar{X} - \mu}{\sigma / \sqrt{n}} \le z_{\alpha/2}\right) = 1 - \alpha`,
        reason: String.raw`Всяка от двете опашки на стандартната нормална крива има площ точно $\alpha/2$.`,
      },
      {
        step: String.raw`Умножаваме двойното неравенство по $\frac{\sigma}{\sqrt{n}} > 0$ и изолираме неизвестния параметър $\mu$ по средата.`,
        formula: String.raw`P\left(\bar{X} - z_{\alpha/2}\frac{\sigma}{\sqrt{n}} \le \mu \le \bar{X} + z_{\alpha/2}\frac{\sigma}{\sqrt{n}}\right) = 1 - \alpha`,
        reason: String.raw`Границите на интервала са случайни, а фиксираният параметър $\mu$ попада между тях в дял $1 - \alpha$ от всички извадки.`,
      },
      {
        step: String.raw`Сравняваме с условието за неотхвърляне на $H_0: \mu = \mu_0$: неравенството $\left|\frac{\bar{X} - \mu_0}{\sigma/\sqrt{n}}\right| \le z_{\alpha/2}$ е алгебрично еквивалентно на $\mu_0 \in I$.`,
        formula: String.raw`|z_{\text{набл}}| > z_{\alpha/2} \iff \mu_0 \notin \left[\bar{X} - z_{\alpha/2}\frac{\sigma}{\sqrt{n}},\, \bar{X} + z_{\alpha/2}\frac{\sigma}{\sqrt{n}}\right]`,
        reason: String.raw`Така доверителният интервал представлява точно множеството от всички стойности $\mu_0$, които не се отхвърлят от двустранния тест на ниво $\alpha$.`,
      },
    ],
    keyProperties: [
      {
        title: 'Най-важните критични стойности z_(α/2)',
        text: String.raw`За ниво на доверие $90\%$: $z = 1.645$. За $95\%$: $z = 1.960$. За $99\%$: $z = 2.576$. По-високата сигурност изисква по-широк интервал.`,
        formula: String.raw`90\% \to 1.645,\quad 95\% \to 1.960,\quad 99\% \to 2.576`,
      },
      {
        title: 'Правилна интерпретация на 95% доверие',
        text: String.raw`Не казваме, че фиксираното $\mu$ се движи случайно, а че при многократни независими извадки около $95\%$ от построените интервали ще съдържат истинското $\mu$.`,
        formula: String.raw`\text{Дял на улучените интервали} \xrightarrow{N \to \infty} 1 - \alpha`,
      },
      {
        title: 'Кога σ е неизвестно (t-разпределение на Стюдънт)',
        text: String.raw`При малки извадки с неизвестно $\sigma$ заместваме $\sigma$ с извадковото отклонение $s$, а $z_{\alpha/2}$ с квантила $t_{n-1,\, \alpha/2}$ с $n - 1$ степени на свобода.`,
        formula: String.raw`T = \frac{\bar{X} - \mu}{s / \sqrt{n}} \sim t_{n-1}`,
      },
    ],
    examples: [
      String.raw`**$95\%$ доверителен интервал**: Измерваме $n = 100$ изделия със средно $\bar{x} = 52.0$ и известно $\sigma = 10$. Стандартната грешка е $\mathrm{SE} = \frac{10}{\sqrt{100}} = 1.0$, а границата на грешката е $E = 1.96 \cdot 1.0 = 1.96$. Получаваме **$95\%$ интервал $[50.04,\, 53.96]$**.`,
      String.raw`**$z$-тест за хипотеза**: Проверяваме $H_0: \mu = 50$ срещу $H_1: \mu \ne 50$ при $\alpha = 0.05$ за горната извадка. Пресмятаме $z_{\text{набл}} = \frac{52 - 50}{10/\sqrt{100}} = 2.00$. Понеже $|2.00| > 1.96$ (и $50 \notin [50.04, 53.96]$), **отхвърляме $H_0$** с $p \approx 0.0455$.`,
    ],
    exercises: [
      {
        question: String.raw`В извадка от $n = 64$ студенти средният резултат е $\bar{x} = 78$ точки при известно стандартно отклонение $\sigma = 16$. Постройте $95\%$ доверителен интервал за средния резултат $\mu$ ($z_{0.025} = 1.96$).`,
        solution: String.raw`Стандартната грешка е $\mathrm{SE} = \frac{16}{\sqrt{64}} = \frac{16}{8} = 2$. Границата на грешката е $E = 1.96 \cdot 2 = 3.92$. Следователно $95\%$ доверителният интервал е $78 \pm 3.92$, тоест **$[74.08,\, 81.92]$**.`,
      },
      {
        question: String.raw`За данните от задача 1 проверете хипотезата $H_0: \mu = 75$ срещу $H_1: \mu \ne 75$ при ниво на значимост $\alpha = 0.05$.`,
        solution: String.raw`Пресмятаме $z_{\text{набл}} = \frac{78 - 75}{2} = 1.50$. Понеже $|1.50| \le 1.96$ (и $75 \in [74.08, 81.92]$), **нямаме основание да отхвърлим $H_0$** на ниво $\alpha = 0.05$.`,
      },
    ],
  },
  en: {
    title: 'Confidence Intervals & Hypothesis Testing',
    history: String.raw`A sample mean $\bar{X}$ almost never hits the true population mean $\mu$ exactly. How can we quantify our uncertainty and tell a genuine discovery from random chance? Between **1933 and 1937**, **Jerzy Neyman** and **Egon Pearson** built the bedrock of mathematical statistics, turning the [[mathematics/combinatorics/probability/normal-distribution-and-central-limit|Central Limit Theorem]] into two dual tools: **confidence intervals** and **$z$-tests for statistical hypotheses**.`,
    notation: [
      {
        symbol: String.raw`\bar{X} \pm z_{\alpha/2}\frac{\sigma}{\sqrt{n}}`,
        meaning: String.raw`**Two-sided confidence interval** for unknown mean $\mu$ at confidence level $1 - \alpha$ with known $\sigma$.`,
      },
      {
        symbol: String.raw`Z = \frac{\bar{X} - \mu_0}{\sigma / \sqrt{n}}`,
        meaning: String.raw`**Test statistic ($z$-score)**: measures how many standard errors $\bar{X}$ sits away from the null value $\mu_0$.`,
      },
      {
        symbol: String.raw`\alpha \quad \text{and} \quad 1 - \alpha`,
        meaning: String.raw`**Significance level $\alpha$** (Type I error rate, e.g. $0.05$) and **confidence level $1 - \alpha$** (e.g. $95\%$).`,
      },
      {
        symbol: String.raw`p\text{-value} = 2\left(1 - \Phi(|z_{\text{obs}}|)\right)`,
        meaning: String.raw`**Two-sided $p$-value**: probability of seeing a deviation at least as extreme as observed if $H_0$ holds.`,
      },
    ],
    axiomsAndDefinitions: String.raw`For an i.i.d. sample $X_1, \dots, X_n$ from $\mathcal{N}(\mu, \sigma^2)$ (or a large sample by the CLT), the sample mean $\bar{X} = \frac{1}{n}\sum X_i$ follows $\mathcal{N}\!\left(\mu, \frac{\sigma^2}{n}\right)$ with **standard error** $\mathrm{SE} = \frac{\sigma}{\sqrt{n}}$.`,
    axiomsList: [
      String.raw`**Null vs. alternative hypothesis**: $H_0: \mu = \mu_0$ (baseline / no effect) against $H_1: \mu \ne \mu_0$ (real shift).`,
      String.raw`**Type I error ($\alpha$)**: rejecting a true $H_0$ (false positive). **Type II error ($\beta$)**: failing to reject a false $H_0$.`,
      String.raw`**Decision rule**: reject $H_0$ at level $\alpha$ precisely when $|z_{\text{obs}}| > z_{\alpha/2}$ (equivalently $p\text{-value} < \alpha$).`,
      String.raw`**Square-root law**: cutting the confidence interval width in half requires **$4$ times** as many observations $n$.`,
    ],
    theorem: String.raw`**Confidence Interval and $z$-Test Duality**: For $\bar{X} \sim \mathcal{N}(\mu, \sigma^2/n)$, the random interval $I = \left[\bar{X} - z_{\alpha/2}\frac{\sigma}{\sqrt{n}},\, \bar{X} + z_{\alpha/2}\frac{\sigma}{\sqrt{n}}\right]$ covers the true $\mu$ with probability $1 - \alpha$. Moreover, the two-sided level-$\alpha$ test rejects $H_0: \mu = \mu_0$ if and only if $\mu_0 \notin I$.`,
    proof: [
      {
        step: String.raw`Standardize the sample mean $\bar{X}$ by subtracting $\mu$ and dividing by the standard error $\frac{\sigma}{\sqrt{n}}$.`,
        formula: String.raw`Z = \frac{\bar{X} - \mu}{\sigma / \sqrt{n}} \sim \mathcal{N}(0, 1)`,
        reason: String.raw`$Z$ is a pivotal quantity: its standard normal distribution $\mathcal{N}(0, 1)$ does not depend on the unknown $\mu$.`,
      },
      {
        step: String.raw`By definition of the critical value $z_{\alpha/2}$ (e.g. $1.96$ for $95\%$), the central band $[-z_{\alpha/2}, z_{\alpha/2}]$ holds exact probability $1 - \alpha$.`,
        formula: String.raw`P\left(-z_{\alpha/2} \le \frac{\bar{X} - \mu}{\sigma / \sqrt{n}} \le z_{\alpha/2}\right) = 1 - \alpha`,
        reason: String.raw`Each outer tail of the standard normal curve carries probability $\alpha/2$.`,
      },
      {
        step: String.raw`Multiply the double inequality by $\frac{\sigma}{\sqrt{n}} > 0$ and isolate the unknown parameter $\mu$ in the center.`,
        formula: String.raw`P\left(\bar{X} - z_{\alpha/2}\frac{\sigma}{\sqrt{n}} \le \mu \le \bar{X} + z_{\alpha/2}\frac{\sigma}{\sqrt{n}}\right) = 1 - \alpha`,
        reason: String.raw`The interval endpoints are random, trapping the fixed parameter $\mu$ in a fraction $1 - \alpha$ of repeated samples.`,
      },
      {
        step: String.raw`Compare with the non-rejection condition for $H_0: \mu = \mu_0$: $\left|\frac{\bar{X} - \mu_0}{\sigma/\sqrt{n}}\right| \le z_{\alpha/2}$ is algebraically identical to $\mu_0 \in I$.`,
        formula: String.raw`|z_{\text{obs}}| > z_{\alpha/2} \iff \mu_0 \notin \left[\bar{X} - z_{\alpha/2}\frac{\sigma}{\sqrt{n}},\, \bar{X} + z_{\alpha/2}\frac{\sigma}{\sqrt{n}}\right]`,
        reason: String.raw`Thus the confidence interval is precisely the set of all null values $\mu_0$ not rejected by the level-$\alpha$ two-sided test.`,
      },
    ],
    keyProperties: [
      {
        title: 'Benchmark critical values z_(α/2)',
        text: String.raw`For $90\%$ confidence: $z = 1.645$. For $95\%$: $z = 1.960$. For $99\%$: $z = 2.576$. Higher certainty widens the interval.`,
        formula: String.raw`90\% \to 1.645,\quad 95\% \to 1.960,\quad 99\% \to 2.576`,
      },
      {
        title: 'Correct frequentist meaning of 95% confidence',
        text: String.raw`The true $\mu$ is fixed, not random: across many independent samples, roughly $95\%$ of the resulting intervals will capture $\mu$.`,
        formula: String.raw`\text{Coverage fraction} \xrightarrow{N \to \infty} 1 - \alpha`,
      },
      {
        title: 'Unknown σ (Student’s t-distribution)',
        text: String.raw`For small samples with unknown $\sigma$, replace $\sigma$ by sample standard deviation $s$ and $z_{\alpha/2}$ by $t_{n-1,\,\alpha/2}$ with $n - 1$ degrees of freedom.`,
        formula: String.raw`T = \frac{\bar{X} - \mu}{s / \sqrt{n}} \sim t_{n-1}`,
      },
    ],
    examples: [
      String.raw`**$95\%$ confidence interval**: A sample of $n = 100$ items gives $\bar{x} = 52.0$ with known $\sigma = 10$. The standard error is $\mathrm{SE} = \frac{10}{\sqrt{100}} = 1.0$, margin $E = 1.96 \cdot 1.0 = 1.96$, yielding the **$95\%$ interval $[50.04,\, 53.96]$**.`,
      String.raw`**Two-sided $z$-test**: Test $H_0: \mu = 50$ vs. $H_1: \mu \ne 50$ at $\alpha = 0.05$ using the same sample. We get $z_{\text{obs}} = \frac{52 - 50}{1.0} = 2.00$. Since $|2.00| > 1.96$ (and $50 \notin [50.04, 53.96]$), we **reject $H_0$** with $p \approx 0.0455$.`,
    ],
    exercises: [
      {
        question: String.raw`In a sample of $n = 64$ students, the average score is $\bar{x} = 78$ with known $\sigma = 16$. Build the $95\%$ confidence interval for $\mu$ ($z_{0.025} = 1.96$).`,
        solution: String.raw`The standard error is $\mathrm{SE} = \frac{16}{\sqrt{64}} = 2$. Margin of error is $E = 1.96 \cdot 2 = 3.92$. Thus the $95\%$ confidence interval is $78 \pm 3.92$, giving **$[74.08,\, 81.92]$**.`,
      },
      {
        question: String.raw`Using the data from Exercise 1, test $H_0: \mu = 75$ against $H_1: \mu \ne 75$ at significance level $\alpha = 0.05$.`,
        solution: String.raw`Compute $z_{\text{obs}} = \frac{78 - 75}{2} = 1.50$. Because $|1.50| \le 1.96$ (and $75 \in [74.08, 81.92]$), we **fail to reject $H_0$** at level $\alpha = 0.05$.`,
      },
    ],
  },
  interactive: {
    type: 'confidence-hypothesis-lab',
    title: {
      bg: 'Интерактивна лаборатория: Доверителен интервал и z-тест',
      en: 'Interactive Lab: Confidence Interval & Two-Sided z-Test',
    },
    intro: {
      bg: 'Променяйте извадковото средно x̄, обема n, нулевата хипотеза μ₀ и нивото на доверие, за да видите критичната зона, p-стойността и двойствеността между z-теста и интервала.',
      en: 'Adjust sample mean x̄, sample size n, null hypothesis μ₀, and confidence level to see the rejection tails, p-value, and exact CI/z-test duality.',
    },
  },
};
