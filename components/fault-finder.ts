// Fault finder (lesson 3.4, section 4): diagnostic workbench for split-volume, CRC corruption, and password errors

function esc(s: unknown) {
  return String(s == null ? '' : s).replace(/[&<>"']/g, ch => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  }[ch as '&' | '<' | '>' | '"' | "'"]));
}

const CASES = [
  {
    id: 'volumes',
    tab: '1. Липсваща част от многотомен архив',
    situation: 'Разделили сте голям архив на три части (primer_2.part1.rar, primer_2.part2.rar и primer_2.part3.rar). В папка Downloads се намират само part1 и part3, а part2 е останала на флаш паметта. Стартирате Extract to primer_2\\.',
    winrarMsg: 'Diagnostic message: Next volume is required - You need to have the volume "primer_2.part2.rar" to continue extraction.',
    causeQuestion: 'Какво означава това съобщение на WinRAR?',
    causes: [
      { id: 'c1', text: 'Многотомният архив може да се разархивира само когато всички негови части (томове) са налични заедно в една и съща папка', ok: true },
      { id: 'c2', text: 'Компютърът няма достатъчно оперативна памет (RAM)' },
      { id: 'c3', text: 'WinRAR изисква закупуване на платен лиценз, за да отвори втория том' }
    ],
    actionQuestion: 'Кое е правилното действие за решаване на проблема?',
    actions: [
      { id: 'a1', text: 'Да преименуваме part3.rar на part2.rar, за да заблудим програмата' },
      { id: 'a2', text: 'Да копираме липсващия том primer_2.part2.rar в същата папка до останалите части и да стартираме разархивирането от part1', ok: true },
      { id: 'a3', text: 'Да изтрием всички части и да преинсталираме Windows' }
    ],
    explain: 'Точно така! При многотомен архив данните са разпределени последователно през всички части. За да се възстановят файловете, всички томове трябва да се намират в една обща папка, а извличането винаги се стартира от първия том.'
  },
  {
    id: 'corrupt',
    tab: '2. Прекъснат или повреден архив',
    situation: 'Изтеглянето на архива proekt_final.zip от интернет е прекъснало преди края. При опит за проверка с командата Test или разархивиране се появява следното съобщение:',
    winrarMsg: 'Diagnostic message: proekt_final.zip: Unexpected end of archive. / CRC failed in report.docx. The file is corrupt.',
    causeQuestion: 'Каква е причината за грешката CRC failed / Unexpected end of archive?',
    causes: [
      { id: 'c1', text: 'Архивният файл е непълен или физически повреден при преноса и контролната сума (CRC) на данните не съвпада с оригинала', ok: true },
      { id: 'c2', text: 'Файлът report.docx е твърде кратък за архивиране' },
      { id: 'c3', text: 'Мониторът работи с ниска разделителна способност' }
    ],
    actionQuestion: 'Защо при създаване на архив НЕ бива да изтриваме оригиналните файлове преди проверка с Test?',
    actions: [
      { id: 'a1', text: 'Защото ако архивът се окаже повреден (CRC failed), а оригиналите са вече изтрити, информацията се губи безвъзвратно', ok: true },
      { id: 'a2', text: 'Защото командата Test работи само ако оригиналите са на работния плот' },
      { id: 'a3', text: 'Защото изтриването на оригиналите променя формата от ZIP на RAR' }
    ],
    explain: 'Правилно! Контролната сума (CRC) открива дори един променен или липсващ бит. Затова златното правило гласи: никога не изтривайте оригиналните файлове, преди да сте проверили архива чрез Test или пробно разархивиране.'
  },
  {
    id: 'password',
    tab: '3. Грешна парола при защитен архив',
    situation: 'Получавате архив с лични документи, защитен с парола. При въвеждане на паролата за разархивиране WinRAR извежда следното предупреждение:',
    winrarMsg: 'Diagnostic message: Checksum error in the encrypted file "club_flyer.docx". Corrupt file or wrong password.',
    causeQuestion: 'Какво трябва да проверите на първо място в тази ситуация?',
    causes: [
      { id: 'c1', text: 'Дали паролата е въведена точно - включително езика на клавиатурата (кирилица / латиница) и главните и малките букви (Caps Lock)', ok: true },
      { id: 'c2', text: 'Дали твърдият диск е свързан с HDMI кабел' },
      { id: 'c3', text: 'Дали в папката има снимки във формат .bmp' }
    ],
    actionQuestion: 'Как се държи защитеният с парола архив при правилно въведена парола?',
    actions: [
      { id: 'a1', text: 'Дешифрира файловете и ги извлича в избраната папка без загуба на съдържание', ok: true },
      { id: 'a2', text: 'Превръща всички документи в изображения със загуба на качество' },
      { id: 'a3', text: 'Изпраща паролата автоматично по имейл до всички потребители' }
    ],
    explain: 'Отлично! Паролата в архиватора е чувствителна към малки и главни букви, както и към активната клавиатурна подредба (БДС / Phonetic / EN). При правилна парола файловете се дешифрират и извличат нормално.'
  }
];

export function render(comp: ComponentData) {
  const id = comp.id || 'fault-finder';
  return `
    <section id="${esc(id)}" class="component il-card ff-card">
      <h3>${esc(comp.title || '')}</h3>
      ${comp.lead ? `<p class="pil-desc">${esc(comp.lead)}</p>` : ''}
      <div class="ab-tabs ff-tabs" role="tablist"></div>
      <div class="ff-stage" aria-live="polite"></div>
    </section>`;
}

export function init(comp: ComponentData) {
  const root = document.getElementById(comp.id || 'fault-finder');
  if (!root) return;
  const tabsEl = root.querySelector<HTMLElement>('.ff-tabs')!;
  const stageEl = root.querySelector<HTMLElement>('.ff-stage')!;

  let cur = 0;
  const picks = CASES.map(() => ({ cause: null as string | null, action: null as string | null, checked: false, ok: false }));

  function paint() {
    const c = CASES[cur];
    const p = picks[cur];

    tabsEl.innerHTML = CASES.map((x, i) => `
      <button type="button" role="tab" class="ab-tab ff-tab${i === cur ? ' on' : ''}${picks[i].ok ? ' is-done' : ''}" data-i="${i}" aria-selected="${i === cur}">
        <span class="ab-tab-ico" aria-hidden="true">${picks[i].ok ? '<i class="fas fa-check"></i>' : i + 1}</span>
        <span>${esc(x.tab.replace(/^\d+\.\s*/, ''))}</span>
      </button>`).join('');

    stageEl.innerHTML = `
      <div class="ab-goal"><i class="fas fa-circle-exclamation" aria-hidden="true"></i><span>${esc(c.situation)}</span></div>
      <div class="ff-msg">
        <div class="os-window-titlebar light"><i class="fas fa-triangle-exclamation" aria-hidden="true"></i><span>WinRAR: Diagnostic messages</span></div>
        <pre class="ff-msg-body">${esc(c.winrarMsg)}</pre>
      </div>
      <div class="wb-q">
        <p class="hr-q-label">1. ${esc(c.causeQuestion)}</p>
        <div class="wb-opts">
          ${c.causes.map(o => `<button type="button" class="tb-opt ff-cause" data-id="${o.id}" aria-pressed="${p.cause === o.id}">${esc(o.text)}</button>`).join('')}
        </div>
      </div>
      <div class="wb-q">
        <p class="hr-q-label">2. ${esc(c.actionQuestion)}</p>
        <div class="wb-opts">
          ${c.actions.map(o => `<button type="button" class="tb-opt ff-action" data-id="${o.id}" aria-pressed="${p.action === o.id}">${esc(o.text)}</button>`).join('')}
        </div>
      </div>
      <div class="l31-actions">
        <button type="button" class="pc-btn primary ff-check" ${p.cause && p.action ? '' : 'disabled'}>Провери диагнозата</button>
        <button type="button" class="pc-btn ff-reset">Нов опит</button>
      </div>
      <div class="pil-feedback ff-feedback${p.checked ? (p.ok ? ' ok' : ' bad') : ''}">${p.checked ? `<strong>${p.ok ? 'Точна диагноза!' : 'Проверете отново.'}</strong> ${esc(p.ok ? c.explain : 'Прочетете внимателно диагностичното съобщение на WinRAR и преценете каква е техническата причина и как да реагирате безопасно.')}` : ''}</div>`;
  }

  root.addEventListener('click', e => {
    const tab = (e.target as Element).closest<HTMLElement>('.ff-tab');
    if (tab) { cur = Number(tab.dataset.i); paint(); return; }

    const p = picks[cur];
    const c = CASES[cur];

    const causeBtn = (e.target as Element).closest<HTMLElement>('.ff-cause');
    if (causeBtn) { p.cause = causeBtn.dataset.id!; p.checked = false; paint(); return; }

    const actBtn = (e.target as Element).closest<HTMLElement>('.ff-action');
    if (actBtn) { p.action = actBtn.dataset.id!; p.checked = false; paint(); return; }

    if ((e.target as Element).closest<HTMLElement>('.ff-check')) {
      const cOk = (c.causes.find(x => x.id === p.cause) || {}).ok;
      const aOk = (c.actions.find(x => x.id === p.action) || {}).ok;
      p.checked = true;
      p.ok = !!(cOk && aOk);
      paint();
      return;
    }

    if ((e.target as Element).closest<HTMLElement>('.ff-reset')) {
      picks[cur] = { cause: null, action: null, checked: false, ok: false };
      paint();
    }
  });

  paint();
}
