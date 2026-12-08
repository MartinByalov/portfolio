// Pure pedagogical logic & visual data models for IT 8 Lesson 3.5 (Приложни програми - упражнение).
// Kept DOM-free so every simulation rule, order dependency, and audit check is unit-tested via node:test.

export function esc(s: unknown): string {
  return String(s ?? '').replace(/[&<>"']/g, c => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;'
  }[c] || c));
}

/* =========================================================================
   1. Software Choice Lab (Symmetrical 3x2 visual choice grid + workstation preview)
   ========================================================================= */

export interface ChoiceOption {
  id: string;
  icon: string;
  label: string;
  tag: string;
  costEur: number;
  offlineReady: boolean;
  recipientOpens: boolean;
  legalSafe: boolean;
}

export interface ChoiceScenario {
  id: string;
  tab: string;
  title: string;
  constraints: string[];
  budgetLimitEur: number;
  requiresOffline: boolean;
  requiresUniversalOpen: boolean;
  software: ChoiceOption[]; // Always 2 options for strict 3x2 symmetry
  help: ChoiceOption[];     // Always 2 options
  archive: ChoiceOption[];  // Always 2 options
  best: { software: string; help: string; archive: string };
  successNote: string;
}

export interface ChoiceSelection {
  software: string | null;
  help: string | null;
  archive: string | null;
}

export interface ChoiceEvaluation {
  complete: boolean;
  ok: boolean;
  totalCostEur: number;
  withinBudget: boolean;
  legalSafe: boolean;
  offlineOk: boolean;
  recipientOk: boolean;
  issues: string[];
}

