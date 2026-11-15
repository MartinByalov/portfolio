// Process watch (lesson 3.1, section 4). Task Manager of the computer from section 3, right after
// VideoLite was installed. Values move every second. The learner sorts the columns, ends tasks
// and sees the consequences: a background process comes back, a Windows process refuses, an app
// loses its work. In Startup apps the learner disables an entry and restarts the computer, which is
// the step that actually removes the load. Discoveries go into a notebook below the window.

import { getPc, hasLearnerPc, onPc } from './l31-pc.js';

function esc(s) {
  return String(s == null ? '' : s).replace(/[&<>"']/g, ch => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  }[ch]));
}

const RAM_MB = 8192;
const GROUPS = { app: 'Apps', bg: 'Background processes', win: 'Windows processes' };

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

export function render(comp) {
  const id = comp.id || 'process-watch';
  return `
    <section id="${esc(id)}" class="component il-card pw-card">
      <h3>${esc(comp.title || '')}</h3>
      ${comp.lead ? `<p class="pil-desc">${esc(comp.lead)}</p>` : ''}
      <p class="pw-source l31-muted"></p>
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
      <div class="l31-actions"><button type="button" class="pc-btn pw-reset">Нов опит</button></div>
      <div class="pw-notebook">
        <p class="pc-q">Бележник</p>
        <ol class="pw-notes"><li class="l31-muted pw-notes-empty">Тук ще се появяват наблюденията ви.</li></ol>
      </div>
    </section>`;
}

export function init(comp) {
  const root = document.getElementById(comp.id || 'process-watch');
  if (!root) return;
  const wrap = root.querySelector('.pw-table-wrap');
  const action = root.querySelector('.pw-action');
  const status = root.querySelector('.pw-status');
  const notesEl = root.querySelector('.pw-notes');
  const sourceEl = root.querySelector('.pw-source');
  let s, tick = null;

  function partsNow() {
    const pc = getPc();
    // A clean Custom install leaves nothing to find; then the classmate's Typical computer is used.
    const clean = !pc.parts.helper && !pc.parts.toolbar;
    sourceEl.textContent = !hasLearnerPc()
      ? 'Компютърът е инсталиран с Typical. Ако инсталирате VideoLite в точка 3, тук ще видите вашия компютър.'
      : clean
        ? 'Вашата Custom инсталация не добави нищо, което да натоварва компютъра. Ето компютъра на съученик, който избра Typical.'
        : `Това е компютърът, който инсталирахте в точка 3 (${pc.mode === 'custom' ? 'Custom' : 'Typical'}).`;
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
    status.textContent = 'Компютърът е бавен от инсталацията насам.';
    status.className = 'pw-status';
    paint();
  }

  function note(key, text) {
    if (s.notes.some(n => n.key === key)) return;
    s.notes.push({ key, text });
    notesEl.innerHTML = s.notes.map(n => `<li>${esc(n.text)}</li>`).join('');
  }

  function live(p) {
    const n = s.noise[p.id] || 0;
    return {
      cpu: Math.max(0, p.cpu * (1 + n * 0.25)),
      mem: p.mem * (1 + n * 0.03),
      disk: Math.max(0, p.disk * (1 + n * 0.3))
    };
  }

  function heatBg(v, max) {
    const a = Math.min(1, v / max);
    return a < 0.05 ? '' : `rgba(249, 115, 22, ${(0.08 + a * 0.5).toFixed(2)})`;
  }
  function heat(v, max) {
    const bg = heatBg(v, max);
    return bg ? `style="background: ${bg}"` : '';
  }
  const fmt = {
    cpu: v => `${v.toFixed(1)}%`,
    mem: v => `${Math.round(v)} MB`,
    disk: v => `${v.toFixed(1)} MB/s`
  };
  const MAX = { cpu: 50, mem: 900, disk: 50 };

  // Live values change in place, so that clicks and focus are not lost between two ticks.
  function updateValues() {
    const tbl = wrap.querySelector('.pw-table');
    if (!tbl || s.tab !== 'processes') return;
    let tot = { cpu: 6, mem: 2100, disk: 0.5 };
    ALL.filter(p => s.running.has(p.id)).forEach(p => {
      const v = live(p);
      tot = { cpu: tot.cpu + v.cpu, mem: tot.mem + v.mem, disk: tot.disk + v.disk };
      const tr = tbl.querySelector(`tr[data-id="${p.id}"]`);
      if (!tr) return;
      ['cpu', 'mem', 'disk'].forEach((k, j) => {
        const td = tr.children[j + 1];
        td.textContent = fmt[k](v[k]);
        td.style.background = heatBg(v[k], MAX[k]);
      });
    });
    const pct = { cpu: Math.min(100, Math.round(tot.cpu)), mem: Math.round((tot.mem / RAM_MB) * 100), disk: Math.min(100, Math.round(tot.disk * 2)) };
    tbl.querySelectorAll('.pw-sort').forEach(b => { b.querySelector('.pw-pct').textContent = pct[b.dataset.sort] + '%'; });
  }

  function procTable() {
    const rows = ALL.filter(p => s.running.has(p.id)).map(p => ({ p, v: live(p) }));
    const tot = rows.reduce((a, r) => ({ cpu: a.cpu + r.v.cpu, mem: a.mem + r.v.mem, disk: a.disk + r.v.disk }), { cpu: 6, mem: 2100, disk: 0.5 });
    const cpuPct = Math.min(100, Math.round(tot.cpu));
    const memPct = Math.round((tot.mem / RAM_MB) * 100);
    const diskPct = Math.min(100, Math.round(tot.disk * 2));
    s.totals = { cpuPct, memPct, diskPct };
    if (s.sort) rows.sort((a, b) => b.v[s.sort] - a.v[s.sort]);
    const head = (key, label, pct) => `<th><button type="button" class="pw-sort${s.sort === key ? ' on' : ''}" data-sort="${key}" aria-label="Подреди по ${label}"><span class="pw-pct">${pct}%</span>${label}${s.sort === key ? ' <i class="fas fa-caret-down" aria-hidden="true"></i>' : ''}</button></th>`;
    const body = s.sort
      ? rows.map(r => procRow(r)).join('')
      : Object.keys(GROUPS).map(g => {
          const gr = rows.filter(r => r.p.group === g);
          return gr.length ? `<tr class="pw-group"><td colspan="4">${GROUPS[g]} (${gr.length})</td></tr>${gr.map(r => procRow(r)).join('')}` : '';
        }).join('');
    return `<table class="tm-table pw-table"><thead><tr><th>Name</th>${head('cpu', 'CPU', cpuPct)}${head('mem', 'Memory', memPct)}${head('disk', 'Disk', diskPct)}</tr></thead><tbody>${body}</tbody></table>`;
  }

  function procRow({ p, v }) {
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
    const focusId = document.activeElement && root.contains(document.activeElement) && document.activeElement.dataset ? document.activeElement.dataset.id || document.activeElement.dataset.sort : null;
    wrap.innerHTML = s.tab === 'processes' ? procTable() : startupTable();
    root.querySelectorAll('.pw-tab').forEach(t => {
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
    if (s.notes.length === 0) notesEl.innerHTML = '<li class="l31-muted">Тук ще се появяват наблюденията ви.</li>';
    if (focusId) {
      const el = wrap.querySelector(`[data-id="${focusId}"], [data-sort="${focusId}"]`);
      if (el) el.focus();
    }
  }

  function say(text, kind) {
    status.textContent = text;
    status.className = 'pw-status' + (kind ? ' is-' + kind : '');
  }

  function endTask(id) {
    const p = ALL.find(x => x.id === id);
    if (p.protected) { say(`Access denied. ${p.name} е процес на Windows и не може да бъде прекратен.`, 'warn'); note('protected', 'Процесите на Windows са защитени. Не ги прекратявайте.'); return; }
    s.running.delete(id);
    s.selected = null;
    if (id === 'explorer') {
      say('Лентата на задачите изчезна за момент. Windows Explorer се стартира отново.', 'warn');
      s.pending.push({ id, at: 2 });
      note('explorer', 'Windows Explorer е лентата на задачите и прозорците на папките. Не е причина за бавната работа.');
    } else if (p.group === 'app') {
      say(`${p.name} е затворена. Незапазената работа в нея е загубена.`, 'warn');
      note('app-' + id, `Затворихте ${p.name}. Програмата се затваря веднага, без да пита за незапазената работа.`);
      if (id === 'videolite' && s.running.has('helper')) note('helper-alone', 'VideoLite е затворена, а VideoLite Helper продължава да работи. Той е отделен процес.');
    } else if (id === 'helper' || id === 'searchbar') {
      say(`${p.name} спря. Натоварването падна.`, 'ok');
      s.pending.push({ id, at: 5 });
    } else {
      say(`${p.name} спря.`, '');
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
      say('Компютърът се рестартира. Програмите от автоматичното стартиране са пак тук.', 'warn');
      note('restart-same', 'Рестартирането само по себе си не помага: процесите от Startup apps се стартират отново.');
    } else {
      say('Компютърът се рестартира без VideoLite Helper и SearchBar. Натоварването е нормално.', 'ok');
      note('fixed', 'Изключихте ги в Startup apps и рестартирахте: процесите не се стартират и компютърът работи нормално. Самите програми обаче още са инсталирани - това е точка 5.');
    }
    paint();
  }

  root.addEventListener('click', e => {
    const tab = e.target.closest('.pw-tab');
    if (tab) { s.tab = tab.dataset.tab; s.selected = null; paint(); return; }
    const sort = e.target.closest('.pw-sort');
    if (sort) {
      s.sort = sort.dataset.sort;
      paint();
      const top = ALL.filter(p => s.running.has(p.id)).sort((a, b) => live(b)[s.sort] - live(a)[s.sort])[0];
      if (top && (top.id === 'helper' || top.id === 'searchbar')) note('sort-' + s.sort, `Подредихте по ${s.sort === 'cpu' ? 'CPU' : s.sort === 'disk' ? 'Disk' : 'Memory'}: най-отгоре е ${top.name}.`);
      else if (top) note('sort-' + s.sort, `Подредихте по ${s.sort === 'mem' ? 'Memory' : s.sort.toUpperCase()}: най-отгоре е ${top.name}. Много памет не значи бавна работа, ако процесорът и дискът са свободни.`);
      return;
    }
    const row = e.target.closest('.tm-row');
    if (row) { s.selected = row.dataset.id; paint(); return; }
    if (e.target.closest('.pw-action') && s.selected) {
      if (s.tab === 'processes') endTask(s.selected);
      else {
        s.startup[s.selected] = !s.startup[s.selected];
        const x = STARTUP.find(y => y.id === s.selected);
        say(`${x.name}: ${s.startup[s.selected] ? 'Enabled' : 'Disabled'}. Промяната важи от следващото стартиране.`, '');
        if (!s.startup[s.selected] && (x.id === 'helper' || x.id === 'searchbar')) note('disable-' + x.id, `Изключихте ${x.name} от автоматичното стартиране. Процесът още работи - промяната важи след рестарт.`);
        if (!s.startup[s.selected] && x.id === 'security') note('disable-security', 'Иконата на Windows Security не натоварва компютъра. Няма причина да се изключва.');
        paint();
      }
      return;
    }
    if (e.target.closest('.pw-restart')) { restart(); return; }
    if (e.target.closest('.pw-reset')) { notesEl.innerHTML = ''; reset(); }
  });
  root.addEventListener('keydown', e => {
    const row = e.target.closest && e.target.closest('.tm-row');
    if (row && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); s.selected = row.dataset.id; paint(); }
  });

  function step() {
    if (!root.isConnected) { clearInterval(tick); return; }
    ALL.forEach(p => { s.noise[p.id] = (Math.random() * 2 - 1); });
    let changed = false;
    s.pending = s.pending.filter(job => {
      job.at--;
      if (job.at > 0) return true;
      if (job.id === 'helper' && !s.running.has('videolite')) {
        note('helper-stays', 'Когато VideoLite е затворена, никой не пуска VideoLite Helper отново - до следващото стартиране на компютъра.');
        return false;
      }
      s.running.add(job.id);
      changed = true;
      if (job.id === 'helper') {
        say('VideoLite Helper се появи отново. Пусна го програмата VideoLite.', 'warn');
        note('respawn-helper', 'End task спря VideoLite Helper, но след няколко секунди той се стартира отново. End task спира процес - не премахва това, което го пуска.');
      } else if (job.id === 'searchbar') {
        say('SearchBar Service се появи отново. Услугата се рестартира сама.', 'warn');
        note('respawn-searchbar', 'SearchBar Service се стартира сам отново след End task.');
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
