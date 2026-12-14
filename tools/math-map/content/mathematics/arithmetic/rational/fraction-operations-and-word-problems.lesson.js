// Lesson: Operations with Common Fractions & Parts of a Whole (BG + EN)
export default {
  meta: {
    id: 'fraction-operations-and-word-problems',
    order: 1.75,
    year: 1150,
    yearLabel: { bg: '1150 г.', en: '1150' },
    figure: { bg: 'Бхаскара II', en: 'Bhāskara II' },
    timelineNote: {
      bg: 'В трактата "Лилавати" (1150 г.) Бхаскара II систематизира събирането с общ знаменател, умножението и делението чрез реципрочна дроб.',
      en: 'In his treatise Lilavati (1150), Bhāskara II systematizes common-denominator addition, multiplication, and division by the reciprocal.',
    },
    historyImage: {
      wikiTitle: 'Bhāskara_II',
      caption: {
        bg: 'Бхаскара II (1114 - 1185), автор на "Лилавати" с класическите правила и задачи за действия с дроби.',
        en: 'Bhāskara II (1114 - 1185), author of the Lilavati containing the classic rules for fraction arithmetic.',
      },
    },
    prerequisites: [
      'mathematics/arithmetic/rational/fractions',
      'mathematics/arithmetic/rational/mixed-numbers-and-fraction-comparison',
      'mathematics/arithmetic/integers/lcm-and-divisibility-rules',
    ],
    next: [
      'mathematics/arithmetic/rational/decimals-and-percentages',
      'mathematics/arithmetic/rational/ratios-and-proportions',
    ],
  },
  bg: {
    title: 'Действия с обикновени дроби: събиране, умножение, деление и части от число',
    history: String.raw`След като умеем да [[mathematics/arithmetic/rational/mixed-numbers-and-fraction-comparison|сравняваме и привеждаме дроби]], идва същинското смятане с тях. Още през **$1150$ г.** индийският математик **Бхаскара II** описва в знаменитата си книга *"Лилавати"* четирите правила, които и днес се учат в $5.$ и $6.$ клас: **общ знаменател** при събиране и изваждане, **числител по числител** при умножение и **обръщане на делителя** (реципрочна дроб) при деление. Тези правила са основата и на [[mathematics/algebra/elementary/factoring-and-rational-expressions|алгебричните дроби]] в по-горните класове.`,
    notation: [
      {
        symbol: String.raw`\frac{a}{b} \pm \frac{c}{d} = \frac{ad \pm bc}{bd}`,
        meaning: String.raw`**Събиране и изваждане**: привеждаме към най-малкия общ знаменател ($\text{НОК}(b, d)$) и събираме или изваждаме числителите.`,
      },
      {
        symbol: String.raw`\frac{a}{b} \cdot \frac{c}{d} = \frac{a \cdot c}{b \cdot d}`,
        meaning: String.raw`**Умножение на дроби**: умножаваме числителите и знаменателите (като първо **съкращаваме на кръст**!).`,
      },
      {
        symbol: String.raw`\frac{a}{b} : \frac{c}{d} = \frac{a}{b} \cdot \frac{d}{c} \quad (c \neq 0)`,
        meaning: String.raw`**Деление на дроби**: умножаваме делимото по **реципрочната** (обърнатата) дроб на делителя.`,
      },
      {
        symbol: String.raw`\frac{p}{q} \text{ от } A = \frac{p}{q} \cdot A`,
        meaning: String.raw`**Част от число**: намира се с умножение, а обратното (цяло число по дадена негова част $B$) се намира с деление: $A = B : \frac{p}{q}$.`,
      },
    ],
    axiomsAndDefinitions: String.raw`Четирите ключови правила за безгрешно смятане с обикновени дроби:`,
    axiomsList: [
      String.raw`**Събиране и изваждане**: никога не събираме знаменателите! Намираме $\text{НОК}$ на знаменателите с помощта на [[mathematics/arithmetic/integers/lcm-and-divisibility-rules|правилата за НОК]], разширяваме всяка дроб с допълнителния ѝ множител и събираме числителите.`,
      String.raw`**Умножение и съкращаване на кръст**: преди да умножим $\frac{a}{b} \cdot \frac{c}{d}$, проверяваме дали $a$ и $d$ или $c$ и $b$ имат общ делител. Така числата остават малки и отговорът излиза веднага несъкратим.`,
      String.raw`**Реципрочна дроб и деление**: две числа са **реципрочни**, ако произведението им е $1$ (например $\frac{3}{4}$ и $\frac{4}{3}$). Делението на дроб е умножение с нейната реципрочна.`,
      String.raw`**Смесени числа**: при умножение и деление смесените числа **задължително** се превръщат първо в неправилни дроби ($2\frac{1}{3} = \frac{7}{3}$).`,
    ],
    theorem: String.raw`**Теорема (Защо делението на дроб е умножение с реципрочната ѝ)**: за произволни дроби $\frac{a}{b}$ и $\frac{c}{d}$ ($b, c, d \neq 0$) е вярно равенството $\frac{a}{b} : \frac{c}{d} = \frac{a}{b} \cdot \frac{d}{c}$.`,
    proof: [
      {
        step: String.raw`**Стъпка 1 (Запис като съставна дроб)**: делението $X : Y$ е дробта $\frac{X}{Y}$.`,
        formula: String.raw`\frac{a}{b} : \frac{c}{d} = \dfrac{\frac{a}{b}}{\frac{c}{d}}`,
        reason: String.raw`Искаме да превърнем знаменателя $\frac{c}{d}$ в единица $1$, за да изчезне двойната дробна черта.`,
      },
      {
        step: String.raw`**Стъпка 2 (Умножение с реципрочната дроб $\frac{d}{c}$)**: умножаваме и горната, и долната част по $\frac{d}{c}$.`,
        formula: String.raw`\dfrac{\frac{a}{b}}{\frac{c}{d}} = \dfrac{\frac{a}{b} \cdot \frac{d}{c}}{\frac{c}{d} \cdot \frac{d}{c}}`,
        reason: String.raw`Понеже $c \neq 0$ и $d \neq 0$, числото $\frac{d}{c}$ е ненулево и стойността на дробта не се променя.`,
      },
      {
        step: String.raw`**Стъпка 3 (Опростяване на знаменателя)**: произведението на две взаимно реципрочни дроби е точно $1$.`,
        formula: String.raw`\frac{c}{d} \cdot \frac{d}{c} = \frac{c \cdot d}{d \cdot c} = 1`,
        reason: String.raw`Числителят и знаменателят долу съвпадат напълно и се съкращават до единица.`,
      },
      {
        step: String.raw`**Стъпка 4 (Заключение)**: делението на $1$ оставя само числителя.`,
        formula: String.raw`\frac{a}{b} : \frac{c}{d} = \frac{a}{b} \cdot \frac{d}{c} = \frac{a \cdot d}{b \cdot c}`,
        reason: String.raw`Правилото "запази първата, смени знака на умножение и обърни втората" следва директно от дефиницията на реципрочна дроб.`,
      },
    ],
    keyProperties: [
      {
        title: 'Най-малък общ знаменател',
        formula: String.raw`\text{НОЗ} = \text{НОК}(b, d)`,
        text: String.raw`Вместо да умножаваш $b \cdot d$ механично, използвай $\text{НОК}(b, d)$, за да избегнеш големи числа.`,
      },
      {
        title: 'Съкращаване на кръст',
        formula: String.raw`\frac{8}{15} \cdot \frac{25}{12} = \frac{2}{3} \cdot \frac{5}{3} = \frac{10}{9}`,
        text: String.raw`Съкращавай общите делители на числителите и знаменателите преди самото умножение.`,
      },
      {
        title: 'Реципрочно число',
        formula: String.raw`\left(\frac{c}{d}\right)^{-1} = \frac{d}{c},\qquad \frac{c}{d} \cdot \frac{d}{c} = 1`,
        text: String.raw`Всяка ненулева дроб има точно една реципрочна дроб, а нулата няма реципрочна.`,
      },
      {
        title: 'Текстови задачи за части от цяло',
        formula: String.raw`B = \frac{p}{q} \cdot A \iff A = B : \frac{p}{q}`,
        text: String.raw`Когато търсиш частта, умножаваш по дробта, а когато възстановяваш цялото от частта, делиш на дробта.`,
      },
    ],
    examples: [
      String.raw`**Събиране с НОК**: пресметни $\frac{5}{6} + \frac{3}{8}$. Тъй като $\text{НОК}(6, 8) = 24$, разширяваме първата дроб с $4$, а втората с $3$: $\frac{5 \cdot 4}{24} + \frac{3 \cdot 3}{24} = \frac{20 + 9}{24} = \frac{29}{24} = 1\frac{5}{24}$.`,
      String.raw`**Умножение със съкращаване на кръст**: пресметни $\frac{8}{15} \cdot \frac{25}{12}$. Съкращаваме $8$ и $12$ на $4$ (остават $2$ и $3$) и $25$ и $15$ на $5$ (остават $5$ и $3$): $\frac{2}{3} \cdot \frac{5}{3} = \frac{10}{9} = 1\frac{1}{9}$.`,
      String.raw`**Част от число и цяло по дадена част**: един турист изминал $\frac{3}{5}$ от маршрута си, което е $18\text{ km}$. Колко е целият маршрут? Понеже $\frac{3}{5}$ от $S$ е $18$, имаме $S = 18 : \frac{3}{5} = 18 \cdot \frac{5}{3} = 6 \cdot 5 = 30\text{ km}$.`,
    ],
    exercises: [
      {
        question: String.raw`Пресметни: $\left(\frac{3}{4} - \frac{1}{6}\right) : \frac{7}{12}$.`,
        solution: String.raw`Първо в скобите: $\text{НОК}(4, 6) = 12$, затова $\frac{3}{4} - \frac{1}{6} = \frac{9 - 2}{12} = \frac{7}{12}$. После делим: $\frac{7}{12} : \frac{7}{12} = \frac{7}{12} \cdot \frac{12}{7} = 1$.`,
      },
      {
        question: String.raw`В една библиотека $\frac{2}{7}$ от книгите са научни, а останалите $450$ книги са художествени. Колко са всички книги в библиотеката?`,
        solution: String.raw`Художествените книги са $1 - \frac{2}{7} = \frac{5}{7}$ от всички книги. Понеже $\frac{5}{7}$ от общия брой са $450$, всички книги са $450 : \frac{5}{7} = 450 \cdot \frac{7}{5} = 90 \cdot 7 = 630$.`,
      },
    ],
  },
  en: {
    title: 'Operations with Fractions: Adding, Multiplying, Dividing & Parts of a Whole',
    history: String.raw`Once we can [[mathematics/arithmetic/rational/mixed-numbers-and-fraction-comparison|compare and convert fractions]], the next cornerstone is computing with them. In **$1150$**, the Indian mathematician **Bhāskara II** organized in his classic *Lilavati* the exact four rules taught in school today: **common denominators** for adding and subtracting, **numerator times numerator** for multiplying, and **multiplying by the reciprocal** for dividing. These same rules later power [[mathematics/algebra/elementary/factoring-and-rational-expressions|rational algebraic expressions]].`,
    notation: [
      {
        symbol: String.raw`\frac{a}{b} \pm \frac{c}{d} = \frac{ad \pm bc}{bd}`,
        meaning: String.raw`**Addition & subtraction**: convert to the least common denominator ($\mathrm{LCM}(b, d)$) and combine numerators.`,
      },
      {
        symbol: String.raw`\frac{a}{b} \cdot \frac{c}{d} = \frac{a \cdot c}{b \cdot d}`,
        meaning: String.raw`**Multiplying fractions**: multiply across (after **cross-canceling** common factors first!).`,
      },
      {
        symbol: String.raw`\frac{a}{b} \div \frac{c}{d} = \frac{a}{b} \cdot \frac{d}{c} \quad (c \neq 0)`,
        meaning: String.raw`**Dividing fractions**: multiply the dividend by the **reciprocal** of the divisor.`,
      },
      {
        symbol: String.raw`\frac{p}{q} \text{ of } A = \frac{p}{q} \cdot A`,
        meaning: String.raw`**Part of a whole**: found by multiplication, while recovering the whole from a given part $B$ uses division: $A = B \div \frac{p}{q}$.`,
      },
    ],
    axiomsAndDefinitions: String.raw`Four core rules for error-free fraction arithmetic:`,
    axiomsList: [
      String.raw`**Addition & subtraction**: never add denominators! Find the $\mathrm{LCM}$ of the denominators using [[mathematics/arithmetic/integers/lcm-and-divisibility-rules|LCM rules]], scale each fraction, then add or subtract numerators.`,
      String.raw`**Multiplication & cross-canceling**: before multiplying $\frac{a}{b} \cdot \frac{c}{d}$, cancel any common factors between $a, d$ or $c, b$ so the result stays small and simplified.`,
      String.raw`**Reciprocals & division**: two numbers are **reciprocals** if their product is $1$ (such as $\frac{3}{4}$ and $\frac{4}{3}$). Dividing by a fraction means multiplying by its reciprocal.`,
      String.raw`**Mixed numbers**: always convert mixed numbers to improper fractions before multiplying or dividing ($2\frac{1}{3} = \frac{7}{3}$).`,
    ],
    theorem: String.raw`**Theorem (Why Dividing by a Fraction Equals Multiplying by Its Reciprocal)**: for any fractions $\frac{a}{b}$ and $\frac{c}{d}$ ($b, c, d \neq 0$), we have $\frac{a}{b} \div \frac{c}{d} = \frac{a}{b} \cdot \frac{d}{c}$.`,
    proof: [
      {
        step: String.raw`**Step 1 (Compound fraction)**: write the quotient $X \div Y$ as $\frac{X}{Y}$.`,
        formula: String.raw`\frac{a}{b} \div \frac{c}{d} = \dfrac{\frac{a}{b}}{\frac{c}{d}}`,
        reason: String.raw`Our goal is to turn the bottom fraction $\frac{c}{d}$ into $1$ so the compound fraction collapses.`,
      },
      {
        step: String.raw`**Step 2 (Scale by $\frac{d}{c}$)**: multiply both numerator and denominator by the reciprocal $\frac{d}{c}$.`,
        formula: String.raw`\dfrac{\frac{a}{b}}{\frac{c}{d}} = \dfrac{\frac{a}{b} \cdot \frac{d}{c}}{\frac{c}{d} \cdot \frac{d}{c}}`,
        reason: String.raw`Since $c \neq 0$ and $d \neq 0$, multiplying top and bottom by $\frac{d}{c}$ preserves the value.`,
      },
      {
        step: String.raw`**Step 3 (Cancel the bottom)**: any nonzero fraction times its reciprocal equals $1$.`,
        formula: String.raw`\frac{c}{d} \cdot \frac{d}{c} = \frac{c \cdot d}{d \cdot c} = 1`,
        reason: String.raw`The bottom simplifies completely to $1$.`,
      },
      {
        step: String.raw`**Step 4 (Conclusion)**: dividing by $1$ leaves the numerator intact.`,
        formula: String.raw`\frac{a}{b} \div \frac{c}{d} = \frac{a}{b} \cdot \frac{d}{c} = \frac{a \cdot d}{b \cdot c}`,
        reason: String.raw`The "keep, flip, multiply" rule follows directly from multiplicative inverses.`,
      },
    ],
    keyProperties: [
      {
        title: 'Least common denominator',
        formula: String.raw`\mathrm{LCD} = \mathrm{LCM}(b, d)`,
        text: String.raw`Use $\mathrm{LCM}(b, d)$ instead of blindly multiplying $b \cdot d$ to keep numerators manageable.`,
      },
      {
        title: 'Cross-canceling before multiplying',
        formula: String.raw`\frac{8}{15} \cdot \frac{25}{12} = \frac{2}{3} \cdot \frac{5}{3} = \frac{10}{9}`,
        text: String.raw`Cancel shared factors between any numerator and denominator prior to multiplying across.`,
      },
      {
        title: 'Multiplicative inverse',
        formula: String.raw`\left(\frac{c}{d}\right)^{-1} = \frac{d}{c},\qquad \frac{c}{d} \cdot \frac{d}{c} = 1`,
        text: String.raw`Every nonzero fraction has a unique reciprocal, while zero has none.`,
      },
      {
        title: 'Part-whole word problems',
        formula: String.raw`B = \frac{p}{q} \cdot A \iff A = B \div \frac{p}{q}`,
        text: String.raw`Multiply to find a fractional part of a whole, and divide to recover the whole from a known part.`,
      },
    ],
    examples: [
      String.raw`**Adding with LCM**: compute $\frac{5}{6} + \frac{3}{8}$. Since $\mathrm{LCM}(6, 8) = 24$, scale by $4$ and $3$: $\frac{20}{24} + \frac{9}{24} = \frac{29}{24} = 1\frac{5}{24}$.`,
      String.raw`**Cross-canceling multiplication**: compute $\frac{8}{15} \cdot \frac{25}{12}$. Divide $8, 12$ by $4$ ($2, 3$) and $25, 15$ by $5$ ($5, 3$): $\frac{2}{3} \cdot \frac{5}{3} = \frac{10}{9} = 1\frac{1}{9}$.`,
      String.raw`**Finding the whole from a part**: a hiker walked $\frac{3}{5}$ of a trail, which is $18\text{ km}$. How long is the whole trail? Since $\frac{3}{5} \cdot S = 18$, we divide: $S = 18 \div \frac{3}{5} = 18 \cdot \frac{5}{3} = 30\text{ km}$.`,
    ],
    exercises: [
      {
        question: String.raw`Evaluate $\left(\frac{3}{4} - \frac{1}{6}\right) \div \frac{7}{12}$.`,
        solution: String.raw`Inside parentheses, $\mathrm{LCM}(4, 6) = 12$, giving $\frac{9 - 2}{12} = \frac{7}{12}$. Then $\frac{7}{12} \div \frac{7}{12} = \frac{7}{12} \cdot \frac{12}{7} = 1$.`,
      },
      {
        question: String.raw`In a library, $\frac{2}{7}$ of the books are science and the remaining $450$ books are fiction. How many books are in the library in total?`,
        solution: String.raw`Fiction accounts for $1 - \frac{2}{7} = \frac{5}{7}$ of all books. Therefore the total is $450 \div \frac{5}{7} = 450 \cdot \frac{7}{5} = 90 \cdot 7 = 630$ books.`,
      },
    ],
  },
  interactive: {
    type: 'fraction-ops-lab',
    title: {
      bg: String.raw`Лаборатория за действия с дроби $\frac{a}{b} \circ \frac{c}{d}$`,
      en: String.raw`Fraction Operations Lab $\frac{a}{b} \circ \frac{c}{d}$`,
    },
    intro: {
      bg: String.raw`Въведи две обикновени дроби и избери действие ($+, -, \cdot, :$), за да видиш стъпка по стъпка общия знаменател, реципрочната дроб, съкращаването и лентовия модел.`,
      en: String.raw`Enter two fractions and choose $+, -, \cdot$, or $\div$ to see the least common denominator, reciprocal step, simplification, and bar model live.`,
    },
  },
};
