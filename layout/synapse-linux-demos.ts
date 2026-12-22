// Small interactive models for the Synapse Linux post. Every model is a plain function, so it can be tested without a page.
// The rules come from the repository of the project (build-iso.sh, modules/partition.conf, README of SUR). The models are simplified on purpose.
import { escapeHtml } from './game-article-parts.js';

// ---------- CPU level: the same rule as detect_x86_64_isa_level() in build-iso.sh ----------
export const ISA_FLAGS = {
  v2: ['cx16', 'lahf_lm', 'popcnt', 'sse3', 'ssse3', 'sse4_1', 'sse4_2'],
  v3: ['avx', 'avx2', 'bmi1', 'bmi2', 'f16c', 'fma', 'movbe', 'xsave', 'lzcnt'],
  v4: ['avx512f', 'avx512bw', 'avx512cd', 'avx512dq', 'avx512vl']
};

export type IsaLevel = 'baseline' | 'v2' | 'v3' | 'v4';

export function isaLevel(flags: Iterable<string>): IsaLevel {
  const set = new Set(flags);
  const has = (list: string[]) => list.every(flag => set.has(flag));
  const v2 = has(ISA_FLAGS.v2);
  const v3 = v2 && has(ISA_FLAGS.v3);
  const v4 = v3 && has(ISA_FLAGS.v4);
  return v4 ? 'v4' : v3 ? 'v3' : v2 ? 'v2' : 'baseline';
}

const ORDER: IsaLevel[] = ['baseline', 'v2', 'v3', 'v4'];

export function imageRuns(image: 'v2' | 'v3', level: IsaLevel) {
  return ORDER.indexOf(level) >= ORDER.indexOf(image);
}

export const CPU_PRESETS: Array<{ id: string; label: string; flags: string[]; note: string }> = [
  { id: 'avx512', label: 'Процесор с AVX-512', flags: [...ISA_FLAGS.v2, ...ISA_FLAGS.v3, ...ISA_FLAGS.v4], note: '' },
  { id: 'avx2', label: 'Процесор с AVX2', flags: [...ISA_FLAGS.v2, ...ISA_FLAGS.v3], note: '' },
  { id: 'sse42', label: 'Процесор до SSE4.2', flags: [...ISA_FLAGS.v2], note: '' },
  {
    id: 'hyperv',
    label: 'VirtualBox върху Hyper-V',
    flags: [...ISA_FLAGS.v2, ...ISA_FLAGS.v3].filter(flag => flag !== 'avx2'),
    note: 'В документацията на проекта е записано, че тази среда не подава AVX2 към госта. Профилът v2 е тестван там, а v3 завършва с паника на ядрото.'
  }
];

// ---------- Copy-on-write: why a Btrfs snapshot is cheap ----------
export interface CowState { next: number; live: number[]; snaps: number[][] }

export const initialCow = (): CowState => ({ next: 9, live: [1, 2, 3, 4, 5, 6, 7, 8], snaps: [] });
export const cowSnapshot = (state: CowState): CowState => ({ ...state, snaps: [...state.snaps, [...state.live]] });

// A changed block is written to a new place. The old one stays while a snapshot still points to it.
export function cowEdit(state: CowState, index: number): CowState {
  const live = [...state.live];
  live[index] = state.next;
  return { ...state, next: state.next + 1, live };
}

export const cowRestore = (state: CowState, snapshot: number): CowState => (state.snaps[snapshot] ? { ...state, live: [...state.snaps[snapshot]] } : state);
export const cowUsed = (state: CowState) => new Set([...state.live, ...state.snaps.flat()]).size;
export const cowIfCopies = (state: CowState) => state.live.length * (1 + state.snaps.length);

// ---------- Disk layout (modules/partition.conf) ----------
export const EFI_GIB = 0.5;
export const RECOVERY_GIB = 6;
export const MIN_ROOT_GIB = 15;

