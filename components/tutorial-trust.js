// Tutorial trust (lesson 3.2, section 3, "Детектив"). The question: which source should I follow to
// set the page colour in Word? Five sources: the official Microsoft page, an old blog for Word 2010,
// a video that pushes a download, a confident chatbot answer with the old menu, and a forum thread.
// The learner first states the version of their own Word (checked in File > Account), opens a source,
// checks who is behind it in a "new tab" (lateral reading) and only then may follow it. Following shows
// the consequence in their Word. Evidence collects on a board; after following, the six reliability
// criteria from the textbook are shown for that source.

function esc(s) {
  return String(s == null ? '' : s).replace(/[&<>"']/g, ch => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  }[ch]));
}

const CRITERIA = ['Авторът или източникът е ясен', 'За същата програма', 'Стъпките са точни и последователни', 'Има изображения или демонстрация', 'Има обратна връзка', 'Информацията е актуална'];
const VERSIONS = [['365', 'Microsoft 365'], ['2021', 'Word 2021 / 2019'], ['2016', 'Word 2016']];

const SOURCES = [
  { id: 'blog', icon: 'fa-pen-nib', url: 'word-saveti.example/2012/fon', title: 'Как да сменим фона в Word 2010', snippet: 'Личен блог · 14.05.2012',
    page: '<p class="tt-meta">Публикувано: 14.05.2012 · Word 2010</p><ol><li>Отворете раздела <strong>Page Layout</strong>.</li><li>Натиснете <strong>Page Color</strong> и изберете цвят.</li></ol><p><i class="fas fa-image" aria-hidden="true"></i> снимка на лентата на Word 2010</p>',
    author: 'Личен блог на ентусиаст. Последната публикация е от 2013 г. Няма информация за автора.',
    version: 'Word 2010',
    outcome: 'bad', result: 'Във вашия Word няма раздел Page Layout - сега се казва Layout и в него няма Page Color. От Word 2013 нататък командата е в Design. Статията е вярна, но за стара версия.',
    criteria: [false, true, true, true, false, false] },
  { id: 'ai', icon: 'fa-robot', url: 'chatbot', title: '„Как да сменя цвета на страницата в Word?“', snippet: 'Отговор на AI чатбот',
    page: '<div class="tt-chat"><p class="tt-chat-q">Как да сменя цвета на страницата в Word?</p><p class="tt-chat-a">Разбира се! Ето как: 1. Отворете раздела <strong>Page Layout</strong>. 2. Натиснете <strong>Page Color</strong>. 3. Изберете цвят. Готово! 😊</p></div>',
    author: 'AI асистентът няма автор, когото да проверите. Обучен е до определена дата и не вижда вашия Word. Звучи уверено и когато греши.',
    version: 'не е посочена',
    outcome: 'bad', result: 'Отговорът звучи сигурно, но описва старото меню - Page Layout. Във вашия Word Page Color е в Design. Чатботът не е проверил вашата версия.',
    criteria: [false, true, true, false, false, false] },
  { id: 'video', icon: 'fa-circle-play', url: 'video.example/watch?v=WORD-BG', title: 'СМЕНИ ФОНА НА WORD ЗА 10 СЕКУНДИ!!! (+ безплатна добавка)', snippet: 'Канал FastHacks · 980 хил. гледания',
    page: '<div class="oo-video"><i class="fas fa-circle-play" aria-hidden="true"></i><span>FastHacks · 3:05</span></div><p>В описанието: <span class="tt-link">„Изтеглете WordColorPlus.exe, за да отключите всички цветове“</span></p><p class="l31-muted">Коментарите са изключени.</p>',
    author: 'Канал с примамващи заглавия на много различни теми. Видеата му препращат към изтегляния от непознати сайтове. Коментарите са изключени.',
    version: 'не е посочена',
    outcome: 'danger', result: 'Видеото ви праща да изтеглите WordColorPlus.exe. Цветът на фона е вградена функция на Word - не е нужна никаква добавка. Не изтегляйте файлове само защото видео ги препоръчва.',
    criteria: [false, true, false, true, false, false] },
  { id: 'forum', icon: 'fa-comments', url: 'answers.example/word/page-color', title: 'Къде е Page Color в новия Word?', snippet: 'Форум · 2024 · 12 отговора',
    page: '<p class="tt-meta">Въпрос от: niki_s · 2024</p><div class="oo-post is-good"><strong>Petya_K</strong> · отбелязан отговор · 41 полезни<p>В Word 2016 и по-новите: <strong>Design &gt; Page Color</strong>.</p></div><div class="oo-post"><strong>anon_88</strong><p>Пробвай Format &gt; Background.</p></div>',
    author: 'Petya_K е доброволец, отличена от форума за полезни отговори от години. anon_88 няма профил и няма други отговори.',
    version: 'Word 2016 и по-нови',
    outcome: 'ok', result: 'Отбелязаният отговор работи: Design > Page Color. Във форума обаче има и грешен отговор (Format > Background е за друга програма). Тук помогна проверката на автора.',
    criteria: [true, true, true, false, true, true] },
  { id: 'official', icon: 'fa-circle-question', url: 'support.microsoft.com/…/background-color', title: 'Добавяне, промяна или изтриване на цвета на фона в Word', snippet: 'Поддръжка на Microsoft · за Microsoft 365, 2024, 2021, 2019, 2016',
    page: '<p class="tt-meta">Отнася се за: Word за Microsoft 365, Word 2024, 2021, 2019, 2016</p><ol><li>Отворете раздела <strong>Design</strong>.</li><li>Натиснете <strong>Page Color</strong>.</li><li>Изберете цвят от палитрата.</li></ol><p><i class="fas fa-image" aria-hidden="true"></i> снимка на менюто Page Color</p><p class="l31-muted">Беше ли полезна тази информация? Да / Не</p>',
    author: 'Microsoft - производителят на Word. Страницата е обновявана и посочва за кои версии се отнася.',
    version: 'Microsoft 365, 2024, 2021, 2019, 2016',
    outcome: 'ok', result: 'Стъпките съвпадат с вашия Word: Design > Page Color. Източникът е производителят и посочва версиите.',
    criteria: [true, true, true, true, true, true] }
];

export function render(comp) {
  const id = comp.id || 'tutorial-trust';
  return `
    <section id="${esc(id)}" class="component il-card tt-card">
      <h3>${esc(comp.title || '')}</h3>
      ${comp.lead ? `<p class="pil-desc">${esc(comp.lead)}</p>` : ''}
      <div class="tt-version">
        <span class="hr-q-label">Моят Word (File &gt; Account &gt; About Word):</span>
        <div class="pc-chips">${VERSIONS.map(([k, l]) => `<button type="button" class="pc-chip tt-ver" data-v="${k}" aria-pressed="false">${l}</button>`).join('')}</div>
      </div>
      <div class="tt-browser">
        <div class="tt-searchbar"><i class="fas fa-magnifying-glass" aria-hidden="true"></i><span>смяна на цвета на страницата в Word</span></div>
        <div class="tt-layout">
          <ul class="tt-results">${SOURCES.map(r => `<li><button type="button" class="tt-result" data-id="${r.id}"><span class="tt-url">${esc(r.url)}</span><strong>${esc(r.title)}</strong><span class="tt-snippet">${esc(r.snippet)}</span><em class="tt-state"></em></button></li>`).join('')}</ul>
          <div class="tt-page" aria-live="polite"></div>
        </div>
      </div>
      <div class="tt-board">
        <p class="hr-q-label">Доказателства</p>
        <ul class="tt-evidence"><li class="l31-muted">Тук се събира това, което проверите.</li></ul>
      </div>
      <div class="l31-actions"><button type="button" class="pc-btn tt-reset">Нов опит</button></div>
      <div class="pil-feedback tt-feedback" aria-live="polite"></div>
    </section>`;
}

export function init(comp) {
  const root = document.getElementById(comp.id || 'tutorial-trust');
  if (!root) return;
  const page = root.querySelector('.tt-page');
  const fb = root.querySelector('.tt-feedback');
  const evEl = root.querySelector('.tt-evidence');
  let s;

  function reset() {
    s = { version: null, open: null, checked: new Set(), tried: {}, evidence: [] };
    fb.className = 'pil-feedback tt-feedback'; fb.innerHTML = '';
    root.querySelectorAll('.tt-ver').forEach(b => b.setAttribute('aria-pressed', 'false'));
    paint();
  }

  function addEvidence(key, html) {
    if (s.evidence.some(x => x.key === key)) return;
    s.evidence.push({ key, html });
  }

  function paint() {
    evEl.innerHTML = s.evidence.length ? s.evidence.map(x => `<li>${x.html}</li>`).join('') : '<li class="l31-muted">Тук се събира това, което проверите.</li>';
    root.querySelectorAll('.tt-result').forEach(b => {
      const r = SOURCES.find(x => x.id === b.dataset.id);
      b.classList.toggle('on', s.open === r.id);
      const t = s.tried[r.id];
      const st = b.querySelector('.tt-state');
      st.textContent = t ? (r.outcome === 'ok' ? 'работи' : r.outcome === 'danger' ? 'опасно' : 'не работи') : s.checked.has(r.id) ? 'авторът е проверен' : '';
      st.className = 'tt-state' + (t ? ' is-' + r.outcome : s.checked.has(r.id) ? ' is-checked' : '');
    });
    if (!s.open) { page.innerHTML = '<div class="oo-empty"><i class="fas fa-user-secret" aria-hidden="true"></i><span>Отворете резултат от търсенето.</span></div>'; return; }
    const r = SOURCES.find(x => x.id === s.open);
    const checked = s.checked.has(r.id);
    const tried = s.tried[r.id];
    page.innerHTML = `<div class="os-window-titlebar light"><i class="fas ${r.icon}" aria-hidden="true"></i><span>${esc(r.url)}</span></div>
      <div class="tt-body"><h4>${esc(r.title)}</h4>${r.page}</div>
      ${checked ? `<div class="tt-lateral"><span class="tt-lateral-head"><i class="fas fa-up-right-from-square" aria-hidden="true"></i> Нов раздел: кой стои зад източника?</span><p>${esc(r.author)}</p><p class="l31-muted">Версия в източника: ${esc(r.version)}</p></div>` : ''}
      ${tried ? `<ul class="tt-criteria">${CRITERIA.map((c, i) => `<li class="${r.criteria[i] ? 'is-yes' : 'is-no'}"><i class="fas ${r.criteria[i] ? 'fa-check' : 'fa-xmark'}" aria-hidden="true"></i><span>${esc(c)}</span></li>`).join('')}</ul>`
        : `<div class="tt-use">${checked ? '' : '<button type="button" class="pc-btn tt-check"><i class="fas fa-up-right-from-square" aria-hidden="true"></i> Провери автора в нов раздел</button>'}<button type="button" class="pc-btn primary tt-follow" ${checked && s.version ? '' : 'disabled'}>Следвам този източник</button>${checked && s.version ? '' : `<span class="l31-muted tt-why">${!s.version ? 'Първо отбележете версията на своя Word.' : 'Първо проверете автора.'}</span>`}</div>`}`;
  }

  function follow() {
    const r = SOURCES.find(x => x.id === s.open);
    s.tried[r.id] = true;
    const ok = r.outcome === 'ok';
    addEvidence('res-' + r.id, `<strong>${esc(r.title)}</strong>: ${ok ? '<span class="l31-ok">работи</span>' : r.outcome === 'danger' ? '<span class="l31-no">опасно</span>' : '<span class="l31-no">не работи</span>'}`);
    const n = Object.keys(s.tried).length;
    const best = s.tried.official;
    fb.className = 'pil-feedback tt-feedback ' + (ok ? 'ok' : 'bad');
    fb.innerHTML = `<strong>${ok ? 'Работи.' : r.outcome === 'danger' ? 'Спрете.' : 'Не работи.'}</strong> ${esc(r.result)}`
      + (best && n === SOURCES.length
        ? `<br><strong>Резултат ${SOURCES.length} от ${SOURCES.length}.</strong> Надеждният източник е за същата програма и версия, има ясен автор, точни стъпки, демонстрация, обратна връзка и актуална дата. Проверката на автора извън страницата и на версията във вашия Word решиха случая.`
        : best ? ` Проверени източници: ${n} от ${SOURCES.length}. Проследете и останалите - по какво се различават?` : '');
    paint();
  }

  root.addEventListener('click', e => {
    const v = e.target.closest('.tt-ver');
    if (v) {
      s.version = v.dataset.v;
      root.querySelectorAll('.tt-ver').forEach(b => b.setAttribute('aria-pressed', String(b === v)));
      addEvidence('ver', `Моят Word: <strong>${esc(VERSIONS.find(x => x[0] === s.version)[1])}</strong> - Page Color е в Design.`);
      paint(); return;
    }
    const b = e.target.closest('.tt-result');
    if (b) { s.open = b.dataset.id; paint(); return; }
    if (e.target.closest('.tt-check')) {
      s.checked.add(s.open);
      const r = SOURCES.find(x => x.id === s.open);
      addEvidence('auth-' + r.id, `<strong>${esc(r.title)}</strong>: ${esc(r.author)}`);
      paint(); return;
    }
    if (e.target.closest('.tt-follow')) { follow(); return; }
    if (e.target.closest('.tt-reset')) reset();
  });

  reset();
}
