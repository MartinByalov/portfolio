// Archive brief (lesson 3.3, section 3): configure 5 archive flags for 4 scenarios with live size estimates from archive-data.js

import { TOTAL, FILES, fmtMB, esc, bar, rich } from './archive-data.js';

const MB = 1000000;
const SFX_BYTES = 220000;
const CAP = 5;

const SWITCHES = [
  ['password', 'fa-lock', 'Защита с парола (Set password)'],
  ['sfx', 'fa-box-open', 'Саморазархивиращ се архив (SFX .exe)'],
  ['test', 'fa-stethoscope', 'Проверка за грешки (Test archived files)'],
  ['del', 'fa-trash-can', 'Изтриване на оригиналите след архивиране'],
  ['split', 'fa-scissors', 'Разделяне на томове до 5 MB (Split to volumes)']
];

export function estimate(cfg: any) {
  let total = 0;
  FILES.forEach(f => { let b = f.z6; if (f.z6 / f.size < 0.5) b *= 0.92; total += b + 1000; });
  if (cfg.sfx) total += SFX_BYTES;
  const parts = cfg.split ? Math.max(1, Math.ceil(total / (CAP * MB))) : 1;
  return { total, parts, freed: cfg.del ? TOTAL - total : 0 };
}

export const CASES = [
  { id: 'backup', tab: 'Резервно копие', action: 'Създай резервно копие',
    goal: 'Предстои да оставите лаптопа си в сервиз за профилактика. Преди това направете архивно копие на папката trip_files и запазете оригиналните файлове.',
    ok: 'Архивът е проверен за грешки с Test, а оригиналните файлове са запазени.',
    checks: [
      { label: 'Включена проверка на архива (Test)', pass: (c: any) => c.test, why: () => 'Без проверка рискувате да разчитате на архив, който е повреден при записа.' },
      { label: 'Оригиналните файлове не се изтриват', pass: (c: any) => !c.del, why: () => 'Ако изтриете оригиналите, губите второто копие и оставате само с един файл.' }
    ] },
  { id: 'space', tab: 'Свободно място', action: 'Архивирай и освободи място', fault: true,
    goal: 'Дискът е почти пълен. Освободете поне 2,8 MB дисково пространство от папка trip_files, без риск от загуба на данни.',
    ok: (e: any) => `Освободихте ${fmtMB(e.freed)} дисково пространство след успешна проверка на архива!`,
    checks: [
      { label: 'Изтриване на оригиналите след архивиране', pass: (c: any) => c.del, why: () => 'Ако оставите и оригиналите, и архива на същия диск, заетото място се увеличава, вместо да намалее.' },
      { label: 'Задължителен Test преди изтриване', pass: (c: any) => c.test, why: () => 'Изтриването на оригиналите без предварителна проверка (Test) води до невъзвратима загуба при грешка в записа.' }
    ] },
  { id: 'mail', tab: 'По имейл', action: 'Подготви за изпращане', receiver: 'mail',
    goal: 'Изпратете папката с лични документи по електронна поща. Пощенският сървър допуска прикачени файлове до 5 MB на писмо, а получателят разполага с WinRAR.',
    ok: (e: any) => `Архивът е разделен на ${e.parts} тома до 5 MB, защитен е с парола и не е във формат .exe.`,
    checks: [
      { label: 'Разделяне на части (томове) до 5 MB', pass: (c: any) => c.split, why: (c: any, e: any) => `Целият архив (${fmtMB(e.total)}) надхвърля лимита от 5 MB за едно писмо.` },
      { label: 'Защита с парола', pass: (c: any) => c.password, why: () => 'Папката съдържа лични данни и трябва да бъде защитена при пренос през интернет.' },
      { label: 'Стандартен архив (без SFX .exe)', pass: (c: any) => !c.sfx, why: () => 'Пощенските сървъри блокират изпълними файлове (.exe) от съображения за сигурност.' }
    ] },
  { id: 'flash', tab: 'На флаш памет', action: 'Запиши на флашката',
    goal: 'Предайте папката с лични документи на флаш памет на съученик, който няма инсталирана архивираща програма на своя компютър.',
    ok: 'Съученикът ви стартира саморазархивиращия се .exe файл, въвежда паролата и извлича файловете без нужда от WinRAR.',
    checks: [
      { label: 'Саморазархивиращ се архив (SFX .exe)', pass: (c: any) => c.sfx, why: () => 'Получателят няма архивираща програма - SFX архивът се разархивира сам при стартиране.' },
      { label: 'Защита с парола', pass: (c: any) => c.password, why: () => 'При изгубване на флаш паметта паролата защитава личните документи от чужд достъп.' },
      { label: 'Един общ файл (без разделяне на части)', pass: (c: any) => !c.split, why: () => 'На флаш паметта има достатъчно място и един общ файл е много по-удобен за пренасяне.' },
      { label: 'Оригиналните файлове остават на компютъра', pass: (c: any) => !c.del, why: () => 'Не бива да изтривате своите оригинали, само защото предавате копие на друг човек.' }
    ] }
];

