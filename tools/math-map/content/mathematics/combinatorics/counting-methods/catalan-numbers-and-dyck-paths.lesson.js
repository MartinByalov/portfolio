// Lesson: Catalan Numbers & Dyck Paths (BG + EN)
export default {
  meta: {
    id: 'catalan-numbers-and-dyck-paths',
    order: 6,
    year: 1838,
    yearLabel: { bg: '1838 г.', en: '1838' },
    figure: { bg: 'Йожен Шарл Каталан', en: 'Eugène Charles Catalan' },
    timelineNote: {
      bg: 'Каталан извежда затворената формула за броя на правилните начини за поставяне на скоби, разкривайки една от най-универсалните редици в комбинаториката.',
      en: 'Catalan derives the closed formula for valid parenthesizations, revealing one of the most ubiquitous sequences in combinatorics.',
    },
    historyImage: {
      wikiTitle: 'Eugène_Charles_Catalan',
      caption: {
        bg: 'Йожен Шарл Каталан (1814 - 1894), дал името на числата на Каталан през 1838 г.',
        en: 'Eugène Charles Catalan (1814 - 1894), who named and analyzed Catalan numbers in 1838',
      },
    },
    prerequisites: [
      'mathematics/combinatorics/counting-methods/permutations-and-combinations',
      'mathematics/combinatorics/counting-methods/binomial-theorem',
      'mathematics/combinatorics/counting-methods/recurrence-relations-and-generating-functions',
    ],
    next: [],
  },
  bg: {
    title: 'Числа на Каталан и пътища на Дик',
    history: String.raw`По колко начина можеш да разделиш изпъкнал многоъгълник на триъгълници с непресичащи се диагонали? По колко начина можеш да подредиш $n$ двойки правилно затворени скоби като $(()())$? Колко различни двоични дървета с $n$ възела съществуват? Още през XVIII век монголският математик **Мингату** и **Леонард Ойлер** попадат на една и съща загадъчна редица: **$1, 1, 2, 5, 14, 42, 132, \dots$**. През **$1838$ г.** белгийският математик **Йожен Шарл Каталан** изследва задачата за скобите и извежда прочутата затворена формула $C_n = \frac{1}{n+1}\binom{2n}{n}$. Днес са известни над $200$ на пръв поглед различни задачи в математиката и информатиката, чийто точен отговор са именно **числата на Каталан**.`,
    notation: [
      {
        symbol: String.raw`C_n = \frac{1}{n + 1}\binom{2n}{n}`,
        meaning: String.raw`**$n$-то число на Каталан**: затворена формула, която преброява пътищата на Дик, правилните скоби и триангулациите.`,
      },
      {
        symbol: String.raw`\binom{2n}{n} - \binom{2n}{n + 1}`,
        meaning: String.raw`**Разлика на биномни коефициенти**: всички решетъчни пътища от $(0,0)$ до $(n,n)$ минус „забранените“ пътища, които пресичат диагонала.`,
      },
      {
        symbol: String.raw`C_{n+1} = \sum_{k=0}^{n} C_k C_{n-k}`,
        meaning: String.raw`**Рекурентна връзка (свръзка на Каталан)**: разделя всеки път на Дик по първото му завръщане върху диагонала.`,
      },
      {
        symbol: String.raw`y \le x`,
        meaning: String.raw`**Условие за път на Дик**: стъпките нагоре ($U$) никога не надминават стъпките надясно ($R$), тоест затварящите скоби никога не изпреварват отварящите.`,
      },
    ],
    axiomsAndDefinitions: String.raw`Разглеждаме решетъчни пътища в квадрат $n \times n$ от началото $(0, 0)$ до върха $(n, n)$, използвайки само стъпки надясно $R = (1, 0)$ и нагоре $U = (0, 1)$:`,
    axiomsList: [
      String.raw`**Общ брой решетъчни пътища**: всеки път съдържа точно $n$ стъпки $R$ и $n$ стъпки $U$ в някакъв ред, затова общият им брой е [[mathematics/combinatorics/counting-methods/permutations-and-combinations|комбинацията]] **$\binom{2n}{n}$**.`,
      String.raw`**Път на Дик (валиден път)**: път, който никога не се качва над главния диагонал $y = x$. Ако заменим $R \mapsto ($ и $U \mapsto )$, получаваме точно правилно балансирани скоби.`,
      String.raw`**Забранена линия $y = x + 1$**: един път е невалиден точно когато докосне поне веднъж правата **$y = x + 1$**.`,
      String.raw`**Принцип на отражението на Андре**: отразяването на опашката на невалиден път след първото му докосване до $y = x + 1$ създава точна биекция с всички пътища до точката $(n - 1, n + 1)$.`,
    ],
    theorem: String.raw`**Теорема за числата на Каталан**: броят на пътищата на Дик от $(0, 0)$ до $(n, n)$ (както и броят на правилните изрази с $n$ двойки скоби) за всяко $n \ge 0$ е точно **$C_n = \binom{2n}{n} - \binom{2n}{n + 1} = \frac{1}{n + 1}\binom{2n}{n}$**.`,
    proof: [
      {
        step: String.raw`**Стъпка 1 (Преброяване на всички пътища)**: всеки път от $(0, 0)$ до $(n, n)$ е редица от $2n$ стъпки, от които точно $n$ са надясно ($R$) и $n$ са нагоре ($U$).`,
        formula: String.raw`|\text{всички пътища}| = \binom{2n}{n}`,
        reason: String.raw`Достатъчно е да изберем кои $n$ от общо $2n$ позиции ще бъдат стъпки $R$.`,
      },
      {
        step: String.raw`**Стъпка 2 (Първа среща със забранената права)**: нека един невалиден път докосне правата $y = x + 1$ за първи път в точка $P(a, a + 1)$.`,
        formula: String.raw`P = (a, a + 1),\qquad 0 \le a \le n - 1`,
        reason: String.raw`Понеже пътят започва в $(0, 0)$ под правата и минава над $y = x$, той непременно има точно една първа точка на пресичане $P$ с $y = x + 1$.`,
      },
      {
        step: String.raw`**Стъпка 3 (Отражение на остатъка след $P$)**: след точката $P$ заменяме всяка стъпка $R$ с $U$ и всяка $U$ с $R$.`,
        formula: String.raw`(n - a)\text{ стъпки } R,\ (n - a - 1)\text{ стъпки } U \longmapsto (n - a - 1)\text{ стъпки } R,\ (n - a)\text{ стъпки } U`,
        reason: String.raw`Новият отразен път завършва в $(a + n - a - 1,\ a + 1 + n - a) = (n - 1, n + 1)$ и има $n - 1$ стъпки $R$ и $n + 1$ стъпки $U$.`,
      },
      {
        step: String.raw`**Стъпка 4 (Биекция и изваждане)**: обратно, всеки път до $(n - 1, n + 1)$ започва под $y = x + 1$ и завършва над нея, затова пресича $y = x + 1$ и обратното отражение възстановява единствен невалиден път.`,
        formula: String.raw`C_n = \binom{2n}{n} - \binom{2n}{n + 1} = \binom{2n}{n}\left(1 - \frac{n}{n + 1}\right) = \frac{1}{n + 1}\binom{2n}{n}`,
        reason: String.raw`Изваждането на невалидните пътища от всички пътища дава точната затворена формула за $C_n$.`,
      },
    ],
    keyProperties: [
      {
        title: 'Първите стойности на Каталан',
        formula: String.raw`C_0=1,\ C_1=1,\ C_2=2,\ C_3=5,\ C_4=14,\ C_5=42`,
        text: String.raw`Всяко число на Каталан е цяло число, макар формулата да съдържа деление на $n + 1$.`,
      },
      {
        title: 'Триангулации на $(n + 2)$-ъгълник',
        formula: String.raw`T_{n+2} = C_n`,
        text: String.raw`Изпъкнал петоъгълник ($n = 3$) може да се нареже на триъгълници по точно $C_3 = 5$ начина, а шестоъгълник по $C_4 = 14$ начина.`,
      },
      {
        title: 'Двоични дървета с $n$ възела',
        formula: String.raw`C_{n+1} = \sum_{k=0}^{n} C_k C_{n-k}`,
        text: String.raw`Ако коренът има $k$ възела в лявото поддърво и $n - k$ в дясното, сумата по всички $k$ дава точно рекурентната формула на Каталан.`,
      },
      {
        title: 'Асимптотичен растеж',
        formula: String.raw`C_n \approx \frac{4^n}{n^{3/2}\sqrt{\pi}}`,
        text: String.raw`Числата на Каталан растат експоненциално почти като $4^n$, намалено със степенен фактор $n^{-3/2}$.`,
      },
    ],
    examples: [
      String.raw`**Всички $C_3 = 5$ правилни израза с $3$ двойки скоби**: $\frac{1}{4}\binom{6}{3} = \frac{20}{4} =$ **$5$**. Те са точно: $((()))$, $(()())$, $(())()$, $()(())$ и $()()()$.`,
      String.raw`**Рекурентно пресмятане на $C_4$**: използваме $C_0 = 1, C_1 = 1, C_2 = 2, C_3 = 5$: $C_4 = C_0 C_3 + C_1 C_2 + C_2 C_1 + C_3 C_0 = 1\cdot 5 + 1\cdot 2 + 2\cdot 1 + 5\cdot 1 =$ **$14$**. Проверка по затворената формула: $\frac{1}{5}\binom{8}{4} = \frac{70}{5} = 14$.`,
    ],
    exercises: [
      {
        question: String.raw`По колко начина можеш да разделиш правилен шестоъгълник на триъгълници чрез непресичащи се диагонали?`,
        solution: String.raw`Шестоъгълникът е $(n + 2)$-ъгълник с $n = 4$. Броят на триангулациите е **$C_4 = \frac{1}{5}\binom{8}{4} = \frac{70}{5} = 14$**.`,
      },
      {
        question: String.raw`Пред каса стоят $8$ души: $4$ души с банкнота от $5$ лв. и $4$ души с банкнота от $10$ лв., а касата е празна в началото. По колко начина (по типове банкноти) могат да се подредят, за да има касата винаги ресто?`,
        solution: String.raw`Във всеки момент броят на платилите с $5$ лв. трябва да е поне колкото броя на платилите с $10$ лв., което е точно път на Дик с $n = 4$. Отговорът е **$C_4 = 14$** валидни подредби от общо $\binom{8}{4} = 70$.`,
      },
    ],
  },
  en: {
    title: 'Catalan Numbers & Dyck Paths',
    history: String.raw`How many ways can you slice a convex polygon into triangles with non-crossing diagonals? How many valid expressions can you form with $n$ pairs of balanced parentheses like $(()())$? How many distinct binary trees have $n$ nodes? Already in the eighteenth century, the Mongolian mathematician **Mingantu** and **Leonhard Euler** encountered the exact same sequence: **$1, 1, 2, 5, 14, 42, 132, \dots$**. In **$1838$**, the Belgian mathematician **Eugène Charles Catalan** analyzed valid parenthesizations and established the celebrated closed form $C_n = \frac{1}{n+1}\binom{2n}{n}$. Today over $200$ seemingly unrelated problems across mathematics and computer science are counted by the **Catalan numbers**.`,
    notation: [
      {
        symbol: String.raw`C_n = \frac{1}{n + 1}\binom{2n}{n}`,
        meaning: String.raw`**$n$-th Catalan number**: closed-form count of Dyck paths, balanced parentheses, and polygon triangulations.`,
      },
      {
        symbol: String.raw`\binom{2n}{n} - \binom{2n}{n + 1}`,
        meaning: String.raw`**Difference of binomial coefficients**: all lattice paths from $(0,0)$ to $(n,n)$ minus invalid paths that cross the diagonal.`,
      },
      {
        symbol: String.raw`C_{n+1} = \sum_{k=0}^{n} C_k C_{n-k}`,
        meaning: String.raw`**Catalan convolution recurrence**: decomposes any Dyck path by its first return to the main diagonal.`,
      },
      {
        symbol: String.raw`y \le x`,
        meaning: String.raw`**Dyck path condition**: upward steps ($U$) never outnumber rightward steps ($R$), matching closing brackets never preceding opening brackets.`,
      },
    ],
    axiomsAndDefinitions: String.raw`Consider lattice paths across an $n \times n$ grid from $(0, 0)$ to $(n, n)$ taking only rightward steps $R = (1, 0)$ and upward steps $U = (0, 1)$:`,
    axiomsList: [
      String.raw`**Total lattice paths**: every path consists of $n$ steps $R$ and $n$ steps $U$ in some order, giving [[mathematics/combinatorics/counting-methods/permutations-and-combinations|binomial count]] **$\binom{2n}{n}$**.`,
      String.raw`**Dyck path (valid path)**: a path that never rises above the diagonal $y = x$. Replacing $R \mapsto ($ and $U \mapsto )$ yields balanced parentheses.`,
      String.raw`**Forbidden line $y = x + 1$**: a path is invalid if and only if it touches the shifted line **$y = x + 1$** at least once.`,
      String.raw`**André’s reflection principle**: reflecting the tail of an invalid path after its first touch of $y = x + 1$ creates an exact bijection with all paths ending at $(n - 1, n + 1)$.`,
    ],
    theorem: String.raw`**Catalan Number Theorem**: the number of Dyck paths from $(0, 0)$ to $(n, n)$ (equivalently, balanced strings of $n$ parenthesis pairs) for every integer $n \ge 0$ equals **$C_n = \binom{2n}{n} - \binom{2n}{n + 1} = \frac{1}{n + 1}\binom{2n}{n}$**.`,
    proof: [
      {
        step: String.raw`**Step 1 (Count all grid paths)**: any path from $(0, 0)$ to $(n, n)$ is a string of $2n$ moves with exactly $n$ right moves $R$ and $n$ up moves $U$.`,
        formula: String.raw`|\text{all paths}| = \binom{2n}{n}`,
        reason: String.raw`Choosing which $n$ of the $2n$ positions are right steps uniquely determines the path.`,
      },
      {
        step: String.raw`**Step 2 (First hit on the forbidden line)**: suppose a bad path first touches $y = x + 1$ at point $P(a, a + 1)$.`,
        formula: String.raw`P = (a, a + 1),\qquad 0 \le a \le n - 1`,
        reason: String.raw`Because the path starts below the line at $(0, 0)$ and crosses above $y = x$, there is a unique first contact point $P$.`,
      },
      {
        step: String.raw`**Step 3 (Reflect the remaining tail after $P$)**: after $P$, swap every $R$ step to $U$ and every $U$ step to $R$.`,
        formula: String.raw`(n - a)\text{ moves } R,\ (n - a - 1)\text{ moves } U \longmapsto (n - a - 1)\text{ moves } R,\ (n - a)\text{ moves } U`,
        reason: String.raw`The reflected path ends at $(a + n - a - 1,\ a + 1 + n - a) = (n - 1, n + 1)$, using $n - 1$ right moves and $n + 1$ up moves.`,
      },
      {
        step: String.raw`**Step 4 (Bijection and subtraction)**: conversely, every path to $(n - 1, n + 1)$ starts below $y = x + 1$ and ends above it, so reflecting after its first crossing recovers a unique bad path.`,
        formula: String.raw`C_n = \binom{2n}{n} - \binom{2n}{n + 1} = \binom{2n}{n}\left(1 - \frac{n}{n + 1}\right) = \frac{1}{n + 1}\binom{2n}{n}`,
        reason: String.raw`Subtracting the bad paths from all paths proves the exact closed formula for $C_n$.`,
      },
    ],
    keyProperties: [
      {
        title: 'First Catalan numbers',
        formula: String.raw`C_0=1,\ C_1=1,\ C_2=2,\ C_3=5,\ C_4=14,\ C_5=42`,
        text: String.raw`Every Catalan number is an exact integer even though the formula divides by $n + 1$.`,
      },
      {
        title: 'Triangulations of an $(n + 2)$-gon',
        formula: String.raw`T_{n+2} = C_n`,
        text: String.raw`A convex pentagon ($n = 3$) splits into triangles in $C_3 = 5$ ways, and a hexagon in $C_4 = 14$ ways.`,
      },
      {
        title: 'Binary trees with $n$ nodes',
        formula: String.raw`C_{n+1} = \sum_{k=0}^{n} C_k C_{n-k}`,
        text: String.raw`Placing $k$ nodes in the left subtree and $n - k$ in the right subtree sums directly to the Catalan recurrence.`,
      },
      {
        title: 'Asymptotic growth',
        formula: String.raw`C_n \approx \frac{4^n}{n^{3/2}\sqrt{\pi}}`,
        text: String.raw`Catalan numbers grow exponentially near $4^n$, tempered by a polynomial $n^{-3/2}$ denominator.`,
      },
    ],
    examples: [
      String.raw`**All $C_3 = 5$ valid strings of $3$ parenthesis pairs**: $\frac{1}{4}\binom{6}{3} = \frac{20}{4} =$ **$5$**, namely $((()))$, $(()())$, $(())()$, $()(())$, and $()()()$.`,
      String.raw`**Computing $C_4$ via recurrence**: from $C_0 = 1, C_1 = 1, C_2 = 2, C_3 = 5$, we get $C_4 = 1\cdot 5 + 1\cdot 2 + 2\cdot 1 + 5\cdot 1 =$ **$14$**, matching $\frac{1}{5}\binom{8}{4} = \frac{70}{5} = 14$.`,
    ],
    exercises: [
      {
        question: String.raw`In how many ways can a convex hexagon be partitioned into triangles using non-intersecting diagonals?`,
        solution: String.raw`A hexagon is an $(n + 2)$-gon with $n = 4$, so the number of triangulations is **$C_4 = \frac{1}{5}\binom{8}{4} = \frac{70}{5} = 14$**.`,
      },
      {
        question: String.raw`Eight people line up at a ticket counter with an empty cash register: $4$ hold $\$5$ bills and $4$ hold $\$10$ bills for $\$5$ tickets. How many bill orderings ensure the cashier never runs out of change?`,
        solution: String.raw`At every point, the number of $\$5$ customers must be at least the number of $\$10$ customers, matching a Dyck path of size $n = 4$. The answer is **$C_4 = 14$** valid orderings out of $\binom{8}{4} = 70$.`,
      },
    ],
  },
  interactive: {
    type: 'catalan-dyck-lab',
    title: {
      bg: 'Лаборатория за числа на Каталан и пътища на Дик',
      en: 'Catalan Numbers & Dyck Paths Lab',
    },
    intro: {
      bg: String.raw`Избери размер $n$ и разгледай всички валидни пътища на Дик, съответните им скоби и съотношението спрямо общия брой решетъчни пътища $\binom{2n}{n}$.`,
      en: String.raw`Select grid size $n$ to inspect valid Dyck paths, their matching parenthesizations, and how $C_n$ compares with all $\binom{2n}{n}$ lattice paths.`,
    },
  },
};