export function diskLayout(diskGiB: number) {
  const disk = Math.max(EFI_GIB + RECOVERY_GIB + MIN_ROOT_GIB, Number(diskGiB) || 0);
  return { disk, efi: EFI_GIB, recovery: RECOVERY_GIB, root: disk - EFI_GIB - RECOVERY_GIB };
}

export const SUBVOLUMES: Array<{ name: string; mount: string; what: string; inSnapshot: boolean }> = [
  { name: '@', mount: '/', what: 'Самата система. Нея снима snap-pac.', inSnapshot: true },
  { name: '@home', mount: '/home', what: 'Потребителските файлове. Връщането на системата не ги връща.', inSnapshot: false },
  { name: '@snapshots', mount: '/.snapshots', what: 'Тук лежат самите снимки.', inSnapshot: false },
  { name: '@log', mount: '/var/log', what: 'Логовете. Остават и след връщане назад.', inSnapshot: false },
  { name: '@cache', mount: '/var/cache', what: 'Кешът на пакетите.', inSnapshot: false }
];

// ---------- Snapshots, GRUB and the rollback ----------
export interface Snap { id: number; kind: 'pre' | 'post'; cmd: string; packages: string[]; broken: boolean }

export interface SnapState {
  packages: string[];
  broken: boolean;
  snaps: Snap[];
  grub: number[];
  inotify: boolean;
  message: string;
}

export type SnapCommand = 'vlc' | 'kcalc' | 'broken';

export const SNAP_COMMANDS: Record<SnapCommand, string> = {
  vlc: 'pacman -S vlc',
  kcalc: 'pacman -S kcalc',
  broken: 'pacman -Syu (лоша актуализация)'
};

export function initialSnapState(inotify = true): SnapState {
  return { packages: ['linux-zen', 'plasma', 'grub'], broken: false, snaps: [], grub: [], inotify, message: 'Системата работи.' };
}

export function runCommand(state: SnapState, command: SnapCommand): SnapState {
  const first = state.snaps.length + 1;
  const pre: Snap = { id: first, kind: 'pre', cmd: SNAP_COMMANDS[command], packages: [...state.packages], broken: state.broken };
  const packages = command === 'broken' || state.packages.includes(command) ? [...state.packages] : [...state.packages, command];
  const broken = command === 'broken' ? true : state.broken;
  const post: Snap = { id: first + 1, kind: 'post', cmd: SNAP_COMMANDS[command], packages: [...packages], broken };
  const snaps = [...state.snaps, pre, post];
  const grub = state.inotify ? snaps.map(snap => snap.id) : state.grub;
  const message = broken ? 'След лошата актуализация системата не се зарежда нормално.' : 'Транзакцията приключи. Снимките pre и post са направени.';
  return { ...state, packages, broken, snaps, grub, message };
}

export function setInotify(state: SnapState, on: boolean): SnapState {
  const grub = on ? state.snaps.map(snap => snap.id) : state.grub;
  return { ...state, inotify: on, grub };
}

// GRUB can only start a snapshot that is already in its menu.
export function rollbackTo(state: SnapState, id: number): SnapState {
  const snap = state.snaps.find(item => item.id === id);
  if (!snap || !state.grub.includes(id)) return { ...state, message: 'Тази снимка не е в менюто на GRUB.' };
  return { ...state, packages: [...snap.packages], broken: snap.broken, message: snap.broken ? 'Заредена е снимка с проблема.' : 'Заредена е снимка #' + id + '. Системата работи отново.' };
}

// ---------- Secure Boot ----------
export interface BootInput { secureBoot: boolean; mokEnrolled: boolean; kernelUpdated: boolean; resignHook: boolean }
export interface BootStage { name: string; state: 'ok' | 'fail' | 'skipped'; note: string }

