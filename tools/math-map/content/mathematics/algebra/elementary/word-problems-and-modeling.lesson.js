// Lesson: Word Problems & Algebraic Modeling (Motion, Work, Mixtures) — BG + EN
export default {
  meta: {
    id: 'word-problems-and-modeling',
    order: 1.8,
    year: 250,
    yearLabel: { bg: 'ок. 250 г.', en: 'c. 250 CE' },
    figure: { bg: 'Диофант Александрийски', en: 'Diophantus of Alexandria' },
    timelineNote: {
      bg: 'В „Аритметика“ Диофант превежда словесни задачи за възрасти, смеси и цени на символен език с неизвестно x.',
      en: 'In Arithmetica, Diophantus translates verbal puzzles about ages, mixtures, and prices into symbolic equations with an unknown x.',
    },
    historyImage: {
      wikiTitle: 'Diophantine_equation',
      caption: {
        bg: 'Издание на „Аритметика“ на Диофант Александрийски (ок. 250 г.), основоположник на алгебричното моделиране.',
        en: 'Edition of Arithmetica by Diophantus of Alexandria (c. 250 CE), pioneer of algebraic modeling.',
      },
    },
    prerequisites: [
      'mathematics/algebra/elementary/linear-equations',
      'mathematics/arithmetic/rational/ratios-and-proportions',
      'mathematics/arithmetic/rational/percentages-and-means',
    ],
    next: [
      'mathematics/algebra/elementary/systems-of-linear-equations',
      'mathematics/algebra/elementary/rational-and-radical-equations',
    ],
  },
  bg: {
    title: 'Текстови задачи и алгебрично моделиране (движение, работа, смеси)',
    history: String.raw`Защо текстовите задачи изглеждат трудни, щом уравненията зад тях често са съвсем кратки? Защото истинското изкуство е **преводът от български на езика на алгебрата**: да избереш подходящо неизвестно $x$ и да откриеш величината, която **се запазва** или свързва двете страни на равенството. Около **$250$ г.** **Диофант Александрийски** прави първата голяма стъпка в „Аритметика“, като записва словесни задачи с един кратък символ за неизвестното (дори възрастта му е запазена в прочута стихотворна задача върху надгробния му камък!). Всички класически училищни текстови задачи се свеждат до **три ясни модела**: движение, съвместна работа и смеси.`,
    notation: [
      {
        symbol: String.raw`s = v \cdot t`,
        meaning: String.raw`**Закон за равномерно движение**: пътят $s$ е произведение от скоростта $v$ и времето $t$ (в съгласувани мерни единици, например $\text{km}$, $\text{km/h}$, $\text{h}$).`,
      },
      {
        symbol: String.raw`A = P \cdot t, \quad P = \frac{1}{T}`,
        meaning: String.raw`**Модел за работа**: ако един работник или тръба върши цялата работа $A = 1$ за време $T$, неговата производителност е $\frac{1}{T}$ работа за час.`,
      },
      {
        symbol: String.raw`m_{\text{вещ}} = c \cdot m`,
        meaning: String.raw`**Модел за смеси и разтвори**: количеството чисто вещество (сол, захар, мед) е концентрацията $c$ (като дроб или процент), умножена по общата маса $m$.`,
      },
      {
        symbol: String.raw`x`,
        meaning: String.raw`**Неизвестната величина**: избираме за $x$ най-удобната базова величина (често времето, по-малката скорост или търсената маса), после изразяваме останалите чрез $x$.`,
      },
    ],
    axiomsAndDefinitions: String.raw`Всеки текстови проблем се решава по един и същи **4-стъпков алгебричен алгоритъм**, използващ [[mathematics/algebra/elementary/linear-equations|линейни уравнения]] и [[mathematics/arithmetic/rational/ratios-and-proportions|пропорции]]:`,
    axiomsList: [
      String.raw`**Стъпка 1 (Избор на неизвестно и единици)**: записваме ясно какво означава $x$ и привеждаме всички величини в **едни и същи мерни единици** (напр. минути в часове: $30\text{ min} = \frac{1}{2}\text{ h}$).`,
      String.raw`**Стъпка 2 (Таблица с три колони)**: попълваме таблицата (Път - Скорост - Време, Работа - Производителност - Време, или Маса - Процент - Чисто вещество).`,
      String.raw`**Стъпка 3 (Уравнение за баланс / инвариант)**: приравняваме запазващата се величина (общ път $s_1 + s_2 = S$, обща работа $A_1 + A_2 = 1$, или общо чисто вещество $c_1 m_1 + c_2 m_2 = c (m_1 + m_2)$).`,
      String.raw`**Стъпка 4 (Проверка по смисъл)**: проверяваме дали намереното $x$ е положително, разумно по големина и отговаря на **точно зададения въпрос** в условието.`,
    ],
    theorem: String.raw`**Основни формули за трите класически модела**: (1) Двама движещи се един срещу друг със скорости $v_1, v_2$ от разстояние $S$ се срещат след **$t = \frac{S}{v_1 + v_2}$**, (2) две тръби, пълнещи басейн поотделно за $t_1$ и $t_2$, заедно го пълнят за **$t = \frac{t_1 t_2}{t_1 + t_2}$**, и (3) при смесване на разтвори $(m_1, c_1)$ и $(m_2, c_2)$ крайната концентрация е претегленото средно **$c = \frac{c_1 m_1 + c_2 m_2}{m_1 + m_2}$**.`,
    proof: [
      {
        step: String.raw`**Стъпка 1 (Среща при движение)**: за време $t$ до срещата първият изминава $s_1 = v_1 t$, а вторият $s_2 = v_2 t$.`,
        formula: String.raw`v_1 t + v_2 t = S \implies (v_1 + v_2) t = S \implies t = \frac{S}{v_1 + v_2}`,
        reason: String.raw`Двамата покриват заедно цялото разстояние $S$ без застъпване, а скоростите на сближаване се събират.`,
      },
      {
        step: String.raw`**Стъпка 2 (Съвместна работа)**: за $1$ час първата тръба пълни $\frac{1}{t_1}$ от басейна, а втората $\frac{1}{t_2}$.`,
        formula: String.raw`\left(\frac{1}{t_1} + \frac{1}{t_2}\right) t = 1 \implies \frac{t_1 + t_2}{t_1 t_2} \cdot t = 1 \implies t = \frac{t_1 t_2}{t_1 + t_2}`,
        reason: String.raw`Не се събират времената, а **производителностите** (частите работа за единица време). Общата работа при пълен басейн е $1$.`,
      },
      {
        step: String.raw`**Стъпка 3 (Запазване на чистото вещество при смесване)**: чистото вещество в новия разтвор е сборът от чистото вещество в двата изходни разтвора.`,
        formula: String.raw`c_1 m_1 + c_2 m_2 = c \cdot (m_1 + m_2)`,
        reason: String.raw`При преливане на два разтвора нито грам сол или вода не изчезва: общата маса е $m_1 + m_2$, а общата сол е $c_1 m_1 + c_2 m_2$.`,
      },
      {
        step: String.raw`**Стъпка 4 (Изразяване на крайната концентрация $c$)**: делим двете страни на положителната обща маса $m_1 + m_2$.`,
        formula: String.raw`c = \frac{c_1 m_1 + c_2 m_2}{m_1 + m_2}`,
        reason: String.raw`Формулата автоматично гарантира, че новата концентрация $c$ лежи строго между $c_1$ и $c_2$, по-близо до по-тежкия разтвор.`,
      },
    ],
    keyProperties: [
      {
        title: 'Движение по река (по и срещу течението)',
        formula: String.raw`v_{\text{по}} = v_{\text{лодка}} + v_{\text{теч}}, \qquad v_{\text{срещу}} = v_{\text{лодка}} - v_{\text{теч}}`,
        text: String.raw`Течението помага в едната посока и пречи в обратната, като разликата между двете скорости е точно $2 v_{\text{теч}}$.`,
      },
      {
        title: 'Средна скорост: не е средно аритметично!',
        formula: String.raw`v_{\text{ср}} = \frac{s_{\text{общ}}}{t_{\text{общ}}}, \quad \text{при равни пътища: } v_{\text{ср}} = \frac{2 v_1 v_2}{v_1 + v_2}`,
        text: String.raw`Ако отидеш с $60\text{ km/h}$ и се върнеш по същия път с $40\text{ km/h}$, средната скорост е $48\text{ km/h}$ (хармонично средно), а не $50\text{ km/h}$!`,
      },
      {
        title: 'Добавяне на чиста вода или чисто вещество',
        formula: String.raw`\text{Чиста вода: } c = 0\%, \qquad \text{Чиста сол: } c = 100\%`,
        text: String.raw`Когато разреждаме с вода, добавяме маса с $c = 0$, а когато досипваме чиста сол, добавяме маса с $c = 1$.`,
      },
      {
        title: 'Настигане в една и съща посока',
        formula: String.raw`t_{\text{наст}} = \frac{S_0}{v_{\text{бърз}} - v_{\text{бавен}}} \quad (v_{\text{бърз}} > v_{\text{бавен}})`,
        text: String.raw`Когато по-бързият гони по-бавния с преднина $S_0$, скоростите се изваждат вместо да се събират.`,
      },
    ],
    examples: [
      String.raw`**Две тръби пълнят басейн**: първата го пълни за $6\text{ h}$, а втората за $3\text{ h}$. За $1$ час заедно пълнят $\frac{1}{6} + \frac{1}{3} = \frac{3}{6} = \frac{1}{2}$ от басейна, следователно целият басейн се пълни за **$t = \frac{6 \cdot 3}{6 + 3} = 2\text{ h}$**.`,
      String.raw`**Смесване на солени разтвори**: смесваме $300\text{ g}$ разтвор с $10\%$ сол и $200\text{ g}$ с $35\%$ сол. Чистата сол е $0.10 \cdot 300 + 0.35 \cdot 200 = 30 + 70 = 100\text{ g}$ в общо $500\text{ g}$ разтвор, затова концентрацията е $\frac{100}{500} =$ **$20\%$**.`,
    ],
    exercises: [
      {
        question: String.raw`Два автомобила тръгват едновременно един срещу друг от два града на разстояние $270\text{ km}$ със скорости $50\text{ km/h}$ и $40\text{ km/h}$. След колко часа ще се срещнат и колко километра ще е изминал първият?`,
        solution: String.raw`Скоростта на сближаване е $50 + 40 = 90\text{ km/h}$, затова времето до срещата е $t = \frac{270}{90} = \mathbf{3\text{ h}}$. Първият автомобил изминава $s_1 = 50 \cdot 3 = \mathbf{150\text{ km}}$.`,
      },
      {
        question: String.raw`Колко грама чиста вода ($0\%$) трябва да добавим към $400\text{ g}$ захарен сироп с концентрация $25\%$, за да получим разтвор с концентрация $20\%$?`,
        solution: String.raw`Чистата захар остава неизменна: $0.25 \cdot 400 = 100\text{ g}$. При добавяне на $x\text{ g}$ вода получаваме $0.20 (400 + x) = 100 \implies 400 + x = 500 \implies$ **$x = 100\text{ g}$ вода**.`,
      },
    ],
  },
  en: {
    title: 'Word Problems & Algebraic Modeling (Motion, Work, Mixtures)',
    history: String.raw`Why do word problems feel intimidating even when the underlying equation takes two lines to solve? Because the real skill is **translation from everyday language into algebra**: choosing a clean unknown $x$ and spotting the **conserved quantity** linking both sides of the equation. Around **$250\text{ CE}$**, **Diophantus of Alexandria** pioneered this craft in “Arithmetica” using a compact symbol for the unknown (even his own lifespan was preserved as a famous poetic riddle!). Almost every classic school word problem reduces to **three transparent models**: uniform motion, combined work, and mixtures.`,
    notation: [
      {
        symbol: String.raw`s = v \cdot t`,
        meaning: String.raw`**Uniform motion law**: distance $s$ equals speed $v$ times time $t$ (in matching units such as $\text{km}$, $\text{km/h}$, $\text{h}$).`,
      },
      {
        symbol: String.raw`A = P \cdot t, \quad P = \frac{1}{T}`,
        meaning: String.raw`**Work-rate model**: if a worker or pipe completes one whole job ($A = 1$) in time $T$, its hourly rate is $\frac{1}{T}$ job per hour.`,
      },
      {
        symbol: String.raw`m_{\text{solute}} = c \cdot m`,
        meaning: String.raw`**Mixture model**: the amount of pure solute (salt, sugar, metal) equals concentration $c$ (as a decimal or percent) times total mass $m$.`,
      },
      {
        symbol: String.raw`x`,
        meaning: String.raw`**The unknown**: assign $x$ to the cleanest base quantity (often time, slower speed, or added mass), then express all other quantities in terms of $x$.`,
      },
    ],
    axiomsAndDefinitions: String.raw`Every word problem yields to the same **4-step modeling recipe**, combining [[mathematics/algebra/elementary/linear-equations|linear equations]] and [[mathematics/arithmetic/rational/ratios-and-proportions|proportions]]:`,
    axiomsList: [
      String.raw`**Step 1 (Define $x$ & unify units)**: state clearly what $x$ measures and convert all units to one system (e.g., $30\text{ min} = \frac{1}{2}\text{ h}$).`,
      String.raw`**Step 2 (3-column table)**: organize the quantities (Distance - Speed - Time, Work - Rate - Time, or Mass - Concentration - Pure Solute).`,
      String.raw`**Step 3 (Conservation equation)**: equate the preserved total (total distance $s_1 + s_2 = S$, whole job $A_1 + A_2 = 1$, or total pure solute $c_1 m_1 + c_2 m_2 = c(m_1 + m_2)$).`,
      String.raw`**Step 4 (Reality check)**: verify that $x$ is positive, reasonable in scale, and directly answers the exact question asked.`,
    ],
    theorem: String.raw`**Core Formulas for the Three Classic Models**: (1) Two travelers approaching each other at speeds $v_1, v_2$ from distance $S$ meet after **$t = \frac{S}{v_1 + v_2}$**, (2) two pipes filling a pool alone in $t_1, t_2$ fill it together in **$t = \frac{t_1 t_2}{t_1 + t_2}$**, and (3) mixing solutions $(m_1, c_1)$ and $(m_2, c_2)$ yields the weighted-average concentration **$c = \frac{c_1 m_1 + c_2 m_2}{m_1 + m_2}$**.`,
    proof: [
      {
        step: String.raw`**Step 1 (Meeting motion)**: in time $t$ until meeting, the travelers cover $s_1 = v_1 t$ and $s_2 = v_2 t$.`,
        formula: String.raw`v_1 t + v_2 t = S \implies (v_1 + v_2) t = S \implies t = \frac{S}{v_1 + v_2}`,
        reason: String.raw`Together they span the entire separation $S$ without overlap, so closing speeds add.`,
      },
      {
        step: String.raw`**Step 2 (Combined work)**: each hour, pipe 1 fills $\frac{1}{t_1}$ of the pool and pipe 2 fills $\frac{1}{t_2}$.`,
        formula: String.raw`\left(\frac{1}{t_1} + \frac{1}{t_2}\right) t = 1 \implies \frac{t_1 + t_2}{t_1 t_2} \cdot t = 1 \implies t = \frac{t_1 t_2}{t_1 + t_2}`,
        reason: String.raw`We add **rates**, never times! One full pool corresponds to total work $A = 1$.`,
      },
      {
        step: String.raw`**Step 3 (Conservation of pure solute)**: the pure solute in the mixture equals the sum of pure solutes from the two original solutions.`,
        formula: String.raw`c_1 m_1 + c_2 m_2 = c \cdot (m_1 + m_2)`,
        reason: String.raw`Pouring two solutions together neither creates nor destroys solute: total mass is $m_1 + m_2$ and total solute is $c_1 m_1 + c_2 m_2$.`,
      },
      {
        step: String.raw`**Step 4 (Solve for final concentration $c$)**: divide both sides by the positive total mass $m_1 + m_2$.`,
        formula: String.raw`c = \frac{c_1 m_1 + c_2 m_2}{m_1 + m_2}`,
        reason: String.raw`The weighted average always falls strictly between $c_1$ and $c_2$, pulled toward whichever solution has greater mass.`,
      },
    ],
    keyProperties: [
      {
        title: 'River motion (downstream & upstream)',
        formula: String.raw`v_{\text{down}} = v_{\text{boat}} + v_{\text{current}}, \qquad v_{\text{up}} = v_{\text{boat}} - v_{\text{current}}`,
        text: String.raw`The current boosts speed downstream and opposes it upstream, and their difference is always $2 v_{\text{current}}$.`,
      },
      {
        title: 'Average speed is not the arithmetic mean',
        formula: String.raw`v_{\text{avg}} = \frac{s_{\text{total}}}{t_{\text{total}}}, \quad \text{equal distances: } v_{\text{avg}} = \frac{2 v_1 v_2}{v_1 + v_2}`,
        text: String.raw`Driving out at $60\text{ km/h}$ and back along the same road at $40\text{ km/h}$ gives an average speed of $48\text{ km/h}$ (harmonic mean), not $50\text{ km/h}$!`,
      },
      {
        title: 'Adding pure water or pure solute',
        formula: String.raw`\text{Pure water: } c = 0\%, \qquad \text{Pure salt: } c = 100\%`,
        text: String.raw`Diluting with water adds mass with $c = 0$, while dissolving pure salt adds mass with $c = 1$.`,
      },
      {
        title: 'Catch-up motion in the same direction',
        formula: String.raw`t_{\text{catch}} = \frac{S_0}{v_{\text{fast}} - v_{\text{slow}}} \quad (v_{\text{fast}} > v_{\text{slow}})`,
        text: String.raw`When a faster traveler chases a head start $S_0$, speeds subtract instead of adding.`,
      },
    ],
    examples: [
      String.raw`**Two pipes filling a pool**: pipe 1 takes $6\text{ h}$ and pipe 2 takes $3\text{ h}$. Together they fill $\frac{1}{6} + \frac{1}{3} = \frac{1}{2}$ per hour, completing the pool in **$t = \frac{6 \cdot 3}{6 + 3} = 2\text{ h}$**.`,
      String.raw`**Mixing salt solutions**: mixing $300\text{ g}$ of $10\%$ brine with $200\text{ g}$ of $35\%$ brine gives $30 + 70 = 100\text{ g}$ of salt in $500\text{ g}$ total, yielding concentration $\frac{100}{500} =$ **$20\%$**.`,
    ],
    exercises: [
      {
        question: String.raw`Two cars depart simultaneously toward each other from towns $270\text{ km}$ apart at $50\text{ km/h}$ and $40\text{ km/h}$. When do they meet, and how far has the first car traveled?`,
        solution: String.raw`Closing speed is $50 + 40 = 90\text{ km/h}$, so meeting time is $t = \frac{270}{90} = \mathbf{3\text{ h}}$. Distance covered by the first car: $s_1 = 50 \cdot 3 = \mathbf{150\text{ km}}$.`,
      },
      {
        question: String.raw`How many grams of pure water ($0\%$) must be added to $400\text{ g}$ of a $25\%$ sugar syrup to dilute it to $20\%$?`,
        solution: String.raw`Pure sugar stays constant at $0.25 \cdot 400 = 100\text{ g}$. Adding $x\text{ g}$ of water gives $0.20 (400 + x) = 100 \implies 400 + x = 500 \implies$ **$x = 100\text{ g}$ of water**.`,
      },
    ],
  },
  interactive: {
    type: 'word-problems-lab',
    title: {
      bg: 'Лаборатория за текстови задачи: движение, работа и смеси',
      en: 'Word Problems Lab: Motion, Combined Work & Mixtures',
    },
    intro: {
      bg: String.raw`Избери един от трите класически модела („Движение“, „Работа“ или „Смеси“) и променяй параметрите, за да видиш нагледната схема, съставеното уравнение и точното решение стъпка по стъпка.`,
      en: String.raw`Pick one of the three classic models (“Motion”, “Work”, or “Mixtures”) and adjust the parameters to see the visual diagram, algebraic equation, and exact step-by-step solution.`,
    },
  },
};
