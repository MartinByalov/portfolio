// Lesson: Integer Operations & Sign Rules (BG + EN)
export default {
  meta: {
    id: 'integer-operations-and-sign-rules',
    order: 0.25,
    year: 625,
    yearLabel: { bg: 'ок. 625 г.', en: 'c. 625 CE' },
    figure: { bg: 'Брахмагупта', en: 'Brahmagupta' },
    timelineNote: {
      bg: 'Брахмагупта записва в Индия първите пълни правила за събиране, изваждане, умножение и деление на положителни и отрицателни числа ("имот" и "дълг").',
      en: 'Brahmagupta writes in India the first complete rules for adding, subtracting, multiplying, and dividing positive and negative numbers ("fortunes" and "debts").',
    },
    historyImage: {
      wikiTitle: 'Negative_number',
      caption: {
        bg: 'Отрицателните числа и правилата за знаците — от трактата на Брахмагупта (ок. 625 г.) до съвременната аритметика.',
        en: 'Negative numbers and sign rules — from Brahmagupta’s treatise (c. 625 CE) to modern arithmetic.',
      },
    },
    prerequisites: [
      'mathematics/arithmetic/integers/negative-numbers',
      'mathematics/arithmetic/natural/order-of-operations',
    ],
    next: [
      'mathematics/arithmetic/integers/absolute-value',
      'mathematics/algebra/elementary/algebraic-expressions-and-monomials',
    ],
  },
  bg: {
    title: 'Действия с цели числа: правила за знаците и разкриване на скоби',
    history: String.raw`Защо минус по минус дава плюс? Почти хиляда години хората се колебаели пред този въпрос, докато през **$625$ г.** индийският математик **Брахмагупта** не превърнал [[mathematics/arithmetic/integers/negative-numbers|отрицателните числа]] в стройна аритметика на **имоти** ($+$) и **дългове** ($-$). Ако имаш дълг от $5$ лв. и ти го **премахнат** (изваждане на $-5$), ставаш с $5$ лв. по-богат: $-(-5) = +5$. А ако умножиш два отрицателни множителя, дистрибутивният закон на аритметиката **налага** $(-a) \cdot (-b) = +ab$, за да не се срутят правилата на [[mathematics/arithmetic/natural/order-of-operations|смятането и скобите]].`,
    notation: [
      {
        symbol: String.raw`a - (-b) = a + b`,
        meaning: String.raw`**Изваждане на отрицателно число**: еквивалентно е на събиране с противоположното му число.`,
      },
      {
        symbol: String.raw`(+) \cdot (+) = +,\quad (-) \cdot (-) = +`,
        meaning: String.raw`**Еднакви знаци**: произведението или частното на две числа с еднакви знаци е винаги **положително**.`,
      },
      {
        symbol: String.raw`(+) \cdot (-) = -,\quad (-) \cdot (+) = -`,
        meaning: String.raw`**Различни знаци**: произведението или частното на две числа с противоположни знаци е винаги **отрицателно**.`,
      },
      {
        symbol: String.raw`(-a)^{2k} = +a^{2k},\quad (-a)^{2k+1} = -a^{2k+1}`,
        meaning: String.raw`**Знак на степен**: четна степен на отрицателно число е положителна, а нечетна е отрицателна (внимавай с разликата между $(-3)^2 = 9$ и $-3^2 = -9$!).`,
      },
    ],
    axiomsAndDefinitions: String.raw`Всички действия с цели и рационални числа със знаци се управляват от четири ясни правила:`,
    axiomsList: [
      String.raw`**Събиране с еднакви знаци**: събираме [[mathematics/arithmetic/integers/absolute-value|модулите]] (разстоянията до нулата) и запазваме общия знак: $(-7) + (-4) = -(7 + 4) = -11$.`,
      String.raw`**Събиране с различни знаци**: от по-големия модул изваждаме по-малкия и слагаме знака на числото с по-голям модул: $(-9) + 5 = -(9 - 5) = -4$.`,
      String.raw`**Изваждане и скоби**: $a - b = a + (-b)$. Знакът "$+$" пред скоби ги премахва без промяна, а знакът "$-$" пред скоби **сменя знака на всяко събираемо** вътре: $-(x - y + 3) = -x + y - 3$.`,
      String.raw`**Умножение и деление**: пресмятаме модулите и броим минусите. **Четният** брой минуси дава $+$, а **нечетният** дава $-$.`,
    ],
    theorem: String.raw`**Теорема (Защо $(-a) \cdot (-b) = a \cdot b$)**: за произволни две числа $a$ и $b$ е изпълнено правилото на знаците $(-a) \cdot (-b) = a \cdot b$. То не е произволна уговорка, а единственото определение, съвместимо с дистрибутивния закон $x(y + z) = xy + xz$.`,
    proof: [
      {
        step: String.raw`**Стъпка 1 (Нулев сбор $b + (-b) = 0$)**: умножаваме нулата по $(-a)$, за да запазим стойността $0$.`,
        formula: String.raw`(-a) \cdot \bigl(b + (-b)\bigr) = (-a) \cdot 0 = 0`,
        reason: String.raw`Числото $b$ и противоположното му $-b$ се унищожават до нула, а всяко число по нула дава нула.`,
      },
      {
        step: String.raw`**Стъпка 2 (Разкриване на скобите)**: прилагаме дистрибутивния закон към лявата страна.`,
        formula: String.raw`(-a) \cdot b + (-a) \cdot (-b) = 0`,
        reason: String.raw`Ако искаме разпределителният закон да важи и за отрицателните числа, този сбор задължително трябва да е нула.`,
      },
      {
        step: String.raw`**Стъпка 3 (Стойността на $(-a) \cdot b$)**: по същия начин $a \cdot b + (-a) \cdot b = (a + (-a)) \cdot b = 0$, откъдето $(-a) \cdot b = -(a \cdot b)$.`,
        formula: String.raw`-(a \cdot b) + (-a) \cdot (-b) = 0`,
        reason: String.raw`Първото събираемо е точно противоположното на $a \cdot b$, тоест $-ab$.`,
      },
      {
        step: String.raw`**Стъпка 4 (Заключение)**: прибавяме $a \cdot b$ към двете страни на равенството.`,
        formula: String.raw`(-a) \cdot (-b) = a \cdot b`,
        reason: String.raw`Единственото число, което при събиране с $-ab$ дава нула, е именно положителното произведение $+ab$.`,
      },
    ],
    keyProperties: [
      {
        title: 'Броене на минуси в произведение',
        formula: String.raw`(-1)^k = \begin{cases} +1 & (k \text{ четно}) \\ -1 & (k \text{ нечетно}) \end{cases}`,
        text: String.raw`В произведение или частно от много множители броим само отрицателните знаци: четният брой дава $+$, нечетният дава $-$.`,
      },
      {
        title: 'Разкриване на скоби със знак минус',
        formula: String.raw`-(a - b + c) = -a + b - c`,
        text: String.raw`Минусът пред скоба действа като умножение по $-1$ и обръща знака на всяко събираемо вътре.`,
      },
      {
        title: 'Капанът със скобите при степен',
        formula: String.raw`(-4)^2 = +16,\qquad -4^2 = -16`,
        text: String.raw`Без скоби степенуването се изпълнява преди знака минус, затова $-a^2$ е винаги неположително число.`,
      },
      {
        title: 'Унищожаване на противоположни числа',
        formula: String.raw`a + (-a) = 0`,
        text: String.raw`В дълги суми групирай първо противоположните събираеми (като $-5$ и $+5$), за да съкратиш сметката.`,
      },
    ],
    examples: [
      String.raw`**Събиране, изваждане и скоби**: пресметни $-12 - (-7) + (-5) - (4 - 9)$. Разкриваме скобите: $-12 + 7 - 5 - (-5) = -12 + 7 - 5 + 5 = -5$. Забележи как $-5$ и $+5$ се унищожават веднага.`,
      String.raw`**Произведение с няколко минуса**: пресметни $(-2) \cdot 3 \cdot (-5) \cdot (-1)$. Броим минусите: имаме **$3$ минуса** (нечетен брой), затова знакът е $-$. Модулът е $2 \cdot 3 \cdot 5 \cdot 1 = 30$, следователно резултатът е **$-30$**.`,
      String.raw`**Капанът със степените**: сравни $(-4)^2$ и $-4^2$. В първия случай скобите обхващат минуса: $(-4)^2 = (-4) \cdot (-4) = +16$. Във втория степенуването има приоритет пред минуса: $-4^2 = -(4 \cdot 4) = -16$.`,
    ],
    exercises: [
      {
        question: String.raw`Пресметни стойността на израза: $-18 - (-11) + (-4) \cdot (-3)$.`,
        solution: String.raw`Спазваме реда на действията. Първо умножаваме: $(-4) \cdot (-3) = +12$ (два минуса дават плюс). Изваждането на $-11$ става $+11$. Получаваме $-18 + 11 + 12 = -7 + 12 = 5$.`,
      },
      {
        question: String.raw`Определи знака и пресметни: $(-2)^3 - (-3)^2 + (-1)^{2026}$.`,
        solution: String.raw`Нечетна степен: $(-2)^3 = -8$. Четна степен в скоби: $(-3)^2 = +9$, но отпред има минус, така че $-(-3)^2 = -9$. Четна степен на $-1$: $(-1)^{2026} = +1$. Събираме: $-8 - 9 + 1 = -16$.`,
      },
    ],
  },
  en: {
    title: 'Integer Operations: Sign Rules & Removing Parentheses',
    history: String.raw`Why does a negative times a negative equal a positive? For centuries this puzzled learners, until around **$625$ CE** the Indian mathematician **Brahmagupta** turned [[mathematics/arithmetic/integers/negative-numbers|negative numbers]] into a clean arithmetic of **fortunes** ($+$) and **debts** ($-$). Removing a debt of $5$ makes you $5$ richer: $-(-5) = +5$. And for multiplication, the distributive law **forces** $(-a) \cdot (-b) = +ab$ so that the rules of [[mathematics/arithmetic/natural/order-of-operations|arithmetic and parentheses]] stay completely consistent.`,
    notation: [
      {
        symbol: String.raw`a - (-b) = a + b`,
        meaning: String.raw`**Subtracting a negative**: identical to adding its positive opposite.`,
      },
      {
        symbol: String.raw`(+) \cdot (+) = +,\quad (-) \cdot (-) = +`,
        meaning: String.raw`**Same signs**: the product or quotient of two numbers with the same sign is always **positive**.`,
      },
      {
        symbol: String.raw`(+) \cdot (-) = -,\quad (-) \cdot (+) = -`,
        meaning: String.raw`**Opposite signs**: the product or quotient of two numbers with opposite signs is always **negative**.`,
      },
      {
        symbol: String.raw`(-a)^{2k} = +a^{2k},\quad (-a)^{2k+1} = -a^{2k+1}`,
        meaning: String.raw`**Sign of a power**: an even power of a negative is positive, an odd power is negative (watch the difference between $(-3)^2 = 9$ and $-3^2 = -9$!).`,
      },
    ],
    axiomsAndDefinitions: String.raw`All signed integer and rational operations follow four transparent rules:`,
    axiomsList: [
      String.raw`**Adding same signs**: add the [[mathematics/arithmetic/integers/absolute-value|absolute values]] and keep the common sign: $(-7) + (-4) = -(7 + 4) = -11$.`,
      String.raw`**Adding opposite signs**: subtract the smaller absolute value from the larger and keep the sign of the larger magnitude: $(-9) + 5 = -(9 - 5) = -4$.`,
      String.raw`**Subtraction & parentheses**: $a - b = a + (-b)$. A leading "$+$" keeps every sign inside parentheses, whereas a leading "$-$" **flips every sign** inside: $-(x - y + 3) = -x + y - 3$.`,
      String.raw`**Multiplication & division**: multiply or divide magnitudes and count the minus signs. An **even** count gives $+$, an **odd** count gives $-$.`,
    ],
    theorem: String.raw`**Theorem (Why $(-a) \cdot (-b) = a \cdot b$)**: for any two numbers $a$ and $b$, $(-a) \cdot (-b) = a \cdot b$. This is not an arbitrary convention, but the unique definition compatible with the distributive law $x(y + z) = xy + xz$.`,
    proof: [
      {
        step: String.raw`**Step 1 (Zero sum $b + (-b) = 0$)**: multiply zero by $(-a)$ so the product remains $0$.`,
        formula: String.raw`(-a) \cdot \bigl(b + (-b)\bigr) = (-a) \cdot 0 = 0`,
        reason: String.raw`A number plus its opposite equals $0$, and multiplying anything by $0$ gives $0$.`,
      },
      {
        step: String.raw`**Step 2 (Distribute)**: expand the left side using the distributive law.`,
        formula: String.raw`(-a) \cdot b + (-a) \cdot (-b) = 0`,
        reason: String.raw`For distributivity to remain valid for negative numbers, these two terms must sum to zero.`,
      },
      {
        step: String.raw`**Step 3 (Identify $(-a) \cdot b$)**: similarly $a \cdot b + (-a) \cdot b = (a + (-a)) \cdot b = 0$, so $(-a) \cdot b = -(a \cdot b)$.`,
        formula: String.raw`-(a \cdot b) + (-a) \cdot (-b) = 0`,
        reason: String.raw`The first term is the exact additive inverse of $ab$, namely $-ab$.`,
      },
      {
        step: String.raw`**Step 4 (Conclusion)**: add $a \cdot b$ to both sides.`,
        formula: String.raw`(-a) \cdot (-b) = a \cdot b`,
        reason: String.raw`The unique number that cancels $-ab$ to zero is $+ab$.`,
      },
    ],
    keyProperties: [
      {
        title: 'Parity of minus signs',
        formula: String.raw`(-1)^k = \begin{cases} +1 & (k \text{ even}) \\ -1 & (k \text{ odd}) \end{cases}`,
        text: String.raw`In a multi-factor product or quotient, count the negative factors: an even count gives $+$, an odd count gives $-$.`,
      },
      {
        title: 'Removing parentheses with a minus',
        formula: String.raw`-(a - b + c) = -a + b - c`,
        text: String.raw`A leading minus multiplies the entire group by $-1$, reversing every sign inside.`,
      },
      {
        title: 'The exponent parentheses trap',
        formula: String.raw`(-4)^2 = +16,\qquad -4^2 = -16`,
        text: String.raw`Without parentheses, exponentiation happens before negation, so $-a^2$ is always nonpositive.`,
      },
      {
        title: 'Canceling additive inverses',
        formula: String.raw`a + (-a) = 0`,
        text: String.raw`In long sums, pair opposite terms (like $-5$ and $+5$) first to simplify immediately.`,
      },
    ],
    examples: [
      String.raw`**Adding, subtracting & parentheses**: compute $-12 - (-7) + (-5) - (4 - 9)$. Remove parentheses: $-12 + 7 - 5 - (-5) = -12 + 7 - 5 + 5 = -5$. Notice how $-5$ and $+5$ cancel immediately.`,
      String.raw`**Product with multiple negatives**: compute $(-2) \cdot 3 \cdot (-5) \cdot (-1)$. Count minus signs: **$3$ minus signs** (odd), so the result is negative. The magnitude is $2 \cdot 3 \cdot 5 \cdot 1 = 30$, giving **$-30$**.`,
      String.raw`**The exponent trap**: compare $(-4)^2$ and $-4^2$. With parentheses, $(-4)^2 = (-4) \cdot (-4) = +16$. Without parentheses, the exponent binds first: $-4^2 = -(4 \cdot 4) = -16$.`,
    ],
    exercises: [
      {
        question: String.raw`Evaluate $-18 - (-11) + (-4) \cdot (-3)$.`,
        solution: String.raw`Follow order of operations: $(-4) \cdot (-3) = +12$ (two negatives make a positive), and subtracting $-11$ becomes $+11$. Thus $-18 + 11 + 12 = -7 + 12 = 5$.`,
      },
      {
        question: String.raw`Determine the sign and evaluate $(-2)^3 - (-3)^2 + (-1)^{2026}$.`,
        solution: String.raw`Odd power: $(-2)^3 = -8$. Even power inside parentheses: $(-3)^2 = 9$, with a minus in front giving $-9$. Even power of $-1$: $(-1)^{2026} = 1$. Sum: $-8 - 9 + 1 = -16$.`,
      },
    ],
  },
  interactive: {
    type: 'integer-signs-lab',
    title: {
      bg: String.raw`Лаборатория за правила на знаците и степени $(-a)^n$`,
      en: String.raw`Sign Rules & Powers Lab $(-a)^n$`,
    },
    intro: {
      bg: String.raw`Изменяй числата $a, b$, действието и степенния показател $n$, за да видиш как се движи точката по числовата ос и как броят на минусите определя знака.`,
      en: String.raw`Adjust $a, b$, the operation, and the exponent $n$ to see the number-line jump and how the parity of minus signs sets the final sign.`,
    },
  },
};
