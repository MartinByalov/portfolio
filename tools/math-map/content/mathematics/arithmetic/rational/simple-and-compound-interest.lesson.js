// Lesson: Simple & Compound Interest (Financial Arithmetic) — BG + EN
export default {
  meta: {
    id: 'simple-and-compound-interest',
    order: 4.5,
    year: 1494,
    yearLabel: { bg: '1494 г.', en: '1494' },
    figure: { bg: 'Лука Пачоли', en: 'Luca Pacioli' },
    timelineNote: {
      bg: 'Лука Пачоли публикува „Summa de arithmetica“ във Венеция, където систематизира лихвените сметки и прочутото „правило на 72“ за удвояване на капитал.',
      en: 'Luca Pacioli publishes “Summa de arithmetica” in Venice, codifying interest calculations and the famous Rule of 72 for doubling capital.',
    },
    historyImage: {
      wikiTitle: 'Luca_Pacioli',
      caption: {
        bg: 'Лука Пачоли (1447 - 1517), ренесансов математик и автор на „Summa de arithmetica“ (1494).',
        en: 'Luca Pacioli (1447 - 1517), Renaissance mathematician and author of “Summa de arithmetica” (1494).',
      },
    },
    prerequisites: [
      'mathematics/arithmetic/rational/percentages-and-means',
      'mathematics/arithmetic/real/powers-and-roots',
    ],
    next: ['mathematics/algebra/elementary/sequences-and-progressions'],
  },
  bg: {
    title: 'Проста и сложна лихва (финансова аритметика)',
    history: String.raw`Още във Вавилон и ренесансова Венеция търговците са изчислявали как парите растат във времето чрез [[mathematics/arithmetic/rational/percentages-and-means|проценти]]. През **$1494$ г.** италианският математик **Лука Пачоли** (сътрудник на Леонардо да Винчи) издава „Summa de arithmetica“, в която описва двойното счетоводство, лихвените таблици и прочутото **правило на $72$** за времето на удвояване. Ключовата разлика в училищната финансова математика е между **простата лихва** (линеен растеж само върху началния капитал) и **сложната лихва** (експоненциален растеж с „лихва върху лихвата“).`,
    notation: [
      {
        symbol: String.raw`P \text{ (или } K_0\text{)}`,
        meaning: String.raw`**Начален капитал (главница)**: сумата, която се влага или заема в началото ($n = 0$).`,
      },
      {
        symbol: String.raw`r = \frac{p}{100}`,
        meaning: String.raw`**Лихвен процент като десетично число**: при $p = 8\%$ годишно имаме $r = 0.08$.`,
      },
      {
        symbol: String.raw`S_n = P(1 + r \cdot n)`,
        meaning: String.raw`**Проста лихва**: сумата след $n$ периода, когато лихвата се начислява само върху началния капитал $P$.`,
      },
      {
        symbol: String.raw`C_n = P(1 + r)^n`,
        meaning: String.raw`**Сложна лихва (капитализация)**: сумата след $n$ периода, когато всяка нова лихва се прибавя към капитала.`,
      },
    ],
    axiomsAndDefinitions: String.raw`Финансовите пресмятания стъпват на множителя на промяна $(1 \pm r)$ и на разликата между аритметичен и геометричен растеж:`,
    axiomsList: [
      String.raw`**Множител при процентна промяна**: увеличение с $p\%$ умножава сумата по **$(1 + \frac{p}{100})$**, а намаление с $p\%$ я умножава по **$(1 - \frac{p}{100})$**.`,
      String.raw`**Проста лихва (линеен модел)**: за всеки период се добавя една и съща сума $I_1 = P \cdot r$, затова общата лихва е **$I = P \cdot r \cdot n$**.`,
      String.raw`**Сложна лихва (геометричен модел)**: в края на всеки период капиталът се умножава по **$(1 + r)$**, образувайки [[mathematics/algebra/elementary/sequences-and-progressions|геометрична прогресия]].`,
      String.raw`**Последователни проценти**: увеличение с $p\%$ и после намаление с $p\%$ не връща началната сума, а дава **$(1 + r)(1 - r) = 1 - r^2 < 1$**.`,
    ],
    theorem: String.raw`**Теорема за сложната лихва и предимството пред простата лихва**: при начален капитал $P > 0$ и годишен лихвен процент $r > 0$ сумата след $n$ години със сложна лихва е $C_n = P(1 + r)^n$, като за всяко $n \ge 2$ е изпълнено строго $C_n > S_n = P(1 + rn)$.`,
    proof: [
      {
        step: String.raw`**Стъпка 1 (Първа година)**: след $1$ период простата и сложната лихва съвпадат точно.`,
        formula: String.raw`C_1 = P + P \cdot r = P(1 + r) = S_1`,
        reason: String.raw`В края на първата година все още няма натрупана предишна лихва, върху която да се начислява нова.`,
      },
      {
        step: String.raw`**Стъпка 2 (Втора година и „лихва върху лихвата“)**: през втория период лихвата $r$ се начислява върху цялата сума $C_1$.`,
        formula: String.raw`C_2 = C_1(1 + r) = P(1 + r)^2 = P(1 + 2r + r^2) = S_2 + P r^2`,
        reason: String.raw`Понеже $P r^2 > 0$, сложната лихва изпреварва простата точно с лихвата върху лихвата от първата година.`,
      },
      {
        step: String.raw`**Стъпка 3 (Обобщение за $n$ периода)**: повтарянето на умножението по $(1 + r)$ точно $n$ пъти дава степента.`,
        formula: String.raw`C_n = C_{n-1}(1 + r) = P \cdot \underbrace{(1 + r)(1 + r)\cdots(1 + r)}_{n} = P(1 + r)^n`,
        reason: String.raw`Това е общият член на геометрична прогресия с частно $q = 1 + r$.`,
      },
      {
        step: String.raw`**Стъпка 4 (Неравенство на Бернули за $n \ge 2$)**: по формулата за бинома всички допълнителни членове са положителни.`,
        formula: String.raw`(1 + r)^n = 1 + nr + \binom{n}{2}r^2 + \dots + r^n > 1 + nr \implies C_n > S_n`,
        reason: String.raw`С нарастването на $n$ разликата $C_n - S_n$ расте лавинообразно, защото всяка нова лихва също започва да печели лихва.`,
      },
    ],
    keyProperties: [
      {
        title: 'Правило на 72 (бързо удвояване)',
        formula: String.raw`n_{\text{удвояване}} \approx \frac{72}{p}`,
        text: String.raw`При сложна лихва $p\%$ годишно капиталът се удвоява приблизително за $\frac{72}{p}$ години (при $8\%$ за около $9$ години, а при проста лихва трябват $12.5$ години).`,
      },
      {
        title: 'Последователно +p% и −p%',
        formula: String.raw`P(1 + r)(1 - r) = P(1 - r^2) < P`,
        text: String.raw`Ако стока поскъпне с $20\%$ и после поевтинее с $20\%$, новата цена е $1.2 \cdot 0.8 = 0.96$ от старата (с $4\%$ по-ниска!).`,
      },
      {
        title: 'Намиране на начална сума (дисконтиране)',
        formula: String.raw`P = \frac{C_n}{(1 + r)^n}`,
        text: String.raw`Позволява да пресметнем колко трябва да вложим днес, за да получим желаната сума $C_n$ след $n$ години.`,
      },
      {
        title: 'Начисляване m пъти годишно',
        formula: String.raw`C_n = P\left(1 + \frac{r}{m}\right)^{m \cdot n}`,
        text: String.raw`По-честата капитализация (напр. месечно при $m = 12$) води до малко по-висок краен капитал при същия номинален процент $r$.`,
      },
    ],
    examples: [
      String.raw`**Сравнение на проста и сложна лихва**: влагаме $P = 1000\text{ лв.}$ при $10\%$ годишно ($r = 0.1$) за $3$ години. При **проста лихва**: $S_3 = 1000(1 + 0.1 \cdot 3) =$ **$1300\text{ лв.}$** При **сложна лихва**: $C_3 = 1000 \cdot 1.1^3 = 1000 \cdot 1.331 =$ **$1331\text{ лв.}$** (с $31\text{ лв.}$ повече).`,
      String.raw`**Двойно намаление на цена**: яке за $200\text{ лв.}$ е намалено с $20\%$, а след това с още $10\%$. Новата цена НЕ е с $30\%$ по-ниска, а $200 \cdot 0.8 \cdot 0.9 = 200 \cdot 0.72 =$ **$144\text{ лв.}$** (реално общо намаление от $28\%$).`,
    ],
    exercises: [
      {
        question: String.raw`Влог от $2000\text{ лв.}$ е оставен в банка за $2$ години при $5\%$ годишна сложна лихва. Колко лева ще има по сметката в края на втората година и колко е спечелената лихва?`,
        solution: String.raw`Прилагаме $C_2 = 2000 \cdot (1 + 0.05)^2 = 2000 \cdot 1.1025 =$ **$2205\text{ лв.}$** Спечелената лихва е $2205 - 2000 =$ **$205\text{ лв.}$** (с $5\text{ лв.}$ повече от простата лихва $200\text{ лв.}$).`,
      },
      {
        question: String.raw`Цена на билет се увеличава с $25\%$, а по-късно се намалява с $20\%$. Как се е променила крайната цена спрямо първоначалната?`,
        solution: String.raw`Умножаваме множителите: $(1 + 0.25)(1 - 0.20) = 1.25 \cdot 0.80 = 1.00$. Крайната цена е **точно равна на първоначалната** ($0\%$ промяна).`,
      },
    ],
  },
  en: {
    title: 'Simple & Compound Interest (Financial Arithmetic)',
    history: String.raw`From ancient Babylon to Renaissance Venice, merchants relied on [[mathematics/arithmetic/rational/percentages-and-means|percentages]] to track how money grows over time. In **$1494$**, Italian mathematician **Luca Pacioli** (a collaborator of Leonardo da Vinci) published “Summa de arithmetica”, codifying double-entry bookkeeping, interest tables, and the famous **Rule of $72$** for estimating doubling times. The core distinction in school financial math is between **simple interest** (linear growth on the original principal only) and **compound interest** (exponential growth earning “interest on interest”).`,
    notation: [
      {
        symbol: String.raw`P`,
        meaning: String.raw`**Principal**: the starting amount of money invested or borrowed at $n = 0$.`,
      },
      {
        symbol: String.raw`r = \frac{p}{100}`,
        meaning: String.raw`**Interest rate as a decimal**: an annual rate of $p = 8\%$ corresponds to $r = 0.08$.`,
      },
      {
        symbol: String.raw`S_n = P(1 + r \cdot n)`,
        meaning: String.raw`**Simple interest balance**: total after $n$ periods when interest is paid strictly on $P$.`,
      },
      {
        symbol: String.raw`C_n = P(1 + r)^n`,
        meaning: String.raw`**Compound interest balance**: total after $n$ periods when each period’s interest is added back to the balance.`,
      },
    ],
    axiomsAndDefinitions: String.raw`Financial arithmetic rests on percentage growth multipliers $(1 \pm r)$ and the contrast between linear and geometric growth:`,
    axiomsList: [
      String.raw`**Percentage multiplier**: increasing by $p\%$ multiplies by **$(1 + \frac{p}{100})$**, and decreasing by $p\%$ multiplies by **$(1 - \frac{p}{100})$**.`,
      String.raw`**Simple interest (linear model)**: adds the exact same amount $I_1 = P \cdot r$ every period, giving total interest **$I = P \cdot r \cdot n$**.`,
      String.raw`**Compound interest (geometric model)**: multiplies the balance by **$(1 + r)$** every period, forming a [[mathematics/algebra/elementary/sequences-and-progressions|geometric progression]].`,
      String.raw`**Successive percentage changes**: raising by $p\%$ then cutting by $p\%$ never returns to $P$, yielding **$(1 + r)(1 - r) = 1 - r^2 < 1$**.`,
    ],
    theorem: String.raw`**Compound Interest Theorem**: for principal $P > 0$ and rate $r > 0$, the balance after $n$ compounding periods is $C_n = P(1 + r)^n$, and for every integer $n \ge 2$ it strictly exceeds simple interest: $C_n > S_n = P(1 + rn)$.`,
    proof: [
      {
        step: String.raw`**Step 1 (First period)**: after $1$ period, simple and compound balances are identical.`,
        formula: String.raw`C_1 = P + P \cdot r = P(1 + r) = S_1`,
        reason: String.raw`During the first period there is no prior interest yet to compound.`,
      },
      {
        step: String.raw`**Step 2 (Second period & “interest on interest”)**: in period $2$, interest rate $r$ applies to the entire balance $C_1$.`,
        formula: String.raw`C_2 = C_1(1 + r) = P(1 + r)^2 = P(1 + 2r + r^2) = S_2 + P r^2`,
        reason: String.raw`Since $P r^2 > 0$, compound interest pulls ahead by exactly the interest earned on the first year’s interest.`,
      },
      {
        step: String.raw`**Step 3 (General formula for $n$ periods)**: multiplying by $(1 + r)$ repeated $n$ times yields the $n$-th power.`,
        formula: String.raw`C_n = C_{n-1}(1 + r) = P \cdot \underbrace{(1 + r)(1 + r)\cdots(1 + r)}_{n} = P(1 + r)^n`,
        reason: String.raw`This is the $n$-th term of a geometric sequence with ratio $q = 1 + r$.`,
      },
      {
        step: String.raw`**Step 4 (Bernoulli’s inequality for $n \ge 2$)**: expanding the binomial shows every higher term is strictly positive.`,
        formula: String.raw`(1 + r)^n = 1 + nr + \binom{n}{2}r^2 + \dots + r^n > 1 + nr \implies C_n > S_n`,
        reason: String.raw`As $n$ increases, the gap $C_n - S_n$ accelerates because accumulated interest keeps generating new interest.`,
      },
    ],
    keyProperties: [
      {
        title: 'Rule of 72 (fast doubling estimate)',
        formula: String.raw`n_{\text{double}} \approx \frac{72}{p}`,
        text: String.raw`At $p\%$ annual compound interest, money doubles in roughly $\frac{72}{p}$ years (about $9$ years at $8\%$, compared to $12.5$ years with simple interest).`,
      },
      {
        title: 'Successive +p% and −p% trap',
        formula: String.raw`P(1 + r)(1 - r) = P(1 - r^2) < P`,
        text: String.raw`A $20\%$ increase followed by a $20\%$ discount multiplies by $1.2 \cdot 0.8 = 0.96$, ending $4\%$ below the original price.`,
      },
      {
        title: 'Present value (discounting)',
        formula: String.raw`P = \frac{C_n}{(1 + r)^n}`,
        text: String.raw`Finds how much must be deposited today to reach a target sum $C_n$ after $n$ years.`,
      },
      {
        title: 'Compounding m times per year',
        formula: String.raw`C_n = P\left(1 + \frac{r}{m}\right)^{m \cdot n}`,
        text: String.raw`More frequent compounding (e.g., monthly with $m = 12$) yields a slightly higher effective return for the same nominal rate $r$.`,
      },
    ],
    examples: [
      String.raw`**Simple vs. compound growth**: deposit $P = 1000\text{ €}$ at $10\%$ annually ($r = 0.1$) for $3$ years. **Simple interest**: $S_3 = 1000(1 + 0.1 \cdot 3) =$ **$1300\text{ €}$**. **Compound interest**: $C_3 = 1000 \cdot 1.1^3 = 1000 \cdot 1.331 =$ **$1331\text{ €}$** ($31\text{ €}$ extra).`,
      String.raw`**Successive discounts**: a $200\text{ €}$ jacket is discounted by $20\%$ and then by another $10\%$. The final price is NOT $30\%$ off, but $200 \cdot 0.8 \cdot 0.9 = 200 \cdot 0.72 =$ **$144\text{ €}$** (a $28\%$ total discount).`,
    ],
    exercises: [
      {
        question: String.raw`A deposit of $2000\text{ €}$ earns $5\%$ annual compound interest for $2$ years. What is the final balance and total interest earned?`,
        solution: String.raw`Compute $C_2 = 2000 \cdot (1.05)^2 = 2000 \cdot 1.1025 =$ **$2205\text{ €}$**. Total interest is $2205 - 2000 =$ **$205\text{ €}$** ($5\text{ €}$ more than simple interest of $200\text{ €}$).`,
      },
      {
        question: String.raw`A ticket price rises by $25\%$ and later drops by $20\%$. How does the final price compare to the starting price?`,
        solution: String.raw`Multiply the factors: $(1 + 0.25)(1 - 0.20) = 1.25 \cdot 0.80 = 1.00$. The final price is **exactly equal to the original price** ($0\%$ net change).`,
      },
    ],
  },
  interactive: {
    type: 'interest-growth-lab',
    title: {
      bg: 'Лаборатория за проста ($S_n$) и сложна ($C_n$) лихва и правило на 72',
      en: 'Simple ($S_n$) vs. Compound ($C_n$) Interest & Rule of 72 Lab',
    },
    intro: {
      bg: String.raw`Настройвай началния капитал $P$, лихвения процент $p\%$ и броя години $n$, за да сравниш на живо линейната права на **простата лихва** с експоненциалната крива на **сложната лихва** и бонуса „лихва върху лихва“.`,
      en: String.raw`Adjust principal $P$, annual rate $p\%$, and years $n$ to compare the straight line of **simple interest** against the rising curve of **compound interest** and the “interest-on-interest” bonus live.`,
    },
  },
};
