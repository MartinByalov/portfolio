// Lesson: Dynamic Programming & Divide-and-Conquer (BG + EN, sequential plain-language foundation)
export default {
  meta: {
    id: 'dynamic-programming-and-divide-and-conquer',
    order: 5,
    year: 1953,
    yearLabel: { bg: '1953 г.', en: '1953' },
    figure: { bg: 'Ричард Белман', en: 'Richard Bellman' },
    timelineNote: {
      bg: 'Ричард Белман формулира принципа на оптималността и динамичното програмиране, превръщайки експоненциални задачи в бързи полиномни таблици.',
      en: 'Richard Bellman formulates the Principle of Optimality and dynamic programming, turning exponential searches into fast polynomial tables.',
    },
    historyImage: {
      wikiTitle: 'Richard_E._Bellman',
      caption: {
        bg: 'Ричард Белман (1920 - 1984), създател на динамичното програмиране и принципа на оптималността (1953 г.)',
        en: 'Richard Bellman (1920 - 1984), creator of dynamic programming and the Principle of Optimality (1953)',
      },
    },
    prerequisites: [
      'mathematics/combinatorics/counting-methods/recurrence-relations-and-generating-functions',
      'mathematics/discrete/number-theory-and-algorithms/algorithmic-complexity-and-binary-search',
      'mathematics/discrete/logic-and-sets/mathematical-induction',
    ],
    next: ['mathematics/abstract-algebra/groups-and-symmetry/groups-and-symmetry'],
  },
  bg: {
    title: 'Динамично програмиране и принципът „разделяй и владей“',
    history: String.raw`Ако напишеш наивна рекурсивна програма за $50$-тото [[mathematics/combinatorics/counting-methods/recurrence-relations-and-generating-functions|число на Фибоначи]] $F(n) = F(n-1) + F(n-2)$, компютърът ще пресметне $F(5)$ **милиарди пъти** отново и отново, и ще забие за часове. Но ако просто **запаметиш** всяка вече пресметната подзадача в малка таблица, отговорът излиза за **по-малко от милисекунда**. През **$1953$ г.** американският математик **Ричард Белман** формализира тази идея като **динамично програмиране** и дефинира **принципа на оптималността**: когато една сложна задача се състои от повтарящи се подзадачи, решаваш всяка подзадача само веднъж и строиш глобално най-доброто решение стъпка по стъпка.`,
    notation: [
      {
        symbol: String.raw`\mathrm{dp}[s]`,
        meaning: String.raw`**Таблица на състоянията**: запаметеният оптимален отговор за подзадачата с параметър $s$, така че никога да не се пресмята повторно.`,
      },
      {
        symbol: String.raw`\mathrm{dp}[n] = \min_{c \in C} \big(1 + \mathrm{dp}[n - c]\big)`,
        meaning: String.raw`**Уравнение на Белман** (преход): формулата, която изчислява оптималния отговор за състояние $n$ директно от вече решените по-малки състояния.`,
      },
      {
        symbol: String.raw`T(n) = a\,T(n/b) + f(n)`,
        meaning: String.raw`**Рекурентност „разделяй и владей“**: задача с размер $n$ се разцепва на $a$ независими подзадачи с размер $n/b$, а сливането им струва $f(n)$ стъпки.`,
      },
      {
        symbol: String.raw`O(n \log n)`,
        meaning: String.raw`**Сложност на сливащото сортиране** (Merge Sort): резултат от $T(n) = 2T(n/2) + O(n)$ при [[mathematics/discrete/number-theory-and-algorithms/algorithmic-complexity-and-binary-search|Big-O анализ]].`,
      },
      {
        symbol: String.raw`O(n \cdot k)`,
        meaning: String.raw`**Полиномна сложност на таблицата**: броят на състоянията (клетките в таблицата), умножен по броя преходи на клетка, вместо експоненциалното $O(k^n)$.`,
      },
    ],
    axiomsAndDefinitions: String.raw`И двете велики алгоритмични парадигми разбиват голямата задача на по-малки копия от същия вид, но се различават по един ключов признак: дали подзадачите се **припокриват**:`,
    axiomsList: [
      String.raw`**Разделяй и владей (Divide & Conquer)**: подзадачите са **независими** (не се повтарят), като при двоично търсене ($T(n) = T(n/2) + O(1)$) или Merge Sort ($T(n) = 2T(n/2) + O(n)$).`,
      String.raw`**Припокриващи се подзадачи**: когато дървото на рекурсията извиква едни и същи подзадачи многократно, запаметяването (**мемоизация** или **таблица отдолу нагоре**) сваля времето от експоненциално до полиномно.`,
      String.raw`**Оптимална подструктура (Принцип на Белман)**: оптималното решение за цялата задача съдържа в себе си оптималните решения за по-малките подзадачи (точно както при [[mathematics/discrete/graph-theory/shortest-paths-and-dijkstra|най-кратките пътища]]).`,
      String.raw`**Защо алчният избор понякога греши**: при монети $\{1, 3, 4\}$ и сума **$6$**, алчният алгоритъм взема най-голямата монета $4 + 1 + 1$ (**$3$ монети**), докато динамичното програмиране намира оптимума $3 + 3$ (**$2$ монети**).`,
    ],
    theorem: String.raw`**Принцип на оптималността на Белман (за задачата за минимален брой монети)**: за всяко множество от номинали $C = \{c_1, \dots, c_k\}$ и сума $n \ge 1$, минималният брой монети $\mathrm{dp}[n]$ за сумата $n$ удовлетворява **$\mathrm{dp}[0] = 0$** и **$\mathrm{dp}[n] = \min_{c \in C,\ c \le n}\big(1 + \mathrm{dp}[n - c]\big)$**, а таблицата намира глобалния оптимум за време **$O(n \cdot |C|)$**.`,
    proof: [
      {
        step: String.raw`**Стъпка 1 (База на индукцията)**: за сума $n = 0$ не са нужни никакви монети, затова $\mathrm{dp}[0] = 0$.`,
        formula: String.raw`\mathrm{dp}[0] = 0`,
        reason: String.raw`Използваме [[mathematics/discrete/logic-and-sets/mathematical-induction|силна математическа индукция]] по сумата $n$: приемаме, че $\mathrm{dp}[m]$ е точно минималният брой монети за всяко $0 \le m < n$.`,
      },
      {
        step: String.raw`**Стъпка 2 (Горна граница за $\mathrm{dp}[n]$)**: за всяка монета $c \in C$ с $c \le n$ можем да вземем монетата $c$ и оптималното разлагане на $n - c$.`,
        formula: String.raw`\mathrm{opt}(n) \le 1 + \mathrm{dp}[n - c] \quad (\forall c \in C,\ c \le n)`,
        reason: String.raw`Така получаваме валидно представяне на $n$ с точно $1 + \mathrm{dp}[n - c]$ монети, следователно истинският минимум $\mathrm{opt}(n)$ не може да надвишава минимума по всички $c$.`,
      },
      {
        step: String.raw`**Стъпка 3 (Долна граница чрез отрязване на последната монета)**: нека оптималното решение за $n$ използва $L = \mathrm{opt}(n)$ монети и съдържа някаква монета $c^* \in C$.`,
        formula: String.raw`\mathrm{opt}(n - c^*) \le L - 1 \implies L \ge 1 + \mathrm{dp}[n - c^*] \ge \min_{c \le n}\big(1 + \mathrm{dp}[n - c]\big)`,
        reason: String.raw`Ако останалите $L - 1$ монети можеха да се заменят с по-малко монети за сумата $n - c^*$, тогава заедно с $c^*$ бихме получили по-малко от $L$ монети за $n$, противоречие с оптималността на $L$.`,
      },
      {
        step: String.raw`**Стъпка 4 (Равенство и времева сложност)**: от двете неравенства следва точното равенство за всяко $n$.`,
        formula: String.raw`\mathrm{dp}[n] = \min_{c \in C,\ c \le n}\big(1 + \mathrm{dp}[n - c]\big),\qquad \text{време: } O(n \cdot |C|)`,
        reason: String.raw`Попълваме таблицата последователно за $s = 1, 2, \dots, n$, като за всяка клетка проверяваме най-много $|C|$ монети, избягвайки експоненциалния взрив от повторни извиквания.`,
      },
    ],
    keyProperties: [
      {
        title: 'Главна теорема (Master Theorem) за „разделяй и владей“',
        formula: String.raw`T(n) = 2T(n/2) + O(n) \implies T(n) = O(n \log n)`,
        text: String.raw`Когато работата на всяко ниво на рекурсивното дърво е $O(n)$, а височината на дървото е $\log_2 n$, общото време е точно **$O(n \log n)$**.`,
      },
      {
        title: 'Мемоизация срещу таблица (Top-Down vs Bottom-Up)',
        formula: String.raw`\text{Топ-даун (рекурсия + кеш)} \quad \Longleftrightarrow \quad \text{Ботъм-ъп (цикъл по таблица)}`,
        text: String.raw`И двата подхода пресмятат всяко състояние точно веднъж и имат еднаква асимптотична сложност.`,
      },
      {
        title: 'Възстановяване на самото решение',
        formula: String.raw`\text{choice}[s] = \arg\min_{c \le s}\big(1 + \mathrm{dp}[s - c]\big)`,
        text: String.raw`Ако пазим коя монета $c$ е дала минимума във всяка клетка, проследяваме обратния път $n \to n - c \to \dots \to 0$ и извеждаме точната комбинация от монети.`,
      },
      {
        title: 'Класически приложения на динамичното програмиране',
        formula: String.raw`\text{Фибоначи},\quad \text{Раница (Knapsack)},\quad \text{Редакционно разстояние},\quad \text{Подравняване на ДНК}`,
        text: String.raw`От правописните проверки и Git diff до биоинформатиката и маршрутизацията, табличното преизползване на подзадачи е сред най-мощните идеи в компютърните науки.`,
      },
    ],
    examples: [
      String.raw`**Задача за монетите $\{1, 3, 4\}$ и сума $n = 6$**: попълваме таблицата последователно: $\mathrm{dp}[0] = 0$, $\mathrm{dp}[1] = 1$ ($1$), $\mathrm{dp}[2] = 2$ ($1+1$), $\mathrm{dp}[3] = 1$ ($3$), $\mathrm{dp}[4] = 1$ ($4$), $\mathrm{dp}[5] = 2$ ($4+1$). За $s = 6$ сравняваме три варианта: $1 + \mathrm{dp}[5] = 3$, $1 + \mathrm{dp}[3] =$ **$2$** и $1 + \mathrm{dp}[2] = 3$. Минимумът е **$\mathrm{dp}[6] = 2$** (монетите **$3 + 3$**), побеждавайки алчния избор $4 + 1 + 1$.`,
      String.raw`**Фибоначи: $2^n$ срещу $n$**: за $F(40)$ наивната рекурсия прави над **$200$ милиона** извиквания, докато динамичната таблица $\mathrm{dp}[0 \dots 40]$ прави само **$39$ събирания** и връща точния отговор $102\,334\,155$ мигновено.`,
    ],
    exercises: [
      {
        question: String.raw`За монети с номинали $\{1, 3, 4\}$ попълни стойностите $\mathrm{dp}[0], \mathrm{dp}[1], \dots, \mathrm{dp}[8]$ и намери минималния брой монети за сумата $8$.`,
        solution: String.raw`Получаваме последователно: $\mathrm{dp}[0] = 0$, $\mathrm{dp}[1] = 1$, $\mathrm{dp}[2] = 2$, $\mathrm{dp}[3] = 1$, $\mathrm{dp}[4] = 1$, $\mathrm{dp}[5] = 2$, $\mathrm{dp}[6] = 2$ ($3+3$), $\mathrm{dp}[7] = 2$ ($4+3$). За $8$: $\min(1 + \mathrm{dp}[7], 1 + \mathrm{dp}[5], 1 + \mathrm{dp}[4]) = \min(3, 3, 2) =$ **$2$** (точно **$4 + 4$**).`,
      },
      {
        question: String.raw`По колко начина можеш да изкачиш стълбище с $n = 6$ стъпала, ако на всяка крачка можеш да качиш $1$ или $2$ стъпала?`,
        solution: String.raw`За да стигнеш до стъпало $k$, последната крачка е дошла от $k - 1$ или от $k - 2$, затова $\mathrm{dp}[k] = \mathrm{dp}[k - 1] + \mathrm{dp}[k - 2]$ с $\mathrm{dp}[0] = 1$, $\mathrm{dp}[1] = 1$. Попълваме: $\mathrm{dp}[2] = 2$, $\mathrm{dp}[3] = 3$, $\mathrm{dp}[4] = 5$, $\mathrm{dp}[5] = 8$, $\mathrm{dp}[6] =$ **$13$ начина**.`,
      },
    ],
  },
  en: {
    title: 'Dynamic Programming & Divide-and-Conquer',
    history: String.raw`If you write a naive recursive program for the $50$-th [[mathematics/combinatorics/counting-methods/recurrence-relations-and-generating-functions|Fibonacci number]] $F(n) = F(n-1) + F(n-2)$, your computer recomputes $F(5)$ **billions of times** and stalls for hours. Yet simply **storing** each solved subproblem in a tiny table delivers the answer in **under a millisecond**. In **$1953$**, American mathematician **Richard Bellman** formalized this insight as **dynamic programming** and stated the **Principle of Optimality**: whenever a big problem breaks into overlapping subproblems, solve each subproblem once and build the globally optimal answer step by step.`,
    notation: [
      {
        symbol: String.raw`\mathrm{dp}[s]`,
        meaning: String.raw`**State table**: the cached optimal answer for subproblem state $s$, guaranteeing it is never recomputed.`,
      },
      {
        symbol: String.raw`\mathrm{dp}[n] = \min_{c \in C} \big(1 + \mathrm{dp}[n - c]\big)`,
        meaning: String.raw`**Bellman transition equation**: computes the optimal answer at state $n$ directly from already solved smaller states.`,
      },
      {
        symbol: String.raw`T(n) = a\,T(n/b) + f(n)`,
        meaning: String.raw`**Divide-and-conquer recurrence**: splits a size-$n$ problem into $a$ independent subproblems of size $n/b$, plus $f(n)$ work to combine them.`,
      },
      {
        symbol: String.raw`O(n \log n)`,
        meaning: String.raw`**Merge Sort complexity**: the solution to $T(n) = 2T(n/2) + O(n)$ under [[mathematics/discrete/number-theory-and-algorithms/algorithmic-complexity-and-binary-search|Big-O analysis]].`,
      },
      {
        symbol: String.raw`O(n \cdot k)`,
        meaning: String.raw`**Polynomial table complexity**: number of states times transitions per state, collapsing exponential $O(k^n)$ searches into instant runs.`,
      },
    ],
    axiomsAndDefinitions: String.raw`Both foundational algorithmic paradigms break a large problem into smaller copies of itself, differing on one decisive question: whether subproblems **overlap**:`,
    axiomsList: [
      String.raw`**Divide and Conquer**: subproblems are **disjoint** (never repeated), as in binary search ($T(n) = T(n/2) + O(1)$) or Merge Sort ($T(n) = 2T(n/2) + O(n)$).`,
      String.raw`**Overlapping subproblems**: when recursion repeatedly asks for the exact same smaller states, caching (**memoization** or **bottom-up tabulation**) slashes runtime from exponential to polynomial.`,
      String.raw`**Optimal substructure (Bellman’s Principle)**: an optimal solution to the full problem contains optimal solutions to its subproblems (just as with [[mathematics/discrete/graph-theory/shortest-paths-and-dijkstra|shortest paths]]).`,
      String.raw`**Why greedy choices can fail**: with coins $\{1, 3, 4\}$ and target **$6$**, a greedy algorithm grabs the largest coin $4 + 1 + 1$ (**$3$ coins**), whereas dynamic programming discovers the true optimum $3 + 3$ (**$2$ coins**).`,
    ],
    theorem: String.raw`**Bellman’s Principle of Optimality (Minimum Coin Change)**: for any coin set $C = \{c_1, \dots, c_k\}$ and target sum $n \ge 1$, the minimum number of coins $\mathrm{dp}[n]$ satisfies **$\mathrm{dp}[0] = 0$** and **$\mathrm{dp}[n] = \min_{c \in C,\ c \le n}\big(1 + \mathrm{dp}[n - c]\big)$**, and filling the table finds the global optimum in **$O(n \cdot |C|)$** time.`,
    proof: [
      {
        step: String.raw`**Step 1 (Base case)**: forming sum $n = 0$ requires zero coins, so $\mathrm{dp}[0] = 0$.`,
        formula: String.raw`\mathrm{dp}[0] = 0`,
        reason: String.raw`We apply [[mathematics/discrete/logic-and-sets/mathematical-induction|strong induction]] on $n$: assume $\mathrm{dp}[m]$ equals the exact minimum coin count for every $0 \le m < n$.`,
      },
      {
        step: String.raw`**Step 2 (Upper bound on $\mathrm{opt}(n)$)**: for any coin $c \in C$ with $c \le n$, taking coin $c$ plus an optimal solution for $n - c$ forms $n$.`,
        formula: String.raw`\mathrm{opt}(n) \le 1 + \mathrm{dp}[n - c] \quad (\forall c \in C,\ c \le n)`,
        reason: String.raw`Every choice $c$ yields a valid representation of $n$ using $1 + \mathrm{dp}[n - c]$ coins, so the true optimum cannot exceed the minimum over all $c$.`,
      },
      {
        step: String.raw`**Step 3 (Lower bound by removing one coin)**: let an optimal solution for $n$ use $L = \mathrm{opt}(n)$ coins and contain some coin $c^* \in C$.`,
        formula: String.raw`\mathrm{opt}(n - c^*) \le L - 1 \implies L \ge 1 + \mathrm{dp}[n - c^*] \ge \min_{c \le n}\big(1 + \mathrm{dp}[n - c]\big)`,
        reason: String.raw`If the remaining $L - 1$ coins were not optimal for $n - c^*$, replacing them with a shorter combination would beat $L$ for target $n$, contradicting optimality.`,
      },
      {
        step: String.raw`**Step 4 (Exact recurrence and runtime)**: both inequalities together establish equality for every $n$.`,
        formula: String.raw`\mathrm{dp}[n] = \min_{c \in C,\ c \le n}\big(1 + \mathrm{dp}[n - c]\big),\qquad \text{time: } O(n \cdot |C|)`,
        reason: String.raw`Filling the table sequentially for $s = 1, 2, \dots, n$ checks at most $|C|$ transitions per entry, avoiding exponential blowup completely.`,
      },
    ],
    keyProperties: [
      {
        title: 'Master Theorem for divide-and-conquer',
        formula: String.raw`T(n) = 2T(n/2) + O(n) \implies T(n) = O(n \log n)`,
        text: String.raw`When each recursion level performs $O(n)$ combine work across $\log_2 n$ levels, total time is strictly **$O(n \log n)$**.`,
      },
      {
        title: 'Memoization vs tabulation (Top-Down vs Bottom-Up)',
        formula: String.raw`\text{Top-down (recursion + cache)} \quad \Longleftrightarrow \quad \text{Bottom-up (table loop)}`,
        text: String.raw`Both compute each reachable subproblem once and share the exact same asymptotic time bound.`,
      },
      {
        title: 'Reconstructing the actual optimal solution',
        formula: String.raw`\text{choice}[s] = \arg\min_{c \le s}\big(1 + \mathrm{dp}[s - c]\big)`,
        text: String.raw`Recording which coin $c$ achieved the minimum at each cell lets us backtrack $n \to n - c \to \dots \to 0$ to recover the exact optimal coin multiset.`,
      },
      {
        title: 'Classic applications of dynamic programming',
        formula: String.raw`\text{Fibonacci},\quad \text{Knapsack},\quad \text{Edit Distance},\quad \text{DNA Alignment}`,
        text: String.raw`From spell checkers and Git diffs to bioinformatics and routing, reusing subproblem tables is one of the highest-leverage ideas in computer science.`,
      },
    ],
    examples: [
      String.raw`**Coins $\{1, 3, 4\}$ with target $n = 6$**: fill the table in order: $\mathrm{dp}[0] = 0$, $\mathrm{dp}[1] = 1$ ($1$), $\mathrm{dp}[2] = 2$ ($1+1$), $\mathrm{dp}[3] = 1$ ($3$), $\mathrm{dp}[4] = 1$ ($4$), $\mathrm{dp}[5] = 2$ ($4+1$). At $s = 6$, compare $1 + \mathrm{dp}[5] = 3$, $1 + \mathrm{dp}[3] =$ **$2$**, and $1 + \mathrm{dp}[2] = 3$. The minimum is **$\mathrm{dp}[6] = 2$** (**$3 + 3$**), beating the greedy choice $4 + 1 + 1$.`,
      String.raw`**Fibonacci: $2^n$ vs $n$**: computing $F(40)$ via naive recursion makes over **$200$ million** function calls, while filling a table $\mathrm{dp}[0 \dots 40]$ performs only **$39$ additions** to return $102\,334\,155$ instantaneously.`,
    ],
    exercises: [
      {
        question: String.raw`For coin denominations $\{1, 3, 4\}$, fill in $\mathrm{dp}[0], \mathrm{dp}[1], \dots, \mathrm{dp}[8]$ and find the minimum number of coins for target $8$.`,
        solution: String.raw`Sequentially: $\mathrm{dp}[0] = 0$, $\mathrm{dp}[1] = 1$, $\mathrm{dp}[2] = 2$, $\mathrm{dp}[3] = 1$, $\mathrm{dp}[4] = 1$, $\mathrm{dp}[5] = 2$, $\mathrm{dp}[6] = 2$ ($3+3$), $\mathrm{dp}[7] = 2$ ($4+3$). For $8$: $\min(1 + \mathrm{dp}[7], 1 + \mathrm{dp}[5], 1 + \mathrm{dp}[4]) = \min(3, 3, 2) =$ **$2$** (**$4 + 4$**).`,
      },
      {
        question: String.raw`In how many ways can you climb a staircase of $n = 6$ steps if each move climbs either $1$ or $2$ steps?`,
        solution: String.raw`You can reach step $k$ only from $k - 1$ or $k - 2$, giving $\mathrm{dp}[k] = \mathrm{dp}[k - 1] + \mathrm{dp}[k - 2]$ with $\mathrm{dp}[0] = 1$, $\mathrm{dp}[1] = 1$. Computing forward: $\mathrm{dp}[2] = 2$, $\mathrm{dp}[3] = 3$, $\mathrm{dp}[4] = 5$, $\mathrm{dp}[5] = 8$, $\mathrm{dp}[6] =$ **$13$ ways**.`,
      },
    ],
  },
  interactive: {
    type: 'dp-coins-lab',
    title: {
      bg: 'Таблица за динамично програмиране: минимален брой монети (DP срещу алчен)',
      en: 'Dynamic Programming Coin Table (DP vs Greedy Explorer)',
    },
    intro: {
      bg: String.raw`Избери целева сума $n$ и набор монети, за да видиш как таблицата $\mathrm{dp}[0 \dots n]$ намира глобалния оптимум и побеждава алчния алгоритъм при $\{1, 3, 4\}$.`,
      en: String.raw`Choose a target amount $n$ and coin set to watch the $\mathrm{dp}[0 \dots n]$ table find the exact optimum and beat the greedy choice on $\{1, 3, 4\}$.`,
    },
  },
};
