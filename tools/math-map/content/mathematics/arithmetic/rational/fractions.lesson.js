// Lesson: Fractions and Rational Numbers (BG + EN, complete rigorous foundation in clear literary prose)
export default {
  meta: {
    id: 'fractions',
    order: 1,
    year: -1650,
    yearLabel: { bg: 'ок. 1650 пр.н.е.', en: 'c. 1650 BCE' },
    figure: { bg: 'Папирусът на Ринд', en: 'Rhind Mathematical Papyrus' },
    timelineNote: {
      bg: 'В Древен Египет папирусът на Ринд събира задачи за справедливо разпределяне на хляб и земя чрез дроби.',
      en: 'In Ancient Egypt, the Rhind Papyrus recorded problems on sharing bread and measuring land using fractions.',
    },
    historyImage: {
      wikiTitle: 'Rhind_Mathematical_Papyrus',
      caption: {
        bg: 'Папирусът на Ринд с египетски задачи за дроби, ок. 1650 пр.н.е.',
        en: 'The Rhind Mathematical Papyrus with Egyptian fraction problems, c. 1650 BCE',
      },
    },
    prerequisites: ['mathematics/arithmetic/natural/addition-and-multiplication'],
    next: [
      'mathematics/arithmetic/rational/decimals-and-percentages',
      'mathematics/arithmetic/integers/divisibility',
    ],
  },
  bg: {
    title: 'Дроби и рационални числа',
    history:
      'Целите числа не стигат, когато трябва да разделим **$3$** хляба по равно между **$4$** души или да измерим дължина, по-малка от един метър. Около **$1650$ г. пр.н.е.** египетският писар Ахмес съставя папируса на Ринд, в който подробно описва пресмятания с части от цялото. Така се раждат **дробите** и разширяването на числата към множеството на **рационалните числа** $\\mathbb{Q}$.',
    notation: [
      {
        symbol: String.raw`\frac{a}{b}`,
        meaning: String.raw`**Обикновена дроб** с **числител** $a$ отгоре (колко части взимаме) и **знаменател** $b$ отдолу (на колко равни части делим цялото).`,
      },
      {
        symbol: String.raw`b \neq 0`,
        meaning: String.raw`Чете се „$b$ **не е равно на нула**“, защото не можем да разделим едно цяло на нула равни части.`,
      },
      {
        symbol: String.raw`\mathbb{Q}`,
        meaning: String.raw`Множеството на всички **рационални числа**, тоест всички числа, които могат да се запишат като дроб $\frac{a}{b}$ с цели $a$ и $b \neq 0$.`,
      },
      {
        symbol: String.raw`\pm`,
        meaning: String.raw`Чете се „**плюс или минус**“ и обединява в една формула двете действия ([[mathematics/arithmetic/natural/addition-and-multiplication|събиране]] и изваждане).`,
      },
      {
        symbol: String.raw`a : b`,
        meaning: String.raw`Деление на $a$ на $b$. При дроби $\frac{a}{b} : \frac{c}{d}$ означава да разделим първата дроб на втората.`,
      },
      {
        symbol: String.raw`\implies`,
        meaning: String.raw`Стрелката се чете „**следователно**“: от твърдението вляво следва твърдението вдясно.`,
      },
    ],
    axiomsAndDefinitions: String.raw`Когато разделим едно цяло на $b$ **равни части** ($b \neq 0$) и вземем $a$ от тях, записваме резултата като **дроб** $\frac{a}{b}$. Числото $a$ се нарича **числител**, а числото $b$ се нарича **знаменател**. Знакът $<$ означава „**по-малко от**“ (както при [[mathematics/arithmetic/natural/counting|естествените числа]]). Основните правила за дробите са:`,
    axiomsList: [
      String.raw`**Знаменателят** $b$ показва на колко равни дяла е разделено цялото и никога не може да бъде **$0$**.`,
      String.raw`**Рационално число** наричаме всяко число, което може да се запише като дроб $\frac{a}{b}$ с [[mathematics/arithmetic/integers/negative-numbers|цели числа]] $a$ и $b \neq 0$. Множеството на всички рационални числа означаваме с $\mathbb{Q}$.`,
      String.raw`Всяко цяло число $n$ също е **рационално**, защото може да се запише като $\frac{n}{1}$.`,
      String.raw`**Основно свойство на дробите**: ако умножим числителя и знаменателя с едно и също ненулево цяло число $k$, стойността на дробта не се променя ($\frac{a}{b} = \frac{a \cdot k}{b \cdot k}$).`,
    ],
    theorem: String.raw`Две дроби $\frac{a}{b}$ и $\frac{c}{d}$ (при $b \neq 0$ и $d \neq 0$) са **равни** тогава и само тогава, когато **произведенията на кръст са равни**: $a \cdot d = b \cdot c$.`,
    proof: [
      {
        step: String.raw`Привеждаме двете дроби към един и същ **общ знаменател** $b \cdot d$.`,
        formula: String.raw`\frac{a}{b} = \frac{a \cdot d}{b \cdot d}, \qquad \frac{c}{d} = \frac{b \cdot c}{b \cdot d}`,
        reason: String.raw`По **основното свойство на дробите** умножаваме числителя и знаменателя на първата дроб с $d$, а на втората с $b$. Така и двете части се измерват с едни и същи по големина дялове $\frac{1}{b \cdot d}$.`,
      },
      {
        step: String.raw`Ако $\frac{a}{b} = \frac{c}{d}$, тогава двете разширени дроби с еднакъв знаменател също са равни.`,
        formula: String.raw`\frac{a \cdot d}{b \cdot d} = \frac{b \cdot c}{b \cdot d} \implies a \cdot d = b \cdot c`,
        reason: String.raw`Щом дяловете са еднакви по големина, двете дроби представят едно и също количество точно когато броят на взетите дялове отгоре е равен.`,
      },
      {
        step: String.raw`Проверяваме и обратната посока: допускаме, че $a \cdot d = b \cdot c$.`,
        formula: String.raw`a \cdot d = b \cdot c \implies \frac{a \cdot d}{b \cdot d} = \frac{b \cdot c}{b \cdot d}`,
        reason: String.raw`Тъй като $b \neq 0$ и $d \neq 0$, произведението $b \cdot d$ не е нула и можем да разделим двете страни на $b \cdot d$.`,
      },
      {
        step: String.raw`Съкращаваме $d$ в лявата дроб и $b$ в дясната дроб.`,
        formula: String.raw`\frac{a}{b} = \frac{c}{d}`,
        reason: String.raw`Така условието $a \cdot d = b \cdot c$ е напълно равносилно на **равенството между двете дроби**.`,
      },
    ],
    keyProperties: [
      {
        title: 'Съкращаване до несъкратим вид',
        formula: String.raw`\frac{a \cdot k}{b \cdot k} = \frac{a}{b} \qquad (k \neq 0)`,
        text: String.raw`Когато разделим числителя и знаменателя на техния [[mathematics/arithmetic/integers/euclidean-algorithm|най-голям общ делител]], получаваме **несъкратим вид** на дробта. Например $\frac{6}{9} = \frac{2}{3}$.`,
      },
      {
        title: 'Събиране и изваждане на дроби',
        formula: String.raw`\frac{a}{b} \pm \frac{c}{d} = \frac{a \cdot d \pm b \cdot c}{b \cdot d}`,
        text: String.raw`За да **съберем или извадим** две дроби, първо ги превръщаме в части с **общ знаменател**, а после събираме или изваждаме числителите им.`,
      },
      {
        title: 'Умножение и деление на дроби',
        formula: String.raw`\frac{a}{b} \cdot \frac{c}{d} = \frac{a \cdot c}{b \cdot d}, \qquad \frac{a}{b} : \frac{c}{d} = \frac{a}{b} \cdot \frac{d}{c} \quad (c \neq 0)`,
        text: String.raw`При **умножение** умножаваме числител с числител и знаменател със знаменател. **Делението** на ненулева дроб е същото като умножение с нейната **реципрочна дроб** $\frac{d}{c}$.`,
      },
      {
        title: 'Плътност на рационалните числа',
        formula: String.raw`x < y \implies x < \frac{x + y}{2} < y`,
        text: String.raw`За разлика от целите числа, между всеки две различни рационални числа винаги има **безброй много** други рационални числа, например тяхното средно аритметично $\frac{x + y}{2}$.`,
      },
    ],
    examples: [
      String.raw`Дробите $\frac{2}{3}$ и $\frac{8}{12}$ са **равни**, защото $2 \cdot 12 = $ **$24$** и $3 \cdot 8 = $ **$24$**. Втората се получава от първата чрез умножение на числителя и знаменателя с **$4$**.`,
      String.raw`За да съберем $\frac{1}{2} + \frac{1}{3}$, привеждаме към общ знаменател **$6$**: получаваме $\frac{3}{6} + \frac{2}{6} =$ **$\frac{5}{6}$**.`,
    ],
    exercises: [
      {
        question: String.raw`Провери чрез правилото за умножение на кръст дали дробите $\frac{3}{4}$ и $\frac{9}{12}$ са равни.`,
        solution: String.raw`Пресмятаме $3 \cdot 12 =$ **$36$** и $4 \cdot 9 =$ **$36$**. Двете произведения са равни, следователно **$\frac{3}{4} = \frac{9}{12}$**.`,
      },
      {
        question: String.raw`Пресметни сбора $\frac{2}{5} + \frac{1}{3}$ и запиши резултата като една дроб.`,
        solution: String.raw`Привеждаме към общ знаменател **$15$**: $\frac{2}{5} + \frac{1}{3} = \frac{6}{15} + \frac{5}{15} =$ **$\frac{11}{15}$**.`,
      },
    ],
  },
  en: {
    title: 'Fractions and Rational Numbers',
    history:
      'Whole numbers are not enough when **$3$** loaves of bread must be shared equally among **$4$** people or when a length is shorter than one unit. Around **$1650$ BCE**, the Egyptian scribe Ahmes compiled the Rhind Mathematical Papyrus, filled with practical calculations using parts of a whole. From this need came **fractions** and the set of **rational numbers** $\\mathbb{Q}$.',
    notation: [
      {
        symbol: String.raw`\frac{a}{b}`,
        meaning: String.raw`A **fraction** with **numerator** $a$ on top (how many parts we take) and **denominator** $b$ on the bottom (how many equal parts make one whole).`,
      },
      {
        symbol: String.raw`b \neq 0`,
        meaning: String.raw`Read as "$b$ **is not equal to zero**", because a whole cannot be split into zero equal parts.`,
      },
      {
        symbol: String.raw`\mathbb{Q}`,
        meaning: String.raw`The set of all **rational numbers**, meaning every number expressible as a fraction $\frac{a}{b}$ with integers $a$ and $b \neq 0$.`,
      },
      {
        symbol: String.raw`\pm`,
        meaning: String.raw`Read as "**plus or minus**", combining [[mathematics/arithmetic/natural/addition-and-multiplication|addition]] and subtraction neatly into one formula.`,
      },
      {
        symbol: String.raw`a : b`,
        meaning: String.raw`Division of $a$ by $b$. With fractions, $\frac{a}{b} : \frac{c}{d}$ divides the first fraction by the second.`,
      },
      {
        symbol: String.raw`\implies`,
        meaning: String.raw`The arrow reads "**therefore**": the statement on the right follows logically from the left.`,
      },
    ],
    axiomsAndDefinitions: String.raw`When a whole is split into $b$ **equal parts** ($b \neq 0$) and we take $a$ of them, we write the **fraction** $\frac{a}{b}$. The top number $a$ is the **numerator** and the bottom number $b$ is the **denominator** (using $<$ for "**less than**" as in [[mathematics/arithmetic/natural/counting|counting numbers]]). The core rules are:`,
    axiomsList: [
      String.raw`The **denominator** $b$ tells how many equal parts form one whole and can never be **$0$**.`,
      String.raw`A **rational number** is any number that can be written as a fraction $\frac{a}{b}$ with [[mathematics/arithmetic/integers/negative-numbers|integers]] $a$ and $b \neq 0$. We denote the set of all rational numbers by $\mathbb{Q}$.`,
      String.raw`Every integer $n$ is also **rational** because it can be written as $\frac{n}{1}$.`,
      String.raw`**Fundamental fraction rule**: multiplying both numerator and denominator by the same nonzero integer $k$ keeps the value unchanged ($\frac{a}{b} = \frac{a \cdot k}{b \cdot k}$).`,
    ],
    theorem: String.raw`Two fractions $\frac{a}{b}$ and $\frac{c}{d}$ (with $b \neq 0$ and $d \neq 0$) are **equal** if and only if their **cross products match**: $a \cdot d = b \cdot c$.`,
    proof: [
      {
        step: String.raw`Rewrite both fractions with the same **common denominator** $b \cdot d$.`,
        formula: String.raw`\frac{a}{b} = \frac{a \cdot d}{b \cdot d}, \qquad \frac{c}{d} = \frac{b \cdot c}{b \cdot d}`,
        reason: String.raw`By the **fundamental fraction rule**, we multiply top and bottom of the first fraction by $d$ and the second by $b$. Now both quantities are measured in identical pieces of size $\frac{1}{b \cdot d}$.`,
      },
      {
        step: String.raw`If $\frac{a}{b} = \frac{c}{d}$, then the two expanded fractions with equal denominators must also be equal.`,
        formula: String.raw`\frac{a \cdot d}{b \cdot d} = \frac{b \cdot c}{b \cdot d} \implies a \cdot d = b \cdot c`,
        reason: String.raw`When two fractions use the exact same piece size, they represent the same amount precisely when they count the same number of pieces on top.`,
      },
      {
        step: String.raw`Now check the reverse direction: suppose $a \cdot d = b \cdot c$.`,
        formula: String.raw`a \cdot d = b \cdot c \implies \frac{a \cdot d}{b \cdot d} = \frac{b \cdot c}{b \cdot d}`,
        reason: String.raw`Because $b \neq 0$ and $d \neq 0$, their product $b \cdot d$ is nonzero, so we may divide both sides by $b \cdot d$.`,
      },
      {
        step: String.raw`Cancel $d$ in the left fraction and $b$ in the right fraction.`,
        formula: String.raw`\frac{a}{b} = \frac{c}{d}`,
        reason: String.raw`Therefore the condition $a \cdot d = b \cdot c$ is completely equivalent to the **equality of the two fractions**.`,
      },
    ],
    keyProperties: [
      {
        title: 'Reducing to lowest terms',
        formula: String.raw`\frac{a \cdot k}{b \cdot k} = \frac{a}{b} \qquad (k \neq 0)`,
        text: String.raw`Dividing numerator and denominator by their [[mathematics/arithmetic/integers/euclidean-algorithm|greatest common divisor]] gives the **lowest terms** of a fraction. For example, $\frac{6}{9} = \frac{2}{3}$.`,
      },
      {
        title: 'Adding and subtracting fractions',
        formula: String.raw`\frac{a}{b} \pm \frac{c}{d} = \frac{a \cdot d \pm b \cdot c}{b \cdot d}`,
        text: String.raw`To **add or subtract** fractions, first express them with a **common denominator**, then add or subtract their numerators.`,
      },
      {
        title: 'Multiplying and dividing fractions',
        formula: String.raw`\frac{a}{b} \cdot \frac{c}{d} = \frac{a \cdot c}{b \cdot d}, \qquad \frac{a}{b} : \frac{c}{d} = \frac{a}{b} \cdot \frac{d}{c} \quad (c \neq 0)`,
        text: String.raw`**Multiply** numerators together and denominators together. **Dividing** by a nonzero fraction is the same as multiplying by its **reciprocal** $\frac{d}{c}$.`,
      },
      {
        title: 'Density of rational numbers',
        formula: String.raw`x < y \implies x < \frac{x + y}{2} < y`,
        text: String.raw`Unlike integers, between any two distinct rational numbers there are **infinitely many** more rational numbers, starting with their midpoint $\frac{x + y}{2}$.`,
      },
    ],
    examples: [
      String.raw`The fractions $\frac{2}{3}$ and $\frac{8}{12}$ are **equal** because $2 \cdot 12 =$ **$24$** and $3 \cdot 8 =$ **$24$**. The second comes from multiplying top and bottom of the first by **$4$**.`,
      String.raw`To add $\frac{1}{2} + \frac{1}{3}$, use the common denominator **$6$**: we get $\frac{3}{6} + \frac{2}{6} =$ **$\frac{5}{6}$**.`,
    ],
    exercises: [
      {
        question: String.raw`Use cross multiplication to check whether $\frac{3}{4}$ and $\frac{9}{12}$ are equal.`,
        solution: String.raw`Compute $3 \cdot 12 =$ **$36$** and $4 \cdot 9 =$ **$36$**. Because the cross products match, **$\frac{3}{4} = \frac{9}{12}$**.`,
      },
      {
        question: String.raw`Compute the sum $\frac{2}{5} + \frac{1}{3}$ as a single fraction.`,
        solution: String.raw`Convert to denominator **$15$**: $\frac{2}{5} + \frac{1}{3} = \frac{6}{15} + \frac{5}{15} =$ **$\frac{11}{15}$**.`,
      },
    ],
  },
  interactive: {
    type: 'fraction-bar',
    title: {
      bg: 'Сравняване и разширяване на дроби',
      en: 'Comparing and scaling fractions',
    },
    intro: {
      bg: String.raw`Избери числител $a$, знаменател $b$ и множител $k$, за да видиш как двете ленти за $\frac{a}{b}$ и $\frac{a \cdot k}{b \cdot k}$ покриват точно една и съща част от цялото.`,
      en: String.raw`Choose numerator $a$, denominator $b$, and scale factor $k$ to see how the bars for $\frac{a}{b}$ and $\frac{a \cdot k}{b \cdot k}$ cover the exact same portion of the whole.`,
    },
  },
};
