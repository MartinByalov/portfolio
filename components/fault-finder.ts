// Fault finder (lesson 3.4, section 3): why an archive does not open.
// All 3 cases show a light Windows-style WinRAR diagnostic window and horizontal choice rows.
// All case panels are stacked in one grid cell, so switching tabs never changes the height.

function esc(s: unknown) {
  return String(s == null ? '' : s).replace(/[&<>"']/g, ch => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  }[ch as '&' | '<' | '>' | '"' | "'"]));
}

function bold(s: string) {
  return esc(s).replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
}

interface Case {
  tab: string;
  situation: string;
  winTitle: string;
  message: string;
  causeQ: string;
  causeOpts: string[];
  causeRight: number;
  causeHint: string;
  actionQ: string;
  actionOpts: string[];
  actionRight: number;
  actionHint: string;
  explain: string;
}

const CASES: Case[] = [
  {
    tab: 'Липсваща част',
    situation: 'В една папка са поставени **video.zip**, **video.z01**, **video.z02** и **video.z03**. Частта **video.z02** е преместена другаде и опитвате да разархивирате **video.zip**.',
    winTitle: 'WinRAR: Next volume is required',
    message: 'You need to have the following volume to continue extraction:\nvideo.z02',
    causeQ: 'Защо WinRAR спира?',
    causeOpts: ['Архивът е защитен с парола', 'Липсва част от архива', 'Дискът е пълен'],
    causeRight: 1,
    causeHint: 'Вижте съобщението: WinRAR търси липсващата част video.z02.',
    actionQ: 'Какво ще направите?',
    actionOpts: ['Връщам частта в папката и опитвам пак', 'Преименувам друга част на video.z02', 'Разархивирам всяка част поотделно'],
    actionRight: 0,
    actionHint: 'Всички части трябва да са в една папка, преди да разархивирате video.zip.',
    explain: 'Вярно. Данните са разпределени между всички части. Те трябва да са в една папка, а разархивирането тръгва от video.zip (при RAR от part1).'
  },
  {
    tab: 'Повреден архив',
    situation: 'Изтеглянето на **proekt_final.zip** е прекъснало преди края. При проверка с **Test** излиза това съобщение.',
    winTitle: 'WinRAR: Diagnostic messages',
    message: 'proekt_final.zip: Unexpected end of archive.\nCRC failed in report.docx. The file is corrupt.',
    causeQ: 'Какво означава съобщението?',
    causeOpts: ['report.docx е твърде малък', 'Архивът е непълен и CRC не съвпада', 'Паролата е грешна'],
    causeRight: 1,
    causeHint: 'Unexpected end of archive и CRC failed показват непълен или повреден архив.',
    actionQ: 'Какво ще направите?',
    actionOpts: ['Изтеглям архива отново и пускам Test', 'Преименувам файла на .rar', 'Изтривам report.docx от архива'],
    actionRight: 0,
    actionHint: 'Повреденият файл не може да се поправи с преименуване. Изтеглете архива наново и проверете с Test.',
    explain: 'Вярно. Контролната сума (CRC) открива дори един променен или липсващ байт. Затова оригиналите се пазят, докато архивът не мине проверката.'
  },
  {
    tab: 'Грешна парола',
    situation: 'Получавате архив с документи, защитен с парола. Въвеждате я и излиза това съобщение.',
    winTitle: 'WinRAR: Diagnostic messages',
    message: 'Checksum error in the encrypted file "club_flyer.docx".\nCorrupt file or wrong password.',
    causeQ: 'Какво проверявате първо?',
    causeOpts: ['Дали в архива има снимки', 'Езика на клавиатурата и Caps Lock', 'Свободното място на диска'],
    causeRight: 1,
    causeHint: 'Същата парола на друга клавиатурна подредба или с включен Caps Lock дава други знаци.',
    actionQ: 'Какво става при вярна парола?',
    actionOpts: ['Файловете се извличат без загуба', 'Архивът се превръща в .exe', 'Паролата се изтрива от архива'],
    actionRight: 0,
    actionHint: 'При вярна парола WinRAR дешифрира и извлича файловете точно такива, каквито са били.',
    explain: 'Вярно. Паролата различава малки и главни букви и зависи от подредбата на клавиатурата. С вярна парола файлът се отваря непроменен.'
  }
];

function renderChoices(q: number, opts: string[]) {
  return opts.map((o, k) =>
    `<button type="button" class="sbx-btn sbx-switch ff-opt" data-q="${q}" data-n="${k}" aria-pressed="false">${esc(o)}</button>`
  ).join('');
}

function renderPanel(c: Case, i: number) {
  return `
    <div class="ff-panel${i === 0 ? ' on' : ''}" role="tabpanel" data-i="${i}">
      <div class="ff-case">
        <p class="l34-goal"><span>${bold(c.situation)}</span></p>
        <div class="ff-msg">
          <div class="os-window-titlebar light"><i class="fas fa-triangle-exclamation" aria-hidden="true"></i><span>${esc(c.winTitle)}</span></div>
          <pre class="ff-msg-body">${esc(c.message)}</pre>
        </div>
      </div>
      <div class="l34-block">
        <h4><span class="matching-num">1</span> ${esc(c.causeQ)}</h4>
        <div class="l34-choices">${renderChoices(0, c.causeOpts)}</div>
      </div>
      <div class="l34-block">
        <h4><span class="matching-num">2</span> ${esc(c.actionQ)}</h4>
        <div class="l34-choices">${renderChoices(1, c.actionOpts)}</div>
      </div>
      <div class="l34-actions">
        <button type="button" class="sbx-btn sbx-act ff-check">Провери</button>
        <button type="button" class="sbx-btn sbx-act ff-reset">Нов опит</button>
      </div>
      <div class="l34-result" aria-live="polite"></div>
    </div>`;
}

export function render(comp: ComponentData) {
  const id = comp.id || 'fault-finder';
  return `
    <section id="${esc(id)}" class="component quiz-task ff-card">
      <header class="quiz-task-header"><h3>Диагностика на грешки в WinRAR</h3></header>
      <div class="l34-tabs ff-tabs" role="tablist">
        ${CASES.map((c, i) => `<button type="button" role="tab" class="sbx-btn sbx-switch ff-tab${i === 0 ? ' active' : ''}" data-i="${i}" aria-selected="${i === 0}"><span class="ff-tab-ok" aria-hidden="true"></span>${esc(c.tab)}</button>`).join('')}
      </div>
      <div class="l34-panels">${CASES.map(renderPanel).join('')}</div>
    </section>`;
}

export function init(comp: ComponentData) {
  const root = document.getElementById(comp.id || 'fault-finder');
  if (!root) return;
  const tabs = Array.from(root.querySelectorAll<HTMLButtonElement>('.ff-tab'));
  const panels = Array.from(root.querySelectorAll<HTMLElement>('.ff-panel'));
  const picks = CASES.map(() => [-1, -1]);

  function say(i: number, state: '' | 'ok' | 'bad', text: string) {
    const box = panels[i].querySelector<HTMLElement>('.l34-result')!;
    box.className = `l34-result${state ? ' ' + state : ''}`;
    box.textContent = text;
  }

  function mark(i: number, ok: boolean) {
    tabs[i].classList.toggle('is-done', ok);
    tabs[i].querySelector('.ff-tab-ok')!.innerHTML = ok ? '<i class="fas fa-check"></i>' : '';
  }

  function press(buttons: NodeListOf<HTMLElement>, on: HTMLElement | null) {
    buttons.forEach(b => {
      b.classList.toggle('active', b === on);
      b.setAttribute('aria-pressed', String(b === on));
    });
  }

  root.addEventListener('click', e => {
    const btn = (e.target as Element).closest<HTMLButtonElement>('button');
    if (!btn) return;

    if (btn.classList.contains('ff-tab')) {
      const i = Number(btn.dataset.i);
      tabs.forEach((t, n) => { t.classList.toggle('active', n === i); t.setAttribute('aria-selected', String(n === i)); });
      panels.forEach((p, n) => p.classList.toggle('on', n === i));
      return;
    }

    const panel = btn.closest<HTMLElement>('.ff-panel');
    if (!panel) return;
    const i = Number(panel.dataset.i);
    const c = CASES[i];

    if (btn.classList.contains('ff-opt')) {
      const q = Number(btn.dataset.q);
      picks[i][q] = Number(btn.dataset.n);
      press(panel.querySelectorAll<HTMLElement>(`.ff-opt[data-q="${q}"]`), btn);
      say(i, '', '');
      mark(i, false);
    } else if (btn.classList.contains('ff-check')) {
      if (picks[i].includes(-1)) return say(i, 'bad', 'Изберете отговор и за двата въпроса.');
      if (picks[i][0] === c.causeRight && picks[i][1] === c.actionRight) {
        say(i, 'ok', c.explain);
        return mark(i, true);
      }
      say(i, 'bad', picks[i][0] !== c.causeRight ? c.causeHint : c.actionHint);
      mark(i, false);
    } else if (btn.classList.contains('ff-reset')) {
      picks[i] = [-1, -1];
      press(panel.querySelectorAll<HTMLElement>('.ff-opt'), null);
      say(i, '', '');
      mark(i, false);
    }
  });
}
