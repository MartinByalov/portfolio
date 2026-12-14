export default {
  meta: {
    id: 'poisson-distribution-and-rare-events',
    order: 7,
    year: 1837,
    mathematician: { bg: 'Симеон Дени Поасон', en: 'Siméon Denis Poisson' },
    historyImage: {
      wikiTitle: 'Siméon_Denis_Poisson',
      caption: {
        bg: 'Симеон Дени Поасон (1781 - 1840), извел граничния закон за редките събития в монографията си през 1837 г.',
        en: 'Siméon Denis Poisson (1781 - 1840), who derived the limit law of rare events in his 1837 monograph.',
      },
    },
    prerequisites: [
      'mathematics/combinatorics/probability/random-variables-and-binomial-distribution',
      'mathematics/analysis/functions/limits-and-continuity',
    ],
    next: [],
  },
  bg: {
    title: 'Поасоново разпределение и закон за редките събития',
    history: String.raw`Колко обаждания ще постъпят в спешен център за един час, колко фотона ще ударят сензор за секунда или колко радиоактивни разпада ще настъпят за минута? Всеки отделен опит има нищожен шанс $p$, но опитите $n$ са огромни. През **$1837$ г.** френският математик **Симеон Дени Поасон** доказва, че когато $n \to \infty$ и $p \to 0$ при постоянно средно $\lambda = np$, биномното разпределение се опростява до един универсален закон: **Поасоновото разпределение**. Днес то е основа на теорията на опашките, физиката на частиците и телекомуникациите.`,
    notation: [
      {
        symbol: String.raw`X \sim \operatorname{Pois}(\lambda)`,
        meaning: String.raw`**Поасонова случайна величина**: брои независими редки събития в интервал със средна честота $\lambda > 0$.`,
      },
      {
        symbol: String.raw`P(X = k) = \frac{\lambda^k e^{-\lambda}}{k!}`,
        meaning: String.raw`**Вероятност за точно $k$ събития**: зависи единствено от средния брой $\lambda$ и факториела $k!$.`,
      },
      {
        symbol: String.raw`\mathbb{E}[X] = \operatorname{Var}(X) = \lambda`,
        meaning: String.raw`**Равенство на средно и дисперсия**: отличителен белег на поасоновия процес, където $\sigma = \sqrt{\lambda}$.`,
      },
      {
        symbol: String.raw`\lambda = np`,
        meaning: String.raw`**Граница на редките събития**: произведението от много опити $n$ и малка вероятност $p$ остава крайно.`,
      },
    ],
    axiomsAndDefinitions: String.raw`Моделираме брой събития в интервал от време или пространство при три условия за поасонов поток:`,
    axiomsList: [
      String.raw`**Независимост на интервалите**: броят събития в непресичащи се интервали не си влияе взаимно.`,
      String.raw`**Постоянна средна честота $\lambda$**: вероятността за едно събитие в много кратък подинтервал $\Delta t$ е приблизително $\lambda \Delta t$.`,
      String.raw`**Липса на едновременни удари**: вероятността за две или повече събития в един и същ миг $\Delta t$ е пренебрежимо малка.`,
      String.raw`**Нормираност чрез реда на $e^\lambda$**: сборът на всички вероятности е **$\sum_{k=0}^{\infty} \frac{\lambda^k e^{-\lambda}}{k!} = e^{-\lambda}\cdot e^\lambda = 1$**.`,
    ],
    theorem: String.raw`**Гранична теорема на Поасон (закон за редките събития)**: ако $X_n \sim \operatorname{Bin}(n, p_n)$ е [[mathematics/combinatorics/probability/random-variables-and-binomial-distribution|биномна случайна величина]] с $n \to \infty$ и $p_n = \frac{\lambda}{n}$ за фиксирано $\lambda > 0$, то за всяко цяло $k \ge 0$ важи **$\lim_{n \to \infty} \binom{n}{k} p_n^k (1 - p_n)^{n-k} = \frac{\lambda^k e^{-\lambda}}{k!}$**.`,
    proof: [
      {
        step: String.raw`**Стъпка 1 (Заместване $p_n = \lambda / n$ в биномната формула)**: разписваме биномния коефициент $\binom{n}{k}$.`,
        formula: String.raw`P(X_n = k) = \frac{n(n - 1)\cdots(n - k + 1)}{k!} \left(\frac{\lambda}{n}\right)^k \left(1 - \frac{\lambda}{n}\right)^{n - k}`,
        reason: String.raw`Точно $k$ множителя в числителя се съпоставят с $n^k$ в знаменателя.`,
      },
      {
        step: String.raw`**Стъпка 2 (Прегрупиране по фактори)**: отделяме константата $\frac{\lambda^k}{k!}$ и трите множителя, зависещи от $n$.`,
        formula: String.raw`P(X_n = k) = \frac{\lambda^k}{k!} \cdot \left(1 \cdot \left(1 - \frac{1}{n}\right)\cdots\left(1 - \frac{k - 1}{n}\right)\right) \cdot \left(1 - \frac{\lambda}{n}\right)^n \cdot \left(1 - \frac{\lambda}{n}\right)^{-k}`,
        reason: String.raw`Така можем да вземем границата на всеки фактор поотделно.`,
      },
      {
        step: String.raw`**Стъпка 3 (Граница на крайните произведения)**: за фиксирано $k$, при $n \to \infty$ всяка от $k$ дроби $\frac{j}{n}$ и $\frac{\lambda}{n}$ клони към $0$.`,
        formula: String.raw`\lim_{n\to\infty}\prod_{j=0}^{k-1}\left(1 - \frac{j}{n}\right) = 1,\qquad \lim_{n\to\infty}\left(1 - \frac{\lambda}{n}\right)^{-k} = 1`,
        reason: String.raw`Броят на множителите $k$ е фиксиран и не расте с $n$.`,
      },
      {
        step: String.raw`**Стъпка 4 (Забележителна граница за $e^{-\lambda}$)**: средният множител дава точно експонентата.`,
        formula: String.raw`\lim_{n\to\infty}\left(1 - \frac{\lambda}{n}\right)^n = e^{-\lambda} \implies \lim_{n\to\infty} P(X_n = k) = \frac{\lambda^k e^{-\lambda}}{k!}`,
        reason: String.raw`Произведението на границите доказва Поасоновия закон за редките събития.`,
      },
    ],
    keyProperties: [
      {
        title: 'Сбор на независими поасонови величини',
        formula: String.raw`X \sim \operatorname{Pois}(\lambda_1),\ Y \sim \operatorname{Pois}(\lambda_2) \implies X + Y \sim \operatorname{Pois}(\lambda_1 + \lambda_2)`,
        text: String.raw`Ако два независими потока пристигат със скорости $\lambda_1$ и $\lambda_2$, общият поток е отново поасонов със скорост $\lambda_1 + \lambda_2$.`,
      },
      {
        title: 'Рекурентна връзка между съседни вероятности',
        formula: String.raw`P(X = k + 1) = \frac{\lambda}{k + 1} P(X = k)`,
        text: String.raw`Вероятностите растат до $k = \lfloor \lambda \rfloor$ и след това намаляват бързо заради факториела в знаменателя.`,
      },
      {
        title: 'Шанс за нула събития',
        formula: String.raw`P(X = 0) = e^{-\lambda}`,
        text: String.raw`При средно $\lambda = 1$ събитие на интервал, вероятността да не се случи нито едно е точно $e^{-1} \approx 36.8\%$.`,
      },
      {
        title: 'Приближение към нормалното при голямо λ',
        formula: String.raw`\lambda \gg 1 \implies \operatorname{Pois}(\lambda) \approx \mathcal{N}(\lambda, \lambda)`,
        text: String.raw`Когато $\lambda$ е голямо (например $\lambda \ge 20$), поасоновата хистограма става почти симетрична камбана.`,
      },
    ],
    examples: [
      String.raw`**Обаждания в кол център ($\lambda = 3$ на час)**: вероятността да няма нито едно обаждане е $P(X = 0) = e^{-3} \approx$ **$0.0498$** ($5\%$), а за точно $3$ обаждания е $P(X = 3) = \frac{3^3 e^{-3}}{6} = 4.5 e^{-3} \approx$ **$0.2240$** ($22.4\%$).`,
      String.raw`**Сравнение с биномно разпределение**: при $n = 100$ билета и шанс за печеливш $p = 0.02$ имаме $\lambda = np = 2$. Поасоновото приближение дава $P(X = 0) \approx e^{-2} \approx 0.1353$, докато точното биномно е $(0.98)^{100} \approx$ **$0.1326$** (разлика под $0.003$).`,
    ],
    exercises: [
      {
        question: String.raw`Уеб сървър получава средно $\lambda = 4$ грешки на ден по закон на Поасон. Каква е вероятността в даден ден да има точно $2$ грешки?`,
        solution: String.raw`Заместваме $\lambda = 4$ и $k = 2$: $P(X = 2) = \frac{4^2 e^{-4}}{2!} = \frac{16}{2}e^{-4} =$ **$8e^{-4} \approx 0.1465$** ($14.65\%$).`,
      },
      {
        question: String.raw`Ако $X \sim \operatorname{Pois}(2)$ и $Y \sim \operatorname{Pois}(3)$ са независими, какви са средната стойност и дисперсията на $Z = X + Y$?`,
        solution: String.raw`Понеже сборът на независими поасонови величини е $Z \sim \operatorname{Pois}(2 + 3) = \operatorname{Pois}(5)$, имаме **$\mathbb{E}[Z] = 5$** и **$\operatorname{Var}(Z) = 5$**.`,
      },
    ],
  },
  en: {
    title: 'Poisson Distribution & Law of Rare Events',
    history: String.raw`How many calls reach an emergency desk in one hour, how many photons strike a detector per second, or how many radioactive decays occur per minute? Each individual trial has a tiny chance $p$, yet the number of trials $n$ is huge. In **$1837$**, the French mathematician **Siméon Denis Poisson** proved that as $n \to \infty$ and $p \to 0$ with constant mean $\lambda = np$, the binomial distribution simplifies to a universal law: the **Poisson distribution**. Today it underpins queueing theory, particle physics, and telecommunications.`,
    notation: [
      {
        symbol: String.raw`X \sim \operatorname{Pois}(\lambda)`,
        meaning: String.raw`**Poisson random variable**: counts independent rare events in an interval at average rate $\lambda > 0$.`,
      },
      {
        symbol: String.raw`P(X = k) = \frac{\lambda^k e^{-\lambda}}{k!}`,
        meaning: String.raw`**Probability of exactly $k$ events**: depends solely on the average count $\lambda$ and factorial $k!$.`,
      },
      {
        symbol: String.raw`\mathbb{E}[X] = \operatorname{Var}(X) = \lambda`,
        meaning: String.raw`**Mean equals variance**: hallmark of a Poisson process, with standard deviation $\sigma = \sqrt{\lambda}$.`,
      },
      {
        symbol: String.raw`\lambda = np`,
        meaning: String.raw`**Rare-event scaling**: product of many trials $n$ and small probability $p$ held finite.`,
      },
    ],
    axiomsAndDefinitions: String.raw`We model event counts in a fixed interval of time or space under three Poisson-process assumptions:`,
    axiomsList: [
      String.raw`**Independent intervals**: counts in disjoint intervals do not influence one another.`,
      String.raw`**Constant rate $\lambda$**: the probability of one event in a very short slice $\Delta t$ is approximately $\lambda \Delta t$.`,
      String.raw`**No simultaneous arrivals**: the probability of two or more events in the exact same instant $\Delta t$ is negligible.`,
      String.raw`**Normalization via the series of $e^\lambda$**: total probability sums to **$\sum_{k=0}^{\infty} \frac{\lambda^k e^{-\lambda}}{k!} = e^{-\lambda}\cdot e^\lambda = 1$**.`,
    ],
    theorem: String.raw`**Poisson Limit Theorem (Law of Rare Events)**: if $X_n \sim \operatorname{Bin}(n, p_n)$ is a [[mathematics/combinatorics/probability/random-variables-and-binomial-distribution|binomial random variable]] with $n \to \infty$ and $p_n = \frac{\lambda}{n}$ for fixed $\lambda > 0$, then for every integer $k \ge 0$, **$\lim_{n \to \infty} \binom{n}{k} p_n^k (1 - p_n)^{n-k} = \frac{\lambda^k e^{-\lambda}}{k!}$**.`,
    proof: [
      {
        step: String.raw`**Step 1 (Substitute $p_n = \lambda / n$ into the binomial PMF)**: expand the binomial coefficient $\binom{n}{k}$.`,
        formula: String.raw`P(X_n = k) = \frac{n(n - 1)\cdots(n - k + 1)}{k!} \left(\frac{\lambda}{n}\right)^k \left(1 - \frac{\lambda}{n}\right)^{n - k}`,
        reason: String.raw`Exactly $k$ numerator factors pair with the $n^k$ in the denominator.`,
      },
      {
        step: String.raw`**Step 2 (Group into separate factors)**: isolate the constant $\frac{\lambda^k}{k!}$ and the three $n$-dependent factors.`,
        formula: String.raw`P(X_n = k) = \frac{\lambda^k}{k!} \cdot \left(1 \cdot \left(1 - \frac{1}{n}\right)\cdots\left(1 - \frac{k - 1}{n}\right)\right) \cdot \left(1 - \frac{\lambda}{n}\right)^n \cdot \left(1 - \frac{\lambda}{n}\right)^{-k}`,
        reason: String.raw`Each factor now has a clean elementary limit as $n \to \infty$.`,
      },
      {
        step: String.raw`**Step 3 (Limits of the finite products)**: for fixed $k$, every fraction $\frac{j}{n}$ and $\frac{\lambda}{n}$ vanishes as $n \to \infty$.`,
        formula: String.raw`\lim_{n\to\infty}\prod_{j=0}^{k-1}\left(1 - \frac{j}{n}\right) = 1,\qquad \lim_{n\to\infty}\left(1 - \frac{\lambda}{n}\right)^{-k} = 1`,
        reason: String.raw`Because $k$ is fixed, the finite product of terms approaching $1$ equals $1$.`,
      },
      {
        step: String.raw`**Step 4 (Exponential limit for $e^{-\lambda}$)**: the middle factor produces the exponential decay.`,
        formula: String.raw`\lim_{n\to\infty}\left(1 - \frac{\lambda}{n}\right)^n = e^{-\lambda} \implies \lim_{n\to\infty} P(X_n = k) = \frac{\lambda^k e^{-\lambda}}{k!}`,
        reason: String.raw`Multiplying the limits proves Poisson’s law of rare events.`,
      },
    ],
    keyProperties: [
      {
        title: 'Sum of independent Poisson variables',
        formula: String.raw`X \sim \operatorname{Pois}(\lambda_1),\ Y \sim \operatorname{Pois}(\lambda_2) \implies X + Y \sim \operatorname{Pois}(\lambda_1 + \lambda_2)`,
        text: String.raw`Merging two independent arrival streams of rates $\lambda_1$ and $\lambda_2$ yields a Poisson stream of rate $\lambda_1 + \lambda_2$.`,
      },
      {
        title: 'Adjacent probability recurrence',
        formula: String.raw`P(X = k + 1) = \frac{\lambda}{k + 1} P(X = k)`,
        text: String.raw`Probabilities climb until $k = \lfloor \lambda \rfloor$ and then decay rapidly due to the factorial denominator.`,
      },
      {
        title: 'Zero-event probability',
        formula: String.raw`P(X = 0) = e^{-\lambda}`,
        text: String.raw`With an average of $\lambda = 1$ event per interval, the chance of seeing zero events is $e^{-1} \approx 36.8\%$.`,
      },
      {
        title: 'Normal approximation for large λ',
        formula: String.raw`\lambda \gg 1 \implies \operatorname{Pois}(\lambda) \approx \mathcal{N}(\lambda, \lambda)`,
        text: String.raw`When $\lambda$ is large (such as $\lambda \ge 20$), the Poisson histogram closely resembles a symmetric bell curve.`,
      },
    ],
    examples: [
      String.raw`**Call-center arrivals ($\lambda = 3$ per hour)**: the chance of zero calls is $P(X = 0) = e^{-3} \approx$ **$0.0498$** ($5\%$), while exactly $3$ calls occurs with $P(X = 3) = \frac{27 e^{-3}}{6} \approx$ **$0.2240$** ($22.4\%$).`,
      String.raw`**Binomial comparison**: for $n = 100$ tickets and win chance $p = 0.02$, we have $\lambda = np = 2$. Poisson gives $P(X = 0) \approx e^{-2} \approx 0.1353$ compared with exact binomial $(0.98)^{100} \approx$ **$0.1326$** (error under $0.003$).`,
    ],
    exercises: [
      {
        question: String.raw`A web server logs an average of $\lambda = 4$ errors per day following a Poisson law. What is the probability of observing exactly $2$ errors on a given day?`,
        solution: String.raw`Substituting $\lambda = 4$ and $k = 2$ gives $P(X = 2) = \frac{4^2 e^{-4}}{2!} =$ **$8e^{-4} \approx 0.1465$** ($14.65\%$).`,
      },
      {
        question: String.raw`If $X \sim \operatorname{Pois}(2)$ and $Y \sim \operatorname{Pois}(3)$ are independent, find the mean and variance of $Z = X + Y$.`,
        solution: String.raw`Since $Z \sim \operatorname{Pois}(2 + 3) = \operatorname{Pois}(5)$, we obtain **$\mathbb{E}[Z] = 5$** and **$\operatorname{Var}(Z) = 5$**.`,
      },
    ],
  },
  interactive: {
    type: 'poisson-rare-events-lab',
    title: {
      bg: 'Лаборатория за Поасоново разпределение срещу Биномно',
      en: 'Poisson vs. Binomial Distribution Lab',
    },
    intro: {
      bg: String.raw`Настрой средната честота $\lambda$ и броя опити $n$ ($p = \lambda / n$), за да сравниш на живо стълбовете на Поасон с биномното разпределение и максималната разлика между тях.`,
      en: String.raw`Adjust average rate $\lambda$ and trial count $n$ ($p = \lambda / n$) to compare Poisson bars side by side with the binomial distribution and see their maximum gap vanish.`,
    },
  },
};