export const CHOICE_SCENARIOS: ChoiceScenario[] = [
  {
    id: 'school-lab',
    tab: 'Учебен кабинет',
    title: 'Кабинет с 24 компютъра',
    constraints: ['Бюджет: 0 €', '24 компютъра', 'Отваряне без WinRAR'],
    budgetLimitEur: 0,
    requiresOffline: false,
    requiresUniversalOpen: true,
    software: [
      {
        id: 'libre-7z',
        icon: 'fa-box-open',
        label: 'LibreOffice + 7-Zip',
        tag: 'Open Source · 0 €',
        costEur: 0,
        offlineReady: true,
        recipientOpens: true,
        legalSafe: true
      },
      {
        id: 'paid-office',
        icon: 'fa-credit-card',
        label: 'Платен офис абонамент',
        tag: 'Commercial · 1080 €',
        costEur: 1080,
        offlineReady: true,
        recipientOpens: true,
        legalSafe: true
      }
    ],
    help: [
      {
        id: 'official-f1',
        icon: 'fa-circle-question',
        label: 'Вградена помощ (F1)',
        tag: 'Точна за версията',
        costEur: 0,
        offlineReady: true,
        recipientOpens: true,
        legalSafe: true
      },
      {
        id: 'random-exe-guide',
        icon: 'fa-triangle-exclamation',
        label: 'Непозната добавка .exe',
        tag: 'Риск от зловреден код',
        costEur: 0,
        offlineReady: false,
        recipientOpens: true,
        legalSafe: false
      }
    ],
    archive: [
      {
        id: 'zip-std',
        icon: 'fa-file-zipper',
        label: 'Стандартен .zip архив',
        tag: 'Отваря се навсякъде',
        costEur: 0,
        offlineReady: true,
        recipientOpens: true,
        legalSafe: true
      },
      {
        id: 'rar-only',
        icon: 'fa-lock',
        label: 'Архив .rar без проверка',
        tag: 'Изисква WinRAR',
        costEur: 0,
        offlineReady: true,
        recipientOpens: false,
        legalSafe: true
      }
    ],
    best: { software: 'libre-7z', help: 'official-f1', archive: 'zip-std' },
    successNote: 'Open Source програмите покриват бюджета от 0 € законно, F1 дава сигурна справка, а .zip се отваря на всеки компютър.'
  },
  {
    id: 'offline-laptop',
    tab: 'Без интернет',
    title: 'Лаптоп без Wi-Fi връзка',
    constraints: ['Бюджет: 0 €', 'Работа офлайн', 'Сигурен запис на флашка'],
    budgetLimitEur: 0,
    requiresOffline: true,
    requiresUniversalOpen: true,
    software: [
      {
        id: 'local-free',
        icon: 'fa-laptop',
        label: 'Инсталиран безплатен пакет',
        tag: 'Офлайн · 0 €',
        costEur: 0,
        offlineReady: true,
        recipientOpens: true,
        legalSafe: true
      },
      {
        id: 'cloud-only',
        icon: 'fa-cloud',
        label: 'Само онлайн уеб редактор',
        tag: 'Изисква интернет',
        costEur: 0,
        offlineReady: false,
        recipientOpens: true,
        legalSafe: true
      }
    ],
    help: [
      {
        id: 'offline-tips',
        icon: 'fa-book-open',
        label: 'ScreenTip и офлайн F1',
        tag: 'Работи без мрежа',
        costEur: 0,
        offlineReady: true,
        recipientOpens: true,
        legalSafe: true
      },
      {
        id: 'online-video',
        icon: 'fa-wifi',
        label: 'Онлайн видеоуроци',
        tag: 'Само с интернет',
        costEur: 0,
        offlineReady: false,
        recipientOpens: true,
        legalSafe: true
      }
    ],
    archive: [
      {
        id: 'zip-tested',
        icon: 'fa-shield-halved',
        label: '.zip + проверка с Test',
        tag: 'Проверена цялост',
        costEur: 0,
        offlineReady: true,
        recipientOpens: true,
        legalSafe: true
      },
      {
        id: 'raw-untested',
        icon: 'fa-trash',
        label: 'Триене без проверка',
        tag: 'Риск от загуба',
        costEur: 0,
        offlineReady: true,
        recipientOpens: false,
        legalSafe: true
      }
    ],
    best: { software: 'local-free', help: 'offline-tips', archive: 'zip-tested' },
    successNote: 'Локалният софтуер и офлайн подсказките (ScreenTip / F1) работят без Wi-Fi, а проверката с Test пази данните.'
  },
  {
    id: 'teacher-handoff',
    tab: 'Предаване без WinRAR',
    title: 'Компютър без инсталиран WinRAR',
    constraints: ['Бюджет: 0 €', 'Чиста инсталация', 'Отваряне на Windows'],
    budgetLimitEur: 0,
    requiresOffline: false,
    requiresUniversalOpen: true,
    software: [
      {
        id: 'official-free-custom',
        icon: 'fa-sliders',
        label: 'Официален Freeware (Custom)',
        tag: 'Без реклами · 0 €',
        costEur: 0,
        offlineReady: true,
        recipientOpens: true,
        legalSafe: true
      },
      {
        id: 'cracked-suite',
        icon: 'fa-bug',
        label: '„Кракнат“ пакет от форум',
        tag: 'Незаконен · Adware',
        costEur: 0,
        offlineReady: true,
        recipientOpens: true,
        legalSafe: false
      }
    ],
    help: [
      {
        id: 'screentip-search',
        icon: 'fa-magnifying-glass',
        label: 'ScreenTip или вградена F1',
        tag: 'Бърза точна справка',
        costEur: 0,
        offlineReady: true,
        recipientOpens: true,
        legalSafe: true
      },
      {
        id: 'old-2010-blog',
        icon: 'fa-clock-rotate-left',
        label: 'Статия от 2010 г.',
        tag: 'Остарели менюта',
        costEur: 0,
        offlineReady: false,
        recipientOpens: true,
        legalSafe: false
      }
    ],
    archive: [
      {
        id: 'zip-or-sfx',
        icon: 'fa-file-export',
        label: '.zip или SFX (Create SFX)',
        tag: 'Отваря се без WinRAR',
        costEur: 0,
        offlineReady: true,
        recipientOpens: true,
        legalSafe: true
      },
      {
        id: 'renamed-exe',
        icon: 'fa-file-circle-xmark',
        label: 'Преименуван .rar -> .exe',
        tag: 'Файлът дава грешка',
        costEur: 0,
        offlineReady: true,
        recipientOpens: false,
        legalSafe: true
      }
    ],
    best: { software: 'official-free-custom', help: 'screentip-search', archive: 'zip-or-sfx' },
    successNote: 'Официалният Freeware с Custom пази системата чиста, вградената помощ спестява време, а .zip / SFX се отваря без WinRAR.'
  }
];

