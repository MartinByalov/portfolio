// Lesson: Fourier Series and Harmonic Analysis (BG + EN, clear human explanations and complete step-by-step proofs)
export default {
  meta: {
    id: 'fourier-series-and-harmonics',
    order: 5,
    year: 1807,
    yearLabel: { bg: '1807 г.', en: '1807' },
    figure: { bg: 'Жозеф Фурие', en: 'Joseph Fourier' },
    timelineNote: {
      bg: 'Жозеф Фурие доказва, че всеки периодичен сигнал и температурно разпределение се разлага на безкрайна сума от чисти синусоиди.',
      en: 'Joseph Fourier shows that periodic signals and heat profiles decompose into infinite sums of pure sine and cosine harmonics.',
    },
    historyImage: {
      wikiTitle: 'Joseph_Fourier',
      caption: {
        bg: 'Жозеф Фурие (1768 - 1830), основоположник на хармоничния анализ и теорията на топлинните вълни',
        en: 'Joseph Fourier (1768 - 1830), founder of harmonic analysis and the analytical theory of heat',
      },
    },
    prerequisites: [
      'mathematics/geometry/trigonometry/trigonometric-identities',
      'mathematics/analysis/functions/infinite-series-and-convergence',
      'mathematics/analysis/integral/definite-integrals',
    ],
    next: [],
  },
  bg: {
    title: 'Редове на Фурие и хармоничен анализ',
    history: String.raw`Когато чуем един тон, изсвирен на цигулка и на пиано, височината му е една и съща, но тембърът е различен, защото звукът е смес от една основна вълна и множество по-бързи съпътстващи вълни (**хармоници**). През **1807 г.** френският математик и физик Жозеф Фурие изследва как се разпространява топлината в метален прът и стига до забележителен извод: всяка повтаряща се (периодична) функция, дори начупена правоъгълна или трионообразна вълна с резки скокове, може да се сглоби като [[mathematics/analysis/functions/infinite-series-and-convergence|безкрайна сума (ред)]] от гладки [[mathematics/geometry/trigonometry/sine-and-cosine|синуси и косинуси]]. Днес тази идея стои в основата на обработката на звук, компресията на музика и снимки (MP3, JPEG), радиовръзките и медицинската образна диагностика.`,
    notation: [
      {
        symbol: String.raw`2\pi`,
        meaning: String.raw`**Основният период** на разглежданите вълни: след всяко изместване с **$2\pi$** формата на функцията се повтаря точно ($f(x + 2\pi) = f(x)$), затова е достатъчно да я изучим в интервала $[-\pi, \pi]$.`,
      },
      {
        symbol: String.raw`\cos(nx)`,
        meaning: String.raw`**Косинусов $n$-ти хармоник**: чиста косинусова вълна, която прави точно **$n$ пълни трептения** в интервала $[-\pi, \pi]$. При по-големи $n$ вълната трепти по-бързо.`,
      },
      {
        symbol: String.raw`\sin(nx)`,
        meaning: String.raw`**Синусов $n$-ти хармоник**: чиста синусова вълна, която прави точно **$n$ пълни трептения** в интервала $[-\pi, \pi]$.`,
      },
      {
        symbol: String.raw`\frac{a_0}{2}`,
        meaning: String.raw`Постоянният (нулев) член на реда на Фурие, равен на **средната височина** на функцията $f(x)$ в интервала $[-\pi, \pi]$.`,
      },
      {
        symbol: String.raw`a_n`,
        meaning: String.raw`**Косинусовият коефициент на Фурие** за $n$-тата честота: показва с каква сила (амплитуда) участва вълната $\cos(nx)$.`,
      },
      {
        symbol: String.raw`b_n`,
        meaning: String.raw`**Синусовият коефициент на Фурие** за $n$-тата честота: показва с каква сила (амплитуда) участва вълната $\sin(nx)$.`,
      },
      {
        symbol: String.raw`\int_{-\pi}^{\pi} g(x)\,dx`,
        meaning: String.raw`[[mathematics/analysis/integral/definite-integrals|Определен интеграл]] върху един пълен период $[-\pi, \pi]$: намира ориентираното лице (площта над оста $Ox$ минус площта под нея) за един пълен цикъл на вълната.`,
      },
      {
        symbol: String.raw`S_N(x)`,
        meaning: String.raw`**$N$-тата частична сума** на реда на Фурие: приближението на сигнала $f(x)$, получено, като съберем постоянната средна стойност и първите **$N$** хармоника.`,
      },
    ],
    axiomsAndDefinitions: String.raw`**Редът на Фурие** записва една периодична функция $f(x)$ като сума от постоянна средна стойност и чисти синуси и косинуси: **$f(x) = \frac{a_0}{2} + \sum_{n=1}^{\infty} (a_n \cos(nx) + b_n \sin(nx))$**. Причината да можем лесно да намираме всяко число $a_n$ и $b_n$ поотделно се крие в следните **$4$ свойства**:`,
    axiomsList: [
      String.raw`**Средна стойност нула за един цял период**: всяка вълна $\sin(kx)$ или $\cos(kx)$ (при цяло $k \ge 1$) прекарва точно толкова площ над оста $Ox$, колкото и под нея в интервала $[-\pi, \pi]$, затова **$\int_{-\pi}^{\pi} \sin(kx)\,dx = 0$** и **$\int_{-\pi}^{\pi} \cos(kx)\,dx = 0$**.`,
      String.raw`**Взаимно погасяване на различни честоти (ортогоналност)**: ако умножим две вълни с **различни цели честоти** **$m \neq n$** (например $\sin(2x)\sin(3x)$ или $\cos(2x)\cos(5x)$) и интегрираме върху $[-\pi, \pi]$, положителните и отрицателните участъци се уравновесяват точно и интегралът е **$0$**. Същото важи винаги и за смесеното произведение $\sin(mx)\cos(nx)$ за всякакви $m$ и $n$.`,
      String.raw`**Усилване при съвпадаща честота**: единствено когато умножим една вълна сама по себе си ($\sin^2(mx)$ или $\cos^2(mx)$), резултатът е винаги неотрицателен и интегралът му върху $[-\pi, \pi]$ е точно равен на **$\pi$**.`,
      String.raw`**Симетрия по четност**: ако сигналът е **четен** ($f(-x) = f(x)$, симетричен спрямо оста $Oy$), участват само косинуси (**$b_n = 0$**). Ако сигналът е **нечетен** ($f(-x) = -f(x)$, като правоъгълната вълна), участват само синуси (**$a_n = 0$**).`,
    ],
    theorem: String.raw`**Теорема на Ойлер и Фурие за коефициентите**: ако периодичната функция $f(x)$ се представя чрез равномерно сходящ ред **$f(x) = \frac{a_0}{2} + \sum_{n=1}^{\infty} \big(a_n \cos(nx) + b_n \sin(nx)\big)$**, то всеки отделен коефициент се изчислява директно по формулите **$a_m = \frac{1}{\pi}\int_{-\pi}^{\pi} f(x)\cos(mx)\,dx$** и **$b_m = \frac{1}{\pi}\int_{-\pi}^{\pi} f(x)\sin(mx)\,dx$**.`,
    proof: [
      {
        step: String.raw`Искаме да извлечем един конкретен синусов коефициент $b_m$ (за избрано цяло $m \ge 1$). Умножаваме двете страни на реда по пробната вълна $\sin(mx)$ и интегрираме върху един пълен период $[-\pi, \pi]$.`,
        formula: String.raw`\int_{-\pi}^{\pi} f(x)\sin(mx)\,dx = \frac{a_0}{2}\int_{-\pi}^{\pi} \sin(mx)\,dx + \sum_{n=1}^{\infty} \left(a_n \int_{-\pi}^{\pi} \cos(nx)\sin(mx)\,dx + b_n \int_{-\pi}^{\pi} \sin(nx)\sin(mx)\,dx\right)`,
        reason: String.raw`Условието за равномерна сходимост гарантира, че можем да интегрираме безкрайната сума член по член, точно както интегрираме крайна сума.`,
      },
      {
        step: String.raw`Първият интеграл $\int_{-\pi}^{\pi} \sin(mx)\,dx$ е **$0$**, защото синусът има равни положителни и отрицателни полувълни. За смесените произведения използваме [[mathematics/geometry/trigonometry/trigonometric-identities|тригонометричните формули]] за превръщане на произведение в сбор.`,
        formula: String.raw`\cos(nx)\sin(mx) = \frac{1}{2}\big(\sin((m+n)x) + \sin((m-n)x)\big)`,
        reason: String.raw`В дясната страна стоят обикновени синуси с цели честоти. Интегралът на всеки от тях върху $[-\pi, \pi]$ е **$0$**, следователно всички членове с **$a_n$ отпадат напълно**.`,
      },
      {
        step: String.raw`По същия начин преобразуваме произведението $\sin(nx)\sin(mx)$ при различна честота **$n \neq m$**.`,
        formula: String.raw`\sin(nx)\sin(mx) = \frac{1}{2}\big(\cos((n - m)x) - \cos((n + m)x)\big)`,
        reason: String.raw`Тъй като $n \neq m$, и $n - m$, и $n + m$ са ненулеви цели числа. Интегралът на косинус с ненулева цяла честота върху $[-\pi, \pi]$ е **$0$**, затова отпадат и всички членове с **$b_n$ при $n \neq m$**.`,
      },
      {
        step: String.raw`От цялата безкрайна сума оцелява единствено членът с **$n = m$**. Пресмятаме неговия интеграл чрез формулата $\sin^2(mx) = \frac{1 - \cos(2mx)}{2}$.`,
        formula: String.raw`\int_{-\pi}^{\pi} \sin^2(mx)\,dx = \int_{-\pi}^{\pi} \frac{1}{2}\,dx - \frac{1}{2}\int_{-\pi}^{\pi} \cos(2mx)\,dx = \frac{1}{2} \cdot 2\pi - 0 = \pi`,
        reason: String.raw`Интегралът на константата $\frac{1}{2}$ върху интервал с дължина $2\pi$ е **$\pi$**, а интегралът на $\cos(2mx)$ отново е **$0$**. Така в дясната страна остава просто **$b_m \cdot \pi$**.`,
      },
      {
        step: String.raw`Разделяме двете страни на равенството $\int_{-\pi}^{\pi} f(x)\sin(mx)\,dx = b_m \cdot \pi$ на **$\pi$**. По същия начин, ако в стъпка **$1$** умножим по $\cos(mx)$, получаваме формулата за **$a_m$**.`,
        formula: String.raw`b_m = \frac{1}{\pi}\int_{-\pi}^{\pi} f(x)\sin(mx)\,dx, \qquad a_m = \frac{1}{\pi}\int_{-\pi}^{\pi} f(x)\cos(mx)\,dx`,
        reason: String.raw`Умножаването по избрана хармоника и интегрирането върху периода действа като **честотен филтър**: запазва единствено търсената честота $m$ и нулира всички останали.`,
      },
    ],
    keyProperties: [
      {
        title: 'Правоъгълна вълна (само нечетни хармоници)',
        formula: String.raw`s(x) = \frac{4}{\pi}\left(\sin x + \frac{\sin 3x}{3} + \frac{\sin 5x}{5} + \cdots\right)`,
        text: String.raw`**Правоъгълната вълна**, която приема стойност **$+1$** в $(0, \pi)$ и **$-1$** в $(-\pi, 0)$, се сглобява само от нечетни синуси с амплитуди **$\frac{4}{\pi k}$**. Всяка нова хармоника прави ъглите по-остри, а хоризонталните участъци, по-равни.`,
      },
      {
        title: 'Явление на Гибс около рязък скок',
        formula: String.raw`\max S_N(x) \approx 1.0895 \quad (\text{около } 9\% \text{ прехвърляне})`,
        text: String.raw`Близо до рязък скок частичните суми на Фурие винаги образуват малко връхче, което надвишава скока с около **$9\%$**. Колкото повече хармоници добавяме, толкова по-тясно става това връхче, но височината му не изчезва.`,
      },
      {
        title: 'Гладкост и бързина на затихване',
        formula: String.raw`\text{вълна със скок} \sim \frac{1}{n}, \qquad \text{триъгълна вълна} \sim \frac{1}{n^2}`,
        text: String.raw`Колкото по-гладък е един сигнал, толкова по-бързо намаляват коефициентите му при високите честоти (от $\frac{1}{n}$ към **$\frac{1}{n^2}$**) и толкова по-малко хармоници стигат за точно възпроизвеждане.`,
      },
      {
        title: 'Запазване на енергията (тъждество на Парсевал)',
        formula: String.raw`\frac{1}{\pi}\int_{-\pi}^{\pi} |f(x)|^2\,dx = \frac{a_0^2}{2} + \sum_{n=1}^{\infty}(a_n^2 + b_n^2)`,
        text: String.raw`**Общата енергия** на вълната, измерена във времето (вляво), е точно равна на сбора от енергиите на отделните ѝ **честотни съставки** (вдясно).`,
      },
    ],
    examples: [
      String.raw`За правоъгълната вълна ($f(x) = 1$ за $0 < x < \pi$ и $f(x) = -1$ за $-\pi < x < 0$) функцията е нечетна, затова всички **$a_n = 0$**. За $b_n$ пресмятаме $b_n = \frac{2}{\pi}\int_0^{\pi} 1 \cdot \sin(nx)\,dx = \frac{2}{\pi}\left[-\frac{\cos(nx)}{n}\right]_0^{\pi} = \frac{2(1 - (-1)^n)}{\pi n}$. За четни $n$ това дава **$0$**, а за нечетни $n$ дава **$\frac{4}{\pi n}$**.`,
      String.raw`Ако в реда на правоъгълната вълна $1 = \frac{4}{\pi}\left(\sin x + \frac{\sin 3x}{3} + \frac{\sin 5x}{5} + \cdots\right)$ заместим **$x = \frac{\pi}{2}$** (където $\sin\frac{\pi}{2} = 1$, $\sin\frac{3\pi}{2} = -1$, $\sin\frac{5\pi}{2} = 1$), получаваме прочутия ред на Лайбниц: **$\frac{\pi}{4} = 1 - \frac{1}{3} + \frac{1}{5} - \frac{1}{7} + \cdots$**.`,
    ],
    exercises: [
      {
        question: String.raw`Определи без интегриране стойностите на коефициентите **$a_0$** и **$a_n$** ($n \ge 1$) за функцията $f(x) = x$ в интервала $(-\pi, \pi)$.`,
        solution: String.raw`Функцията $f(x) = x$ е **нечетна** ($f(-x) = -x = -f(x)$), а $\cos(nx)$ е **четна**. Произведението $x\cos(nx)$ е нечетна функция, чиито площи в $[-\pi, 0]$ и $[0, \pi]$ са равни по големина и противоположни по знак. Затова интегралът им е нула и получаваме **$a_0 = 0$** и **$a_n = 0$** за всяко $n \ge 1$.`,
      },
      {
        question: String.raw`Пресметни първия синусов коефициент **$b_1$** за трионообразната вълна $f(x) = x$ в $(-\pi, \pi)$.`,
        solution: String.raw`Понеже $x\sin x$ е четна функция, имаме $b_1 = \frac{1}{\pi}\int_{-\pi}^{\pi} x\sin x\,dx = \frac{2}{\pi}\int_0^{\pi} x\sin x\,dx$. Прилагаме [[mathematics/analysis/integral/indefinite-integrals-and-techniques|интегриране по части]] с $u = x$, $v' = \sin x$ ($u' = 1$, $v = -\cos x$): $\int_0^{\pi} x\sin x\,dx = [-x\cos x]_0^{\pi} + \int_0^{\pi} \cos x\,dx = (\pi - 0) + [\sin x]_0^{\pi} = \pi$. Умножаваме по $\frac{2}{\pi}$ и получаваме **$b_1 = 2$**.`,
      },
    ],
  },
  en: {
    title: 'Fourier Series and Harmonic Analysis',
    history: String.raw`When a violin and a piano play the exact same musical note, the pitch matches, yet the sound quality differs because each instrument mixes one fundamental wave with different strengths of faster accompanying waves (**harmonics**). In **1807**, the French mathematician and physicist Joseph Fourier studied heat flow in a metal bar and reached a sweeping conclusion: any repeating (periodic) wave, even a jagged square or sawtooth wave with abrupt jumps, can be assembled as an [[mathematics/analysis/functions/infinite-series-and-convergence|infinite series]] of smooth [[mathematics/geometry/trigonometry/sine-and-cosine|sines and cosines]]. Today this idea drives audio engineering, music and image compression (MP3, JPEG), radio signals, and medical imaging.`,
    notation: [
      {
        symbol: String.raw`2\pi`,
        meaning: String.raw`The **fundamental period** of our waves: shifting by **$2\pi$** repeats the exact same shape ($f(x + 2\pi) = f(x)$), so studying one interval $[-\pi, \pi]$ captures the whole function.`,
      },
      {
        symbol: String.raw`\cos(nx)`,
        meaning: String.raw`**$n$-th cosine harmonic**: a pure cosine wave completing exactly **$n$ full cycles** across $[-\pi, \pi]$. Larger $n$ means a faster oscillation.`,
      },
      {
        symbol: String.raw`\sin(nx)`,
        meaning: String.raw`**$n$-th sine harmonic**: a pure sine wave completing exactly **$n$ full cycles** across $[-\pi, \pi]$.`,
      },
      {
        symbol: String.raw`\frac{a_0}{2}`,
        meaning: String.raw`The constant (zero-frequency) term of a Fourier series, equal to the **average height** of $f(x)$ over $[-\pi, \pi]$.`,
      },
      {
        symbol: String.raw`a_n`,
        meaning: String.raw`**Cosine Fourier coefficient** at frequency $n$: measures the amplitude of $\cos(nx)$ inside $f(x)$.`,
      },
      {
        symbol: String.raw`b_n`,
        meaning: String.raw`**Sine Fourier coefficient** at frequency $n$: measures the amplitude of $\sin(nx)$ inside $f(x)$.`,
      },
      {
        symbol: String.raw`\int_{-\pi}^{\pi} g(x)\,dx`,
        meaning: String.raw`[[mathematics/analysis/integral/definite-integrals|Definite integral]] over one full period $[-\pi, \pi]$: calculates the signed area (area above the $x$-axis minus area below it) over one complete cycle.`,
      },
      {
        symbol: String.raw`S_N(x)`,
        meaning: String.raw`The **$N$-th partial Fourier sum**: the approximation obtained by adding the constant average and the first **$N$** harmonics.`,
      },
    ],
    axiomsAndDefinitions: String.raw`A **Fourier series** expresses a periodic function $f(x)$ as a constant average plus pure sines and cosines: **$f(x) = \frac{a_0}{2} + \sum_{n=1}^{\infty} (a_n \cos(nx) + b_n \sin(nx))$**. Finding each coefficient $a_n$ and $b_n$ individually relies on **$4$ properties**:`,
    axiomsList: [
      String.raw`**Zero average over a full period**: every pure wave $\sin(kx)$ or $\cos(kx)$ (for integer $k \ge 1$) spends equal area above and below the $x$-axis on $[-\pi, \pi]$, so **$\int_{-\pi}^{\pi} \sin(kx)\,dx = 0$** and **$\int_{-\pi}^{\pi} \cos(kx)\,dx = 0$**.`,
      String.raw`**Distinct frequencies cancel out (orthogonality)**: multiplying two waves of **different integer frequencies** **$m \neq n$** (such as $\sin(2x)\sin(3x)$ or $\cos(2x)\cos(5x)$) and integrating over $[-\pi, \pi]$ always gives **$0$**, because positive and negative lobes balance exactly. The same holds for every mixed product $\sin(mx)\cos(nx)$.`,
      String.raw`**Matching frequencies reinforce**: only when a wave multiplies itself ($\sin^2(mx)$ or $\cos^2(mx)$) is the product nonnegative everywhere, yielding the exact nonzero integral **$\pi$** over $[-\pi, \pi]$.`,
      String.raw`**Even/odd symmetry**: an **even signal** ($f(-x) = f(x)$, symmetric across the $y$-axis) uses cosines only (**$b_n = 0$**). An **odd signal** ($f(-x) = -f(x)$, like the square wave) uses sines only (**$a_n = 0$**).`,
    ],
    theorem: String.raw`**Euler-Fourier Coefficient Theorem**: if a periodic function $f(x)$ equals a uniformly convergent series **$f(x) = \frac{a_0}{2} + \sum_{n=1}^{\infty} \big(a_n \cos(nx) + b_n \sin(nx)\big)$**, then every coefficient is determined directly by **$a_m = \frac{1}{\pi}\int_{-\pi}^{\pi} f(x)\cos(mx)\,dx$** and **$b_m = \frac{1}{\pi}\int_{-\pi}^{\pi} f(x)\sin(mx)\,dx$**.`,
    proof: [
      {
        step: String.raw`To isolate one specific sine coefficient $b_m$ (for a chosen integer $m \ge 1$), multiply both sides of the series by the test wave $\sin(mx)$ and integrate over $[-\pi, \pi]$.`,
        formula: String.raw`\int_{-\pi}^{\pi} f(x)\sin(mx)\,dx = \frac{a_0}{2}\int_{-\pi}^{\pi} \sin(mx)\,dx + \sum_{n=1}^{\infty} \left(a_n \int_{-\pi}^{\pi} \cos(nx)\sin(mx)\,dx + b_n \int_{-\pi}^{\pi} \sin(nx)\sin(mx)\,dx\right)`,
        reason: String.raw`Uniform convergence guarantees that we may integrate the infinite sum term by term, just like a finite sum.`,
      },
      {
        step: String.raw`The leading integral $\int_{-\pi}^{\pi} \sin(mx)\,dx$ equals **$0$**. For the mixed cosine-sine terms, apply the product-to-sum [[mathematics/geometry/trigonometry/trigonometric-identities|trigonometric identity]].`,
        formula: String.raw`\cos(nx)\sin(mx) = \frac{1}{2}\big(\sin((m+n)x) + \sin((m-n)x)\big)`,
        reason: String.raw`The right-hand side consists of pure integer-frequency sines, each integrating to **$0$** over $[-\pi, \pi]$. Thus **every $a_n$ term vanishes completely**.`,
      },
      {
        step: String.raw`Rewrite the sine-sine product $\sin(nx)\sin(mx)$ for every frequency **$n \neq m$** using its product-to-sum identity.`,
        formula: String.raw`\sin(nx)\sin(mx) = \frac{1}{2}\big(\cos((n - m)x) - \cos((n + m)x)\big)`,
        reason: String.raw`Because $n \neq m$, both $n - m$ and $n + m$ are nonzero integers, so both cosines integrate to **$0$** over $[-\pi, \pi]$. Every **$b_n$ term with $n \neq m$** disappears as well.`,
      },
      {
        step: String.raw`Only the single matching term **$n = m$** survives. Evaluate its integral using the half-angle identity $\sin^2(mx) = \frac{1 - \cos(2mx)}{2}$.`,
        formula: String.raw`\int_{-\pi}^{\pi} \sin^2(mx)\,dx = \int_{-\pi}^{\pi} \frac{1}{2}\,dx - \frac{1}{2}\int_{-\pi}^{\pi} \cos(2mx)\,dx = \frac{1}{2} \cdot 2\pi - 0 = \pi`,
        reason: String.raw`Integrating the constant $\frac{1}{2}$ across an interval of length $2\pi$ gives **$\pi$**, while $\cos(2mx)$ integrates to **$0$**. The entire right-hand side collapses to **$b_m \cdot \pi$**.`,
      },
      {
        step: String.raw`Divide both sides of $\int_{-\pi}^{\pi} f(x)\sin(mx)\,dx = b_m \cdot \pi$ by **$\pi$**. Multiplying by $\cos(mx)$ in Step **$1$** produces **$a_m$** by the exact same steps.`,
        formula: String.raw`b_m = \frac{1}{\pi}\int_{-\pi}^{\pi} f(x)\sin(mx)\,dx, \qquad a_m = \frac{1}{\pi}\int_{-\pi}^{\pi} f(x)\cos(mx)\,dx`,
        reason: String.raw`Multiplying by a target harmonic and integrating over one period acts as a **frequency filter**, isolating only frequency $m$ while canceling all others.`,
      },
    ],
    keyProperties: [
      {
        title: 'Square wave (odd harmonics only)',
        formula: String.raw`s(x) = \frac{4}{\pi}\left(\sin x + \frac{\sin 3x}{3} + \frac{\sin 5x}{5} + \cdots\right)`,
        text: String.raw`The **square wave** (**$+1$** on $(0, \pi)$ and **$-1$** on $(-\pi, 0)$) is built solely from odd sines with amplitudes **$\frac{4}{\pi k}$**. Each added harmonic sharpens the jumps and flattens the tops.`,
      },
      {
        title: 'Gibbs phenomenon near a jump',
        formula: String.raw`\max S_N(x) \approx 1.0895 \quad (\text{about } 9\% \text{ overshoot})`,
        text: String.raw`Next to a sharp jump, partial sums always display a small spike overshooting the jump by about **$9\%$**. Adding more harmonics makes the spike narrower, though its height persists.`,
      },
      {
        title: 'Smoothness controls decay rate',
        formula: String.raw`\text{jump wave} \sim \frac{1}{n}, \qquad \text{triangle wave} \sim \frac{1}{n^2}`,
        text: String.raw`The smoother a periodic wave is, the faster its high-frequency coefficients shrink (from $\frac{1}{n}$ to **$\frac{1}{n^2}$**) and the fewer harmonics are needed for an accurate match.`,
      },
      {
        title: 'Energy conservation (Parseval’s identity)',
        formula: String.raw`\frac{1}{\pi}\int_{-\pi}^{\pi} |f(x)|^2\,dx = \frac{a_0^2}{2} + \sum_{n=1}^{\infty}(a_n^2 + b_n^2)`,
        text: String.raw`The **total energy** of the wave measured in time (left) equals the sum of energies carried by its individual **frequency components** (right).`,
      },
    ],
    examples: [
      String.raw`For the square wave ($f(x) = 1$ on $(0, \pi)$ and $-1$ on $(-\pi, 0)$), odd symmetry gives **$a_n = 0$**. Then $b_n = \frac{2}{\pi}\int_0^{\pi} \sin(nx)\,dx = \frac{2}{\pi}\left[-\frac{\cos(nx)}{n}\right]_0^{\pi} = \frac{2(1 - (-1)^n)}{\pi n}$, which equals **$0$** for even $n$ and **$\frac{4}{\pi n}$** for odd $n$.`,
      String.raw`Setting **$x = \frac{\pi}{2}$** in the square-wave series $1 = \frac{4}{\pi}\left(\sin x + \frac{\sin 3x}{3} + \frac{\sin 5x}{5} + \cdots\right)$ yields Leibniz’s formula **$\frac{\pi}{4} = 1 - \frac{1}{3} + \frac{1}{5} - \frac{1}{7} + \cdots$**.`,
    ],
    exercises: [
      {
        question: String.raw`Determine **$a_0$** and **$a_n$** ($n \ge 1$) for $f(x) = x$ on $(-\pi, \pi)$ without computing an antiderivative.`,
        solution: String.raw`Since $f(x) = x$ is **odd** and $\cos(nx)$ is **even**, their product $x\cos(nx)$ is odd. Its areas on $[-\pi, 0]$ and $[0, \pi]$ are equal in size and opposite in sign, so the integral over $[-\pi, \pi]$ is zero: **$a_0 = 0$** and **$a_n = 0$** for all $n \ge 1$.`,
      },
      {
        question: String.raw`Compute the first sine coefficient **$b_1$** for the sawtooth wave $f(x) = x$ on $(-\pi, \pi)$.`,
        solution: String.raw`Because $x\sin x$ is even, $b_1 = \frac{1}{\pi}\int_{-\pi}^{\pi} x\sin x\,dx = \frac{2}{\pi}\int_0^{\pi} x\sin x\,dx$. [[mathematics/analysis/integral/indefinite-integrals-and-techniques|Integrating by parts]] with $u = x$, $v' = \sin x$ ($u' = 1$, $v = -\cos x$) gives $\int_0^{\pi} x\sin x\,dx = [-x\cos x]_0^{\pi} + \int_0^{\pi} \cos x\,dx = \pi + 0 = \pi$. Multiplying by $\frac{2}{\pi}$ gives **$b_1 = 2$**.`,
      },
    ],
  },
  interactive: {
    type: 'fourier-anim-lab',
    title: {
      bg: 'Въртящи се епицикли и жив синтез на Фурие',
      en: 'Rotating epicycles and live Fourier wave synthesis',
    },
    intro: {
      bg: String.raw`Гледай в реално време как верига от въртящи се окръжности (хармоници) изчертава правоъгълна, трионообразна или триъгълна вълна. Увеличавай броя хармоници $N$, за да видиш как вълната се избистря и се появява явлението на Гибс.`,
      en: String.raw`Watch in real time as a chain of rotating circles (harmonics) traces a square, sawtooth, or triangle wave. Increase the harmonic count $N$ to sharpen the corners and observe the Gibbs overshoot.`,
    },
  },
};