export function bootChain(input: BootInput) {
  const stages: BootStage[] = [
    { name: 'UEFI', state: 'ok', note: input.secureBoot ? 'Проверява подписа на shim с ключа на Microsoft.' : 'Secure Boot е изключен, не проверява нищо.' },
    { name: 'shim', state: 'ok', note: 'Подписан от Microsoft.' },
    { name: 'GRUB', state: 'ok', note: input.secureBoot ? 'Подписан с локалния ключ, който shim познава.' : 'Зарежда се без проверка.' },
    { name: 'Ядро', state: 'ok', note: input.secureBoot ? 'Подписано с локалния ключ.' : 'Зарежда се без проверка.' }
  ];
  let failed = -1;
  if (input.secureBoot) {
    if (!input.mokEnrolled) {
      failed = 2;
      stages[2].note = 'shim не познава ключа, с който е подписан GRUB.';
    } else if (input.kernelUpdated && !input.resignHook) {
      failed = 3;
      stages[3].note = 'Новото ядро няма подпис с локалния ключ.';
    } else if (input.kernelUpdated) {
      stages[3].note = 'Правилото на pacman е подписало новото ядро.';
    }
  } else if (input.kernelUpdated) {
    stages[3].note = 'Зарежда се без проверка.';
  }
  stages.forEach((stage, index) => {
    if (failed > -1 && index === failed) stage.state = 'fail';
    else if (failed > -1 && index > failed) { stage.state = 'skipped'; stage.note = 'Не се стига дотук.'; }
  });
  return { stages, booted: failed === -1 };
}

// ---------- The signed pacman repository (SUR): SigLevel = Required TrustedOnly ----------
export interface RepoInput { signedOnBuild: boolean; keyTrusted: boolean; changedAfterSigning: boolean }
export interface RepoStep { name: string; state: 'ok' | 'fail' | 'skipped'; note: string }

export function repoCheck(input: RepoInput) {
  const steps: RepoStep[] = [
    { name: 'sur.db', state: 'ok', note: 'Базата е подписана и подписът се проверява.' },
    { name: 'Пакетът', state: 'ok', note: 'Подписът на пакета е от същия доверен ключ.' },
    { name: 'Съдържание', state: 'ok', note: 'Подписът съвпада с файла.' }
  ];
  let failed = -1;
  if (!input.signedOnBuild) {
    failed = 0;
    steps[0].note = 'Няма подпис. Required не допуска неподписани данни.';
  } else if (!input.keyTrusted) {
    failed = 0;
    steps[0].note = 'Ключът не е в keyring-а на pacman или не е подписан локално. TrustedOnly го отхвърля.';
  } else if (input.changedAfterSigning) {
    failed = 2;
    steps[2].note = 'Подписът не съвпада със съдържанието. Файлът е променен.';
  }
  steps.forEach((step, index) => {
    if (failed > -1 && index === failed) step.state = 'fail';
    else if (failed > -1 && index > failed) { step.state = 'skipped'; step.note = 'Не се стига дотук.'; }
  });
  return { steps, installed: failed === -1 };
}

// ---------- Markup ----------
function block(title: string, key: string, hint: string, body: string) {
  return `<div class="syl-demo" data-sl="${key}">
              <div class="syl-pill">${title}</div>
              <p class="syl-hint">${hint}</p>
              ${body}
            </div>`;
}

const toggle = (key: string, text: string, on: boolean) => `<label class="syl-check"><input type="checkbox" data-opt="${key}"${on ? ' checked' : ''}> <span>${text}</span></label>`;
const reset = (attr: string, text = 'Започни отначало') => `<button type="button" class="syl-action is-orange" ${attr}><i class="fa-solid fa-rotate-right"></i> ${text}</button>`;

