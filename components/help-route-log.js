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
  { id: 'table', name: 'Таблица', what: 'оформяне на графика като таблица 3 × 4', natural: 'tip',
    note: 'Изскачащата подсказка (ScreenTip) при задържане на курсора върху бутона Table (Insert -> Table) веднага показва неговата роля, без да прекъсвате работата си.' },
  { id: 'color', name: 'Цвят на фона', what: 'задаване на фонов цвят на страницата', natural: 'search',
    note: 'Полето Search (Alt + Q) намира командата директно по ключова дума („page color“ или „цвят на страницата“) от менюто Design -> Page Color.' },
  { id: 'dropcap', name: 'Буквица', what: 'уголемена първа буква в началото на абзаца', natural: 'video',
    note: 'Когато не знаете точния термин за даден ефект, видеоурок или вграденото обучение (Show Training) помагат да видите действието нагледно и да научите названието на командата - Drop Cap (Insert -> Drop Cap).' },
  { id: 'password', name: 'Парола за защита', what: 'заключване на документа с парола при отваряне', natural: 'f1',
    note: 'Клавишът F1 отваря панела за помощ в контекста на текущото меню. Защитата с парола се задава от File -> Info -> Protect Document -> Encrypt with Password.' }
];

export const ROUTES = [
  { id: 'tip', name: 'Подсказка (ScreenTip)', icon: 'fa-message' },
  { id: 'search', name: 'Поле Search (Alt + Q)', icon: 'fa-magnifying-glass' },
  { id: 'f1', name: 'Панел Help (F1)', icon: 'fa-circle-question' },
  { id: 'training', name: 'Вграден самоучител (Show Training)', icon: 'fa-graduation-cap' },
  { id: 'site', name: 'Официален сайт за поддръжка', icon: 'fa-globe' },
  { id: 'video', name: 'Видеоурок', icon: 'fa-circle-play' },
  { id: 'ai', name: 'AI асистент', icon: 'fa-robot' },
  { id: 'peer', name: 'Помощ от съученик', icon: 'fa-user-group' },
  { id: 'teacher', name: 'Въпрос към учителя', icon: 'fa-chalkboard-user' }
];

const SELF = [['none', 'не опитах сам'], ['short', 'до 1 минута'], ['mid', '1 - 3 минути'], ['long', 'над 3 минути']];

