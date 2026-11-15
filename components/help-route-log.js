// Help route log (lesson 3.2). Two modes that share one state on the page.
// mode "log" (section 1): while working in Word on the four missing things of the flyer, the
//   learner records for each one how long they tried alone, which kinds of help they used in which
//   order, and whether it worked. Everything is a choice; nothing is typed. After each record a
//   short note comments on the help-seeking (too early, too late, the natural route).
// mode "ladder" (section 2): reads the log, shows the learner's own map "thing - route that
//   worked", lets the learner order a personal help ladder (what I try first ... the teacher last)
//   and compares it with a reasoned example ladder.
// The state is kept in memory and, as a convenience, in localStorage (wrapped in try/catch).

function esc(s) {
  return String(s == null ? '' : s).replace(/[&<>"']/g, ch => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  }[ch]));
}

const KEY = 'it-8-3-2-help-log';

export const ITEMS = [
  { id: 'table', name: 'Таблица', what: 'графикът като таблица 3 × 4', natural: 'tip',
    note: 'Подсказката на бутона Table (Insert > Table) казва какво прави той, без да напускате работата. Често това е най-бързият път.' },
  { id: 'color', name: 'Цвят на фона', what: 'цвят на страницата', natural: 'search',
    note: 'Search (Alt+Q) с точния термин „page color“ или „цвят на страницата“ намира командата Design > Page Color и я изпълнява.' },
  { id: 'dropcap', name: 'Буквица', what: 'голяма първа буква в първия абзац', natural: 'video',
    note: 'С описание („голяма първа буква“) търсенето трудно намира нещо. Видео или Show Training показват действието - и научавате термина: буквица, Drop Cap (Insert > Drop Cap).' },
  { id: 'password', name: 'Парола', what: 'парола за отваряне на файла', natural: 'f1',
    note: 'F1, докато сте във File > Info, отваря помощ за това място. Пътят е File > Info > Protect Document > Encrypt with Password, после запис.' }
];

export const ROUTES = [
  { id: 'tip', name: 'Подсказка на бутон', icon: 'fa-message' },
  { id: 'search', name: 'Search (Alt+Q)', icon: 'fa-magnifying-glass' },
  { id: 'f1', name: 'F1 / панел Help', icon: 'fa-circle-question' },
  { id: 'training', name: 'Help > Show Training', icon: 'fa-graduation-cap' },
  { id: 'site', name: 'Сайт за поддръжка', icon: 'fa-globe' },
  { id: 'video', name: 'Видео', icon: 'fa-circle-play' },
  { id: 'ai', name: 'AI асистент', icon: 'fa-robot' },
  { id: 'peer', name: 'Съученик', icon: 'fa-user-group' },
  { id: 'teacher', name: 'Учител', icon: 'fa-chalkboard-user' }
];

const SELF = [['none', 'не опитах'], ['short', 'до 1 минута'], ['mid', '1-3 минути'], ['long', 'над 3 минути']];

// Example ladder with the reason for each rung (shown for comparison, not as the only right answer)
const EXAMPLE = [
  ['self', 'Опитвам сам 1-2 минути', 'Често решението е в менютата. Опитът показва и какво точно не знаете.'],
  ['tip', 'Подсказка на бутон', 'Мигновена, в програмата, за вашата версия.'],
  ['search', 'Search (Alt+Q)', 'Намира командата по дума и я изпълнява.'],
  ['f1', 'F1 / панел Help', 'Справка точно за мястото, където сте.'],
  ['training', 'Help > Show Training', 'Когато трябва да научите цяло действие, не само команда.'],
  ['site', 'Сайт за поддръжка', 'Официално и актуално, с пълни стъпки и снимки.'],
  ['video', 'Видео', 'Показва действието, но проверете автора и версията.'],
  ['ai', 'AI асистент', 'Бърз, но може да е остарял или да греши уверено - сверете.'],
  ['peer', 'Съученик', 'Пита се, след като сте опитали сами - така и двамата учите.'],
  ['teacher', 'Учител', 'Последното стъпало, когато другите не са помогнали.']
];
const LADDER_ALL = [['self', 'Опитвам сам']].concat(ROUTES.map(r => [r.id, r.name]));

let state = load();
const listeners = new Set();

function load() {
  try { const raw = localStorage.getItem(KEY); if (raw) return JSON.parse(raw); } catch (e) { /* storage unavailable */ }
  return { log: {}, ladder: null };
}
function save() {
  try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) { /* storage unavailable */ }
  listeners.forEach(fn => { try { fn(); } catch (e) { /* stale listener */ } });
}

export function render(comp) {
  const id = comp.id || 'help-route-log';
  const ladder = comp.mode === 'ladder';
  return `
    <section id="${esc(id)}" class="component il-card hr-card${ladder ? ' is-ladder' : ''}">
      <h3>${esc(comp.title || '')}</h3>
      ${comp.lead ? `<p class="pil-desc">${esc(comp.lead)}</p>` : ''}
      <div class="hr-body"></div>
      <div class="l31-actions"><button type="button" class="pc-btn hr-reset">${ladder ? 'Подреди отначало' : 'Изчисти дневника'}</button></div>
      <div class="pil-feedback hr-feedback" aria-live="polite"></div>
    </section>`;
}

export function init(comp) {
  const root = document.getElementById(comp.id || 'help-route-log');
  if (!root) return;
  const body = root.querySelector('.hr-body');
  const fb = root.querySelector('.hr-feedback');
  const ladderMode = comp.mode === 'ladder';

  const entry = id => (state.log[id] = state.log[id] || { self: null, routes: [], result: null });
  const complete = e => !!(e && e.self && e.result);

  // ----- log mode -----
  function noteFor(item, e) {
    const lines = [];
    if (e.self === 'none' && e.routes.length) lines.push('Потърсихте помощ веднага. Кратък собствен опит често стига - и показва какво точно не знаете.');
    if (e.self === 'long' && e.result === 'fail') lines.push('Над 3 минути сами без резултат - по-рано потърсете помощ.');
    if (e.routes[0] === 'teacher' || e.routes[0] === 'peer') lines.push('Първо попитахте човек. Опитайте първо помощта в програмата - тя е за вашата версия.');
    if (e.routes.includes('ai')) lines.push('AI асистентът отговаря уверено, но може да е за друга версия - проверете в програмата.');
    lines.push(item.note);
    return lines;
  }

  // One thing at a time: four equal tabs, then one panel with the questions in two columns.
  let active = (ITEMS.find(it => !complete(state.log[it.id])) || ITEMS[0]).id;

  function paintLog() {
    const done = ITEMS.filter(it => complete(state.log[it.id])).length;
    const it = ITEMS.find(x => x.id === active);
    const e = state.log[it.id] || { self: null, routes: [], result: null };
    const ok = complete(e);
    const idx = ITEMS.indexOf(it);
    body.innerHTML = `
      <div class="hr-tabs" role="tablist">${ITEMS.map(x => { const d = complete(state.log[x.id]); return `<button type="button" role="tab" class="hr-tab${x.id === active ? ' on' : ''}${d ? ' is-done' : ''}" data-tab="${x.id}" aria-selected="${x.id === active}"><span class="hr-tab-ico" aria-hidden="true">${d ? '<i class="fas fa-check"></i>' : ITEMS.indexOf(x) + 1}</span>${esc(x.name)}</button>`; }).join('')}</div>
      <article class="hr-item${ok ? ' is-done' : ''}" data-item="${it.id}">
        <header class="hr-item-head"><strong>${esc(it.name)}</strong><span class="l31-muted">${esc(it.what)}</span></header>
        <div class="hr-grid">
          <div class="hr-col">
            <div class="hr-q"><p class="hr-q-label">Колко опитахте сами?</p>
              <div class="hr-self-grid">${SELF.map(([k, l]) => `<button type="button" class="pc-chip hr-self" data-v="${k}" aria-pressed="${e.self === k}">${l}</button>`).join('')}</div></div>
            <div class="hr-q"><p class="hr-q-label">Резултат</p>
              <div class="hr-self-grid"><button type="button" class="pc-chip hr-res" data-v="ok" aria-pressed="${e.result === 'ok'}">Стана</button><button type="button" class="pc-chip hr-res" data-v="fail" aria-pressed="${e.result === 'fail'}">Не стана</button></div></div>
          </div>
          <div class="hr-col">
            <div class="hr-q"><p class="hr-q-label">Какво използвахте? Натискайте по реда, в който опитахте.</p>
              <div class="hr-routes">${ROUTES.map(r => { const n = e.routes.indexOf(r.id); return `<button type="button" class="hr-route${n >= 0 ? ' on' : ''}" data-v="${r.id}" aria-pressed="${n >= 0}"><span class="hr-n">${n >= 0 ? n + 1 : ''}</span><i class="fas ${r.icon}" aria-hidden="true"></i><span>${esc(r.name)}</span></button>`; }).join('')}</div></div>
          </div>
        </div>
        ${ok ? `<ul class="hr-note">${noteFor(it, e).map(l => `<li>${esc(l)}</li>`).join('')}</ul>` : ''}
        <footer class="hr-item-foot"><span class="l31-muted">Записани: <strong>${done} от ${ITEMS.length}</strong></span>
          <span class="hr-nav"><button type="button" class="pc-btn hr-prev" ${idx === 0 ? 'disabled' : ''}>‹ Назад</button><button type="button" class="pc-btn primary hr-next" ${idx === ITEMS.length - 1 ? 'disabled' : ''}>Напред ›</button></span></footer>
      </article>`;
    if (done === ITEMS.length) {
      fb.className = 'pil-feedback hr-feedback ok';
      fb.innerHTML = '<strong>Дневникът е пълен.</strong> В точка 3 ще го превърнете в своя стълба на помощта.';
    } else { fb.className = 'pil-feedback hr-feedback'; fb.innerHTML = ''; }
  }

  // ----- ladder mode -----
  function worked(e) { return e && e.result === 'ok' ? (e.routes.length ? e.routes[e.routes.length - 1] : 'self') : null; }
  const nameOf = id => (LADDER_ALL.find(x => x[0] === id) || [id, id])[1];

  function initialLadder() {
    // own order: self first if the learner tried, then routes by first use, then the rest
    const used = [];
    ITEMS.forEach(it => { const e = state.log[it.id]; if (e) e.routes.forEach(r => { if (!used.includes(r)) used.push(r); }); });
    const rest = LADDER_ALL.map(x => x[0]).filter(k => k !== 'self' && !used.includes(k));
    return ['self'].concat(used.filter(k => k !== 'teacher'), rest.filter(k => k !== 'teacher'), ['teacher']);
  }

  function paintLadder(compare) {
    const filled = ITEMS.filter(it => complete(state.log[it.id]));
    if (!state.ladder || !state.ladderTouched) state.ladder = initialLadder();
    const map = filled.length
      ? `<table class="lesson-styled-table hr-map"><thead><tr><th>Липсващо</th><th>Опитах сам</th><th>Помогна</th></tr></thead><tbody>${ITEMS.map(it => {
          const e = state.log[it.id];
          const w = worked(e);
          return `<tr><td>${esc(it.name)}</td><td>${e && e.self ? esc(SELF.find(x => x[0] === e.self)[1]) : '<span class="l31-muted">-</span>'}</td><td>${w ? esc(nameOf(w)) : (e && e.result === 'fail' ? '<span class="l31-no">не стана</span>' : '<span class="l31-muted">-</span>')}</td></tr>`;
        }).join('')}</tbody></table>`
      : '<p class="l31-muted hr-empty">Дневникът от точка 1 още е празен. Подредете стълбата по свой опит.</p>';
    const L = state.ladder;
    body.innerHTML = `${map}
      <div class="hr-ladders">
        <div class="hr-ladder-col">
          <p class="hr-q-label">Моята стълба: какво опитвам първо, второ, трето</p>
          <ol class="hr-ladder">${L.map((k, i) => `<li class="hr-rung${k === 'teacher' ? ' is-fixed' : ''}" data-k="${k}"><span class="hr-rung-n">${i + 1}</span><span class="hr-rung-name">${esc(nameOf(k))}</span>${k === 'teacher' ? '<span class="l31-muted hr-fixed">последно</span>' : `<span class="hr-move"><button type="button" class="hr-up" aria-label="По-нагоре: ${esc(nameOf(k))}" ${i === 0 ? 'disabled' : ''}><i class="fas fa-chevron-up" aria-hidden="true"></i></button><button type="button" class="hr-down" aria-label="По-надолу: ${esc(nameOf(k))}" ${i >= L.length - 2 ? 'disabled' : ''}><i class="fas fa-chevron-down" aria-hidden="true"></i></button></span>`}</li>`).join('')}</ol>
          <button type="button" class="pc-btn primary hr-compare">Сравни с примерната</button>
        </div>
        <div class="hr-ladder-col hr-example${compare ? '' : ' is-pending'}">
          <p class="hr-q-label">Примерна стълба</p>
          ${compare ? `<ol class="hr-ladder">${EXAMPLE.map(([k, n, why], i) => `<li class="hr-rung is-example"><span class="hr-rung-n">${i + 1}</span><span class="hr-rung-name">${esc(n)}<small>${esc(why)}</small></span></li>`).join('')}</ol>` : '<div class="hr-example-empty"><i class="fas fa-stairs" aria-hidden="true"></i><span>Подредете своята стълба и сравнете.</span></div>'}
        </div>
      </div>`;
    if (compare) compareLadders();
  }

  function compareLadders() {
    const L = state.ladder;
    const pos = k => L.indexOf(k);
    const lines = [];
    if (pos('self') > 1) lines.push('Собственият опит е нисък в стълбата ви. Кратък опит първо показва какво точно не знаете.');
    if (pos('peer') >= 0 && pos('peer') < pos('tip')) lines.push('Съученикът е преди помощта в програмата. Помощта в програмата е за вашата версия и не прекъсва никого.');
    if (pos('ai') >= 0 && pos('ai') < pos('site')) lines.push('AI асистентът е преди официалния сайт. Отговорът му е бърз, но може да е остарял - сверете го в програмата.');
    if (pos('video') >= 0 && pos('video') < pos('search')) lines.push('Видеото е преди търсенето в програмата. За една команда търсенето е по-бързо; видеото е за цяло действие.');
    const top3 = L.slice(0, 3).map(nameOf).join(', ');
    fb.className = 'pil-feedback hr-feedback ' + (lines.length ? 'bad' : 'ok');
    fb.innerHTML = `<strong>Вашите първи три стъпала: ${esc(top3)}.</strong> ${lines.length ? '' : 'Стълбата ви върви от бързото и близкото към далечното - както примерната.'}${lines.length ? `<ul>${lines.map(l => `<li>${esc(l)}</li>`).join('')}</ul>` : ''} Примерната стълба не е единствено вярна: важното е първо да опитате сами, после помощта в програмата и чак накрая хората.`;
  }

  let compared = false;
  function paint() { if (ladderMode) paintLadder(compared); else paintLog(); }

  root.addEventListener('click', e => {
    if (!ladderMode) {
      const tab = e.target.closest('.hr-tab');
      if (tab) { active = tab.dataset.tab; paint(); const t = root.querySelector(`.hr-tab[data-tab="${active}"]`); if (t) t.focus(); return; }
      const nav = e.target.closest('.hr-prev, .hr-next');
      if (nav) { const i = ITEMS.findIndex(x => x.id === active) + (nav.classList.contains('hr-next') ? 1 : -1); if (ITEMS[i]) { active = ITEMS[i].id; paint(); } return; }
      const card = e.target.closest('.hr-item');
      const id = card && card.dataset.item;
      const s = e.target.closest('.hr-self');
      if (s && id) { const en = entry(id); en.self = s.dataset.v; save(); return; }
      const r = e.target.closest('.hr-route');
      if (r && id) { const en = entry(id); const i = en.routes.indexOf(r.dataset.v); if (i >= 0) en.routes.splice(i, 1); else en.routes.push(r.dataset.v); save(); return; }
      const res = e.target.closest('.hr-res');
      if (res && id) { const en = entry(id); en.result = res.dataset.v; save(); return; }
      if (e.target.closest('.hr-reset')) { state.log = {}; state.ladder = null; state.ladderTouched = false; active = ITEMS[0].id; save(); }
      return;
    }
    const up = e.target.closest('.hr-up'), down = e.target.closest('.hr-down');
    if (up || down) {
      const k = (up || down).closest('.hr-rung').dataset.k;
      const L = state.ladder, i = L.indexOf(k), j = up ? i - 1 : i + 1;
      if (j < 0 || j >= L.length - 1) return;
      [L[i], L[j]] = [L[j], L[i]];
      state.ladderTouched = true;
      save();
      const btn = root.querySelector(`.hr-rung[data-k="${k}"] ${up ? '.hr-up' : '.hr-down'}`);
      if (btn && !btn.disabled) btn.focus();
      return;
    }
    if (e.target.closest('.hr-compare')) { compared = true; paint(); return; }
    if (e.target.closest('.hr-reset')) { state.ladder = initialLadder(); state.ladderTouched = false; compared = false; fb.className = 'pil-feedback hr-feedback'; fb.innerHTML = ''; save(); }
  });

  // Re-render after every change, keeping keyboard focus on the same control.
  const listener = () => {
    if (!root.isConnected) { listeners.delete(listener); return; }
    const a = document.activeElement;
    let sel = null;
    if (a && root.contains(a) && a.dataset && a.dataset.v) {
      const card = a.closest('.hr-item');
      sel = (card ? `.hr-item[data-item="${card.dataset.item}"] ` : '') + `.${a.classList[0]}[data-v="${a.dataset.v}"]`;
    }
    paint();
    if (sel) { const el = root.querySelector(sel); if (el) el.focus(); }
  };
  listeners.add(listener);
  paint();
}
