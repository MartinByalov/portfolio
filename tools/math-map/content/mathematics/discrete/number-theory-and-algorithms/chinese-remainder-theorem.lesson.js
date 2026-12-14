// Lesson: Chinese Remainder Theorem (BG + EN, sequential natural language)
export default {
  meta: {
    id: 'chinese-remainder-theorem',
    order: 1,
    year: 400,
    yearLabel: { bg: 'ок. 400 г.', en: 'c. 400' },
    figure: { bg: 'Сун Дзъ', en: 'Sunzi' },
    timelineNote: {
      bg: 'Китайският математик Сун Дзъ поставя и решава първата система от сравнения с различни модули, положила основите на Китайската теорема за остатъците.',
      en: 'The Chinese mathematician Sunzi poses and solves the earliest system of simultaneous congruences, founding the Chinese Remainder Theorem.',
    },
    historyImage: {
      wikiTitle: 'Sunzi_Suanjing',
      caption: {
        bg: 'Трактатът „Сун Дзъ Суандзин“ (ок. 400 г.), съдържащ прочутата задача за остатъците при деление на 3, 5 и 7',
        en: 'The treatise Sunzi Suanjing (c. 400 AD), containing the famous remainder puzzle for divisors 3, 5, and 7',
      },
    },
    prerequisites: [
      'mathematics/arithmetic/integers/modular-arithmetic',
      'mathematics/arithmetic/integers/euclidean-algorithm',
    ],
    next: ['mathematics/discrete/number-theory-and-algorithms/fermats-little-theorem'],
  },
  bg: {
    title: 'Китайска теорема за остатъците',
    history: String.raw`Около **$400$ г.** китайският трактат **„Сун Дзъ Суандзин“** задава загадка: имаме неизвестен брой предмети, които при броене по **$3$** дават остатък **$2$**, при броене по **$5$** дават остатък **$3$**, а при броене по **$7$** дават остатък **$2$**. Колко са предметите? Вместо да налучква числа едно по едно, **Сун Дзъ** показва точен метод, който намира решението **$23$** и всички следващи решения през **$105$**. Тази идея прераства в **Китайската теорема за остатъците**, която днес ускорява изчисленията с огромни числа в криптографията (като алгоритъма RSA) и синхронизира периодични цикли в астрономията и компютърните науки.`,
    notation: [
      {
        symbol: String.raw`x \equiv a \pmod{m}`,
        meaning: String.raw`**Сравнение по модул $m$**: както видяхме в урока за [[mathematics/arithmetic/integers/modular-arithmetic|модулната аритметика]], числата $x$ и $a$ дават един и същи остатък при деление на $m$, тоест $m$ дели разликата $x - a$.`,
      },
      {
        symbol: String.raw`\gcd(m, n) = 1`,
        meaning: String.raw`**Взаимно прости числа**: най-големият общ делител на $m$ и $n$ (намиран с [[mathematics/arithmetic/integers/euclidean-algorithm|алгоритъма на Евклид]]) е **$1$**, тоест нямат общ прост делител.`,
      },
      {
        symbol: String.raw`m^{-1} \bmod n`,
        meaning: String.raw`**Модулно обратно на $m$ по модул $n$**: цяло число $y$, за което **$m \cdot y \equiv 1 \pmod{n}$**. То съществува точно когато $\gcd(m, n) = 1$.`,
      },
      {
        symbol: String.raw`M = m_1 m_2 \cdots m_k`,
        meaning: String.raw`**Общ модул**: произведението на всички зададени взаимно прости модули, през което решенията на системата се повтарят периодично.`,
      },
      {
        symbol: String.raw`M_i = \frac{M}{m_i}`,
        meaning: String.raw`**Частично произведение**: произведението на всички модули без $i$-тия. То се дели на всеки друг модул $m_j$ ($j \ne i$), но е взаимно просто с $m_i$.`,
      },
    ],
    axiomsAndDefinitions: String.raw`Една система от сравнения търси цяло число $x$, което едновременно удовлетворява няколко условия за остатъци. Ключовото условие за съществуване и единственост е модулите да бъдат **попарно взаимно прости**:`,
    axiomsList: [
      String.raw`**Тъждество на Безу**: от [[mathematics/arithmetic/integers/euclidean-algorithm|алгоритъма на Евклид]] знаем, че щом $\gcd(m, n) = 1$, съществуват цели числа $u$ и $v$, за които **$m \cdot u + n \cdot v = 1$**.`,
      String.raw`**Съществуване на модулно обратно**: от равенството $m \cdot u + n \cdot v = 1$ следва $m \cdot u \equiv 1 \pmod{n}$, така че $u$ е модулното обратно на $m$ по модул $n$, а $v$ е модулното обратно на $n$ по модул $m$.`,
      String.raw`**Свойство на делимостта при взаимно прости делители**: ако $m$ дели $D$, $n$ дели $D$ и $\gcd(m, n) = 1$, то произведението **$m \cdot n$** също дели $D$.`,
      String.raw`**Конструктивен принцип**: вместо да търсим $x$ наведнъж, построяваме отделни „включватели“ $e_i$, всеки от които дава остатък **$1$** по своя модул $m_i$ и остатък **$0$** по всички останали модули.`,
    ],
    theorem: String.raw`**Китайска теорема за остатъците**: нека $m$ и $n$ са положителни цели числа с **$\gcd(m, n) = 1$**, а $a$ и $b$ са произволни цели числа. Тогава системата от сравнения **$x \equiv a \pmod{m}$** и **$x \equiv b \pmod{n}$** има **единствено решение** по модул **$m \cdot n$**. Същото твърдение важи за произволен брой попарно взаимно прости модули $m_1, m_2, \dots, m_k$ по модул $M = m_1 m_2 \cdots m_k$.`,
    proof: [
      {
        step: String.raw`**Стъпка 1 (Съществуване)**: понеже $\gcd(m, n) = 1$, по тъждеството на Безу намираме цели числа $u$ и $v$ такива, че $m u + n v = 1$.`,
        formula: String.raw`m u + n v = 1 \implies n v \equiv 1 \pmod{m},\quad m u \equiv 1 \pmod{n}`,
        reason: String.raw`Числото $n v$ дава остатък **$1$** при деление на $m$ и остатък **$0$** при деление на $n$. Обратно, $m u$ дава остатък **$0$** по модул $m$ и **$1$** по модул $n$.`,
      },
      {
        step: String.raw`Конструираме числото $x_0$, като умножим всеки желан остатък по неговия „включвател“ и ги съберем.`,
        formula: String.raw`x_0 = a \cdot n v + b \cdot m u`,
        reason: String.raw`Тази линейна комбинация обединява двете условия без те да си пречат взаимно.`,
      },
      {
        step: String.raw`Проверяваме остатъците на $x_0$ по двата модула $m$ и $n$.`,
        formula: String.raw`x_0 \equiv a \cdot 1 + b \cdot 0 = a \pmod{m}, \qquad x_0 \equiv a \cdot 0 + b \cdot 1 = b \pmod{n}`,
        reason: String.raw`По модул $m$ членът $b m u$ изчезва, а $n v \equiv 1$. По модул $n$ членът $a n v$ изчезва, а $m u \equiv 1$. Така $x_0$ удовлетворява и двете сравнения.`,
      },
      {
        step: String.raw`**Стъпка 2 (Единственост)**: допускаме, че $x_1$ и $x_2$ са две решения на системата, и разглеждаме разликата им $x_1 - x_2$.`,
        formula: String.raw`m \mid (x_1 - x_2)\ \text{ и }\ n \mid (x_1 - x_2) \implies m n \mid (x_1 - x_2) \implies x_1 \equiv x_2 \pmod{m n}`,
        reason: String.raw`Понеже $\gcd(m, n) = 1$, делимостта на $x_1 - x_2$ поотделно на $m$ и на $n$ гарантира делимост на произведението $m n$. Следователно решението е единствено по модул $m n$.`,
      },
    ],
    keyProperties: [
      {
        title: 'Обща формула за k взаимно прости модула',
        formula: String.raw`x \equiv \sum_{i=1}^{k} a_i M_i y_i \pmod{M},\quad M_i y_i \equiv 1 \pmod{m_i}`,
        text: String.raw`За три и повече модули всяко събираемо $a_i M_i y_i$ внася точния остатък $a_i$ по модул $m_i$ и нула по всички останали модули.`,
      },
      {
        title: 'Защо взаимната простота е задължителна',
        formula: String.raw`x \equiv 1 \pmod{4},\quad x \equiv 2 \pmod{6} \implies \text{няма решение}`,
        text: String.raw`Тук $\gcd(4, 6) = 2 \ne 1$. Първото сравнение изисква $x$ да е **нечетно**, а второто изисква $x$ да е **четно**, което е противоречие.`,
      },
      {
        title: 'Биекция на остатъците',
        formula: String.raw`x \bmod (m n) \longleftrightarrow (x \bmod m,\ x \bmod n)`,
        text: String.raw`Теоремата установява [[mathematics/discrete/logic-and-sets/sets-relations-and-functions|биекция]] между числата от $0$ до $m n - 1$ и всички $m \cdot n$ възможни двойки остатъци.`,
      },
      {
        title: 'Бърза аритметика с големи числа',
        formula: String.raw`(x \cdot y) \bmod (m n) \leftrightarrow \big((x \bmod m)(y \bmod m),\ (x \bmod n)(y \bmod n)\big)`,
        text: String.raw`Вместо да умножаваме огромно число директно, можем да пресметнем поотделно остатъците по по-малките модули и накрая да сглобим резултата.`,
      },
    ],
    examples: [
      String.raw`Решаваме системата $x \equiv 2 \pmod{3}$ и $x \equiv 3 \pmod{5}$. Модулите **$3$** и **$5$** са взаимно прости, като $5 \cdot 2 - 3 \cdot 3 = 1$, тоест $5 \cdot 2 \equiv 1 \pmod{3}$ и $3 \cdot 2 \equiv 1 \pmod{5}$. Получаваме $x_0 = 2 \cdot (5 \cdot 2) + 3 \cdot (3 \cdot 2) = 20 + 18 = 38 \equiv$ **$8 \pmod{15}$**. Проверка: $8 = 2 \cdot 3 + 2$ и $8 = 1 \cdot 5 + 3$.`,
      String.raw`В класическата задача на Сун Дзъ търсим $x \equiv 2 \pmod{3}$, $x \equiv 3 \pmod{5}$ и $x \equiv 2 \pmod{7}$. Общият модул е $M = 3 \cdot 5 \cdot 7 =$ **$105$**. От $x \equiv 8 \pmod{15}$ проверяваме $8, 23, 38, \dots$ по модул **$7$** и веднага виждаме, че **$23 = 3 \cdot 7 + 2$**, затова **$x \equiv 23 \pmod{105}$**.`,
    ],
    exercises: [
      {
        question: String.raw`Намери най-малкото положително цяло число $x$, което удовлетворява системата $x \equiv 1 \pmod{4}$ и $x \equiv 4 \pmod{5}$.`,
        solution: String.raw`Числата с остатък **$4$** при деление на **$5$** са $4, 9, 14, 19, \dots$. Проверяваме остатъка им при деление на **$4$**: $4 \equiv 0$, а **$9 = 2 \cdot 4 + 1 \equiv 1 \pmod{4}$**. Тъй като $\gcd(4, 5) = 1$, общото решение е $x \equiv$ **$9 \pmod{20}$**, а най-малкото положително решение е **$9$**.`,
      },
      {
        question: String.raw`Намери най-малкото положително решение на системата $x \equiv 3 \pmod{5}$ и $x \equiv 2 \pmod{7}$.`,
        solution: String.raw`Общият модул е $5 \cdot 7 =$ **$35$**. Проверяваме числата от вида $7k + 2$: за $k = 0 \to 2$, $k = 1 \to 9$, $k = 2 \to 16$, $k = 3 \to$ **$23$**. Понеже $23 = 4 \cdot 5 + 3$, най-малкото положително решение е **$23$** (общо решение $x \equiv 23 \pmod{35}$).`,
      },
    ],
  },
  en: {
    title: 'Chinese Remainder Theorem',
    history: String.raw`Around **$400$ AD**, the Chinese mathematical manual **Sunzi Suanjing** posed a puzzle: an unknown number of objects leaves remainder **$2$** when counted by **$3$**, remainder **$3$** when counted by **$5$**, and remainder **$2$** when counted by **$7$**. How many objects are there? Rather than guessing numbers one by one, **Sunzi** gave an exact method that yields **$23$** and repeats every **$105$**. This construction became the **Chinese Remainder Theorem**, which today accelerates large-integer cryptography (including RSA decryption) and models intersecting periodic cycles across astronomy and computer science.`,
    notation: [
      {
        symbol: String.raw`x \equiv a \pmod{m}`,
        meaning: String.raw`**Congruence modulo $m$**: as introduced in [[mathematics/arithmetic/integers/modular-arithmetic|modular arithmetic]], $x$ and $a$ leave the same remainder upon division by $m$, meaning $m$ divides $x - a$.`,
      },
      {
        symbol: String.raw`\gcd(m, n) = 1`,
        meaning: String.raw`**Coprime integers**: the greatest common divisor of $m$ and $n$ (found via the [[mathematics/arithmetic/integers/euclidean-algorithm|Euclidean algorithm]]) is **$1$**, so they share no prime factor.`,
      },
      {
        symbol: String.raw`m^{-1} \bmod n`,
        meaning: String.raw`**Modular inverse of $m$ modulo $n$**: an integer $y$ satisfying **$m \cdot y \equiv 1 \pmod{n}$**. It exists if and only if $\gcd(m, n) = 1$.`,
      },
      {
        symbol: String.raw`M = m_1 m_2 \cdots m_k`,
        meaning: String.raw`**Combined modulus**: the product of all pairwise coprime moduli, giving the period with which solutions repeat.`,
      },
      {
        symbol: String.raw`M_i = \frac{M}{m_i}`,
        meaning: String.raw`**Partial product**: the product of every modulus except $m_i$. It is divisible by all other $m_j$ ($j \ne i$) yet remains coprime to $m_i$.`,
      },
    ],
    axiomsAndDefinitions: String.raw`A system of congruences searches for a single integer $x$ matching several remainders simultaneously. Existence and uniqueness hinge on the moduli being **pairwise coprime**:`,
    axiomsList: [
      String.raw`**Bézout’s identity**: from the [[mathematics/arithmetic/integers/euclidean-algorithm|Euclidean algorithm]], whenever $\gcd(m, n) = 1$, there exist integers $u$ and $v$ such that **$m \cdot u + n \cdot v = 1$**.`,
      String.raw`**Existence of modular inverses**: reducing $m \cdot u + n \cdot v = 1$ gives $m \cdot u \equiv 1 \pmod{n}$, so $u$ is the modular inverse of $m$ modulo $n$, and $v$ is the modular inverse of $n$ modulo $m$.`,
      String.raw`**Coprime divisibility rule**: if $m$ divides $D$, $n$ divides $D$, and $\gcd(m, n) = 1$, then their product **$m \cdot n$** also divides $D$.`,
      String.raw`**Constructive switches**: instead of searching blindly for $x$, we build separate basis terms $e_i$ that leave remainder **$1$** modulo $m_i$ and **$0$** modulo every other modulus.`,
    ],
    theorem: String.raw`**Chinese Remainder Theorem**: let $m$ and $n$ be positive integers with **$\gcd(m, n) = 1$**, and let $a$ and $b$ be any integers. Then the simultaneous congruences **$x \equiv a \pmod{m}$** and **$x \equiv b \pmod{n}$** have a **unique solution** modulo **$m \cdot n$**. More generally, any system with pairwise coprime moduli $m_1, m_2, \dots, m_k$ has a unique solution modulo $M = m_1 m_2 \cdots m_k$.`,
    proof: [
      {
        step: String.raw`**Step 1 (Existence)**: since $\gcd(m, n) = 1$, Bézout’s identity supplies integers $u$ and $v$ satisfying $m u + n v = 1$.`,
        formula: String.raw`m u + n v = 1 \implies n v \equiv 1 \pmod{m},\quad m u \equiv 1 \pmod{n}`,
        reason: String.raw`The term $n v$ leaves remainder **$1$** modulo $m$ and **$0$** modulo $n$. Conversely, $m u$ leaves remainder **$0$** modulo $m$ and **$1$** modulo $n$.`,
      },
      {
        step: String.raw`Construct $x_0$ by multiplying each target remainder by its corresponding switch term and adding them.`,
        formula: String.raw`x_0 = a \cdot n v + b \cdot m u`,
        reason: String.raw`This linear combination merges both remainder requirements without interference.`,
      },
      {
        step: String.raw`Check the remainders of $x_0$ modulo $m$ and modulo $n$.`,
        formula: String.raw`x_0 \equiv a \cdot 1 + b \cdot 0 = a \pmod{m}, \qquad x_0 \equiv a \cdot 0 + b \cdot 1 = b \pmod{n}`,
        reason: String.raw`Modulo $m$, the term $b m u$ vanishes and $n v \equiv 1$. Modulo $n$, the term $a n v$ vanishes and $m u \equiv 1$. Thus $x_0$ solves both congruences.`,
      },
      {
        step: String.raw`**Step 2 (Uniqueness)**: suppose $x_1$ and $x_2$ are two solutions of the system, and inspect their difference $x_1 - x_2$.`,
        formula: String.raw`m \mid (x_1 - x_2)\ \text{ and }\ n \mid (x_1 - x_2) \implies m n \mid (x_1 - x_2) \implies x_1 \equiv x_2 \pmod{m n}`,
        reason: String.raw`Because $\gcd(m, n) = 1$, divisibility by both $m$ and $n$ implies divisibility by $m n$. Hence the solution is unique modulo $m n$.`,
      },
    ],
    keyProperties: [
      {
        title: 'General formula for k coprime moduli',
        formula: String.raw`x \equiv \sum_{i=1}^{k} a_i M_i y_i \pmod{M},\quad M_i y_i \equiv 1 \pmod{m_i}`,
        text: String.raw`With three or more moduli, each summand $a_i M_i y_i$ contributes exact remainder $a_i$ modulo $m_i$ and zero modulo all other moduli.`,
      },
      {
        title: 'Why coprimality is essential',
        formula: String.raw`x \equiv 1 \pmod{4},\quad x \equiv 2 \pmod{6} \implies \text{no solution}`,
        text: String.raw`Here $\gcd(4, 6) = 2 \ne 1$. The first congruence forces $x$ to be **odd**, while the second forces $x$ to be **even**, a contradiction.`,
      },
      {
        title: 'Bijection of remainders',
        formula: String.raw`x \bmod (m n) \longleftrightarrow (x \bmod m,\ x \bmod n)`,
        text: String.raw`The theorem establishes a [[mathematics/discrete/logic-and-sets/sets-relations-and-functions|bijection]] between the integers $0, \dots, m n - 1$ and all $m \cdot n$ possible remainder pairs.`,
      },
      {
        title: 'Fast large-integer arithmetic',
        formula: String.raw`(x \cdot y) \bmod (m n) \leftrightarrow \big((x \bmod m)(y \bmod m),\ (x \bmod n)(y \bmod n)\big)`,
        text: String.raw`Instead of computing directly modulo a huge number, we can compute independently modulo smaller coprime factors and recombine the answer at the end.`,
      },
    ],
    examples: [
      String.raw`Solve $x \equiv 2 \pmod{3}$ and $x \equiv 3 \pmod{5}$. The moduli **$3$** and **$5$** are coprime, with $5 \cdot 2 - 3 \cdot 3 = 1$, so $5 \cdot 2 \equiv 1 \pmod{3}$ and $3 \cdot 2 \equiv 1 \pmod{5}$. We obtain $x_0 = 2 \cdot 10 + 3 \cdot 6 = 38 \equiv$ **$8 \pmod{15}$**. Check: $8 = 2 \cdot 3 + 2$ and $8 = 1 \cdot 5 + 3$.`,
      String.raw`In Sunzi’s classic puzzle, we want $x \equiv 2 \pmod{3}$, $x \equiv 3 \pmod{5}$, and $x \equiv 2 \pmod{7}$. The combined modulus is $M = 3 \cdot 5 \cdot 7 =$ **$105$**. Testing $8, 23, 38, \dots$ modulo **$7$** immediately yields **$23 = 3 \cdot 7 + 2$**, so **$x \equiv 23 \pmod{105}$**.`,
    ],
    exercises: [
      {
        question: String.raw`Find the smallest positive integer $x$ satisfying $x \equiv 1 \pmod{4}$ and $x \equiv 4 \pmod{5}$.`,
        solution: String.raw`Numbers leaving remainder **$4$** modulo **$5$** are $4, 9, 14, 19, \dots$. Checking modulo **$4$**: $4 \equiv 0$, while **$9 = 2 \cdot 4 + 1 \equiv 1 \pmod{4}$**. Because $\gcd(4, 5) = 1$, the general solution is $x \equiv$ **$9 \pmod{20}$**, and the smallest positive solution is **$9$**.`,
      },
      {
        question: String.raw`Find the smallest positive solution to $x \equiv 3 \pmod{5}$ and $x \equiv 2 \pmod{7}$.`,
        solution: String.raw`The combined modulus is $5 \cdot 7 =$ **$35$**. Testing numbers of the form $7k + 2$: $k = 0 \to 2$, $k = 1 \to 9$, $k = 2 \to 16$, $k = 3 \to$ **$23$**. Since $23 = 4 \cdot 5 + 3$, the smallest positive solution is **$23$** ($x \equiv 23 \pmod{35}$).`,
      },
    ],
  },
  interactive: {
    type: 'crt-system-lab',
    title: {
      bg: 'Система от сравнения и Китайска теорема за остатъците',
      en: 'Simultaneous Congruences & Chinese Remainder Explorer',
    },
    intro: {
      bg: String.raw`Задай два взаимно прости модула $m, n$ и желаните остатъци $a, b$, за да видиш как решетката от остатъци определя единственото решение $x \bmod (mn)$.`,
      en: String.raw`Choose two coprime moduli $m, n$ and target remainders $a, b$ to watch the remainder grid pinpoint the unique solution $x \bmod (mn)$.`,
    },
  },
};
