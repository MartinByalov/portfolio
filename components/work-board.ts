// Choice tasks (lesson 3.4, sections 1 and 2):
// mode "formats" -> choose between ZIP, RAR and SFX for 4 scenarios;
// mode "actions" -> choose the right WinRAR action for 4 editing/extracting scenarios.

function esc(s: unknown) {
  return String(s == null ? '' : s).replace(/[&<>"']/g, ch => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  }[ch as '&' | '<' | '>' | '"' | "'"]));
}

interface Scenario {
  situation: string;
  options: string[];
  right: number;
  okText: string;
  hint: string;
}

const FORMAT_OPTS = ['ZIP (.zip)', 'RAR (.rar)', 'SFX (.exe)'];

const SETS: Record<string, { title: string; scenarios: Scenario[] }> = {
  formats: {
    title: 'Кой формат е подходящ за ситуацията?',
    scenarios: [
      {
        situation: 'Изпращате 15 документа по имейл до получател без WinRAR, а пощата блокира изпълними файлове.',
        options: FORMAT_OPTS,
        right: 0,
        okText: 'ZIP се отваря директно в Windows без допълнителна програма и преминава през пощенските филтри.',
        hint: 'Изберете формата, който не е изпълним файл (.exe) и не изисква отделен архиватор.'
      },
      {
        situation: 'Копирате папка с некомпресирани изображения (.bmp и .tif) на флаш памет с малко свободно място.',
        options: FORMAT_OPTS,
        right: 1,
        okText: 'RAR обикновено постига по-силно свиване от ZIP при големи некомпресирани файлове.',
        hint: 'Помислете кой формат осигурява по-висока степен на компресия.'
      },
      {
        situation: 'Носите проект с компресия RAR за компютър в друга зала, на който няма инсталиран архиватор.',
        options: FORMAT_OPTS,
        right: 2,
        okText: 'Саморазархивиращият се архив (.exe) носи модул за извличане и се отваря без инсталиран WinRAR.',
        hint: 'Потърсете формата, който може да се разархивира самостоятелно без допълнителна програма.'
      },
      {
        situation: 'Споделяте папка с учебни материали в облака, за да се отварят лесно на Windows, macOS и телефон.',
        options: FORMAT_OPTS,
        right: 0,
        okText: 'ZIP има вградена поддръжка във всички съвременни операционни системи и телефони.',
        hint: 'Кой от трите формата се поддържа вградено от всички операционни системи?'
      }
    ]
  },
  actions: {
    title: 'Какво действие ще изберете?',
    scenarios: [
      {
        situation: 'Изтрили сте снимка от отворен архив с Delete, но тя ви трябва отново в него.',
        options: ['Добавям я с Add', 'Сменям името с F2', 'Натискам Extract Here'],
        right: 0,
        okText: 'Delete маха файла само от архива. Оригиналът остава на диска и се добавя обратно с Add.',
        hint: 'Оригиналният файл е запазен на диска, затова може да се добави обратно в архива.'
      },
      {
        situation: 'От архив с 80 файла искате да извлечете само един текстов документ.',
        options: ['Изтривам другите 79', 'Натискам Extract Here', 'Маркирам файла и Extract To'],
        right: 2,
        okText: 'С маркиране на файла и командата Extract To извличате само избраното в желаната папка.',
        hint: 'Използвайте команда, която позволява извличане само на маркирания файл.'
      },
      {
        situation: 'Трябва да обедините три папки в един общ файл със запазена структура.',
        options: ['Архивирам поотделно', 'Маркирам трите и Add to archive...', 'Сменям името на .zip'],
        right: 1,
        okText: 'Едновременното маркиране на папките и Add to archive... ги събира в общ архив със запазена структура.',
        hint: 'Трябва да маркирате трите папки заедно, преди да изберете командата за архивиране.'
      },
      {
        situation: 'Получавате архив data.rar, а компютърът отваря само ZIP без инсталиран WinRAR.',
        options: ['Сменям .rar на .zip с F2', 'Преобразувам го в ZIP с архиватор', 'Отварям го с текстов редактор'],
        right: 1,
        okText: 'Смяната на разширението с F2 не променя формата. Архивът трябва да се преобразува или създаде като ZIP.',
        hint: 'Простото преименуване на разширението с F2 не променя вътрешния формат на архива.'
      }
    ]
  }
};

function getSet(comp: ComponentData) {
  return SETS[comp.mode === 'actions' ? 'actions' : 'formats'];
}

function renderRow(sc: Scenario, i: number) {
  return `
    <div class="l34-case" data-i="${i}">
      <div class="l34-case-top">
        <span class="l34-case-q"><span class="matching-num">${i + 1}</span><span>${esc(sc.situation)}</span></span>
        <div class="l34-case-opts" role="group" aria-label="Избор за ситуация ${i + 1}">
          ${sc.options.map((o, n) => `<button type="button" class="sbx-btn sbx-switch l34-opt" data-n="${n}" aria-pressed="false">${esc(o)}</button>`).join('')}
        </div>
      </div>
      <div class="l34-fb-live" aria-live="polite"></div>
    </div>`;
}

export function render(comp: ComponentData) {
  const id = comp.id || 'work-board';
  const mode = comp.mode === 'actions' ? 'actions' : 'formats';
  const set = getSet(comp);
  return `
    <section id="${esc(id)}" class="component quiz-task l34-card l34-card--${mode}">
      <header class="quiz-task-header"><h3>${esc(comp.title || set.title)}</h3></header>
      <div class="l34-cases">${set.scenarios.map(renderRow).join('')}</div>
      <div class="l34-foot">
        <div class="l34-actions">
          <button type="button" class="sbx-btn sbx-act l34-check">Провери</button>
          <button type="button" class="sbx-btn sbx-act l34-reset">Нов опит</button>
        </div>
        <p class="l34-score" aria-live="polite"></p>
      </div>
    </section>`;
}

export function init(comp: ComponentData) {
  const root = document.getElementById(comp.id || 'work-board');
  if (!root) return;
  const scenarios = getSet(comp).scenarios;
  const rows = Array.from(root.querySelectorAll<HTMLElement>('.l34-case'));
  const scoreEl = root.querySelector<HTMLElement>('.l34-score')!;
  const picks = scenarios.map(() => -1);

  function setScore(text: string, state: '' | 'warn' | 'done' = '') {
    scoreEl.className = `l34-score${state ? ' ' + state : ''}`;
    scoreEl.textContent = text;
  }

  function clearRow(i: number) {
    rows[i].classList.remove('is-ok', 'is-bad');
    const fb = rows[i].querySelector<HTMLElement>('.l34-fb-live')!;
    fb.className = 'l34-fb-live';
    fb.textContent = '';
  }

  root.addEventListener('click', e => {
    const btn = (e.target as Element).closest<HTMLButtonElement>('button');
    if (!btn) return;

    if (btn.classList.contains('l34-opt')) {
      const row = btn.closest<HTMLElement>('.l34-case')!;
      const i = Number(row.dataset.i);
      picks[i] = Number(btn.dataset.n);
      row.querySelectorAll<HTMLElement>('.l34-opt').forEach(b => {
        b.classList.toggle('active', b === btn);
        b.setAttribute('aria-pressed', String(b === btn));
      });
      clearRow(i);
      setScore('');
      return;
    }

    if (btn.classList.contains('l34-check')) {
      const answered = picks.filter(p => p !== -1).length;
      if (!answered) {
        return setScore('Изберете поне един отговор.', 'warn');
      }
      let okCount = 0;
      scenarios.forEach((sc, i) => {
        if (picks[i] === -1) return clearRow(i);
        const ok = picks[i] === sc.right;
        if (ok) okCount++;
        rows[i].classList.toggle('is-ok', ok);
        rows[i].classList.toggle('is-bad', !ok);
        const fb = rows[i].querySelector<HTMLElement>('.l34-fb-live')!;
        fb.className = `l34-fb-live ${ok ? 'ok' : 'bad'}`;
        fb.textContent = ok ? sc.okText : sc.hint;
      });
      if (answered < scenarios.length) {
        return setScore(`Резултат ${okCount} от ${answered} (проверени ${answered} от ${scenarios.length})`, okCount === answered ? 'done' : 'warn');
      }
      setScore(`Резултат ${okCount} от ${scenarios.length}`, okCount === scenarios.length ? 'done' : 'warn');
      return;
    }

    if (btn.classList.contains('l34-reset')) {
      picks.fill(-1);
      rows.forEach((row, i) => {
        row.querySelectorAll<HTMLElement>('.l34-opt').forEach(b => {
          b.classList.remove('active');
          b.setAttribute('aria-pressed', 'false');
        });
        clearRow(i);
      });
      setScore('');
    }
  });
}