export function flagsDemoMarkup() {
  const group = (title: string, flags: string[]) => `<div class="syl-flag-group"><div class="syl-subhead">${title}</div><div class="syl-flags">${flags.map(flag => `<button type="button" class="syl-switch syl-flag" data-flag="${flag}" aria-pressed="true">${flag === 'sse3' ? 'sse3 / pni' : flag === 'lzcnt' ? 'abm / lzcnt' : flag}</button>`).join('')}</div></div>`;
  return block('Кой образ ще тръгне на този процесор?', 'flags', 'Избери пример или включвай и изключвай флагове.', `
              <div class="syl-subhead">Готови примери</div>
              <div class="syl-chips" role="group" aria-label="Примери">${CPU_PRESETS.map(preset => `<button type="button" class="syl-switch syl-chip" data-preset="${preset.id}" aria-pressed="false">${escapeHtml(preset.label)}</button>`).join('')}</div>
              ${group('Нужни за v2', ISA_FLAGS.v2)}${group('Още за v3', ISA_FLAGS.v3)}${group('Още за v4 (за сравнение)', ISA_FLAGS.v4)}
              <ul class="syl-readout">
                <li><span class="syl-label">Най-високо ниво, което скриптът би открил</span><span class="syl-value" data-level></span></li>
                <li><span class="syl-label">Образ v2</span><span class="syl-value" data-run="v2"></span></li>
                <li><span class="syl-label">Образ v3</span><span class="syl-value" data-run="v3"></span></li>
              </ul>
              <p class="syl-status" role="status" aria-live="polite" data-note></p>`);
}

export function cowDemoMarkup() {
  return block('Копиране при запис', 'cow', 'Направи снимка и после променяй блокове.', `
              <div class="syl-actions">
                <button type="button" class="syl-action" data-act="snap">Направи снимка</button>
                ${reset('data-act="reset"')}
              </div>
              <div class="syl-subhead">Живата система. Натисни блок, за да го промениш</div>
              <div class="syl-blocks" data-live role="group" aria-label="Блокове на живата система"></div>
              <div data-snaps></div>
              <ul class="syl-readout">
                <li><span class="syl-label">Блокове на диска наистина</span><span class="syl-value" data-used></span></li>
                <li><span class="syl-label">Ако всяка снимка беше пълно копие</span><span class="syl-value" data-copies></span></li>
              </ul>
              <p class="syl-status">Тъмен блок е записан след снимката. Блок с еднакъв номер в две редици е един и същи блок на диска.</p>`);
}

export function diskDemoMarkup() {
  return block('Диск при автоматична инсталация', 'disk', 'Плъзни размера на диска и избери дял.', `
              <label class="syl-field"><span class="syl-label">Размер на диска: <b data-size-label></b></span><input type="range" class="syl-range" data-size min="32" max="2048" step="32" value="256" aria-label="Размер на диска в GiB"></label>
              <div class="syl-disk" data-disk role="group" aria-label="Дялове"></div>
              <p class="syl-status">Лентите не са в мащаб, иначе EFI дялът не би се виждал.</p>
              <ul class="syl-readout" data-part-readout></ul>
              <div class="syl-subhead">Подтомове в Btrfs дяла</div>
              <ul class="syl-subvols" data-subvols>${SUBVOLUMES.map(volume => `<li><code>${volume.name}</code><code>${volume.mount}</code><span>${volume.what}</span></li>`).join('')}</ul>`);
}

export function snapDemoMarkup() {
  return block('Снимки и меню на GRUB', 'snap', 'Инсталирай пакети, счупи системата и върни снимка.', `
              <div class="syl-actions">
                <button type="button" class="syl-action" data-cmd="vlc">pacman -S vlc</button>
                <button type="button" class="syl-action" data-cmd="kcalc">pacman -S kcalc</button>
                <button type="button" class="syl-action" data-cmd="broken">Лоша актуализация</button>
                ${reset('data-reset')}
              </div>
              <label class="syl-check"><input type="checkbox" data-inotify checked> <span>Пакетът <code>inotify-tools</code> е инсталиран</span></label>
              <div class="syl-snap-grid">
                <div class="syl-panel"><div class="syl-subhead">Системата сега</div><div class="syl-state" data-state></div><div class="syl-pkgs" data-pkgs></div></div>
                <div class="syl-panel"><div class="syl-subhead">Меню на GRUB</div><ol class="syl-menu" data-menu></ol></div>
              </div>
              <p class="syl-status" role="status" aria-live="polite" data-status></p>`);
}

