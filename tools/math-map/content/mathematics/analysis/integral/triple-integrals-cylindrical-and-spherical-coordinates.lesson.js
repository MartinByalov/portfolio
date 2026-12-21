// Lesson: Triple Integrals, Cylindrical & Spherical Coordinates (BG + EN)
export default {
  meta: {
    id: 'triple-integrals-cylindrical-and-spherical-coordinates',
    order: 7.5,
    year: 1773,
    yearLabel: { bg: '1773 г.', en: '1773' },
    figure: { bg: 'Жозеф-Луи Лагранж', en: 'Joseph-Louis Lagrange' },
    timelineNote: {
      bg: 'Жозеф-Луи Лагранж прилага тройни интеграли и сферични координати при изчисляване на гравитационното привличане на елипсоиди и сферични тела.',
      en: 'Joseph-Louis Lagrange applies triple integrals and spherical coordinates to compute the gravitational attraction of ellipsoids and spherical bodies.',
    },
    historyImage: {
      wikiTitle: 'Joseph-Louis_Lagrange',
      caption: {
        bg: 'Жозеф-Луи Лагранж (1736 - 1813), развил тримерното интегриране и смяната на променливи в механиката',
        en: 'Joseph-Louis Lagrange (1736 - 1813), who advanced 3D integration and coordinate transformations in mechanics',
      },
    },
    prerequisites: [
      'mathematics/analysis/integral/double-integrals-and-fubini-theorem',
      'mathematics/analysis/differential/jacobian-and-implicit-function-theorem',
      'mathematics/geometry/analytic/quadric-surfaces-and-canonical-equations',
    ],
    next: [
      'mathematics/analysis/integral/surface-integrals-stokes-and-divergence-theorems',
    ],
  },
  bg: {
    title: 'Тройни интеграли, цилиндрични и сферични координати',
    history: String.raw`Как намираме масата на планета с променлива плътност, инерчния момент на цилиндър или обема между конус и сфера? Докато [[mathematics/analysis/integral/double-integrals-and-fubini-theorem|двойните интеграли]] сумират върху плоски области, **тройният интеграл** $\iiint_V f(x,y,z)\,dV$ сумира по тримерно тяло. През **$1773$ г.** **Жозеф-Луи Лагранж** показва, че в декартови координати границите на кълбо или цилиндър водят до тежки квадратни корени, но преминаването към **цилиндрични** или **сферични координати** с помощта на [[mathematics/analysis/differential/jacobian-and-implicit-function-theorem|якобиана]] превръща кръглите тела в обикновени правоъгълни кутии.`,
    notation: [
      {
        symbol: String.raw`\iiint_V f(x,y,z)\,dV`,
        meaning: String.raw`**Троен интеграл** на функция $f$ върху тримерна област $V \subset \mathbb{R}^3$ (при $f \equiv 1$ дава обема на $V$).`,
      },
      {
        symbol: String.raw`(r, \varphi, z),\quad dV = r\,dr\,d\varphi\,dz`,
        meaning: String.raw`**Цилиндрични координати**: $x = r\cos\varphi$, $y = r\sin\varphi$, $z = z$ с якобиан $|J| = r$.`,
      },
      {
        symbol: String.raw`(\rho, \theta, \varphi),\quad dV = \rho^2\sin\theta\,d\rho\,d\theta\,d\varphi`,
        meaning: String.raw`**Сферични координати**: разстояние $\rho \ge 0$, полярен (зенитен) ъгъл $\theta \in [0, \pi]$ от оста $Oz$ и азимут $\varphi \in [0, 2\pi]$.`,
      },
      {
        symbol: String.raw`|J| = \left|\det\frac{\partial(x,y,z)}{\partial(u,v,w)}\right|`,
        meaning: String.raw`**Модул на якобиана**: локалният коефициент, с който смяната на координати разтяга елементарния обем.`,
      },
    ],
    axiomsAndDefinitions: String.raw`Изборът на координатна система следва симетрията на тялото $V$ и вида на подинтегралната функция:`,
    axiomsList: [
      String.raw`**Теорема на Фубини в $\mathbb{R}^3$**: ако $V$ е ограничено отдолу и отгоре от $z_1(x,y) \le z \le z_2(x,y)$ над проекция $D$, то $\iiint_V f\,dV = \iint_D \left(\int_{z_1(x,y)}^{z_2(x,y)} f(x,y,z)\,dz\right) dx\,dy$.`,
      String.raw`**Цилиндрична симетрия**: подходяща за цилиндри, параболоиди и конуси, където участва изразът $x^2 + y^2 = r^2$.`,
      String.raw`**Сферична симетрия**: $x = \rho\sin\theta\cos\varphi$, $y = \rho\sin\theta\sin\varphi$, $z = \rho\cos\theta$, така че $x^2 + y^2 + z^2 = \rho^2$.`,
      String.raw`**Обща формула за смяна на променливи**: $\iiint_V f(x,y,z)\,dx\,dy\,dz = \iiint_{V^*} f(x(u,v,w),y,z)\,|J|\,du\,dv\,dw$.`,
    ],
    theorem: String.raw`**Теорема за сферичния якобиан**: При преминаване от декартови към сферични координати $x = \rho\sin\theta\cos\varphi$, $y = \rho\sin\theta\sin\varphi$, $z = \rho\cos\theta$ елементът на обема е $dV = \rho^2 \sin\theta\,d\rho\,d\theta\,d\varphi$, откъдето обемът на кълбо с радиус $R$ е $\frac{4}{3}\pi R^3$.`,
    proof: [
      {
        step: String.raw`Записваме $3\times 3$ матрицата на Якоби $J = \frac{\partial(x, y, z)}{\partial(\rho, \theta, \varphi)}$ от всички частни производни.`,
        formula: String.raw`J = \begin{pmatrix} \sin\theta\cos\varphi & \rho\cos\theta\cos\varphi & -\rho\sin\theta\sin\varphi \\ \sin\theta\sin\varphi & \rho\cos\theta\sin\varphi & \rho\sin\theta\cos\varphi \\ \cos\theta & -\rho\sin\theta & 0 \end{pmatrix}`,
        reason: String.raw`Всеки стълб е допирателният вектор по съответната координатна линия $\rho$, $\theta$ или $\varphi$.`,
      },
      {
        step: String.raw`Развиваме детерминантата по третия ред, където третият елемент е $0$.`,
        formula: String.raw`\det J = \cos\theta\begin{vmatrix} \rho\cos\theta\cos\varphi & -\rho\sin\theta\sin\varphi \\ \rho\cos\theta\sin\varphi & \rho\sin\theta\cos\varphi \end{vmatrix} + \rho\sin\theta\begin{vmatrix} \sin\theta\cos\varphi & -\rho\sin\theta\sin\varphi \\ \sin\theta\sin\varphi & \rho\sin\theta\cos\varphi \end{vmatrix}`,
        reason: String.raw`Изборът на ред с нула свежда $3\times 3$ детерминантата само до две $2\times 2$ детерминанти.`,
      },
      {
        step: String.raw`Опростяваме двете $2\times 2$ детерминанти чрез $\cos^2\varphi + \sin^2\varphi = 1$ и $\cos^2\theta + \sin^2\theta = 1$.`,
        formula: String.raw`\det J = \rho^2\sin\theta\cos^2\theta + \rho^2\sin^3\theta = \rho^2\sin\theta(\cos^2\theta + \sin^2\theta) = \rho^2\sin\theta`,
        reason: String.raw`Понеже $\rho \ge 0$ и $\theta \in [0, \pi] \implies \sin\theta \ge 0$, модулът на якобиана е точно $\rho^2\sin\theta$.`,
      },
      {
        step: String.raw`Интегрираме $dV$ върху кутията $0 \le \rho \le R$, $0 \le \theta \le \pi$, $0 \le \varphi \le 2\pi$.`,
        formula: String.raw`V = \int_0^{2\pi} d\varphi \int_0^{\pi} \sin\theta\,d\theta \int_0^R \rho^2\,d\rho = (2\pi)(2)\left(\frac{R^3}{3}\right) = \frac{4}{3}\pi R^3`,
        reason: String.raw`В сферични координати границите са константи и тройният интеграл се разделя на произведение от три елементарни едномерни интеграла.`,
      },
    ],
    keyProperties: [
      {
        title: 'Геометричен смисъл на сферичния куб',
        formula: String.raw`dV \approx (d\rho)(\rho\,d\theta)(\rho\sin\theta\,d\varphi)`,
        text: String.raw`Три взаимно перпендикулярни дъги с дължини $d\rho$, $\rho\,d\theta$ и $\rho\sin\theta\,d\varphi$ образуват безкрайно малка клетка с обем $\rho^2\sin\theta\,d\rho\,d\theta\,d\varphi$.`,
      },
      {
        title: 'Маса и център на тежестта',
        formula: String.raw`M = \iiint_V \delta\,dV,\qquad \bar{z} = \frac{1}{M}\iiint_V z\,\delta\,dV`,
        text: String.raw`При променлива плътност $\delta(x,y,z)$ тройният интеграл намира директно общата маса и координатите на центъра на масите.`,
      },
      {
        title: 'Цилиндричен якобиан',
        formula: String.raw`\frac{\partial(x,y,z)}{\partial(r,\varphi,z)} = r \implies dV = r\,dr\,d\varphi\,dz`,
        text: String.raw`Цилиндричните координати са полярни координати в равнината $Oxy$ плюс непроменената височина $z$.`,
      },
      {
        title: 'Сферичен конус (сектор)',
        formula: String.raw`0 \le \theta \le \alpha \implies V = \frac{2\pi}{3}R^3(1 - \cos\alpha)`,
        text: String.raw`Конусът $z = \sqrt{x^2+y^2}$ има просто уравнение $\theta = \frac{\pi}{4}$ в сферични координати, което улеснява обема на „сладоледен конус“.`,
      },
    ],
    examples: [
      String.raw`**Обем под параболоид в цилиндрични координати**: Намираме обема на тялото $x^2 + y^2 \le 4$, $0 \le z \le 4 - x^2 - y^2$. В цилиндрични координати $0 \le r \le 2$, $0 \le \varphi \le 2\pi$, $0 \le z \le 4 - r^2$: $V = \int_0^{2\pi} d\varphi \int_0^2 (4 - r^2) r\,dr = 2\pi\left[2r^2 - \frac{r^4}{4}\right]_0^2 = 2\pi(8 - 4) =$ **$8\pi$**.`,
      String.raw`**Интеграл в кълбо със сферични координати**: Изчисляваме $I = \iiint_{x^2+y^2+z^2 \le R^2} (x^2+y^2+z^2)\,dV$. Заместваме $x^2+y^2+z^2 = \rho^2$ и $dV = \rho^2\sin\theta\,d\rho\,d\theta\,d\varphi$: $I = 2\pi \cdot 2 \int_0^R \rho^4\,d\rho =$ **$\frac{4\pi R^5}{5}$**.`,
    ],
    exercises: [
      {
        question: String.raw`Изчисли обема на тялото, ограничено отдолу от конуса $z = \sqrt{x^2 + y^2}$ и отгоре от сферата $x^2 + y^2 + z^2 = R^2$.`,
        solution: String.raw`В сферични координати сферата е $\rho = R$, а конусът $z = r$ е $\rho\cos\theta = \rho\sin\theta \implies \theta = \frac{\pi}{4}$. Интегрираме за $0 \le \rho \le R$, $0 \le \theta \le \frac{\pi}{4}$, $0 \le \varphi \le 2\pi$: $V = 2\pi \cdot \frac{R^3}{3} \cdot [-\cos\theta]_0^{\pi/4} =$ **$\frac{2\pi R^3}{3}\left(1 - \frac{\sqrt{2}}{2}\right)$**.`,
      },
      {
        question: String.raw`Изчисли в цилиндрични координати $\iiint_V z\,dV$, където $V$ е цилиндърът $x^2 + y^2 \le 9$, $0 \le z \le 4$.`,
        solution: String.raw`Границите са $0 \le r \le 3$, $0 \le \varphi \le 2\pi$, $0 \le z \le 4$. Интегралът се разделя: $\left(\int_0^{2\pi} d\varphi\right)\left(\int_0^3 r\,dr\right)\left(\int_0^4 z\,dz\right) = (2\pi)\left(\frac{9}{2}\right)(8) =$ **$72\pi$**.`,
      },
    ],
  },
  en: {
    title: 'Triple Integrals, Cylindrical & Spherical Coordinates',
    history: String.raw`How do we compute the mass of a planet with variable density, the moment of inertia of a cylinder, or the volume inside a sphere and above a cone? Whereas [[mathematics/analysis/integral/double-integrals-and-fubini-theorem|double integrals]] sum over 2D regions, the **triple integral** $\iiint_V f(x,y,z)\,dV$ integrates across 3D solids. In **$1773$**, **Joseph-Louis Lagrange** showed that Cartesian bounds on spheres and cylinders create tangled square roots, while switching to **cylindrical** or **spherical coordinates** via the [[mathematics/analysis/differential/jacobian-and-implicit-function-theorem|Jacobian]] turns curved solids into simple coordinate boxes.`,
    notation: [
      {
        symbol: String.raw`\iiint_V f(x,y,z)\,dV`,
        meaning: String.raw`**Triple integral** of $f$ over a 3D solid $V \subset \mathbb{R}^3$ (when $f \equiv 1$, it equals the volume of $V$).`,
      },
      {
        symbol: String.raw`(r, \varphi, z),\quad dV = r\,dr\,d\varphi\,dz`,
        meaning: String.raw`**Cylindrical coordinates**: $x = r\cos\varphi$, $y = r\sin\varphi$, $z = z$ with Jacobian $|J| = r$.`,
      },
      {
        symbol: String.raw`(\rho, \theta, \varphi),\quad dV = \rho^2\sin\theta\,d\rho\,d\theta\,d\varphi`,
        meaning: String.raw`**Spherical coordinates**: radius $\rho \ge 0$, polar angle $\theta \in [0, \pi]$ from $+z$, and azimuth $\varphi \in [0, 2\pi]$.`,
      },
      {
        symbol: String.raw`|J| = \left|\det\frac{\partial(x,y,z)}{\partial(u,v,w)}\right|`,
        meaning: String.raw`**Jacobian magnitude**: the local volume scaling factor of a 3D coordinate transformation.`,
      },
    ],
    axiomsAndDefinitions: String.raw`Choosing coordinates should match both the symmetry of the solid $V$ and the algebraic structure of the integrand:`,
    axiomsList: [
      String.raw`**3D Fubini Theorem**: if $z_1(x,y) \le z \le z_2(x,y)$ over a shadow $D$, then $\iiint_V f\,dV = \iint_D \left(\int_{z_1(x,y)}^{z_2(x,y)} f(x,y,z)\,dz\right) dx\,dy$.`,
      String.raw`**Cylindrical symmetry**: ideal for cylinders, paraboloids, and cones featuring $x^2 + y^2 = r^2$.`,
      String.raw`**Spherical symmetry**: $x = \rho\sin\theta\cos\varphi$, $y = \rho\sin\theta\sin\varphi$, $z = \rho\cos\theta$, simplifying $x^2 + y^2 + z^2 = \rho^2$.`,
      String.raw`**3D Change of Variables**: $\iiint_V f(x,y,z)\,dx\,dy\,dz = \iiint_{V^*} f(x(u,v,w),y,z)\,|J|\,du\,dv\,dw$.`,
    ],
    theorem: String.raw`**Spherical Jacobian Theorem**: Under $x = \rho\sin\theta\cos\varphi$, $y = \rho\sin\theta\sin\varphi$, $z = \rho\cos\theta$, the volume element is $dV = \rho^2\sin\theta\,d\rho\,d\theta\,d\varphi$, which immediately yields the ball volume $\frac{4}{3}\pi R^3$.`,
    proof: [
      {
        step: String.raw`Assemble the $3\times 3$ Jacobian matrix $J = \frac{\partial(x, y, z)}{\partial(\rho, \theta, \varphi)}$ of partial derivatives.`,
        formula: String.raw`J = \begin{pmatrix} \sin\theta\cos\varphi & \rho\cos\theta\cos\varphi & -\rho\sin\theta\sin\varphi \\ \sin\theta\sin\varphi & \rho\cos\theta\sin\varphi & \rho\sin\theta\cos\varphi \\ \cos\theta & -\rho\sin\theta & 0 \end{pmatrix}`,
        reason: String.raw`Each column is the tangent vector along one spherical coordinate curve ($\rho$, $\theta$, or $\varphi$).`,
      },
      {
        step: String.raw`Expand the determinant along row 3, taking advantage of its zero entry.`,
        formula: String.raw`\det J = \cos\theta\begin{vmatrix} \rho\cos\theta\cos\varphi & -\rho\sin\theta\sin\varphi \\ \rho\cos\theta\sin\varphi & \rho\sin\theta\cos\varphi \end{vmatrix} + \rho\sin\theta\begin{vmatrix} \sin\theta\cos\varphi & -\rho\sin\theta\sin\varphi \\ \sin\theta\sin\varphi & \rho\sin\theta\cos\varphi \end{vmatrix}`,
        reason: String.raw`Expanding along a row with a zero reduces the $3\times 3$ determinant to just two $2\times 2$ blocks.`,
      },
      {
        step: String.raw`Simplify both $2\times 2$ determinants using $\cos^2\varphi + \sin^2\varphi = 1$ and $\cos^2\theta + \sin^2\theta = 1$.`,
        formula: String.raw`\det J = \rho^2\sin\theta\cos^2\theta + \rho^2\sin^3\theta = \rho^2\sin\theta(\cos^2\theta + \sin^2\theta) = \rho^2\sin\theta`,
        reason: String.raw`Since $\rho \ge 0$ and $\theta \in [0, \pi] \implies \sin\theta \ge 0$, the absolute Jacobian is exactly $\rho^2\sin\theta$.`,
      },
      {
        step: String.raw`Integrate $dV$ over the spherical box $0 \le \rho \le R$, $0 \le \theta \le \pi$, $0 \le \varphi \le 2\pi$.`,
        formula: String.raw`V = \int_0^{2\pi} d\varphi \int_0^{\pi} \sin\theta\,d\theta \int_0^R \rho^2\,d\rho = (2\pi)(2)\left(\frac{R^3}{3}\right) = \frac{4}{3}\pi R^3`,
        reason: String.raw`Constant limits factor the triple integral into the product of three elementary 1D integrals.`,
      },
    ],
    keyProperties: [
      {
        title: 'Geometric Spherical Volume Cell',
        formula: String.raw`dV \approx (d\rho)(\rho\,d\theta)(\rho\sin\theta\,d\varphi)`,
        text: String.raw`Three orthogonal arcs of lengths $d\rho$, $\rho\,d\theta$, and $\rho\sin\theta\,d\varphi$ span a tiny curved box of volume $\rho^2\sin\theta\,d\rho\,d\theta\,d\varphi$.`,
      },
      {
        title: 'Mass & Center of Mass',
        formula: String.raw`M = \iiint_V \delta\,dV,\qquad \bar{z} = \frac{1}{M}\iiint_V z\,\delta\,dV`,
        text: String.raw`Integrating density $\delta(x,y,z)$ gives total mass, while weighted averages locate the center of mass.`,
      },
      {
        title: 'Cylindrical Volume Element',
        formula: String.raw`\frac{\partial(x,y,z)}{\partial(r,\varphi,z)} = r \implies dV = r\,dr\,d\varphi\,dz`,
        text: String.raw`Cylindrical coordinates pair planar polar coordinates $(r, \varphi)$ with the unchanged height $z$.`,
      },
      {
        title: 'Spherical Cone Sector',
        formula: String.raw`0 \le \theta \le \alpha \implies V = \frac{2\pi}{3}R^3(1 - \cos\alpha)`,
        text: String.raw`The cone $z = \sqrt{x^2+y^2}$ becomes the constant angle $\theta = \frac{\pi}{4}$, making ice-cream-cone volumes effortless.`,
      },
    ],
    examples: [
      String.raw`**Paraboloid volume in cylindrical coordinates**: Find the volume of $x^2 + y^2 \le 4$, $0 \le z \le 4 - x^2 - y^2$. In cylindrical coordinates $0 \le r \le 2$, $0 \le \varphi \le 2\pi$, $0 \le z \le 4 - r^2$: $V = \int_0^{2\pi} d\varphi \int_0^2 (4 - r^2) r\,dr = 2\pi\left[2r^2 - \frac{r^4}{4}\right]_0^2 = 2\pi(8 - 4) =$ **$8\pi$**.`,
      String.raw`**Ball integral in spherical coordinates**: Evaluate $I = \iiint_{x^2+y^2+z^2 \le R^2} (x^2+y^2+z^2)\,dV$. Substituting $\rho^2$ and $dV = \rho^2\sin\theta\,d\rho\,d\theta\,d\varphi$ yields $I = 2\pi \cdot 2 \int_0^R \rho^4\,d\rho =$ **$\frac{4\pi R^5}{5}$**.`,
    ],
    exercises: [
      {
        question: String.raw`Compute the volume bounded below by the cone $z = \sqrt{x^2 + y^2}$ and above by the sphere $x^2 + y^2 + z^2 = R^2$.`,
        solution: String.raw`In spherical coordinates the sphere is $\rho = R$ and the cone $z = r$ is $\theta = \frac{\pi}{4}$. Integrating over $0 \le \rho \le R$, $0 \le \theta \le \frac{\pi}{4}$, $0 \le \varphi \le 2\pi$ gives $V = 2\pi \cdot \frac{R^3}{3} \cdot [-\cos\theta]_0^{\pi/4} =$ **$\frac{2\pi R^3}{3}\left(1 - \frac{\sqrt{2}}{2}\right)$**.`,
      },
      {
        question: String.raw`Evaluate $\iiint_V z\,dV$ in cylindrical coordinates over the cylinder $x^2 + y^2 \le 9$, $0 \le z \le 4$.`,
        solution: String.raw`With $0 \le r \le 3$, $0 \le \varphi \le 2\pi$, $0 \le z \le 4$, the integral factors as $\left(\int_0^{2\pi} d\varphi\right)\left(\int_0^3 r\,dr\right)\left(\int_0^4 z\,dz\right) = (2\pi)\left(\frac{9}{2}\right)(8) =$ **$72\pi$**.`,
      },
    ],
  },
  interactive: {
    type: 'triple-integral-coords-lab',
    title: {
      bg: 'Интерактивна лаборатория: цилиндрични и сферични координати и якобиан',
      en: 'Interactive Lab: Cylindrical & Spherical Triple Integrals',
    },
    intro: {
      bg: 'Изберете 3D тяло (цилиндър, параболоид, кълбо или сферичен конус) и променяйте радиуса R и височината/ъгъла, за да видите елемента на обема dV и точния троен интеграл.',
      en: 'Choose a 3D solid (cylinder, paraboloid, ball, or spherical cone) and vary radius R and height/cone angle to inspect its volume element dV and exact triple integral.',
    },
  },
};
