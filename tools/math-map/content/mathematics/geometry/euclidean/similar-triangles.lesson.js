// Lesson: Similar Triangles and Proportions (BG + EN, complete rigorous foundation in clear literary prose)
export default {
  meta: {
    id: 'similar-triangles',
    order: 4,
    year: -585,
    yearLabel: { bg: 'ок. 585 пр.н.е.', en: 'c. 585 BCE' },
    figure: { bg: 'Талес от Милет', en: 'Thales of Miletus' },
    timelineNote: {
      bg: 'Талес измерва височината на Хеопсовата пирамида чрез сянката ѝ, поставяйки основите на подобието на фигури.',
      en: 'Thales measures the height of the Great Pyramid from its shadow, laying the foundation for geometric similarity.',
    },
    historyImage: {
      wikiTitle: 'Thales_of_Miletus',
      caption: {
        bg: 'Талес от Милет (ок. 624 - 546 пр.н.е.), измерил височината на пирамидата чрез подобни триъгълници',
        en: 'Thales of Miletus (c. 624 - 546 BCE), who measured the Great Pyramid using similar triangles',
      },
    },
    prerequisites: [
      'mathematics/geometry/euclidean/lines-and-angles',
      'mathematics/arithmetic/rational/fractions',
    ],
    next: ['mathematics/geometry/analytic/coordinate-plane'],
  },
  bg: {
    title: 'Подобни триъгълници и пропорции',
    history: String.raw`Как можеш да измериш височината на огромна пирамида или високо дърво, без да се катериш по тях? Според античните разкази около **$585$ г. пр.н.е.** **Талес от Милет** забива вертикална пръчка в пясъка до Хеопсовата пирамида. Слънчевите лъчи падат под **един и същ ъгъл** и образуват два триъгълника с напълно **еднаква форма, но различен размер**: единият с пирамидата и сянката ѝ, а другият с пръчката и нейната сянка. Така се ражда идеята за **подобие**: при еднакви ъгли всички съответни страни са увеличени или намалени с **едно и също число**.`,
    notation: [
      {
        symbol: String.raw`\sim`,
        meaning: String.raw`Знак за **подобие**: $\triangle ABC \sim \triangle A'B'C'$ означава, че единият триъгълник е точно мащабирано (уголемено или умалено) копие на другия.`,
      },
      {
        symbol: String.raw`\angle A = \angle A'`,
        meaning: String.raw`Равенство между **съответните ъгли** при върховете $A$ и $A'$ в двата триъгълника.`,
      },
      {
        symbol: String.raw`k`,
        meaning: String.raw`**Коефициент на подобие** ($k > 0$), числото, което показва колко пъти страните на втория триъгълник са по-дълги (или по-къси) от тези на първия: $k = \frac{a'}{a}$.`,
      },
      {
        symbol: String.raw`DE \parallel AB`,
        meaning: String.raw`Правата $DE$ е **успоредна** на страната $AB$, което отрязва малък подобен триъгълник при върха $C$.`,
      },
      {
        symbol: String.raw`P,\ P'`,
        meaning: String.raw`**Периметрите** (обиколките) на изходния и на мащабирания триъгълник.`,
      },
      {
        symbol: String.raw`S,\ S'`,
        meaning: String.raw`**Лицата** (площите) на изходния и на мащабирания триъгълник.`,
      },
    ],
    axiomsAndDefinitions: String.raw`Стъпвайки на [[mathematics/geometry/euclidean/lines-and-angles|ъглите при успоредни прави]] и [[mathematics/arithmetic/rational/fractions|отношенията като дроби]], казваме, че два триъгълника са **подобни**, когато съответните им ъгли са равни, а страните им растат или намаляват в една и съща [[mathematics/arithmetic/rational/ratios-and-proportions|пропорция]]:`,
    axiomsList: [
      String.raw`**Определение**: $\triangle ABC \sim \triangle A'B'C'$ означава, че $\angle A = \angle A'$, $\angle B = \angle B'$, $\angle C = \angle C'$ и $\frac{a'}{a} = \frac{b'}{b} = \frac{c'}{c} = k$ (всички съответни страни имат **едно и също отношение** $k > 0$).`,
      String.raw`**Първи признак (по два ъгъла)**: ако два ъгъла на единия триъгълник са равни на два ъгъла на другия, третите ъгли автоматично са равни (сборът е **$180^\circ$**) и триъгълниците са **подобни**.`,
      String.raw`**Втори признак (по две страни и ъгъл между тях)**: ако две двойки страни имат равно отношение ($\frac{a'}{a} = \frac{b'}{b}$) и ъглите между тях са равни, триъгълниците са **подобни**.`,
      String.raw`**Трети признак (по три страни)**: ако и трите двойки съответни страни имат равно отношение ($\frac{a'}{a} = \frac{b'}{b} = \frac{c'}{c} = k$), триъгълниците са **подобни**.`,
    ],
    theorem: String.raw`Ако права $DE$ е **успоредна** на страната $AB$ на $\triangle ABC$ и пресича страните $CA$ и $CB$ в точките $D$ и $E$, то отрязаният **$\triangle CDE \sim \triangle CAB$**, а **лицата** на всеки два подобни триъгълника с коефициент $k$ се отнасят като **$k^2$**.`,
    proof: [
      {
        step: String.raw`Сравняваме ъглите на малкия триъгълник $\triangle CDE$ и големия триъгълник $\triangle CAB$.`,
        formula: String.raw`\angle C = \angle C, \qquad \angle CDE = \angle CAB, \qquad \angle CED = \angle CBA`,
        reason: String.raw`Ъгълът при върха $C$ е **общ**. Тъй като $DE \parallel AB$, ъглите на същите позиции от едната страна на пресичащите прави $CA$ и $CB$ (съответни ъгли) са **равни**.`,
      },
      {
        step: String.raw`Щом ъглите на $\triangle CDE$ съвпадат с ъглите на $\triangle CAB$, двата триъгълника са **подобни** по признака за два ъгъла.`,
        formula: String.raw`\triangle CDE \sim \triangle CAB \implies \frac{CD}{CA} = \frac{CE}{CB} = \frac{DE}{AB} = k`,
        reason: String.raw`Това е **теоремата на Талес в триъгълник**: успоредната права отрязва отсечки с едно и също отношение $k$.`,
      },
      {
        step: String.raw`Сега разглеждаме произволни два подобни триъгълника с основи $a$ и $a' = k \cdot a$ и съответни височини $h$ и $h'$.`,
        formula: String.raw`a' = k \cdot a, \qquad h' = k \cdot h`,
        reason: String.raw`Височините образуват два подобни правоъгълни триъгълника със същия коефициент $k$, затова височината също се умножава по **$k$**.`,
      },
      {
        step: String.raw`Пресмятаме лицето $S'$ по [[mathematics/geometry/euclidean/area-and-circle|формулата за лице на триъгълник]] $S = \frac{a \cdot h}{2}$ и го сравняваме с $S$.`,
        formula: String.raw`S' = \frac{a' \cdot h'}{2} = \frac{(k \cdot a) \cdot (k \cdot h)}{2} = k^2 \cdot \frac{a \cdot h}{2} = k^2 \cdot S`,
        reason: String.raw`И основата, и височината се умножават по $k$, затова произведението им (лицето) се умножава по $k \cdot k =$ **$k^2$**.`,
      },
    ],
    keyProperties: [
      {
        title: 'Периметрите се отнасят като k',
        formula: String.raw`P' = a' + b' + c' = k(a + b + c) = k \cdot P`,
        text: String.raw`Ако увеличим всички страни на триъгълник **$k$ пъти**, общата му обиколка (периметърът) също расте **$k$ пъти**.`,
      },
      {
        title: 'Лицата се отнасят като k²',
        formula: String.raw`\frac{S'}{S} = k^2`,
        text: String.raw`При удвояване на страните (**$k = 2$**) периметърът става **$2$ пъти** по-голям, но лицето става **$2^2 = 4$ пъти** по-голямо.`,
      },
      {
        title: 'Измерване на височини чрез сенки',
        formula: String.raw`\frac{H}{S_{\text{сянка}}} = \frac{h}{s_{\text{сянка}}} \implies H = h \cdot \frac{S_{\text{сянка}}}{s_{\text{сянка}}}`,
        text: String.raw`В един и същ час от деня слънчевите лъчи са успоредни, затова вертикален предмет и сянката му образуват правоъгълни триъгълници с **еднакви ъгли**.`,
      },
      {
        title: 'Средна отсечка в триъгълник',
        formula: String.raw`M \text{ и } N \text{ среди на } CA, CB \implies MN \parallel AB \text{ и } MN = \frac{1}{2} AB`,
        text: String.raw`Отсечката, свързваща средите на две страни, отрязва подобен триъгълник с коефициент **$k = \frac{1}{2}$**, затова е успоредна на третата страна и равна на **половината** ѝ.`,
      },
    ],
    examples: [
      String.raw`Триъгълник има страни **$3$**, **$4$** и **$5$ см** (периметър **$12$ см** и лице **$6\text{ см}^2$**). Подобен на него триъгълник с коефициент $k =$ **$3$** има страни **$9$**, **$12$** и **$15$ см**, периметър $3 \cdot 12 =$ **$36$ см** и лице $3^2 \cdot 6 =$ **$54\text{ см}^2$**.`,
      String.raw`Вертикална пръчка с височина $h =$ **$2$ м** хвърля сянка $s =$ **$1.5$ м**. В същия момент дърво хвърля сянка $S =$ **$9$ м**. От $\frac{H}{9} = \frac{2}{1.5}$ намираме височината на дървото: $H = 2 \cdot \frac{9}{1.5} =$ **$12$ м**.`,
    ],
    exercises: [
      {
        question: String.raw`Два подобни триъгълника имат коефициент на подобие $k =$ **$2.5$**. Ако най-малката страна на първия е **$4$ см**, колко е съответната страна на втория и колко пъти е по-голямо лицето му?`,
        solution: String.raw`Съответната страна е $4 \cdot 2.5 =$ **$10$ см**. Лицето на втория триъгълник е $k^2 = 2.5^2 =$ **$6.25$ пъти** по-голямо.`,
      },
      {
        question: String.raw`Пръчка с височина **$1.8$ м** хвърля сянка **$1.2$ м**. Колко е висока сграда, чиято сянка в същия момент е **$16$ м**?`,
        solution: String.raw`От подобието $\frac{H}{16} = \frac{1.8}{1.2} = 1.5$ получаваме $H = 16 \cdot 1.5 =$ **$24$ м**.`,
      },
    ],
  },
  en: {
    title: 'Similar Triangles and Proportions',
    history: String.raw`How can you measure the height of a towering pyramid or a tall tree without climbing it? According to ancient accounts, around **585 BCE** **Thales of Miletus** planted a vertical staff in the sand beside the Great Pyramid of Giza. Because sunlight strikes at the **exact same angle**, the pyramid with its shadow and the staff with its shadow form two triangles of the **exact same shape but different scale**. This gave birth to **similarity**: whenever angles match, all corresponding sides scale by the **same multiplier**.`,
    notation: [
      {
        symbol: String.raw`\sim`,
        meaning: String.raw`Sign for **similarity**: $\triangle ABC \sim \triangle A'B'C'$ means one triangle is an exact scaled copy of the other.`,
      },
      {
        symbol: String.raw`\angle A = \angle A'`,
        meaning: String.raw`Equality of **corresponding angles** at vertices $A$ and $A'$ in the two triangles.`,
      },
      {
        symbol: String.raw`k`,
        meaning: String.raw`**Scale factor** ($k > 0$), the multiplier showing how many times longer or shorter each side of the second triangle is: $k = \frac{a'}{a}$.`,
      },
      {
        symbol: String.raw`DE \parallel AB`,
        meaning: String.raw`Line segment $DE$ is **parallel** to side $AB$, slicing off a smaller similar triangle near vertex $C$.`,
      },
      {
        symbol: String.raw`P,\ P'`,
        meaning: String.raw`The **perimeters** of the original and scaled triangles.`,
      },
      {
        symbol: String.raw`S,\ S'`,
        meaning: String.raw`The **areas** of the original and scaled triangles.`,
      },
    ],
    axiomsAndDefinitions: String.raw`Building on [[mathematics/geometry/euclidean/lines-and-angles|angles on parallel lines]] and [[mathematics/arithmetic/rational/fractions|ratios as fractions]], two triangles are **similar** when their matching angles are equal and all side lengths share one [[mathematics/arithmetic/rational/ratios-and-proportions|proportion]]:`,
    axiomsList: [
      String.raw`**Definition**: $\triangle ABC \sim \triangle A'B'C'$ means $\angle A = \angle A'$, $\angle B = \angle B'$, $\angle C = \angle C'$ and $\frac{a'}{a} = \frac{b'}{b} = \frac{c'}{c} = k$ (**one common scale factor** $k > 0$).`,
      String.raw`**AA Criterion (two angles)**: if two angles of one triangle equal two angles of another, the third angles automatically match (summing to **$180^\circ$**) and the triangles are **similar**.`,
      String.raw`**SAS Criterion (two sides and included angle)**: if two pairs of sides share the same ratio ($\frac{a'}{a} = \frac{b'}{b}$) and their included angles are equal, the triangles are **similar**.`,
      String.raw`**SSS Criterion (three sides)**: if all three pairs of corresponding sides share the same ratio ($\frac{a'}{a} = \frac{b'}{b} = \frac{c'}{c} = k$), the triangles are **similar**.`,
    ],
    theorem: String.raw`If a line $DE$ is **parallel** to side $AB$ of $\triangle ABC$ and meets sides $CA$ and $CB$ at $D$ and $E$, then **$\triangle CDE \sim \triangle CAB$**, and the **areas** of any two similar triangles with scale factor $k$ stand in the ratio **$k^2$**.`,
    proof: [
      {
        step: String.raw`Compare the angles of the smaller triangle $\triangle CDE$ and the full triangle $\triangle CAB$.`,
        formula: String.raw`\angle C = \angle C, \qquad \angle CDE = \angle CAB, \qquad \angle CED = \angle CBA`,
        reason: String.raw`Both triangles **share** vertex angle $C$. Because $DE \parallel AB$, corresponding angles standing on the same side along lines $CA$ and $CB$ are **equal**.`,
      },
      {
        step: String.raw`Because the angles of $\triangle CDE$ match those of $\triangle CAB$, the triangles are **similar** by the AA criterion.`,
        formula: String.raw`\triangle CDE \sim \triangle CAB \implies \frac{CD}{CA} = \frac{CE}{CB} = \frac{DE}{AB} = k`,
        reason: String.raw`This is **Thales’ intercept theorem** inside a triangle: a parallel cut trims proportional segments with one shared scale factor $k$.`,
      },
      {
        step: String.raw`Now take any two similar triangles with bases $a$ and $a' = k \cdot a$ and matching heights $h$ and $h'$.`,
        formula: String.raw`a' = k \cdot a, \qquad h' = k \cdot h`,
        reason: String.raw`Dropping the altitudes creates similar right triangles with the same scale factor $k$, so height also scales by **$k$**.`,
      },
      {
        step: String.raw`Compute the scaled area $S'$ using the [[mathematics/geometry/euclidean/area-and-circle|triangle area formula]] $S = \frac{a \cdot h}{2}$ and compare it to $S$.`,
        formula: String.raw`S' = \frac{a' \cdot h'}{2} = \frac{(k \cdot a) \cdot (k \cdot h)}{2} = k^2 \cdot \frac{a \cdot h}{2} = k^2 \cdot S`,
        reason: String.raw`Both base and height are multiplied by $k$, so their product (the area) is multiplied by $k \cdot k =$ **$k^2$**.`,
      },
    ],
    keyProperties: [
      {
        title: 'Perimeters scale by k',
        formula: String.raw`P' = a' + b' + c' = k(a + b + c) = k \cdot P`,
        text: String.raw`Scaling every side of a triangle by **$k$** multiplies its total perimeter by the exact same factor **$k$**.`,
      },
      {
        title: 'Areas scale by k²',
        formula: String.raw`\frac{S'}{S} = k^2`,
        text: String.raw`Doubling every side (**$k = 2$**) makes the perimeter **$2$ times** longer, yet makes the enclosed area **$2^2 = 4$ times** larger.`,
      },
      {
        title: 'Measuring tall objects using shadows',
        formula: String.raw`\frac{H}{S_{\text{shadow}}} = \frac{h}{s_{\text{shadow}}} \implies H = h \cdot \frac{S_{\text{shadow}}}{s_{\text{shadow}}}`,
        text: String.raw`At any moment, sun rays arrive parallel, so vertical objects and their shadows form right triangles with **equal angles**.`,
      },
      {
        title: 'Midsegment of a triangle',
        formula: String.raw`M, N \text{ midpoints of } CA, CB \implies MN \parallel AB \text{ and } MN = \frac{1}{2} AB`,
        text: String.raw`Joining the midpoints of two sides cuts off a similar triangle with **$k = \frac{1}{2}$**, making the segment parallel to the third side and **half its length**.`,
      },
    ],
    examples: [
      String.raw`A triangle has sides **$3$**, **$4$**, and **$5\text{ cm}$** (perimeter **$12\text{ cm}$**, area **$6\text{ cm}^2$**). A similar triangle scaled by $k =$ **$3$** has sides **$9$**, **$12$**, and **$15\text{ cm}$**, perimeter $3 \cdot 12 =$ **$36\text{ cm}$**, and area $3^2 \cdot 6 =$ **$54\text{ cm}^2$**.`,
      String.raw`A vertical stick of height $h =$ **$2\text{ m}$** casts a shadow $s =$ **$1.5\text{ m}$** while a tree casts a shadow $S =$ **$9\text{ m}$**. From $\frac{H}{9} = \frac{2}{1.5}$ we find $H = 2 \cdot \frac{9}{1.5} =$ **$12\text{ m}$**.`,
    ],
    exercises: [
      {
        question: String.raw`Two similar triangles have scale factor $k =$ **$2.5$**. If the shortest side of the first is **$4\text{ cm}$**, find the matching side of the second and the ratio of their areas.`,
        solution: String.raw`The corresponding side is $4 \cdot 2.5 =$ **$10\text{ cm}$**, and the second triangle’s area is $k^2 = 2.5^2 =$ **$6.25$ times** larger.`,
      },
      {
        question: String.raw`A **$1.8\text{ m}$** pole casts a **$1.2\text{ m}$** shadow. How tall is a building casting a **$16\text{ m}$** shadow at the same time?`,
        solution: String.raw`By similarity, $\frac{H}{16} = \frac{1.8}{1.2} = 1.5$, giving $H = 16 \cdot 1.5 =$ **$24\text{ m}$**.`,
      },
    ],
  },
  interactive: {
    type: 'similar-triangles-lab',
    title: {
      bg: 'Мащабиране на подобни триъгълници: коефициент k и лице k²',
      en: 'Scaling similar triangles: ratio k and area k²',
    },
    intro: {
      bg: String.raw`Промени коефициента на подобие $k$ и страните на началния триъгълник, за да видиш как ъглите остават непроменени, страните и периметърът растат $k$ пъти, а лицето расте $k^2$ пъти.`,
      en: String.raw`Adjust the scale factor $k$ and base triangle dimensions to see how angles stay unchanged while sides and perimeter grow by $k$ and area grows by $k^2$.`,
    },
  },
};
