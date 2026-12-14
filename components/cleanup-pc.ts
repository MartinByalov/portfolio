// Clean-up (lesson 3.1, section 5). The computer from section 3 with VideoLite installed. The learner
// works in five places of Windows: Installed apps, Startup apps, Task Scheduler, File Explorer and
// the browser settings. Uninstalling runs the program's uninstaller, which removes only part of what
// the installation wrote. Deleting the program folder by hand breaks the uninstaller. "Провери
// компютъра" lists what is still left (only where to look) and what was removed by mistake.

import { getPc, onPc } from './l31-pc.js';

function esc(s: unknown) {
  return String(s == null ? '' : s).replace(/[&<>"']/g, ch => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  }[ch as '&' | '<' | '>' | '"' | "'"]));
}

const TOOLS = [
  ['apps', 'Installed apps', 'fa-table-cells-large'],
  ['startup', 'Startup apps', 'fa-power-off'],
  ['sched', 'Task Scheduler', 'fa-clock'],
  ['files', 'File Explorer', 'fa-folder'],
  ['browser', 'Браузър', 'fa-globe']
];

// Every object on the computer. leftover: it came with VideoLite; keep: it must stay.
function build(parts: any) {
  const o: any[] = [
    { id: 'edge', tool: 'apps', name: 'Microsoft Edge', meta: 'Microsoft Corporation', keep: true, locked: 'Браузърът е част от Windows и не се деинсталира.' },
    { id: 'word', tool: 'apps', name: 'Microsoft Word', meta: 'Microsoft Corporation · 1,9 GB', keep: true },
    { id: 'av', tool: 'apps', name: 'Антивирусна програма', meta: '420 MB', keep: true },
    { id: 'videolite', tool: 'apps', name: 'VideoLite 4.2', meta: 'VideoLite Labs · 96 MB', leftover: true, uninstaller: true },
    { id: 'searchbar', tool: 'apps', name: 'SearchBar', meta: 'SearchPlus Media · 12 MB', leftover: parts.toolbar, absent: !parts.toolbar },

    { id: 'st-onedrive', tool: 'startup', name: 'Microsoft OneDrive', meta: 'Enabled', keep: true, verb: 'Disable' },
    { id: 'st-security', tool: 'startup', name: 'Windows Security notification icon', meta: 'Enabled', keep: true, verb: 'Disable' },
    { id: 'st-helper', tool: 'startup', name: 'VideoLite Helper', meta: 'Enabled · High', leftover: parts.helper, absent: !parts.helper, verb: 'Disable', byUninstall: true },

    { id: 'ts-edge', tool: 'sched', name: 'MicrosoftEdgeUpdateTaskMachineCore', meta: 'Всеки ден 10:00', keep: true, verb: 'Delete' },
    { id: 'ts-av', tool: 'sched', name: 'Антивирусна програма - бързо сканиране', meta: 'Всеки ден 12:30', keep: true, verb: 'Delete' },
    { id: 'ts-videolite', tool: 'sched', name: 'VideoLite Update', meta: 'При влизане в Windows', leftover: parts.updater, absent: !parts.updater, verb: 'Delete' },

    { id: 'f-office', tool: 'files', dir: 'pf', name: 'Microsoft Office', keep: true, verb: 'Delete' },
    { id: 'f-av', tool: 'files', dir: 'pf', name: 'Антивирусна програма', keep: true, verb: 'Delete' },
    { id: 'f-program', tool: 'files', dir: 'pf', name: 'VideoLite', verb: 'Delete', byUninstall: true, programFolder: true },
    { id: 'f-ms', tool: 'files', dir: 'ad', name: 'Microsoft', keep: true, verb: 'Delete' },
    { id: 'f-appdata', tool: 'files', dir: 'ad', name: 'VideoLite', leftover: true, verb: 'Delete' },

    { id: 'homepage', tool: 'browser', name: 'Начална страница', meta: 'SearchPlus', leftover: parts.homepage, absent: !parts.homepage, verb: 'Restore' }
  ];
  if (parts.shortcut) o.push({ id: 'shortcut', tool: 'none', byUninstall: true, present: true });
  return o.filter(x => !x.absent);
}

const WHERE: Record<string, string> = { apps: 'Installed apps', startup: 'Startup apps', sched: 'Task Scheduler', files: 'File Explorer', browser: 'настройките на браузъра' };

export function render(comp: ComponentData) {
  const id = comp.id || 'cleanup-pc';
  return `
    <section id="${esc(id)}" class="component il-card it31 sbx cu-card">
      <div class="lb-viz-title lb-viz-pill sbx-title">${esc(comp.title || '')}</div>
      ${comp.lead ? `<p class="sbx-intro">${esc(comp.lead)}</p>` : ''}
      <div class="cu-desk">
        <nav class="cu-nav" aria-label="Места в Windows">
          ${TOOLS.map(([k, l, ic]) => `<button type="button" class="cu-tool" data-tool="${k}" aria-pressed="false"><i class="fas ${ic}" aria-hidden="true"></i> ${l}</button>`).join('')}
        </nav>
        <div class="cu-view" aria-live="polite"></div>
        <div class="cu-status" aria-live="polite"></div>
      </div>
      <div class="l31-actions">
        <button type="button" class="pc-btn primary cu-check">Провери компютъра</button>
        <button type="button" class="pc-btn cu-reset">Нов опит</button>
      </div>
      <div class="pil-feedback cu-feedback" aria-live="polite"></div>
    </section>`;
}

export function init(comp: ComponentData) {
  const root = document.getElementById(comp.id || 'cleanup-pc')!;
  if (!root) return;
  const view = root.querySelector<HTMLElement>('.cu-view')!;
  const statusEl = root.querySelector<HTMLElement>('.cu-status')!;
  const fb = root.querySelector<HTMLElement>('.cu-feedback')!;
  let s: any;

  function reset() {
    const pc = getPc();
    s = { objs: build(pc.parts), gone: new Set(), mistakes: [], tool: 'apps', dir: 'pf', broken: false, uninstalled: false };
    fb.className = 'pil-feedback cu-feedback'; fb.innerHTML = '';
    say('');
    paint();
  }

  const present = (o: any) => !s.gone.has(o.id);
  function say(t: any, kind?: string) { statusEl.textContent = t || 'Изберете системен инструмент от менюто вляво, за да проверите за остатъчни файлове и настройки.';statusEl.className = 'cu-status' + (kind ? ' is-' + kind : ''); }

  function list(items: any, emptyText: any) {
    if (!items.length) return `<p class="l31-muted cu-empty">${esc(emptyText)}</p>`;
    return `<ul class="cu-list">${items.map((o: any) => `
      <li class="cu-item"><span class="cu-name"><strong>${esc(o.name)}</strong>${o.meta ? `<small>${esc(o.meta)}</small>` : ''}</span>
        <button type="button" class="pc-btn cu-do" data-id="${o.id}">${o.tool === 'apps' ? 'Uninstall' : esc(o.verb)}</button></li>`).join('')}</ul>`;
  }

  function paint() {
    root.querySelectorAll<HTMLElement>('.cu-tool').forEach(b => {
      const on = b.dataset.tool === s.tool;
      b.classList.toggle('on', on);
      b.setAttribute('aria-pressed', String(on));
    });
    const here = s.objs.filter((o: any) => o.tool === s.tool && present(o));
    let html;
    if (s.tool === 'apps') html = `<div class="cu-head">Settings &gt; Apps &gt; Installed apps</div>${list(here, 'Няма програми.')}`;
    else if (s.tool === 'startup') html = `<div class="cu-head">Task Manager &gt; Startup apps</div>${list(here, 'Няма програми в автоматичното стартиране.')}`;
    else if (s.tool === 'sched') html = `<div class="cu-head">Task Scheduler Library</div>${list(here, 'Няма задачи.')}`;
    else if (s.tool === 'files') {
      const path = s.dir === 'pf' ? 'C:\\Program Files' : 'C:\\Users\\Student\\AppData\\Roaming';
      html = `<div class="cu-head cu-path">
          <button type="button" class="pc-chip cu-dir" data-dir="pf" aria-pressed="${s.dir === 'pf'}">Program Files</button>
          <button type="button" class="pc-chip cu-dir" data-dir="ad" aria-pressed="${s.dir === 'ad'}">AppData\\Roaming</button>
          <code>${esc(path)}</code></div>
        ${list(here.filter((o: any) => o.dir === s.dir), 'Папката е празна.')}`;
    } else {
      const hp = s.objs.find((o: any) => o.id === 'homepage' && present(o));
      html = `<div class="cu-head">Settings &gt; Start, home, and new tabs</div>
        <ul class="cu-list"><li class="cu-item"><span class="cu-name"><strong>Начална страница</strong><small>${hp ? 'SearchPlus (search-plus.example)' : 'Нов раздел (по подразбиране)'}</small></span>
        ${hp ? '<button type="button" class="pc-btn cu-do" data-id="homepage">Restore</button>' : ''}</li></ul>`;
    }
    view.innerHTML = html;
  }

  function act(id: string) {
    const o = s.objs.find((x: any) => x.id === id);
    if (!o) return;
    fb.className = 'pil-feedback cu-feedback'; fb.innerHTML = '';
    if (o.locked) { say(o.locked, 'warn'); return; }
    if (o.uninstaller) {
      if (s.broken) { say('Грешка при деинсталиране: служебният деинсталатор липсва в C:\\Program Files\\VideoLite, тъй като изтрихте папката ръчно! Програмите винаги се премахват първо чрез Uninstall.', 'bad'); return; }
      s.gone.add(o.id);
      s.objs.filter((x: any) => x.byUninstall).forEach((x: any) => s.gone.add(x.id));
      s.uninstalled = true;
      const removed = ['основната програма', 'папката в Program Files'];
      if (s.objs.some((x: any) => x.id === 'shortcut')) removed.push('прекият път на работния плот');
      if (s.objs.some((x: any) => x.id === 'st-helper')) removed.push('процесът VideoLite Helper в Startup apps');
      const removedText = removed.length > 1 ? removed.slice(0, -1).join(', ') + ' и ' + removed[removed.length - 1] : removed[0];
      say(`Деинсталаторът на VideoLite приключи успешно: премахнати са ${removedText}. Проверете дали не са останали следи на други места!`, 'ok');
      paint();
      return;
    }
    if (o.programFolder && !s.uninstalled) {
      s.gone.add(o.id);
      s.broken = true;
      say('Изтрихте папката от Program Files ръчно, но записът за VideoLite все още стои в Installed apps, а деинсталаторът беше в изтритата папка! Ръчното изтриване на папка не е правилно деинсталиране.', 'bad');
      paint();
      return;
    }
    s.gone.add(o.id);
    if (o.keep) {
      s.mistakes.push(o);
      say(`Премахнахте „${o.name}“, но този елемент е част от нормалната работа на системата и няма връзка с VideoLite.`, 'warn');
    } else if (o.id === 'searchbar') say('Премахнахте SearchBar от Installed apps. Тъй като е отделна партньорска програма, тя се деинсталира самостоятелно.', 'ok');
    else if (o.id === 'homepage') say('Възстановихте началната страница на браузъра по подразбиране. SearchPlus беше променена настройка в браузъра, а не отделна програма.', 'ok');
    else say(`${o.name}: успешно ${o.tool === 'files' ? 'изтрихте остатъчната папка с настройки' : o.tool === 'startup' ? 'изключихте записа от автоматично стартиране' : 'премахнахте планираната задача'}.`, 'ok');
    paint();
  }

  root.addEventListener('click', e => {
    const t = (e.target as Element).closest<HTMLElement>('.cu-tool');
    if (t) { s.tool = t.dataset.tool; say(''); paint(); return; }
    const d = (e.target as Element).closest<HTMLElement>('.cu-dir');
    if (d) { s.dir = d.dataset.dir; paint(); return; }
    const b = (e.target as Element).closest<HTMLElement>('.cu-do');
    if (b) { act(b.dataset.id!); return; }
    if ((e.target as Element).closest<HTMLElement>('.cu-check')) check();
    if ((e.target as Element).closest<HTMLElement>('.cu-reset')) reset();
  });

  function check() {
    const targets = s.objs.filter((o: any) => o.leftover);
    const left = targets.filter(present);
    const done = targets.length - left.length;
    const lines = [];
    if (s.broken) lines.push('<li class="l31-no">Папката на VideoLite беше изтрита ръчно преди стартиране на деинсталатора, което повреди нормалното премахване. Натиснете „Нов опит“ и първо използвайте Uninstall в Installed apps.</li>');
    const places = [...new Set<any>(left.map((o: any) => o.tool))];
    places.forEach(p => {
      const n = left.filter((o: any) => o.tool === p).length;
      lines.push(`<li class="l31-no">В секция „${esc(WHERE[p])}“ ${n === 1 ? 'все още има 1 непремахнат елемент' : 'все още има ' + n + ' непремахнати елемента'} от инсталацията.</li>`);
    });
    s.mistakes.forEach((o: any) => lines.push(`<li class="l31-no">Елементът „${esc(o.name)}“ беше премахнат по погрешка - той е полезен за системата и не е свързан с VideoLite.</li>`));
    const ok = !left.length && !s.mistakes.length && !s.broken;
    fb.className = 'pil-feedback cu-feedback ' + (ok ? 'ok' : 'bad');
    fb.innerHTML = `<strong>Резултат ${done} от ${targets.length}.</strong> ${ok
      ? esc(comp.success || 'Отлична работа! Системата е напълно почистена. Стандартният деинсталатор премахна основните файлове, а вие открихте и изчистихте остатъчните настройки и добавки.')
      : 'Почистването все още не е завършено коректно.'}${lines.length ? `<ul>${lines.join('')}</ul>` : ''}`;
  }

  onPc(() => { if (root.isConnected) reset(); });
  reset();
}
