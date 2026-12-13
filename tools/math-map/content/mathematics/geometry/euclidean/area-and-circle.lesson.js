// Lesson: Area of Plane Figures and the Circle (BG + EN, complete rigorous foundation in clear literary prose)
export default {
  meta: {
    id: 'area-and-circle',
    order: 3,
    year: -225,
    yearLabel: { bg: 'ок. 225 пр.н.е.', en: 'c. 225 BCE' },
    figure: { bg: 'Архимед', en: 'Archimedes' },
    timelineNote: {
      bg: 'В „Измерване на кръга“ Архимед доказва, че лицето на кръга е равно на лицето на правоъгълен триъгълник с катети радиуса и обиколката.',
      en: 'In Measurement of a Circle, Archimedes proves that the area of a disk equals the area of a right triangle with legs equal to its radius and circumference.',
    },
    historyImage: {
      wikiTitle: 'Archimedes',
      caption: {
        bg: 'Архимед от Сиракуза (ок. 287 - 212 пр.н.е.), доказал формулата за лице на кръг',
        en: 'Archimedes of Syracuse (c. 287 - 212 BCE), who proved the area formula of a circle',
      },
    },
    prerequisites: [
      'mathematics/geometry/euclidean/lines-and-angles',
      'mathematics/geometry/euclidean/pythagorean-theorem',
      'mathematics/arithmetic/real/irrational-numbers',
    ],
    next: [],
  },
  bg: {
    title: 'Лице на равнинни фигури и кръг',
    history: String.raw`След като умеем да измерваме дължини на отсечки и ъгли, следващата стъпка в геометрията е измерването на площ (**лице**): колко единични квадратчета със страна **$1$** покриват дадена фигура. Лицата на успоредник, триъгълник и трапец се свеждат до **правоъгълник** чрез разрязване и пренареждане. Около **$225$ г. пр.н.е.** **Архимед от Сиракуза** прави голямата крачка към окръжностите: чрез вписани и описани правилни многоъгълници той доказва, че лицето на кръг с радиус $r$ и обиколка $C = 2\pi r$ е точно **$\pi r^2$**, и загражда $\pi$ между **$3\frac{10}{71}$** и **$3\frac{1}{7}$**.`,
    notation: [
      {
        symbol: String.raw`S`,
        meaning: String.raw`**Лице** (площ) на равнинна фигура, броят единични квадратчета, които я покриват.`,
      },
      {
        symbol: String.raw`a,\ h`,
        meaning: String.raw`**Основа** $a$ на фигурата и **височина** $h$, спусната перпендикулярно ($\perp$) към тази основа.`,
      },
      {
        symbol: String.raw`r,\ d`,
        meaning: String.raw`**Радиус** $r$ (разстоянието от центъра на кръга до ръба му) и **диаметър** $d = 2r$ (най-дългата отсечка през центъра).`,
      },
      {
        symbol: String.raw`\pi`,
        meaning: String.raw`Числото **пи** ($\approx$ **$3.14159\dots$**), постоянното отношение между обиколката и диаметъра на всяка окръжност.`,
      },
      {
        symbol: String.raw`C`,
        meaning: String.raw`**Обиколка** (дължина на окръжността), общото разстояние около ръба на кръга: $C = 2\pi r$.`,
      },
      {
        symbol: String.raw`n \to \infty`,
        meaning: String.raw`Чете се „**$n$ клони към безкрайност**“, броят на частите $n$ расте неограничено (става все по-голям без край).`,
      },
    ],
    axiomsAndDefinitions: String.raw`Стъпвайки на [[mathematics/geometry/euclidean/quadrilaterals|свойствата на успоредника]] и [[mathematics/geometry/euclidean/lines-and-angles|ъглите]], **лицето** е число, което измерва площта на фигура по четири ясни правила:`,
    axiomsList: [
      String.raw`**Правоъгълник**: единичният квадрат със страна **$1$** има лице **$1$**, а правоъгълник със страни $a$ и $b$ има лице **$S = a \cdot b$**.`,
      String.raw`**Еднакви фигури**: преместването или завъртането на една фигура не променя площта ѝ, затова [[mathematics/geometry/euclidean/congruent-triangles|еднаквите фигури]] имат **равни лица**.`,
      String.raw`**Събиране на части**: ако разрежем една фигура на незастъпващи се части, общото ѝ лице е равно на **сбора от лицата на частите**.`,
      String.raw`**Окръжност и числото $\pi$**: в **всяка окръжност** обиколката $C$ е точно **$\pi$ пъти** по-голяма от диаметъра $2r$, тоест **$C = 2\pi r$**.`,
    ],
    theorem: String.raw`Лицето на всеки **триъгълник** с основа $a$ и височина $h$ е **$S = \frac{a \cdot h}{2}$**, а лицето на **кръг** с радиус $r$ и обиколка $C = 2\pi r$ е **$S = \frac{1}{2} \cdot C \cdot r = \pi r^2$**.`,
    proof: [
      {
        step: String.raw`Първо разглеждаме **успоредник** с основа $a$ и височина $h$: отрязваме правоъгълния триъгълник от единия му край и го преместваме от другия.`,
        formula: String.raw`S_{\text{успоредник}} = a \cdot h`,
        reason: String.raw`След преместването успоредникът се превръща в **правоъгълник** със страни $a$ и $h$ без промяна на площта.`,
      },
      {
        step: String.raw`За произволен **триъгълник** с основа $a$ и височина $h$ долепяме второ еднакво негово копие, завъртяно на **$180^\circ$** около една от страните.`,
        formula: String.raw`2 \cdot S_{\text{триъгълник}} = S_{\text{успоредник}} = a \cdot h \implies S_{\text{триъгълник}} = \frac{a \cdot h}{2}`,
        reason: String.raw`Двата еднакви триъгълника образуват успоредник с основа $a$ и височина $h$, затова лицето на единия е **точно половината** от $a \cdot h$.`,
      },
      {
        step: String.raw`Сега разделяме кръг с радиус $r$ и обиколка $C = 2\pi r$ на **$2n$** равни тесни парчета (**сектори** с общ връх в центъра) и ги подреждаме редуващи се нагоре и надолу.`,
        formula: String.raw`\text{ширина} \approx \frac{C}{2} = \pi r, \qquad \text{височина} \approx r`,
        reason: String.raw`Половината от ръба ($C/2 = \pi r$) остава отгоре, а другата половина, отдолу. Заедно парчетата оформят фигура, много близка до успоредник с основа **$\pi r$** и височина **$r$**.`,
      },
      {
        step: String.raw`Когато броят на парчетата $2n$ расте неограничено, дъгите се изправят, страните стават вертикални и фигурата се доближава произволно близо до **правоъгълник $\pi r \times r$**.`,
        formula: String.raw`S_{\text{кръг}} = (\pi r) \cdot r = \pi r^2`,
        reason: String.raw`Това съвпада със строгото доказателство на **Архимед**: лицето на кръга е равно на правоъгълен триъгълник с катети обиколката $C = 2\pi r$ и радиуса $r$, тоест $\frac{1}{2}(2\pi r)r =$ **$\pi r^2$**.`,
      },
    ],
    keyProperties: [
      {
        title: 'Лице на трапец',
        formula: String.raw`S_{\text{трапец}} = \frac{a + b}{2} \cdot h`,
        text: String.raw`Един диагонал разделя трапеца с успоредни основи $a$ и $b$ на два триъгълника с обща височина $h$, чиито лица са $\frac{a \cdot h}{2}$ и $\frac{b \cdot h}{2}$.`,
      },
      {
        title: 'Правилен многоъгълник, вписан в окръжност',
        formula: String.raw`S_n = \frac{1}{2} \cdot P_n \cdot a_n`,
        text: String.raw`Правилен $n$-ъгълник с обща обиколка (**периметър**) $P_n$ и височина от центъра до всяка страна (**апотема**) $a_n$ се дели на $n$ равни триъгълника с общо лице $\frac{1}{2} P_n a_n$. При $n \to \infty$ получаваме $P_n \to 2\pi r$ и $a_n \to r$.`,
      },
      {
        title: 'Лице на кръгов сектор',
        formula: String.raw`S_{\text{сектор}} = \frac{\alpha}{360^\circ} \cdot \pi r^2`,
        text: String.raw`**Кръгов сектор** (част от кръга между два радиуса с ъгъл $\alpha$ между тях) заема толкова от лицето на целия кръг, колкото е ъгълът $\alpha$ от пълния ъгъл **$360^\circ$**.`,
      },
      {
        title: 'Мащабиране на дължини и лица',
        formula: String.raw`r' = k \cdot r \implies C' = k \cdot C, \qquad S' = k^2 \cdot S`,
        text: String.raw`Ако увеличим радиуса (или всички страни на фигура) **$k$ пъти**, обиколката нараства **$k$ пъти**, но лицето нараства **$k^2$ пъти**.`,
      },
    ],
    examples: [
      String.raw`Триъгълник с основа $a =$ **$10$ см** и височина $h =$ **$6$ см** има лице $S = \frac{10 \cdot 6}{2} =$ **$30\text{ см}^2$**.`,
      String.raw`Кръг с радиус $r =$ **$5$ см** има обиколка $C = 2\pi \cdot 5 =$ **$10\pi \approx 31.42$ см** и лице $S = \pi \cdot 5^2 =$ **$25\pi \approx 78.54\text{ см}^2$**.`,
    ],
    exercises: [
      {
        question: String.raw`Намери лицето на трапец с основи $a =$ **$12$ см**, $b =$ **$8$ см** и височина $h =$ **$5$ см**.`,
        solution: String.raw`По формулата $S = \frac{a + b}{2} \cdot h$ получаваме $S = \frac{12 + 8}{2} \cdot 5 = 10 \cdot 5 =$ **$50\text{ см}^2$**.`,
      },
      {
        question: String.raw`Колко пъти ще се увеличи лицето на кръг, ако увеличим неговия радиус **$3$ пъти**? Провери с $r =$ **$2$** и $r' =$ **$6$**.`,
        solution: String.raw`При $r = 2$ лицето е $S = \pi \cdot 2^2 = 4\pi$. При $r' = 6$ лицето е $S' = \pi \cdot 6^2 = 36\pi$. Отношението е $\frac{36\pi}{4\pi} =$ **$9 = 3^2$ пъти**.`,
      },
    ],
  },
  en: {
    title: 'Area of Plane Figures and the Circle',
    history: String.raw`Once we can measure segment lengths and angles, the next step in geometry is measuring **area**: counting how many unit squares of side **$1$** cover a shape. The areas of parallelograms, triangles, and trapezoids reduce directly to **rectangles** by cutting and rearranging pieces. Around **225 BCE**, **Archimedes of Syracuse** made the leap to circles: by trapping a circle between inscribed and circumscribed regular polygons, he proved that a disk of radius $r$ and circumference $C = 2\pi r$ has area **$\pi r^2$**, and bounded $\pi$ between **$3\frac{10}{71}$** and **$3\frac{1}{7}$**.`,
    notation: [
      {
        symbol: String.raw`S`,
        meaning: String.raw`The **area** of a plane figure, how many unit squares cover it.`,
      },
      {
        symbol: String.raw`a,\ h`,
        meaning: String.raw`The **base** $a$ of a figure and its **height** (altitude) $h$, dropped perpendicular ($\perp$) to that base.`,
      },
      {
        symbol: String.raw`r,\ d`,
        meaning: String.raw`The **radius** $r$ (distance from center to rim) and **diameter** $d = 2r$ (longest chord through the center).`,
      },
      {
        symbol: String.raw`\pi`,
        meaning: String.raw`The number **pi** ($\approx$ **$3.14159\dots$**), the constant ratio of any circle’s circumference to its diameter.`,
      },
      {
        symbol: String.raw`C`,
        meaning: String.raw`**Circumference**, the total perimeter distance around a circle: $C = 2\pi r$.`,
      },
      {
        symbol: String.raw`n \to \infty`,
        meaning: String.raw`Read "**$n$ approaches infinity**", the count $n$ grows larger without bound.`,
      },
    ],
    axiomsAndDefinitions: String.raw`Building on [[mathematics/geometry/euclidean/quadrilaterals|parallelogram properties]] and [[mathematics/geometry/euclidean/lines-and-angles|angles]], **area** assigns a number measuring flat coverage by four simple rules:`,
    axiomsList: [
      String.raw`**Rectangle**: a unit square of side **$1$** has area **$1$**, and a rectangle with sides $a$ and $b$ has area **$S = a \cdot b$**.`,
      String.raw`**Congruent shapes**: sliding or rotating a shape does not change its surface coverage, so [[mathematics/geometry/euclidean/congruent-triangles|congruent shapes]] have **equal areas**.`,
      String.raw`**Adding pieces**: if a figure is cut into non-overlapping pieces, its total area is the **sum of the areas of the pieces**.`,
      String.raw`**Circles and $\pi$**: in **every circle**, circumference $C$ is **$\pi$ times** the diameter $2r$, giving **$C = 2\pi r$**.`,
    ],
    theorem: String.raw`The area of any **triangle** with base $a$ and height $h$ is **$S = \frac{a \cdot h}{2}$**, and the area of a **circle** of radius $r$ and circumference $C = 2\pi r$ is **$S = \frac{1}{2} \cdot C \cdot r = \pi r^2$**.`,
    proof: [
      {
        step: String.raw`First consider a **parallelogram** with base $a$ and height $h$: cut a right triangle from one end and slide it to the other end.`,
        formula: String.raw`S_{\text{parallelogram}} = a \cdot h`,
        reason: String.raw`Rearranging the piece turns the parallelogram into a **rectangle** of base $a$ and height $h$ without changing its area.`,
      },
      {
        step: String.raw`For any **triangle** of base $a$ and height $h$, attach a second identical copy rotated by **$180^\circ$** along one side.`,
        formula: String.raw`2 \cdot S_{\text{triangle}} = S_{\text{parallelogram}} = a \cdot h \implies S_{\text{triangle}} = \frac{a \cdot h}{2}`,
        reason: String.raw`The two matching triangles form a parallelogram of base $a$ and height $h$, so one triangle has **exact half** that area.`,
      },
      {
        step: String.raw`Now slice a disk of radius $r$ and circumference $C = 2\pi r$ into **$2n$** equal narrow wedges (**sectors** meeting at the center) and interlock them alternating up and down.`,
        formula: String.raw`\text{width} \approx \frac{C}{2} = \pi r, \qquad \text{height} \approx r`,
        reason: String.raw`Half of the outer rim ($C/2 = \pi r$) runs along the top and half along the bottom, forming a shape nearly identical to a parallelogram of base **$\pi r$** and height **$r$**.`,
      },
      {
        step: String.raw`As the number of wedges $2n$ grows arbitrarily large, the curved rims flatten and the figure approaches a **rectangle of dimensions $\pi r \times r$**.`,
        formula: String.raw`S_{\text{circle}} = (\pi r) \cdot r = \pi r^2`,
        reason: String.raw`This matches **Archimedes’** rigorous proof: the disk’s area equals that of a right triangle with legs $C = 2\pi r$ and $r$, namely $\frac{1}{2}(2\pi r)r =$ **$\pi r^2$**.`,
      },
    ],
    keyProperties: [
      {
        title: 'Area of a trapezoid',
        formula: String.raw`S_{\text{trapezoid}} = \frac{a + b}{2} \cdot h`,
        text: String.raw`A diagonal splits a trapezoid with parallel bases $a$ and $b$ into two triangles of height $h$ with areas $\frac{a \cdot h}{2}$ and $\frac{b \cdot h}{2}$.`,
      },
      {
        title: 'Regular polygon inscribed in a circle',
        formula: String.raw`S_n = \frac{1}{2} \cdot P_n \cdot a_n`,
        text: String.raw`A regular $n$-gon with total perimeter $P_n$ and center-to-side height (**apothem**) $a_n$ splits into $n$ triangles of total area $\frac{1}{2} P_n a_n$. As $n \to \infty$, $P_n \to 2\pi r$ and $a_n \to r$.`,
      },
      {
        title: 'Area of a circular sector',
        formula: String.raw`S_{\text{sector}} = \frac{\alpha}{360^\circ} \cdot \pi r^2`,
        text: String.raw`A **circular sector** (a wedge between two radii separated by angle $\alpha$) occupies the same fraction of the disk’s area as $\alpha$ is of a full **$360^\circ$** turn.`,
      },
      {
        title: 'Scaling lengths versus areas',
        formula: String.raw`r' = k \cdot r \implies C' = k \cdot C, \qquad S' = k^2 \cdot S`,
        text: String.raw`Multiplying the radius (or every side length) by **$k$** multiplies the perimeter by **$k$**, yet multiplies the area by **$k^2$**.`,
      },
    ],
    examples: [
      String.raw`A triangle with base $a =$ **$10\text{ cm}$** and height $h =$ **$6\text{ cm}$** has area $S = \frac{10 \cdot 6}{2} =$ **$30\text{ cm}^2$**.`,
      String.raw`A circle of radius $r =$ **$5\text{ cm}$** has circumference $C = 2\pi \cdot 5 =$ **$10\pi \approx 31.42\text{ cm}$** and area $S = \pi \cdot 5^2 =$ **$25\pi \approx 78.54\text{ cm}^2$**.`,
    ],
    exercises: [
      {
        question: String.raw`Find the area of a trapezoid with parallel bases $a =$ **$12\text{ cm}$**, $b =$ **$8\text{ cm}$**, and height $h =$ **$5\text{ cm}$**.`,
        solution: String.raw`Using $S = \frac{a + b}{2} \cdot h$, we obtain $S = \frac{12 + 8}{2} \cdot 5 = 10 \cdot 5 =$ **$50\text{ cm}^2$**.`,
      },
      {
        question: String.raw`By what factor does the area of a circle increase when its radius is **tripled**? Check with $r =$ **$2$** and $r' =$ **$6$**.`,
        solution: String.raw`For $r = 2$, $S = \pi \cdot 2^2 = 4\pi$. For $r' = 6$, $S' = \pi \cdot 6^2 = 36\pi$. The ratio is $\frac{36\pi}{4\pi} =$ **$9 = 3^2$**.`,
      },
    ],
  },
  interactive: {
    type: 'archimedes-circle-lab',
    title: {
      bg: 'Многоъгълниците на Архимед и приближаване на π и лицето на кръга',
      en: 'Archimedes’ polygons and approximating π and circle area',
    },
    intro: {
      bg: String.raw`Промени броя на страните $n$ на вписания правилен многоъгълник и радиуса $r$, за да видиш как многоъгълникът запълва кръга и неговото лице се доближава до $\pi r^2$.`,
      en: String.raw`Change the number of sides $n$ of the inscribed regular polygon and radius $r$ to watch the polygon fill the circle as its area converges to $\pi r^2$.`,
    },
  },
};