export function evaluateChoice(scenario: ChoiceScenario, sel: ChoiceSelection): ChoiceEvaluation {
  const sw = scenario.software.find(o => o.id === sel.software) || null;
  const hp = scenario.help.find(o => o.id === sel.help) || null;
  const ar = scenario.archive.find(o => o.id === sel.archive) || null;
  const complete = Boolean(sw && hp && ar);

  const picked = [sw, hp, ar].filter(Boolean) as ChoiceOption[];
  const totalCostEur = picked.reduce((acc, o) => acc + o.costEur, 0);
  const withinBudget = totalCostEur <= scenario.budgetLimitEur;
  const legalSafe = picked.every(o => o.legalSafe);
  const offlineOk = !scenario.requiresOffline || picked.every(o => o.offlineReady);
  const recipientOk = !scenario.requiresUniversalOpen || picked.every(o => o.recipientOpens);

  const issues: string[] = [];
  if (!complete) {
    issues.push('Изберете по една карта в трите колони.');
  } else {
    if (!withinBudget) {
      issues.push(`Надвишен бюджет: ${totalCostEur} € при лимит ${scenario.budgetLimitEur} €.`);
    }
    if (!legalSafe) {
      issues.push('Има несигурен, незаконен или остарял източник.');
    }
    if (!offlineOk) {
      issues.push('Задачата е без интернет - избраното средство не работи офлайн.');
    }
    if (!recipientOk) {
      issues.push('Архивът няма да се отвори надеждно при получателя.');
    }
  }

  const ok = complete && withinBudget && legalSafe && offlineOk && recipientOk;
  return { complete, ok, totalCostEur, withinBudget, legalSafe, offlineOk, recipientOk, issues };
}

/* =========================================================================
   2. Virtual Drive Lab (Direct visual desktop manipulation for .iso & screenshots)
   ========================================================================= */

export type VirtualDriveStepStatus = 'idle' | 'ok' | 'warn' | 'bad';

export interface VirtualDriveState {
  mounted: boolean;
  setupStarted: boolean;
  setupClosed: boolean;
  clipboardHasShot: boolean;
  windowsmediaSaved: boolean;
  unmounted: boolean;
  uninstallScreenOpen: boolean;
  rebootTrapHit: boolean;
  uninstallShotSaved: boolean;
  uninstalledCleanly: boolean;
  lastTone: VirtualDriveStepStatus;
  lastMessage: string;
}

export function createVirtualDriveState(): VirtualDriveState {
  return {
    mounted: false,
    setupStarted: false,
    setupClosed: false,
    clipboardHasShot: false,
    windowsmediaSaved: false,
    unmounted: false,
    uninstallScreenOpen: false,
    rebootTrapHit: false,
    uninstallShotSaved: false,
    uninstalledCleanly: false,
    lastTone: 'idle',
    lastMessage: 'Щракнете върху файла Windows 10 Pro (x64).iso в работната папка вляво, за да го монтирате в празното устройство BD-ROM (H:).'
  };
}

export type VirtualDriveAction =
  | 'mount'
  | 'open-setup'
  | 'setup-next-trap'
  | 'copy-clipboard'
  | 'save-windowsmedia'
  | 'close-setup'
  | 'eject'
  | 'start-uninstall'
  | 'click-reboot-now'
  | 'save-uninstall-shot'
  | 'click-close-uninstall'
  | 'reset';

