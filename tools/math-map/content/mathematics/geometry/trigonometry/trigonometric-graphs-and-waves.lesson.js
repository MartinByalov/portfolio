// Lesson: Trigonometric Graphs, Waves & Harmonic Motion (BG + EN, sequential plain-language foundation)
export default {
  meta: {
    id: 'trigonometric-graphs-and-waves',
    order: 5,
    year: 1746,
    yearLabel: { bg: '1746 г.', en: '1746' },
    figure: { bg: 'Жан льо Рон д’Аламбер', en: 'Jean le Rond d’Alembert' },
    timelineNote: {
      bg: 'Жан льо Рон д’Аламбер извежда вълновото уравнение на трептящата струна и превръща синусоидите в универсален език за вълни и трептения.',
      en: 'Jean le Rond d’Alembert derives the wave equation for a vibrating string, establishing sinusoids as the universal language of oscillations.',
    },
    historyImage: {
      wikiTitle: 'Jean_le_Rond_d%27Alembert',
      caption: {
        bg: 'Жан льо Рон д’Аламбер (1717 - 1783), формулирал през 1746 г. математическото уравнение на вълните и хармоничните трептения',
        en: 'Jean le Rond d’Alembert (1717 - 1783), who formulated the mathematical equation of waves and harmonic oscillations in 1746',
      },
    },
    prerequisites: [
      'mathematics/geometry/trigonometry/sine-and-cosine',
      'mathematics/geometry/trigonometry/inverse-trig-and-equations',
      'mathematics/analysis/functions/functions-and-graphs',
    ],
    next: ['mathematics/analysis/functions/fourier-series-and-harmonics'],
  },
  bg: {
    title: 'Тригонометрични графики, вълни и хармонично движение',
    history: String.raw`Ако една точка се върти с постоянна скорост по единичната окръжност, нейната височина $\sin t$ се качва и слиза плавно, чертаейки вълнообразна крива: **синусоидата**. Когато променливият ток пулсира в контакта **$50$ пъти** в секунда, когато струната на китара звучи с чист тон или когато махалото се люлее, движението следва точно същата графика. През **$1746$ г.** френският математик **Жан льо Рон д’Аламбер** извежда уравнението на трептящата струна и показва как три прости числа (амплитуда, честота и фаза) описват всяка хармонична вълна, поставяйки основите на [[mathematics/analysis/functions/fourier-series-and-harmonics|редовете на Фурие]].`,
    notation: [
      {
        symbol: String.raw`y = A \sin(Bx + \varphi) + D`,
        meaning: String.raw`**Обща синусоида**: най-общият запис на хармонична вълна с четири параметъра, всеки от които управлява точно една геометрична трансформация на графиката.`,
      },
      {
        symbol: String.raw`|A|`,
        meaning: String.raw`**Амплитуда**: максималното отклонение на вълната нагоре или надолу от средната ѝ линия $y = D$. Височината от минимум до максимум е **$2|A|$**.`,
      },
      {
        symbol: String.raw`T = \frac{2\pi}{|B|}`,
        meaning: String.raw`**Период**: дължината на един пълен цикъл (от връх до съседен връх). По-голямо $|B|$ сгъстява вълната и намалява периода.`,
      },
      {
        symbol: String.raw`f = \frac{1}{T} = \frac{|B|}{2\pi}`,
        meaning: String.raw`**Честота**: броят на пълните цикли, които се побират в единица дължина или за една секунда (в херцове $\text{Hz}$).`,
      },
      {
        symbol: String.raw`x_0 = -\frac{\varphi}{B}`,
        meaning: String.raw`**Фазово отместване** (хоризонтално преместване): мястото, където започва основният цикъл на синуса, понеже $Bx_0 + \varphi = 0$.`,
      },
    ],
    axiomsAndDefinitions: String.raw`Графиката на всяка тригонометрична функция се получава от основните криви $y = \sin x$ и $y = \cos x$ чрез четири прозрачни геометрични промени (точно както при общите [[mathematics/analysis/functions/functions-and-graphs|графики на функции]]):`,
    axiomsList: [
      String.raw`**Вертикално разтягане ($A$)**: умножаването по $A$ разтяга вълната $|A|$ пъти по височина. Ако **$A < 0$**, графиката се обръща огледално спрямо средната линия.`,
      String.raw`**Хоризонтално свиване ($B$)**: замяната на $x$ с $Bx$ ($B > 0$) ускорява вълната $B$ пъти, затова периодът се дели на $B$ и става **$T = \frac{2\pi}{B}$**.`,
      String.raw`**Хоризонтално отместване ($\varphi$)**: като изнесем $B$ пред скоби, $Bx + \varphi = B\left(x + \frac{\varphi}{B}\right)$, което мести цялата графика с **$-\frac{\varphi}{B}$** по оста $Ox$.`,
      String.raw`**Вертикално отместване ($D$)**: добавянето на $D$ премества средната ос на трептене на височина **$y = D$**, така че стойностите лежат между **$D - |A|$** и **$D + |A|$**.`,
    ],
    theorem: String.raw`**Теорема за параметрите и хармоничното събиране**: функцията $y = A \sin(Bx + \varphi) + D$ ($A \ne 0, B > 0$) има амплитуда **$|A|$**, минимален положителен период **$T = \frac{2\pi}{B}$** и множество от стойности **$[D - |A|, D + |A|]$**. Освен това всеки сбор на синус и косинус с еднаква честота $a\sin(\omega x) + b\cos(\omega x)$ е отново **една чиста синусоида** $R\sin(\omega x + \alpha)$ с амплитуда **$R = \sqrt{a^2 + b^2}$**.`,
    proof: [
      {
        step: String.raw`**Стъпка 1 (Доказателство на периода $T = \frac{2\pi}{B}$)**: проверяваме, че добавянето на $T$ към $x$ увеличава аргумента на синуса точно с $2\pi$.`,
        formula: String.raw`B\left(x + \frac{2\pi}{B}\right) + \varphi = (Bx + \varphi) + 2\pi`,
        reason: String.raw`Понеже $2\pi$ е най-малкият положителен период на $\sin u$, стойността на $A\sin(Bx + \varphi) + D$ се повтаря точно през стъпка $\frac{2\pi}{B}$.`,
      },
      {
        step: String.raw`**Стъпка 2 (Определяне на максимума и минимума)**: тъй като $-1 \le \sin(Bx + \varphi) \le 1$, умножаваме неравенството по $|A|$ и прибавяме $D$.`,
        formula: String.raw`D - |A| \le A\sin(Bx + \varphi) + D \le D + |A|`,
        reason: String.raw`Двете граници се достигат съответно когато $\sin(Bx + \varphi) = \pm 1$, затова амплитудата е половината от разликата им, тоест точно **$|A|$**.`,
      },
      {
        step: String.raw`**Стъпка 3 (Свиване на $a\sin(\omega x) + b\cos(\omega x)$ в една вълна)**: изнасяме пред скоби числото $R = \sqrt{a^2 + b^2} > 0$.`,
        formula: String.raw`a\sin(\omega x) + b\cos(\omega x) = R\left(\frac{a}{R}\sin(\omega x) + \frac{b}{R}\cos(\omega x)\right)`,
        reason: String.raw`Забелязваме, че $\left(\frac{a}{R}\right)^2 + \left(\frac{b}{R}\right)^2 = \frac{a^2 + b^2}{R^2} = 1$, следователно точката $\left(\frac{a}{R}, \frac{b}{R}\right)$ лежи на единичната окръжност.`,
      },
      {
        step: String.raw`**Стъпка 4 (Прилагане на формулата за сбор на ъгли)**: съществува ъгъл $\alpha$ с $\cos\alpha = \frac{a}{R}$ и $\sin\alpha = \frac{b}{R}$.`,
        formula: String.raw`R\big(\sin(\omega x)\cos\alpha + \cos(\omega x)\sin\alpha\big) = R\sin(\omega x + \alpha)`,
        reason: String.raw`По [[mathematics/geometry/trigonometry/trigonometric-identities|формулата за синус от сбор]], насложените вълни с еднаква честота винаги образуват една хармонична вълна с амплитуда $\sqrt{a^2 + b^2}$.`,
      },
    ],
    keyProperties: [
      {
        title: 'Връзка между синус и косинус по графика',
        formula: String.raw`\cos x = \sin\left(x + \frac{\pi}{2}\right)`,
        text: String.raw`Косинусоидата е абсолютно същата вълна като синусоидата, просто отместена наляво с четвърт период ($\frac{\pi}{2}$).`,
      },
      {
        title: 'Графика на тангенса и вертикални асимптоти',
        formula: String.raw`T_{\tan} = \pi,\qquad \text{асимптоти при } x = \frac{\pi}{2} + k\pi`,
        text: String.raw`За разлика от ограничените синус и косинус, $y = \tan x$ има период **$\pi$** и расте неограничено край [[mathematics/analysis/functions/asymptotes-and-limits-at-infinity|вертикалните си асимптоти]].`,
      },
      {
        title: 'Хармонично трептене във физиката',
        formula: String.raw`x''(t) = -\omega^2 x(t) \iff x(t) = A\sin(\omega t + \varphi)`,
        text: String.raw`Всяка пружина или махало при малки отклонения удовлетворява това [[mathematics/analysis/integral/ordinary-differential-equations|диференциално уравнение]] и се движи по чиста синусоида.`,
      },
      {
        title: 'Метод на петте ключови точки',
        formula: String.raw`x_0,\quad x_0 + \frac{T}{4},\quad x_0 + \frac{T}{2},\quad x_0 + \frac{3T}{4},\quad x_0 + T`,
        text: String.raw`За да начертаеш прецизно един период на синусоида, са нужни само пет точки: начало, връх, нула, дъно и край на цикъла.`,
      },
    ],
    examples: [
      String.raw`За вълната **$y = 3\sin(2x - \frac{\pi}{2}) + 1$** разчитаме директно: амплитудата е **$A = 3$**, периодът е $T = \frac{2\pi}{2} =$ **$\pi$**, фазовото отместване е $x_0 = \frac{\pi/2}{2} =$ **$\frac{\pi}{4}$** надясно, а средната линия е **$y = 1$**. Стойностите се колебаят от $1 - 3 = -2$ до $1 + 3 = 4$.`,
      String.raw`Записваме **$3\sin x + 4\cos x$** като една синусоида. Пресмятаме $R = \sqrt{3^2 + 4^2} =$ **$5$** и избираме $\alpha = \arccos\frac{3}{5} \approx 53.1^\circ$. Така сумата е равна на **$5\sin(x + \alpha)$**, чийто максимум е точно **$5$** (а не $3 + 4 = 7$).`,
    ],
    exercises: [
      {
        question: String.raw`Намери амплитудата, периода и областта от стойности на функцията $y = -2\cos(3x) + 5$.`,
        solution: String.raw`Амплитудата е $|A| = |-2| =$ **$2$** (знакът минус само обръща графиката). Периодът е $T = \frac{2\pi}{3}$. Тъй като средната линия е $D = 5$, стойностите лежат в интервала $[5 - 2, 5 + 2] =$ **$[3, 7]$**.`,
      },
      {
        question: String.raw`Намери най-голямата и най-малката стойност на израза $f(x) = \sin x - \sqrt{3}\cos x$.`,
        solution: String.raw`Изчисляваме $R = \sqrt{1^2 + (-\sqrt{3})^2} = \sqrt{1 + 3} =$ **$2$**. Следователно $f(x) = 2\sin\left(x - \frac{\pi}{3}\right)$. Най-голямата стойност е **$+2$**, а най-малката е **$-2$**.`,
      },
    ],
  },
  en: {
    title: 'Trigonometric Graphs, Waves & Harmonic Motion',
    history: String.raw`As a point orbits the unit circle at constant speed, its height $\sin t$ rises and falls smoothly, tracing a rhythmic wave: the **sine curve**. Whether alternating current oscillates at **$50$ cycles per second**, a guitar string rings with a pure pitch, or a pendulum swings gently, the motion follows this exact curve. In **$1746$**, the French mathematician **Jean le Rond d’Alembert** derived the wave equation for a vibrating string and showed how three simple parameters (amplitude, frequency, and phase) capture every harmonic oscillation, paving the way to [[mathematics/analysis/functions/fourier-series-and-harmonics|Fourier series]].`,
    notation: [
      {
        symbol: String.raw`y = A \sin(Bx + \varphi) + D`,
        meaning: String.raw`**General sinusoid**: the standard model of a harmonic wave with four parameters, each controlling one clean geometric transformation of the curve.`,
      },
      {
        symbol: String.raw`|A|`,
        meaning: String.raw`**Amplitude**: the maximum vertical displacement above or below the midline $y = D$. The full peak-to-trough height is **$2|A|$**.`,
      },
      {
        symbol: String.raw`T = \frac{2\pi}{|B|}`,
        meaning: String.raw`**Period**: the horizontal length of one complete wave cycle (peak to next peak). Larger $|B|$ compresses the wave and shortens the period.`,
      },
      {
        symbol: String.raw`f = \frac{1}{T} = \frac{|B|}{2\pi}`,
        meaning: String.raw`**Frequency**: the number of complete wave cycles occurring per unit distance or per second (measured in hertz $\text{Hz}$).`,
      },
      {
        symbol: String.raw`x_0 = -\frac{\varphi}{B}`,
        meaning: String.raw`**Phase shift** (horizontal shift): the starting coordinate of the primary sine cycle where $Bx_0 + \varphi = 0$.`,
      },
    ],
    axiomsAndDefinitions: String.raw`Every trigonometric wave graph comes from the baseline curves $y = \sin x$ and $y = \cos x$ via four transparent geometric transformations (mirroring general [[mathematics/analysis/functions/functions-and-graphs|function graphs]]):`,
    axiomsList: [
      String.raw`**Vertical scaling ($A$)**: multiplying by $A$ stretches the wave vertically by factor $|A|$. When **$A < 0$**, the curve also reflects across its midline.`,
      String.raw`**Horizontal compression ($B$)**: replacing $x$ by $Bx$ ($B > 0$) runs the wave $B$ times faster, dividing the period by $B$ to give **$T = \frac{2\pi}{B}$**.`,
      String.raw`**Horizontal phase shift ($\varphi$)**: factoring out $B$ gives $Bx + \varphi = B\left(x + \frac{\varphi}{B}\right)$, shifting the entire wave by **$-\frac{\varphi}{B}$** along the $x$-axis.`,
      String.raw`**Vertical shift ($D$)**: adding $D$ raises or lowers the oscillation midline to **$y = D$**, placing all outputs between **$D - |A|$** and **$D + |A|$**.`,
    ],
    theorem: String.raw`**Sinusoid Parameters & Harmonic Addition Theorem**: the function $y = A \sin(Bx + \varphi) + D$ ($A \ne 0, B > 0$) has amplitude **$|A|$**, fundamental period **$T = \frac{2\pi}{B}$**, and range **$[D - |A|, D + |A|]$**. Furthermore, any combination of a sine and cosine of the same frequency $a\sin(\omega x) + b\cos(\omega x)$ collapses into a **single pure sinusoid** $R\sin(\omega x + \alpha)$ with amplitude **$R = \sqrt{a^2 + b^2}$**.`,
    proof: [
      {
        step: String.raw`**Step 1 (Verifying the period $T = \frac{2\pi}{B}$)**: check that shifting $x$ by $T$ advances the sine argument by exactly $2\pi$.`,
        formula: String.raw`B\left(x + \frac{2\pi}{B}\right) + \varphi = (Bx + \varphi) + 2\pi`,
        reason: String.raw`Since $2\pi$ is the smallest positive period of $\sin u$, the graph of $A\sin(Bx + \varphi) + D$ repeats precisely every $\frac{2\pi}{B}$ units.`,
      },
      {
        step: String.raw`**Step 2 (Determining the range and amplitude)**: starting from $-1 \le \sin(Bx + \varphi) \le 1$, multiply by $|A|$ and add $D$.`,
        formula: String.raw`D - |A| \le A\sin(Bx + \varphi) + D \le D + |A|`,
        reason: String.raw`Both bounds are attained whenever $\sin(Bx + \varphi) = \pm 1$, so the amplitude is half the peak-to-trough span, namely **$|A|$**.`,
      },
      {
        step: String.raw`**Step 3 (Combining $a\sin(\omega x) + b\cos(\omega x)$)**: factor out the positive hypotenuse $R = \sqrt{a^2 + b^2}$.`,
        formula: String.raw`a\sin(\omega x) + b\cos(\omega x) = R\left(\frac{a}{R}\sin(\omega x) + \frac{b}{R}\cos(\omega x)\right)`,
        reason: String.raw`Observe that $\left(\frac{a}{R}\right)^2 + \left(\frac{b}{R}\right)^2 = \frac{a^2 + b^2}{R^2} = 1$, so the pair $\left(\frac{a}{R}, \frac{b}{R}\right)$ lies on the unit circle.`,
      },
      {
        step: String.raw`**Step 4 (Applying the angle-addition identity)**: choose the angle $\alpha$ such that $\cos\alpha = \frac{a}{R}$ and $\sin\alpha = \frac{b}{R}$.`,
        formula: String.raw`R\big(\sin(\omega x)\cos\alpha + \cos(\omega x)\sin\alpha\big) = R\sin(\omega x + \alpha)`,
        reason: String.raw`By the [[mathematics/geometry/trigonometry/trigonometric-identities|sine addition formula]], two same-frequency waves always superpose into one pure harmonic wave of amplitude $\sqrt{a^2 + b^2}$.`,
      },
    ],
    keyProperties: [
      {
        title: 'Cosine as a shifted sine wave',
        formula: String.raw`\cos x = \sin\left(x + \frac{\pi}{2}\right)`,
        text: String.raw`The cosine graph has the exact same shape as the sine graph, shifted left by a quarter period ($\frac{\pi}{2}$).`,
      },
      {
        title: 'Tangent curve and vertical asymptotes',
        formula: String.raw`T_{\tan} = \pi,\qquad \text{asymptotes at } x = \frac{\pi}{2} + k\pi`,
        text: String.raw`Unlike bounded sine and cosine waves, $y = \tan x$ repeats with period **$\pi$** and grows unboundedly near its [[mathematics/analysis/functions/asymptotes-and-limits-at-infinity|vertical asymptotes]].`,
      },
      {
        title: 'Simple harmonic motion in physics',
        formula: String.raw`x''(t) = -\omega^2 x(t) \iff x(t) = A\sin(\omega t + \varphi)`,
        text: String.raw`Every ideal spring or small-angle pendulum obeys this [[mathematics/analysis/integral/ordinary-differential-equations|differential equation]], producing a pure sinusoid.`,
      },
      {
        title: 'Five-key-points sketching method',
        formula: String.raw`x_0,\quad x_0 + \frac{T}{4},\quad x_0 + \frac{T}{2},\quad x_0 + \frac{3T}{4},\quad x_0 + T`,
        text: String.raw`Any single period of a sine wave is completely anchored by five points: start midline, peak, center midline, trough, and end midline.`,
      },
    ],
    examples: [
      String.raw`For the wave **$y = 3\sin(2x - \frac{\pi}{2}) + 1$**, read off the parameters directly: amplitude **$A = 3$**, period $T = \frac{2\pi}{2} =$ **$\pi$**, phase shift $x_0 = \frac{\pi/2}{2} =$ **$\frac{\pi}{4}$** to the right, and midline **$y = 1$**. The wave oscillates between $1 - 3 = -2$ and $1 + 3 = 4$.`,
      String.raw`Rewrite **$3\sin x + 4\cos x$** as a single sinusoid. Compute $R = \sqrt{3^2 + 4^2} =$ **$5$** and pick $\alpha = \arccos\frac{3}{5} \approx 53.1^\circ$. Thus the sum equals **$5\sin(x + \alpha)$**, whose maximum value is **$5$** (rather than $3 + 4 = 7$).`,
    ],
    exercises: [
      {
        question: String.raw`Find the amplitude, period, and range of $y = -2\cos(3x) + 5$.`,
        solution: String.raw`The amplitude is $|A| = |-2| =$ **$2$** (the minus sign simply flips the wave upside down). The period is $T = \frac{2\pi}{3}$. Because the midline sits at $D = 5$, the range is $[5 - 2, 5 + 2] =$ **$[3, 7]$**.`,
      },
      {
        question: String.raw`Find the maximum and minimum values of $f(x) = \sin x - \sqrt{3}\cos x$.`,
        solution: String.raw`Compute $R = \sqrt{1^2 + (-\sqrt{3})^2} = \sqrt{1 + 3} =$ **$2$**. Then $f(x) = 2\sin\left(x - \frac{\pi}{3}\right)$, so the maximum value is **$+2$** and the minimum value is **$-2$**.`,
      },
    ],
  },
  interactive: {
    type: 'trig-wave-lab',
    title: {
      bg: 'Интерактивна синусоида: амплитуда, период и фаза',
      en: 'Interactive Sinusoid: Amplitude, Period & Phase Explorer',
    },
    intro: {
      bg: String.raw`Променяй амплитудата $A$, честотния коефициент $B$ и фазата $\varphi$ в $y = A\sin(Bx + \varphi)$, за да наблюдаваш в реално време как се променят формата, периодът $T = \frac{2\pi}{B}$ и фазовото отместване.`,
      en: String.raw`Adjust the amplitude $A$, frequency factor $B$, and phase $\varphi$ in $y = A\sin(Bx + \varphi)$ to see how the wave height, period $T = \frac{2\pi}{B}$, and horizontal shift respond immediately.`,
    },
  },
};
