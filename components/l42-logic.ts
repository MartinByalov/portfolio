// Pure pedagogical data & simulation models for Grade 8 Lesson 4.2:
// "Урок 4.2: Машинно обучение и Deepfake"

export function esc(str: unknown): string {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export type MlTaskId = 'quickdraw' | 'captcha' | 'semantris';
export type MlFeatureId = 'contour' | 'color-pose' | 'crowd-labels' | 'regularization';

export interface MlFeatureLayer {
  id: MlFeatureId;
  num: number;
  label: string;
  shortTag: string;
  layerName: string;
  description: string;
}

export interface MlCandidateScore {
  label: string;
  score: number;
  isTarget: boolean;
}

export interface MlTaskScenario {
  id: MlTaskId;
  num: number;
  title: string;
  platform: string;
  targetLabel: string;
  inputPrompt: string;
  datasetBaseSize: string;
  distractors: [string, string, string];
  layerInsights: Record<MlFeatureId, string>;
  balancedSummary: string;
  overfitWarning: string;
}

export const ML_FEATURE_LAYERS: MlFeatureLayer[] = [
  {
    id: 'contour',
    num: 1,
    label: 'Слой 1: Контур и базова форма',
    shortTag: 'Форма',
    layerName: 'Първи скрит слой (Геометрия)',
    description: 'Открива базови линии, ъгли, извивки или корени на думи във входните данни.'
  },
  {
    id: 'color-pose',
    num: 2,
    label: 'Слой 2: Цвят, движение и стойка',
    shortTag: 'Дълбоки черти',
    layerName: 'Втори скрит слой (Дълбоки признаци)',
    description: 'Комбинира формите с пропорции, поза, контекст и семантични връзки.'
  },
  {
    id: 'crowd-labels',
    num: 3,
    label: 'Слой 3: Човешки етикети (CAPTCHA / Игри)',
    shortTag: 'Етикетиране',
    layerName: 'Обучаващ набор с обратна връзка',
    description: 'Добавя милиони проверени от хора примери от Quick, Draw!, Semantris и CAPTCHA.'
  },
  {
    id: 'regularization',
    num: 4,
    label: 'Слой 4: Защита от пренастройване (Overfitting)',
    shortTag: 'Обобщаване',
    layerName: 'Филтър за обобщаване и разнообразие',
    description: 'Предотвратява наизустяването на единични примери и премахва пристрастията.'
  }
];

export const ML_TASK_SCENARIOS: MlTaskScenario[] = [
  {
    id: 'quickdraw',
    num: 1,
    title: 'Quick, Draw! - Разпознаване на рисунка',
    platform: 'quickdraw.withgoogle.com / Skribbl.io',
    targetLabel: 'Котка (Cat)',
    inputPrompt: 'Потребителят чертае за 15 секунди кръгла глава, две триъгълни уши, мустаци и извита опашка.',
    datasetBaseSize: '50 000 рисунки на котки от цял свят',
    distractors: ['Куче (Dog)', 'Тигър (Tiger)', 'Заек (Rabbit)'],
    layerInsights: {
      contour: 'Мрежата засича два остри триъгълника (уши) и окръжност, но все още бърка котката с лисица или куче.',
      'color-pose': 'Дълбокият слой отчита характерната извита стойка на гърба, пропорцията на мустаците и реда на щрихите.',
      'crowd-labels': 'Сравнението с милиони рисунки от играчи в Quick, Draw! показва как хората от различни държави рисуват котка.',
      regularization: 'Моделът игнорира кривите линии от трепереща мишка и разпознава котката дори при нестандартна скица.'
    },
    balancedSummary: 'Невронната мрежа разпознава рисунката на котка още преди играчът да е завършил опашката, по-бързо от човек в Skribbl.io.',
    overfitWarning: 'Без защита от пренастройване (Слой 4) моделът запомня само идеално симетрични котки и греши при всяка по-бърза скица.'
  },
  {
    id: 'captcha',
    num: 2,
    title: 'CAPTCHA - Компютърно зрение на пътя',
    platform: 'reCAPTCHA обучение чрез маркиране от хора',
    targetLabel: 'Пешеходна пътека и светофар',
    inputPrompt: 'Система за компютърно зрение анализира улична снимка при дъжд, сенки от дървета и частично закрит светофар.',
    datasetBaseSize: '120 000 квадратчета, маркирани от потребители',
    distractors: ['Пътен билборд', 'Улична лампа', 'Сянка върху асфалта'],
    layerInsights: {
      contour: 'Входният и първият скрит слой откриват успоредни бели ленти на асфалта и вертикален правоъгълник.',
      'color-pose': 'Дълбоката невронна мрежа разграничава светещия червен сигнал и позицията на обектите спрямо кръстовището.',
      'crowd-labels': 'Милиони хора, решили CAPTCHA теста „Маркирайте всички квадратчета със светофари“, потвърждават точните граници.',
      regularization: 'Филтърът за обобщаване гарантира, че алгоритъмът разпознава пътеката и при нощно осветление, мъгла или износена боя.'
    },
    balancedSummary: 'Чрез човешкото етикетиране в CAPTCHA моделът за компютърно зрение надеждно разграничава светофар и пешеходна пътека от улична лампа.',
    overfitWarning: 'При липса на разнообразни човешки етикети и обобщаване моделът се обърква от сенките на дърветата върху асфалта.'
  },
  {
    id: 'semantris',
    num: 3,
    title: 'Semantris - Семантични асоциации между думи',
    platform: 'experiments.withgoogle.com/semantris',
    targetLabel: 'Космос -> Орбита и Спътник',
    inputPrompt: 'Играчът въвежда думата „Орбита“, за да изчисти целевия блок „Космос“ сред десетки други думи на екрана.',
    datasetBaseSize: 'Милиарди изречения и диалози от интернет',
    distractors: ['Плаж и море', 'Кулинарна рецепта', 'Футболен стадион'],
    layerInsights: {
      contour: 'Първият слой разпознава само буквения състав и граматичната форма на думата без нейния смисъл.',
      'color-pose': 'Дълбоките слоеве изчисляват близостта по смисъл (семантичен вектор) между „Космос“, „Орбита“, „Ракета“ и „Гравитация“.',
      'crowd-labels': 'Данните от милиони игри в Semantris уточняват кои асоциации хората правят най-бързо и естествено.',
      regularization: 'Предотвратява едностранчиви асоциации (пристрастия) и разграничава прякото значение от преносни изрази.'
    },
    balancedSummary: 'Дълбокото машинно обучение открива семантичната връзка между „Космос“ и „Орбита“, въпреки че двете думи нямат общи букви.',
    overfitWarning: 'Ако моделът използва само повърхностно съвпадение на букви без дълбоки слоеве, той не може да свърже думи с близък смисъл.'
  }
];

export interface MlSimulationEvaluation {
  scenario: MlTaskScenario;
  activeCount: number;
  confidencePct: number;
  datasetVolumeLabel: string;
  modelStateLabel: string;
  modelStateTone: 'can' | 'cannot' | 'danger';
  candidates: MlCandidateScore[];
  whatModelSees: string;
  riskAndDiagnostic: string;
}

export function evaluateMlSimulation(
  taskId: MlTaskId,
  activeFeatures: Record<MlFeatureId, boolean>
): MlSimulationEvaluation {
  const scenario = ML_TASK_SCENARIOS.find((t) => t.id === taskId) || ML_TASK_SCENARIOS[0];
  const hasContour = Boolean(activeFeatures.contour);
  const hasColorPose = Boolean(activeFeatures['color-pose']);
  const hasCrowd = Boolean(activeFeatures['crowd-labels']);
  const hasReg = Boolean(activeFeatures.regularization);

  const activeCount =
    (hasContour ? 1 : 0) +
    (hasColorPose ? 1 : 0) +
    (hasCrowd ? 1 : 0) +
    (hasReg ? 1 : 0);

  let confidencePct = 17;
  if (hasContour) confidencePct += 21;
  if (hasColorPose) confidencePct += 24;
  if (hasCrowd) confidencePct += 21;
  if (hasReg) confidencePct += 12;
  if (activeCount === 0) confidencePct = 15;

  const remaining = Math.max(3, 100 - confidencePct);
  const d1 = Math.max(1, Math.floor(remaining * 0.48));
  const d2 = Math.max(1, Math.floor(remaining * 0.32));
  const d3 = Math.max(1, remaining - d1 - d2);

  const candidates: MlCandidateScore[] = [
    { label: scenario.targetLabel, score: confidencePct, isTarget: true },
    { label: scenario.distractors[0], score: d1, isTarget: false },
    { label: scenario.distractors[1], score: d2, isTarget: false },
    { label: scenario.distractors[2], score: d3, isTarget: false }
  ];

  let datasetVolumeLabel = 'Малък набор (само базови примери)';
  if (hasCrowd && hasReg) {
    datasetVolumeLabel = `${scenario.datasetBaseSize} (балансиран)`;
  } else if (hasCrowd) {
    datasetVolumeLabel = `${scenario.datasetBaseSize} (без филтър)`;
  } else if (activeCount >= 2) {
    datasetVolumeLabel = 'Среден набор (частични признаци)';
  }

  let modelStateLabel = 'Висока точност и обобщаване';
  let modelStateTone: 'can' | 'cannot' | 'danger' = 'can';

  if (activeCount <= 1) {
    modelStateLabel = 'Недообучен модел (Неяснота)';
    modelStateTone = 'danger';
  } else if (!hasReg && hasCrowd) {
    modelStateLabel = 'Риск от пренастройване (Overfitting)';
    modelStateTone = 'cannot';
  } else if (!hasColorPose || !hasCrowd) {
    modelStateLabel = 'Частично обучение (Пристрастия)';
    modelStateTone = 'cannot';
  }

  const activeInsights: string[] = [];
  if (hasContour) activeInsights.push(scenario.layerInsights.contour);
  if (hasColorPose) activeInsights.push(scenario.layerInsights['color-pose']);
  if (hasCrowd) activeInsights.push(scenario.layerInsights['crowd-labels']);

  const whatModelSees =
    activeInsights.length > 0
      ? activeInsights[activeInsights.length - 1]
      : 'Всички скрити слоеве са изключени - мрежата получава сурови данни, но не може да извлече общи черти и гадае случайно.';

  let riskAndDiagnostic = scenario.balancedSummary;
  if (activeCount <= 1) {
    riskAndDiagnostic =
      'Твърде малко активни слоеве: моделът страда от неяснота и често бърка целевия обект със сходни форми.';
  } else if (!hasReg) {
    riskAndDiagnostic = scenario.overfitWarning;
  } else if (!hasCrowd) {
    riskAndDiagnostic =
      'Липсват етикетирани от хора примери (CAPTCHA / Crowdsourcing) - точността спада при нестандартни рисунки и сложни снимки.';
  }

  return {
    scenario,
    activeCount,
    confidencePct,
    datasetVolumeLabel,
    modelStateLabel,
    modelStateTone,
    candidates,
    whatModelSees,
    riskAndDiagnostic
  };
}

// ============================================================================
// Component 2: GAN Duel Lab (Генеративно състезателна мрежа - Генератор срещу Детектив)
// ============================================================================

export type GanEpochId = 'epoch-10' | 'epoch-250' | 'epoch-2500' | 'epoch-25000';

export interface GanEpochStage {
  id: GanEpochId;
  num: number;
  iterationsLabel: string;
  shortTitle: string;
  title: string;
  generatorRealismPct: number;
  baseDetectionSuccessPct: number;
  criteriaScores: {
    geometry: number;
    lighting: number;
    blinking: number;
    lipSync: number;
  };
  generatorAction: string;
  discriminatorFeedback: string;
  visualFlawSummary: string;
}

export const GAN_EPOCH_STAGES: GanEpochStage[] = [
  {
    id: 'epoch-10',
    num: 1,
    iterationsLabel: '10 итерации',
    shortTitle: 'Итерация 10',
    title: 'Етап 1: Начален опит (10 итерации) - Груба пикселизирана маска',
    generatorRealismPct: 22,
    baseDetectionSuccessPct: 96,
    criteriaScores: {
      geometry: 30,
      lighting: 18,
      blinking: 15,
      lipSync: 24
    },
    generatorAction:
      'Генераторът прави първи опити да наложи чуждо лице върху видеото, но пропорциите са размити и ръбовете личат с просто око.',
    discriminatorFeedback:
      'Детективът веднага отхвърля изображението: „Контурът на челюстта е назъбен, цветът на кожата не съвпада и очите не мигат!“',
    visualFlawSummary: 'Видима квадратна граница около лицето и неестествен оттенък.'
  },
  {
    id: 'epoch-250',
    num: 2,
    iterationsLabel: '250 итерации',
    shortTitle: 'Итерация 250',
    title: 'Етап 2: Изравняване на контура (250 итерации) - Сенките още издават фалшификата',
    generatorRealismPct: 54,
    baseDetectionSuccessPct: 78,
    criteriaScores: {
      geometry: 68,
      lighting: 45,
      blinking: 42,
      lipSync: 60
    },
    generatorAction:
      'След стотици корекции от Детектива Генераторът напасва формата на лицето и цвета на кожата към целевия актьор.',
    discriminatorFeedback:
      'Детективът засича несъответствие: „Светлината върху фона пада отляво, а сянката върху носа е отдясно. Зъбите са размити при говор.“',
    visualFlawSummary: 'Добър контур, но грешна посока на сенките и скована мимика.'
  },
  {
    id: 'epoch-2500',
    num: 3,
    iterationsLabel: '2 500 итерации',
    shortTitle: 'Итерация 2 500',
    title: 'Етап 3: Усъвършенстване на мимиката (2 500 итерации) - Фини микроартефакти',
    generatorRealismPct: 81,
    baseDetectionSuccessPct: 52,
    criteriaScores: {
      geometry: 88,
      lighting: 82,
      blinking: 74,
      lipSync: 80
    },
    generatorAction:
      'Генераторът синхронизира осветлението и движението на устните със звуковата вълна, така че видеото изглежда убедително при бегъл поглед.',
    discriminatorFeedback:
      'Детективът открива фини детайли: „При бързо завъртане на главата кичурите коса трептят, а отражението в двете зеници е различно.“',
    visualFlawSummary: 'Заблуждава невнимателен зрител, но се улавя при вглеждане в очите и косата.'
  },
  {
    id: 'epoch-25000',
    num: 4,
    iterationsLabel: '25 000 итерации',
    shortTitle: 'Итерация 25 000',
    title: 'Етап 4: Зрял Deepfake модел (25 000 итерации) - Висока фотореалистичност',
    generatorRealismPct: 95,
    baseDetectionSuccessPct: 28,
    criteriaScores: {
      geometry: 97,
      lighting: 94,
      blinking: 92,
      lipSync: 96
    },
    generatorAction:
      'След десетки хиляди състезателни цикли Генераторът възпроизвежда порите на кожата, естественото мигане и тембъра на гласа.',
    discriminatorFeedback:
      'Дори Детективът се затруднява без специализиран софтуерен анализ на невидими пикселни честоти и проверка на официалния източник.',
    visualFlawSummary: 'Почти неразличим с просто око - изисква дигитална криминалистика и проверка на етикета.'
  }
];

export function evaluateGanDuel(epochId: GanEpochId, detectorStrictness: number): {
  stage: GanEpochStage;
  strictnessLevel: number;
  effectiveDetectionPct: number;
  verdictLabel: string;
  verdictTone: 'can' | 'cannot' | 'danger';
} {
  const stage = GAN_EPOCH_STAGES.find((s) => s.id === epochId) || GAN_EPOCH_STAGES[0];
  const strictnessLevel = Math.max(1, Math.min(3, Math.round(detectorStrictness)));
  const bonus = (strictnessLevel - 2) * 14;
  const effectiveDetectionPct = Math.max(12, Math.min(99, stage.baseDetectionSuccessPct + bonus));

  let verdictLabel = 'Детективът разкрива фалшификата и връща обратна връзка';
  let verdictTone: 'can' | 'cannot' | 'danger' = 'can';

  if (effectiveDetectionPct < 45) {
    verdictLabel = 'Генераторът заблуждава обикновения преглед - нужен е криминалистичен скенер';
    verdictTone = 'danger';
  } else if (effectiveDetectionPct < 70) {
    verdictLabel = 'Оспорван дуел - фалшификатът се хваща само по фини артефакти в очите и контура';
    verdictTone = 'cannot';
  }

  return {
    stage,
    strictnessLevel,
    effectiveDetectionPct,
    verdictLabel,
    verdictTone
  };
}

// ============================================================================
// Component 3: Deepfake Detective Lab (Криминалистична експертиза на медийни казуси)
// ============================================================================

export type DetectiveCaseId = 'celebrity-clone' | 'museum-history' | 'election-fake' | 'profile-extortion';
export type DetectiveVerdictChoice = 'benign-labeled' | 'malicious-unlabeled';

export interface ForensicHotspot {
  id: string;
  num: number;
  zoneLabel: string;
  finding: string;
  isAnomaly: boolean;
}

export interface DeepfakeCaseStudy {
  id: DetectiveCaseId;
  num: number;
  shortTitle: string;
  title: string;
  categoryBadge: string;
  contextDescription: string;
  labelStatus: string;
  isLabeled: boolean;
  riskLevelLabel: string;
  correctVerdict: DetectiveVerdictChoice;
  indicators: {
    visualIntegrity: number;
    audioLipSync: number;
    sourceVerification: number;
    ethicalTransparency: number;
  };
  hotspots: [ForensicHotspot, ForensicHotspot, ForensicHotspot, ForensicHotspot];
  forensicSummary: string;
  recommendedAction: string;
}

export const DEEPFAKE_CASES: DeepfakeCaseStudy[] = [
  {
    id: 'celebrity-clone',
    num: 1,
    shortTitle: '1. Двойник на актьор (Том Круз)',
    title: 'Казус 1: Вирусно видео на световен актьор, изпълняващ трикове на голф игрище',
    categoryBadge: 'Социални мрежи / Медии',
    contextDescription:
      'В социалните мрежи се разпространява видеоклип на актьора Том Круз. При сравнение между Кадър 1 и Кадър 2 се забелязват разлики в бръчките, осветлението по бузите и симетрията на зъбите.',
    labelStatus: 'Частично описан в името на акаунта (пародиен профил)',
    isLabeled: false,
    riskLevelLabel: 'Среден към висок (Заблуда на милиони зрители)',
    correctVerdict: 'malicious-unlabeled',
    indicators: {
      visualIntegrity: 38,
      audioLipSync: 64,
      sourceVerification: 20,
      ethicalTransparency: 35
    },
    hotspots: [
      {
        id: 'jawline',
        num: 1,
        zoneLabel: '1. Контур на челюстта и брадичката',
        finding: 'При движение на главата се вижда леко размиване и промяна в ширината на брадичката спрямо реалния актьор.',
        isAnomaly: true
      },
      {
        id: 'eyes',
        num: 2,
        zoneLabel: '2. Очи, зеници и бръчки около очите',
        finding: 'Погледът е неестествено втренчен, а естествените мимически бръчки около очите изчезват в синтетичния кадър.',
        isAnomaly: true
      },
      {
        id: 'lighting',
        num: 3,
        zoneLabel: '3. Слънчева светлина и контраст по кожата',
        finding: 'Силното слънце осветява раменете и яката, но лицето има различен, по-плосък контраст от студийно обучение.',
        isAnomaly: true
      },
      {
        id: 'label',
        num: 4,
        zoneLabel: '4. Етикет и официален източник',
        finding: 'Липсва вграден воден знак върху самото видео, поради което при споделяне зрителите го приемат за истинско.',
        isAnomaly: true
      }
    ],
    forensicSummary:
      'Кадърът е генериран чрез Deepfake модел върху тялото на имитатор. Макар да е създаден за демонстрация, липсата на ясен етикет върху самото видео заблуждава аудиторията.',
    recommendedAction:
      'Проверете дали видеото е публикувано в официалния канал на актьора и търсете несъответствия в осветлението по контура на лицето.'
  },
  {
    id: 'museum-history',
    num: 2,
    shortTitle: '2. Историческа възстановка в музей',
    title: 'Казус 2: Образователен холограмен екран с анимиран портрет на историческа личност',
    categoryBadge: 'Образование и култура',
    contextDescription:
      'Национален музей представя архивна фотография от XIX век, „съживена“ чрез дълбоко машинно обучение, за да разкаже исторически факти пред ученици.',
    labelStatus: 'Ясно етикетирано: „Синтетична възстановка с ИИ“',
    isLabeled: true,
    riskLevelLabel: 'Нисък риск (Доброкачествено образователно приложение)',
    correctVerdict: 'benign-labeled',
    indicators: {
      visualIntegrity: 90,
      audioLipSync: 88,
      sourceVerification: 96,
      ethicalTransparency: 98
    },
    hotspots: [
      {
        id: 'jawline',
        num: 1,
        zoneLabel: '1. Анимация на архивния портрет',
        finding: 'Движенията на главата са плавни и базирани на запазения исторически портрет без скрита подмяна.',
        isAnomaly: false
      },
      {
        id: 'eyes',
        num: 2,
        zoneLabel: '2. Поглед и мимика',
        finding: 'Мигането е добавено алгоритмично за реализъм, но без цел да се фалшифицира съвременно събитие.',
        isAnomaly: false
      },
      {
        id: 'lighting',
        num: 3,
        zoneLabel: '3. Историческа достоверност на текста',
        finding: 'Аудиото е проверено от историци и цитира реални писма и документи от епохата.',
        isAnomaly: false
      },
      {
        id: 'label',
        num: 4,
        zoneLabel: '4. Видим етикет за синтетично съдържание',
        finding: 'В долния ъгъл на екрана има постоянен надпис: „Визуализацията и гласът са генерирани с ИИ за учебни цели“.',
        isAnomaly: false
      }
    ],
    forensicSummary:
      'Това е пример за полезно приложение на Deepfake в образованието и киното - източникът е официален, а синтетичният произход е ясно обявен.',
    recommendedAction:
      'Използвайте материала спокойно за обучение, като винаги съпоставяте чутото с историческите извори.'
  },
  {
    id: 'election-fake',
    num: 3,
    shortTitle: '3. Фалшиво изявление преди избори',
    title: 'Казус 3: Анонимен клип с „извънредно обръщение“ на обществен лидер по време на криза',
    categoryBadge: 'Дезинформация и избори',
    contextDescription:
      'Ден преди важни избори в анонимни групи се появява видео с ниско качество, в което кандидат или министър обявява фалшива тревога.',
    labelStatus: 'БЕЗ етикет (представя се за изтекъл реален запис)',
    isLabeled: false,
    riskLevelLabel: 'Критичен обществен риск (Дезинформация и загуба на доверие)',
    correctVerdict: 'malicious-unlabeled',
    indicators: {
      visualIntegrity: 25,
      audioLipSync: 30,
      sourceVerification: 5,
      ethicalTransparency: 0
    },
    hotspots: [
      {
        id: 'jawline',
        num: 1,
        zoneLabel: '1. Разминаване между устни и звук',
        finding: 'Движението на устните изостава от синтезирания глас, а областта около устата е умишлено замъглена.',
        isAnomaly: true
      },
      {
        id: 'eyes',
        num: 2,
        zoneLabel: '2. Липса на естествено мигане',
        finding: 'За 40 секунди видео лицето не мига нито веднъж, а интонацията на гласа е монотонна и роботизирана.',
        isAnomaly: true
      },
      {
        id: 'lighting',
        num: 3,
        zoneLabel: '3. Умишлено влошено качество (компресия)',
        finding: 'Авторите са понижили резолюцията на видеото, за да скрият пикселните следи от Генератора (GAN).',
        isAnomaly: true
      },
      {
        id: 'label',
        num: 4,
        zoneLabel: '4. Липса на етикет и официален източник',
        finding: 'Нито една официална новинарска агенция или институционален сайт не потвърждава съществуването на такова изявление.',
        isAnomaly: true
      }
    ],
    forensicSummary:
      'Класическа злоупотреба с Deepfake за дезинформация и манипулиране на общественото мнение. Нарушава правилата за задължително етикетиране на синтетични медии.',
    recommendedAction:
      'НЕ споделяйте клипа! Проверете официалните информационни канали и докладвайте публикацията за фалшиво немаркирано съдържание.'
  },
  {
    id: 'profile-extortion',
    num: 4,
    shortTitle: '4. Изнудване със снимки от профил',
    title: 'Казус 4: Злонамерено генериране на компрометиращ колаж от публични снимки в социална мрежа',
    categoryBadge: 'Киберсигурност и лични данни',
    contextDescription:
      'Непознат профил изтегля 15 публични селфита на ученик от социална мрежа, генерира фалшиво компрометиращо изображение и иска паричен превод, за да не го разпространи.',
    labelStatus: 'БЕЗ етикет (престъпна злоупотреба и изнудване)',
    isLabeled: false,
    riskLevelLabel: 'Критичен личен риск (Злонамерена атака и изнудване)',
    correctVerdict: 'malicious-unlabeled',
    indicators: {
      visualIntegrity: 42,
      audioLipSync: 40,
      sourceVerification: 10,
      ethicalTransparency: 0
    },
    hotspots: [
      {
        id: 'jawline',
        num: 1,
        zoneLabel: '1. Сглобка на врата и раменете',
        finding: 'Лицето е взето от реална профилна снимка на ученика, но е пришито към чуждо тяло с различен ъгъл на заснемане.',
        isAnomaly: true
      },
      {
        id: 'eyes',
        num: 2,
        zoneLabel: '2. Деформации на пръстите и фона',
        finding: 'Генеративният модел е оставил шест пръста на ръката и изкривени надписи върху предметите на заден план.',
        isAnomaly: true
      },
      {
        id: 'lighting',
        num: 3,
        zoneLabel: '3. Източник на входните данни',
        finding: 'Използвани са свободно достъпни снимки от публичен профил без ограничение на видимостта за непознати.',
        isAnomaly: true
      },
      {
        id: 'label',
        num: 4,
        zoneLabel: '4. Правна квалификация и защита',
        finding: 'Използването на Deepfake за клевета и изнудване е престъпление - никога не се плаща откуп на изнудвачи.',
        isAnomaly: true
      }
    ],
    forensicSummary:
      'Всяка снимка, публикувана публично в интернет, може да бъде използвана като входни данни за обучение на Deepfake модел с нежелани цели.',
    recommendedAction:
      'Не плащайте и не отговаряйте на изнудвача! Запазете доказателствата (екранни снимки), уведомете родител/учител и ограничете профила си само за приятели.'
  }
];
