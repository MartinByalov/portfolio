// Lesson: Menelaus' and Ceva's Theorems (BG + EN)
export default {
  meta: {
    id: 'menelaus-and-ceva-theorems',
    order: 4.5,
    year: 1678,
    yearLabel: { bg: '1678 г.', en: '1678' },
    figure: { bg: 'Менелай Александрийски и Джовани Чева', en: 'Menelaus of Alexandria & Giovanni Ceva' },
    timelineNote: {
      bg: 'Джовани Чева публикува критерия си за конкурентност на чевиани и възражда античната теорема на Менелай за колинеарност на три точки.',
      en: 'Giovanni Ceva publishes his concurrency criterion for cevians and revives Menelaus’s classical collinearity theorem.',
    },
    historyImage: {
      wikiTitle: 'Giovanni_Ceva',
      caption: {
        bg: 'Джовани Чева (1647 - 1734), автор на De lineis rectis (1678), където формулира теоремата за конкурентност и популяризира теоремата на Менелай.',
        en: 'Giovanni Ceva (1647 - 1734), author of De lineis rectis (1678), formulating Ceva’s concurrency theorem and reviving Menelaus’s theorem.',
      },
    },
    prerequisites: [
      'mathematics/geometry/euclidean/thales-theorem-and-midsegment',
      'mathematics/geometry/euclidean/similar-triangles',
      'mathematics/geometry/euclidean/triangle-centers-and-lines',
    ],
    next: [
      'mathematics/geometry/euclidean/homothety-and-area-volume-scaling',
      'mathematics/geometry/analytic/vectors-in-the-plane',
    ],
  },
  bg: {
    title: 'Теореми на Менелай и Чева',
    history: String.raw`Как да докажем с чисти отношения на отсечки, че три точки лежат на **една права** (колинеарност) или че три отсечки от върховете на триъгълник се пресичат в **една точка** (конкурентност)? Около **$100$ г. сл. Хр.** александрийският математик **Менелай** открива точното произведение на отношения за права, пресичаща страните на триъгълник. През **$1678$ г.** италианският геометър **Джовани Чева** доказва дуалния критерий за три конкурентни чевиани. С една единствена проверка на произведение, равно на $1$, тези две теореми мигновено доказват съществуването на [[mathematics/geometry/euclidean/triangle-centers-and-lines|медицентъра, инцентъра и ортоцентъра]].`,
    notation: [
      {
        symbol: String.raw`\frac{AF}{FB} \cdot \frac{BD}{DC} \cdot \frac{CE}{EA} = 1`,
        meaning: String.raw`**Произведение на трите циклични отношения** по страните $AB$, $BC$ и $CA$ на $\triangle ABC$ при обхождане по контура.`,
      },
      {
        symbol: String.raw`\overrightarrow{AD},\, \overrightarrow{BE},\, \overrightarrow{CF}`,
        meaning: String.raw`**Чевиани**: отсечки (или прави), свързващи всеки връх на триъгълника с точка от срещуположната страна или нейното продължение.`,
      },
      {
        symbol: String.raw`D \in BC,\, E \in CA,\, F \in AB`,
        meaning: String.raw`**Точки на деление** върху правите на страните (вътрешни или върху продълженията им).`,
      },
      {
        symbol: String.raw`AD \cap BE \cap CF = O`,
        meaning: String.raw`**Конкурентност**: трите прави минават през една обща точка $O$ (или са взаимно успоредни).`,
      },
    ],
    axiomsAndDefinitions: String.raw`В триъгълник $ABC$ всяка права, пресичаща страните му (или техните продължения) без да минава през връх, се нарича **трансверзала**, а отсечка от връх до точка от срещуположната страна се нарича **чевиана**.`,
    axiomsList: [
      String.raw`**Обхождане по цикъл**: винаги започваме от връх (напр. $A$), отиваме до точката на деление ($F$), после до следващия връх ($B$), и повтаряме: $\frac{AF}{FB}\cdot\frac{BD}{DC}\cdot\frac{CE}{EA}$.`,
      String.raw`**Двойственост (колинеарност срещу конкурентност)**: при теоремата на Менелай една права пресича две страни вътрешно и продължението на третата (или трите продължения), докато при теоремата на Чева три вътрешни чевиани се събират в една точка.`,
      String.raw`**Помощна успоредна права**: ключът към доказателството на Менелай е [[mathematics/geometry/euclidean/thales-theorem-and-midsegment|теоремата на Талес]] с помощна права през един от върховете, успоредна на трансверзалата.`,
      String.raw`**Лица на триъгълници с обща височина**: отношението на две отсечки по една страна е равно на отношението на лицата на триъгълниците със същата основа и общ връх.`,
    ],
    theorem: String.raw`**Теорема на Менелай**: Точките $F \in AB$, $D \in BC$ и $E \in CA$ (нечетно число от тях върху продълженията на страните) лежат на една права тогава и само тогава, когато $\frac{AF}{FB}\cdot\frac{BD}{DC}\cdot\frac{CE}{EA} = 1$. **Теорема на Чева**: Вътрешните чевиани $AD$, $BE$ и $CF$ се пресичат в една точка $O$ тогава и само тогава, когато $\frac{AF}{FB}\cdot\frac{BD}{DC}\cdot\frac{CE}{EA} = 1$.`,
    proof: [
      {
        step: String.raw`Разглеждаме $\triangle ABC$ и трансверзала $\ell$, която пресича отсечките $AB$ и $CA$ в точки $F$ и $E$, а продължението на $BC$ в точка $D$.`,
        formula: String.raw`F \in AB,\quad E \in CA,\quad D \in \text{правата } BC`,
        reason: String.raw`Всяка права, която не минава през връх и пресича две страни вътрешно, задължително пресича продължението на третата страна.`,
      },
      {
        step: String.raw`През върха $C$ прекарваме помощна права $p \parallel \ell$, която пресича правата $AB$ в точка $K$.`,
        formula: String.raw`CK \parallel \ell \quad (K \in AB)`,
        reason: String.raw`Помощната успоредна права създава две двойки [[mathematics/geometry/euclidean/similar-triangles|подобни триъгълници]] с върхове $A$ и $D$.`,
      },
      {
        step: String.raw`Прилагаме теоремата на Талес за ъгъл $\angle BAC$ ($EF \parallel CK$) и за ъгъл $\angle BDF$ ($CK \parallel DF$).`,
        formula: String.raw`\frac{CE}{EA} = \frac{KF}{FA} \quad \text{и} \quad \frac{BD}{DC} = \frac{BF}{FK}`,
        reason: String.raw`Успоредните прави разделят раменете на двата ъгъла в строго равни отношения.`,
      },
      {
        step: String.raw`Умножаваме двете равенства по $\frac{AF}{FB}$: междинните отсечки $FA$, $FB$ и $FK$ се съкращават напълно, а прилагането на Менелай към $\triangle ABD$ и $\triangle ACD$ дава веднага теоремата на Чева.`,
        formula: String.raw`\frac{AF}{FB}\cdot\frac{BD}{DC}\cdot\frac{CE}{EA} = \frac{AF}{FB}\cdot\frac{BF}{FK}\cdot\frac{KF}{FA} = 1`,
        reason: String.raw`Всяка отсечка се появява веднъж в числител и веднъж в знаменател. За обратните посоки се използва единствеността на точката, деляща отсечка в дадено отношение.`,
      },
    ],
    keyProperties: [
      {
        title: 'Доказателство за медианите (медицентър)',
        text: String.raw`Ако $D, E, F$ са среди на страните, то $AF = FB$, $BD = DC$ и $CE = EA$. Произведението е $1 \cdot 1 \cdot 1 = 1$, следователно трите медиани са конкурентни.`,
        formula: String.raw`\frac{1}{1}\cdot\frac{1}{1}\cdot\frac{1}{1} = 1`,
      },
      {
        title: 'Доказателство за ъглополовящите (инцентър)',
        text: String.raw`По [[mathematics/geometry/euclidean/angle-bisector-theorem-and-triangle-ratios|теоремата за ъглополовящата]] имаме $\frac{AF}{FB}=\frac{b}{a}$, $\frac{BD}{DC}=\frac{c}{b}$, $\frac{CE}{EA}=\frac{a}{c}$, чието произведение е $1$.`,
        formula: String.raw`\frac{b}{a}\cdot\frac{c}{b}\cdot\frac{a}{c} = 1`,
      },
      {
        title: 'Тригонометрична форма на Чева',
        text: String.raw`Чевианите $AD$, $BE$, $CF$ се пресичат в една точка тогава и само тогава, когато произведението от отношенията на синусите на разделяните ъгли е $1$.`,
        formula: String.raw`\frac{\sin \angle BAD}{\sin \angle DAC}\cdot\frac{\sin \angle CBE}{\sin \angle EBA}\cdot\frac{\sin \angle ACF}{\sin \angle FCB} = 1`,
      },
    ],
    examples: [
      String.raw`**Приложение на Чева**: В $\triangle ABC$ точка $F \in AB$ дели $AB$ в отношение $AF : FB = 2 : 3$, а точка $D \in BC$ дели $BC$ в отношение $BD : DC = 3 : 4$. За да се пресичат $AD$, $BE$ и $CF$ в една точка, решаваме $\frac{2}{3} \cdot \frac{3}{4} \cdot \frac{CE}{EA} = 1$, откъдето $\frac{1}{2} \cdot \frac{CE}{EA} = 1$, тоест **$CE : EA = 2 : 1$**.`,
      String.raw`**Приложение на Менелай**: Трансверзала пресича $AB$ в точка $F$ ($AF : FB = 1 : 2$), $AC$ в точка $E$ ($AE : EC = 3 : 2$) и продължението на $BC$ в точка $D$. От $\frac{AF}{FB}\cdot\frac{BD}{DC}\cdot\frac{CE}{EA} = 1$ получаваме $\frac{1}{2} \cdot \frac{BD}{DC} \cdot \frac{2}{3} = 1$, следователно **$BD : DC = 3 : 1$** (и $BC : CD = 2 : 1$).`,
    ],
    exercises: [
      {
        question: String.raw`В $\triangle ABC$ вътрешните чевиани $AD$, $BE$ и $CF$ се пресичат в точка $O$. Ако $AF : FB = 3 : 5$ и $CE : EA = 5 : 6$, намерете отношението $BD : DC$.`,
        solution: String.raw`По теоремата на Чева: $$\frac{AF}{FB}\cdot\frac{BD}{DC}\cdot\frac{CE}{EA} = 1 \implies \frac{3}{5}\cdot\frac{BD}{DC}\cdot\frac{5}{6} = 1.$$ Съкращаваме $5$ и получаваме $\frac{1}{2}\cdot\frac{BD}{DC} = 1$, следователно **$BD : DC = 2 : 1$**.`,
      },
      {
        question: String.raw`В $\triangle ABC$ точка $F$ е средата на $AB$, а точка $E \in AC$ е такава, че $AE : EC = 1 : 3$. Правата $EF$ пресича продължението на $BC$ в точка $D$. Намерете отношението $BD : DC$.`,
        solution: String.raw`По теоремата на Менелай за правата $F-E-D$: $$\frac{AF}{FB}\cdot\frac{BD}{DC}\cdot\frac{CE}{EA} = 1.$$ Тъй като $AF : FB = 1 : 1$ и $CE : EA = 3 : 1$, получаваме $1 \cdot \frac{BD}{DC} \cdot 3 = 1$, откъдето **$BD : DC = 1 : 3$**.`,
      },
    ],
  },
  en: {
    title: 'Menelaus’ and Ceva’s Theorems',
    history: String.raw`How can pure segment ratios prove that three points lie on **one straight line** (collinearity) or that three lines from triangle vertices meet at **one common point** (concurrency)? Around **$100$ CE**, **Menelaus of Alexandria** discovered the exact ratio product for a line cutting a triangle’s sides. In **$1678$**, Italian geometer **Giovanni Ceva** proved the dual criterion for three concurrent cevians. With a single product equal to $1$, these two theorems immediately prove the existence of the [[mathematics/geometry/euclidean/triangle-centers-and-lines|centroid, incenter, and orthocenter]].`,
    notation: [
      {
        symbol: String.raw`\frac{AF}{FB} \cdot \frac{BD}{DC} \cdot \frac{CE}{EA} = 1`,
        meaning: String.raw`**Cyclic ratio product** around the sides $AB$, $BC$, and $CA$ of $\triangle ABC$ in loop order.`,
      },
      {
        symbol: String.raw`\overrightarrow{AD},\, \overrightarrow{BE},\, \overrightarrow{CF}`,
        meaning: String.raw`**Cevians**: segments (or lines) joining each vertex of a triangle to a point on the opposite side line.`,
      },
      {
        symbol: String.raw`D \in BC,\, E \in CA,\, F \in AB`,
        meaning: String.raw`**Division points** along the side lines (either interior to the segments or on their extensions).`,
      },
      {
        symbol: String.raw`AD \cap BE \cap CF = O`,
        meaning: String.raw`**Concurrency**: all three lines pass through one single point $O$ (or are mutually parallel).`,
      },
    ],
    axiomsAndDefinitions: String.raw`In triangle $ABC$, a line cutting the side lines without passing through any vertex is called a **transversal**, while a segment from a vertex to the opposite side line is called a **cevian**.`,
    axiomsList: [
      String.raw`**Cyclic walk rule**: always walk vertex to division point to next vertex around the triangle: $\frac{AF}{FB}\cdot\frac{BD}{DC}\cdot\frac{CE}{EA}$.`,
      String.raw`**Collinearity vs. concurrency duality**: Menelaus’s transversal meets two sides internally and one extension (or all three extensions), whereas Ceva’s three internal cevians concur at one interior point.`,
      String.raw`**Parallel helper line**: drawing a line through one vertex parallel to the transversal unlocks [[mathematics/geometry/euclidean/thales-theorem-and-midsegment|Thales’s theorem]] immediately.`,
      String.raw`**Shared-altitude area ratios**: two segments on the same side line have the exact same ratio as the areas of the triangles built on them with a common opposite vertex.`,
    ],
    theorem: String.raw`**Menelaus’s Theorem**: Points $F \in AB$, $D \in BC$, and $E \in CA$ (with an odd number on side extensions) are collinear if and only if $\frac{AF}{FB}\cdot\frac{BD}{DC}\cdot\frac{CE}{EA} = 1$. **Ceva’s Theorem**: Internal cevians $AD$, $BE$, and $CF$ concur at one point $O$ if and only if $\frac{AF}{FB}\cdot\frac{BD}{DC}\cdot\frac{CE}{EA} = 1$.`,
    proof: [
      {
        step: String.raw`Consider $\triangle ABC$ and a transversal $\ell$ cutting segments $AB$ and $CA$ at $F$ and $E$, and cutting the extension of $BC$ at $D$.`,
        formula: String.raw`F \in AB,\quad E \in CA,\quad D \in \text{line } BC`,
        reason: String.raw`Any line avoiding the vertices that enters two sides internally must exit across the extension of the third side.`,
      },
      {
        step: String.raw`Through vertex $C$, draw the auxiliary line $p \parallel \ell$, meeting line $AB$ at point $K$.`,
        formula: String.raw`CK \parallel \ell \quad (K \in AB)`,
        reason: String.raw`This single parallel creates two pairs of [[mathematics/geometry/euclidean/similar-triangles|similar triangles]] anchored at $A$ and $D$.`,
      },
      {
        step: String.raw`Apply Thales’s theorem inside $\angle BAC$ (using $EF \parallel CK$) and inside $\angle BDF$ (using $CK \parallel DF$).`,
        formula: String.raw`\frac{CE}{EA} = \frac{KF}{FA} \quad \text{and} \quad \frac{BD}{DC} = \frac{BF}{FK}`,
        reason: String.raw`Parallel lines divide the rays of each angle in identical proportions.`,
      },
      {
        step: String.raw`Multiply both ratios by $\frac{AF}{FB}$: the auxiliary lengths $FA$, $FB$, and $FK$ cancel completely, and applying Menelaus to $\triangle ABD$ and $\triangle ACD$ yields Ceva’s theorem right away.`,
        formula: String.raw`\frac{AF}{FB}\cdot\frac{BD}{DC}\cdot\frac{CE}{EA} = \frac{AF}{FB}\cdot\frac{BF}{FK}\cdot\frac{KF}{FA} = 1`,
        reason: String.raw`Every segment appears once in the numerator and once in the denominator. Both converses follow from the uniqueness of a point dividing a segment in a given ratio.`,
      },
    ],
    keyProperties: [
      {
        title: 'Instant proof for medians (centroid)',
        text: String.raw`When $D, E, F$ are side midpoints, $AF = FB$, $BD = DC$, and $CE = EA$. Their product is $1 \cdot 1 \cdot 1 = 1$, proving all three medians concur.`,
        formula: String.raw`\frac{1}{1}\cdot\frac{1}{1}\cdot\frac{1}{1} = 1`,
      },
      {
        title: 'Instant proof for angle bisectors (incenter)',
        text: String.raw`By the [[mathematics/geometry/euclidean/angle-bisector-theorem-and-triangle-ratios|Angle Bisector Theorem]], $\frac{AF}{FB}=\frac{b}{a}$, $\frac{BD}{DC}=\frac{c}{b}$, $\frac{CE}{EA}=\frac{a}{c}$, whose product equals $1$.`,
        formula: String.raw`\frac{b}{a}\cdot\frac{c}{b}\cdot\frac{a}{c} = 1`,
      },
      {
        title: 'Trigonometric form of Ceva',
        text: String.raw`Cevians $AD$, $BE$, $CF$ concur if and only if the cyclic product of the sine ratios of the split vertex angles equals $1$.`,
        formula: String.raw`\frac{\sin \angle BAD}{\sin \angle DAC}\cdot\frac{\sin \angle CBE}{\sin \angle EBA}\cdot\frac{\sin \angle ACF}{\sin \angle FCB} = 1`,
      },
    ],
    examples: [
      String.raw`**Ceva application**: In $\triangle ABC$, $F \in AB$ satisfies $AF : FB = 2 : 3$ and $D \in BC$ satisfies $BD : DC = 3 : 4$. For $AD$, $BE$, $CF$ to concur, solve $\frac{2}{3} \cdot \frac{3}{4} \cdot \frac{CE}{EA} = 1$, giving $\frac{1}{2}\cdot\frac{CE}{EA} = 1$, so **$CE : EA = 2 : 1$**.`,
      String.raw`**Menelaus application**: A transversal meets $AB$ at $F$ ($AF : FB = 1 : 2$), $AC$ at $E$ ($AE : EC = 3 : 2$), and the extension of $BC$ at $D$. From $\frac{AF}{FB}\cdot\frac{BD}{DC}\cdot\frac{CE}{EA} = 1$ we get $\frac{1}{2}\cdot\frac{BD}{DC}\cdot\frac{2}{3} = 1$, hence **$BD : DC = 3 : 1$** (and $BC : CD = 2 : 1$).`,
    ],
    exercises: [
      {
        question: String.raw`In $\triangle ABC$, internal cevians $AD$, $BE$, and $CF$ concur at $O$. Given $AF : FB = 3 : 5$ and $CE : EA = 5 : 6$, find the ratio $BD : DC$.`,
        solution: String.raw`By Ceva’s theorem: $$\frac{AF}{FB}\cdot\frac{BD}{DC}\cdot\frac{CE}{EA} = 1 \implies \frac{3}{5}\cdot\frac{BD}{DC}\cdot\frac{5}{6} = 1.$$ Canceling $5$ leaves $\frac{1}{2}\cdot\frac{BD}{DC} = 1$, so **$BD : DC = 2 : 1$**.`,
      },
      {
        question: String.raw`In $\triangle ABC$, $F$ is the midpoint of $AB$, and $E \in AC$ satisfies $AE : EC = 1 : 3$. Line $EF$ meets the extension of $BC$ at $D$. Find $BD : DC$.`,
        solution: String.raw`By Menelaus’s theorem on line $F-E-D$: $$\frac{AF}{FB}\cdot\frac{BD}{DC}\cdot\frac{CE}{EA} = 1.$$ Since $AF : FB = 1 : 1$ and $CE : EA = 3 : 1$, we get $1 \cdot \frac{BD}{DC} \cdot 3 = 1$, hence **$BD : DC = 1 : 3$**.`,
      },
    ],
  },
  interactive: {
    type: 'menelaus-ceva-lab',
    title: {
      bg: 'Интерактивна лаборатория: Менелай и Чева',
      en: 'Interactive Lab: Menelaus & Ceva Explorer',
    },
    intro: {
      bg: 'Превключете между теоремата на Чева (конкурентни чевиани) и теоремата на Менелай (колинеарни точки), променяйте отношенията по две страни и наблюдавайте как третата точка се фиксира точно при произведение 1.',
      en: 'Switch between Ceva (concurrent cevians) and Menelaus (collinear points), adjust two side ratios, and watch the third point lock in so the cyclic product equals 1.',
    },
  },
};
