// Lesson: Descriptive Statistics — Mean, Median, Mode, Range & Data Charts (BG + EN)
export default {
  meta: {
    id: 'descriptive-statistics-charts-and-averages',
    order: 0.5,
    year: 1786,
    yearLabel: { bg: '1786 г.', en: '1786' },
    figure: { bg: 'Уилям Плейфеър', en: 'William Playfair' },
    timelineNote: {
      bg: 'Шотландският инженер Уилям Плейфеър създава първите стълбовидни и кръгови диаграми и поставя началото на визуалната статистика.',
      en: 'Scottish engineer William Playfair invents the bar chart and pie chart, founding modern visual descriptive statistics.',
    },
    historyImage: {
      wikiTitle: 'Pie_chart',
      caption: {
        bg: 'Кръговата диаграма, въведена от Уилям Плейфеър, превръща процентите и дяловете в ъгли от 360°.',
        en: 'The pie chart, pioneered by William Playfair, turns percentages and shares into slices of 360°.',
      },
    },
    prerequisites: [
      'mathematics/arithmetic/rational/percentages-and-means',
      'mathematics/arithmetic/rational/decimals-and-percentages',
    ],
    next: [
      'mathematics/combinatorics/probability/classical-probability',
      'mathematics/combinatorics/probability/law-of-large-numbers-and-statistics',
    ],
  },
  bg: {
    title: 'Описателна статистика: средно аритметично, медиана, мода, размах и диаграми',
    history: String.raw`Как да опишем накратко оценките на цял клас, температурите през седмицата или заплатите в една фирма? Още през **$1786$ г.** шотландският инженер **Уилям Плейфеър** показва, че сухите таблици оживяват чрез **стълбовидни и кръгови диаграми**, а описателната статистика ни дава четири незаменими числа: **средно аритметично**, **медиана**, **мода** и **размах**. Най-важният урок в училище е да знаем **кога средното лъже** (при една много голяма или малка екстремна стойност) и защо тогава медианата е по-честният показател!`,
    notation: [
      {
        symbol: String.raw`\bar{x} = \frac{x_1 + x_2 + \dots + x_n}{n}`,
        meaning: String.raw`**Средно аритметично**: сборът на всички данни, разделен на броя им $n$ (балансовата точка на данните).`,
      },
      {
        symbol: String.raw`\text{Me}`,
        meaning: String.raw`**Медиана**: средната стойност в **подредения по големина** ред (при четно $n$ е средното аритметично на двете средни числа).`,
      },
      {
        symbol: String.raw`\text{Mo}`,
        meaning: String.raw`**Мода**: стойността, която се среща **най-често** (с най-голяма честота) в реда от данни.`,
      },
      {
        symbol: String.raw`R = x_{\max} - x_{\min}`,
        meaning: String.raw`**Размах**: разликата между най-голямата и най-малката стойност, която показва колко са разпръснати данните.`,
      },
    ],
    axiomsAndDefinitions: String.raw`Четирите стълба на училищната описателна статистика и четенето на диаграми:`,
    axiomsList: [
      String.raw`**Задължително подреждане за медианата**: никога не търси медианата в разбъркан списък! Първо подреди числата във възходящ ред $x_{(1)} \le x_{(2)} \le \dots \le x_{(n)}$.`,
      String.raw`**Честотна таблица и относителна честота**: ако стойност $x_i$ се среща $f_i$ пъти ($\sum f_i = n$), то относителната ѝ честота е $\frac{f_i}{n}$ (или $\frac{f_i}{n} \cdot 100\%$).`,
      String.raw`**Кръгова диаграма**: всяка категория с дял $p\%$ заема сектор с централен ъгъл $\alpha = \frac{p}{100} \cdot 360^\circ = 3.6^\circ \cdot p$.`,
      String.raw`**Устойчивост на медианата**: ако една стойност скочи $10$ пъти нагоре (извънредно отклонение), средното $\bar{x}$ скача рязко, но медианата $\text{Me}$ почти не мърда!`,
    ],
    theorem: String.raw`**Теорема (Балансово свойство на средното аритметично)**: сборът на отклоненията на всички данни от тяхното средно аритметично $\bar{x}$ винаги е точно нула: $\sum_{i=1}^{n} (x_i - \bar{x}) = 0$, а средното е единствената точка на равновесие на данните.`,
    proof: [
      {
        step: String.raw`**Стъпка 1 (Запис на сбора от отклонения)**: разглеждаме сбора на разликите $(x_i - \bar{x})$ за всички $n$ наблюдения.`,
        formula: String.raw`S = (x_1 - \bar{x}) + (x_2 - \bar{x}) + \dots + (x_n - \bar{x})`,
        reason: String.raw`Положителните разлики идват от данните над средното, а отрицателните идват от данните под средното.`,
      },
      {
        step: String.raw`**Стъпка 2 (Групиране на $x_i$ и на $\bar{x}$)**: събираме отделно всички $x_i$ и изваждаме $n$ пъти числото $\bar{x}$.`,
        formula: String.raw`S = (x_1 + x_2 + \dots + x_n) - n \cdot \bar{x}`,
        reason: String.raw`Използваме разместителното и съдружителното свойство на събирането.`,
      },
      {
        step: String.raw`**Стъпка 3 (Заместване на дефиницията на $\bar{x}$)**: от $\bar{x} = \frac{x_1 + \dots + x_n}{n}$ следва $n \cdot \bar{x} = x_1 + \dots + x_n$.`,
        formula: String.raw`S = n \cdot \bar{x} - n \cdot \bar{x} = 0`,
        reason: String.raw`Отклоненията над средното точно уравновесяват отклоненията под средното, точно като лост с опорна точка $\bar{x}$!`,
      },
      {
        step: String.raw`**Стъпка 4 (Последица за добавена екстремна стойност)**: ако променим само $x_n$ с $+\Delta$, средното се измества с $+\frac{\Delta}{n}$.`,
        formula: String.raw`\bar{x}_{\text{ново}} = \bar{x} + \frac{\Delta}{n}`,
        reason: String.raw`Затова една-единствена много голяма стойност може силно да изкриви средното, докато медианата остава стабилна.`,
      },
    ],
    keyProperties: [
      {
        title: 'Медиана при нечетно и четно n',
        formula: String.raw`\text{Me} = \begin{cases} x_{\frac{n+1}{2}}, & n \text{ нечетно} \\ \frac{x_{n/2} + x_{n/2+1}}{2}, & n \text{ четно} \end{cases}`,
        text: String.raw`Винаги първо подреждай числата по големина от най-малкото към най-голямото.`,
      },
      {
        title: 'Претеглено средно (от честотна таблица)',
        formula: String.raw`\bar{x} = \frac{f_1 x_1 + f_2 x_2 + \dots + f_k x_k}{f_1 + f_2 + \dots + f_k}`,
        text: String.raw`Ако $5$ ученици имат оценка $6$, не събирай $6$ пет пъти, а умножи $5 \cdot 6$!`,
      },
      {
        title: 'Ъгъл в кръгова диаграма',
        formula: String.raw`\alpha_i = \frac{f_i}{n} \cdot 360^\circ`,
        text: String.raw`Четвъртина от класа ($25\%$) заема точно прав ъгъл $90^\circ$ в кръговата диаграма.`,
      },
      {
        title: 'Размах на данните',
        formula: String.raw`R = x_{\max} - x_{\min} \ge 0`,
        text: String.raw`Малък размах означава близки и еднородни резултати, а голям размах показва силно разпръсване.`,
      },
    ],
    examples: [
      String.raw`**Средно, медиана, мода и размах**: оценките на ученик са $4, 6, 5, 6, 4, 6, 5$. Подреждаме ги: $4, 4, 5, \mathbf{5}, 6, 6, 6$ ($n = 7$). Средно: $\bar{x} = \frac{36}{7} \approx \mathbf{5.14}$. Медиана (4-то число): **$\text{Me} = 5$**. Мода (среща се $3$ пъти): **$\text{Mo} = 6$**. Размах: $R = 6 - 4 = \mathbf{2}$.`,
      String.raw`**Ефектът на екстремна стойност (outlier)**: пет заплати са $1000, 1100, 1200, 1300, 1400$ лв. ($\bar{x} = 1200$, $\text{Me} = 1200$). Ако петата стане $6400$ лв., средното скача на $\bar{x} = \frac{11000}{5} = \mathbf{2200}$ лв., но медианата остава точно **$\text{Me} = 1200$** лв.!`,
      String.raw`**Кръгова диаграма**: в анкета сред $40$ ученици $15$ предпочитат футбол, $10$ баскетбол и $15$ плуване. Ъглите в диаграмата са $\frac{15}{40}\cdot 360^\circ = \mathbf{135^\circ}$ за футбол, $\frac{10}{40}\cdot 360^\circ = \mathbf{90^\circ}$ за баскетбол и $\mathbf{135^\circ}$ за плуване (проверка: $135^\circ + 90^\circ + 135^\circ = 360^\circ$).`,
    ],
    exercises: [
      {
        question: String.raw`Намери средното аритметично, медианата, модата и размаха на редицата температури: $18^\circ, 21^\circ, 19^\circ, 21^\circ, 25^\circ, 22^\circ$.`,
        solution: String.raw`Подреждаме: $18, 19, 21, 21, 22, 25$ ($n = 6$). Средно: $\bar{x} = \frac{126}{6} = \mathbf{21^\circ}$. Медиана: $\frac{21 + 21}{2} = \mathbf{21^\circ}$. Мода: **$\mathbf{21^\circ}$**. Размах: $25 - 18 = \mathbf{7^\circ}$.`,
      },
      {
        question: String.raw`Средният успех на $4$ контролни е $5.25$. Каква оценка трябва да получи ученикът на $5$-ото контролно, за да стане средният му успех точно $5.40$?`,
        solution: String.raw`Сборът от първите $4$ оценки е $4 \cdot 5.25 = 21$. За средно $5.40$ от $5$ оценки нужен е сбор $5 \cdot 5.40 = 27$. Следователно $5$-ата оценка трябва да е $27 - 21 = \mathbf{6}$.`,
      },
    ],
  },
  en: {
    title: 'Descriptive Statistics: Mean, Median, Mode, Range, and Data Charts',
    history: String.raw`How can we summarize a whole class’s test scores, weekly temperatures, or company salaries in a few numbers? In **$1786$**, Scottish engineer **William Playfair** invented **bar charts and pie charts** to make data instantly visible, while descriptive statistics provides four core summary measures: **mean**, **median**, **mode**, and **range**. A key school insight is knowing **when the mean can mislead** (in the presence of an extreme outlier) and why the median stays trustworthy!`,
    notation: [
      {
        symbol: String.raw`\bar{x} = \frac{x_1 + x_2 + \dots + x_n}{n}`,
        meaning: String.raw`**Arithmetic mean**: sum of all data values divided by count $n$ (the balance point of the data).`,
      },
      {
        symbol: String.raw`\text{Me}`,
        meaning: String.raw`**Median**: the middle value in the **sorted** list (or the average of the two middle values when $n$ is even).`,
      },
      {
        symbol: String.raw`\text{Mo}`,
        meaning: String.raw`**Mode**: the value appearing **most frequently** in the data set.`,
      },
      {
        symbol: String.raw`R = x_{\max} - x_{\min}`,
        meaning: String.raw`**Range**: maximum minus minimum, measuring the overall spread of the data.`,
      },
    ],
    axiomsAndDefinitions: String.raw`Four core principles of school descriptive statistics and reading charts:`,
    axiomsList: [
      String.raw`**Always sort first for the median**: sort $x_{(1)} \le x_{(2)} \le \dots \le x_{(n)}$ before locating the middle value.`,
      String.raw`**Frequency & relative frequency**: if $x_i$ occurs $f_i$ times ($\sum f_i = n$), its relative frequency is $\frac{f_i}{n}$ (or $\frac{f_i}{n}\cdot 100\%$).`,
      String.raw`**Pie-chart angles**: a share of $p\%$ corresponds to a central angle of $\alpha = \frac{p}{100}\cdot 360^\circ = 3.6^\circ \cdot p$.`,
      String.raw`**Median resistance to outliers**: multiplying one extreme value by $10$ drags the mean $\bar{x}$ sharply upward while leaving the median unchanged.`,
    ],
    theorem: String.raw`**Theorem (Balance Property of the Arithmetic Mean)**: the sum of signed deviations from the arithmetic mean $\bar{x}$ is always zero: $\sum_{i=1}^{n} (x_i - \bar{x}) = 0$, making $\bar{x}$ the unique fulcrum of the data.`,
    proof: [
      {
        step: String.raw`**Step 1 (Write the sum of deviations)**: add $(x_i - \bar{x})$ across all $n$ observations.`,
        formula: String.raw`S = (x_1 - \bar{x}) + (x_2 - \bar{x}) + \dots + (x_n - \bar{x})`,
        reason: String.raw`Values above the mean contribute positive deviations, while values below contribute negative deviations.`,
      },
      {
        step: String.raw`**Step 2 (Group the $x_i$ and $\bar{x}$ terms)**: separate the data sum from the $n$ copies of $\bar{x}$.`,
        formula: String.raw`S = (x_1 + x_2 + \dots + x_n) - n \cdot \bar{x}`,
        reason: String.raw`By associativity and commutativity of addition.`,
      },
      {
        step: String.raw`**Step 3 (Substitute the definition of $\bar{x}$)**: since $\bar{x} = \frac{x_1 + \dots + x_n}{n}$, we have $n\bar{x} = x_1 + \dots + x_n$.`,
        formula: String.raw`S = n \cdot \bar{x} - n \cdot \bar{x} = 0`,
        reason: String.raw`Positive and negative deviations cancel identically, making $\bar{x}$ the exact center of mass!`,
      },
      {
        step: String.raw`**Step 4 (Effect of an outlier shift $\Delta$)**: increasing one value $x_n$ by $\Delta$ shifts the mean by $\frac{\Delta}{n}$.`,
        formula: String.raw`\bar{x}_{\text{new}} = \bar{x} + \frac{\Delta}{n}`,
        reason: String.raw`A single extreme outlier shifts the mean dramatically, whereas the median depends only on order.`,
      },
    ],
    keyProperties: [
      {
        title: 'Odd vs. even median',
        formula: String.raw`\text{Me} = \begin{cases} x_{\frac{n+1}{2}}, & n \text{ odd} \\ \frac{x_{n/2} + x_{n/2+1}}{2}, & n \text{ even} \end{cases}`,
        text: String.raw`Sort the observations in ascending order first.`,
      },
      {
        title: 'Weighted mean from a frequency table',
        formula: String.raw`\bar{x} = \frac{f_1 x_1 + f_2 x_2 + \dots + f_k x_k}{f_1 + f_2 + \dots + f_k}`,
        text: String.raw`Multiply each distinct value by its frequency before dividing by total count $n$.`,
      },
      {
        title: 'Pie-chart sector angle',
        formula: String.raw`\alpha_i = \frac{f_i}{n} \cdot 360^\circ`,
        text: String.raw`A quarter of the data ($25\%$) spans an exact $90^\circ$ right angle.`,
      },
      {
        title: 'Data range',
        formula: String.raw`R = x_{\max} - x_{\min} \ge 0`,
        text: String.raw`Small range signals clustered values, while large range indicates wide spread.`,
      },
    ],
    examples: [
      String.raw`**Mean, median, mode, range**: sorted scores $4, 4, 5, \mathbf{5}, 6, 6, 6$ ($n=7$) give $\bar{x} = \frac{36}{7} \approx \mathbf{5.14}$, $\text{Me} = \mathbf{5}$, $\text{Mo} = \mathbf{6}$, and $R = \mathbf{2}$.`,
      String.raw`**Outlier impact**: salaries $1000, 1100, 1200, 1300, 1400$ have $\bar{x} = 1200$ and $\text{Me} = 1200$. Changing $1400$ to $6400$ jumps the mean to **$\mathbf{2200}$**, while the median stays **$\mathbf{1200}$**!`,
      String.raw`**Pie-chart angles**: among $40$ students, $15$ choose soccer ($135^\circ$), $10$ basketball ($90^\circ$), and $15$ swimming ($135^\circ$), summing to $360^\circ$.`,
    ],
    exercises: [
      {
        question: String.raw`Find the mean, median, mode, and range of temperatures: $18^\circ, 21^\circ, 19^\circ, 21^\circ, 25^\circ, 22^\circ$.`,
        solution: String.raw`Sorted: $18, 19, 21, 21, 22, 25$. Mean $= \frac{126}{6} = \mathbf{21^\circ}$, median $= \mathbf{21^\circ}$, mode $= \mathbf{21^\circ}$, range $= 25 - 18 = \mathbf{7^\circ}$.`,
      },
      {
        question: String.raw`A student’s mean across $4$ quizzes is $5.25$. What score on the $5$-th quiz raises the mean to $5.40$?`,
        solution: String.raw`Current sum $= 4 \cdot 5.25 = 21$, and target sum $= 5 \cdot 5.40 = 27$. Needed score: $27 - 21 = \mathbf{6}$.`,
      },
    ],
  },
  interactive: {
    type: 'descriptive-stats-lab',
    title: {
      bg: 'Лаборатория за средно, медиана, мода и екстремни стойности',
      en: 'Mean, Median, Mode & Outlier Lab',
    },
    intro: {
      bg: 'Променяй петте стойности (или натисни „Екстремна стойност“), за да видиш на живо стълбовидната диаграма и как средното $\\bar{x}$ се измества, докато медианата $\\text{Me}$ остава устойчива.',
      en: 'Adjust the five data values (or click “Outlier”) to watch the bar chart update and see how the mean $\\bar{x}$ shifts while the median $\\text{Me}$ stays resistant.',
    },
  },
};
