// Lesson: Unit Circle, Radians, Quadrant Signs & Reduction Formulas (BG + EN)
export default {
  meta: {
    id: 'unit-circle-radians-and-reduction-formulas',
    order: 1.5,
    year: 1714,
    yearLabel: { bg: '1714 г.', en: '1714' },
    figure: { bg: 'Роджър Коутс и Леонард Ойлер', en: 'Roger Cotes & Leonhard Euler' },
    timelineNote: {
      bg: 'През 1714 г. Роджър Коутс описва естествената мярка на ъгъла чрез дължината на дъгата (радиан), а тригонометричната окръжност разширява синуса и косинуса за всички ъгли от 0° до 360°.',
      en: 'In 1714 Roger Cotes introduces the natural arc-length angle measure (the radian), while the unit circle extends sine and cosine to every angle from 0° to 360°.',
    },
    historyImage: {
      wikiTitle: 'Roger_Cotes',
      caption: {
        bg: 'Роджър Коутс (1682 - 1716), пръв въвел радианната мярка за ъгли в тригонометрията.',
        en: 'Roger Cotes (1682 - 1716), who first introduced radian angle measure in trigonometry.',
      },
    },
    prerequisites: [
      'mathematics/geometry/trigonometry/sine-and-cosine',
      'mathematics/geometry/analytic/coordinate-plane',
      'mathematics/geometry/euclidean/area-and-circle',
    ],
    next: [
      'mathematics/geometry/trigonometry/law-of-cosines-and-sines',
      'mathematics/geometry/trigonometry/trigonometric-identities',
      'mathematics/geometry/trigonometry/trigonometric-graphs-and-waves',
    ],
  },
  bg: {
    title: 'Тригонометрична окръжност, радиани, знаци по квадранти и формули за приведение',
    history: String.raw`В правоъгълния триъгълник от [[mathematics/geometry/trigonometry/sine-and-cosine|началната тригонометрия]] острият ъгъл е ограничен между $0^\circ$ и $90^\circ$. Как тогава дефинираме $\cos 120^\circ$ или $\sin 210^\circ$? Решението е **тригонометричната (единичната) окръжност** с радиус $R = 1$ в [[mathematics/geometry/analytic/coordinate-plane|координатната равнина]]: координатите на точката под ъгъл $\alpha$ са просто $(\cos \alpha,\, \sin \alpha)$! А през **$1714$ г.** **Роджър Коутс** въвежда и **радиана** (дължината на дъгата при $R = 1$), с който $180^\circ = \pi\text{ rad}$ и формулите в цялата математика стават максимално естествени.`,
    notation: [
      {
        symbol: String.raw`P(\alpha) = (\cos \alpha,\, \sin \alpha)`,
        meaning: String.raw`**Единична окръжност** ($x^2 + y^2 = 1$): абсцисата $x$ е $\cos \alpha$, а ординатата $y$ е $\sin \alpha$ за всеки ъгъл $\alpha$.`,
      },
      {
        symbol: String.raw`\alpha_{\text{rad}} = \alpha^\circ \cdot \frac{\pi}{180^\circ},\quad 180^\circ = \pi\text{ rad}`,
        meaning: String.raw`**Радиани и градуси**: $1\text{ rad} \approx 57.3^\circ$ е ъгълът, чиято дъга е равна на радиуса $R$.`,
      },
      {
        symbol: String.raw`\sin(180^\circ - \alpha) = \sin \alpha,\quad \cos(180^\circ - \alpha) = -\cos \alpha`,
        meaning: String.raw`**Допълнителни до $180^\circ$ ъгли**: симетрични са спрямо оста $Oy$ (равна височина $y$, противоположен $x$).`,
      },
      {
        symbol: String.raw`\sin(90^\circ - \alpha) = \cos \alpha,\quad \cos(90^\circ - \alpha) = \sin \alpha`,
        meaning: String.raw`**Допълнителни до $90^\circ$ ъгли**: смяна на функцията с кофункцията при вертикалната ос $90^\circ$ или $270^\circ$.`,
      },
    ],
    axiomsAndDefinitions: String.raw`Четирите опори на тригонометричната окръжност, с които смяташ всеки ъгъл за секунди:`,
    axiomsList: [
      String.raw`**Радианна мярка**: целият кръг има обиколка $2\pi R$, затова $360^\circ = 2\pi$, $180^\circ = \pi$, $90^\circ = \frac{\pi}{2}$, $60^\circ = \frac{\pi}{3}$, $45^\circ = \frac{\pi}{4}$, $30^\circ = \frac{\pi}{6}$.`,
      String.raw`**Знаци по квадранти**: $\sin \alpha = y$ е положителен горе (I и II квадрант), $\cos \alpha = x$ е положителен вдясно (I и IV квадрант), а $\operatorname{tg} \alpha = \frac{y}{x}$ е положителен в I и III квадрант.`,
      String.raw`**Основно тъждество на окръжността**: понеже всяка точка $(x, y) = (\cos \alpha, \sin \alpha)$ лежи на окръжността $x^2 + y^2 = 1$, винаги имаме $\cos^2 \alpha + \sin^2 \alpha = 1$.`,
      String.raw`**Правило за приведение**: при $180^\circ \pm \alpha$ и $360^\circ - \alpha$ (хоризонтална ос) името на функцията **се запазва**, а при $90^\circ \pm \alpha$ и $270^\circ \pm \alpha$ (вертикална ос) **се сменя** ($\sin \leftrightarrow \cos$, $\operatorname{tg} \leftrightarrow \operatorname{cotg}$). Знакът се взема от квадранта на **изходната** функция!`,
    ],
    theorem: String.raw`**Теорема (Симетрия на единичната окръжност за $180^\circ - \alpha$ и $90^\circ - \alpha$)**: за всеки ъгъл $\alpha$ са изпълнени формулите $\sin(180^\circ - \alpha) = \sin \alpha$, $\cos(180^\circ - \alpha) = -\cos \alpha$ и $\sin(90^\circ - \alpha) = \cos \alpha$, $\cos(90^\circ - \alpha) = \sin \alpha$.`,
    proof: [
      {
        step: String.raw`**Стъпка 1 (Точка $P$ под ъгъл $\alpha$)**: нанасяме острия ъгъл $\alpha$ от положителната ос $Ox$ до точка $P(x, y)$ върху окръжността $x^2 + y^2 = 1$.`,
        formula: String.raw`P = (\cos \alpha,\, \sin \alpha),\quad x = \cos \alpha,\quad y = \sin \alpha`,
        reason: String.raw`Координатите на $P$ са катетите на правоъгълния триъгълник с хипотенуза $OP = 1$.`,
      },
      {
        step: String.raw`**Стъпка 2 (Осева симетрия спрямо оста $Oy$)**: отразяваме $P(x, y)$ спрямо вертикалната ос $Oy$ и получаваме точка $Q(-x, y)$.`,
        formula: String.raw`\angle xOQ = 180^\circ - \alpha,\quad Q = (-x,\, y)`,
        reason: String.raw`Отражението спрямо $Oy$ запазва височината $y$ и обръща хоризонталната координата $x \mapsto -x$.`,
      },
      {
        step: String.raw`**Стъпка 3 (Формули за $180^\circ - \alpha$)**: сравняваме координатите на $Q$ с определението $(\cos(180^\circ - \alpha),\, \sin(180^\circ - \alpha))$.`,
        formula: String.raw`\cos(180^\circ - \alpha) = -\cos \alpha,\quad \sin(180^\circ - \alpha) = \sin \alpha`,
        reason: String.raw`Ето защо тъпите ъгли имат положителен синус, но отрицателен косинус (ключово за косинусовата теорема!).`,
      },
      {
        step: String.raw`**Стъпка 4 (Отражение спрямо правата $y = x$)**: отразяването на $P(x, y)$ спрямо диагонала $y = x$ разменя координатите в $R(y, x)$ под ъгъл $90^\circ - \alpha$.`,
        formula: String.raw`\cos(90^\circ - \alpha) = \sin \alpha,\quad \sin(90^\circ - \alpha) = \cos \alpha`,
        reason: String.raw`Размяната на $x$ и $y$ геометрично обяснява защо синусът и косинусът си разменят ролите при $90^\circ - \alpha$.`,
      },
    ],
    keyProperties: [
      {
        title: 'Таблични радиани',
        formula: String.raw`30^\circ = \frac{\pi}{6},\quad 45^\circ = \frac{\pi}{4},\quad 60^\circ = \frac{\pi}{3},\quad 90^\circ = \frac{\pi}{2}`,
        text: String.raw`Научи тези четири прехода наизуст и всеки кратен ъгъл (например $150^\circ = 5 \cdot 30^\circ = \frac{5\pi}{6}$) се смята мигновено.`,
      },
      {
        title: 'Знаци на (cos, sin) по квадранти',
        formula: String.raw`\text{I: }(+,+),\quad \text{II: }(-,+),\quad \text{III: }(-,-),\quad \text{IV: }(+,-)`,
        text: String.raw`Първият знак е абсцисата ($\cos$), а вторият е ординатата ($\sin$).`,
      },
      {
        title: 'Четност и нечетност',
        formula: String.raw`\cos(-\alpha) = \cos\alpha,\qquad \sin(-\alpha) = -\sin\alpha`,
        text: String.raw`Косинусът е четна функция (симетрия спрямо $Ox$), а синусът и тангенсът са нечетни функции.`,
      },
      {
        title: 'Периодичност',
        formula: String.raw`\sin(\alpha + 360^\circ k) = \sin\alpha,\qquad \cos(\alpha + 360^\circ k) = \cos\alpha`,
        text: String.raw`Добавянето на пълен оборот ($360^\circ = 2\pi$) връща точката на точно същото място по окръжността.`,
      },
    ],
    examples: [
      String.raw`**Тъп ъгъл чрез приведение**: пресметни $\cos 150^\circ$ и $\sin 150^\circ$. Записваме $150^\circ = 180^\circ - 30^\circ$ (II квадрант, където $\sin > 0$ и $\cos < 0$): $\sin 150^\circ = +\sin 30^\circ = \frac{1}{2}$, а $\cos 150^\circ = -\cos 30^\circ = -\frac{\sqrt{3}}{2}$.`,
      String.raw`**Превръщане в радиани и обратно**: превърни $135^\circ$ в радиани и $\frac{5\pi}{6}$ в градуси. Имаме $135^\circ = 135 \cdot \frac{\pi}{180} = \frac{3\pi}{4}\text{ rad}$, а $\frac{5\pi}{6} = \frac{5 \cdot 180^\circ}{6} = 150^\circ$.`,
    ],
    exercises: [
      {
        question: String.raw`Пресметни точната стойност на $\sin 120^\circ + \cos 180^\circ - \cos 120^\circ$.`,
        solution: String.raw`По формулите за приведение: $\sin 120^\circ = \sin(180^\circ - 60^\circ) = \frac{\sqrt{3}}{2}$, $\cos 180^\circ = -1$, а $\cos 120^\circ = -\cos 60^\circ = -\frac{1}{2}$. Заместваме: $\frac{\sqrt{3}}{2} - 1 - \left(-\frac{1}{2}\right) = \frac{\sqrt{3} - 1}{2}$.`,
      },
      {
        question: String.raw`Превърни $\frac{7\pi}{6}$ в градуси и намери $\sin\frac{7\pi}{6}$ и $\cos\frac{7\pi}{6}$.`,
        solution: String.raw`В градуси $\frac{7\pi}{6} = \frac{7 \cdot 180^\circ}{6} = 210^\circ = 180^\circ + 30^\circ$ (III квадрант, където и синусът, и косинусът са отрицателни). Затова $\sin 210^\circ = -\sin 30^\circ = -\frac{1}{2}$ и $\cos 210^\circ = -\cos 30^\circ = -\frac{\sqrt{3}}{2}$.`,
      },
    ],
  },
  en: {
    title: 'Unit Circle, Radians, Quadrant Signs & Reduction Formulas',
    history: String.raw`In right-triangle [[mathematics/geometry/trigonometry/sine-and-cosine|introductory trigonometry]], acute angles stay between $0^\circ$ and $90^\circ$. How do we define $\cos 120^\circ$ or $\sin 210^\circ$? The **unit circle** ($R = 1$) in the [[mathematics/geometry/analytic/coordinate-plane|coordinate plane]] defines $(\cos \alpha,\, \sin \alpha)$ as the coordinates of the point at angle $\alpha$! In **$1714$**, **Roger Cotes** also introduced the **radian** (arc length when $R = 1$), where $180^\circ = \pi\text{ rad}$ and every formula becomes clean and natural.`,
    notation: [
      {
        symbol: String.raw`P(\alpha) = (\cos \alpha,\, \sin \alpha)`,
        meaning: String.raw`**Unit circle** ($x^2 + y^2 = 1$): the $x$-coordinate is $\cos \alpha$ and the $y$-coordinate is $\sin \alpha$ for any angle $\alpha$.`,
      },
      {
        symbol: String.raw`\alpha_{\text{rad}} = \alpha^\circ \cdot \frac{\pi}{180^\circ},\quad 180^\circ = \pi\text{ rad}`,
        meaning: String.raw`**Radians and degrees**: $1\text{ rad} \approx 57.3^\circ$ is the angle whose subtended arc equals the radius $R$.`,
      },
      {
        symbol: String.raw`\sin(180^\circ - \alpha) = \sin \alpha,\quad \cos(180^\circ - \alpha) = -\cos \alpha`,
        meaning: String.raw`**Supplementary angles**: symmetric across the $y$-axis (same height $y$, opposite $x$).`,
      },
      {
        symbol: String.raw`\sin(90^\circ - \alpha) = \cos \alpha,\quad \cos(90^\circ - \alpha) = \sin \alpha`,
        meaning: String.raw`**Complementary angles**: reflecting across $y = x$ swaps sine and cosine.`,
      },
    ],
    axiomsAndDefinitions: String.raw`Four unit-circle pillars that let you evaluate any angle in seconds:`,
    axiomsList: [
      String.raw`**Radian measure**: a full circle has circumference $2\pi R$, so $360^\circ = 2\pi$, $180^\circ = \pi$, $90^\circ = \frac{\pi}{2}$, $60^\circ = \frac{\pi}{3}$, $45^\circ = \frac{\pi}{4}$, $30^\circ = \frac{\pi}{6}$.`,
      String.raw`**Quadrant signs**: $\sin \alpha = y$ is positive above (QI, QII), $\cos \alpha = x$ is positive on the right (QI, QIV), and $\tan \alpha = \frac{y}{x}$ is positive in QI and QIII.`,
      String.raw`**Pythagorean identity**: because $(\cos \alpha, \sin \alpha)$ lies on $x^2 + y^2 = 1$, we always have $\cos^2 \alpha + \sin^2 \alpha = 1$.`,
      String.raw`**Reduction rule**: at $180^\circ \pm \alpha$ or $360^\circ - \alpha$ (horizontal axis) the function name **stays the same**, while at $90^\circ \pm \alpha$ or $270^\circ \pm \alpha$ (vertical axis) it **switches to its co-function** ($\sin \leftrightarrow \cos$). Always take the sign of the **original** function in its quadrant.`,
    ],
    theorem: String.raw`**Theorem (Unit-Circle Symmetries for $180^\circ - \alpha$ and $90^\circ - \alpha$)**: for every angle $\alpha$, $\sin(180^\circ - \alpha) = \sin \alpha$, $\cos(180^\circ - \alpha) = -\cos \alpha$, and $\sin(90^\circ - \alpha) = \cos \alpha$, $\cos(90^\circ - \alpha) = \sin \alpha$.`,
    proof: [
      {
        step: String.raw`**Step 1 (Point $P$ at angle $\alpha$)**: plot point $P(x, y)$ on $x^2 + y^2 = 1$ at angle $\alpha$ from $+Ox$.`,
        formula: String.raw`P = (\cos \alpha,\, \sin \alpha),\quad x = \cos \alpha,\quad y = \sin \alpha`,
        reason: String.raw`The coordinates $(x, y)$ are the legs of the unit-hypotenuse right triangle.`,
      },
      {
        step: String.raw`**Step 2 (Reflect across the $y$-axis)**: mirroring $P(x, y)$ across $Oy$ lands at $Q(-x, y)$.`,
        formula: String.raw`\angle xOQ = 180^\circ - \alpha,\quad Q = (-x,\, y)`,
        reason: String.raw`Reflecting across the vertical axis keeps height $y$ unchanged and flips $x$ to $-x$.`,
      },
      {
        step: String.raw`**Step 3 (Supplementary formulas)**: match $Q(-x, y)$ with $(\cos(180^\circ - \alpha),\, \sin(180^\circ - \alpha))$.`,
        formula: String.raw`\cos(180^\circ - \alpha) = -\cos \alpha,\quad \sin(180^\circ - \alpha) = \sin \alpha`,
        reason: String.raw`Obtuse angles therefore have positive sine and negative cosine (essential for the Law of Cosines).`,
      },
      {
        step: String.raw`**Step 4 (Reflect across $y = x$)**: mirroring $P(x, y)$ across the diagonal $y = x$ swaps coordinates to $R(y, x)$ at angle $90^\circ - \alpha$.`,
        formula: String.raw`\cos(90^\circ - \alpha) = \sin \alpha,\quad \sin(90^\circ - \alpha) = \cos \alpha`,
        reason: String.raw`Swapping $x$ and $y$ geometrically explains why sine and cosine exchange roles at $90^\circ - \alpha$.`,
      },
    ],
    keyProperties: [
      {
        title: 'Benchmark radians',
        formula: String.raw`30^\circ = \frac{\pi}{6},\quad 45^\circ = \frac{\pi}{4},\quad 60^\circ = \frac{\pi}{3},\quad 90^\circ = \frac{\pi}{2}`,
        text: String.raw`Memorize these four conversions so multiples like $150^\circ = 5 \cdot 30^\circ = \frac{5\pi}{6}$ become instant.`,
      },
      {
        title: 'Quadrant sign table (cos, sin)',
        formula: String.raw`\text{I: }(+,+),\quad \text{II: }(-,+),\quad \text{III: }(-,-),\quad \text{IV: }(+,-)`,
        text: String.raw`The first sign tracks the horizontal coordinate ($\cos$), and the second tracks height ($\sin$).`,
      },
      {
        title: 'Even and odd symmetry',
        formula: String.raw`\cos(-\alpha) = \cos\alpha,\qquad \sin(-\alpha) = -\sin\alpha`,
        text: String.raw`Cosine is an even function (reflection across $Ox$), while sine and tangent are odd.`,
      },
      {
        title: 'Full-turn periodicity',
        formula: String.raw`\sin(\alpha + 360^\circ k) = \sin\alpha,\qquad \cos(\alpha + 360^\circ k) = \cos\alpha`,
        text: String.raw`Adding any full revolution ($360^\circ = 2\pi$) returns to the exact same point on the unit circle.`,
      },
    ],
    examples: [
      String.raw`**Obtuse angle via reduction**: compute $\sin 150^\circ$ and $\cos 150^\circ$. Since $150^\circ = 180^\circ - 30^\circ$ lies in QII ($\sin > 0, \cos < 0$), we get $\sin 150^\circ = \frac{1}{2}$ and $\cos 150^\circ = -\frac{\sqrt{3}}{2}$.`,
      String.raw`**Degrees and radians**: $135^\circ = 135 \cdot \frac{\pi}{180} = \frac{3\pi}{4}\text{ rad}$, and $\frac{5\pi}{6} = \frac{5 \cdot 180^\circ}{6} = 150^\circ$.`,
    ],
    exercises: [
      {
        question: String.raw`Find the exact value of $\sin 120^\circ + \cos 180^\circ - \cos 120^\circ$.`,
        solution: String.raw`Using reduction: $\sin 120^\circ = \frac{\sqrt{3}}{2}$, $\cos 180^\circ = -1$, and $\cos 120^\circ = -\frac{1}{2}$. Combining gives $\frac{\sqrt{3}}{2} - 1 + \frac{1}{2} = \frac{\sqrt{3} - 1}{2}$.`,
      },
      {
        question: String.raw`Convert $\frac{7\pi}{6}$ to degrees and find $\sin\frac{7\pi}{6}$ and $\cos\frac{7\pi}{6}$.`,
        solution: String.raw`$\frac{7\pi}{6} = 210^\circ = 180^\circ + 30^\circ$ (QIII, where both sine and cosine are negative). Thus $\sin 210^\circ = -\frac{1}{2}$ and $\cos 210^\circ = -\frac{\sqrt{3}}{2}$.`,
      },
    ],
  },
  interactive: {
    type: 'unit-circle-radians-lab',
    title: {
      bg: String.raw`Лаборатория за единичната окръжност и радиани $(\cos \alpha, \sin \alpha)$`,
      en: String.raw`Unit Circle & Radians Lab $(\cos \alpha, \sin \alpha)$`,
    },
    intro: {
      bg: String.raw`Завъртай ъгъла $\alpha$ от $0^\circ$ до $360^\circ$ (или избери специалните ъгли), за да видиш координатите $(\cos \alpha, \sin \alpha)$, точната радианна мярка, квадранта и формулата за приведение.`,
      en: String.raw`Rotate $\alpha$ from $0^\circ$ to $360^\circ$ (or click special angles) to inspect $(\cos \alpha, \sin \alpha)$, exact radians, quadrant signs, and the reduction formula.`,
    },
  },
};
