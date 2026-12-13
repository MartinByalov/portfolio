// Lesson: Addition, Multiplication, and Arithmetic Laws (BG + EN, rigorous foundation in clear literary prose)
export default {
  meta: {
    id: 'addition-and-multiplication',
    order: 2,
    year: -2000,
    yearLabel: { bg: 'ок. 2000 пр.н.е.', en: 'c. 2000 BCE' },
    figure: { bg: 'Вавилонски таблици', en: 'Babylonian Clay Tablets' },
    timelineNote: {
      bg: 'Още преди четири хиляди години вавилонските писари съставяли таблици за умножение и пресмятали площи на ниви чрез правоъгълници.',
      en: 'Four thousand years ago, Babylonian scribes carved multiplication tables in clay and measured fields using rectangles.',
    },
    historyImage: {
      wikiTitle: 'Babylonian_mathematics',
      caption: {
        bg: 'Вавилонска глинена плочка с математически пресмятания, ок. 1800 пр.н.е.',
        en: 'Babylonian clay tablet with mathematical calculations, c. 1800 BCE',
      },
    },
    prerequisites: ['mathematics/arithmetic/natural/counting'],
    next: [
      'mathematics/arithmetic/rational/fractions',
      'mathematics/arithmetic/natural/zero-and-place-value',
    ],
  },
  bg: {
    title: 'Събиране и умножение',
    history:
      'Щом хората се научили да броят, пред тях застанал следващият въпрос: как да събират две групи предмети и как бързо да пресмятат много еднакви редици. Още около **2000 г. пр.н.е.** във Вавилон и Древен Египет писарите изработвали глинени таблици за умножение и смятали площи на правоъгълни ниви. Така [[mathematics/arithmetic/natural/counting|броенето]] прераснало в аритметика с ясни и сигурни закони.',
    notation: [
      {
        symbol: String.raw`a + b`,
        meaning: String.raw`**Сбор** (събиране): общият брой елементи, когато обединим група с $a$ елемента и група с $b$ елемента без общи елементи.`,
      },
      {
        symbol: String.raw`a - b`,
        meaning: String.raw`**Разлика** (изваждане): колко остава, когато от $a$ премахнем $b$ елемента.`,
      },
      {
        symbol: String.raw`a \cdot b`,
        meaning: String.raw`**Произведение** (умножение) на $a$ и $b$: многократно събиране на $a$ равни групи по $b$ елемента. Точката по средата заменя кръстчето, за да не се бърка с буквата $x$.`,
      },
      {
        symbol: String.raw`a \times b`,
        meaning: String.raw`Размери на **правоъгълник или решетка**: $a$ реда по $b$ стълба.`,
      },
      {
        symbol: String.raw`(a + b)`,
        meaning: String.raw`**Скобите** показват кое действие се извършва **първо**. В $a \cdot (b + c)$ първо събираме $b$ и $c$, а след това умножаваме по $a$.`,
      },
      {
        symbol: String.raw`a : b`,
        meaning: String.raw`**Деление** на $a$ на $b$ (търсим колко равни групи по $b$ елемента се съдържат в $a$).`,
      },
      {
        symbol: String.raw`\iff`,
        meaning: String.raw`Чете се „**тогава и само тогава**“ и показва, че двете равенства изразяват едно и също условие по два начина (виж [[mathematics/arithmetic/natural/counting|първия урок]]).`,
      },
    ],
    axiomsAndDefinitions: String.raw`За естествените числа $a$, $b$ и $c$ (числата, с които броим от [[mathematics/arithmetic/natural/counting|първия урок]]) въвеждаме двете основни действия и техните правила:`,
    axiomsList: [
      String.raw`**Събирането** $a + b$ обединява две групи без общи елементи с брой $a$ и $b$ в една обща група.`,
      String.raw`**Умножението** $a \cdot b$ представлява многократно събиране на $a$ равни групи по $b$ елемента, подредени като правоъгълник с $a$ реда и $b$ стълба.`,
      String.raw`**Разместителният закон** гласи, че редът няма значение: $a + b = b + a$ и $a \cdot b = b \cdot a$.`,
      String.raw`**Съдружителният закон** позволява свободно групиране: $(a + b) + c = a + (b + c)$ и $(a \cdot b) \cdot c = a \cdot (b \cdot c)$.`,
    ],
    theorem: String.raw`**Разпределителният закон** свързва умножението и събирането: за всяка тройка естествени числа $a$, $b$ и $c$ е вярно $a \cdot (b + c) = a \cdot b + a \cdot c$.`,
    proof: [
      {
        step: String.raw`Построяваме правоъгълна решетка от квадратчета с височина **$a$ реда** и обща ширина **$b + c$ стълба**.`,
        formula: String.raw`\text{Общ брой квадратчета} = a \cdot (b + c)`,
        reason: String.raw`По дефиницията на умножението правоъгълник с $a$ реда и $b + c$ стълба съдържа точно $a \cdot (b + c)$ квадратчета.`,
      },
      {
        step: String.raw`Разделяме решетката с една вертикална линия след $b$-тия стълб на **две части**.`,
        formula: String.raw`\text{Лява част}: a \times b, \qquad \text{Дясна част}: a \times c`,
        reason: String.raw`Вертикалният разрез запазва височината $a$ и за двете части, а ширината $b + c$ се разделя на $b$ стълба отляво и $c$ стълба отдясно.`,
      },
      {
        step: String.raw`Преброяваме квадратчетата поотделно в лявата и в дясната част.`,
        formula: String.raw`\text{Лява част} = a \cdot b, \qquad \text{Дясна част} = a \cdot c`,
        reason: String.raw`Всяка от двете по-малки части сама по себе си е правоъгълник, чийто брой квадратчета намираме чрез умножение.`,
      },
      {
        step: String.raw`Събираме двете части и сравняваме с общия брой квадратчета на целия правоъгълник.`,
        formula: String.raw`a \cdot (b + c) = a \cdot b + a \cdot c`,
        reason: String.raw`Двете части нямат общи квадратчета и заедно покриват целия правоъгълник, следователно двата начина за преброяване дават точно **едно и също число**.`,
      },
    ],
    keyProperties: [
      {
        title: 'Неутрални числа при събиране и умножение',
        formula: String.raw`a + 0 = a, \qquad a \cdot 1 = a`,
        text: String.raw`Прибавянето на **$0$** (празна група, разгледана подробно при [[mathematics/arithmetic/natural/zero-and-place-value|нулата и позиционния запис]]) не променя числото $a$, а умножението с **$1$** оставя една група от $a$ елемента непроменена.`,
      },
      {
        title: 'Умножение с нула',
        formula: String.raw`a \cdot 0 = 0`,
        text: String.raw`От разпределителния закон имаме $a \cdot 0 = a \cdot (0 + 0) = a \cdot 0 + a \cdot 0$. Единственото число, което не се променя, когато го прибавим към себе си, е **$0$**.`,
      },
      {
        title: 'Изнасяне на общ множител пред скоби',
        formula: String.raw`a \cdot b + a \cdot c = a \cdot (b + c)`,
        text: String.raw`Разпределителният закон действа и наобратно. Той позволява да обединяваме сборове с **общ множител** и стои в основата на делимостта и алгебричните преобразувания.`,
      },
      {
        title: 'Обратни действия: изваждане и деление',
        formula: String.raw`a - b = c \iff c + b = a, \qquad a : b = c \iff c \cdot b = a`,
        text: String.raw`**Изваждането** търси липсващото събираемо, а **делението** търси липсващия множител. Когато делението не дава цяло число, възниква нуждата от остатък или [[mathematics/arithmetic/rational/fractions|дроби]].`,
      },
    ],
    examples: [
      String.raw`Пресмятаме **$6 \cdot 13$** наум, като разделим **$13 = 10 + 3$**: получаваме $6 \cdot (10 + 3) = 6 \cdot 10 + 6 \cdot 3 = 60 + 18 =$ **$78$**.`,
      String.raw`При сбора **$4 \cdot 7 + 4 \cdot 3$** изнасяме общия множител **$4$** пред скоби и получаваме $4 \cdot (7 + 3) = 4 \cdot 10 =$ **$40$**.`,
    ],
    exercises: [
      {
        question: String.raw`Използвай разпределителния закон, за да пресметнеш **$8 \cdot 15$** без калкулатор, като запишеш **$15 = 10 + 5$**.`,
        solution: String.raw`Записваме $8 \cdot 15 = 8 \cdot (10 + 5) = 8 \cdot 10 + 8 \cdot 5 = 80 + 40 =$ **$120$**.`,
      },
      {
        question: String.raw`Опрости сбора **$9 \cdot 17 + 9 \cdot 3$**, като изнесеш общия множител пред скоби.`,
        solution: String.raw`Изнасяме **$9$** пред скоби и получаваме $9 \cdot (17 + 3) = 9 \cdot 20 =$ **$180$**.`,
      },
    ],
  },
  en: {
    title: 'Addition and Multiplication',
    history:
      'Once people learned to count, the next challenge was combining groups of objects and computing repeated rows quickly. Around **2000 BCE** in Babylon and Ancient Egypt, scribes carved multiplication tables in clay and measured rectangular fields. Thus [[mathematics/arithmetic/natural/counting|counting]] grew into arithmetic governed by clear, reliable laws.',
    notation: [
      {
        symbol: String.raw`a + b`,
        meaning: String.raw`**Sum** (addition): total count when combining a group of $a$ items and a separate group of $b$ items.`,
      },
      {
        symbol: String.raw`a - b`,
        meaning: String.raw`**Difference** (subtraction): what remains after removing $b$ items from $a$.`,
      },
      {
        symbol: String.raw`a \cdot b`,
        meaning: String.raw`**Product** (multiplication) of $a$ and $b$: adding $a$ equal groups of $b$ items. The centered dot replaces the cross sign so it is never confused with the letter $x$.`,
      },
      {
        symbol: String.raw`a \times b`,
        meaning: String.raw`Dimensions of a **rectangle or grid**: $a$ rows by $b$ columns.`,
      },
      {
        symbol: String.raw`(a + b)`,
        meaning: String.raw`**Parentheses** show which operation runs **first**. In $a \cdot (b + c)$, we add $b$ and $c$ first, then multiply by $a$.`,
      },
      {
        symbol: String.raw`a : b`,
        meaning: String.raw`**Division** of $a$ by $b$ (finding how many equal groups of size $b$ fit into $a$).`,
      },
      {
        symbol: String.raw`\iff`,
        meaning: String.raw`Read as "**if and only if**", showing that both equations express the exact same relationship in two ways (see [[mathematics/arithmetic/natural/counting|Counting and Matching]]).`,
      },
    ],
    axiomsAndDefinitions: String.raw`For natural numbers $a$, $b$, and $c$ (the counting numbers from [[mathematics/arithmetic/natural/counting|the first lesson]]), we define the two core operations and their laws:`,
    axiomsList: [
      String.raw`**Addition** $a + b$ joins two separate groups of sizes $a$ and $b$ into one combined group.`,
      String.raw`**Multiplication** $a \cdot b$ adds $a$ equal groups of $b$ items, arranged as a rectangle with $a$ rows and $b$ columns.`,
      String.raw`The **commutative law** says order does not change the result: $a + b = b + a$ and $a \cdot b = b \cdot a$.`,
      String.raw`The **associative law** lets us regroup freely: $(a + b) + c = a + (b + c)$ and $(a \cdot b) \cdot c = a \cdot (b \cdot c)$.`,
    ],
    theorem: String.raw`The **distributive law** links multiplication and addition: for any natural numbers $a$, $b$, and $c$, we have $a \cdot (b + c) = a \cdot b + a \cdot c$.`,
    proof: [
      {
        step: String.raw`Build a rectangular grid of unit squares with **$a$ rows** and total width **$b + c$ columns**.`,
        formula: String.raw`\text{Total squares} = a \cdot (b + c)`,
        reason: String.raw`By the definition of multiplication, a rectangle with $a$ rows and $b + c$ columns holds exactly $a \cdot (b + c)$ unit squares.`,
      },
      {
        step: String.raw`Split the grid with a vertical cut after column $b$ into **two smaller rectangles**.`,
        formula: String.raw`\text{Left part}: a \times b, \qquad \text{Right part}: a \times c`,
        reason: String.raw`The vertical cut keeps the height $a$ unchanged for both pieces while dividing the width $b + c$ into $b$ columns on the left and $c$ columns on the right.`,
      },
      {
        step: String.raw`Count the unit squares inside the left and right rectangles separately.`,
        formula: String.raw`\text{Left part} = a \cdot b, \qquad \text{Right part} = a \cdot c`,
        reason: String.raw`Each piece is its own rectangle, so its count of squares is given directly by multiplication.`,
      },
      {
        step: String.raw`Add both counts and compare with the total count of the whole rectangle.`,
        formula: String.raw`a \cdot (b + c) = a \cdot b + a \cdot c`,
        reason: String.raw`The two pieces do not overlap and together cover the entire grid, so both ways of counting must yield the **exact same number**.`,
      },
    ],
    keyProperties: [
      {
        title: 'Identity numbers for addition and multiplication',
        formula: String.raw`a + 0 = a, \qquad a \cdot 1 = a`,
        text: String.raw`Adding **$0$** (the empty group explored in [[mathematics/arithmetic/natural/zero-and-place-value|Zero and Place Value]]) leaves any number $a$ unchanged, and multiplying by **$1$** keeps a single group of size $a$.`,
      },
      {
        title: 'Multiplying by zero',
        formula: String.raw`a \cdot 0 = 0`,
        text: String.raw`By the distributive law, $a \cdot 0 = a \cdot (0 + 0) = a \cdot 0 + a \cdot 0$. The only number that stays unchanged when added to itself is **$0$**.`,
      },
      {
        title: 'Factoring out a common multiplier',
        formula: String.raw`a \cdot b + a \cdot c = a \cdot (b + c)`,
        text: String.raw`Reading the distributive law in reverse pulls a **common factor** in front of parentheses. This single move powers divisibility proofs and algebraic simplification.`,
      },
      {
        title: 'Inverse operations: subtraction and division',
        formula: String.raw`a - b = c \iff c + b = a, \qquad a : b = c \iff c \cdot b = a`,
        text: String.raw`**Subtraction** asks for a missing addend, while **division** asks for a missing factor. When division does not land on a whole number, it leads to remainders or [[mathematics/arithmetic/rational/fractions|fractions]].`,
      },
    ],
    examples: [
      String.raw`Compute **$6 \cdot 13$** mentally by splitting **$13 = 10 + 3$**: we get $6 \cdot (10 + 3) = 6 \cdot 10 + 6 \cdot 3 = 60 + 18 =$ **$78$**.`,
      String.raw`In the sum **$4 \cdot 7 + 4 \cdot 3$**, factoring out **$4$** gives $4 \cdot (7 + 3) = 4 \cdot 10 =$ **$40$**.`,
    ],
    exercises: [
      {
        question: String.raw`Use the distributive law to calculate **$8 \cdot 15$** by writing **$15 = 10 + 5$**.`,
        solution: String.raw`Write $8 \cdot 15 = 8 \cdot (10 + 5) = 8 \cdot 10 + 8 \cdot 5 = 80 + 40 =$ **$120$**.`,
      },
      {
        question: String.raw`Simplify the sum **$9 \cdot 17 + 9 \cdot 3$** by factoring out the common multiplier.`,
        solution: String.raw`Factor out **$9$** to obtain $9 \cdot (17 + 3) = 9 \cdot 20 =$ **$180$**.`,
      },
    ],
  },
  interactive: {
    type: 'distributive-grid',
    title: {
      bg: 'Геометричен модел на разпределителния закон',
      en: 'Geometric model of the distributive law',
    },
    intro: {
      bg: String.raw`Променяй височината $a$ и двете ширини $b$ и $c$, за да видиш как общият правоъгълник $a \cdot (b + c)$ винаги се разделя точно на две части $a \cdot b$ и $a \cdot c$.`,
      en: String.raw`Adjust the height $a$ and the two widths $b$ and $c$ to see how the full rectangle $a \cdot (b + c)$ always splits cleanly into $a \cdot b$ and $a \cdot c$.`,
    },
  },
};