export function bootDemoMarkup() {
  return block('Веригата на зареждане със Secure Boot', 'boot', 'Махни ключа или пусни ново ядро и виж къде спира.', `
              <div class="syl-opts">
                ${toggle('secureBoot', 'Secure Boot е включен', true)}
                ${toggle('mokEnrolled', 'Ключът е записан в shim (<code>synapse-secureboot enroll</code>)', true)}
                ${toggle('resignHook', 'Правилото на pacman подписва новите ядра', true)}
              </div>
              <div class="syl-actions"><button type="button" class="syl-action" data-update>Нова версия на ядрото</button>${reset('data-reset', 'Върни старото ядро')}</div>
              <ol class="syl-chain" data-chain></ol>
              <p class="syl-status" role="status" aria-live="polite" data-status></p>`);
}

export function repoDemoMarkup() {
  return block('pacman и подписаното хранилище SUR', 'repo', 'Изключи едно от условията и виж дали pacman ще инсталира.', `
              <div class="syl-opts">
                ${toggle('signedOnBuild', 'Пакетите и базата са подписани при изграждането', true)}
                ${toggle('keyTrusted', 'Ключът е добавен и подписан локално (<code>pacman-key --lsign-key</code>)', true)}
                ${toggle('changedAfterSigning', 'Пакетът е променен след подписването', false)}
              </div>
              <ol class="syl-chain syl-chain-3" data-steps></ol>
              <p class="syl-status" role="status" aria-live="polite" data-status></p>`);
}

// ---------- Behaviour ----------
const query = <T extends Element = HTMLElement>(root: ParentNode, selector: string) => root.querySelector<T>(selector);

const row = (label: string, value: string) => `<li><span class="syl-label">${escapeHtml(label)}</span><span class="syl-value">${escapeHtml(value)}</span></li>`;

function startFlags(root: Element, signal: AbortSignal) {
  const level = query(root, '[data-level]')!;
  const note = query(root, '[data-note]')!;
  const flagButtons = [...root.querySelectorAll<HTMLButtonElement>('[data-flag]')];
  const presetButtons = [...root.querySelectorAll<HTMLButtonElement>('[data-preset]')];
  const on = () => flagButtons.filter(button => button.getAttribute('aria-pressed') === 'true').map(button => button.dataset.flag!);
  const show = (presetNote = '') => {
    const detected = isaLevel(on());
    level.textContent = detected === 'baseline' ? 'baseline (под v2)' : detected;
    (['v2', 'v3'] as const).forEach(image => {
      const cell = query(root, `[data-run="${image}"]`)!;
      const ok = imageRuns(image, detected);
      cell.textContent = ok ? 'Стартира' : 'Не стартира (липсват флагове)';
      cell.className = `syl-value ${ok ? 'is-ok' : 'is-bad'}`;
    });
    note.textContent = presetNote;
  };
  flagButtons.forEach(button => button.addEventListener('click', () => {
    button.setAttribute('aria-pressed', String(button.getAttribute('aria-pressed') !== 'true'));
    presetButtons.forEach(other => other.setAttribute('aria-pressed', 'false'));
    show();
  }, { signal }));
  presetButtons.forEach(button => button.addEventListener('click', () => {
    const preset = CPU_PRESETS.find(item => item.id === button.dataset.preset)!;
    flagButtons.forEach(flag => flag.setAttribute('aria-pressed', String(preset.flags.includes(flag.dataset.flag!))));
    presetButtons.forEach(other => other.setAttribute('aria-pressed', String(other === button)));
    show(preset.note);
  }, { signal }));
  presetButtons[1]?.click();
}

