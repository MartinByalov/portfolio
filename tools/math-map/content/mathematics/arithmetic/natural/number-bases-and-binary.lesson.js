// Lesson: Number Bases (Binary, Decimal & Hexadecimal) — BG + EN
export default {
  meta: {
    id: 'number-bases-and-binary',
    order: 3.5,
    year: 1703,
    yearLabel: { bg: '1703 г.', en: '1703' },
    figure: { bg: 'Готфрид Вилхелм Лайбниц', en: 'Gottfried Wilhelm Leibniz' },
    timelineNote: {
      bg: 'Лайбниц публикува „Обяснение на двоичната аритметика“ и показва, че всяко естествено число се записва еднозначно само с цифрите 0 и 1.',
      en: 'Leibniz publishes “Explanation of Binary Arithmetic”, showing every natural number can be written uniquely using only the digits 0 and 1.',
    },
    historyImage: {
      wikiTitle: 'Gottfried_Wilhelm_Leibniz',
      caption: {
        bg: 'Готфрид Вилхелм Лайбниц (1646 - 1716), описал съвременната двоична бройна система през 1703 г.',
        en: 'Gottfried Wilhelm Leibniz (1646 - 1716), who formalized modern binary arithmetic in 1703.',
      },
    },
    prerequisites: [
      'mathematics/arithmetic/natural/zero-and-place-value',
      'mathematics/arithmetic/natural/division-with-remainder',
    ],
    next: ['mathematics/arithmetic/natural/rounding-and-estimation'],
  },
  bg: {
    title: 'Бройни системи: двоична, десетична и шестнадесетична',
    history: String.raw`Свикнали сме да броим на десетици единствено защото имаме десет пръста на ръцете си. Всъщност принципът на [[mathematics/arithmetic/natural/zero-and-place-value|позиционния запис]] работи с **всяка основа** $b \ge 2$: древните вавилонци са използвали основа $60$ (откъдето идват $60$ минути в часа и $360^\circ$ в окръжността), а маите са броили в основа $20$. През **$1703$ г.** **Готфрид Вилхелм Лайбниц** описва **двоичната бройна система** (основа $2$), в която са нужни само цифрите $0$ и $1$. Днес всяко число, текст, снимка и видео в компютрите и телефоните се съхранява именно като поредица от двоични цифри (**битове**), а за по-кратък запис програмистите ги групират по четири в **шестнадесетична система** (основа $16$).`,
    notation: [
      {
        symbol: String.raw`(d_k d_{k-1}\dots d_1 d_0)_b`,
        meaning: String.raw`**Позиционен запис в основа $b$**: индексът $b$ долу вдясно показва колко са цифрите в системата ($0, 1, \dots, b - 1$).`,
      },
      {
        symbol: String.raw`1011_2`,
        meaning: String.raw`**Двоично число (основа $2$)**: всяка позиция струва степен на $2$ ($1, 2, 4, 8, 16, \dots$), затова $1011_2 = 8 + 0 + 2 + 1 = 11_{10}$.`,
      },
      {
        symbol: String.raw`\text{A, B, C, D, E, F}`,
        meaning: String.raw`**Допълнителни цифри в основа $16$**: заместват стойностите $10, 11, 12, 13, 14, 15$, за да се събере всеки разряд в един символ.`,
      },
      {
        symbol: String.raw`q,\, r`,
        meaning: String.raw`**Частно и остатък** при [[mathematics/arithmetic/natural/division-with-remainder|деление с остатък]] на основата $b$: последователните остатъци дават цифрите отдясно наляво.`,
      },
    ],
    axiomsAndDefinitions: String.raw`В основата на всяка позиционна система стоят [[mathematics/arithmetic/natural/division-with-remainder|делението с остатък]] и степените на основата $b$:`,
    axiomsList: [
      String.raw`**Основа на бройна система**: цяло число **$b \ge 2$**, което определя броя на допустимите цифри: $\{0, 1, 2, \dots, b - 1\}$.`,
      String.raw`**Разгърнат (полиномен) вид**: числото $(d_k \dots d_1 d_0)_b$ има стойност **$N = d_k b^k + d_{k-1} b^{k-1} + \dots + d_1 b + d_0$**.`,
      String.raw`**Преминаване от основа $b$ към десетична**: умножаваме всяка цифра по съответната степен на $b$ и събираме получените произведения.`,
      String.raw`**Преминаване от десетична към основа $b$**: делим $N$ многократно с остатък на $b$, докато частното стане $0$, и записваме остатъците в **обратен ред** (от последния към първия).`,
    ],
    theorem: String.raw`**Основна теорема за позиционните бройни системи**: за всяко естествено число $N \ge 1$ и всяка основа $b \ge 2$ съществува **точно едно** представяне $N = d_k b^k + d_{k-1} b^{k-1} + \dots + d_1 b + d_0$ с цифри $0 \le d_i < b$ и водеща цифра $d_k \neq 0$.`,
    proof: [
      {
        step: String.raw`**Стъпка 1 (Намиране на последната цифра $d_0$)**: разделяме $N$ с остатък на основата $b$.`,
        formula: String.raw`N = b \cdot q_0 + d_0, \quad 0 \le d_0 < b`,
        reason: String.raw`По теоремата за деление с остатък частното $q_0$ и остатъкът $d_0$ са единствено определени, като $q_0 < N$.`,
      },
      {
        step: String.raw`**Стъпка 2 (Повторение върху частното)**: ако $q_0 > 0$, разделяме $q_0$ отново на $b$, за да получим следващата цифра $d_1$.`,
        formula: String.raw`q_0 = b \cdot q_1 + d_1 \implies N = b^2 q_1 + d_1 b + d_0`,
        reason: String.raw`Всяко следващо частно е строго по-малко ($N > q_0 > q_1 > \dots \ge 0$), затова процесът завършва след краен брой стъпки с $q_k = 0$ и $d_k \ge 1$.`,
      },
      {
        step: String.raw`**Стъпка 3 (Доказателство за единственост)**: да допуснем, че $N$ има две представяния с цифри $d_i$ и $e_i$ в основа $b$.`,
        formula: String.raw`d_k b^k + \dots + d_1 b + d_0 = e_m b^m + \dots + e_1 b + e_0`,
        reason: String.raw`Всички членове освен $d_0$ и $e_0$ се делят на $b$, затова $d_0$ и $e_0$ дават един и същи остатък при деление на $b$.`,
      },
      {
        step: String.raw`**Стъпка 4 (Последователно съвпадение на всички цифри)**: понеже $0 \le d_0, e_0 < b$, веднага получаваме $d_0 = e_0$.`,
        formula: String.raw`d_0 = e_0 \implies \frac{N - d_0}{b} = d_k b^{k-1} + \dots + d_1 = e_m b^{m-1} + \dots + e_1`,
        reason: String.raw`Като повторим същото разсъждение за $d_1 = e_1, \dots, d_k = e_k$, виждаме, че двете представяния съвпадат напълно.`,
      },
    ],
    keyProperties: [
      {
        title: 'Брой цифри в основа b',
        formula: String.raw`b^k \le N < b^{k+1} \implies N \text{ има } k + 1 \text{ цифри}`,
        text: String.raw`С $8$ бита (един байт) можем да запишем точно $2^8 = 256$ различни стойности: от $0$ до $255$.`,
      },
      {
        title: 'Бърз преход между основа 2 и основа 16',
        formula: String.raw`2^4 = 16 \implies 4 \text{ бита} = 1 \text{ шестнадесетична цифра}`,
        text: String.raw`Всяка четворка битове отдясно наляво се превръща директно в една шестнадесетична цифра: например $1010_2 = \text{A}_{16}$ и $1111_2 = \text{F}_{16}$.`,
      },
      {
        title: 'Умножение по основата (изместване наляво)',
        formula: String.raw`(d_k \dots d_0)_b \cdot b = (d_k \dots d_0 0)_b`,
        text: String.raw`Както добавянето на $0$ в десетично число го умножава по $10$, така добавянето на $0$ в двоично число го удвоява.`,
      },
      {
        title: 'Двоично събиране с пренос',
        formula: String.raw`0 + 0 = 0, \quad 0 + 1 = 1, \quad 1 + 1 = 10_2, \quad 1 + 1 + 1 = 11_2`,
        text: String.raw`Събирането в стълб работи по същото правило като в основа $10$, само че пренос към следващия разряд възниква още при сума $2$.`,
      },
    ],
    examples: [
      String.raw`**Превръщане на $42_{10}$ в двоична и шестнадесетична система**: делим последователно на $2$: $42 = 21 \cdot 2 + \mathbf{0}$, $21 = 10 \cdot 2 + \mathbf{1}$, $10 = 5 \cdot 2 + \mathbf{0}$, $5 = 2 \cdot 2 + \mathbf{1}$, $2 = 1 \cdot 2 + \mathbf{0}$, $1 = 0 \cdot 2 + \mathbf{1}$. Четем остатъците отдолу нагоре: **$42_{10} = 101010_2$**. Групираме по $4$ бита: $0010\,1010_2 =$ **$2\text{A}_{16}$**.`,
      String.raw`**Превръщане на $3\text{F}_{16}$ в десетична система**: използваме $\text{F} = 15$ и разгъваме по степените на $16$: $3\text{F}_{16} = 3 \cdot 16^1 + 15 \cdot 16^0 = 48 + 15 =$ **$63_{10}$** (или $111111_2$).`,
    ],
    exercises: [
      {
        question: String.raw`Запиши десетичното число $53_{10}$ в двоична (основа $2$) и в шестнадесетична (основа $16$) система.`,
        solution: String.raw`Разлагаме на степени на $2$: $53 = 32 + 16 + 4 + 1 = 1\cdot 2^5 + 1\cdot 2^4 + 0\cdot 2^3 + 1\cdot 2^2 + 0\cdot 2^1 + 1\cdot 2^0$, затова **$53_{10} = 110101_2$**. Групираме по $4$ бита: $0011\,0101_2$, откъдето **$53_{10} = 35_{16}$** (проверка: $3 \cdot 16 + 5 = 53$).`,
      },
      {
        question: String.raw`Пресметни сбора $1011_2 + 1101_2$ директно в двоична система и провери резултата в десетична.`,
        solution: String.raw`Отдясно наляво: $1+1 = 10_2$ (пишем $0$, пренос $1$), $1+0+1 = 10_2$ (пишем $0$, пренос $1$), $0+1+1 = 10_2$ (пишем $0$, пренос $1$), $1+1+1 = 11_2$. Получаваме **$11000_2$**. Проверка в основа $10$: $11 + 13 = 24$, а $11000_2 = 16 + 8 = 24$.`,
      },
    ],
  },
  en: {
    title: 'Number Bases: Binary, Decimal & Hexadecimal',
    history: String.raw`We count in tens only because humans have ten fingers. The principle of [[mathematics/arithmetic/natural/zero-and-place-value|positional place value]] works in **any base** $b \ge 2$: ancient Babylonians used base $60$ (giving us $60$ minutes and $360^\circ$), while the Maya counted in base $20$. In **$1703$**, **Gottfried Wilhelm Leibniz** formalized **binary arithmetic** (base $2$), needing only the digits $0$ and $1$. Today every number, message, photo, and song inside a computer is stored as binary digits (**bits**), and programmers group bits in fours as **hexadecimal** (base $16$) for compact reading.`,
    notation: [
      {
        symbol: String.raw`(d_k d_{k-1}\dots d_1 d_0)_b`,
        meaning: String.raw`**Base-$b$ positional numeral**: the subscript $b$ specifies the radix and valid digits $\{0, 1, \dots, b - 1\}$.`,
      },
      {
        symbol: String.raw`1011_2`,
        meaning: String.raw`**Binary number (base $2$)**: each place represents a power of $2$ ($1, 2, 4, 8, \dots$), so $1011_2 = 8 + 0 + 2 + 1 = 11_{10}$.`,
      },
      {
        symbol: String.raw`\text{A, B, C, D, E, F}`,
        meaning: String.raw`**Extra hexadecimal digits (base $16$)**: represent values $10, 11, 12, 13, 14, 15$ as single symbols.`,
      },
      {
        symbol: String.raw`q,\, r`,
        meaning: String.raw`**Quotient and remainder** under [[mathematics/arithmetic/natural/division-with-remainder|division with remainder]] by $b$: successive remainders give digits from right to left.`,
      },
    ],
    axiomsAndDefinitions: String.raw`Every positional number system rests on [[mathematics/arithmetic/natural/division-with-remainder|division with remainder]] and powers of the base $b$:`,
    axiomsList: [
      String.raw`**Base (radix)**: an integer **$b \ge 2$** fixing the digit alphabet $\{0, 1, 2, \dots, b - 1\}$.`,
      String.raw`**Expanded (polynomial) form**: $(d_k \dots d_1 d_0)_b$ equals **$N = d_k b^k + d_{k-1} b^{k-1} + \dots + d_1 b + d_0$**.`,
      String.raw`**Base-$b$ to decimal**: multiply each digit by its place power $b^i$ and add the terms.`,
      String.raw`**Decimal to base-$b$**: repeatedly divide $N$ by $b$ with remainder until the quotient reaches $0$, then read remainders in **reverse order**.`,
    ],
    theorem: String.raw`**Fundamental Theorem of Positional Representation**: for every natural number $N \ge 1$ and every base $b \ge 2$, there is a **unique** representation $N = d_k b^k + d_{k-1} b^{k-1} + \dots + d_1 b + d_0$ with $0 \le d_i < b$ and leading digit $d_k \neq 0$.`,
    proof: [
      {
        step: String.raw`**Step 1 (Extract the units digit $d_0$)**: divide $N$ by $b$ with remainder.`,
        formula: String.raw`N = b \cdot q_0 + d_0, \quad 0 \le d_0 < b`,
        reason: String.raw`Division with remainder determines $q_0$ and $d_0$ uniquely, with $q_0 < N$.`,
      },
      {
        step: String.raw`**Step 2 (Repeat on the quotient)**: if $q_0 > 0$, divide $q_0$ by $b$ to extract $d_1$, and continue.`,
        formula: String.raw`q_0 = b \cdot q_1 + d_1 \implies N = b^2 q_1 + d_1 b + d_0`,
        reason: String.raw`The quotients strictly decrease ($N > q_0 > q_1 > \dots \ge 0$), so the process stops in finitely many steps with $q_k = 0$ and $d_k \ge 1$.`,
      },
      {
        step: String.raw`**Step 3 (Uniqueness)**: suppose $N$ has two valid base-$b$ expansions with digits $d_i$ and $e_i$.`,
        formula: String.raw`d_k b^k + \dots + d_1 b + d_0 = e_m b^m + \dots + e_1 b + e_0`,
        reason: String.raw`Every term except $d_0$ and $e_0$ is divisible by $b$, so $d_0$ and $e_0$ leave the same remainder upon division by $b$.`,
      },
      {
        step: String.raw`**Step 4 (Match all remaining digits)**: since $0 \le d_0, e_0 < b$, we must have $d_0 = e_0$.`,
        formula: String.raw`d_0 = e_0 \implies \frac{N - d_0}{b} = d_k b^{k-1} + \dots + d_1 = e_m b^{m-1} + \dots + e_1`,
        reason: String.raw`Repeating the same argument inductively forces $d_1 = e_1, \dots, d_k = e_k$, proving uniqueness.`,
      },
    ],
    keyProperties: [
      {
        title: 'Number of digits in base b',
        formula: String.raw`b^k \le N < b^{k+1} \implies N \text{ uses } k + 1 \text{ digits}`,
        text: String.raw`With $8$ bits (one byte) we can represent exactly $2^8 = 256$ distinct integers, from $0$ through $255$.`,
      },
      {
        title: 'Direct grouping between binary and hex',
        formula: String.raw`2^4 = 16 \implies 4 \text{ bits} = 1 \text{ hex digit}`,
        text: String.raw`Each 4-bit block from right to left maps directly to one hex digit: e.g., $1010_2 = \text{A}_{16}$ and $1111_2 = \text{F}_{16}$.`,
      },
      {
        title: 'Multiplying by the base (left shift)',
        formula: String.raw`(d_k \dots d_0)_b \cdot b = (d_k \dots d_0 0)_b`,
        text: String.raw`Just as appending $0$ in decimal multiplies by $10$, appending $0$ in binary doubles the number.`,
      },
      {
        title: 'Binary column addition with carry',
        formula: String.raw`0 + 0 = 0, \quad 0 + 1 = 1, \quad 1 + 1 = 10_2, \quad 1 + 1 + 1 = 11_2`,
        text: String.raw`Column addition works identically to decimal, except a carry triggers whenever a column sum reaches $2$.`,
      },
    ],
    examples: [
      String.raw`**Convert $42_{10}$ to binary and hex**: divide repeatedly by $2$: $42 \to 21\text{ r }\mathbf{0}$, $21 \to 10\text{ r }\mathbf{1}$, $10 \to 5\text{ r }\mathbf{0}$, $5 \to 2\text{ r }\mathbf{1}$, $2 \to 1\text{ r }\mathbf{0}$, $1 \to 0\text{ r }\mathbf{1}$. Reading remainders upward gives **$42_{10} = 101010_2$**. Grouping 4-bit blocks gives $0010\,1010_2 =$ **$2\text{A}_{16}$**.`,
      String.raw`**Convert $3\text{F}_{16}$ to decimal**: using $\text{F} = 15$, expand in powers of $16$: $3\text{F}_{16} = 3 \cdot 16^1 + 15 \cdot 16^0 = 48 + 15 =$ **$63_{10}$** (or $111111_2$).`,
    ],
    exercises: [
      {
        question: String.raw`Write the decimal number $53_{10}$ in binary (base $2$) and hexadecimal (base $16$).`,
        solution: String.raw`Decompose into powers of $2$: $53 = 32 + 16 + 4 + 1 = 1\cdot 2^5 + 1\cdot 2^4 + 0\cdot 2^3 + 1\cdot 2^2 + 0\cdot 2^1 + 1\cdot 2^0$, so **$53_{10} = 110101_2$**. Grouping into 4-bit blocks gives $0011\,0101_2 =$ **$35_{16}$** (check: $3 \cdot 16 + 5 = 53$).`,
      },
      {
        question: String.raw`Add $1011_2 + 1101_2$ directly in binary and verify in decimal.`,
        solution: String.raw`From right to left: $1+1=10_2$ (write $0$, carry $1$), $1+0+1=10_2$ (write $0$, carry $1$), $0+1+1=10_2$ (write $0$, carry $1$), $1+1+1=11_2$. Result: **$11000_2$**. Decimal check: $11 + 13 = 24 = 16 + 8$.`,
      },
    ],
  },
  interactive: {
    type: 'number-bases-lab',
    title: {
      bg: 'Лаборатория за бройни системи (битове, основа 2, 8, 10 и 16)',
      en: 'Number Bases Lab (Interactive Bits, Base 2, 8, 10 & 16)',
    },
    intro: {
      bg: String.raw`Щракай върху $8$-те бита ($128$ до $1$) или избери число, за да видиш мигновено записа му в двоична, осмична, десетична и шестнадесетична система, както и стълбицата от деления с остатък.`,
      en: String.raw`Toggle the $8$ bit switches ($128$ down to $1$) or pick a number to inspect its binary, octal, decimal, and hex representations alongside the repeated-division ladder.`,
    },
  },
};
