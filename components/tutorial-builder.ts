// Sandbox (lesson 3.2, section 4): order the steps of a drop-cap tutorial and let a simulated Word follow them literally; contract { id, lead }

function esc(s: unknown) {
  return String(s == null ? '' : s).replace(/[&<>"']/g, ch => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  }[ch as '&' | '<' | '>' | '"' | "'"]));
}

// Shown in this mixed order
const STEPS = [
  { id: 's3', text: 'В групата Text натиснете Drop Cap (Буквица).' },
  { id: 'x2', text: 'Отворете раздела Design (Проектиране).' },
  { id: 's1', text: 'Поставете курсора в първия абзац.' },
  { id: 'x1', text: 'Направете буквицата.' },
  { id: 's4', text: 'Изберете Dropped (В текста).' },
  { id: 'x3', text: 'Маркирайте целия документ.' },
  { id: 's2', text: 'Отворете раздела Insert (Вмъкване).' }
];

const TEXT = 'Добре дошли в клуба „Дигитални творци“! Тук учениците създават модерни дигитални плакати, интерактивни презентации и кратки учебни видеа.';

const NEEDED = 4;

const RIBBON: Record<string, string> = {
  home: '<span>Шрифт</span><span>Абзац</span><span>Стилове</span>',
  insert: '<span>Таблица</span><span>Картини</span><span class="dc-cmd"><b>A</b> Буквица ▾</span>',
  design: '<span>Теми</span><span>Цвят на страницата</span><span>Граници</span>'
};

const dots = '<span class="sbx-dots" aria-hidden="true"><i></i><i></i><i></i></span>';

export function render(comp: ComponentData) {
  const id = comp.id || 'tutorial-builder';
  return `
    <section id="${esc(id)}" class="component il-card it32 sbx dc">
      ${comp.lead ? `<p class="sbx-intro">${esc(comp.lead)}</p>` : ''}
      <div class="sbx-cols">
        <div class="sbx-screen">
          <div class="sbx-titlebar">${dots}<span class="sbx-wintitle">Моят самоучител</span></div>
          <div class="dc-steps">${STEPS.map(st => `<button type="button" class="dc-step" data-s="${st.id}" aria-pressed="false"><span class="dc-n"></span><span>${esc(st.text)}</span></button>`).join('')}</div>
        </div>
        <div class="sbx-panel">
          <div class="sbx-titlebar">${dots}<span class="sbx-wintitle">Документ1 - Word</span></div>
          <div class="sbx-panel-body">
            <div class="dc-stage"><div class="dc-word"></div><p class="dc-log" aria-live="polite" hidden></p></div>
            <div class="dc-actions"><button type="button" class="sbx-btn sbx-act dc-run">Изпълни самоучителя</button><button type="button" class="sbx-btn sbx-switch dc-reset">Нов опит</button></div>
          </div>
        </div>
      </div>
    </section>`;
}

export function init(comp: ComponentData) {
  const root = document.getElementById(comp.id || 'tutorial-builder')!;
  if (!root) return;
  const word = root.querySelector<HTMLElement>('.dc-word')!;
  const log = root.querySelector<HTMLElement>('.dc-log')!;
  const run = root.querySelector<HTMLButtonElement>('.dc-run')!;
  let order: string[] = [];
  let timer = 0;
  let w = fresh();

  function fresh() { return { cursor: false, all: false, menu: false, drop: false, tab: 'home' }; }

  function paintWord() {
    const tabs = [['home', 'Начало'], ['insert', 'Вмъкване'], ['design', 'Проектиране']];
    const text = w.drop ? `<span class="dc-cap">${TEXT[0]}</span>${esc(TEXT.slice(1))}` : (w.cursor ? '<span class="dc-caret"></span>' : '') + esc(TEXT);
    word.innerHTML = `<div class="dc-tabs">${tabs.map(([k, l]) => `<span class="${w.tab === k ? 'on' : ''}">${l}</span>`).join('')}</div>
      <div class="dc-ribbon">${RIBBON[w.tab]}${w.menu ? '<div class="dc-menu"><span>Няма</span><span class="on">В текста</span><span>В полето</span></div>' : ''}</div>
      <div class="dc-page"><p class="${w.all ? 'is-all' : ''}">${text}</p></div>`;
  }

  function paintSteps() {
    root.querySelectorAll<HTMLElement>('.dc-step').forEach(b => {
      const i = order.indexOf(b.dataset.s!);
      b.classList.remove('is-ok', 'is-no');
      b.classList.toggle('on', i >= 0);
      (b as HTMLButtonElement).disabled = i < 0 && order.length >= NEEDED;
      b.setAttribute('aria-pressed', String(i >= 0));
      b.querySelector('.dc-n')!.textContent = i >= 0 ? String(i + 1) : '';
    });
    run.disabled = !order.length;
  }

  function say(text: string, kind = '') { log.hidden = !text; log.className = 'dc-log' + (kind ? ' is-' + kind : ''); log.innerHTML = (kind ? `<i class="fas ${kind === 'ok' ? 'fa-check' : 'fa-triangle-exclamation'}" aria-hidden="true"></i>` : '') + `<span>${esc(text)}</span>`; }

  function clear() {
    window.clearTimeout(timer);
    w = fresh();
    paintWord();
    paintSteps();
    say('');
  }

  // Performs one step literally; returns the problem when Word cannot follow it
  function perform(sid: string) {
    if (sid === 's1') { w.cursor = true; w.all = false; w.menu = false; }
    else if (sid === 's2') { w.tab = 'insert'; w.menu = false; }
    else if (sid === 's3') {
      if (w.tab !== 'insert') return 'Бутонът „Буквица“ не се вижда. Преди тази стъпка трябва да е отворен раздел Вмъкване.';
      if (!w.cursor) return 'Не е посочен абзацът. Курсорът първо трябва да е в него.';
      w.menu = true;
    } else if (sid === 's4') {
      if (!w.menu) return 'Менюто още не е отворено. Преди тази стъпка трябва да се натисне „Буквица“.';
      w.menu = false; w.drop = true;
    } else if (sid === 'x1') return '„Направете буквицата“ не казва къде да се натисне.';
    else if (sid === 'x2') { w.tab = 'design'; w.menu = false; return 'В раздел Проектиране няма команда за буквица.'; }
    else if (sid === 'x3') { w.all = true; w.cursor = false; return 'Буквицата е за един абзац. Курсорът трябва да е в него, а целият документ не се маркира.'; }
    return '';
  }

  function step(i: number) {
    if (i >= order.length) {
      if (w.drop) say('Самоучителят работи: буквицата е готова.', 'ok');
      run.disabled = false;
      return;
    }
    const problem = perform(order[i]);
    paintWord();
    const b = root.querySelector<HTMLElement>(`.dc-step[data-s="${order[i]}"]`)!;
    b.classList.add(problem ? 'is-no' : 'is-ok');
    if (problem) { say(`Стъпка ${i + 1}: ${problem}`, 'no'); run.disabled = false; return; }
    timer = window.setTimeout(() => step(i + 1), 700);
  }

  root.addEventListener('click', e => {
    const t = e.target as Element;
    const b = t.closest<HTMLElement>('.dc-step');
    if (b) {
      const i = order.indexOf(b.dataset.s!);
      if (i >= 0) order.splice(i, 1); else order.push(b.dataset.s!);
      clear(); return;
    }
    if (t.closest('.dc-run')) { clear(); run.disabled = true; step(0); return; }
    if (t.closest('.dc-reset')) { order = []; clear(); }
  });

  clear();
}
