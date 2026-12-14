// Process watch (lesson 3.1, section 4). Task Manager of the computer from section 3, right after
// VideoLite was installed. Values move every second. The learner sorts the columns, ends tasks
// and sees the consequences: a background process comes back, a Windows process refuses, an app
// loses its work. In Startup apps the learner disables an entry and restarts the computer, which is
// the step that actually removes the load. Discoveries go into a notebook below the window.

import { getPc, onPc } from './l31-pc.js';

function esc(s: unknown) {
  return String(s == null ? '' : s).replace(/[&<>"']/g, ch => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  }[ch as '&' | '<' | '>' | '"' | "'"]));
}

function formatInline(s: any) {
  return esc(s).replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
}

const RAM_MB = 8192;
const GROUPS: Record<string, string> = { app: 'Apps', bg: 'Background processes', win: 'Windows processes' };

// type: app (closes, work is lost), bg (may come back), win (protected or restarts itself)
const ALL = [
  { id: 'edge', name: 'Microsoft Edge', group: 'app', cpu: 3, mem: 620, disk: 0.1 },
  { id: 'word', name: 'Microsoft Word', group: 'app', cpu: 1, mem: 180, disk: 0 },
  { id: 'videolite', name: 'VideoLite', group: 'app', cpu: 2, mem: 140, disk: 0.2, needs: 'program' },
  { id: 'helper', name: 'VideoLite Helper', group: 'bg', cpu: 36, mem: 210, disk: 46, needs: 'helper', startup: 'helper' },
  { id: 'searchbar', name: 'SearchBar Service', group: 'bg', cpu: 14, mem: 95, disk: 1.2, needs: 'toolbar', startup: 'searchbar' },
  { id: 'onedrive', name: 'Microsoft OneDrive', group: 'bg', cpu: 0.5, mem: 60, disk: 0.1, startup: 'onedrive' },
  { id: 'antimalware', name: 'Antimalware Service Executable', group: 'win', cpu: 4, mem: 160, disk: 1.4, protected: true },
  { id: 'explorer', name: 'Windows Explorer', group: 'win', cpu: 1, mem: 90, disk: 0 },
  { id: 'system', name: 'System', group: 'win', cpu: 1, mem: 4, disk: 0.3, protected: true }
];

const STARTUP = [
  { id: 'onedrive', name: 'Microsoft OneDrive', publisher: 'Microsoft Corporation', impact: 'Medium' },
  { id: 'security', name: 'Windows Security notification icon', publisher: 'Microsoft Corporation', impact: 'Low' },
  { id: 'helper', name: 'VideoLite Helper', publisher: 'VideoLite Labs', impact: 'High', needs: 'helper' },
  { id: 'searchbar', name: 'SearchBar', publisher: 'SearchPlus Media', impact: 'Medium', needs: 'toolbar' }
];

export function render(comp: ComponentData) {
  const id = comp.id || 'process-watch';
  return `
    <section id="${esc(id)}" class="component il-card it31 sbx pw-card">
      <div class="lb-viz-title lb-viz-pill sbx-title">${esc(comp.title || '')}</div>
      ${comp.lead ? `<p class="sbx-intro">${formatInline(comp.lead)}</p>` : ''}
      <div class="tm-window pw-window">
        <div class="tm-window-toolbar pw-toolbar">
          <div class="tm-tabs" role="tablist">
            <button type="button" role="tab" class="tm-tab-item pw-tab active" data-tab="processes" aria-selected="true">Processes</button>
            <button type="button" role="tab" class="tm-tab-item pw-tab" data-tab="startup" aria-selected="false">Startup apps</button>
          </div>
          <div class="pw-actions">
            <button type="button" class="pc-btn pw-action" disabled>End task</button>
            <button type="button" class="pc-btn pw-restart"><i class="fas fa-power-off" aria-hidden="true"></i> Restart</button>
          </div>
        </div>
        <div class="tm-table-wrap pw-table-wrap"></div>
        <div class="pw-status" aria-live="polite"></div>
      </div>
      <div class="pw-notebook">
        <p class="pc-q">Дневник на наблюденията</p>
        <ol class="pw-notes"><li class="l31-muted pw-notes-empty">Тук автоматично ще се записват изводите от вашите действия в Диспечера на задачите.</li></ol>
      </div>
    </section>`;
}

export function init(comp: ComponentData) {
  const root = document.getElementById(comp.id || 'process-watch')!;
  if (!root) return;
  const wrap = root.querySelector<HTMLElement>('.pw-table-wrap')!;
  const action = root.querySelector<HTMLButtonElement>('.pw-action')!;
  const status = root.querySelector<HTMLElement>('.pw-status')!;
  const notesEl = root.querySelector<HTMLElement>('.pw-notes')!;
  let s: any, tick: any = null;

  function partsNow() {
    const pc = getPc();
    // A clean Custom install leaves nothing to find; then the classmate's Typical computer is used.
    const clean = !pc.parts.helper && !pc.parts.toolbar;
    return clean ? { program: true, helper: true, toolbar: true } : pc.parts;
  }

  function reset() {
    const parts = partsNow();
    s = {
      parts,
      tab: 'processes',
      sort: null,
      selected: null,
      running: new Set(ALL.filter(p => !p.needs || parts[p.needs]).map(p => p.id)),
      startup: Object.fromEntries(STARTUP.filter(x => !x.needs || parts[x.needs]).map(x => [x.id, true])),
      noise: {},
      notes: [],
      pending: []
    };
    status.textContent = '';
    status.className = 'pw-status';
    paint();
  }

  function note(key: string, text: string) {
    if (s.notes.some((n: any) => n.key === key)) return;
    s.notes.push({ key, text });
    notesEl.innerHTML = s.notes.map((n: any) => `<li>${formatInline(n.text)}</li>`).join('');
  }

  function live(p: any) {
    const n = s.noise[p.id] || 0;
    return {
      cpu: Math.max(0, p.cpu * (1 + n * 0.25)),
      mem: p.mem * (1 + n * 0.03),
      disk: Math.max(0, p.disk * (1 + n * 0.3))
    };
  }

  function heatBg(v: any, max: any) {
    const a = Math.min(1, v / max);
    return a < 0.05 ? '' : `rgba(249, 115, 22, ${(0.08 + a * 0.5).toFixed(2)})`;
  }
  function heat(v: any, max: any) {
    const bg = heatBg(v, max);
    return bg ? `style="background: ${bg}"` : '';
  }
  const fmt: Record<string, any> = {
    cpu: (v: any) => `${v.toFixed(1)}%`,
    mem: (v: any) => `${Math.round(v)} MB`,
    disk: (v: any) => `${v.toFixed(1)} MB/s`
  };
  const MAX: Record<string, any> = { cpu: 50, mem: 900, disk: 50 };

  // Live values change in place, so that clicks and focus are not lost between two ticks.
  function updateValues() {
    const tbl = wrap.querySelector<HTMLElement>('.pw-table');
    if (!tbl || s.tab !== 'processes') return;
    let tot = { cpu: 6, mem: 2100, disk: 0.5 };
    ALL.filter(p => s.running.has(p.id)).forEach(p => {
      const v = live(p);
      tot = { cpu: tot.cpu + v.cpu, mem: tot.mem + v.mem, disk: tot.disk + v.disk };
      const tr = tbl.querySelector<HTMLElement>(`tr[data-id="${p.id}"]`);
      if (!tr) return;
      ['cpu', 'mem', 'disk'].forEach((k, j) => {
        const td = tr.children[j + 1] as HTMLElement;
        td.textContent = fmt[k](v[k as 'cpu']);
        td.style.background = heatBg(v[k as 'cpu'], MAX[k]);
      });
    });
    const pct = { cpu: Math.min(100, Math.round(tot.cpu)), mem: Math.round((tot.mem / RAM_MB) * 100), disk: Math.min(100, Math.round(tot.disk * 2)) };
    tbl.querySelectorAll<HTMLElement>('.pw-sort').forEach(b => { b.querySelector<HTMLElement>('.pw-pct')!.textContent = pct[b.dataset.sort as 'cpu'] + '%'; });
  }

  function procTable() {
    const rows = ALL.filter(p => s.running.has(p.id)).map(p => ({ p, v: live(p) }));
    const tot = rows.reduce((a, r) => ({ cpu: a.cpu + r.v.cpu, mem: a.mem + r.v.mem, disk: a.disk + r.v.disk }), { cpu: 6, mem: 2100, disk: 0.5 });
    const cpuPct = Math.min(100, Math.round(tot.cpu));
    const memPct = Math.round((tot.mem / RAM_MB) * 100);
    const diskPct = Math.min(100, Math.round(tot.disk * 2));
    s.totals = { cpuPct, memPct, diskPct };
    if (s.sort) rows.sort((a, b) => b.v[s.sort! as 'cpu'] - a.v[s.sort! as 'cpu']);
    const head = (key: string, label: string, pct: any) => `<th><button type="button" class="pw-sort${s.sort === key ? ' on' : ''}" data-sort="${key}" aria-label="Подреди по ${label}"><span class="pw-pct">${pct}%</span><span class="pw-col-label">${label}${s.sort === key ? '<i class="fas fa-caret-down" aria-hidden="true"></i>' : ''}</span></button></th>`;
    const body = s.sort
      ? rows.map(r => procRow(r)).join('')
      : Object.keys(GROUPS).map(g => {
          const gr = rows.filter(r => r.p.group === g);
          return gr.length ? `<tr class="pw-group"><td colspan="4">${GROUPS[g]} (${gr.length})</td></tr>${gr.map(r => procRow(r)).join('')}` : '';
        }).join('');
    return `<table class="tm-table pw-table"><thead><tr><th>Name</th>${head('cpu', 'CPU', cpuPct)}${head('mem', 'Memory', memPct)}${head('disk', 'Disk', diskPct)}</tr></thead><tbody>${body}</tbody></table>`;
  }

  function procRow({ p, v }: { p: any; v: any }) {
    return `<tr class="tm-row${s.selected === p.id ? ' selected' : ''}" tabindex="0" data-id="${p.id}" aria-selected="${s.selected === p.id}">
      <td>${esc(p.name)}</td>
      <td ${heat(v.cpu, 50)}>${v.cpu.toFixed(1)}%</td>
      <td ${heat(v.mem, 900)}>${Math.round(v.mem)} MB</td>
      <td ${heat(v.disk, 50)}>${v.disk.toFixed(1)} MB/s</td></tr>`;
  }

  function startupTable() {
    const rows = STARTUP.filter(x => x.id in s.startup);
    return `<table class="tm-table pw-table"><thead><tr><th>Name</th><th>Publisher</th><th>Status</th><th>Startup impact</th></tr></thead><tbody>
      ${rows.map(x => `<tr class="tm-row${s.selected === x.id ? ' selected' : ''}" tabindex="0" data-id="${x.id}" aria-selected="${s.selected === x.id}">
        <td>${esc(x.name)}</td><td>${esc(x.publisher)}</td><td>${s.startup[x.id] ? 'Enabled' : 'Disabled'}</td><td>${x.impact}</td></tr>`).join('')}
    </tbody></table>`;
  }

  function paint() {
    const focusId = document.activeElement && root.contains(document.activeElement) && (document.activeElement as HTMLElement).dataset ? (document.activeElement as HTMLElement).dataset.id || (document.activeElement as HTMLElement).dataset.sort : null;
    wrap.innerHTML = s.tab === 'processes' ? procTable() : startupTable();
    root.querySelectorAll<HTMLElement>('.pw-tab').forEach(t => {
      const on = t.dataset.tab === s.tab;
      t.classList.toggle('active', on);
      t.setAttribute('aria-selected', String(on));
    });
    if (s.tab === 'processes') {
      action.textContent = 'End task';
      action.disabled = !s.selected || !s.running.has(s.selected);
    } else {
      const on = s.selected in s.startup ? s.startup[s.selected] : null;
      action.textContent = on === false ? 'Enable' : 'Disable';
      action.disabled = on === null;
    }
    if (s.notes.length === 0) notesEl.innerHTML = '<li class="l31-muted">Тук автоматично ще се записват изводите от вашите действия в Диспечера на задачите.</li>';
    if (focusId) {
      const el = wrap.querySelector<HTMLElement>(`[data-id="${focusId}"], [data-sort="${focusId}"]`);
      if (el) el.focus();
    }
  }

  function say(text: string, kind: string) {
    status.textContent = text;
    status.className = 'pw-status' + (kind ? ' is-' + kind : '');
  }

  function endTask(id: string) {
    const p = ALL.find(x => x.id === id);
    if (p!.protected) { say(`Отказан достъп (Access denied): ${p!.name} е защитен системен процес на Windows и не може да бъде спрян.`, 'warn'); note('protected', '**Системните процеси на Windows** отговарят за защитата и работата на ядрото - те не трябва да се прекратяват.'); return; }
    s.running.delete(id);
    s.selected = null;
    if (id === 'explorer') {
      say('Лентата на задачите и работният плот изчезнаха за секунда, след което Windows Explorer се стартира автоматично.', 'warn');
      s.pending.push({ id, at: 2 });
      note('explorer', '**Windows Explorer** управлява графичната обвивка (лентата на задачите и папките). Той не е причината за забавянето.');
    } else if (p!.group === 'app') {
      say(`Приложението ${p!.name} беше принудително затворено. Всички незапазени промени в него са загубени.`, 'warn');
      note('app-' + id, `Прекратихте **${p!.name}** чрез **End task**. Принудителното спиране се използва само при блокирала програма, тъй като не запазва отворените файлове.`);
      if (id === 'videolite' && s.running.has('helper')) note('helper-alone', 'Макар че затворихте основното приложение **VideoLite**, фоновият процес **VideoLite Helper** продължава да работи самостоятелно.');
    } else if (id === 'helper' || id === 'searchbar') {
      say(`Фоновият процес ${p!.name} беше спрян и натоварването временно спадна.`, 'ok');
      s.pending.push({ id, at: 5 });
    } else {
      say(`Процесът ${p!.name} беше спрян.`, '');
    }
    paint();
  }

  function restart() {
    const parts = s.parts;
    s.running = new Set(ALL.filter(p => {
      if (p.needs && !parts[p.needs]) return false;
      if (p.group === 'app') return false;
      if (p.startup) return !!s.startup[p.startup];
      return true;
    }).map(p => p.id));
    s.pending = [];
    s.selected = null;
    s.restarted = true;
    s.tab = 'processes';
    const heavy = s.running.has('helper') || s.running.has('searchbar');
    if (heavy) {
      say('Компютърът се рестартира, но програмите от списъка за автоматично стартиране (Startup apps) се включиха отново.', 'warn');
      note('restart-same', '**Обикновеното рестартиране** не решава проблема, защото разрешените програми в **Startup apps** се зареждат **автоматично при всяко включване**.');
    } else {
      const list = [parts.helper && 'VideoLite Helper', parts.toolbar && 'SearchBar'].filter(Boolean);
      const verb = list.length === 1 ? 'се стартира' : 'се стартират';
      say(`Компютърът се рестартира чисто! ${list.join(' и ')} вече не ${verb} автоматично и натоварването е нормално.`, 'ok');
      note('fixed', 'След като забранихте нежеланите процеси в **Startup apps (Disabled)** и **рестартирахте** системата, натоварването изчезна. Самите програми обаче **все още заемат място на диска** - ще ги деинсталираме в секция 5.');
    }
    paint();
  }

  root.addEventListener('click', e => {
    const tab = (e.target as Element).closest<HTMLElement>('.pw-tab');
    if (tab) { s.tab = tab.dataset.tab; s.selected = null; paint(); return; }
    const sort = (e.target as Element).closest<HTMLElement>('.pw-sort');
    if (sort) {
      s.sort = sort.dataset.sort;
      paint();
      const top = ALL.filter(p => s.running.has(p.id)).sort((a, b) => live(b)[s.sort! as 'cpu'] - live(a)[s.sort! as 'cpu'])[0];
      if (top && (top.id === 'helper' || top.id === 'searchbar')) note('sort-' + s.sort, `Сортирахте колоната **${s.sort === 'cpu' ? 'CPU' : s.sort === 'disk' ? 'Disk' : 'Memory'}**: най-голямо натоварване предизвиква фоновият процес **${top.name}**.`);
      else if (top) note('sort-' + s.sort, `Сортирахте по **${s.sort === 'mem' ? 'Memory (RAM)' : s.sort.toUpperCase()}**: на първо място е **${top.name}**. По-големият обем заета **RAM памет** при браузър е нормален и не бави компютъра, докато процесорът и дискът са свободни.`);
      return;
    }
    const row = (e.target as Element).closest<HTMLElement>('.tm-row');
    if (row) { s.selected = row.dataset.id; paint(); return; }
    if ((e.target as Element).closest<HTMLElement>('.pw-action') && s.selected) {
      if (s.tab === 'processes') endTask(s.selected);
      else {
        s.startup[s.selected] = !s.startup[s.selected];
        const x = STARTUP.find(y => y.id === s.selected);
        say(`${x!.name}: статусът е променен на ${s.startup[s.selected] ? 'Enabled (Разрешено)' : 'Disabled (Забранено)'}. Промяната ще влезе в сила при следващото стартиране на Windows.`, '');
        if (!s.startup[s.selected] && (x!.id === 'helper' || x!.id === 'searchbar')) note('disable-' + x!.id, `Забранихте автоматичното стартиране на **${x!.name}** в **Startup apps**. Текущият процес все още работи **до следващия рестарт** на компютъра.`);
        else if (!s.startup[s.selected] && x!.id === 'security') note('disable-security', 'Индикаторът на **Windows Security** има минимално влияние (**Low impact**) и се грижи за известията за защита - не е препоръчително да се изключва.');
        else if (x!.id === 'onedrive') note('startup-' + x!.id + '-' + (s.startup[s.selected] ? 'on' : 'off'), `**${x!.name}**: статусът е променен на **${s.startup[s.selected] ? 'Enabled (Разрешено)' : 'Disabled (Забранено)'}**. Промяната ще влезе в сила при **следващото стартиране на Windows**.`);
        paint();
      }
      return;
    }
    if ((e.target as Element).closest<HTMLElement>('.pw-restart')) { restart(); return; }
  });
  root.addEventListener('keydown', e => {
    const row = (e.target as Element).closest && (e.target as Element).closest<HTMLElement>('.tm-row');
    if (row && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); s.selected = row.dataset.id; paint(); }
  });

  function step() {
    if (!root.isConnected) { clearInterval(tick); return; }
    ALL.forEach(p => { s.noise[p.id] = (Math.random() * 2 - 1); });
    let changed = false;
    s.pending = s.pending.filter((job: any) => {
      job.at--;
      if (job.at > 0) return true;
      if (job.id === 'helper' && !s.running.has('videolite')) {
        note('helper-stays', 'Когато основната програма **VideoLite** е затворена, тя **не стартира повторно VideoLite Helper** в текущата сесия - но той ще се включи отново при рестарт, ако остане разрешен в **Startup apps**.');
        return false;
      }
      s.running.add(job.id);
      changed = true;
      if (job.id === 'helper') {
        say('VideoLite Helper се стартира отново автоматично, тъй като програмата VideoLite го поддържа активен.', 'warn');
        note('respawn-helper', 'Бутонът **End task** спря процеса **временно**, но след няколко секунди той се активира отново. За трайно спиране трябва да го забраните от **Startup apps**.');
      } else if (job.id === 'searchbar') {
        say('SearchBar Service се стартира автоматично отново като фонова услуга.', 'warn');
        note('respawn-searchbar', 'Фоновата услуга **SearchBar Service** се възстановява сама след **End task**. За да не се зарежда с Windows, изключете я от **Startup apps**.');
      }
      return false;
    });
    if (changed && s.tab === 'processes') paint();
    else updateValues();
  }

  onPc(() => { if (root.isConnected) { s.notes = []; notesEl.innerHTML = ''; reset(); } });
  reset();
  tick = setInterval(step, 1000);
}
