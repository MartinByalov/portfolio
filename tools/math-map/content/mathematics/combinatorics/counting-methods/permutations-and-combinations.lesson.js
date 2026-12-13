// Lesson: Permutations, Combinations, and Pascal's Triangle (BG + EN, clear human explanations, bold key terms, complete step-by-step proofs)
export default {
  meta: {
    id: 'permutations-and-combinations',
    order: 1,
    year: 1654,
    yearLabel: { bg: '1654 г.', en: '1654' },
    figure: { bg: 'Блез Паскал', en: 'Blaise Pascal' },
    timelineNote: {
      bg: 'Блез Паскал публикува трактата си за аритметичния триъгълник, обединявайки правилата за броене на комбинации.',
      en: 'Blaise Pascal publishes his Treatise on the Arithmetical Triangle, unifying the rules of combinations.',
    },
    historyImage: {
      wikiTitle: 'Blaise_Pascal',
      caption: {
        bg: 'Блез Паскал (1623 - 1662), изследвал свойствата на аритметичния триъгълник и комбинациите',
        en: 'Blaise Pascal (1623 - 1662), who systematized the arithmetical triangle and combinations',
      },
    },
    prerequisites: [
      'mathematics/arithmetic/natural/counting',
      'mathematics/arithmetic/natural/addition-and-multiplication',
    ],
    next: ['mathematics/combinatorics/probability/classical-probability'],
  },
  bg: {
    title: 'Пермутации, комбинации и триъгълник на Паскал',
    history: String.raw`По колко различни начина можем да подредим **$5$** книги на рафт, или да изберем отбор от **$3$** души измежду **$10$** желаещи? Вместо да изписваме хиляди варианти един по един, **комбинаториката** ни дава точни правила за [[mathematics/arithmetic/natural/counting|преброяване]]. Още в Индия и Китай математиците познавали числовата таблица на биномните коефициенти, а през **1654 г.** френският математик Блез Паскал събира и доказва нейните закони в прочутия си труд за „аритметичния триъгълник“, известен днес като **триъгълника на Паскал**.`,
    notation: [
      {
        symbol: String.raw`n!`,
        meaning: String.raw`Чете се **„$n$ факториел“**: произведението на всички естествени числа от **$1$** до **$n$**, тоест $n! = 1 \cdot 2 \cdot 3 \cdots n$. По договорка **$0! = 1$**.`,
      },
      {
        symbol: String.raw`P_n`,
        meaning: String.raw`Брой на **пермутациите** (подрежданията в редица) на всичките **$n$** различни елемента, равен на **$n!$**.`,
      },
      {
        symbol: String.raw`V_n^k`,
        meaning: String.raw`Брой на **вариациите**: избор на **$k$** елемента от общо **$n$**, когато **редът им има значение** ($V_n^k = \frac{n!}{(n - k)!}$).`,
      },
      {
        symbol: String.raw`\binom{n}{k} \text{ или } C_n^k`,
        meaning: String.raw`Чете се **„$n$ над $k$“** (**комбинации** от $n$ елемента по $k$): броят начини да изберем група от **$k$** елемента измежду **$n$**, когато **редът няма значение**.`,
      },
      {
        symbol: String.raw`0 \le k \le n`,
        meaning: String.raw`Условие, че можем да изберем най-малко **$0$** и най-много всички **$n$** налични елемента.`,
      },
      {
        symbol: String.raw`\binom{n}{k} = \binom{n - 1}{k - 1} + \binom{n - 1}{k}`,
        meaning: String.raw`**Правилото на Паскал**: всяко число в триъгълника на Паскал е равно на сбора от двете числа точно над него.`,
      },
    ],
    axiomsAndDefinitions: String.raw`Цялата комбинаторика тръгва от [[mathematics/combinatorics/counting-methods/counting-and-pigeonhole-principles|принципите за преброяване]] и [[mathematics/arithmetic/natural/addition-and-multiplication|умножението]], и от един основен въпрос: **има ли значение редът**, в който избираме елементите?`,
    axiomsList: [
      String.raw`**Правило за умножение**: ако първият избор може да стане по **$m$** начина и след него вторият може да стане по **$n$** начина, двата избора заедно стават по **$m \cdot n$** начина.`,
      String.raw`**Пермутации ($P_n = n!$)**: подреждаме всички **$n$** елемента в редица. За първото място имаме $n$ избора, за второто, $n - 1$, и така до **$1$** за последното, общо $n \cdot (n - 1) \cdots 1 = n!$.`,
      String.raw`**Вариации ($V_n^k$)**: избираме **$k$** елемента, като **редът е важен** (например **$1$-во**, **$2$-ро** и **$3$-то** място в състезание). Имаме $n$ избора за първия, $n - 1$ за втория и $n - k + 1$ за $k$-тия, което прави $V_n^k = \frac{n!}{(n - k)!}$.`,
      String.raw`**Комбинации ($\binom{n}{k}$)**: избираме група от **$k$** елемента, без да ни интересува кой е избран първи (например отбор от $k$ души). Понеже всяка такава група може да се подреди вътрешно по **$k!$** начина, делим вариациите на **$k!$**.`,
    ],
    theorem: String.raw`Броят на начините да изберем **$k$** елемента измежду **$n$** без значение от реда е **$\binom{n}{k} = \frac{n!}{k!(n - k)!}$**, и за всяко $1 \le k \le n - 1$ важи **тъждеството на Паскал** **$\binom{n}{k} = \binom{n - 1}{k - 1} + \binom{n - 1}{k}$**.`,
    proof: [
      {
        step: String.raw`Първо извеждаме формулата за $\binom{n}{k}$. Всеки подреден списък от **$k$** различни елемента ($V_n^k$) може да се получи в **две стъпки**: първо избираме самата група от $k$ елемента без ред ($\binom{n}{k}$ начина), а после подреждаме тези $k$ елемента в редица ($k!$ начина).`,
        formula: String.raw`V_n^k = \binom{n}{k} \cdot k! \implies \binom{n}{k} = \frac{V_n^k}{k!} = \frac{n!}{k!(n - k)!}`,
        reason: String.raw`Понеже във вариациите всяка една и съща група от $k$ елемента се повтаря точно **$k!$** пъти в различни подредби, деленето на $k!$ премахва тези повторения и оставя броя на самите групи.`,
      },
      {
        step: String.raw`Сега доказваме **правилото на Паскал**. Нека имаме **$n$** номерирани предмета от **$1$** до **$n$** и искаме да изберем група от **$k$** от тях. Отделяме наум един конкретен предмет, например предмет номер **$n$** (последния в списъка).`,
        formula: String.raw`\text{общо избори на } k \text{ елемента} = (\text{избори, съдържащи предмет } n) + (\text{избори без предмет } n)`,
        reason: String.raw`Всяка възможна група от $k$ елемента или **включва** последния предмет $n$, или **не го включва**. Двата случая не се пресичат и обхващат всички възможности.`,
      },
      {
        step: String.raw`Преброяваме двата случая поотделно, като в двата остават **$n - 1$** други предмета (номера от $1$ до $n - 1$).`,
        formula: String.raw`\text{съдържа предмет } n: \binom{n - 1}{k - 1}, \qquad \text{без предмет } n: \binom{n - 1}{k}`,
        reason: String.raw`Ако предмет $n$ **е взет** в групата, остава да изберем още само **$k - 1$** предмета измежду останалите **$n - 1$**, това става по $\binom{n - 1}{k - 1}$ начина. Ако предмет $n$ **не е взет**, трябва да изберем всичките **$k$** предмета измежду останалите **$n - 1$**, по $\binom{n - 1}{k}$ начина.`,
      },
      {
        step: String.raw`Събираме броя на двата непресичащи се случая по [[mathematics/combinatorics/counting-methods/counting-and-pigeonhole-principles|правилото за събиране]] и получаваме тъждеството на Паскал.`,
        formula: String.raw`\binom{n}{k} = \binom{n - 1}{k - 1} + \binom{n - 1}{k}`,
        reason: String.raw`Така всяко число в **триъгълника на Паскал** се намира, като съберем двете числа точно над него в предишния ред, без да пресмятаме големи факториели.`,
      },
    ],
    keyProperties: [
      {
        title: 'Симетрия на комбинациите',
        formula: String.raw`\binom{n}{k} = \binom{n}{n - k}`,
        text: String.raw`Да избереш **$k$** предмета, които да вземеш, е точно същото като да избереш останалите **$n - k$**, които да оставиш. Затова всеки ред в триъгълника на Паскал е огледално симетричен.`,
      },
      {
        title: 'Крайни стойности',
        formula: String.raw`\binom{n}{0} = 1, \qquad \binom{n}{n} = 1, \qquad \binom{n}{1} = n`,
        text: String.raw`Има точно **$1$** начин да не избереш нищо, **$1$** начин да вземеш всичко и **$n$** начина да избереш един предмет.`,
      },
      {
        title: 'Сборът на всеки ред е степен на 2',
        formula: String.raw`\binom{n}{0} + \binom{n}{1} + \dots + \binom{n}{n} = 2^n`,
        text: String.raw`Сборът брои всички възможни подмножества от **$n$** елемента: за всеки елемент решаваме измежду **$2$** варианта („включвам го“ или „не го включвам“), което дава общо **$2^n$**.`,
      },
      {
        title: 'Връзка с Нютоновия бином',
        formula: String.raw`(a + b)^n = \sum_{k=0}^{n} \binom{n}{k} a^{n-k} b^k`,
        text: String.raw`Числата от $n$-тия ред на триъгълника на Паскал са точно коефициентите в [[mathematics/combinatorics/counting-methods/binomial-theorem|Нютоновия бином]] за $(a + b)^n$, например $(a + b)^3 = a^3 + 3a^2b + 3ab^2 + b^3$.`,
      },
    ],
    examples: [
      String.raw`По колко начина можем да подредим **$5$** книги на рафт? Редът има значение и участват всички **$5$** книги: за първото място имаме $5$ избора, после $4$, $3$, $2$ и $1$, тоест **$P_5 = 5! = 5 \cdot 4 \cdot 3 \cdot 2 \cdot 1 = 120$** начина.`,
      String.raw`По колко начина можем да изберем отбор от **$3$** души измежду **$10$** желаещи? Редът в отбора няма значение, затова прилагаме комбинации: **$\binom{10}{3} = \frac{10!}{3! \cdot 7!} = \frac{10 \cdot 9 \cdot 8}{3 \cdot 2 \cdot 1} = 120$** начина.`,
    ],
    exercises: [
      {
        question: String.raw`Пресметни $\binom{7}{3}$ и провери, че е равно на $\binom{7}{4}$.`,
        solution: String.raw`Пресмятаме директно: **$\binom{7}{3} = \frac{7 \cdot 6 \cdot 5}{3 \cdot 2 \cdot 1} = 35$**. За **$\binom{7}{4} = \frac{7 \cdot 6 \cdot 5 \cdot 4}{4 \cdot 3 \cdot 2 \cdot 1}$** съкращаваме $4 \cdot 3 \cdot 2 \cdot 1$ и отново остава **$\frac{7 \cdot 6 \cdot 5}{3 \cdot 2 \cdot 1} = 35$**, което потвърждава симетрията.`,
      },
      {
        question: String.raw`На турнир участват **$5$** отбора и всеки играе срещу всеки точно по веднъж. Колко мача ще се изиграят общо?`,
        solution: String.raw`Всеки мач представлява двойка от **$2$** отбора измежду **$5$**, без значение кой е написан пръв. Затова общият брой мачове е **$\binom{5}{2} = \frac{5 \cdot 4}{2} = 10$**.`,
      },
    ],
  },
  en: {
    title: 'Permutations, Combinations, and Pascal’s Triangle',
    history: String.raw`In how many ways can you arrange **$5$** books on a shelf, or choose a team of **$3$** people from **$10$** volunteers? Instead of listing thousands of outcomes one by one, **combinatorics** gives exact [[mathematics/arithmetic/natural/counting|counting]] rules. Number tables of binomial coefficients were already known in ancient India and China, and in **1654** French mathematician Blaise Pascal gathered and proved their laws in his treatise on the arithmetical triangle, known today as **Pascal’s triangle**.`,
    notation: [
      {
        symbol: String.raw`n!`,
        meaning: String.raw`Read **"$n$ factorial"**: the product of all positive integers from **$1$** to **$n$**, so $n! = 1 \cdot 2 \cdot 3 \cdots n$. By convention **$0! = 1$**.`,
      },
      {
        symbol: String.raw`P_n`,
        meaning: String.raw`Number of **permutations** (arrangements in a row) of all **$n$** distinct items, equal to **$n!$**.`,
      },
      {
        symbol: String.raw`V_n^k`,
        meaning: String.raw`Number of **ordered selections** ($k$-permutations) of **$k$** items chosen from **$n$** when **order matters** ($V_n^k = \frac{n!}{(n - k)!}$).`,
      },
      {
        symbol: String.raw`\binom{n}{k} \text{ or } C_n^k`,
        meaning: String.raw`Read **"$n$ choose $k$"** (**combinations**): the number of ways to pick an unordered group of **$k$** items from **$n$** available items.`,
      },
      {
        symbol: String.raw`0 \le k \le n`,
        meaning: String.raw`Constraint ensuring we select at least **$0$** and at most all **$n$** available items.`,
      },
      {
        symbol: String.raw`\binom{n}{k} = \binom{n - 1}{k - 1} + \binom{n - 1}{k}`,
        meaning: String.raw`**Pascal’s rule**: every number in Pascal’s triangle equals the sum of the two numbers directly above it.`,
      },
    ],
    axiomsAndDefinitions: String.raw`All counting builds from [[mathematics/combinatorics/counting-methods/counting-and-pigeonhole-principles|counting principles]] and [[mathematics/arithmetic/natural/addition-and-multiplication|multiplication]], anchored in one central question: **does the order of selection matter?**`,
    axiomsList: [
      String.raw`**Multiplication rule**: if the first step has **$m$** choices and after it the second step has **$n$** choices, both together yield **$m \cdot n$** outcomes.`,
      String.raw`**Permutations ($P_n = n!$)**: arranging all **$n$** items in a line gives $n$ choices for position 1, $n - 1$ for position 2, down to **$1$** for the last slot, totaling $n!$.`,
      String.raw`**Ordered selections ($V_n^k$)**: choosing **$k$** items where **order matters** (such as **1st**, **2nd**, and **3rd** place) gives $n$ choices, then $n - 1$, down to $n - k + 1$, totaling $\frac{n!}{(n - k)!}$.`,
      String.raw`**Combinations ($\binom{n}{k}$)**: choosing an **unordered** group of **$k$** items (like a team of $k$ players). Since each group has **$k!$** internal orderings, we divide $V_n^k$ by **$k!$**.`,
    ],
    theorem: String.raw`The number of ways to select **$k$** items from **$n$** without regard to order is **$\binom{n}{k} = \frac{n!}{k!(n - k)!}$**, and for all $1 \le k \le n - 1$ it satisfies **Pascal’s identity** **$\binom{n}{k} = \binom{n - 1}{k - 1} + \binom{n - 1}{k}$**.`,
    proof: [
      {
        step: String.raw`First derive the combination formula. Every ordered list of **$k$** items ($V_n^k$) can be built in **two steps**: first choose which $k$ items are in the group ($\binom{n}{k}$ ways), then arrange those $k$ items in order ($k!$ ways).`,
        formula: String.raw`V_n^k = \binom{n}{k} \cdot k! \implies \binom{n}{k} = \frac{V_n^k}{k!} = \frac{n!}{k!(n - k)!}`,
        reason: String.raw`Each unordered subset of size $k$ appears **$k!$** times among ordered lists, so dividing by $k!$ removes order duplicates.`,
      },
      {
        step: String.raw`Now prove **Pascal’s rule** directly. Suppose we have **$n$** numbered items from **$1$** to **$n$** and want to choose a subset of **$k$** items. Single out one specific item, say item number **$n$** (the last item in the list).`,
        formula: String.raw`\text{all } k\text{-item choices} = (\text{choices containing item } n) + (\text{choices without item } n)`,
        reason: String.raw`Every $k$-element subset either **includes** item $n$ or **excludes** item $n$, with zero overlap between the two cases.`,
      },
      {
        step: String.raw`Count each case separately among the remaining **$n - 1$** items (numbered $1$ through $n - 1$).`,
        formula: String.raw`\text{containing item } n: \binom{n - 1}{k - 1}, \qquad \text{without item } n: \binom{n - 1}{k}`,
        reason: String.raw`If item $n$ **is included**, we only need **$k - 1$** more items from the remaining **$n - 1$**, giving $\binom{n - 1}{k - 1}$ choices. If item $n$ **is excluded**, we choose all **$k$** items from the remaining **$n - 1$**, giving $\binom{n - 1}{k}$ choices.`,
      },
      {
        step: String.raw`Add the two disjoint counts by the [[mathematics/combinatorics/counting-methods/counting-and-pigeonhole-principles|addition rule]] to obtain Pascal’s identity.`,
        formula: String.raw`\binom{n}{k} = \binom{n - 1}{k - 1} + \binom{n - 1}{k}`,
        reason: String.raw`Each row of **Pascal’s triangle** can therefore be built by adding pairs of neighbors from the row above, without computing factorials.`,
      },
    ],
    keyProperties: [
      {
        title: 'Symmetry of combinations',
        formula: String.raw`\binom{n}{k} = \binom{n}{n - k}`,
        text: String.raw`Choosing **$k$** items to take is the exact same act as choosing the remaining **$n - k$** items to leave behind, making Pascal’s triangle mirror-symmetric.`,
      },
      {
        title: 'Boundary values',
        formula: String.raw`\binom{n}{0} = 1, \qquad \binom{n}{n} = 1, \qquad \binom{n}{1} = n`,
        text: String.raw`There is **$1$** way to pick nothing, **$1$** way to take everything, and **$n$** ways to pick one item.`,
      },
      {
        title: 'Each row sums to a power of 2',
        formula: String.raw`\binom{n}{0} + \binom{n}{1} + \dots + \binom{n}{n} = 2^n`,
        text: String.raw`The row sum counts every subset of **$n$** items: for each item we choose between **$2$** options ("include" or "exclude"), yielding **$2^n$**.`,
      },
      {
        title: 'Link to the Binomial Theorem',
        formula: String.raw`(a + b)^n = \sum_{k=0}^{n} \binom{n}{k} a^{n-k} b^k`,
        text: String.raw`Row $n$ of Pascal’s triangle supplies the exact coefficients of the [[mathematics/combinatorics/counting-methods/binomial-theorem|Binomial Theorem]] for $(a + b)^n$, such as $(a + b)^3 = a^3 + 3a^2b + 3ab^2 + b^3$.`,
      },
    ],
    examples: [
      String.raw`In how many ways can **$5$** books be arranged on a shelf? Order matters and all **$5$** books are placed: $5$ choices for slot 1, then $4$, $3$, $2$, and $1$, giving **$P_5 = 5! = 120$** ways.`,
      String.raw`In how many ways can a **$3$**-person team be picked from **$10$** applicants? Order does not matter, so we use combinations: **$\binom{10}{3} = \frac{10!}{3! \cdot 7!} = \frac{10 \cdot 9 \cdot 8}{3 \cdot 2 \cdot 1} = 120$** teams.`,
    ],
    exercises: [
      {
        question: String.raw`Compute $\binom{7}{3}$ and verify that it equals $\binom{7}{4}$.`,
        solution: String.raw`Direct computation gives **$\binom{7}{3} = \frac{7 \cdot 6 \cdot 5}{3 \cdot 2 \cdot 1} = 35$**. For **$\binom{7}{4} = \frac{7 \cdot 6 \cdot 5 \cdot 4}{4 \cdot 3 \cdot 2 \cdot 1}$**, canceling $4 \cdot 3 \cdot 2 \cdot 1$ leaves the same **$35$**, confirming symmetry.`,
      },
      {
        question: String.raw`In a **$5$**-team tournament, every team plays every other team once. How many games are played in total?`,
        solution: String.raw`Each game is an unordered pair of **$2$** teams out of **$5$**, giving **$\binom{5}{2} = \frac{5 \cdot 4}{2} = 10$** games.`,
      },
    ],
  },
  interactive: {
    type: 'pascal-combinatorics-lab',
    title: {
      bg: 'Триъгълник на Паскал и комбинации C(n, k)',
      en: 'Pascal’s triangle and combinations C(n, k)',
    },
    intro: {
      bg: String.raw`Избери $n$ и $k$, за да видиш избраната клетка в триъгълника на Паскал, двете клетки над нея, които я образуват чрез събиране, както и стойностите на $n!$, $V_n^k$ и $\binom{n}{k}$.`,
      en: String.raw`Choose $n$ and $k$ to highlight the cell in Pascal’s triangle, the two parent cells summing to it, and the values of $n!$, $V_n^k$, and $\binom{n}{k}$.`,
    },
  },
};
