// Swap lab (lesson 3.1, section 6): swap memory modules and toggle Safe Mode across PC A/B to isolate hardware vs software faults

function esc(s: unknown) {
  return String(s == null ? '' : s).replace(/[&<>"']/g, ch => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  }[ch as '&' | '<' | '>' | '"' | "'"]));
}

// A memory module: heat spreader, label, gold contacts with the off-centre notch.
function ramModule(letter: string) {
  const contacts = Array.from({ length: 34 }, (_, i) => 10 + i * 6.5)
    .filter(x => x < 96 || x > 108)
    .map(x => `<rect x="${x}" y="47" width="3.5" height="10"/>`).join('');
  const chips = [14, 46, 162, 194].map(x => `<rect x="${x}" y="12" width="26" height="24" rx="3"/>`).join('');
  return `<svg viewBox="0 0 236 60" aria-hidden="true">
    <rect class="sl-ram-board" x="3" y="3" width="230" height="46" rx="5"/>
    <g class="sl-ram-chips">${chips}</g>
    <rect class="sl-ram-label" x="80" y="13" width="76" height="22" rx="4"/>
    <text class="sl-ram-text" x="118" y="28" text-anchor="middle">RAM ${letter}</text>
    <g class="sl-ram-contacts">${contacts}</g>
  </svg>`;
}

const SCREEN_OFF = '<span class="sl-status is-off"><i class="fas fa-power-off" aria-hidden="true"></i></span><span>Изключен</span>';

export function render(comp: ComponentData) {
  const id = comp.id || 'swap-lab';
  const cases = comp.cases || [];
  const pc = (k: string, label: string) => `
    <div class="sl-pc" data-pc="${k}">
      <div class="sl-pc-info">
        <div class="sl-pc-head"><strong>${label}</strong><span class="sl-mode-val">Нормален режим</span></div>
        <div class="sl-screen" aria-live="polite">${SCREEN_OFF}</div>
      </div>
      <div class="sl-ram" data-pc="${k}" role="img"></div>
    </div>`;
  const toggle = (cls: string, label: string) => `
    <label class="sl-toggle"><span>${label}</span><input type="checkbox" role="switch" class="${cls}"><i aria-hidden="true"></i></label>`;
  const dots = '<span class="sbx-dots" aria-hidden="true"><i></i><i></i><i></i></span>';
  return `
    <section id="${esc(id)}" class="component il-card it31 sbx sl-card">
      <div class="lb-viz-title lb-viz-pill sbx-title">${esc(comp.title || '')}</div>
      <div class="sbx-cols">
        <div class="sbx-screen">
          <div class="sbx-titlebar">${dots}<span class="sbx-wintitle">Работна маса</span></div>
          <div class="sl-desk">
            ${pc('A', esc(comp.machineA || 'Компютър А'))}
            ${pc('B', esc(comp.machineB || 'Компютър Б'))}
          </div>
        </div>
        <div class="sbx-panel">
          <div class="sbx-titlebar">${dots}<div class="sl-tabs" role="tablist">${cases.map((c: any, i: number) => `<button type="button" role="tab" class="sl-tab${i === 0 ? ' on' : ''}" data-i="${i}" aria-selected="${i === 0}">${esc(c.label)}<span class="sl-case-state"></span></button>`).join('')}</div></div>
          <div class="sbx-panel-body sl-body">
            <p class="sl-symptom"></p>
            ${comp.lead ? `<p class="sl-lead">${esc(comp.lead)}</p>` : ''}
            ${toggle('sl-swap', 'Разменени RAM модули')}
            ${toggle('sl-safe', 'Safe Mode на Компютър А')}
            <button type="button" class="pc-btn sl-run"><i class="fas fa-play" aria-hidden="true"></i> Стартирай</button>
          </div>
        </div>
      </div>
      <div class="sl-journal" hidden>
        <table class="lesson-styled-table sl-table"><thead><tr><th>Опит</th><th>Компютър А</th><th>Компютър Б</th></tr></thead><tbody></tbody></table>
      </div>
      <div class="sl-verdict" hidden>
        <p class="pc-q">Какъв е проблемът в този случай?</p>
        <div class="pc-chips">
          <button type="button" class="pc-chip sl-v" data-v="software">Софтуерен</button>
          <button type="button" class="pc-chip sl-v" data-v="hardware">Хардуерен</button>
        </div>
      </div>
      <div class="pil-feedback sl-feedback" aria-live="polite"></div>
    </section>`;
}

export function init(comp: ComponentData) {
  const root = document.getElementById(comp.id || 'swap-lab')!;
  if (!root) return;
  const cases = comp.cases || [];
  const tbody = root.querySelector<HTMLElement>('.sl-table tbody')!;
  const journal = root.querySelector<HTMLElement>('.sl-journal')!;
  const verdict = root.querySelector<HTMLElement>('.sl-verdict')!;
  const fb = root.querySelector<HTMLElement>('.sl-feedback')!;
  const symptom = root.querySelector<HTMLElement>('.sl-symptom')!;
  const solved: Record<string, any> = {};
  let ci = 0, s: any;

  function reset() {
    s = { ramInA: 'A', mode: 'normal', runs: [], swapped: false, safeTried: false };
    tbody.innerHTML = '';
    journal.hidden = true;
    verdict.hidden = true;
    fb.className = 'pil-feedback sl-feedback'; fb.innerHTML = '';
    root.querySelectorAll<HTMLElement>('.sl-v').forEach(b => { b.classList.remove('on'); b.setAttribute('aria-pressed', 'false'); });
    root.querySelectorAll<HTMLElement>('.sl-screen').forEach(el => { el.innerHTML = SCREEN_OFF; });
    symptom.textContent = cases[ci].symptom;
    paint();
  }

  function paint() {
    const moved = s.ramInA !== 'A';
    (['A', 'B'] as const).forEach(k => {
      const letter = (k === 'A') !== moved ? 'А' : 'Б';
      const el = root.querySelector<HTMLElement>(`.sl-ram[data-pc="${k}"]`)!;
      if (el.dataset.letter === letter) return;
      el.classList.toggle('is-arriving', !!el.dataset.letter);
      el.dataset.letter = letter;
      el.setAttribute('aria-label', `RAM модул ${letter}`);
      el.innerHTML = ramModule(letter);
      el.classList.toggle('is-moved', moved);
    });
    const safe = s.mode === 'safe';
    root.querySelector<HTMLElement>('.sl-pc[data-pc="A"] .sl-mode-val')!.textContent = safe ? 'Safe Mode' : 'Нормален режим';
    root.querySelector<HTMLInputElement>('.sl-swap')!.checked = moved;
    root.querySelector<HTMLInputElement>('.sl-safe')!.checked = safe;
    root.querySelectorAll<HTMLElement>('.sl-tab').forEach((b, i) => {
      b.classList.toggle('on', i === ci);
      b.setAttribute('aria-selected', String(i === ci));
      b.querySelector<HTMLElement>('.sl-case-state')!.innerHTML = solved[i] ? '<i class="fas fa-check" role="img" aria-label="решен"></i>' : '';
    });
  }

  // Does the program work on this computer with this memory module and mode?
  function works(pcId: any, ram: any, mode: string) {
    const c = cases[ci];
    if (c.cause === 'hardware') return ram !== 'A';                 // faulty module A
    return !(pcId === 'A' && mode === 'normal');                    // driver/startup program on A's Windows
  }

  function run() {
    const ramA = s.ramInA, ramB = s.ramInA === 'A' ? 'B' : 'A';
    const a = works('A', ramA, s.mode), b = works('B', ramB, 'normal');
    [['A', a], ['B', b]].forEach(([k, ok]) => {
      const el = root.querySelector<HTMLElement>(`.sl-pc[data-pc="${k}"] .sl-screen`)!;
      el.innerHTML = ok ? '<span class="sl-status is-ok"><i class="fas fa-check" aria-hidden="true"></i></span><span>Програмата работи</span>'
        : '<span class="sl-status is-bad"><i class="fas fa-xmark" aria-hidden="true"></i></span><span>Програмата спря да работи</span>';
    });
    const setup = `${s.mode === 'safe' ? 'Компютър А в Safe Mode' : 'Нормален режим'}, ${s.ramInA === 'A' ? 'оригинална конфигурация на RAM' : 'разменени RAM модули между А и Б'}`;
    if (!s.runs.includes(setup)) {
      s.runs.push(setup);
      tbody.insertAdjacentHTML('beforeend', `<tr><td>${esc(setup)}</td><td class="${a ? 'l31-ok' : 'l31-no'}">${a ? 'работи нормално' : 'спира с грешка'}</td><td class="${b ? 'l31-ok' : 'l31-no'}">${b ? 'работи нормално' : 'спира с грешка'}</td></tr>`);
    }
    if (s.ramInA !== 'A') s.swapped = true;
    if (s.mode === 'safe') s.safeTried = true;
    journal.hidden = false;
    verdict.hidden = false;
    // A diagnosis that is already chosen is judged again with the new evidence.
    if (s.verdict) judge(s.verdict);
  }

  function judge(v: any) {
    s.verdict = v;
    const c = cases[ci];
    const ok = v === c.cause;
    let missing = '';
    if (!s.swapped && !s.safeTried) {
      fb.className = 'pil-feedback sl-feedback is-hint';
      fb.innerHTML = '<strong>Все още няма достатъчно диагностични данни.</strong> До момента само стартирахте програмата в началното състояние. Направете експеримент - разменете RAM паметта или пуснете Компютър А в Safe Mode, за да изолирате причината.';
      return;
    }
    if (ok && c.cause === 'hardware' && !s.swapped) missing = 'разменете RAM модулите';
    else if (ok && c.cause === 'software' && !s.safeTried) missing = 'пуснете Компютър А в Safe Mode';
    // The right type without the experiment that proves it is not a wrong answer.
    if (missing) {
      fb.className = 'pil-feedback sl-feedback is-hint';
      fb.innerHTML = `<strong>Верен тип проблем, но още не е доказан.</strong> За да го докажете, ${missing} и натиснете „Стартирай“.`;
      return;
    }
    if (ok) solved[ci] = true;
    fb.className = 'pil-feedback sl-feedback ' + (ok ? 'ok' : 'bad');
    fb.innerHTML = `<strong>${ok ? 'Правилна диагноза!' : 'Неточна диагноза.'}</strong> ${ok ? esc(c.explain) : 'Анализирайте таблицата с опитите: дали проблемът се премества върху другия компютър заедно с RAM паметта (хардуерен дефект), или изчезва при стартиране в Safe Mode на същия компютър (софтуерен конфликт)?'}`;
    paint();
  }

  root.addEventListener('click', e => {
    const c = (e.target as Element).closest<HTMLElement>('.sl-tab');
    if (c) { ci = Number(c.dataset.i); reset(); return; }
    if ((e.target as Element).closest<HTMLElement>('.sl-run')) { run(); return; }
    const v = (e.target as Element).closest<HTMLElement>('.sl-v');
    if (v) {
      root.querySelectorAll<HTMLElement>('.sl-v').forEach(b => { b.classList.toggle('on', b === v); b.setAttribute('aria-pressed', String(b === v)); });
      judge(v.dataset.v);
    }
  });

  root.addEventListener('change', e => {
    const t = e.target as HTMLInputElement;
    if (t.classList.contains('sl-swap')) s.ramInA = t.checked ? 'B' : 'A';
    if (t.classList.contains('sl-safe')) s.mode = t.checked ? 'safe' : 'normal';
    // The old results belong to the previous configuration.
    root.querySelectorAll<HTMLElement>('.sl-screen').forEach(el => { el.innerHTML = SCREEN_OFF; });
    paint();
  });

  reset();
}
