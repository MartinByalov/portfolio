// Lesson: 3D Solids: Surface Area and Volume (BG + EN, complete rigorous foundation in clear literary prose)
export default {
  meta: {
    id: 'solid-geometry-and-volumes',
    order: 5,
    year: -222,
    yearLabel: { bg: 'ок. 222 пр.н.е.', en: 'c. 222 BCE' },
    figure: { bg: 'Архимед от Сиракуза', en: 'Archimedes of Syracuse' },
    timelineNote: {
      bg: 'Архимед доказва, че кълбо, вписано в цилиндър, заема точно две трети от неговия обем и повърхнина.',
      en: 'Archimedes proves that a sphere inscribed in a cylinder has exactly two-thirds of its volume and surface area.',
    },
    historyImage: {
      wikiTitle: 'Archimedes',
      caption: {
        bg: 'Архимед (ок. 287 - 212 пр.н.е.), пожелал върху надгробния му камък да бъде гравирано кълбо, вписано в цилиндър',
        en: 'Archimedes (c. 287 - 212 BCE), who requested a sphere inscribed inside a cylinder to be carved on his tomb',
      },
    },
    prerequisites: [
      'mathematics/geometry/euclidean/area-and-circle',
      'mathematics/geometry/euclidean/pythagorean-theorem',
    ],
    next: ['mathematics/geometry/analytic/coordinate-plane'],
  },
  bg: {
    title: 'Пространствени тела: повърхнина и обем',
    history: String.raw`Сред всичките си блестящи открития **Архимед** се гордеел най-много с едно: че **кълбото**, вписано плътно в прав цилиндър, има точно **$\frac{2}{3}$** от обема и **$\frac{2}{3}$** от пълната повърхнина на цилиндъра. Той толкова ценял този резултат, че пожелал сфера в цилиндър да бъде изсечена върху надгробния му камък (век по-късно римският оратор Цицерон открива гроба му именно по този чертеж). Пространствената геометрия обединява тримерните тела в ясна система: призми и цилиндри, пирамиди и конуси, и кълбо.`,
    notation: [
      {
        symbol: String.raw`V`,
        meaning: String.raw`**Обем** на тримерно тяло, колко единични кубчета със страна $1$ се побират вътре в него (измерва се в $\text{см}^3$, $\text{м}^3$).`,
      },
      {
        symbol: String.raw`B`,
        meaning: String.raw`**Лице на основата**, площта на долната (или горната) равна страна на призма, цилиндър, пирамида или конус.`,
      },
      {
        symbol: String.raw`S_1`,
        meaning: String.raw`**Пълна повърхнина**, общото лице на всички външни стени и основи на тялото.`,
      },
      {
        symbol: String.raw`h`,
        meaning: String.raw`**Височина**, перпендикулярното разстояние между двете основи (или от върха до основата).`,
      },
      {
        symbol: String.raw`l`,
        meaning: String.raw`**Образуваща** на конус, наклонената отсечка от върха на конуса до ръба на кръглата му основа.`,
      },
      {
        symbol: String.raw`S_{\text{пръстен}}`,
        meaning: String.raw`Лице на **кръгов пръстен**, площта между външна окръжност и по-малка концентрична вътрешна окръжност.`,
      },
    ],
    axiomsAndDefinitions: String.raw`Стъпвайки на [[mathematics/geometry/euclidean/area-and-circle|лицето на кръга]] и [[mathematics/geometry/euclidean/pythagorean-theorem|Питагоровата теорема]], използваме **принципа на Кавалиери**: да разгледаме две купчини от монети с еднаква височина $h$, дори едната да е наклонена, ако на всяко ниво $y$ двете монети имат **еднаква площ**, то и двете купчини заемат **еднакъв обем**. Оттук следват четирите основни вида тела:`,
    axiomsList: [
      String.raw`**Призма и цилиндър**: тела с две еднакви успоредни основи (при призмата основата е многоъгълник, а при цилиндъра е кръг) с лице $B$. Обемът е **$V = B \cdot h$** (за цилиндър **$V = \pi r^2 h$**).`,
      String.raw`**Пирамида и конус**: тела с една основа с лице $B$, които се стесняват право към един общ връх. Обемът им е точно една трета от съответния прав стълб: **$V = \frac{1}{3} B \cdot h$** (за конус **$V = \frac{1}{3}\pi r^2 h$**).`,
      String.raw`**Пълна повърхнина**: за прав цилиндър двете кръгли основи и разгънатата околна стена дават **$S_1 = 2\pi r^2 + 2\pi r h$**, за прав конус с образуваща $l = \sqrt{r^2 + h^2}$ получаваме **$S_1 = \pi r^2 + \pi r l$**.`,
      String.raw`**Кълбо и сфера**: **кълбото** е плътното тяло, а **сферата** е външната му повърхнина на разстояние $r$ от центъра. Обемът е **$V = \frac{4}{3}\pi r^3$**, а лицето на сферата е **$S = 4\pi r^2$** (четири големи кръга).`,
    ],
    theorem: String.raw`За конус, кълбо и цилиндър с един и същ радиус $r$ и височина $h = 2r$ обемите им се отнасят точно като **$1 : 2 : 3$**, а обемът на кълбото е **$V_{\text{сфера}} = \frac{4}{3}\pi r^3$**.`,
    proof: [
      {
        step: String.raw`Сравняваме горното **полукълбо** с радиус $r$ и прав цилиндър с радиус $r$ и височина $r$, от който сме издълбали обърнат конус с връх в центъра на долната основа.`,
        formula: String.raw`V_{\text{цил}}(h = r) = \pi r^3, \qquad V_{\text{конус}}(h = r) = \frac{1}{3}\pi r^3`,
        reason: String.raw`Обемът на тялото „цилиндър без конус“ е разликата $\pi r^3 - \frac{1}{3}\pi r^3 =$ **$\frac{2}{3}\pi r^3$**.`,
      },
      {
        step: String.raw`Разрязваме двете тела хоризонтално (успоредно на масата) на произволна височина $y$ ($0 \le y \le r$) над основата.`,
        formula: String.raw`r_{\text{сечение}}^2 = r^2 - y^2 \implies S_{\text{полукълбо}}(y) = \pi(r^2 - y^2)`,
        reason: String.raw`От центъра на сферата до точка от хоризонталния срез има разстояние $r$, а височината е $y$, затова по [[mathematics/geometry/euclidean/pythagorean-theorem|Питагоровата теорема]] радиусът на кръга на височина $y$ е $\sqrt{r^2 - y^2}$.`,
      },
      {
        step: String.raw`На същата височина $y$ издълбаният конус (с радиус $r$ и височина $r$) има срез с радиус $y$, затова остава пръстен с външен радиус $r$ и вътрешен радиус $y$.`,
        formula: String.raw`S_{\text{пръстен}}(y) = \pi r^2 - \pi y^2 = \pi(r^2 - y^2) = S_{\text{полукълбо}}(y)`,
        reason: String.raw`На всяко ниво $y$ лицата на двете хоризонтални сечения съвпадат **напълно точно**.`,
      },
      {
        step: String.raw`По **принципа на Кавалиери** полукълбото има обем $\frac{2}{3}\pi r^3$, следователно цялото кълбо има обем **$\frac{4}{3}\pi r^3$**. За височина $h = 2r$ сравняваме трите тела.`,
        formula: String.raw`V_{\text{конус}} : V_{\text{сфера}} : V_{\text{цил}} = \frac{2}{3}\pi r^3 : \frac{4}{3}\pi r^3 : 2\pi r^3 = 1 : 2 : 3`,
        reason: String.raw`Оттук следва знаменитото равенство на **Архимед**: $V_{\text{конус}} + V_{\text{сфера}} = V_{\text{цилиндър}}$.`,
      },
    ],
    keyProperties: [
      {
        title: 'Мащабиране на подобни тела',
        formula: String.raw`\frac{S'}{S} = k^2, \qquad \frac{V'}{V} = k^3`,
        text: String.raw`Ако удвоим всички ръбове на куб или радиуса на кълбо (**$k = 2$**), повърхнината расте **$4$ пъти**, но обемът расте **$2^3 = 8$ пъти**.`,
      },
      {
        title: 'Образуваща на прав конус',
        formula: String.raw`l^2 = r^2 + h^2`,
        text: String.raw`Височината $h$, радиусът $r$ на основата и образуващата $l$ на правия конус образуват **правоъгълен триъгълник**.`,
      },
      {
        title: 'Диагонал на правоъгълен паралелепипед',
        formula: String.raw`d = \sqrt{a^2 + b^2 + c^2}`,
        text: String.raw`Пространственият диагонал на кутия с дължина $a$, ширина $b$ и височина $c$ се намира чрез двукратно прилагане на Питагоровата теорема.`,
      },
      {
        title: 'Ойлерова характеристика на многостен',
        formula: String.raw`\text{В} - \text{Р} + \text{С} = 2`,
        text: String.raw`За всеки изпъкнал многостен (куб, пирамида, призма) броят на **върховете (В)** минус броя на **ръбовете (Р)** плюс броя на **стените (С)** е винаги равен на **$2$**.`,
      },
    ],
    examples: [
      String.raw`Прав цилиндър има радиус $r =$ **$3$ см** и височина $h =$ **$6$ см**. Обемът му е $V_{\text{цил}} = \pi \cdot 3^2 \cdot 6 =$ **$54\pi\text{ см}^3$**. Вписаното кълбо с $r =$ **$3$ см** има обем $V_{\text{сфера}} = \frac{4}{3}\pi \cdot 27 =$ **$36\pi\text{ см}^3$** (точно **$\frac{2}{3}$** от $54\pi$).`,
      String.raw`Прав конус има радиус $r =$ **$6$ см** и височина $h =$ **$8$ см**. Образуващата е $l = \sqrt{6^2 + 8^2} =$ **$10$ см**, обемът е $V = \frac{1}{3}\pi \cdot 36 \cdot 8 =$ **$96\pi\text{ см}^3$**, а пълната повърхнина е $S_1 = 36\pi + 60\pi =$ **$96\pi\text{ см}^2$**.`,
    ],
    exercises: [
      {
        question: String.raw`Куб има ръб $a =$ **$5$ см**. Намери пълната му повърхнина $S_1$, обема му $V$ и пространствения му диагонал $d$.`,
        solution: String.raw`Кубът има **$6$** квадратни стени, затова $S_1 = 6 \cdot 5^2 =$ **$150\text{ см}^2$**, $V = 5^3 =$ **$125\text{ см}^3$**, а диагоналът е $d = \sqrt{5^2 + 5^2 + 5^2} =$ **$5\sqrt{3}$ см**.`,
      },
      {
        question: String.raw`Радиусът на сфера се увеличава **$3$ пъти**. Колко пъти се увеличава нейната повърхнина и колко пъти обемът ѝ?`,
        solution: String.raw`Повърхнината зависи от $r^2$, затова се увеличава $3^2 =$ **$9$ пъти**. Обемът зависи от $r^3$, затова се увеличава $3^3 =$ **$27$ пъти**.`,
      },
    ],
  },
  en: {
    title: '3D Solids: Surface Area and Volume',
    history: String.raw`Of all his discoveries, **Archimedes** prized one above all others: a **sphere** fitted snugly inside a cylinder has exactly **$\frac{2}{3}$** of both the cylinder’s volume and its total surface area. He treasured this result so deeply that he asked for a sphere inside a cylinder to be engraved on his tombstone (a century later, Cicero rediscovered his overgrown grave by spotting that very figure). Solid geometry unifies 3D shapes into clear families: prisms and cylinders, pyramids and cones, and spheres.`,
    notation: [
      {
        symbol: String.raw`V`,
        meaning: String.raw`**Volume** of a 3D solid, how many unit cubes fit inside it (measured in cubic units such as $\text{cm}^3$, $\text{m}^3$).`,
      },
      {
        symbol: String.raw`B`,
        meaning: String.raw`**Base area**, the flat area of the bottom (or top) face of a prism, cylinder, pyramid, or cone.`,
      },
      {
        symbol: String.raw`S_1`,
        meaning: String.raw`**Total surface area**, the sum of the areas of all outer faces and bases of the solid.`,
      },
      {
        symbol: String.raw`h`,
        meaning: String.raw`**Height**, the perpendicular distance between the two bases (or from apex to base).`,
      },
      {
        symbol: String.raw`l`,
        meaning: String.raw`**Slant height** of a cone, the slanted distance from the cone’s tip straight down to the circular rim.`,
      },
      {
        symbol: String.raw`S_{\text{ring}}`,
        meaning: String.raw`Area of an **annulus (ring)**, the flat space between an outer disk and an inner concentric hole.`,
      },
    ],
    axiomsAndDefinitions: String.raw`Building on [[mathematics/geometry/euclidean/area-and-circle|circle area]] and the [[mathematics/geometry/euclidean/pythagorean-theorem|Pythagorean theorem]], we use **Cavalieri’s principle**: picture two stacks of coins of the same height $h$, even if one stack leans sideways, if every slice at height $y$ has the **exact same area**, both stacks share the **exact same volume**. Four solid families follow:`,
    axiomsList: [
      String.raw`**Prisms and cylinders**: solids with two parallel matching bases of area $B$, giving volume **$V = B \cdot h$** (for a cylinder, **$V = \pi r^2 h$**).`,
      String.raw`**Pyramids and cones**: solids tapering uniformly from one base $B$ to a single tip, giving **$V = \frac{1}{3} B \cdot h$** (for a cone, **$V = \frac{1}{3}\pi r^2 h$**).`,
      String.raw`**Surface area**: a cylinder has **$S_1 = 2\pi r^2 + 2\pi r h$** (two disks plus the unrolled side rectangle), and a right cone with slant height $l = \sqrt{r^2 + h^2}$ has **$S_1 = \pi r^2 + \pi r l$**.`,
      String.raw`**Sphere and ball**: a **ball** is the solid 3D interior and a **sphere** is its outer shell at distance $r$ from the center. Volume is **$V = \frac{4}{3}\pi r^3$** and surface area is **$S = 4\pi r^2$** (four great circles).`,
    ],
    theorem: String.raw`For a cone, sphere, and cylinder sharing radius $r$ and height $h = 2r$, their volumes stand in the exact ratio **$1 : 2 : 3$**, and the sphere’s volume is **$V_{\text{sphere}} = \frac{4}{3}\pi r^3$**.`,
    proof: [
      {
        step: String.raw`Compare an upper **hemisphere** of radius $r$ against a cylinder of radius $r$ and height $r$ with an inverted cone carved out of it.`,
        formula: String.raw`V_{\text{cyl}}(h = r) = \pi r^3, \qquad V_{\text{cone}}(h = r) = \frac{1}{3}\pi r^3`,
        reason: String.raw`The carved cylinder ("cylinder minus cone") has volume $\pi r^3 - \frac{1}{3}\pi r^3 =$ **$\frac{2}{3}\pi r^3$**.`,
      },
      {
        step: String.raw`Slice both solids horizontally at any height $y$ ($0 \le y \le r$) above the base.`,
        formula: String.raw`r_{\text{slice}}^2 = r^2 - y^2 \implies S_{\text{hemi}}(y) = \pi(r^2 - y^2)`,
        reason: String.raw`From the center to the slice edge is distance $r$ and vertical leg is $y$, so by the [[mathematics/geometry/euclidean/pythagorean-theorem|Pythagorean theorem]] the slice disk has radius $\sqrt{r^2 - y^2}$.`,
      },
      {
        step: String.raw`At the same height $y$, the carved cone (radius $r$, height $r$) has slice radius $y$, leaving a ring between outer radius $r$ and inner radius $y$.`,
        formula: String.raw`S_{\text{ring}}(y) = \pi r^2 - \pi y^2 = \pi(r^2 - y^2) = S_{\text{hemi}}(y)`,
        reason: String.raw`At every height $y$, the two horizontal cross-sectional areas match **identically**.`,
      },
      {
        step: String.raw`By **Cavalieri’s principle**, the hemisphere has volume $\frac{2}{3}\pi r^3$, so the full sphere has **$\frac{4}{3}\pi r^3$**, yielding the **$1 : 2 : 3$** ratio for $h = 2r$.`,
        formula: String.raw`V_{\text{cone}} : V_{\text{sphere}} : V_{\text{cyl}} = \frac{2}{3}\pi r^3 : \frac{4}{3}\pi r^3 : 2\pi r^3 = 1 : 2 : 3`,
        reason: String.raw`**Archimedes’** celebrated balance follows immediately: $V_{\text{cone}} + V_{\text{sphere}} = V_{\text{cyl}}$.`,
      },
    ],
    keyProperties: [
      {
        title: 'Scaling similar 3D solids',
        formula: String.raw`\frac{S'}{S} = k^2, \qquad \frac{V'}{V} = k^3`,
        text: String.raw`Doubling every linear dimension (**$k = 2$**) multiplies surface area by **$4$** but multiplies volume by **$2^3 = 8$**.`,
      },
      {
        title: 'Slant height of a right cone',
        formula: String.raw`l^2 = r^2 + h^2`,
        text: String.raw`Base radius $r$, vertical height $h$, and slant edge $l$ form a **right triangle**.`,
      },
      {
        title: '3D space diagonal of a box',
        formula: String.raw`d = \sqrt{a^2 + b^2 + c^2}`,
        text: String.raw`Applying the Pythagorean theorem twice gives the corner-to-corner diagonal of an $a \times b \times c$ box.`,
      },
      {
        title: 'Euler’s polyhedron formula',
        formula: String.raw`N_V - N_E + N_F = 2`,
        text: String.raw`For every convex polyhedron (cube, prism, pyramid), the number of **vertices ($N_V$)** minus **edges ($N_E$)** plus **faces ($N_F$)** always equals **$2$**.`,
      },
    ],
    examples: [
      String.raw`A cylinder with $r =$ **$3\text{ cm}$** and $h =$ **$6\text{ cm}$** has volume $V_{\text{cyl}} = \pi \cdot 9 \cdot 6 =$ **$54\pi\text{ cm}^3$**. Its inscribed sphere ($r =$ **$3\text{ cm}$**) has $V_{\text{sphere}} = \frac{4}{3}\pi \cdot 27 =$ **$36\pi\text{ cm}^3$**, exactly **$\frac{2}{3}$** of $54\pi$.`,
      String.raw`A right cone with $r =$ **$6\text{ cm}$** and $h =$ **$8\text{ cm}$** has slant height $l = \sqrt{36 + 64} =$ **$10\text{ cm}$**, volume $V = \frac{1}{3}\pi \cdot 36 \cdot 8 =$ **$96\pi\text{ cm}^3$**, and surface area $S_1 = 36\pi + 60\pi =$ **$96\pi\text{ cm}^2$**.`,
    ],
    exercises: [
      {
        question: String.raw`A cube has edge length $a =$ **$5\text{ cm}$**. Find its total surface area $S_1$, volume $V$, and space diagonal $d$.`,
        solution: String.raw`With **$6$** square faces, $S_1 = 6 \cdot 25 =$ **$150\text{ cm}^2$**, $V = 5^3 =$ **$125\text{ cm}^3$**, and $d = \sqrt{25 + 25 + 25} =$ **$5\sqrt{3}\text{ cm}$**.`,
      },
      {
        question: String.raw`If a sphere’s radius is **tripled**, by what factor do its surface area and volume increase?`,
        solution: String.raw`Surface area scales as $r^2$, multiplying by $3^2 =$ **$9$**. Volume scales as $r^3$, multiplying by $3^3 =$ **$27$**.`,
      },
    ],
  },
  interactive: {
    type: 'solids-volume-lab',
    title: {
      bg: 'Теоремата на Архимед: конус, кълбо и цилиндър в отношение 1 : 2 : 3',
      en: 'Archimedes’ solids lab: cone, sphere, and cylinder in ratio 1 : 2 : 3',
    },
    intro: {
      bg: String.raw`Промени радиуса $r$ (при обща височина $h = 2r$), за да сравниш точните обеми и повърхнини на конуса, кълбото и цилиндъра и да провериш $V_{\text{конус}} + V_{\text{сфера}} = V_{\text{цил}}$.`,
      en: String.raw`Change the radius $r$ (with shared height $h = 2r$) to compare exact volumes and surface areas of the cone, sphere, and cylinder and verify $V_{\text{cone}} + V_{\text{sphere}} = V_{\text{cyl}}$.`,
    },
  },
};
