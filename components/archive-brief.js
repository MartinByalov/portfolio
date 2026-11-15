// Archive brief (lesson 3.3, section 3). The same folder (trip_files), four goals: a backup, free
// disk space, sending by e-mail, a flash drive for a friend without an archiver. For each case the
// learner turns five settings on or off (password, SFX, test, delete originals, parts of up to 5 MB)
// and presses the action of the case. The package box shows the name, size and parts live; the
// verdict is one short line per requirement. Sizes are estimated from the real file sizes in
// archive-data.js (RAR, Normal), so the estimate is not a measurement.

import { TOTAL, FILES, fmtMB, esc } from './archive-data.js';

const MB = 1000000;
const SFX_BYTES = 220000;
const CAP = 5;

const SWITCHES = [
  ['password', 'fa-lock', 'Парола'],
  ['sfx', 'fa-box-open', 'SFX (.exe)'],
  ['test', 'fa-stethoscope', 'Test на архива'],
  ['del', 'fa-trash-can', 'Изтрий оригиналите'],
  ['split', 'fa-scissors', 'Части до 5 MB']
];

export function estimate(cfg) {
  let total = 0;
  FILES.forEach(f => { let b = f.z6; if (f.z6 / f.size < 0.5) b *= 0.92; total += b + 1000; });
  if (cfg.sfx) total += SFX_BYTES;
  const parts = cfg.split ? Math.max(1, Math.ceil(total / (CAP * MB))) : 1;
  return { total, parts, freed: cfg.del ? TOTAL - total : 0 };
}

export const CASES = [
  { id: 'backup', tab: 'Резервно копие', action: 'Запиши копието',
    goal: 'Лаптопът отива на сервиз. Направете резервно копие на папката.',
    ok: 'Тествано копие, а оригиналите са цели.',
    checks: [
      { label: 'Архивът е тестван', pass: c => c.test, why: () => 'Непроверено копие може да не се отвори.' },
      { label: 'Оригиналите остават', pass: c => !c.del, why: () => 'С изтрити оригинали копието е единствено.' }
    ] },
  { id: 'space', tab: 'Свободно място', action: 'Освободи място', fault: true,
    goal: 'Дискът е пълен. Освободете поне 2,8 MB от тази папка.',
    ok: e => `Освободени ${fmtMB(e.freed)}, почти всичко от текста и картата.`,
    checks: [
      { label: 'Оригиналите се изтриват', pass: c => c.del, why: () => 'Иначе място не се освобождава.' },
      { label: 'Test преди изтриването', pass: c => c.test, why: () => 'Без Test повреден архив значи загуба.' }
    ] },
  { id: 'mail', tab: 'По имейл', action: 'Изпрати', receiver: 'mail',
    goal: 'Изпратете папката по имейл. Пощата приема до 5 MB на писмо, а приятелят има WinRAR.',
    ok: e => `${e.parts} писма до 5 MB, с парола и без .exe.`,
    checks: [
      { label: 'Част до 5 MB', pass: c => c.split, why: (c, e) => `${fmtMB(e.total)} не се побират в едно писмо.` },
      { label: 'Има парола', pass: c => c.password, why: () => 'Документите са лични.' },
      { label: 'Не е SFX', pass: c => !c.sfx, why: () => 'Пощата блокира .exe файлове.' }
    ] },
  { id: 'flash', tab: 'На флашка', action: 'Дай на приятеля',
    goal: 'Занесете папката на приятел на флашка. Той няма архиватор, а документите са лични.',
    ok: 'Приятелят щраква .exe, въвежда паролата и файловете са там.',
    checks: [
      { label: 'Има SFX', pass: c => c.sfx, why: () => 'Без архиватор не може да го отвори.' },
      { label: 'Има парола', pass: c => c.password, why: () => 'Който намери флашката, ще ги прочете.' },
      { label: 'Един файл', pass: c => !c.split, why: () => 'На флашка е нужен един файл.' },
      { label: 'Оригиналите остават', pass: c => !c.del, why: () => 'Не ги трийте, докато файлът не е у приятеля.' }
    ] }
];

