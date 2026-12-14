export default {
  meta: {
    id: 'shannon-entropy-and-huffman-coding',
    order: 6,
    year: 1948,
    mathematician: { bg: 'Клод Шанън', en: 'Claude Shannon' },
    historyImage: {
      wikiTitle: 'Claude_Shannon',
      caption: {
        bg: 'Клод Шанън (1916 - 2001), основоположник на теорията на информацията с труда си от 1948 г.',
        en: 'Claude Shannon (1916 - 2001), founder of information theory with his landmark 1948 paper.',
      },
    },
    prerequisites: [
      'mathematics/arithmetic/real/logarithms',
      'mathematics/discrete/graph-theory/trees-and-spanning-trees',
    ],
    next: [],
  },
  bg: {
    title: 'Ентропия на Шанън и кодиране на Хъфман',
    history: String.raw`Колко най-малко бита са нужни, за да предадем съобщение без загуба на информация? През **$1948$ г.** американският математик и инженер **Клод Шанън** публикува статията „Математическа теория на комуникацията“ и дава точен отговор чрез величината **ентропия** $H(X)$. Четири години по-късно студентът Дейвид Хъфман измисля прост алгоритъм върху [[mathematics/discrete/graph-theory/trees-and-spanning-trees|двоично дърво]], който автоматично строи най-късия възможен префиксен код за дадени честоти. Тази двойка идеи лежи в основата на ZIP архивите, PNG изображенията, MP3 аудиото и целия съвременен интернет.`,
    notation: [
      {
        symbol: String.raw`I(x) = -\log_2 p(x)`,
        meaning: String.raw`**Собствена информация (изненада)**: колкото по-рядко е събитието $x$, толкова повече битове носи то.`,
      },
      {
        symbol: String.raw`H(X) = -\sum_{i=1}^{n} p_i \log_2 p_i`,
        meaning: String.raw`**Ентропия на Шанън**: средното минимално количество информация в битове на един символ.`,
      },
      {
        symbol: String.raw`L = \sum_{i=1}^{n} p_i \ell_i`,
        meaning: String.raw`**Средна дължина на кода**: очакваният брой битове на символ при кодови дължини $\ell_i$.`,
      },
      {
        symbol: String.raw`\sum_{i=1}^{n} 2^{-\ell_i} \le 1`,
        meaning: String.raw`**Неравенство на Крафт**: необходимо и достатъчно условие да съществува двоичен префиксен код с дължини $\ell_i$.`,
      },
    ],
    axiomsAndDefinitions: String.raw`Компресията без загуби се опира на префиксни кодове, които се декодират еднозначно без разделители:`,
    axiomsList: [
      String.raw`**Префиксен код**: двоичен код, в който никоя кодова дума не е начало (префикс) на друга. Всяка кодова дума съответства на листо в двоично дърво.`,
      String.raw`**Единица бит**: при два равновероятни изхода ($p_1 = p_2 = \frac{1}{2}$) ентропията е точно **$H = 1$ бит**.`,
      String.raw`**Конвенция $0 \log_2 0 = 0$**: невъзможни символи с $p_i = 0$ не добавят неопределеност към ентропията.`,
      String.raw`**Алгоритъм на Хъфман**: на всяка стъпка слива двата символа или поддървета с най-малка вероятност в нов възел с тегло равно на сумата им.`,
    ],
    theorem: String.raw`**Първа теорема на Шанън за кодиране на източник**: за всеки двоичен префиксен код на случаен източник $X$ с ентропия $H(X)$ средната дължина удовлетворява **$L \ge H(X)$**, а оптималният префиксен код (какъвто строи алгоритъмът на Хъфман) удовлетворява **$H(X) \le L < H(X) + 1$**.`,
    proof: [
      {
        step: String.raw`**Стъпка 1 (Дървовидна мярка и неравенство на Крафт)**: в двоичното кодово дърво всяко листо на дълбочина $\ell_i$ блокира дял $2^{-\ell_i}$ от листата на максималната дълбочина $\ell_{\max}$. Понеже листата не са предци едно на друго, дяловете им не се припокриват.`,
        formula: String.raw`\sum_{i=1}^{n} 2^{-\ell_i} \le 1`,
        reason: String.raw`Неприпокриващите се поддървета на префиксния код заемат общо най-много цялото дърво.`,
      },
      {
        step: String.raw`**Стъпка 2 (Разлика $H(X) - L$)**: изразяваме $H(X) - L$ като една сума с помощта на свойствата на [[mathematics/arithmetic/real/logarithms|логаритмите]].`,
        formula: String.raw`H(X) - L = \sum_{i=1}^{n} p_i \log_2\frac{2^{-\ell_i}}{p_i}`,
        reason: String.raw`Тъй като $-\ell_i = \log_2(2^{-\ell_i})$, двете суми се събират в един логаритъм на отношение.`,
      },
      {
        step: String.raw`**Стъпка 3 (Прилагане на $\ln u \le u - 1$)**: за всяко положително $u > 0$ е вярно $\ln u \le u - 1$, следователно $\log_2 u \le \frac{u - 1}{\ln 2}$. Заместваме $u_i = \frac{2^{-\ell_i}}{p_i}$.`,
        formula: String.raw`H(X) - L \le \frac{1}{\ln 2}\sum_{i=1}^{n} p_i\left(\frac{2^{-\ell_i}}{p_i} - 1\right) = \frac{1}{\ln 2}\left(\sum_{i=1}^{n} 2^{-\ell_i} - 1\right) \le 0`,
        reason: String.raw`От неравенството на Крафт скобата е неположителна, следователно $L \ge H(X)$.`,
      },
      {
        step: String.raw`**Стъпка 4 (Горна граница с кода на Шанън)**: избираме цели дължини $\ell_i = \lceil -\log_2 p_i \rceil$. Тогава $2^{-\ell_i} \le p_i$, сумата на Крафт е $\le 1$, и съществува префиксен код със средна дължина под $H(X) + 1$.`,
        formula: String.raw`H(X) \le L_{\text{Хъфман}} \le \sum_{i=1}^{n} p_i \lceil -\log_2 p_i \rceil < \sum_{i=1}^{n} p_i(-\log_2 p_i + 1) = H(X) + 1`,
        reason: String.raw`Тъй като кодът на Хъфман минимизира $L$ сред всички префиксни кодове, той автоматично пази двустранната граница.`,
      },
    ],
    keyProperties: [
      {
        title: 'Максимум на ентропията',
        formula: String.raw`0 \le H(X) \le \log_2 n`,
        text: String.raw`Ентропията е $0$ при напълно сигурен символ и достига максимума $\log_2 n$ при равномерно разпределение $p_i = \frac{1}{n}$.`,
      },
      {
        title: 'Равенство $L = H(X)$ при диадични вероятности',
        formula: String.raw`p_i = 2^{-k_i} \implies L = H(X)`,
        text: String.raw`Когато всички вероятности са отрицателни степени на $2$, кодът на Хъфман достига теоретичната граница на Шанън точно.`,
      },
      {
        title: 'Двоична ентропийна функция',
        formula: String.raw`h(p) = -p\log_2 p - (1-p)\log_2(1-p)`,
        text: String.raw`Симетрична вдлъбната крива с максимум $h(0.5) = 1$ бит и нули при $p = 0$ и $p = 1$.`,
      },
      {
        title: 'Свойство на братята в дървото на Хъфман',
        formula: String.raw`p_i < p_j \implies \ell_i \ge \ell_j`,
        text: String.raw`В оптималния префиксен код по-честите символи получават по-къси думи, а двата най-редки символа са съседни листа на най-голяма дълбочина.`,
      },
    ],
    examples: [
      String.raw`**Диадичен източник $p = (\frac{1}{2}, \frac{1}{4}, \frac{1}{8}, \frac{1}{8})$**: ентропията е $H = \frac{1}{2}\cdot 1 + \frac{1}{4}\cdot 2 + 2\cdot\frac{1}{8}\cdot 3 =$ **$1.75$ бита**, а кодовете на Хъфман са $0, 10, 110, 111$ със средна дължина точно $L = 1.75$ бита (срещу $2$ бита при фиксирана дължина).`,
      String.raw`**Силно наклонен източник $p = (0.8, 0.1, 0.05, 0.05)$**: ентропията спада до $H \approx 1.022$ бита, а кодът на Хъфман $0, 10, 110, 111$ дава средна дължина **$L = 1.30$ бита** вместо $2$ бита.`,
    ],
    exercises: [
      {
        question: String.raw`Изчисли ентропията на Шанън $H(X)$ за източник с три символа и вероятности $(\frac{1}{2}, \frac{1}{4}, \frac{1}{4})$.`,
        solution: String.raw`Заместваме в дефиницията: $H = -\frac{1}{2}\log_2\frac{1}{2} - \frac{1}{4}\log_2\frac{1}{4} - \frac{1}{4}\log_2\frac{1}{4} = \frac{1}{2}\cdot 1 + \frac{1}{4}\cdot 2 + \frac{1}{4}\cdot 2 =$ **$1.5$ бита**.`,
      },
      {
        question: String.raw`Може ли да съществува двоичен префиксен код с дължини на кодовите думи $1, 2, 2, 3$? Провери с неравенството на Крафт.`,
        solution: String.raw`Пресмятаме сумата на Крафт: $2^{-1} + 2^{-2} + 2^{-2} + 2^{-3} = \frac{1}{2} + \frac{1}{4} + \frac{1}{4} + \frac{1}{8} = \frac{9}{8} > 1$. **Не може**, защото нарушава неравенството на Крафт.`,
      },
    ],
  },
  en: {
    title: 'Shannon Entropy & Huffman Coding',
    history: String.raw`What is the fewest number of bits needed to transmit a message without losing a single symbol? In **$1948$**, American mathematician and engineer **Claude Shannon** published “A Mathematical Theory of Communication” and gave the exact limit via **entropy** $H(X)$. Four years later, graduate student David Huffman discovered a simple algorithm on a [[mathematics/discrete/graph-theory/trees-and-spanning-trees|binary tree]] that automatically builds the shortest possible prefix code for any symbol frequencies. Together, these ideas power ZIP archives, PNG images, MP3 audio, and modern data networks.`,
    notation: [
      {
        symbol: String.raw`I(x) = -\log_2 p(x)`,
        meaning: String.raw`**Self-information (surprisal)**: rarer outcomes carry more bits of information.`,
      },
      {
        symbol: String.raw`H(X) = -\sum_{i=1}^{n} p_i \log_2 p_i`,
        meaning: String.raw`**Shannon entropy**: theoretical minimum average number of bits per symbol.`,
      },
      {
        symbol: String.raw`L = \sum_{i=1}^{n} p_i \ell_i`,
        meaning: String.raw`**Average code length**: expected bit length per symbol for codeword lengths $\ell_i$.`,
      },
      {
        symbol: String.raw`\sum_{i=1}^{n} 2^{-\ell_i} \le 1`,
        meaning: String.raw`**Kraft inequality**: necessary and sufficient condition for a binary prefix code of lengths $\ell_i$ to exist.`,
      },
    ],
    axiomsAndDefinitions: String.raw`Lossless compression relies on prefix-free codes that decode instantaneously without delimiters:`,
    axiomsList: [
      String.raw`**Prefix-free code**: a binary code where no codeword is a prefix of another. Codewords sit exclusively at the leaves of a binary tree.`,
      String.raw`**One bit**: two equally likely outcomes ($p_1 = p_2 = \frac{1}{2}$) have entropy exactly **$H = 1$ bit**.`,
      String.raw`**Convention $0 \log_2 0 = 0$**: impossible symbols with $p_i = 0$ contribute zero uncertainty to entropy.`,
      String.raw`**Huffman greedy rule**: repeatedly merge the two lowest-probability nodes into a parent whose weight is their sum.`,
    ],
    theorem: String.raw`**Shannon’s Source Coding Theorem**: for every binary prefix code of a source $X$ with entropy $H(X)$, the expected length satisfies **$L \ge H(X)$**, and an optimal prefix code (constructed by Huffman’s algorithm) satisfies **$H(X) \le L < H(X) + 1$**.`,
    proof: [
      {
        step: String.raw`**Step 1 (Tree measure and Kraft’s inequality)**: in a binary code tree of maximum depth $\ell_{\max}$, each leaf at depth $\ell_i$ claims a fraction $2^{-\ell_i}$ of the full level. Because no leaf is an ancestor of another, their subtrees are disjoint.`,
        formula: String.raw`\sum_{i=1}^{n} 2^{-\ell_i} \le 1`,
        reason: String.raw`Disjoint subtrees inside a prefix tree cannot cover more than the whole tree.`,
      },
      {
        step: String.raw`**Step 2 (Combine $H(X) - L$)**: rewrite $H(X) - L$ as a single sum using [[mathematics/arithmetic/real/logarithms|logarithm]] identities.`,
        formula: String.raw`H(X) - L = \sum_{i=1}^{n} p_i \log_2\frac{2^{-\ell_i}}{p_i}`,
        reason: String.raw`Writing $-\ell_i = \log_2(2^{-\ell_i})$ merges both terms into one logarithm of a ratio.`,
      },
      {
        step: String.raw`**Step 3 (Apply $\ln u \le u - 1$)**: for every $u > 0$, $\ln u \le u - 1$, hence $\log_2 u \le \frac{u - 1}{\ln 2}$. Substitute $u_i = \frac{2^{-\ell_i}}{p_i}$.`,
        formula: String.raw`H(X) - L \le \frac{1}{\ln 2}\sum_{i=1}^{n} p_i\left(\frac{2^{-\ell_i}}{p_i} - 1\right) = \frac{1}{\ln 2}\left(\sum_{i=1}^{n} 2^{-\ell_i} - 1\right) \le 0`,
        reason: String.raw`By Kraft’s inequality the parenthesized term is non-positive, proving $L \ge H(X)$.`,
      },
      {
        step: String.raw`**Step 4 (Upper bound via Shannon lengths)**: set $\ell_i = \lceil -\log_2 p_i \rceil$. Then $2^{-\ell_i} \le p_i$, Kraft’s sum is at most $1$, and a prefix code exists with average length below $H(X) + 1$.`,
        formula: String.raw`H(X) \le L_{\text{Huffman}} \le \sum_{i=1}^{n} p_i \lceil -\log_2 p_i \rceil < \sum_{i=1}^{n} p_i(-\log_2 p_i + 1) = H(X) + 1`,
        reason: String.raw`Because Huffman’s code minimizes $L$ over all prefix codes, it automatically obeys both bounds.`,
      },
    ],
    keyProperties: [
      {
        title: 'Maximum entropy',
        formula: String.raw`0 \le H(X) \le \log_2 n`,
        text: String.raw`Entropy is $0$ for a deterministic symbol and reaches its peak $\log_2 n$ at the uniform distribution $p_i = \frac{1}{n}$.`,
      },
      {
        title: 'Exact equality for dyadic probabilities',
        formula: String.raw`p_i = 2^{-k_i} \implies L = H(X)`,
        text: String.raw`When every probability is a negative power of $2$, Huffman coding attains Shannon’s lower bound with zero overhead.`,
      },
      {
        title: 'Binary entropy curve',
        formula: String.raw`h(p) = -p\log_2 p - (1-p)\log_2(1-p)`,
        text: String.raw`A symmetric concave arch peaking at $h(0.5) = 1$ bit and vanishing at $p = 0$ and $p = 1$.`,
      },
      {
        title: 'Sibling property of Huffman trees',
        formula: String.raw`p_i < p_j \implies \ell_i \ge \ell_j`,
        text: String.raw`In an optimal prefix code, frequent symbols get shorter words while the two rarest symbols sit as sibling leaves at greatest depth.`,
      },
    ],
    examples: [
      String.raw`**Dyadic source $p = (\frac{1}{2}, \frac{1}{4}, \frac{1}{8}, \frac{1}{8})$**: entropy is $H = \frac{1}{2}\cdot 1 + \frac{1}{4}\cdot 2 + 2\cdot\frac{1}{8}\cdot 3 =$ **$1.75$ bits**, and Huffman codes $0, 10, 110, 111$ achieve $L = 1.75$ bits (saving $12.5\%$ over $2$-bit fixed codes).`,
      String.raw`**Skewed source $p = (0.8, 0.1, 0.05, 0.05)$**: entropy drops to $H \approx 1.022$ bits, and Huffman codes $0, 10, 110, 111$ average **$L = 1.30$ bits** instead of $2$ bits.`,
    ],
    exercises: [
      {
        question: String.raw`Compute the Shannon entropy $H(X)$ of a three-symbol source with probabilities $(\frac{1}{2}, \frac{1}{4}, \frac{1}{4})$.`,
        solution: String.raw`Substitute directly: $H = -\frac{1}{2}\log_2\frac{1}{2} - \frac{1}{4}\log_2\frac{1}{4} - \frac{1}{4}\log_2\frac{1}{4} = \frac{1}{2}\cdot 1 + \frac{1}{4}\cdot 2 + \frac{1}{4}\cdot 2 =$ **$1.5$ bits**.`,
      },
      {
        question: String.raw`Can a binary prefix code have codeword lengths $1, 2, 2, 3$? Check using Kraft’s inequality.`,
        solution: String.raw`Compute Kraft’s sum: $2^{-1} + 2^{-2} + 2^{-2} + 2^{-3} = \frac{1}{2} + \frac{1}{4} + \frac{1}{4} + \frac{1}{8} = \frac{9}{8} > 1$. **No**, it violates Kraft’s inequality.`,
      },
    ],
  },
  interactive: {
    type: 'huffman-entropy-lab',
    title: {
      bg: 'Лаборатория за ентропия на Шанън и дърво на Хъфман',
      en: 'Shannon Entropy & Huffman Tree Lab',
    },
    intro: {
      bg: String.raw`Промени теглата на четирите символа $A, B, C, D$ и наблюдавай как алгоритъмът на Хъфман пренарежда двоичното дърво, като средната дължина $L$ остава заключена между $H(X)$ и $H(X) + 1$.`,
      en: String.raw`Adjust the weights of symbols $A, B, C, D$ and watch Huffman’s algorithm rebuild the optimal binary code tree while keeping average length $L$ inside $[H(X), H(X) + 1)$.`,
    },
  },
};
