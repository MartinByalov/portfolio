// Lesson: Addition, Multiplication, and Pigeonhole Principles (BG + EN, sequential natural language, cross-links, bold key terms)
export default {
  meta: {
    id: 'counting-and-pigeonhole-principles',
    order: 0.5,
    year: 1834,
    yearLabel: { bg: '1834 г.', en: '1834' },
    figure: { bg: 'Петер Густав Льожон Дирихле', en: 'Peter Gustav Lejeune Dirichlet' },
    timelineNote: {
      bg: 'Дирихле формулира принципа на чекмеджетата (гълъбарника), доказвайки съществуване само чрез сравнение на две числа.',
      en: 'Dirichlet formulates the drawer (pigeonhole) principle, proving existence strictly by comparing two counts.',
    },
    historyImage: {
      wikiTitle: 'Peter_Gustav_Lejeune_Dirichlet',
      caption: {
        bg: 'Петер Густав Льожон Дирихле (1805 - 1859), пръв систематично приложил принципа на чекмеджетата в теорията на числата',
        en: 'Peter Gustav Lejeune Dirichlet (1805 - 1859), who formalized the drawer (pigeonhole) principle in number theory',
      },
    },
    prerequisites: [
      'mathematics/arithmetic/natural/counting',
      'mathematics/arithmetic/natural/division-with-remainder',
    ],
    next: ['mathematics/combinatorics/counting-methods/permutations-and-combinations'],
  },
  bg: {
    title: 'Принципи за събиране, умножение и Дирихле',
    history: String.raw`Всяко броене в математиката започва от [[mathematics/arithmetic/natural/counting|основното броене на отделни предмети]] и от [[mathematics/arithmetic/natural/addition-and-multiplication|действията събиране и умножение]]. Когато обаче пред нас има десетки или хиляди възможности, вместо да ги изброяваме една по една, ги разделяме на групи и стъпки: кога събираме вариантите (когато избираме **или** едното, **или** другото) и кога ги умножаваме (когато правим избор **след** избор). През **1834 г.** немският математик Петер Дирихле формулира **принципа на Дирихле** за разпределението на предмети в групи: ако разделим **$5$** предмета в **$4$** групи, поне в една група със сигурност ще попаднат най-малко **$2$** предмета.`,
    notation: [
      {
        symbol: String.raw`A,\, B`,
        meaning: String.raw`**Множества**: именувани групи или колекции от отделни предмети, числа или възможности (например $A$ може да са червените тениски, а $B$ да са сините тениски).`,
      },
      {
        symbol: String.raw`|A|`,
        meaning: String.raw`Броят на елементите вътре в групата (множеството) $A$. Чете се **„мощност на $A$“** (например при $4$ червени тениски пишем $|A| = 4$).`,
      },
      {
        symbol: String.raw`A \cup B`,
        meaning: String.raw`**Обединение** на групите $A$ и $B$: новата обща група, която събира всички елементи, намиращи се **поне в една** от двете групи (**„или от $A$, или от $B$“**).`,
      },
      {
        symbol: String.raw`A \cap B`,
        meaning: String.raw`**Сечение** на групите $A$ и $B$: общите елементи, които принадлежат **едновременно** и на $A$, и на $B$.`,
      },
      {
        symbol: String.raw`\emptyset`,
        meaning: String.raw`**Празното множество**, група с $0$ елемента. Когато две групи $A$ и $B$ нямат нито един общ елемент (наричаме ги **непресичащи се**), пишем кратко $A \cap B = \emptyset$.`,
      },
      {
        symbol: String.raw`\lceil x \rceil`,
        meaning: String.raw`**Горна цяла част** (закръгляне нагоре): най-малкото цяло число, което не е по-малко от $x$. Например **$7$** разделено на **$3$** е $2$ с остатък $1$ (или $2.33\dots$), затова **$\lceil 7 / 3 \rceil = 3$**.`,
      },
    ],
    axiomsAndDefinitions: String.raw`Опирайки се на [[mathematics/arithmetic/natural/addition-and-multiplication|събирането и умножението]] и на [[mathematics/arithmetic/natural/division-with-remainder|делението с остатък]], въвеждаме четирите основни правила за преброяване и разпределение по групи:`,
    axiomsList: [
      String.raw`**Правило за събиране („или“)**: нека имаме две групи възможности $A$ и $B$, които нямат нищо общо помежду си ($A \cap B = \emptyset$). Ако в групата $A$ има **$m$** варианта, а в групата $B$ има **$n$** варианта, то изборът на един вариант от $A$ **или** от $B$ може да стане по **$m + n$** начина.`,
      String.raw`**Правило за умножение („и“)**: ако една задача се състои от две последователни стъпки, първата има **$m$** избора, а след всеки от тях втората има **$n$** избора, общият брой пълни двойки избори е **$m \cdot n$**.`,
      String.raw`**Разделяне на групи (разбиване)**: казваме, че $N$ елемента са разпределени в **$k$** непресичащи се групи, когато всеки елемент попада в **точно една** от групите (никой не е в две групи едновременно и никой не остава извън тях). В житейски задачи тези групи често си представяме като чекмеджета или папки.`,
      String.raw`**Закръгляне нагоре ($\lceil N / k \rceil$)**: ако при делене на $N$ на $k$ се получи цяло число без остатък, $\lceil N / k \rceil$ е точно частното. Ако остане дори $1$ елемент остатък, $\lceil N / k \rceil$ е частното плюс $1$.`,
    ],
    theorem: String.raw`Нека **$N$** елемента са разпределени по какъвто и да е начин в **$k$** непресичащи се групи ($k \ge 1$), така че всеки елемент попада в точно една от тях. Тогава поне една група съдържа най-малко **$m = \lceil N / k \rceil$** елемента. В частност, когато **$N > k$**, поне една група съдържа най-малко **$2$** елемента.`,
    proof: [
      {
        step: String.raw`Започваме с метод, наречен **допускане на противното**: временно приемаме, че твърдението **не** е вярно, за да покажем, че това води до невъзможност. Да допуснем, че нито една от $k$-те групи няма $m = \lceil N / k \rceil$ елемента, тоест всяка група има **строго по-малко** от $m$ елемента.`,
        formula: String.raw`c_1 \le m - 1, \quad c_2 \le m - 1, \quad \dots, \quad c_k \le m - 1`,
        reason: String.raw`Означаваме с $c_1, c_2, \dots, c_k$ броя на елементите в $1$-вата, $2$-рата, ..., $k$-тата група. Понеже броят елементи винаги е цяло число, „строго по-малко от $m$“ означава **най-много $m - 1$** във всяка група.`,
      },
      {
        step: String.raw`Събираме елементите от всичките **$k$** групи заедно, за да намерим колко най-много могат да бъдат те общо.`,
        formula: String.raw`N = c_1 + c_2 + \dots + c_k \le \underbrace{(m - 1) + (m - 1) + \dots + (m - 1)}_{k \text{ пъти}} = k \cdot (m - 1)`,
        reason: String.raw`Всеки от $N$-те елемента е поставен в точно една група, затова сборът на бройките по групите дава точно $N$. Понеже всяко от $k$-те събираеми е $\le m - 1$, целият сбор е най-много $k(m - 1)$.`,
      },
      {
        step: String.raw`Сега проверяваме как се отнася числото $m - 1$ към дробта $\frac{N}{k}$. По дефиниция $m = \lceil N / k \rceil$ е **най-малкото** цяло число, което е $\ge \frac{N}{k}$.`,
        formula: String.raw`m - 1 < \frac{N}{k} \implies k(m - 1) < N`,
        reason: String.raw`Щом $m$ е най-малкото цяло число, по-голямо или равно на $\frac{N}{k}$, предното цяло число $m - 1$ **не може** да е $\ge \frac{N}{k}$, тоест задължително е строго по-малко: $m - 1 < \frac{N}{k}$. Умножаваме двете страни по положителното число $k$ и получаваме $k(m - 1) < N$.`,
      },
      {
        step: String.raw`Съединяваме неравенството от стъпка $2$ с неравенството от стъпка $3$ и стигаме до противоречие.`,
        formula: String.raw`N \le k(m - 1) < N \implies N < N`,
        reason: String.raw`Получихме, че числото $N$ е строго по-малко от самото себе си, което е невъзможно. Тоест временното ни допускане е невярно: не е възможно всички групи да имат $\le m - 1$ елемента, следователно поне една група съдържа **най-малко $\lceil N / k \rceil$** елемента.`,
      },
    ],
    keyProperties: [
      {
        title: 'Събиране срещу умножение („или“ срещу „и“)',
        formula: String.raw`\text{или} \to m + n, \qquad \text{и} \to m \cdot n`,
        text: String.raw`Ако избираме **$1$** тениска измежду **$4$** червени **или** **$3$** сини, вариантите са **$4 + 3 = 7$**. Ако избираме комплект от **$1$** тениска (**$7$** цвята) **и** **$1$** панталон (**$3$** модела), комбинациите са **$7 \cdot 3 = 21$**.`,
      },
      {
        title: 'Верижно умножение за ПИН кодове',
        formula: String.raw`n_1 \cdot n_2 \cdots n_r`,
        text: String.raw`Четирицифрен ПИН код с цифри от $0$ до $9$ има **$10$** избора за всяка от **$4$**-те позиции, тоест **$10 \cdot 10 \cdot 10 \cdot 10 = 10\,000$** комбинации.`,
      },
      {
        title: 'Най-неблагоприятният случай при Дирихле',
        formula: String.raw`N_{\min} = k(m - 1) + 1`,
        text: String.raw`За да гарантираме поне **$m$** елемента в една и съща група от **$k$** възможни, разглеждаме най-равномерния случай без препълване: по **$m - 1$** елемента във всяка група ($k(m - 1)$ общо), и следващият **$1$** елемент задължително прави някоя група с **$m$** елемента.`,
      },
      {
        title: 'Доказателство на съвпадение без посочване на групата',
        formula: String.raw`N = 13,\ k = 12 \implies \lceil 13 / 12 \rceil = 2`,
        text: String.raw`Сред всеки **$13$** души поне **$2$** са родени в един и същ месец, защото годината има **$12$** месеца (групи). Не знаем кой точно е месецът, но сме $100\%$ сигурни, че съвпадение съществува.`,
      },
    ],
    examples: [
      String.raw`От град $A$ до град $B$ водят **$3$** пътя, а от $B$ до $C$ водят **$4$** пътя. За всяко от $3$-те начала от $A$ до $B$ има по $4$ продължения до $C$, затова по **правилото за умножение** общият брой маршрути е **$3 \cdot 4 = 12$**.`,
      String.raw`В тъмна раница има черни, бели и сини чорапи (**$k = 3$** цвята, тоест $3$ групи). Колко чорапа трябва да извадим на сляпо, за да сме сигурни, че имаме чифт от един цвят? При $3$ извадени чорапа може да сме извадили по $1$ от всеки цвят, но при **$N = 3 + 1 = 4$** чорапа със сигурност поне един цвят ще има **$\lceil 4 / 3 \rceil = 2$** чорапа.`,
    ],
    exercises: [
      {
        question: String.raw`Колко трицифрени числа можем да съставим с цифрите $\{1, 2, 3, 4, 5\}$: а) ако цифрите могат да се повтарят, б) ако цифрите не могат да се повтарят?`,
        solution: String.raw`При **разрешено повторение** за всяка от **$3$**-те позиции имаме по **$5$** избора, затова по правилото за умножение получаваме **$5 \cdot 5 \cdot 5 = 125$** числа. При **забранено повторение** след първата цифра ($5$ избора) за втората остават $4$, а за третата има $3$, общо **$5 \cdot 4 \cdot 3 = 60$** числа.`,
      },
      {
        question: String.raw`В един клас има $25$ ученици. Докажи, че поне $4$ от тях са родени в един и същ ден от седмицата.`,
        solution: String.raw`Дните от седмицата разделят учениците на **$k = 7$** непресичащи се групи (от понеделник до неделя), а учениците са **$N = 25$**. По обобщения принцип на Дирихле поне един ден събира най-малко **$\lceil 25 / 7 \rceil = \lceil 3.57\dots \rceil = 4$** рожденици.`,
      },
    ],
  },
  en: {
    title: 'Addition, Multiplication, and Pigeonhole Principles',
    history: String.raw`Every counting problem builds on [[mathematics/arithmetic/natural/counting|basic counting]] and [[mathematics/arithmetic/natural/addition-and-multiplication|addition and multiplication]]. Instead of listing thousands of cases by hand, we organize options into groups and stages: we add counts when choosing one option **or** another, and we multiply counts when making one choice **after** another. In **1834**, German mathematician Peter Dirichlet stated a companion principle: if **$5$** items are sorted into **$4$** groups, at least one group must contain at least **$2$** items.`,
    notation: [
      {
        symbol: String.raw`A,\, B`,
        meaning: String.raw`**Sets**: named collections of distinct items, numbers, or options (for instance, $A$ can be the red shirts and $B$ the blue shirts).`,
      },
      {
        symbol: String.raw`|A|`,
        meaning: String.raw`The count of elements inside set $A$ (its **size**, e.g. $|A| = 4$ if there are $4$ red shirts).`,
      },
      {
        symbol: String.raw`A \cup B`,
        meaning: String.raw`**Union** of $A$ and $B$: the combined group holding every element that sits in **at least one** of the two sets (**"either $A$ or $B$"**).`,
      },
      {
        symbol: String.raw`A \cap B`,
        meaning: String.raw`**Intersection** of $A$ and $B$: the shared elements that belong to **both** $A$ and $B$ at the same time.`,
      },
      {
        symbol: String.raw`\emptyset`,
        meaning: String.raw`The **empty set**, a group with $0$ elements. When two groups $A$ and $B$ share zero elements (**disjoint sets**), we write $A \cap B = \emptyset$.`,
      },
      {
        symbol: String.raw`\lceil x \rceil`,
        meaning: String.raw`**Ceiling** of $x$ (rounding up): the smallest whole number greater than or equal to $x$. For example, $7$ divided by $3$ is $2$ with remainder $1$ ($2.33\dots$), so **$\lceil 7 / 3 \rceil = 3$**.`,
      },
    ],
    axiomsAndDefinitions: String.raw`Building on [[mathematics/arithmetic/natural/addition-and-multiplication|addition and multiplication]] and [[mathematics/arithmetic/natural/division-with-remainder|division with remainder]], four core rules handle counting and grouping:`,
    axiomsList: [
      String.raw`**Addition rule ("or")**: take two groups of choices $A$ and $B$ with no shared options ($A \cap B = \emptyset$). If $A$ has **$m$** options and $B$ has **$n$** options, picking one option from $A$ **or** $B$ gives **$m + n$** total choices.`,
      String.raw`**Multiplication rule ("and")**: if a task has two consecutive stages, **$m$** choices at stage 1, and **$n$** choices at stage 2 for each choice from stage 1, the total number of full pairs is **$m \cdot n$**.`,
      String.raw`**Partitioning into disjoint groups**: $N$ elements are partitioned into **$k$** groups when every single element falls into **exactly one** group (none in two groups at once, none left outside). In everyday examples, people picture these groups as drawers or folders.`,
      String.raw`**Rounding up ($\lceil N / k \rceil$)**: if $N$ divides evenly by $k$, $\lceil N / k \rceil$ is the exact quotient. If even $1$ item remains after dividing, $\lceil N / k \rceil$ is the quotient plus $1$.`,
    ],
    theorem: String.raw`Let **$N$** elements be partitioned in any way into **$k$** pairwise disjoint groups ($k \ge 1$) so that every element belongs to exactly one group. Then at least one group contains at least **$m = \lceil N / k \rceil$** elements. In particular, whenever **$N > k$**, at least one group contains at least **$2$** elements.`,
    proof: [
      {
        step: String.raw`We use **proof by contradiction**: temporarily assume the claim fails, meaning every single one of the $k$ groups holds **strictly fewer** than $m = \lceil N / k \rceil$ elements.`,
        formula: String.raw`c_1 \le m - 1, \quad c_2 \le m - 1, \quad \dots, \quad c_k \le m - 1`,
        reason: String.raw`Let $c_1, c_2, \dots, c_k$ be the counts in groups $1, 2, \dots, k$. Because element counts are whole numbers, "strictly less than $m$" means **at most $m - 1$** in each group.`,
      },
      {
        step: String.raw`Add the element counts across all **$k$** groups to find the largest total count possible under this assumption.`,
        formula: String.raw`N = c_1 + c_2 + \dots + c_k \le \underbrace{(m - 1) + (m - 1) + \dots + (m - 1)}_{k \text{ copies}} = k \cdot (m - 1)`,
        reason: String.raw`Every one of the $N$ elements sits in exactly one group, so the group sizes sum to $N$. Since each of the $k$ terms is $\le m - 1$, their sum is at most $k(m - 1)$.`,
      },
      {
        step: String.raw`Next compare $m - 1$ against the fraction $\frac{N}{k}$. By definition, $m = \lceil N / k \rceil$ is the **smallest** integer satisfying $\ge \frac{N}{k}$.`,
        formula: String.raw`m - 1 < \frac{N}{k} \implies k(m - 1) < N`,
        reason: String.raw`Because $m$ is the least integer greater than or equal to $\frac{N}{k}$, the previous integer $m - 1$ must lie strictly below $\frac{N}{k}$. Multiplying both sides by the positive integer $k$ yields $k(m - 1) < N$.`,
      },
      {
        step: String.raw`Combine the inequality from step $2$ with the inequality from step $3$ to reveal the contradiction.`,
        formula: String.raw`N \le k(m - 1) < N \implies N < N`,
        reason: String.raw`This claims that $N$ is strictly smaller than itself, which is impossible. Therefore our assumption fails, and at least one group must contain **at least $\lceil N / k \rceil$** elements.`,
      },
    ],
    keyProperties: [
      {
        title: 'Addition vs. multiplication ("or" vs. "and")',
        formula: String.raw`\text{or} \to m + n, \qquad \text{and} \to m \cdot n`,
        text: String.raw`Picking **$1$** shirt from **$4$** red **or** **$3$** blue gives **$4 + 3 = 7$** options. Pairing **$1$** shirt (**$7$** choices) **and** **$1$** pair of pants (**$3$** choices) gives **$7 \cdot 3 = 21$** outfits.`,
      },
      {
        title: 'Chained multiplication for PINs and codes',
        formula: String.raw`n_1 \cdot n_2 \cdots n_r`,
        text: String.raw`A $4$-digit PIN using digits $0$-$9$ gives **$10$** choices for each of the **$4$** slots, totaling **$10 \cdot 10 \cdot 10 \cdot 10 = 10\,000$** combinations.`,
      },
      {
        title: 'Worst-case threshold formula',
        formula: String.raw`N_{\min} = k(m - 1) + 1`,
        text: String.raw`To guarantee at least **$m$** elements in the same group out of **$k$** groups, fill each group with **$m - 1$** elements first ($k(m - 1)$ total), then **$1$** more element forces a group of size **$m$**.`,
      },
      {
        title: 'Guaranteed match without identifying which group',
        formula: String.raw`N = 13,\ k = 12 \implies \lceil 13 / 12 \rceil = 2`,
        text: String.raw`Among any **$13$** people, at least **$2$** share a birth month because there are **$12$** months (groups). We do not know which month it is, yet a match is $100\%$ guaranteed.`,
      },
    ],
    examples: [
      String.raw`There are **$3$** roads from city $A$ to $B$ and **$4$** roads from $B$ to $C$. Each of the $3$ first legs pairs with $4$ second legs, so by the **multiplication rule** there are **$3 \cdot 4 = 12$** routes in total.`,
      String.raw`A dark bag holds black, white, and blue socks (**$k = 3$** color groups). Drawing $3$ socks could still give $1$ of each color, so drawing **$N = 3 + 1 = 4$** socks guarantees a matching pair because $\lceil 4 / 3 \rceil = 2$.`,
    ],
    exercises: [
      {
        question: String.raw`How many $3$-digit numbers can be formed from the digits $\{1, 2, 3, 4, 5\}$: a) with repetition allowed, b) without repetition?`,
        solution: String.raw`**With repetition**, each of the **$3$** slots has **$5$** choices: **$5 \cdot 5 \cdot 5 = 125$** numbers. **Without repetition**, the first slot has $5$ choices, the second has $4$, and the third has $3$: **$5 \cdot 4 \cdot 3 = 60$** numbers.`,
      },
      {
        question: String.raw`A class has $25$ students. Show that at least $4$ of them were born on the same day of the week.`,
        solution: String.raw`The $7$ days of the week partition the students into **$k = 7$** disjoint groups, with **$N = 25$** students total. By the generalized pigeonhole principle, at least one weekday holds at least **$\lceil 25 / 7 \rceil = \lceil 3.57\dots \rceil = 4$** birthdays.`,
      },
    ],
  },
  interactive: {
    type: 'pigeonhole-lab',
    title: {
      bg: 'Принцип на Дирихле: N елемента в k групи',
      en: 'Pigeonhole principle: N elements in k groups',
    },
    intro: {
      bg: String.raw`Задай броя на елементите $N$ и групите $k$, за да видиш най-равномерното възможно разпределение и защо поне една група задължително съдържа $\lceil N/k \rceil$ елемента.`,
      en: String.raw`Adjust the number of elements $N$ and groups $k$ to inspect the most balanced possible partition and why at least one group must still contain $\lceil N/k \rceil$ elements.`,
    },
  },
};
