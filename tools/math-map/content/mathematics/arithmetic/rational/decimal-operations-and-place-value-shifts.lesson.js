// Lesson: Decimal Operations & Place-Value Shifts (BG + EN)
export default {
  meta: {
    id: 'decimal-operations-and-place-value-shifts',
    order: 2.25,
    year: 1595,
    yearLabel: { bg: '1595 г.', en: '1595' },
    figure: { bg: 'Симон Стевин и Бартоломеус Питискус', en: 'Simon Stevin & Bartholomaeus Pitiscus' },
    timelineNote: {
      bg: 'С въвеждането на десетичната запетая пресмятанията с дробни числа стават толкова бързи, колкото смятането с цели числа.',
      en: 'With the introduction of the decimal point, arithmetic with fractions becomes as fast as arithmetic with whole numbers.',
    },
    historyImage: {
      wikiTitle: 'Decimal',
      caption: {
        bg: 'Десетичният позиционен запис обединява целите и дробните разреди в една обща система.',
        en: 'Decimal positional notation unites whole and fractional place values in a single unified system.',
      },
    },
    prerequisites: [
      'mathematics/arithmetic/natural/zero-and-place-value',
      'mathematics/arithmetic/rational/decimals-and-percentages',
    ],
    next: [
      'mathematics/arithmetic/rational/percentages-and-means',
      'mathematics/arithmetic/real/scientific-notation',
    ],
  },
  bg: {
    title: 'Действия с десетични дроби: събиране, умножение, деление и изместване на запетаята',
    history: String.raw`След като [[mathematics/arithmetic/rational/decimals-and-percentages|Симон Стевин]] показва как всяка дроб със знаменател $10^k$ се записва на един ред, математиците от края на **XVI век** (като **Бартоломеус Питискус**, **$1595$ г.**) утвърждават **десетичната запетая** (или точка). Голямото чудо на десетичните дроби е, че **събирането, изваждането, умножението и делението** следват точно същите алгоритми като при [[mathematics/arithmetic/natural/addition-and-multiplication|естествените числа]]: нужно е само да внимаваме къде стои запетаята!`,
    notation: [
      {
        symbol: String.raw`a.b_1 b_2 \pm c.d_1 d_2`,
        meaning: String.raw`**Събиране и изваждане**: записваме числата **запетая под запетая**, като при нужда дописваме нули в края ($3.4 = 3.40$).`,
      },
      {
        symbol: String.raw`x \cdot 10^k,\quad x : 10^k`,
        meaning: String.raw`**Изместване на запетаята**: умножението по $10^k$ мести запетаята с $k$ позиции **надясно**, а делението на $10^k$ я мести с $k$ позиции **наляво**.`,
      },
      {
        symbol: String.raw`(A \cdot 10^{-m}) \cdot (B \cdot 10^{-n})`,
        meaning: String.raw`**Умножение на десетични дроби**: умножаваме като цели числа $A \cdot B$ и отделяме отдясно наляво общо **$m + n$** знака след запетаята.`,
      },
      {
        symbol: String.raw`\frac{a}{b} = \frac{a \cdot 10^k}{b \cdot 10^k}`,
        meaning: String.raw`**Деление на десетична дроб**: местим запетаята надясно с еднакъв брой позиции и в делимото, и в делителя, докато делителят стане **цяло число**.`,
      },
    ],
    axiomsAndDefinitions: String.raw`Четирите железни правила за безгрешно смятане с десетични дроби:`,
    axiomsList: [
      String.raw`**Запетая под запетая при $+$ и $-$**: събираме десети с десети, стотни със стотни, единици с единици. Нулите в края на дробната част не променят стойността ($2.5 = 2.500$).`,
      String.raw`**Броене на знаците при умножение**: ако първият множител има $m$ знака след запетаята, а вторият $n$ знака, произведението има общо $m + n$ знака (преди да махнем крайните нули).`,
      String.raw`**Умножение и деление с $10, 100, 1000$**: всяка нула на $10^k$ мести запетаята с едно място: надясно при умножение (числото расте) и наляво при деление (числото намалява).`,
      String.raw`**Премахване на запетаята в делителя**: при $a : b$ умножаваме и двете числа по $10^k$, така че делителят $b$ да стане естествено число, след което делим с ъгъл.`,
    ],
    theorem: String.raw`**Теорема (Правило за десетичната запетая при умножение и деление)**: ако $x = \frac{A}{10^m}$ и $y = \frac{B}{10^n}$ ($A, B \in \mathbb{Z}$, $B \neq 0$), то произведението $x \cdot y = \frac{A \cdot B}{10^{m+n}}$ има $m + n$ знака след запетаята, а частното $x : y = (x \cdot 10^n) : B$ се свежда до деление на цялото число $B$.`,
    proof: [
      {
        step: String.raw`**Стъпка 1 (Запис като обикновени дроби)**: записваме двете десетични числа $x$ и $y$ със знаменатели степени на $10$.`,
        formula: String.raw`x = \frac{A}{10^m}, \qquad y = \frac{B}{10^n}`,
        reason: String.raw`Броят на знаците след запетаята ($m$ и $n$) съвпада точно със степента на $10$ в знаменателя.`,
      },
      {
        step: String.raw`**Стъпка 2 (Умножение на числителите и знаменателите)**: прилагаме правилото за умножение на дроби и правилото $10^m \cdot 10^n = 10^{m+n}$.`,
        formula: String.raw`x \cdot y = \frac{A}{10^m} \cdot \frac{B}{10^n} = \frac{A \cdot B}{10^{m+n}}`,
        reason: String.raw`Деленето на $10^{m+n}$ означава да отделим точно $m + n$ цифри отдясно наляво в цялото произведение $A \cdot B$.`,
      },
      {
        step: String.raw`**Стъпка 3 (Основно свойство на частното при деление)**: умножаваме делимото и делителя с едно и също число $10^n$.`,
        formula: String.raw`\frac{x}{y} = \frac{x \cdot 10^n}{y \cdot 10^n} = \frac{x \cdot 10^n}{B}`,
        reason: String.raw`Разширяването на дроб с $10^n$ не променя стойността ѝ, но премахва запетаята от делителя $y = B/10^n$.`,
      },
      {
        step: String.raw`**Стъпка 4 (Деление с цял делител)**: щом преминем десетичната запетая на новото делимо $x \cdot 10^n$, поставяме запетая и в частното.`,
        formula: String.raw`4.5 : 0.15 = (4.5 \cdot 100) : (0.15 \cdot 100) = 450 : 15 = 30`,
        reason: String.raw`С едно изместване на запетаята задачата се превръща в обикновено деление на естествени числа.`,
      },
    ],
    keyProperties: [
      {
        title: 'Изравняване на разредите',
        formula: String.raw`12.4 - 3.68 = 12.40 - 3.68 = 8.72`,
        text: String.raw`Дописването на нули в края премахва най-честата грешка при изваждане с „взимане в заем“.`,
      },
      {
        title: 'Умножение с число под 1',
        formula: String.raw`0 < k < 1 \implies a \cdot k < a`,
        text: String.raw`Умножението с $0.5$ или $0.25$ **намалява** положителното число (напр. $12 \cdot 0.5 = 6$).`,
      },
      {
        title: 'Деление на число под 1',
        formula: String.raw`0 < k < 1 \implies a : k > a`,
        text: String.raw`Делението на $0.5$ е умножение по $2$, а делението на $0.25$ е умножение по $4$ ($12 : 0.25 = 48$).`,
      },
      {
        title: 'Бърза проверка по порядък',
        formula: String.raw`3.92 \cdot 5.1 \approx 4 \cdot 5 = 20 \quad (\text{точно: } 19.992)`,
        text: String.raw`Винаги проверявай позицията на запетаята чрез [[mathematics/arithmetic/natural/rounding-and-estimation|груба оценка]].`,
      },
    ],
    examples: [
      String.raw`**Изваждане с дописване на нули**: пресметни $15.2 - 7.46$. Записваме $15.20 - 7.46$ запетая под запетая. От $0$ стотни взимаме заем от десетите: $10 - 6 = 4$, остава $11 - 4 = 7$ десети, а целите са $14 - 7 = 7$. Резултат: **$7.74$**.`,
      String.raw`**Умножение на две десетични дроби**: пресметни $2.4 \cdot 0.35$. Умножаваме целите числа $24 \cdot 35 = 840$. Общият брой знаци след запетаята е $1 + 2 = 3$, затова отделяме три цифри отдясно наляво: $0.840 = \mathbf{0.84}$.`,
      String.raw`**Деление на десетична дроб**: пресметни $7.56 : 0.12$. Делителят $0.12$ има $2$ знака след запетаята, затова местим запетаята с $2$ позиции надясно и в двете числа: $756 : 12 = \mathbf{63}$. Проверка: $63 \cdot 0.12 = 7.56$.`,
    ],
    exercises: [
      {
        question: String.raw`Пресметни: $4.25 \cdot 0.8 + 3.6 : 0.15$.`,
        solution: String.raw`Първо умножаваме: $425 \cdot 8 = 3400$, отделяме $2 + 1 = 3$ знака $\implies 4.25 \cdot 0.8 = 3.4$. После делим: $3.6 : 0.15 = 360 : 15 = 24$. Накрая събираме: $3.4 + 24 = \mathbf{27.4}$.`,
      },
      {
        question: String.raw`Един килограм орехи струва $18.40$ лв. Колко ще платиш за $0.75\text{ kg}$ орехи?`,
        solution: String.raw`Умножаваме цената по количеството: $18.4 \cdot 0.75$. Понеже $184 \cdot 75 = 13800$, а знаците след запетаята са $1 + 2 = 3$, отделяме три знака: **$13.80$ лв.** (Може и като $\frac{3}{4}$ от $18.40$: $18.40 : 4 = 4.60$, $4.60 \cdot 3 = 13.80$ лв.).`,
      },
    ],
  },
  en: {
    title: 'Decimal Operations: Addition, Multiplication, Division, and Shifting the Decimal Point',
    history: String.raw`After [[mathematics/arithmetic/rational/decimals-and-percentages|Simon Stevin]] showed how any fraction with denominator $10^k$ fits on one line, late **16th-century** mathematicians such as **Bartholomaeus Pitiscus** (**$1595$**) popularized the **decimal point**. The magic of decimal arithmetic is that **addition, subtraction, multiplication, and division** use the exact same column algorithms as [[mathematics/arithmetic/natural/addition-and-multiplication|whole numbers]]: the only new skill is tracking the decimal point!`,
    notation: [
      {
        symbol: String.raw`a.b_1 b_2 \pm c.d_1 d_2`,
        meaning: String.raw`**Addition & subtraction**: align the **decimal points** vertically and pad trailing zeros if needed ($3.4 = 3.40$).`,
      },
      {
        symbol: String.raw`x \cdot 10^k,\quad x : 10^k`,
        meaning: String.raw`**Shifting the decimal point**: multiplying by $10^k$ moves the point $k$ places **right**, while dividing by $10^k$ moves it $k$ places **left**.`,
      },
      {
        symbol: String.raw`(A \cdot 10^{-m}) \cdot (B \cdot 10^{-n})`,
        meaning: String.raw`**Decimal multiplication**: multiply integers $A \cdot B$, then count **$m + n$** decimal places from the right.`,
      },
      {
        symbol: String.raw`\frac{a}{b} = \frac{a \cdot 10^k}{b \cdot 10^k}`,
        meaning: String.raw`**Dividing by a decimal**: shift the decimal point right by the same number of places in both numbers until the divisor is a **whole number**.`,
      },
    ],
    axiomsAndDefinitions: String.raw`Four core rules for error-free decimal arithmetic:`,
    axiomsList: [
      String.raw`**Align decimal points for $+$ and $-$**: add tenths to tenths, hundredths to hundredths. Trailing zeros after the decimal point do not change value ($2.5 = 2.500$).`,
      String.raw`**Count decimal places when multiplying**: if the factors have $m$ and $n$ decimal digits, their product has $m + n$ decimal digits (before trimming trailing zeros).`,
      String.raw`**Powers of $10$ shift the point**: each factor of $10$ shifts the decimal point one place right when multiplying and one place left when dividing.`,
      String.raw`**Clear the divisor’s decimal point**: multiply both dividend and divisor by $10^k$ so the divisor becomes an integer, then perform standard long division.`,
    ],
    theorem: String.raw`**Theorem (Decimal Point Rules for Multiplication and Division)**: if $x = \frac{A}{10^m}$ and $y = \frac{B}{10^n}$ ($A, B \in \mathbb{Z}$, $B \neq 0$), then $x \cdot y = \frac{A \cdot B}{10^{m+n}}$ has $m + n$ decimal digits, and $x \div y = (x \cdot 10^n) \div B$ reduces to division by the integer $B$.`,
    proof: [
      {
        step: String.raw`**Step 1 (Rewrite as powers of $10$)**: express both decimals as fractions whose denominators are powers of $10$.`,
        formula: String.raw`x = \frac{A}{10^m}, \qquad y = \frac{B}{10^n}`,
        reason: String.raw`The number of digits after the decimal point ($m$ and $n$) equals the exponent of $10$.`,
      },
      {
        step: String.raw`**Step 2 (Multiply fractions)**: apply fraction multiplication and $10^m \cdot 10^n = 10^{m+n}$.`,
        formula: String.raw`x \cdot y = \frac{A}{10^m} \cdot \frac{B}{10^n} = \frac{A \cdot B}{10^{m+n}}`,
        reason: String.raw`Dividing $A \cdot B$ by $10^{m+n}$ places the decimal point $m + n$ digits from the right.`,
      },
      {
        step: String.raw`**Step 3 (Scale dividend and divisor equally)**: multiply numerator and denominator by $10^n$.`,
        formula: String.raw`\frac{x}{y} = \frac{x \cdot 10^n}{y \cdot 10^n} = \frac{x \cdot 10^n}{B}`,
        reason: String.raw`Scaling both terms by $10^n$ preserves the quotient while turning the divisor into the integer $B$.`,
      },
      {
        step: String.raw`**Step 4 (Divide by the whole number $B$)**: once you cross the decimal point in $x \cdot 10^n$, place the decimal point in the quotient.`,
        formula: String.raw`4.5 \div 0.15 = (4.5 \cdot 100) \div (0.15 \cdot 100) = 450 \div 15 = 30`,
        reason: String.raw`One simultaneous decimal shift turns decimal division into familiar whole-number division.`,
      },
    ],
    keyProperties: [
      {
        title: 'Padding trailing zeros',
        formula: String.raw`12.4 - 3.68 = 12.40 - 3.68 = 8.72`,
        text: String.raw`Appending zeros prevents borrowing mistakes during subtraction.`,
      },
      {
        title: 'Multiplying by a number below 1',
        formula: String.raw`0 < k < 1 \implies a \cdot k < a`,
        text: String.raw`Multiplying a positive number by $0.5$ or $0.25$ makes it **smaller** ($12 \cdot 0.5 = 6$).`,
      },
      {
        title: 'Dividing by a number below 1',
        formula: String.raw`0 < k < 1 \implies a \div k > a`,
        text: String.raw`Dividing by $0.5$ doubles the number, and dividing by $0.25$ quadruples it ($12 \div 0.25 = 48$).`,
      },
      {
        title: 'Sanity check via estimation',
        formula: String.raw`3.92 \cdot 5.1 \approx 4 \cdot 5 = 20 \quad (\text{exact: } 19.992)`,
        text: String.raw`Always verify the decimal point position using [[mathematics/arithmetic/natural/rounding-and-estimation|quick estimation]].`,
      },
    ],
    examples: [
      String.raw`**Subtraction with trailing zeros**: compute $15.2 - 7.46$. Rewrite as $15.20 - 7.46$ with aligned points. Borrowing from tenths gives $15.20 - 7.46 = \mathbf{7.74}$.`,
      String.raw`**Multiplying decimals**: compute $2.4 \cdot 0.35$. Multiply integers $24 \cdot 35 = 840$. Total decimal places: $1 + 2 = 3$, giving $0.840 = \mathbf{0.84}$.`,
      String.raw`**Dividing by a decimal**: compute $7.56 \div 0.12$. Shift both decimal points $2$ places right: $756 \div 12 = \mathbf{63}$. Check: $63 \cdot 0.12 = 7.56$.`,
    ],
    exercises: [
      {
        question: String.raw`Compute: $4.25 \cdot 0.8 + 3.6 \div 0.15$.`,
        solution: String.raw`First multiply: $425 \cdot 8 = 3400$, with $2 + 1 = 3$ decimal places $\implies 3.4$. Next divide: $3.6 \div 0.15 = 360 \div 15 = 24$. Add them: $3.4 + 24 = \mathbf{27.4}$.`,
      },
      {
        question: String.raw`One kilogram of walnuts costs $\$18.40$. How much does $0.75\text{ kg}$ cost?`,
        solution: String.raw`Multiply $18.4 \cdot 0.75$: since $184 \cdot 75 = 13800$ and there are $1 + 2 = 3$ decimal places, the price is **$\$13.80$**.`,
      },
    ],
  },
  interactive: {
    type: 'decimal-ops-lab',
    title: {
      bg: 'Лаборатория за действия с десетични дроби и изместване на запетаята',
      en: 'Decimal Operations & Place-Value Shift Lab',
    },
    intro: {
      bg: 'Въведи две десетични числа и избери действие ($+, -, \\cdot, :$), за да видиш изравняването на запетаите, броенето на знаците или изместването на запетаята при деление.',
      en: 'Enter two decimal numbers and choose an operation ($+, -, \\cdot, \\div$) to see decimal alignment, place counting, or divisor comma shifting.',
    },
  },
};
