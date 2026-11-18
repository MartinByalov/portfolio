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

const CRITERIA = ['Ясен и достоверен автор или издател', 'Отнася се за същата програма и версия', 'Точни и последователни стъпки', 'Наличие на екранни снимки или демонстрация', 'Възможност за обратна връзка / оценка', 'Актуална дата на публикуване'];
const VERSIONS = [['365', 'Microsoft 365'], ['2021', 'Word 2021 / 2019'], ['2016', 'Word 2016']];

const SOURCES = [
  { id: 'blog', icon: 'fa-pen-nib', url: 'word-saveti.example/2012/fon', title: 'Как да сменим фона на страницата в Word 2010', snippet: 'Личен блог · Публикувано на 14.05.2012',
    page: '<p class="tt-meta">Публикувано на: 14.05.2012 · Версия: Word 2010</p><ol><li>Отворете раздела <strong>Page Layout</strong> от основната лента.</li><li>Натиснете бутона <strong>Page Color</strong> и изберете желания цвят.</li></ol><p><i class="fas fa-image" aria-hidden="true"></i> Приложена екранна снимка от интерфейса на Word 2010</p>',
    author: 'Личен блог на анонимен любител. Последната статия в сайта е от 2013 г. и липсва информация за квалификацията на автора.',
    version: 'Word 2010',
    outcome: 'bad', result: 'В съвременните версии на Word няма раздел Page Layout - той е преименуван на Layout, а командата Page Color е преместена в раздела Design (още от Word 2013). Статията е коректна, но е остаряла.',
    criteria: [false, true, true, true, false, false] },
  { id: 'ai', icon: 'fa-robot', url: 'chatbot', title: 'Отговор от AI чатбот: „Как да сменя цвета на страницата в Word?“', snippet: 'Генериран отговор от езиков модел',
    page: '<div class="tt-chat"><p class="tt-chat-q">Как да сменя цвета на страницата в Word?</p><p class="tt-chat-a">Разбира се! Ето стъпките: 1. Отворете раздела <strong>Page Layout</strong>. 2. Щракнете върху <strong>Page Color</strong>. 3. Изберете цвят от палитрата. Готово! 😊</p></div>',
    author: 'Генеративният AI асистент компилира текстове от интернет, без да вижда вашата конкретна версия на програмата. Често звучи напълно убедително дори когато цитира остарели менюта.',
    version: 'не е уточнена',
    outcome: 'bad', result: 'Макар че отговорът звучи уверен и учтив, той описва старото меню Page Layout от Word 2010. Във вашата версия на Word бутонът Page Color се намира в раздела Design.',
    criteria: [false, true, true, false, false, false] },
  { id: 'video', icon: 'fa-circle-play', url: 'video.example/watch?v=WORD-BG', title: 'СМЕНИ ФОНА НА WORD ЗА 10 СЕКУНДИ!!! (+ безплатна добавка)', snippet: 'Видеоканал FastHacks · 980 хил. гледания',
    page: '<div class="oo-video"><i class="fas fa-circle-play" aria-hidden="true"></i><span>FastHacks · Продължителност 3:05</span></div><p>Текст в описанието под видеото: <span class="tt-link">„Изтеглете и инсталирайте WordColorPlus.exe, за да отключите всички цветове на фона!“</span></p><p class="l31-muted">Коментарите под видеоклипа са изключени от автора.</p>',
    author: 'Анонимен канал със сензационни заглавия (clickbait), който приканва зрителите да изтеглят съмнителни изпълними файлове (.exe). Изключените коментари не позволяват на измамените потребители да предупредят останалите.',
    version: 'не е уточнена',
    outcome: 'danger', result: 'Опасен източник! Видеото се опитва да ви подведе да инсталирате външна програма (WordColorPlus.exe). Цветът на страницата е стандартна вградена функция на Word и не изисква никакви допълнителни файлове.',
    criteria: [false, true, false, true, false, false] },
  { id: 'forum', icon: 'fa-comments', url: 'answers.example/word/page-color', title: 'Къде се намира Page Color в по-новите версии на Word?', snippet: 'Дискусионен форум · 2024 г. · 12 отговора',
    page: '<p class="tt-meta">Въпрос от потребител: niki_s · 2024 г.</p><div class="oo-post is-good"><strong>Petya_K</strong> · Потвърден отговор · 41 гласа „Полезно“<p>При Word 2016, 2019, 2021 и Microsoft 365 командата се намира в раздела <strong>Design &gt; Page Color</strong> (в дясната част на лентата).</p></div><div class="oo-post"><strong>anon_88</strong> · 0 гласа<p>Пробвай от менюто Format &gt; Background.</p></div>',
    author: 'Petya_K е дългогодишен модератор и автор на стотици проверени решения във форума, а отговорът ѝ е гласуван като полезен от общността. Вторият участник (anon_88) е нерегистриран и дава грешна насока.',
    version: 'Word 2016 и по-нови',
    outcome: 'ok', result: 'Потвърденият отговор във форума е точен: Design -> Page Color. Обърнете внимание колко важна е оценката на общността - непотвърденият коментар под него посочва меню от съвсем различна програма.',
    criteria: [true, true, true, false, true, true] },
  { id: 'official', icon: 'fa-circle-question', url: 'support.microsoft.com/bg-bg/office/background-color', title: 'Добавяне, промяна или премахване на цвета на фона в Word', snippet: 'Официална документация на Microsoft · за Microsoft 365, 2024, 2021, 2019, 2016',
    page: '<p class="tt-meta">Приложимо за: Word за Microsoft 365, Word 2024, Word 2021, Word 2019, Word 2016</p><ol><li>Отворете раздела <strong>Design (Дизайн)</strong>.</li><li>В групата <strong>Page Background</strong> изберете <strong>Page Color (Цвят на страницата)</strong>.</li><li>Изберете желания цвят от палитрата.</li></ol><p><i class="fas fa-image" aria-hidden="true"></i> Илюстрация на групата Page Background в раздела Design</p><p class="l31-muted">Беше ли полезна тази информация? [Да] [Не]</p>',
    author: 'Microsoft Corporation - официалният разработчик на Microsoft Word. Документацията се поддържа актуална и изрично указва поддържаните версии.',
    version: 'Microsoft 365, 2024, 2021, 2019, 2016',
    outcome: 'ok', result: 'Отличен избор! Указанията от официалния сайт на производителя отговарят напълно на вашата версия на Word (Design -> Page Color).',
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
        <p class="hr-q-label">Събрани наблюдения при проверката</p>
        <ul class="tt-evidence"><li class="l31-muted">Тук се записват фактите за всеки проверен източник.</li></ul>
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
    evEl.innerHTML = s.evidence.length ? s.evidence.map(x => `<li>${x.html}</li>`).join('') : '<li class="l31-muted">Тук се записват фактите за всеки проверен източник.</li>';
    root.querySelectorAll('.tt-result').forEach(b => {
      const r = SOURCES.find(x => x.id === b.dataset.id);
      b.classList.toggle('on', s.open === r.id);
      const t = s.tried[r.id];
      const st = b.querySelector('.tt-state');
      st.textContent = t ? (r.outcome === 'ok' ? 'подходящ' : r.outcome === 'danger' ? 'опасен' : 'остарял') : s.checked.has(r.id) ? 'проверен автор' : '';
      st.className = 'tt-state' + (t ? ' is-' + r.outcome : s.checked.has(r.id) ? ' is-checked' : '');
    });
    if (!s.open) { page.innerHTML = '<div class="oo-empty"><i class="fas fa-magnifying-glass" aria-hidden="true"></i><span>Изберете резултат от списъка вляво, за да го прегледате и оцените.</span></div>'; return; }
    const r = SOURCES.find(x => x.id === s.open);
    const checked = s.checked.has(r.id);
    const tried = s.tried[r.id];
    page.innerHTML = `<div class="os-window-titlebar light"><i class="fas ${r.icon}" aria-hidden="true"></i><span>${esc(r.url)}</span></div>
      <div class="tt-body"><h4>${esc(r.title)}</h4>${r.page}</div>
      ${checked ? `<div class="tt-lateral"><span class="tt-lateral-head"><i class="fas fa-up-right-from-square" aria-hidden="true"></i> Проверка на източника и автора:</span><p>${esc(r.author)}</p><p class="l31-muted">Версия, за която се отнася: ${esc(r.version)}</p></div>` : ''}
      ${tried ? `<ul class="tt-criteria">${CRITERIA.map((c, i) => `<li class="${r.criteria[i] ? 'is-yes' : 'is-no'}"><i class="fas ${r.criteria[i] ? 'fa-check' : 'fa-xmark'}" aria-hidden="true"></i><span>${esc(c)}</span></li>`).join('')}</ul>`
        : `<div class="tt-use">${checked ? '' : '<button type="button" class="pc-btn tt-check"><i class="fas fa-up-right-from-square" aria-hidden="true"></i> Провери автора и версията</button>'}<button type="button" class="pc-btn primary tt-follow" ${checked && s.version ? '' : 'disabled'}>Изпробвай този източник</button>${checked && s.version ? '' : `<span class="l31-muted tt-why">${!s.version ? 'Първо посочете версията на вашия Word най-горе.' : 'Първо проверете информацията за автора и версията.'}</span>`}</div>`}`;
  }

  function follow() {
    const r = SOURCES.find(x => x.id === s.open);
    s.tried[r.id] = true;
    const ok = r.outcome === 'ok';
    addEvidence('res-' + r.id, `<strong>${esc(r.title)}</strong>: ${ok ? '<span class="l31-ok">работи коректно</span>' : r.outcome === 'danger' ? '<span class="l31-no">опасен файл</span>' : '<span class="l31-no">остаряла версия</span>'}`);
    const n = Object.keys(s.tried).length;
    const best = s.tried.official;
    fb.className = 'pil-feedback tt-feedback ' + (ok ? 'ok' : 'bad');
    fb.innerHTML = `<strong>${ok ? 'Успешно изпълнение!' : r.outcome === 'danger' ? 'Внимание - риск за сигурността!' : 'Несъответствие във версията.'}</strong> ${esc(r.result)}`
      + (best && n === SOURCES.length
        ? `<br><strong>Резултат ${SOURCES.length} от ${SOURCES.length}.</strong> Проверихте всички пет източника! Надеждният самоучител има ясен автор, отнася се за вашата версия на софтуера, съдържа точни стъпки с илюстрации и е актуален.`
        : best ? ` Проверени източници до момента: ${n} от ${SOURCES.length}. Разгледайте и останалите резултати, за да сравните техните белези.` : '');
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
