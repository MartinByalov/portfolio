export default {
  meta: {
    id: 'ramsey-theory-and-pigeonhole-graphs',
    order: 7,
    year: 1930,
    mathematician: { bg: 'Франк Рамзи', en: 'Frank P. Ramsey' },
    historyImage: {
      wikiTitle: 'Frank_Ramsey_(mathematician)',
      caption: {
        bg: 'Франк Плъмптън Рамзи (1903 - 1930), доказал теоремата за неизбежните едноцветни подструктури през 1930 г.',
        en: 'Frank Plumpton Ramsey (1903 - 1930), who proved the theorem on unavoidable monochromatic substructures in 1930.',
      },
    },
    prerequisites: [
      'mathematics/combinatorics/counting-methods/counting-and-pigeonhole-principles',
      'mathematics/discrete/graph-theory/graphs-and-handshaking-lemma',
    ],
    next: [],
  },
  bg: {
    title: 'Теория на Рамзи и неизбежният ред в графите',
    history: String.raw`Вземи произволни $6$ души на едно събиране: между всяка двойка те или се познават, или са непознати. Удивителният факт е, че винаги има или $3$ души, които се познават помежду си, или $3$ души, които са напълно непознати помежду си. През **$1930$ г.** британският математик и философ **Франк Рамзи** доказва, че това е само първият пример от дълбок универсален принцип: **пълният хаос е невъзможен**. Достатъчно голяма структура неизбежно съдържа подредена едноцветна подструктура. Теорията на Рамзи е едно от най-живите направления в съвременната комбинаторика, а дори точното число $R(5, 5)$ остава открит проблем.`,
    notation: [
      {
        symbol: String.raw`K_n`,
        meaning: String.raw`**Пълен граф с $n$ върха**: граф, в който всеки два върха са свързани с точно едно ребро (общо $\binom{n}{2}$ ребра).`,
      },
      {
        symbol: String.raw`R(s, t)`,
        meaning: String.raw`**Число на Рамзи**: най-малкото $n$, такова че при всяко $2$-оцветяване (оранжево/синьо) на ребрата на $K_n$ има оранжево $K_s$ или синьо $K_t$.`,
      },
      {
        symbol: String.raw`R(3, 3) = 6`,
        meaning: String.raw`**Теорема за партито**: в $K_6$ едноцветен триъгълник е неизбежен, докато $K_5$ може да се оцвети без едноцветен триъгълник.`,
      },
      {
        symbol: String.raw`R(s, t) \le R(s-1, t) + R(s, t-1)`,
        meaning: String.raw`**Неравенство на Ердьош - Секереш**: основна индуктивна горна оценка за числата на Рамзи.`,
      },
    ],
    axiomsAndDefinitions: String.raw`Теорията на Рамзи обобщава [[mathematics/combinatorics/counting-methods/counting-and-pigeonhole-principles|принципа на Дирихле]] върху ребрата на пълни графи:`,
    axiomsList: [
      String.raw`**Двуцветно оцветяване на $K_n$**: всяко от $\binom{n}{2}$ ребра получава точно един от два цвята (например оранжев и синьозелен).`,
      String.raw`**Едноцветна клика**: подмножество от $s$ върха, всички ребра между които са в един и същи цвят (за $s = 3$ това е **едноцветен триъгълник**).`,
      String.raw`**Долна оценка чрез контрапример**: за да покажем $R(s, t) > m$, е достатъчно да построим едно $2$-оцветяване на $K_m$ без оранжево $K_s$ и без синьо $K_t$.`,
      String.raw`**Симетрия и базови стойности**: **$R(s, t) = R(t, s)$**, а за всяко $k \ge 1$ важи **$R(k, 2) = R(2, k) = k$**.`,
    ],
    theorem: String.raw`**Теорема на Рамзи ($R(3, 3) = 6$ и оценка на Ердьош - Секереш)**: за всяка двойка цели числа $s, t \ge 2$ числото на Рамзи $R(s, t)$ е крайно и удовлетворява **$R(s, t) \le R(s-1, t) + R(s, t-1) \le \binom{s + t - 2}{s - 1}$**. В частност **$R(3, 3) = 6$**.`,
    proof: [
      {
        step: String.raw`**Стъпка 1 (Долна оценка $R(3, 3) > 5$ чрез $K_5$)**: оцветяваме външния петоъгълник на $K_5$ в оранжево, а вътрешната петолъчка в синьозелено.`,
        formula: String.raw`K_5 = C_5(\text{оранжев}) \cup C_5(\text{син}) \implies R(3, 3) \ge 6`,
        reason: String.raw`Цикълът $C_5$ не съдържа триъгълник $K_3$, следователно $5$ върха не са достатъчни.`,
      },
      {
        step: String.raw`**Стъпка 2 (Избор на опорен връх $v$ в $K_6$)**: фиксираме произволен връх $v$ в $K_6$. От него излизат $5$ ребра в два цвята.`,
        formula: String.raw`\lceil 5 / 2 \rceil = 3 \implies \text{поне } 3 \text{ ребра от } v \text{ са с един цвят}`,
        reason: String.raw`По принципа на Дирихле поне $3$ от петте ребра (да кажем $va, vb, vc$) са оранжеви.`,
      },
      {
        step: String.raw`**Стъпка 3 (Разглеждане на триъгълника $abc$)**: проверяваме цветовете на трите ребра $ab, bc, ca$ между съседите $a, b, c$.`,
        formula: String.raw`(\text{някое от } ab, bc, ca \text{ е оранжево} \implies \triangle vab \text{ оранжев}) \lor (\text{всички са сини} \implies \triangle abc \text{ син})`,
        reason: String.raw`И в двата случая се появява едноцветен триъгълник, с което $R(3, 3) \le 6$, а заедно със Стъпка 1 имаме $R(3, 3) = 6$.`,
      },
      {
        step: String.raw`**Стъпка 4 (Обща индукция за $R(s, t)$)**: в $K_n$ с $n = R(s-1, t) + R(s, t-1)$ от връх $v$ излизат $n - 1$ ребра, така че по Дирихле има или $R(s-1, t)$ оранжеви съседи, или $R(s, t-1)$ сини съседи.`,
        formula: String.raw`R(s, t) \le R(s-1, t) + R(s, t-1) \le \binom{s+t-3}{s-2} + \binom{s+t-3}{s-1} = \binom{s+t-2}{s-1}`,
        reason: String.raw`Индукцията по $s + t$ използва тъждеството на Паскал и доказва крайността на всяко $R(s, t)$.`,
      },
    ],
    keyProperties: [
      {
        title: 'Известни точни числа на Рамзи',
        formula: String.raw`R(3, 3) = 6, \quad R(3, 4) = 9, \quad R(4, 4) = 18`,
        text: String.raw`Докато $R(4, 4) = 18$ е известно от $1955$ г., за $R(5, 5)$ знаем само, че лежи между $43$ и $48$.`,
      },
      {
        title: 'Вероятностна долна оценка на Ердьош',
        formula: String.raw`R(k, k) > \frac{k}{e\sqrt{2}} \, 2^{k/2}`,
        text: String.raw`Пол Ердьош доказва през $1947$ г., че случайно $2$-оцветяване на $K_n$ с положителна вероятност избягва едноцветни $K_k$, поставяйки началото на вероятностния метод.`,
      },
      {
        title: 'Многоцветни числа на Рамзи',
        formula: String.raw`R(3, 3, 3) = 17`,
        text: String.raw`При оцветяване на $K_{17}$ с $3$ цвята винаги има едноцветен триъгълник, а за $K_{16}$ съществуват точно $2$ оцветявания без едноцветен триъгълник.`,
      },
      {
        title: 'Теорема на Шур за суми x + y = z',
        formula: String.raw`S(r) < R(\underbrace{3, \dots, 3}_{r})`,
        text: String.raw`От теоремата на Рамзи следва, че при всяко $r$-оцветяване на $\{1, \dots, N\}$ за достатъчно голямо $N$ съществуват едноцветни числа с $x + y = z$.`,
      },
    ],
    examples: [
      String.raw`**Проверка на $R(3, 4) \le 10$ по Ердьош - Секереш**: тъй като $R(2, 4) = 4$ и $R(3, 3) = 6$, неравенството веднага дава $R(3, 4) \le 4 + 6 = 10$ (а с лемата за ръкостисканията се сваля до точната стойност **$9$**).`,
      String.raw`**Минимален брой едноцветни триъгълници в $K_6$**: теоремата на Гудман показва, че всяко $2$-оцветяване на $K_6$ има не просто един, а **поне $2$ едноцветни триъгълника**.`,
    ],
    exercises: [
      {
        question: String.raw`Използвай неравенството $R(s, t) \le R(s-1, t) + R(s, t-1)$, за да намериш горна оценка за $R(4, 4)$, ако знаеш $R(3, 4) = 9$.`,
        solution: String.raw`По симетрия $R(4, 3) = R(3, 4) = 9$, следователно $R(4, 4) \le R(3, 4) + R(4, 3) = 9 + 9 =$ **$18$** (което всъщност е точната стойност).`,
      },
      {
        question: String.raw`Докажи, че при всяко $3$-оцветяване на ребрата на $K_{17}$ съществува едноцветен триъгълник.`,
        solution: String.raw`От произволен връх $v$ в $K_{17}$ излизат $16$ ребра в $3$ цвята. По принципа на Дирихле поне $\lceil 16 / 3 \rceil = 6$ ребра от $v$ имат един и същи цвят (например цвят $1$). Ако между техните $6$ крайни върха има ребро с цвят $1$, получаваме триъгълник с цвят $1$. Иначе тези $6$ върха образуват $K_6$, оцветен само с цветове $2$ и $3$, а тъй като $R(3, 3) = 6$, там неизбежно има едноцветен триъгълник.`,
      },
    ],
  },
  en: {
    title: 'Ramsey Theory & Inevitable Order in Graphs',
    history: String.raw`Gather any $6$ people at a party: every pair either knows each other or are strangers. Remarkably, there must always be either $3$ mutual friends or $3$ mutual strangers. In **$1930$**, British mathematician and philosopher **Frank P. Ramsey** proved this is the simplest instance of a deep universal principle: **complete disorder is impossible**. Any sufficiently large system inevitably contains a regular monochromatic substructure. Ramsey theory remains one of the most active frontiers of combinatorics, where even the exact value of $R(5, 5)$ is still unknown.`,
    notation: [
      {
        symbol: String.raw`K_n`,
        meaning: String.raw`**Complete graph on $n$ vertices**: every pair of vertices is joined by an edge ($\binom{n}{2}$ edges total).`,
      },
      {
        symbol: String.raw`R(s, t)`,
        meaning: String.raw`**Ramsey number**: the smallest $n$ such that every $2$-coloring (orange/teal) of the edges of $K_n$ yields an orange $K_s$ or a teal $K_t$.`,
      },
      {
        symbol: String.raw`R(3, 3) = 6`,
        meaning: String.raw`**Party Theorem**: every $2$-coloring of $K_6$ contains a monochromatic triangle, while $K_5$ can avoid one.`,
      },
      {
        symbol: String.raw`R(s, t) \le R(s-1, t) + R(s, t-1)`,
        meaning: String.raw`**Erdős - Szekeres inequality**: the fundamental inductive upper bound on Ramsey numbers.`,
      },
    ],
    axiomsAndDefinitions: String.raw`Ramsey theory generalizes the [[mathematics/combinatorics/counting-methods/counting-and-pigeonhole-principles|Pigeonhole Principle]] to edge colorings of complete graphs:`,
    axiomsList: [
      String.raw`**Two-coloring of $K_n$**: each of the $\binom{n}{2}$ edges is assigned one of two colors (orange or teal).`,
      String.raw`**Monochromatic clique**: a subset of $s$ vertices with all connecting edges sharing the same color (for $s = 3$, a **monochromatic triangle**).`,
      String.raw`**Lower bound by counterexample**: proving $R(s, t) > m$ only requires exhibiting one $2$-coloring of $K_m$ with no orange $K_s$ and no teal $K_t$.`,
      String.raw`**Symmetry and base cases**: **$R(s, t) = R(t, s)$**, and for every $k \ge 1$, **$R(k, 2) = R(2, k) = k$**.`,
    ],
    theorem: String.raw`**Ramsey’s Theorem ($R(3, 3) = 6$ and Erdős - Szekeres bound)**: for all integers $s, t \ge 2$, the Ramsey number $R(s, t)$ is finite and satisfies **$R(s, t) \le R(s-1, t) + R(s, t-1) \le \binom{s + t - 2}{s - 1}$**. In particular, **$R(3, 3) = 6$**.`,
    proof: [
      {
        step: String.raw`**Step 1 (Lower bound $R(3, 3) > 5$ via $K_5$)**: color the outer $5$-cycle of $K_5$ orange and the inner $5$-pointed star teal.`,
        formula: String.raw`K_5 = C_5(\text{orange}) \cup C_5(\text{teal}) \implies R(3, 3) \ge 6`,
        reason: String.raw`A $5$-cycle contains no triangle $K_3$, proving that $5$ vertices do not guarantee a monochromatic triangle.`,
      },
      {
        step: String.raw`**Step 2 (Pick a reference vertex $v$ in $K_6$)**: fix any vertex $v$ in $K_6$. It has $5$ incident edges in $2$ colors.`,
        formula: String.raw`\lceil 5 / 2 \rceil = 3 \implies \text{at least } 3 \text{ edges from } v \text{ share a color}`,
        reason: String.raw`By the Pigeonhole Principle, at least $3$ edges (say $va, vb, vc$) share one color, without loss of generality orange.`,
      },
      {
        step: String.raw`**Step 3 (Inspect triangle $abc$)**: check the three edges $ab, bc, ca$ among the neighbors $a, b, c$.`,
        formula: String.raw`(\text{some edge among } ab, bc, ca \text{ is orange} \implies \triangle vab \text{ orange}) \lor (\text{all teal} \implies \triangle abc \text{ teal})`,
        reason: String.raw`Either case creates a monochromatic triangle, proving $R(3, 3) \le 6$ and hence $R(3, 3) = 6$.`,
      },
      {
        step: String.raw`**Step 4 (General induction for $R(s, t)$)**: in $K_n$ with $n = R(s-1, t) + R(s, t-1)$, vertex $v$ has $n - 1$ edges, so by Pigeonhole it has either $R(s-1, t)$ orange neighbors or $R(s, t-1)$ teal neighbors.`,
        formula: String.raw`R(s, t) \le R(s-1, t) + R(s, t-1) \le \binom{s+t-3}{s-2} + \binom{s+t-3}{s-1} = \binom{s+t-2}{s-1}`,
        reason: String.raw`Induction on $s + t$ applies Pascal’s identity and establishes finiteness of every $R(s, t)$.`,
      },
    ],
    keyProperties: [
      {
        title: 'Known exact Ramsey numbers',
        formula: String.raw`R(3, 3) = 6, \quad R(3, 4) = 9, \quad R(4, 4) = 18`,
        text: String.raw`While $R(4, 4) = 18$ was settled in $1955$, $R(5, 5)$ is currently only pinned between $43$ and $48$.`,
      },
      {
        title: 'Erdős probabilistic lower bound',
        formula: String.raw`R(k, k) > \frac{k}{e\sqrt{2}} \, 2^{k/2}`,
        text: String.raw`In $1947$, Paul Erdős proved a random $2$-coloring avoids monochromatic $K_k$ with positive probability, launching the probabilistic method.`,
      },
      {
        title: 'Multicolor Ramsey number',
        formula: String.raw`R(3, 3, 3) = 17`,
        text: String.raw`Every $3$-coloring of $K_{17}$ forces a monochromatic triangle, while $K_{16}$ admits avoiding colorings.`,
      },
      {
        title: 'Schur’s theorem on monochromatic sums',
        formula: String.raw`S(r) < R(\underbrace{3, \dots, 3}_{r})`,
        text: String.raw`Ramsey’s theorem implies that any $r$-coloring of $\{1, \dots, N\}$ for large enough $N$ has monochromatic $x + y = z$.`,
      },
    ],
    examples: [
      String.raw`**Bounding $R(3, 4)$ via Erdős - Szekeres**: since $R(2, 4) = 4$ and $R(3, 3) = 6$, the bound gives $R(3, 4) \le 4 + 6 = 10$ (and a parity argument via the handshaking lemma sharpens it to **$9$**).`,
      String.raw`**At least two triangles in $K_6$**: Goodman’s theorem proves every $2$-coloring of $K_6$ contains not just one, but **at least $2$ monochromatic triangles**.`,
    ],
    exercises: [
      {
        question: String.raw`Use $R(s, t) \le R(s-1, t) + R(s, t-1)$ to bound $R(4, 4)$ given $R(3, 4) = 9$.`,
        solution: String.raw`By symmetry $R(4, 3) = R(3, 4) = 9$, so $R(4, 4) \le 9 + 9 =$ **$18$**, which happens to be exact.`,
      },
      {
        question: String.raw`Prove that every $3$-coloring of the edges of $K_{17}$ contains a monochromatic triangle.`,
        solution: String.raw`Pick any vertex $v$ in $K_{17}$. Its $16$ edges in $3$ colors force at least $\lceil 16/3 \rceil = 6$ edges of one color (say color $1$). If any pair among those $6$ neighbors has color $1$, we form a color-$1$ triangle with $v$. Otherwise those $6$ vertices form a $K_6$ colored only with colors $2$ and $3$, which contains a monochromatic triangle because $R(3, 3) = 6$.`,
      },
    ],
  },
  interactive: {
    type: 'ramsey-coloring-lab',
    title: {
      bg: 'Интерактивна лаборатория за оцветяване на $K_5$ и $K_6$ (Рамзи)',
      en: 'Interactive $K_5$ and $K_6$ Ramsey Coloring Lab',
    },
    intro: {
      bg: String.raw`Кликни върху произволно ребро, за да смениш цвета му между оранжево и синьозелено. Опитай се да избегнеш едноцветните триъгълници в $K_5$ (възможно!) и в $K_6$ (невъзможно!).`,
      en: String.raw`Click any edge to toggle its color between orange and teal. Try avoiding monochromatic triangles in $K_5$ (possible!) versus $K_6$ (impossible!).`,
    },
  },
};
