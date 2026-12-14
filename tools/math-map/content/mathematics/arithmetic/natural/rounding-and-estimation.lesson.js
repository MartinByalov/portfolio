// Lesson: Rounding, Approximation & Estimation — BG + EN
export default {
  meta: {
    id: 'rounding-and-estimation',
    order: 7,
    year: 1816,
    yearLabel: { bg: '1816 г.', en: '1816' },
    figure: { bg: 'Карл Фридрих Гаус', en: 'Carl Friedrich Gauss' },
    timelineNote: {
      bg: 'Гаус разработва математическата теория на грешките при измерванията и принципите на точното закръгляне и оценка.',
      en: 'Gauss develops the mathematical theory of measurement errors and rigorous principles of rounding and estimation.',
    },
    historyImage: {
      wikiTitle: 'Carl_Friedrich_Gauss',
      caption: {
        bg: 'Карл Фридрих Гаус (1777 - 1855), положил основите на анализа на грешките и числените приближения.',
        en: 'Carl Friedrich Gauss (1777 - 1855), pioneer of error analysis and numerical approximation.',
      },
    },
    prerequisites: [
      'mathematics/arithmetic/natural/zero-and-place-value',
      'mathematics/arithmetic/rational/decimals-and-percentages',
    ],
    next: ['mathematics/arithmetic/real/scientific-notation'],
  },
  bg: {
    title: 'Закръгляне, приближения и оценка на резултат',
    history: String.raw`В ежедневието и в науката почти никога не разполагаме с безкрайно точни числа: шублерът измерва до десета от милиметъра, кантарът до грам, а числото $\pi = 3.1415926\dots$ има безкрайно много цифри. Още от древността астрономите и търговците използват **закръгляне**, за да заменят сложно число с най-близкото удобно число от даден разряд. През **$1816$ г.** **Карл Фридрих Гаус** систематизира анализа на грешките при измервания и показва как да контролираме максималната грешка на приближението. Умението да **оценяваш наум** приблизителния отговор е най-добрата защита срещу груби грешки в сметките.`,
    notation: [
      {
        symbol: String.raw`x \approx \tilde{x}`,
        meaning: String.raw`**Приближено равенство**: чете се „$x$ е приблизително равно на $\tilde{x}$“ (например $\pi \approx 3.14$).`,
      },
      {
        symbol: String.raw`h`,
        meaning: String.raw`**Стъпка на закръгляне (разрядна единица)**: например $h = 10$ (до десетици), $h = 1$ (до цели) или $h = 0.01$ (до стотни).`,
      },
      {
        symbol: String.raw`\Delta = |x - \tilde{x}|`,
        meaning: String.raw`**Абсолютна грешка**: разстоянието между точното число $x$ и неговото приближение $\tilde{x}$ върху числовата ос.`,
      },
      {
        symbol: String.raw`\delta = \frac{|x - \tilde{x}|}{|x|}`,
        meaning: String.raw`**Относителна грешка** (често в проценти): показва каква част от самата величина представлява грешката.`,
      },
    ],
    axiomsAndDefinitions: String.raw`Закръглянето стъпва върху [[mathematics/arithmetic/natural/zero-and-place-value|разрядите на десетичния запис]] и разстоянието по числовата ос:`,
    axiomsList: [
      String.raw`**Правило за стандартно закръгляне**: гледаме първата отхвърляна цифра след избрания разряд. Ако тя е **$0, 1, 2, 3, 4$**, закръгляме **с недостиг** (запазваме цифрата на разряда), а ако е **$5, 6, 7, 8, 9$**, закръгляме **с излишък** (увеличаваме я с $1$).`,
      String.raw`**Отрязване (truncation)**: просто изтриване на цифрите след разряда без проверка. Винаги дава приближение с недостиг при положителни числа и може да допусне грешка почти $h$.`,
      String.raw`**Значащи цифри**: всички ненулеви цифри, нулите между тях и крайните нули след десетичната точка (например $0.0450$ има **$3$ значащи цифри**: $4, 5, 0$).`,
      String.raw`**Бърза оценка (приближено смятане)**: преди да умножим или съберем големи числа, ги закръгляме до $1$ или $2$ водещи цифри, за да знаем предварително реда на величината на отговора.`,
    ],
    theorem: String.raw`**Теорема за максималната грешка при закръгляне**: ако положително число $x$ се закръгли до най-близкото кратно $\tilde{x} = k \cdot h$ на стъпката $h > 0$, то абсолютната грешка никога не надминава **половината от стъпката**: $|x - \tilde{x}| \le \frac{h}{2}$. Обратно, записаното приближение $\tilde{x}$ означава, че точното $x$ лежи в интервала $\left[\tilde{x} - \frac{h}{2}, \, \tilde{x} + \frac{h}{2}\right)$.`,
    proof: [
      {
        step: String.raw`**Стъпка 1 (Ограждане между две съседни кратни)**: всяко число $x$ лежи между две съседни деления на мрежата със стъпка $h$.`,
        formula: String.raw`k \cdot h \le x < (k + 1) \cdot h`,
        reason: String.raw`Тук $k = \lfloor x / h \rfloor$ е цялата част от делението на $x$ на $h$, а дължината на целия интервал е точно $h$.`,
      },
      {
        step: String.raw`**Стъпка 2 (Разделяне през средата)**: отбелязваме средата на интервала $m = \left(k + \frac{1}{2}\right) h$.`,
        formula: String.raw`\text{Случай 1: } x < m \implies \tilde{x} = k h, \qquad \text{Случай 2: } x \ge m \implies \tilde{x} = (k + 1) h`,
        reason: String.raw`Първата отхвърляна цифра е $\le 4$ точно когато $x < m$, и $\ge 5$ точно когато $x \ge m$.`,
      },
      {
        step: String.raw`**Стъпка 3 (Оценка на разстоянието в двата случая)**: измерваме $|x - \tilde{x}|$ в двата подинтервала.`,
        formula: String.raw`x < m \implies 0 \le x - k h < \frac{h}{2}, \qquad x \ge m \implies 0 < (k + 1) h - x \le \frac{h}{2}`,
        reason: String.raw`И в двата случая точката $x$ е избрала по-близкия край, чието разстояние до средата $m$ е точно $\frac{h}{2}$.`,
      },
      {
        step: String.raw`**Стъпка 4 (Интервал на точност)**: обединявайки всички числа, които се закръглят до едно и също $\tilde{x}$, получаваме точния интервал на неопределеност.`,
        formula: String.raw`|x - \tilde{x}| \le \frac{h}{2} \iff x \in \left[\tilde{x} - \frac{h}{2}, \, \tilde{x} + \frac{h}{2}\right)`,
        reason: String.raw`Така закръглянето е двойно по-точно от простото отрязване, където грешката достига $h$.`,
      },
    ],
    keyProperties: [
      {
        title: 'Интервал на грешка при закръгляне до цели',
        formula: String.raw`\tilde{x} = 15 \text{ (до цели)} \implies 14.5 \le x < 15.5`,
        text: String.raw`Ако една дъска е измерена като $15\text{ см}$ с точност до $1\text{ см}$, реалната й дължина може да е навсякъде между $14.5$ и $15.5\text{ см}$.`,
      },
      {
        title: 'Натрупване на грешка при събиране',
        formula: String.raw`|(x + y) - (\tilde{x} + \tilde{y})| \le \Delta_x + \Delta_y`,
        text: String.raw`По неравенството на триъгълника абсолютните грешки при сбор или разлика могат да се съберат, затова не бива да закръгляме прекалено рано в междинните стъпки.`,
      },
      {
        title: 'Относителна грешка при малки и големи числа',
        formula: String.raw`\Delta = 1 \text{ при } 1000 \Rightarrow \delta = 0.1\%, \quad \Delta = 1 \text{ при } 5 \Rightarrow \delta = 20\%`,
        text: String.raw`Една и съща абсолютна грешка от $1$ метър е незначителна при разстояние от километър, но огромна при дължина на стая.`,
      },
      {
        title: 'Правило за проверка на произведение наум',
        formula: String.raw`48 \cdot 21 \approx 50 \cdot 20 = 1000 \quad (\text{точно: } 1008)`,
        text: String.raw`Ако при сметката си получил $108$ или $10\,080$, мигновената оценка $50 \cdot 20 = 1000$ веднага улавя пропусната или излишна нула.`,
      },
    ],
    examples: [
      String.raw`**Закръгляне на $3.14159$ до различни разряди**: до цели ($h = 1$) получаваме **$3$** (отхвърляна цифра $1 < 5$), до стотни ($h = 0.01$) получаваме **$3.14$** (след $4$ стои $1 < 5$), а до десетохилядни ($h = 0.0001$) получаваме **$3.1416$** (след $5$ стои $9 \ge 5$).`,
      String.raw`**Бърза оценка на пазарна сметка**: имаме $4$ стоки с цени $19.80$, $11.25$, $4.90$ и $24.15$ лв. Закръгляме до цели: $20 + 11 + 5 + 24 =$ **$60$ лв.** Точната сума е $60.10$ лв., с грешка едва $0.10$ лв. ($0.17\%$).`,
    ],
    exercises: [
      {
        question: String.raw`Закръгли числото $248.653$ до: (а) стотици, (б) десетици, (в) цели и (г) десети. Намери абсолютната грешка при закръглянето до десети.`,
        solution: String.raw`(а) До стотици: **$200$** (след $2$ стои $4 < 5$). (б) До десетици: **$250$** (след $4$ стои $8 \ge 5$). (в) До цели: **$249$** (след $8$ стои $6 \ge 5$). (г) До десети: **$248.7$** (след $6$ стои $5 \ge 5$). Абсолютната грешка е $|248.653 - 248.7| = \mathbf{0.047} \le 0.05$.`,
      },
      {
        question: String.raw`Дължината на правоъгълник е закръглена до цели сантиметри като $12\text{ см}$, а ширината му като $8\text{ см}$. Какви са най-малкото и най-голямото възможно лице на правоъгълника?`,
        solution: String.raw`Точните размери удовлетворяват $11.5 \le a < 12.5$ и $7.5 \le b < 8.5$. Най-малкото възможно лице е $11.5 \cdot 7.5 = \mathbf{86.25\text{ см}^2}$, а горната граница е $12.5 \cdot 8.5 = \mathbf{106.25\text{ см}^2}$ (докато $12 \cdot 8 = 96\text{ см}^2$).`,
      },
    ],
  },
  en: {
    title: 'Rounding, Approximation & Estimation',
    history: String.raw`In everyday life and science, numbers are rarely infinitely exact: a ruler measures to millimeters, a scale to grams, and $\pi = 3.1415926\dots$ never terminates. Since antiquity, astronomers and merchants have used **rounding** to replace a complicated number with the nearest clean value at a chosen place. In **$1816$**, **Carl Friedrich Gauss** formalized measurement error analysis and showed how to bound approximation errors rigorously. Mastering quick **mental estimation** is also the fastest defense against misplaced decimal points and arithmetic slips.`,
    notation: [
      {
        symbol: String.raw`x \approx \tilde{x}`,
        meaning: String.raw`**Approximately equal**: read as “$x$ is approximately equal to $\tilde{x}$” (e.g., $\pi \approx 3.14$).`,
      },
      {
        symbol: String.raw`h`,
        meaning: String.raw`**Rounding step (place unit)**: e.g., $h = 10$ (nearest ten), $h = 1$ (nearest integer), or $h = 0.01$ (nearest hundredth).`,
      },
      {
        symbol: String.raw`\Delta = |x - \tilde{x}|`,
        meaning: String.raw`**Absolute error**: the distance between the exact number $x$ and its rounded value $\tilde{x}$ on the number line.`,
      },
      {
        symbol: String.raw`\delta = \frac{|x - \tilde{x}|}{|x|}`,
        meaning: String.raw`**Relative error** (often as a percentage): expresses how large the error is compared to the size of $x$.`,
      },
    ],
    axiomsAndDefinitions: String.raw`Rounding builds directly on [[mathematics/arithmetic/natural/zero-and-place-value|base-10 place value]] and distance along the number line:`,
    axiomsList: [
      String.raw`**Standard round-half-up rule**: inspect the first discarded digit. If it is **$0, 1, 2, 3, 4$**, round **down** (keep the target digit). If it is **$5, 6, 7, 8, 9$**, round **up** (increase it by $1$).`,
      String.raw`**Truncation**: simply chopping off trailing digits without checking the next digit. For positive numbers this always rounds down and can incur error up to almost $h$.`,
      String.raw`**Significant figures**: all nonzero digits, interior zeros, and trailing zeros after a decimal point (e.g., $0.0450$ has **$3$ significant figures**: $4, 5, 0$).`,
      String.raw`**Front-end estimation**: before multiplying or adding multi-digit numbers, round to $1$ or $2$ leading digits so you know the answer’s order of magnitude in advance.`,
    ],
    theorem: String.raw`**Maximum Rounding Error Theorem**: if a positive number $x$ is rounded to the nearest multiple $\tilde{x} = k \cdot h$ of step size $h > 0$, then the absolute error never exceeds **half the step**: $|x - \tilde{x}| \le \frac{h}{2}$. Equivalently, a rounded value $\tilde{x}$ guarantees $x \in \left[\tilde{x} - \frac{h}{2}, \, \tilde{x} + \frac{h}{2}\right)$.`,
    proof: [
      {
        step: String.raw`**Step 1 (Bracket between consecutive grid marks)**: every $x$ sits between two adjacent multiples of $h$.`,
        formula: String.raw`k \cdot h \le x < (k + 1) \cdot h`,
        reason: String.raw`Here $k = \lfloor x / h \rfloor$ is the integer quotient, and the interval has length exactly $h$.`,
      },
      {
        step: String.raw`**Step 2 (Split at the midpoint)**: mark the midpoint $m = \left(k + \frac{1}{2}\right) h$.`,
        formula: String.raw`\text{Case 1: } x < m \implies \tilde{x} = k h, \qquad \text{Case 2: } x \ge m \implies \tilde{x} = (k + 1) h`,
        reason: String.raw`The first discarded digit is $\le 4$ precisely when $x < m$, and $\ge 5$ precisely when $x \ge m$.`,
      },
      {
        step: String.raw`**Step 3 (Bound the distance in both halves)**: measure $|x - \tilde{x}|$ on each subinterval.`,
        formula: String.raw`x < m \implies 0 \le x - k h < \frac{h}{2}, \qquad x \ge m \implies 0 < (k + 1) h - x \le \frac{h}{2}`,
        reason: String.raw`In both cases $x$ snaps to the nearer endpoint, at distance at most $\frac{h}{2}$ from the midpoint $m$.`,
      },
      {
        step: String.raw`**Step 4 (Error interval)**: collecting all exact numbers $x$ that round to $\tilde{x}$ gives the uncertainty interval.`,
        formula: String.raw`|x - \tilde{x}| \le \frac{h}{2} \iff x \in \left[\tilde{x} - \frac{h}{2}, \, \tilde{x} + \frac{h}{2}\right)`,
        reason: String.raw`Thus rounding is twice as accurate as truncation, whose worst-case error approaches $h$.`,
      },
    ],
    keyProperties: [
      {
        title: 'Uncertainty bounds when rounding to integers',
        formula: String.raw`\tilde{x} = 15 \text{ (nearest integer)} \implies 14.5 \le x < 15.5`,
        text: String.raw`A board measured as $15\text{ cm}$ to the nearest centimeter could truly be anywhere between $14.5\text{ cm}$ and $15.5\text{ cm}$.`,
      },
      {
        title: 'Error propagation in sums',
        formula: String.raw`|(x + y) - (\tilde{x} + \tilde{y})| \le \Delta_x + \Delta_y`,
        text: String.raw`By the triangle inequality, absolute errors can add up in sums or differences, so avoid rounding intermediate steps too early.`,
      },
      {
        title: 'Relative error depends on scale',
        formula: String.raw`\Delta = 1 \text{ at } 1000 \Rightarrow \delta = 0.1\%, \quad \Delta = 1 \text{ at } 5 \Rightarrow \delta = 20\%`,
        text: String.raw`An absolute error of $1\text{ m}$ is tiny over a kilometer, yet huge when measuring the width of a room.`,
      },
      {
        title: 'Mental sanity check for multiplication',
        formula: String.raw`48 \cdot 21 \approx 50 \cdot 20 = 1000 \quad (\text{exact: } 1008)`,
        text: String.raw`If your calculation gave $108$ or $10\,080$, the instant estimate $50 \cdot 20 = 1000$ immediately catches the missing or extra zero.`,
      },
    ],
    examples: [
      String.raw`**Rounding $3.14159$ to different places**: to the nearest integer ($h = 1$) gives **$3$** ($1 < 5$), to hundredths ($h = 0.01$) gives **$3.14$** ($1 < 5$), and to ten-thousandths ($h = 0.0001$) gives **$3.1416$** ($9 \ge 5$).`,
      String.raw`**Quick grocery estimate**: four items cost $19.80$, $11.25$, $4.90$, and $24.15$. Rounding to whole dollars gives $20 + 11 + 5 + 24 =$ **$60$**. The exact total is $60.10$, an error of only $0.10$ ($0.17\%$).`,
    ],
    exercises: [
      {
        question: String.raw`Round $248.653$ to the nearest: (a) hundred, (b) ten, (c) integer, and (d) tenth. Find the absolute error when rounding to tenths.`,
        solution: String.raw`(a) Hundred: **$200$** ($4 < 5$). (b) Ten: **$250$** ($8 \ge 5$). (c) Integer: **$249$** ($6 \ge 5$). (d) Tenth: **$248.7$** ($5 \ge 5$). Absolute error: $|248.653 - 248.7| = \mathbf{0.047} \le 0.05$.`,
      },
      {
        question: String.raw`A rectangle’s length and width are rounded to the nearest centimeter as $12\text{ cm}$ and $8\text{ cm}$. What are the smallest and largest possible areas?`,
        solution: String.raw`The true sides satisfy $11.5 \le a < 12.5$ and $7.5 \le b < 8.5$. Minimum area: $11.5 \cdot 7.5 = \mathbf{86.25\text{ cm}^2}$. Upper bound: $12.5 \cdot 8.5 = \mathbf{106.25\text{ cm}^2}$ (compared with $12 \cdot 8 = 96\text{ cm}^2$).`,
      },
    ],
  },
  interactive: {
    type: 'rounding-estimation-lab',
    title: {
      bg: 'Лаборатория за закръгляне и интервал на грешката',
      en: 'Rounding, Midpoint & Error Bound Lab',
    },
    intro: {
      bg: String.raw`Избери число $x$ и стъпка на закръгляне $h$, за да видиш върху увеличена числова ос как $x$ се привлича към по-близкото деление от двете страни на средата и каква е точната абсолютна и относителна грешка.`,
      en: String.raw`Pick a number $x$ and rounding step $h$ to see $x$ snap across the midpoint to the nearest grid mark on a zoomed number line, along with exact absolute and relative errors.`,
    },
  },
};
