// Pure data models and simulation functions for Grade 8 Lesson 4.1:
// "Урок 4.1: Въведение в изкуствения интелект" (it-8-4-1).
// All text uses standard hyphens (-) and Euro (€) where applicable.

export function esc(value: unknown): string {
  return String(value == null ? '' : value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

// ============================================================================
// 1. AI Spectrum Telemetry Sandbox (ANI / AGI / ASI) - Section 1
// ============================================================================

export type AiStageId = 'ani' | 'agi' | 'asi';

export interface AiStageMeta {
  id: AiStageId;
  code: string;
  title: string;
  englishName: string;
  statusBadge: string;
  ringRadius: number;
  ringColor: string;
  scopeSummary: string;
  icon: string;
}

export interface AiSystemCase {
  id: string;
  orderIndex: number;
  name: string;
  shortLabel: string;
  subtitle: string;
  icon: string;
  stageId: AiStageId;
  capabilities: {
    narrowTask: number;     // Axis 1: Език, текст и код (0..100)
    languageLogic: number;  // Axis 2: Стратегически игри - Шах/Го (0..100)
    crossDomain: number;    // Axis 3: Физическа среда и управление (0..100)
    selfAwareness: number;  // Axis 4: Медицински и научен анализ (0..100)
    superHumanAll: number;  // Axis 5: Самосъзнание и универсален пренос (0..100)
  };
  domainScores: {
    languageAndCode: number;
    strategyGames: number;
    physicalWorld: number;
    scienceAndMedicine: number;
    selfAwareTransfer: number;
  };
  canDo: string;
  cannotDo: string;
  architecturalNote: string;
  misconceptionAlert?: string;
}

export const AI_STAGES: AiStageMeta[] = [
  {
    id: 'ani',
    code: 'ANI',
    title: 'Етап 1: Тесен ИИ (Слаб ИИ)',
    englishName: 'Artificial Narrow Intelligence',
    statusBadge: 'Реализиран днес',
    ringRadius: 44,
    ringColor: '#2563eb',
    scopeSummary: 'Специализиран в една конкретна задача или тясна област на компетентност.',
    icon: 'fa-bullseye'
  },
  {
    id: 'agi',
    code: 'AGI',
    title: 'Етап 2: Общ ИИ (Силен ИИ)',
    englishName: 'Artificial General Intelligence',
    statusBadge: 'Концептуален етап',
    ringRadius: 72,
    ringColor: '#8b5cf6',
    scopeSummary: 'Способен да учи, разбира, планира и решава задачи във всякакви области като човек.',
    icon: 'fa-brain'
  },
  {
    id: 'asi',
    code: 'ASI',
    title: 'Етап 3: Супер ИИ',
    englishName: 'Artificial Superintelligence',
    statusBadge: 'Хипотетичен етап',
    ringRadius: 96,
    ringColor: '#f97316',
    scopeSummary: 'Превъзхожда човешкия интелект във всички сфери - наука, творчество и социални умения.',
    icon: 'fa-atom'
  }
];

export const AI_SYSTEM_CASES: AiSystemCase[] = [
  {
    id: 'spam-filter',
    orderIndex: 1,
    name: 'Спам филтър за електронна поща',
    shortLabel: 'Спам филтър',
    subtitle: 'Едноцелеви класификатор на входящи писма',
    icon: 'fa-envelope-circle-check',
    stageId: 'ani',
    capabilities: {
      narrowTask: 88,
      languageLogic: 35,
      crossDomain: 0,
      selfAwareness: 0,
      superHumanAll: 0
    },
    domainScores: {
      languageAndCode: 45,
      strategyGames: 0,
      physicalWorld: 0,
      scienceAndMedicine: 0,
      selfAwareTransfer: 0
    },
    canDo: 'Анализира хиляди имейли в секунда по ключови думи и податели и отделя нежеланата поща.',
    cannotDo: 'Не може да води диалог, да играе шах, да разпознава глас или да управлява устройство.',
    architecturalNote: 'Класически Тесен ИИ (ANI) - покрива само една тясна ос от радара (статистическа проверка на писма).'
  },
  {
    id: 'voice-assistant',
    orderIndex: 2,
    name: 'Гласови асистенти (Siri, Alexa, Google Assistant)',
    shortLabel: 'Siri / Alexa',
    subtitle: 'Разпознаване на реч и изпълнение на гласови заявки',
    icon: 'fa-microphone-lines',
    stageId: 'ani',
    capabilities: {
      narrowTask: 92,
      languageLogic: 62,
      crossDomain: 12,
      selfAwareness: 0,
      superHumanAll: 0
    },
    domainScores: {
      languageAndCode: 65,
      strategyGames: 0,
      physicalWorld: 35,
      scienceAndMedicine: 0,
      selfAwareTransfer: 0
    },
    canDo: 'Преобразува глас в текст, настройва аларми, управлява умен дом и търси справочна информация.',
    cannotDo: 'Обърква се при двусмислени команди и има 0% способност за самостоятелно учене в непозната област.',
    architecturalNote: 'Интелигентен агент от категорията Тесен ИИ (ANI) - работи само по предварително зададени шаблони за команди.'
  },
  {
    id: 'chess-alphago',
    orderIndex: 3,
    name: 'Deep Blue и AlphaGo',
    shortLabel: 'Deep Blue / AlphaGo',
    subtitle: 'Стратегически системи за шах и древната игра Го',
    icon: 'fa-chess-knight',
    stageId: 'ani',
    capabilities: {
      narrowTask: 99,
      languageLogic: 10,
      crossDomain: 5,
      selfAwareness: 0,
      superHumanAll: 0
    },
    domainScores: {
      languageAndCode: 0,
      strategyGames: 99,
      physicalWorld: 0,
      scienceAndMedicine: 0,
      selfAwareTransfer: 0
    },
    canDo: 'Изчислява милиони ходове и побеждава световните шампиони Гари Каспаров (1997) и Ли Седол (2016-2017).',
    cannotDo: 'Има 0% компетентност във всички останали области - не може да води разговор или да разчете снимка.',
    architecturalNote: 'Върхово постижение на Тесния ИИ (ANI) - на радара образува остър връх само върху оста „Стратегически игри“.'
  },
  {
    id: 'chatgpt-gemini',
    orderIndex: 4,
    name: 'ChatGPT, Gemini и Copilot (Големи езикови модели)',
    shortLabel: 'ChatGPT / Gemini',
    subtitle: 'Генеративни модели за текст, код и изображения',
    icon: 'fa-comments',
    stageId: 'ani',
    capabilities: {
      narrowTask: 96,
      languageLogic: 94,
      crossDomain: 28,
      selfAwareness: 0,
      superHumanAll: 0
    },
    domainScores: {
      languageAndCode: 94,
      strategyGames: 35,
      physicalWorld: 0,
      scienceAndMedicine: 55,
      selfAwareTransfer: 0
    },
    canDo: 'Води естествен диалог, превежда, обобщава документи, пише програмен код и описва изображения.',
    cannotDo: 'Има 0% самосъзнание и собствен житейски опит - само предсказва най-вероятните следващи думи (токени).',
    architecturalNote: 'Най-развитата форма на Тесен ИИ (ANI) днес. Покрива езиковата ос, но остава на 0% при самосъзнание и физическа автономност.',
    misconceptionAlert: 'Генеративните модели като ChatGPT и Gemini често се приемат за Общ ИИ (AGI), но те са високоразвит Тесен ИИ (ANI) без самосъзнание.'
  },
  {
    id: 'agi-android',
    orderIndex: 5,
    name: 'Общ ИИ - AGI (Универсален когнитивен интелект)',
    shortLabel: 'Общ ИИ (AGI)',
    subtitle: 'Концептуален етап: интелект на нивото на човека във всяка област',
    icon: 'fa-brain',
    stageId: 'agi',
    capabilities: {
      narrowTask: 88,
      languageLogic: 88,
      crossDomain: 85,
      selfAwareness: 85,
      superHumanAll: 20
    },
    domainScores: {
      languageAndCode: 85,
      strategyGames: 85,
      physicalWorld: 85,
      scienceAndMedicine: 85,
      selfAwareTransfer: 85
    },
    canDo: 'Учи самостоятелно нови умения, пренася опит от една наука в друга и се адаптира към непознати ситуации като човек.',
    cannotDo: 'Все още не е създаден в реалността - съществува само като концептуален втори етап и научна цел.',
    architecturalNote: 'Общ ИИ (AGI) - на радара образува равномерен петоъгълник по всички 5 оси на нивото на човешкия интелект.'
  },
  {
    id: 'asi-supermind',
    orderIndex: 6,
    name: 'Супер ИИ - ASI (Хипотетичен свръхинтелект)',
    shortLabel: 'Супер ИИ (ASI)',
    subtitle: 'Хипотетичен етап: надминава всички хора във всяка сфера',
    icon: 'fa-atom',
    stageId: 'asi',
    capabilities: {
      narrowTask: 100,
      languageLogic: 100,
      crossDomain: 100,
      selfAwareness: 100,
      superHumanAll: 100
    },
    domainScores: {
      languageAndCode: 100,
      strategyGames: 100,
      physicalWorld: 100,
      scienceAndMedicine: 100,
      selfAwareTransfer: 100
    },
    canDo: 'Прави фундаментални научни открития, твори изкуство и решава глобални проблеми отвъд предела на човешкия ум.',
    cannotDo: 'Изцяло хипотетичен бъдещ етап, който поставя сериозни въпроси за етиката, контрола и безопасността.',
    architecturalNote: 'Супер ИИ (ASI) - запълва на 100% външния свръхчовешки контур на радара по всички пет измерения.'
  }
];

export function getSpectrumCaseById(caseId: string): AiSystemCase {
  return AI_SYSTEM_CASES.find(c => c.id === caseId) || AI_SYSTEM_CASES[3];
}

export function getStageMetaById(stageId: AiStageId): AiStageMeta {
  return AI_STAGES.find(s => s.id === stageId) || AI_STAGES[0];
}

// ============================================================================
// 2. AI History Curve & Era Machine Terminal - Section 2
// ============================================================================

export interface HistoricalTestProbe {
  id: string;
  label: string;
  userPrompt: string;
  internalProcess: string;
  machineOutput: string;
  limitationNote: string;
}

export interface HistoryCurvePoint {
  id: string;
  year: number;
  yearLabel: string;
  shortTitle: string;
  xPercent: number;
  yPercent: number; // height on the progress/funding curve (0..100)
  eraBadge: string;
  fundingStatus: string;
  architectureType: string;
  icon: string;
  factSummary: string;
  probes: HistoricalTestProbe[];
}

export const HISTORY_CURVE_POINTS: HistoryCurvePoint[] = [
  {
    id: 'turing-1950',
    year: 1950,
    yearLabel: '1950 - 1956',
    shortTitle: 'Тест на Тюринг и Дартмут',
    xPercent: 8,
    yPercent: 45,
    eraBadge: 'Раждане на науката',
    fundingStatus: 'Висок академичен ентусиазъм',
    architectureType: 'Теоретични модели и логически символи',
    icon: 'fa-compass-drafting',
    factSummary: 'През 1950 г. Алън Тюринг предлага „Имитационната игра“ (Тест на Тюринг), а през 1955-1956 г. Джон Маккарти въвежда термина „изкуствен интелект“ за конференцията в Дартмут.',
    probes: [
      {
        id: 'chat',
        label: 'Тест на съдията (Текстов канал)',
        userPrompt: 'Съдия: „Напиши сонет на тема: Мостът над река Форт.“',
        internalProcess: 'Теоретичен телетипен терминал: Машината трябва да отговори така, че съдията да не различи компютъра от човека.',
        machineOutput: '„Моля, не ме карайте да пиша поезия - никога не съм бил добър в римите.“',
        limitationNote: 'Тюринг посочва, че машината може да използва остроумно измъкване, за да имитира човешко поведение.'
      },
      {
        id: 'math',
        label: 'Аритметичен капан',
        userPrompt: 'Съдия: „Събери 34957 и 70764.“',
        internalProcess: 'Изчакване от 30 секунди преди извеждане на отговора, за да не се издаде мигновената компютърна скорост.',
        machineOutput: '„(След пауза) Отговорът е 105720.“',
        limitationNote: 'Ако компютърът отговори за милисекунда, съдията веднага ще разбере, че срещу него стои машина.'
      }
    ]
  },
  {
    id: 'eliza-1964',
    year: 1964,
    yearLabel: '1961 - 1966',
    shortTitle: 'Unimate, ELIZA и Shakey',
    xPercent: 28,
    yPercent: 66,
    eraBadge: 'Ранни чатботове и роботи',
    fundingStatus: 'Щедро финансиране на ранни лаборатории',
    architectureType: 'Езикови шаблони и заместване на ключови думи',
    icon: 'fa-robot',
    factSummary: 'През 1961 г. индустриалният робот Unimate влиза в General Motors, през 1964 г. Джоузеф Вайценбаум създава чатбота-психотерапевт ELIZA, а през 1966 г. се появява мобилният робот Shakey.',
    probes: [
      {
        id: 'sad',
        label: 'Емоционално споделяне',
        userPrompt: 'Потребител: „Днес се чувствам много уморен от училище.“',
        internalProcess: 'Търсене на шаблон: Намерена ключова дума [се чувствам X] -> Преобразуване във въпрос [Защо се чувствате X?].',
        machineOutput: 'ELIZA: „Защо се чувствате много уморен от училище?“',
        limitationNote: 'ELIZA изобщо не разбира какво е „училище“ или „умора“ - тя просто обръща граматическата конструкция.'
      },
      {
        id: 'nonsense',
        label: 'Проверка за истинско разбиране',
        userPrompt: 'Потребител: „Зеленият калкулатор мечтае за космоса.“',
        internalProcess: 'Липсва разпозната ключова дума -> Избор на универсален резервен отговор от списъка.',
        machineOutput: 'ELIZA: „Разкажете ми повече за това. Какво ви кара да мислите така?“',
        limitationNote: 'Шаблонният алгоритъм не разпознава абсурдното твърдение, защото няма модел на реалния свят.'
      }
    ]
  },
  {
    id: 'winter-1980',
    year: 1982,
    yearLabel: '1980-те',
    shortTitle: 'Експертни системи и „Зима на ИИ“',
    xPercent: 50,
    yPercent: 20,
    eraBadge: 'Зима на ИИ (AI Winter)',
    fundingStatus: 'Рязък спад на инвестициите и разочарование',
    architectureType: 'Експертни системи с ръчни правила „АКО - ТОГАВА“',
    icon: 'fa-snowflake',
    factSummary: 'Експертните системи от 80-те години използват бази от знания и хиляди ръчно написани правила, но не могат сами да се самообучават от нови случаи. Високите разходи водят до „Зимата на ИИ“.',
    probes: [
      {
        id: 'known-rule',
        label: 'Случай от базата правила',
        userPrompt: 'Вход: „Температура = 38.5 °C И Болки в гърлото = ДА“',
        internalProcess: 'Проверка на правило #412: IF (temp > 38.0 AND throat_pain == true) THEN diagnose("Вероятна вирусна инфекция").',
        machineOutput: 'ЕКСПЕРТНА СИСТЕМА: „Съответствие с правило #412: Препоръчва се преглед за вирусна инфекция.“',
        limitationNote: 'При точно съвпадение с предварително въведените правила системата работи надеждно.'
      },
      {
        id: 'novel-case',
        label: 'Непозната ситуация извън правилата',
        userPrompt: 'Вход: „Пациентът изпраща рентгенова снимка с нетипична сянка.“',
        internalProcess: 'ГРЕШКА: Няма правило за обработка на сурови пиксели от изображение. Липсва способност за самообучение.',
        machineOutput: 'ЕКСПЕРТНА СИСТЕМА: „SYNTAX ERROR / Няма намерено правило в базата знания.“',
        limitationNote: 'Точно тази неспособност за адаптация и скъпата поддръжка предизвикват „Зимата на ИИ“.'
      }
    ]
  },
  {
    id: 'deepblue-1997',
    year: 1997,
    yearLabel: '1997 - 2011',
    shortTitle: 'Deep Blue (1997) и IBM Watson (2011)',
    xPercent: 72,
    yPercent: 74,
    eraBadge: 'Завръщане чрез изчислителна мощ',
    fundingStatus: 'Нов подем в индустрията',
    architectureType: 'Търсене в дърво на ходовете и статистически анализ',
    icon: 'fa-chess',
    factSummary: 'През 1997 г. суперкомпютърът Deep Blue на IBM побеждава световния шампион по шах Гари Каспаров, а през 2011 г. IBM Watson печели телевизионното състезание Jeopardy! срещу шампионите.',
    probes: [
      {
        id: 'chess-move',
        label: 'Партия шах срещу Каспаров',
        userPrompt: 'Позиция на дъската: 19-и ход в 6-ата решаваща партия (1997 г.).',
        internalProcess: 'Оценка на 200 000 000 шахматни позиции в секунда чрез специализирани хардуерни чипове.',
        machineOutput: 'Deep Blue: „Жертва на кон на полето e6 (Кxe6) - форсирано предимство за 6 хода напред.“',
        limitationNote: 'Огромна изчислителна мощ, но тясно ограничена само до правилата на шахматната дъска (ANI).'
      },
      {
        id: 'jeopardy',
        label: 'Въпрос от състезанието Jeopardy! (2011)',
        userPrompt: 'Категория: История на ИТ - „Този учен предлага тест за машинна интелигентност през 1950 г.“',
        internalProcess: 'IBM Watson: Паралелно търсене в милиони страници енциклопедии -> Вероятностна оценка: Алън Тюринг (99.4%).',
        machineOutput: 'IBM Watson: „Кой е Алън Тюринг?“',
        limitationNote: 'Watson анализира естествен език статистически, без да притежава човешко съзнание.'
      }
    ]
  },
  {
    id: 'modern-2016',
    year: 2017,
    yearLabel: '2014 - Днес',
    shortTitle: 'Goostman, Tay, AlphaGo и съвременни модели',
    xPercent: 92,
    yPercent: 95,
    eraBadge: 'Невронни мрежи и самообучение',
    fundingStatus: 'Глобален технологичен бум',
    architectureType: 'Дълбоки невронни мрежи и машинно самообучение',
    icon: 'fa-microchip',
    factSummary: 'През 2014 г. чатботът Eugene Goostman заблуждава 33% от съдиите, през 2016 г. ботът Tay на Microsoft се проваля заради нефилтрирано обучение от злонамерени коментари, а през 2016-2017 г. AlphaGo триумфира в играта Го.',
    probes: [
      {
        id: 'tay-lesson',
        label: 'Експериментът с бота Tay (2016)',
        userPrompt: 'Вход от социалните мрежи: Злонамерени потребители подават обидни фрази с команда „повтори след мен“.',
        internalProcess: 'Невронно самообучение без защитни етични филтри -> Моделът копира подадените токсични модели на реч.',
        machineOutput: 'СИСТЕМЕН АЛАРМЕН СТОП: Microsoft спира Tay само след 16 часа работа.',
        limitationNote: 'Ключов урок: Качеството и безопасността на ИИ зависят пряко от чистотата на данните и защитните ограничения.'
      },
      {
        id: 'alphago-move',
        label: 'AlphaGo - Ход № 37 в играта Го (2016-2017)',
        userPrompt: 'Състояние на дъската 19x19: Повече възможни позиции от атомите във Вселената.',
        internalProcess: 'Дълбоки невронни мрежи (Policy & Value Networks), обучени чрез милиони партии срещу самия себе си.',
        machineOutput: 'AlphaGo: „Изненадващ ход на петата линия - стратегия, немислима за традиционните правила.“',
        limitationNote: 'Демонстрира силата на съвременното машинно обучение, което открива решения чрез опит, а не чрез готови формули.'
      }
    ]
  }
];

export function getClosestHistoryPoint(yearValue: number): HistoryCurvePoint {
  let closest = HISTORY_CURVE_POINTS[0];
  let minDiff = Math.abs(yearValue - closest.year);
  for (const pt of HISTORY_CURVE_POINTS) {
    const diff = Math.abs(yearValue - pt.year);
    if (diff < minDiff) {
      minDiff = diff;
      closest = pt;
    }
  }
  return closest;
}

// ============================================================================
// 3. Smart Agent & Smart Home Command Constructor - Section 3
// ============================================================================

export interface SmartAssistantProfile {
  id: 'siri' | 'google' | 'alexa' | 'cortana';
  name: string;
  company: string;
  icon: string;
  primaryRole: string;
  keyFeature: string;
}

export const SMART_ASSISTANTS: SmartAssistantProfile[] = [
  {
    id: 'alexa',
    name: 'Alexa',
    company: 'Amazon',
    icon: 'fa-house-signal',
    primaryRole: 'Управлява умен дом (осветление, термостат), пуска музика и чете новини.',
    keyFeature: 'Централен гласов контролер за домашна автоматизация (Smart Home).'
  },
  {
    id: 'google',
    name: 'Google Assistant',
    company: 'Google',
    icon: 'fa-microphone-lines',
    primaryRole: 'Отговаря на въпроси, навигира, превежда и изпраща съобщения без ръце.',
    keyFeature: 'Гласов достъп (достъпност за хора със зрителни или двигателни затруднения).'
  },
  {
    id: 'siri',
    name: 'Siri',
    company: 'Apple',
    icon: 'fa-wave-square',
    primaryRole: 'Гласови команди за обаждания, аларми, напомняния и календар в iOS/macOS.',
    keyFeature: 'Бърза организация на личния график и управление без ръце (hands-free).'
  },
  {
    id: 'cortana',
    name: 'Cortana / Copilot',
    company: 'Microsoft',
    icon: 'fa-calendar-check',
    primaryRole: 'Организация на работни задачи, календарни събития и документи в Windows.',
    keyFeature: 'Синхронизация със системния календар и учебните/работните задачи.'
  }
];

export interface CommandParameterOption {
  id: string;
  label: string;
  isPrecise: boolean;
}

export interface SmartRoomMission {
  id: string;
  assistantId: SmartAssistantProfile['id'];
  title: string;
  goalText: string;
  actions: CommandParameterOption[];
  targets: CommandParameterOption[];
  values: CommandParameterOption[];
}

export const SMART_ROOM_MISSIONS: SmartRoomMission[] = [
  {
    id: 'alexa-home',
    assistantId: 'alexa',
    title: '1. Умен дом (Alexa)',
    goalText: 'Цел: Намалете осветлението в хола на 30% и настройте термостата на 21 °C.',
    actions: [
      { id: 'vague-act', label: '„Направи го по-приятно...“ (неясен глагол)', isPrecise: false },
      { id: 'precise-act', label: '„Намали осветлението и задай температура...“ (точно действие)', isPrecise: true }
    ],
    targets: [
      { id: 'vague-tgt', label: '„...тук в къщата...“ (липсва устройство и стая)', isPrecise: false },
      { id: 'precise-tgt', label: '„...на лампите в хола и термостата...“ (конкретни устройства)', isPrecise: true }
    ],
    values: [
      { id: 'vague-val', label: '„...за вечерта.“ (липсват числови стойности)', isPrecise: false },
      { id: 'precise-val', label: '„...на 30% яркост и 21 °C.“ (измерими параметри)', isPrecise: true }
    ]
  },
  {
    id: 'google-access',
    assistantId: 'google',
    title: '2. Достъпност без ръце (Google)',
    goalText: 'Цел: Чрез гласова команда (hands-free) изпратете съобщение на Мама, че пристигате след 15 мин. с автобус № 94.',
    actions: [
      { id: 'vague-act', label: '„Кажи нещо...“ (неясно действие)', isPrecise: false },
      { id: 'precise-act', label: '„Изпрати гласово/текстово съобщение...“ (точно действие)', isPrecise: true }
    ],
    targets: [
      { id: 'vague-tgt', label: '„...по телефона...“ (липсва получател)', isPrecise: false },
      { id: 'precise-tgt', label: '„...до контакт Мама...“ (конкретен получател)', isPrecise: true }
    ],
    values: [
      { id: 'vague-val', label: '„...че идвам скоро.“ (неясно време и маршрут)', isPrecise: false },
      { id: 'precise-val', label: '„...Пристигам след 15 минути с автобус № 94.“ (точен текст)', isPrecise: true }
    ]
  },
  {
    id: 'siri-schedule',
    assistantId: 'siri',
    title: '3. Управление на времето (Siri / Cortana)',
    goalText: 'Цел: Създайте напомняне за утре точно в 16:30 ч. да предадете архива по ИТ.',
    actions: [
      { id: 'vague-act', label: '„Имам проект по ИТ...“ (твърдение вместо команда)', isPrecise: false },
      { id: 'precise-act', label: '„Създай напомняне в календара...“ (ясно действие)', isPrecise: true }
    ],
    targets: [
      { id: 'vague-tgt', label: '„...за домашната работа...“ (неконкретна задача)', isPrecise: false },
      { id: 'precise-tgt', label: '„...Предай архива по информационни технологии...“ (точна задача)', isPrecise: true }
    ],
    values: [
      { id: 'vague-val', label: '„...утре следобед.“ (липсва точен час)', isPrecise: false },
      { id: 'precise-val', label: '„...за утре в 16:30 часа.“ (точна дата и час)', isPrecise: true }
    ]
  }
];

export interface SmartRoomSimulationState {
  clarityPercent: number;
  statusLevel: 'ambiguous' | 'partial' | 'precise';
  assembledCommand: string;
  agentReply: string;
  diagnosticMessage: string;
  roomState: {
    lampBrightness: number; // 0..100
    thermostatTemp: number; // 18..26
    reminderTime: string;
    reminderTitle: string;
    voiceMessageRecipient: string;
    voiceMessageBody: string;
  };
}

export function simulateSmartAgentCommand(
  mission: SmartRoomMission,
  actionId: string,
  targetId: string,
  valueId: string
): SmartRoomSimulationState {
  const act = mission.actions.find(a => a.id === actionId) || mission.actions[0];
  const tgt = mission.targets.find(t => t.id === targetId) || mission.targets[0];
  const val = mission.values.find(v => v.id === valueId) || mission.values[0];

  const preciseCount = (act.isPrecise ? 1 : 0) + (tgt.isPrecise ? 1 : 0) + (val.isPrecise ? 1 : 0);
  const clarityPercent = Math.round((preciseCount / 3) * 100);
  const statusLevel: SmartRoomSimulationState['statusLevel'] =
    preciseCount === 3 ? 'precise' : preciseCount === 0 ? 'ambiguous' : 'partial';

  const cleanPart = (s: string) => s.replace(/\s*\([^)]*\)\s*/g, '').replace(/[„“\.]/g, '').trim();
  const assembledCommand = `„${cleanPart(act.label)} ${cleanPart(tgt.label)} ${cleanPart(val.label)}.“`;

  const roomState = {
    lampBrightness: 85,
    thermostatTemp: 24,
    reminderTime: '09:00 ч. (по подразбиране)',
    reminderTitle: 'Неуточнена задача',
    voiceMessageRecipient: 'Неизвестен контакт',
    voiceMessageBody: 'Изчакване на точен текст...'
  };

  let agentReply = '';
  let diagnosticMessage = '';

  if (mission.id === 'alexa-home') {
    if (preciseCount === 3) {
      roomState.lampBrightness = 30;
      roomState.thermostatTemp = 21;
      agentReply = 'Alexa: „Готово! Осветлението в хола е намалено на 30%, а термостатът е настроен на 21 °C.“';
      diagnosticMessage = 'Недвусмислена заявка (100% яснота): Посочени са точен глагол за действие, конкретни устройства в стаята и измерими числови стойности.';
    } else if (preciseCount === 0) {
      roomState.lampBrightness = 100;
      roomState.thermostatTemp = 25;
      agentReply = 'Alexa: „Не разбирам какво означава по-приятно. Кое устройство и каква стойност желаете?“';
      diagnosticMessage = 'Двусмислена заявка: Умният агент не притежава човешка интуиция и не знае кои устройства да промени.';
    } else {
      roomState.lampBrightness = tgt.isPrecise ? 50 : 100;
      roomState.thermostatTemp = val.isPrecise ? 21 : 24;
      agentReply = 'Alexa: „Не всички параметри са уточнени. Моля, посочете точна стая, процент за осветлението и градуси.“';
      diagnosticMessage = 'Непълна заявка: Липсва поне един от трите задължителни елемента (действие, целево устройство или точна стойност).';
    }
  } else if (mission.id === 'google-access') {
    if (preciseCount === 3) {
      roomState.voiceMessageRecipient = 'Мама (Потвърден контакт)';
      roomState.voiceMessageBody = '„Пристигам след 15 минути с автобус № 94.“';
      agentReply = 'Google Assistant: „Изпращам съобщение до Мама: Пристигам след 15 минути с автобус № 94.“';
      diagnosticMessage = 'Отлично! Гласовото управление без ръце (hands-free) осигурява пълна достъпност, когато командата съдържа действие, получател и точен текст.';
    } else {
      roomState.voiceMessageRecipient = tgt.isPrecise ? 'Мама' : 'Липсва получател (?)';
      roomState.voiceMessageBody = val.isPrecise ? '„Пристигам след 15 мин. с автобус № 94“' : '„Идвам скоро“ (неясно)';
      agentReply = 'Google Assistant: „За да изпратя съобщение без докосване на екрана, уточнете командата, контакта и съдържанието.“';
      diagnosticMessage = 'Непълна гласова команда: Асистентът се нуждае от едновременно посочване на действие, контакт и точен текст.';
    }
  } else {
    if (preciseCount === 3) {
      roomState.reminderTime = 'Утре · 16:30 ч.';
      roomState.reminderTitle = 'Предай архива по ИТ';
      agentReply = 'Siri / Cortana: „Записах напомняне за утре в 16:30 ч.: Предай архива по информационни технологии.“';
      diagnosticMessage = 'Прецизна организация на времето: Командата съдържа ясен глагол, конкретно име на задачата и точен час.';
    } else {
      roomState.reminderTime = val.isPrecise ? 'Утре · 16:30 ч.' : 'Утре · 09:00 ч. (случаен час)';
      roomState.reminderTitle = tgt.isPrecise ? 'Предай архива по ИТ' : 'Обща бележка (?)';
      agentReply = 'Siri / Cortana: „Внимание: Без точен час и ясна команда напомнянето може да се запише в неподходящо време.“';
      diagnosticMessage = 'Липсва прецизност: За управление на графика винаги задавайте действие („Създай напомняне“), тема и точен час.';
    }
  }

  return {
    clarityPercent,
    statusLevel,
    assembledCommand,
    agentReply,
    diagnosticMessage,
    roomState
  };
}

// ============================================================================
// 4. Personalization Algorithm & Privacy Shield Simulator - Section 4
// ============================================================================

export type UserInterestTopic = 'tech' | 'sports' | 'music';

export interface PrivacySimulatorConfig {
  topic: UserInterestTopic;
  watchHistoryTracking: boolean;
  commercialAdProfiling: boolean;
  locationAndContactsSharing: boolean;
  diversityBoostPercent: number; // 0..100
}

export interface SimulatedFeedCard {
  id: string;
  categoryBadge: string;
  badgeTone: 'bubble' | 'commercial' | 'diverse';
  title: string;
  reasonNote: string;
  icon: string;
}

export interface PrivacySimulationResult {
  bubbleSharePercent: number;
  commercialSharePercent: number;
  diverseSharePercent: number;
  dataExposureScore: number; // 0..100
  exposureLevelLabel: string;
  monCurriculumVerdict: string;
  feedCards: SimulatedFeedCard[];
}

export function simulatePersonalizationFeed(
  config: PrivacySimulatorConfig
): PrivacySimulationResult {
  let exposure = 15;
  if (config.watchHistoryTracking) exposure += 30;
  if (config.commercialAdProfiling) exposure += 35;
  if (config.locationAndContactsSharing) exposure += 20;
  const dataExposureScore = Math.min(100, Math.max(0, exposure));

  const rawCommercial = config.commercialAdProfiling
    ? (config.locationAndContactsSharing ? 38 : 28)
    : 8;
  const rawDiversity = Math.round(12 + (config.diversityBoostPercent * 0.55));
  const clampedDiversity = Math.min(100 - rawCommercial - 10, Math.max(10, rawDiversity));
  const bubbleSharePercent = Math.max(10, 100 - rawCommercial - clampedDiversity);
  const commercialSharePercent = rawCommercial;
  const diverseSharePercent = 100 - bubbleSharePercent - commercialSharePercent;

  const exposureLevelLabel =
    dataExposureScore >= 70
      ? 'Висок риск за личните данни и силно търговско насочване'
      : dataExposureScore >= 45
        ? 'Умерено профилиране - част от данните се използват за реклама'
        : 'Защитен профил - минимално проследяване и балансиран поток';

  const topicLabels: Record<UserInterestTopic, { name: string; item: string; ad: string }> = {
    tech: {
      name: 'Гейминг и технологии',
      item: 'Топ 10 гейминг клавиатури - част 14 (еднотипно видео)',
      ad: 'ПРОМОЦИЯ: Купи гейминг слушалки за 89 € само днес в твоя квартал!'
    },
    sports: {
      name: 'Спорт и фитнес',
      item: 'Същите футболни голове отново - част 9 (еднотипно видео)',
      ad: 'СПЕЦИАЛНА ОФЕРТА: Спортен екип за 65 € с доставка до твоя адрес!'
    },
    music: {
      name: 'Музика и концерти',
      item: 'Същият музикален жанр на повторение - микс #12',
      ad: 'ВИП БИЛЕТИ: Концерт близо до теб за 120 € - остават 2 места!'
    }
  };

  const t = topicLabels[config.topic];

  const feedCards: SimulatedFeedCard[] = [
    {
      id: 'card-1',
      categoryBadge: config.watchHistoryTracking
        ? `Информационен балон (${bubbleSharePercent}%)`
        : `Тематичен избор (${bubbleSharePercent}%)`,
      badgeTone: 'bubble',
      title: t.item,
      reasonNote: config.watchHistoryTracking
        ? 'Защо виждате това: Алгоритъмът следи всяка секунда гледане и ви затваря само в една тема.'
        : 'Защо виждате това: Избрана тема без агресивно проследяване на историята.',
      icon: 'fa-repeat'
    },
    {
      id: 'card-2',
      categoryBadge: config.commercialAdProfiling
        ? `Таргетирана реклама (${commercialSharePercent}%)`
        : `Неутрален информационен блок (${commercialSharePercent}%)`,
      badgeTone: config.commercialAdProfiling ? 'commercial' : 'diverse',
      title: config.commercialAdProfiling
        ? t.ad
        : 'Образователна статия: Как работят невронните мрежи и киберсигурността в 8. клас',
      reasonNote: config.commercialAdProfiling
        ? 'Защо виждате това: Разрешили сте рекламно профилиране и алгоритъмът ви насочва към търговски покупки.'
        : 'Защо виждате това: Търговското профилиране е ограничено и рекламите не използват личните ви данни.',
      icon: config.commercialAdProfiling ? 'fa-tags' : 'fa-graduation-cap'
    },
    {
      id: 'card-3',
      categoryBadge: `Разнообразни източници (${diverseSharePercent}%)`,
      badgeTone: 'diverse',
      title: 'Наука, изкуство и нови гледни точки извън обичайния ви профил',
      reasonNote:
        config.diversityBoostPercent >= 50
          ? 'Защо виждате това: Високият филтър за разнообразие разширява кръгозора ви и разбива информационния балон.'
          : 'Защо виждате това: Нисък дял на нови теми - увеличете плъзгача за разнообразие.',
      icon: 'fa-globe'
    }
  ];

  const monCurriculumVerdict =
    dataExposureScore >= 70
      ? 'При тези настройки алгоритмите за персонализация събират чувствителни лични данни и ви насочват агресивно към търговски интереси. Изключете рекламното профилиране и геолокацията.'
      : config.diversityBoostPercent < 40
        ? 'Личните ви данни са защитени, но ниският филтър за разнообразие води до „информационен балон“ (виждате само еднотипно съдържание).'
        : 'Ограничихте събирането на лични данни и търговското профилиране, като запазихте балансиран и разнообразен информационен поток.';

  return {
    bubbleSharePercent,
    commercialSharePercent,
    diverseSharePercent,
    dataExposureScore,
    exposureLevelLabel,
    monCurriculumVerdict,
    feedCards
  };
}
