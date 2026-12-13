// Lesson: Law of Large Numbers, Chebyshev's Inequality, and Descriptive Statistics (BG + EN)
export default {
  meta: {
    id: 'law-of-large-numbers-and-statistics',
    order: 5,
    year: 1867,
    yearLabel: { bg: '1867 г.', en: '1867' },
    figure: { bg: 'Пафнутий Чебишов', en: 'Pafnuty Chebyshev' },
    timelineNote: {
      bg: 'Пафнутий Чебишов доказва универсалното си неравенство и дава кристално кратко доказателство на закона за големите числа.',
      en: 'Pafnuty Chebyshev proves his universal variance inequality, yielding a remarkably concise proof of the Law of Large Numbers.',
    },
    historyImage: {
      wikiTitle: 'Pafnuty_Chebyshev',
      caption: {
        bg: 'Пафнутий Чебишов (1821 - 1894), руски математик, доказал неравенството на Чебишов и закона за големите числа',
        en: 'Pafnuty Chebyshev (1821 - 1894), Russian mathematician who proved Chebyshev’s inequality and the Law of Large Numbers',
      },
    },
    prerequisites: [
      'mathematics/combinatorics/probability/random-variables-and-binomial-distribution',
      'mathematics/combinatorics/probability/normal-distribution-and-central-limit',
    ],
    next: ['mathematics/analysis/functions/functions-and-graphs'],
  },
  bg: {
    title: 'Закон за големите числа, неравенство на Чебишов и статистика',
    history: String.raw`Ако хвърлим честна монета само **$10$** пъти, ези може да се падне **$7$** пъти (**$70\%$**). Но при **$10\,000$** хвърляния относителната честота почти сигурно ще бъде много близо до **$50\%$**. През **1867 г.** Пафнутий Чебишов доказва своето универсално неравенство и дава кратко доказателство на закона за големите числа, което важи независимо от формата на разпределението, достатъчно е [[mathematics/combinatorics/probability/random-variables-and-binomial-distribution|случайната величина]] да има крайна дисперсия.`,
    notation: [
      {
        symbol: String.raw`\overline{x}`,
        meaning: String.raw`**[[mathematics/arithmetic/rational/percentages-and-means|Средно аритметично]]** на $n$ числа: сборът $x_1 + \dots + x_n$, разделен на броя им $n$.`,
      },
      {
        symbol: String.raw`\text{Me}`,
        meaning: String.raw`**Медиана**: средното число в редицата, след като подредим данните по големина (или средното на двете средни при четен брой).`,
      },
      {
        symbol: String.raw`\text{Mo}`,
        meaning: String.raw`**Мода**: стойността, която се среща най-често в набора от данни.`,
      },
      {
        symbol: String.raw`\sigma^2`,
        meaning: String.raw`**Дисперсия** ($\sigma^2 = \operatorname{Var}(X)$): средният квадрат на [[mathematics/arithmetic/integers/absolute-value|отклоненията]] на стойностите от центъра $\mu$.`,
      },
      {
        symbol: String.raw`\sigma`,
        meaning: String.raw`**Стандартно отклонение** ($\sigma = \sqrt{\sigma^2}$): коренът от дисперсията, измерен в същите мерни единици като данните.`,
      },
      {
        symbol: String.raw`E(Y)`,
        meaning: String.raw`**Математическо очакване** на случайната величина $Y$, теоретичната ѝ средна стойност.`,
      },
      {
        symbol: String.raw`\varepsilon`,
        meaning: String.raw`Буквата „епсилон“: означава произволно малък избран толеранс за грешка (например **$0.01$** или **$0.001$**).`,
      },
      {
        symbol: String.raw`\overline{X}_n \xrightarrow{P} \mu`,
        meaning: String.raw`**Сходимост по вероятност**: при увеличаване на $n$ вероятността средната от $n$ опита да се отклони от $\mu$ с повече от $\varepsilon$ клони към **$0$**.`,
      },
    ],
    axiomsAndDefinitions: String.raw`Четири основни твърдения ни водят от описателната статистика към закона за големите числа:`,
    axiomsList: [
      String.raw`**Неравенство на Марков**: за всяка неотрицателна случайна величина ($Y \ge 0$) и положителен праг $t > 0$ важи **$P(Y \ge t) \le \frac{E(Y)}{t}$**. Ако например средната заплата е **$2000\text{ лв.}$** и никой не получава под $0$, най-много половината служители могат да получават **$4000\text{ лв.}$** или повече.`,
      String.raw`**Средно аритметично и медиана**: крайните стойности влияят силно върху средното аритметично $\overline{x}$, докато **медианата $\text{Me}$** се определя от подреждането и остава устойчива на единични резки отклонения.`,
      String.raw`**Дисперсия на средното**: при усредняване на $n$ независими измервания със собствена дисперсия $\sigma^2$, дисперсията на средната стойност $\overline{X}_n$ намалява $n$ пъти: **$\operatorname{Var}(\overline{X}_n) = \frac{\sigma^2}{n}$**.`,
      String.raw`**Универсалност на неравенството на Чебишов**: за да ограничим вероятността от големи отклонения, не е нужно да знаем формата на разпределението, достатъчни са само центърът $\mu$ и стандартното отклонение $\sigma$.`,
    ],
    theorem: String.raw`**Неравенство на Чебишов**: за произволно разпределение с очакване $\mu$ и стандартно отклонение $\sigma > 0$, делът на стойностите на разстояние поне $k\sigma$ от средната не надхвърля **$\frac{1}{k^2}$**, тоест **$P(|X - \mu| \ge k\sigma) \le \frac{1}{k^2}$**. Оттук следва **Законът за големите числа**: при нарастване на броя независими опити $n$ вероятността средната $\overline{X}_n$ да се отклони от $\mu$ с повече от произволно $\varepsilon > 0$ клони към **$0$**.`,
    proof: [
      {
        step: String.raw`За да приложим неравенството на Марков за неотрицателни величини, повдигаме двете страни на условието $|X - \mu| \ge k\sigma$ на квадрат, с което получаваме $Y = (X - \mu)^2 \ge 0$.`,
        formula: String.raw`|X - \mu| \ge k\sigma \iff (X - \mu)^2 \ge k^2 \sigma^2`,
        reason: String.raw`Двете страни са неотрицателни числа, затова повдигането на квадрат запазва еквивалентността на събитията и премахва знаците на разликата.`,
      },
      {
        step: String.raw`Прилагаме неравенството на Марков $P(Y \ge t) \le \frac{E(Y)}{t}$ за величината $Y = (X - \mu)^2$ и прага $t = k^2 \sigma^2$.`,
        formula: String.raw`P\big((X - \mu)^2 \ge k^2 \sigma^2\big) \le \frac{E\big((X - \mu)^2\big)}{k^2 \sigma^2}`,
        reason: String.raw`Ако стойностите с $Y \ge t$ се срещаха по-често от $\frac{E(Y)}{t}$, техният принос сам би надхвърлил общото очакване $E(Y)$.`,
      },
      {
        step: String.raw`Забелязваме, че числителят $E\big((X - \mu)^2\big)$ по дефиниция е дисперсията $\sigma^2$, и съкращаваме $\sigma^2$ в числителя и знаменателя.`,
        formula: String.raw`P(|X - \mu| \ge k\sigma) \le \frac{\sigma^2}{k^2 \sigma^2} = \frac{1}{k^2}`,
        reason: String.raw`Съкращаването на $\sigma^2$ дава оценката **$\frac{1}{k^2}$**, която не зависи от конкретния вид на разпределението.`,
      },
      {
        step: String.raw`Прилагаме неравенството на Чебишов към средната стойност $\overline{X}_n$ на $n$ независими измервания, която има очакване $\mu$ и дисперсия $\frac{\sigma^2}{n}$.`,
        formula: String.raw`P(|\overline{X}_n - \mu| \ge \varepsilon) \le \frac{\operatorname{Var}(\overline{X}_n)}{\varepsilon^2} = \frac{\sigma^2}{n \varepsilon^2}`,
        reason: String.raw`Задаваме прага $\varepsilon = k \cdot \frac{\sigma}{\sqrt{n}}$, откъдето $\frac{1}{k^2} = \frac{\sigma^2}{n \varepsilon^2}$.`,
      },
      {
        step: String.raw`Фиксираме произволен малък толеранс $\varepsilon > 0$ и правим граничен преход при $n \to \infty$.`,
        formula: String.raw`0 \le P(|\overline{X}_n - \mu| \ge \varepsilon) \le \frac{\sigma^2}{n \varepsilon^2} \xrightarrow{n \to \infty} 0`,
        reason: String.raw`Тъй като $\sigma^2$ и $\varepsilon^2$ са постоянни, а $n$ в знаменателя расте неограничено, дробта клони към **$0$**, с което Законът за големите числа е доказан.`,
      },
    ],
    keyProperties: [
      {
        title: 'Оценка независимо от формата на данните',
        formula: String.raw`P(|X - \mu| < k\sigma) \ge 1 - \frac{1}{k^2}`,
        text: String.raw`При **$k = 2$** поне $1 - \frac{1}{4} =$ **$75\%$** от стойностите лежат на до $2\sigma$ от средната, а при **$k = 3$**, поне $1 - \frac{1}{9} \approx$ **$88.9\%$**, независимо от вида на разпределението.`,
      },
      {
        title: 'Сравнение с нормалната крива',
        formula: String.raw`\text{Чебишов }(k=2): \ge 75\% \qquad \text{Нормално }(k=2): \approx 95.4\%`,
        text: String.raw`Неравенството на Чебишов дава по-ниска граница от [[mathematics/combinatorics/probability/normal-distribution-and-central-limit|нормалната крива]], защото гарантира резултата дори при силно асиметрични данни.`,
      },
      {
        title: 'Сходимост на относителната честота',
        formula: String.raw`P\left(\left|\frac{S_n}{n} - p\right| \ge \varepsilon\right) \le \frac{p(1 - p)}{n \varepsilon^2} \le \frac{1}{4 n \varepsilon^2}`,
        text: String.raw`Тъй като $p(1 - p)$ никога не надхвърля **$\frac{1}{4}$**, при достатъчно голям брой опити $n$ наблюдаваната честота на успехите се доближава произволно близо до теоретичната вероятност $p$.`,
      },
      {
        title: 'Алгебрична формула за дисперсия',
        formula: String.raw`\operatorname{Var}(X) = E(X^2) - [E(X)]^2`,
        text: String.raw`Дисперсията е равна на средното на квадратите минус квадрата на средната стойност.`,
      },
    ],
    examples: [
      String.raw`Имаме пет оценки: **$4, 6, 8, 10, 12$**. Средното аритметично е **$\overline{x} = 8$**, медианата също е **$8$**. Отклоненията са $-4, -2, 0, 2, 4$, а квадратите им $16, 4, 0, 4, 16$ дават дисперсия **$s^2 = \frac{40}{5} = 8$** и стандартно отклонение **$s = \sqrt{8} \approx 2.83$**.`,
      String.raw`За неизвестно разпределение със средна стойност **$\mu = 50$** и **$\sigma = 4$**, неравенството на Чебишов при **$k = 3$** гарантира, че поне $1 - \frac{1}{9} \approx$ **$88.9\%$** от стойностите лежат между $50 - 12 =$ **$38$** и $50 + 12 =$ **$62$**.`,
    ],
    exercises: [
      {
        question: String.raw`Колко най-малко хвърляния на монета гарантират по Чебишов, че шансът делът на ези да се отклони от $0.5$ с поне $0.05$ е най-много $0.1$ ($10\%$)?`,
        solution: String.raw`Заместваме **$\varepsilon = 0.05$** в оценката $\frac{1}{4 n \varepsilon^2} \le 0.1$: получаваме $4 \cdot n \cdot 0.0025 \ge 10$, тоест $0.01 n \ge 10$ и **$n \ge 1000$** хвърляния.`,
      },
      {
        question: String.raw`Какъв минимален процент от стойностите гарантирано лежат между $\mu - 2.5\sigma$ и $\mu + 2.5\sigma$ за произволно разпределение?`,
        solution: String.raw`Заместваме **$k = 2.5$** във формулата $1 - \frac{1}{k^2}$: $1 - \frac{1}{6.25} = 1 - 0.16 =$ **$0.84$**, тоест поне **$84\%$**.`,
      },
    ],
  },
  en: {
    title: 'Law of Large Numbers, Chebyshev’s Inequality, and Statistics',
    history: String.raw`Flip a fair coin just **$10$** times and **$7$** heads (**$70\%$**) is unsurprising. Flip it **$10\,000$** times and the relative frequency almost certainly settles tightly around **$50\%$**. In **1867**, Pafnuty Chebyshev proved his universal inequality and gave a concise proof of the Law of Large Numbers that holds regardless of the shape of the distribution, provided the [[mathematics/combinatorics/probability/random-variables-and-binomial-distribution|random variable]] has finite variance.`,
    notation: [
      {
        symbol: String.raw`\overline{x}`,
        meaning: String.raw`**[[mathematics/arithmetic/rational/percentages-and-means|Arithmetic mean]]** of $n$ numbers: the sum $x_1 + \dots + x_n$ divided by $n$.`,
      },
      {
        symbol: String.raw`\text{Me}`,
        meaning: String.raw`**Median**: the middle number once values are sorted in order (or the average of the two middle values when $n$ is even).`,
      },
      {
        symbol: String.raw`\text{Mo}`,
        meaning: String.raw`**Mode**: the value that occurs most frequently in the dataset.`,
      },
      {
        symbol: String.raw`\sigma^2`,
        meaning: String.raw`**Variance** ($\sigma^2 = \operatorname{Var}(X)$): the average squared [[mathematics/arithmetic/integers/absolute-value|distance]] from the mean $\mu$.`,
      },
      {
        symbol: String.raw`\sigma`,
        meaning: String.raw`**Standard deviation** ($\sigma = \sqrt{\sigma^2}$): the square root of variance, expressed in the same units as the data.`,
      },
      {
        symbol: String.raw`E(Y)`,
        meaning: String.raw`**Expected value** of random variable $Y$, its theoretical long-run average.`,
      },
      {
        symbol: String.raw`\varepsilon`,
        meaning: String.raw`Greek letter "epsilon": denotes an arbitrarily small chosen error tolerance (such as **$0.01$** or **$0.001$**).`,
      },
      {
        symbol: String.raw`\overline{X}_n \xrightarrow{P} \mu`,
        meaning: String.raw`**Convergence in probability**: as $n$ increases, the probability that the sample mean misses $\mu$ by more than $\varepsilon$ approaches **$0$**.`,
      },
    ],
    axiomsAndDefinitions: String.raw`Four core statements lead from descriptive statistics to the Law of Large Numbers:`,
    axiomsList: [
      String.raw`**Markov’s inequality**: for any nonnegative random variable ($Y \ge 0$) and threshold $t > 0$, **$P(Y \ge t) \le \frac{E(Y)}{t}$**. For example, if average salary is **$2000$ dollars** and nobody earns negative pay, at most half the staff can earn **$4000$ dollars** or more.`,
      String.raw`**Mean vs. median**: extreme outliers pull the arithmetic mean $\overline{x}$ strongly, whereas the **median $\text{Me}$** depends only on rank order and resists single extreme values.`,
      String.raw`**Variance of the sample mean**: when averaging $n$ independent measurements each with variance $\sigma^2$, the variance of the mean $\overline{X}_n$ drops by a factor of $n$: **$\operatorname{Var}(\overline{X}_n) = \frac{\sigma^2}{n}$**.`,
      String.raw`**Shape-free reach of Chebyshev’s bound**: to bound large deviations, we do not need the shape of the distribution, only its mean $\mu$ and standard deviation $\sigma$.`,
    ],
    theorem: String.raw`**Chebyshev’s Inequality**: for any distribution with mean $\mu$ and standard deviation $\sigma > 0$, the share of values lying at least $k\sigma$ away from the mean never exceeds **$\frac{1}{k^2}$**, so **$P(|X - \mu| \ge k\sigma) \le \frac{1}{k^2}$**. From this follows the **Weak Law of Large Numbers**: as the number of independent trials $n$ grows, the probability that $\overline{X}_n$ differs from $\mu$ by more than any $\varepsilon > 0$ converges to **$0$**.`,
    proof: [
      {
        step: String.raw`To apply Markov’s inequality for nonnegative variables, square both sides of $|X - \mu| \ge k\sigma$, defining $Y = (X - \mu)^2 \ge 0$.`,
        formula: String.raw`|X - \mu| \ge k\sigma \iff (X - \mu)^2 \ge k^2 \sigma^2`,
        reason: String.raw`Both sides are nonnegative, so squaring preserves the exact same event while removing absolute-value signs.`,
      },
      {
        step: String.raw`Apply Markov’s inequality $P(Y \ge t) \le \frac{E(Y)}{t}$ to $Y = (X - \mu)^2$ with threshold $t = k^2 \sigma^2$.`,
        formula: String.raw`P\big((X - \mu)^2 \ge k^2 \sigma^2\big) \le \frac{E\big((X - \mu)^2\big)}{k^2 \sigma^2}`,
        reason: String.raw`If values with $Y \ge t$ occurred more often than $\frac{E(Y)}{t}$, their contribution alone would exceed the overall mean $E(Y)$.`,
      },
      {
        step: String.raw`Recognize that the numerator $E\big((X - \mu)^2\big)$ is the definition of variance $\sigma^2$, and cancel $\sigma^2$ top and bottom.`,
        formula: String.raw`P(|X - \mu| \ge k\sigma) \le \frac{\sigma^2}{k^2 \sigma^2} = \frac{1}{k^2}`,
        reason: String.raw`Canceling $\sigma^2$ yields the bound **$\frac{1}{k^2}$**, independent of the distribution’s specific shape.`,
      },
      {
        step: String.raw`Apply Chebyshev’s inequality to the sample mean $\overline{X}_n$ of $n$ independent measurements, which has mean $\mu$ and variance $\frac{\sigma^2}{n}$.`,
        formula: String.raw`P(|\overline{X}_n - \mu| \ge \varepsilon) \le \frac{\operatorname{Var}(\overline{X}_n)}{\varepsilon^2} = \frac{\sigma^2}{n \varepsilon^2}`,
        reason: String.raw`Setting $\varepsilon = k \cdot \frac{\sigma}{\sqrt{n}}$ turns $\frac{1}{k^2}$ directly into $\frac{\sigma^2}{n \varepsilon^2}$.`,
      },
      {
        step: String.raw`Fix any tolerance $\varepsilon > 0$ and take the limit as $n \to \infty$.`,
        formula: String.raw`0 \le P(|\overline{X}_n - \mu| \ge \varepsilon) \le \frac{\sigma^2}{n \varepsilon^2} \xrightarrow{n \to \infty} 0`,
        reason: String.raw`Since $\sigma^2$ and $\varepsilon^2$ are constant while $n$ grows without bound, the fraction shrinks to **$0$**, proving the Law of Large Numbers.`,
      },
    ],
    keyProperties: [
      {
        title: 'Shape-free guarantee',
        formula: String.raw`P(|X - \mu| < k\sigma) \ge 1 - \frac{1}{k^2}`,
        text: String.raw`At **$k = 2$**, at least **$75\%$** of values lie within $2\sigma$ of the mean, at **$k = 3$**, at least **$88.9\%$**, regardless of skewness.`,
      },
      {
        title: 'Comparison with the normal curve',
        formula: String.raw`\text{Chebyshev }(k=2): \ge 75\% \qquad \text{Normal }(k=2): \approx 95.4\%`,
        text: String.raw`Chebyshev gives a more conservative bound than the [[mathematics/combinatorics/probability/normal-distribution-and-central-limit|normal curve]] because it must hold even for strongly skewed distributions.`,
      },
      {
        title: 'Convergence of relative frequency',
        formula: String.raw`P\left(\left|\frac{S_n}{n} - p\right| \ge \varepsilon\right) \le \frac{p(1 - p)}{n \varepsilon^2} \le \frac{1}{4 n \varepsilon^2}`,
        text: String.raw`Because $p(1 - p)$ never exceeds **$\frac{1}{4}$**, for large enough $n$ the observed success rate approaches the theoretical probability $p$.`,
      },
      {
        title: 'Algebraic variance formula',
        formula: String.raw`\operatorname{Var}(X) = E(X^2) - [E(X)]^2`,
        text: String.raw`Variance equals the mean of the squares minus the square of the mean.`,
      },
    ],
    examples: [
      String.raw`Take five scores: **$4, 6, 8, 10, 12$**. Both the mean and median equal **$8$**. Deviations from $8$ are $-4, -2, 0, 2, 4$, whose squares $16, 4, 0, 4, 16$ give variance **$s^2 = \frac{40}{5} = 8$** and standard deviation **$s = \sqrt{8} \approx 2.83$**.`,
      String.raw`For an unknown distribution with mean **$\mu = 50$** and **$\sigma = 4$**, setting **$k = 3$** in Chebyshev’s bound guarantees at least $1 - \frac{1}{9} \approx$ **$88.9\%$** of values lie between **$38$** and **$62$**.`,
    ],
    exercises: [
      {
        question: String.raw`By Chebyshev’s bound, how many coin tosses guarantee that the chance of missing $0.5$ by $0.05$ or more is at most $0.1$ ($10\%$)?`,
        solution: String.raw`Plugging **$\varepsilon = 0.05$** into $\frac{1}{4 n \varepsilon^2} \le 0.1$ gives $0.01 n \ge 10$, so **$n \ge 1000$** tosses.`,
      },
      {
        question: String.raw`What minimum share of values must fall inside $[\mu - 2.5\sigma, \mu + 2.5\sigma]$ for any distribution?`,
        solution: String.raw`With **$k = 2.5$**, $1 - \frac{1}{k^2} = 1 - \frac{1}{6.25} =$ **$0.84$**, or at least **$84\%$**.`,
      },
    ],
  },
  interactive: {
    type: 'chebyshev-lab',
    title: {
      bg: 'Закон за големите числа: сходимост на честотата и коридор на Чебишов',
      en: 'Law of Large Numbers: running frequency and Chebyshev corridor',
    },
    intro: {
      bg: String.raw`Задай истинската вероятност $p$, броя опити $N$ и крачките $k$, за да видиш как реалната честота се прибира в стесняващия се коридор $p \pm k\sqrt{\frac{p(1-p)}{n}}$.`,
      en: String.raw`Adjust true probability $p$, trial count $N$, and step multiplier $k$ to watch empirical frequency settle inside the narrowing corridor $p \pm k\sqrt{\frac{p(1-p)}{n}}$.`,
    },
  },
};
