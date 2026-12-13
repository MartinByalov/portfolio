// Lesson: Order of Operations and Parentheses (BG + EN, complete rigorous foundation in clear literary prose)
export default {
  meta: {
    id: 'order-of-operations',
    order: 2.5,
    year: 1557,
    yearLabel: { bg: '1557 г.', en: '1557' },
    figure: { bg: 'Робърт Рекорд и Франсоа Виет', en: 'Robert Recorde & François Viète' },
    timelineNote: {
      bg: 'С въвеждането на знаците +, −, = и скобите математиците установяват общ ред на действията, за да има всеки израз единствен смисъл.',
      en: 'As +, −, =, and parentheses enter print, mathematicians agree on a universal order of operations so every expression has one meaning.',
    },
    historyImage: {
      wikiTitle: 'Robert_Recorde',
      caption: {
        bg: 'Робърт Рекорд (1512 - 1558), въвел знака за равенство = през 1557 г. и популяризирал модерния запис на изразите',
        en: 'Robert Recorde (1512 - 1558), who introduced the equals sign = in 1557 and helped standardize arithmetic notation',
      },
    },
    prerequisites: ['mathematics/arithmetic/natural/addition-and-multiplication'],
    next: [
      'mathematics/arithmetic/natural/zero-and-place-value',
      'mathematics/algebra/elementary/linear-equations',
    ],
  },
  bg: {
    title: 'Ред на действията и скоби',
    history: String.raw`Ако напишем израза **$2 + 3 \cdot 4$** и попитаме двама души колко е резултатът, единият може да събере първо $2 + 3 = 5$ и да умножи по $4$ ($20$), а другият да умножи първо $3 \cdot 4 = 12$ и после да добави $2$ ($14$). За да четат всички хора по света една и съща формула по един и същ начин, през XVI век (когато Робърт Рекорд въвежда знака $=$ през **1557 г.**, а Франсоа Виет и Рафаел Бомбели въвеждат скобите) математиците се договарят за **строга йерархия на действията**. Тъй като [[mathematics/arithmetic/natural/addition-and-multiplication|умножението е съкратено събиране]], а степенуването е съкратено умножение, по-силните действия се изпълняват по-рано, а скобите дават право да променим този ред, когато поискаме.`,
    notation: [
      {
        symbol: String.raw`( \dots )`,
        meaning: String.raw`**Скоби** (кръгли, квадратни $[ \dots ]$ или фигурни): ограждат под-израз, който винаги се пресмята **най-напред**.`,
      },
      {
        symbol: String.raw`a^n`,
        meaning: String.raw`**Степен**: умножаване на числото $a$ само по себе си $n$ пъти (например $3^2 = 3 \cdot 3 = 9$). Изпълнява се веднага след скобите, преди умножение и събиране.`,
      },
      {
        symbol: String.raw`\cdot \quad \text{и} \quad :`,
        meaning: String.raw`**Умножение и деление** (от [[mathematics/arithmetic/natural/addition-and-multiplication|предишния урок]]): имат еднакъв приоритет и се изпълняват **отляво надясно**.`,
      },
      {
        symbol: String.raw`+ \quad \text{и} \quad -`,
        meaning: String.raw`**Събиране и изваждане**: имат еднакъв приоритет и се изпълняват последни, **отляво надясно**.`,
      },
      {
        symbol: String.raw`\frac{A}{B} = (A) : (B)`,
        meaning: String.raw`**Дробната черта** действа като скрити скоби: първо пресмятаме целия числител $A$ и целия знаменател $B$, и накрая делим.`,
      },
      {
        symbol: String.raw`\neq`,
        meaning: String.raw`Знак за **неравенство** („не е равно на“): показва, че два израза дават различни числови стойности.`,
      },
    ],
    axiomsAndDefinitions: String.raw`Всеки числов израз се пресмята по **четири ясни стъпки** от най-силната към най-слабата операция:`,
    axiomsList: [
      String.raw`**Първо** пресмятаме изразите в **скобите**, като при вложени скоби започваме от най-вътрешните навън.`,
      String.raw`**Второ** пресмятаме **степените** (например $3^2 = 9$).`,
      String.raw`**Трето** изпълняваме **умножението и делението** по реда на записването им **отляво надясно**.`,
      String.raw`**Четвърто** изпълняваме **събирането и изваждането** по реда на записването им **отляво надясно**.`,
    ],
    theorem: String.raw`За всеки три положителни числа $a, b, c$ правилото за предимство на умножението и [[mathematics/arithmetic/natural/addition-and-multiplication|разпределителният закон]] гарантират, че $(a + b) \cdot c = a \cdot c + b \cdot c$, което се различава от $a + b \cdot c$ точно с $a \cdot (c - 1)$ (и съвпада единствено при $c = 1$).`,
    proof: [
      {
        step: String.raw`Записваме двата израза, които често се бъркат: единия без скоби и другия със скоби около сбора.`,
        formula: String.raw`E_1 = a + b \cdot c, \qquad E_2 = (a + b) \cdot c`,
        reason: String.raw`В $E_1$ умножението свързва само $b$ и $c$, докато в $E_2$ скобите поставят целия сбор $a + b$ под действието на умножението с $c$.`,
      },
      {
        step: String.raw`Прилагаме [[mathematics/arithmetic/natural/addition-and-multiplication|разпределителния закон]] на умножението относно събирането върху втория израз $E_2$.`,
        formula: String.raw`E_2 = (a + b) \cdot c = a \cdot c + b \cdot c`,
        reason: String.raw`Умножаването на сбора по $c$ означава всяко от двете събираеми да се умножи по $c$.`,
      },
      {
        step: String.raw`Намираме разликата $E_2 - E_1$, за да видим точно с колко скобите променят резултата.`,
        formula: String.raw`E_2 - E_1 = (a \cdot c + b \cdot c) - (a + b \cdot c) = a \cdot c - a`,
        reason: String.raw`Общото събираемо $b \cdot c$ се съкращава и остава разликата само от действието върху $a$.`,
      },
      {
        step: String.raw`Изнасяме общия множител $a$ пред скоби и проверяваме кога разликата е **$0$**.`,
        formula: String.raw`E_2 - E_1 = a \cdot (c - 1)`,
        reason: String.raw`Тъй като $a > 0$ ([[mathematics/arithmetic/natural/counting|строго по-голямо от нула]]), произведението $a \cdot (c - 1)$ е нула единствено при $c = 1$. При всяко $c \neq 1$ поставянето или пропускането на скоби дава съвсем различно число.`,
      },
    ],
    keyProperties: [
      {
        title: 'Отляво надясно при равен приоритет',
        formula: String.raw`24 : 6 \cdot 2 = (24 : 6) \cdot 2 = 4 \cdot 2 = 8`,
        text: String.raw`Делението и умножението са **равноправни**, затова $24 : 6 \cdot 2$ **не** е $24 : 12 = 2$, а се смята последователно отляво надясно и дава **$8$**.`,
      },
      {
        title: 'Изваждането също върви отляво надясно',
        formula: String.raw`10 - 4 - 2 = (10 - 4) - 2 = 4`,
        text: String.raw`Ако извадим първо $4 - 2 = 2$, ще получим грешното $10 - 2 = 8$. Всяко изваждане се прилага поред, затова отговорът е **$4$**.`,
      },
      {
        title: 'Скритите скоби в дробната черта',
        formula: String.raw`\frac{8 + 4}{3} = (8 + 4) : 3 = 12 : 3 = 4`,
        text: String.raw`Когато превръщаме дроб в запис на един ред със знака $:$, винаги слагаме **скоби** около числителя и знаменателя.`,
      },
      {
        title: 'Степен преди умножение',
        formula: String.raw`2 \cdot 3^2 = 2 \cdot 9 = 18 \neq (2 \cdot 3)^2 = 36`,
        text: String.raw`Показателят **$2$** в $2 \cdot 3^2$ се отнася само до **$3$** (давайки **$18$**), освен ако скоби не обхванат цялото произведение.`,
      },
    ],
    examples: [
      String.raw`Пресмятаме **$2 + 3 \cdot 4^2$**. Първо степента: **$4^2 = 16$**. После умножението: **$3 \cdot 16 = 48$**. Накрая събирането: **$2 + 48 = 50$**.`,
      String.raw`Пресмятаме **$(18 - 6) : 3 + 2 \cdot 5$**. В скобите: **$18 - 6 = 12$**. После делението и умножението: **$12 : 3 = 4$** и **$2 \cdot 5 = 10$**. Накрая сборът: **$4 + 10 = 14$**.`,
    ],
    exercises: [
      {
        question: String.raw`Пресметни израза **$30 - 12 : 3 \cdot 2 + 5$**.`,
        solution: String.raw`Първо изпълняваме делението и умножението отляво надясно: **$12 : 3 = 4$**, после **$4 \cdot 2 = 8$**. Остава $30 - 8 + 5 = 22 + 5 =$ **$27$**.`,
      },
      {
        question: String.raw`Постави едни скоби в израза **$4 + 6 \cdot 2 + 3$**, така че резултатът да стане **$34$**.`,
        solution: String.raw`Поставяме скоби около втория сбор: **$4 + 6 \cdot (2 + 3)$** $= 4 + 6 \cdot 5 = 4 + 30 =$ **$34$**. Без скоби изразът би дал $4 + 12 + 3 = 19$.`,
      },
    ],
  },
  en: {
    title: 'Order of Operations and Parentheses',
    history: String.raw`If we write **$2 + 3 \cdot 4$** and ask two people for the answer, one might add $2 + 3 = 5$ first and multiply by $4$ ($20$), while the other multiplies $3 \cdot 4 = 12$ first and then adds $2$ ($14$). So that readers everywhere decode every formula the same way, sixteenth-century mathematicians (when Robert Recorde introduced the $=$ sign in **1557** and François Viète and Rafael Bombelli popularized grouping symbols) agreed on a **strict hierarchy of operations**. Because [[mathematics/arithmetic/natural/addition-and-multiplication|multiplication condenses repeated addition]] and powers condense repeated multiplication, stronger operations bind first while parentheses let us override the default order whenever we choose.`,
    notation: [
      {
        symbol: String.raw`( \dots )`,
        meaning: String.raw`**Parentheses** (round, square $[ \dots ]$, or curly): group a sub-expression that must always be evaluated **first**.`,
      },
      {
        symbol: String.raw`a^n`,
        meaning: String.raw`**Exponent (power)**: multiplying $a$ by itself $n$ times (such as $3^2 = 3 \cdot 3 = 9$). Evaluated right after parentheses, before multiplication or addition.`,
      },
      {
        symbol: String.raw`\cdot \quad \text{and} \quad :`,
        meaning: String.raw`**Multiplication and division** (from the [[mathematics/arithmetic/natural/addition-and-multiplication|previous lesson]]): equal in priority and evaluated strictly **from left to right**.`,
      },
      {
        symbol: String.raw`+ \quad \text{and} \quad -`,
        meaning: String.raw`**Addition and subtraction**: equal in priority and evaluated last, strictly **from left to right**.`,
      },
      {
        symbol: String.raw`\frac{A}{B} = (A) : (B)`,
        meaning: String.raw`A **fraction bar** acts like hidden parentheses: compute the entire numerator $A$ and entire denominator $B$ first, then divide.`,
      },
      {
        symbol: String.raw`\neq`,
        meaning: String.raw`**Not equal to**: states that two expressions produce different numerical results.`,
      },
    ],
    axiomsAndDefinitions: String.raw`Every arithmetic expression is evaluated in **four strict stages** from strongest to weakest operation:`,
    axiomsList: [
      String.raw`**First**, evaluate expressions inside **parentheses**, working outward from the innermost pair.`,
      String.raw`**Second**, evaluate **exponents** and roots (for example, $3^2 = 9$).`,
      String.raw`**Third**, perform all **multiplications and divisions** in order **from left to right**.`,
      String.raw`**Fourth**, perform all **additions and subtractions** in order **from left to right**.`,
    ],
    theorem: String.raw`For any three positive numbers $a, b, c$, multiplication priority and the [[mathematics/arithmetic/natural/addition-and-multiplication|distributive law]] guarantee $(a + b) \cdot c = a \cdot c + b \cdot c$, which differs from $a + b \cdot c$ by exactly $a \cdot (c - 1)$ (agreeing only when $c = 1$).`,
    proof: [
      {
        step: String.raw`Write down the two frequently confused expressions, one without parentheses and one grouping the sum.`,
        formula: String.raw`E_1 = a + b \cdot c, \qquad E_2 = (a + b) \cdot c`,
        reason: String.raw`In $E_1$, multiplication binds only $b$ and $c$, whereas in $E_2$ the parentheses feed the entire sum $a + b$ into multiplication by $c$.`,
      },
      {
        step: String.raw`Apply the [[mathematics/arithmetic/natural/addition-and-multiplication|distributive law]] of multiplication over addition to $E_2$.`,
        formula: String.raw`E_2 = (a + b) \cdot c = a \cdot c + b \cdot c`,
        reason: String.raw`Multiplying the whole sum by $c$ scales both addends by $c$.`,
      },
      {
        step: String.raw`Subtract $E_1$ from $E_2$ to measure the exact effect of the parentheses.`,
        formula: String.raw`E_2 - E_1 = (a \cdot c + b \cdot c) - (a + b \cdot c) = a \cdot c - a`,
        reason: String.raw`The shared term $b \cdot c$ cancels out, leaving only the difference in how $a$ is treated.`,
      },
      {
        step: String.raw`Factor out $a$ and check when the difference can equal **$0$**.`,
        formula: String.raw`E_2 - E_1 = a \cdot (c - 1)`,
        reason: String.raw`Since $a > 0$ ([[mathematics/arithmetic/natural/counting|strictly greater than zero]]), the product $a \cdot (c - 1)$ vanishes only when $c = 1$. For any $c \neq 1$, adding or omitting parentheses changes the value.`,
      },
    ],
    keyProperties: [
      {
        title: 'Left to right on equal priority',
        formula: String.raw`24 : 6 \cdot 2 = (24 : 6) \cdot 2 = 4 \cdot 2 = 8`,
        text: String.raw`Division and multiplication share the **same rank**, so $24 : 6 \cdot 2$ is **not** $24 : 12 = 2$ but proceeds left to right to give **$8$**.`,
      },
      {
        title: 'Subtraction also runs left to right',
        formula: String.raw`10 - 4 - 2 = (10 - 4) - 2 = 4`,
        text: String.raw`Subtracting $4 - 2 = 2$ first would wrongly give $10 - 2 = 8$. Apply each subtraction in order to obtain **$4$**.`,
      },
      {
        title: 'Hidden parentheses in fraction bars',
        formula: String.raw`\frac{8 + 4}{3} = (8 + 4) : 3 = 12 : 3 = 4`,
        text: String.raw`When rewriting a stacked fraction on one line with $:$, always wrap the full numerator and denominator in **parentheses**.`,
      },
      {
        title: 'Exponents beat multiplication',
        formula: String.raw`2 \cdot 3^2 = 2 \cdot 9 = 18 \neq (2 \cdot 3)^2 = 36`,
        text: String.raw`The exponent **$2$** in $2 \cdot 3^2$ applies only to **$3$** (yielding **$18$**) unless parentheses enclose the entire product.`,
      },
    ],
    examples: [
      String.raw`Evaluate **$2 + 3 \cdot 4^2$**. Power first: **$4^2 = 16$**. Multiplication next: **$3 \cdot 16 = 48$**. Addition last: **$2 + 48 = 50$**.`,
      String.raw`Evaluate **$(18 - 6) : 3 + 2 \cdot 5$**. Parentheses: **$18 - 6 = 12$**. Division and multiplication: **$12 : 3 = 4$** and **$2 \cdot 5 = 10$**. Final sum: **$4 + 10 = 14$**.`,
    ],
    exercises: [
      {
        question: String.raw`Evaluate **$30 - 12 : 3 \cdot 2 + 5$**.`,
        solution: String.raw`Work division and multiplication left to right: **$12 : 3 = 4$**, then **$4 \cdot 2 = 8$**. Then $30 - 8 + 5 = 22 + 5 =$ **$27$**.`,
      },
      {
        question: String.raw`Insert one pair of parentheses in **$4 + 6 \cdot 2 + 3$** to make the value equal **$34$**.`,
        solution: String.raw`Group the second sum: **$4 + 6 \cdot (2 + 3)$** $= 4 + 6 \cdot 5 = 4 + 30 =$ **$34$**.`,
      },
    ],
  },
  interactive: {
    type: 'order-ops-lab',
    title: {
      bg: 'Сравнение на приоритети: a + b·c² срещу (a + b)·c²',
      en: 'Priority comparison: a + b·c² vs (a + b)·c²',
    },
    intro: {
      bg: String.raw`Промени числата $a$, $b$ и $c$, за да видиш стъпка по стъпка защо скобите променят изчислението и с точно колко се различават двата резултата.`,
      en: String.raw`Adjust $a$, $b$, and $c$ to compare the step-by-step evaluation tree with and without parentheses and see their exact gap.`,
    },
  },
};
