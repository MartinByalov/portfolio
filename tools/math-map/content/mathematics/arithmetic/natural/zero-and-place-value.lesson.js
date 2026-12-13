// Lesson: Zero and Place Value (BG + EN, complete rigorous foundation in clear literary prose)
export default {
  meta: {
    id: 'zero-and-place-value',
    order: 3,
    year: 628,
    yearLabel: { bg: '628 г.', en: '628 CE' },
    figure: { bg: 'Брахмагупта', en: 'Brahmagupta' },
    timelineNote: {
      bg: 'Индийският математик Брахмагупта записва правила за работа с нулата като пълноправно число и утвърждава позиционния запис.',
      en: 'Indian mathematician Brahmagupta wrote down rules for zero as a full number and strengthened positional notation.',
    },
    historyImage: {
      wikiTitle: 'Bakhshali_manuscript',
      caption: {
        bg: 'Ръкописът от Бахшали с един от най-ранните знаци за нула',
        en: 'The Bakhshali manuscript with one of the earliest dot symbols for zero',
      },
    },
    prerequisites: [
      'mathematics/arithmetic/natural/counting',
      'mathematics/arithmetic/natural/addition-and-multiplication',
    ],
    next: ['mathematics/arithmetic/natural/peano-axioms'],
  },
  bg: {
    title: 'Нулата и позиционният запис',
    history: String.raw`Хилядолетия наред хората записвали големи числа с нови и нови знаци, като римските цифри. В Индия се ражда идея, която променя всичко: само **десет цифри от $0$ до $9$** са достатъчни за всяко число, стига **мястото на цифрата** да определя стойността ѝ. През **628 г.** Брахмагупта описва ясно и самата нула като число, с което можем да смятаме.`,
    notation: [
      {
        symbol: String.raw`10^k`,
        meaning: String.raw`**Степен на $10$**: $10$, умножено само по себе си $k$ пъти ($10^0 = 1$, $10^1 = 10$, $10^2 = 100$). Аналогично $b^i$ е $i$-та степен на основата $b$.`,
      },
      {
        symbol: String.raw`d_k,\ d_0`,
        meaning: String.raw`**Цифра на позиция**: малкият индекс долу посочва мястото ѝ, $d_0$ е цифрата на единиците, $d_1$ на десетиците, а $d_k$ е най-лявата цифра.`,
      },
      {
        symbol: String.raw`\emptyset`,
        meaning: String.raw`**Празното множество**: група без нито един елемент, затова броят на елементите ѝ е $|\emptyset| = 0$.`,
      },
      {
        symbol: String.raw`a \neq b`,
        meaning: String.raw`Чете се „**не е равно на**“. Например $d_k \neq 0$ означава, че първата цифра не може да бъде нула.`,
      },
      {
        symbol: String.raw`d_0 \in \{1, 2, \dots, 9\}`,
        meaning: String.raw`Къдравите скоби $\{ \dots \}$ описват множество от елементи, а $\in$ се чете „принадлежи на“ (част е от този списък, от [[mathematics/arithmetic/natural/counting|първия урок]]).`,
      },
      {
        symbol: String.raw`\sum_{i=0}^{k}`,
        meaning: String.raw`Знакът $\sum$ (главна гръцка буква сигма) означава „**сбор**“. Долу пише от кой номер започваме ($i = 0$), а горе до кой номер събираме ($k$).`,
      },
      {
        symbol: String.raw`|x|`,
        meaning: String.raw`**Абсолютна стойност** (разстоянието между две стойности без знак). Например $|d_0' - d_0|$ е разликата между двете цифри като неотрицателно число.`,
      },
      {
        symbol: String.raw`\le,\ \ge,\ \implies`,
        meaning: String.raw`Знакът $\le$ означава „по-малко или равно“, $\ge$ означава „по-голямо или равно“, а $\implies$ се чете „следователно“.`,
      },
    ],
    axiomsAndDefinitions: String.raw`В **десетичната позиционна система** използваме цифрите **$0, 1, 2, 3, 4, 5, 6, 7, 8, 9$**. Всяка позиция отдясно наляво има тегло степен на **$10$**: единици ($10^0 = 1$), десетици ($10^1 = 10$), стотици ($10^2 = 100$) и така нататък. Цифрата **$0$** има **две важни роли**: показва празна позиция и е самостоятелно число за [[mathematics/arithmetic/natural/counting|празното множество]] ($|\emptyset| = 0$).`,
    theorem: String.raw`Всяко естествено число $n \ge 1$ се записва по **единствен начин** във вида $n = d_k \cdot 10^k + d_{k-1} \cdot 10^{k-1} + \dots + d_1 \cdot 10 + d_0$, където всяка цифра $d_i$ е от **$0$ до $9$**, а първата цифра не е нула ($d_k \neq 0$).`,
    proof: [
      {
        step: String.raw`Започваме от едноцифрените числа **$1 \le n \le 9$**.`,
        formula: String.raw`n = d_0 \cdot 10^0, \qquad d_0 = n \in \{1, 2, \dots, 9\}`,
        reason: String.raw`За всяко число от $1$ до $9$ записът има само една позиция ($k = 0$) с ненулева цифра $d_0 = n$.`,
      },
      {
        step: String.raw`За всяко число $n \ge 10$ прилагаме [[mathematics/arithmetic/natural/division-with-remainder|деление с остатък]] на **$10$**, за да отделим последната цифра $d_0$.`,
        formula: String.raw`n = 10 \cdot q + d_0, \qquad 1 \le q < n, \quad 0 \le d_0 \le 9`,
        reason: String.raw`При делене на $10$ частното $q$ и остатъкът $d_0$ са единствени. Тъй като $q$ е по-малко от $n$, можем да повторим същото за $q$ и да получим неговия десетичен запис.`,
      },
      {
        step: String.raw`Заместваме записа на $q$ и умножаваме по **$10$**, с което всяка позиция се измества с едно място наляво (по [[mathematics/arithmetic/natural/addition-and-multiplication|разпределителния закон]]).`,
        formula: String.raw`q = \sum_{j=0}^{k-1} c_j \cdot 10^j \implies n = 10 \cdot q + d_0 = \sum_{j=0}^{k-1} c_j \cdot 10^{j+1} + d_0`,
        reason: String.raw`Като означим новите цифри с $d_{j+1} = c_j$, получаваме точно желания запис $n = \sum_{i=0}^{k} d_i \cdot 10^i$ с първа цифра $d_k = c_{k-1} \neq 0$.`,
      },
      {
        step: String.raw`Показваме, че записът е **единствен**: ако две десетични суми са равни на $n$, сравняваме последните им цифри.`,
        formula: String.raw`10 \cdot (q - q') = d_0' - d_0 \implies d_0 = d_0' \text{ и } q = q'`,
        reason: String.raw`Лявата страна се дели на $10$, а разликата $|d_0' - d_0|$ е най-много **$9$**, следователно $d_0' - d_0 = 0$, тоест $d_0 = d_0'$. След делене на $10$ получаваме $q = q'$, и по същия начин съвпадат и всички останали цифри.`,
      },
    ],
    keyProperties: [
      {
        title: 'Нулата при събиране',
        formula: String.raw`a + 0 = 0 + a = a`,
        text: String.raw`Нулата не променя сумата при събиране. Прибавянето на **празна група** не променя броя на елементите.`,
      },
      {
        title: 'Нулата при умножение',
        formula: String.raw`a \cdot 0 = 0 \cdot a = 0`,
        text: String.raw`От $a \cdot 0 = a \cdot (0 + 0) = a \cdot 0 + a \cdot 0$ след изваждане на $a \cdot 0$ получаваме **$a \cdot 0 = 0$**. Нула групи по $a$ елемента дават **$0$**.`,
      },
      {
        title: 'Защо делението на нула е невъзможно',
        formula: String.raw`0 \cdot x = a \quad (a \neq 0 \implies \text{няма решение})`,
        text: String.raw`Да разделим $a$ на **$0$** означава да намерим единствено $x$ с $0 \cdot x = a$. При $a \neq 0$ такова $x$ **не съществува**, а при $a = 0$ всяко число $x$ е решение и няма единствена стойност.`,
      },
      {
        title: 'Позиционно изместване и други основи',
        formula: String.raw`n = \sum_{i=0}^{k} d_i \cdot b^i, \qquad b \ge 2`,
        text: String.raw`Умножението по **$10$** измества всяка цифра с **една позиция наляво** и дописва $0$. Същият принцип важи за всяка основа $b \ge 2$, включително **двоичната система** ($b = 2$) в компютрите.`,
      },
    ],
    examples: [
      String.raw`Числото **$205$** има единствения запис **$2 \cdot 10^2 + 0 \cdot 10^1 + 5 \cdot 10^0$**. Без нулата по средата бихме записали $25 = 2 \cdot 10^1 + 5 \cdot 10^0$.`,
      String.raw`В числото **$333$** $= 3 \cdot 10^2 + 3 \cdot 10^1 + 3 \cdot 10^0$ една и съща цифра **$3$** има три различни стойности: **$300$**, **$30$** и **$3$**.`,
    ],
    exercises: [
      {
        question: String.raw`Разложи числото **$407$** като сбор от степени на **$10$** (стотици, десетици и единици).`,
        solution: String.raw`**$407 = 4 \cdot 10^2 + 0 \cdot 10^1 + 7 \cdot 10^0$** $= 400 + 0 + 7$. Нулата показва, че на мястото на десетиците ($10^1$) стои **$0$**.`,
      },
      {
        question: String.raw`С колко се променя стойността на **$35$**, ако допишем една нула отдясно и получим **$350$**?`,
        solution: String.raw`Увеличава се **$10$ пъти**, защото $350 = 10 \cdot (3 \cdot 10 + 5) = 3 \cdot 10^2 + 5 \cdot 10^1 + 0 \cdot 10^0$.`,
      },
    ],
  },
  en: {
    title: 'Zero and Place Value',
    history: String.raw`For thousands of years, writing big numbers meant inventing new symbols, as in Roman numerals. In India, a breakthrough changed everything: just **ten digits from $0$ to $9$** can express any number once a **digit’s position** sets its value. In **628 CE**, Brahmagupta also gave clear arithmetic rules for zero as a number in its own right.`,
    notation: [
      {
        symbol: String.raw`10^k`,
        meaning: String.raw`**Power of $10$**: multiplying $10$ by itself $k$ times ($10^0 = 1$, $10^1 = 10$, $10^2 = 100$). Likewise $b^i$ is the $i$-th power of base $b$.`,
      },
      {
        symbol: String.raw`d_k,\ d_0`,
        meaning: String.raw`**Digit at a place**: a small subscript labels each digit by its column, $d_0$ is the ones digit, $d_1$ is the tens digit, and $d_k$ is the leftmost digit.`,
      },
      {
        symbol: String.raw`\emptyset`,
        meaning: String.raw`The **empty set**: a collection with no items, so its count is $|\emptyset| = 0$.`,
      },
      {
        symbol: String.raw`a \neq b`,
        meaning: String.raw`Read as "**is not equal to**". For example, $d_k \neq 0$ means the leading digit cannot be zero.`,
      },
      {
        symbol: String.raw`d_0 \in \{1, 2, \dots, 9\}`,
        meaning: String.raw`Curly braces $\{ \dots \}$ list the members of a set, and $\in$ reads "belongs to" (is chosen from this list, from [[mathematics/arithmetic/natural/counting|Counting and Matching]]).`,
      },
      {
        symbol: String.raw`\sum_{i=0}^{k}`,
        meaning: String.raw`The symbol $\sum$ (capital Greek sigma) means "**sum**". The bottom $i = 0$ marks the first index and the top $k$ marks the last index to add.`,
      },
      {
        symbol: String.raw`|x|`,
        meaning: String.raw`**Absolute value** (the size of a difference without its sign). For example, $|d_0' - d_0|$ is the non-negative gap between two digits.`,
      },
      {
        symbol: String.raw`\le,\ \ge,\ \implies`,
        meaning: String.raw`Here $\le$ means "less than or equal to", $\ge$ means "greater than or equal to", and $\implies$ reads "therefore".`,
      },
    ],
    axiomsAndDefinitions: String.raw`The **base-$10$ place-value system** uses the digits **$0, 1, 2, 3, 4, 5, 6, 7, 8, 9$**. Moving from right to left, each column carries a power of **$10$**: ones ($10^0 = 1$), tens ($10^1 = 10$), hundreds ($10^2 = 100$), and so on. Zero plays **two key roles**: it marks an empty column and serves as the number counting the [[mathematics/arithmetic/natural/counting|empty set]] ($|\emptyset| = 0$).`,
    theorem: String.raw`Every natural number $n \ge 1$ can be written in **one unique way** as $n = d_k \cdot 10^k + d_{k-1} \cdot 10^{k-1} + \dots + d_1 \cdot 10 + d_0$, where each digit $d_i$ is from **$0$ to $9$** and the leading digit is nonzero ($d_k \neq 0$).`,
    proof: [
      {
        step: String.raw`Start with the single-digit numbers **$1 \le n \le 9$**.`,
        formula: String.raw`n = d_0 \cdot 10^0, \qquad d_0 = n \in \{1, 2, \dots, 9\}`,
        reason: String.raw`For every number from $1$ to $9$, the expansion has just one place ($k = 0$) and the single nonzero digit $d_0 = n$.`,
      },
      {
        step: String.raw`For any $n \ge 10$, use [[mathematics/arithmetic/natural/division-with-remainder|division with remainder]] by **$10$** to separate the last digit $d_0$.`,
        formula: String.raw`n = 10 \cdot q + d_0, \qquad 1 \le q < n, \quad 0 \le d_0 \le 9`,
        reason: String.raw`Dividing by $10$ gives a unique quotient $q$ and remainder $d_0$. Since $q$ is smaller than $n$, repeating the same step builds the base-$10$ digits of $q$.`,
      },
      {
        step: String.raw`Substitute the digits of $q$ and multiply by **$10$**, shifting every place one column to the left (by the [[mathematics/arithmetic/natural/addition-and-multiplication|distributive law]]).`,
        formula: String.raw`q = \sum_{j=0}^{k-1} c_j \cdot 10^j \implies n = 10 \cdot q + d_0 = \sum_{j=0}^{k-1} c_j \cdot 10^{j+1} + d_0`,
        reason: String.raw`Relabeling the digits as $d_{j+1} = c_j$ gives the exact expansion $n = \sum_{i=0}^{k} d_i \cdot 10^i$ with leading digit $d_k = c_{k-1} \neq 0$.`,
      },
      {
        step: String.raw`Show that the expansion is **unique**: if two base-$10$ sums equal $n$, compare their last digits.`,
        formula: String.raw`10 \cdot (q - q') = d_0' - d_0 \implies d_0 = d_0' \text{ and } q = q'`,
        reason: String.raw`The left side is a multiple of $10$ while $|d_0' - d_0|$ is at most **$9$**, so $d_0' - d_0 = 0$ and $d_0 = d_0'$. Dividing by $10$ leaves $q = q'$, and repeating shows every remaining digit matches.`,
      },
    ],
    keyProperties: [
      {
        title: 'Adding zero',
        formula: String.raw`a + 0 = 0 + a = a`,
        text: String.raw`Adding zero never changes a sum. Combining any group with an **empty group** leaves the total unchanged.`,
      },
      {
        title: 'Multiplying by zero',
        formula: String.raw`a \cdot 0 = 0 \cdot a = 0`,
        text: String.raw`From $a \cdot 0 = a \cdot (0 + 0) = a \cdot 0 + a \cdot 0$, subtracting $a \cdot 0$ yields **$a \cdot 0 = 0$**. Zero groups of size $a$ total **$0$**.`,
      },
      {
        title: 'Why division by zero is impossible',
        formula: String.raw`0 \cdot x = a \quad (a \neq 0 \implies \text{no solution})`,
        text: String.raw`Dividing $a$ by **$0$** asks for a unique $x$ with $0 \cdot x = a$. When $a \neq 0$ **no such $x$ exists**, and when $a = 0$ every $x$ works, so there is no single answer.`,
      },
      {
        title: 'Place shifting and other bases',
        formula: String.raw`n = \sum_{i=0}^{k} d_i \cdot b^i, \qquad b \ge 2`,
        text: String.raw`Multiplying by **$10$** shifts every digit **one place left** and appends $0$. The same rule works for any base $b \ge 2$, including **binary** ($b = 2$) in computers.`,
      },
    ],
    examples: [
      String.raw`The number **$205$** has the unique expansion **$2 \cdot 10^2 + 0 \cdot 10^1 + 5 \cdot 10^0$**. Without the zero in the middle it would read $25 = 2 \cdot 10^1 + 5 \cdot 10^0$.`,
      String.raw`In **$333$** $= 3 \cdot 10^2 + 3 \cdot 10^1 + 3 \cdot 10^0$, the same digit **$3$** stands for three different values: **$300$**, **$30$**, and **$3$**.`,
    ],
    exercises: [
      {
        question: String.raw`Expand **$407$** as a sum of powers of **$10$** (hundreds, tens, and ones).`,
        solution: String.raw`**$407 = 4 \cdot 10^2 + 0 \cdot 10^1 + 7 \cdot 10^0$** $= 400 + 0 + 7$. The zero shows that the tens place ($10^1$) holds **$0$**.`,
      },
      {
        question: String.raw`How does the value of **$35$** change when we place a zero on the right to make **$350$**?`,
        solution: String.raw`It becomes **$10$ times larger** because $350 = 10 \cdot (3 \cdot 10 + 5) = 3 \cdot 10^2 + 5 \cdot 10^1 + 0 \cdot 10^0$.`,
      },
    ],
  },
  interactive: {
    type: 'place-value',
    title: {
      bg: 'Позиционна стойност и ролята на нулата',
      en: 'Place value and the role of zero',
    },
    intro: {
      bg: String.raw`Променяй цифрите за стотици, десетици и единици или избери готов пример. Обърни внимание какво се случва, когато поставиш $0$ на средната позиция.`,
      en: String.raw`Adjust the hundreds, tens, and ones digits or choose an example. Notice how placing $0$ in the middle column keeps the other digits in their proper places.`,
    },
  },
};
