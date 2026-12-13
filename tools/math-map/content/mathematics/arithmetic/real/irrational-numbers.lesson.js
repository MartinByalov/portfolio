// Lesson: Irrational Numbers and sqrt(2) (BG + EN, complete rigorous foundation in clear literary prose)
export default {
  meta: {
    id: 'irrational-numbers',
    order: 1,
    year: -500,
    yearLabel: { bg: 'ок. 500 пр.н.е.', en: 'c. 500 BCE' },
    figure: { bg: 'Хипас от Метапонт', en: 'Hippasus of Metapontum' },
    timelineNote: {
      bg: 'Питагореецът Хипас открива, че диагоналът на квадрат със страна 1 не може да се запише като отношение на две цели числа.',
      en: 'The Pythagorean Hippasus discovers that the diagonal of a unit square cannot be expressed as a ratio of two whole numbers.',
    },
    historyImage: {
      wikiTitle: 'Hippasus',
      caption: {
        bg: 'Диагоналът √2 на единичния квадрат, открит в питагорейската школа около 500 г. пр.н.е.',
        en: 'The diagonal √2 of the unit square, discovered in the Pythagorean school around 500 BCE',
      },
    },
    prerequisites: [
      'mathematics/arithmetic/rational/fractions',
      'mathematics/geometry/euclidean/pythagorean-theorem',
    ],
    next: ['mathematics/arithmetic/real/powers-and-roots'],
  },
  bg: {
    title: 'Ирационални числа и квадратен корен от 2',
    history: String.raw`Питагорейците вярвали, че цялата вселена може да се опише чрез отношения на цели числа, тоест чрез [[mathematics/arithmetic/rational/fractions|обикновени дроби]]. Но около **$500$ г. пр.н.е.** Хипас от Метапонт разгледал най-простата геометрична фигура: квадрат със страна **$1$**. По [[mathematics/geometry/euclidean/pythagorean-theorem|Питагоровата теорема]] диагоналът му има дължина **$\sqrt{2}$**, но тя не съвпада с нито една обикновена дроб. Това откритие разкрива „пролуките“ между рационалните числа и води до множеството на **реалните числа** $\mathbb{R}$.`,
    notation: [
      {
        symbol: String.raw`\sqrt{2}`,
        meaning: String.raw`**Квадратен корен от $2$**: единственото положително число, чийто квадрат е равен на **$2$** ($(\sqrt{2})^2 = 2$).`,
      },
      {
        symbol: String.raw`\mathbb{R}`,
        meaning: String.raw`Множеството на всички **реални числа**: обединението на рационалните и ирационалните числа, което запълва цялата числова ос без пролуки.`,
      },
      {
        symbol: String.raw`\notin`,
        meaning: String.raw`Чете се „**не принадлежи на**“. Записът $\sqrt{2} \notin \mathbb{Q}$ означава, че $\sqrt{2}$ **не е** рационално число.`,
      },
      {
        symbol: String.raw`\gcd(p, q) = 1`,
        meaning: String.raw`[[mathematics/arithmetic/integers/euclidean-algorithm|Най-големият общ делител]] на $p$ и $q$ е **$1$**, тоест дробта $\frac{p}{q}$ е **несъкратима** и няма общ делител, по-голям от $1$.`,
      },
      {
        symbol: String.raw`2 \mid p`,
        meaning: String.raw`Чете се „$2$ [[mathematics/arithmetic/integers/divisibility|дели]] $p$“, тоест $p$ е **четно число** и може да се запише като $p = 2k$ за някое цяло $k$.`,
      },
      {
        symbol: String.raw`\approx`,
        meaning: String.raw`Знак за **приблизително равенство**, например $\sqrt{2} \approx 1.4142$.`,
      },
    ],
    axiomsAndDefinitions: String.raw`Рационалните числа са гъсто подредени по числовата ос, но **не я покриват изцяло**. За да опишем всяка възможна дължина, въвеждаме **ирационалните** и **реалните числа**:`,
    axiomsList: [
      String.raw`За всяко неотрицателно число $a \ge 0$ **квадратният корен** $\sqrt{a}$ е единственото неотрицателно число $x$, за което $x^2 = a$.`,
      String.raw`**Ирационално число** е реално число, което **не може** да се запише като обикновена дроб $\frac{p}{q}$ с цели числа $p$ и $q \neq 0$.`,
      String.raw`Всяка дроб може да се съкрати до **несъкратим вид** $\frac{p}{q}$, при който числителят и знаменателят нямат общ делител, по-голям от **$1$** ($\gcd(p, q) = 1$).`,
      String.raw`Множеството на **реалните числа** $\mathbb{R}$ се състои от всички рационални и всички ирационални числа. На всяка точка от числовата ос съответства **точно едно** реално число.`,
    ],
    theorem: String.raw`Числото **$\sqrt{2}$ е ирационално**: не съществуват цели числа $p$ и $q \neq 0$, за които $\sqrt{2} = \frac{p}{q}$.`,
    proof: [
      {
        step: String.raw`Допускаме противното: нека $\sqrt{2}$ е рационално число, записано като напълно съкратена дроб $\frac{p}{q}$ с $\gcd(p, q) = 1$.`,
        formula: String.raw`\sqrt{2} = \frac{p}{q}, \qquad \gcd(p, q) = 1`,
        reason: String.raw`Това е **доказателство чрез допускане на противното**. Ако такова представяне съществува, винаги можем предварително да съкратим всички общи делители на $p$ и $q$.`,
      },
      {
        step: String.raw`Повдигаме двете страни на квадрат и умножаваме по $q^2$.`,
        formula: String.raw`2 = \frac{p^2}{q^2} \implies p^2 = 2 \cdot q^2`,
        reason: String.raw`Дясната страна $2 \cdot q^2$ е **четно число**, затова $p^2$ също е четно. Понеже квадратът на нечетно число винаги е нечетен, самото $p$ трябва да е **четно**: $2 \mid p$.`,
      },
      {
        step: String.raw`Записваме $p = 2k$ за някое цяло число $k$ и заместваме в равенството $p^2 = 2q^2$.`,
        formula: String.raw`(2k)^2 = 2q^2 \implies 4k^2 = 2q^2 \implies q^2 = 2k^2`,
        reason: String.raw`След деление на $2$ виждаме, че $q^2$ също е **четно число**. По същата причина и самото $q$ трябва да е **четно**: $2 \mid q$.`,
      },
      {
        step: String.raw`Получихме, че и $p$, и $q$ се делят на $2$, което **противоречи** на условието $\gcd(p, q) = 1$.`,
        formula: String.raw`2 \mid p \text{ и } 2 \mid q \implies \gcd(p, q) \ge 2 \quad (\text{противоречие})`,
        reason: String.raw`Началната предпоставка води до невъзможно противоречие, затова е невярна. Следователно **$\sqrt{2} \notin \mathbb{Q}$**.`,
      },
    ],
    keyProperties: [
      {
        title: 'Безкраен непериодичен десетичен запис',
        formula: String.raw`\sqrt{2} = 1.41421356237\dots`,
        text: String.raw`За разлика от [[mathematics/arithmetic/rational/decimals-and-percentages|рационалните числа]], десетичните цифри на всяко ирационално число продължават **безкрайно** и никога не образуват повтарящ се период.`,
      },
      {
        title: 'Целочислената разлика никога не е нула',
        formula: String.raw`p^2 - 2q^2 \neq 0 \qquad (\forall p, q \in \mathbb{Z}, \quad q \neq 0)`,
        text: String.raw`Знакът $\forall$ означава „за всяко“. Дори отлични дробни приближения като $\frac{7}{5}$ ($49 - 50 = -1$) или $\frac{99}{70}$ ($9801 - 9800 = 1$) винаги остават на целочислено разстояние **поне $1$** от $p^2 = 2q^2$.`,
      },
      {
        title: 'Верига на числовите множества',
        formula: String.raw`\mathbb{N} \subset \mathbb{Z} \subset \mathbb{Q} \subset \mathbb{R}`,
        text: String.raw`Знакът $\subset$ означава „е подмножество на“: всяко [[mathematics/arithmetic/natural/counting|естествено число]] е [[mathematics/arithmetic/integers/negative-numbers|цяло]], всяко цяло е рационално, а всяко рационално е реално число. Ирационалните числа запълват останалите точки на правата.`,
      },
      {
        title: 'Други известни ирационални числа',
        formula: String.raw`\sqrt{3}, \quad \sqrt{5}, \quad \pi \approx 3.14159\dots, \quad e \approx 2.71828\dots`,
        text: String.raw`По същия начин се доказва, че $\sqrt{p}$ е ирационално за всяко [[mathematics/arithmetic/integers/primes-and-factorization|просто число]] $p$, а числата **$\pi$** и **$e$** също не могат да се запишат като обикновена дроб.`,
      },
    ],
    examples: [
      String.raw`Дробта $\frac{17}{12} \approx 1.4167$ е близо до $\sqrt{2}$, но проверката дава $17^2 =$ **$289$** и $2 \cdot 12^2 =$ **$288$**, тоест разликата е **$1$**, а не $0$.`,
      String.raw`Диагоналът на квадрат със страна **$1$ м** е точно **$\sqrt{2}$ м**, което на практика закръгляме до **$1.414$ м**, но точната му стойност не е обикновена дроб.`,
    ],
    exercises: [
      {
        question: String.raw`Провери коя от дробите $\frac{7}{5}$ и $\frac{10}{7}$ е по-близо до $\sqrt{2}$, като сравниш $p^2$ и $2q^2$.`,
        solution: String.raw`За $\frac{7}{5}$ имаме $7^2 = 49$ и $2 \cdot 5^2 = 50$ ($1.400$). За $\frac{10}{7}$ имаме $10^2 = 100$ и $2 \cdot 7^2 = 98$ ($\approx 1.4286$). Тъй като $|1.4 - 1.4142| \approx 0.0142$ и $|1.4286 - 1.4142| \approx 0.0144$, дробта **$\frac{7}{5}$** е леко по-близо.`,
      },
      {
        question: String.raw`Обясни накратко защо $\sqrt{9}$ е рационално число, а $\sqrt{3}$ е ирационално.`,
        solution: String.raw`Имаме $\sqrt{9} =$ **$3 = \frac{3}{1}$**, което е обикновена дроб (**рационално**). За $\sqrt{3} = \frac{p}{q}$ получаваме $p^2 = 3q^2$, откъдето $3$ дели и $p$, и $q$, в противоречие с $\gcd(p, q) = 1$, следователно **$\sqrt{3}$ е ирационално**.`,
      },
    ],
  },
  en: {
    title: 'Irrational Numbers and the Square Root of 2',
    history: String.raw`The Pythagoreans believed that everything in the universe could be expressed as ratios of whole numbers, meaning [[mathematics/arithmetic/rational/fractions|common fractions]]. Yet around **$500$ BCE**, Hippasus of Metapontum examined the simplest shape of all: a square of side **$1$**. By the [[mathematics/geometry/euclidean/pythagorean-theorem|Pythagorean theorem]], its diagonal has length **$\sqrt{2}$**, which matches no fraction at all. That discovery revealed gaps along the rational number line and opened the door to the **real numbers** $\mathbb{R}$.`,
    notation: [
      {
        symbol: String.raw`\sqrt{2}`,
        meaning: String.raw`The **square root of $2$**: the unique positive number whose square equals **$2$** ($(\sqrt{2})^2 = 2$).`,
      },
      {
        symbol: String.raw`\mathbb{R}`,
        meaning: String.raw`The set of all **real numbers**, combining rational and irrational numbers to fill the entire number line with no gaps.`,
      },
      {
        symbol: String.raw`\notin`,
        meaning: String.raw`Read as "**is not an element of**". Writing $\sqrt{2} \notin \mathbb{Q}$ states that $\sqrt{2}$ is **not** rational.`,
      },
      {
        symbol: String.raw`\gcd(p, q) = 1`,
        meaning: String.raw`The [[mathematics/arithmetic/integers/euclidean-algorithm|greatest common divisor]] of $p$ and $q$ is **$1$**, meaning the fraction $\frac{p}{q}$ is **fully reduced**.`,
      },
      {
        symbol: String.raw`2 \mid p`,
        meaning: String.raw`Read as "$2$ [[mathematics/arithmetic/integers/divisibility|divides]] $p$", meaning $p$ is an **even integer** and can be written as $p = 2k$ for some integer $k$.`,
      },
      {
        symbol: String.raw`\approx`,
        meaning: String.raw`**Approximately equal to**, for example $\sqrt{2} \approx 1.4142$.`,
      },
    ],
    axiomsAndDefinitions: String.raw`Rational numbers sit densely along the number line, yet they **still leave holes**. To measure every geometric length cleanly, we introduce **irrational** and **real numbers**:`,
    axiomsList: [
      String.raw`For every nonnegative number $a \ge 0$, the **square root** $\sqrt{a}$ is the unique nonnegative number $x$ satisfying $x^2 = a$.`,
      String.raw`An **irrational number** is a real number that **cannot** be written as a fraction $\frac{p}{q}$ with integers $p$ and $q \neq 0$.`,
      String.raw`Every fraction can be reduced to **lowest terms** $\frac{p}{q}$, where numerator and denominator share no common factor greater than **$1$** ($\gcd(p, q) = 1$).`,
      String.raw`The set of **real numbers** $\mathbb{R}$ consists of all rational and irrational numbers together. Every point on the number line corresponds to **exactly one** real number.`,
    ],
    theorem: String.raw`The number **$\sqrt{2}$ is irrational**: there exist no integers $p$ and $q \neq 0$ such that $\sqrt{2} = \frac{p}{q}$.`,
    proof: [
      {
        step: String.raw`Suppose the opposite: assume $\sqrt{2}$ is rational and write it as a reduced fraction $\frac{p}{q}$ with $\gcd(p, q) = 1$.`,
        formula: String.raw`\sqrt{2} = \frac{p}{q}, \qquad \gcd(p, q) = 1`,
        reason: String.raw`This is a **proof by contradiction**. If any fractional representation exists, we can cancel all common factors beforehand.`,
      },
      {
        step: String.raw`Square both sides and multiply by $q^2$.`,
        formula: String.raw`2 = \frac{p^2}{q^2} \implies p^2 = 2 \cdot q^2`,
        reason: String.raw`The right side $2 \cdot q^2$ is **even**, so $p^2$ must be even. Since an odd number squared is always odd, $p$ itself must be **even**: $2 \mid p$.`,
      },
      {
        step: String.raw`Write $p = 2k$ for some integer $k$ and substitute into $p^2 = 2q^2$.`,
        formula: String.raw`(2k)^2 = 2q^2 \implies 4k^2 = 2q^2 \implies q^2 = 2k^2`,
        reason: String.raw`Dividing both sides by $2$ shows that $q^2$ is also **even**. By the same parity argument, $q$ must be **even** as well: $2 \mid q$.`,
      },
      {
        step: String.raw`Both $p$ and $q$ are divisible by $2$, **contradicting** the assumption that $\gcd(p, q) = 1$.`,
        formula: String.raw`2 \mid p \text{ and } 2 \mid q \implies \gcd(p, q) \ge 2 \quad (\text{contradiction})`,
        reason: String.raw`Our assumption produced an impossible contradiction, so it cannot hold. Therefore **$\sqrt{2} \notin \mathbb{Q}$**.`,
      },
    ],
    keyProperties: [
      {
        title: 'Infinite non-repeating decimal',
        formula: String.raw`\sqrt{2} = 1.41421356237\dots`,
        text: String.raw`Unlike [[mathematics/arithmetic/rational/decimals-and-percentages|rational numbers]], the decimal digits of an irrational number continue **forever** without ever locking into a repeating cycle.`,
      },
      {
        title: 'The integer gap is never zero',
        formula: String.raw`p^2 - 2q^2 \neq 0 \qquad (\forall p, q \in \mathbb{Z}, \quad q \neq 0)`,
        text: String.raw`The symbol $\forall$ means "for all". Even remarkably sharp rational approximations like $\frac{7}{5}$ ($49 - 50 = -1$) or $\frac{99}{70}$ ($9801 - 9800 = 1$) always miss $p^2 = 2q^2$ by **at least $1$**.`,
      },
      {
        title: 'Nested chain of number systems',
        formula: String.raw`\mathbb{N} \subset \mathbb{Z} \subset \mathbb{Q} \subset \mathbb{R}`,
        text: String.raw`The sign $\subset$ means "is a subset of": every [[mathematics/arithmetic/natural/counting|natural number]] is an [[mathematics/arithmetic/integers/negative-numbers|integer]], every integer is rational, and every rational is real. Irrational numbers fill the remaining points of the line.`,
      },
      {
        title: 'Other famous irrational numbers',
        formula: String.raw`\sqrt{3}, \quad \sqrt{5}, \quad \pi \approx 3.14159\dots, \quad e \approx 2.71828\dots`,
        text: String.raw`The same proof shows $\sqrt{p}$ is irrational for every [[mathematics/arithmetic/integers/primes-and-factorization|prime]] $p$, while constants like **$\pi$** and **$e$** also cannot be written as fractions.`,
      },
    ],
    examples: [
      String.raw`The fraction $\frac{17}{12} \approx 1.4167$ sits very close to $\sqrt{2}$, yet $17^2 =$ **$289$** while $2 \cdot 12^2 =$ **$288$**, leaving a gap of **$1$** instead of $0$.`,
      String.raw`The diagonal of a **$1\text{ m}$** square is exactly **$\sqrt{2}\text{ m}$**. We may round it to **$1.414\text{ m}$** in carpentry, but its exact value matches no fraction.`,
    ],
    exercises: [
      {
        question: String.raw`Check which of $\frac{7}{5}$ and $\frac{10}{7}$ lies closer to $\sqrt{2}$ by comparing $p^2$ and $2q^2$.`,
        solution: String.raw`For $\frac{7}{5}$ we have $49$ vs $50$ ($1.400$). For $\frac{10}{7}$ we have $100$ vs $98$ ($\approx 1.4286$). Since $|1.4 - 1.4142| \approx 0.0142$ and $|1.4286 - 1.4142| \approx 0.0144$, **$\frac{7}{5}$** is slightly closer.`,
      },
      {
        question: String.raw`Explain briefly why $\sqrt{9}$ is rational whereas $\sqrt{3}$ is irrational.`,
        solution: String.raw`We have $\sqrt{9} =$ **$3 = \frac{3}{1}$**, which is a fraction (**rational**). Assuming $\sqrt{3} = \frac{p}{q}$ yields $p^2 = 3q^2$, forcing $3$ to divide both $p$ and $q$ in contradiction to $\gcd(p, q) = 1$, so **$\sqrt{3}$ is irrational**.`,
      },
    ],
  },
  interactive: {
    type: 'sqrt2-approximator',
    title: {
      bg: 'Колко близо може да стигне дробта p/q до корен от 2',
      en: 'How close can a fraction p/q get to the square root of 2',
    },
    intro: {
      bg: String.raw`Изпробвай цели числа $p$ и $q$ или известните приближения, за да видиш как $\frac{p}{q}$ се доближава до $\sqrt{2}$, докато целочислената разлика $p^2 - 2q^2$ никога не достига $0$.`,
      en: String.raw`Try whole numbers $p$ and $q$ or the classic rational approximations to see $\frac{p}{q}$ close in on $\sqrt{2}$ while the integer gap $p^2 - 2q^2$ never reaches $0$.`,
    },
  },
};
