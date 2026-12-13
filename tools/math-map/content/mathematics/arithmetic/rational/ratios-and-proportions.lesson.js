// Lesson: Ratios, Proportions, and Scale (BG + EN, complete rigorous foundation in clear literary prose)
export default {
  meta: {
    id: 'ratios-and-proportions',
    order: 3,
    year: -370,
    yearLabel: { bg: 'ок. 370 пр.н.е.', en: 'c. 370 BCE' },
    figure: { bg: 'Евдокс от Книд', en: 'Eudoxus of Cnidus' },
    timelineNote: {
      bg: 'Евдокс създава общата теория на отношенията и пропорциите, включена в Пета книга на „Елементи“ на Евклид.',
      en: 'Eudoxus builds the general theory of ratios and proportions preserved in Book V of Euclid’s Elements.',
    },
    historyImage: {
      wikiTitle: 'Euclid',
      caption: {
        bg: 'Евклид (ок. 300 пр.н.е.), съхранил общата теория на пропорциите на Евдокс в Пета книга на „Елементи“',
        en: 'Euclid (c. 300 BCE), who preserved Eudoxus’s general theory of proportions in Book V of the Elements',
      },
    },
    prerequisites: ['mathematics/arithmetic/rational/fractions'],
    next: [
      'mathematics/geometry/euclidean/similar-triangles',
      'mathematics/algebra/elementary/linear-equations',
    ],
  },
  bg: {
    title: 'Отношения, пропорции и мащаб',
    history: String.raw`Когато готвим рецепта за двойно повече гости, смесваме боя в определено съотношение или четем географска карта с мащаб **$1 : 100\,000$**, ние работим с **отношения** и **пропорции**. Още около **$370$ г. пр.н.е.** древногръцкият математик Евдокс от Книд създава стройната теория на пропорциите, която Евклид включва в прочутите си „Елементи“. **Пропорцията** е равенство на две [[mathematics/arithmetic/rational/fractions|отношения (дроби)]] и ни позволява да намерим неизвестна величина с едно умножение на кръст.`,
    notation: [
      {
        symbol: String.raw`a : b = \frac{a}{b}`,
        meaning: String.raw`**Отношение** на $a$ към $b$ ($b \neq 0$): показва колко пъти числото $a$ е по-голямо или по-малко от $b$.`,
      },
      {
        symbol: String.raw`\frac{a}{b} = \frac{c}{d}`,
        meaning: String.raw`**Пропорция** (записва се и като $a : b = c : d$): равенство между две отношения. Числата $a$ и $d$ са **крайните членове**, а $b$ и $c$ са **средните членове**.`,
      },
      {
        symbol: String.raw`a \cdot d = b \cdot c`,
        meaning: String.raw`**Основно свойство на пропорцията** („на кръст“): произведението на крайните членове е равно на произведението на средните.`,
      },
      {
        symbol: String.raw`y = k \cdot x`,
        meaning: String.raw`**Права пропорционалност**: когато $x$ се увеличи $n$ пъти, $y$ също се увеличава $n$ пъти (отношението $\frac{y}{x} = k$ е постоянно).`,
      },
      {
        symbol: String.raw`x \cdot y = k`,
        meaning: String.raw`**Обратна пропорционалност**: когато $x$ се увеличи $n$ пъти, $y$ намалява $n$ пъти (произведението им $k$ остава постоянно).`,
      },
      {
        symbol: String.raw`1 : M`,
        meaning: String.raw`**Мащаб** на карта или чертеж: **$1$** сантиметър върху картата съответства на **$M$** сантиметра в реалността.`,
      },
    ],
    axiomsAndDefinitions: String.raw`**Отношението** сравнява две величини чрез [[mathematics/arithmetic/rational/fractions|деление (дроб)]], а **пропорцията** твърди, че две двойки величини са в еднакво съотношение:`,
    axiomsList: [
      String.raw`Отношението $a : b$ **не се променя**, ако умножим или разделим и двата му члена с едно и също ненулево число (например **$6 : 9 = 2 : 3$**).`,
      String.raw`В пропорцията $a : b = c : d$ знаменателите $b$ и $d$ трябва да са **различни от нула**.`,
      String.raw`**Коефициент на пропорционалност** $k$: при права пропорционалност $k = \frac{y}{x}$, а при обратна пропорционалност $k = x \cdot y$.`,
      String.raw`При **мащаб** $1 : M$ реалната дължина се получава, като умножим дължината на чертежа по $M$ (в същите мерни единици).`,
    ],
    theorem: String.raw`**Основно свойство на пропорцията**: за ненулеви числа $b$ и $d$ равенството $\frac{a}{b} = \frac{c}{d}$ е вярно тогава и само тогава, когато **произведението на крайните членове е равно на произведението на средните**: $a \cdot d = b \cdot c$.`,
    proof: [
      {
        step: String.raw`Започваме с пропорцията $\frac{a}{b} = \frac{c}{d}$, където $b \neq 0$ и $d \neq 0$, и умножаваме двете страни по общия знаменател $b \cdot d$.`,
        formula: String.raw`\frac{a}{b} \cdot (b \cdot d) = \frac{c}{d} \cdot (b \cdot d)`,
        reason: String.raw`Умножаването на двете страни на равенство с едно и също ненулево число **запазва равенството**.`,
      },
      {
        step: String.raw`Съкращаваме $b$ вляво и $d$ вдясно.`,
        formula: String.raw`a \cdot d = c \cdot b = b \cdot c`,
        reason: String.raw`Така всяко вярно равенство на две дроби води до **равенството на произведенията на кръст**.`,
      },
      {
        step: String.raw`Сега проверяваме обратната посока: нека $a \cdot d = b \cdot c$ с $b \neq 0$ и $d \neq 0$. Делим двете страни на ненулевото произведение $b \cdot d$.`,
        formula: String.raw`\frac{a \cdot d}{b \cdot d} = \frac{b \cdot c}{b \cdot d}`,
        reason: String.raw`Тъй като нито $b$, нито $d$ е нула, произведението $b \cdot d$ също е различно от нула и делението е напълно законно.`,
      },
      {
        step: String.raw`Съкращаваме $d$ вляво и $b$ вдясно и се връщаме точно към пропорцията.`,
        formula: String.raw`\frac{a}{b} = \frac{c}{d}`,
        reason: String.raw`С това е доказана пълната **еквивалентност в двете посоки**, а за неизвестен член получаваме $d = \frac{b \cdot c}{a}$ (както при [[mathematics/algebra/elementary/linear-equations|линейните уравнения]]).`,
      },
    ],
    keyProperties: [
      {
        title: 'Намиране на неизвестен член',
        formula: String.raw`\frac{a}{b} = \frac{c}{x} \implies x = \frac{b \cdot c}{a}`,
        text: String.raw`Умножаваме известните членове **по диагонала** и делим на числото срещу неизвестното $x$.`,
      },
      {
        title: 'Размяна на средните или крайните членове',
        formula: String.raw`\frac{a}{b} = \frac{c}{d} \iff \frac{a}{c} = \frac{b}{d} \iff \frac{d}{b} = \frac{c}{a}`,
        text: String.raw`Размяната запазва същото произведение на кръст $a \cdot d = b \cdot c$, затова **пропорцията остава вярна**.`,
      },
      {
        title: 'Делене на число в дадено отношение',
        formula: String.raw`m : n \implies \text{части } \frac{m}{m + n} S \text{ и } \frac{n}{m + n} S`,
        text: String.raw`Ако делим $S$ в отношение $m : n$, първо намираме **$1$ дял** като $\frac{S}{m + n}$ и после умножаваме по $m$ и по $n$.`,
      },
      {
        title: 'Права срещу обратна пропорционалност',
        formula: String.raw`\text{права: } \frac{y_1}{x_1} = \frac{y_2}{x_2}, \qquad \text{обратна: } x_1 y_1 = x_2 y_2`,
        text: String.raw`Повече работници вършат същата работа за по-малко време (**обратна**), докато за повече часове се изминава по-дълъг път (**права**).`,
      },
    ],
    examples: [
      String.raw`Решаваме $\frac{3}{4} = \frac{15}{x}$. На кръст: $3 \cdot x = 4 \cdot 15 =$ **$60$**, откъдето $x = \frac{60}{3} =$ **$20$**.`,
      String.raw`Карта има мащаб **$1 : 50\,000$**. Разстояние **$4$ см** на картата отговаря на $4 \cdot 50\,000 = 200\,000$ см $= 2\,000$ м $=$ **$2$ км** в природата.`,
    ],
    exercises: [
      {
        question: String.raw`За $3$ кг ябълки плащаме $7.50$ лв. Колко ще струват $5$ кг от същите ябълки?`,
        solution: String.raw`Величините са **право пропорционални**: $\frac{3}{7.50} = \frac{5}{x}$, откъдето $x = \frac{5 \cdot 7.50}{3} = 5 \cdot 2.50 =$ **$12.50$ лв.**`,
      },
      {
        question: String.raw`Раздели числото $45$ на две части в отношение $2 : 7$.`,
        solution: String.raw`Общо имаме $2 + 7 =$ **$9$** равни дяла. Един дял е $45 : 9 =$ **$5$**. Двете части са $2 \cdot 5 =$ **$10$** и $7 \cdot 5 =$ **$35$** (проверка: $10 + 35 = 45$).`,
      },
    ],
  },
  en: {
    title: 'Ratios, Proportions, and Scale',
    history: String.raw`Scaling a recipe for twice as many guests, mixing paint in a fixed ratio, or reading a map drawn at scale **$1 : 100\,000$** all rely on **ratios** and **proportions**. Around **$370$ BCE** the Greek mathematician Eudoxus of Cnidus built a rigorous general theory of proportions, later preserved in Book V of Euclid’s Elements. A **proportion** states that two [[mathematics/arithmetic/rational/fractions|ratios (fractions)]] are equal, letting us solve for any missing measurement with a single cross-multiplication.`,
    notation: [
      {
        symbol: String.raw`a : b = \frac{a}{b}`,
        meaning: String.raw`**Ratio** of $a$ to $b$ ($b \neq 0$): shows how many times larger or smaller $a$ is compared to $b$.`,
      },
      {
        symbol: String.raw`\frac{a}{b} = \frac{c}{d}`,
        meaning: String.raw`**Proportion** (also written $a : b = c : d$): equality of two ratios. Numbers $a$ and $d$ are the **extremes**, while $b$ and $c$ are the **means**.`,
      },
      {
        symbol: String.raw`a \cdot d = b \cdot c`,
        meaning: String.raw`**Cross-multiplication property**: the product of the extremes equals the product of the means.`,
      },
      {
        symbol: String.raw`y = k \cdot x`,
        meaning: String.raw`**Direct proportionality**: multiplying $x$ by $n$ multiplies $y$ by the same factor $n$ (ratio $\frac{y}{x} = k$ stays constant).`,
      },
      {
        symbol: String.raw`x \cdot y = k`,
        meaning: String.raw`**Inverse proportionality**: multiplying $x$ by $n$ divides $y$ by $n$ (their product $k$ stays constant).`,
      },
      {
        symbol: String.raw`1 : M`,
        meaning: String.raw`Map or blueprint **scale**: **$1$** centimeter on the map represents **$M$** centimeters in real life.`,
      },
    ],
    axiomsAndDefinitions: String.raw`A **ratio** compares two quantities by [[mathematics/arithmetic/rational/fractions|division]], and a **proportion** asserts that two pairs share the same ratio:`,
    axiomsList: [
      String.raw`A ratio $a : b$ **stays unchanged** when both terms are multiplied or divided by the same nonzero number (such as **$6 : 9 = 2 : 3$**).`,
      String.raw`In the proportion $a : b = c : d$, both denominators $b$ and $d$ must be **nonzero**.`,
      String.raw`**Constant of proportionality** $k$: equals $\frac{y}{x}$ for direct variation and $x \cdot y$ for inverse variation.`,
      String.raw`At map **scale** $1 : M$, true distance equals map distance multiplied by $M$ (in the same units).`,
    ],
    theorem: String.raw`**Fundamental Property of Proportions**: for nonzero $b$ and $d$, $\frac{a}{b} = \frac{c}{d}$ holds if and only if the **cross products match**: $a \cdot d = b \cdot c$.`,
    proof: [
      {
        step: String.raw`Start from $\frac{a}{b} = \frac{c}{d}$ with $b \neq 0$ and $d \neq 0$, and multiply both sides by the common product $b \cdot d$.`,
        formula: String.raw`\frac{a}{b} \cdot (b \cdot d) = \frac{c}{d} \cdot (b \cdot d)`,
        reason: String.raw`Multiplying both sides of an equality by the same nonzero quantity **preserves equality**.`,
      },
      {
        step: String.raw`Cancel $b$ on the left and $d$ on the right.`,
        formula: String.raw`a \cdot d = c \cdot b = b \cdot c`,
        reason: String.raw`Every valid proportion produces **equal cross products**.`,
      },
      {
        step: String.raw`Now prove the reverse direction: suppose $a \cdot d = b \cdot c$ with $b \neq 0$ and $d \neq 0$. Divide both sides by $b \cdot d$.`,
        formula: String.raw`\frac{a \cdot d}{b \cdot d} = \frac{b \cdot c}{b \cdot d}`,
        reason: String.raw`Since neither $b$ nor $d$ is zero, $b \cdot d \neq 0$ and division is valid.`,
      },
      {
        step: String.raw`Cancel $d$ on the left and $b$ on the right to recover the proportion.`,
        formula: String.raw`\frac{a}{b} = \frac{c}{d}`,
        reason: String.raw`This establishes full **equivalence in both directions**, giving $d = \frac{b \cdot c}{a}$ for any unknown fourth term (just as in [[mathematics/algebra/elementary/linear-equations|linear equations]]).`,
      },
    ],
    keyProperties: [
      {
        title: 'Solving for an unknown term',
        formula: String.raw`\frac{a}{b} = \frac{c}{x} \implies x = \frac{b \cdot c}{a}`,
        text: String.raw`Multiply the known **diagonal pair** and divide by the number diagonally opposite to $x$.`,
      },
      {
        title: 'Swapping means or extremes',
        formula: String.raw`\frac{a}{b} = \frac{c}{d} \iff \frac{a}{c} = \frac{b}{d} \iff \frac{d}{b} = \frac{c}{a}`,
        text: String.raw`Swapping preserves the exact same cross product $a \cdot d = b \cdot c$, so the **proportion remains valid**.`,
      },
      {
        title: 'Splitting a total in a given ratio',
        formula: String.raw`m : n \implies \text{parts } \frac{m}{m + n} S \text{ and } \frac{n}{m + n} S`,
        text: String.raw`To divide $S$ in ratio $m : n$, find **one share** $\frac{S}{m + n}$ and multiply by $m$ and by $n$.`,
      },
      {
        title: 'Direct vs inverse variation',
        formula: String.raw`\text{direct: } \frac{y_1}{x_1} = \frac{y_2}{x_2}, \qquad \text{inverse: } x_1 y_1 = x_2 y_2`,
        text: String.raw`More workers finish the same job in fewer hours (**inverse**), whereas driving more hours covers greater distance (**direct**).`,
      },
    ],
    examples: [
      String.raw`Solve $\frac{3}{4} = \frac{15}{x}$. Cross-multiplying gives $3x = 4 \cdot 15 =$ **$60$**, so $x =$ **$20$**.`,
      String.raw`A map has scale **$1 : 50\,000$**. A **$4$ cm** segment on the map represents $4 \cdot 50\,000 = 200\,000$ cm $= 2\,000$ m $=$ **$2$ km**.`,
    ],
    exercises: [
      {
        question: String.raw`If $3$ kg of apples cost $7.50$, how much do $5$ kg of the same apples cost?`,
        solution: String.raw`Cost and mass are **directly proportional**: $\frac{3}{7.50} = \frac{5}{x}$, giving $x = \frac{5 \cdot 7.50}{3} =$ **$12.50$**.`,
      },
      {
        question: String.raw`Divide $45$ into two parts in the ratio $2 : 7$.`,
        solution: String.raw`Total shares equal $2 + 7 =$ **$9$**, so one share is $45 : 9 =$ **$5$**. The parts are $2 \cdot 5 =$ **$10$** and $7 \cdot 5 =$ **$35$**.`,
      },
    ],
  },
  interactive: {
    type: 'proportion-solver-lab',
    title: {
      bg: 'Пропорция на кръст: a / b = c / x',
      en: 'Cross-multiplication proportion solver: a / b = c / x',
    },
    intro: {
      bg: String.raw`Въведи трите известни числа $a$, $b$ и $c$, за да намериш неизвестното $x$, коефициента на мащабиране и визуалното сравнение на двете отношения.`,
      en: String.raw`Enter known terms $a$, $b$, and $c$ to solve for $x$, inspect the scale factor, and compare both ratios visually.`,
    },
  },
};
