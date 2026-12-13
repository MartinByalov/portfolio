// Lesson: Random Variables, Expected Value, and the Binomial Distribution (BG + EN)
export default {
  meta: {
    id: 'random-variables-and-binomial-distribution',
    order: 3,
    year: 1713,
    yearLabel: { bg: '1713 г.', en: '1713' },
    figure: { bg: 'Якоб Бернули', en: 'Jacob Bernoulli' },
    timelineNote: {
      bg: 'В „Ars Conjectandi“ Якоб Бернули въвежда схемата от независими опити, биномното разпределение и първия закон за големите числа.',
      en: 'In Ars Conjectandi, Jacob Bernoulli introduces independent trials, the binomial distribution, and the first law of large numbers.',
    },
    historyImage: {
      wikiTitle: 'Jacob_Bernoulli',
      caption: {
        bg: 'Якоб Бернули (1655 - 1705), автор на „Ars Conjectandi“, основал теорията на биномното разпределение',
        en: 'Jacob Bernoulli (1655 - 1705), author of Ars Conjectandi, who founded the theory of binomial trials',
      },
    },
    prerequisites: [
      'mathematics/combinatorics/counting-methods/binomial-theorem',
      'mathematics/combinatorics/probability/conditional-probability-and-bayes',
    ],
    next: ['mathematics/analysis/functions/functions-and-graphs'],
  },
  bg: {
    title: 'Случайни величини и биномно разпределение',
    history: String.raw`Да разгледаме баскетболист, който вкарва **$80\%$** от наказателните си удари и застава на линията за **$5$** стрелби, или фабрика, която проверява **$20$** крушки подред. Какъв е шансът да има точно **$4$** успешни опита, а колко успеха очакваме средно? През **1713 г.** излиза посмъртно книгата „Ars Conjectandi“ на Якоб Бернули, в която той показва как броенето на [[mathematics/combinatorics/counting-methods/permutations-and-combinations|комбинации]] $\binom{n}{k}$ и вероятностите се обединяват в една точна формула за повтарящи се [[mathematics/combinatorics/probability/conditional-probability-and-bayes|независими]] опити с **два** възможни изхода, успех или неуспех.`,
    notation: [
      {
        symbol: String.raw`X`,
        meaning: String.raw`**Случайна величина**: числото, което записваме като резултат от случаен опит (например колко пъти се е паднало ези от **$10$** хвърляния).`,
      },
      {
        symbol: String.raw`P(X = k)`,
        meaning: String.raw`Вероятността броят успехи $X$ да приеме точната стойност $k$.`,
      },
      {
        symbol: String.raw`E[X]`,
        meaning: String.raw`**Математическо очакване**: средната стойност на $X$ при голям брой повторения. Пресмята се, като всяка възможна стойност $x_i$ се умножи по нейната вероятност $p_i$ и произведенията се съберат: **$\sum x_i p_i$**.`,
      },
      {
        symbol: String.raw`\operatorname{Var}(X)`,
        meaning: String.raw`**Дисперсия**: средният квадрат на отклоненията от математическото очакване, показва колко силно варират резултатите около средната стойност.`,
      },
      {
        symbol: String.raw`\sigma`,
        meaning: String.raw`**Стандартно отклонение** ($\sigma = \sqrt{\operatorname{Var}(X)}$): коренът от дисперсията, който връща разсейването в същите мерни единици като самата величина $X$.`,
      },
      {
        symbol: String.raw`X \sim B(n, p)`,
        meaning: String.raw`**Биномно разпределение** (знакът $\sim$ се чете „има разпределение“): $X$ брои успехите в **$n$** независими опита, всеки с вероятност за успех $p$ и за неуспех $q = 1 - p$.`,
      },
      {
        symbol: String.raw`\binom{n}{k}`,
        meaning: String.raw`**[[mathematics/combinatorics/counting-methods/permutations-and-combinations|Биномен коефициент]]** („$n$ над $k$“): броят на начините, по които можем да изберем кои точно $k$ опита от общо $n$ да са успешни.`,
      },
      {
        symbol: String.raw`\sum`,
        meaning: String.raw`**Знак за сума** (главна гръцка буква „сигма“): означава да съберем всички събираеми по дадения индекс.`,
      },
    ],
    axiomsAndDefinitions: String.raw`Преди да изведем формулата за $n$ опита, стъпваме върху **четири** основни свойства:`,
    axiomsList: [
      String.raw`**Нормировка на вероятностите**: никоя вероятност не е отрицателна (**$p_i \ge 0$**), а сборът от вероятностите на всички възможни стойности е точно **$1$** (**$100\%$**): **$\sum p_i = 1$**.`,
      String.raw`**Адитивност на очакването**: ако в първия опит очакваш средно $E[X]$, а във втория $E[Y]$, то за сбора им важи **$E[X + Y] = E[X] + E[Y]$**, независимо дали двата опита си влияят.`,
      String.raw`**Опит на Бернули**: единичен опит с **два** изхода, успех ($I = 1$ с вероятност $p$) и неуспех ($I = 0$ с вероятност $1 - p$). Неговото очакване е **$E[I] = 1 \cdot p + 0 \cdot (1 - p) = p$**.`,
      String.raw`**Представяне като сума от индикатори**: броят успехи в $n$ опита е сбор от $n$ нули и единици: **$X = I_1 + I_2 + \dots + I_n$**, където $I_j = 1$ при успех в $j$-тия опит и $I_j = 0$ при неуспех.`,
    ],
    theorem: String.raw`При **$n$** независими опита на Бернули с вероятност за успех $p$ във всеки опит, вероятността за точно **$k$** успеха се дава от формулата **$P(X = k) = \binom{n}{k} p^k (1 - p)^{n - k}$**. Математическото очакване е **$E[X] = np$**, а дисперсията е **$\operatorname{Var}(X) = np(1 - p)$**.`,
    proof: [
      {
        step: String.raw`Първо разглеждаме **една** конкретна подредба на резултатите, например първите $k$ опита успяват, а останалите $n - k$ не успяват.`,
        formula: String.raw`P(\text{една конкретна редица}) = \underbrace{p \cdot p \cdots p}_{k\text{ пъти}} \cdot \underbrace{(1 - p) \cdots (1 - p)}_{n - k\text{ пъти}} = p^k (1 - p)^{n - k}`,
        reason: String.raw`Тъй като опитите са независими, вероятността да се случат в тази точна последователност е произведение от вероятностите на отделните опити.`,
      },
      {
        step: String.raw`Успехите обаче могат да стоят на произволни $k$ позиции от общо $n$. Преброяваме колко различни такива подредби съществуват.`,
        formula: String.raw`P(X = k) = \binom{n}{k} p^k (1 - p)^{n - k}`,
        reason: String.raw`Всяка отделна редица с $k$ успеха има една и съща вероятност $p^k (1 - p)^{n - k}$. Тъй като различните подредби са несъвместими, умножаваме по техния брой **$\binom{n}{k}$**.`,
      },
      {
        step: String.raw`За проверка събираме вероятностите за всички възможни стойности от $k = 0$ до $k = n$ и прилагаме [[mathematics/combinatorics/counting-methods/binomial-theorem|Нютоновия бином]].`,
        formula: String.raw`\sum_{k=0}^{n} \binom{n}{k} p^k (1 - p)^{n - k} = \big(p + (1 - p)\big)^n = 1^n = 1`,
        reason: String.raw`Общият сбор е точно **$1$** (**$100\%$**), което потвърждава, че формулата обхваща всички изходи без пропуски.`,
      },
      {
        step: String.raw`Намираме математическото очакване $E[X]$, като запишем $X$ като сума от $n$ индикатора $X = I_1 + I_2 + \dots + I_n$.`,
        formula: String.raw`E[X] = E[I_1] + E[I_2] + \dots + E[I_n] = \underbrace{p + p + \dots + p}_{n\text{ пъти}} = np`,
        reason: String.raw`Всеки отделен опит допринася средно $p$ успеха. За $n$ опита събираме числото $p$ точно $n$ пъти, например при **$100$** хвърляния на монета очакваме $100 \cdot 0.5 =$ **$50$** ези.`,
      },
      {
        step: String.raw`Пресмятаме дисперсията на един опит $\operatorname{Var}(I_j)$ и я събираме $n$ пъти поради независимостта на опитите.`,
        formula: String.raw`\operatorname{Var}(I_j) = E[I_j^2] - (E[I_j])^2 = p - p^2 = p(1 - p) \implies \operatorname{Var}(X) = np(1 - p)`,
        reason: String.raw`Понеже $I_j$ приема само стойности $0$ и $1$, важи $I_j^2 = I_j$, следователно $E[I_j^2] = p$. При независими случайни величини дисперсията на сбора е равна на сбора от дисперсиите.`,
      },
    ],
    keyProperties: [
      {
        title: 'Център и ширина на разпределението',
        formula: String.raw`E[X] = np, \qquad \sigma = \sqrt{np(1 - p)}`,
        text: String.raw`Най-вероятните бройки успехи са групирани около **$np$**, а при голям брой опити разпределението приема камбановидна форма.`,
      },
      {
        title: 'Симетрия при честна монета (p = 0.5)',
        formula: String.raw`P(X = k) = \binom{n}{k} \frac{1}{2^n} = P(X = n - k)`,
        text: String.raw`При **$p = 0.5$** вероятността за **$4$** ези от **$6$** хвърляния е точно равна на вероятността за **$2$** ези (тоест **$4$** тура).`,
      },
      {
        title: 'Очакването не е задължително да е възможен единичен резултат',
        formula: String.raw`E[\text{зар}] = \frac{1 + 2 + 3 + 4 + 5 + 6}{6} = 3.5`,
        text: String.raw`С едно хвърляне на зар не може да се падне **$3.5$**, но след много хвърляния средният резултат ще бъде близък до **$3.5$**. Справедлива игра има очаквана печалба **$E[X] = 0$**.`,
      },
      {
        title: 'Удобна формула за дисперсия',
        formula: String.raw`\operatorname{Var}(X) = E[X^2] - (E[X])^2`,
        text: String.raw`Разликата между средния квадрат и квадрата на средното улеснява пресмятането на дисперсията при произволна дискретна величина.`,
      },
    ],
    examples: [
      String.raw`Хвърляме честна монета **$n = 6$** пъти ($p = 0.5$). Вероятността за точно **$4$** ези е $P(X = 4) = \binom{6}{4}(0.5)^4(0.5)^2 = 15 \cdot \frac{1}{64} \approx$ **$23.4\%$**, а очакваният брой ези е $E[X] = 6 \cdot 0.5 =$ **$3$**.`,
      String.raw`Баскетболист бележи с успеваемост **$p = 0.8$**. От **$n = 5$** удара очакваме средно $E[X] = 5 \cdot 0.8 =$ **$4$** успешни, а вероятността да вкара всички **$5$** без пропуск е $(0.8)^5 =$ **$32.77\%$**.`,
    ],
    exercises: [
      {
        question: String.raw`Хвърляме правилен зар $4$ пъти. Какъв е шансът шестица да се падне точно $2$ пъти?`,
        solution: String.raw`Тук **$n = 4$**, вероятността за шестица е **$p = \frac{1}{6}$**, а за друго число е $\frac{5}{6}$. За **$k = 2$**: $P(X = 2) = \binom{4}{2}\left(\frac{1}{6}\right)^2\left(\frac{5}{6}\right)^2 = 6 \cdot \frac{25}{1296} =$ **$\frac{25}{216} \approx 11.57\%$**.`,
      },
      {
        question: String.raw`Ако $X \sim B(10, 0.3)$ ($10$ опита с $30\%$ успеваемост), колко е средният брой успехи $E[X]$, дисперсията $\operatorname{Var}(X)$ и стандартното отклонение $\sigma$?`,
        solution: String.raw`Получаваме **$E[X] = 10 \cdot 0.3 = 3$** успеха, **$\operatorname{Var}(X) = 10 \cdot 0.3 \cdot 0.7 = 2.1$** и **$\sigma = \sqrt{2.1} \approx 1.45$**.`,
      },
    ],
  },
  en: {
    title: 'Random Variables and the Binomial Distribution',
    history: String.raw`Picture a basketball player who makes **$80\%$** of free throws stepping up for **$5$** shots, or a factory testing **$20$** light bulbs in a row. What is the chance of exactly **$4$** successes, and how many should we expect on average? In **1713**, Jacob Bernoulli’s posthumous book *Ars Conjectandi* showed how counting [[mathematics/combinatorics/counting-methods/permutations-and-combinations|combinations]] $\binom{n}{k}$ and multiplying [[mathematics/combinatorics/probability/conditional-probability-and-bayes|independent]] probabilities lock together into one exact law for repeated yes/no trials.`,
    notation: [
      {
        symbol: String.raw`X`,
        meaning: String.raw`**Random variable**: the numerical outcome recorded after a random experiment (such as how many heads appear in **$10$** coin tosses).`,
      },
      {
        symbol: String.raw`P(X = k)`,
        meaning: String.raw`The probability that the count of successes $X$ takes the exact value $k$.`,
      },
      {
        symbol: String.raw`E[X]`,
        meaning: String.raw`**Expected value**: the long-run average of $X$ over many repetitions. Multiply each possible value $x_i$ by its probability $p_i$ and add them up: **$\sum x_i p_i$**.`,
      },
      {
        symbol: String.raw`\operatorname{Var}(X)`,
        meaning: String.raw`**Variance**: the average squared deviation from the expected value, measuring how strongly outcomes spread around the mean.`,
      },
      {
        symbol: String.raw`\sigma`,
        meaning: String.raw`**Standard deviation** ($\sigma = \sqrt{\operatorname{Var}(X)}$): the square root of variance, returning spread to the original units of $X$.`,
      },
      {
        symbol: String.raw`X \sim B(n, p)`,
        meaning: String.raw`**Binomial distribution** (the tilde $\sim$ reads "follows"): $X$ counts successes across **$n$** independent trials, each succeeding with probability $p$ and failing with probability $q = 1 - p$.`,
      },
      {
        symbol: String.raw`\binom{n}{k}`,
        meaning: String.raw`**[[mathematics/combinatorics/counting-methods/permutations-and-combinations|Binomial coefficient]]** ("$n$ choose $k$"): the number of ways to select which $k$ trials out of $n$ are successes.`,
      },
      {
        symbol: String.raw`\sum`,
        meaning: String.raw`**Summation sign** (capital Greek sigma): instructs us to add all terms across the given index.`,
      },
    ],
    axiomsAndDefinitions: String.raw`Four basic facts build the entire binomial law from scratch:`,
    axiomsList: [
      String.raw`**Probability normalization**: no probability is negative (**$p_i \ge 0$**), and the probabilities of every possible outcome sum to **$1$** (**$100\%$**): **$\sum p_i = 1$**.`,
      String.raw`**Linearity of expectation**: if you expect $E[X]$ on the first experiment and $E[Y]$ on the second, then **$E[X + Y] = E[X] + E[Y]$**, always true, whether or not the two experiments depend on each other.`,
      String.raw`**Bernoulli trial**: a single experiment with **two** outcomes, success ($I = 1$ with probability $p$) or failure ($I = 0$ with probability $1 - p$). Its expected value is **$E[I] = 1 \cdot p + 0 \cdot (1 - p) = p$**.`,
      String.raw`**Indicator sum**: counting successes in $n$ trials equals adding $n$ zero-or-one indicators: **$X = I_1 + I_2 + \dots + I_n$**, where $I_j = 1$ if trial $j$ succeeds and $0$ if it fails.`,
    ],
    theorem: String.raw`Across **$n$** independent Bernoulli trials each with success probability $p$, the probability of obtaining exactly **$k$** successes is **$P(X = k) = \binom{n}{k} p^k (1 - p)^{n - k}$**. The expected value is **$E[X] = np$** and the variance is **$\operatorname{Var}(X) = np(1 - p)$**.`,
    proof: [
      {
        step: String.raw`First consider **one** specific ordering, say the first $k$ trials succeed and the remaining $n - k$ fail.`,
        formula: String.raw`P(\text{one exact sequence}) = \underbrace{p \cdot p \cdots p}_{k\text{ factors}} \cdot \underbrace{(1 - p) \cdots (1 - p)}_{n - k\text{ factors}} = p^k (1 - p)^{n - k}`,
        reason: String.raw`Because the trials are independent, the probability of this exact sequence is the product of the individual probabilities.`,
      },
      {
        step: String.raw`Those $k$ successes can occur in any $k$ positions out of $n$. Count how many distinct orderings exist.`,
        formula: String.raw`P(X = k) = \binom{n}{k} p^k (1 - p)^{n - k}`,
        reason: String.raw`Every ordering with $k$ successes has the same probability $p^k (1 - p)^{n - k}$. Since distinct orderings are mutually exclusive, we multiply by their count **$\binom{n}{k}$**.`,
      },
      {
        step: String.raw`Check that all probabilities from $k = 0$ to $k = n$ sum to $1$ using the [[mathematics/combinatorics/counting-methods/binomial-theorem|Binomial Theorem]].`,
        formula: String.raw`\sum_{k=0}^{n} \binom{n}{k} p^k (1 - p)^{n - k} = \big(p + (1 - p)\big)^n = 1^n = 1`,
        reason: String.raw`The total is **$1$** (**$100\%$**), confirming no outcome was missed or double-counted.`,
      },
      {
        step: String.raw`Find the expected value $E[X]$ by writing $X$ as the sum of $n$ indicators $X = I_1 + I_2 + \dots + I_n$.`,
        formula: String.raw`E[X] = E[I_1] + E[I_2] + \dots + E[I_n] = \underbrace{p + p + \dots + p}_{n\text{ terms}} = np`,
        reason: String.raw`Each trial contributes $p$ successes on average. Across $n$ trials we add $p$ a total of $n$ times, for example, expecting $100 \cdot 0.5 =$ **$50$** heads in **$100$** tosses.`,
      },
      {
        step: String.raw`Compute the variance of one indicator $\operatorname{Var}(I_j)$ and add it $n$ times because the trials are independent.`,
        formula: String.raw`\operatorname{Var}(I_j) = E[I_j^2] - (E[I_j])^2 = p - p^2 = p(1 - p) \implies \operatorname{Var}(X) = np(1 - p)`,
        reason: String.raw`Since $I_j$ only takes values $0$ or $1$, $I_j^2 = I_j$, so $E[I_j^2] = p$. For independent variables, the variance of a sum equals the sum of the variances.`,
      },
    ],
    keyProperties: [
      {
        title: 'Center and spread of the distribution',
        formula: String.raw`E[X] = np, \qquad \sigma = \sqrt{np(1 - p)}`,
        text: String.raw`The highest bars cluster around **$np$**, and as $n$ grows the histogram takes a bell shape.`,
      },
      {
        title: 'Mirror symmetry for a fair coin (p = 0.5)',
        formula: String.raw`P(X = k) = \binom{n}{k} \frac{1}{2^n} = P(X = n - k)`,
        text: String.raw`When **$p = 0.5$**, getting **$4$** heads out of **$6$** tosses has the exact same probability as getting **$2$** heads (which is **$4$** tails).`,
      },
      {
        title: 'Expectation need not be a possible single roll',
        formula: String.raw`E[\text{die}] = \frac{1 + 2 + 3 + 4 + 5 + 6}{6} = 3.5`,
        text: String.raw`You never roll **$3.5$** on one die, yet over many rolls the average stays near **$3.5$**. A fair game has zero expected gain (**$E[X] = 0$**).`,
      },
      {
        title: 'Quick variance formula',
        formula: String.raw`\operatorname{Var}(X) = E[X^2] - (E[X])^2`,
        text: String.raw`Mean of squares minus square of the mean simplifies variance calculations for any discrete distribution.`,
      },
    ],
    examples: [
      String.raw`Flip a fair coin **$n = 6$** times ($p = 0.5$). The probability of exactly **$4$** heads is $P(X = 4) = \binom{6}{4}(0.5)^6 = \frac{15}{64} \approx$ **$23.4\%$**, and the expected count is $E[X] = 6(0.5) =$ **$3$**.`,
      String.raw`A basketball player makes free throws at rate **$p = 0.8$**. In **$n = 5$** attempts we expect $E[X] =$ **$4$** makes, and hitting all **$5$** has probability $(0.8)^5 =$ **$32.77\%$**.`,
    ],
    exercises: [
      {
        question: String.raw`Roll a fair die $4$ times. What is the chance of rolling a six exactly $2$ times?`,
        solution: String.raw`Here **$n = 4$**, **$p = \frac{1}{6}$**, and **$k = 2$**: $P(X = 2) = \binom{4}{2}\left(\frac{1}{6}\right)^2\left(\frac{5}{6}\right)^2 = 6 \cdot \frac{25}{1296} =$ **$\frac{25}{216} \approx 11.57\%$**.`,
      },
      {
        question: String.raw`For $X \sim B(10, 0.3)$ ($10$ trials with $30\%$ success rate), find $E[X]$, $\operatorname{Var}(X)$, and $\sigma$.`,
        solution: String.raw`We get **$E[X] = 10(0.3) = 3$** successes, **$\operatorname{Var}(X) = 10(0.3)(0.7) = 2.1$**, and **$\sigma = \sqrt{2.1} \approx 1.45$**.`,
      },
    ],
  },
  interactive: {
    type: 'binomial-dist-lab',
    title: {
      bg: 'Биномно разпределение B(n, p) и очакване E[X]',
      en: 'Binomial distribution B(n, p) and expected value E[X]',
    },
    intro: {
      bg: String.raw`Задай броя опити $n$ и шанса за успех $p$, за да видиш хистограмата $P(X = k)$, средната стойност $E[X] = np$ и стандартното отклонение $\sigma$.`,
      en: String.raw`Adjust trial count $n$ and success chance $p$ to view the histogram $P(X = k)$, expected value $E[X] = np$, and standard deviation $\sigma$.`,
    },
  },
};
