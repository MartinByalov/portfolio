// Setup wizard (lesson 3.1, section 3). A working installer for VideoLite. The learner goes through
// it as in Windows: license, Typical or Custom, components, an offer from a partner, progress,
// finish. Typical silently accepts every default; Custom shows them. After Finish the panel below
// the window lists what was written on the computer, and the result is saved in l31-pc so that
// sections 4 and 5 work with the same computer.

import { PARTS, setPc } from './l31-pc.js';

function esc(s: unknown) {
  return String(s == null ? '' : s).replace(/[&<>"']/g, ch => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  }[ch as '&' | '<' | '>' | '"' | "'"]));
}

const APP = 'VideoLite 4.2';
const DEFAULTS = () => ({ program: true, shortcut: true, helper: true, updater: true, toolbar: true, homepage: true });
const KIND_LABEL: Record<string, string> = { program: 'основна програма', optional: 'по избор', useful: 'полезен инструмент', unrelated: 'външна рекламна добавка' };

export function render(comp: ComponentData) {
  const id = comp.id || 'setup-wizard';
  return `
    <section id="${esc(id)}" class="component il-card it31 sbx sw-card">
      <div class="lb-viz-title lb-viz-pill sbx-title">${esc(comp.title || '')}</div>
      ${comp.lead ? `<p class="sbx-intro">${esc(comp.lead)}</p>` : ''}
      <div class="sw-window">
        <div class="os-window-titlebar light"><span>Инсталатор на ${APP}</span></div>
        <div class="sw-body">
          <div class="sw-side" aria-hidden="true"><i class="fas fa-film"></i><span>VideoLite</span></div>
          <div class="sw-page" aria-live="polite"></div>
        </div>
        <div class="sw-buttons">
          <div class="sw-progress-steps" aria-hidden="true"></div>
          <button type="button" class="pc-btn sw-back">&lt; Назад</button>
          <button type="button" class="pc-btn primary sw-next">Напред &gt;</button>
          <button type="button" class="pc-btn sw-cancel">Отказ</button>
        </div>
      </div>
      <div class="sw-result" hidden></div>
    </section>`;
}

export function init(comp: ComponentData) {
  const root = document.getElementById(comp.id || 'setup-wizard')!;
  if (!root) return;
  const page = root.querySelector<HTMLElement>('.sw-page')!;
  const back = root.querySelector<HTMLElement>('.sw-back')!;
  const next = root.querySelector<HTMLButtonElement>('.sw-next')!;
  const cancel = root.querySelector<HTMLElement>('.sw-cancel')!;
  const result = root.querySelector<HTMLElement>('.sw-result')!;
  let s: any;

  function reset() {
    s = { step: 'welcome', accepted: false, mode: 'typical', parts: DEFAULTS(), launch: true, timer: null };
    result.hidden = true;
    result.innerHTML = '';
    paint();
  }

  function flow() {
    return s.mode === 'custom'
      ? ['welcome', 'license', 'type', 'components', 'offer', 'installing', 'finish']
      : ['welcome', 'license', 'type', 'installing', 'finish'];
  }

  function go(delta: any) {
    const f = flow();
    s.step = f[Math.max(0, Math.min(f.length - 1, f.indexOf(s.step) + delta))];
    paint();
  }

  function check(key: string, label: string, note: any, disabled?: any) {
    return `<label class="sw-check${disabled ? ' is-disabled' : ''}"><input type="checkbox" data-part="${key}" ${s.parts[key] ? 'checked' : ''} ${disabled ? 'disabled' : ''}>
      <span><strong>${esc(label)}</strong>${note ? `<small>${esc(note)}</small>` : ''}</span></label>`;
  }

  const PAGES: Record<string, any> = {
    welcome: () => `<h4>Добре дошли в инсталатора на ${APP}</h4><p>Този съветник ще инсталира ${APP} на вашия компютър. Препоръчително е да затворите останалите отворени приложения, преди да продължите.</p><p class="l31-muted">Инсталационен файл: VideoLite-4.2-setup.exe</p>`,
    license: () => `<h4>Лицензионно споразумение</h4>
      <div class="sw-eula" tabindex="0">VideoLite е безплатна програма за лична и учебна употреба (безплатен софтуер). Програмата не може да се продава или да се разпространява в променен вид. Приложението може да изпраща анонимна статистика за използването си. По време на инсталацията могат да се предлагат допълнителни програми от партньори, които потребителят има право да откаже.</div>
      <label class="sw-check"><input type="checkbox" class="sw-accept" ${s.accepted ? 'checked' : ''}><span>Приемам условията на лицензионното споразумение</span></label>`,
    type: () => `<h4>Избор на вид инсталация</h4>
      <label class="sw-radio"><input type="radio" name="${esc(comp.id)}-mode" value="typical" ${s.mode === 'typical' ? 'checked' : ''}><span><strong>Стандартна (Typical / Препоръчителна)</strong><small>Инсталира програмата с настройките по подразбиране, без да показва допълнителните стъпки.</small></span></label>
      <label class="sw-radio"><input type="radio" name="${esc(comp.id)}-mode" value="custom" ${s.mode === 'custom' ? 'checked' : ''}><span><strong>Потребителска (Custom)</strong><small>Позволява сами да изберете папката, допълнителните компоненти и да прегледате предложенията.</small></span></label>`,
    components: () => `<h4>Избор на компоненти</h4>
      <p class="sw-path">Целева папка: <code>C:\\Program Files\\VideoLite</code></p>
      ${check('program', 'VideoLite (Основни файлове на програмата)', 'Задължителен компонент', true)}
      ${check('shortcut', 'Пряк път на работния плот', 'Създава икона за бързо стартиране на работния плот')}
      ${check('helper', 'Стартирай VideoLite Helper с Windows', 'Стартира фонов процес заедно с операционната система')}
      ${check('updater', 'Автоматична проверка за актуализации', 'Добавя планирана задача за проверка на обновявания')}`,
    offer: () => `<h4>Препоръчано партньорско предложение</h4>
      <div class="sw-offer"><i class="fas fa-magnifying-glass" aria-hidden="true"></i><div><strong>SearchBar и SearchPlus</strong><p>Партньорско предложение за лента за търсене и нова начална страница в браузъра.</p></div></div>
      ${check('toolbar', 'Инсталирай SearchBar', 'Инсталира отделна рекламна програма от външен партньор')}
      ${check('homepage', 'Задай SearchPlus като начална страница', 'Променя началната страница и търсачката в браузъра')}`,
    installing: () => `<h4>Инсталиране...</h4><div class="sw-bar"><span class="sw-bar-fill"></span></div><ul class="sw-log"></ul>`,
    finish: () => `<h4>Инсталирането на ${APP} завърши</h4><p>Инсталацията на ${APP} приключи успешно.</p>
      <label class="sw-check"><input type="checkbox" class="sw-launch" ${s.launch ? 'checked' : ''}><span>Стартирай VideoLite сега</span></label>`,
    cancelled: () => `<h4>Инсталацията беше отменена</h4><p>Инсталацията беше прекъсната. На компютъра не са записани нови файлове.</p>`
  };

  function logLines() {
    const lines = ['Разархивиране на файловете...', 'Копиране на VideoLite в C:\\Program Files\\VideoLite'];
    if (s.parts.shortcut) lines.push('Създаване на пряк път на работния плот');
    if (s.parts.helper) lines.push('Регистриране на VideoLite Helper за автоматично стартиране');
    if (s.parts.updater) lines.push('Създаване на планирана задача VideoLite Update');
    if (s.parts.toolbar) lines.push('Инсталиране на SearchBar');
    if (s.parts.homepage) lines.push('Задаване на начална страница в браузъра: SearchPlus');
    lines.push('Записване на настройки в AppData\\Roaming\\VideoLite', 'Добавяне на VideoLite в Инсталирани приложения');
    return lines;
  }

  function runInstall() {
    const lines = logLines();
    const fill = page.querySelector<HTMLElement>('.sw-bar-fill')!;
    const log = page.querySelector<HTMLElement>('.sw-log')!;
    const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let k = 0;
    clearInterval(s.timer);
    s.timer = setInterval(() => {
      if (!root.isConnected) { clearInterval(s.timer); return; }
      log.insertAdjacentHTML('beforeend', `<li>${esc(lines[k])}</li>`);
      log.scrollTop = log.scrollHeight;
      k++;
      fill.style.width = Math.round((k / lines.length) * 100) + '%';
      if (k >= lines.length) { clearInterval(s.timer); next.disabled = false; }
    }, reduce ? 60 : 420);
  }

  function paint() {
    page.innerHTML = PAGES[s.step]();
    const f = flow();
    back.hidden = ['welcome', 'installing', 'finish', 'cancelled'].includes(s.step);
    cancel.hidden = ['installing', 'finish', 'cancelled'].includes(s.step);
    next.textContent = s.step === 'finish' ? 'Край' : s.step === 'cancelled' ? 'Започни отново' : s.step === 'type' && s.mode === 'typical' ? 'Инсталирай' : s.step === 'offer' ? 'Инсталирай' : 'Напред >';
    next.disabled = (s.step === 'license' && !s.accepted) || s.step === 'installing';
    root.querySelector<HTMLElement>('.sw-progress-steps')!.innerHTML = s.step === 'cancelled' ? '' : f.map(st => `<span class="${st === s.step ? 'on' : f.indexOf(st) < f.indexOf(s.step) ? 'done' : ''}"></span>`).join('');
    if (s.step === 'installing') runInstall();
  }

  function finish() {
    const parts = { ...s.parts };
    setPc({ source: 'learner', mode: s.mode, parts, launched: s.launch });
    const hiddenExtras = s.mode === 'typical' ? Object.keys(parts).filter(k => PARTS[k].kind === 'unrelated' && parts[k]) : [];
    const rows = Object.keys(PARTS).map(k => {
      const on = parts[k];
      const kind = PARTS[k].kind;
      return `<li class="sw-change${on ? '' : ' is-off'} kind-${kind}"><span>${esc(PARTS[k].label)}</span><em>${on ? esc(KIND_LABEL[kind]) : 'не е инсталирано'}</em></li>`;
    }).join('');
    const unrelated = Object.keys(parts).filter(k => PARTS[k].kind === 'unrelated' && parts[k]).length;
    let note;
    if (hiddenExtras.length) note = `При режим Typical (стандартна инсталация) прозорците за избор бяха скрити и инсталаторът автоматично записа ${hiddenExtras.length === 2 ? 'и двете партньорски добавки (SearchBar и промяната на началната страница)' : 'партньорското предложение'}. Натиснете „Инсталирай отново“ и изберете Custom, за да контролирате всяка стъпка.`;
    else if (unrelated) note = 'Избрахте режим Custom, но оставихте отметнати партньорските предложения. SearchBar и SearchPlus не са необходими за работата на VideoLite и само натоварват системата.';
    else note = 'Отличен избор! Чрез режим Custom премахнахте излишните партньорски добавки и на компютъра се инсталираха само компонентите, които реално желаете.';
    result.hidden = false;
    result.innerHTML = `<p class="pc-q">Какви промени бяха записани в системата:</p><ul class="sw-changes">${rows}</ul>
      <div class="pil-feedback ${unrelated ? 'bad' : 'ok'}">${esc(note)}</div>
      <div class="l31-actions"><button type="button" class="pc-btn sw-again">Инсталирай отново</button></div>`;
    s.step = 'welcome';
    s.accepted = false;
    paint();
    page.innerHTML = `<h4>Инсталацията на ${APP} приключи</h4><p>Разгледайте списъка по-долу, за да видите кои файлове, процеси и настройки бяха добавени в системата. При желание можете да стартирате инсталатора отново с различен избор.</p>`;
    back.hidden = true; next.hidden = true; cancel.hidden = true;
    root.querySelector<HTMLElement>('.sw-progress-steps')!.innerHTML = '';
  }

  page.addEventListener('change', e => {
    if ((e.target as HTMLInputElement).classList.contains('sw-accept')) { s.accepted = (e.target as HTMLInputElement).checked; next.disabled = !s.accepted; }
    if ((e.target as HTMLInputElement).type === 'radio') { s.mode = (e.target as HTMLInputElement).value; s.parts = DEFAULTS(); paint(); }
    if ((e.target as HTMLInputElement).dataset.part) s.parts[(e.target as HTMLInputElement).dataset.part!] = (e.target as HTMLInputElement).checked;
    if ((e.target as HTMLInputElement).classList.contains('sw-launch')) s.launch = (e.target as HTMLInputElement).checked;
  });

  next.addEventListener('click', () => {
    if (s.step === 'finish') { finish(); return; }
    if (s.step === 'cancelled') { reset(); return; }
    go(1);
  });
  back.addEventListener('click', () => go(-1));
  cancel.addEventListener('click', () => { clearInterval(s.timer); s.step = 'cancelled'; paint(); });
  result.addEventListener('click', e => {
    if ((e.target as Element).closest<HTMLElement>('.sw-again')) { next.hidden = false; reset(); }
  });

  reset();
}
