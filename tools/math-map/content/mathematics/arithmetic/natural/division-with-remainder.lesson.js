// Lesson: Division with Remainder (BG + EN, complete rigorous foundation in clear literary prose)
export default {
  meta: {
    id: 'division-with-remainder',
    order: 2.7,
    year: -285,
    yearLabel: { bg: 'ок. 285 пр.н.е.', en: 'c. 285 BCE' },
    figure: { bg: 'Евклид от Александрия', en: 'Euclid of Alexandria' },
    timelineNote: {
      bg: 'Теоремата за делението с остатък показва, че всяко цяло число се разлага по единствен начин на равни групи и остатък, по-малък от делителя.',
      en: 'The division theorem proves that every integer splits uniquely into equal groups plus a remainder smaller than the divisor.',
    },
    historyImage: {
      wikiTitle: 'Euclid',
      caption: {
        bg: 'Евклид (ок. 300 пр.н.е.), чиято теория на числата в „Елементи“ се опира на делението с остатък',
        en: 'Euclid (c. 300 BCE), whose number theory in the Elements rests on division with remainder',
      },
    },
    prerequisites: ['mathematics/arithmetic/natural/order-of-operations'],
    next: [
      'mathematics/arithmetic/integers/divisibility',
      'mathematics/arithmetic/integers/euclidean-algorithm',
    ],
  },
  bg: {
    title: 'Деление с остатък',
    history: String.raw`Ако имаме **$17$ ябълки** и искаме да ги разпределим поравно между **$5$ деца**, всяко дете ще получи по **$3$ цели ябълки** и ще останат **$2$ ябълки** неразделени. В ежедневието числата рядко се делят точно без остатък, но винаги можем да отделим максималния брой пълни групи и да запишем какво остава. Още в Древна Гърция Евклид превръща това просто действие в основна теорема на аритметиката: за всяко делимо $a$ и положителен делител $b$ частното $q$ и остатъкът $r$ са определени по единствен начин. Днес именно делението с остатък движи календарите, часовниците, [[mathematics/arithmetic/integers/euclidean-algorithm|алгоритъма на Евклид]] и съвременното кодиране на данни.`,
    notation: [
      {
        symbol: String.raw`a = b \cdot q + r`,
        meaning: String.raw`**Основно равенство на делението с остатък**: делимото $a$ е равно на делителя $b$, умножен по непълното частно $q$, плюс остатъка $r$.`,
      },
      {
        symbol: String.raw`0 \le r < b`,
        meaning: String.raw`**Задължително условие за остатъка**: той не може да е отрицателен и винаги е строго по-малък от делителя $b$.`,
      },
      {
        symbol: String.raw`q`,
        meaning: String.raw`**Непълно частно**: броят на целите групи с размер $b$, които се побират в $a$.`,
      },
      {
        symbol: String.raw`r`,
        meaning: String.raw`**Остатък**: броят на единиците, които остават след отделянето на $q$ пълни групи (ако $r = 0$, делението е точно).`,
      },
      {
        symbol: String.raw`\mathbb{Z}`,
        meaning: String.raw`**Целите числа**: включват естествените числа $0, 1, 2, \dots$ заедно с отрицателните числа $-1, -2, -3, \dots$ (виж [[mathematics/arithmetic/integers/negative-numbers|отрицателните числа]]).`,
      },
      {
        symbol: String.raw`|x|`,
        meaning: String.raw`**Абсолютна стойност** (големината на $x$ без знак, т.е. разстоянието му до $0$, например $|-3| = 3$, виж [[mathematics/arithmetic/integers/absolute-value|абсолютната стойност]]).`,
      },
      {
        symbol: String.raw`\lfloor a / b \rfloor`,
        meaning: String.raw`**Цяла част** (долна скоба): най-голямото цяло число, което не надминава частното $a / b$.`,
      },
      {
        symbol: String.raw`a \bmod b`,
        meaning: String.raw`**Операция остатък**: връща единствения остатък $r$ при деление на $a$ на $b$ (например **$17 \bmod 5 = 2$**).`,
      },
    ],
    axiomsAndDefinitions: String.raw`Делението с остатък на цяло число $a$ на естествено число $b > 0$ (използващо [[mathematics/arithmetic/natural/addition-and-multiplication|умножението]] и [[mathematics/arithmetic/natural/order-of-operations|реда на действията]]) се подчинява на **четири ясни правила**:`,
    axiomsList: [
      String.raw`Търсим най-голямото **кратно** $b \cdot q$, което е по-малко или равно на $a$, и вземаме разликата $r = a - b \cdot q$.`,
      String.raw`Остатъкът $r$ може да приема само стойностите **$0, 1, 2, \dots, b - 1$** (общо **$b$ възможни остатъка**).`,
      String.raw`Делимото $a$ се **дели точно** на $b$ тогава и само тогава, когато остатъкът е **$r = 0$**.`,
      String.raw`**Проверка** на всяко деление с остатък: умножаваме $b \cdot q$, добавяме $r$ и проверяваме дали $0 \le r < b$.`,
    ],
    theorem: String.raw`**Теорема за делението с остатък** (Лема на Евклид за делението): за всяко цяло число $a$ и всяко естествено число $b \ge 1$ съществуват **единствени** цели числа $q$ и $r$, такива че $a = b \cdot q + r$ и $0 \le r < b$.`,
    proof: [
      {
        step: String.raw`Разглеждаме всички неотрицателни числа от вида $a - b \cdot k$, когато $k$ пробягва целите числа.`,
        formula: String.raw`S = \{\, a - b \cdot k \mid k \in \mathbb{Z},\quad a - b \cdot k \ge 0 \,\}`,
        reason: String.raw`Това множество не е празно, защото винаги можем да изберем достатъчно малко цяло число $k$, така че разликата $a - b \cdot k$ да стане по-голяма или равна на **$0$**.`,
      },
      {
        step: String.raw`Избираме **най-малкия елемент** $r$ в множеството $S$ и означаваме съответното число $k$ с $q$.`,
        formula: String.raw`r = a - b \cdot q \ge 0 \implies a = b \cdot q + r`,
        reason: String.raw`Всяко непразно множество от неотрицателни цели числа има най-малък елемент.`,
      },
      {
        step: String.raw`Доказваме, че **$r < b$**. Ако допуснем обратното $r \ge b$, тогава $r - b \ge 0$ също принадлежи на $S$.`,
        formula: String.raw`r - b = a - b \cdot (q + 1) \ge 0`,
        reason: String.raw`Но $r - b < r$ (тъй като $b \ge 1$), което противоречи на избора на $r$ като **най-малкия елемент** в $S$. Така $0 \le r < b$.`,
      },
      {
        step: String.raw`Доказваме **единствеността**: нека $a = b \cdot q_1 + r_1 = b \cdot q_2 + r_2$ с $0 \le r_1, r_2 < b$.`,
        formula: String.raw`b \cdot (q_1 - q_2) = r_2 - r_1 \implies |r_2 - r_1| < b`,
        reason: String.raw`Тъй като $r_1$ и $r_2$ са между $0$ и $b - 1$, разстоянието $|r_2 - r_1|$ е строго по-малко от $b$. Единственото кратно на $b$, по-малко по големина от $b$, е **$0$**, затова $r_1 = r_2$ и $q_1 = q_2$.`,
      },
    ],
    keyProperties: [
      {
        title: 'Брой възможни остатъци',
        formula: String.raw`r \in \{0, 1, 2, \dots, b - 1\}`,
        text: String.raw`При деление на $b$ всяко цяло число попада в точно един от **$b$ класа** (например при **$b = 2$** четните числа дават остатък **$0$**, а нечетните дават **$1$**).`,
      },
      {
        title: 'Възстановяване на делимото',
        formula: String.raw`a = b \cdot q + r`,
        text: String.raw`Ако знаем делителя $b$, частното $q$ и остатъка $r$, веднага възстановяваме началното число $a$.`,
      },
      {
        title: 'Грешка при голям остатък',
        formula: String.raw`r \ge b \implies q_{\text{нов}} = q + 1,\quad r_{\text{нов}} = r - b`,
        text: String.raw`Ако остатъкът излезе по-голям или равен на делителя, можем да съберем още поне една цяла група.`,
      },
      {
        title: 'Остатъци и календар',
        formula: String.raw`(\text{ден} + k) \bmod 7`,
        text: String.raw`След **$100$ дни** денят от седмицата е същият като след **$100 \bmod 7 = 2$ дни**, защото $100 = 7 \cdot 14 + 2$.`,
      },
    ],
    examples: [
      String.raw`Разделяме **$47$** на **$6$**: най-голямото кратно на $6$ до $47$ е $6 \cdot 7 = 42$, затова **$47 = 6 \cdot 7 + 5$** (частно **$q = 7$**, остатък **$r = 5 < 6$**).`,
      String.raw`Ако днес е **сряда**, какъв ден ще бъде след **$50$ дни**? Делим **$50 = 7 \cdot 7 + 1$**, остатъкът е **$1$**, затова ще бъде **четвъртък**.`,
    ],
    exercises: [
      {
        question: String.raw`Намери частното $q$ и остатъка $r$ при делението на **$83$** на **$9$** и направи проверка.`,
        solution: String.raw`Тъй като $9 \cdot 9 = 81 \le 83 < 90$, имаме **$q = 9$** и $r = 83 - 81 =$ **$2$**. Проверка: $9 \cdot 9 + 2 = 83$ и $0 \le 2 < 9$.`,
      },
      {
        question: String.raw`Кое е най-голямото двуцифрено число, което при деление на **$7$** дава остатък **$3$**?`,
        solution: String.raw`Търсим число от вида $7q + 3 \le 99$, откъдето $7q \le 96$, затова най-голямото цяло $q$ е **$13$**. Получаваме $7 \cdot 13 + 3 = 91 + 3 =$ **$94$**.`,
      },
    ],
  },
  en: {
    title: 'Division with Remainder',
    history: String.raw`If we have **$17$ apples** to share equally among **$5$ children**, each child gets **$3$ whole apples** and **$2$ apples** remain left over. In daily life numbers rarely divide evenly, yet we can always extract the maximum number of complete groups and record what stays behind. In ancient Greece, Euclid turned this everyday sharing into a cornerstone theorem of arithmetic: for any dividend $a$ and positive divisor $b$, both the quotient $q$ and the remainder $r$ are uniquely determined. Today division with remainder powers calendars, clocks, the [[mathematics/arithmetic/integers/euclidean-algorithm|Euclidean algorithm]], and modern digital coding.`,
    notation: [
      {
        symbol: String.raw`a = b \cdot q + r`,
        meaning: String.raw`**Core division equation**: the dividend $a$ equals the divisor $b$ times the quotient $q$, plus the remainder $r$.`,
      },
      {
        symbol: String.raw`0 \le r < b`,
        meaning: String.raw`**Mandatory remainder bound**: the remainder is non-negative and strictly smaller than the divisor $b$.`,
      },
      {
        symbol: String.raw`q`,
        meaning: String.raw`**Integer quotient**: the number of complete groups of size $b$ that fit inside $a$.`,
      },
      {
        symbol: String.raw`r`,
        meaning: String.raw`**Remainder**: the leftover units after taking out $q$ complete groups (when $r = 0$, division is exact).`,
      },
      {
        symbol: String.raw`\mathbb{Z}`,
        meaning: String.raw`The **integers**: the natural numbers $0, 1, 2, \dots$ together with negative whole numbers $-1, -2, -3, \dots$ (see [[mathematics/arithmetic/integers/negative-numbers|Negative Numbers]]).`,
      },
      {
        symbol: String.raw`|x|`,
        meaning: String.raw`**Absolute value** (the size of $x$ without its sign, or distance from $0$, e.g. $|-3| = 3$, see [[mathematics/arithmetic/integers/absolute-value|Absolute Value]]).`,
      },
      {
        symbol: String.raw`\lfloor a / b \rfloor`,
        meaning: String.raw`**Floor function**: the greatest integer less than or equal to the exact quotient $a / b$.`,
      },
      {
        symbol: String.raw`a \bmod b`,
        meaning: String.raw`**Modulo operator**: returns the unique remainder $r$ when dividing $a$ by $b$ (for example, **$17 \bmod 5 = 2$**).`,
      },
    ],
    axiomsAndDefinitions: String.raw`Dividing an integer $a$ by a positive integer $b > 0$ (using [[mathematics/arithmetic/natural/addition-and-multiplication|multiplication]] and [[mathematics/arithmetic/natural/order-of-operations|order of operations]]) follows **four clear rules**:`,
    axiomsList: [
      String.raw`Find the largest **multiple** $b \cdot q$ that does not exceed $a$, then compute the leftover $r = a - b \cdot q$.`,
      String.raw`The remainder $r$ can only take values **$0, 1, 2, \dots, b - 1$** (exactly **$b$ possible remainders**).`,
      String.raw`The dividend $a$ is **divisible** by $b$ if and only if the remainder equals **$r = 0$**.`,
      String.raw`Every division with remainder **checks cleanly** by verifying both $b \cdot q + r = a$ and $0 \le r < b$.`,
    ],
    theorem: String.raw`**Division Algorithm Theorem**: for every integer $a$ and every positive integer $b \ge 1$, there exist **unique** integers $q$ and $r$ such that $a = b \cdot q + r$ and $0 \le r < b$.`,
    proof: [
      {
        step: String.raw`Collect all non-negative integers of the form $a - b \cdot k$ as $k$ runs over the integers.`,
        formula: String.raw`S = \{\, a - b \cdot k \mid k \in \mathbb{Z},\quad a - b \cdot k \ge 0 \,\}`,
        reason: String.raw`This set is non-empty because choosing a sufficiently small integer $k$ makes $a - b \cdot k \ge 0$.`,
      },
      {
        step: String.raw`Pick the **smallest element** $r$ in $S$ and denote its matching integer $k$ by $q$.`,
        formula: String.raw`r = a - b \cdot q \ge 0 \implies a = b \cdot q + r`,
        reason: String.raw`Every non-empty set of non-negative integers has a least element.`,
      },
      {
        step: String.raw`Prove that **$r < b$**. If instead $r \ge b$, then $r - b \ge 0$ would also belong to $S$.`,
        formula: String.raw`r - b = a - b \cdot (q + 1) \ge 0`,
        reason: String.raw`Since $r - b < r$ (because $b \ge 1$), that contradicts $r$ being the **smallest element** of $S$. Hence $0 \le r < b$.`,
      },
      {
        step: String.raw`Prove **uniqueness**: suppose $a = b \cdot q_1 + r_1 = b \cdot q_2 + r_2$ with $0 \le r_1, r_2 < b$.`,
        formula: String.raw`b \cdot (q_1 - q_2) = r_2 - r_1 \implies |r_2 - r_1| < b`,
        reason: String.raw`Because $r_1$ and $r_2$ lie between $0$ and $b - 1$, their gap $|r_2 - r_1|$ is strictly less than $b$. The only multiple of $b$ smaller than $b$ in size is **$0$**, so $r_1 = r_2$ and $q_1 = q_2$.`,
      },
    ],
    keyProperties: [
      {
        title: 'Exactly b possible remainders',
        formula: String.raw`r \in \{0, 1, 2, \dots, b - 1\}`,
        text: String.raw`Dividing by $b$ partitions all integers into **$b$ classes** (for **$b = 2$**, even numbers leave **$0$** and odd numbers leave **$1$**).`,
      },
      {
        title: 'Reconstructing the dividend',
        formula: String.raw`a = b \cdot q + r`,
        text: String.raw`Knowing divisor $b$, quotient $q$, and remainder $r$ immediately recovers the original number $a$.`,
      },
      {
        title: 'Oversized remainder check',
        formula: String.raw`r \ge b \implies q_{\text{new}} = q + 1,\quad r_{\text{new}} = r - b`,
        text: String.raw`If a tentative remainder is at least $b$, at least one more complete group of size $b$ can still be formed.`,
      },
      {
        title: 'Calendar cycles',
        formula: String.raw`(\text{day} + k) \bmod 7`,
        text: String.raw`A date **$100$ days** from today lands on the same weekday as **$100 \bmod 7 = 2$ days** from today, since $100 = 7 \cdot 14 + 2$.`,
      },
    ],
    examples: [
      String.raw`Divide **$47$** by **$6$**: the largest multiple of $6$ up to $47$ is $6 \cdot 7 = 42$, giving **$47 = 6 \cdot 7 + 5$** (quotient **$q = 7$**, remainder **$r = 5 < 6$**).`,
      String.raw`If today is **Wednesday**, what weekday is **$50$ days** from now? Since **$50 = 7 \cdot 7 + 1$**, the remainder is **$1$**, so it will be **Thursday**.`,
    ],
    exercises: [
      {
        question: String.raw`Find the quotient $q$ and remainder $r$ when **$83$** is divided by **$9$**, and verify the result.`,
        solution: String.raw`Since $9 \cdot 9 = 81 \le 83 < 90$, we get **$q = 9$** and $r = 83 - 81 =$ **$2$**. Check: $9 \cdot 9 + 2 = 83$ with $0 \le 2 < 9$.`,
      },
      {
        question: String.raw`What is the largest two-digit number that leaves remainder **$3$** when divided by **$7$**?`,
        solution: String.raw`We need $7q + 3 \le 99$, so $7q \le 96$, giving maximum integer **$q = 13$**. Thus $7 \cdot 13 + 3 = 91 + 3 =$ **$94$**.`,
      },
    ],
  },
  interactive: {
    type: 'division-remainder-lab',
    title: {
      bg: 'Групиране на делимото: a = b·q + r',
      en: 'Dividend grouping explorer: a = b·q + r',
    },
    intro: {
      bg: String.raw`Избери делимо $a$ и делител $b$, за да видиш колко пълни групи от по $b$ елемента се образуват и колко единици остават в остатъка $r$.`,
      en: String.raw`Choose dividend $a$ and divisor $b$ to see how many full groups of size $b$ fit inside $a$ and how many leftover units form remainder $r$.`,
    },
  },
};
