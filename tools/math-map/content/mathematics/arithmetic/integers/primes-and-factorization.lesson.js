// Lesson: Prime Numbers and Prime Factorization (BG + EN, rigorous number theory in clear literary prose)
export default {
  meta: {
    id: 'primes-and-factorization',
    order: 2,
    year: -240,
    yearLabel: { bg: 'ок. 240 пр.н.е.', en: 'c. 240 BCE' },
    figure: { bg: 'Ератостен и Евклид', en: 'Eratosthenes and Euclid' },
    timelineNote: {
      bg: 'Евклид доказва, че простите числа нямат край, а Ератостен създава простото сито за тяхното намиране.',
      en: 'Euclid proved that prime numbers never end, and Eratosthenes invented a clean sieve to uncover them.',
    },
    historyImage: {
      wikiTitle: 'Eratosthenes',
      caption: {
        bg: 'Ератостен от Кирена, автор на ситото за прости числа, ок. 240 пр.н.е.',
        en: 'Eratosthenes of Cyrene, creator of the prime sieve, c. 240 BCE',
      },
    },
    prerequisites: ['mathematics/arithmetic/integers/divisibility'],
    next: [],
  },
  bg: {
    title: 'Прости числа и разлагане на множители',
    history:
      'След като описва [[mathematics/arithmetic/integers/divisibility|делимостта]], Евклид открива, че **простите числа** са като неделимите тухлички, от които чрез [[mathematics/arithmetic/natural/addition-and-multiplication|умножение]] се изграждат всички останали цели числа. Около **300 г. пр.н.е.** той дава едно от най-красивите доказателства в историята: **простите числа са безкрайно много**. Няколко десетилетия по-късно, около **240 г. пр.н.е.**, Ератостен в Александрия измисля прочутото сито, с което бързо отделяме простите числа от съставните.',
    notation: [
      {
        symbol: String.raw`p \mid a \text{ и } p \nmid a`,
        meaning: String.raw`Вертикалната черта $\mid$ означава „**дели без остатък**“ (от [[mathematics/arithmetic/integers/divisibility|предишния урок]]), а задрасканата черта $\nmid$ означава „**не дели без остатък**“. Например $3 \mid 12$, но $4 \nmid 6$.`,
      },
      {
        symbol: String.raw`p_1, p_2, \dots, p_k`,
        meaning: String.raw`Подреден списък от числа с поредни номера долу: първо, второ и така до $k$-то просто число.`,
      },
      {
        symbol: String.raw`p_1 \cdot p_2 \cdots p_k`,
        meaning: String.raw`**Произведение** на всички числа от списъка, умножени едно по друго.`,
      },
      {
        symbol: String.raw`q \notin \{p_1, \dots, p_k\}`,
        meaning: String.raw`Задрасканият знак $\notin$ се чете „**не принадлежи на**“ и показва, че числото $q$ не присъства в множеството в къдравите скоби.`,
      },
      {
        symbol: String.raw`\exists`,
        meaning: String.raw`Чете се „**съществува поне един**“. Например $\exists q$ означава, че можем да намерим поне едно такова число $q$.`,
      },
      {
        symbol: String.raw`p^a`,
        meaning: String.raw`**Степен на число**: $p$, умножено само по себе си $a$ пъти. Например $2^2 = 2 \cdot 2 = 4$.`,
      },
      {
        symbol: String.raw`\sqrt{n}`,
        meaning: String.raw`**Корен квадратен** от $n$: неотрицателното число, чийто квадрат е равен на $n$. Например $\sqrt{49} = 7$, защото $7^2 = 49$.`,
      },
      {
        symbol: String.raw`\le,\ \ge,\ \implies`,
        meaning: String.raw`Знакът $\le$ означава „по-малко или равно“, $\ge$ означава „по-голямо или равно“, а стрелката $\implies$ се чете „**следователно**“.`,
      },
    ],
    axiomsAndDefinitions: String.raw`Всяко естествено число, по-голямо от **$1$**, попада в една от **две ясни групи** според своите положителни делители:`,
    axiomsList: [
      String.raw`**Просто число** е цяло число $p > 1$, което има точно **два положителни делителя**: **$1$** и **самото себе си** ($p$). Първите прости числа са **$2, 3, 5, 7, 11, 13$**.`,
      String.raw`**Съставно число** е цяло число $n > 1$, което може да се запише като произведение $n = a \cdot b$ на две цели числа $a$ и $b$, по-големи от $1$.`,
      String.raw`Числото **$1$** не е нито просто, нито съставно, защото има само един положителен делител. Така разлагането на всяко число на прости множители остава единствено.`,
      String.raw`Всяко цяло число $n > 1$ има поне един **прост делител**: най-малкият му делител $q > 1$ не може да се разложи на по-малки множители и затова е просто число.`,
    ],
    theorem: String.raw`**Теорема на Евклид**: простите числа са **безкрайно много**, за всеки краен списък от прости числа $p_1, p_2, \dots, p_k$ съществува ново просто число $q$, което не е в този списък.`,
    proof: [
      {
        step: String.raw`Вземаме произволен краен списък от прости числа $p_1, p_2, \dots, p_k$ и построяваме числото $N$, като ги умножим всички и прибавим **$1$**.`,
        formula: String.raw`N = p_1 \cdot p_2 \cdots p_k + 1`,
        reason: String.raw`Тъй като всяко $p_i \ge 2$, числото $N$ със сигурност е по-голямо от **$1$**.`,
      },
      {
        step: String.raw`Щом $N > 1$, числото $N$ трябва да има поне един **прост делител** $q$.`,
        formula: String.raw`\exists q \text{ просто}: \quad q \mid N`,
        reason: String.raw`Ако самото $N$ е просто, избираме $q = N$. Ако $N$ е съставно, неговият най-малък делител, по-голям от $1$, е просто число $q$.`,
      },
      {
        step: String.raw`Проверяваме дали $q$ може да бъде някое от простите числа $p_i$ в нашия списък.`,
        formula: String.raw`p_i \mid (p_1 \cdot p_2 \cdots p_k) \quad \text{и} \quad p_i \mid N \implies p_i \mid (N - p_1 \cdot p_2 \cdots p_k) \implies p_i \mid 1`,
        reason: String.raw`Ако $p_i$ делеше едновременно произведението $p_1 \cdot p_2 \cdots p_k$ и числото $N$, по [[mathematics/arithmetic/integers/divisibility|теоремата за делимост на разлика]] $p_i$ трябваше да дели тяхната разлика **$1$**. Но $p_i \ge 2$ не може да дели $1$.`,
      },
      {
        step: String.raw`Следователно простият делител $q$ на числото $N$ не съвпада с нито едно число от списъка $p_1, p_2, \dots, p_k$.`,
        formula: String.raw`q \notin \{p_1, p_2, \dots, p_k\}`,
        reason: String.raw`Никой краен списък не може да съдържа всички прости числа, следователно **простите числа са безкрайно много**.`,
      },
    ],
    keyProperties: [
      {
        title: 'Основна теорема на аритметиката',
        formula: String.raw`n = p_1^{a_1} \cdot p_2^{a_2} \cdots p_m^{a_m}`,
        text: String.raw`Всяко цяло число $n > 1$ може да се запише като произведение на прости числа по **един-единствен начин**, ако подредим множителите от най-малкия към най-големия.`,
      },
      {
        title: 'Лема на Евклид за прост делител',
        formula: String.raw`p \mid (a \cdot b) \implies p \mid a \text{ или } p \mid b`,
        text: String.raw`Ако едно просто число $p$ дели произведението $a \cdot b$, то $p$ непременно дели поне едно от двете числа. Това свойство не важи за съставни числа (например $4 \mid 2 \cdot 6$, но $4 \nmid 2$ и $4 \nmid 6$).`,
      },
      {
        title: 'Проверка за просто число до корен квадратен',
        formula: String.raw`n = a \cdot b \text{ и } 1 < a \le b \implies a \le \sqrt{n}`,
        text: String.raw`Ако $n$ е съставно, по-малкият му делител не надхвърля **$\sqrt{n}$**. Затова при проверка дали **$47$** е просто е достатъчно да пробваме простите делители до $6$, тоест само **$2$**, **$3$** и **$5$**.`,
      },
      {
        title: 'Сито на Ератостен',
        formula: String.raw`2p,\ 3p,\ 4p,\ \dots \text{ са съставни за всяко просто } p`,
        text: String.raw`Започваме от **$2$**, оставяме го като просто и задраскваме всички негови кратни. Следващото незадраскано число е **$3$**, задраскваме кратните му и продължаваме до $\sqrt{n}$. Всички останали числа са **прости**.`,
      },
    ],
    examples: [
      String.raw`За списъка **$\{2, 3, 5\}$** числото на Евклид е $N = 2 \cdot 3 \cdot 5 + 1 =$ **$31$**, което е ново просто число. За $\{2, 3, 5, 7, 11, 13\}$ получаваме $N = 30031 =$ **$59 \cdot 509$**, чиито прости делители $59$ и $509$ отново са извън списъка.`,
      String.raw`Числото **$60$** се разлага единствено на прости множители като $60 = 2 \cdot 2 \cdot 3 \cdot 5 =$ **$2^2 \cdot 3 \cdot 5$**.`,
    ],
    exercises: [
      {
        question: String.raw`Разложи числото **$84$** на произведение от прости множители.`,
        solution: String.raw`Делим последователно на най-малките прости делители: $84 = 2 \cdot 42 = 2 \cdot 2 \cdot 21 =$ **$2^2 \cdot 3 \cdot 7$**.`,
      },
      {
        question: String.raw`Просто число ли е **$53$**? Кои прости делители е достатъчно да провериш?`,
        solution: String.raw`Тъй като $7^2 = 49 < 53 < 64 = 8^2$, проверяваме само простите числа до $7$: **$2, 3, 5$ и $7$**. Нито едно от тях не дели $53$ без остатък, следователно **$53$ е просто число**.`,
      },
    ],
  },
  en: {
    title: 'Prime Numbers and Prime Factorization',
    history:
      'Right after organizing [[mathematics/arithmetic/integers/divisibility|divisibility]], Euclid showed that **prime numbers** are the indivisible building blocks from which every whole number is formed by [[mathematics/arithmetic/natural/addition-and-multiplication|multiplication]]. Around **300 BCE** he gave one of the most celebrated proofs in mathematics: **there are infinitely many primes**. A few decades later, around **240 BCE** in Alexandria, Eratosthenes devised his famous sieve to separate primes from composite numbers cleanly.',
    notation: [
      {
        symbol: String.raw`p \mid a \text{ and } p \nmid a`,
        meaning: String.raw`The vertical bar $\mid$ reads "**divides evenly**" (from the [[mathematics/arithmetic/integers/divisibility|previous lesson]]), while the crossed bar $\nmid$ reads "**does not divide evenly**". For instance, $3 \mid 12$, whereas $4 \nmid 6$.`,
      },
      {
        symbol: String.raw`p_1, p_2, \dots, p_k`,
        meaning: String.raw`An indexed list of numbers: the first, second, and so on up to the $k$-th prime number.`,
      },
      {
        symbol: String.raw`p_1 \cdot p_2 \cdots p_k`,
        meaning: String.raw`The **product** obtained by multiplying every number in the list together.`,
      },
      {
        symbol: String.raw`q \notin \{p_1, \dots, p_k\}`,
        meaning: String.raw`The crossed symbol $\notin$ reads "**does not belong to**", showing that $q$ is not inside the set written in curly braces.`,
      },
      {
        symbol: String.raw`\exists`,
        meaning: String.raw`Read as "**there exists at least one**". For example, $\exists q$ means we can find at least one such number $q$.`,
      },
      {
        symbol: String.raw`p^a`,
        meaning: String.raw`A **power**: the number $p$ multiplied by itself $a$ times. For example, $2^2 = 2 \cdot 2 = 4$.`,
      },
      {
        symbol: String.raw`\sqrt{n}`,
        meaning: String.raw`**Square root** of $n$: the nonnegative number whose square equals $n$. For instance, $\sqrt{49} = 7$ because $7^2 = 49$.`,
      },
      {
        symbol: String.raw`\le,\ \ge,\ \implies`,
        meaning: String.raw`Here $\le$ means "less than or equal to", $\ge$ means "greater than or equal to", and $\implies$ reads "**therefore**".`,
      },
    ],
    axiomsAndDefinitions: String.raw`Every whole number greater than **$1$** falls into one of **two clear categories** based on its positive divisors:`,
    axiomsList: [
      String.raw`A **prime number** is an integer $p > 1$ with exactly **two positive divisors**: **$1$** and **itself** ($p$). The first primes are **$2, 3, 5, 7, 11, 13$**.`,
      String.raw`A **composite number** is an integer $n > 1$ that can be written as a product $n = a \cdot b$ of two integers $a$ and $b$ both greater than $1$.`,
      String.raw`The number **$1$** is neither prime nor composite because it has only one positive divisor. Keeping $1$ separate ensures that every prime factorization is unique.`,
      String.raw`Every integer $n > 1$ has at least one **prime divisor**: its smallest divisor $q > 1$ cannot break down further and must therefore be prime.`,
    ],
    theorem: String.raw`**Euclid’s Theorem**: there are **infinitely many prime numbers**, for any finite list of primes $p_1, p_2, \dots, p_k$, there exists a new prime $q$ not in that list.`,
    proof: [
      {
        step: String.raw`Start with any finite list of primes $p_1, p_2, \dots, p_k$ and build the number $N$ by multiplying them all together and adding **$1$**.`,
        formula: String.raw`N = p_1 \cdot p_2 \cdots p_k + 1`,
        reason: String.raw`Because every $p_i \ge 2$, the constructed number $N$ is strictly greater than **$1$**.`,
      },
      {
        step: String.raw`Since $N > 1$, the number $N$ must have at least one **prime divisor** $q$.`,
        formula: String.raw`\exists q \text{ prime}: \quad q \mid N`,
        reason: String.raw`If $N$ itself is prime we take $q = N$. If $N$ is composite, its smallest divisor greater than $1$ is a prime $q$.`,
      },
      {
        step: String.raw`Test whether $q$ could equal any prime $p_i$ already in our list.`,
        formula: String.raw`p_i \mid (p_1 \cdot p_2 \cdots p_k) \quad \text{and} \quad p_i \mid N \implies p_i \mid (N - p_1 \cdot p_2 \cdots p_k) \implies p_i \mid 1`,
        reason: String.raw`If $p_i$ divided both the product $p_1 \cdot p_2 \cdots p_k$ and $N$, then by the [[mathematics/arithmetic/integers/divisibility|divisibility theorem]] for differences it would divide **$1$**. Yet no prime $p_i \ge 2$ can divide $1$.`,
      },
      {
        step: String.raw`Therefore the prime divisor $q$ of $N$ cannot match any prime in the list $p_1, p_2, \dots, p_k$.`,
        formula: String.raw`q \notin \{p_1, p_2, \dots, p_k\}`,
        reason: String.raw`No finite list can ever capture every prime number, so **infinitely many primes** must exist.`,
      },
    ],
    keyProperties: [
      {
        title: 'Fundamental Theorem of Arithmetic',
        formula: String.raw`n = p_1^{a_1} \cdot p_2^{a_2} \cdots p_m^{a_m}`,
        text: String.raw`Every integer $n > 1$ can be written as a product of primes in **exactly one way** once the prime factors are ordered from smallest to largest.`,
      },
      {
        title: 'Euclid’s Lemma for prime divisors',
        formula: String.raw`p \mid (a \cdot b) \implies p \mid a \text{ or } p \mid b`,
        text: String.raw`Whenever a prime $p$ divides a product $a \cdot b$, it must divide at least one of the two factors. Composite numbers do not share this property (for instance $4 \mid 2 \cdot 6$, yet $4 \nmid 2$ and $4 \nmid 6$).`,
      },
      {
        title: 'Checking primes up to the square root',
        formula: String.raw`n = a \cdot b \text{ and } 1 < a \le b \implies a \le \sqrt{n}`,
        text: String.raw`If $n$ is composite, its smaller factor cannot exceed **$\sqrt{n}$**. To test whether **$47$** is prime, we only need to try primes up to $6$, namely **$2$**, **$3$**, and **$5$**.`,
      },
      {
        title: 'Sieve of Eratosthenes',
        formula: String.raw`2p,\ 3p,\ 4p,\ \dots \text{ are composite for every prime } p`,
        text: String.raw`Start with **$2$**, keep it as prime, and cross out all of its multiples. Move to the next unmarked number **$3$**, cross out its multiples, and continue up to $\sqrt{n}$. Every remaining number is **prime**.`,
      },
    ],
    examples: [
      String.raw`For the list **$\{2, 3, 5\}$**, Euclid’s number is $N = 2 \cdot 3 \cdot 5 + 1 =$ **$31$**, a brand-new prime. For $\{2, 3, 5, 7, 11, 13\}$, we get $N = 30031 =$ **$59 \cdot 509$**, whose prime divisors $59$ and $509$ are again outside the list.`,
      String.raw`The number **$60$** breaks down uniquely into prime factors as $60 = 2 \cdot 2 \cdot 3 \cdot 5 =$ **$2^2 \cdot 3 \cdot 5$**.`,
    ],
    exercises: [
      {
        question: String.raw`Write the prime factorization of **$84$**.`,
        solution: String.raw`Divide step by step by the smallest primes: $84 = 2 \cdot 42 = 2 \cdot 2 \cdot 21 =$ **$2^2 \cdot 3 \cdot 7$**.`,
      },
      {
        question: String.raw`Is **$53$** prime? Which prime divisors do you need to check?`,
        solution: String.raw`Since $7^2 = 49 < 53 < 64 = 8^2$, it is enough to check primes up to $7$: **$2, 3, 5$, and $7$**. None divides $53$ evenly, so **$53$ is prime**.`,
      },
    ],
  },
  interactive: {
    type: 'sieve-primes',
    title: {
      bg: 'Сито на Ератостен и разлагане на прости множители',
      en: 'Sieve of Eratosthenes and prime factorization',
    },
    intro: {
      bg: String.raw`Премини стъпка по стъпка през простите числа $2$, $3$, $5$ и $7$, за да отсееш всички съставни числа до $50$, или натисни произволно число от таблицата, за да видиш неговото разлагане на прости множители.`,
      en: String.raw`Step through the primes $2$, $3$, $5$, and $7$ to sieve out all composite numbers up to $50$, or click any number in the grid to inspect its prime factorization.`,
    },
  },
};
