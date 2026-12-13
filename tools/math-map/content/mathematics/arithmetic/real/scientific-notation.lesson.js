// Lesson: Scientific Notation and Orders of Magnitude (BG + EN, complete rigorous foundation in clear literary prose)
export default {
  meta: {
    id: 'scientific-notation',
    order: 2.5,
    year: -220,
    yearLabel: { bg: 'ок. 220 пр.н.е.', en: 'c. 220 BCE' },
    figure: { bg: 'Архимед от Сиракуза', en: 'Archimedes of Syracuse' },
    timelineNote: {
      bg: 'В „Пясъчният броец“ Архимед показва как гигантски числа се записват и умножават чрез степени на основата.',
      en: 'In The Sand Reckoner, Archimedes shows how vast numbers can be written and multiplied cleanly using powers of a base.',
    },
    historyImage: {
      wikiTitle: 'Archimedes',
      caption: {
        bg: 'Архимед от Сиракуза (ок. 287 - 212 пр.н.е.), описал система за записване на астрономически числа в „Пясъчният броец“',
        en: 'Archimedes of Syracuse (c. 287 - 212 BCE), who invented a power-based system for astronomical numbers in The Sand Reckoner',
      },
    },
    prerequisites: [
      'mathematics/arithmetic/natural/zero-and-place-value',
      'mathematics/arithmetic/real/powers-and-roots',
    ],
    next: ['mathematics/arithmetic/real/logarithms'],
  },
  bg: {
    title: 'Стандартен запис на число и порядък',
    history: String.raw`Разстоянието от Земята до Слънцето е около **$150\,000\,000\,000$** метра, а радиусът на водородния атом е **$0.000000000053$** метра. Броенето на десетки нули в [[mathematics/arithmetic/natural/zero-and-place-value|десетичния запис]] е бавно и лесно води до грешки. Още около **220 г. пр.н.е.** Архимед написва „Пясъчният броец“, за да покаже, че дори броят на песъчинките във Вселената може да се запише кратко чрез [[mathematics/arithmetic/real/powers-and-roots|степени]]. Днес учените по цял свят използват **стандартния запис $a \cdot 10^n$**, който отделя значещите цифри **$a$** от мащаба **$10^n$**.`,
    notation: [
      {
        symbol: String.raw`a \cdot 10^n`,
        meaning: String.raw`**Стандартен (научен) запис** на положително число: произведение от **мантиса $a$** ($1 \le a < 10$) и цяла степен на **$10$**.`,
      },
      {
        symbol: String.raw`1 \le a < 10`,
        meaning: String.raw`**Условие за нормализация**: пред десетичната точка в мантисата $a$ стои точно **една** ненулева цифра (от **$1$** до **$9$**).`,
      },
      {
        symbol: String.raw`10^n \quad (n > 0)`,
        meaning: String.raw`Единица с **$n$** нули след нея: измества десетичната точка на $a$ с **$n$** позиции **надясно** (големи числа).`,
      },
      {
        symbol: String.raw`10^{-n} = \frac{1}{10^n}`,
        meaning: String.raw`**Отрицателна степен на $10$**: измества десетичната точка на $a$ с **$n$** позиции **наляво** (много малки числа, по-малки от $1$).`,
      },
      {
        symbol: String.raw`n`,
        meaning: String.raw`**Порядък** на числото: показва колко десетки пъти числото е по-голямо или по-малко от **$1$**.`,
      },
      {
        symbol: String.raw`10^m \cdot 10^n = 10^{m+n}`,
        meaning: String.raw`**Правило за умножение на степени на $10$**: степенните показатели се събират.`,
      },
    ],
    axiomsAndDefinitions: String.raw`Стандартният запис разделя всяко положително число на неговите **значещи цифри** ($a$) и неговия **мащаб** (порядъка $10^n$):`,
    axiomsList: [
      String.raw`**Единственост**: за всяко положително число $x$ съществува единствен стандартен запис **$x = a \cdot 10^n$** с **$1 \le a < 10$** и цяло число $n$.`,
      String.raw`**Големи числа ($x \ge 10$)**: порядъкът **$n$** е положителен (например $4500 =$ **$4.5 \cdot 10^3$**).`,
      String.raw`**Малки числа ($0 < x < 1$)**: порядъкът **$n$** е отрицателен (например $0.0072 =$ **$7.2 \cdot 10^{-3}$**).`,
      String.raw`**Сравняване**: при сравняване на две положителни числа в стандартен запис по-голямо е това с **по-голям порядък $n$** (а при равни $n$ сравняваме мантисите $a$).`,
    ],
    theorem: String.raw`Произведението на две числа в стандартен запис $(a \cdot 10^m) \cdot (b \cdot 10^n)$ е равно на **$(a \cdot b) \cdot 10^{m+n}$**, а когато $a \cdot b \ge 10$, нормализираният стандартен запис е **$\frac{a \cdot b}{10} \cdot 10^{m+n+1}$**.`,
    proof: [
      {
        step: String.raw`Групираме мантисите и степените на $10$ отделно чрез [[mathematics/arithmetic/natural/addition-and-multiplication|разместителното и съдружителното свойство]] на умножението.`,
        formula: String.raw`(a \cdot 10^m) \cdot (b \cdot 10^n) = (a \cdot b) \cdot (10^m \cdot 10^n)`,
        reason: String.raw`Умножението на реални числа не зависи от реда на множителите.`,
      },
      {
        step: String.raw`Прилагаме [[mathematics/arithmetic/real/powers-and-roots|правилото за умножение на степени]] с една и съща основа **$10$**.`,
        formula: String.raw`(a \cdot b) \cdot 10^{m+n}`,
        reason: String.raw`При равни основи показателите $m$ и $n$ се събират.`,
      },
      {
        step: String.raw`Проверяваме границите на произведението $a \cdot b$: тъй като $1 \le a < 10$ и $1 \le b < 10$, имаме **$1 \le a \cdot b < 100$**.`,
        formula: String.raw`1 \le a \cdot b < 10 \quad \text{или} \quad 10 \le a \cdot b < 100`,
        reason: String.raw`В първия случай записът вече е **нормализиран**, а във втория мантисата е двуцифрено число и трябва да я разделим на **$10$**.`,
      },
      {
        step: String.raw`Когато $10 \le a \cdot b < 100$, разделяме мантисата на **$10$** и умножаваме степента на $10$ по **$10^1$**, за да запазим стойността.`,
        formula: String.raw`(a \cdot b) \cdot 10^{m+n} = \left(\frac{a \cdot b}{10}\right) \cdot 10^{m+n+1}`,
        reason: String.raw`Сега **$1 \le \frac{a \cdot b}{10} < 10$**, затова резултатът е в точен стандартен запис с порядък **$m + n + 1$**.`,
      },
    ],
    keyProperties: [
      {
        title: 'Деление в стандартен запис',
        formula: String.raw`\frac{a \cdot 10^m}{b \cdot 10^n} = \left(\frac{a}{b}\right) \cdot 10^{m-n}`,
        text: String.raw`Делим мантисите и изваждаме показателите. Ако $\frac{a}{b} < 1$, умножаваме мантисата по **$10$** и намаляваме показателя с **$1$**.`,
      },
      {
        title: 'Преход от десетичен към стандартен запис',
        formula: String.raw`150\,000\,000\,000 = 1.5 \cdot 10^{11}`,
        text: String.raw`Преместваме десетичната точка с **$11$** места наляво до първата ненулева цифра, затова степента е **$+11$**.`,
      },
      {
        title: 'Много малки числа',
        formula: String.raw`0.000053 = 5.3 \cdot 10^{-5}`,
        text: String.raw`Преместваме десетичната точка с **$5$** места надясно, затова показателят е **$-5$**.`,
      },
      {
        title: 'Метрични представки в науката',
        formula: String.raw`10^3 \text{ (кило)}, \quad 10^6 \text{ (мега)}, \quad 10^{-3} \text{ (мили)}, \quad 10^{-9} \text{ (нано)}`,
        text: String.raw`Всички представки в системата **SI** (километър, мегабайт, нанометър) са кратки имена за степени на **$10$**.`,
      },
    ],
    examples: [
      String.raw`Умножаваме $(3 \cdot 10^4) \cdot (2 \cdot 10^5) = (3 \cdot 2) \cdot 10^{4+5} =$ **$6 \cdot 10^9$**.`,
      String.raw`Умножаваме $(4 \cdot 10^6) \cdot (5 \cdot 10^3) = 20 \cdot 10^9 =$ **$2 \cdot 10^{10}$** (след нормализация на $20$ до $2.0 \cdot 10^1$).`,
    ],
    exercises: [
      {
        question: String.raw`Запиши в стандартен вид числата $83\,000\,000$ и $0.00041$.`,
        solution: String.raw`$83\,000\,000 =$ **$8.3 \cdot 10^7$** (преместваме точката **$7$** места наляво), а $0.00041 =$ **$4.1 \cdot 10^{-4}$** (преместваме точката **$4$** места надясно).`,
      },
      {
        question: String.raw`Светлината изминава $3 \cdot 10^8$ метра за $1$ секунда. Колко метра изминава за $5 \cdot 10^2$ секунди (запиши отговора в стандартен вид)?`,
        solution: String.raw`Умножаваме $(3 \cdot 10^8) \cdot (5 \cdot 10^2) = 15 \cdot 10^{10}$. Нормализираме $15 = 1.5 \cdot 10^1$ и получаваме **$1.5 \cdot 10^{11}$ метра** (приблизително разстоянието до Слънцето).`,
      },
    ],
  },
  en: {
    title: 'Scientific Notation and Orders of Magnitude',
    history: String.raw`The distance from Earth to the Sun is roughly **$150\,000\,000\,000$** meters, while the radius of a hydrogen atom is about **$0.000000000053$** meters. Counting strings of zeros in [[mathematics/arithmetic/natural/zero-and-place-value|decimal notation]] is slow and error-prone. Around **220 BCE** Archimedes wrote The Sand Reckoner to prove that even the number of grains of sand in the universe can be written compactly using [[mathematics/arithmetic/real/powers-and-roots|powers]]. Modern science uses **scientific notation $a \cdot 10^n$**, separating significant digits **$a$** from scale **$10^n$**.`,
    notation: [
      {
        symbol: String.raw`a \cdot 10^n`,
        meaning: String.raw`**Scientific notation** for a positive number: a **mantissa $a$** ($1 \le a < 10$) multiplied by an integer power of **$10$**.`,
      },
      {
        symbol: String.raw`1 \le a < 10`,
        meaning: String.raw`**Normalization rule**: exactly **one** nonzero digit (from **$1$** to **$9$**) appears to the left of the decimal point in $a$.`,
      },
      {
        symbol: String.raw`10^n \quad (n > 0)`,
        meaning: String.raw`A $1$ followed by **$n$** zeros: shifts the decimal point of $a$ by **$n$** places **right** (large numbers).`,
      },
      {
        symbol: String.raw`10^{-n} = \frac{1}{10^n}`,
        meaning: String.raw`**Negative power of $10$**: shifts the decimal point of $a$ by **$n$** places **left** (tiny numbers below $1$).`,
      },
      {
        symbol: String.raw`n`,
        meaning: String.raw`**Order of magnitude**: counts how many factors of **$10$** separate the number from **$1$**.`,
      },
      {
        symbol: String.raw`10^m \cdot 10^n = 10^{m+n}`,
        meaning: String.raw`**Product rule for powers of $10$**: add the exponents together.`,
      },
    ],
    axiomsAndDefinitions: String.raw`Scientific notation splits every positive number into its **significant digits** ($a$) and its **scale** ($10^n$):`,
    axiomsList: [
      String.raw`**Uniqueness**: every positive number $x$ has a unique scientific notation **$x = a \cdot 10^n$** with **$1 \le a < 10$** and integer $n$.`,
      String.raw`**Large numbers ($x \ge 10$)**: have a positive exponent **$n$** (for instance, $4500 =$ **$4.5 \cdot 10^3$**).`,
      String.raw`**Small numbers ($0 < x < 1$)**: have a negative exponent **$n$** (for instance, $0.0072 =$ **$7.2 \cdot 10^{-3}$**).`,
      String.raw`**Comparison**: to compare two positive numbers in scientific notation, the **larger exponent $n$** wins (and ties are broken by comparing $a$).`,
    ],
    theorem: String.raw`The product $(a \cdot 10^m) \cdot (b \cdot 10^n)$ equals **$(a \cdot b) \cdot 10^{m+n}$**, and whenever $a \cdot b \ge 10$, its normalized scientific notation is **$\frac{a \cdot b}{10} \cdot 10^{m+n+1}$**.`,
    proof: [
      {
        step: String.raw`Group the mantissas together and the powers of $10$ together using [[mathematics/arithmetic/natural/addition-and-multiplication|commutativity and associativity]].`,
        formula: String.raw`(a \cdot 10^m) \cdot (b \cdot 10^n) = (a \cdot b) \cdot (10^m \cdot 10^n)`,
        reason: String.raw`Multiplication of real numbers does not depend on factor order.`,
      },
      {
        step: String.raw`Combine the powers of **$10$** using the [[mathematics/arithmetic/real/powers-and-roots|product law of exponents]].`,
        formula: String.raw`(a \cdot b) \cdot 10^{m+n}`,
        reason: String.raw`Multiplying equal bases adds exponents $m$ and $n$.`,
      },
      {
        step: String.raw`Check the size of $a \cdot b$: because $1 \le a < 10$ and $1 \le b < 10$, the product satisfies **$1 \le a \cdot b < 100$**.`,
        formula: String.raw`1 \le a \cdot b < 10 \quad \text{or} \quad 10 \le a \cdot b < 100`,
        reason: String.raw`In the first range the result is already **normalized**. In the second, the mantissa has two integer digits and must be divided by **$10$**.`,
      },
      {
        step: String.raw`When $10 \le a \cdot b < 100$, divide the mantissa by **$10$** and multiply the power of $10$ by **$10^1$** to preserve the value.`,
        formula: String.raw`(a \cdot b) \cdot 10^{m+n} = \left(\frac{a \cdot b}{10}\right) \cdot 10^{m+n+1}`,
        reason: String.raw`Now **$1 \le \frac{a \cdot b}{10} < 10$**, giving exact normalized scientific notation with exponent **$m + n + 1$**.`,
      },
    ],
    keyProperties: [
      {
        title: 'Dividing in scientific notation',
        formula: String.raw`\frac{a \cdot 10^m}{b \cdot 10^n} = \left(\frac{a}{b}\right) \cdot 10^{m-n}`,
        text: String.raw`Divide mantissas and subtract exponents. If $\frac{a}{b} < 1$, multiply it by **$10$** and lower the exponent by **$1$**.`,
      },
      {
        title: 'Large decimal to scientific notation',
        formula: String.raw`150\,000\,000\,000 = 1.5 \cdot 10^{11}`,
        text: String.raw`Moving the decimal point **$11$** places left produces exponent **$+11$**.`,
      },
      {
        title: 'Very small numbers',
        formula: String.raw`0.000053 = 5.3 \cdot 10^{-5}`,
        text: String.raw`Moving the decimal point **$5$** places right produces exponent **$-5$**.`,
      },
      {
        title: 'Metric SI prefixes',
        formula: String.raw`10^3 \text{ (kilo)}, \quad 10^6 \text{ (mega)}, \quad 10^{-3} \text{ (milli)}, \quad 10^{-9} \text{ (nano)}`,
        text: String.raw`Every **SI** prefix (kilometer, megabyte, nanometer) is a standard name for a power of **$10$**.`,
      },
    ],
    examples: [
      String.raw`Multiply $(3 \cdot 10^4) \cdot (2 \cdot 10^5) = (3 \cdot 2) \cdot 10^{4+5} =$ **$6 \cdot 10^9$**.`,
      String.raw`Multiply $(4 \cdot 10^6) \cdot (5 \cdot 10^3) = 20 \cdot 10^9 =$ **$2 \cdot 10^{10}$** after normalizing $20 = 2.0 \cdot 10^1$.`,
    ],
    exercises: [
      {
        question: String.raw`Write $83\,000\,000$ and $0.00041$ in scientific notation.`,
        solution: String.raw`$83\,000\,000 =$ **$8.3 \cdot 10^7$** (decimal shifts **$7$** places left), and $0.00041 =$ **$4.1 \cdot 10^{-4}$** (decimal shifts **$4$** places right).`,
      },
      {
        question: String.raw`Light travels $3 \cdot 10^8$ meters in $1$ second. How far does it travel in $5 \cdot 10^2$ seconds (in scientific notation)?`,
        solution: String.raw`Multiply $(3 \cdot 10^8) \cdot (5 \cdot 10^2) = 15 \cdot 10^{10}$. Normalizing $15 = 1.5 \cdot 10^1$ gives **$1.5 \cdot 10^{11}$ meters** (about Earth-to-Sun distance).`,
      },
    ],
  },
  interactive: {
    type: 'scientific-notation-lab',
    title: {
      bg: 'Умножение в стандартен запис и нормализация',
      en: 'Scientific notation multiplier and normalization',
    },
    intro: {
      bg: String.raw`Избери две числа $a \cdot 10^m$ и $b \cdot 10^n$, за да видиш суровото произведение, автоматичната нормализация при $a \cdot b \ge 10$ и порядъка върху логаритмичната скала.`,
      en: String.raw`Choose $a \cdot 10^m$ and $b \cdot 10^n$ to see the raw product, automatic normalization when $a \cdot b \ge 10$, and where the result lands on the order-of-magnitude scale.`,
    },
  },
};
