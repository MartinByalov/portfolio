// Lesson: Inclusion-Exclusion Principle and Derangements (BG + EN, clear human explanations, bold key terms, complete step-by-step proofs)
export default {
  meta: {
    id: 'inclusion-exclusion-and-derangements',
    order: 3,
    year: 1708,
    yearLabel: { bg: '1708 г.', en: '1708' },
    figure: { bg: 'Пиер Реймон дьо Монмор', en: 'Pierre Raymond de Montmort' },
    timelineNote: {
      bg: 'Пиер дьо Монмор поставя задачата за безредиците и показва силата на принципа на включване и изключване за преброяване без повторение.',
      en: 'Pierre de Montmort poses the derangement problem, showcasing the power of inclusion-exclusion for counting overlapping sets without double counting.',
    },
    historyImage: {
      wikiTitle: 'Pierre_Raymond_de_Montmort',
      caption: {
        bg: 'Пиер Реймон дьо Монмор (1678 - 1719), френски математик, изследвал безредиците и игрите на случайността',
        en: 'Pierre Raymond de Montmort (1678 - 1719), French mathematician who pioneered the study of derangements',
      },
    },
    prerequisites: [
      'mathematics/combinatorics/counting-methods/counting-and-pigeonhole-principles',
      'mathematics/combinatorics/counting-methods/permutations-and-combinations',
      'mathematics/combinatorics/counting-methods/binomial-theorem',
    ],
    next: ['mathematics/combinatorics/counting-methods/recurrence-relations-and-generating-functions'],
  },
  bg: {
    title: 'Принцип на включване и изключване и безредици',
    history: String.raw`Ако в един клас **$18$** души учат английски и **$15$** учат немски, не означава непременно, че общо са $33$, онези, които учат и двата езика, са преброени два пъти. През **1708 г.** френският математик Пиер дьо Монмор използва това наблюдение, за да реши прочутата **задача за разбърканите писма**: ако сложим **$n$** писма наслуки в **$n$** надписани плика, какъв е шансът нито едно писмо да не попадне в правилния плик? Отговорът идва от **принципа на включване и изключване** и клони към **$\frac{1}{e} \approx 36.79\%$** почти независимо от броя на пликовете.`,
    notation: [
      {
        symbol: String.raw`|A \cup B|`,
        meaning: String.raw`Броят елементи, които се намират **поне в едно** от множествата $A$ и $B$.`,
      },
      {
        symbol: String.raw`|A \cap B|`,
        meaning: String.raw`Броят **общи** елементи, които принадлежат едновременно и на $A$, и на $B$.`,
      },
      {
        symbol: String.raw`U`,
        meaning: String.raw`**Универсалното множество**, всички възможни обекти в задачата (например всички $n!$ подредби или всички числа от $1$ до $100$).`,
      },
      {
        symbol: String.raw`D_n`,
        meaning: String.raw`Брой на **безредиците** на $n$ предмета: всички подредби, при които **нито един** предмет не остава на първоначалното си място.`,
      },
      {
        symbol: String.raw`\pi(i) \ne i`,
        meaning: String.raw`Запис за това, че след разбъркване $\pi$ предмет номер $i$ е отишъл на друго място, а не на позиция $i$.`,
      },
      {
        symbol: String.raw`e \approx 2.71828`,
        meaning: String.raw`Ойлеровото число: при големи $n$ делът на безредиците $\frac{D_n}{n!}$ се приближава плътно до **$\frac{1}{e} \approx 36.79\%$**.`,
      },
    ],
    axiomsAndDefinitions: String.raw`За да преброим обекти, които могат да притежават повече от едно свойство, последователно добавяме и изваждаме припокриванията:`,
    axiomsList: [
      String.raw`**Две множества**: сборът $|A| + |B|$ брои общите елементи в $A \cap B$ по **$2$** пъти, затова изваждаме сечението веднъж: **$|A \cup B| = |A| + |B| - |A \cap B|$**.`,
      String.raw`**Три множества**: след като добавим единичните ($+$) и извадим двойните сечения ($-$), елементите в тройното сечение $A \cap B \cap C$ са добавени $3$ пъти и извадени $3$ пъти ($3 - 3 = 0$), затова ги връщаме обратно с $+|A \cap B \cap C|$.`,
      String.raw`**Нито едно свойство**: броят елементи извън всички множества е просто всички обекти минус обединението: **$|U| - |A_1 \cup \dots \cup A_m|$**.`,
      String.raw`**Безредица**: подредба на числата $\{1, 2, \dots, n\}$, при която всяко число е изместено ($\pi(i) \ne i$ за всяко $i$).`,
    ],
    theorem: String.raw`За всеки **$m$** крайни множества $A_1, \dots, A_m$ важи формулата на **включване и изключване** $\left|\bigcup_{i=1}^{m} A_i\right| = \sum_{k=1}^{m} (-1)^{k-1} \sum_{1 \le i_1 < \dots < i_k \le m} |A_{i_1} \cap \dots \cap A_{i_k}|$, а броят на безредиците от **$n$** елемента е **$D_n = n! \sum_{k=0}^{n} \frac{(-1)^k}{k!}$**.`,
    proof: [
      {
        step: String.raw`Първо доказваме формулата за обединението. Нека $x$ е произволен елемент от обединението и нека $x$ принадлежи на точно **$r$** от множествата $A_1, \dots, A_m$ (**$r \ge 1$**).`,
        formula: String.raw`\text{в лявата страна } x \text{ се брои точно } 1 \text{ път}`,
        reason: String.raw`Трябва да проверим, че и в дясната сума елементът $x$ влиза с общ принос точно **$1$** (а за елементите извън всички множества приносът е $0$).`,
      },
      {
        step: String.raw`Проследяваме колко пъти е преброен елементът $x$ в единичните множества, в двойните сечения, в тройните и така нататък до $r$-торните.`,
        formula: String.raw`\text{принос на } x = \binom{r}{1} - \binom{r}{2} + \binom{r}{3} - \dots + (-1)^{r-1}\binom{r}{r}`,
        reason: String.raw`За да попадне $x$ в сечение от $k$ множества, всички $k$ множества трябва да са измежду неговите $r$ множества. Това може да стане по **$\binom{r}{k}$** начина, а знаците се редуват $+, -, +, \dots$`,
      },
      {
        step: String.raw`Изчисляваме тази редуваща се сума чрез Нютоновия бином $(1 - 1)^r = 0$, където разписваме $\binom{r}{0} - \binom{r}{1} + \binom{r}{2} - \dots = 0$.`,
        formula: String.raw`\sum_{k=1}^{r} (-1)^{k-1}\binom{r}{k} = \binom{r}{0} - (1 - 1)^r = 1 - 0 = 1`,
        reason: String.raw`Всеки елемент на обединението получава тегло точно **$1$**, което доказва формулата на включване и изключване за произволен брой множества.`,
      },
      {
        step: String.raw`Сега прилагаме формулата за **безредиците**. Нека $A_i$ е множеството на подредбите, в които елементът $i$ е останал на мястото си ($\pi(i) = i$). Тогава $D_n$ е броят на подредбите извън всяко $A_i$.`,
        formula: String.raw`D_n = n! - \left|\bigcup_{i=1}^{n} A_i\right| = n! + \sum_{k=1}^{n} (-1)^k \binom{n}{k} (n - k)! = n! \sum_{k=0}^{n} \frac{(-1)^k}{k!}`,
        reason: String.raw`Когато **$k$** конкретни елемента са фиксирани по местата си (изборът им става по $\binom{n}{k}$ начина), останалите **$n - k$** елемента могат да се разменят свободно по $(n - k)!$ начина. Като опростим **$\binom{n}{k}(n - k)! = \frac{n!}{k!}$**, получаваме крайния вид за $D_n$.`,
      },
    ],
    keyProperties: [
      {
        title: 'Броене на числа, кратни на a или b в 1..N',
        formula: String.raw`\left\lfloor \frac{N}{a} \right\rfloor + \left\lfloor \frac{N}{b} \right\rfloor - \left\lfloor \frac{N}{\operatorname{lcm}(a, b)} \right\rfloor`,
        text: String.raw`Числата, които се делят и на $a$, и на $b$, са точно кратните на най-малкото общо кратно **$\operatorname{lcm}(a, b)$**, ги изваждаме веднъж, за да не се броят двойно.`,
      },
      {
        title: 'Първите стойности на безредиците Dₙ',
        formula: String.raw`D_1 = 0, \quad D_2 = 1, \quad D_3 = 2, \quad D_4 = 9, \quad D_5 = 44`,
        text: String.raw`Още при **$n = 4$** безредиците са **$9$** от **$24$** (**$37.5\%$**), а при **$n = 5$** са **$44$** от **$120$** (**$36.67\%$**), вече почти точно равни на $\frac{1}{e}$.`,
      },
      {
        title: 'Рекурентна връзка за безредици',
        formula: String.raw`D_n = (n - 1)(D_{n-1} + D_{n-2})`,
        text: String.raw`Първият елемент има **$n - 1$** свободни чужди позиции: или разменя местата си с избрания елемент (остават $D_{n-2}$ безредици), или не разменя (остават $D_{n-1}$).`,
      },
      {
        title: 'Функция на Ойлер φ(n)',
        formula: String.raw`\varphi(n) = n \prod_{p \mid n} \left(1 - \frac{1}{p}\right)`,
        text: String.raw`Броят на числата от $1$ до $n$, които нямат общ делител с $n$, се получава директно като махнем кратните на всички прости делители $p$ на $n$ чрез включване и изключване.`,
      },
    ],
    examples: [
      String.raw`Колко числа от **$1$** до **$100$** се делят на **$2$** или на **$3$**? Делящите се на $2$ са $\lfloor 100/2 \rfloor = 50$, на $3$ са $\lfloor 100/3 \rfloor = 33$, а общите им (кратните на $6$) са $\lfloor 100/6 \rfloor = 16$. Отговорът е **$50 + 33 - 16 = 67$**.`,
      String.raw`Четирима гости оставят шапките си и ги получават наслуки. По колко начина никой няма да получи своята? При **$n = 4$** имаме **$D_4 = 24\left(1 - 1 + \frac{1}{2} - \frac{1}{6} + \frac{1}{24}\right) = 9$** начина, тоест шансът е **$\frac{9}{24} = 37.5\%$**.`,
    ],
    exercises: [
      {
        question: String.raw`В клас от $30$ ученици $18$ учат английски, $15$ учат немски, а $7$ учат и двата езика. Колко ученици не учат нито един от двата езика?`,
        solution: String.raw`Поне един от двата езика учат **$18 + 15 - 7 = 26$** ученици. От всички $30$ изваждаме тези $26$ и получаваме **$30 - 26 = 4$** ученици, които не учат нито един от двата.`,
      },
      {
        question: String.raw`Колко цели числа от $1$ до $60$ НЕ се делят нито на $2$, нито на $3$, нито на $5$?`,
        solution: String.raw`Делящите се на $2, 3, 5$ са съответно **$30, 20, 12$**. Двойните сечения (кратни на $6, 10, 15$) дават **$10, 6, 4$**, а тройното (кратни на $30$) дава **$2$**. Делящите се поне на едно от трите числа са $30 + 20 + 12 - 10 - 6 - 4 + 2 = 44$, тоест извън тях остават **$60 - 44 = 16$** числа.`,
      },
    ],
  },
  en: {
    title: 'Inclusion-Exclusion Principle and Derangements',
    history: String.raw`If **$18$** students in a class study English and **$15$** study German, the total is not necessarily $33$, anyone studying both gets counted twice. In **1708**, French mathematician Pierre de Montmort applied this exact correction to solve the **letter-matching problem**: if **$n$** letters are dropped randomly into **$n$** addressed envelopes, what is the chance that not a single letter hits its own envelope? **Inclusion-exclusion** gives the exact count and shows that the probability stays right around **$\frac{1}{e} \approx 36.79\%$** for large $n$.`,
    notation: [
      {
        symbol: String.raw`|A \cup B|`,
        meaning: String.raw`Number of elements that belong to **at least one** of sets $A$ and $B$.`,
      },
      {
        symbol: String.raw`|A \cap B|`,
        meaning: String.raw`Number of **shared** elements belonging to both $A$ and $B$ at the same time.`,
      },
      {
        symbol: String.raw`U`,
        meaning: String.raw`The **universal set**, every possible object under consideration (such as all $n!$ arrangements or integers $1$ to $100$).`,
      },
      {
        symbol: String.raw`D_n`,
        meaning: String.raw`Count of **derangements** of $n$ items: permutations in which **zero** items remain in their starting spot.`,
      },
      {
        symbol: String.raw`\pi(i) \ne i`,
        meaning: String.raw`Condition saying permutation $\pi$ moves item $i$ away from position $i$.`,
      },
      {
        symbol: String.raw`e \approx 2.71828`,
        meaning: String.raw`Euler’s number: as $n$ grows, the fraction of derangements $\frac{D_n}{n!}$ locks onto **$\frac{1}{e} \approx 36.79\%$**.`,
      },
    ],
    axiomsAndDefinitions: String.raw`To count objects without double-counting overlaps, we alternate adding and subtracting intersections:`,
    axiomsList: [
      String.raw`**Two sets**: adding $|A| + |B|$ counts $A \cap B$ **$2$** times, so we subtract it once: **$|A \cup B| = |A| + |B| - |A \cap B|$**.`,
      String.raw`**Three sets**: after adding singles ($+$) and subtracting pairs ($-$), elements in $A \cap B \cap C$ have been added $3$ times and subtracted $3$ times ($3 - 3 = 0$), so we add $+|A \cap B \cap C|$ back once.`,
      String.raw`**Avoiding all properties**: elements outside every set equal the universe minus the union: **$|U| - |A_1 \cup \dots \cup A_m|$**.`,
      String.raw`**Derangement**: a rearrangement of $\{1, 2, \dots, n\}$ where every number moves ($\pi(i) \ne i$ for every $i$).`,
    ],
    theorem: String.raw`For any **$m$** finite sets $A_1, \dots, A_m$, the **Inclusion-Exclusion Principle** states $\left|\bigcup_{i=1}^{m} A_i\right| = \sum_{k=1}^{m} (-1)^{k-1} \sum_{1 \le i_1 < \dots < i_k \le m} |A_{i_1} \cap \dots \cap A_{i_k}|$, and the number of derangements of **$n$** items is **$D_n = n! \sum_{k=0}^{n} \frac{(-1)^k}{k!}$**.`,
    proof: [
      {
        step: String.raw`First prove the union formula. Take any element $x$ in the union and suppose $x$ lies in exactly **$r$** of the sets $A_1, \dots, A_m$ (**$r \ge 1$**).`,
        formula: String.raw`\text{on the left, } x \text{ is counted exactly } 1 \text{ time}`,
        reason: String.raw`We need to verify that $x$ contributes a net total of **$1$** to the right-hand sum as well (elements in zero sets contribute $0$).`,
      },
      {
        step: String.raw`Count how many times $x$ appears among single sets, pairs, triples, and up to $r$-fold intersections.`,
        formula: String.raw`\text{contribution of } x = \binom{r}{1} - \binom{r}{2} + \binom{r}{3} - \dots + (-1)^{r-1}\binom{r}{r}`,
        reason: String.raw`An intersection of $k$ sets captures $x$ whenever all $k$ sets are picked from the $r$ sets containing $x$. That occurs in **$\binom{r}{k}$** ways with alternating signs $+, -, +, \dots$`,
      },
      {
        step: String.raw`Evaluate that alternating sum using the Binomial Theorem expansion of $(1 - 1)^r = 0$.`,
        formula: String.raw`\sum_{k=1}^{r} (-1)^{k-1}\binom{r}{k} = \binom{r}{0} - (1 - 1)^r = 1 - 0 = 1`,
        reason: String.raw`Every element in the union receives net weight **$1$**, completing the proof for any $m$ sets.`,
      },
      {
        step: String.raw`Now apply this to **derangements**. Let $A_i$ be the permutations fixing item $i$ in place ($\pi(i) = i$). Then $D_n$ counts permutations outside every $A_i$.`,
        formula: String.raw`D_n = n! - \left|\bigcup_{i=1}^{n} A_i\right| = n! + \sum_{k=1}^{n} (-1)^k \binom{n}{k} (n - k)! = n! \sum_{k=0}^{n} \frac{(-1)^k}{k!}`,
        reason: String.raw`Fixing **$k$** chosen items (in $\binom{n}{k}$ ways) leaves the remaining **$n - k$** items free to permute in $(n - k)!$ ways. Simplifying **$\binom{n}{k}(n - k)! = \frac{n!}{k!}$** yields $D_n$.`,
      },
    ],
    keyProperties: [
      {
        title: 'Counting multiples of a or b in 1..N',
        formula: String.raw`\left\lfloor \frac{N}{a} \right\rfloor + \left\lfloor \frac{N}{b} \right\rfloor - \left\lfloor \frac{N}{\operatorname{lcm}(a, b)} \right\rfloor`,
        text: String.raw`Numbers divisible by both $a$ and $b$ are multiples of **$\operatorname{lcm}(a, b)$**, subtract them once so they are not counted twice.`,
      },
      {
        title: 'First derangement values Dₙ',
        formula: String.raw`D_1 = 0, \quad D_2 = 1, \quad D_3 = 2, \quad D_4 = 9, \quad D_5 = 44`,
        text: String.raw`Already at **$n = 4$**, **$9$** out of **$24$** (**$37.5\%$**) are derangements, and at **$n = 5$**, **$44$** out of **$120$** (**$36.67\%$**) sit right beside $\frac{1}{e}$.`,
      },
      {
        title: 'Recurrence for derangements',
        formula: String.raw`D_n = (n - 1)(D_{n-1} + D_{n-2})`,
        text: String.raw`Item $1$ has **$n - 1$** other spots: either it swaps directly with the occupant of its new spot ($D_{n-2}$ ways left) or does not ($D_{n-1}$ ways left).`,
      },
      {
        title: 'Euler’s totient function φ(n)',
        formula: String.raw`\varphi(n) = n \prod_{p \mid n} \left(1 - \frac{1}{p}\right)`,
        text: String.raw`Counting integers from $1$ to $n$ sharing no factor with $n$ follows straight from inclusion-exclusion over the prime divisors $p$ of $n$.`,
      },
    ],
    examples: [
      String.raw`How many integers from **$1$** to **$100$** are divisible by **$2$** or **$3$**? There are $\lfloor 100/2 \rfloor = 50$ even numbers, $\lfloor 100/3 \rfloor = 33$ multiples of $3$, and $\lfloor 100/6 \rfloor = 16$ multiples of $6$, giving **$50 + 33 - 16 = 67$**.`,
      String.raw`Four guests check their hats and receive them back randomly. The count of complete mismatches is **$D_4 = 24\left(1 - 1 + \frac{1}{2} - \frac{1}{6} + \frac{1}{24}\right) = 9$**, giving probability **$\frac{9}{24} = 37.5\%$**.`,
    ],
    exercises: [
      {
        question: String.raw`In a class of $30$ students, $18$ study English, $15$ study German, and $7$ study both. How many study neither language?`,
        solution: String.raw`Those studying at least one language total **$18 + 15 - 7 = 26$**. Subtracting from all $30$ leaves **$30 - 26 = 4$** students studying neither.`,
      },
      {
        question: String.raw`How many integers from $1$ to $60$ are divisible by NONE of $2$, $3$, or $5$?`,
        solution: String.raw`Multiples of $2, 3, 5$ number **$30, 20, 12$**. Pairwise intersections ($6, 10, 15$) give **$10, 6, 4$**, and multiples of $30$ give **$2$**. The union has $30 + 20 + 12 - 10 - 6 - 4 + 2 = 44$ numbers, leaving **$60 - 44 = 16$**.`,
      },
    ],
  },
  interactive: {
    type: 'inclusion-exclusion-lab',
    title: {
      bg: 'Диаграма на Вен за кратни в 1..N и безредици Dₙ',
      en: 'Three-set Venn diagram for multiples in 1..N',
    },
    intro: {
      bg: String.raw`Задай горната граница $N$ и три делителя $a, b, c$, за да видиш точния брой числа във всяка от $8$-те области на диаграмата на Вен без двойно преброяване.`,
      en: String.raw`Choose an upper bound $N$ and three divisors $a, b, c$ to inspect the exact integer count in every one of the $8$ Venn regions with zero double counting.`,
    },
  },
};