const EXTRACT = [
  { id: 'files', label: 'Extract files...', tone: 'neutral', text: 'Работи, ако избере нова папка.' },
  { id: 'here', label: 'Extract Here', tone: 'bad', text: 'Файловете се смесват с чуждите в папката.' },
  { id: 'folder', label: 'Extract to trip_files\\', tone: 'good', text: 'Отделна папка: нищо не се смесва.' }
];

const newCfg = () => ({ password: false, sfx: false, test: false, del: false, split: false });

export function render(comp) {
  const id = comp.id || 'archive-brief';
  return `
    <section id="${esc(id)}" class="component il-card ab-card">
      <h3>${esc(comp.title || '')}</h3>
      ${comp.lead ? `<p class="pil-desc">${esc(comp.lead)}</p>` : ''}
      <div class="ab-tabs" role="tablist"></div>
      <div class="ab-stage"></div>
      <p class="ab-score"></p>
    </section>`;
}

export function init(comp) {
  const root = document.getElementById(comp.id || 'archive-brief');
  if (!root) return;
  const tabsEl = root.querySelector('.ab-tabs');
  const stage = root.querySelector('.ab-stage');
  const scoreEl = root.querySelector('.ab-score');
  let cur = 0, st;

  function reset() {
    st = CASES.map(() => ({ cfg: newCfg(), attempts: 0, result: null, solved: false, extract: null }));
    cur = 0; paint();
  }

  const names = (cfg, n) => n === 1 ? [`trip_files.${cfg.sfx ? 'exe' : 'rar'}`] : Array.from({ length: n }, (_, i) => `trip_files.part${i + 1}.rar`);

  function paint() {
    const focusKey = document.activeElement && root.contains(document.activeElement) ? document.activeElement.getAttribute('data-k') : null;
    const c = CASES[cur], s = st[cur], cfg = s.cfg, e = estimate(cfg), file = names(cfg, e.parts);
    tabsEl.innerHTML = CASES.map((x, i) => `<button type="button" role="tab" class="ab-tab${i === cur ? ' on' : ''}${st[i].solved ? ' is-done' : ''}" data-k="tab:${i}" data-tab="${i}" aria-selected="${i === cur}"><span class="ab-tab-ico" aria-hidden="true">${st[i].solved ? '<i class="fas fa-check"></i>' : i + 1}</span>${esc(x.tab)}</button>`).join('');
    stage.innerHTML = `
      <div class="ab-goal"><i class="fas fa-bullseye" aria-hidden="true"></i><span>${esc(c.goal)}</span></div>
      <div class="ab-grid">
        <div class="ab-switches" role="group" aria-label="Настройки на архива">${SWITCHES.map(([k, ic, l]) => `
          <label class="ab-sw${cfg[k] ? ' on' : ''}"><input type="checkbox" data-k="o:${k}" ${cfg[k] ? 'checked' : ''}><i class="fas ${ic}" aria-hidden="true"></i><span class="ab-sw-label">${esc(l)}</span><span class="ab-track" aria-hidden="true"></span></label>`).join('')}
        </div>
        <div class="ab-box" aria-live="polite">
          <i class="fas ${cfg.sfx ? 'fa-box-open' : 'fa-file-zipper'}" aria-hidden="true"></i>
          <div><strong>${esc(file[0])}</strong>${e.parts > 1 ? `<small> + още ${e.parts - 1}</small>` : ''}<span class="ab-box-size">${fmtMB(e.total)} · ${e.parts === 1 ? '1 файл' : e.parts + ' части'}</span></div>
        </div>
      </div>
      <div class="ab-act"><button type="button" class="pc-btn primary ab-go" data-k="go">${esc(c.action)}</button><button type="button" class="pc-btn ab-reset" data-k="reset">Нов опит</button></div>
      <div class="ab-result" aria-live="polite">${resultHtml(c, s)}</div>`;
    const solved = st.filter(x => x.solved).length;
    scoreEl.innerHTML = solved ? `Решени случаи: <strong>${solved} от ${CASES.length}</strong>` : '';
    if (focusKey) { const el = root.querySelector(`[data-k="${focusKey}"]`); if (el) el.focus(); }
  }

  function resultHtml(c, s) {
    const r = s.result;
    if (!r) return '';
    if (r.kind === 'testfail') return '<div class="pil-feedback bad"><strong>Test откри грешка.</strong> Оригиналите са запазени. Опитайте пак.</div>';
    if (r.kind === 'loss') return '<div class="pil-feedback bad"><strong>Данните са загубени.</strong> Архивът е повреден, а оригиналите са изтрити.</div>';
    if (r.kind === 'silent') return '<div class="pil-feedback bad"><strong>Архивът е повреден, а не го знаете.</strong> Няма Test.</div>';
    let html = `<ul class="ab-checklist">${r.checks.map(x => `<li class="${x.ok ? 'is-ok' : 'is-bad'}"><i class="fas ${x.ok ? 'fa-check' : 'fa-xmark'}" aria-hidden="true"></i><span><strong>${esc(x.label)}</strong>${x.ok ? '' : `<small>${esc(x.why)}</small>`}</span></li>`).join('')}</ul>`;
    if (r.solved) {
      html += `<div class="pil-feedback ok"><strong>Решено.</strong> ${esc(typeof c.ok === 'function' ? c.ok(r.e) : c.ok)}</div>`;
      if (c.receiver === 'mail') {
        const x = EXTRACT.find(o => o.id === s.extract);
        html += `<div class="ab-recv"><span class="hr-q-label">Приятелят извлича с:</span><span class="ab-recv-opts" role="group" aria-label="Команда за разархивиране">${EXTRACT.map(o => `<button type="button" class="pc-chip ab-x${s.extract === o.id ? ' on' : ''}" data-k="x:${o.id}" aria-pressed="${s.extract === o.id}">${esc(o.label)}</button>`).join('')}</span>${x ? `<span class="ab-recv-res ${x.tone === 'good' ? 'l31-ok' : x.tone === 'bad' ? 'l31-no' : ''}">${esc(x.text)}</span>` : ''}</div>`;
      }
    } else {
      html += '<div class="pil-feedback bad"><strong>Целта още не е постигната.</strong></div>';
    }
    return html;
  }

  function attempt() {
    const c = CASES[cur], s = st[cur], cfg = s.cfg, e = estimate(cfg);
    if (c.fault && s.attempts === 0) {
      s.attempts++;
      s.result = { kind: cfg.test ? 'testfail' : cfg.del ? 'loss' : 'silent', e };
      paint(); return;
    }
    s.attempts++;
    const checks = c.checks.map(ch => { const ok = !!ch.pass(cfg, e); return { label: ch.label, ok, why: ok ? '' : ch.why(cfg, e) }; });
    const solved = checks.every(x => x.ok);
    s.result = { kind: 'ok', e, checks, solved };
    if (solved) s.solved = true;
    paint();
  }

  root.addEventListener('click', e => {
    const tab = e.target.closest('.ab-tab');
    if (tab) { cur = Number(tab.dataset.tab); paint(); return; }
    if (e.target.closest('.ab-reset')) { reset(); return; }
    if (e.target.closest('.ab-go')) { attempt(); return; }
    const x = e.target.closest('.ab-x');
    if (x) { st[cur].extract = x.dataset.k.split(':')[1]; paint(); }
  });
  root.addEventListener('change', e => {
    const input = e.target.closest('input[data-k^="o:"]');
    if (!input) return;
    const s = st[cur];
    s.cfg[input.dataset.k.split(':')[1]] = input.checked;
    s.result = null;
    paint();
  });

  reset();
}
