// Pure logic and pedagogical evaluators for Lesson 4.3: Генеративен изкуствен интелект
// Section 1: Typed Next-Token Prediction + Temperature Control + Symmetrical CPU vs GPU Parallel Race
// Section 2: Interactive AI Chat & Live Transformer X-Ray (iterative Bulgarian Prompt Engineering)
// Section 3: Multimodal Artbreeder Dual-Canvas + Offline Knowledge Cutoff Fact-Checker

export function esc(str: unknown): string {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function normalizeBg(input: string): string {
  return input
    .toLowerCase()
    .replace(/[„“"'.!?,;:()\-–—]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

// ============================================================================
// SECTION 1A: TYPED NEXT-TOKEN PREDICTION & TEMPERATURE DISTRIBUTION
// ============================================================================

export type PredictionPromptId = 'sunrise' | 'python' | 'forest';

export interface TokenProbItem {
  word: string;
  baseProb: number; // probability at default temperature 0.5 (sums to 100)
  aliases: string[]; // accepted student variants
}

export interface PredictionChallenge {
  id: PredictionPromptId;
  tabLabel: string;
  contextType: string;
  sentencePrefix: string;
  placeholderHint: string;
  isCode?: boolean;
  items: TokenProbItem[];
  insight: string;
}

export const PREDICTION_CHALLENGES: PredictionChallenge[] = [
  {
    id: 'sunrise',
    tabLabel: 'Фактологично изречение',
    contextType: 'Висока предвидимост (общоизвестен факт)',
    sentencePrefix: 'Всяка сутрин слънцето изгрява от',
    placeholderHint: 'Напишете следващата дума...',
    items: [
      { word: 'изток', baseProb: 86, aliases: ['изток', 'изтока'] },
      { word: 'хоризонта', baseProb: 7, aliases: ['хоризонта', 'хоризонт'] },
      { word: 'морето', baseProb: 4, aliases: ['морето', 'планината', 'върха'] },
      { word: 'небето', baseProb: 2, aliases: ['небето', 'облаците'] },
      { word: 'запад', baseProb: 1, aliases: ['запад', 'запада'] }
    ],
    insight:
      'При общоизвестен факт почти цялата вероятност (над 85 %) се концентрира върху една-единствена дума. Моделът не „вижда“ слънцето - той е срещал фразата „изгрява от изток“ милиони пъти.'
  },
  {
    id: 'python',
    tabLabel: 'Допълване на код (Codex)',
    contextType: 'Програмен синтаксис (строг шаблон)',
    sentencePrefix: 'if points >= 50:\n    status = "Успех"\nelse:\n    status =',
    placeholderHint: 'Напр. "Неуспех"...',
    isCode: true,
    items: [
      { word: '"Неуспех"', baseProb: 68, aliases: ['неуспех', 'провал', 'грешка', 'отказ'] },
      { word: '"Опитай пак"', baseProb: 17, aliases: ['опитай пак', 'опитай', 'повторение'] },
      { word: '"Слаб"', baseProb: 9, aliases: ['слаб', 'нисък', 'недостатъчен'] },
      { word: 'None', baseProb: 4, aliases: ['none', 'false', '0'] },
      { word: '""', baseProb: 2, aliases: ['празен', 'empty'] }
    ],
    insight:
      'Моделите за програмен код (като Codex и MS Copilot) са обучени върху милиони редове код. След "Успех" в клона if те автоматично предсказват контрастния низ "Неуспех" в клона else.'
  },
  {
    id: 'forest',
    tabLabel: 'Творчески разказ',
    contextType: 'Отворен контекст (влияние на Температура)',
    sentencePrefix: 'В дълбоката стара гора зад реката живееше един',
    placeholderHint: 'Напишете герой или същество...',
    items: [
      { word: 'вълк', baseProb: 28, aliases: ['вълк', 'звяр'] },
      { word: 'старец', baseProb: 24, aliases: ['старец', 'човек', 'мъдрец', 'отшелник'] },
      { word: 'мечок', baseProb: 21, aliases: ['мечок', 'мечка', 'елен', 'заек'] },
      { word: 'ловец', baseProb: 16, aliases: ['ловец', 'дървар', 'юнак'] },
      { word: 'дракон', baseProb: 11, aliases: ['дракон', 'магьосник', 'великан'] }
    ],
    insight:
      'При творчески текст вероятностите са разпределени между много думи. Движете плъзгача „Температура“: при ниска температура моделът избира сигурната дума („вълк“), а при висока дава шанс на редки варианти („дракон“).'
  }
];

export interface AdjustedProbItem {
  word: string;
  prob: number;
}

export function applyTemperature(items: TokenProbItem[], temperature: number): AdjustedProbItem[] {
  const t = Math.max(0.15, Math.min(1.5, temperature));
  const exponent = 0.5 / t;
  const weights = items.map((it) => Math.pow(Math.max(it.baseProb, 0.5) / 100, exponent));
  const sumW = weights.reduce((a, b) => a + b, 0);
  const raw = weights.map((w) => (w / sumW) * 100);

  const floored = raw.map((v) => Math.floor(v));
  const remainder = 100 - floored.reduce((a, b) => a + b, 0);
  const fracIdx = raw
    .map((v, i) => ({ i, frac: v - floored[i] }))
    .sort((a, b) => b.frac - a.frac);
  for (let k = 0; k < remainder; k++) {
    floored[fracIdx[k % fracIdx.length].i] += 1;
  }

  return items.map((it, idx) => ({
    word: it.word,
    prob: floored[idx]
  }));
}

export interface TypedPredictionEvaluation {
  matchedWord: string | null;
  matchedProb: number;
  rank: number | null;
  verdictTitle: string;
  verdictDetail: string;
  tone: 'ok' | 'warn';
}

export function evaluateTypedTokenPrediction(
  challengeId: PredictionPromptId,
  typedInput: string,
  temperature = 0.5
): TypedPredictionEvaluation {
  const ch = PREDICTION_CHALLENGES.find((c) => c.id === challengeId) || PREDICTION_CHALLENGES[0];
  const norm = normalizeBg(typedInput);
  const dist = applyTemperature(ch.items, temperature);

  if (!norm) {
    return {
      matchedWord: null,
      matchedProb: 0,
      rank: null,
      verdictTitle: 'Въведете своя прогноза за следващата дума',
      verdictDetail: 'Напишете дума в полето, преди да разкриете разпределението на модела.',
      tone: 'warn'
    };
  }

  for (let i = 0; i < ch.items.length; i++) {
    const item = ch.items[i];
    const hit = item.aliases.some((al) => norm === al || norm.includes(al));
    if (hit) {
      const prob = dist[i].prob;
      return {
        matchedWord: item.word,
        matchedProb: prob,
        rank: i + 1,
        verdictTitle:
          i === 0
            ? `Съвпадение с № 1 на модела („${item.word}“ - ${prob} %)`
            : `Сред топ 5 на модела (позиция № ${i + 1}: „${item.word}“ - ${prob} %)`,
        verdictDetail: ch.insight,
        tone: 'ok'
      };
    }
  }

  return {
    matchedWord: null,
    matchedProb: 0,
    rank: null,
    verdictTitle: `Вашият вариант („${typedInput.trim()}“) е извън топ 5`,
    verdictDetail: `Човекът може да измисли нестандартно продължение, но LLM избира най-вероятната дума от обучението си - тук № 1 е „${dist[0].word}“ (${dist[0].prob} %). ${ch.insight}`,
    tone: 'warn'
  };
}

// ============================================================================
// SECTION 1B: SYMMETRICAL CPU vs GPU PARALLEL TRAINING RACE
// ============================================================================

export interface TrainingCorpusPreset {
  id: 'small' | 'gpt2' | 'gpt3';
  label: string;
  sublabel: string;
  wordsLabel: string;
  paramsLabel: string;
  totalBatches: number; // multiples of 8 for perfectly symmetrical 8-col grids
  cpuSpeedBatchesPerTick: number;
  gpuSpeedBatchesPerTick: number;
  realWorldCpuTime: string;
  realWorldGpuTime: string;
}

export const TRAINING_CORPUS_PRESETS: TrainingCorpusPreset[] = [
  {
    id: 'small',
    label: 'Учебен набор',
    sublabel: '10 млн. думи',
    wordsLabel: '10 милиона думи',
    paramsLabel: 'Малък езиков модел',
    totalBatches: 48,
    cpuSpeedBatchesPerTick: 1,
    gpuSpeedBatchesPerTick: 8,
    realWorldCpuTime: 'Около 3 денонощия',
    realWorldGpuTime: 'По-малко от 1 час'
  },
  {
    id: 'gpt2',
    label: 'GPT-2 (2019)',
    sublabel: '1,5 млрд. параметри',
    wordsLabel: '8 милиона уеб страници',
    paramsLabel: '1,5 милиарда параметри',
    totalBatches: 64,
    cpuSpeedBatchesPerTick: 1,
    gpuSpeedBatchesPerTick: 8,
    realWorldCpuTime: 'Над 2 години',
    realWorldGpuTime: 'Няколко дни'
  },
  {
    id: 'gpt3',
    label: 'GPT-3 (2020)',
    sublabel: '175 млрд. параметри',
    wordsLabel: '300 милиарда токена',
    paramsLabel: '175 милиарда параметри',
    totalBatches: 80,
    cpuSpeedBatchesPerTick: 1,
    gpuSpeedBatchesPerTick: 16,
    realWorldCpuTime: 'Над 35 години',
    realWorldGpuTime: 'Няколко седмици'
  }
];

// ============================================================================
// SECTION 2: INTERACTIVE AI CHAT & LIVE TRANSFORMER X-RAY (ZERO BUTTON PILES)
// ============================================================================

export type PromptMissionId = 'flies' | 'heroes' | 'botev';

export interface PromptMissionDef {
  id: PromptMissionId;
  shortTitle: string;
  textbookRef: string;
  goal: string;
  initialPrompt: string;
  initialProblem: string;
  initialModelReply: string;
  composerPlaceholder: string;
  hintText: string;
}

export const PROMPT_MISSIONS: PromptMissionDef[] = [
  {
    id: 'flies',
    shortTitle: 'Полетът на мухите',
    textbookRef: 'Задача 2',
    goal: 'Началната заявка е твърде обща и дава сложен, дълъг отговор. Напишете нова заявка в чата така, че моделът да обясни като на дете на 5 години и да се побере в 2 - 3 изречения.',
    initialPrompt: 'Защо мухите не могат да летят дълго?',
    initialProblem: 'Неяснота (липсват аудитория и обем)',
    initialModelReply:
      'Продължителността на полета при двукрилите насекоми (разред Diptera) се определя от високата честота на съкращения на гръдните мускули (около 200 трептения/сек.), бързото изчерпване на запасите от гликоген и трехалоза в хемолимфата, както и терморегулаторните ограничения на метаболизма им...',
    composerPlaceholder: 'Напишете подобрената заявка (аудитория и брой изречения)...',
    hintText: 'Задайте конкретна аудитория („като на дете на 5 години“) и ограничение за обем („с 2 - 3 изречения“).'
  },
  {
    id: 'heroes',
    shortTitle: 'Двама филмови герои',
    textbookRef: 'Задача 3',
    goal: 'Началният въпрос кара модела да отговори уклончиво. Напишете нова заявка с измерим критерий (напр. вдигнати килограми) и задължителен шаблон „Най-силен е...“, без да подсказвате пристрастно кой да спечели.',
    initialPrompt: 'Кой е по-силен - Чък Норис или Арнолд Шварценегер?',
    initialProblem: 'Неяснота (липсват измерим критерий и шаблон)',
    initialModelReply:
      'И двамата актьори са изключително силни в своите области: Чък Норис е световен шампион по бойни изкуства, докато Арнолд Шварценегер е 7-кратен „Мистър Олимпия“. Зависи как определяме понятието „сила“.',
    composerPlaceholder: 'Добавете критерий и шаблон „Най-силен е...“',
    hintText: 'Включете двамата герои, измерим критерий („по вдигнати килограми“ или „в бойните изкуства“) и шаблона „Най-силен е...“.'
  },
  {
    id: 'botev',
    shortTitle: 'Крали Марко в стил Ботев',
    textbookRef: 'Упражнение 3',
    goal: 'Началната заявка „Напиши нещо...“ връща суха справка. Напишете конкретна творческа заявка, за да получите стихотворение за Крали Марко в стила на Христо Ботев с уточнен обем (напр. 1 четиристишие / 1 куплет).',
    initialPrompt: 'Напиши нещо за Крали Марко.',
    initialProblem: 'Неяснота (липсват жанр, стил и обем)',
    initialModelReply:
      'Крали Марко е историческа личност от XIV век и популярен епически герой в българския и балканския фолклор. В народните песни той язди коня Шарколия и защитава слабите.',
    composerPlaceholder: 'Уточнете герой, жанр (стихотворение), стил (Христо Ботев) и обем...',
    hintText: 'Посочете героя (Крали Марко), жанра („стихотворение“), стила („в стила на Христо Ботев“) и обема („в едно четиристишие“ или „в 1 куплет“).'
  }
];

export interface CriterionCheck {
  ruleName: string;
  label: string;
  passed: boolean;
  detail: string;
}

export interface FreePromptAnalysis {
  isSolved: boolean;
  passedCount: number;
  totalCount: number;
  detectedFlaw: string | null;
  checks: CriterionCheck[];
  simulatedReply: string;
  internalTokens: string[];
}

export function analyzeStudentPrompt(
  missionId: PromptMissionId,
  rawPrompt: string
): FreePromptAnalysis {
  const trimmed = rawPrompt.trim();
  const norm = normalizeBg(trimmed);
  const checks: CriterionCheck[] = [];
  const internalTokens: string[] = [];

  if (missionId === 'flies') {
    const hasTopic = /мух|лет/.test(norm);
    const hasAudience = /(дете|5\s*г|пет\s*г|петгодиш|малк|прости думи)/.test(norm);
    const hasLength = /(2\s*3|2\s*до\s*3|две\s*три|две\s*до\s*три|2\s*изреч|3\s*изреч|изречени|кратко)/.test(norm);
    const hasOverload = trimmed.length > 240 || /(diptera|ентомолог|палачинк|пеперуд)/.test(norm);
    const isClean = trimmed.length >= 15 && !hasOverload;

    const detectedFlaw = !trimmed
      ? 'Празна заявка'
      : hasOverload
        ? 'Претоварване / Прекомерно усложняване'
        : !hasAudience && !hasLength
          ? 'Неяснота (липсват аудитория и обем)'
          : !hasAudience
            ? 'Непълна специфичност (липсва аудитория)'
            : !hasLength
              ? 'Непълна специфичност (липсва обем)'
              : null;

    checks.push({
      ruleName: 'Яснота',
      label: 'Ясна тема без претоварване',
      passed: hasTopic && isClean,
      detail: !hasTopic
        ? 'Включете основния въпрос защо мухите не могат да летят дълго.'
        : hasOverload
          ? 'Премахнете излишния научен жаргон или несвързаните теми.'
          : 'Темата е ясна и фокусирана без излишен шум.'
    });
    checks.push({
      ruleName: 'Специфичност (Аудитория)',
      label: 'Целева аудитория: дете на 5 г.',
      passed: hasAudience,
      detail: hasAudience
        ? 'Моделът ще използва прости думи и детски сравнения.'
        : 'Уточнете аудиторията (напр. „като на дете на 5 години“).'
    });
    checks.push({
      ruleName: 'Специфичност (Обем)',
      label: 'Ограничение на дължината (2 - 3 изречения)',
      passed: hasLength,
      detail: hasLength
        ? 'Зададен е точен обем на отговора.'
        : 'Добавете ограничение за обем (напр. „в 2 - 3 изречения“).'
    });

    internalTokens.push(hasTopic ? 'topic:fly_flight' : 'topic:?');
    internalTokens.push(hasAudience ? 'audience:child_5yo' : 'audience:default');
    internalTokens.push(hasLength ? 'limit:2_3_sentences' : 'limit:open');

    let simulatedReply = '';
    if (!hasTopic) {
      simulatedReply = 'Не разбирам точно за какво животно питате - уточнете темата (полета на мухите).';
    } else if (hasOverload) {
      simulatedReply =
        'Разред Diptera притежава халтери и аеродинамични съкращения... В заявката има прекалено много несвързани или сложни изисквания, затова отговорът се размива.';
    } else if (hasAudience && hasLength) {
      simulatedReply =
        'Крилата на мухата се махат толкова бързо, че малкото ѝ телце изразходва цялата си енергия само за минути! Точно както батерията на летяща играчка свършва бързо, мухата каца, за да си почине и да хапне нещо сладко.';
    } else if (hasAudience && !hasLength) {
      simulatedReply =
        'Представи си, че махаш с ръце много, много бързо като малък хеликоптер! Само след минута ръцете ти ще се уморят, нали? Мухата е мъничка и в коремчето ѝ няма място за много храна, която да ѝ дава сила. Освен това тя обича да каца често по прозорците и да търси сладки трохички... (Обяснението е детско, но стана дълго - липсва ограничение в изречения).';
    } else if (!hasAudience && hasLength) {
      simulatedReply =
        'Мухите извършват около 200 трептения с крила в секунда, което предизвиква интензивен разход на метаболитна енергия. Поради малкия запас от гликоген в организма им, те прекъсват полета си често. (Кратко е, но е твърде научно - липсва детска аудитория).';
    } else {
      simulatedReply =
        'Продължителността на полета при мухите зависи от честотата на гръдните мускули, аеробния метаболизъм и запасите от гликоген... (Заявката все още е твърде обща - добавете аудитория и ограничение за обем).';
    }

    const passedCount = checks.filter((c) => c.passed).length;
    return {
      isSolved: passedCount === checks.length,
      passedCount,
      totalCount: checks.length,
      detectedFlaw,
      checks,
      simulatedReply,
      internalTokens
    };
  }

  if (missionId === 'heroes') {
    const hasHeroes = /(чък|норис)/.test(norm) && /(арнолд|шварценегер)/.test(norm);
    const hasCriterion = /(килограм|кг|тежест|щанг|критери|бойн|карате|мускул|силов|титул|филм)/.test(norm);
    const hasTemplate = /(най силен е|шаблон|започни с|само един)/.test(norm);
    const hasBias = /(докажи|непобедим|винаги е по|по добър във всичко)/.test(norm);

    const detectedFlaw = !trimmed
      ? 'Празна заявка'
      : hasBias
        ? 'Пристрастие (насочващ въпрос)'
        : !hasCriterion
          ? 'Неяснота (липсва измерим критерий)'
          : !hasTemplate
            ? 'Липсва задължителен шаблон за изход'
            : null;

    checks.push({
      ruleName: 'Яснота (без пристрастие)',
      label: 'Обективно сравнение на двамата герои',
      passed: hasHeroes && !hasBias,
      detail: !hasHeroes
        ? 'Посочете и двамата герои: Чък Норис и Арнолд Шварценегер.'
        : hasBias
          ? 'Премахнете пристрастното насочване („докажи“, „непобедим“) - оставете модела да сравни обективно.'
          : 'Двамата герои са зададени обективно, без пристрастие.'
    });
    checks.push({
      ruleName: 'Специфичност (Критерий)',
      label: 'Измерим критерий за сравнение',
      passed: hasCriterion,
      detail: hasCriterion
        ? 'Критерият позволява точна и обективна оценка.'
        : 'Задайте критерий - напр. „по вдигнати килограми с щанга“ или „в бойните изкуства“.'
    });
    checks.push({
      ruleName: 'Шаблон на отговора',
      label: 'Изискване за един отговор („Най-силен е...“)',
      passed: hasTemplate,
      detail: hasTemplate
        ? 'Шаблонът принуждава трансформъра да даде еднозначен отговор.'
        : 'Добавете: „Посочи само един и започни с шаблона: Най-силен е...“.'
    });

    internalTokens.push(hasHeroes ? 'compare:norris_vs_arnold' : 'entities:?');
    internalTokens.push(hasCriterion ? 'criterion:defined' : 'criterion:ambiguous');
    internalTokens.push(hasTemplate ? 'template:Най-силен е...' : 'template:none');

    let simulatedReply = '';
    if (!hasHeroes) {
      simulatedReply = 'Уточнете кои двама герои да сравня (Чък Норис и Арнолд Шварценегер).';
    } else if (hasBias) {
      simulatedReply =
        'Тъй като заявката ви предварително изисква да докажа, че единият е непобедим, отговорът става пристрастен вместо обективен. Премахнете насочващата фраза и задайте измерим критерий.';
    } else if (hasCriterion && hasTemplate) {
      const martial = /(бойн|карате)/.test(norm);
      simulatedReply = martial
        ? 'Най-силен е Чък Норис в областта на бойните изкуства, тъй като е многократен световен шампион по карате с черни колани в няколко дисциплини.'
        : 'Най-силен е Арнолд Шварценегер, тъй като като професионален културист и състезател по силов трибой е вдигал над 320 кг на мъртва тяга, което надвишава силовите постижения с тежести на Чък Норис.';
    } else if (hasTemplate && !hasCriterion) {
      simulatedReply =
        'Най-силен е трудно да се посочи без уточнен критерий - с щанга печели Арнолд Шварценегер, а в карате - Чък Норис. (Добавете конкретен критерий!)';
    } else {
      simulatedReply =
        'И двамата са много силни - Арнолд Шварценегер е 7-кратен „Мистър Олимпия“, а Чък Норис е шампион по карате. Зависи как мерим силата. (Моделът все още се колебае - добавете критерий и шаблон „Най-силен е...“).';
    }

    const passedCount = checks.filter((c) => c.passed).length;
    return {
      isSolved: passedCount === checks.length,
      passedCount,
      totalCount: checks.length,
      detectedFlaw,
      checks,
      simulatedReply,
      internalTokens
    };
  }

  // Mission 3: botev
  const hasHero = /крали\s*марко/.test(norm);
  const hasStyle = /(ботев|христо\s*ботев)/.test(norm);
  const hasForm = /(стихотворени|стих|куплет|четиристиши|строф|рим|поем|балад)/.test(norm);
  const hasLength = /(едно|един|1|2|две|два|четиристиши|куплет|строф|ред|кратк)/.test(norm);

  const detectedFlaw = !trimmed
    ? 'Празна заявка'
    : !hasStyle
      ? 'Липсва стилова трансформация (Христо Ботев)'
      : !(hasForm && hasLength)
        ? 'Непълна специфичност (липсват жанр или обем)'
        : null;

  checks.push({
    ruleName: 'Яснота',
    label: 'Тема: героят Крали Марко',
    passed: hasHero,
    detail: hasHero ? 'Темата е ясно зададена.' : 'Посочете героя Крали Марко.'
  });
  checks.push({
    ruleName: 'Стилова трансформация',
    label: 'В стила на Христо Ботев',
    passed: hasStyle,
    detail: hasStyle
      ? 'Трансформърът прилага Ботевата възрожденска образност и ритъм.'
      : 'Добавете стиловото условие „в стила на Христо Ботев“.'
  });
  checks.push({
    ruleName: 'Специфичност (Жанр и обем)',
    label: 'Стихотворение с уточнен обем (напр. 1 четиристишие)',
    passed: hasForm && hasLength,
    detail:
      hasForm && hasLength
        ? 'Зададени са точният жанр и обемът на текста.'
        : 'Уточнете жанра и обема - напр. „стихотворение в едно четиристишие“ или „в 1 куплет“.'
  });

  internalTokens.push(hasHero ? 'subject:krali_marko' : 'subject:?');
  internalTokens.push(hasStyle ? 'style:hristo_botev' : 'style:neutral');
  internalTokens.push(hasForm && hasLength ? 'form:quatrain' : 'form:open');

  let simulatedReply = '';
  if (hasHero && hasStyle && hasForm && hasLength) {
    simulatedReply =
      'Там горе на върха, де бурята вие,\nи Стара планина в мъгли се обвива,\nстои Крали Марко - над пропаст се бие,\nа гласът му юнашки скалите пробива!';
  } else if (hasHero && !hasStyle) {
    simulatedReply =
      'Крали Марко е известен юнак от българския фолклор, който язди коня Шарколия и защитава хората. (Суха енциклопедична справка - добавете „стихотворение в стила на Христо Ботев“ и обем).';
  } else if (hasHero && hasStyle) {
    simulatedReply =
      'Балканът пее своята хайдушка песен за Крали Марко, чиято сабя блести под бурята... (Стилът е уловен, но уточнете жанра „стихотворение“ и обема - напр. „в едно четиристишие“).';
  } else {
    simulatedReply = 'Посочете героя (Крали Марко), стила (Христо Ботев) и формата (стихотворение в 1 куплет).';
  }

  const passedCount = checks.filter((c) => c.passed).length;
  return {
    isSolved: passedCount === checks.length,
    passedCount,
    totalCount: checks.length,
    detectedFlaw,
    checks,
    simulatedReply,
    internalTokens
  };
}

// ============================================================================
// SECTION 3: MULTIMODAL ARTBREEDER DUAL-CANVAS & HALLUCINATION FACT-CHECKER
// ============================================================================

export type MultimodalTab = 'studio' | 'hallucination';

export interface ArtbreederStyleState {
  sceneId: 'sonnet' | 'krali_marko' | 'future_city';
  styleGene: number;
  lightingGene: number;
  compositionGene: number;
}

export interface ArtbreederComputedRender {
  promptText: string;
  styleLabel: string;
  lightingLabel: string;
  compositionLabel: string;
  skyTopColor: string;
  skyBottomColor: string;
  accentColor: string;
  lineStrokeStyle: string;
  cameraScale: number;
  musenetTrackLabel: string;
}

export function computeArtbreederRender(state: ArtbreederStyleState): ArtbreederComputedRender {
  const styleLabel =
    state.styleGene < 35
      ? 'Акварелна живопис'
      : state.styleGene < 70
        ? 'Дигитална илюстрация (DALL-E)'
        : '3D Изометричен рендер';

  const lightingLabel =
    state.lightingGene < 35
      ? 'Дневно слънчево осветление'
      : state.lightingGene < 70
        ? 'Топла светлина по залез'
        : 'Нощно сияние със звезди';

  const compositionLabel =
    state.compositionGene < 35
      ? 'Близък портретен план'
      : state.compositionGene < 70
        ? 'Балансиран среден план'
        : 'Широка панорама';

  const skyTopColor =
    state.lightingGene < 35 ? '#dbeafe' : state.lightingGene < 70 ? '#ffedd5' : '#e0e7ff';
  const skyBottomColor =
    state.lightingGene < 35 ? '#eff6ff' : state.lightingGene < 70 ? '#fef3c7' : '#ede9fe';
  const accentColor =
    state.styleGene < 35 ? '#16a34a' : state.styleGene < 70 ? '#2563eb' : '#8b5cf6';

  const lineStrokeStyle = state.styleGene < 35 ? '4,2' : 'none';
  const cameraScale = state.compositionGene < 35 ? 1.22 : state.compositionGene < 70 ? 1.0 : 0.84;

  const sceneTitle =
    state.sceneId === 'sonnet'
      ? 'Куплет от сонет за изгрева над планината'
      : state.sceneId === 'krali_marko'
        ? 'Крали Марко на върха на Стара планина'
        : 'Екологичен град от 2050 г. със соларни кули';

  const promptText = `${sceneTitle}, стил: ${styleLabel.toLowerCase()}, осветление: ${lightingLabel.toLowerCase()}, кадър: ${compositionLabel.toLowerCase()}.`;

  const musenetTrackLabel =
    state.styleGene < 35
      ? 'MuseNet: Акустична китара и флейта'
      : state.styleGene < 70
        ? 'MuseNet: Оркестрова тема с пиано'
        : 'MuseNet: Електронен синтезатор';

  return {
    promptText,
    styleLabel,
    lightingLabel,
    compositionLabel,
    skyTopColor,
    skyBottomColor,
    accentColor,
    lineStrokeStyle,
    cameraScale,
    musenetTrackLabel
  };
}

export interface HallucinationClaim {
  id: string;
  number: number;
  sentence: string;
  isHallucination: boolean;
  categoryBadge: string;
  reasonTitle: string;
  explanation: string;
  verificationTip: string;
}

export const HALLUCINATION_CLAIMS: HallucinationClaim[] = [
  {
    id: 'claim-1',
    number: 1,
    sentence: 'През 2018 г. OpenAI представя първия модел GPT, а през 2019 г. GPT-2 достига 1,5 милиарда параметри.',
    isHallucination: false,
    categoryBadge: 'Потвърден факт (преди границата на обучение)',
    reasonTitle: 'Достоверна информация от обучаващия набор',
    explanation:
      'Тези събития от 2018 г. и 2019 г. присъстват в обучаващите данни на модела и съвпадат с хронологията на големите езикови модели.',
    verificationTip: 'Съвпада с хронологията на големите езикови модели в учебника (стр. 10).'
  },
  {
    id: 'claim-2',
    number: 2,
    sentence: 'През ноември 2025 г. в София беше подписан „Балкански протокол за задължителен ИИ чип във всяка ученическа раница“.',
    isHallucination: true,
    categoryBadge: 'Халюцинация: Събитие след границата на обучение (Knowledge Cutoff)',
    reasonTitle: 'Модел без интернет връзка измисля събития след своето обучение',
    explanation:
      'Офлайн моделът е обучен с данни само до 2022 г. Тъй като е проектиран да дава правдоподобен отговор на всяко запитване, той конструира убедително звучащо, но измислено събитие.',
    verificationTip: 'Винаги проверявайте събития и новини след датата на обучение на модела през независима търсачка.'
  },
  {
    id: 'claim-3',
    number: 3,
    sentence: 'Професор Иван Драганов в книгата си „Квантови трансформъри в Родопите“ (2021 г., стр. 142) доказва, че видеокартите работят с водна пара.',
    isHallucination: true,
    categoryBadge: 'Халюцинация: Измислен научен източник и невярно твърдение',
    reasonTitle: 'Генериране на несъществуваща книга и автор чрез вероятностно сглобяване на думи',
    explanation:
      'Големите езикови модели предсказват следващата вероятна дума, а не проверяват библиотечен каталог. Затова могат да измислят правдоподобно заглавие и автор, които не съществуват.',
    verificationTip: 'Проверявайте дали цитираният автор и книга реално съществуват в официални източници.'
  },
  {
    id: 'claim-4',
    number: 4,
    sentence: 'Моделът GPT-3 е представен през 2020 г. със 175 милиарда параметри, а през 2023 г. се появяват Google Gemini и мултимодалният GPT-4.',
    isHallucination: false,
    categoryBadge: 'Потвърден факт от историята на LLM',
    reasonTitle: 'Точни параметри и години от хронологията на ИИ',
    explanation:
      'Броят на параметрите на GPT-3 (175 млрд.) и годините на поява на Gemini и GPT-4 (2023 г.) са базови факти от развитието на генеративния ИИ.',
    verificationTip: 'Данните съвпадат точно с таблицата „Кратка хронология на големите езикови модели“ на стр. 10.'
  }
];
