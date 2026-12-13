// Lesson: Percentages, Compound Growth, and Arithmetic Mean (BG + EN, complete rigorous foundation in clear literary prose)
export default {
  meta: {
    id: 'percentages-and-means',
    order: 4,
    year: 1683,
    yearLabel: { bg: '1683 г.', en: '1683' },
    figure: { bg: 'Якоб Бернули', en: 'Jacob Bernoulli' },
    timelineNote: {
      bg: 'Изучавайки сложната лихва и натрупването на проценти, Якоб Бернули открива закона на експоненциалния растеж.',
      en: 'Studying compound interest and repeated percentage growth, Jacob Bernoulli uncovers the law of exponential compounding.',
    },
    historyImage: {
      wikiTitle: 'Jacob_Bernoulli',
      caption: {
        bg: 'Якоб Бернули (1655 - 1705), изследвал сложната лихва и натрупването на проценти през 1683 г.',
        en: 'Jacob Bernoulli (1655 - 1705), who analyzed compound interest and repeated percentage growth in 1683',
      },
    },
    prerequisites: [
      'mathematics/arithmetic/rational/decimals-and-percentages',
      'mathematics/arithmetic/rational/ratios-and-proportions',
    ],
    next: [
      'mathematics/arithmetic/real/powers-and-roots',
      'mathematics/combinatorics/probability/classical-probability',
    ],
  },
  bg: {
    title: 'Проценти, лихва и средно аритметично',
    history: String.raw`Отстъпка от **$20\%$** в магазин, годишна лихва по депозит, ръст на инфлацията или среден успех в училище: навсякъде в живота сравняваме [[mathematics/arithmetic/rational/decimals-and-percentages|части от сто]] и усредняваме данни. Още през **$1683$ г.** швейцарският математик Якоб Бернули задава ключовия въпрос за **сложната лихва**: какво става, когато натрупаната лихва сама започне да носи нова лихва? Отговорът показва разликата между **простата лихва** (линейно нарастване) и **сложната лихва** (умножение с множител **$1 + r$** всеки период), както и защо увеличение с $20\%$ и последващо намаление с $20\%$ никога не връщат началната цена.`,
    notation: [
      {
        symbol: String.raw`p\% = \frac{p}{100}`,
        meaning: String.raw`**Процент**: стотна част от цялото (например $15\% = \frac{15}{100} = 0.15$).`,
      },
      {
        symbol: String.raw`1 \pm r`,
        meaning: String.raw`**Множител на промяна** при дял $r = \frac{p}{100}$: при увеличение умножаваме по $1 + r$, а при намаление по $1 - r$.`,
      },
      {
        symbol: String.raw`P_n = P_0 \cdot (1 + r)^n`,
        meaning: String.raw`Формула за **сложна лихва**: началната сума $P_0$ се умножава по $(1 + r)$ точно $n$ пъти ([[mathematics/arithmetic/real/powers-and-roots|степенуване]] с показател $n$).`,
      },
      {
        symbol: String.raw`S_n = P_0 \cdot (1 + n \cdot r)`,
        meaning: String.raw`Формула за **проста лихва**: всеки период се добавя една и съща сума $P_0 \cdot r$ върху първоначалния капитал.`,
      },
      {
        symbol: String.raw`\bar{x} = \frac{x_1 + x_2 + \dots + x_n}{n}`,
        meaning: String.raw`**Средно аритметично** на $n$ числа: техният сбор, разделен на броя им $n$.`,
      },
      {
        symbol: String.raw`\sum_{i=1}^{n} (x_i - \bar{x}) = 0`,
        meaning: String.raw`Голямата гръцка буква $\sum$ („сигма“) означава **сбор** на всички стойности за $i$ от $1$ до $n$: отклоненията над и под средното винаги се уравновесяват и дават **$0$**.`,
      },
    ],
    axiomsAndDefinitions: String.raw`Умелото смятане с проценти и средни стойности се опира на **четири** практични правила:`,
    axiomsList: [
      String.raw`За да намерим $p\%$ от число $A$, умножаваме $A \cdot \frac{p}{100}$.`,
      String.raw`**Последователни процентни промени** се умножават чрез техните множители $(1 + r_1)(1 + r_2)$, а **не** се събират директно.`,
      String.raw`При **сложна лихва** за $n$ периода капиталът се умножава по $(1 + r)^n$, защото лихвата носи лихва.`,
      String.raw`**Средното аритметично** $\bar{x}$ е онази единствена стойност, с която можем да заменим всяко от числата $x_1, \dots, x_n$, без да променим сбора им.`,
    ],
    theorem: String.raw`**Неравенство на Бернули за сложната лихва**: за всяка положителна лихва $r > 0$ и всеки брой периоди $n \ge 2$ сложната лихва **строго надминава** простата лихва, тоест $(1 + r)^n > 1 + n \cdot r$.`,
    proof: [
      {
        step: String.raw`Проверяваме основата за $n = 2$ периода, като разкрием квадрата на сбора $(1 + r)^2$ чрез [[mathematics/arithmetic/natural/addition-and-multiplication|разпределителното свойство]].`,
        formula: String.raw`(1 + r)^2 = 1 + 2r + r^2 > 1 + 2r`,
        reason: String.raw`Тъй като $r > 0$, квадратът $r^2$ е **строго положителен** (това е лихвата върху лихвата от първия период).`,
      },
      {
        step: String.raw`Допускаме, че за някой брой периоди $k \ge 2$ е вярно $(1 + r)^k > 1 + k \cdot r$.`,
        formula: String.raw`(1 + r)^k > 1 + k \cdot r`,
        reason: String.raw`Това е индукционното предположение за $k$-тия период (принципът на [[mathematics/arithmetic/natural/peano-axioms|математическата индукция]]).`,
      },
      {
        step: String.raw`Умножаваме двете страни на неравенството по положителния множител $(1 + r)$ за следващия период $k + 1$.`,
        formula: String.raw`(1 + r)^{k+1} > (1 + k \cdot r)(1 + r) = 1 + (k + 1)r + k \cdot r^2`,
        reason: String.raw`Умножаването по **положително число** запазва посоката на неравенството.`,
      },
      {
        step: String.raw`Тъй като $k \cdot r^2 > 0$, изпускането му прави дясната страна още по-малка.`,
        formula: String.raw`(1 + r)^{k+1} > 1 + (k + 1) \cdot r`,
        reason: String.raw`По **математическа индукция** неравенството е вярно за всяко $n \ge 2$: **сложната лихва винаги изпреварва простата**.`,
      },
    ],
    keyProperties: [
      {
        title: 'Капанът +p% и −p%',
        formula: String.raw`(1 + r)(1 - r) = 1 - r^2 < 1`,
        text: String.raw`Увеличение с **$20\%$** и намаление с **$20\%$** дава множител $1.2 \cdot 0.8 = 0.96$, тоест краен **спад с $4\%$**.`,
      },
      {
        title: 'Свойство на равновесие на средното',
        formula: String.raw`x_1 + x_2 + \dots + x_n = n \cdot \bar{x}`,
        text: String.raw`Ако знаем средното на $n$ оценки и добавим нова оценка, веднага намираме **новия сбор** и **новото средно**.`,
      },
      {
        title: 'Претеглено средно',
        formula: String.raw`\bar{x}_w = \frac{w_1 x_1 + \dots + w_k x_k}{w_1 + \dots + w_k}`,
        text: String.raw`Когато групите имат различни размери или **тегла** $w_i$, всяка стойност участва пропорционално на теглото си.`,
      },
      {
        title: 'Процентна промяна',
        formula: String.raw`\Delta\% = \frac{A_{\text{ново}} - A_{\text{старо}}}{A_{\text{старо}}} \cdot 100\%`,
        text: String.raw`Процентната промяна винаги се измерва спрямо **началната (базовата) стойност**.`,
      },
    ],
    examples: [
      String.raw`Яке струва **$120$ лв.** и е намалено с **$25\%$**. Новата цена е $120 \cdot (1 - 0.25) = 120 \cdot 0.75 =$ **$90$ лв.**`,
      String.raw`Сума от **$1000$ лв.** при **$10\%$** годишна лихва за **$3$** години носи $1000 \cdot (1 + 3 \cdot 0.1) =$ **$1300$ лв.** при проста лихва, но $1000 \cdot 1.1^3 =$ **$1331$ лв.** при сложна лихва.`,
    ],
    exercises: [
      {
        question: String.raw`Цена на билет се увеличава с $10\%$, а след месец се намалява с $10\%$. С колко процента се е променила крайната цена спрямо началната?`,
        solution: String.raw`Общият множител е $1.10 \cdot 0.90 = 0.99 = 1 - 0.01$. Крайната цена е с **$1\%$ по-ниска** от началната.`,
      },
      {
        question: String.raw`Средната оценка на ученик от $4$ контролни е $5.25$. Каква оценка трябва да получи на петото контролно, за да стане средното му $5.40$?`,
        solution: String.raw`Сборът от първите $4$ оценки е $4 \cdot 5.25 =$ **$21$**. За средно $5.40$ от $5$ оценки трябва сбор $5 \cdot 5.40 =$ **$27$**. Необходимата оценка е $27 - 21 =$ **$6$**.`,
      },
    ],
  },
  en: {
    title: 'Percentages, Compound Growth, and Arithmetic Mean',
    history: String.raw`A **$20\%$** store discount, annual savings interest, inflation rates, or a school grade average all rely on [[mathematics/arithmetic/rational/decimals-and-percentages|parts per hundred]] and averaging data. In **$1683$** the Swiss mathematician Jacob Bernoulli posed the key question of **compound interest**: what happens when earned interest itself starts earning interest? His answer exposes the sharp divide between **simple interest** (linear growth) and **compound interest** (repeated multiplication by **$1 + r$**), and explains why raising a price by $20\%$ and then cutting it by $20\%$ never returns to the original price.`,
    notation: [
      {
        symbol: String.raw`p\% = \frac{p}{100}`,
        meaning: String.raw`**Percent**: parts out of one hundred (for instance, $15\% = \frac{15}{100} = 0.15$).`,
      },
      {
        symbol: String.raw`1 \pm r`,
        meaning: String.raw`Growth or decay **multiplier** for decimal rate $r = \frac{p}{100}$: multiply by $1 + r$ for an increase and $1 - r$ for a decrease.`,
      },
      {
        symbol: String.raw`P_n = P_0 \cdot (1 + r)^n`,
        meaning: String.raw`**Compound growth** formula: starting principal $P_0$ is multiplied by $(1 + r)$ once for each of the $n$ periods ([[mathematics/arithmetic/real/powers-and-roots|exponentiation]]).`,
      },
      {
        symbol: String.raw`S_n = P_0 \cdot (1 + n \cdot r)`,
        meaning: String.raw`**Simple interest** formula: the same fixed amount $P_0 \cdot r$ is added every period on the original principal.`,
      },
      {
        symbol: String.raw`\bar{x} = \frac{x_1 + x_2 + \dots + x_n}{n}`,
        meaning: String.raw`**Arithmetic mean** of $n$ numbers: their total sum divided by the count $n$.`,
      },
      {
        symbol: String.raw`\sum_{i=1}^{n} (x_i - \bar{x}) = 0`,
        meaning: String.raw`Capital sigma $\sum$ denotes the **sum** for $i$ from $1$ to $n$: deviations above and below the arithmetic mean always cancel to **$0$**.`,
      },
    ],
    axiomsAndDefinitions: String.raw`Fluent work with percentages and averages rests on **four** practical rules:`,
    axiomsList: [
      String.raw`To compute $p\%$ of a quantity $A$, multiply $A \cdot \frac{p}{100}$.`,
      String.raw`**Successive percentage changes** combine by multiplying their factors $(1 + r_1)(1 + r_2)$, **never** by simply adding percentages.`,
      String.raw`Under **compound interest** over $n$ periods, capital grows by $(1 + r)^n$ because prior interest generates new interest.`,
      String.raw`The **arithmetic mean** $\bar{x}$ is the single equal value that could replace every entry $x_1, \dots, x_n$ while keeping the total sum unchanged.`,
    ],
    theorem: String.raw`**Bernoulli’s Inequality for Compound Interest**: for every positive rate $r > 0$ and every integer $n \ge 2$, compound interest **strictly beats** simple interest, namely $(1 + r)^n > 1 + n \cdot r$.`,
    proof: [
      {
        step: String.raw`Check the base case $n = 2$ periods by expanding the square $(1 + r)^2$ via the [[mathematics/arithmetic/natural/addition-and-multiplication|distributive law]].`,
        formula: String.raw`(1 + r)^2 = 1 + 2r + r^2 > 1 + 2r`,
        reason: String.raw`Because $r > 0$, the extra term $r^2$ is **strictly positive** (representing interest earned on the first period’s interest).`,
      },
      {
        step: String.raw`Assume the inequality holds for some number of periods $k \ge 2$.`,
        formula: String.raw`(1 + r)^k > 1 + k \cdot r`,
        reason: String.raw`This is the induction hypothesis at period $k$ (the principle of [[mathematics/arithmetic/natural/peano-axioms|mathematical induction]]).`,
      },
      {
        step: String.raw`Multiply both sides by the positive factor $(1 + r)$ to advance to period $k + 1$.`,
        formula: String.raw`(1 + r)^{k+1} > (1 + k \cdot r)(1 + r) = 1 + (k + 1)r + k \cdot r^2`,
        reason: String.raw`Multiplying by a **positive factor** preserves the direction of an inequality.`,
      },
      {
        step: String.raw`Since $k \cdot r^2 > 0$, dropping it makes the right-hand side even smaller.`,
        formula: String.raw`(1 + r)^{k+1} > 1 + (k + 1) \cdot r`,
        reason: String.raw`By **induction** the strict inequality holds for every $n \ge 2$: **compounding always outpaces simple growth**.`,
      },
    ],
    keyProperties: [
      {
        title: 'The +p% then −p% trap',
        formula: String.raw`(1 + r)(1 - r) = 1 - r^2 < 1`,
        text: String.raw`A **$20\%$** increase followed by a **$20\%$** discount multiplies by $1.2 \cdot 0.8 = 0.96$, leaving a **net $4\%$ drop**.`,
      },
      {
        title: 'Sum recovery from the mean',
        formula: String.raw`x_1 + x_2 + \dots + x_n = n \cdot \bar{x}`,
        text: String.raw`Knowing the average of $n$ scores immediately tells you their **total sum** and how a new score shifts the **new mean**.`,
      },
      {
        title: 'Weighted mean',
        formula: String.raw`\bar{x}_w = \frac{w_1 x_1 + \dots + w_k x_k}{w_1 + \dots + w_k}`,
        text: String.raw`When groups have unequal sizes or **weights** $w_i$, each value contributes proportionally to its weight.`,
      },
      {
        title: 'Percentage change',
        formula: String.raw`\Delta\% = \frac{A_{\text{new}} - A_{\text{old}}}{A_{\text{old}}} \cdot 100\%`,
        text: String.raw`Percentage change is always measured relative to the **starting baseline value**.`,
      },
    ],
    examples: [
      String.raw`A jacket costs **$120$** and is discounted by **$25\%$**. The sale price is $120 \cdot (1 - 0.25) = 120 \cdot 0.75 =$ **$90$**.`,
      String.raw`Investing **$1000$** at **$10\%$** for **$3$** years gives $1000 \cdot (1 + 3 \cdot 0.1) =$ **$1300$** with simple interest, but $1000 \cdot 1.1^3 =$ **$1331$** with compound interest.`,
    ],
    exercises: [
      {
        question: String.raw`A ticket price rises by $10\%$ and one month later drops by $10\%$. What is the net percentage change from the original price?`,
        solution: String.raw`The combined multiplier is $1.10 \cdot 0.90 = 0.99 = 1 - 0.01$, so the final price is **$1\%$ lower** than the original.`,
      },
      {
        question: String.raw`A student’s average across $4$ tests is $5.25$. What score on the fifth test lifts the average to $5.40$?`,
        solution: String.raw`The first $4$ tests sum to $4 \cdot 5.25 =$ **$21$**. Reaching $5.40$ across $5$ tests requires $5 \cdot 5.40 =$ **$27$**, so the fifth score must be $27 - 21 =$ **$6$**.`,
      },
    ],
  },
  interactive: {
    type: 'percent-growth-lab',
    title: {
      bg: 'Проста срещу сложна лихва: P₀(1 + nr) срещу P₀(1 + r)ⁿ',
      en: 'Simple vs compound growth: P₀(1 + nr) vs P₀(1 + r)ⁿ',
    },
    intro: {
      bg: String.raw`Задай начална сума $P_0$, лихвен процент $p\%$ и брой периоди $n$, за да видиш как сложната лихва се откъсва от простата с времето.`,
      en: String.raw`Set principal $P_0$, percentage rate $p\%$, and periods $n$ to see compound growth pull ahead of simple linear growth over time.`,
    },
  },
};