const EXTRACT = [
  { id: 'files', label: 'Extract files...', tone: 'neutral', text: 'Отваря прозорец за избор на папка и настройки - удобно е, стига потребителят да избере нова папка.' },
  { id: 'here', label: 'Extract Here', tone: 'bad', text: 'Извлича всички файлове директно в текущата папка Downloads, където те се смесват с останалите файлове.' },
  { id: 'folder', label: 'Extract to trip_files\\', tone: 'good', text: 'Най-добрият избор! Създава автоматично отделна папка trip_files и подрежда всички извлечени файлове в нея.' }
];

const newCfg = () => ({ password: false, sfx: false, test: false, del: false, split: false });

export function render(comp: ComponentData) {
  const id = comp.id || 'archive-brief';
  return `
    <section id="${esc(id)}" class="component il-card it32 sbx ar-box ab-card">
      ${comp.lead ? `<p class="sbx-intro">${rich(comp.lead)}</p>` : ''}
      <div class="ab-tabs" role="tablist"></div>
      <div class="ab-stage"></div>
      <p class="ab-score"></p>
    </section>`;
}

export function init(comp: ComponentData) {
  const root = document.getElementById(comp.id || 'archive-brief')!;
  if (!root) return;
  const tabsEl = root.querySelector<HTMLElement>('.ab-tabs')!;
  const stage = root.querySelector<HTMLElement>('.ab-stage')!;
  const scoreEl = root.querySelector<HTMLElement>('.ab-score')!;
  let cur = 0, st: any;

  function reset() {
    st = CASES.map(() => ({ cfg: newCfg(), attempts: 0, result: null, solved: false, extract: null }));
    cur = 0; paint();
  }

  const names = (cfg: any, n: number) => n === 1 ? [`trip_files.${cfg.sfx ? 'exe' : 'rar'}`] : Array.from({ length: n }, (_, i) => `trip_files.part${i + 1}.rar`);

  function paint() {
    const focusKey = document.activeElement && root.contains(document.activeElement) ? document.activeElement.getAttribute('data-k') : null;
    const c = CASES[cur], s = st[cur], cfg = s.cfg, e = estimate(cfg), file = names(cfg, e.parts);
    tabsEl.innerHTML = CASES.map((x, i) => `<button type="button" role="tab" class="sbx-btn sbx-switch ab-tab${i === cur ? ' active' : ''}${st[i].solved ? ' is-done' : ''}" data-k="tab:${i}" data-tab="${i}" aria-selected="${i === cur}"><span class="ab-tab-ico" aria-hidden="true">${st[i].solved ? '<i class="fas fa-check"></i>' : i + 1}</span>${esc(x.tab)}</button>`).join('');
    stage.innerHTML = `
      <div class="ab-goal"><span>${rich(c.goal)}</span></div>
      <div class="sbx-panel">${bar(esc(comp.title || ''))}<div class="sbx-panel-body">
      <div class="ab-grid">
        <div class="ab-switches" role="group" aria-label="Настройки на архива">${SWITCHES.map(([k, ic, l]) => `
          <label class="ab-sw${cfg[k] ? ' on' : ''}"><input type="checkbox" data-k="o:${k}" ${cfg[k] ? 'checked' : ''}><i class="fas ${ic}" aria-hidden="true"></i><span class="ab-sw-label">${esc(l)}</span><span class="ab-track" aria-hidden="true"></span></label>`).join('')}
        </div>
        <div class="ab-box" aria-live="polite">
          <i class="fas ${cfg.sfx ? 'fa-box-open' : 'fa-file-zipper'}" aria-hidden="true"></i>
          <div><strong>${esc(file[0])}</strong>${e.parts > 1 ? `<small> + още ${e.parts - 1}</small>` : ''}<span class="ab-box-size">${fmtMB(e.total)} · ${e.parts === 1 ? '1 файл' : e.parts + ' части'}</span></div>
        </div>
      </div>
      </div></div>
      <div class="ab-act"><button type="button" class="sbx-btn sbx-act ab-go" data-k="go">${esc(c.action)}</button><button type="button" class="sbx-btn sbx-act ab-reset" data-k="reset">Нов опит</button></div>
      <div class="ab-result" aria-live="polite">${resultHtml(c, s)}</div>`;
    const solved = st.filter((x: any) => x.solved).length;
    scoreEl.innerHTML = solved ? `Решени случаи: <strong>${solved} от ${CASES.length}</strong>` : '';
    if (focusKey) { const el = root.querySelector<HTMLElement>(`[data-k="${focusKey}"]`); if (el) el.focus(); }
  }

  function resultHtml(c: any, s: any) {
    const r = s.result;
    if (!r) return '';
    if (r.kind === 'testfail') return '<div class="pil-feedback bad"><strong>Командата Test откри грешка при записа на архива!</strong> Тъй като бяхте включили проверката (Test), архиваторът спря навреме и запази оригиналните файлове непокътнати. Натиснете бутона още веднъж, за да повторите записа.</div>';
    if (r.kind === 'loss') return '<div class="pil-feedback bad"><strong>Загуба на данни!</strong> Възникна грешка при записа на архива, но тъй като избрахте изтриване на оригиналите без включен Test, оригиналните файлове бяха изтрити преди проверката.</div>';
    if (r.kind === 'silent') return '<div class="pil-feedback bad"><strong>Скрита повреда в архива!</strong> Възникна грешка при записа, но без включена опция Test системата не я провери и не ви предупреди.</div>';
    let html = `<ul class="ab-checklist">${r.checks.map((x: any) => `<li class="${x.ok ? 'is-ok' : 'is-bad'}"><i class="fas ${x.ok ? 'fa-check' : 'fa-xmark'}" aria-hidden="true"></i><span><strong>${esc(x.label)}</strong>${x.ok ? '' : `<small>${rich(x.why)}</small>`}</span></li>`).join('')}</ul>`;
    if (r.solved) {
      html += `<div class="pil-feedback ok"><strong>Задачата е изпълнена успешно!</strong> ${rich(typeof c.ok === 'function' ? c.ok(r.e) : c.ok)}</div>`;
      if (c.receiver === 'mail') {
        const x = EXTRACT.find(o => o.id === s.extract);
        html += `<div class="ab-recv"><span class="hr-q-label">След получаване на всички части получателят разархивира с командата:</span><span class="ab-recv-opts" role="group" aria-label="Команда за разархивиране">${EXTRACT.map(o => `<button type="button" class="sbx-btn sbx-switch ab-x${s.extract === o.id ? ' active' : ''}" data-k="x:${o.id}" aria-pressed="${s.extract === o.id}">${esc(o.label)}</button>`).join('')}</span>${x ? `<span class="ab-recv-res ${x.tone === 'good' ? 'l31-ok' : x.tone === 'bad' ? 'l31-no' : ''}">${rich(x.text)}</span>` : ''}</div>`;
      }
    } else {
      html += '<div class="pil-feedback bad"><strong>Настройките не отговарят на всички изисквания за този случай.</strong> Проверете указанията по-горе и коригирайте превключвателите.</div>';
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
    const checks = c.checks.map((ch: any) => { const ok = !!ch.pass(cfg, e); return { label: ch.label, ok, why: ok ? '' : ch.why(cfg, e) }; });
    const solved = checks.every(x => x.ok);
    s.result = { kind: 'ok', e, checks, solved };
    if (solved) s.solved = true;
    paint();
  }

  root.addEventListener('click', e => {
    const tab = (e.target as Element).closest<HTMLElement>('.ab-tab');
    if (tab) { cur = Number(tab.dataset.tab); paint(); return; }
    if ((e.target as Element).closest<HTMLElement>('.ab-reset')) { reset(); return; }
    if ((e.target as Element).closest<HTMLElement>('.ab-go')) { attempt(); return; }
    const x = (e.target as Element).closest<HTMLElement>('.ab-x');
    if (x) { st[cur].extract = x.dataset.k!.split(':')[1]; paint(); }
  });
  root.addEventListener('change', e => {
    const input = (e.target as Element).closest<HTMLInputElement>('input[data-k^="o:"]');
    if (!input) return;
    const s = st[cur];
    s.cfg[input.dataset.k!.split(':')[1]] = input.checked;
    s.result = null;
    paint();
  });

  reset();
}
