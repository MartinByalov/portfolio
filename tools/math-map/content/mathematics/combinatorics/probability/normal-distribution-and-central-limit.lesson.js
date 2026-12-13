// Lesson: Normal Distribution and the Central Limit Theorem (BG + EN)
export default {
  meta: {
    id: 'normal-distribution-and-central-limit',
    order: 4,
    year: 1733,
    yearLabel: { bg: '1733 г.', en: '1733' },
    figure: { bg: 'Абрахам дьо Моавър', en: 'Abraham de Moivre' },
    timelineNote: {
      bg: 'Абрахам дьо Моавър открива камбановидната нормална крива като граница на биномното разпределение, полагайки основите на централната гранична теорема.',
      en: 'Abraham de Moivre discovers the bell-shaped normal curve as the limit of the binomial distribution, laying the foundation of the Central Limit Theorem.',
    },
    historyImage: {
      wikiTitle: 'Abraham_de_Moivre',
      caption: {
        bg: 'Абрахам дьо Моавър (1667 - 1754), пръв извел нормалното приближение на биномното разпределение през 1733 г.',
        en: 'Abraham de Moivre (1667 - 1754), who first derived the normal approximation to the binomial distribution in 1733',
      },
    },
    prerequisites: [
      'mathematics/combinatorics/probability/random-variables-and-binomial-distribution',
      'mathematics/analysis/integral/definite-integrals',
    ],
    next: ['mathematics/combinatorics/probability/law-of-large-numbers-and-statistics'],
  },
  bg: {
    title: 'Нормално разпределение и централна гранична теорема',
    history: String.raw`Ако измерим ръста на хиляда случайни минувачи, повечето стойности се струпват близо до средната, по-малко са много високите или много ниските, а хората над **$210\text{ см}$** са единици. Същата симетрична камбановидна крива се появява при грешки от измерване, оценки от масов изпит и сборове от много хвърляния на зарове. През **1733 г.** Абрахам дьо Моавър забелязва, че при много опити стълбчетата на [[mathematics/combinatorics/probability/random-variables-and-binomial-distribution|биномното разпределение]] се заглаждат в тази форма. По-късно Гаус я прилага в астрономията, а Лаплас обяснява причината: когато един резултат е сбор от много малки независими случайности, разпределението му клони към **нормалната крива**.`,
    notation: [
      {
        symbol: String.raw`\mu`,
        meaning: String.raw`**Математическо очакване (център)** (гръцката буква „мю“): [[mathematics/arithmetic/rational/percentages-and-means|средната стойност]], точно над която стои върхът на камбаната.`,
      },
      {
        symbol: String.raw`\sigma`,
        meaning: String.raw`**Стандартно отклонение** (гръцката буква „сигма“): показва колко широко са разпръснати стойностите около центъра $\mu$. Малко $\sigma$ дава тясна крива, а голямо $\sigma$ дава широка и полегата крива.`,
      },
      {
        symbol: String.raw`X \sim \mathcal{N}(\mu, \sigma^2)`,
        meaning: String.raw`**Нормално разпределение** с център $\mu$ и дисперсия $\sigma^2$ (знакът $\sim$ се чете „има разпределение“).`,
      },
      {
        symbol: String.raw`f(x)`,
        meaning: String.raw`**Функция на плътността**: височината на кривата над точката $x$. Колкото по-висока е кривата в дадена област, толкова по-гъсто се струпват резултатите там.`,
      },
      {
        symbol: String.raw`P(a \le X \le b)`,
        meaning: String.raw`Вероятността $X$ да попадне в интервала между $a$ и $b$: измерва се чрез лицето под кривата от $a$ до $b$, записвано с [[mathematics/analysis/integral/definite-integrals|определен интеграл]] **$\int_a^b f(x)\,dx$**.`,
      },
      {
        symbol: String.raw`Z = \frac{X - \mu}{\sigma}`,
        meaning: String.raw`**Стандартизирана величина ($z$-оценка)**: показва на колко стандартни отклонения $\sigma$ се намира $X$ от центъра $\mu$.`,
      },
      {
        symbol: String.raw`\Phi(z)`,
        meaning: String.raw`**Стандартна функция на разпределение** („главно фи от $z$“): лицето изцяло вляво от $z$ под стандартната нормална крива с център **$0$** и стъпка **$1$**.`,
      },
      {
        symbol: String.raw`\overline{X}_n`,
        meaning: String.raw`**Средно аритметично** на $n$ независими измервания $X_1, \dots, X_n$, разделено на броя им $n$.`,
      },
    ],
    axiomsAndDefinitions: String.raw`Нормалното разпределение се описва чрез **четири** основни свойства:`,
    axiomsList: [
      String.raw`**Вероятност на интервал**: за всяка непрекъсната величина вероятността да приеме точно едно число е нула (**$P(X = x_0) = 0$**), затова намираме вероятности само за интервали чрез лицето под кривата $f(x) \ge 0$, като общото лице от $-\infty$ до $\infty$ е точно **$1$** (**$100\%$**).`,
      String.raw`**Симетрия и инфлексни точки**: нормалната крива е симетрична около центъра **$x = \mu$**, където е максимумът ѝ, а на разстояние $\sigma$ от двете страни (**$x = \mu - \sigma$** и **$x = \mu + \sigma$**) има инфлексни точки, в които извивката сменя посоката си.`,
      String.raw`**Стандартизация**: чрез смяната **$Z = \frac{X - \mu}{\sigma}$** изместваме центъра в **$0$** и мащабираме стъпката на **$1$**, което свежда всяко нормално разпределение $\mathcal{N}(\mu, \sigma^2)$ до едно общо **стандартно нормално разпределение $\mathcal{N}(0, 1)$**.`,
      String.raw`**Симетрия на площите**: половината от лицето под стандартната крива лежи вляво от $0$ (**$\Phi(0) = 0.5$**), а лявата опашка под $-z$ е равна на дясната опашка над $+z$, тоест **$\Phi(-z) = 1 - \Phi(z)$**.`,
    ],
    theorem: String.raw`За нормално разпределена случайна величина $X \sim \mathcal{N}(\mu, \sigma^2)$ вероятността $X$ да попадне в интервала $[a, b]$ се пресмята чрез стандартната функция $\Phi$ по формулата **$P(a \le X \le b) = \Phi\!\left(\frac{b - \mu}{\sigma}\right) - \Phi\!\left(\frac{a - \mu}{\sigma}\right)$**. По **Централната гранична теорема**, при достатъчно голям брой независими еднакво разпределени величини с очакване $\mu$ и крайна дисперсия $\sigma^2$, стандартизираният им сбор клони към стандартното нормално разпределение **$\mathcal{N}(0, 1)$**.`,
    proof: [
      {
        step: String.raw`Записваме вероятността $P(a \le X \le b)$ като интеграла на функцията на плътността $f(x) = \frac{1}{\sigma\sqrt{2\pi}} e^{-\frac{(x-\mu)^2}{2\sigma^2}}$ от $a$ до $b$.`,
        formula: String.raw`P(a \le X \le b) = \int_a^b \frac{1}{\sigma\sqrt{2\pi}} e^{-\frac{(x - \mu)^2}{2\sigma^2}}\,dx`,
        reason: String.raw`Всяка тясна ивица с височина $f(x)$ и ширина $dx$ дава елементарен принос към вероятността, а интегралът събира лицето от $a$ до $b$.`,
      },
      {
        step: String.raw`Полагаме новата променлива $z = \frac{x - \mu}{\sigma}$ и изразяваме $x$ и диференциала $dx$ чрез $z$.`,
        formula: String.raw`z = \frac{x - \mu}{\sigma} \implies x = \mu + \sigma z \implies dx = \sigma\,dz`,
        reason: String.raw`Увеличение на $z$ с малка стъпка $dz$ съответства на $\sigma$ пъти по-голяма стъпка по $x$, защото една единица по $z$ отговаря на $\sigma$ единици по $x$.`,
      },
      {
        step: String.raw`Преизчисляваме границите на интегриране $a$ и $b$ в новата $z$-скала.`,
        formula: String.raw`x = a \implies z_1 = \frac{a - \mu}{\sigma}, \qquad x = b \implies z_2 = \frac{b - \mu}{\sigma}`,
        reason: String.raw`Числата $z_1$ и $z_2$ показват на колко стандартни отклонения $\sigma$ от центъра $\mu$ лежат двата края на интервала.`,
      },
      {
        step: String.raw`Заместваме в интеграла и съкращаваме множителя $\sigma$ от $dx = \sigma\,dz$ със знаменателя $\frac{1}{\sigma}$.`,
        formula: String.raw`P(a \le X \le b) = \int_{z_1}^{z_2} \frac{1}{\sigma\sqrt{2\pi}} e^{-\frac{z^2}{2}} \cdot \sigma\,dz = \int_{z_1}^{z_2} \frac{1}{\sqrt{2\pi}} e^{-\frac{z^2}{2}}\,dz`,
        reason: String.raw`Съкращаването на $\sigma$ показва защо хоризонталното разширяване на кривата се компенсира точно от намаляването на височината ѝ, така че общото лице остава **$1$**.`,
      },
      {
        step: String.raw`Останалият интеграл е лицето под стандартната нормална крива $\mathcal{N}(0, 1)$ между $z_1$ и $z_2$, равно на разликата $\Phi(z_2) - \Phi(z_1)$.`,
        formula: String.raw`P(a \le X \le b) = \Phi(z_2) - \Phi(z_1) = \Phi\!\left(\frac{b - \mu}{\sigma}\right) - \Phi\!\left(\frac{a - \mu}{\sigma}\right)`,
        reason: String.raw`При голям брой независими събираеми средните сборове се получават по най-много комбинации (плюсовете и минусите се уравновесяват), а плътността на разпределението им гранично приема вида $e^{-z^2/2}$.`,
      },
    ],
    keyProperties: [
      {
        title: 'Правило 68 - 95 - 99.7',
        formula: String.raw`P(|X - \mu| \le k\sigma) \approx 68.3\%\,(k=1), \quad 95.4\%\,(k=2), \quad 99.7\%\,(k=3)`,
        text: String.raw`Около **$68.3\%$** от стойностите лежат на до **$1$** стъпка $\sigma$ от средната, **$95.4\%$**, на до **$2$** стъпки, и **$99.7\%$**, на до **$3$** стъпки.`,
      },
      {
        title: 'Пресмятане чрез положителна таблица',
        formula: String.raw`\Phi(-z) = 1 - \Phi(z), \qquad P(|Z| \le z) = 2\Phi(z) - 1`,
        text: String.raw`Поради симетрията около нулата не е нужна таблица за отрицателни стойности: площта вляво от $-1$ е равна на $1 - \Phi(1)$.`,
      },
      {
        title: 'Нормално приближение на биномното разпределение',
        formula: String.raw`B(n, p) \approx \mathcal{N}\big(np,\, np(1 - p)\big) \quad \text{при } np \ge 10,\, n(1-p) \ge 10`,
        text: String.raw`При голям брой опити (например **$100$** хвърляния на монета) биномното разпределение се приближава точно с нормалната крива с център $np$ и отклонение $\sqrt{np(1-p)}$.`,
      },
      {
        title: 'Точност на средното аритметично',
        formula: String.raw`\overline{X}_n \approx \mathcal{N}\!\left(\mu,\, \frac{\sigma^2}{n}\right), \qquad \text{стандартна грешка} = \frac{\sigma}{\sqrt{n}}`,
        text: String.raw`Когато усредним $n$ независими измервания, случайните отклонения взаимно се компенсират и ширината на разпределението на средното намалява **$\sqrt{n}$ пъти**.`,
      },
    ],
    examples: [
      String.raw`На тест средният резултат е **$\mu = 70$** точки със стандартно отклонение **$\sigma = 10$** точки. За интервала от **$60$** до **$90$** точки пресмятаме $z_1 = \frac{60 - 70}{10} =$ **$-1$** и $z_2 = \frac{90 - 70}{10} =$ **$2$**, откъдето дялът е $\Phi(2) - \Phi(-1) \approx 0.9772 - 0.1587 =$ **$81.85\%$**.`,
      String.raw`Хвърляме честна монета **$n = 100$** пъти. Очакваме **$\mu = 50$** ези и **$\sigma = \sqrt{100 \cdot 0.5 \cdot 0.5} = 5$**. Брой между **$45$** и **$55$** е в интервала $\pm 1\sigma$, затова вероятността е около **$68.3\%$**.`,
    ],
    exercises: [
      {
        question: String.raw`Резултатите на тест следват $\mathcal{N}(100, 15^2)$ (средно $100$, стъпка $\sigma = 15$). Какъв дял попадат между $85$ и $115$, и какъв дял са над $130$?`,
        solution: String.raw`Интервалът $[85, 115]$ е точно $[\mu - \sigma, \mu + \sigma]$, затова там попадат около **$68.3\%$**. За **$130$** имаме $z = \frac{130 - 100}{15} =$ **$2$**, тоест над $130$ остава дясната опашка $1 - \Phi(2) \approx 1 - 0.9772 =$ **$2.28\%$**.`,
      },
      {
        question: String.raw`Едно измерване има случайна грешка $\sigma$. Колко независими измервания трябва да усредним, за да стане стандартната грешка на средната стойност $5$ пъти по-малка?`,
        solution: String.raw`Стандартната грешка от $n$ измервания е $\frac{\sigma}{\sqrt{n}}$. От $\frac{\sigma}{\sqrt{n}} = \frac{\sigma}{5}$ следва $\sqrt{n} = 5$, тоест трябват **$n = 25$** измервания.`,
      },
    ],
  },
  en: {
    title: 'Normal Distribution and the Central Limit Theorem',
    history: String.raw`If we measure the heights of a thousand passers-by, most values cluster near the average, fewer are very tall or very short, and heights above **$210\text{ cm}$** are rare. The same symmetric bell curve appears in measurement errors, large exam scores, and sums of many dice rolls. In **1733**, Abraham de Moivre noticed that for many trials the bars of the [[mathematics/combinatorics/probability/random-variables-and-binomial-distribution|binomial distribution]] smooth into this shape. Later Gauss applied it to astronomy and Laplace explained why: whenever an outcome is the sum of many small independent random terms, its distribution tends toward the **normal curve**.`,
    notation: [
      {
        symbol: String.raw`\mu`,
        meaning: String.raw`**Expected value (center)** (Greek letter "mu"): the [[mathematics/arithmetic/rational/percentages-and-means|mean]], directly above which stands the peak of the bell.`,
      },
      {
        symbol: String.raw`\sigma`,
        meaning: String.raw`**Standard deviation** (Greek letter "sigma"): measures how widely values spread around the center $\mu$. Small $\sigma$ yields a narrow curve, large $\sigma$ yields a wide, flat curve.`,
      },
      {
        symbol: String.raw`X \sim \mathcal{N}(\mu, \sigma^2)`,
        meaning: String.raw`**Normal distribution** with mean $\mu$ and variance $\sigma^2$ (the tilde $\sim$ reads "follows").`,
      },
      {
        symbol: String.raw`f(x)`,
        meaning: String.raw`**Density function**: the height of the curve above $x$. Where the curve is taller, outcomes pack together more densely.`,
      },
      {
        symbol: String.raw`P(a \le X \le b)`,
        meaning: String.raw`The probability that $X$ lies between $a$ and $b$: measured by the area under the curve from $a$ to $b$, written as the [[mathematics/analysis/integral/definite-integrals|definite integral]] **$\int_a^b f(x)\,dx$**.`,
      },
      {
        symbol: String.raw`Z = \frac{X - \mu}{\sigma}`,
        meaning: String.raw`**Standardized variable ($z$-score)**: measures how many standard deviations $\sigma$ away $X$ sits from the center $\mu$.`,
      },
      {
        symbol: String.raw`\Phi(z)`,
        meaning: String.raw`**Standard normal CDF** ("capital phi of $z$"): the area completely to the left of $z$ under the standard normal curve centered at **$0$** with step **$1$**.`,
      },
      {
        symbol: String.raw`\overline{X}_n`,
        meaning: String.raw`**Sample mean** of $n$ independent measurements $X_1, \dots, X_n$, divided by $n$.`,
      },
    ],
    axiomsAndDefinitions: String.raw`Four core properties describe the normal distribution:`,
    axiomsList: [
      String.raw`**Probability of an interval**: for any continuous variable, landing on a single exact value has probability zero (**$P(X = x_0) = 0$**), so we compute probabilities on intervals via area under $f(x) \ge 0$, whose total area from $-\infty$ to $\infty$ equals **$1$** (**$100\%$**).`,
      String.raw`**Symmetry and inflection points**: the normal curve is symmetric around its peak **$x = \mu$**, and one step $\sigma$ on either side (**$x = \mu - \sigma$** and **$x = \mu + \sigma$**) has inflection points where curvature changes direction.`,
      String.raw`**Standardization**: setting **$Z = \frac{X - \mu}{\sigma}$** shifts the center to **$0$** and rescales the spread to **$1$**, reducing every normal distribution $\mathcal{N}(\mu, \sigma^2)$ to the single **standard normal distribution $\mathcal{N}(0, 1)$**.`,
      String.raw`**Symmetry of areas**: half the area under the standard curve lies to the left of $0$ (**$\Phi(0) = 0.5$**), and the left tail below $-z$ equals the right tail above $+z$, so **$\Phi(-z) = 1 - \Phi(z)$**.`,
    ],
    theorem: String.raw`For a normal random variable $X \sim \mathcal{N}(\mu, \sigma^2)$, the probability that $X$ falls in $[a, b]$ is given by **$P(a \le X \le b) = \Phi\!\left(\frac{b - \mu}{\sigma}\right) - \Phi\!\left(\frac{a - \mu}{\sigma}\right)$**. By the **Central Limit Theorem**, for a sufficiently large number of independent identically distributed variables with mean $\mu$ and finite variance $\sigma^2$, their standardized sum converges to the standard normal distribution **$\mathcal{N}(0, 1)$**.`,
    proof: [
      {
        step: String.raw`Write the probability $P(a \le X \le b)$ as the integral of the density function $f(x) = \frac{1}{\sigma\sqrt{2\pi}} e^{-\frac{(x-\mu)^2}{2\sigma^2}}$ from $a$ to $b$.`,
        formula: String.raw`P(a \le X \le b) = \int_a^b \frac{1}{\sigma\sqrt{2\pi}} e^{-\frac{(x - \mu)^2}{2\sigma^2}}\,dx`,
        reason: String.raw`Each thin slice of height $f(x)$ and width $dx$ contributes an infinitesimal probability, and the integral adds the area from $a$ to $b$.`,
      },
      {
        step: String.raw`Substitute $z = \frac{x - \mu}{\sigma}$ and express $x$ and $dx$ in terms of $z$.`,
        formula: String.raw`z = \frac{x - \mu}{\sigma} \implies x = \mu + \sigma z \implies dx = \sigma\,dz`,
        reason: String.raw`A small step $dz$ moves $x$ by $\sigma$ times as much, because one unit of $z$ equals one $\sigma$-step on the $x$-axis.`,
      },
      {
        step: String.raw`Translate the integration bounds $a$ and $b$ into the new $z$-scale.`,
        formula: String.raw`x = a \implies z_1 = \frac{a - \mu}{\sigma}, \qquad x = b \implies z_2 = \frac{b - \mu}{\sigma}`,
        reason: String.raw`The numbers $z_1$ and $z_2$ measure how many standard deviations $\sigma$ away from $\mu$ each endpoint sits.`,
      },
      {
        step: String.raw`Plug into the integral and cancel the factor $\sigma$ from $dx = \sigma\,dz$ against $\frac{1}{\sigma}$ in front.`,
        formula: String.raw`P(a \le X \le b) = \int_{z_1}^{z_2} \frac{1}{\sigma\sqrt{2\pi}} e^{-\frac{z^2}{2}} \cdot \sigma\,dz = \int_{z_1}^{z_2} \frac{1}{\sqrt{2\pi}} e^{-\frac{z^2}{2}}\,dz`,
        reason: String.raw`Canceling $\sigma$ shows why stretching the bell wider lowers its peak by the exact same factor, keeping the total area equal to **$1$**.`,
      },
      {
        step: String.raw`The remaining integral is the area under the standard normal curve $\mathcal{N}(0, 1)$ between $z_1$ and $z_2$, which equals $\Phi(z_2) - \Phi(z_1)$.`,
        formula: String.raw`P(a \le X \le b) = \Phi(z_2) - \Phi(z_1) = \Phi\!\left(\frac{b - \mu}{\sigma}\right) - \Phi\!\left(\frac{a - \mu}{\sigma}\right)`,
        reason: String.raw`For many independent terms, middle sums arise in vastly more combinations (positive and negative deviations balance out), and the limiting density takes the Gaussian form $e^{-z^2/2}$.`,
      },
    ],
    keyProperties: [
      {
        title: 'The 68 - 95 - 99.7 rule',
        formula: String.raw`P(|X - \mu| \le k\sigma) \approx 68.3\%\,(k=1), \quad 95.4\%\,(k=2), \quad 99.7\%\,(k=3)`,
        text: String.raw`About **$68.3\%$** of values lie within **$1$** step $\sigma$ of the mean, **$95.4\%$** within **$2$** steps, and **$99.7\%$** within **$3$** steps.`,
      },
      {
        title: 'Using a positive-only z table',
        formula: String.raw`\Phi(-z) = 1 - \Phi(z), \qquad P(|Z| \le z) = 2\Phi(z) - 1`,
        text: String.raw`By symmetry around zero, no negative-value table is needed: the area left of $-1$ equals $1 - \Phi(1)$.`,
      },
      {
        title: 'Normal approximation to the binomial distribution',
        formula: String.raw`B(n, p) \approx \mathcal{N}\big(np,\, np(1 - p)\big) \quad \text{when } np \ge 10,\, n(1-p) \ge 10`,
        text: String.raw`For many trials (such as **$100$** coin tosses), the binomial distribution is accurately approximated by the normal curve centered at $np$ with step $\sqrt{np(1-p)}$.`,
      },
      {
        title: 'Precision of the sample mean',
        formula: String.raw`\overline{X}_n \approx \mathcal{N}\!\left(\mu,\, \frac{\sigma^2}{n}\right), \qquad \text{standard error} = \frac{\sigma}{\sqrt{n}}`,
        text: String.raw`Averaging $n$ independent measurements cancels random fluctuations and narrows the distribution of the mean by a factor of **$\sqrt{n}$**.`,
      },
    ],
    examples: [
      String.raw`Exam scores follow $\mathcal{N}(70, 10^2)$ (**$\mu = 70$**, **$\sigma = 10$**). For scores between **$60$** and **$90$**, compute $z_1 = \frac{60 - 70}{10} =$ **$-1$** and $z_2 = \frac{90 - 70}{10} =$ **$2$**, giving $\Phi(2) - \Phi(-1) \approx 0.9772 - 0.1587 =$ **$81.85\%$**.`,
      String.raw`Flip a fair coin **$n = 100$** times. We expect **$\mu = 50$** heads with **$\sigma = \sqrt{100 \cdot 0.5 \cdot 0.5} = 5$**. Counts between **$45$** and **$55$** lie within $\pm 1\sigma$, giving probability about **$68.3\%$**.`,
    ],
    exercises: [
      {
        question: String.raw`Test scores follow $\mathcal{N}(100, 15^2)$ (mean $100$, step $\sigma = 15$). Roughly what share of scores lie between $85$ and $115$, and what share exceed $130$?`,
        solution: String.raw`The range $[85, 115]$ is exactly $[\mu - \sigma, \mu + \sigma]$, holding about **$68.3\%$**. For **$130$**, $z = \frac{130 - 100}{15} =$ **$2$**, leaving the right tail $1 - \Phi(2) \approx 1 - 0.9772 =$ **$2.28\%$**.`,
      },
      {
        question: String.raw`A single measurement has random error $\sigma$. How many independent measurements must we average to reduce the standard error of the mean by a factor of $5$?`,
        solution: String.raw`The standard error of an $n$-reading mean is $\frac{\sigma}{\sqrt{n}}$. Setting $\frac{\sigma}{\sqrt{n}} = \frac{\sigma}{5}$ gives $\sqrt{n} = 5$, so we need **$n = 25$** readings.`,
      },
    ],
  },
  interactive: {
    type: 'normal-lab',
    title: {
      bg: 'Нормална крива N(μ, σ²) и защрихована вероятност P(z₁ ≤ Z ≤ z₂)',
      en: 'Normal bell curve N(μ, σ²) and shaded probability P(z₁ ≤ Z ≤ z₂)',
    },
    intro: {
      bg: String.raw`Избери границите $z_1$ и $z_2$ (в крачки от по $\sigma$), за да видиш оцветеното лице под камбаната на Гаус и да провериш на живо правилото $68\text{-}95\text{-}99.7$.`,
      en: String.raw`Adjust standardized bounds $z_1$ and $z_2$ (in $\sigma$-steps) to see the shaded probability area under the Gaussian bell curve and verify the $68\text{-}95\text{-}99.7$ rule live.`,
    },
  },
};
