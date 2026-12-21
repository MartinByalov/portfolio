// Lesson: Covariance, Pearson Correlation & Linear Regression (BG + EN)
export default {
  meta: {
    id: 'covariance-correlation-and-linear-regression',
    order: 5.8,
    year: 1895,
    yearLabel: { bg: '1895 г.', en: '1895' },
    figure: { bg: 'Карл Пиърсън', en: 'Karl Pearson' },
    timelineNote: {
      bg: 'Карл Пиърсън формулира коефициента на линейна корелация r и свързва ковариацията с метода на най-малките квадрати в модерната математическа статистика.',
      en: 'Karl Pearson formalizes the linear correlation coefficient r and unifies covariance with least-squares linear regression in modern statistics.',
    },
    historyImage: {
      wikiTitle: 'Karl_Pearson',
      caption: {
        bg: 'Карл Пиърсън (1857 - 1936), основоположник на математическата статистика и корелационния анализ',
        en: 'Karl Pearson (1857 - 1936), founder of mathematical statistics and correlation analysis',
      },
    },
    prerequisites: [
      'mathematics/combinatorics/probability/descriptive-statistics-charts-and-averages',
      'mathematics/combinatorics/probability/random-variables-and-binomial-distribution',
      'mathematics/algebra/linear/matrices/least-squares-and-orthogonal-projection',
    ],
    next: [
      'mathematics/combinatorics/probability/confidence-intervals-and-hypothesis-testing',
    ],
  },
  bg: {
    title: 'Ковариация, корелация на Пиърсън и линейна регресия',
    history: String.raw`Когато измерваме две величини едновременно (например ръст на родители и деца, учебни часове и изпитен резултат, температура и потребление на ток), как измерваме силата на линейната връзка между тях и как намираме „най-добрата права“ през облака от данни? През **$1895$ г.** британският статистик **Карл Пиърсън** (развивайки идеите на Франсис Галтон) въвежда нормираната **корелация $r \in [-1, 1]$** чрез **ковариацията** и стандартните отклонения. Заедно с [[mathematics/algebra/linear/matrices/least-squares-and-orthogonal-projection|метода на най-малките квадрати]] тези понятия образуват основата на регресионния анализ и машинното обучение.`,
    notation: [
      {
        symbol: String.raw`\operatorname{Cov}(X, Y) = \mathbb{E}[(X - \mu_X)(Y - \mu_Y)]`,
        meaning: String.raw`**Ковариация**: средното произведение на отклоненията от средните стойности (зависи от мерните единици).`,
      },
      {
        symbol: String.raw`\rho_{X,Y} = \frac{\operatorname{Cov}(X, Y)}{\sigma_X \sigma_Y}`,
        meaning: String.raw`**Коефициент на корелация на Пиърсън** (извадков $r$): безразмерна мярка в $[-1, 1]$ за силата и посоката на линейната зависимост.`,
      },
      {
        symbol: String.raw`\hat{y} = a + bx`,
        meaning: String.raw`**Регресионна права** по метода на най-малките квадрати, минимизираща сумата на квадратите на остатъците $\sum (y_i - \hat{y}_i)^2$.`,
      },
      {
        symbol: String.raw`R^2 = r^2 \in [0, 1]`,
        meaning: String.raw`**Коефициент на детерминация**: делът от дисперсията на $Y$, обяснен от линейната зависимост с $X$.`,
      },
    ],
    axiomsAndDefinitions: String.raw`Ковариацията действа като скаларно произведение върху центрираните случайни величини, откъдето произлизат всички свойства на корелацията и регресията:`,
    axiomsList: [
      String.raw`**Работна формула за ковариация**: $\operatorname{Cov}(X, Y) = \mathbb{E}[XY] - \mathbb{E}[X]\mathbb{E}[Y]$, а при независими $X$ и $Y$ важи $\operatorname{Cov}(X, Y) = 0$.`,
      String.raw`**Дисперсия на сума**: $\operatorname{Var}(X + Y) = \operatorname{Var}(X) + \operatorname{Var}(Y) + 2\operatorname{Cov}(X, Y)$.`,
      String.raw`**Коефициенти на линейната регресия**: наклонът е $b = \frac{\operatorname{Cov}(X, Y)}{\operatorname{Var}(X)} = r\frac{s_y}{s_x}$, а свободният член е $a = \bar{y} - b\bar{x}$.`,
      String.raw`**Корелация не означава причинност (и не лови нелинейност)**: $r = 0$ не гарантира независимост (напр. $Y = X^2$ при симетрично $X$ има $r = 0$, въпреки точната зависимост).`,
    ],
    theorem: String.raw`**Теорема на Коши-Шварц за корелацията и оптималност на регресията**: За всеки две случайни величини с крайни ненулеви дисперсии важи $|\rho_{X,Y}| \le 1$, като $|\rho_{X,Y}| = 1$ точно при линейна зависимост $Y = a + bX$. Освен това правата $\hat{y} = \bar{y} + b(x - \bar{x})$ с $b = \frac{s_{xy}}{s_x^2}$ минимизира $\sum_{i=1}^n (y_i - a - bx_i)^2$.`,
    proof: [
      {
        step: String.raw`Стандартизираме величините $U = \frac{X - \mu_X}{\sigma_X}$ и $V = \frac{Y - \mu_Y}{\sigma_Y}$, така че $\mathbb{E}[U^2] = \mathbb{E}[V^2] = 1$ и $\mathbb{E}[UV] = \rho$.`,
        formula: String.raw`\mathbb{E}[(U - tV)^2] = \mathbb{E}[U^2] - 2t\,\mathbb{E}[UV] + t^2\mathbb{E}[V^2] = t^2 - 2\rho t + 1 \ge 0`,
        reason: String.raw`Квадратът на реална случайна величина е винаги неотрицателен, затова квадратният тричлен по $t$ никога не приема отрицателни стойности.`,
      },
      {
        step: String.raw`От неотрицателността на квадратния тричлен $t^2 - 2\rho t + 1 \ge 0$ за всяко $t \in \mathbb{R}$ дискриминантата му е неположителна.`,
        formula: String.raw`\Delta = 4\rho^2 - 4 \le 0 \implies \rho^2 \le 1 \iff -1 \le \rho \le 1`,
        reason: String.raw`Равенство $|\rho| = 1$ настъпва точно когато $(U \mp V)^2 = 0$ почти сигурно, тоест $Y$ е точна линейна функция на $X$.`,
      },
      {
        step: String.raw`За да намерим оптималната регресионна права за данни $(x_i, y_i)$, приравняваме частните производни на сумата на квадратите $S(a, b) = \sum_{i=1}^n (y_i - a - bx_i)^2$ на нула.`,
        formula: String.raw`\frac{\partial S}{\partial a} = -2\sum_{i=1}^n (y_i - a - bx_i) = 0 \implies a = \bar{y} - b\bar{x}`,
        reason: String.raw`Това доказва, че регресионната права винаги минава точно през центъра на тежестта $(\bar{x}, \bar{y})$ на облака от точки.`,
      },
      {
        step: String.raw`Заместваме $a = \bar{y} - b\bar{x}$ в $S(a, b)$ и диференцираме спрямо наклона $b$.`,
        formula: String.raw`b = \frac{\sum (x_i - \bar{x})(y_i - \bar{y})}{\sum (x_i - \bar{x})^2} = r\frac{s_y}{s_x},\qquad \frac{\text{остатъчна дисперсия}}{\text{обща дисперсия}} = 1 - r^2`,
        reason: String.raw`Така делът $r^2$ от разсейването на $Y$ се улавя от линейния модел, а останалият дял $1 - r^2$ остава в остатъците.`,
      },
    ],
    keyProperties: [
      {
        title: 'Инвариантност на корелацията при мащабиране',
        formula: String.raw`\rho(c_1 X + d_1,\ c_2 Y + d_2) = \operatorname{sgn}(c_1 c_2)\,\rho(X, Y)`,
        text: String.raw`Превръщането от сантиметри в метри или от Целзий във Фаренхайт не променя коефициента на корелация $r$.`,
      },
      {
        title: 'Разлагане на дисперсията (ANOVA)',
        formula: String.raw`\sum (y_i - \bar{y})^2 = \sum (\hat{y}_i - \bar{y})^2 + \sum (y_i - \hat{y}_i)^2`,
        text: String.raw`Общата сума на квадратите ($SST$) се разлага ортогонално на обяснена ($SSR = r^2 SST$) и остатъчна ($SSE = (1-r^2)SST$).`,
      },
      {
        title: 'Чувствителност към екстремни стойности (outliers)',
        formula: String.raw`\text{Една отдалечена точка може силно да измени } r \text{ и } b`,
        text: String.raw`Понеже квадратните остатъци наказват квадратично големите отклонения, винаги визуализирайте точковата диаграма преди тълкуване на $r$.`,
      },
      {
        title: 'Ефект на регресия към средното',
        formula: String.raw`\frac{\hat{y} - \bar{y}}{s_y} = r \cdot \frac{x - \bar{x}}{s_x}`,
        text: String.raw`Когато $|r| < 1$, прогнозираната стандартизирана стойност е винаги по-близо до средната от входната, откъдето идва името „регресия“.`,
      },
    ],
    examples: [
      String.raw`**Изчисляване на $r$ и регресионна права**: За данните $(1,2), (2,3), (3,5), (4,6)$ имаме $\bar{x} = 2.5$, $\bar{y} = 4$. Пресмятаме $\sum(x_i-\bar{x})^2 = 5$, $\sum(y_i-\bar{y})^2 = 10$ и $\sum(x_i-\bar{x})(y_i-\bar{y}) = 7$. Тогава **$b = \frac{7}{5} = 1.4$**, **$a = 4 - 1.4(2.5) = 0.5$**, тоест **$\hat{y} = 0.5 + 1.4x$**, и **$r = \frac{7}{\sqrt{5 \cdot 10}} = \frac{7}{\sqrt{50}} \approx 0.99$**.`,
      String.raw`**Нулева корелация при нелинейна зависимост**: За точките $(-2,4), (-1,1), (0,0), (1,1), (2,4)$ от $y = x^2$ имаме $\bar{x} = 0$ и $\sum x_i(y_i - \bar{y}) = -2(2) - 1(-1) + 0 + 1(-1) + 2(2) = 0$, следователно **$r = 0$**, въпреки че $y$ е напълно определено от $x$.`,
    ],
    exercises: [
      {
        question: String.raw`Дадени са точките $(1, 5), (2, 3), (3, 1)$. Намери ковариацията, корелацията на Пиърсън $r$ и регресионната права.`,
        solution: String.raw`Средните са $\bar{x} = 2$, $\bar{y} = 3$. Отклоненията са $(-1, 2), (0, 0), (1, -2)$, затова $\sum(x_i-\bar{x})^2 = 2$, $\sum(y_i-\bar{y})^2 = 8$, $\sum(x_i-\bar{x})(y_i-\bar{y}) = -4$. Получаваме извадкова ковариация $-4/2 = -2$ (или $-4/3$ за популация), наклон **$b = -4/2 = -2$**, **$a = 3 - (-2)(2) = 7$** ($\hat{y} = 7 - 2x$) и перфектна отрицателна корелация **$r = \frac{-4}{\sqrt{16}} = -1$**.`,
      },
      {
        question: String.raw`Ако $\bar{x} = 10$, $\bar{y} = 50$, $s_x = 2$, $s_y = 10$ и $r = 0.8$, намери уравнението на регресионната права и какъв процент от дисперсията на $Y$ се обяснява от $X$.`,
        solution: String.raw`Наклонът е $b = r\frac{s_y}{s_x} = 0.8 \cdot \frac{10}{2} =$ **$4$**, а свободният член е $a = 50 - 4 \cdot 10 =$ **$10$**, затова **$\hat{y} = 10 + 4x$**. Обяснената дисперсия е $R^2 = r^2 = 0.8^2 = 0.64$, тоест **$64\%$**.`,
      },
    ],
  },
  en: {
    title: 'Covariance, Pearson Correlation & Linear Regression',
    history: String.raw`When measuring two quantities together (parent and child height, study hours and exam scores, temperature and power load), how do we quantify their linear association and fit the best line through noisy points? In **$1895$**, British statistician **Karl Pearson** (building on Francis Galton’s work) defined the normalized **correlation coefficient $r \in [-1, 1]$** from **covariance** and standard deviations. Combined with [[mathematics/algebra/linear/matrices/least-squares-and-orthogonal-projection|least-squares projection]], these ideas form the bedrock of statistical modeling and machine learning.`,
    notation: [
      {
        symbol: String.raw`\operatorname{Cov}(X, Y) = \mathbb{E}[(X - \mu_X)(Y - \mu_Y)]`,
        meaning: String.raw`**Covariance**: average product of deviations from the means (depends on measurement units).`,
      },
      {
        symbol: String.raw`\rho_{X,Y} = \frac{\operatorname{Cov}(X, Y)}{\sigma_X \sigma_Y}`,
        meaning: String.raw`**Pearson correlation coefficient** (sample $r$): unitless measure in $[-1, 1]$ of linear strength and direction.`,
      },
      {
        symbol: String.raw`\hat{y} = a + bx`,
        meaning: String.raw`**Least-squares regression line** minimizing the sum of squared vertical residuals $\sum (y_i - \hat{y}_i)^2$.`,
      },
      {
        symbol: String.raw`R^2 = r^2 \in [0, 1]`,
        meaning: String.raw`**Coefficient of determination**: the fraction of variance in $Y$ explained by linear regression on $X$.`,
      },
    ],
    axiomsAndDefinitions: String.raw`Covariance behaves like an inner product on centered random variables, directly governing correlation and linear regression:`,
    axiomsList: [
      String.raw`**Computational formula**: $\operatorname{Cov}(X, Y) = \mathbb{E}[XY] - \mathbb{E}[X]\mathbb{E}[Y]$, and independent variables always have $\operatorname{Cov}(X, Y) = 0$.`,
      String.raw`**Variance of a sum**: $\operatorname{Var}(X + Y) = \operatorname{Var}(X) + \operatorname{Var}(Y) + 2\operatorname{Cov}(X, Y)$.`,
      String.raw`**Regression slope and intercept**: $b = \frac{\operatorname{Cov}(X, Y)}{\operatorname{Var}(X)} = r\frac{s_y}{s_x}$ and $a = \bar{y} - b\bar{x}$.`,
      String.raw`**Correlation is neither causation nor nonlinearity**: $r = 0$ does not imply independence (e.g., $Y = X^2$ for symmetric $X$ has $r = 0$ despite an exact functional law).`,
    ],
    theorem: String.raw`**Cauchy-Schwarz Bound & Least-Squares Optimality**: For any two random variables with finite nonzero variances, $|\rho_{X,Y}| \le 1$, with $|\rho_{X,Y}| = 1$ precisely when $Y = a + bX$ almost surely. Moreover, $\hat{y} = \bar{y} + b(x - \bar{x})$ with $b = \frac{s_{xy}}{s_x^2}$ uniquely minimizes $\sum_{i=1}^n (y_i - a - bx_i)^2$.`,
    proof: [
      {
        step: String.raw`Standardize $U = \frac{X - \mu_X}{\sigma_X}$ and $V = \frac{Y - \mu_Y}{\sigma_Y}$ so that $\mathbb{E}[U^2] = \mathbb{E}[V^2] = 1$ and $\mathbb{E}[UV] = \rho$.`,
        formula: String.raw`\mathbb{E}[(U - tV)^2] = \mathbb{E}[U^2] - 2t\,\mathbb{E}[UV] + t^2\mathbb{E}[V^2] = t^2 - 2\rho t + 1 \ge 0`,
        reason: String.raw`The square of a real random variable is always nonnegative, so this quadratic in $t$ never drops below zero.`,
      },
      {
        step: String.raw`Because $t^2 - 2\rho t + 1 \ge 0$ for all real $t$, its discriminant must be nonpositive.`,
        formula: String.raw`\Delta = 4\rho^2 - 4 \le 0 \implies \rho^2 \le 1 \iff -1 \le \rho \le 1`,
        reason: String.raw`Equality $|\rho| = 1$ holds precisely when $(U \mp V)^2 = 0$ almost surely, meaning $Y$ is an exact affine function of $X$.`,
      },
      {
        step: String.raw`To find the best-fit line for data $(x_i, y_i)$, set the partial derivatives of $S(a, b) = \sum_{i=1}^n (y_i - a - bx_i)^2$ to zero.`,
        formula: String.raw`\frac{\partial S}{\partial a} = -2\sum_{i=1}^n (y_i - a - bx_i) = 0 \implies a = \bar{y} - b\bar{x}`,
        reason: String.raw`This proves that the least-squares regression line always passes directly through the centroid $(\bar{x}, \bar{y})$.`,
      },
      {
        step: String.raw`Substitute $a = \bar{y} - b\bar{x}$ into $S(a, b)$ and differentiate with respect to the slope $b$.`,
        formula: String.raw`b = \frac{\sum (x_i - \bar{x})(y_i - \bar{y})}{\sum (x_i - \bar{x})^2} = r\frac{s_y}{s_x},\qquad \frac{\text{residual variance}}{\text{total variance}} = 1 - r^2`,
        reason: String.raw`Thus the fraction $r^2$ of total $Y$-variance is captured by the line, leaving $1 - r^2$ in the residuals.`,
      },
    ],
    keyProperties: [
      {
        title: 'Scale & Shift Invariance of Correlation',
        formula: String.raw`\rho(c_1 X + d_1,\ c_2 Y + d_2) = \operatorname{sgn}(c_1 c_2)\,\rho(X, Y)`,
        text: String.raw`Converting centimeters to meters or Celsius to Fahrenheit leaves the Pearson correlation $r$ unchanged.`,
      },
      {
        title: 'Variance Decomposition (ANOVA)',
        formula: String.raw`\sum (y_i - \bar{y})^2 = \sum (\hat{y}_i - \bar{y})^2 + \sum (y_i - \hat{y}_i)^2`,
        text: String.raw`Total sum of squares ($SST$) splits orthogonally into explained ($SSR = r^2 SST$) plus residual ($SSE = (1-r^2)SST$).`,
      },
      {
        title: 'Sensitivity to Outliers',
        formula: String.raw`\text{A single far-off point can strongly skew both } r \text{ and } b`,
        text: String.raw`Because squared residuals penalize large errors quadratically, always inspect the scatter plot before interpreting $r$.`,
      },
      {
        title: 'Regression to the Mean',
        formula: String.raw`\frac{\hat{y} - \bar{y}}{s_y} = r \cdot \frac{x - \bar{x}}{s_x}`,
        text: String.raw`Whenever $|r| < 1$, the predicted $z$-score lies closer to $0$ than the input $z$-score, giving regression its name.`,
      },
    ],
    examples: [
      String.raw`**Computing $r$ and the regression line**: For $(1,2), (2,3), (3,5), (4,6)$ we have $\bar{x} = 2.5$, $\bar{y} = 4$, $\sum(x_i-\bar{x})^2 = 5$, $\sum(y_i-\bar{y})^2 = 10$, and $\sum(x_i-\bar{x})(y_i-\bar{y}) = 7$. Thus **$b = \frac{7}{5} = 1.4$**, **$a = 4 - 1.4(2.5) = 0.5$** (**$\hat{y} = 0.5 + 1.4x$**), and **$r = \frac{7}{\sqrt{50}} \approx 0.99$**.`,
      String.raw`**Zero correlation on a parabola**: For $(-2,4), (-1,1), (0,0), (1,1), (2,4)$ along $y = x^2$, $\bar{x} = 0$ and $\sum x_i(y_i - \bar{y}) = 0$, yielding **$r = 0$** even though $y$ is an exact deterministic function of $x$.`,
    ],
    exercises: [
      {
        question: String.raw`Given $(1, 5), (2, 3), (3, 1)$, compute the covariance, Pearson correlation $r$, and regression line.`,
        solution: String.raw`The means are $\bar{x} = 2$, $\bar{y} = 3$ with deviations $(-1, 2), (0, 0), (1, -2)$, giving $\sum(x_i-\bar{x})^2 = 2$, $\sum(y_i-\bar{y})^2 = 8$, and $\sum(x_i-\bar{x})(y_i-\bar{y}) = -4$. Sample covariance is $-4/2 = -2$, slope **$b = -2$**, **$a = 7$** ($\hat{y} = 7 - 2x$), and exact negative correlation **$r = -1$**.`,
      },
      {
        question: String.raw`If $\bar{x} = 10$, $\bar{y} = 50$, $s_x = 2$, $s_y = 10$, and $r = 0.8$, find the regression line and the percentage of $Y$-variance explained by $X$.`,
        solution: String.raw`Slope $b = r\frac{s_y}{s_x} = 0.8 \cdot \frac{10}{2} =$ **$4$**, intercept $a = 50 - 4(10) =$ **$10$**, giving **$\hat{y} = 10 + 4x$**. Explained variance is $R^2 = r^2 = 0.64$, or **$64\%$**.`,
      },
    ],
  },
  interactive: {
    type: 'correlation-regression-lab',
    title: {
      bg: 'Интерактивна лаборатория: корелация на Пиърсън и линейна регресия',
      en: 'Interactive Lab: Pearson Correlation & Least-Squares Regression',
    },
    intro: {
      bg: 'Изберете сценарий (положителна връзка, отрицателна, парабола с r = 0 или екстремна точка) и променяйте шума σ, за да наблюдавате регресионната права, остатъците, r и R².',
      en: 'Pick a dataset scenario (positive, negative, parabola with r = 0, or outlier) and vary noise σ to watch the least-squares line, residuals, r, and R² update live.',
    },
  },
};
