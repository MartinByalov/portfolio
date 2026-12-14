// Lesson: Prisms, Pyramids, Cylinders, Cones & Spheres: Nets & Surface Area (BG + EN)
export default {
  meta: {
    id: 'prisms-pyramids-and-solids-of-revolution',
    order: 5.5,
    year: -220,
    yearLabel: { bg: 'ок. 220 пр.н.е.', en: 'c. 220 BCE' },
    figure: { bg: 'Архимед от Сиракуза', en: 'Archimedes of Syracuse' },
    timelineNote: {
      bg: 'Архимед доказва в „За кълбото и цилиндъра“, че повърхнината на сферата е точно 4πR² и равна на околната повърхнина на описания цилиндър.',
      en: 'Archimedes proves in On the Sphere and Cylinder that a sphere’s surface area is 4πR², matching its circumscribed cylinder.',
    },
    historyImage: {
      wikiTitle: 'Archimedes',
      caption: {
        bg: 'Архимед от Сиракуза (287 - 212 пр.н.е.), открил точните формули за повърхнината на конуса, цилиндъра и сферата.',
        en: 'Archimedes of Syracuse (287 - 212 BCE), who proved the exact surface area formulas for cones, cylinders, and spheres.',
      },
    },
    prerequisites: [
      'mathematics/geometry/euclidean/solid-geometry-and-volumes',
      'mathematics/geometry/euclidean/area-and-circle',
      'mathematics/geometry/euclidean/pythagorean-theorem',
    ],
    next: [
      'mathematics/geometry/analytic/analytic-geometry-3d',
      'mathematics/analysis/integral/applications-of-integrals-and-volumes',
    ],
  },
  bg: {
    title: 'Призма, пирамида, цилиндър, конус и сфера: разгъвки и околна повърхнина',
    history: String.raw`Ако отрежем картонена кутия, фунийка за сладолед или цилиндрична консерва по един ръб и ги **разгънем на плоскост**, получаваме тяхната **разгъвка**. Точно чрез разгъвките учениците в **6. и 11. клас** виждат веднага защо околната повърхнина на цилиндър е правоъгълник, а на конус е кръгов сектор! Още около **$220$ г. пр.н.е.** **Архимед** довежда това изкуство до съвършенство, като доказва, че повърхнината на сфера с радиус $R$ е равна точно на **$4\pi R^2$**, колкото околната повърхнина на описания около нея цилиндър.`,
    notation: [
      {
        symbol: String.raw`S_{\text{ок}} = P \cdot h, \quad S_1 = S_{\text{ок}} + 2B`,
        meaning: String.raw`**Права призма**: околната повърхнина е периметърът на основата $P$ по височината $h$, а пълната добавя двете основи $2B$.`,
      },
      {
        symbol: String.raw`S_{\text{ок}} = \frac{1}{2} P \cdot k, \quad S_1 = S_{\text{ок}} + B`,
        meaning: String.raw`**Правилна пирамида**: $k$ е **апотемата** (височината на околна стена), която се намира по Питагор от височината $h$ и радиуса $r$ на вписаната в основата окръжност.`,
      },
      {
        symbol: String.raw`S_{\text{цил}} = 2\pi r h, \quad S_{\text{кон}} = \pi r l`,
        meaning: String.raw`**Цилиндър и конус**: разгъвката на цилиндъра е правоъгълник $2\pi r \times h$, а на конуса е сектор с радиус **образуващата** $l = \sqrt{r^2 + h^2}$.`,
      },
      {
        symbol: String.raw`S_{\text{сфера}} = 4\pi R^2`,
        meaning: String.raw`**Сфера**: повърхнината ѝ е точно четири пъти лицето на нейния голям кръг $\pi R^2$.`,
      },
    ],
    axiomsAndDefinitions: String.raw`Ключовите зависимости между елементите и разгъвките на петте класически пространствени тела:`,
    axiomsList: [
      String.raw`**Права призма и прав цилиндър**: всички околни стени се разгъват в един правоъгълник с дължина периметъра $P$ (или $2\pi r$) и височина $h$.`,
      String.raw`**Правилна пирамида**: околните стени са еднакви равнобедрени триъгълници с височина апотемата $k = \sqrt{h^2 + r_{\text{вп}}^2}$.`,
      String.raw`**Прав кръгов конус**: образуващата $l$, радиусът $r$ и височината $h$ образуват правоъгълен триъгълник: $l^2 = r^2 + h^2$.`,
      String.raw`**Пълна повърхнина $S_1$**: винаги е сборът от околната повърхнина и лицата на основите (призма и цилиндър имат $2$ основи, а пирамида и конус имат $1$ основа).`,
    ],
    theorem: String.raw`**Теорема (Разгъвка на правия кръгов конус)**: околната повърхнина на прав кръгов конус с радиус на основата $r$ и образуваща $l = \sqrt{r^2 + h^2}$ се разгъва в кръгов сектор с радиус $l$ и дължина на дъгата $2\pi r$, откъдето $S_{\text{ок}} = \pi r l$ и $S_1 = \pi r(r + l)$.`,
    proof: [
      {
        step: String.raw`**Стъпка 1 (Намиране на образуващата $l$)**: в осовото сечение на конуса височината $h$ е перпендикулярна на радиуса $r$.`,
        formula: String.raw`l = \sqrt{r^2 + h^2}`,
        reason: String.raw`По [[mathematics/geometry/euclidean/pythagorean-theorem|Питагоровата теорема]] образуващата $l$ е хипотенуза на правоъгълен триъгълник с катети $r$ и $h$.`,
      },
      {
        step: String.raw`**Стъпка 2 (Разгъване в кръгов сектор)**: разрязваме конуса по една образуваща $l$ и го изравняваме в равнината.`,
        formula: String.raw`R_{\text{сект}} = l, \qquad \widehat{AB} = 2\pi r`,
        reason: String.raw`Обиколката на основния кръг $2\pi r$ се превръща точно в дължината на дъгата на сектора с радиус $l$.`,
      },
      {
        step: String.raw`**Стъпка 3 (Отношение на сектора към целия кръг)**: частта от целия кръг с радиус $l$ е отношението на дъгата към пълната окръжност $2\pi l$.`,
        formula: String.raw`S_{\text{ок}} = \frac{2\pi r}{2\pi l} \cdot \pi l^2 = \pi r l`,
        reason: String.raw`Факторът $2\pi$ и единият множител $l$ се съкращават и остава елегантната формула $\pi r l$.`,
      },
      {
        step: String.raw`**Стъпка 4 (Пълна повърхнина на конуса)**: добавяме лицето на кръглата основа $B = \pi r^2$.`,
        formula: String.raw`S_1 = S_{\text{ок}} + B = \pi r l + \pi r^2 = \pi r(r + l)`,
        reason: String.raw`Изнасянето на общия множител $\pi r$ дава най-удобния запис за пресмятания и задачи.`,
      },
    ],
    keyProperties: [
      {
        title: 'Околна и пълна на цилиндър',
        formula: String.raw`S_{\text{ок}} = 2\pi r h,\qquad S_1 = 2\pi r(r + h)`,
        text: String.raw`Разгъвката е правоъгълник $2\pi r \times h$ плюс два еднакви кръга с лице $\pi r^2$.`,
      },
      {
        title: 'Централен ъгъл на разгъвката на конус',
        formula: String.raw`\varphi = \frac{r}{l} \cdot 360^\circ`,
        text: String.raw`Ако $l = 2r$, разгъвката на конуса е точно полукръг ($\varphi = 180^\circ$)!`,
      },
      {
        title: 'Апотема на правилна четириъгълна пирамида',
        formula: String.raw`k = \sqrt{h^2 + \left(\frac{a}{2}\right)^2},\qquad S_{\text{ок}} = 2 a k`,
        text: String.raw`Винаги различавай височината на пирамидата $h$ от апотемата $k$ (височината на триъгълната стена).`,
      },
      {
        title: 'Теорема на Архимед (сфера и цилиндър)',
        formula: String.raw`S_{\text{сфера}} = 4\pi R^2 = 2\pi R \cdot (2R) = S_{\text{ок, цил}}`,
        text: String.raw`Повърхнината на сферата е равна на околната повърхнина на цилиндъра с радиус $R$ и височина $2R$.`,
      },
    ],
    examples: [
      String.raw`**Пълна повърхнина на прав конус**: конус има радиус $r = 3\text{ cm}$ и височина $h = 4\text{ cm}$. По Питагор образуващата е $l = \sqrt{3^2 + 4^2} = 5\text{ cm}$. Тогава $S_{\text{ок}} = \pi \cdot 3 \cdot 5 = \mathbf{15\pi\text{ cm}^2}$, а $S_1 = 15\pi + 9\pi = \mathbf{24\pi\text{ cm}^2}$.`,
      String.raw`**Правилна четириъгълна пирамида**: основата е квадрат със страна $a = 6\text{ cm}$, а височината е $h = 4\text{ cm}$. Половината страна е $a/2 = 3\text{ cm}$, следователно апотемата е $k = \sqrt{4^2 + 3^2} = 5\text{ cm}$. Околната повърхнина е $S_{\text{ок}} = \frac{1}{2}(4 \cdot 6) \cdot 5 = \mathbf{60\text{ cm}^2}$, а пълната е $S_1 = 60 + 36 = \mathbf{96\text{ cm}^2}$.`,
      String.raw`**Цилиндър**: консерва с радиус $r = 5\text{ cm}$ и височина $h = 10\text{ cm}$ има околна повърхнина $S_{\text{ок}} = 2\pi \cdot 5 \cdot 10 = \mathbf{100\pi\text{ cm}^2}$ и пълна повърхнина $S_1 = 2\pi \cdot 5 \cdot (5 + 10) = \mathbf{150\pi\text{ cm}^2}$.`,
    ],
    exercises: [
      {
        question: String.raw`Прав кръгов конус има радиус $r = 6\text{ cm}$ и височина $h = 8\text{ cm}$. Намери образуващата $l$, околната повърхнина $S_{\text{ок}}$ и централния ъгъл $\varphi$ на разгъвката.`,
        solution: String.raw`По Питагор $l = \sqrt{6^2 + 8^2} = \mathbf{10\text{ cm}}$. Околната повърхнина е $S_{\text{ок}} = \pi \cdot 6 \cdot 10 = \mathbf{60\pi\text{ cm}^2}$. Централният ъгъл на разгъвката е $\varphi = \frac{6}{10} \cdot 360^\circ = \mathbf{216^\circ}$.`,
      },
      {
        question: String.raw`Правилна триъгълна призма има основен ръб $a = 4\text{ cm}$ и височина $h = 7\text{ cm}$. Намери околната ѝ повърхнина $S_{\text{ок}}$.`,
        solution: String.raw`Периметърът на равностранния триъгълник в основата е $P = 3a = 12\text{ cm}$, затова $S_{\text{ок}} = P \cdot h = 12 \cdot 7 = \mathbf{84\text{ cm}^2}$.`,
      },
    ],
  },
  en: {
    title: 'Prisms, Pyramids, Cylinders, Cones, and Spheres: Nets & Lateral Surface Area',
    history: String.raw`Slice a cardboard box, an ice-cream cone, or a soup can along one edge and **unroll it flat**, and you get its **net**. Through nets, middle- and high-school learners immediately see why a cylinder’s lateral surface is a rectangle and a cone’s lateral surface is a circular sector! Around **$220$ BCE**, **Archimedes** perfected this art by proving that a sphere of radius $R$ has surface area **$4\pi R^2$**, exactly matching the lateral area of its circumscribed cylinder.`,
    notation: [
      {
        symbol: String.raw`S_{\text{lat}} = P \cdot h, \quad S_{\text{tot}} = S_{\text{lat}} + 2B`,
        meaning: String.raw`**Right prism**: lateral area is base perimeter $P$ times height $h$, while total area adds both bases $2B$.`,
      },
      {
        symbol: String.raw`S_{\text{lat}} = \frac{1}{2} P \cdot k, \quad S_{\text{tot}} = S_{\text{lat}} + B`,
        meaning: String.raw`**Regular pyramid**: $k$ is the **slant height** (apothem of a lateral face), computed via Pythagoras from height $h$ and base inradius $r$.`,
      },
      {
        symbol: String.raw`S_{\text{cyl}} = 2\pi r h, \quad S_{\text{cone}} = \pi r l`,
        meaning: String.raw`**Cylinder & cone**: a cylinder unrolls into a $2\pi r \times h$ rectangle, whereas a cone unrolls into a sector of radius $l = \sqrt{r^2 + h^2}$.`,
      },
      {
        symbol: String.raw`S_{\text{sphere}} = 4\pi R^2`,
        meaning: String.raw`**Sphere**: its surface area is exactly four times the area of a great circle $\pi R^2$.`,
      },
    ],
    axiomsAndDefinitions: String.raw`Core surface-area and net relationships for the five classical school solids:`,
    axiomsList: [
      String.raw`**Right prism & cylinder**: the lateral surface unfolds into a single rectangle of width $P$ (or $2\pi r$) and height $h$.`,
      String.raw`**Regular pyramid**: all lateral faces are congruent isosceles triangles of altitude $k = \sqrt{h^2 + r_{\text{in}}^2}$.`,
      String.raw`**Right circular cone**: slant height $l$, radius $r$, and height $h$ satisfy $l^2 = r^2 + h^2$.`,
      String.raw`**Total surface area**: always add the base area(s) ($2B$ for prisms/cylinders, $B$ for pyramids/cones).`,
    ],
    theorem: String.raw`**Theorem (Net of a Right Circular Cone)**: the lateral surface of a right circular cone of base radius $r$ and slant height $l = \sqrt{r^2 + h^2}$ unrolls into a circular sector of radius $l$ and arc length $2\pi r$, yielding $S_{\text{lat}} = \pi r l$ and $S_{\text{tot}} = \pi r(r + l)$.`,
    proof: [
      {
        step: String.raw`**Step 1 (Slant height $l$)**: in an axial cross-section, height $h$ is perpendicular to base radius $r$.`,
        formula: String.raw`l = \sqrt{r^2 + h^2}`,
        reason: String.raw`By the [[mathematics/geometry/euclidean/pythagorean-theorem|Pythagorean theorem]], $l$ is the hypotenuse of legs $r$ and $h$.`,
      },
      {
        step: String.raw`**Step 2 (Unroll into a sector)**: cut along one slant edge $l$ and flatten the lateral surface.`,
        formula: String.raw`R_{\text{sector}} = l, \qquad \text{arc} = 2\pi r`,
        reason: String.raw`The base circumference $2\pi r$ becomes the exact arc length of the sector of radius $l$.`,
      },
      {
        step: String.raw`**Step 3 (Fraction of the full disk)**: multiply the full disk area $\pi l^2$ by the ratio of arc length to full circumference $2\pi l$.`,
        formula: String.raw`S_{\text{lat}} = \frac{2\pi r}{2\pi l} \cdot \pi l^2 = \pi r l`,
        reason: String.raw`Both $2\pi$ and one factor of $l$ cancel, leaving the clean formula $\pi r l$.`,
      },
      {
        step: String.raw`**Step 4 (Total surface area)**: add the circular base area $B = \pi r^2$.`,
        formula: String.raw`S_{\text{tot}} = S_{\text{lat}} + B = \pi r l + \pi r^2 = \pi r(r + l)`,
        reason: String.raw`Factoring out $\pi r$ gives the most convenient form for calculations.`,
      },
    ],
    keyProperties: [
      {
        title: 'Cylinder lateral & total area',
        formula: String.raw`S_{\text{lat}} = 2\pi r h,\qquad S_{\text{tot}} = 2\pi r(r + h)`,
        text: String.raw`The net consists of one $2\pi r \times h$ rectangle and two identical circular lids.`,
      },
      {
        title: 'Cone net central angle',
        formula: String.raw`\varphi = \frac{r}{l} \cdot 360^\circ`,
        text: String.raw`When $l = 2r$, the cone’s net is an exact semicircle ($\varphi = 180^\circ$)!`,
      },
      {
        title: 'Square pyramid slant height',
        formula: String.raw`k = \sqrt{h^2 + \left(\frac{a}{2}\right)^2},\qquad S_{\text{lat}} = 2 a k`,
        text: String.raw`Never confuse vertical pyramid height $h$ with slant face height $k$.`,
      },
      {
        title: 'Archimedes’s sphere-cylinder theorem',
        formula: String.raw`S_{\text{sphere}} = 4\pi R^2 = 2\pi R \cdot (2R) = S_{\text{lat, cyl}}`,
        text: String.raw`A sphere’s surface area equals the lateral area of the cylinder enclosing it.`,
      },
    ],
    examples: [
      String.raw`**Right circular cone**: for $r = 3\text{ cm}, h = 4\text{ cm}$, $l = \sqrt{9 + 16} = 5\text{ cm}$, so $S_{\text{lat}} = \mathbf{15\pi\text{ cm}^2}$ and $S_{\text{tot}} = \mathbf{24\pi\text{ cm}^2}$.`,
      String.raw`**Square pyramid**: base edge $a = 6\text{ cm}$, height $h = 4\text{ cm}$ gives slant height $k = \sqrt{4^2 + 3^2} = 5\text{ cm}$, so $S_{\text{lat}} = 2 \cdot 6 \cdot 5 = \mathbf{60\text{ cm}^2}$ and $S_{\text{tot}} = \mathbf{96\text{ cm}^2}$.`,
      String.raw`**Cylinder**: for $r = 5\text{ cm}, h = 10\text{ cm}$, $S_{\text{lat}} = \mathbf{100\pi\text{ cm}^2}$ and $S_{\text{tot}} = \mathbf{150\pi\text{ cm}^2}$.`,
    ],
    exercises: [
      {
        question: String.raw`A right circular cone has $r = 6\text{ cm}$ and $h = 8\text{ cm}$. Find slant height $l$, lateral surface area $S_{\text{lat}}$, and the net’s sector angle $\varphi$.`,
        solution: String.raw`$l = \sqrt{36 + 64} = \mathbf{10\text{ cm}}$, $S_{\text{lat}} = \mathbf{60\pi\text{ cm}^2}$, and $\varphi = \frac{6}{10}\cdot 360^\circ = \mathbf{216^\circ}$.`,
      },
      {
        question: String.raw`A regular triangular prism has base edge $a = 4\text{ cm}$ and height $h = 7\text{ cm}$. Find its lateral surface area.`,
        solution: String.raw`Base perimeter $P = 3 \cdot 4 = 12\text{ cm}$, so $S_{\text{lat}} = 12 \cdot 7 = \mathbf{84\text{ cm}^2}$.`,
      },
    ],
  },
  interactive: {
    type: 'solid-nets-lab',
    title: {
      bg: 'Лаборатория за разгъвки и повърхнина на тела',
      en: 'Solid Nets & Surface Area Lab',
    },
    intro: {
      bg: 'Избери тяло (цилиндър, конус, квадратна пирамида или сфера) и променяй размерите $r$ (или $a$) и $h$, за да видиш разгъвката, образуващата/апотемата и точната повърхнина.',
      en: 'Pick a solid (cylinder, cone, square pyramid, or sphere) and adjust $r$ (or $a$) and $h$ to inspect its net, slant height, and surface area.',
    },
  },
};
