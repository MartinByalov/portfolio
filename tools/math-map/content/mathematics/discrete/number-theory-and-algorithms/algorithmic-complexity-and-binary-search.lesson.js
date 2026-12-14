// Lesson: Algorithmic Complexity (Big-O) and Binary Search (BG + EN, sequential natural language)
export default {
  meta: {
    id: 'algorithmic-complexity-and-binary-search',
    order: 3,
    year: 1946,
    yearLabel: { bg: '1946 г.', en: '1946' },
    figure: { bg: 'Джон Мокли и Доналд Кнут', en: 'John Mauchly & Donald Knuth' },
    timelineNote: {
      bg: 'Джон Мокли публикува първото описание на двоичното търсене, а Доналд Кнут превръща нотацията Big-O в точен език за анализ на алгоритми.',
      en: 'John Mauchly publishes the first description of binary search, and Donald Knuth establishes Big-O notation as the standard language of algorithm analysis.',
    },
    historyImage: {
      wikiTitle: 'Donald_Knuth',
      caption: {
        bg: 'Доналд Кнут (род. 1938 г.), автор на „Изкуството на компютърното програмиране“ и създател на съвременния анализ на алгоритми',
        en: 'Donald Knuth (b. 1938), author of The Art of Computer Programming and pioneer of modern algorithm analysis',
      },
    },
    prerequisites: [
      'mathematics/arithmetic/real/logarithms',
      'mathematics/discrete/logic-and-sets/mathematical-induction',
    ],
    next: ['mathematics/discrete/graph-theory/graph-coloring-and-chromatic-number'],
  },
  bg: {
    title: 'Сложност на алгоритмите (Big-O) и двоично търсене',
    history: String.raw`Представи си, че търсиш една дума в подреден речник с **$1\,000\,000$** думи. Ако проверяваш страница по страница от началото, в най-лошия случай ще направиш **$1\,000\,000$** проверки. Но ако отвориш точно по средата и на всяка стъпка изхвърляш грешната половина, ще намериш думата за най-много **$20$** стъпки. През **$1946$ г.** **Джон Мокли** описва за първи път това **двоично търсене** за електронни компютри, а през $60$-те и $70$-те години **Доналд Кнут** налага асимптотичната нотация **$O(\cdot)$** (**Big-O**), с която математически измерваме как расте времето на един алгоритъм при увеличаване на входните данни.`,
    notation: [
      {
        symbol: String.raw`T(n)`,
        meaning: String.raw`**Брой стъпки** (операции), които алгоритъмът извършва в най-лошия случай при вход с размер **$n$** (например масив от $n$ числа).`,
      },
      {
        symbol: String.raw`f(n) = O(g(n))`,
        meaning: String.raw`**Нотация „голямо О“ (горна граница)**: съществуват положителни константи $c > 0$ и $n_0$, такива че **$f(n) \le c \cdot g(n)$** за всяко $n \ge n_0$. Описва скоростта на растеж без да зависи от скоростта на конкретния компютър.`,
      },
      {
        symbol: String.raw`O(1),\ O(\log n),\ O(n),\ O(n^2)`,
        meaning: String.raw`**Основни класове сложност**: **постоянна** ($O(1)$), **логаритмична** ($O(\log n)$), **линейна** ($O(n)$) и **квадратична** ($O(n^2)$).`,
      },
      {
        symbol: String.raw`\lfloor x \rfloor`,
        meaning: String.raw`**Долна цяла част (под)**: най-голямото цяло число, по-малко или равно на $x$. Например $\lfloor 7 / 2 \rfloor = 3$ и $\lfloor \log_2 10 \rfloor = 3$.`,
      },
      {
        symbol: String.raw`\log_2 n`,
        meaning: String.raw`**Двоичен [[mathematics/arithmetic/real/logarithms|логаритъм]]**: показва колко пъти можем да разделим $n$ на **$2$**, докато стигнем до **$1$**.`,
      },
    ],
    axiomsAndDefinitions: String.raw`Когато сравняваме два алгоритъма, не измерваме секунди на конкретен процесор, а броим как расте броят основни сравнения спрямо размера $n$ на входа. При **двоичното търсене** входният списък $A[0] \le A[1] \le \dots \le A[n-1]$ е предварително **подреден по нарастване**:`,
    axiomsList: [
      String.raw`**Линейно търсене**: проверява елементите последователно от индекс $0$ до $n - 1$. В най-лошия случай извършва точно **$n$** сравнения, затова сложността му е **$O(n)$**.`,
      String.raw`**Правило на двоичното търсене**: сравняваме търсеното число $x$ със средния елемент $A[m]$, където $m = \lfloor (L + R) / 2 \rfloor$. Ако $x = A[m]$, спираме. Ако $x < A[m]$, продължаваме само в лявата половина $[L, m - 1]$, а ако $x > A[m]$, само в дясната половина $[m + 1, R]$.`,
      String.raw`**Намаляване наполовина на всяка стъпка**: след **$1$** сравнение от интервал с дължина $k$ остават най-много **$\lfloor k / 2 \rfloor$** непроверени елемента (средният елемент и цялата грешна половина отпадат).`,
      String.raw`**Пренебрегване на константи и по-ниски степени в Big-O**: за големи $n$ изразът $3n^2 + 10n + 50$ расте като $n^2$, затова пишем **$O(n^2)$**. По същата причина при логаритмите основата само умножава по константа, затова $O(\log_2 n) = O(\log n)$.`,
    ],
    theorem: String.raw`**Теорема за сложността на двоичното търсене**: върху подреден масив с $n \ge 1$ елемента двоичното търсене винаги завършва след най-много **$\lfloor \log_2 n \rfloor + 1$** сравнения, тоест има логаритмична сложност **$O(\log n)$**.`,
    proof: [
      {
        step: String.raw`Означаваме с $T(n)$ максималния брой сравнения за масив с $n$ елемента. Първото сравнение проверява средния елемент и оставя най-много $\lfloor n / 2 \rfloor$ елемента за следващата стъпка.`,
        formula: String.raw`T(1) = 1, \qquad T(n) \le 1 + T\!\left(\left\lfloor \frac{n}{2} \right\rfloor\right) \quad \text{за } n \ge 2`,
        reason: String.raw`Ако $n = 1$, едно сравнение е достатъчно. За $n \ge 2$ елементът $A[m]$ вече е проверен, а всяка от останалите две части има най-много $\lfloor n / 2 \rfloor$ елемента.`,
      },
      {
        step: String.raw`Доказваме чрез [[mathematics/discrete/logic-and-sets/mathematical-induction|математическа индукция]] по $n$, че **$T(n) \le \lfloor \log_2 n \rfloor + 1$**. Проверяваме базата $n = 1$.`,
        formula: String.raw`T(1) = 1 \le \lfloor \log_2 1 \rfloor + 1 = 0 + 1 = 1`,
        reason: String.raw`Понеже $\log_2 1 = 0$, неравенството е точно изпълнено за $n = 1$.`,
      },
      {
        step: String.raw`Допускаме, че твърдението е вярно за всички размери, по-малки от $n$ (силна индукция), и го прилагаме към $k = \lfloor n / 2 \rfloor \ge 1$.`,
        formula: String.raw`T(n) \le 1 + T\!\left(\left\lfloor \frac{n}{2} \right\rfloor\right) \le 1 + \left(\left\lfloor \log_2 \left\lfloor \frac{n}{2} \right\rfloor \right\rfloor + 1\right)`,
        reason: String.raw`Използваме рекурентното неравенство от първата стъпка и индукционното предположение за по-малкия размер $\lfloor n / 2 \rfloor$.`,
      },
      {
        step: String.raw`Тъй като $\lfloor n / 2 \rfloor \le n / 2$ и $\log_2(n / 2) = \log_2 n - 1$, опростяваме дясната страна.`,
        formula: String.raw`\left\lfloor \log_2 \left\lfloor \frac{n}{2} \right\rfloor \right\rfloor \le \lfloor \log_2 n - 1 \rfloor = \lfloor \log_2 n \rfloor - 1 \implies T(n) \le \lfloor \log_2 n \rfloor + 1`,
        reason: String.raw`Числото $-1$ и $+1$ се унищожават, което доказва $T(n) \le \lfloor \log_2 n \rfloor + 1 = O(\log n)$ за всяко $n \ge 1$.`,
      },
    ],
    keyProperties: [
      {
        title: 'Драматична разлика между O(log n) и O(n)',
        formula: String.raw`n = 1\,000\,000 \implies \lfloor \log_2 n \rfloor + 1 = 20 \ll 1\,000\,000`,
        text: String.raw`За **$1$ милион** подредени записа линейното търсене може да направи **$1\,000\,000$** стъпки, а двоичното търсене завършва най-много за **$20$** стъпки.`,
      },
      {
        title: 'Йерархия на скоростите на растеж',
        formula: String.raw`O(1) \prec O(\log n) \prec O(n) \prec O(n \log n) \prec O(n^2) \prec O(2^n)`,
        text: String.raw`При удвояване на $n$ алгоритъм от клас **$O(\log n)$** добавя само **$1$** стъпка, **$O(n)$** удвоява времето, а **$O(n^2)$** го умножава по **$4$**.`,
      },
      {
        title: 'Цената на предварителното сортиране',
        formula: String.raw`O(n \log n) + q \cdot O(\log n)`,
        text: String.raw`Двоичното търсене изисква подреден масив. Сортирането струва $O(n \log n)$, затова при много търсения $q$ това е много по-бързо от $q \cdot O(n)$.`,
      },
      {
        title: 'Оптималност на двоичното търсене',
        formula: String.raw`2^t \ge n \implies t \ge \lceil \log_2 n \rceil`,
        text: String.raw`Всяко сравнение има най-много **$2$** изхода (по-малко или по-голямо), затова за $t$ стъпки могат да се различат най-много **$2^t$** позиции. Никой алгоритъм чрез сравнения не може да бъде по-бърз от $O(\log n)$.`,
      },
    ],
    examples: [
      String.raw`Търсим числото **$23$** в подредения масив $[2, 5, 8, 12, 16, 23, 38, 56, 72, 91]$ ($n = 10$). Стъпка **$1$**: средният елемент е **$16$** ($23 > 16$, изхвърляме лявата половина). Стъпка **$2$**: новият среден е **$56$** ($23 < 56$, изхвърляме дясната част). Стъпка **$3$**: средният е **$23$**, елементът е намерен само за **$3$** сравнения (максимумът е $\lfloor \log_2 10 \rfloor + 1 = 4$).`,
      String.raw`Ако база данни съдържа **$1\,000\,000\,000$** ($10^9$) подредени потребителски номера, понеже $2^{30} = 1\,073\,741\,824 > 10^9$, двоичното търсене намира всеки запис за най-много **$30$** сравнения.`,
    ],
    exercises: [
      {
        question: String.raw`Колко най-много сравнения прави двоичното търсене в подреден масив с **$1024$** елемента?`,
        solution: String.raw`Използваме теоремата $T(n) \le \lfloor \log_2 n \rfloor + 1$. Понеже $1024 = 2^{10}$, имаме $\log_2 1024 = 10$, следователно максималният брой сравнения е $10 + 1 =$ **$11$ сравнения**.`,
      },
      {
        question: String.raw`Определи класа на сложност Big-O на функцията $f(n) = 5n^2 + 40n \log_2 n + 1000$ и обясни кой член доминира при големи $n$.`,
        solution: String.raw`При големи стойности на $n$ квадратичният член $5n^2$ расте много по-бързо от $40n \log_2 n$ и от константата $1000$. Като отстраним константния множител $5$ и по-слабите членове, получаваме **$O(n^2)$**.`,
      },
    ],
  },
  en: {
    title: 'Algorithmic Complexity (Big-O) and Binary Search',
    history: String.raw`Imagine searching for a single word in an alphabetical dictionary of **$1{,}000{,}000$** entries. Checking page by page from the start can take **$1{,}000{,}000$** checks. Opening straight to the middle and discarding the wrong half each time finds the word in at most **$20$** steps. In **$1946$**, **John Mauchly** published the first description of **binary search** for electronic computers, and in the $1960$s and $1970$s **Donald Knuth** popularized **Big-O notation** ($O(\cdot)$) as the mathematical language for comparing how algorithms scale as input size grows.`,
    notation: [
      {
        symbol: String.raw`T(n)`,
        meaning: String.raw`**Worst-case step count**: the maximum number of basic operations an algorithm performs on an input of size **$n$** (such as an array of $n$ items).`,
      },
      {
        symbol: String.raw`f(n) = O(g(n))`,
        meaning: String.raw`**Big-O upper bound**: there exist positive constants $c > 0$ and $n_0$ such that **$f(n) \le c \cdot g(n)$** for all $n \ge n_0$. It captures growth rate independently of hardware speed.`,
      },
      {
        symbol: String.raw`O(1),\ O(\log n),\ O(n),\ O(n^2)`,
        meaning: String.raw`**Core complexity classes**: **constant** ($O(1)$), **logarithmic** ($O(\log n)$), **linear** ($O(n)$), and **quadratic** ($O(n^2)$).`,
      },
      {
        symbol: String.raw`\lfloor x \rfloor`,
        meaning: String.raw`**Floor function**: the greatest integer less than or equal to $x$. For instance, $\lfloor 7 / 2 \rfloor = 3$ and $\lfloor \log_2 10 \rfloor = 3$.`,
      },
      {
        symbol: String.raw`\log_2 n`,
        meaning: String.raw`**Binary [[mathematics/arithmetic/real/logarithms|logarithm]]**: counts how many times $n$ can be halved before reaching **$1$**.`,
      },
    ],
    axiomsAndDefinitions: String.raw`Rather than timing seconds on a single CPU, algorithm analysis counts how operations scale with input size $n$. **Binary search** requires a **sorted** list $A[0] \le A[1] \le \dots \le A[n-1]$:`,
    axiomsList: [
      String.raw`**Linear search**: scans elements one by one from index $0$ to $n - 1$. In the worst case it needs **$n$** comparisons, giving complexity **$O(n)$**.`,
      String.raw`**Binary search rule**: compare the target $x$ against the midpoint $A[m]$ where $m = \lfloor (L + R) / 2 \rfloor$. If $x = A[m]$, stop. If $x < A[m]$, search only $[L, m - 1]$, and if $x > A[m]$, search only $[m + 1, R]$.`,
      String.raw`**Halving per step**: after **$1$** comparison on a range of length $k$, at most **$\lfloor k / 2 \rfloor$** unchecked elements remain (both the midpoint and the entire wrong half are eliminated).`,
      String.raw`**Dropping constants and lower-order terms in Big-O**: for large $n$, $3n^2 + 10n + 50$ grows proportionally to $n^2$, written **$O(n^2)$**. Likewise, changing logarithm bases only multiplies by a constant, so $O(\log_2 n) = O(\log n)$.`,
    ],
    theorem: String.raw`**Binary Search Complexity Theorem**: on any sorted array of $n \ge 1$ elements, binary search always terminates in at most **$\lfloor \log_2 n \rfloor + 1$** comparisons, achieving logarithmic complexity **$O(\log n)$**.`,
    proof: [
      {
        step: String.raw`Let $T(n)$ denote the maximum number of comparisons on an array of size $n$. The first comparison checks the midpoint and leaves at most $\lfloor n / 2 \rfloor$ elements for the next step.`,
        formula: String.raw`T(1) = 1, \qquad T(n) \le 1 + T\!\left(\left\lfloor \frac{n}{2} \right\rfloor\right) \quad \text{for } n \ge 2`,
        reason: String.raw`For $n = 1$, a single check suffices. For $n \ge 2$, the midpoint is already checked, and each remaining side contains at most $\lfloor n / 2 \rfloor$ items.`,
      },
      {
        step: String.raw`We prove **$T(n) \le \lfloor \log_2 n \rfloor + 1$** by [[mathematics/discrete/logic-and-sets/mathematical-induction|mathematical induction]] on $n$. Check the base case $n = 1$.`,
        formula: String.raw`T(1) = 1 \le \lfloor \log_2 1 \rfloor + 1 = 0 + 1 = 1`,
        reason: String.raw`Since $\log_2 1 = 0$, the bound holds with equality at $n = 1$.`,
      },
      {
        step: String.raw`Assume the bound holds for all sizes strictly less than $n$ (strong induction), and apply it to $k = \lfloor n / 2 \rfloor \ge 1$.`,
        formula: String.raw`T(n) \le 1 + T\!\left(\left\lfloor \frac{n}{2} \right\rfloor\right) \le 1 + \left(\left\lfloor \log_2 \left\lfloor \frac{n}{2} \right\rfloor \right\rfloor + 1\right)`,
        reason: String.raw`This combines the recurrence from Step 1 with the inductive hypothesis for the smaller size $\lfloor n / 2 \rfloor$.`,
      },
      {
        step: String.raw`Because $\lfloor n / 2 \rfloor \le n / 2$ and $\log_2(n / 2) = \log_2 n - 1$, simplify the right-hand side.`,
        formula: String.raw`\left\lfloor \log_2 \left\lfloor \frac{n}{2} \right\rfloor \right\rfloor \le \lfloor \log_2 n - 1 \rfloor = \lfloor \log_2 n \rfloor - 1 \implies T(n) \le \lfloor \log_2 n \rfloor + 1`,
        reason: String.raw`The $-1$ and $+1$ cancel cleanly, proving $T(n) \le \lfloor \log_2 n \rfloor + 1 = O(\log n)$ for every $n \ge 1$.`,
      },
    ],
    keyProperties: [
      {
        title: 'Huge gap between O(log n) and O(n)',
        formula: String.raw`n = 1{,}000{,}000 \implies \lfloor \log_2 n \rfloor + 1 = 20 \ll 1{,}000{,}000`,
        text: String.raw`On **$1$ million** sorted records, linear search may take **$1{,}000{,}000$** checks while binary search finishes in at most **$20$** checks.`,
      },
      {
        title: 'Growth-rate hierarchy',
        formula: String.raw`O(1) \prec O(\log n) \prec O(n) \prec O(n \log n) \prec O(n^2) \prec O(2^n)`,
        text: String.raw`Doubling $n$ adds just **$1$** step to **$O(\log n)$**, doubles work for **$O(n)$**, and multiplies work by **$4$** for **$O(n^2)$**.`,
      },
      {
        title: 'Sorting cost amortized over queries',
        formula: String.raw`O(n \log n) + q \cdot O(\log n)`,
        text: String.raw`Binary search requires sorted data. Sorting once costs $O(n \log n)$, which pays off massively over $q$ repeated queries compared to $q \cdot O(n)$.`,
      },
      {
        title: 'Optimality of binary search',
        formula: String.raw`2^t \ge n \implies t \ge \lceil \log_2 n \rceil`,
        text: String.raw`Each binary comparison splits outcomes into at most **$2$** branches, so $t$ steps distinguish at most **$2^t$** positions. No comparison-based search can beat $O(\log n)$.`,
      },
    ],
    examples: [
      String.raw`Search for **$23$** in $[2, 5, 8, 12, 16, 23, 38, 56, 72, 91]$ ($n = 10$). Step **$1$**: midpoint is **$16$** ($23 > 16$, discard left half). Step **$2$**: midpoint is **$56$** ($23 < 56$, discard right half). Step **$3$**: midpoint is **$23$**, found in just **$3$** comparisons (upper bound $\lfloor \log_2 10 \rfloor + 1 = 4$).`,
      String.raw`In a sorted database of **$1{,}000{,}000{,}000$** ($10^9$) user IDs, since $2^{30} = 1{,}073{,}741{,}824 > 10^9$, binary search locates any record in at most **$30$** comparisons.`,
    ],
    exercises: [
      {
        question: String.raw`What is the maximum number of comparisons binary search can perform on a sorted array of **$1024$** elements?`,
        solution: String.raw`Apply $T(n) \le \lfloor \log_2 n \rfloor + 1$. Since $1024 = 2^{10}$, $\log_2 1024 = 10$, so binary search uses at most $10 + 1 =$ **$11$ comparisons**.`,
      },
      {
        question: String.raw`Determine the Big-O complexity class of $f(n) = 5n^2 + 40n \log_2 n + 1000$ and identify the dominating term.`,
        solution: String.raw`For large $n$, the quadratic term $5n^2$ outgrows both $40n \log_2 n$ and the constant $1000$. Dropping the constant factor $5$ and lower-order terms yields **$O(n^2)$**.`,
      },
    ],
  },
  interactive: {
    type: 'binary-search-lab',
    title: {
      bg: 'Стъпка по стъпка: двоично търсене и O(log n)',
      en: 'Step-by-Step Binary Search & O(log n) Explorer',
    },
    intro: {
      bg: String.raw`Избери търсено число от подредения масив с 16 елемента и виж как интервалът $[L, R]$ се свива наполовина на всяка стъпка в сравнение с линейното търсене.`,
      en: String.raw`Pick a target value in the 16-element sorted array and watch the search window $[L, R]$ halve at every step compared to linear search.`,
    },
  },
};
