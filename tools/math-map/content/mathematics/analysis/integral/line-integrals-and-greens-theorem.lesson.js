// Lesson: Line Integrals & Green's Theorem (BG + EN)
export default {
  meta: {
    id: 'line-integrals-and-greens-theorem',
    order: 6,
    year: 1828,
    yearLabel: { bg: '1828 г.', en: '1828' },
    figure: { bg: 'Джордж Грийн', en: 'George Green' },
    timelineNote: {
      bg: 'Самоукият мелничар Джордж Грийн публикува теоремата, която свързва циркулацията по затворен контур със сбора на локалното въртене вътре в областта.',
      en: 'Self-taught miller George Green publishes the theorem linking circulation around a closed boundary to total microscopic curl inside the region.',
    },
    historyImage: {
      wikiTitle: 'George_Green_(mathematician)',
      caption: {
        bg: 'Джордж Грийн (1793 - 1841), английски математик, публикувал прочутата си теорема през 1828 г.',
        en: 'George Green (1793 - 1841), English mathematician who published his famous theorem in 1828',
      },
    },
    prerequisites: [
      'mathematics/analysis/differential/multivariable-calculus-and-gradients',
      'mathematics/analysis/integral/definite-integrals',
    ],
    next: [],
  },
  bg: {
    title: 'Криволинейни интеграли и теорема на Грийн',
    history: String.raw`Как изчисляваш работата, която вятърът или речното течение извършват върху лодка, докато тя обиколи цял затворен маршрут и се върне на кея? През **$1828$ г.** един почти самоук английски мелничар на име **Джордж Грийн** публикува със собствени средства малка брошура за електричеството и магнетизма. В нея се крие една от най-красивите формули на [[mathematics/analysis/integral/definite-integrals|интегралното смятане]]: **теоремата на Грийн**. Тя е двумерното обобщение на Основната теорема на анализа и показва, че общата циркулация по външния контур $C$ е точно равна на двойния интеграл от локалното завихряне вътре в областта $D$, защото всички вътрешни вихри се унищожават по общите си стени.`,
    notation: [
      {
        symbol: String.raw`\vec{F}(x, y) = \bigl(P(x, y),\ Q(x, y)\bigr)`,
        meaning: String.raw`**Векторно поле в равнината**: във всяка точка $(x, y)$ задава вектор на сила или скорост на течение с компоненти $P$ и $Q$.`,
      },
      {
        symbol: String.raw`\oint_C \bigl(P\,dx + Q\,dy\bigr)`,
        meaning: String.raw`**Криволинеен интеграл по затворен контур $C$**: общата работа (циркулация) на полето $\vec{F}$ при обхождане на границата $C$ обратно на часовниковата стрелка.`,
      },
      {
        symbol: String.raw`\frac{\partial Q}{\partial x} - \frac{\partial P}{\partial y}`,
        meaning: String.raw`**Двумерен ротор (локално въртене)** на полето $\vec{F}$: измерва колко силно течението завърта малко водно колело в точката $(x, y)$.`,
      },
      {
        symbol: String.raw`\iint_D \left(\frac{\partial Q}{\partial x} - \frac{\partial P}{\partial y}\right) dA`,
        meaning: String.raw`**Двоен интеграл по областта $D$**: сумата на всички микроскопични завъртания вътре в контура $C$.`,
      },
    ],
    axiomsAndDefinitions: String.raw`За векторно поле $\vec{F} = (P, Q)$ с непрекъснати [[mathematics/analysis/differential/multivariable-calculus-and-gradients|частни производни]] върху област $D$, ограничена от прост затворен контур $C$:`,
    axiomsList: [
      String.raw`**Положителна ориентация на контура**: границата $C$ се обхожда **обратно на часовниковата стрелка**, така че вътрешността $D$ винаги остава отляво на движението.`,
      String.raw`**Физически смисъл на ротора**: ако полето $\vec{F}$ е течение на вода, скаларът $\frac{\partial Q}{\partial x} - \frac{\partial P}{\partial y}$ е положителен при въртене обратно на часовниковата стрелка и нула при безвихрово (консервативно) поле.`,
      String.raw`**Взаимно унищожаване по вътрешните граници**: ако разделим областта $D$ на малки квадратчета, общата стена между две съседни квадратчета се обхожда веднъж в едната и веднъж в обратната посока, затова приносът им е точно $0$.`,
      String.raw`**Формула за лице чрез контура**: при поле $\vec{F} = \left(-\frac{y}{2}, \frac{x}{2}\right)$ роторът е константа $1$, затова криволинейният интеграл пресмята директно лицето на $D$.`,
    ],
    theorem: String.raw`**Теорема на Грийн**: нека $C$ е положително ориентиран, частично гладък прост затворен контур, който огражда област $D$ в равнината, а $P(x, y)$ и $Q(x, y)$ имат непрекъснати частни производни върху $D$. Тогава **$\oint_C \bigl(P\,dx + Q\,dy\bigr) = \iint_D \left(\frac{\partial Q}{\partial x} - \frac{\partial P}{\partial y}\right) dA$**.`,
    proof: [
      {
        step: String.raw`**Стъпка 1 (Доказателство за правоъгълник $R = [a, b] \times [c, d]$)**: първо пресмятаме интеграла само за компонентата $P\,dx$ по четирите страни на $R$.`,
        formula: String.raw`\oint_{\partial R} P\,dx = \int_a^b P(x, c)\,dx + 0 - \int_a^b P(x, d)\,dx + 0 = -\int_a^b \bigl(P(x, d) - P(x, c)\bigr)\,dx`,
        reason: String.raw`По вертикалните страни $dx = 0$, а горната страна се обхожда от $b$ към $a$, което обръща знака.`,
      },
      {
        step: String.raw`**Стъпка 2 (Основна теорема на анализа по $y$)**: прилагаме формулата на Нютон и Лайбниц към разликата $P(x, d) - P(x, c)$.`,
        formula: String.raw`\oint_{\partial R} P\,dx = -\int_a^b \left(\int_c^d \frac{\partial P}{\partial y}\,dy\right) dx = \iint_R \left(-\frac{\partial P}{\partial y}\right) dA`,
        reason: String.raw`Интегралът по долната и горната граница на правоъгълника се превръща точно в двоен интеграл от $-\partial P / \partial y$.`,
      },
      {
        step: String.raw`**Стъпка 3 (Аналогично за $Q\,dy$)**: по хоризонталните страни $dy = 0$, а дясната и лявата страна дават разликата $Q(b, y) - Q(a, y)$.`,
        formula: String.raw`\oint_{\partial R} Q\,dy = \int_c^d \bigl(Q(b, y) - Q(a, y)\bigr)\,dy = \iint_R \frac{\partial Q}{\partial x}\,dA`,
        reason: String.raw`Събирането на резултатите от Стъпка 2 и Стъпка 3 веднага доказва теоремата за всеки правоъгълник $R$.`,
      },
      {
        step: String.raw`**Стъпка 4 (Сумиране по мрежа от малки клетки)**: разбиваме общата област $D$ на малки клетки и събираме равенствата.`,
        formula: String.raw`\sum_{k} \oint_{\partial R_k} (P\,dx + Q\,dy) = \oint_C (P\,dx + Q\,dy) = \iint_D \left(\frac{\partial Q}{\partial x} - \frac{\partial P}{\partial y}\right) dA`,
        reason: String.raw`Всички вътрешни ребра се обхождат в противоположни посоки и се съкращават напълно, оставяйки единствено външната граница $C$.`,
      },
    ],
    keyProperties: [
      {
        title: 'Планиметър: лице само от границата',
        formula: String.raw`\text{Лице}(D) = \frac{1}{2}\oint_C (x\,dy - y\,dx)`,
        text: String.raw`Като изберем $P = -y/2$ и $Q = x/2$, роторът е $1$, което позволява на механичния уред планиметър да мери площ само като обхожда контура.`,
      },
      {
        title: 'Консервативни (потенциални) полета',
        formula: String.raw`\frac{\partial Q}{\partial x} = \frac{\partial P}{\partial y} \implies \oint_C \vec{F}\cdot d\vec{r} = 0`,
        text: String.raw`Ако полето е градиент $\vec{F} = \nabla f$ (като гравитацията), роторът му е $0$ и работата по всеки затворен път е нула.`,
      },
      {
        title: 'Постоянно въртене $\vec{F} = (-y, x)$',
        formula: String.raw`\frac{\partial Q}{\partial x} - \frac{\partial P}{\partial y} = 1 - (-1) = 2 \implies \oint_C \vec{F}\cdot d\vec{r} = 2 \cdot \text{Лице}(D)`,
        text: String.raw`При равномерно вихрово поле циркулацията около всяка форма е точно двойното ѝ лице.`,
      },
      {
        title: 'Мост към Стокс и Гаус в 3D',
        formula: String.raw`\text{Нютон-Лайбниц (1D)} \longrightarrow \text{Грийн (2D)} \longrightarrow \text{Стокс и Гаус (3D)}`,
        text: String.raw`Всички фундаментални интегрални теореми на физиката са частни случаи на една обща идея: интеграл по границата равен на интеграл на производната вътре.`,
      },
    ],
    examples: [
      String.raw`**Циркулация около правоъгълник $[0, 3] \times [0, 2]$**: нека $\vec{F}(x, y) = (-y, 2x)$. Пресмятаме ротора: $\frac{\partial Q}{\partial x} - \frac{\partial P}{\partial y} = 2 - (-1) = 3$. Вместо $4$ отделни криволинейни интеграла, теоремата на Грийн дава мигновено $\iint_D 3\,dA = 3 \cdot (3 \cdot 2) =$ **$18$**.`,
      String.raw`**Лице на елипса $\frac{x^2}{a^2} + \frac{y^2}{b^2} = 1$**: параметризираме $x = a\cos t$, $y = b\sin t$ ($t \in [0, 2\pi]$). Тогава $x\,dy - y\,dx = ab(\cos^2 t + \sin^2 t)\,dt = ab\,dt$, откъдето $\text{Лице} = \frac{1}{2}\int_0^{2\pi} ab\,dt =$ **$\pi a b$**.`,
    ],
    exercises: [
      {
        question: String.raw`Използвай теоремата на Грийн, за да пресметнеш $\oint_C \bigl((y + 3x)\,dx + (4x - y)\,dy\bigr)$, където $C$ е окръжността $x^2 + y^2 = 4$ с радиус $R = 2$, ориентирана обратно на часовниковата стрелка.`,
        solution: String.raw`Имаме $P = y + 3x$ и $Q = 4x - y$, затова $\frac{\partial Q}{\partial x} - \frac{\partial P}{\partial y} = 4 - 1 = 3$. По теоремата на Грийн интегралът е $\iint_{x^2+y^2 \le 4} 3\,dA = 3 \cdot (\pi \cdot 2^2) =$ **$12\pi$**.`,
      },
      {
        question: String.raw`Провери дали векторното поле $\vec{F}(x, y) = (2xy,\ x^2 + 5)$ е консервативно и намери стойността на $\oint_C \vec{F}\cdot d\vec{r}$ по произволен затворен контур $C$.`,
        solution: String.raw`Пресмятаме $\frac{\partial Q}{\partial x} = 2x$ и $\frac{\partial P}{\partial y} = 2x$. Роторът е $2x - 2x = 0$ навсякъде, затова полето е консервативно (с потенциал $f(x, y) = x^2 y + 5y$) и по теоремата на Грийн циркулацията по всеки затворен контур е точно **$0$**.`,
      },
    ],
  },
  en: {
    title: 'Line Integrals & Green’s Theorem',
    history: String.raw`How do you measure the total push a river current gives a boat as it loops around a closed course back to the dock? In **$1828$**, a largely self-taught English miller named **George Green** privately printed a slim essay on electricity and magnetism. Inside lay one of the crown jewels of [[mathematics/analysis/integral/definite-integrals|integral calculus]]: **Green’s Theorem**. As the two-dimensional generalization of the Fundamental Theorem of Calculus, it proves that the total circulation along the outer loop $C$ equals the double integral of microscopic spin (curl) across the interior region $D$, because neighboring interior eddies cancel along every shared wall.`,
    notation: [
      {
        symbol: String.raw`\vec{F}(x, y) = \bigl(P(x, y),\ Q(x, y)\bigr)`,
        meaning: String.raw`**Planar vector field**: assigns a force or fluid velocity vector $(P, Q)$ to every point $(x, y)$.`,
      },
      {
        symbol: String.raw`\oint_C \bigl(P\,dx + Q\,dy\bigr)`,
        meaning: String.raw`**Closed line integral (circulation)**: total work performed by $\vec{F}$ along closed boundary $C$ traversed counterclockwise.`,
      },
      {
        symbol: String.raw`\frac{\partial Q}{\partial x} - \frac{\partial P}{\partial y}`,
        meaning: String.raw`**2D scalar curl (microscopic spin)**: measures how fast the flow spins a tiny paddlewheel placed at $(x, y)$.`,
      },
      {
        symbol: String.raw`\iint_D \left(\frac{\partial Q}{\partial x} - \frac{\partial P}{\partial y}\right) dA`,
        meaning: String.raw`**Double integral over $D$**: total sum of microscopic circulation packed inside the boundary $C$.`,
      },
    ],
    axiomsAndDefinitions: String.raw`For a vector field $\vec{F} = (P, Q)$ with continuous [[mathematics/analysis/differential/multivariable-calculus-and-gradients|partial derivatives]] over a planar region $D$ enclosed by a simple closed curve $C$:`,
    axiomsList: [
      String.raw`**Positive boundary orientation**: curve $C$ is traversed **counterclockwise**, keeping the enclosed interior $D$ on your left.`,
      String.raw`**Physical meaning of curl**: if $\vec{F}$ is a water current, $\frac{\partial Q}{\partial x} - \frac{\partial P}{\partial y}$ is positive for counterclockwise swirl and zero for irrotational (conservative) flows.`,
      String.raw`**Interior edge cancellation**: subdividing $D$ into tiny squares causes every shared interior edge to be traversed once forward and once backward, canceling to $0$.`,
      String.raw`**Area from boundary alone**: choosing $\vec{F} = \left(-\frac{y}{2}, \frac{x}{2}\right)$ gives constant curl $1$, turning the boundary integral directly into the area of $D$.`,
    ],
    theorem: String.raw`**Green’s Theorem**: let $C$ be a positively oriented, piecewise-smooth simple closed curve enclosing a region $D$ in the plane, and let $P(x, y)$ and $Q(x, y)$ have continuous partial derivatives on $D$. Then **$\oint_C \bigl(P\,dx + Q\,dy\bigr) = \iint_D \left(\frac{\partial Q}{\partial x} - \frac{\partial P}{\partial y}\right) dA$**.`,
    proof: [
      {
        step: String.raw`**Step 1 (Verify on a rectangle $R = [a, b] \times [c, d]$)**: evaluate the $P\,dx$ boundary integral along all four sides of $R$.`,
        formula: String.raw`\oint_{\partial R} P\,dx = \int_a^b P(x, c)\,dx + 0 - \int_a^b P(x, d)\,dx + 0 = -\int_a^b \bigl(P(x, d) - P(x, c)\bigr)\,dx`,
        reason: String.raw`Vertical sides have $dx = 0$, while the top edge runs right-to-left from $b$ to $a$, introducing a minus sign.`,
      },
      {
        step: String.raw`**Step 2 (Apply Fundamental Theorem along $y$)**: rewrite $P(x, d) - P(x, c)$ as an integral of $\partial P / \partial y$.`,
        formula: String.raw`\oint_{\partial R} P\,dx = -\int_a^b \left(\int_c^d \frac{\partial P}{\partial y}\,dy\right) dx = \iint_R \left(-\frac{\partial P}{\partial y}\right) dA`,
        reason: String.raw`The bottom-and-top boundary difference converts directly into the area integral of $-\partial P / \partial y$.`,
      },
      {
        step: String.raw`**Step 3 (Repeat for $Q\,dy$)**: horizontal edges have $dy = 0$, while the right and left edges yield $Q(b, y) - Q(a, y)$.`,
        formula: String.raw`\oint_{\partial R} Q\,dy = \int_c^d \bigl(Q(b, y) - Q(a, y)\bigr)\,dy = \iint_R \frac{\partial Q}{\partial x}\,dA`,
        reason: String.raw`Adding Steps 2 and 3 establishes Green’s theorem cleanly for any rectangle $R$.`,
      },
      {
        step: String.raw`**Step 4 (Tile a general region $D$ and sum)**: partition $D$ into small cells and sum the rectangle identities.`,
        formula: String.raw`\sum_{k} \oint_{\partial R_k} (P\,dx + Q\,dy) = \oint_C (P\,dx + Q\,dy) = \iint_D \left(\frac{\partial Q}{\partial x} - \frac{\partial P}{\partial y}\right) dA`,
        reason: String.raw`Every shared interior wall is traversed in opposite directions and cancels completely, leaving only the outer boundary $C$.`,
      },
    ],
    keyProperties: [
      {
        title: 'Planimeter area formula',
        formula: String.raw`\text{Area}(D) = \frac{1}{2}\oint_C (x\,dy - y\,dx)`,
        text: String.raw`Setting $P = -y/2$ and $Q = x/2$ produces constant curl $1$, letting mechanical planimeters measure area solely by tracing the perimeter.`,
      },
      {
        title: 'Conservative (curl-free) fields',
        formula: String.raw`\frac{\partial Q}{\partial x} = \frac{\partial P}{\partial y} \implies \oint_C \vec{F}\cdot d\vec{r} = 0`,
        text: String.raw`If $\vec{F} = \nabla f$ is a gradient field (like gravity), its curl vanishes and closed-loop work is always zero.`,
      },
      {
        title: 'Uniform vortex $\vec{F} = (-y, x)$',
        formula: String.raw`\frac{\partial Q}{\partial x} - \frac{\partial P}{\partial y} = 1 - (-1) = 2 \implies \oint_C \vec{F}\cdot d\vec{r} = 2 \cdot \text{Area}(D)`,
        text: String.raw`For a pure solid-body rotation field, boundary circulation around any shape equals twice its enclosed area.`,
      },
      {
        title: 'Bridge to Stokes and Divergence in 3D',
        formula: String.raw`\text{FTC (1D)} \longrightarrow \text{Green (2D)} \longrightarrow \text{Stokes \& Gauss (3D)}`,
        text: String.raw`All fundamental theorems of vector calculus share one principle: a boundary integral equals the interior integral of a derivative.`,
      },
    ],
    examples: [
      String.raw`**Circulation around rectangle $[0, 3] \times [0, 2]$**: let $\vec{F}(x, y) = (-y, 2x)$. Its curl is $\frac{\partial Q}{\partial x} - \frac{\partial P}{\partial y} = 2 - (-1) = 3$. Rather than evaluating $4$ line segments, Green’s theorem immediately gives $\iint_D 3\,dA = 3 \cdot (3 \cdot 2) =$ **$18$**.`,
      String.raw`**Area of ellipse $\frac{x^2}{a^2} + \frac{y^2}{b^2} = 1$**: parameterize $x = a\cos t$, $y = b\sin t$ ($t \in [0, 2\pi]$). Then $x\,dy - y\,dx = ab(\cos^2 t + \sin^2 t)\,dt = ab\,dt$, so $\text{Area} = \frac{1}{2}\int_0^{2\pi} ab\,dt =$ **$\pi a b$**.`,
    ],
    exercises: [
      {
        question: String.raw`Use Green’s theorem to evaluate $\oint_C \bigl((y + 3x)\,dx + (4x - y)\,dy\bigr)$, where $C$ is the circle $x^2 + y^2 = 4$ of radius $R = 2$ oriented counterclockwise.`,
        solution: String.raw`With $P = y + 3x$ and $Q = 4x - y$, the curl is $\frac{\partial Q}{\partial x} - \frac{\partial P}{\partial y} = 4 - 1 = 3$. Green’s theorem yields $\iint_{x^2+y^2 \le 4} 3\,dA = 3 \cdot (\pi \cdot 2^2) =$ **$12\pi$**.`,
      },
      {
        question: String.raw`Verify whether $\vec{F}(x, y) = (2xy,\ x^2 + 5)$ is conservative and find $\oint_C \vec{F}\cdot d\vec{r}$ around any closed loop $C$.`,
        solution: String.raw`We find $\frac{\partial Q}{\partial x} = 2x$ and $\frac{\partial P}{\partial y} = 2x$. Since the curl is $2x - 2x = 0$ everywhere, $\vec{F}$ is conservative (potential $f(x, y) = x^2 y + 5y$) and every closed-loop integral equals **$0$**.`,
      },
    ],
  },
  interactive: {
    type: 'greens-theorem-lab',
    title: {
      bg: 'Лаборатория за теоремата на Грийн: циркулация и ротор',
      en: 'Green’s Theorem Lab: Circulation & Curl',
    },
    intro: {
      bg: String.raw`Задай линейно векторно поле $\vec{F} = (a y, b x)$ и размерите на правоъгълника $W \times H$, за да сравниш директната циркулация по четирите страни с двойния интеграл на ротора $(b - a) \cdot W H$.`,
      en: String.raw`Configure linear field $\vec{F} = (a y, b x)$ and rectangle size $W \times H$ to verify that boundary circulation along all four sides matches the interior curl integral $(b - a) \cdot W H$.`,
    },
  },
};
