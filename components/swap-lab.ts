// Swap lab (lesson 3.1, section 6): swap memory modules and toggle Safe Mode across PC A/B to isolate hardware vs software faults

function esc(s: unknown) {
  return String(s == null ? '' : s).replace(/[&<>"']/g, ch => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  }[ch as '&' | '<' | '>' | '"' | "'"]));
}

export function render(comp: ComponentData) {
  const id = comp.id || 'swap-lab';
  const cases = comp.cases || [];
  const pc = (k: any, label: string) => `
    <div class="sl-pc" data-pc="${k}">
      <div class="sl-pc-title">${label}</div>
      <div class="sl-screen" aria-live="polite"><span>Изключен</span></div>
      <dl class="sl-spec">
        <div><dt>RAM</dt><dd><span class="sl-ram" data-pc="${k}"></span></dd></div>
        <div><dt>Режим</dt><dd class="sl-mode-val" data-pc="${k}">нормален</dd></div>
      </dl>
    </div>`;
  return `
    <section id="${esc(id)}" class="component il-card sl-card">
      <h3>${esc(comp.title || '')}</h3>
      ${comp.lead ? `<p class="pil-desc">${esc(comp.lead)}</p>` : ''}
      <div class="sl-cases" role="tablist">${cases.map((c: any, i: number) => `<button type="button" role="tab" class="sl-case${i === 0 ? ' on' : ''}" data-i="${i}" aria-selected="${i === 0}">${esc(c.label)}<span class="sl-case-state"></span></button>`).join('')}</div>
      <p class="sl-symptom"></p>
      <div class="sl-bench">
        ${pc('A', esc(comp.machineA || 'Компютър А'))}
        <div class="sl-controls">
          <button type="button" class="pc-btn sl-swap"><i class="fas fa-right-left" aria-hidden="true"></i> Размени RAM</button>
          <button type="button" class="pc-btn sl-safe" aria-pressed="false"><i class="fas fa-shield" aria-hidden="true"></i> Safe Mode на А</button>
          <button type="button" class="pc-btn primary sl-run"><i class="fas fa-play" aria-hidden="true"></i> Стартирай</button>
        </div>
        ${pc('B', esc(comp.machineB || 'Компютър Б'))}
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
    root.querySelectorAll<HTMLElement>('.sl-screen').forEach(el => { el.className = 'sl-screen'; el.innerHTML = '<span>Изключен</span>'; });
    symptom.textContent = cases[ci].symptom;
    paint();
  }

  function paint() {
    root.querySelector<HTMLElement>('.sl-ram[data-pc="A"]')!.textContent = `модул ${s.ramInA === 'A' ? 'А' : 'Б'}`;
    root.querySelector<HTMLElement>('.sl-ram[data-pc="B"]')!.textContent = `модул ${s.ramInA === 'A' ? 'Б' : 'А'}`;
    root.querySelector<HTMLElement>('.sl-ram[data-pc="A"]')!.classList.toggle('is-moved', s.ramInA !== 'A');
    root.querySelector<HTMLElement>('.sl-ram[data-pc="B"]')!.classList.toggle('is-moved', s.ramInA !== 'A');
    const safe = s.mode === 'safe';
    const safeBtn = root.querySelector<HTMLElement>('.sl-safe')!;
    safeBtn.classList.toggle('is-on', safe);
    safeBtn.setAttribute('aria-pressed', String(safe));
    root.querySelector<HTMLElement>('.sl-mode-val[data-pc="A"]')!.textContent = safe ? 'Safe Mode' : 'нормален';
    root.querySelector<HTMLElement>('.sl-mode-val[data-pc="A"]')!.classList.toggle('is-moved', safe);
    root.querySelectorAll<HTMLElement>('.sl-case').forEach((b, i) => {
      b.classList.toggle('on', i === ci);
      b.setAttribute('aria-selected', String(i === ci));
      b.querySelector<HTMLElement>('.sl-case-state')!.textContent = solved[i] ? ' ✓' : '';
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
      el.className = 'sl-screen ' + (ok ? 'is-ok' : 'is-bad');
      el.innerHTML = ok ? '<i class="fas fa-circle-check" aria-hidden="true"></i><span>Програмата работи</span>'
        : '<i class="fas fa-triangle-exclamation" aria-hidden="true"></i><span>Програмата спря да работи</span>';
    });
    const setup = `${s.mode === 'safe' ? 'Компютър А в Safe Mode' : 'Нормален режим'}, ${s.ramInA === 'A' ? 'оригинална конфигурация на RAM' : 'разменени RAM модули между А и Б'}`;
    const key = setup;
    if (!s.runs.includes(key)) {
      s.runs.push(key);
      tbody.insertAdjacentHTML('beforeend', `<tr><td>${s.runs.length}. ${esc(setup)}</td><td class="${a ? 'l31-ok' : 'l31-no'}">${a ? 'работи нормално' : 'спира с грешка'}</td><td class="${b ? 'l31-ok' : 'l31-no'}">${b ? 'работи нормално' : 'спира с грешка'}</td></tr>`);
    }
    if (s.ramInA !== 'A') s.swapped = true;
    if (s.mode === 'safe') s.safeTried = true;
    journal.hidden = false;
    verdict.hidden = false;
  }

  function judge(v: any) {
    const c = cases[ci];
    const ok = v === c.cause;
    let missing = '';
    if (!s.swapped && !s.safeTried) {
      fb.className = 'pil-feedback sl-feedback bad';
      fb.innerHTML = '<strong>Все още няма достатъчно диагностични данни.</strong> До момента само стартирахте програмата в началното състояние. Направете експеримент - разменете RAM паметта или пуснете Компютър А в Safe Mode, за да изолирате причината.';
      return;
    }
    if (ok && c.cause === 'hardware' && !s.swapped) missing = ' Посочихте верния тип проблем, но за да го докажете категорично, разменете RAM модулите и стартирайте системите.';
    else if (ok && c.cause === 'software' && !s.safeTried) missing = ' Посочихте верния тип проблем, но за да го докажете категорично, тествайте Компютър А в Safe Mode.';
    if (ok && !missing) solved[ci] = true;
    fb.className = 'pil-feedback sl-feedback ' + (ok && !missing ? 'ok' : 'bad');
    fb.innerHTML = `<strong>${ok ? 'Правилна диагноза!' : 'Неточна диагноза.'}</strong> ${ok ? esc(c.explain) : 'Анализирайте таблицата с опитите: дали проблемът се премества върху другия компютър заедно с RAM паметта (хардуерен дефект), или изчезва при стартиране в Safe Mode на същия компютър (софтуерен конфликт)?'}${esc(missing)}`;
    paint();
  }

  root.addEventListener('click', e => {
    const c = (e.target as Element).closest<HTMLElement>('.sl-case');
    if (c) { ci = Number(c.dataset.i); reset(); return; }
    if ((e.target as Element).closest<HTMLElement>('.sl-swap')) { s.ramInA = s.ramInA === 'A' ? 'B' : 'A'; paint(); return; }
    if ((e.target as Element).closest<HTMLElement>('.sl-safe')) { s.mode = s.mode === 'safe' ? 'normal' : 'safe'; paint(); return; }
    if ((e.target as Element).closest<HTMLElement>('.sl-run')) { run(); return; }
    const v = (e.target as Element).closest<HTMLElement>('.sl-v');
    if (v) {
      root.querySelectorAll<HTMLElement>('.sl-v').forEach(b => { b.classList.toggle('on', b === v); b.setAttribute('aria-pressed', String(b === v)); });
      judge(v.dataset.v);
    }
  });

  reset();
}
