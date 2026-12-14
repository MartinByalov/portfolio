// Lesson: Medians, Altitudes, Bisectors & Triangle Centers (Euler Line) — BG + EN
export default {
  meta: {
    id: 'triangle-centers-and-lines',
    order: 2.2,
    year: 1765,
    yearLabel: { bg: '1765 г.', en: '1765' },
    figure: { bg: 'Леонард Ойлер', en: 'Leonhard Euler' },
    timelineNote: {
      bg: 'Леонард Ойлер открива, че центърът на описаната окръжност O, медицентърът G и ортоцентърът H на всеки триъгълник лежат на една права.',
      en: 'Leonhard Euler discovers that the circumcenter O, centroid G, and orthocenter H of every triangle are collinear on the Euler line.',
    },
    historyImage: {
      wikiTitle: 'Euler_line',
      caption: {
        bg: 'Правата на Ойлер, свързваща ортоцентъра H, медицентъра G и центъра на описаната окръжност O.',
        en: 'The Euler line passing through orthocenter H, centroid G, and circumcenter O.',
      },
    },
    prerequisites: [
      'mathematics/geometry/euclidean/congruent-triangles',
      'mathematics/geometry/euclidean/similar-triangles',
    ],
    next: [
      'mathematics/geometry/euclidean/quadrilaterals',
      'mathematics/geometry/euclidean/circle-angles-and-tangents',
    ],
  },
  bg: {
    title: 'Медиани, височини, ъглополовящи и забележителни точки в триъгълника',
    history: String.raw`Във всеки триъгълник могат да се построят четири вида специални отсечки: **медиани**, **височини**, **ъглополовящи** и **симетрали**. Изумителното е, че трите прави от всеки вид никога не образуват случайно триъгълниче, а винаги се **пресичат в точно една точка**! Още древните гърци (Архимед и Евклид) познавали медицентъра $G$ като център на тежестта, както и центровете $O$ и $I$ на описаната и вписаната окръжност. Но едва през **$1765$ г.** **Леонард Ойлер** прави поразителното откритие, че във **всеки** неравностранен триъгълник три от четирите забележителни точки ($O$, $G$ и $H$) лежат на **една и съща права**, наречена **права на Ойлер**, като $HG = 2 \cdot GO$.`,
    notation: [
      {
        symbol: String.raw`G`,
        meaning: String.raw`**Медицентър (центроид)**: пресечната точка на трите **медиани** (отсечки от връх до средата на срещуположната страна). Това е физическият център на тежестта.`,
      },
      {
        symbol: String.raw`O`,
        meaning: String.raw`**Център на описаната окръжност**: пресечната точка на трите **симетрали** на страните. Равноотдалечен е от трите върха: $OA = OB = OC = R$.`,
      },
      {
        symbol: String.raw`I`,
        meaning: String.raw`**Център на вписаната окръжност (инцентър)**: пресечната точка на трите **ъглополовящи**. Равноотдалечен е от трите страни (на разстояние $r$).`,
      },
      {
        symbol: String.raw`H`,
        meaning: String.raw`**Ортоцентър**: пресечната точка на трите **височини** (перпендикулярите от върховете към срещуположните страни или техните продължения).`,
      },
    ],
    axiomsAndDefinitions: String.raw`Свойствата на четирите забележителни точки следват от [[mathematics/geometry/euclidean/congruent-triangles|еднаквите]] и [[mathematics/geometry/euclidean/similar-triangles|подобните триъгълници]]:`,
    axiomsList: [
      String.raw`**Симетрала на отсечка**: всяка точка от перпендикуляра през средата на $AB$ е равноотдалечена от краищата $A$ и $B$. Затова пресечната точка $O$ на две симетрали лежи и на третата.`,
      String.raw`**Ъглополовяща**: всяка точка от лъча, делящ ъгъла на две равни части, е равноотдалечена от двете му рамене. Затова пресечната точка $I$ на две ъглополовящи лежи и на третата.`,
      String.raw`**Средна отсечка**: отсечката $M N$, свързваща средите на две страни на $\triangle ABC$, е успоредна на третата страна и равна на половината от нея: **$M N \parallel AB$** и **$M N = \frac{1}{2} AB$**.`,
      String.raw`**Разположение на $O$ и $H$**: при остроъгълен триъгълник $O$ и $H$ са **вътре**, при правоъгълен $H$ е правият връх, а $O$ е средата на хипотенузата, а при тъпоъгълен и двете са **извън** триъгълника. $G$ и $I$ винаги са вътре.`,
    ],
    theorem: String.raw`**Теорема за медицентъра (съотношение 2:1) и правата на Ойлер**: трите медиани на $\triangle ABC$ се пресичат в една точка $G$, която дели всяка медиана в отношение **$2:1$**, считано от върха ($AG = 2 \cdot GM_a$). Освен това $O$, $G$ и $H$ са колинеарни и удовлетворяват **$HG = 2 \cdot GO$**.`,
    proof: [
      {
        step: String.raw`**Стъпка 1 (Пресичане на две медиани и средна отсечка)**: нека медианите $A M_a$ и $B M_b$ се пресичат в точка $G$. Свързваме средите $M_a$ и $M_b$.`,
        formula: String.raw`M_a M_b \parallel AB \quad \text{и} \quad M_a M_b = \frac{1}{2} AB`,
        reason: String.raw`Отсечката $M_a M_b$ е средна отсечка в $\triangle ABC$ спрямо основата $AB$.`,
      },
      {
        step: String.raw`**Стъпка 2 (Подобие на триъгълниците $\triangle AGB$ и $\triangle M_a G M_b$)**: понеже $M_a M_b \parallel AB$, кръстните ъгли са равни.`,
        formula: String.raw`\triangle AGB \sim \triangle M_a G M_b \implies \frac{AG}{GM_a} = \frac{BG}{GM_b} = \frac{AB}{M_a M_b} = \frac{2}{1}`,
        reason: String.raw`Коефициентът на подобие е точно $2$, затова $G$ дели и двете медиани в отношение $2:1$ от върха.`,
      },
      {
        step: String.raw`**Стъпка 3 (Третата медиана минава през същата точка $G$)**: ако разгледаме $A M_a$ и третата медиана $C M_c$, те се пресичат в точка $G'$, която също дели $A M_a$ в отношение $2:1$.`,
        formula: String.raw`\frac{AG'}{G'M_a} = \frac{2}{1} = \frac{AG}{GM_a} \implies G' \equiv G`,
        reason: String.raw`Върху отсечката $A M_a$ има само една точка с отношение $2:1$, следователно и трите медиани минават през $G$.`,
      },
      {
        step: String.raw`**Стъпка 4 (Хомотетия за правата на Ойлер)**: централната хомотетия с център $G$ и коефициент $k = -\frac{1}{2}$ изпраща върховете $A, B, C$ в средите $M_a, M_b, M_c$.`,
        formula: String.raw`h_{G, -1/2}(\text{височините на } \triangle ABC) = \text{симетралите на } \triangle ABC \implies \overrightarrow{GO} = -\frac{1}{2}\overrightarrow{GH}`,
        reason: String.raw`Тъй като височината през $A$ е перпендикулярна на $BC$, образът й през $M_a$ е точно симетралата на $BC$. Така ортоцентърът $H$ се преобразува в $O$, което доказва колинеарността на $H, G, O$ и $HG = 2 \cdot GO$.`,
      },
    ],
    keyProperties: [
      {
        title: 'Координати на медицентъра G',
        formula: String.raw`G = \left(\frac{x_A + x_B + x_C}{3}, \, \frac{y_A + y_B + y_C}{3}\right)`,
        text: String.raw`В координатната равнина медицентърът е просто средното аритметично от координатите на трите върха.`,
      },
      {
        title: 'Шест равнолицеви триъгълника',
        formula: String.raw`S_{\triangle AGM_c} = S_{\triangle BGM_c} = \dots = \frac{1}{6} S_{\triangle ABC}`,
        text: String.raw`Трите медиани разделят всеки триъгълник на $6$ по-малки триъгълника с напълно равни лица.`,
      },
      {
        title: 'Радиус на вписаната окръжност и полупериметър',
        formula: String.raw`S = p \cdot r, \quad p = \frac{a + b + c}{2}`,
        text: String.raw`Инцентърът $I$ разделя триъгълника на три триъгълника с височина $r$, чиято сума от лица е $\frac{a r + b r + c r}{2} = p r$.`,
      },
      {
        title: 'Равностранен триъгълник: четирите точки съвпадат',
        formula: String.raw`a = b = c \implies G \equiv O \equiv I \equiv H`,
        text: String.raw`Само в равностранния триъгълник всяка медиана е едновременно височина, ъглополовяща и симетрала, и четирите центъра се сливат в един.`,
      },
    ],
    examples: [
      String.raw`**Правоъгълен триъгълник с катети $6$ и $8$ (хипотенуза $10$)**: ортоцентърът $H$ е правият връх $C$, а центърът на описаната окръжност $O$ е средата на хипотенузата ($R = 5$). Медианата към хипотенузата е $CO = 5$, а медицентърът $G$ я дели на $CG = \frac{10}{3}$ и $GO = \frac{5}{3}$ (точно $HG = 2 GO$!). Радиусът на вписаната окръжност е $r = \frac{6 + 8 - 10}{2} = \mathbf{2}$.`,
      String.raw`**Медицентър по координати**: за триъгълник с върхове $A(0, 0)$, $B(6, 0)$ и $C(3, 9)$ получаваме $G = \left(\frac{0+6+3}{3}, \frac{0+0+9}{3}\right) =$ **$(3, 3)$**.`,
    ],
    exercises: [
      {
        question: String.raw`В $\triangle ABC$ медианата $AM_a$ има дължина $15\text{ см}$. Намери дължините на отсечките $AG$ и $GM_a$, на които медицентърът $G$ я разделя.`,
        solution: String.raw`Медицентърът дели медианата в отношение $AG : GM_a = 2 : 1$, тоест на $3$ равни дяла по $15 / 3 = 5\text{ см}$. Следователно **$AG = 10\text{ см}$** и **$GM_a = 5\text{ см}$**.`,
      },
      {
        question: String.raw`В $\triangle ABC$ разстоянието между ортоцентъра $H$ и центъра на описаната окръжност $O$ е $12\text{ см}$. На колко е равно разстоянието $GO$ между медицентъра $G$ и центъра $O$?`,
        solution: String.raw`По теоремата за правата на Ойлер точката $G$ лежи между $H$ и $O$ и $HG = 2 \cdot GO$, затова $HO = HG + GO = 3 \cdot GO$. От $3 \cdot GO = 12$ получаваме **$GO = 4\text{ см}$** (и $HG = 8\text{ см}$).`,
      },
    ],
  },
  en: {
    title: 'Medians, Altitudes, Bisectors & Triangle Centers',
    history: String.raw`Every triangle carries four families of remarkable lines: **medians**, **altitudes**, **angle bisectors**, and **perpendicular bisectors**. Astonishingly, the three lines in each family never miss each other: they always **concur at a single center**! Ancient Greek geometers already knew the centroid $G$ as the center of mass, alongside the circumcenter $O$ and incenter $I$. Yet it was **Leonhard Euler** in **$1765$** who discovered that in **every** non-equilateral triangle, three of these centers ($O$, $G$, and $H$) lie on a single straight line, the **Euler line**, with $HG = 2 \cdot GO$.`,
    notation: [
      {
        symbol: String.raw`G`,
        meaning: String.raw`**Centroid**: intersection of the three **medians** (vertex to opposite midpoint). It is the triangle’s physical center of gravity.`,
      },
      {
        symbol: String.raw`O`,
        meaning: String.raw`**Circumcenter**: intersection of the three **perpendicular bisectors** of the sides. Equidistant from all three vertices ($OA = OB = OC = R$).`,
      },
      {
        symbol: String.raw`I`,
        meaning: String.raw`**Incenter**: intersection of the three **angle bisectors**. Equidistant from all three sides at distance $r$ (the inradius).`,
      },
      {
        symbol: String.raw`H`,
        meaning: String.raw`**Orthocenter**: intersection of the three **altitudes** (perpendiculars from each vertex to the opposite side line).`,
      },
    ],
    axiomsAndDefinitions: String.raw`The properties of the four triangle centers follow from [[mathematics/geometry/euclidean/congruent-triangles|congruent]] and [[mathematics/geometry/euclidean/similar-triangles|similar triangles]]:`,
    axiomsList: [
      String.raw`**Perpendicular bisector locus**: every point on the perpendicular bisector of $AB$ is equidistant from $A$ and $B$. Thus the intersection $O$ of two bisectors automatically lies on the third.`,
      String.raw`**Angle bisector locus**: every point on an angle’s bisector is equidistant from its two rays. Thus the intersection $I$ of two angle bisectors lies on the third.`,
      String.raw`**Midsegment theorem**: the segment $MN$ joining two side midpoints is parallel to the third side and half its length: **$MN \parallel AB$** and **$MN = \frac{1}{2}AB$**.`,
      String.raw`**Where $O$ and $H$ sit**: inside for acute triangles, on the boundary for right triangles ($H$ at the right vertex, $O$ at the hypotenuse midpoint), and outside for obtuse triangles. $G$ and $I$ always lie inside.`,
    ],
    theorem: String.raw`**Centroid (2:1 Ratio) & Euler Line Theorem**: the three medians of $\triangle ABC$ meet at a single point $G$ dividing each median in the ratio **$2:1$** from the vertex ($AG = 2 \cdot GM_a$). Furthermore, $O$, $G$, and $H$ are collinear with **$HG = 2 \cdot GO$**.`,
    proof: [
      {
        step: String.raw`**Step 1 (Intersect two medians & draw the midsegment)**: let medians $AM_a$ and $BM_b$ intersect at $G$, and join midpoints $M_a$ and $M_b$.`,
        formula: String.raw`M_a M_b \parallel AB \quad \text{and} \quad M_a M_b = \frac{1}{2} AB`,
        reason: String.raw`$M_a M_b$ is the midsegment of $\triangle ABC$ opposite side $AB$.`,
      },
      {
        step: String.raw`**Step 2 (Similar triangles $\triangle AGB \sim \triangle M_a G M_b$)**: parallel lines $M_a M_b \parallel AB$ create equal alternate interior angles.`,
        formula: String.raw`\triangle AGB \sim \triangle M_a G M_b \implies \frac{AG}{GM_a} = \frac{BG}{GM_b} = \frac{AB}{M_a M_b} = \frac{2}{1}`,
        reason: String.raw`The similarity ratio is $2$, so $G$ divides both medians in the ratio $2:1$ from the vertex.`,
      },
      {
        step: String.raw`**Step 3 (Concurrency of the third median)**: median $CM_c$ meets $AM_a$ at a point $G'$ that also splits $AM_a$ in ratio $2:1$.`,
        formula: String.raw`\frac{AG'}{G'M_a} = \frac{2}{1} = \frac{AG}{GM_a} \implies G' \equiv G`,
        reason: String.raw`Only one point on segment $AM_a$ has ratio $2:1$, so all three medians pass through $G$.`,
      },
      {
        step: String.raw`**Step 4 (Homothety proves the Euler line)**: dilating from $G$ by scale factor $k = -\frac{1}{2}$ maps vertices $A, B, C$ to midpoints $M_a, M_b, M_c$.`,
        formula: String.raw`h_{G, -1/2}(\text{altitudes of } \triangle ABC) = \text{perp. bisectors of } \triangle ABC \implies \overrightarrow{GO} = -\frac{1}{2}\overrightarrow{GH}`,
        reason: String.raw`An altitude through $A$ perpendicular to $BC$ maps to the line through $M_a$ perpendicular to $BC$, which is the perpendicular bisector! Hence $H$ maps to $O$, proving $H, G, O$ are collinear with $HG = 2 \cdot GO$.`,
      },
    ],
    keyProperties: [
      {
        title: 'Centroid coordinates',
        formula: String.raw`G = \left(\frac{x_A + x_B + x_C}{3}, \, \frac{y_A + y_B + y_C}{3}\right)`,
        text: String.raw`In Cartesian coordinates, the centroid is simply the average of the three vertex coordinates.`,
      },
      {
        title: 'Six equal-area subtriangles',
        formula: String.raw`S_{\triangle AGM_c} = S_{\triangle BGM_c} = \dots = \frac{1}{6} S_{\triangle ABC}`,
        text: String.raw`The three medians slice every triangle into $6$ smaller triangles of identical area.`,
      },
      {
        title: 'Inradius & semiperimeter formula',
        formula: String.raw`S = p \cdot r, \quad p = \frac{a + b + c}{2}`,
        text: String.raw`Joining incenter $I$ to the three vertices splits the triangle into three triangles of altitude $r$, giving total area $\frac{ar + br + cr}{2} = pr$.`,
      },
      {
        title: 'Equilateral triangle coincidence',
        formula: String.raw`a = b = c \implies G \equiv O \equiv I \equiv H`,
        text: String.raw`In an equilateral triangle every median is simultaneously an altitude, angle bisector, and perpendicular bisector, so all four centers coincide.`,
      },
    ],
    examples: [
      String.raw`**Right triangle with legs $6, 8$ and hypotenuse $10$**: orthocenter $H$ sits at the right vertex $C$, circumcenter $O$ is the hypotenuse midpoint ($R = 5$), and centroid $G$ splits median $CO = 5$ into $CG = \frac{10}{3}$ and $GO = \frac{5}{3}$ (so $HG = 2 GO$). Inradius: $r = \frac{6 + 8 - 10}{2} = \mathbf{2}$.`,
      String.raw`**Centroid from coordinates**: for $A(0, 0)$, $B(6, 0)$, $C(3, 9)$, we get $G = \left(\frac{0+6+3}{3}, \frac{0+0+9}{3}\right) =$ **$(3, 3)$**.`,
    ],
    exercises: [
      {
        question: String.raw`In $\triangle ABC$, median $AM_a$ has length $15\text{ cm}$. Find the lengths of $AG$ and $GM_a$ determined by centroid $G$.`,
        solution: String.raw`The centroid splits the median in ratio $2:1$, i.e. $3$ equal parts of $15 / 3 = 5\text{ cm}$. Thus **$AG = 10\text{ cm}$** and **$GM_a = 5\text{ cm}$**.`,
      },
      {
        question: String.raw`In $\triangle ABC$, the distance between orthocenter $H$ and circumcenter $O$ is $12\text{ cm}$. Find distance $GO$.`,
        solution: String.raw`On the Euler line, $G$ lies between $H$ and $O$ with $HG = 2 \cdot GO$, so $HO = 3 \cdot GO = 12$, yielding **$GO = 4\text{ cm}$** (and $HG = 8\text{ cm}$).`,
      },
    ],
  },
  interactive: {
    type: 'triangle-centers-lab',
    title: {
      bg: 'Интерактивен триъгълник: центрове G, O, I, H и права на Ойлер',
      en: 'Interactive Triangle Centers (G, O, I, H) & Euler Line Lab',
    },
    intro: {
      bg: String.raw`Премести върха $C$ или избери вид триъгълник (равностранен, правоъгълен, остроъгълен, тъпоъгълен), за да наблюдаваш движението на медицентъра $G$, описаната окръжност $O$, вписаната $I$, ортоцентъра $H$ и правата на Ойлер.`,
      en: String.raw`Move apex $C$ or pick a triangle type (equilateral, right, acute, obtuse) to watch centroid $G$, circumcenter $O$, incenter $I$, orthocenter $H$, and the Euler line respond in real time.`,
    },
  },
};
