// Work board (lesson 3.4): 4-stage WinRAR guide with fading scaffolding and live working-folder tree

function esc(s: unknown) {
  return String(s == null ? '' : s).replace(/[&<>"']/g, ch => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  }[ch as '&' | '<' | '>' | '"' | "'"]));
}

const STAGES = [
  {
    id: 'm1',
    tab: '1. Два формата (ZIP и RAR)',
    badge: 'Пълно ръководство',
    goal: 'Подгответе работната папка, архивирайте папка pirin в два различни формата (pirin_1.zip и pirin_2.rar) и сравнете размерите им.',
    stepsMode: 'all',
    steps: [
      'Разархивирайте изтегления файл razdel3.zip. Отворете папка razdel3, създайте в нея нова папка с вашето име и копирайте вътре папките pirin и rila.',
      'Щракнете с десен бутон върху папка pirin, изберете Add to archive..., задайте формат ZIP и име pirin_1.zip, след което потвърдете с OK.',
      'Повторете действието върху папка pirin, като този път изберете формат RAR и име pirin_2.rar.',
      'Щракнете с десен бутон върху pirin_1.zip и pirin_2.rar, изберете Properties (Свойства) и сравнете техните размери.'
    ],
    questions: [
      {
        id: 'q1',
        prompt: 'Отворете pirin_1.zip във WinRAR. Колко общо файла се съдържат в папка pirin вътре в архива?',
        options: [
          { id: 'a', text: '4 файла' },
          { id: 'b', text: '7 файла (2 .jpg, 2 .png и 3 .tif)', ok: true },
          { id: 'c', text: '11 файла' }
        ]
      },
      {
        id: 'q2',
        prompt: 'Сравнете размера на двата архива в Properties. Кой от тях е по-малък?',
        options: [
          { id: 'a', text: 'pirin_2.rar е по-малък, тъй като форматът RAR постига малко по-висока степен на компресия при тези изображения', ok: true },
          { id: 'b', text: 'pirin_1.zip е два пъти по-малък от pirin_2.rar' },
          { id: 'c', text: 'Двата архива не съдържат никаква компресия' }
        ]
      }
    ],
    okText: 'Отлично! Създадохте и сравнихте двата архива. Форматът RAR често постига по-компактен размер, докато ZIP се отваря директно във всяка операционна система.',
    badText: 'Проверете отново съдържанието на папка pirin в архива (трябва да са 7 графични файла) и сравнете размерите на pirin_1.zip и pirin_2.rar в Properties.'
  },
  {
    id: 'm2',
    tab: '2. SFX архив (.exe)',
    badge: 'Насоки при поискване',
    goal: 'Създайте саморазархивиращ се архив rila_1.exe и стандартен архив rila_2.zip от папка rila, след което сравнете размерите им.',
    stepsMode: 'reveal',
    steps: [
      'Щракнете с десен бутон върху папка rila и изберете командата Add to archive... от контекстното меню.',
      'В прозореца с настройки поставете отметка на опцията Create SFX archive (Създай SFX архив) - разширението на файла автоматично става .exe.',
      'Задайте име на файла rila_1.exe и натиснете OK. След това създайте и обикновен ZIP архив от папка rila с име rila_2.zip.',
      'Отворете Properties на rila_1.exe и rila_2.zip и сравнете техния обем.'
    ],
    questions: [
      {
        id: 'q1',
        prompt: 'Какво показва сравнението на размерите между саморазархивиращия се архив rila_1.exe и стандартния архив?',
        options: [
          { id: 'a', text: 'rila_1.exe е по-голям, защото към компресираните данни е добавен изпълним програмен модул (SFX) за самостоятелно разархивиране', ok: true },
          { id: 'b', text: 'rila_1.exe е по-малък, защото изпълнимите файлове не заемат дисково място' },
          { id: 'c', text: 'SFX архивът изтрива половината снимки от папка rila' }
        ]
      }
    ],
    okText: 'Правилно! Саморазархивиращият се архив (SFX) е малко по-голям заради вградения програмен модул, но позволява на получателя да извлече файловете без инсталиран архиватор.',
    badText: 'Погледнете отново размера на rila_1.exe и си припомнете какво се добавя към архива при включване на Create SFX archive.'
  },
  {
    id: 'm3',
    tab: '3. Редактиране на архив',
    badge: 'Работа по критерии',
    goal: 'Редактирайте съдържанието на вече създадените архиви pirin_1.zip и pirin_2.rar, без да променяте оригиналната папка pirin.',
    stepsMode: 'criteria',
    steps: [
      'Критерий 1: Отворете pirin_1.zip във WinRAR, влезте в папка pirin и изтрийте само от архива всички файлове с разширение .tif (бутон Delete).',
      'Критерий 2: Отворете pirin_2.rar във WinRAR и изтрийте само от архива всички файлове с разширение .png.',
      'Критерий 3: Изпълнете командата Test за двата архива и проверете дали оригиналните файлове в папка pirin на диска са останали непокътнати.'
    ],
    questions: [
      {
        id: 'q1',
        prompt: 'Колко файла останаха вътре в pirin_1.zip (след изтриване на .tif) и колко в pirin_2.rar (след изтриване на .png)?',
        options: [
          { id: 'a', text: '4 файла в pirin_1.zip и 5 файла в pirin_2.rar', ok: true },
          { id: 'b', text: '3 файла в pirin_1.zip и 2 файла в pirin_2.rar' },
          { id: 'c', text: 'И в двата архива останаха по 7 файла' }
        ]
      },
      {
        id: 'q2',
        prompt: 'Какво се случи с файловете в оригиналната папка pirin на диска след изтриването им от двата архива?',
        options: [
          { id: 'a', text: 'Всички 7 оригинални файла в папка pirin са запазени - редактирането на архив променя само копията вътре в архивния контейнер', ok: true },
          { id: 'b', text: 'Файловете .tif и .png изчезнаха и от оригиналната папка pirin' }
        ]
      }
    ],
    okText: 'Отлична работа! Уверихте се на практика, че архивът е самостоятелен контейнер: изтриването или добавянето на файлове вътре в него не засяга оригиналните папки на диска.',
    badText: 'Пресметнете отново: в pirin първоначално има 7 файла (3 .tif, 2 .png, 2 .jpg). Колко остават, когато премахнете трите .tif файла от първия архив и двата .png файла от втория?'
  },
  {
    id: 'm4',
    tab: '4. Обединяване и извличане',
    badge: 'Самостоятелна задача',
    goal: 'Обединете папките pirin и rila в общ архив planini.zip, добавете към него файловете от zadachi.zip, преименувайте архива на arhiv.zip и го разархивирайте в нова папка arhiv.',
    stepsMode: 'goal',
    steps: [
      'Насока 1: Маркирайте едновременно папките pirin и rila и създайте общ архив planini.zip.',
      'Насока 2: Разархивирайте zadachi.zip от папка razdel3 и добавете трите текстови файла (.txt) към архива planini.zip (чрез бутона Add във WinRAR или с провлачване).',
      'Насока 3: Преименувайте файла planini.zip на arhiv.zip (F2 или десен бутон -> Rename).',
      'Насока 4: Разархивирайте arhiv.zip в нова отделна папка с име arhiv (чрез Extract to arhiv\\) и проверете съдържанието ѝ.'
    ],
    questions: [
      {
        id: 'q1',
        prompt: 'Отворете новосъздадената папка arhiv след разархивирането. Какво се намира в нея?',
        options: [
          { id: 'a', text: 'Папките pirin (7 файла) и rila (4 файла), както и 3-те текстови файла от zadachi.zip (общо 14 файла)', ok: true },
          { id: 'b', text: 'Само трите текстови файла, тъй като добавянето презаписва предишните папки' },
          { id: 'c', text: 'Само един неразархивиран файл planini.zip' }
        ]
      }
    ],
    okText: 'Поздравления! Изпълнихте цялата верига от операции във WinRAR самостоятелно - от създаване и редактиране на архиви до обединяване, преименуване и финално извличане.',
    badText: 'Проверете дали в arhiv.zip присъстват и двете папки (pirin и rila), и трите текстови файла от zadachi.zip, след което го извлечете в папка arhiv.'
  }
];

function treeItems(done: any) {
  const list: { icon: string; name: string; meta: string; base?: boolean; stage?: string }[] = [
    { icon: 'fa-folder', name: 'pirin/', meta: '7 файла (2 .jpg, 2 .png, 3 .tif)', base: true },
    { icon: 'fa-folder', name: 'rila/', meta: '4 файла (1 .jpg, 1 .png, 2 .tif)', base: true }
  ];
  if (done.has('m1')) {
    list.push({ icon: 'fa-file-zipper', name: 'pirin_1.zip', meta: done.has('m3') ? '4 файла (без .tif)' : '7 файла · ZIP', stage: done.has('m3') ? 'm3' : 'm1' });
    list.push({ icon: 'fa-file-zipper', name: 'pirin_2.rar', meta: done.has('m3') ? '5 файла (без .png)' : '7 файла · RAR (по-малък)', stage: done.has('m3') ? 'm3' : 'm1' });
  }
  if (done.has('m2')) {
    list.push({ icon: 'fa-box-open', name: 'rila_1.exe', meta: '4 файла · SFX саморазархивиращ се', stage: 'm2' });
    list.push({ icon: 'fa-file-zipper', name: 'rila_2.zip', meta: '4 файла · стандартен ZIP', stage: 'm2' });
  }
  if (done.has('m4')) {
    list.push({ icon: 'fa-file-zipper', name: 'arhiv.zip', meta: 'преименуван от planini.zip + 3 файла', stage: 'm4' });
    list.push({ icon: 'fa-folder-open', name: 'arhiv/', meta: 'pirin/ + rila/ + 3 .txt файла (14 файла)', stage: 'm4' });
  }
  return list;
}

export function render(comp: ComponentData) {
  const id = comp.id || 'work-board';
  return `
    <section id="${esc(id)}" class="component il-card wb-card">
      <h3>${esc(comp.title || '')}</h3>
      ${comp.lead ? `<p class="pil-desc">${esc(comp.lead)}</p>` : ''}
      <div class="wb-tabs" role="tablist"></div>
      <div class="wb-layout">
        <div class="wb-main" aria-live="polite"></div>
        <aside class="wb-tree-pane" aria-label="Състояние на работната папка">
          <div class="os-window-titlebar light"><i class="fas fa-folder-tree" aria-hidden="true"></i><span>razdel3 / [Вашето_име]</span></div>
          <ul class="wb-tree"></ul>
          <p class="l31-muted wb-tree-foot"></p>
        </aside>
      </div>
    </section>`;
}

export function init(comp: ComponentData) {
  const root = document.getElementById(comp.id || 'work-board');
  if (!root) return;
  const tabsEl = root.querySelector<HTMLElement>('.wb-tabs')!;
  const mainEl = root.querySelector<HTMLElement>('.wb-main')!;
  const treeEl = root.querySelector<HTMLElement>('.wb-tree')!;
  const footEl = root.querySelector<HTMLElement>('.wb-tree-foot')!;

  let cur = 0;
  const done = new Set();
  const revealed: Record<string, any> = { m1: 4, m2: 1, m3: 3, m4: 0 };
  const answers: Record<string, any> = { m1: {}, m2: {}, m3: {}, m4: {} };
  const feedback: Record<string, any> = {};

  function paint() {
    const st = STAGES[cur];
    const shownCount = revealed[st.id];
    const ans = answers[st.id];
    const fb = feedback[st.id];

    tabsEl.innerHTML = STAGES.map((x, i) => {
      const isDone = done.has(x.id);
      return `<button type="button" role="tab" class="ab-tab wb-tab${i === cur ? ' on' : ''}${isDone ? ' is-done' : ''}" data-i="${i}" aria-selected="${i === cur}">
        <span class="ab-tab-ico" aria-hidden="true">${isDone ? '<i class="fas fa-check"></i>' : i + 1}</span>
        <span>${esc(x.tab.replace(/^\d+\.\s*/, ''))}</span>
      </button>`;
    }).join('');

    const stepsHtml = st.steps.slice(0, shownCount).map((s, idx) => `<li><span class="wb-step-n">${idx + 1}</span><span>${esc(s)}</span></li>`).join('');
    const canRevealMore = shownCount < st.steps.length;
    const revealBtnLabel = st.stepsMode === 'goal'
      ? (shownCount === 0 ? 'Покажи насока за изпълнение' : `Покажи следваща насока (${shownCount} от ${st.steps.length})`)
      : `Покажи следваща стъпка (${shownCount} от ${st.steps.length})`;

    const qsHtml = st.questions.map(q => `
      <div class="wb-q">
        <p class="hr-q-label">${esc(q.prompt)}</p>
        <div class="wb-opts">
          ${q.options.map(o => `<button type="button" class="tb-opt wb-opt" data-q="${q.id}" data-o="${o.id}" aria-pressed="${ans[q.id] === o.id}">${esc(o.text)}</button>`).join('')}
        </div>
      </div>`).join('');

    const allAnswered = st.questions.every(q => ans[q.id]);

    mainEl.innerHTML = `
      <div class="wb-head">
        <span class="wb-badge">${esc(st.badge)}</span>
        <p class="wb-goal">${esc(st.goal)}</p>
      </div>
      ${stepsHtml ? `<ol class="wb-steps">${stepsHtml}</ol>` : '<p class="l31-muted wb-no-steps">Изпълнете задачата самостоятелно във WinRAR по зададената цел. Ако се затрудните, можете да отворите насоките стъпка по стъпка.</p>'}
      ${canRevealMore ? `<div class="wb-reveal-row"><button type="button" class="pc-btn wb-reveal"><i class="fas fa-lightbulb" aria-hidden="true"></i> ${esc(revealBtnLabel)}</button></div>` : ''}
      <div class="wb-verify">
        <h4 class="wb-verify-title">Проверка по реалния резултат във WinRAR</h4>
        ${qsHtml}
        <div class="l31-actions">
          <button type="button" class="pc-btn primary wb-check" ${allAnswered ? '' : 'disabled'}>Провери етапа</button>
          <button type="button" class="pc-btn wb-reset">Нов опит</button>
        </div>
        <div class="pil-feedback wb-feedback${fb ? (fb.ok ? ' ok' : ' bad') : ''}">${fb ? `<strong>${fb.ok ? 'Етапът е изпълнен!' : 'Опитайте отново.'}</strong> ${esc(fb.text)}` : ''}</div>
      </div>`;

    const items = treeItems(done);
    treeEl.innerHTML = items.map(it => `
      <li class="wb-tree-item${it.stage ? ' is-new' : ''}">
        <i class="fas ${it.icon}" aria-hidden="true"></i>
        <div class="wb-tree-text">
          <strong>${esc(it.name)}</strong>
          <small>${esc(it.meta)}</small>
        </div>
      </li>`).join('');
    footEl.innerHTML = `Завършени етапи: <strong>${done.size} от ${STAGES.length}</strong>`;
  }

  root.addEventListener('click', e => {
    const tab = (e.target as Element).closest<HTMLElement>('.wb-tab');
    if (tab) { cur = Number(tab.dataset.i); paint(); return; }

    const st = STAGES[cur];
    if ((e.target as Element).closest<HTMLElement>('.wb-reveal')) {
      revealed[st.id] = Math.min(st.steps.length, revealed[st.id] + 1);
      paint();
      return;
    }

    const opt = (e.target as Element).closest<HTMLElement>('.wb-opt');
    if (opt) {
      answers[st.id][opt.dataset.q!] = opt.dataset.o;
      delete feedback[st.id];
      paint();
      return;
    }

    if ((e.target as Element).closest<HTMLElement>('.wb-check')) {
      const ok = st.questions.every(q => {
        const picked = answers[st.id][q.id];
        const found = q.options.find(o => o.id === picked);
        return found && found.ok;
      });
      if (ok) done.add(st.id);
      feedback[st.id] = { ok, text: ok ? st.okText : st.badText };
      paint();
      return;
    }

    if ((e.target as Element).closest<HTMLElement>('.wb-reset')) {
      answers[st.id] = {};
      delete feedback[st.id];
      done.delete(st.id);
      revealed[st.id] = st.stepsMode === 'all' ? st.steps.length : st.stepsMode === 'reveal' ? 1 : st.stepsMode === 'criteria' ? st.steps.length : 0;
      paint();
    }
  });

  paint();
}
