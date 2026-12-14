// Lesson: Triangle Area Formulas & Heron's Formula — BG + EN
export default {
  meta: {
    id: 'heron-formula-and-triangle-area',
    order: 3.2,
    year: 60,
    yearLabel: { bg: 'ок. 60 г.', en: 'c. 60 CE' },
    figure: { bg: 'Херон Александрийски', en: 'Hero of Alexandria' },
    timelineNote: {
      bg: 'В „Метрика“ Херон Александрийски доказва прочутата формула за лице на триъгълник единствено по трите му страни: S = √(p(p−a)(p−b)(p−c)).',
      en: 'In “Metrica”, Hero of Alexandria proves the celebrated formula for a triangle’s area using only its three side lengths: S = √(p(p−a)(p−b)(p−c)).',
    },
    historyImage: {
      wikiTitle: 'Hero_of_Alexandria',
      caption: {
        bg: 'Херон Александрийски (ок. 10 - 70 г.), инженер и геометър, автор на „Метрика“ и формулата на Херон.',
        en: 'Hero of Alexandria (c. 10 - 70 CE), engineer and geometer, author of “Metrica” and Heron’s formula.',
      },
    },
    prerequisites: [
      'mathematics/geometry/euclidean/area-and-circle',
      'mathematics/geometry/euclidean/pythagorean-theorem',
    ],
    next: ['mathematics/geometry/trigonometry/law-of-cosines-and-sines'],
  },
  bg: {
    title: 'Лице на триъгълник и формула на Херон',
    history: String.raw`Земемерите в Древен Египет и Гърция лесно измервали с въже трите граници $a, b, c$ на триъгълна нива, но прокарването на точен перпендикуляр за височината $h_a$ на терен било трудно и бавно. Около **$60$ г.** **Херон Александрийски** публикува в своя наръчник *Метрика* забележителна симетрична формула, която пресмята [[mathematics/geometry/euclidean/area-and-circle|лицето на всеки триъгълник]] **само от дължините на трите му страни $a, b, c$**, без да са нужни нито височини, нито ъгли. Днес формулата на Херон стои редом с $S = \frac{1}{2}ah_a$, $S = p \cdot r$ и $S = \frac{abc}{4R}$ като единен комплект за решаване на триъгълници.`,
    notation: [
      {
        symbol: String.raw`p = \frac{a + b + c}{2}`,
        meaning: String.raw`**Полупериметър** на триъгълника: половината от обиколката $P = a + b + c$.`,
      },
      {
        symbol: String.raw`S = \sqrt{p(p-a)(p-b)(p-c)}`,
        meaning: String.raw`**Формула на Херон**: дава лицето $S$ директно от трите страни $a, b, c$.`,
      },
      {
        symbol: String.raw`r = \frac{S}{p}`,
        meaning: String.raw`**Радиус на вписаната окръжност**: разстоянието от центъра $I$ до всяка от трите страни.`,
      },
      {
        symbol: String.raw`R = \frac{abc}{4S}`,
        meaning: String.raw`**Радиус на описаната окръжност**: свързва лицето с произведението на трите страни.`,
      },
    ],
    axiomsAndDefinitions: String.raw`За да съществува неизроден триъгълник със страни $a, b, c > 0$, трябва да е изпълнено **неравенството на триъгълника**, което гарантира положителността на множителите в Херон:`,
    axiomsList: [
      String.raw`**Неравенство на триъгълника**: сборът на всеки две страни е строго по-голям от третата ($a + b > c$, $b + c > a$, $c + a > b$), което е еквивалентно на **$p - a > 0$, $p - b > 0$, $p - c > 0$**.`,
      String.raw`**Основна формула за лице**: **$S = \frac{1}{2} a h_a = \frac{1}{2} b h_b = \frac{1}{2} c h_c$**.`,
      String.raw`**Връзка с вписаната окръжност**: центърът $I$ дели $\triangle ABC$ на три триъгълника с височина $r$, откъдето **$S = \frac{a r + b r + c r}{2} = p \cdot r$**.`,
      String.raw`**Тригонометрична и описана формула**: **$S = \frac{1}{2}ab\sin\gamma = \frac{abc}{4R}$** (използва [[mathematics/geometry/trigonometry/law-of-cosines-and-sines|синусовата теорема]] $\sin\gamma = \frac{c}{2R}$).`,
    ],
    theorem: String.raw`**Формула на Херон**: за всеки триъгълник със страни $a, b, c$ и полупериметър $p = \frac{a + b + c}{2}$ лицето му е равно на $S = \sqrt{p(p - a)(p - b)(p - c)}$.`,
    proof: [
      {
        step: String.raw`**Стъпка 1 (Спускане на височината и Питагор)**: нека $c$ е най-голямата страна, а височината $h = h_c$ дели $c$ на отсечки $x$ и $c - x$.`,
        formula: String.raw`h^2 = b^2 - x^2 = a^2 - (c - x)^2 \implies x = \frac{b^2 + c^2 - a^2}{2c}`,
        reason: String.raw`Прилагаме [[mathematics/geometry/euclidean/pythagorean-theorem|Питагоровата теорема]] в двата правоъгълни триъгълника и изразяваме проекцията $x$.`,
      },
      {
        step: String.raw`**Стъпка 2 (Разлагане на $h^2$ като разлика на квадрати)**: заместваме $x$ в $h^2 = b^2 - x^2 = (b - x)(b + x)$.`,
        formula: String.raw`h^2 = \frac{2bc - (b^2 + c^2 - a^2)}{2c} \cdot \frac{2bc + (b^2 + c^2 - a^2)}{2c} = \frac{\bigl(a^2 - (b - c)^2\bigr)\bigl((b + c)^2 - a^2\bigr)}{4c^2}`,
        reason: String.raw`Групираме точните квадрати $(b - c)^2$ и $(b + c)^2$ чрез [[mathematics/algebra/elementary/polynomials-and-identities|формулите за съкратено умножение]].`,
      },
      {
        step: String.raw`**Стъпка 3 (Пълно разлагане на четири линейни множителя)**: прилагаме още веднъж разлика на квадрати върху двете скоби.`,
        formula: String.raw`4c^2 h^2 = (a + b + c)(b + c - a)(a + c - b)(a + b - c)`,
        reason: String.raw`Понеже $a + b + c = 2p$, имаме $b + c - a = 2(p - a)$, $a + c - b = 2(p - b)$ и $a + b - c = 2(p - c)$.`,
      },
      {
        step: String.raw`**Стъпка 4 (Преход към лицето $S = \frac{1}{2}ch$)**: заместваме четирите множителя с $2p, 2(p-a), 2(p-b), 2(p-c)$ и разделяме на $16$.`,
        formula: String.raw`16 S^2 = 4c^2 h^2 = 16\,p(p - a)(p - b)(p - c) \implies S = \sqrt{p(p - a)(p - b)(p - c)}`,
        reason: String.raw`Тъй като $S > 0$, извличаме аритметичния квадратен корен и завършваме доказателството.`,
      },
    ],
    keyProperties: [
      {
        title: 'Единен комплект от 5 формули за S',
        formula: String.raw`S = \frac{ah_a}{2} = \frac{ab\sin\gamma}{2} = \sqrt{p(p-a)(p-b)(p-c)} = pr = \frac{abc}{4R}`,
        text: String.raw`Приравняването на две различни формули за $S$ мигновено намира височина $h_a = \frac{2S}{a}$, вписан радиус $r = \frac{S}{p}$ или описан радиус $R = \frac{abc}{4S}$.`,
      },
      {
        title: 'Равностранен триъгълник (a = b = c)',
        formula: String.raw`p = \frac{3a}{2} \implies S = \sqrt{\frac{3a}{2}\cdot\left(\frac{a}{2}\right)^3} = \frac{a^2\sqrt{3}}{4}`,
        text: String.raw`Формулата на Херон моментално възпроизвежда класическата формула за лице на равностранен триъгълник.`,
      },
      {
        title: 'Херонови триъгълници (цели страни и цяло лице)',
        formula: String.raw`(13, 14, 15) \implies p = 21,\, S = \sqrt{21 \cdot 8 \cdot 7 \cdot 6} = 84`,
        text: String.raw`Триъгълникът $13$-$14$-$15$ е любим пример в олимпиадите: височината към $14$ е точно $h = 12$ и го дели на два питагорови триъгълника ($5$-$12$-$13$ и $9$-$12$-$15$).`,
      },
      {
        title: 'Граница на израждане (лице → 0)',
        formula: String.raw`a + b = c \implies p - c = 0 \implies S = 0`,
        text: String.raw`Когато сборът на две страни се изравни с третата, триъгълникът се сплесква в отсечка и множителят $(p - c)$ нулира лицето.`,
      },
    ],
    examples: [
      String.raw`**Херонов триъгълник със страни $13, 14, 15$**: пресмятаме $p = \frac{13 + 14 + 15}{2} = 21$. Тогава $p - a = 8$, $p - b = 7$, $p - c = 6$. По Херон **$S = \sqrt{21 \cdot 8 \cdot 7 \cdot 6} = \sqrt{7056} = 84$**. Оттук веднага намираме вписания радиус **$r = \frac{84}{21} = 4$** и височината към $14$: **$h_{14} = \frac{2 \cdot 84}{14} = 12$**.`,
      String.raw`**Равнобедрен триъгълник със страни $5, 5, 6$**: $p = \frac{5 + 5 + 6}{2} = 8$, затова **$S = \sqrt{8 \cdot 3 \cdot 3 \cdot 2} = \sqrt{144} = 12$**, $r = \frac{12}{8} = 1.5$ и $R = \frac{5 \cdot 5 \cdot 6}{4 \cdot 12} = 3.125$.`,
    ],
    exercises: [
      {
        question: String.raw`Намери лицето $S$, най-малката височина и радиуса $r$ на вписаната окръжност на триъгълник със страни $7\text{ cm}$, $8\text{ cm}$ и $9\text{ cm}$.`,
        solution: String.raw`Полупериметърът е $p = \frac{7 + 8 + 9}{2} = 12\text{ cm}$. По Херон **$S = \sqrt{12 \cdot 5 \cdot 4 \cdot 3} = \sqrt{720} = 12\sqrt{5}\text{ cm}^2$**. Най-малката височина е към най-голямата страна ($9$): **$h_9 = \frac{2 \cdot 12\sqrt{5}}{9} = \frac{8\sqrt{5}}{3}\text{ cm}$**. Вписаният радиус е **$r = \frac{12\sqrt{5}}{12} = \sqrt{5}\text{ cm}$**.`,
      },
      {
        question: String.raw`Намери радиуса $R$ на описаната окръжност на триъгълник със страни $13, 14, 15$.`,
        solution: String.raw`От примера вече знаем $S = 84$. Прилагаме $R = \frac{abc}{4S} = \frac{13 \cdot 14 \cdot 15}{4 \cdot 84} = \frac{2730}{336} =$ **$\frac{65}{8} = 8.125$**.`,
      },
    ],
  },
  en: {
    title: 'Triangle Area Formulas & Heron’s Formula',
    history: String.raw`Surveyors in ancient Egypt and Greece could easily pace or rope the three sides $a, b, c$ of a triangular plot, yet laying out a precise perpendicular altitude $h_a$ across uneven ground was slow and error-prone. Around **$60$ CE**, **Hero of Alexandria** published in *Metrica* a remarkably symmetric formula giving the [[mathematics/geometry/euclidean/area-and-circle|area of any triangle]] **strictly from its three side lengths $a, b, c$**, with no angles or heights needed. Today Heron’s formula sits alongside $S = \frac{1}{2}ah_a$, $S = p \cdot r$, and $S = \frac{abc}{4R}$ as a unified triangle-solving toolkit.`,
    notation: [
      {
        symbol: String.raw`p = \frac{a + b + c}{2}`,
        meaning: String.raw`**Semiperimeter** of the triangle: half of the perimeter $P = a + b + c$.`,
      },
      {
        symbol: String.raw`S = \sqrt{p(p-a)(p-b)(p-c)}`,
        meaning: String.raw`**Heron’s formula**: computes the area $S$ purely from the side lengths $a, b, c$.`,
      },
      {
        symbol: String.raw`r = \frac{S}{p}`,
        meaning: String.raw`**Inradius**: radius of the inscribed circle, measuring the distance from incenter $I$ to each side.`,
      },
      {
        symbol: String.raw`R = \frac{abc}{4S}`,
        meaning: String.raw`**Circumradius**: radius of the circumscribed circle, linking area to the product of the sides.`,
      },
    ],
    axiomsAndDefinitions: String.raw`A non-degenerate triangle with sides $a, b, c > 0$ exists precisely when the **triangle inequality** holds, guaranteeing every factor under Heron’s square root is positive:`,
    axiomsList: [
      String.raw`**Triangle inequality**: the sum of any two sides strictly exceeds the third ($a + b > c$, $b + c > a$, $c + a > b$), which is equivalent to **$p - a > 0$, $p - b > 0$, $p - c > 0$**.`,
      String.raw`**Base-height area formula**: **$S = \frac{1}{2} a h_a = \frac{1}{2} b h_b = \frac{1}{2} c h_c$**.`,
      String.raw`**Incircle decomposition**: the incenter $I$ splits $\triangle ABC$ into three sub-triangles of height $r$, so **$S = \frac{a r + b r + c r}{2} = p \cdot r$**.`,
      String.raw`**Sine & circumradius formulas**: **$S = \frac{1}{2}ab\sin\gamma = \frac{abc}{4R}$** (combining with the [[mathematics/geometry/trigonometry/law-of-cosines-and-sines|Law of Sines]] $\sin\gamma = \frac{c}{2R}$).`,
    ],
    theorem: String.raw`**Heron’s Formula**: for any triangle with sides $a, b, c$ and semiperimeter $p = \frac{a + b + c}{2}$, its area is $S = \sqrt{p(p - a)(p - b)(p - c)}$.`,
    proof: [
      {
        step: String.raw`**Step 1 (Drop an altitude & apply Pythagoras)**: let $c$ be the longest side and let altitude $h = h_c$ split $c$ into segments $x$ and $c - x$.`,
        formula: String.raw`h^2 = b^2 - x^2 = a^2 - (c - x)^2 \implies x = \frac{b^2 + c^2 - a^2}{2c}`,
        reason: String.raw`Equate the two [[mathematics/geometry/euclidean/pythagorean-theorem|Pythagorean]] expressions for $h^2$ and solve for $x$.`,
      },
      {
        step: String.raw`**Step 2 (Factor $h^2$ as a difference of squares)**: substitute $x$ into $h^2 = (b - x)(b + x)$.`,
        formula: String.raw`h^2 = \frac{2bc - (b^2 + c^2 - a^2)}{2c} \cdot \frac{2bc + (b^2 + c^2 - a^2)}{2c} = \frac{\bigl(a^2 - (b - c)^2\bigr)\bigl((b + c)^2 - a^2\bigr)}{4c^2}`,
        reason: String.raw`Group the perfect squares $(b - c)^2$ and $(b + c)^2$ using [[mathematics/algebra/elementary/polynomials-and-identities|polynomial identities]].`,
      },
      {
        step: String.raw`**Step 3 (Factor into four linear factors)**: apply difference of squares once more to both parentheses.`,
        formula: String.raw`4c^2 h^2 = (a + b + c)(b + c - a)(a + c - b)(a + b - c)`,
        reason: String.raw`With $a + b + c = 2p$, the four factors equal $2p$, $2(p - a)$, $2(p - b)$, and $2(p - c)$.`,
      },
      {
        step: String.raw`**Step 4 (Convert to area $S = \frac{1}{2}ch$)**: substitute the four semiperimeter factors and divide by $16$.`,
        formula: String.raw`16 S^2 = 4c^2 h^2 = 16\,p(p - a)(p - b)(p - c) \implies S = \sqrt{p(p - a)(p - b)(p - c)}`,
        reason: String.raw`Since $S > 0$, taking the principal square root completes the proof.`,
      },
    ],
    keyProperties: [
      {
        title: 'Unified 5-formula area toolkit',
        formula: String.raw`S = \frac{ah_a}{2} = \frac{ab\sin\gamma}{2} = \sqrt{p(p-a)(p-b)(p-c)} = pr = \frac{abc}{4R}`,
        text: String.raw`Equating any two area expressions solves immediately for altitudes ($h_a = \frac{2S}{a}$), inradius ($r = \frac{S}{p}$), or circumradius ($R = \frac{abc}{4S}$).`,
      },
      {
        title: 'Equilateral triangle specialization',
        formula: String.raw`p = \frac{3a}{2} \implies S = \sqrt{\frac{3a}{2}\cdot\left(\frac{a}{2}\right)^3} = \frac{a^2\sqrt{3}}{4}`,
        text: String.raw`Heron’s formula immediately recovers the standard area formula for an equilateral triangle of side $a$.`,
      },
      {
        title: 'Heronian triangles (integer sides & area)',
        formula: String.raw`(13, 14, 15) \implies p = 21,\, S = \sqrt{21 \cdot 8 \cdot 7 \cdot 6} = 84`,
        text: String.raw`The $13$-$14$-$15$ triangle is a classic gem: its altitude to side $14$ is exactly $12$, gluing together the $5$-$12$-$13$ and $9$-$12$-$15$ right triangles.`,
      },
      {
        title: 'Degenerate boundary (area → 0)',
        formula: String.raw`a + b = c \implies p - c = 0 \implies S = 0`,
        text: String.raw`When two sides merely sum to the third, the triangle collapses flat into a line segment and $(p - c)$ vanishes.`,
      },
    ],
    examples: [
      String.raw`**Heronian $13$-$14$-$15$ triangle**: $p = \frac{13 + 14 + 15}{2} = 21$, giving $p - a = 8$, $p - b = 7$, $p - c = 6$. Hence **$S = \sqrt{21 \cdot 8 \cdot 7 \cdot 6} = \sqrt{7056} = 84$**, inradius **$r = \frac{84}{21} = 4$**, and altitude to $14$ is **$h_{14} = \frac{2 \cdot 84}{14} = 12$**.`,
      String.raw`**Isosceles $5$-$5$-$6$ triangle**: $p = 8$, so **$S = \sqrt{8 \cdot 3 \cdot 3 \cdot 2} = \sqrt{144} = 12$**, $r = \frac{12}{8} = 1.5$, and $R = \frac{5 \cdot 5 \cdot 6}{4 \cdot 12} = 3.125$.`,
    ],
    exercises: [
      {
        question: String.raw`Find the area $S$, shortest altitude, and inradius $r$ of a triangle with sides $7\text{ cm}$, $8\text{ cm}$, and $9\text{ cm}$.`,
        solution: String.raw`Semiperimeter $p = \frac{7 + 8 + 9}{2} = 12\text{ cm}$. By Heron’s formula, **$S = \sqrt{12 \cdot 5 \cdot 4 \cdot 3} = \sqrt{720} = 12\sqrt{5}\text{ cm}^2$**. The shortest altitude drops to the longest side ($9$): **$h_9 = \frac{24\sqrt{5}}{9} = \frac{8\sqrt{5}}{3}\text{ cm}$**, and **$r = \frac{12\sqrt{5}}{12} = \sqrt{5}\text{ cm}$**.`,
      },
      {
        question: String.raw`Find the circumradius $R$ of the $13$-$14$-$15$ triangle.`,
        solution: String.raw`Using $S = 84$, we get $R = \frac{abc}{4S} = \frac{13 \cdot 14 \cdot 15}{4 \cdot 84} = \frac{2730}{336} =$ **$\frac{65}{8} = 8.125$**.`,
      },
    ],
  },
  interactive: {
    type: 'heron-area-lab',
    title: {
      bg: 'Лаборатория за лице на триъгълник (Херон, вписана окръжност $r$ и $R$)',
      en: 'Triangle Area & Heron’s Formula Lab (Incircle $r$, Altitude & $R$)',
    },
    intro: {
      bg: String.raw`Настройвай трите страни $a, b, c$ или избери класически триъгълник ($13$-$14$-$15$, $3$-$4$-$5$, $5$-$5$-$6$), за да видиш формулата на Херон, вписаната окръжност с радиус $r = S/p$, височината $h_c$ и проверката на неравенството на триъгълника.`,
      en: String.raw`Tune sides $a, b, c$ or pick a preset ($13$-$14$-$15$, $3$-$4$-$5$, $5$-$5$-$6$) to inspect Heron’s formula, the inscribed circle $r = S/p$, altitude $h_c$, and the triangle inequality check.`,
    },
  },
};