function startCow(root: Element, signal: AbortSignal) {
  const live = query(root, '[data-live]')!;
  const snaps = query(root, '[data-snaps]')!;
  const used = query(root, '[data-used]')!;
  const copies = query(root, '[data-copies]')!;
  let state = initialCow();
  const tone = (id: number) => (id > 8 ? ' is-new' : '');
  const cell = (id: number) => `<span class="syl-block${tone(id)}">${id}</span>`;
  const show = () => {
    live.innerHTML = state.live.map((id, index) => `<button type="button" class="syl-block${tone(id)}" data-edit="${index}" aria-label="Промени блок ${index + 1}">${id}</button>`).join('');
    snaps.innerHTML = state.snaps.map((snap, index) => `<div class="syl-snaprow"><span class="syl-label">Снимка ${index + 1}</span><div class="syl-blocks">${snap.map(id => cell(id)).join('')}</div><button type="button" class="syl-action" data-restore="${index}">Върни снимката</button></div>`).join('');
    used.textContent = `${cowUsed(state)} блока`;
    copies.textContent = `${cowIfCopies(state)} блока`;
  };
  root.addEventListener('click', event => {
    const target = event.target as HTMLElement;
    const edit = target.closest<HTMLElement>('[data-edit]');
    const restore = target.closest<HTMLElement>('[data-restore]');
    const act = target.closest<HTMLElement>('[data-act]')?.dataset.act;
    if (edit) state = cowEdit(state, Number(edit.dataset.edit));
    else if (restore) state = cowRestore(state, Number(restore.dataset.restore));
    else if (act === 'snap') state = cowSnapshot(state);
    else if (act === 'reset') state = initialCow();
    else return;
    show();
  }, { signal });
  show();
}

const gib = (value: number) => `${(Math.round(value * 10) / 10).toLocaleString('bg-BG')} GiB`;

function startDisk(root: Element, signal: AbortSignal) {
  const range = query<HTMLInputElement>(root, '[data-size]')!;
  const label = query(root, '[data-size-label]')!;
  const disk = query(root, '[data-disk]')!;
  const readout = query(root, '[data-part-readout]')!;
  let active = 'root';
  const show = () => {
    const layout = diskLayout(Number(range.value));
    label.textContent = gib(layout.disk);
    const parts = [
      { id: 'efi', name: 'EFI', size: layout.efi, grow: Math.max(layout.efi / layout.disk * 100, 6), mount: '/boot/efi', text: 'EFI системен дял с размер 512M.' },
      { id: 'recovery', name: 'SYNAPSE_RECOVERY', size: layout.recovery, grow: Math.max(layout.recovery / layout.disk * 100, 16), mount: '/RECOVERY', text: 'ext4 дял със средата за възстановяване. Не е шифрован, за да може GRUB да го зареди сам.' },
      { id: 'root', name: 'Btrfs', size: layout.root, grow: Math.max(layout.root / layout.disk * 100, 30), mount: '/', text: 'Системата в подтомове, с остатъка от диска. Опции: noatime, compress=zstd:1.' }
    ];
    disk.innerHTML = parts.map(part => `<button type="button" class="syl-part syl-part-${part.id}" style="flex-grow:${part.grow}" aria-pressed="${part.id === active}" data-part="${part.id}"><b>${part.name}</b><span>${gib(part.size)}</span></button>`).join('');
    const part = parts.find(item => item.id === active)!;
    readout.innerHTML = row('Дял', part.name) + row('Размер', gib(part.size)) + row('Монтира се в', part.mount) + row('Какво е', part.text);
  };
  disk.addEventListener('click', event => {
    const target = (event.target as HTMLElement).closest<HTMLElement>('[data-part]');
    if (!target) return;
    active = target.dataset.part || 'root';
    show();
  }, { signal });
  range.addEventListener('input', show, { signal });
  show();
}

