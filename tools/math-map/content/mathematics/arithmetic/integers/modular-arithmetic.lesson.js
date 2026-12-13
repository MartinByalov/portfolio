// Lesson: Modular Arithmetic (BG + EN, complete rigorous foundation in clear literary prose)
export default {
  meta: {
    id: 'modular-arithmetic',
    order: 4,
    year: 1801,
    yearLabel: { bg: '1801 г.', en: '1801' },
    figure: { bg: 'Карл Фридрих Гаус', en: 'Carl Friedrich Gauss' },
    timelineNote: {
      bg: 'В „Аритметични изследвания“ Гаус въвежда знака ≡ и превръща смятането с остатъци в мощна модулна аритметика.',
      en: 'In Disquisitiones Arithmeticae, Gauss introduces the ≡ symbol and turns arithmetic with remainders into modular arithmetic.',
    },
    historyImage: {
      wikiTitle: 'Carl_Friedrich_Gauss',
      caption: {
        bg: 'Карл Фридрих Гаус (1777 - 1855), въвел записа за сравнения по модул през 1801 г.',
        en: 'Carl Friedrich Gauss (1777 - 1855), who introduced congruence notation in 1801',
      },
    },
    prerequisites: [
      'mathematics/arithmetic/natural/division-with-remainder',
      'mathematics/arithmetic/integers/divisibility',
    ],
    next: ['mathematics/arithmetic/integers/euclidean-algorithm'],
  },
  bg: {
    title: 'Модулна аритметика (сравнения по модул)',
    history: String.raw`Ако сега часовникът показва **$10$ часа**, след **$5$ часа** той няма да покаже $15$, а ще се завърти през **$12$** и ще покаже **$3$**. Всеки ден смятаме „по кръг“ с часовника (модул **$12$** или **$24$**) и със седмицата (модул **$7$**), без дори да се замисляме. През **1801 г.**, едва на **$24$ години**, Карл Фридрих Гаус публикува прочутия си труд „Аритметични изследвания“, в който въвежда записа **$a \equiv b \pmod{m}$** за числа с еднакъв остатък при [[mathematics/arithmetic/natural/division-with-remainder|деление на $m$]]. Днес тази часовникова аритметика стои в основата на банковите карти, контролните суми и криптографията в интернет.`,
    notation: [
      {
        symbol: String.raw`a \equiv b \pmod{m}`,
        meaning: String.raw`Чете се „$a$ е **сравнимо с** $b$ **по модул** $m$“: означава, че $a$ и $b$ дават един и същ остатък при [[mathematics/arithmetic/natural/division-with-remainder|деление на $m$]].`,
      },
      {
        symbol: String.raw`m \mid (a - b)`,
        meaning: String.raw`Равносилно условие: модулът $m$ [[mathematics/arithmetic/integers/divisibility|дели]] точно разликата $a - b$ без остатък.`,
      },
      {
        symbol: String.raw`m`,
        meaning: String.raw`**Модул** на сравнението: цяло число $m \ge 2$, което задава дължината на цикъла (например $12$ при часовника).`,
      },
      {
        symbol: String.raw`\mathbb{Z}_m`,
        meaning: String.raw`Множеството от всички възможни **остатъци по модул $m$**: $\{0, 1, 2, \dots, m - 1\}$.`,
      },
      {
        symbol: String.raw`a \not\equiv b \pmod{m}`,
        meaning: String.raw`Числата $a$ и $b$ **не са сравними** по модул $m$, защото оставят различни остатъци.`,
      },
      {
        symbol: String.raw`a^k \bmod m`,
        meaning: String.raw`Остатъкът на степента $a^k$ при деление на $m$, който можем да намираме стъпка по стъпка без огромни числа.`,
      },
    ],
    axiomsAndDefinitions: String.raw`Две цели числа $a$ и $b$ са **сравними по модул $m \ge 2$**, ако разликата им $a - b$ се [[mathematics/arithmetic/integers/divisibility|дели]] на $m$. Сравненията се държат почти като обикновените равенства:`,
    axiomsList: [
      String.raw`**Рефлексивност**: всяко число е сравнимо със самото себе си, **$a \equiv a \pmod{m}$**.`,
      String.raw`**Симетричност**: ако $a \equiv b \pmod{m}$, то и **$b \equiv a \pmod{m}$**.`,
      String.raw`**Транзитивност**: ако $a \equiv b \pmod{m}$ и $b \equiv c \pmod{m}$, то **$a \equiv c \pmod{m}$**.`,
      String.raw`Всяко цяло число е сравнимо по модул $m$ с **точно един остатък** от $\{0, 1, \dots, m - 1\}$.`,
    ],
    theorem: String.raw`**Съвместимост със събиране и умножение**: ако $a \equiv b \pmod{m}$ и $c \equiv d \pmod{m}$, то **$a + c \equiv b + d \pmod{m}$** и **$a \cdot c \equiv b \cdot d \pmod{m}$**.`,
    proof: [
      {
        step: String.raw`Записваме двете дадени сравнения като делимост на разликите с цели числа $k$ и $l$.`,
        formula: String.raw`a - b = m \cdot k,\qquad c - d = m \cdot l`,
        reason: String.raw`По дефиниция две числа са сравними по модул $m$, когато разликата им е кратна на $m$.`,
      },
      {
        step: String.raw`За **сбора** събираме двете равенства почленно и изнасяме $m$ пред скоби.`,
        formula: String.raw`(a + c) - (b + d) = (a - b) + (c - d) = m \cdot (k + l)`,
        reason: String.raw`Тъй като $k + l$ е цяло число, разликата $(a + c) - (b + d)$ се дели на $m$, тоест $a + c \equiv b + d \pmod{m}$.`,
      },
      {
        step: String.raw`За **произведението** изразяваме $a = b + m \cdot k$ и $c = d + m \cdot l$ и разкриваме скобите.`,
        formula: String.raw`a \cdot c = (b + m \cdot k)(d + m \cdot l) = b \cdot d + m \cdot (k \cdot d + l \cdot b + m \cdot k \cdot l)`,
        reason: String.raw`Всяко събираемо след $b \cdot d$ съдържа множителя $m$.`,
      },
      {
        step: String.raw`Прехвърляме $b \cdot d$ отляво и виждаме, че разликата $a \cdot c - b \cdot d$ е **кратна на $m$**.`,
        formula: String.raw`a \cdot c - b \cdot d = m \cdot (k \cdot d + l \cdot b + m \cdot k \cdot l) \implies a \cdot c \equiv b \cdot d \pmod{m}`,
        reason: String.raw`Така можем да заменяме всяко число с неговия остатък още преди да събираме, умножаваме или степенуваме.`,
      },
    ],
    keyProperties: [
      {
        title: 'Степенуване по модул',
        formula: String.raw`a \equiv b \pmod{m} \implies a^k \equiv b^k \pmod{m}`,
        text: String.raw`Прилагайки правилото за умножение $k$ пъти, можем да намерим последната цифра на огромна степен за секунди.`,
      },
      {
        title: 'Последна цифра е модул 10',
        formula: String.raw`\text{последна цифра на } n = n \bmod 10`,
        text: String.raw`Цифрата на единиците на всяко число е просто неговият остатък при деление на **$10$**.`,
      },
      {
        title: 'Признак за делимост на 9',
        formula: String.raw`10 \equiv 1 \pmod{9} \implies 10^k \equiv 1 \pmod{9}`,
        text: String.raw`Всяка степен на $10$ дава остатък **$1$** при деление на **$9$**, затова всяко число дава същия остатък при деление на **$9$**, какъвто дава сборът от цифрите му.`,
      },
      {
        title: 'Внимание при съкращаване',
        formula: String.raw`2 \cdot 3 \equiv 2 \cdot 0 \pmod{6},\quad \text{но } 3 \not\equiv 0 \pmod{6}`,
        text: String.raw`Можем да делим двете страни на сравнение на $k$ само ако $k$ и $m$ са взаимно прости, тоест [[mathematics/arithmetic/integers/euclidean-algorithm|най-големият им общ делител]] е **$\gcd(k, m) = 1$**.`,
      },
    ],
    examples: [
      String.raw`Намираме последната цифра на **$7^{20}$** (модул **$10$**): $7^2 = 49 \equiv -1 \pmod{10}$, затова $7^{20} = (7^2)^{10} \equiv (-1)^{10} =$ **$1$** $\pmod{10}$. Последната цифра е **$1$**.`,
      String.raw`В часовник с модул **$12$** пресмятаме $9 + 8 \equiv 17 \equiv$ **$5$** $\pmod{12}$ и $5 \cdot 7 \equiv 35 \equiv$ **$11$** $\pmod{12}$.`,
    ],
    exercises: [
      {
        question: String.raw`Намери остатъка при деление на **$2^{10}$** на **$7$**, без да пресмяташ цялото число $1024$.`,
        solution: String.raw`Забелязваме, че $2^3 = 8 \equiv 1 \pmod{7}$. Тогава $2^{10} = (2^3)^3 \cdot 2 \equiv 1^3 \cdot 2 =$ **$2$** $\pmod{7}$. Остатъкът е **$2$**.`,
      },
      {
        question: String.raw`Ако **$a \equiv 4 \pmod{9}$** и **$b \equiv 7 \pmod{9}$**, намери остатъците на $a + b$ и $a \cdot b$ при деление на **$9$**.`,
        solution: String.raw`$a + b \equiv 4 + 7 = 11 \equiv$ **$2$** $\pmod{9}$, а $a \cdot b \equiv 4 \cdot 7 = 28 \equiv$ **$1$** $\pmod{9}$.`,
      },
    ],
  },
  en: {
    title: 'Modular Arithmetic (Congruences)',
    history: String.raw`When a clock reads **$10$ o'clock**, **$5$ hours** later it does not read $15$, but wraps past **$12$** to read **$3$**. Every day we calculate around circles with clocks (modulo **$12$** or **$24$**) and weeks (modulo **$7$**) without even noticing. In **1801**, at age **$24$**, Carl Friedrich Gauss published Disquisitiones Arithmeticae, introducing the notation **$a \equiv b \pmod{m}$** for integers that share the same remainder upon [[mathematics/arithmetic/natural/division-with-remainder|division by $m$]]. Today this clock arithmetic underpins check digits, payment cards, and internet cryptography.`,
    notation: [
      {
        symbol: String.raw`a \equiv b \pmod{m}`,
        meaning: String.raw`Read as "$a$ is **congruent to** $b$ **modulo** $m$": means $a$ and $b$ leave the exact same remainder when [[mathematics/arithmetic/natural/division-with-remainder|divided by $m$]].`,
      },
      {
        symbol: String.raw`m \mid (a - b)`,
        meaning: String.raw`Equivalent condition: the modulus $m$ [[mathematics/arithmetic/integers/divisibility|divides]] the difference $a - b$ with zero remainder.`,
      },
      {
        symbol: String.raw`m`,
        meaning: String.raw`**Modulus**: an integer $m \ge 2$ setting the wrap-around cycle size (such as $12$ on a clock).`,
      },
      {
        symbol: String.raw`\mathbb{Z}_m`,
        meaning: String.raw`The complete set of **remainders modulo $m$**: $\{0, 1, 2, \dots, m - 1\}$.`,
      },
      {
        symbol: String.raw`a \not\equiv b \pmod{m}`,
        meaning: String.raw`The numbers $a$ and $b$ are **not congruent** modulo $m$ because their remainders differ.`,
      },
      {
        symbol: String.raw`a^k \bmod m`,
        meaning: String.raw`The remainder of the power $a^k$ divided by $m$, computable step by step without huge intermediate numbers.`,
      },
    ],
    axiomsAndDefinitions: String.raw`Two integers $a$ and $b$ are **congruent modulo $m \ge 2$** whenever $m$ [[mathematics/arithmetic/integers/divisibility|divides]] $a - b$. Congruence behaves much like ordinary equality:`,
    axiomsList: [
      String.raw`**Reflexivity**: every integer is congruent to itself, **$a \equiv a \pmod{m}$**.`,
      String.raw`**Symmetry**: if $a \equiv b \pmod{m}$, then **$b \equiv a \pmod{m}$**.`,
      String.raw`**Transitivity**: if $a \equiv b \pmod{m}$ and $b \equiv c \pmod{m}$, then **$a \equiv c \pmod{m}$**.`,
      String.raw`Every integer is congruent modulo $m$ to a **unique remainder** in $\{0, 1, \dots, m - 1\}$.`,
    ],
    theorem: String.raw`**Compatibility with addition and multiplication**: if $a \equiv b \pmod{m}$ and $c \equiv d \pmod{m}$, then **$a + c \equiv b + d \pmod{m}$** and **$a \cdot c \equiv b \cdot d \pmod{m}$**.`,
    proof: [
      {
        step: String.raw`Rewrite the two congruences as divisibility statements using integers $k$ and $l$.`,
        formula: String.raw`a - b = m \cdot k,\qquad c - d = m \cdot l`,
        reason: String.raw`By definition, congruence modulo $m$ means the difference is an integer multiple of $m$.`,
      },
      {
        step: String.raw`For the **sum**, add both equations and factor out $m$.`,
        formula: String.raw`(a + c) - (b + d) = (a - b) + (c - d) = m \cdot (k + l)`,
        reason: String.raw`Since $k + l$ is an integer, $m$ divides $(a + c) - (b + d)$, giving $a + c \equiv b + d \pmod{m}$.`,
      },
      {
        step: String.raw`For the **product**, substitute $a = b + m \cdot k$ and $c = d + m \cdot l$, then expand.`,
        formula: String.raw`a \cdot c = (b + m \cdot k)(d + m \cdot l) = b \cdot d + m \cdot (k \cdot d + l \cdot b + m \cdot k \cdot l)`,
        reason: String.raw`Every term after $b \cdot d$ carries the factor $m$.`,
      },
      {
        step: String.raw`Move $b \cdot d$ to the left side to see that $a \cdot c - b \cdot d$ is a **multiple of $m$**.`,
        formula: String.raw`a \cdot c - b \cdot d = m \cdot (k \cdot d + l \cdot b + m \cdot k \cdot l) \implies a \cdot c \equiv b \cdot d \pmod{m}`,
        reason: String.raw`This lets us replace numbers by their small remainders before adding, multiplying, or raising to powers.`,
      },
    ],
    keyProperties: [
      {
        title: 'Modular powers',
        formula: String.raw`a \equiv b \pmod{m} \implies a^k \equiv b^k \pmod{m}`,
        text: String.raw`Applying multiplication compatibility $k$ times lets us find the last digit of huge powers in seconds.`,
      },
      {
        title: 'Last digit is modulo 10',
        formula: String.raw`\text{last digit of } n = n \bmod 10`,
        text: String.raw`The ones digit of any integer is simply its remainder upon division by **$10$**.`,
      },
      {
        title: 'Divisibility by 9 explained',
        formula: String.raw`10 \equiv 1 \pmod{9} \implies 10^k \equiv 1 \pmod{9}`,
        text: String.raw`Every power of $10$ leaves remainder **$1$** modulo **$9$**, so a number shares its remainder upon division by **$9$** with the sum of its digits.`,
      },
      {
        title: 'Caution with cancellation',
        formula: String.raw`2 \cdot 3 \equiv 2 \cdot 0 \pmod{6},\quad \text{yet } 3 \not\equiv 0 \pmod{6}`,
        text: String.raw`Dividing both sides of a congruence by $k$ is only valid when $k$ and $m$ are coprime, meaning their [[mathematics/arithmetic/integers/euclidean-algorithm|greatest common divisor]] is **$\gcd(k, m) = 1$**.`,
      },
    ],
    examples: [
      String.raw`Find the last digit of **$7^{20}$** (modulo **$10$**): $7^2 = 49 \equiv -1 \pmod{10}$, so $7^{20} = (7^2)^{10} \equiv (-1)^{10} =$ **$1$** $\pmod{10}$. The last digit is **$1$**.`,
      String.raw`On a modulo-**$12$** clock, $9 + 8 \equiv 17 \equiv$ **$5$** $\pmod{12}$ and $5 \cdot 7 \equiv 35 \equiv$ **$11$** $\pmod{12}$.`,
    ],
    exercises: [
      {
        question: String.raw`Find the remainder when **$2^{10}$** is divided by **$7$** without computing $1024$.`,
        solution: String.raw`Notice $2^3 = 8 \equiv 1 \pmod{7}$. Hence $2^{10} = (2^3)^3 \cdot 2 \equiv 1^3 \cdot 2 =$ **$2$** $\pmod{7}$. The remainder is **$2$**.`,
      },
      {
        question: String.raw`If **$a \equiv 4 \pmod{9}$** and **$b \equiv 7 \pmod{9}$**, find the remainders of $a + b$ and $a \cdot b$ modulo **$9$**.`,
        solution: String.raw`$a + b \equiv 4 + 7 = 11 \equiv$ **$2$** $\pmod{9}$, and $a \cdot b \equiv 4 \cdot 7 = 28 \equiv$ **$1$** $\pmod{9}$.`,
      },
    ],
  },
  interactive: {
    type: 'modular-clock-lab',
    title: {
      bg: 'Часовник по модул m: събиране и умножение',
      en: 'Modular clock explorer: addition and multiplication mod m',
    },
    intro: {
      bg: String.raw`Избери модул $m$ и числа $a$ и $b$, за да видиш как сборът $a + b$ и произведението $a \cdot b$ се навиват върху циферблата с $m$ позиции.`,
      en: String.raw`Pick modulus $m$ along with $a$ and $b$ to watch $a + b$ and $a \cdot b$ wrap around the $m$-position clock face.`,
    },
  },
};
