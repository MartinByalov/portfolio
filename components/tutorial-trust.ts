// Sandbox (lesson 3.2, section 3): check five sources for one Word question; contract { id, lead }

function esc(s: unknown) {
  return String(s == null ? '' : s).replace(/[&<>"']/g, ch => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  }[ch as '&' | '<' | '>' | '"' | "'"]));
}

const CRITERIA = ['Ясен и достоверен автор или издател', 'Отнася се за същата програма и версия', 'Точни и последователни стъпки', 'Наличие на екранни снимки или демонстрация', 'Възможност за обратна връзка / оценка', 'Актуална дата на публикуване'];

const STATE: Record<string, string> = { ok: 'подходящ', bad: 'остарял', danger: 'опасен' };

const SOURCES = [
  { id: 'blog', icon: 'fa-pen-nib', url: 'word-saveti.example/2012/fon', title: 'Как да сменим фона на страницата в Word 2010', snippet: 'Личен блог · 14.05.2012',
    page: '<p class="tts-meta">Публикувано на: 14.05.2012 · Версия: Word 2010</p><ol><li>Отворете раздела <strong>Page Layout</strong> от основната лента.</li><li>Натиснете бутона <strong>Page Color</strong> и изберете желания цвят.</li></ol><p><i class="fas fa-image" aria-hidden="true"></i> Приложена екранна снимка от интерфейса на Word 2010</p>',
    author: 'Личен блог на анонимен любител. Последната статия в сайта е от 2013 г. и липсва информация за квалификацията на автора.',
    version: 'Word 2010',
    outcome: 'bad', result: 'В съвременните версии на Word няма раздел Page Layout - той е преименуван на Layout, а командата Page Color е преместена в раздела Design (още от Word 2013). Статията е остаряла.',
    criteria: [false, false, true, true, false, false] },
  { id: 'ai', icon: 'fa-robot', url: 'chatbot', title: 'AI чатбот: „Как да сменя цвета на страницата в Word?“', snippet: 'Генериран отговор от езиков модел',
    page: '<p class="tts-chat-q">Как да сменя цвета на страницата в Word?</p><p class="tts-note">Разбира се! Ето стъпките: 1. Отворете раздела <strong>Page Layout</strong>. 2. Натиснете <strong>Page Color</strong>. 3. Изберете цвят от палитрата. Готово! 😊</p>',
    author: 'Генеративният AI асистент компилира текстове от интернет, без да вижда вашата конкретна версия на програмата. Често звучи напълно убедително дори когато цитира остарели менюта.',
    version: 'не е уточнена',
    outcome: 'bad', result: 'Отговорът звучи уверен и учтив, но описва старото меню Page Layout. Във вашата версия бутонът Page Color се намира в раздела Design.',
    criteria: [false, false, true, false, false, false] },
  { id: 'video', icon: 'fa-circle-play', url: 'video.example/watch?v=WORD-BG', title: 'СМЕНИ ФОНА НА WORD ЗА 10 СЕКУНДИ!!! (+ безплатна добавка)', snippet: 'Видеоканал FastHacks · 980 хил. гледания',
    page: '<div class="tts-video"><i class="fas fa-circle-play" aria-hidden="true"></i><span>FastHacks · Продължителност 3:05</span></div><p>Текст в описанието под видеото: <span class="tts-danger">„Изтеглете и инсталирайте <strong>WordColorPlus.exe</strong>, за да отключите всички цветове на фона!“</span></p><p class="tts-meta">Коментарите под видеоклипа са изключени от автора.</p>',
    author: 'Анонимен канал със сензационни заглавия, който приканва зрителите да изтеглят съмнителни изпълними файлове (.exe). Изключените коментари не позволяват на измамените потребители да предупредят останалите.',
    version: 'не е уточнена',
    outcome: 'danger', result: 'Видеото се опитва да ви подведе да инсталирате външна програма (WordColorPlus.exe). Цветът на страницата е вградена функция на Word и не изисква никакви допълнителни файлове.',
    criteria: [false, false, false, true, false, false] },
  { id: 'forum', icon: 'fa-comments', url: 'answers.example/word/page-color', title: 'Къде се намира Page Color в по-новите версии на Word?', snippet: 'Дискусионен форум · 2024 г. · 12 отговора',
    page: '<p class="tts-meta">Въпрос от потребител: niki_s · 2024 г.</p><div class="tts-note"><strong>Petya_K</strong> · Потвърден отговор · 41 гласа „Полезно“<p>При Word 2016, 2019, 2021 и Microsoft 365 командата се намира в раздела <strong>Design &gt; Page Color</strong> (в дясната част на лентата).</p></div><div class="tts-note"><strong>anon_88</strong> · 0 гласа<p>Пробвай от менюто Format &gt; Background.</p></div>',
    author: 'Petya_K е дългогодишен модератор и автор на стотици проверени решения във форума, а отговорът е гласуван като полезен от общността. Вторият участник (anon_88) е нерегистриран и дава грешна насока.',
    version: 'Word 2016 и по-нови',
    outcome: 'ok', result: 'Потвърденият отговор е точен: Design -> Page Color. Непотвърденият коментар под него посочва меню от съвсем различна програма.',
    criteria: [true, true, true, false, true, true] },
  { id: 'official', icon: 'fa-circle-question', url: 'support.microsoft.com/bg-bg/office/background-color', title: 'Добавяне, промяна или премахване на цвета на фона в Word', snippet: 'Официална документация на Microsoft',
    page: '<p class="tts-meta">Приложимо за: Word за Microsoft 365, Word 2024, Word 2021, Word 2019, Word 2016</p><ol><li>Отворете раздела <strong>Design (Дизайн)</strong>.</li><li>В групата <strong>Page Background</strong> изберете <strong>Page Color (Цвят на страницата)</strong>.</li><li>Изберете желания цвят от палитрата.</li></ol><p><i class="fas fa-image" aria-hidden="true"></i> Илюстрация на групата Page Background в раздела Design</p>',
    author: 'Microsoft Corporation - официалният разработчик на Microsoft Word. Документацията се поддържа актуална и изрично указва поддържаните версии.',
    version: 'Microsoft 365, 2024, 2021, 2019, 2016',
    outcome: 'ok', result: 'Указанията от официалния сайт на производителя отговарят напълно на вашата версия (Design -> Page Color).',
    criteria: [true, true, true, true, true, true] }
];

const boldFiles = (html: string) => html.replace(/WordColorPlus\.exe/g, '<strong>$&</strong>');
// Version mismatch is the site's yellow "important" box, danger the red one with a triangle
const verdict = (outcome: string, html: string) => outcome === 'bad'
  ? `<div class="callout-highlight-box"><span>${html}</span></div>`
  : `<div class="tts-verdict is-${outcome}"><i class="fas ${outcome === 'ok' ? 'fa-check' : 'fa-triangle-exclamation'}" aria-hidden="true"></i><p>${html}</p></div>`;
const dots = '<span class="sbx-dots" aria-hidden="true"><i></i><i></i><i></i></span>';

// One source page; the finished state of every source is also rendered invisibly, so the panel never changes height
function view(r: typeof SOURCES[number], checked: boolean, tried: boolean) {
  const head = r.outcome === 'ok' ? 'Подходящ източник.' : r.outcome === 'danger' ? 'Риск за сигурността!' : 'Несъответствие във версията.';
  return `<h4>${esc(r.title)}</h4>${r.page}
      ${checked ? `<div class="tts-author"><strong>Автор и версия</strong><p>${boldFiles(esc(r.author))}</p><p class="tts-meta">Версия, за която се отнася: ${esc(r.version)}</p></div>` : ''}
      ${tried ? `${verdict(r.outcome, `<strong>${head}</strong> ${boldFiles(esc(r.result))}`)}
        <ul class="tts-criteria">${CRITERIA.map((c, i) => `<li class="${r.criteria[i] ? 'is-yes' : 'is-no'}"><i class="fas ${r.criteria[i] ? 'fa-check' : 'fa-xmark'}" aria-hidden="true"></i><span>${esc(c)}</span></li>`).join('')}</ul>`
        : `<div class="tts-actions">${checked ? '' : '<button type="button" class="sbx-btn sbx-act tts-check">Провери автора и версията</button>'}<button type="button" class="sbx-btn sbx-act tts-follow" ${checked ? '' : 'disabled'}>Изпробвай указанията</button></div>`}`;
}

export function render(comp: ComponentData) {
  const id = comp.id || 'tutorial-trust';
  return `
    <section id="${esc(id)}" class="component il-card it32 sbx tts">
      ${comp.lead ? `<p class="sbx-intro">${esc(comp.lead)}</p>` : ''}
      <div class="sbx-cols">
        <div class="sbx-screen">
          <div class="sbx-titlebar">${dots}<span class="sbx-wintitle">Търсене: смяна на цвета на страницата</span></div>
          <div class="tts-results">${SOURCES.map(r => `<button type="button" class="tts-result" data-id="${r.id}" aria-pressed="false"><i class="fas ${r.icon}" aria-hidden="true"></i><span class="tts-result-text"><strong>${esc(r.title)}</strong><small>${esc(r.snippet)}</small></span><em class="tts-state"></em></button>`).join('')}</div>
        </div>
        <div class="sbx-panel">
          <div class="sbx-titlebar">${dots}<span class="sbx-wintitle tts-url"></span></div>
          <div class="sbx-panel-body tts-page"><div class="tts-view tts-live" aria-live="polite"></div>${SOURCES.map(r => `<div class="tts-view tts-ghost" aria-hidden="true">${view(r, true, true)}</div>`).join('')}</div>
        </div>
      </div>
      <div class="tts-foot"><span class="tts-count"></span><button type="button" class="sbx-btn sbx-switch tts-reset">Нов опит</button></div>
    </section>`;
}

export function init(comp: ComponentData) {
  const root = document.getElementById(comp.id || 'tutorial-trust')!;
  if (!root) return;
  const live = root.querySelector<HTMLElement>('.tts-live')!;
  let s: { open: string; checked: Set<string>; tried: Set<string> };

  function paint() {
    root.querySelectorAll<HTMLElement>('.tts-result').forEach(b => {
      const r = SOURCES.find(x => x.id === b.dataset.id)!;
      const on = s.open === r.id;
      b.classList.toggle('on', on);
      b.setAttribute('aria-pressed', String(on));
      const st = b.querySelector<HTMLElement>('.tts-state')!;
      st.textContent = s.tried.has(r.id) ? STATE[r.outcome] : s.checked.has(r.id) ? 'проверен' : '';
      st.className = 'tts-state' + (s.tried.has(r.id) ? ' is-' + r.outcome : '');
    });
    root.querySelector('.tts-count')!.textContent = `Изпробвани източници: ${s.tried.size} от ${SOURCES.length}`;
    const r = SOURCES.find(x => x.id === s.open);
    root.querySelector('.tts-url')!.textContent = r ? r.url : 'Преглед';
    if (!r) { live.innerHTML = '<p class="tts-empty">Изберете резултат от търсенето.</p>'; return; }
    live.innerHTML = view(r, s.checked.has(r.id), s.tried.has(r.id));
  }

  function reset() { s = { open: '', checked: new Set(), tried: new Set() }; paint(); }

  root.addEventListener('click', e => {
    const t = e.target as Element;
    const b = t.closest<HTMLElement>('.tts-result');
    if (b) { s.open = b.dataset.id!; paint(); return; }
    if (t.closest('.tts-check')) { s.checked.add(s.open); paint(); return; }
    if (t.closest('.tts-follow')) { s.tried.add(s.open); paint(); return; }
    if (t.closest('.tts-reset')) reset();
  });

  reset();
}
