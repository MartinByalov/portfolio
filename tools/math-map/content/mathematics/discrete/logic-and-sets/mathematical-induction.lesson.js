// Lesson: Mathematical Induction (BG + EN, sequential natural language)
export default {
  meta: {
    id: 'mathematical-induction',
    order: 3,
    year: 1575,
    yearLabel: { bg: '1575 г.', en: '1575' },
    figure: { bg: 'Франческо Мавролико и Блез Паскал', en: 'Francesco Maurolico & Blaise Pascal' },
    timelineNote: {
      bg: 'Франческо Мавролико прилага първото явно доказателство по математическа индукция за сумата на нечетните числа, а Блез Паскал я формулира в модерен вид.',
      en: 'Francesco Maurolico publishes the first explicit proof by mathematical induction for the sum of odd numbers, later refined by Blaise Pascal.',
    },
    historyImage: {
      wikiTitle: 'Francesco_Maurolico',
      caption: {
        bg: 'Франческо Мавролико (1494 - 1575), пръв приложил принципа на математическата индукция в „Arithmeticorum Libri Duo“',
        en: 'Francesco Maurolico (1494 - 1575), who gave the first explicit proof by mathematical induction in Arithmeticorum Libri Duo',
      },
    },
    prerequisites: [
      'mathematics/arithmetic/natural/peano-axioms',
      'mathematics/discrete/logic-and-sets/propositional-logic-and-de-morgan',
    ],
    next: ['mathematics/discrete/graph-theory/graphs-and-handshaking-lemma'],
  },
  bg: {
    title: 'Математическа индукция',
    history: String.raw`Как можем да докажем, че една формула е вярна за **всяко** естествено число $n = 1, 2, 3, \dots$, без да проверяваме безброй много случаи един по един? През **$1575$ г.** италианският математик **Франческо Мавролико** показва, че сумата на първите $n$ нечетни числа винаги е $n^2$, като свързва всяка стъпка със следващата. По-късно **Блез Паскал** изяснява метода до съвременния му вид, а през XIX век той влиза директно в [[mathematics/arithmetic/natural/peano-axioms|аксиомите на Пеано]] като **принцип на математическата индукция**, един от най-силните инструменти в цялата математика.`,
    notation: [
      {
        symbol: String.raw`P(n)`,
        meaning: String.raw`**Твърдение, зависещо от естественото число $n$** (например $P(n)$: „$1 + 2 + \dots + n = \frac{n(n+1)}{2}$“).`,
      },
      {
        symbol: String.raw`P(1)`,
        meaning: String.raw`**База на индукцията**: директната проверка, че твърдението е вярно за най-малкото начално число (обикновено $n = 1$ или $n = 0$).`,
      },
      {
        symbol: String.raw`P(k) \implies P(k+1)`,
        meaning: String.raw`**Индукционна стъпка**: доказателството (чрез [[mathematics/discrete/logic-and-sets/propositional-logic-and-de-morgan|импликация]]), че ако твърдението е вярно за произволно число $k$, то задължително остава вярно и за следващото число $k + 1$.`,
      },
      {
        symbol: String.raw`\sum_{i=1}^{n} a_i`,
        meaning: String.raw`**Знак за сума**: съкратен запис на сбора $a_1 + a_2 + \dots + a_n$, където индексът $i$ пробягва всички цели числа от **$1$** до **$n$**.`,
      },
      {
        symbol: String.raw`\forall n \in \mathbb{N}`,
        meaning: String.raw`Чете се **„за всяко естествено число $n$“**. Знакът $\forall$ (обърнато A) означава „за всяко“.`,
      },
    ],
    axiomsAndDefinitions: String.raw`Принципът на математическата индукция действа като безкрайна редица от **плочки домино**: ако бутнем първата плочка (**база**) и сме сигурни, че всяка паднала плочка бута следващата (**индукционна стъпка**), то ще паднат **всички** плочки. Методът има три задължителни части:`,
    axiomsList: [
      String.raw`**База ($n = n_0$)**: заместваме началното число $n_0$ (най-често **$1$**) в лявата и дясната страна на $P(n)$ и проверяваме с директна сметка, че равенството или неравенството е вярно.`,
      String.raw`**Индукционно предположение**: избираме произволно цяло число $k \ge n_0$ и приемаме, че твърдението $P(k)$ вече е вярно.`,
      String.raw`**Индукционен преход ($k \to k + 1$)**: използвайки предположението $P(k)$, доказваме с алгебрични или логически преобразувания, че $P(k + 1)$ също е вярно.`,
      String.raw`**Силна индукция**: вариант на метода, при който в стъпката за $k + 1$ имаме право да използваме верността не само на $P(k)$, а на **всички** предходни случаи $P(n_0), \dots, P(k)$ (така се доказва разлагането на [[mathematics/arithmetic/integers/primes-and-factorization|прости множители]]).`,
    ],
    theorem: String.raw`**Принцип на математическата индукция и сума на първите $n$ естествени числа**: за всяко естествено число **$n \ge 1$** сборът на първите $n$ естествени числа е равен на **$1 + 2 + 3 + \dots + n = \frac{n(n + 1)}{2}$**.`,
    proof: [
      {
        step: String.raw`**База на индукцията ($n = 1$)**: проверяваме лявата и дясната страна на формулата за $n = 1$.`,
        formula: String.raw`\text{Лява страна} = 1, \qquad \text{Дясна страна} = \frac{1 \cdot (1 + 1)}{2} = \frac{2}{2} = 1`,
        reason: String.raw`Двете страни съвпадат и дават **$1$**, следователно базовото твърдение $P(1)$ е вярно.`,
      },
      {
        step: String.raw`**Индукционно предположение**: нека за някое произволно естествено число $k \ge 1$ твърдението $P(k)$ е вярно.`,
        formula: String.raw`1 + 2 + \dots + k = \frac{k(k + 1)}{2}`,
        reason: String.raw`Приемаме тази формула за $k$ като дадена и целта ни е да получим същата формула с $k + 1$ на мястото на $k$, тоест $\frac{(k + 1)(k + 2)}{2}$.`,
      },
      {
        step: String.raw`**Индукционна стъпка ($k \to k + 1$)**: разглеждаме сумата до $k + 1$, отделяме първите $k$ събираеми и ги заменяме по индукционното предположение.`,
        formula: String.raw`(1 + 2 + \dots + k) + (k + 1) = \frac{k(k + 1)}{2} + (k + 1)`,
        reason: String.raw`Сумата до $k + 1$ се получава от сумата до $k$, като добавим единственото ново събираемо $(k + 1)$.`,
      },
      {
        step: String.raw`Привеждаме под общ знаменател **$2$** и изнасяме общия множител **$(k + 1)$** пред скоби.`,
        formula: String.raw`\frac{k(k + 1) + 2(k + 1)}{2} = \frac{(k + 1)(k + 2)}{2} = \frac{(k + 1)\big((k + 1) + 1\big)}{2}`,
        reason: String.raw`Получихме точно формулата $P(k + 1)$. Щом базата $P(1)$ е вярна и от всяко $P(k)$ следва $P(k + 1)$, по принципа на математическата индукция формулата е вярна за **всяко** естествено число $n \ge 1$.`,
      },
    ],
    keyProperties: [
      {
        title: 'Сума на първите n нечетни числа (Мавролико)',
        formula: String.raw`1 + 3 + 5 + \dots + (2n - 1) = n^2`,
        text: String.raw`Прибавянето на следващото нечетно число $(2k + 1)$ към $k^2$ дава **$k^2 + 2k + 1 = (k + 1)^2$**, точно един Г-образен слой около квадрата $k \times k$.`,
      },
      {
        title: 'Сума на степените на двойката',
        formula: String.raw`1 + 2 + 4 + \dots + 2^n = 2^{n+1} - 1`,
        text: String.raw`Всяка степен $2^n$ е с **$1$** по-голяма от сбора на всички по-малки степени на **$2$** преди нея.`,
      },
      {
        title: 'Защо базата е задължителна',
        formula: String.raw`P(k):\, 1 + 2 + \dots + k = \frac{k(k+1)}{2} + 5`,
        text: String.raw`За това грешно твърдение преходът $P(k) \implies P(k+1)$ минава алгебрично, но базата **$P(1)$** е невярна ($1 \neq 6$). Без вярна база веригата никога не започва.`,
      },
      {
        title: 'Неравенство на Бернули',
        formula: String.raw`(1 + x)^n \ge 1 + nx \qquad (x \ge -1,\ n \in \mathbb{N})`,
        text: String.raw`Чрез индукция се доказват не само равенства, а и важни неравенства и твърдения за делимост и [[mathematics/discrete/graph-theory/trees-and-spanning-trees|свойства на дървета]].`,
      },
    ],
    examples: [
      String.raw`Пресмятаме сбора на числата от **$1$** до **$100$**: по доказаната формула **$S_{100} = \frac{100 \cdot 101}{2} = 50 \cdot 101 = 5050$**.`,
      String.raw`Доказваме по индукция, че **$n^3 - n$** се дели на **$3$** за всяко $n \ge 1$. База $n = 1$: $1^3 - 1 = 0$ се дели на **$3$**. Преход: $(k+1)^3 - (k+1) = (k^3 + 3k^2 + 3k + 1) - k - 1 = (k^3 - k) + 3(k^2 + k)$. Първата скоба се дели на **$3$** по предположение, а втората има множител **$3$**, следователно целият израз се дели на **$3$**.`,
    ],
    exercises: [
      {
        question: String.raw`Докажи по математическа индукция, че за всяко $n \ge 1$ важи $1 + 3 + 5 + \dots + (2n - 1) = n^2$.`,
        solution: String.raw`**База ($n = 1$)**: лявата страна е **$1$**, дясната е **$1^2 = 1$** (вярно). **Предположение**: $1 + 3 + \dots + (2k - 1) = k^2$. **Стъпка ($k \to k + 1$)**: добавяме следващото нечетно число $2(k+1) - 1 = 2k + 1$ и получаваме $k^2 + (2k + 1) =$ **$(k + 1)^2$**, с което твърдението е доказано.`,
      },
      {
        question: String.raw`Докажи по индукция, че за всяко цяло $n \ge 4$ е изпълнено $2^n \ge n^2$.`,
        solution: String.raw`**База ($n = 4$)**: $2^4 = 16 \ge 16 = 4^2$ (вярно). **Стъпка ($k \to k + 1$, $k \ge 4$)**: по предположение $2^{k+1} = 2 \cdot 2^k \ge 2k^2 = k^2 + k^2$. За $k \ge 4$ имаме $k^2 \ge 4k > 2k + 1$, следователно **$2^{k+1} > k^2 + 2k + 1 = (k + 1)^2$**.`,
      },
    ],
  },
  en: {
    title: 'Mathematical Induction',
    history: String.raw`How can we prove that a formula holds for **every** natural number $n = 1, 2, 3, \dots$ without checking infinitely many cases one by one? In **$1575$**, Italian mathematician **Francesco Maurolico** proved that the sum of the first $n$ odd numbers is always $n^2$ by linking each step to the next. **Blaise Pascal** later shaped the method into its modern form, and in the nineteenth century it entered the [[mathematics/arithmetic/natural/peano-axioms|Peano axioms]] directly as the **principle of mathematical induction**, one of the sharpest proof tools in mathematics.`,
    notation: [
      {
        symbol: String.raw`P(n)`,
        meaning: String.raw`**A statement depending on a natural number $n$** (for example, $P(n)$: "$1 + 2 + \dots + n = \frac{n(n+1)}{2}$").`,
      },
      {
        symbol: String.raw`P(1)`,
        meaning: String.raw`**Base case**: direct verification that the statement holds for the smallest starting integer (typically $n = 1$ or $n = 0$).`,
      },
      {
        symbol: String.raw`P(k) \implies P(k+1)`,
        meaning: String.raw`**Inductive step**: proving (via [[mathematics/discrete/logic-and-sets/propositional-logic-and-de-morgan|implication]]) that whenever the claim holds for an arbitrary integer $k$, it must also hold for the next integer $k + 1$.`,
      },
      {
        symbol: String.raw`\sum_{i=1}^{n} a_i`,
        meaning: String.raw`**Summation notation**: shorthand for $a_1 + a_2 + \dots + a_n$, where the index $i$ runs over all integers from **$1$** to **$n$**.`,
      },
      {
        symbol: String.raw`\forall n \in \mathbb{N}`,
        meaning: String.raw`Read **"for every natural number $n$"**. The inverted-A symbol $\forall$ means "for all".`,
      },
    ],
    axiomsAndDefinitions: String.raw`Mathematical induction works like an endless line of **dominoes**: if we push the first domino (**base case**) and guarantee that every falling domino knocks over the next one (**inductive step**), then **every** domino falls. The proof follows three required parts:`,
    axiomsList: [
      String.raw`**Base case ($n = n_0$)**: substitute the starting integer $n_0$ (usually **$1$**) into both sides of $P(n)$ and check directly that the statement is true.`,
      String.raw`**Inductive hypothesis**: pick an arbitrary integer $k \ge n_0$ and assume $P(k)$ already holds.`,
      String.raw`**Inductive transition ($k \to k + 1$)**: using $P(k)$, prove through algebra or logic that $P(k + 1)$ must also hold.`,
      String.raw`**Strong induction**: a form of induction where proving $P(k + 1)$ may use **all** earlier cases $P(n_0), \dots, P(k)$ at once (used to prove [[mathematics/arithmetic/integers/primes-and-factorization|prime factorization]]).`,
    ],
    theorem: String.raw`**Principle of Mathematical Induction and Sum of the First $n$ Natural Numbers**: for every natural number **$n \ge 1$**, the sum of the first $n$ positive integers equals **$1 + 2 + 3 + \dots + n = \frac{n(n + 1)}{2}$**.`,
    proof: [
      {
        step: String.raw`**Base case ($n = 1$)**: check the left and right sides of the formula at $n = 1$.`,
        formula: String.raw`\text{LHS} = 1, \qquad \text{RHS} = \frac{1 \cdot (1 + 1)}{2} = \frac{2}{2} = 1`,
        reason: String.raw`Both sides equal **$1$**, so the base statement $P(1)$ holds.`,
      },
      {
        step: String.raw`**Inductive hypothesis**: assume $P(k)$ holds for some arbitrary integer $k \ge 1$.`,
        formula: String.raw`1 + 2 + \dots + k = \frac{k(k + 1)}{2}`,
        reason: String.raw`We take this formula for $k$ as given and aim to derive the matching formula for $k + 1$, namely $\frac{(k + 1)(k + 2)}{2}$.`,
      },
      {
        step: String.raw`**Inductive step ($k \to k + 1$)**: write the sum up to $k + 1$, group the first $k$ terms, and replace them using the inductive hypothesis.`,
        formula: String.raw`(1 + 2 + \dots + k) + (k + 1) = \frac{k(k + 1)}{2} + (k + 1)`,
        reason: String.raw`The sum up to $k + 1$ equals the sum up to $k$ plus the single new term $(k + 1)$.`,
      },
      {
        step: String.raw`Combine over the common denominator **$2$** and factor out **$(k + 1)$**.`,
        formula: String.raw`\frac{k(k + 1) + 2(k + 1)}{2} = \frac{(k + 1)(k + 2)}{2} = \frac{(k + 1)\big((k + 1) + 1\big)}{2}`,
        reason: String.raw`This is precisely $P(k + 1)$. Because $P(1)$ is true and $P(k)$ always implies $P(k + 1)$, mathematical induction establishes the formula for **every** integer $n \ge 1$.`,
      },
    ],
    keyProperties: [
      {
        title: 'Sum of the first n odd numbers (Maurolico)',
        formula: String.raw`1 + 3 + 5 + \dots + (2n - 1) = n^2`,
        text: String.raw`Adding the next odd number $(2k + 1)$ to $k^2$ yields **$k^2 + 2k + 1 = (k + 1)^2$**, forming an L-shaped border around the $k \times k$ square.`,
      },
      {
        title: 'Sum of powers of two',
        formula: String.raw`1 + 2 + 4 + \dots + 2^n = 2^{n+1} - 1`,
        text: String.raw`Every power $2^n$ is **$1$** larger than the sum of all smaller powers of **$2$** before it.`,
      },
      {
        title: 'Why the base case cannot be skipped',
        formula: String.raw`P(k):\, 1 + 2 + \dots + k = \frac{k(k+1)}{2} + 5`,
        text: String.raw`For this false formula, the algebraic step $P(k) \implies P(k+1)$ works, yet the base case **$P(1)$** fails ($1 \neq 6$). Without a true base, the chain never starts.`,
      },
      {
        title: 'Bernoulli’s inequality',
        formula: String.raw`(1 + x)^n \ge 1 + nx \qquad (x \ge -1,\ n \in \mathbb{N})`,
        text: String.raw`Induction proves not only sum formulas, but also inequalities, divisibility rules, and [[mathematics/discrete/graph-theory/trees-and-spanning-trees|structural properties of trees]].`,
      },
    ],
    examples: [
      String.raw`Compute the sum of the integers from **$1$** to **$100$**: by the formula, **$S_{100} = \frac{100 \cdot 101}{2} = 50 \cdot 101 = 5050$**.`,
      String.raw`Prove by induction that **$n^3 - n$** is divisible by **$3$** for every $n \ge 1$. Base $n = 1$: $1^3 - 1 = 0$ is divisible by **$3$**. Step: $(k+1)^3 - (k+1) = (k^3 + 3k^2 + 3k + 1) - k - 1 = (k^3 - k) + 3(k^2 + k)$. The first term is divisible by **$3$** by hypothesis and the second is a multiple of **$3$**, so the whole expression is divisible by **$3$**.`,
    ],
    exercises: [
      {
        question: String.raw`Prove by mathematical induction that $1 + 3 + 5 + \dots + (2n - 1) = n^2$ for every $n \ge 1$.`,
        solution: String.raw`**Base ($n = 1$)**: left side is **$1$**, right side is **$1^2 = 1$** (true). **Hypothesis**: $1 + 3 + \dots + (2k - 1) = k^2$. **Step ($k \to k + 1$)**: add the next odd number $2(k+1) - 1 = 2k + 1$ to get $k^2 + (2k + 1) =$ **$(k + 1)^2$**, completing the proof.`,
      },
      {
        question: String.raw`Prove by induction that $2^n \ge n^2$ for every integer $n \ge 4$.`,
        solution: String.raw`**Base ($n = 4$)**: $2^4 = 16 \ge 16 = 4^2$ (true). **Step ($k \to k + 1$, $k \ge 4$)**: by hypothesis, $2^{k+1} = 2 \cdot 2^k \ge 2k^2 = k^2 + k^2$. For $k \ge 4$ we have $k^2 \ge 4k > 2k + 1$, so **$2^{k+1} > k^2 + 2k + 1 = (k + 1)^2$**.`,
      },
    ],
  },
  interactive: {
    type: 'induction-domino-lab',
    title: {
      bg: 'Верига на индукцията: база и преход k → k + 1',
      en: 'Induction Chain: Base Case and Step k → k + 1',
    },
    intro: {
      bg: String.raw`Избери формула и променяй стъпката $n$, за да видиш как новото събираемо се добавя върху вече доказаното $P(n - 1)$ и запазва равенството.`,
      en: String.raw`Choose an identity and step through $n$ to see how the new term adds onto the already proved case $P(n - 1)$ to preserve the formula.`,
    },
  },
};
