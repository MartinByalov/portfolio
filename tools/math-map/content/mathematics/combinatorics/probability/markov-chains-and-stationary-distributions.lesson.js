// Lesson: Markov Chains & Stationary Distributions (BG + EN)
export default {
  meta: {
    id: 'markov-chains-and-stationary-distributions',
    order: 6,
    year: 1906,
    yearLabel: { bg: '1906 г.', en: '1906' },
    figure: { bg: 'Андрей Марков', en: 'Andrey Markov' },
    timelineNote: {
      bg: 'Андрей Марков въвежда случайни вериги без памет за миналото и доказва сходимост към стабилно равновесно разпределение, днес в основата на PageRank и ИИ.',
      en: 'Andrey Markov introduces memoryless stochastic chains and convergence to steady-state equilibria, powering PageRank and modern AI.',
    },
    historyImage: {
      wikiTitle: 'Andrey_Markov',
      caption: {
        bg: 'Андрей Андреевич Марков (1856 - 1922), създател на теорията на марковските вериги през 1906 г.',
        en: 'Andrey Andreyevich Markov (1856 - 1922), founder of Markov chain theory in 1906',
      },
    },
    prerequisites: [
      'mathematics/combinatorics/probability/conditional-probability-and-bayes',
      'mathematics/algebra/linear/matrices/eigenvalues-and-eigenvectors',
    ],
    next: [],
  },
  bg: {
    title: 'Вериги на Марков и стационарно разпределение',
    history: String.raw`В класическата теория на вероятностите хвърлянията на монета са напълно независими. В реалния свят обаче утрешното време зависи от днешното, следващата страница в интернет зависи от връзките на текущата, а следващата буква в текст зависи от предишната. През **$1906$ г.** руският математик **Андрей Марков** показва, че законът за големите числа действа и при зависими събития, като анализира редуването на гласни и съгласни в романа „Евгений Онегин“ на Пушкин. Така се раждат **веригите на Марков**: системи, чието бъдеще зависи **само от настоящото състояние**, а не от дългата им предистория. Днес те управляват алгоритъма PageRank на търсачките, прогнозите за времето и стохастичното моделиране.`,
    notation: [
      {
        symbol: String.raw`P_{ij} = P(X_{t+1} = j \mid X_t = i)`,
        meaning: String.raw`**Вероятност за преход**: шансът системата да премине от състояние $i$ в състояние $j$ за една стъпка.`,
      },
      {
        symbol: String.raw`P = (P_{ij}),\qquad \sum_{j} P_{ij} = 1`,
        meaning: String.raw`**Стохастична (преходна) матрица**: квадратна матрица с неотрицателни елементи, в която сборът на всеки ред е точно $1$.`,
      },
      {
        symbol: String.raw`v^{(t+1)} = v^{(t)} P = v^{(0)} P^{t+1}`,
        meaning: String.raw`**Развитие на разпределението**: умножаването на вектора на вероятностите по матрицата $P$ пресмята състоянието на следващата стъпка.`,
      },
      {
        symbol: String.raw`\pi P = \pi,\qquad \sum_{i} \pi_i = 1`,
        meaning: String.raw`**Стационарно (равновесно) разпределение**: ляв [[mathematics/algebra/linear/matrices/eigenvalues-and-eigenvectors|собствен вектор]] за $\lambda = 1$, който остава неизменен при нови стъпки.`,
      },
    ],
    axiomsAndDefinitions: String.raw`Една дискретна верига на Марков с краен брой състояния $\{1, 2, \dots, n\}$ се определя напълно от началния вектор на вероятностите $v^{(0)}$ и преходната матрица $P$:`,
    axiomsList: [
      String.raw`**Марковско свойство (липса на памет)**: бъдещото състояние $X_{t+1}$ зависи само от текущото $X_t$, тоест **$P(X_{t+1}=j \mid X_t=i, X_{t-1}, \dots, X_0) = P(X_{t+1}=j \mid X_t=i)$**.`,
      String.raw`**Правило на стохастичните редове**: от всяко състояние $i$ системата трябва да отиде някъде (или да остане в $i$), затова $P_{ij} \ge 0$ и **$\sum_{j=1}^{n} P_{ij} = 1$**.`,
      String.raw`**Уравнение на Чапман и Колмогоров**: вероятността да стигнеш от $i$ до $j$ за точно $t$ стъпки е елементът **$(P^t)_{ij}$** на $t$-тата степен на матрицата $P$.`,
      String.raw`**Регулярна верига**: верига, за която съществува стъпка $m \ge 1$ такава, че всички елементи на $P^m$ са строго положителни (от всяко състояние може да се стигне до всяко друго).`,
    ],
    theorem: String.raw`**Основна теорема за регулярните вериги на Марков (Перон и Фробениус)**: всяка регулярна крайна верига на Марков с преходна матрица $P$ има **единствено стационарно разпределение $\pi$**, удовлетворяващо **$\pi P = \pi$**, и за **всяко** начално разпределение $v^{(0)}$ редицата клони към него: **$\lim_{t \to \infty} v^{(0)} P^t = \pi$**.`,
    proof: [
      {
        step: String.raw`**Стъпка 1 (Двусъстояйна верига като ясен модел)**: разглеждаме преходна матрица с два прехода $p, q \in (0, 1)$ между състояния $A$ и $B$.`,
        formula: String.raw`P = \begin{pmatrix} 1 - p & p \\ q & 1 - q \end{pmatrix}`,
        reason: String.raw`От състояние $A$ напускаме с вероятност $p$, а от $B$ се връщаме в $A$ с вероятност $q$. Всеки ред има сбор $1$.`,
      },
      {
        step: String.raw`**Стъпка 2 (Намиране на равновесието $\pi P = \pi$)**: записваме условието за баланс $\pi = (\pi_A, \pi_B)$ с $\pi_A + \pi_B = 1$.`,
        formula: String.raw`\pi_A (1 - p) + \pi_B q = \pi_A \implies \pi_A p = \pi_B q \implies \pi = \left(\frac{q}{p + q},\ \frac{p}{p + q}\right)`,
        reason: String.raw`В равновесие потокът от $A$ към $B$ ($\pi_A p$) се изравнява точно с обратния поток от $B$ към $A$ ($\pi_B q$).`,
      },
      {
        step: String.raw`**Стъпка 3 (Собствени стойности и свиване на грешката)**: намираме собствените стойности на $P$ от следата и детерминантата.`,
        formula: String.raw`\lambda_1 = 1,\qquad \lambda_2 = 1 - p - q,\qquad |\lambda_2| < 1`,
        reason: String.raw`Тъй като $0 < p < 1$ и $0 < q < 1$, имаме $0 < p + q < 2$, което гарантира строго неравенство $|1 - p - q| < 1$.`,
      },
      {
        step: String.raw`**Стъпка 4 (Експоненциална сходимост към $\pi$)**: разликата $d_t = v_A^{(t)} - \pi_A$ се умножава на всяка стъпка по $\lambda_2$.`,
        formula: String.raw`v_A^{(t)} - \pi_A = (1 - p - q)^t \cdot \left(v_A^{(0)} - \pi_A\right) \xrightarrow{t \to \infty} 0`,
        reason: String.raw`Началното състояние се „забравя“ експоненциално бързо и веригата винаги се установява в единственото равновесие $\pi$.`,
      },
    ],
    keyProperties: [
      {
        title: 'Равновесие чрез баланс на потоците',
        formula: String.raw`\pi_A \cdot P_{AB} = \pi_B \cdot P_{BA}`,
        text: String.raw`При двусъстояйни (и обратими) вериги равновесието настъпва точно когато вероятностният поток в двете посоки е равен.`,
      },
      {
        title: 'Собствената стойност $\lambda_1 = 1$ винаги съществува',
        formula: String.raw`P \mathbf{1} = \mathbf{1}`,
        text: String.raw`Тъй като сумата на всеки ред е $1$, векторът от единици е десен собствен вектор за $\lambda = 1$, затова съществува и ляв собствен вектор $\pi$.`,
      },
      {
        title: 'Втората собствена стойност управлява скоростта',
        formula: String.raw`\|v^{(t)} - \pi\| \le C \cdot |\lambda_2|^t`,
        text: String.raw`Колкото по-близо е $|\lambda_2|$ до $0$, толкова по-бързо веригата забравя началото си и достига равновесие.`,
      },
      {
        title: 'Алгоритъмът PageRank на Google',
        formula: String.raw`\pi = \pi \left(d M + \frac{1 - d}{N} J\right)`,
        text: String.raw`Случайният потребител, който клика по линкове (с фактор $d = 0.85$) и рядко скача на случайна страница, формира регулярна верига на Марков, чието стационарно разпределение $\pi$ подрежда важността на страниците.`,
      },
    ],
    examples: [
      String.raw`**Прогноза за времето**: ако след слънчев ден вероятността за дъжд е $p = 0.2$, а след дъждовен ден вероятността да се оправи е $q = 0.6$, то в дългосрочен план делът на слънчевите дни е $\pi_{\text{сл}} = \frac{q}{p + q} = \frac{0.6}{0.8} =$ **$75\%$**, а на дъждовните **$25\%$**.`,
      String.raw`**Две стъпки напред**: ако днес е дъждовно ($v^{(0)} = (0, 1)$), след $1$ ден вероятността за слънце е $v_A^{(1)} = 0.6$, а след $2$ дни $v_A^{(2)} = 0.6 \cdot 0.8 + 0.4 \cdot 0.6 = 0.48 + 0.24 =$ **$0.72$**, вече съвсем близо до равновесието $0.75$.`,
    ],
    exercises: [
      {
        question: String.raw`В двусъстояйна верига на Марков имаме $P = \begin{pmatrix} 0.7 & 0.3 \\ 0.5 & 0.5 \end{pmatrix}$. Намери стационарното разпределение $\pi = (\pi_1, \pi_2)$.`,
        solution: String.raw`Тук $p = 0.3$ и $q = 0.5$. От условието за баланс $0.3\pi_1 = 0.5\pi_2$ и $\pi_1 + \pi_2 = 1$ получаваме **$\pi_1 = \frac{0.5}{0.8} = 0.625$** и **$\pi_2 = \frac{0.3}{0.8} = 0.375$**.`,
      },
      {
        question: String.raw`За същата матрица $P = \begin{pmatrix} 0.7 & 0.3 \\ 0.5 & 0.5 \end{pmatrix}$ намери втората собствена стойност $\lambda_2$ и определи колко пъти намалява грешката след $3$ стъпки.`,
        solution: String.raw`Втората собствена стойност е $\lambda_2 = 1 - p - q = 1 - 0.3 - 0.5 =$ **$0.2$**. След $3$ стъпки грешката се умножава по $(0.2)^3 =$ **$0.008$**, тоест намалява **$125$ пъти**.`,
      },
    ],
  },
  en: {
    title: 'Markov Chains & Stationary Distributions',
    history: String.raw`In elementary probability, successive coin flips are completely independent. In the real world, however, tomorrow’s weather depends on today’s, the next web page depends on links from the current page, and the next letter in a sentence depends on the previous one. In **$1906$**, the Russian mathematician **Andrey Markov** showed that the law of large numbers still holds for dependent sequences by analyzing alternating vowels and consonants in Pushkin’s poem Eugene Onegin. Thus **Markov chains** were born: systems whose next step depends **only on the current state**, not the distant past. Today they power Google’s PageRank, weather modeling, and stochastic simulation.`,
    notation: [
      {
        symbol: String.raw`P_{ij} = P(X_{t+1} = j \mid X_t = i)`,
        meaning: String.raw`**Transition probability**: the chance of moving from state $i$ to state $j$ in a single step.`,
      },
      {
        symbol: String.raw`P = (P_{ij}),\qquad \sum_{j} P_{ij} = 1`,
        meaning: String.raw`**Stochastic transition matrix**: square matrix of nonnegative entries whose every row sums to exactly $1$.`,
      },
      {
        symbol: String.raw`v^{(t+1)} = v^{(t)} P = v^{(0)} P^{t+1}`,
        meaning: String.raw`**Distribution evolution**: multiplying the probability row vector by $P$ advances the distribution by one time step.`,
      },
      {
        symbol: String.raw`\pi P = \pi,\qquad \sum_{i} \pi_i = 1`,
        meaning: String.raw`**Stationary distribution**: a left [[mathematics/algebra/linear/matrices/eigenvalues-and-eigenvectors|eigenvector]] for $\lambda = 1$ that remains unchanged under further steps.`,
      },
    ],
    axiomsAndDefinitions: String.raw`A finite discrete-time Markov chain on states $\{1, 2, \dots, n\}$ is specified completely by an initial distribution $v^{(0)}$ and a transition matrix $P$:`,
    axiomsList: [
      String.raw`**Markov property (memorylessness)**: the next state $X_{t+1}$ depends only on $X_t$, namely **$P(X_{t+1}=j \mid X_t=i, X_{t-1}, \dots, X_0) = P(X_{t+1}=j \mid X_t=i)$**.`,
      String.raw`**Row-stochastic rule**: from every state $i$ the chain must land somewhere (or stay at $i$), so $P_{ij} \ge 0$ and **$\sum_{j=1}^{n} P_{ij} = 1$**.`,
      String.raw`**Chapman-Kolmogorov equation**: the probability of going from state $i$ to state $j$ in exactly $t$ steps is the entry **$(P^t)_{ij}$** of the $t$-th matrix power.`,
      String.raw`**Regular chain**: a chain for which some power $P^m$ has strictly positive entries everywhere, meaning every state can reach every other state.`,
    ],
    theorem: String.raw`**Fundamental Theorem of Regular Markov Chains (Perron-Frobenius)**: every regular finite Markov chain with transition matrix $P$ possesses a **unique stationary distribution $\pi$** satisfying **$\pi P = \pi$**, and for **every** initial distribution $v^{(0)}$, **$\lim_{t \to \infty} v^{(0)} P^t = \pi$**.`,
    proof: [
      {
        step: String.raw`**Step 1 (Two-state prototype)**: consider transition probabilities $p, q \in (0, 1)$ between states $A$ and $B$.`,
        formula: String.raw`P = \begin{pmatrix} 1 - p & p \\ q & 1 - q \end{pmatrix}`,
        reason: String.raw`The system leaves $A$ with probability $p$ and returns from $B$ to $A$ with probability $q$. Every row sums to $1$.`,
      },
      {
        step: String.raw`**Step 2 (Solve equilibrium $\pi P = \pi$)**: impose balance on $\pi = (\pi_A, \pi_B)$ with $\pi_A + \pi_B = 1$.`,
        formula: String.raw`\pi_A (1 - p) + \pi_B q = \pi_A \implies \pi_A p = \pi_B q \implies \pi = \left(\frac{q}{p + q},\ \frac{p}{p + q}\right)`,
        reason: String.raw`At equilibrium, probability flow out of $A$ ($\pi_A p$) matches flow back into $A$ ($\pi_B q$) identically.`,
      },
      {
        step: String.raw`**Step 3 (Eigenvalues and contraction)**: compute the eigenvalues of $P$ from trace and determinant.`,
        formula: String.raw`\lambda_1 = 1,\qquad \lambda_2 = 1 - p - q,\qquad |\lambda_2| < 1`,
        reason: String.raw`Since $0 < p < 1$ and $0 < q < 1$, we have $0 < p + q < 2$, guaranteeing $|1 - p - q| < 1$.`,
      },
      {
        step: String.raw`**Step 4 (Exponential convergence to $\pi$)**: the discrepancy $d_t = v_A^{(t)} - \pi_A$ multiplies by $\lambda_2$ at every step.`,
        formula: String.raw`v_A^{(t)} - \pi_A = (1 - p - q)^t \cdot \left(v_A^{(0)} - \pi_A\right) \xrightarrow{t \to \infty} 0`,
        reason: String.raw`The initial distribution decays exponentially fast and every starting state settles to the unique equilibrium $\pi$.`,
      },
    ],
    keyProperties: [
      {
        title: 'Detailed balance of flows',
        formula: String.raw`\pi_A \cdot P_{AB} = \pi_B \cdot P_{BA}`,
        text: String.raw`In two-state (and reversible) chains, stationarity holds exactly when opposing probability fluxes match.`,
      },
      {
        title: 'Eigenvalue $\lambda_1 = 1$ always exists',
        formula: String.raw`P \mathbf{1} = \mathbf{1}`,
        text: String.raw`Because every row sums to $1$, the all-ones column vector is a right eigenvector for $\lambda = 1$, guaranteeing a stationary left eigenvector $\pi$.`,
      },
      {
        title: 'Second eigenvalue sets mixing speed',
        formula: String.raw`\|v^{(t)} - \pi\| \le C \cdot |\lambda_2|^t`,
        text: String.raw`The closer $|\lambda_2|$ is to $0$, the faster the chain forgets its starting state and reaches equilibrium.`,
      },
      {
        title: 'Google PageRank',
        formula: String.raw`\pi = \pi \left(d M + \frac{1 - d}{N} J\right)`,
        text: String.raw`A random surfer following links with damping $d = 0.85$ and occasionally teleporting forms a regular Markov chain whose stationary vector $\pi$ ranks web pages.`,
      },
    ],
    examples: [
      String.raw`**Weather model**: if a sunny day turns rainy with probability $p = 0.2$ and a rainy day clears up with probability $q = 0.6$, the long-run share of sunny days is $\pi_{\text{sun}} = \frac{q}{p + q} = \frac{0.6}{0.8} =$ **$75\%$**, and rainy days **$25\%$**.`,
      String.raw`**Two days ahead**: starting rainy ($v^{(0)} = (0, 1)$), day $1$ has $v_A^{(1)} = 0.6$ sunny probability, and day $2$ reaches $v_A^{(2)} = 0.6 \cdot 0.8 + 0.4 \cdot 0.6 = 0.48 + 0.24 =$ **$0.72$**, already close to $0.75$.`,
    ],
    exercises: [
      {
        question: String.raw`In a two-state Markov chain with $P = \begin{pmatrix} 0.7 & 0.3 \\ 0.5 & 0.5 \end{pmatrix}$, find the stationary distribution $\pi = (\pi_1, \pi_2)$.`,
        solution: String.raw`Here $p = 0.3$ and $q = 0.5$. Solving $0.3\pi_1 = 0.5\pi_2$ with $\pi_1 + \pi_2 = 1$ gives **$\pi_1 = \frac{0.5}{0.8} = 0.625$** and **$\pi_2 = \frac{0.3}{0.8} = 0.375$**.`,
      },
      {
        question: String.raw`For the same matrix $P = \begin{pmatrix} 0.7 & 0.3 \\ 0.5 & 0.5 \end{pmatrix}$, compute the second eigenvalue $\lambda_2$ and determine by what factor the error shrinks after $3$ steps.`,
        solution: String.raw`The second eigenvalue is $\lambda_2 = 1 - p - q = 1 - 0.3 - 0.5 =$ **$0.2$**. After $3$ steps the discrepancy scales by $(0.2)^3 =$ **$0.008$**, shrinking by a factor of **$125$**.`,
      },
    ],
  },
  interactive: {
    type: 'markov-chain-lab',
    title: {
      bg: 'Лаборатория за вериги на Марков и равновесие',
      en: 'Markov Chain & Equilibrium Lab',
    },
    intro: {
      bg: String.raw`Задай вероятностите за преход $p$ (от $A$ към $B$) и $q$ (от $B$ към $A$), както и началната вероятност $v_A^{(0)}$, за да проследиш сходимостта към стационарното разпределение $\pi$.`,
      en: String.raw`Adjust transition probabilities $p$ ($A \to B$) and $q$ ($B \to A$) plus initial probability $v_A^{(0)}$ to watch the chain converge to stationary equilibrium $\pi$.`,
    },
  },
};