export function applyVirtualDriveAction(prev: VirtualDriveState, action: VirtualDriveAction): VirtualDriveState {
  if (action === 'reset') return createVirtualDriveState();
  const next: VirtualDriveState = { ...prev };

  switch (action) {
    case 'mount': {
      if (prev.uninstalledCleanly) {
        next.lastTone = 'warn';
        next.lastMessage = 'DAEMON Tools Lite вече е деинсталиран. Натиснете „Нов опит“, за да повторите.';
        return next;
      }
      next.mounted = true;
      next.unmounted = false;
      next.lastTone = 'ok';
      next.lastMessage = 'Образът е монтиран в BD-ROM (H:) (3,42 GB)! Щракнете върху диска (H:) или върху setup.exe, за да стартирате инсталатора.';
      return next;
    }

    case 'open-setup': {
      if (!prev.mounted) {
        next.lastTone = 'bad';
        next.lastMessage = 'Устройството BD-ROM (H:) е празно. Първо щракнете върху Windows 10 Pro (x64).iso, за да го монтирате.';
        return next;
      }
      next.setupStarted = true;
      next.setupClosed = false;
      next.lastTone = 'ok';
      next.lastMessage = 'Windows 10 Setup спря на „Product key“. Натиснете иконата Print Screen горе вдясно, след това запишете windowsmedia.png.';
      return next;
    }

    case 'setup-next-trap': {
      next.lastTone = 'bad';
      next.lastMessage = 'Внимание! Не продължавайте инсталацията на Windows - целта е само да заснемете този екран като windowsmedia.png.';
      return next;
    }

    case 'copy-clipboard': {
      if (!prev.setupStarted || prev.setupClosed) {
        next.lastTone = 'warn';
        next.lastMessage = 'Първо отворете Windows 10 Setup от диска (H:), за да заснемете екрана Product key.';
        return next;
      }
      next.clipboardHasShot = true;
      next.lastTone = 'warn';
      next.lastMessage = 'Снимката е само в клипборда! В папката още няма файл - натиснете „Запиши“ горе, за да създадете windowsmedia.png.';
      return next;
    }

    case 'save-windowsmedia': {
      if (!prev.clipboardHasShot) {
        next.lastTone = 'bad';
        next.lastMessage = 'Клипбордът е празен - първо натиснете Print Screen.';
        return next;
      }
      next.windowsmediaSaved = true;
      next.lastTone = 'ok';
      next.lastMessage = 'Файлът windowsmedia.png се появи в работната папка! Затворете прозореца Windows 10 Setup с бутона ×.';
      return next;
    }

    case 'close-setup': {
      if (!prev.setupStarted) return next;
      next.setupClosed = true;
      next.lastTone = prev.windowsmediaSaved ? 'ok' : 'warn';
      next.lastMessage = prev.windowsmediaSaved
        ? 'Setup е затворен. Сега натиснете бутона Eject на диска BD-ROM (H:), за да го демонтирате.'
        : 'Затворихте Setup преди да запишете windowsmedia.png. Щракнете отново върху BD-ROM (H:).';
      return next;
    }

    case 'eject': {
      if (!prev.mounted) {
        next.lastTone = 'warn';
        next.lastMessage = 'В момента няма монтиран диск в BD-ROM (H:).';
        return next;
      }
      if (prev.setupStarted && !prev.setupClosed) {
        next.lastTone = 'bad';
        next.lastMessage = 'Дискът се използва от Windows 10 Setup. Първо затворете прозореца с ×.';
        return next;
      }
      next.mounted = false;
      next.unmounted = true;
      next.lastTone = 'ok';
      next.lastMessage = 'Дискът (H:) е демонтиран чисто, а .iso файлът е запазен. Сега щракнете върху „Деинсталирай“ на DAEMON Tools Lite вляво.';
      return next;
    }

    case 'start-uninstall': {
      if (!prev.windowsmediaSaved) {
        next.lastTone = 'bad';
        next.lastMessage = 'Първо запишете windowsmedia.png, преди да деинсталирате DAEMON Tools Lite!';
        return next;
      }
      if (prev.mounted) {
        next.lastTone = 'bad';
        next.lastMessage = 'Образът още е монтиран в (H:). Натиснете Eject преди деинсталирането.';
        return next;
      }
      next.uninstallScreenOpen = true;
      next.rebootTrapHit = false;
      next.lastTone = 'warn';
      next.lastMessage = 'Деинсталацията завърши! Внимавайте с „Reboot now“ - първо запишете снимката uninstall.png от лентата горе, после изберете „Close“.';
      return next;
    }

    case 'click-reboot-now': {
      if (!prev.uninstallScreenOpen) return next;
      next.rebootTrapHit = true;
      next.lastTone = 'bad';
      next.lastMessage = 'Капан! „Reboot now“ рестартира веднага и губите екрана и клипборда. Запишете uninstall.png от лентата горе и натиснете „Close“!';
      return next;
    }

    case 'save-uninstall-shot': {
      if (!prev.uninstallScreenOpen) {
        next.lastTone = 'bad';
        next.lastMessage = 'Първо стартирайте деинсталирането на DAEMON Tools Lite.';
        return next;
      }
      next.uninstallShotSaved = true;
      next.lastTone = 'ok';
      next.lastMessage = 'Записахте uninstall.png в папката! Сега натиснете „Close“, за да приключите без рестарт.';
      return next;
    }

    case 'click-close-uninstall': {
      if (!prev.uninstallScreenOpen) return next;
      if (!prev.uninstallShotSaved) {
        next.lastTone = 'warn';
        next.lastMessage = 'Първо запишете снимката uninstall.png от лентата горе, преди да затворите прозореца.';
        return next;
      }
      next.uninstallScreenOpen = false;
      next.uninstalledCleanly = true;
      next.lastTone = 'ok';
      next.lastMessage = 'Отлично! Преминахте безопасно целия цикъл и запазихте и двете снимки (windowsmedia.png и uninstall.png) в работната папка.';
      return next;
    }
  }
}

