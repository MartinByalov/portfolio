// Tutorial builder (lesson 3.2, section 4): assemble a Word drop-cap tutorial and run peer debug feedback (Pass/Stuck); contract { id, title, lead }

function esc(s: unknown) {
  return String(s == null ? '' : s).replace(/[&<>"']/g, ch => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  }[ch as '&' | '<' | '>' | '"' | "'"]));
}

const SLOTS = [
  { id: 'goal', label: 'Цел', options: [
    { id: 'g1', text: 'Първата буква на абзаца става голяма и заема няколко реда.' },
    { id: 'g2', text: 'Ще направим текста по-красив.' }] },
  { id: 'program', label: 'Програма и версия', options: [
    { id: 'p1', text: 'Word за компютър (Microsoft 365, 2021, 2019 или 2016). В Word за уеб буквица няма.' },
    { id: 'p2', text: 'Word.' },
    { id: 'p0', text: 'без посочена програма' }] },
  { id: 'picture', label: 'Изображение', options: [
    { id: 'i1', text: 'Снимка на менюто Drop Cap с избрано Dropped.' },
    { id: 'i0', text: 'без изображение' }] },
  { id: 'check', label: 'Проверка', options: [
    { id: 'c1', text: 'Първата буква е голяма, а текстът я обтича отдясно.' },
    { id: 'c2', text: 'Готово!' }] }
];

const STEPS = [
  { id: 's1', text: 'Щракнете в първия абзац.' },
  { id: 's2', text: 'Отворете раздела Insert (Вмъкване).' },
  { id: 's3', text: 'В групата Text натиснете Drop Cap (Буквица).' },
  { id: 's4', text: 'Изберете Dropped (В текста).' },
  { id: 'x1', text: 'Направете буквицата.' },
  { id: 'x2', text: 'Отворете раздела Design.' },
  { id: 'x3', text: 'Маркирайте целия документ.' }
];

const REASONS = [
  ['missing', 'Липсва стъпка преди тази'],
  ['vague', 'Неясно какво да направя'],
  ['order', 'Грешен ред'],
  ['button', 'Не намирам бутона'],
  ['version', 'Друга програма или версия']
];

export function render(comp: ComponentData) {
  const id = comp.id || 'tutorial-builder';
  return `
    <section id="${esc(id)}" class="component il-card tb-card">
      <h3>${esc(comp.title || '')}</h3>
      ${comp.lead ? `<p class="pil-desc">${esc(comp.lead)}</p>` : ''}
      <div class="tb-modes" role="tablist">
        <button type="button" role="tab" class="tb-mode on" data-mode="build" aria-selected="true"><i class="fas fa-puzzle-piece" aria-hidden="true"></i> 1. Съставяне на самоучителя</button>
        <button type="button" role="tab" class="tb-mode" data-mode="debug" aria-selected="false"><i class="fas fa-user-check" aria-hidden="true"></i> 2. Тестване от съученик</button>
        <button type="button" role="tab" class="tb-mode" data-mode="report" aria-selected="false"><i class="fas fa-clipboard-list" aria-hidden="true"></i> 3. Резултат и подобряване</button>
      </div>
      <div class="tb-stage"></div>
      <div class="pil-feedback tb-feedback" aria-live="polite"></div>
    </section>`;
}

export function init(comp: ComponentData) {
  const root = document.getElementById(comp.id || 'tutorial-builder')!;
  if (!root) return;
  const stage = root.querySelector<HTMLElement>('.tb-stage')!;
  const fb = root.querySelector<HTMLElement>('.tb-feedback')!;
  const s: { mode: string; pick: any; steps: any[]; marks: any; rounds: number; final?: string | null } = { mode: 'build', pick: {}, steps: [], marks: {}, rounds: 0 };

  const opt = (slot: any, oid: any) => (SLOTS.find(x => x.id === slot)!.options.find(o => o.id === oid) || {}).text;
  const stepText = (sid: any) => STEPS.find(x => x.id === sid)!.text;

  function setMode(m: any) {
    s.mode = m;
    root.querySelectorAll<HTMLElement>('.tb-mode').forEach(b => { const on = b.dataset.mode === m; b.classList.toggle('on', on); b.setAttribute('aria-selected', String(on)); });
    fb.className = 'pil-feedback tb-feedback'; fb.innerHTML = '';
    paint();
  }

  function tutorialHtml(withMarks: any) {
    const goal = opt('goal', s.pick.goal), prog = opt('program', s.pick.program), pic = opt('picture', s.pick.picture), chk = opt('check', s.pick.check);
    return `<div class="tb-doc">
      <div class="os-window-titlebar light"><i class="fas fa-book-open" aria-hidden="true"></i><span>Самоучител: буквица в Word</span></div>
      <div class="tb-doc-body">
        <p><span class="tb-tag">Цел</span> ${goal ? esc(goal) : '<span class="l31-muted">-</span>'}</p>
        <p><span class="tb-tag">Програма</span> ${prog && s.pick.program !== 'p0' ? esc(prog) : '<span class="l31-muted">не е посочена</span>'}</p>
        <ol class="tb-doc-steps">${s.steps.map((sid, i) => {
          const m = s.marks[i];
          return `<li class="tb-doc-step${m ? (m.ok ? ' is-ok' : ' is-stuck') : ''}" data-i="${i}"><span class="tb-doc-text">${esc(stepText(sid))}</span>${withMarks ? markControls(i, m) : (m && !m.ok ? `<span class="tb-why">${esc((REASONS.find(r => r[0] === m.reason) || [, 'заседнах'])[1])}</span>` : '')}</li>`;
        }).join('') || '<li class="l31-muted">няма стъпки</li>'}</ol>
        <p><span class="tb-tag">Изображение</span> ${pic && s.pick.picture !== 'i0' ? `<span class="tb-img"><i class="fas fa-image" aria-hidden="true"></i> ${esc(pic)}</span>` : '<span class="l31-muted">няма</span>'}</p>
        <p><span class="tb-tag">Проверка</span> ${chk ? esc(chk) : '<span class="l31-muted">-</span>'}</p>
      </div></div>`;
  }

  function markControls(i: number, m: any) {
    return `<span class="tb-mark">
      <button type="button" class="pc-chip tb-ok" data-i="${i}" aria-pressed="${!!(m && m.ok)}">Стана</button>
      <button type="button" class="pc-chip tb-stuck" data-i="${i}" aria-pressed="${!!(m && !m.ok)}">Заседнах</button>
      ${m && !m.ok ? `<span class="tb-reasons">${REASONS.map(([k, l]) => `<button type="button" class="pc-chip tb-reason" data-i="${i}" data-r="${k}" aria-pressed="${m.reason === k}">${esc(l)}</button>`).join('')}</span>` : ''}
    </span>`;
  }

  function paintBuild() {
    const picked = new Set(s.steps);
    stage.innerHTML = `<div class="tb-build">
      <div class="tb-slots">${SLOTS.map(slotHtml).join('')}</div>
      <div class="tb-steps">
        <div class="tb-slot"><p class="hr-q-label">Възможни стъпки</p>
          <div class="tb-pool">${STEPS.map(st => `<button type="button" class="tb-step-btn${picked.has(st.id) ? ' is-used' : ''}" data-s="${st.id}" ${picked.has(st.id) ? 'disabled' : ''}><i class="fas fa-plus" aria-hidden="true"></i> ${esc(st.text)}</button>`).join('')}</div></div>
        <div class="tb-slot"><p class="hr-q-label">Стъпките на вашия самоучител, по ред</p>
          <ol class="tb-chosen">${s.steps.map((sid, i) => `<li data-i="${i}"><span class="tb-chosen-n">${i + 1}</span><span class="tb-chosen-text">${esc(stepText(sid))}</span>
            <span class="hr-move"><button type="button" class="hr-up tb-up" data-i="${i}" aria-label="По-нагоре" ${i === 0 ? 'disabled' : ''}><i class="fas fa-chevron-up" aria-hidden="true"></i></button><button type="button" class="hr-down tb-down" data-i="${i}" aria-label="По-надолу" ${i === s.steps.length - 1 ? 'disabled' : ''}><i class="fas fa-chevron-down" aria-hidden="true"></i></button><button type="button" class="tb-remove" data-i="${i}" aria-label="Премахни стъпката"><i class="fas fa-xmark" aria-hidden="true"></i></button></span></li>`).join('') || '<li class="l31-muted tb-empty">Натиснете стъпка отляво, за да я добавите.</li>'}</ol></div>
      </div>
    </div>
    <div class="l31-actions"><button type="button" class="pc-btn primary tb-to-debug" ${ready() ? '' : 'disabled'}><i class="fas fa-user-check" aria-hidden="true"></i> Готово - предай за тест на съученик</button>${ready() ? '' : '<span class="l31-muted tb-why">Изберете цел, програма и версия, проверка и добавете поне една стъпка.</span>'}</div>`;
  }

  function slotHtml(slot: any) {
    return `<div class="tb-slot"><p class="hr-q-label">${esc(slot.label)}</p><div class="tb-options">${slot.options.map((o: any) => `<button type="button" class="tb-opt" data-slot="${slot.id}" data-o="${o.id}" aria-pressed="${s.pick[slot.id] === o.id}">${esc(o.text)}</button>`).join('')}</div></div>`;
  }

  const ready = () => s.pick.goal && s.pick.program && s.pick.check && s.steps.length > 0;

  function paintDebug() {
    if (!ready()) { stage.innerHTML = '<p class="l31-muted tb-note">Първо съставете самоучителя в стъпка 1.</p>'; return; }
    stage.innerHTML = `<div class="tb-swap"><i class="fas fa-right-left" aria-hidden="true"></i><div><strong>Режим на тестване от съученик:</strong> Отворете нов документ в Word, напишете кратък абзац и изпълнете инструкциите по-долу буквално, без да питате автора. За всяка стъпка отбележете „Стана“ или „Заседнах“ (заедно с причината).</div></div>
      ${tutorialHtml(true)}
      <div class="tb-final"><p class="hr-q-label">Крайна проверка: полученият резултат отговаря ли на описанието в полето „Проверка“?</p>
        <div class="pc-chips"><button type="button" class="pc-chip tb-final-btn" data-v="yes" aria-pressed="${s.final === 'yes'}">Да</button><button type="button" class="pc-chip tb-final-btn" data-v="no" aria-pressed="${s.final === 'no'}">Не</button></div></div>
      <div class="l31-actions"><button type="button" class="pc-btn primary tb-to-report" ${allMarked() && s.final ? '' : 'disabled'}>Покажи отчета на автора</button></div>`;
  }

  const allMarked = () => s.steps.every((_, i) => s.marks[i] && (s.marks[i].ok || s.marks[i].reason));

  function paintReport() {
    if (!ready() || !allMarked() || !s.final) { stage.innerHTML = '<p class="l31-muted tb-note">Тук ще се появи отчетът веднага след като вашият съученик тества инструкциите.</p>'; return; }
    const stuck = s.steps.map((sid, i) => ({ i, sid, m: s.marks[i] })).filter(x => !x.m.ok);
    const good = !stuck.length && s.final === 'yes';
    const hints = [];
    if (s.pick.program !== 'p1') hints.push('Версията на програмата не е уточнена: командата за буквица (Drop Cap) е налична в настолната версия на Word, но липсва в Word за уеб.');
    if (s.pick.picture === 'i0') hints.push('Добавянето на екранна снимка улеснява потребителя да открие точната икона в лентата.');
    if (s.pick.goal === 'g2' || s.pick.check === 'c2') hints.push('Формулировката на целта или проверката е твърде обща - потребителят трябва да знае точно как изглежда крайният резултат.');
    stage.innerHTML = `${tutorialHtml(false)}
      <ul class="tb-report">${stuck.length ? stuck.map(x => `<li class="l31-no">Стъпка ${x.i + 1} („${esc(stepText(x.sid))}“): ${esc((REASONS.find(r => r[0] === x.m.reason) || [, ''])[1])}</li>`).join('') : '<li class="l31-ok">Всички стъпки бяха изпълнени успешно!</li>'}
      ${s.final === 'no' ? '<li class="l31-no">Крайният резултат в документа не съвпада с очаквания вид в „Проверка“.</li>' : ''}
      ${hints.map(h => `<li class="l31-muted">${esc(h)}</li>`).join('')}</ul>
      <div class="l31-actions"><button type="button" class="pc-btn tb-fix"><i class="fas fa-wrench" aria-hidden="true"></i> Редактирай самоучителя</button></div>`;
    fb.className = 'pil-feedback tb-feedback ' + (good ? 'ok' : 'bad');
    fb.innerHTML = good
      ? `<strong>Самоучителят е ясен, точен и пълен${s.rounds > 1 ? ` (успешно тестван при опит №${s.rounds})` : ''}!</strong> Вашият съученик успя да приложи буквица самостоятелно по вашите инструкции.`
      : '<strong>Открити са неточности в инструкциите.</strong> Прегледайте на кои стъпки се е затруднил вашият съученик, коригирайте реда или липсващите действия и тествайте отново.';
  }

  function paint() {
    if (s.mode === 'build') paintBuild();
    else if (s.mode === 'debug') paintDebug();
    else paintReport();
  }

  function refocus(sel: any) { const el = sel && stage.querySelector<HTMLButtonElement>(sel); if (el && !el.disabled) el.focus(); }

  root.addEventListener('click', e => {
    const m = (e.target as Element).closest<HTMLElement>('.tb-mode');
    if (m) { setMode(m.dataset.mode); return; }
    const o = (e.target as Element).closest<HTMLElement>('.tb-opt');
    if (o) { s.pick[o.dataset.slot!] = o.dataset.o; paint(); refocus(`.tb-opt[data-o="${o.dataset.o}"]`); return; }
    const sb = (e.target as Element).closest<HTMLElement>('.tb-step-btn');
    if (sb) { s.steps.push(sb.dataset.s); s.marks = {}; paint(); refocus('.tb-step-btn:not([disabled])'); return; }
    const up = (e.target as Element).closest<HTMLElement>('.tb-up'), dn = (e.target as Element).closest<HTMLElement>('.tb-down');
    if (up || dn) { const i = Number((up || dn)!.dataset.i), j = up ? i - 1 : i + 1; [s.steps[i], s.steps[j]] = [s.steps[j], s.steps[i]]; s.marks = {}; paint(); refocus(`.tb-chosen li[data-i="${j}"] ${up ? '.tb-up' : '.tb-down'}`); return; }
    const rm = (e.target as Element).closest<HTMLElement>('.tb-remove');
    if (rm) { s.steps.splice(Number(rm.dataset.i), 1); s.marks = {}; paint(); return; }
    if ((e.target as Element).closest<HTMLElement>('.tb-to-debug')) { s.marks = {}; s.final = null; s.rounds++; setMode('debug'); return; }
    const ok = (e.target as Element).closest<HTMLElement>('.tb-ok');
    if (ok) { s.marks[ok.dataset.i!] = { ok: true }; paint(); refocus(`.tb-ok[data-i="${ok.dataset.i}"]`); return; }
    const st = (e.target as Element).closest<HTMLElement>('.tb-stuck');
    if (st) { s.marks[st.dataset.i!] = { ok: false, reason: null }; paint(); refocus(`.tb-reason[data-i="${st.dataset.i}"]`); return; }
    const rs = (e.target as Element).closest<HTMLElement>('.tb-reason');
    if (rs) { s.marks[rs.dataset.i!] = { ok: false, reason: rs.dataset.r }; paint(); refocus(`.tb-reason[data-i="${rs.dataset.i}"][data-r="${rs.dataset.r}"]`); return; }
    const fin = (e.target as Element).closest<HTMLElement>('.tb-final-btn');
    if (fin) { s.final = fin.dataset.v; paint(); refocus(`.tb-final-btn[data-v="${fin.dataset.v}"]`); return; }
    if ((e.target as Element).closest<HTMLElement>('.tb-to-report')) { setMode('report'); return; }
    if ((e.target as Element).closest<HTMLElement>('.tb-fix')) { setMode('build'); }
  });

  paint();
}
