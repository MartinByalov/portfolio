// Lesson: Direct & Inverse Proportionality — BG + EN
export default {
  meta: {
    id: 'direct-and-inverse-proportionality',
    order: 3.5,
    year: 1662,
    yearLabel: { bg: '1662 г.', en: '1662' },
    figure: { bg: 'Робърт Бойл', en: 'Robert Boyle' },
    timelineNote: {
      bg: 'Робърт Бойл открива експериментално закона P·V = k, превръщайки обратната пропорционалност в основен закон на физиката и химията.',
      en: 'Robert Boyle experimentally establishes P·V = k, making inverse proportionality a cornerstone law of physics and chemistry.',
    },
    historyImage: {
      wikiTitle: 'Robert_Boyle',
      caption: {
        bg: 'Робърт Бойл (1627 - 1691), формулирал закона за обратната пропорционалност между налягането и обема на газ.',
        en: 'Robert Boyle (1627 - 1691), who formulated the inverse proportionality law between gas pressure and volume.',
      },
    },
    prerequisites: [
      'mathematics/arithmetic/rational/ratios-and-proportions',
      'mathematics/arithmetic/rational/fractions',
    ],
    next: ['mathematics/algebra/elementary/linear-functions-and-graphs'],
  },
  bg: {
    title: 'Пряка и обратна пропорционалност',
    history: String.raw`В ежедневието две величини често се променят заедно по два противоположни начина. Когато купуваме ябълки на постоянна цена, двойно повече килограми струват **двойно повече** (пряка пропорционалност). Когато обаче изминаваме фиксирано разстояние, двойно по-високата скорост прави времето **двойно по-кратко** (обратна пропорционалност). През **$1662$ г.** физикът и химик **Робърт Бойл** доказва експериментално, че при постоянна температура налягането $P$ и обемът $V$ на газ са обратно пропорционални ($P \cdot V = k$). Разпознаването на тези два модела надгражда [[mathematics/arithmetic/rational/ratios-and-proportions|отношенията и пропорциите]] и е ключ към текстовите задачи и природните науки.`,
    notation: [
      {
        symbol: String.raw`y = k \cdot x \quad (k \neq 0)`,
        meaning: String.raw`**Пряка пропорционалност**: величината $y$ расте или намалява точно толкова пъти, колкото и $x$.`,
      },
      {
        symbol: String.raw`y = \frac{k}{x} \quad (k \neq 0,\, x \neq 0)`,
        meaning: String.raw`**Обратна пропорционалност**: когато $x$ нарасне $m$ пъти, $y$ намалява $m$ пъти, така че произведението $x \cdot y = k$ остава постоянно.`,
      },
      {
        symbol: String.raw`k = \frac{y}{x} \,\text{ или }\, k = x \cdot y`,
        meaning: String.raw`**Коефициент на пропорционалност**: постоянното число $k$, което определя еднозначно връзката между двете величини.`,
      },
      {
        symbol: String.raw`y \propto x,\quad y \propto \frac{1}{x}`,
        meaning: String.raw`**Символ за пропорционалност**: съкратен запис във физиката и математиката за права или обратна зависимост.`,
      },
    ],
    axiomsAndDefinitions: String.raw`Двата вида пропорционалност се различават по величината, която остава **инвариантна** (непроменлива) за всяка двойка съответни стойности $(x_1, y_1)$ и $(x_2, y_2)$:`,
    axiomsList: [
      String.raw`**Пряка пропорционалност (постоянно частно)**: за всяка двойка стойности при $x \neq 0$ отношението **$\frac{y_1}{x_1} = \frac{y_2}{x_2} = k$** е постоянно.`,
      String.raw`**Обратна пропорционалност (постоянно произведение)**: за всяка двойка стойности произведението **$x_1 \cdot y_1 = x_2 \cdot y_2 = k$** е постоянно.`,
      String.raw`**Графика на пряката пропорционалност**: права линия $y = kx$, минаваща през **началото на координатната система** $(0, 0)$.`,
      String.raw`**Графика на обратната пропорционалност**: **хипербола** $y = \frac{k}{x}$, чиито клонове се приближават до координатните оси, без да ги пресичат.`,
    ],
    theorem: String.raw`**Теорема за пропорциите при пряка и обратна зависимост**: за положителни величини $x_1, x_2, y_1, y_2$ пряката пропорционалност е равносилна на $\frac{y_2}{y_1} = \frac{x_2}{x_1}$, а обратната пропорционалност е равносилна на обърнатата пропорция $\frac{y_2}{y_1} = \frac{x_1}{x_2}$.`,
    proof: [
      {
        step: String.raw`**Стъпка 1 (Случай на пряка пропорционалност)**: нека $y = k x$ ($k \neq 0$), така че $y_1 = k x_1$ и $y_2 = k x_2$.`,
        formula: String.raw`\frac{y_2}{y_1} = \frac{k x_2}{k x_1} = \frac{x_2}{x_1}`,
        reason: String.raw`Коефициентът $k \neq 0$ се съкращава, което доказва, че отношението на $y$-стойностите съвпада с отношението на $x$-стойностите.`,
      },
      {
        step: String.raw`**Стъпка 2 (Случай на обратна пропорционалност)**: нека $y = \frac{k}{x}$ ($k \neq 0$), така че $y_1 = \frac{k}{x_1}$ и $y_2 = \frac{k}{x_2}$.`,
        formula: String.raw`\frac{y_2}{y_1} = \frac{k / x_2}{k / x_1} = \frac{k}{x_2} \cdot \frac{x_1}{k} = \frac{x_1}{x_2}`,
        reason: String.raw`Деленето на дроб е умножение по реципрочната дроб, затова $x_1$ и $x_2$ разменят местата си.`,
      },
      {
        step: String.raw`**Стъпка 3 (Правило на кръст за тройното правило)**: от двете пропорции изразяваме неизвестната стойност $y_2$.`,
        formula: String.raw`\text{Пряка: } y_2 = y_1 \cdot \frac{x_2}{x_1}, \qquad \text{Обратна: } y_2 = y_1 \cdot \frac{x_1}{x_2}`,
        reason: String.raw`Така простото тройно правило дава точния отговор веднага, щом определим посоката на зависимостта.`,
      },
      {
        step: String.raw`**Стъпка 4 (Бърз тест по таблица)**: проверяваме дали $\frac{y}{x}$ или $x \cdot y$ остава едно и също число за всички колони.`,
        formula: String.raw`\frac{y_i}{x_i} = \text{const} \iff \text{пряка}, \qquad x_i \cdot y_i = \text{const} \iff \text{обратна}`,
        reason: String.raw`Ако нито частното, нито произведението е постоянно (напр. $y = 2x + 3$), величините не са пропорционални.`,
      },
    ],
    keyProperties: [
      {
        title: 'Капанът на прибавената константа',
        formula: String.raw`y = 2x + 5 \implies \frac{y}{x} = 2 + \frac{5}{x} \neq \text{const}`,
        text: String.raw`Линейна връзка с ненулева начална такса (напр. таксиметрова тарифа) **не е** пряка пропорционалност, защото не минава през $(0, 0)$.`,
      },
      {
        title: 'Геометричен смисъл на хиперболата',
        formula: String.raw`S_{\text{правоъгълник}} = x \cdot y = k`,
        text: String.raw`Всяка точка $(x, y)$ върху хиперболата $y = \frac{k}{x}$ в първи квадрант образува с осите правоъгълник с **едно и също лице $k$**.`,
      },
      {
        title: 'Класически примери за пряка зависимост',
        formula: String.raw`C = p \cdot m, \quad s = v \cdot t \text{ (при пост. } v\text{)}, \quad P = 4a`,
        text: String.raw`Цена и количество, изминат път и време при постоянна скорост, обиколка на квадрат и страна $a$.`,
      },
      {
        title: 'Класически примери за обратна зависимост',
        formula: String.raw`t = \frac{s}{v}, \quad T = \frac{W}{n}, \quad P \cdot V = k`,
        text: String.raw`Време и скорост за фиксиран път, брой работници и дни за дадена работа, налягане и обем (закон на Бойл).`,
      },
    ],
    examples: [
      String.raw`**Пряка пропорционалност (цена и маса)**: $3\text{ kg}$ череши струват $13.50\text{ лв.}$ Колко струват $5\text{ kg}$? Намираме коефициента (цената за $1\text{ kg}$): $k = \frac{13.50}{3} = 4.50\text{ лв./kg}$. Следователно $5\text{ kg}$ струват $y = 4.50 \cdot 5 =$ **$22.50\text{ лв.}$**`,
      String.raw`**Обратна пропорционалност (работници и дни)**: $6$ работници боядисват сграда за $10$ дни. За колко дни ще я боядисат $15$ работници със същата производителност? Общият обем работа е постоянен: $k = 6 \cdot 10 = 60$ човекодни. Затова $15$ работници ще приключат за $t = \frac{60}{15} =$ **$4$ дни**.`,
    ],
    exercises: [
      {
        question: String.raw`Автомобил изминава разстоянието между два града за $4$ часа със скорост $90\text{ km/h}$. С каква скорост трябва да се движи, за да го измине за $3$ часа?`,
        solution: String.raw`Скоростта и времето са **обратно пропорционални**, понеже пътят е постоянен: $s = 90 \cdot 4 = 360\text{ km}$. За $3$ часа нужната скорост е $v = \frac{360}{3} =$ **$120\text{ km/h}$**.`,
      },
      {
        question: String.raw`Въз основа на таблицата $(x, y) \in \{(2, 18), (3, 12), (6, 6), (9, 4)\}$ определи вида на пропорционалността, намери коефициента $k$ и пресметни $y$ при $x = 12$.`,
        solution: String.raw`Проверяваме произведението: $2 \cdot 18 = 3 \cdot 12 = 6 \cdot 6 = 9 \cdot 4 = 36$. Понеже $x \cdot y = 36$ е постоянно, зависимостта е **обратна пропорционалност** с **$k = 36$**, т.е. $y = \frac{36}{x}$. При $x = 12$ получаваме $y = \frac{36}{12} =$ **$3$**.`,
      },
    ],
  },
  en: {
    title: 'Direct & Inverse Proportionality',
    history: String.raw`In everyday life, pairs of quantities often vary together in two opposite ways. Buying apples at a fixed unit price means twice the weight costs **twice as much** (direct proportionality). Traveling a fixed distance means driving twice as fast takes **half the time** (inverse proportionality). In **$1662$**, physicist and chemist **Robert Boyle** proved experimentally that at constant temperature, gas pressure $P$ and volume $V$ are inversely proportional ($P \cdot V = k$). Distinguishing these two models builds on [[mathematics/arithmetic/rational/ratios-and-proportions|ratios and proportions]] and unlocks word problems across science.`,
    notation: [
      {
        symbol: String.raw`y = k \cdot x \quad (k \neq 0)`,
        meaning: String.raw`**Direct proportionality**: $y$ scales by the exact same factor as $x$.`,
      },
      {
        symbol: String.raw`y = \frac{k}{x} \quad (k \neq 0,\, x \neq 0)`,
        meaning: String.raw`**Inverse proportionality**: multiplying $x$ by $m$ divides $y$ by $m$, keeping the product $x \cdot y = k$ constant.`,
      },
      {
        symbol: String.raw`k = \frac{y}{x} \,\text{ or }\, k = x \cdot y`,
        meaning: String.raw`**Constant of proportionality**: the fixed nonzero number $k$ that uniquely defines the relationship.`,
      },
      {
        symbol: String.raw`y \propto x,\quad y \propto \frac{1}{x}`,
        meaning: String.raw`**Proportionality symbol**: compact scientific shorthand for direct or inverse variation.`,
      },
    ],
    axiomsAndDefinitions: String.raw`Direct and inverse variation are distinguished by which algebraic combination stays **invariant** across every pair $(x_1, y_1)$ and $(x_2, y_2)$:`,
    axiomsList: [
      String.raw`**Direct variation (constant ratio)**: for every pair with $x \neq 0$, the quotient **$\frac{y_1}{x_1} = \frac{y_2}{x_2} = k$** stays constant.`,
      String.raw`**Inverse variation (constant product)**: for every pair, the product **$x_1 \cdot y_1 = x_2 \cdot y_2 = k$** stays constant.`,
      String.raw`**Graph of direct variation**: a straight line $y = kx$ passing through the **origin** $(0, 0)$.`,
      String.raw`**Graph of inverse variation**: a **hyperbola** $y = \frac{k}{x}$ whose branches approach both axes without touching them.`,
    ],
    theorem: String.raw`**Direct & Inverse Proportion Theorem**: for positive quantities $x_1, x_2, y_1, y_2$, direct proportionality is equivalent to $\frac{y_2}{y_1} = \frac{x_2}{x_1}$, whereas inverse proportionality is equivalent to the inverted ratio $\frac{y_2}{y_1} = \frac{x_1}{x_2}$.`,
    proof: [
      {
        step: String.raw`**Step 1 (Direct variation ratio)**: let $y = k x$ ($k \neq 0$), so $y_1 = k x_1$ and $y_2 = k x_2$.`,
        formula: String.raw`\frac{y_2}{y_1} = \frac{k x_2}{k x_1} = \frac{x_2}{x_1}`,
        reason: String.raw`The nonzero constant $k$ cancels, showing that $y$ changes in the same ratio as $x$.`,
      },
      {
        step: String.raw`**Step 2 (Inverse variation ratio)**: let $y = \frac{k}{x}$ ($k \neq 0$), so $y_1 = \frac{k}{x_1}$ and $y_2 = \frac{k}{x_2}$.`,
        formula: String.raw`\frac{y_2}{y_1} = \frac{k / x_2}{k / x_1} = \frac{k}{x_2} \cdot \frac{x_1}{k} = \frac{x_1}{x_2}`,
        reason: String.raw`Dividing fractions multiplies by the reciprocal, flipping $x_1$ and $x_2$.`,
      },
      {
        step: String.raw`**Step 3 (Rule-of-three formulas)**: solve each proportion directly for the unknown $y_2$.`,
        formula: String.raw`\text{Direct: } y_2 = y_1 \cdot \frac{x_2}{x_1}, \qquad \text{Inverse: } y_2 = y_1 \cdot \frac{x_1}{x_2}`,
        reason: String.raw`Once you identify whether the quantities move together or oppositely, one multiplication solves the problem.`,
      },
      {
        step: String.raw`**Step 4 (Instant table test)**: check whether $\frac{y}{x}$ or $x \cdot y$ stays constant across all data pairs.`,
        formula: String.raw`\frac{y_i}{x_i} = \text{const} \iff \text{direct}, \qquad x_i \cdot y_i = \text{const} \iff \text{inverse}`,
        reason: String.raw`If neither the ratio nor the product is constant (e.g., $y = 2x + 3$), the relation is not proportional.`,
      },
    ],
    keyProperties: [
      {
        title: 'The nonzero offset trap',
        formula: String.raw`y = 2x + 5 \implies \frac{y}{x} = 2 + \frac{5}{x} \neq \text{const}`,
        text: String.raw`A linear formula with a fixed base fee (like a taxi starting charge) is **not** direct proportionality because it misses $(0, 0)$.`,
      },
      {
        title: 'Constant-area rectangle on a hyperbola',
        formula: String.raw`\text{Area} = x \cdot y = k`,
        text: String.raw`Every point $(x, y)$ on the first-quadrant branch of $y = \frac{k}{x}$ spans a rectangle with the axes of **exact area $k$**.`,
      },
      {
        title: 'Classic direct variation examples',
        formula: String.raw`C = p \cdot m, \quad s = v \cdot t \text{ (fixed } v\text{)}, \quad P = 4a`,
        text: String.raw`Total cost vs. weight, distance vs. time at constant speed, and square perimeter vs. side length $a$.`,
      },
      {
        title: 'Classic inverse variation examples',
        formula: String.raw`t = \frac{s}{v}, \quad T = \frac{W}{n}, \quad P \cdot V = k`,
        text: String.raw`Travel time vs. speed for a fixed trip, crew size vs. days to finish a job, and Boyle’s gas law $P \cdot V = k$.`,
      },
    ],
    examples: [
      String.raw`**Direct variation (cost & weight)**: $3\text{ kg}$ of cherries cost $13.50\text{ €}$. How much do $5\text{ kg}$ cost? The unit rate is $k = \frac{13.50}{3} = 4.50\text{ €/kg}$, so $5\text{ kg}$ cost $y = 4.50 \cdot 5 =$ **$22.50\text{ €}$**.`,
      String.raw`**Inverse variation (workers & days)**: $6$ painters finish a building in $10$ days. How long will $15$ equally fast painters take? Total work stays constant at $k = 6 \cdot 10 = 60$ worker-days, so $15$ painters need $t = \frac{60}{15} =$ **$4$ days**.`,
    ],
    exercises: [
      {
        question: String.raw`A car travels between two cities in $4$ hours at $90\text{ km/h}$. What speed is needed to complete the same trip in $3$ hours?`,
        solution: String.raw`Speed and time are **inversely proportional** with constant distance $s = 90 \cdot 4 = 360\text{ km}$. To finish in $3$ hours, the car needs $v = \frac{360}{3} =$ **$120\text{ km/h}$**.`,
      },
      {
        question: String.raw`From the table $(x, y) \in \{(2, 18), (3, 12), (6, 6), (9, 4)\}$, identify the type of proportionality, find $k$, and compute $y$ when $x = 12$.`,
        solution: String.raw`Check products: $2 \cdot 18 = 3 \cdot 12 = 6 \cdot 6 = 9 \cdot 4 = 36$. Since $x \cdot y = 36$ is constant, this is **inverse proportionality** with **$k = 36$** ($y = \frac{36}{x}$). At $x = 12$, $y = \frac{36}{12} =$ **$3$**.`,
      },
    ],
  },
  interactive: {
    type: 'proportionality-lab',
    title: {
      bg: 'Лаборатория за пряка ($y = kx$) и обратна ($y = k/x$) пропорционалност',
      en: 'Direct ($y = kx$) vs. Inverse ($y = k/x$) Proportionality Lab',
    },
    intro: {
      bg: String.raw`Превключвай между **пряка** ($y = kx$, постоянно частно $y/x$) и **обратна** ($y = k/x$, постоянно лице $x \cdot y = k$) пропорционалност и мести $x$, за да видиш графиката и инварианта на живо.`,
      en: String.raw`Toggle between **direct** ($y = kx$, constant ratio $y/x$) and **inverse** ($y = k/x$, constant rectangle area $x \cdot y = k$) variation and slide $x$ to watch the graph and invariant live.`,
    },
  },
};