export function isVirtualDriveComplete(s: VirtualDriveState): boolean {
  return s.windowsmediaSaved && s.unmounted && s.uninstallShotSaved && s.uninstalledCleanly;
}

/* =========================================================================
   3. Task Order Tester (Symmetrical 2x3 visual flow cards)
   ========================================================================= */

export interface OrderStep {
  id: string;
  icon: string;
  label: string;
  shortTag: string;
}

export interface OrderVariant {
  id: 'a' | 'b';
  title: string;
  correctOrder: string[];
  initialOrder: string[];
  steps: Record<string, OrderStep>;
}

export interface OrderCheckResult {
  ok: boolean;
  passedCount: number;
  failedIndex: number; // -1 when ok
  failedStepId: string | null;
  reason: string;
}

export const ORDER_VARIANTS: OrderVariant[] = [
  {
    id: 'a',
    title: 'Вариант А: Malwarebytes',
    correctOrder: ['unzip', 'install', 'scan-save', 'uninstall', 'uninstall-save', 'archive'],
    initialOrder: ['install', 'unzip', 'uninstall', 'scan-save', 'archive', 'uninstall-save'],
    steps: {
      unzip: { id: 'unzip', icon: 'fa-folder-open', label: 'Разархивирай папката', shortTag: 'на Работния плот' },
      install: { id: 'install', icon: 'fa-download', label: 'Инсталирай програмите', shortTag: 'WinRAR и Malwarebytes' },
      'scan-save': { id: 'scan-save', icon: 'fa-shield-halved', label: 'Сканирай и запиши scan', shortTag: 'файл scan.png' },
      uninstall: { id: 'uninstall', icon: 'fa-trash-can', label: 'Деинсталирай Malwarebytes', shortTag: 'Programs and Features' },
      'uninstall-save': { id: 'uninstall-save', icon: 'fa-camera', label: 'Запиши uninstall.png', shortTag: 'Uninstall complete' },
      archive: { id: 'archive', icon: 'fa-file-zipper', label: 'Архивирай uninstall.png', shortTag: 'провери архива' }
    }
  },
  {
    id: 'b',
    title: 'Вариант Б: DAEMON Tools + ISO',
    correctOrder: ['unzip', 'install', 'mount-shot', 'eject-uninstall', 'uninstall-shot', 'archive'],
    initialOrder: ['unzip', 'mount-shot', 'install', 'archive', 'eject-uninstall', 'uninstall-shot'],
    steps: {
      unzip: { id: 'unzip', icon: 'fa-folder-open', label: 'Разархивирай папката', shortTag: 'на Работния плот' },
      install: { id: 'install', icon: 'fa-sliders', label: 'Инсталирай Custom', shortTag: 'WinRAR + DAEMON Tools' },
      'mount-shot': { id: 'mount-shot', icon: 'fa-compact-disc', label: 'Монтирай ISO и запиши', shortTag: 'файл windowsmedia.png' },
      'eject-uninstall': { id: 'eject-uninstall', icon: 'fa-eject', label: 'Eject и деинсталирай', shortTag: 'освободи (H:) -> Uninstall' },
      'uninstall-shot': { id: 'uninstall-shot', icon: 'fa-camera', label: 'Запиши uninstall -> Close', shortTag: 'без Reboot now' },
      archive: { id: 'archive', icon: 'fa-file-zipper', label: 'Архивирай само uninstall', shortTag: 'без 3,42 GB .iso' }
    }
  }
];