// Example ladder with the reason for each rung (shown for comparison, not as the only right answer)
const EXAMPLE = [
  ['self', 'Самостоятелен опит (1 - 2 минути)', 'Разглеждането на менютата често е достатъчно и ви помага да формулирате какво точно търсите.'],
  ['tip', 'Подсказка (ScreenTip)', 'Показва се мигновено директно в програмата за текущата ви версия.'],
  ['search', 'Поле Search (Alt + Q)', 'Открива и стартира желаната команда само по ключова дума.'],
  ['f1', 'Панел Help (F1)', 'Дава официална контекстна справка за инструментите в програмата.'],
  ['training', 'Вграден самоучител (Show Training)', 'Подходящ, когато усвоявате цяла последователност от стъпки.'],
  ['site', 'Официален сайт за поддръжка', 'Съдържа проверена и актуална документация със снимки за различните версии.'],
  ['video', 'Видеоурок', 'Показва нагледно действията, но изисква проверка на версията и автора.'],
  ['ai', 'AI асистент', 'Дава бърз отговор, но може да цитира менюта от по-стара версия - винаги сверявайте.'],
  ['peer', 'Помощ от съученик', 'Полезно е да се допитате, след като вече сте проверили вградената помощ.'],
  ['teacher', 'Въпрос към учителя', 'Последната стъпка, когато самостоятелното търсене и документацията не са помогнали.']
];
const LADDER_ALL = [['self', 'Самостоятелен опит']].concat(ROUTES.map(r => [r.id, r.name]));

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
    if (e.self === 'none' && e.routes.length) lines.push('Потърсихте външна помощ веднага, без да разгледате менютата. Краткият самостоятелен опит (1 - 2 минути) често води директно до решението и ви помага да формулирате точната ключова дума.');
    if (e.self === 'long' && e.result === 'fail') lines.push('Търсили сте над 3 минути без резултат - когато не откривате командата в менютата, използвайте вграденото търсене или помощната система по-рано.');
    if (e.routes[0] === 'teacher' || e.routes[0] === 'peer') lines.push('Първо се обърнахте към човек. По-ефективно е първо да проверите вградените подсказки и търсачката в програмата, тъй като те са винаги достъпни и точни за вашата версия.');
    if (e.routes.includes('ai')) lines.push('AI асистентът дава бързи насоки, но често описва менюта от по-стари версии - винаги сверявайте стъпките в самата програма.');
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
            <div class="hr-q"><p class="hr-q-label">1. Колко време опитвахте самостоятелно?</p>
              <div class="hr-self-grid">${SELF.map(([k, l]) => `<button type="button" class="pc-chip hr-self" data-v="${k}" aria-pressed="${e.self === k}">${l}</button>`).join('')}</div></div>
            <div class="hr-q"><p class="hr-q-label">3. Какъв беше резултатът?</p>
              <div class="hr-self-grid"><button type="button" class="pc-chip hr-res" data-v="ok" aria-pressed="${e.result === 'ok'}">Успях</button><button type="button" class="pc-chip hr-res" data-v="fail" aria-pressed="${e.result === 'fail'}">Затрудних се</button></div></div>
          </div>
          <div class="hr-col">
            <div class="hr-q"><p class="hr-q-label">2. Кои източници на помощ използвахте? (изберете ги в реда на използване)</p>
              <div class="hr-routes">${ROUTES.map(r => { const n = e.routes.indexOf(r.id); return `<button type="button" class="hr-route${n >= 0 ? ' on' : ''}" data-v="${r.id}" aria-pressed="${n >= 0}"><span class="hr-n">${n >= 0 ? n + 1 : ''}</span><i class="fas ${r.icon}" aria-hidden="true"></i><span>${esc(r.name)}</span></button>`; }).join('')}</div></div>
          </div>
        </div>
        ${ok ? `<ul class="hr-note">${noteFor(it, e).map(l => `<li>${esc(l)}</li>`).join('')}</ul>` : ''}
        <footer class="hr-item-foot"><span class="l31-muted">Попълнени задачи: <strong>${done} от ${ITEMS.length}</strong></span>
          <span class="hr-nav"><button type="button" class="pc-btn hr-prev" ${idx === 0 ? 'disabled' : ''}>‹ Предишна</button><button type="button" class="pc-btn primary hr-next" ${idx === ITEMS.length - 1 ? 'disabled' : ''}>Следваща ›</button></span></footer>
      </article>`;
    if (done === ITEMS.length) {
      fb.className = 'pil-feedback hr-feedback ok';
      fb.innerHTML = '<strong>Всички четири задачи са отчетени в дневника!</strong> В секция 3 можете да използвате своя опит, за да подредите личната си стълба на помощта.';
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
      ? `<table class="lesson-styled-table hr-map"><thead><tr><th>Задача в документа</th><th>Самостоятелен опит</th><th>Източник, който помогна</th></tr></thead><tbody>${ITEMS.map(it => {
          const e = state.log[it.id];
          const w = worked(e);
          return `<tr><td>${esc(it.name)}</td><td>${e && e.self ? esc(SELF.find(x => x[0] === e.self)[1]) : '<span class="l31-muted">-</span>'}</td><td>${w ? esc(nameOf(w)) : (e && e.result === 'fail' ? '<span class="l31-no">все още няма решение</span>' : '<span class="l31-muted">-</span>')}</td></tr>`;
        }).join('')}</tbody></table>`
      : '<p class="l31-muted hr-empty">Все още не сте попълнили дневника от секция 1, но можете директно да подредите стъпалата според своя опит.</p>';
    const L = state.ladder;
    body.innerHTML = `${map}
      <div class="hr-ladders">
        <div class="hr-ladder-col">
          <p class="hr-q-label">Моята стълба на помощта (от първата до последната стъпка)</p>
          <ol class="hr-ladder">${L.map((k, i) => `<li class="hr-rung${k === 'teacher' ? ' is-fixed' : ''}" data-k="${k}"><span class="hr-rung-n">${i + 1}</span><span class="hr-rung-name">${esc(nameOf(k))}</span>${k === 'teacher' ? '<span class="l31-muted hr-fixed">последна стъпка</span>' : `<span class="hr-move"><button type="button" class="hr-up" aria-label="Премести нагоре: ${esc(nameOf(k))}" ${i === 0 ? 'disabled' : ''}><i class="fas fa-chevron-up" aria-hidden="true"></i></button><button type="button" class="hr-down" aria-label="Премести надолу: ${esc(nameOf(k))}" ${i >= L.length - 2 ? 'disabled' : ''}><i class="fas fa-chevron-down" aria-hidden="true"></i></button></span>`}</li>`).join('')}</ol>
          <button type="button" class="pc-btn primary hr-compare">Сравни с препоръчителния ред</button>
        </div>
        <div class="hr-ladder-col hr-example${compare ? '' : ' is-pending'}">
          <p class="hr-q-label">Препоръчителна стратегия</p>
          ${compare ? `<ol class="hr-ladder">${EXAMPLE.map(([k, n, why], i) => `<li class="hr-rung is-example"><span class="hr-rung-n">${i + 1}</span><span class="hr-rung-name">${esc(n)}<small>${esc(why)}</small></span></li>`).join('')}</ol>` : '<div class="hr-example-empty"><i class="fas fa-stairs" aria-hidden="true"></i><span>Подредете стъпалата вляво и натиснете бутона за сравнение.</span></div>'}
        </div>
      </div>`;
    if (compare) compareLadders();
  }

  function compareLadders() {
    const L = state.ladder;
    const pos = k => L.indexOf(k);
    const lines = [];
    if (pos('self') > 1) lines.push('Поставили сте самостоятелния опит твърде назад. Кратката проверка на менютата винаги е най-добрата първа стъпка.');
    if (pos('peer') >= 0 && pos('peer') < pos('tip')) lines.push('Помощта от съученик е поставена преди вградените подсказки. Контекстната помощ в самата програма е по-бърза и не прекъсва работата на останалите.');
    if (pos('ai') >= 0 && pos('ai') < pos('site')) lines.push('AI асистентът е поставен преди официалната документация. Имайте предвид, че чатботовете често смесват различни версии на интерфейса.');
    if (pos('video') >= 0 && pos('video') < pos('search')) lines.push('Видеоурокът е поставен преди полето за търсене Search (Alt + Q). За откриване на отделна команда вградената търсачка пести много повече време от гледането на цяло видео.');
    const top3 = L.slice(0, 3).map(nameOf).join(', ');
    fb.className = 'pil-feedback hr-feedback ' + (lines.length ? 'bad' : 'ok');
    fb.innerHTML = `<strong>Вашите първи три стъпки са: ${esc(top3)}.</strong> ${lines.length ? '' : 'Отлична подредба! Логиката ви следва златното правило - от най-бързите вградени инструменти към външните източници.'}${lines.length ? `<ul>${lines.map(l => `<li>${esc(l)}</li>`).join('')}</ul>` : ''} Запомнете основния принцип: първо опитваме сами, след това проверяваме вградената помощ в програмата, после официалните онлайн ресурси и едва накрая търсим съдействие от съученик или учител.`;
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
