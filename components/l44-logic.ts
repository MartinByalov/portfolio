// Pure logic and deterministic state machines for Grade 8 Lesson 4.4:
// "Приложение на ИИ в програмирането (упражнение)"
// Four completely distinct interactive mechanics:
// 1. ide-module-sim: Visual Thonny IDE & Package Manager Simulator (Tasks 1, 2, 3)
// 2. return-trace-lab: Line-by-line Python Interpreter Stepper & RAM Variable Inspector (bigger vs bigger2)
// 3. say-order-builder: 3x2 Visual Code-Card Pipeline Sequencer for say(text, language) with BytesIO & seek(0) (Tasks 4 & 5)
// 4. voice-bug-inspector: Numbered Code Line Bug Inspector & Refactoring Studio for Task 6

export function esc(s: unknown): string {
  return String(s ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

// ============================================================================
// 1. Visual Thonny IDE & Package Manager Simulator (ide-module-sim)
// ============================================================================

export type IdeImportMode = 'mismatch' | 'import_module' | 'from_wildcard';
export type IdeLang = 'en' | 'bg';

export interface IdeSimState {
  packageModalOpen: boolean;
  gttsInstalled: boolean;
  importMode: IdeImportMode;
  phrase: string;
  lang: IdeLang;
  slow: boolean;
  mp3Created: boolean;
  mp3FileName: string;
  mp3Played: boolean;
  exploredParams: boolean;
  shellOutput: string;
  lastTone: 'info' | 'ok' | 'warn' | 'bad';
  lastMessage: string;
}

export type IdeSimAction =
  | { type: 'run' }
  | { type: 'open-pkg-modal' }
  | { type: 'close-pkg-modal' }
  | { type: 'install-gtts' }
  | { type: 'set-import'; mode: IdeImportMode }
  | { type: 'set-lang'; lang: IdeLang }
  | { type: 'set-slow'; slow: boolean }
  | { type: 'set-phrase'; phrase: string }
  | { type: 'play-mp3' }
  | { type: 'reset' };

export function createIdeSimState(): IdeSimState {
  return {
    packageModalOpen: false,
    gttsInstalled: false,
    importMode: 'mismatch',
    phrase: 'Hello from Bulgaria',
    lang: 'en',
    slow: false,
    mp3Created: false,
    mp3FileName: 'hello.mp3',
    mp3Played: false,
    exploredParams: false,
    shellOutput: '>>> %Run tts.py\nНатиснете Run (F5), за да изпълните програмата в интерпретатора.',
    lastTone: 'info',
    lastMessage: 'Стъпка 1: Стартирайте скрипта с Run (F5) или отворете Tools -> Manage packages..., за да инсталирате външната библиотека gtts.'
  };
}

export function getIdeProgressSteps(s: IdeSimState): { label: string; done: boolean }[] {
  return [
    { label: '1. Инсталирай пакета gtts', done: s.gttsInstalled },
    { label: '2. Съгласувай import и gTTS()', done: s.importMode !== 'mismatch' },
    { label: '3. Генерирай .mp3 файл (Run)', done: s.mp3Created },
    { label: '4. Прослушай файла и опитай параметри', done: s.mp3Played && s.exploredParams }
  ];
}

export function isIdeSimComplete(s: IdeSimState): boolean {
  return s.gttsInstalled && s.importMode !== 'mismatch' && s.mp3Created && s.mp3Played && s.exploredParams;
}

export function applyIdeSimAction(prev: IdeSimState, action: IdeSimAction): IdeSimState {
  if (action.type === 'reset') {
    return createIdeSimState();
  }

  const next: IdeSimState = { ...prev };

  switch (action.type) {
    case 'open-pkg-modal': {
      next.packageModalOpen = true;
      next.lastTone = 'info';
      next.lastMessage = next.gttsInstalled
        ? 'Пакетът gtts вече е инсталиран в средата Thonny.'
        : 'Натиснете „Install gtts“, за да изтеглите и инсталирате външната библиотека от PyPI.';
      return next;
    }

    case 'close-pkg-modal': {
      next.packageModalOpen = false;
      return next;
    }

    case 'install-gtts': {
      next.gttsInstalled = true;
      next.packageModalOpen = false;
      next.shellOutput = '>>> pip install gtts\nSuccessfully installed gtts-2.5.1';
      next.lastTone = 'ok';
      next.lastMessage = 'Библиотеката gtts е инсталирана! Сега проверете ред 1 и ред 2 в редактора - съгласувайте начина на импортиране с извикването на gTTS().';
      return next;
    }

    case 'set-import': {
      next.importMode = action.mode;
      if (action.mode === 'mismatch') {
        next.lastTone = 'warn';
        next.lastMessage = 'Внимание: при import gtts функцията трябва да се извика с префикс gtts.gTTS(...).';
      } else if (action.mode === 'import_module') {
        next.lastTone = 'ok';
        next.lastMessage = 'Синтаксисът е съгласуван: import gtts на ред 1 и gtts.gTTS(...) на ред 2. Натиснете Run (F5).';
      } else {
        next.lastTone = 'ok';
        next.lastMessage = 'Синтаксисът е съгласуван: from gtts import * на ред 1 и директно gTTS(...) на ред 2. Натиснете Run (F5).';
      }
      return next;
    }

    case 'set-lang': {
      next.lang = action.lang;
      if (action.lang === 'bg') {
        next.exploredParams = true;
        if (next.phrase === 'Hello from Bulgaria') {
          next.phrase = 'Здравейте от България';
        }
        next.mp3FileName = 'hello_bg.mp3';
      } else {
        if (next.phrase === 'Здравейте от България') {
          next.phrase = 'Hello from Bulgaria';
        }
        next.mp3FileName = 'hello.mp3';
      }
      next.lastTone = 'info';
      next.lastMessage = `Зададен е параметър lang='${next.lang}'. Натиснете Run (F5), за да обновите звуковия файл.`;
      return next;
    }

    case 'set-slow': {
      next.slow = action.slow;
      if (action.slow) {
        next.exploredParams = true;
      }
      next.lastTone = 'info';
      next.lastMessage = `Зададен е параметър slow=${next.slow ? 'True' : 'False'}. Натиснете Run (F5), за да запишете файла.`;
      return next;
    }

    case 'set-phrase': {
      const cleaned = action.phrase.trim();
      next.phrase = cleaned.length > 0 ? cleaned : (next.lang === 'bg' ? 'Здравейте от България' : 'Hello from Bulgaria');
      return next;
    }

    case 'run': {
      if (!next.gttsInstalled) {
        next.shellOutput =
          '>>> %Run tts.py\nTraceback (most recent call last):\n  File "tts.py", line 1, in <module>\nModuleNotFoundError: No module named \'gtts\'';
        next.lastTone = 'bad';
        next.lastMessage =
          'Грешка ModuleNotFoundError: gtts е външна библиотека и не е вградена в Python. Отворете „Tools -> Manage packages...“ и я инсталирайте.';
        return next;
      }

      if (next.importMode === 'mismatch') {
        next.shellOutput =
          '>>> %Run tts.py\nTraceback (most recent call last):\n  File "tts.py", line 2, in <module>\nNameError: name \'gTTS\' is not defined. Did you mean: \'gtts.gTTS\'?';
        next.lastTone = 'bad';
        next.lastMessage =
          'Грешка NameError: когато импортирате с import gtts, трябва да извикате gtts.gTTS(), или да смените ред 1 на from gtts import *.';
        return next;
      }

      next.mp3Created = true;
      next.shellOutput = `>>> %Run tts.py\n[gTTS] Синтезиране на "${next.phrase}" (lang='${next.lang}', slow=${next.slow ? 'True' : 'False'})...\n[OK] Файлът '${next.mp3FileName}' (24 KB) е записан в папката на проекта.`;
      next.lastTone = 'ok';
      next.lastMessage = next.mp3Played
        ? (next.exploredParams
            ? 'Отлично! Генерирахте и изпробвахте звуковия файл с допълнителни параметри.'
            : 'Файлът е записан! Опитайте и Задача 3: променете езика на lang=\'bg\' или скоростта на slow=True.')
        : `Файлът ${next.mp3FileName} се появи в папката на проекта вляво! Щракнете върху него, за да го отворите и чуете.`;
      return next;
    }

    case 'play-mp3': {
      if (!next.mp3Created) {
        next.lastTone = 'warn';
        next.lastMessage = 'Първо изпълнете програмата с Run (F5), за да се създаде звуковият файл .mp3.';
        return next;
      }
      next.mp3Played = true;
      next.lastTone = 'ok';
      next.lastMessage = next.exploredParams
        ? `Възпроизвеждане на ${next.mp3FileName}: чувате синтезирания глас. Всички 4 стъпки са изпълнени!`
        : `Възпроизвеждане на ${next.mp3FileName}! За да завършите Задача 3, превключете на lang='bg' или slow=True и натиснете Run (F5).`;
      return next;
    }
  }
}

// ============================================================================
// 2. Python Interpreter Step-by-Step Tracer: print() vs return (return-trace-lab)
// ============================================================================

export interface TraceStepFrame {
  lineNum: number;
  explanation: string;
  varA: string;
  varB: string;
  returnVal: string;
  varX: string;
  consoleOut: string;
}

export interface TraceProgramSpec {
  id: 'print_fn' | 'return_fn';
  title: string;
  codeLines: string[];
  frames: TraceStepFrame[];
}

export const TRACE_PROGRAMS: TraceProgramSpec[] = [
  {
    id: 'print_fn',
    title: '1. Функция bigger(a, b) с print()',
    codeLines: [
      'def bigger(a, b):',
      '    if a > b:',
      "        print(a, 'е по-голямо')",
      '    else:',
      "        print(b, 'е по-голямо')",
      '',
      'x = bigger(12, -25)',
      "print('В променливата x има:', x)"
    ],
    frames: [
      {
        lineNum: 1,
        explanation: 'Интерпретаторът регистрира дефиницията на функцията bigger(a, b) в паметта.',
        varA: '-',
        varB: '-',
        returnVal: '-',
        varX: '-',
        consoleOut: ''
      },
      {
        lineNum: 7,
        explanation: 'Извикваме bigger(12, -25). Аргументите a = 12 и b = -25 се предават на функцията.',
        varA: '12',
        varB: '-25',
        returnVal: '-',
        varX: 'чака...',
        consoleOut: ''
      },
      {
        lineNum: 2,
        explanation: 'Проверка на условието if a > b: 12 > -25 е вярно (True).',
        varA: '12',
        varB: '-25',
        returnVal: '-',
        varX: 'чака...',
        consoleOut: ''
      },
      {
        lineNum: 3,
        explanation: 'Вградената функция print() отпечатва текста на екрана, но НЕ връща числото към променливата x.',
        varA: '12',
        varB: '-25',
        returnVal: 'няма return',
        varX: 'чака...',
        consoleOut: '12 е по-голямо'
      },
      {
        lineNum: 8,
        explanation: 'Тъй като в bigger() липсва return, функцията връща празна стойност None. В променливата x се записва None!',
        varA: '-',
        varB: '-',
        returnVal: 'None',
        varX: 'None',
        consoleOut: '12 е по-голямо\nВ променливата x има: None'
      }
    ]
  },
  {
    id: 'return_fn',
    title: '2. Функция bigger2(a, b) с return',
    codeLines: [
      'def bigger2(a, b):',
      '    if a > b:',
      '        return a',
      '    return b',
      '',
      'x = bigger2(12, -25)',
      "print('В променливата x има:', x)",
      'print(bigger2(32, 45) + 10)'
    ],
    frames: [
      {
        lineNum: 1,
        explanation: 'Интерпретаторът регистрира функцията bigger2(a, b), която връща стойност чрез оператора return.',
        varA: '-',
        varB: '-',
        returnVal: '-',
        varX: '-',
        consoleOut: ''
      },
      {
        lineNum: 6,
        explanation: 'Извикваме bigger2(12, -25). Параметрите получават стойности a = 12 и b = -25.',
        varA: '12',
        varB: '-25',
        returnVal: '-',
        varX: 'чака...',
        consoleOut: ''
      },
      {
        lineNum: 2,
        explanation: 'Проверка на условието if a > b: 12 > -25 е вярно (True).',
        varA: '12',
        varB: '-25',
        returnVal: '-',
        varX: 'чака...',
        consoleOut: ''
      },
      {
        lineNum: 3,
        explanation: 'Операторът return a прекратява функцията и предава числото 12 директно обратно към извикващия ред.',
        varA: '12',
        varB: '-25',
        returnVal: '12',
        varX: '12',
        consoleOut: ''
      },
      {
        lineNum: 7,
        explanation: 'Променливата x вече съдържа числото 12 в RAM паметта и можем да го отпечатаме или използваме в изрази.',
        varA: '-',
        varB: '-',
        returnVal: '12',
        varX: '12',
        consoleOut: 'В променливата x има: 12'
      },
      {
        lineNum: 8,
        explanation: 'Тъй като bigger2(32, 45) връща числото 45, можем директно да съберем резултата: 45 + 10 = 55!',
        varA: '32',
        varB: '45',
        returnVal: '45',
        varX: '12',
        consoleOut: 'В променливата x има: 12\n55'
      }
    ]
  }
];

export interface ReturnQuizChoice {
  branchIf: 'print_a' | 'return_a' | 'return_b';
  branchElse: 'print_b' | 'return_b' | 'return_none';
}

export interface ReturnChallengeResult {
  allPassed: boolean;
  cases: {
    call: string;
    expected: string;
    actual: string;
    passed: boolean;
  }[];
  feedback: string;
}

export function evaluateReturnChallenge(choice: ReturnQuizChoice): ReturnChallengeResult {
  const testInputs: [number, number][] = [
    [32, 45],
    [12, -25],
    [-5, -10]
  ];

  const cases = testInputs.map(([a, b]) => {
    const expected = String(a > b ? a : b);
    let actual = 'None';
    if (a > b) {
      if (choice.branchIf === 'return_a') actual = String(a);
      else if (choice.branchIf === 'return_b') actual = String(b);
      else actual = 'None (отпечатва с print)';
    } else {
      if (choice.branchElse === 'return_b') actual = String(b);
      else if (choice.branchElse === 'return_none') actual = 'None';
      else actual = 'None (отпечатва с print)';
    }
    return {
      call: `bigger2(${a}, ${b})`,
      expected,
      actual,
      passed: actual === expected
    };
  });

  const allPassed = cases.every(c => c.passed);
  let feedback = '';
  if (allPassed) {
    feedback = 'Отлично! И двата клона връщат правилното число чрез return a и return b, така че резултатът може да се записва в променлива x.';
  } else if (choice.branchIf === 'print_a' || choice.branchElse === 'print_b') {
    feedback = 'Когато използвате print() вместо return, функцията само показва текст на екрана, а в променливата x се записва None.';
  } else {
    feedback = 'Проверете коя променлива се връща при a > b и коя в противен случай.';
  }

  return { allPassed, cases, feedback };
}

// ============================================================================
// 3. Scrambled Code & Memory Pipeline Sequencer for say(text, language) (say-order-builder)
// ============================================================================

export interface SayPipelineStep {
  id: string;
  code: string;
  shortTag: string;
  icon: string;
}

export const SAY_PIPELINE_STEPS: Record<string, SayPipelineStep> = {
  synth: {
    id: 'synth',
    code: 'output = gTTS(text, lang=language)',
    shortTag: 'Синтезира речта от текста в обект на gTTS',
    icon: 'fa-microphone-lines'
  },
  buffer: {
    id: 'buffer',
    code: 'file = BytesIO()',
    shortTag: 'Създава празен буфер (виртуален файл) в RAM паметта',
    icon: 'fa-memory'
  },
  write: {
    id: 'write',
    code: 'output.write_to_fp(file)',
    shortTag: 'Записва аудио байтовете в буфера (главата отива в края)',
    icon: 'fa-file-arrow-down'
  },
  seek: {
    id: 'seek',
    code: 'file.seek(0)',
    shortTag: 'Връща четящата глава в началото (байт 0) на буфера',
    icon: 'fa-backward-step'
  },
  load: {
    id: 'load',
    code: 'pygame.mixer.music.load(file, "mp3")',
    shortTag: 'Зарежда MP3 потока от буфера в звуковия миксер',
    icon: 'fa-compact-disc'
  },
  play: {
    id: 'play',
    code: 'pygame.mixer.music.play()',
    shortTag: 'Стартира възпроизвеждането през високоговорителите',
    icon: 'fa-volume-high'
  }
};

// Scrambled initial order (never pre-solved!)
export const INITIAL_SAY_ORDER: string[] = [
  'buffer',
  'write',
  'synth',
  'load',
  'seek',
  'play'
];

export interface SayOrderCheckResult {
  ok: boolean;
  passedCount: number;
  failedIndex: number;
  reason: string;
  bufferStateLabel: string;
}

export function simulateSayOrder(order: string[]): SayOrderCheckResult {
  let hasSynth = false;
  let hasBuffer = false;
  let hasWritten = false;
  let pointerAtZero = false;
  let hasLoaded = false;

  for (let i = 0; i < order.length; i++) {
    const stepId = order[i];

    if (stepId === 'synth') {
      hasSynth = true;
    } else if (stepId === 'buffer') {
      hasBuffer = true;
    } else if (stepId === 'write') {
      if (!hasSynth) {
        return {
          ok: false,
          passedCount: i,
          failedIndex: i,
          reason: 'NameError: обектът output все още не е създаден чрез output = gTTS(text, lang=language).',
          bufferStateLabel: 'Грешка: липсва обект output'
        };
      }
      if (!hasBuffer) {
        return {
          ok: false,
          passedCount: i,
          failedIndex: i,
          reason: 'NameError: буферът file все още не е създаден в оперативната памет чрез file = BytesIO().',
          bufferStateLabel: 'Грешка: липсва буфер BytesIO()'
        };
      }
      hasWritten = true;
      pointerAtZero = false;
    } else if (stepId === 'seek') {
      if (!hasBuffer) {
        return {
          ok: false,
          passedCount: i,
          failedIndex: i,
          reason: 'NameError: не можете да изпълните file.seek(0), преди да сте създали буфера file = BytesIO().',
          bufferStateLabel: 'Грешка: липсва буфер BytesIO()'
        };
      }
      if (!hasWritten) {
        return {
          ok: false,
          passedCount: i,
          failedIndex: i,
          reason: 'Логическа грешка: file.seek(0) се извиква ПРЕДИ output.write_to_fp(file). След записа четящата глава отново ще остане в края на буфера!',
          bufferStateLabel: 'Указателят остава в края (EOF)'
        };
      }
      pointerAtZero = true;
    } else if (stepId === 'load') {
      if (!hasWritten) {
        return {
          ok: false,
          passedCount: i,
          failedIndex: i,
          reason: 'pygame.error: опитвате да заредите буфера в pygame.mixer, преди аудио данните да са записани с output.write_to_fp(file).',
          bufferStateLabel: 'Буферът е празен (0 байта)'
        };
      }
      if (!pointerAtZero) {
        return {
          ok: false,
          passedCount: i,
          failedIndex: i,
          reason: 'pygame.error: Unrecognized audio format! След write_to_fp(file) четящата глава е в края на буфера. Липсва file.seek(0) точно преди load()!',
          bufferStateLabel: 'Четене от края на буфера (0 байта)'
        };
      }
      hasLoaded = true;
    } else if (stepId === 'play') {
      if (!hasLoaded) {
        return {
          ok: false,
          passedCount: i,
          failedIndex: i,
          reason: 'pygame.error: Music not loaded! Не можете да стартирате play(), преди потокът да е зареден с pygame.mixer.music.load(file, "mp3").',
          bufferStateLabel: 'Миксерът няма зареден поток'
        };
      }
    }
  }

  return {
    ok: true,
    passedCount: order.length,
    failedIndex: -1,
    reason: 'Потокът в оперативната памет е подреден безупречно! Данните се записват в BytesIO, указателят се връща в началото с file.seek(0) и pygame.mixer възпроизвежда звука без временен файл на диска.',
    bufferStateLabel: 'Буфер: 24 KB · seek(0) · Възпроизвеждане активно'
  };
}

// ============================================================================
// 4. Numbered Code Bug Inspector for Task 6 (voice-bug-inspector)
// ============================================================================

export interface VoiceBugFixOption {
  id: string;
  code: string;
  explanation: string;
  isCorrect: boolean;
}

export interface VoiceBugCase {
  id: string;
  tabTitle: string;
  studentGoal: string;
  codeLines: string[];
  buggyLineNumber: number; // 1-indexed
  traceback: string;
  fixedLineCode: string;
  spokenOutput: string;
  spokenLang: 'bg' | 'en';
  fixOptions: VoiceBugFixOption[];
}

export const VOICE_BUG_CASES: VoiceBugCase[] = [
  {
    id: 'type_error_int',
    tabTitle: '1. Ученик А: Число в say()',
    studentGoal: 'Задача 6: Ученикът преобразува функцията bigger(a, b), за да изговаря по-голямото число на български чрез say(text, language).',
    codeLines: [
      'def bigger_voice(a, b):',
      '    if a > b:',
      "        say(a + ' е по-голямо', 'bg')",
      '    else:',
      "        say(str(b) + ' е по-голямо', 'bg')",
      'bigger_voice(32, 45)',
      'bigger_voice(12, -25)'
    ],
    buggyLineNumber: 3,
    traceback: "Traceback (most recent call last):\n  File \"task6_a.py\", line 3, in bigger_voice\nTypeError: unsupported operand type(s) for +: 'int' and 'str'",
    fixedLineCode: "        say(str(a) + ' е по-голямо', 'bg')",
    spokenOutput: '45 е по-голямо. 12 е по-голямо.',
    spokenLang: 'bg',
    fixOptions: [
      {
        id: 'fix1',
        code: "say(str(a) + ' е по-голямо', 'bg')",
        explanation: 'Точно така! В Python числото a (int) трябва да се преобразува в низ чрез вградената функция str(a), преди да се слепи с текста за gTTS.',
        isCorrect: true
      },
      {
        id: 'fix2',
        code: "print(a, 'е по-голямо')",
        explanation: 'print() само отпечатва в конзолата и не използва гласовия синтез say() според изискването на Задача 6.',
        isCorrect: false
      },
      {
        id: 'fix3',
        code: 'say(a, b)',
        explanation: 'Вторият параметър на say(text, language) очаква код на език като "bg" или "en", а не числото b.',
        isCorrect: false
      }
    ]
  },
  {
    id: 'missing_lang_arg',
    tabTitle: '2. Ученик Б: Липсващ аргумент',
    studentGoal: 'Задача 5 и 6: Функцията say(text, language) е дефинирана с два задължителни параметъра, но при извикването програмата спира с грешка.',
    codeLines: [
      'def say(text, language):',
      '    output = gTTS(text, lang=language)',
      '    file = BytesIO()',
      '    output.write_to_fp(file)',
      '    file.seek(0)',
      '    pygame.mixer.music.load(file, "mp3")',
      '    pygame.mixer.music.play()',
      'say("Проба на гласовия модул")'
    ],
    buggyLineNumber: 8,
    traceback: "Traceback (most recent call last):\n  File \"task5_b.py\", line 8, in <module>\nTypeError: say() missing 1 required positional argument: 'language'",
    fixedLineCode: 'say("Проба на гласовия модул", "bg")',
    spokenOutput: 'Проба на гласовия модул',
    spokenLang: 'bg',
    fixOptions: [
      {
        id: 'fix1',
        code: 'say("Проба на гласовия модул", "bg")',
        explanation: 'Правилно! Тъй като def say(text, language): приема два параметъра, при извикването подаваме и текста, и езика ("bg").',
        isCorrect: true
      },
      {
        id: 'fix2',
        code: 'say()',
        explanation: 'Извикване без аргументи ще доведе до липса и на двата параметъра text и language.',
        isCorrect: false
      },
      {
        id: 'fix3',
        code: 'print("Проба на гласовия модул")',
        explanation: 'Целта на Задача 5 е да извикаме нашата собствена функция say(text, language), а не print().',
        isCorrect: false
      }
    ]
  },
  {
    id: 'leftover_print_branch',
    tabTitle: '3. Ученик В: Забравен print() в else',
    studentGoal: 'Задача 6: Програмата за четно или нечетно число трябва да изговаря резултата с глас и в двата случая, но при нечетно число остава безмълвна.',
    codeLines: [
      'def check_even_voice(n):',
      '    if n % 2 == 0:',
      "        say(str(n) + ' е четно число', 'bg')",
      '    else:',
      "        print(n, 'е нечетно число')",
      'check_even_voice(14)',
      'check_even_voice(27)'
    ],
    buggyLineNumber: 5,
    traceback: 'Логически пропуск при check_even_voice(27): в конзолата се изписва "27 е нечетно число", но през високоговорителя НЕ се възпроизвежда звук!',
    fixedLineCode: "        say(str(n) + ' е нечетно число', 'bg')",
    spokenOutput: '14 е четно число. 27 е нечетно число.',
    spokenLang: 'bg',
    fixOptions: [
      {
        id: 'fix1',
        code: "say(str(n) + ' е нечетно число', 'bg')",
        explanation: 'Отлично! Заменихте останалия print() в клонката else с извикване на say(), така че програмата изговаря резултата за всяко число.',
        isCorrect: true
      },
      {
        id: 'fix2',
        code: 'return n',
        explanation: 'Операторът return n само ще върне числото 27, без да извика гласовия синтез say().',
        isCorrect: false
      },
      {
        id: 'fix3',
        code: "say(n, 'bg')",
        explanation: 'Подаването на цяло число n директно в gTTS без str(n) ще предизвика грешка при синтеза на текста.',
        isCorrect: false
      }
    ]
  }
];