function startSnap(root: Element, signal: AbortSignal) {
  const state = query(root, '[data-state]')!;
  const pkgs = query(root, '[data-pkgs]')!;
  const menu = query(root, '[data-menu]')!;
  const status = query(root, '[data-status]')!;
  const inotify = query<HTMLInputElement>(root, '[data-inotify]')!;
  let model = initialSnapState(true);
  const show = () => {
    state.className = `syl-state ${model.broken ? 'is-bad' : 'is-ok'}`;
    state.textContent = model.broken ? 'Не се зарежда нормално' : 'Работи';
    pkgs.innerHTML = model.packages.map(name => `<code>${escapeHtml(name)}</code>`).join('');
    const entries = model.snaps.filter(snap => model.grub.includes(snap.id));
    menu.innerHTML = `<li class="is-fixed">Synapse Linux</li>` + (entries.length
      ? entries.map(snap => `<li><button type="button" class="syl-snapbtn" data-snap="${snap.id}"><span class="syl-snapid">#${snap.id} ${snap.kind}</span> ${escapeHtml(snap.cmd)}</button></li>`).join('')
      : '<li class="is-empty">Още няма снимки в менюто</li>');
    if (model.snaps.length > entries.length) menu.insertAdjacentHTML('beforeend', `<li class="is-missing">${model.snaps.length - entries.length} снимки съществуват, но не са в менюто</li>`);
    status.textContent = model.message;
  };
  root.addEventListener('click', event => {
    const target = event.target as HTMLElement;
    const command = target.closest<HTMLElement>('[data-cmd]');
    const snap = target.closest<HTMLElement>('[data-snap]');
    if (command) model = runCommand(model, command.dataset.cmd as SnapCommand);
    else if (snap) model = rollbackTo(model, Number(snap.dataset.snap));
    else if (target.closest('[data-reset]')) { model = initialSnapState(inotify.checked); model.message = 'Започнахме отначало.'; }
    else return;
    show();
  }, { signal });
  inotify.addEventListener('change', () => {
    model = setInotify(model, inotify.checked);
    model.message = inotify.checked ? 'grub-btrfsd работи и обнови менюто.' : 'Без inotify-tools услугата grub-btrfsd пада и менюто не се обновява.';
    show();
  }, { signal });
  show();
}

function startBoot(root: Element, signal: AbortSignal) {
  const chain = query(root, '[data-chain]')!;
  const status = query(root, '[data-status]')!;
  const option = (key: string) => query<HTMLInputElement>(root, `[data-opt="${key}"]`)!;
  let kernelUpdated = false;
  const show = () => {
    const result = bootChain({
      secureBoot: option('secureBoot').checked,
      mokEnrolled: option('mokEnrolled').checked,
      resignHook: option('resignHook').checked,
      kernelUpdated
    });
    chain.innerHTML = result.stages.map(stage => `<li class="syl-stage is-${stage.state}"><b>${stage.name}</b><span>${escapeHtml(stage.note)}</span></li>`).join('');
    status.textContent = result.booted ? 'Системата се зарежда.' : `Зареждането спира на стъпка „${result.stages.find(stage => stage.state === 'fail')!.name}“.`;
  };
  root.addEventListener('change', show, { signal });
  query(root, '[data-update]')!.addEventListener('click', () => { kernelUpdated = true; show(); }, { signal });
  query(root, '[data-reset]')!.addEventListener('click', () => { kernelUpdated = false; show(); }, { signal });
  show();
}

function startRepo(root: Element, signal: AbortSignal) {
  const steps = query(root, '[data-steps]')!;
  const status = query(root, '[data-status]')!;
  const option = (key: string) => query<HTMLInputElement>(root, `[data-opt="${key}"]`)!;
  const show = () => {
    const result = repoCheck({
      signedOnBuild: option('signedOnBuild').checked,
      keyTrusted: option('keyTrusted').checked,
      changedAfterSigning: option('changedAfterSigning').checked
    });
    steps.innerHTML = result.steps.map(step => `<li class="syl-stage is-${step.state}"><b>${step.name}</b><span>${escapeHtml(step.note)}</span></li>`).join('');
    status.textContent = result.installed ? 'pacman -Syu инсталира пакета.' : 'pacman отказва инсталацията.';
  };
  root.addEventListener('change', show, { signal });
  show();
}

// Starts the demos found in root. Returns a function that removes all the listeners.
export function initSynapseLinuxDemos(root: ParentNode = document) {
  const controller = new AbortController();
  const starters: Record<string, (host: Element, signal: AbortSignal) => void> = {
    flags: startFlags, cow: startCow, disk: startDisk, snap: startSnap, boot: startBoot, repo: startRepo
  };
  root.querySelectorAll<HTMLElement>('[data-sl]').forEach(host => starters[host.dataset.sl || '']?.(host, controller.signal));
  return () => controller.abort();
}
