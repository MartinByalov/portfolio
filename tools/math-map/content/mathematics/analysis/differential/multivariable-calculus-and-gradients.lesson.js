// Lesson: Multivariable Calculus, Partial Derivatives and Gradients (BG + EN, clear human language)
export default {
  meta: {
    id: 'multivariable-calculus-and-gradients',
    order: 6,
    year: 1734,
    yearLabel: { bg: '1734 г.', en: '1734' },
    figure: { bg: 'Алексис Клеро', en: 'Alexis Clairaut' },
    timelineNote: {
      bg: 'Клеро и Ойлер развиват частните производни за повърхнини $z = f(x, y)$ и доказват равенството на смесените производни.',
      en: 'Clairaut and Euler develop partial derivatives for surfaces $z = f(x, y)$ and prove the symmetry of mixed second derivatives.',
    },
    historyImage: {
      wikiTitle: 'Alexis_Clairaut',
      caption: {
        bg: 'Алексис Клеро (1713 - 1765), формулирал ключовата теорема за смесените частни производни',
        en: 'Alexis Clairaut (1713 - 1765), who proved the fundamental symmetry theorem for mixed partial derivatives',
      },
    },
    prerequisites: [
      'mathematics/analysis/differential/differentiation-rules-and-chain-rule',
      'mathematics/geometry/analytic/vectors-in-the-plane',
    ],
    next: ['mathematics/analysis/functions/fourier-series-and-harmonics'],
  },
  bg: {
    title: 'Многомерно диференциране, частни производни и градиент',
    history: String.raw`Когато стоиш на планински склон, височината под краката ти не зависи само от едно число, а от две координати на картата: колко си на изток ($x$) и колко си на север ($y$), тоест $z = f(x, y)$. Ако тръгнеш на изток, склонът има един наклон, ако тръгнеш на север, друг. През **$1734$** г. Леонард Ойлер и Алексис Клеро пренасят диференциалното смятане върху тримерни повърхнини: държим едната координата постоянна и мерим наклона само по другата (**частна производна**). По-късно Уилям Хамилтън обединява двата наклона в един [[mathematics/geometry/analytic/vectors-in-the-plane|вектор]], **градиента** $\nabla f$, който сочи в посоката на най-стръмното изкачване.`,
    notation: [
      {
        symbol: String.raw`z = f(x, y)`,
        meaning: String.raw`Височината $z$ като **функция на две променливи** $(x, y)$, геометрично описва повърхнина в пространството.`,
      },
      {
        symbol: String.raw`\frac{\partial f}{\partial x}`,
        meaning: String.raw`**Частна производна** по $x$ (за краткост се записва и $f_x$): диференцираме по $x$, като третираме $y$ като постоянна величина. Това е наклонът в посока изток.`,
      },
      {
        symbol: String.raw`\frac{\partial f}{\partial y}`,
        meaning: String.raw`**Частна производна** по $y$ (за краткост $f_y$): третираме $x$ като постоянна величина и диференцираме само по $y$. Това е наклонът в посока север.`,
      },
      {
        symbol: String.raw`\nabla f`,
        meaning: String.raw`Чете се „набла еф“ (**градиент**): векторът от частните производни $(f_x, f_y)$, който сочи посоката на най-бързото нарастване.`,
      },
      {
        symbol: String.raw`D_{\mathbf{u}} f`,
        meaning: String.raw`**Производна по посока**: наклонът на повърхнината в произволна посока, зададена от единичен вектор $\mathbf{u}$ (с дължина **$1$**).`,
      },
      {
        symbol: String.raw`\|\nabla f\|`,
        meaning: String.raw`**Дължината** (нормата) на вектора градиент, тя измерва колко е голям най-стръмният наклон в дадената точка.`,
      },
      {
        symbol: String.raw`\perp`,
        meaning: String.raw`Знакът за **перпендикулярност**: означава, че два вектора или прави сключват прав ъгъл (**$90^\circ$**).`,
      },
    ],
    axiomsAndDefinitions: String.raw`Докато кривата в равнината има допирателна права, гладката повърхнина в пространството има **допирателна равнина** в точката $(x_0, y_0)$. Двете частни производни $f_x$ и $f_y$ определят напълно тази равнина:`,
    axiomsList: [
      String.raw`**Пресмятане на частни производни**: за $f_x$ третираме $y$ като константа, за $f_y$ третираме $x$ като константа. По определение $f_x(x_0, y_0) = \lim_{h \to 0} \frac{f(x_0 + h, y_0) - f(x_0, y_0)}{h}$.`,
      String.raw`**Пълен диференциал и допирателна равнина**: при малки промени $\Delta x$ на изток и $\Delta y$ на север промяната във височината е приблизително $\Delta z \approx f_x\,\Delta x + f_y\,\Delta y$. Това определя **допирателната равнина** $z = f(x_0, y_0) + f_x(x - x_0) + f_y(y - y_0)$.`,
      String.raw`**Теорема на Клеро**: при гладки функции редът на смесеното диференциране няма значение, първо по $x$ и после по $y$ дава същия резултат като обратно: $f_{xy} = f_{yx}$.`,
      String.raw`**Стационарни точки**: връх, дъно или седло са възможни само там, където допирателната равнина е хоризонтална и в двете посоки, тоест $f_x = 0$ и $f_y = 0$ ($\nabla f = \mathbf{0}$).`,
    ],
    theorem: String.raw`Теорема за посоката на градиента: в точка, където $\nabla f \neq \mathbf{0}$, най-голямата скорост на нарастване на функцията е в посоката на градиента $\nabla f$ (със стойност $\|\nabla f\|$), а всяка нивова крива $f(x, y) = c$ е перпендикулярна на $\nabla f$.`,
    proof: [
      {
        step: String.raw`Избираме произволна посока чрез единичен вектор $\mathbf{u} = (u_1, u_2)$ (с дължина $\|\mathbf{u}\| = 1$). При движение по правата $\gamma(t) = (x_0 + t u_1, y_0 + t u_2)$ [[mathematics/analysis/differential/differentiation-rules-and-chain-rule|верижното правило]] дава производната по посока.`,
        formula: String.raw`D_{\mathbf{u}} f(x_0, y_0) = f_x u_1 + f_y u_2 = \nabla f \cdot \mathbf{u}`,
        reason: String.raw`Изразът $f_x u_1 + f_y u_2$ е точно [[mathematics/geometry/analytic/vectors-in-the-plane|скаларното произведение]] на векторите $\nabla f$ и $\mathbf{u}$.`,
      },
      {
        step: String.raw`Записваме скаларното произведение чрез ъгъла $\theta$ между $\nabla f$ и $\mathbf{u}$, като използваме [[mathematics/geometry/trigonometry/sine-and-cosine|косинуса]] на ъгъла между тях.`,
        formula: String.raw`D_{\mathbf{u}} f = \|\nabla f\|\,\|\mathbf{u}\|\cos\theta = \|\nabla f\|\cos\theta`,
        reason: String.raw`Тъй като $\mathbf{u}$ е единичен вектор, дължината му $\|\mathbf{u}\| = 1$ отпада от произведението.`,
      },
      {
        step: String.raw`Стойностите на $\cos\theta$ са винаги в интервала от **$-1$** до **$+1$**. Максимумът **$+1$** се достига при $\theta = 0$ (в посока $\nabla f$), а минимумът **$-1$**, при $\theta = \pi$ (в посока $-\nabla f$).`,
        formula: String.raw`-\|\nabla f\| \le D_{\mathbf{u}} f \le \|\nabla f\|`,
        reason: String.raw`Следователно най-бързото изкачване е в посока $\nabla f$ с наклон $\|\nabla f\|$, а най-бързото спускане, в посока $-\nabla f$.`,
      },
      {
        step: String.raw`Сега разглеждаме движение по нивова крива, на която стойността на функцията остава постоянна: $f(x(t), y(t)) = c$. Понеже константата има производна **$0$**, диференцираме по $t$.`,
        formula: String.raw`\frac{d}{dt} f(x(t), y(t)) = f_x x'(t) + f_y y'(t) = \nabla f \cdot \mathbf{v} = 0`,
        reason: String.raw`Тук $\mathbf{v} = (x'(t), y'(t))$ е допирателният вектор на скоростта по нивовата крива.`,
      },
      {
        step: String.raw`Когато скаларното произведение на два ненулеви вектора е **$0$**, ъгълът между тях е **$90^\circ$**.`,
        formula: String.raw`\nabla f \cdot \mathbf{v} = 0 \implies \nabla f \perp \mathbf{v}`,
        reason: String.raw`Това доказва, че векторът градиент винаги пресича нивовите криви под прав ъгъл.`,
      },
    ],
    keyProperties: [
      {
        title: 'Градиентно спускане',
        formula: String.raw`\mathbf{p}_{k+1} = \mathbf{p}_k - \eta\,\nabla f(\mathbf{p}_k)`,
        text: String.raw`Тъй като $-\nabla f$ сочи посоката на най-бързо намаляване, малките стъпки с дължина $\eta$ в тази посока минимизират функцията, основа на съвременните алгоритми за оптимизация.`,
      },
      {
        title: 'Класификация на стационарни точки (Хесиан)',
        formula: String.raw`H = f_{xx} f_{yy} - (f_{xy})^2`,
        text: String.raw`В точка с $\nabla f = \mathbf{0}$: ако $H > 0$, имаме **минимум** (при $f_{xx} > 0$) или **максимум** (при $f_{xx} < 0$). Ако $H < 0$, точката е **седлова** (в едната посока е минимум, а в другата, максимум).`,
      },
      {
        title: 'Симетрия на смесените производни (Клеро)',
        formula: String.raw`\frac{\partial^2 f}{\partial x\,\partial y} = \frac{\partial^2 f}{\partial y\,\partial x}`,
        text: String.raw`За функции с непрекъснати втори производни редът на диференциране по $x$ и по $y$ може да се разменя свободно.`,
      },
      {
        title: 'Нормален вектор към повърхнина в 3D',
        formula: String.raw`\mathbf{n} = (-f_x, -f_y, 1)`,
        text: String.raw`Този тримерен вектор е перпендикулярен на допирателната равнина и се използва в геометрията и компютърната графика за изчисляване на осветяването.`,
      },
    ],
    examples: [
      String.raw`За параболоида $f(x, y) = x^2 + y^2$: при замразено $y$ производната по $x$ е **$f_x = 2x$**, а при замразено $x$ производната по $y$ е **$f_y = 2y$**, тоест **$\nabla f(x, y) = (2x, 2y)$**. В точката $(1, 2)$ градиентът е **$(2, 4)$** и сочи навън от центъра, перпендикулярно на окръжността $x^2 + y^2 = 5$.`,
      String.raw`За седловата повърхнина $f(x, y) = x^2 - y^2$ в $(0, 0)$ двете частни производни са нула ($f_x = 2x = 0$, $f_y = -2y = 0$). Вторите производни са $f_{xx} = 2$, $f_{yy} = -2$ и $f_{xy} = 0$, тоест $H = 2(-2) - 0 =$ **$-4 < 0$**: точката **$(0, 0)$** е **седлова точка**.`,
    ],
    exercises: [
      {
        question: String.raw`Намери частните производни $f_x$, $f_y$ и градиента на $f(x, y) = x^3 y + 2y^2$ в точката **$(1, 2)$**.`,
        solution: String.raw`За $f_x$ държим $y$ постоянно: $(x^3 y)_x = 3x^2 y$ и $(2y^2)_x = 0$, тоест **$f_x = 3x^2 y$**. За $f_y$ държим $x$ постоянно: $(x^3 y)_y = x^3$ и $(2y^2)_y = 4y$, тоест **$f_y = x^3 + 4y$**. Заместваме **$(1, 2)$**: $f_x(1, 2) = 3 \cdot 1 \cdot 2 =$ **$6$**, $f_y(1, 2) = 1 + 8 =$ **$9$**, тоест **$\nabla f(1, 2) = (6, 9)$**.`,
      },
      {
        question: String.raw`Напиши уравнението на **допирателната равнина** към повърхнината $z = x^2 + 2y^2$ в точката **$(1, 1, 3)$**.`,
        solution: String.raw`Смятаме двете частни производни: $f_x = 2x \implies$ **$f_x(1, 1) = 2$** и $f_y = 4y \implies$ **$f_y(1, 1) = 4$**. Заместваме във формулата за допирателна равнина: $z = 3 + 2(x - 1) + 4(y - 1) =$ **$2x + 4y - 3$**.`,
      },
    ],
  },
  en: {
    title: 'Multivariable Calculus, Partial Derivatives and Gradients',
    history: String.raw`On a hillside, elevation depends not on one coordinate alone, but on two map coordinates: distance east ($x$) and distance north ($y$), written $z = f(x, y)$. Stepping east gives one slope, stepping north gives another. In **$1734$** Leonhard Euler and Alexis Clairaut extended calculus to 3D surfaces by holding one variable constant and measuring the slope along the other (a **partial derivative**). Later William Rowan Hamilton combined both slopes into one [[mathematics/geometry/analytic/vectors-in-the-plane|vector]], the **gradient** $\nabla f$, which points in the direction of steepest ascent.`,
    notation: [
      {
        symbol: String.raw`z = f(x, y)`,
        meaning: String.raw`Height $z$ as a **function of two variables** $(x, y)$, geometrically, a surface in 3D space.`,
      },
      {
        symbol: String.raw`\frac{\partial f}{\partial x}`,
        meaning: String.raw`**Partial derivative** with respect to $x$ (also written $f_x$): differentiate with respect to $x$ while treating $y$ as a constant. This is the slope heading east.`,
      },
      {
        symbol: String.raw`\frac{\partial f}{\partial y}`,
        meaning: String.raw`**Partial derivative** with respect to $y$ (also written $f_y$): treat $x$ as a constant and differentiate only with respect to $y$. This is the slope heading north.`,
      },
      {
        symbol: String.raw`\nabla f`,
        meaning: String.raw`Read as "del f" (the **gradient**): the vector of partial derivatives $(f_x, f_y)$ pointing in the direction of fastest increase.`,
      },
      {
        symbol: String.raw`D_{\mathbf{u}} f`,
        meaning: String.raw`**Directional derivative**: the slope of the surface in any direction given by a unit vector $\mathbf{u}$ (of length **$1$**).`,
      },
      {
        symbol: String.raw`\|\nabla f\|`,
        meaning: String.raw`The **length** (norm) of the gradient vector, measuring how steep the steepest slope is at that point.`,
      },
      {
        symbol: String.raw`\perp`,
        meaning: String.raw`The **perpendicularity** symbol: means two vectors or lines meet at a right angle (**$90^\circ$**).`,
      },
    ],
    axiomsAndDefinitions: String.raw`While a planar curve has a tangent line, a smooth surface in space has a **tangent plane** at $(x_0, y_0)$. The two partial derivatives $f_x$ and $f_y$ determine that plane completely:`,
    axiomsList: [
      String.raw`**Computing partial derivatives**: for $f_x$, treat $y$ as a constant, for $f_y$, treat $x$ as a constant. By definition, $f_x(x_0, y_0) = \lim_{h \to 0} \frac{f(x_0 + h, y_0) - f(x_0, y_0)}{h}$.`,
      String.raw`**Total differential and tangent plane**: for small displacements $\Delta x$ east and $\Delta y$ north, the change in height is approximately $\Delta z \approx f_x\,\Delta x + f_y\,\Delta y$. This yields the **tangent plane** $z = f(x_0, y_0) + f_x(x - x_0) + f_y(y - y_0)$.`,
      String.raw`**Clairaut’s theorem**: for smooth functions, the order of mixed differentiation does not matter, differentiating by $x$ then $y$ gives the same result as $y$ then $x$: $f_{xy} = f_{yx}$.`,
      String.raw`**Stationary points**: a peak, minimum, or saddle point can occur only where the tangent plane is horizontal in both directions, so $f_x = 0$ and $f_y = 0$ ($\nabla f = \mathbf{0}$).`,
    ],
    theorem: String.raw`Directional Maximum and Orthogonality of the Gradient: at any point where $\nabla f \neq \mathbf{0}$, the steepest rate of increase of $f$ occurs in the direction of $\nabla f$ (with rate $\|\nabla f\|$), and every level curve $f(x, y) = c$ is perpendicular to $\nabla f$.`,
    proof: [
      {
        step: String.raw`Choose any direction given by a unit vector $\mathbf{u} = (u_1, u_2)$ (with $\|\mathbf{u}\| = 1$). Moving along the line $\gamma(t) = (x_0 + t u_1, y_0 + t u_2)$, the [[mathematics/analysis/differential/differentiation-rules-and-chain-rule|chain rule]] gives the directional derivative.`,
        formula: String.raw`D_{\mathbf{u}} f(x_0, y_0) = f_x u_1 + f_y u_2 = \nabla f \cdot \mathbf{u}`,
        reason: String.raw`The sum $f_x u_1 + f_y u_2$ is the [[mathematics/geometry/analytic/vectors-in-the-plane|dot product]] of $\nabla f$ and $\mathbf{u}$.`,
      },
      {
        step: String.raw`Express that dot product using the angle $\theta$ between $\nabla f$ and $\mathbf{u}$ and the [[mathematics/geometry/trigonometry/sine-and-cosine|cosine]] of that angle.`,
        formula: String.raw`D_{\mathbf{u}} f = \|\nabla f\|\,\|\mathbf{u}\|\cos\theta = \|\nabla f\|\cos\theta`,
        reason: String.raw`Because $\mathbf{u}$ is a unit vector, its length $\|\mathbf{u}\| = 1$ drops out of the product.`,
      },
      {
        step: String.raw`The value of $\cos\theta$ always stays between **$-1$** and **$+1$**. Its maximum **$+1$** occurs at $\theta = 0$ (along $\nabla f$), and its minimum **$-1$** occurs at $\theta = \pi$ (along $-\nabla f$).`,
        formula: String.raw`-\|\nabla f\| \le D_{\mathbf{u}} f \le \|\nabla f\|`,
        reason: String.raw`Hence steepest ascent follows $\nabla f$ with slope $\|\nabla f\|$, while steepest descent follows $-\nabla f$.`,
      },
      {
        step: String.raw`Now move along a level curve where $f$ stays constant: $f(x(t), y(t)) = c$. Because a constant has derivative **$0$**, differentiate with respect to $t$.`,
        formula: String.raw`\frac{d}{dt} f(x(t), y(t)) = f_x x'(t) + f_y y'(t) = \nabla f \cdot \mathbf{v} = 0`,
        reason: String.raw`Here $\mathbf{v} = (x'(t), y'(t))$ is the velocity vector tangent to the level curve.`,
      },
      {
        step: String.raw`Whenever the dot product of two nonzero vectors equals **$0$**, the angle between them is **$90^\circ$**.`,
        formula: String.raw`\nabla f \cdot \mathbf{v} = 0 \implies \nabla f \perp \mathbf{v}`,
        reason: String.raw`This proves that the gradient vector always crosses level curves at right angles.`,
      },
    ],
    keyProperties: [
      {
        title: 'Gradient descent',
        formula: String.raw`\mathbf{p}_{k+1} = \mathbf{p}_k - \eta\,\nabla f(\mathbf{p}_k)`,
        text: String.raw`Since $-\nabla f$ points in the direction of steepest decrease, taking small steps of size $\eta$ in that direction minimizes the function, the core idea of numerical optimization.`,
      },
      {
        title: 'Classifying stationary points (Hessian test)',
        formula: String.raw`H = f_{xx} f_{yy} - (f_{xy})^2`,
        text: String.raw`Where $\nabla f = \mathbf{0}$: if $H > 0$, we have a **local minimum** ($f_{xx} > 0$) or **local maximum** ($f_{xx} < 0$). If $H < 0$, the point is a **saddle point** (curving upward in one direction and downward in another).`,
      },
      {
        title: 'Symmetry of mixed partials (Clairaut)',
        formula: String.raw`\frac{\partial^2 f}{\partial x\,\partial y} = \frac{\partial^2 f}{\partial y\,\partial x}`,
        text: String.raw`For functions with continuous second derivatives, the order of differentiating by $x$ and $y$ may be interchanged freely.`,
      },
      {
        title: 'Surface normal vector in 3D',
        formula: String.raw`\mathbf{n} = (-f_x, -f_y, 1)`,
        text: String.raw`This 3D vector is perpendicular to the tangent plane and is used in geometry and computer graphics to compute lighting reflections.`,
      },
    ],
    examples: [
      String.raw`For the paraboloid $f(x, y) = x^2 + y^2$: holding $y$ fixed gives **$f_x = 2x$**, and holding $x$ fixed gives **$f_y = 2y$**, so **$\nabla f(x, y) = (2x, 2y)$**. At $(1, 2)$, the gradient is **$(2, 4)$** and points radially outward, perpendicular to the circle $x^2 + y^2 = 5$.`,
      String.raw`For the saddle $f(x, y) = x^2 - y^2$ at $(0, 0)$, both partial derivatives vanish ($f_x = 2x = 0$, $f_y = -2y = 0$). The second derivatives are $f_{xx} = 2$, $f_{yy} = -2$, and $f_{xy} = 0$, giving $H = 2(-2) - 0 =$ **$-4 < 0$**: **$(0, 0)$** is a **saddle point**.`,
    ],
    exercises: [
      {
        question: String.raw`Find the partial derivatives $f_x$, $f_y$, and the gradient of $f(x, y) = x^3 y + 2y^2$ at **$(1, 2)$**.`,
        solution: String.raw`Hold $y$ fixed: $(x^3 y)_x = 3x^2 y$ and $(2y^2)_x = 0$, so **$f_x = 3x^2 y$**. Hold $x$ fixed: $(x^3 y)_y = x^3$ and $(2y^2)_y = 4y$, so **$f_y = x^3 + 4y$**. At **$(1, 2)$**: $f_x(1, 2) = 3 \cdot 1 \cdot 2 =$ **$6$** and $f_y(1, 2) = 1 + 8 =$ **$9$**, so **$\nabla f(1, 2) = (6, 9)$**.`,
      },
      {
        question: String.raw`Write the **tangent plane** equation to $z = x^2 + 2y^2$ at **$(1, 1, 3)$**.`,
        solution: String.raw`Compute both partial derivatives: $f_x = 2x \implies$ **$f_x(1, 1) = 2$** and $f_y = 4y \implies$ **$f_y(1, 1) = 4$**. Substituting into the tangent plane formula gives $z = 3 + 2(x - 1) + 4(y - 1) =$ **$2x + 4y - 3$**.`,
      },
    ],
  },
  interactive: {
    type: 'multivar-3d-lab',
    title: {
      bg: '3D повърхнина z = f(x, y), допирателна равнина и градиент ∇f',
      en: '3D surface z = f(x, y), tangent plane and gradient ∇f',
    },
    intro: {
      bg: String.raw`Завърти 3D повърхнината свободно с мишката, избери релеф (параболоид, седло, гаусов хълм или вълни) и плъзгай точката $(x_0, y_0)$, за да видиш как допирателната равнина и стрелката на градиента $\nabla f$ следват наклона в реално време.`,
      en: String.raw`Orbit the 3D surface freely with your mouse, switch between paraboloid, saddle, Gaussian peak, and waves, and slide $(x_0, y_0)$ to watch the tangent plane and gradient arrow $\nabla f$ track the steepest slope live.`,
    },
  },
};