export function simulateOrder(variant: OrderVariant, order: string[]): OrderCheckResult {
  const seen = new Set<string>();

  for (let i = 0; i < order.length; i++) {
    const id = order[i];
    if (variant.id === 'a') {
      if (id === 'install' && !seen.has('unzip')) {
        return {
          ok: false,
          passedCount: i,
          failedIndex: i,
          failedStepId: id,
          reason: 'Опитвате се да инсталирате програмите, преди да сте разархивирали работната папка с WinRAR и условието.'
        };
      }
      if (id === 'scan-save' && !seen.has('install')) {
        return {
          ok: false,
          passedCount: i,
          failedIndex: i,
          failedStepId: id,
          reason: 'Не можете да пуснете сканиране и да запишете scan.png, преди Malwarebytes да бъде инсталиран.'
        };
      }
      if (id === 'uninstall' && !seen.has('scan-save')) {
        return {
          ok: false,
          passedCount: i,
          failedIndex: i,
          failedStepId: id,
          reason: 'Деинсталирате Malwarebytes, преди да сте направили сканирането и да сте записали снимката scan.png!'
        };
      }
      if (id === 'uninstall-save' && !seen.has('uninstall')) {
        return {
          ok: false,
          passedCount: i,
          failedIndex: i,
          failedStepId: id,
          reason: 'Не можете да заснемете приключилото деинсталиране (uninstall.png), преди да сте деинсталирали програмата.'
        };
      }
      if (id === 'archive' && !seen.has('uninstall-save')) {
        return {
          ok: false,
          passedCount: i,
          failedIndex: i,
          failedStepId: id,
          reason: 'Файлът uninstall.png все още не съществува в работната папка, така че няма какво да архивирате.'
        };
      }
      if (id === 'archive' && !seen.has('install')) {
        return {
          ok: false,
          passedCount: i,
          failedIndex: i,
          failedStepId: id,
          reason: 'WinRAR все още не е инсталиран, за да създадете архива.'
        };
      }
    } else {
      if (id === 'install' && !seen.has('unzip')) {
        return {
          ok: false,
          passedCount: i,
          failedIndex: i,
          failedStepId: id,
          reason: 'Инсталаторите се намират в архивираната папка - първо я разархивирайте на Работния плот.'
        };
      }
      if (id === 'mount-shot' && !seen.has('install')) {
        return {
          ok: false,
          passedCount: i,
          failedIndex: i,
          failedStepId: id,
          reason: 'Не можете да монтирате Windows 10 Pro (x64).iso, преди DAEMON Tools Lite да е инсталиран.'
        };
      }
      if (id === 'eject-uninstall' && !seen.has('mount-shot')) {
        return {
          ok: false,
          passedCount: i,
          failedIndex: i,
          failedStepId: id,
          reason: 'Деинсталирате DAEMON Tools Lite, преди да сте монтирали .iso образа и да сте записали windowsmedia.png!'
        };
      }
      if (id === 'uninstall-shot' && !seen.has('eject-uninstall')) {
        return {
          ok: false,
          passedCount: i,
          failedIndex: i,
          failedStepId: id,
          reason: 'Екранът за завършено деинсталиране не се е появил - първо трябва да деинсталирате DAEMON Tools Lite.'
        };
      }
      if (id === 'archive' && !seen.has('uninstall-shot')) {
        return {
          ok: false,
          passedCount: i,
          failedIndex: i,
          failedStepId: id,
          reason: 'Снимката uninstall.png все още не е записана в работната папка, за да я архивирате.'
        };
      }
    }
    seen.add(id);
  }

  return {
    ok: true,
    passedCount: order.length,
    failedIndex: -1,
    failedStepId: null,
    reason: 'Всички 6 стъпки преминаха чисто! Папката съдържа нужните снимки, програмата е премахната, а архивът е готов.'
  };
}

/* =========================================================================
   4. Folder Checker (Visual Explorer with proportional size bars + 3-card diagnosis)
   ========================================================================= */

export type FileVisualKind = 'exe' | 'img' | 'archive' | 'iso' | 'doc' | 'lnk';

