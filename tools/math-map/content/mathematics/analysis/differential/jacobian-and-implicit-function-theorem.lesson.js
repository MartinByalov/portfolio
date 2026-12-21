// Lesson: Jacobian Matrix & Implicit Function Theorem (BG + EN)
export default {
  meta: {
    id: 'jacobian-and-implicit-function-theorem',
    order: 6.8,
    year: 1841,
    yearLabel: { bg: '1841 г.', en: '1841' },
    figure: { bg: 'Карл Густав Якоб Якоби', en: 'Carl Gustav Jacob Jacobi' },
    timelineNote: {
      bg: 'Карл Густав Якоби въвежда функционалната детерминанта (якобиан), която измерва локалното мащабиране на площи и управлява обратимостта на нелинейни изображения.',
      en: 'Carl Gustav Jacob Jacobi introduces the functional determinant (Jacobian), governing local area scaling and invertibility of nonlinear maps.',
    },
    historyImage: {
      wikiTitle: 'Carl_Gustav_Jacob_Jacobi',
      caption: {
        bg: 'Карл Густав Якоб Якоби (1804 - 1851), автор на трактата за функционалните детерминанти (1841)',
        en: 'Carl Gustav Jacob Jacobi (1804 - 1851), author of the 1841 memoir on functional determinants',
      },
    },
    prerequisites: [
      'mathematics/analysis/differential/multivariable-calculus-and-gradients',
      'mathematics/analysis/differential/multivariable-extrema-and-hessian',
      'mathematics/algebra/linear/matrices/determinants-and-inverses',
    ],
    next: [
      'mathematics/analysis/differential/lagrange-multipliers-and-constrained-optimization',
      'mathematics/analysis/integral/double-integrals-and-fubini-theorem',
    ],
  },
  bg: {
    title: 'Якобиан, диференциал на изображение и теорема за неявната функция',
    history: String.raw`Уравнението на окръжността $x^2 + y^2 - 1 = 0$ или кривата $x^3 + y^3 - 3xy = 0$ свързват $x$ и $y$, без да изразяват $y$ с една-единствена явна формула. Кога в околност на дадена точка $(x_0, y_0)$ можем локално да „решим“ уравнението $F(x, y) = 0$ спрямо $y = \varphi(x)$ и да намерим нейната производна? През **$1841$ г.** немският математик **Карл Густав Якоби** систематизира **матрицата на Якоби** (диференциала на многомерно изображение) и нейната детерминанта, наречена **якобиан**. Той доказва, че ненулевият якобиан (или $F_y \neq 0$) гарантира локална обратимост, гладка неявна функция и точно мащабиране на площи при смяна на координати.`,
    notation: [
      {
        symbol: String.raw`F(x, y) = 0`,
        meaning: String.raw`**Неявно зададена крива**: множество от точки, в които гладка функция на две променливи се нулира.`,
      },
      {
        symbol: String.raw`\varphi'(x) = -\frac{F_x(x, y)}{F_y(x, y)}`,
        meaning: String.raw`**Производна на неявна функция**: наклонът на допирателната към кривата $F(x, y) = 0$, когато $F_y(x, y) \neq 0$.`,
      },
      {
        symbol: String.raw`J_f = \frac{\partial(u, v)}{\partial(x, y)} = \det\begin{pmatrix} u_x & u_y \\ v_x & v_y \end{pmatrix}`,
        meaning: String.raw`**Якобиан** на изображението $(u(x,y), v(x,y))$: детерминантата на матрицата на Якоби, измерваща локалния коефициент на площта.`,
      },
      {
        symbol: String.raw`du\,dv = \left|\frac{\partial(u, v)}{\partial(x, y)}\right| dx\,dy`,
        meaning: String.raw`**Закон за елемента на площта**: при полярни координати $x = r\cos\theta,\ y = r\sin\theta$ якобианът е точно $r$.`,
      },
    ],
    axiomsAndDefinitions: String.raw`Локалната линеаризация на нелинейно изображение в околност на точка $(x_0, y_0)$ се задава от матрицата на частните му производни:`,
    axiomsList: [
      String.raw`**Матрица на Якоби**: за гладко изображение $\vec{f}(x, y) = (u(x, y), v(x, y))$ матрицата $D\vec{f} = \begin{pmatrix} u_x & u_y \\ v_x & v_y \end{pmatrix}$ е най-добрата линейна апроксимация $\Delta \vec{f} \approx D\vec{f}\cdot \Delta \vec{x}$.`,
      String.raw`**Условие за регулярна точка**: в точка $(x_0, y_0)$ от $F(x, y) = 0$ условието $F_y(x_0, y_0) \neq 0$ означава, че допирателната към кривата не е вертикална, затова графиката преминава теста за функция локално.`,
      String.raw`**Теорема за обратната функция**: ако $J_f(x_0, y_0) \neq 0$, изображението $\vec{f}$ е локално обратимо в околност на $(x_0, y_0)$ и диференциалът на обратната функция е $(D\vec{f})^{-1}$.`,
      String.raw`**Геометричен смисъл на $|J_f|$**: безкрайно малък правоъгълник с площ $dx\,dy$ се изобразява в успоредник с площ $|J_f(x, y)|\,dx\,dy$.`,
    ],
    theorem: String.raw`**Теорема за неявната функция**: Нека $F(x, y)$ е непрекъснато диференцируема ($C^1$) в околност на $(x_0, y_0)$, като $F(x_0, y_0) = 0$ и $F_y(x_0, y_0) \neq 0$. Тогава в околност на $x_0$ съществува единствена гладка функция $y = \varphi(x)$ с $\varphi(x_0) = y_0$ и $F(x, \varphi(x)) = 0$, чиято производна е $\varphi'(x) = -\frac{F_x(x, \varphi(x))}{F_y(x, \varphi(x))}$.`,
    proof: [
      {
        step: String.raw`Без загуба на общност приемаме $F_y(x_0, y_0) > 0$. По непрекъснатост на $F_y$ съществува правоъгълник $U = [x_0 - \delta, x_0 + \delta] \times [y_0 - \eta, y_0 + \eta]$, в който $F_y(x, y) > 0$.`,
        formula: String.raw`F_y(x, y) > 0 \quad \forall (x, y) \in U`,
        reason: String.raw`Строго положителната частна производна означава, че при всяко фиксирано $x$ функцията $y \mapsto F(x, y)$ е строго растяща по вертикалата.`,
      },
      {
        step: String.raw`При $x = x_0$ имаме $F(x_0, y_0) = 0$, затова $F(x_0, y_0 - \eta) < 0 < F(x_0, y_0 + \eta)$. По непрекъснатост на $F$ избираме $\delta_1 \le \delta$ така, че знаците на долния и горния ръб да се запазват за всяко $x \in [x_0 - \delta_1, x_0 + \delta_1]$.`,
        formula: String.raw`F(x, y_0 - \eta) < 0 < F(x, y_0 + \eta) \implies \exists!\, y = \varphi(x):\ F(x, \varphi(x)) = 0`,
        reason: String.raw`По теоремата на Болцано за междинните стойности съществува корен $y = \varphi(x)$, а строгата монотонност по $y$ гарантира неговата единственост.`,
      },
      {
        step: String.raw`Използваме пълния диференциал на $F$ по кривата $F(x, \varphi(x)) = 0$ за нарастване $\Delta x$ и съответно $\Delta y = \varphi(x + \Delta x) - \varphi(x)$.`,
        formula: String.raw`0 = F(x + \Delta x, y + \Delta y) - F(x, y) = F_x\,\Delta x + F_y\,\Delta y + o(\sqrt{\Delta x^2 + \Delta y^2})`,
        reason: String.raw`Понеже точката остава върху кривата на ниво $F = 0$, общото изменение на $F$ е нула, а линейната част от $C^1$-диференцируемостта изравнява $F_x \Delta x$ и $-F_y \Delta y$.`,
      },
      {
        step: String.raw`Делим на $\Delta x$ и преминаваме към граница при $\Delta x \to 0$ (използвайки $F_y \neq 0$), за да получим точната формула за производната.`,
        formula: String.raw`\varphi'(x) = \lim_{\Delta x \to 0}\frac{\Delta y}{\Delta x} = -\frac{F_x(x, \varphi(x))}{F_y(x, \varphi(x))}`,
        reason: String.raw`Геометрично градиентът $\nabla F = (F_x, F_y)$ е перпендикулярен на допирателния вектор $(1, \varphi'(x))$, понеже $F_x \cdot 1 + F_y \cdot \varphi'(x) = 0$.`,
      },
    ],
    keyProperties: [
      {
        title: 'Полярен якобиан',
        formula: String.raw`x = r\cos\theta,\ y = r\sin\theta \implies \frac{\partial(x,y)}{\partial(r,\theta)} = \det\begin{pmatrix}\cos\theta & -r\sin\theta \\ \sin\theta & r\cos\theta\end{pmatrix} = r`,
        text: String.raw`Оттук идва знаменитият множител $r$ в полярния елемент на площта $dx\,dy = r\,dr\,d\theta$ при двойни интеграли.`,
      },
      {
        title: 'Сферичен якобиан в $\mathbb{R}^3$',
        formula: String.raw`\frac{\partial(x, y, z)}{\partial(\rho, \varphi, \theta)} = \rho^2 \sin\varphi`,
        text: String.raw`В сферични координати елементът на обема е $dV = \rho^2 \sin\varphi\,d\rho\,d\varphi\,d\theta$, който се нулира единствено по оста $Oz$ ($\sin\varphi = 0$).`,
      },
      {
        title: 'Критичен случай $F_y(x_0, y_0) = 0$',
        formula: String.raw`x^2 + y^2 = R^2 \text{ при } (\pm R, 0):\ F_y = 2y = 0`,
        text: String.raw`В най-лявата и най-дясната точка на окръжността допирателната е вертикална и кривата се разклонява на горен и долен клон $y = \pm\sqrt{R^2 - x^2}$.`,
      },
      {
        title: 'Мултипликативност на якобиана (верижно правило)',
        formula: String.raw`J_{g \circ f}(\vec{x}) = J_g(f(\vec{x})) \cdot J_f(\vec{x})`,
        text: String.raw`Композицията на две гладки изображения умножава техните матрици на Якоби и съответно техните якобиани.`,
      },
    ],
    examples: [
      String.raw`**Допирателна към окръжността**: За $F(x, y) = x^2 + y^2 - 25 = 0$ в точката $(3, 4)$ имаме $F_x = 2x = 6$ и $F_y = 2y = 8 \neq 0$. Следователно съществува локална функция $y = \varphi(x)$ с наклон **$\varphi'(3) = -\frac{6}{8} = -\frac{3}{4}$**.`,
      String.raw`**Якобиан на нелинейна смяна**: За $u = x^2 - y^2$, $v = 2xy$ матрицата на Якоби е $\begin{pmatrix} 2x & -2y \\ 2y & 2x \end{pmatrix}$ с якобиан **$J = 4(x^2 + y^2)$**. Изображението е локално обратимо във всяка точка $(x, y) \neq (0, 0)$.`,
    ],
    exercises: [
      {
        question: String.raw`За неявната крива $F(x, y) = x^3 + y^3 - 3xy = 0$ намери производната $y'(x)$ в точката $\left(\frac{3}{2}, \frac{3}{2}\right)$.`,
        solution: String.raw`Намираме $F_x = 3x^2 - 3y$ и $F_y = 3y^2 - 3x$. В $\left(\frac{3}{2}, \frac{3}{2}\right)$ имаме $F_x = \frac{27}{4} - \frac{9}{2} = \frac{9}{4}$ и $F_y = \frac{9}{4} \neq 0$. Следователно **$y'\!\left(\frac{3}{2}\right) = -\frac{9/4}{9/4} = -1$**.`,
      },
      {
        question: String.raw`Пресметни якобиана $\frac{\partial(x, y)}{\partial(u, v)}$ на линейната смяна $x = 2u + v$, $y = u - 3v$ и намери площта на образа на единичния квадрат $[0, 1]^2$.`,
        solution: String.raw`Матрицата на Якоби е $\begin{pmatrix} 2 & 1 \\ 1 & -3 \end{pmatrix}$ с якобиан **$J = 2(-3) - 1\cdot 1 = -7$**. Площта на образа на единичния квадрат е **$|J|\cdot 1 = 7$**.`,
      },
    ],
  },
  en: {
    title: 'Jacobian Matrix & Implicit Function Theorem',
    history: String.raw`Equations like the circle $x^2 + y^2 - 1 = 0$ or the folium $x^3 + y^3 - 3xy = 0$ couple $x$ and $y$ without giving a single explicit formula for $y$. When can we solve $F(x, y) = 0$ locally for a smooth function $y = \varphi(x)$ and find its slope? In **$1841$**, German mathematician **Carl Gustav Jacob Jacobi** formalized the **Jacobian matrix** (the multivariable derivative) and its determinant, called the **Jacobian**. A nonzero Jacobian (or $F_y \neq 0$) guarantees local invertibility, a unique smooth implicit branch, and exact area scaling under coordinate changes.`,
    notation: [
      {
        symbol: String.raw`F(x, y) = 0`,
        meaning: String.raw`**Implicit curve**: level set where a smooth two-variable function vanishes.`,
      },
      {
        symbol: String.raw`\varphi'(x) = -\frac{F_x(x, y)}{F_y(x, y)}`,
        meaning: String.raw`**Implicit derivative**: tangent slope along $F(x, y) = 0$ wherever $F_y(x, y) \neq 0$.`,
      },
      {
        symbol: String.raw`J_f = \frac{\partial(u, v)}{\partial(x, y)} = \det\begin{pmatrix} u_x & u_y \\ v_x & v_y \end{pmatrix}`,
        meaning: String.raw`**Jacobian determinant** of $(u(x,y), v(x,y))$: measures the local signed area scaling factor.`,
      },
      {
        symbol: String.raw`du\,dv = \left|\frac{\partial(u, v)}{\partial(x, y)}\right| dx\,dy`,
        meaning: String.raw`**Area element transformation**: for polar coordinates $x = r\cos\theta,\ y = r\sin\theta$, the Jacobian equals $r$.`,
      },
    ],
    axiomsAndDefinitions: String.raw`Local linearization of a nonlinear map near $(x_0, y_0)$ is encoded by its matrix of partial derivatives:`,
    axiomsList: [
      String.raw`**Jacobian matrix**: for a smooth map $\vec{f}(x, y) = (u(x, y), v(x, y))$, the matrix $D\vec{f} = \begin{pmatrix} u_x & u_y \\ v_x & v_y \end{pmatrix}$ gives the best linear approximation $\Delta \vec{f} \approx D\vec{f}\cdot \Delta \vec{x}$.`,
      String.raw`**Regularity condition**: at $(x_0, y_0)$ on $F(x, y) = 0$, the condition $F_y(x_0, y_0) \neq 0$ rules out a vertical tangent, ensuring the curve locally passes the vertical line test.`,
      String.raw`**Inverse Function Theorem**: if $J_f(x_0, y_0) \neq 0$, then $\vec{f}$ is locally invertible near $(x_0, y_0)$ with derivative $(D\vec{f})^{-1}$.`,
      String.raw`**Geometric meaning of $|J_f|$**: an infinitesimal rectangle $dx\,dy$ maps to a parallelogram of area $|J_f(x, y)|\,dx\,dy$.`,
    ],
    theorem: String.raw`**Implicit Function Theorem**: Let $F(x, y)$ be continuously differentiable ($C^1$) near $(x_0, y_0)$ with $F(x_0, y_0) = 0$ and $F_y(x_0, y_0) \neq 0$. Then near $x_0$ there exists a unique smooth function $y = \varphi(x)$ satisfying $\varphi(x_0) = y_0$ and $F(x, \varphi(x)) = 0$, with derivative $\varphi'(x) = -\frac{F_x(x, \varphi(x))}{F_y(x, \varphi(x))}$.`,
    proof: [
      {
        step: String.raw`Without loss of generality assume $F_y(x_0, y_0) > 0$. By continuity of $F_y$, pick a rectangle $U = [x_0 - \delta, x_0 + \delta] \times [y_0 - \eta, y_0 + \eta]$ where $F_y(x, y) > 0$ throughout.`,
        formula: String.raw`F_y(x, y) > 0 \quad \forall (x, y) \in U`,
        reason: String.raw`Strict positivity means that for each fixed $x$, the vertical slice $y \mapsto F(x, y)$ is strictly increasing.`,
      },
      {
        step: String.raw`At $x = x_0$ we have $F(x_0, y_0) = 0$, so $F(x_0, y_0 - \eta) < 0 < F(x_0, y_0 + \eta)$. By continuity of $F$, shrink $\delta_1 \le \delta$ so opposite signs hold on the bottom and top edges for all $x \in [x_0 - \delta_1, x_0 + \delta_1]$.`,
        formula: String.raw`F(x, y_0 - \eta) < 0 < F(x, y_0 + \eta) \implies \exists!\, y = \varphi(x):\ F(x, \varphi(x)) = 0`,
        reason: String.raw`The Intermediate Value Theorem guarantees a root $y = \varphi(x)$, and strict monotonicity in $y$ guarantees its uniqueness.`,
      },
      {
        step: String.raw`Expand $F$ along the level curve $F(x, \varphi(x)) = 0$ for an increment $\Delta x$ and corresponding $\Delta y = \varphi(x + \Delta x) - \varphi(x)$.`,
        formula: String.raw`0 = F(x + \Delta x, y + \Delta y) - F(x, y) = F_x\,\Delta x + F_y\,\Delta y + o(\sqrt{\Delta x^2 + \Delta y^2})`,
        reason: String.raw`Staying on the zero level curve keeps the total change $0$, so the first-order differential balances $F_x \Delta x$ against $-F_y \Delta y$.`,
      },
      {
        step: String.raw`Divide by $\Delta x$ and let $\Delta x \to 0$ (using $F_y \neq 0$) to obtain the implicit derivative formula.`,
        formula: String.raw`\varphi'(x) = \lim_{\Delta x \to 0}\frac{\Delta y}{\Delta x} = -\frac{F_x(x, \varphi(x))}{F_y(x, \varphi(x))}`,
        reason: String.raw`Geometrically, the gradient $\nabla F = (F_x, F_y)$ is orthogonal to the tangent $(1, \varphi'(x))$ since $F_x \cdot 1 + F_y \cdot \varphi'(x) = 0$.`,
      },
    ],
    keyProperties: [
      {
        title: 'Polar Jacobian',
        formula: String.raw`x = r\cos\theta,\ y = r\sin\theta \implies \frac{\partial(x,y)}{\partial(r,\theta)} = \det\begin{pmatrix}\cos\theta & -r\sin\theta \\ \sin\theta & r\cos\theta\end{pmatrix} = r`,
        text: String.raw`This explains the essential factor $r$ in the polar area element $dx\,dy = r\,dr\,d\theta$.`,
      },
      {
        title: 'Spherical Jacobian in $\mathbb{R}^3$',
        formula: String.raw`\frac{\partial(x, y, z)}{\partial(\rho, \varphi, \theta)} = \rho^2 \sin\varphi`,
        text: String.raw`In spherical coordinates the volume element is $dV = \rho^2 \sin\varphi\,d\rho\,d\varphi\,d\theta$, degenerating only on the $z$-axis.`,
      },
      {
        title: 'Critical Case $F_y(x_0, y_0) = 0$',
        formula: String.raw`x^2 + y^2 = R^2 \text{ at } (\pm R, 0):\ F_y = 2y = 0`,
        text: String.raw`At the leftmost and rightmost points of a circle the tangent is vertical and the curve splits into two branches $y = \pm\sqrt{R^2 - x^2}$.`,
      },
      {
        title: 'Chain Rule for Jacobians',
        formula: String.raw`J_{g \circ f}(\vec{x}) = J_g(f(\vec{x})) \cdot J_f(\vec{x})`,
        text: String.raw`Composing smooth maps multiplies their Jacobian matrices and therefore multiplies their Jacobian determinants.`,
      },
    ],
    examples: [
      String.raw`**Tangent to a circle**: For $F(x, y) = x^2 + y^2 - 25 = 0$ at $(3, 4)$, we have $F_x = 6$ and $F_y = 8 \neq 0$. Thus a unique smooth branch $y = \varphi(x)$ exists near $x = 3$ with slope **$\varphi'(3) = -\frac{6}{8} = -\frac{3}{4}$**.`,
      String.raw`**Jacobian of a nonlinear map**: For $u = x^2 - y^2$, $v = 2xy$, the Jacobian matrix is $\begin{pmatrix} 2x & -2y \\ 2y & 2x \end{pmatrix}$ with determinant **$J = 4(x^2 + y^2)$**, so the map is locally invertible everywhere away from $(0, 0)$.`,
    ],
    exercises: [
      {
        question: String.raw`For the implicit curve $F(x, y) = x^3 + y^3 - 3xy = 0$, compute $y'(x)$ at $\left(\frac{3}{2}, \frac{3}{2}\right)$.`,
        solution: String.raw`We find $F_x = 3x^2 - 3y$ and $F_y = 3y^2 - 3x$. At $\left(\frac{3}{2}, \frac{3}{2}\right)$, $F_x = \frac{9}{4}$ and $F_y = \frac{9}{4} \neq 0$, giving **$y'\!\left(\frac{3}{2}\right) = -\frac{9/4}{9/4} = -1$**.`,
      },
      {
        question: String.raw`Compute the Jacobian $\frac{\partial(x, y)}{\partial(u, v)}$ of $x = 2u + v$, $y = u - 3v$, and find the area of the image of the unit square $[0, 1]^2$.`,
        solution: String.raw`The Jacobian matrix is $\begin{pmatrix} 2 & 1 \\ 1 & -3 \end{pmatrix}$ with determinant **$J = -7$**. Thus the image parallelogram has area **$|J| \cdot 1 = 7$**.`,
      },
    ],
  },
  interactive: {
    type: 'jacobian-implicit-lab',
    title: {
      bg: 'Интерактивна лаборатория: неявна функция, градиент и якобиан',
      en: 'Interactive Lab: Implicit Function, Gradient & Jacobian',
    },
    intro: {
      bg: 'Движете точката по кривата на ниво F(x, y) = 0 и наблюдавайте градиента ∇F, допирателната с наклон −Fₓ/Fᵧ и критичните точки с вертикална допирателна при Fᵧ = 0.',
      en: 'Slide the point along the level curve F(x, y) = 0 to inspect the gradient ∇F, tangent slope −Fₓ/Fᵧ, and critical points where Fᵧ = 0 breaks local graphability.',
    },
  },
};
