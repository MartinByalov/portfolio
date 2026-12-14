export default {
  meta: {
    id: 'completeness-and-supremum',
    order: 6,
    year: 1872,
    mathematician: { bg: 'Рихард Дедекинд', en: 'Richard Dedekind' },
    historyImage: {
      wikiTitle: 'Richard_Dedekind',
      caption: {
        bg: 'Рихард Дедекинд (1831 - 1916), формулирал пълнотата на реалните числа чрез дедекиндови сечения през 1872 г.',
        en: 'Richard Dedekind (1831 - 1916), who formalized the completeness of the real numbers via Dedekind cuts in 1872.',
      },
    },
    prerequisites: [
      'mathematics/arithmetic/real/irrational-numbers',
      'mathematics/arithmetic/real/number-inequalities',
    ],
    next: ['mathematics/analysis/functions/limits-and-continuity'],
  },
  bg: {
    title: 'Пълнота на реалните числа, супремум и инфимум',
    history: String.raw`Между всеки две рационални числа има безбройно много други рационални числа, но въпреки това рационалната права $\mathbb{Q}$ е пълна с „дупки“: множеството $\{q \in \mathbb{Q} \mid q^2 < 2\}$ е ограничено отгоре, но няма най-малка горна граница в $\mathbb{Q}$. През **$1872$ г.** в своя труд „Непрекъснатост и ирационални числа“ **Рихард Дедекинд** (а независимо от него и Георг Кантор) дава строга конструкция на реалните числа $\mathbb{R}$, запълвайки всички тези празнини. Свойството на **пълнота** чрез точната горна граница (**супремум**) е крайъгълният камък на целия математически анализ: без него не биха били верни теоремите за сходимост, междинните стойности и екстремумите.`,
    notation: [
      {
        symbol: String.raw`\sup A`,
        meaning: String.raw`**Супремум (точна горна граница) на $A$**: най-малкото реално число $M$, за което $a \le M$ за всяко $a \in A$.`,
      },
      {
        symbol: String.raw`\inf A`,
        meaning: String.raw`**Инфимум (точна долна граница) на $A$**: най-голямото реално число $m$, за което $m \le a$ за всяко $a \in A$.`,
      },
      {
        symbol: String.raw`M - \varepsilon < a \le M`,
        meaning: String.raw`**Характеристика на супремума**: при всяко $\varepsilon > 0$ в множеството $A$ има елемент, по-голям от $M - \varepsilon$.`,
      },
      {
        symbol: String.raw`[a_n, b_n] \supset [a_{n+1}, b_{n+1}]`,
        meaning: String.raw`**Вложени затворени интервали**: редица от свиващи се интервали, които в $\mathbb{R}$ винаги имат обща точка.`,
      },
    ],
    axiomsAndDefinitions: String.raw`За разлика от [[mathematics/arithmetic/real/irrational-numbers|ирационалните пропуски]] в $\mathbb{Q}$, нареденото поле $\mathbb{R}$ притежава аксиомата за пълнота:`,
    axiomsList: [
      String.raw`**Горна и долна граница**: числото $U$ е горна граница на $A \subset \mathbb{R}$, ако **$a \le U$** за всяко $a \in A$, а $L$ е долна граница, ако **$L \le a$** за всяко $a \in A$.`,
      String.raw`**Максимум срещу супремум**: ако $\sup A \in A$, то супремумът е максимум ($\max A$), но интервалът $(0, 1)$ има **$\sup(0, 1) = 1$** без да има максимум.`,
      String.raw`**Аксиома за пълнота (аксиома за супремума)**: всяко непразно множество $A \subset \mathbb{R}$, ограничено отгоре, притежава точна горна граница **$\sup A \in \mathbb{R}$**.`,
      String.raw`**Двойственост за инфимум**: всяко непразно множество $A \subset \mathbb{R}$, ограничено отдолу, има точна долна граница **$\inf A = -\sup(-A)$**.`,
    ],
    theorem: String.raw`**Теорема (Архимедово свойство и принцип на вложените интервали)**: от аксиомата за пълнота следва, че множеството $\mathbb{N}$ не е ограничено отгоре в $\mathbb{R}$ (за всяко $x \in \mathbb{R}$ съществува $n \in \mathbb{N}$ с $n > x$), а всяка редица от вложени затворени интервали $[a_1, b_1] \supseteq [a_2, b_2] \supseteq \dots$ с $b_n - a_n \to 0$ има **точно една обща точка** $c \in \bigcap_{n=1}^{\infty}[a_n, b_n]$.`,
    proof: [
      {
        step: String.raw`**Стъпка 1 (Доказателство на Архимедовото свойство от противното)**: да допуснем, че $\mathbb{N}$ е ограничено отгоре в $\mathbb{R}$. По аксиомата за пълнота съществува $M = \sup \mathbb{N}$.`,
        formula: String.raw`M - 1 < M \implies \exists k \in \mathbb{N} \text{ с } k > M - 1`,
        reason: String.raw`Ако $M - 1$ беше горна граница на $\mathbb{N}$, то $M$ нямаше да е най-малката горна граница.`,
      },
      {
        step: String.raw`**Стъпка 2 (Противоречие за $k + 1$)**: прибавяме $1$ към двете страни на неравенството $k > M - 1$.`,
        formula: String.raw`k + 1 > M, \quad \text{но } k + 1 \in \mathbb{N}`,
        reason: String.raw`Получаваме естествено число, по-голямо от горната граница $M$, което е противоречие. Следователно $\mathbb{N}$ не е ограничено отгоре.`,
      },
      {
        step: String.raw`**Стъпка 3 (Построяване на общата точка за вложените интервали)**: за редицата $[a_n, b_n]$ всеки ляв край е по-малък или равен на всеки десен край: $a_n \le a_{\max(n,m)} \le b_{\max(n,m)} \le b_m$.`,
        formula: String.raw`A = \{a_1, a_2, \dots\} \text{ е ограничено отгоре от всяко } b_m \implies c = \sup A \in \mathbb{R}`,
        reason: String.raw`Тъй като $c$ е горна граница на $A$, имаме $a_n \le c$ за всяко $n$, а тъй като всяко $b_n$ е горна граница на $A$, то $c \le b_n$.`,
      },
      {
        step: String.raw`**Стъпка 4 (Единственост на общата точка $c$)**: ако $c_1, c_2 \in \bigcap_{n=1}^{\infty}[a_n, b_n]$, то разстоянието между тях не надминава дължината на никой интервал.`,
        formula: String.raw`0 \le |c_1 - c_2| \le b_n - a_n \to 0 \implies c_1 = c_2`,
        reason: String.raw`По Архимедовото свойство единственото неотрицателно число, по-малко от всяка положителна дължина $b_n - a_n$, е $0$.`,
      },
    ],
    keyProperties: [
      {
        title: 'Епсилон-критерий за супремум',
        formula: String.raw`M = \sup A \iff (\forall a \in A, \, a \le M) \text{ и } (\forall \varepsilon > 0, \, \exists a \in A : a > M - \varepsilon)`,
        text: String.raw`Критерият позволява да доказваме равенство $M = \sup A$, като приближаваме $M$ произволно близко с елементи от $A$.`,
      },
      {
        title: 'Плътност на ℚ в ℝ',
        formula: String.raw`x < y \implies \exists q \in \mathbb{Q} : x < q < y`,
        text: String.raw`Избираме $n \in \mathbb{N}$ с $\frac{1}{n} < y - x$ по Архимедовото свойство и намираме цяло $m$ с $x < \frac{m}{n} < y$.`,
      },
      {
        title: 'Съществуване на √2 в ℝ',
        formula: String.raw`s = \sup\{x \in \mathbb{R} \mid x^2 < 2\} \implies s^2 = 2`,
        text: String.raw`Аксиомата за пълнота гарантира, че точната горна граница $s$ съществува и запълва „дупката“ на $\sqrt{2}$ в $\mathbb{Q}$.`,
      },
      {
        title: 'Теорема за монотонна ограничена редица',
        formula: String.raw`a_1 \le a_2 \le \dots \le U \implies \lim_{n \to \infty} a_n = \sup_n a_n`,
        text: String.raw`Всяка растяща и ограничена отгоре редица в $\mathbb{R}$ е сходяща именно към своя супремум.`,
      },
    ],
    examples: [
      String.raw`**Редицата $A = \left\{1 - \frac{1}{n} \mid n \in \mathbb{N}\right\}$**: елементите са $0, \frac{1}{2}, \frac{2}{3}, \frac{3}{4}, \dots$, всички са строго по-малки от $1$, а за всяко $\varepsilon > 0$ при $n > \frac{1}{\varepsilon}$ имаме $1 - \frac{1}{n} > 1 - \varepsilon$. Следователно **$\inf A = \min A = 0$** и **$\sup A = 1$** (без максимум).`,
      String.raw`**Множеството $B = \{x \in \mathbb{R} \mid x^2 < 5\}$**: това е отвореният интервал $(-\sqrt{5}, \sqrt{5})$, затова **$\inf B = -\sqrt{5}$** и **$\sup B = \sqrt{5}$**, като нито една от двете граници не принадлежи на $B$.`,
    ],
    exercises: [
      {
        question: String.raw`Намери $\inf A$ и $\sup A$ за множеството $A = \left\{\frac{2n + 1}{n} \mid n \in \mathbb{N}\right\}$ и провери дали има минимум или максимум.`,
        solution: String.raw`Записваме $\frac{2n+1}{n} = 2 + \frac{1}{n}$. При $n = 1$ получаваме най-голямата стойност $3$, затова **$\sup A = \max A = 3$**. С растенето на $n$ изразът намалява към $2$, без да достига $2$, затова **$\inf A = 2$** (няма минимум).`,
      },
      {
        question: String.raw`За множеството $S = \left\{(-1)^n + \frac{1}{n} \mid n \in \mathbb{N}\right\}$ намери $\sup S$ и $\inf S$.`,
        solution: String.raw`За четни $n = 2k$ членовете са $1 + \frac{1}{2k}$, чийто максимум е при $n = 2$: $1 + \frac{1}{2} = \frac{3}{2}$, затова **$\sup S = \max S = 1.5$**. За нечетни $n = 2k - 1$ членовете са $-1 + \frac{1}{2k-1}$, които намаляват към $-1$, без да го достигат, затова **$\inf S = -1$** (няма минимум).`,
      },
    ],
  },
  en: {
    title: 'Completeness of the Reals, Supremum & Infimum',
    history: String.raw`Between any two rational numbers lie infinitely many others, yet the rational line $\mathbb{Q}$ is riddled with “gaps”: the set $\{q \in \mathbb{Q} \mid q^2 < 2\}$ is bounded above, yet has no least upper bound in $\mathbb{Q}$. In **$1872$**, in his monograph “Continuity and Irrational Numbers”, **Richard Dedekind** (and independently Georg Cantor) constructed the real numbers $\mathbb{R}$ by filling every gap. This **completeness axiom** via the least upper bound (**supremum**) is the bedrock of calculus and real analysis: without it, convergence theorems, the intermediate value theorem, and extreme value theorems would all fail.`,
    notation: [
      {
        symbol: String.raw`\sup A`,
        meaning: String.raw`**Supremum (least upper bound) of $A$**: the smallest real number $M$ satisfying $a \le M$ for all $a \in A$.`,
      },
      {
        symbol: String.raw`\inf A`,
        meaning: String.raw`**Infimum (greatest lower bound) of $A$**: the largest real number $m$ satisfying $m \le a$ for all $a \in A$.`,
      },
      {
        symbol: String.raw`M - \varepsilon < a \le M`,
        meaning: String.raw`**Epsilon test for supremum**: for every $\varepsilon > 0$, $A$ contains some element strictly greater than $M - \varepsilon$.`,
      },
      {
        symbol: String.raw`[a_n, b_n] \supset [a_{n+1}, b_{n+1}]`,
        meaning: String.raw`**Nested closed intervals**: shrinking closed intervals that always share a common point in $\mathbb{R}$.`,
      },
    ],
    axiomsAndDefinitions: String.raw`Unlike $\mathbb{Q}$ with its [[mathematics/arithmetic/real/irrational-numbers|irrational gaps]], the ordered field $\mathbb{R}$ satisfies completeness:`,
    axiomsList: [
      String.raw`**Upper and lower bounds**: $U$ is an upper bound of $A \subset \mathbb{R}$ if **$a \le U$** for all $a \in A$, and $L$ is a lower bound if **$L \le a$** for all $a \in A$.`,
      String.raw`**Maximum vs. supremum**: whenever $\sup A \in A$ it is the maximum ($\max A$), whereas the open interval $(0, 1)$ has **$\sup(0, 1) = 1$** with no maximum.`,
      String.raw`**Completeness Axiom (Least Upper Bound Property)**: every nonempty set $A \subset \mathbb{R}$ that is bounded above has a least upper bound **$\sup A \in \mathbb{R}$**.`,
      String.raw`**Duality for infimum**: every nonempty set $A \subset \mathbb{R}$ that is bounded below has a greatest lower bound **$\inf A = -\sup(-A)$**.`,
    ],
    theorem: String.raw`**Theorem (Archimedean Property & Nested Intervals Principle)**: completeness implies that $\mathbb{N}$ is unbounded above in $\mathbb{R}$ (for every $x \in \mathbb{R}$ there exists $n \in \mathbb{N}$ with $n > x$), and every nested sequence of closed intervals $[a_1, b_1] \supseteq [a_2, b_2] \supseteq \dots$ with $b_n - a_n \to 0$ has **a unique common point** $c \in \bigcap_{n=1}^{\infty}[a_n, b_n]$.`,
    proof: [
      {
        step: String.raw`**Step 1 (Archimedean property by contradiction)**: suppose $\mathbb{N}$ were bounded above in $\mathbb{R}$. By completeness, $M = \sup \mathbb{N}$ exists.`,
        formula: String.raw`M - 1 < M \implies \exists k \in \mathbb{N} \text{ with } k > M - 1`,
        reason: String.raw`If $M - 1$ were an upper bound of $\mathbb{N}$, then $M$ would not be the least upper bound.`,
      },
      {
        step: String.raw`**Step 2 (Contradiction via $k + 1$)**: add $1$ to both sides of $k > M - 1$.`,
        formula: String.raw`k + 1 > M, \quad \text{yet } k + 1 \in \mathbb{N}`,
        reason: String.raw`This produces a natural number strictly exceeding the upper bound $M$, a contradiction. Hence $\mathbb{N}$ is unbounded above.`,
      },
      {
        step: String.raw`**Step 3 (Constructing the common point of nested intervals)**: for $[a_n, b_n]$, every left endpoint satisfies $a_n \le a_{\max(n,m)} \le b_{\max(n,m)} \le b_m$.`,
        formula: String.raw`A = \{a_1, a_2, \dots\} \text{ is bounded above by every } b_m \implies c = \sup A \in \mathbb{R}`,
        reason: String.raw`Since $c$ is an upper bound of $A$, $a_n \le c$ for all $n$, and since each $b_n$ is an upper bound of $A$, $c \le b_n$.`,
      },
      {
        step: String.raw`**Step 4 (Uniqueness of $c$)**: if $c_1, c_2 \in \bigcap_{n=1}^{\infty}[a_n, b_n]$, their distance cannot exceed any interval length.`,
        formula: String.raw`0 \le |c_1 - c_2| \le b_n - a_n \to 0 \implies c_1 = c_2`,
        reason: String.raw`By the Archimedean property, the only nonnegative number smaller than every positive length $b_n - a_n$ is $0$.`,
      },
    ],
    keyProperties: [
      {
        title: 'Epsilon characterization of supremum',
        formula: String.raw`M = \sup A \iff (\forall a \in A, \, a \le M) \text{ and } (\forall \varepsilon > 0, \, \exists a \in A : a > M - \varepsilon)`,
        text: String.raw`This criterion lets us verify $M = \sup A$ by finding elements of $A$ arbitrarily close below $M$.`,
      },
      {
        title: 'Density of ℚ in ℝ',
        formula: String.raw`x < y \implies \exists q \in \mathbb{Q} : x < q < y`,
        text: String.raw`Choose $n \in \mathbb{N}$ with $\frac{1}{n} < y - x$ by the Archimedean property to place a fraction $\frac{m}{n}$ between $x$ and $y$.`,
      },
      {
        title: 'Existence of √2 in ℝ',
        formula: String.raw`s = \sup\{x \in \mathbb{R} \mid x^2 < 2\} \implies s^2 = 2`,
        text: String.raw`Completeness guarantees the least upper bound $s$ exists and fills the $\sqrt{2}$ gap in $\mathbb{Q}$.`,
      },
      {
        title: 'Monotone Convergence Theorem',
        formula: String.raw`a_1 \le a_2 \le \dots \le U \implies \lim_{n \to \infty} a_n = \sup_n a_n`,
        text: String.raw`Every increasing, bounded-above sequence in $\mathbb{R}$ converges directly to its supremum.`,
      },
    ],
    examples: [
      String.raw`**The sequence $A = \left\{1 - \frac{1}{n} \mid n \in \mathbb{N}\right\}$**: its terms $0, \frac{1}{2}, \frac{2}{3}, \dots$ stay below $1$ while exceeding $1 - \varepsilon$ once $n > \frac{1}{\varepsilon}$. Hence **$\inf A = \min A = 0$** and **$\sup A = 1$** (no maximum).`,
      String.raw`**The set $B = \{x \in \mathbb{R} \mid x^2 < 5\}$**: this is the open interval $(-\sqrt{5}, \sqrt{5})$, so **$\inf B = -\sqrt{5}$** and **$\sup B = \sqrt{5}$**, with neither bound belonging to $B$.`,
    ],
    exercises: [
      {
        question: String.raw`Find $\inf A$ and $\sup A$ for $A = \left\{\frac{2n + 1}{n} \mid n \in \mathbb{N}\right\}$, and determine whether a minimum or maximum exists.`,
        solution: String.raw`Rewrite $\frac{2n+1}{n} = 2 + \frac{1}{n}$. The largest value occurs at $n = 1$, giving **$\sup A = \max A = 3$**. As $n \to \infty$ the terms decrease toward $2$ without reaching it, so **$\inf A = 2$** (no minimum).`,
      },
      {
        question: String.raw`For $S = \left\{(-1)^n + \frac{1}{n} \mid n \in \mathbb{N}\right\}$, find $\sup S$ and $\inf S$.`,
        solution: String.raw`Even indices $n = 2k$ give $1 + \frac{1}{2k}$, peaking at $n = 2$ with **$\sup S = \max S = 1.5$**. Odd indices $n = 2k - 1$ give $-1 + \frac{1}{2k-1}$, decreasing toward $-1$ without attaining it, so **$\inf S = -1$** (no minimum).`,
      },
    ],
  },
  interactive: {
    type: 'supremum-completeness-lab',
    title: {
      bg: 'Лаборатория за супремум, инфимум и $\\varepsilon$-околност',
      en: 'Supremum, Infimum & Epsilon-Neighborhood Lab',
    },
    intro: {
      bg: String.raw`Избери множество и настрой толеранса $\varepsilon$, за да видиш как в прозореца $(\sup A - \varepsilon, \sup A]$ винаги попада елемент от множеството и как вложените интервали свиват около точна граница.`,
      en: String.raw`Choose a set and adjust tolerance $\varepsilon$ to see an element land inside $(\sup A - \varepsilon, \sup A]$ and watch nested intervals pinch onto an exact real limit.`,
    },
  },
};