export interface FolderEntry {
  name: string;
  type: string;
  size: string;
  sizePct: number; // 2..100 visual bar scale so 1 KB vs 200 KB vs 3.4 GB pops visually
  kind: FileVisualKind;
  suspect?: boolean;
}

export interface DiagnosisCardOption {
  id: string;
  icon: string;
  title: string;
  action: string;
  feedback: string;
}

export interface StudentSubmission {
  id: string;
  tab: string;
  variantLabel: string;
  studentName: string;
  files: FolderEntry[];
  archiveName: string;
  archiveEntries: FolderEntry[];
  systemNotes: { icon: string; label: string; value: string; alert?: boolean }[];
  question: string;
  options: DiagnosisCardOption[];
  correctOptionId: string;
}

export const STUDENT_SUBMISSIONS: StudentSubmission[] = [
  {
    id: 'sub-1',
    tab: 'Папка 1 (Георги)',
    variantLabel: 'Вариант А · Malwarebytes',
    studentName: 'Георги (8.а клас)',
    files: [
      { name: 'winrar-x64-624.exe', type: 'Инсталатор', size: '3,6 MB', sizePct: 38, kind: 'exe' },
      { name: 'uninstall.png', type: 'Изображение', size: '184 KB', sizePct: 16, kind: 'img' },
      { name: 'uninstall.zip', type: 'ZIP архив', size: '179 KB', sizePct: 15, kind: 'archive' },
      { name: 'Условие - Задача.docx', type: 'Документ', size: '112 KB', sizePct: 12, kind: 'doc' }
    ],
    archiveName: 'uninstall.zip · 179 KB',
    archiveEntries: [
      { name: 'uninstall.png', type: 'Изображение', size: '184 KB', sizePct: 16, kind: 'img' }
    ],
    systemNotes: [
      { icon: 'fa-list-check', label: 'Programs and Features', value: 'Malwarebytes 4.6.8 все още е инсталиран!', alert: true },
      { icon: 'fa-trash', label: 'Кошче (Recycle Bin)', value: 'Изтрита е само иконата от Работния плот.', alert: true },
      { icon: 'fa-clipboard', label: 'Клипборд (RAM)', value: 'Има незаписана снимка от сканирането.', alert: true }
    ],
    question: 'Кое е точното поправяне за папката на Георги?',
    options: [
      {
        id: 'a',
        icon: 'fa-screwdriver-wrench',
        title: 'Запис на scan + Uninstall',
        action: 'Записва scan.png от клипборда и деинсталира през Control Panel.',
        feedback: 'Точно! Клипбордът не е файл в папката, а изтриването на икона не премахва програмата.'
      },
      {
        id: 'b',
        icon: 'fa-pen',
        title: 'Преименуване на архива',
        action: 'Изтрива WinRAR и преименува uninstall.zip на scan.zip.',
        feedback: 'Това няма да създаде scan.png, нито ще премахне Malwarebytes от системата.'
      },
      {
        id: 'c',
        icon: 'fa-circle-check',
        title: 'Няма грешка за оправяне',
        action: 'Снимката в клипборда е достатъчна за предаване.',
        feedback: 'Клипбордът се изтрива при рестарт и не се предава заедно с папката.'
      }
    ],
    correctOptionId: 'a'
  },
  {
    id: 'sub-2',
    tab: 'Папка 2 (Елена)',
    variantLabel: 'Вариант Б · DAEMON Tools',
    studentName: 'Елена (8.б клас)',
    files: [
      { name: 'Windows 10 Pro (x64).iso', type: 'Образ на диск', size: '3,42 GB', sizePct: 100, kind: 'iso' },
      { name: 'uninstall.rar', type: 'WinRAR архив', size: '3,40 GB', sizePct: 98, kind: 'archive', suspect: true },
      { name: 'winrar-x64-624.exe', type: 'Инсталатор', size: '3,6 MB', sizePct: 18, kind: 'exe' },
      { name: 'windowsmedia.png', type: 'Изображение', size: '412 KB', sizePct: 10, kind: 'img' },
      { name: 'uninstall.png', type: 'Изображение', size: '195 KB', sizePct: 8, kind: 'img' }
    ],
    archiveName: 'uninstall.rar · 3,40 GB',
    archiveEntries: [
      { name: 'Windows 10 Pro (x64).iso', type: 'Образ на диск', size: '3,42 GB', sizePct: 100, kind: 'iso', suspect: true },
      { name: 'windowsmedia.png', type: 'Изображение', size: '412 KB', sizePct: 10, kind: 'img' },
      { name: 'uninstall.png', type: 'Изображение', size: '195 KB', sizePct: 8, kind: 'img' }
    ],
    systemNotes: [
      { icon: 'fa-compact-disc', label: 'Този компютър', value: 'Виртуалният диск (H:) е демонтиран чисто.' },
      { icon: 'fa-list-check', label: 'Programs and Features', value: 'DAEMON Tools Lite е деинсталиран.' },
      { icon: 'fa-cloud-arrow-up', label: 'Качване в Classroom', value: 'Архивът е 3,40 GB и не може да се качи!', alert: true }
    ],
    question: 'Защо архивът на Елена е 3,40 GB и как да го поправи?',
    options: [
      {
        id: 'a',
        icon: 'fa-file-zipper',
        title: 'Архивиран е и .iso файлът',
        action: 'Изтрива 3,40 GB архива и архивира само uninstall.png (~200 KB).',
        feedback: 'Браво! По условие се архивира само снимката uninstall.png, без 3,42 GB .iso файла.'
      },
      {
        id: 'b',
        icon: 'fa-gauge-high',
        title: 'Трябва метод Best',
        action: 'Включва максимална компресия, за да свие .iso до 500 KB.',
        feedback: 'Образът .iso вече е компресиран и не може да се свие хиляди пъти, а и не се архивира.'
      },
      {
        id: 'c',
        icon: 'fa-trash',
        title: 'Трие оригиналния .iso',
        action: 'Оставя 3,40 GB архива и изтрива оригиналния .iso файл.',
        feedback: 'Огромният архив остава 3,40 GB и пак нарушава условието на задачата.'
      }
    ],
    correctOptionId: 'a'
  },
  {
    id: 'sub-3',
    tab: 'Папка 3 (Никола)',
    variantLabel: 'Вариант А · Malwarebytes',
    studentName: 'Никола (8.в клас)',
    files: [
      { name: 'winrar-x64-624.exe', type: 'Инсталатор', size: '3,6 MB', sizePct: 40, kind: 'exe' },
      { name: 'scan.png', type: 'Изображение', size: '248 KB', sizePct: 20, kind: 'img' },
      { name: 'uninstall.zip', type: 'ZIP архив', size: '1 KB', sizePct: 3, kind: 'archive', suspect: true },
      { name: 'Условие - Задача.docx', type: 'Документ', size: '112 KB', sizePct: 12, kind: 'doc' }
    ],
    archiveName: 'uninstall.zip · 1 KB',
    archiveEntries: [
      { name: 'uninstall.png.lnk', type: 'Пряк път (.lnk)', size: '1 KB', sizePct: 3, kind: 'lnk', suspect: true }
    ],
    systemNotes: [
      { icon: 'fa-list-check', label: 'Programs and Features', value: 'Malwarebytes е деинсталиран коректно.' },
      { icon: 'fa-images', label: 'Папка Screenshots', value: 'Реалната снимка (188 KB) е останала там, а в архива има .lnk!', alert: true }
    ],
    question: 'Защо учителят не вижда снимката в uninstall.zip (1 KB)?',
    options: [
      {
        id: 'a',
        icon: 'fa-arrow-up-right-from-square',
        title: 'Сложен е пряк път (.lnk)',
        action: 'Копира реалния файл uninstall.png (188 KB) и го архивира наново.',
        feedback: 'Точно! Прекият път (.lnk, 1 KB) сочи към локален адрес и не съдържа изображението.'
      },
      {
        id: 'b',
        icon: 'fa-file-zipper',
        title: 'Грешен формат ZIP',
        action: 'Преобразува файла от .zip във формат .rar.',
        feedback: 'Форматът ZIP не е проблем - вътре липсва истинското изображение.'
      },
      {
        id: 'c',
        icon: 'fa-folder-plus',
        title: 'Липсва scan.png в архива',
        action: 'Премества scan.png вътре в uninstall.zip.',
        feedback: 'Това няма да поправи липсващата снимка uninstall.png.'
      }
    ],
    correctOptionId: 'a'
  }
];
