// Setup wizard (lesson 3.1, section 3). A working installer for VideoLite. The learner goes through
// it as in Windows: license, Typical or Custom, components, an offer from a partner, progress,
// finish. Typical silently accepts every default; Custom shows them. After Finish the panel below
// the window lists what was written on the computer, and the result is saved in l31-pc so that
// sections 4 and 5 work with the same computer.

import { PARTS, setPc } from './l31-pc.js';

function esc(s) {
  return String(s == null ? '' : s).replace(/[&<>"']/g, ch => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  }[ch]));
}

const APP = 'VideoLite 4.2';
const DEFAULTS = () => ({ program: true, shortcut: true, helper: true, updater: true, toolbar: true, homepage: true });
const KIND_LABEL = { program: 'програмата', optional: 'по избор', useful: 'полезно', unrelated: 'не е свързано с VideoLite' };

export function render(comp) {
  const id = comp.id || 'setup-wizard';
  return `
    <section id="${esc(id)}" class="component il-card sw-card">
      <h3>${esc(comp.title || '')}</h3>
      ${comp.lead ? `<p class="pil-desc">${esc(comp.lead)}</p>` : ''}
      <div class="sw-window">
        <div class="os-window-titlebar light"><span>${APP} Setup</span></div>
        <div class="sw-body">
          <div class="sw-side" aria-hidden="true"><i class="fas fa-film"></i><span>VideoLite</span></div>
          <div class="sw-page" aria-live="polite"></div>
        </div>
        <div class="sw-buttons">
          <div class="sw-progress-steps" aria-hidden="true"></div>
          <button type="button" class="pc-btn sw-back">&lt; Back</button>
          <button type="button" class="pc-btn primary sw-next">Next &gt;</button>
          <button type="button" class="pc-btn sw-cancel">Cancel</button>
        </div>
      </div>
      <div class="sw-result" hidden></div>
    </section>`;
}

export function init(comp) {
  const root = document.getElementById(comp.id || 'setup-wizard');
  if (!root) return;
  const page = root.querySelector('.sw-page');
  const back = root.querySelector('.sw-back');
  const next = root.querySelector('.sw-next');
  const cancel = root.querySelector('.sw-cancel');
  const result = root.querySelector('.sw-result');
  let s;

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

  function go(delta) {
    const f = flow();
    s.step = f[Math.max(0, Math.min(f.length - 1, f.indexOf(s.step) + delta))];
    paint();
  }

  function check(key, label, note, disabled) {
    return `<label class="sw-check${disabled ? ' is-disabled' : ''}"><input type="checkbox" data-part="${key}" ${s.parts[key] ? 'checked' : ''} ${disabled ? 'disabled' : ''}>
      <span><strong>${esc(label)}</strong>${note ? `<small>${esc(note)}</small>` : ''}</span></label>`;
  }

  const PAGES = {
    welcome: () => `<h4>Welcome to ${APP} Setup</h4><p>Програмата ще бъде инсталирана на компютъра. Затворете другите програми, преди да продължите.</p><p class="l31-muted">Инсталационен файл: VideoLite-4.2-setup.exe</p>`,
    license: () => `<h4>License Agreement</h4>
      <div class="sw-eula" tabindex="0">VideoLite е безплатна програма за лична и учебна употреба (Freeware). Не може да се продава и разпространява с промени. Програмата може да изпраща анонимна статистика за използването ѝ. Партньорски програми се предлагат по време на инсталацията и могат да бъдат отказани.</div>
      <label class="sw-check"><input type="checkbox" class="sw-accept" ${s.accepted ? 'checked' : ''}><span>I accept the agreement</span></label>`,
    type: () => `<h4>Choose Setup Type</h4>
      <label class="sw-radio"><input type="radio" name="${esc(comp.id)}-mode" value="typical" ${s.mode === 'typical' ? 'checked' : ''}><span><strong>Typical (Recommended)</strong><small>Инсталира се с препоръчаните настройки.</small></span></label>
      <label class="sw-radio"><input type="radio" name="${esc(comp.id)}-mode" value="custom" ${s.mode === 'custom' ? 'checked' : ''}><span><strong>Custom</strong><small>Изберете компонентите и папката.</small></span></label>`,
    components: () => `<h4>Select Components</h4>
      <p class="sw-path">Destination folder: <code>C:\\Program Files\\VideoLite</code></p>
      ${check('program', 'VideoLite', 'Задължително', true)}
      ${check('shortcut', 'Desktop shortcut', 'Пряк път на работния плот')}
      ${check('helper', 'Start VideoLite Helper with Windows', 'По-бързо отваряне на програмата')}
      ${check('updater', 'Check for updates automatically', 'Записва задача в Task Scheduler')}`,
    offer: () => `<h4>Recommended Offer</h4>
      <div class="sw-offer"><i class="fas fa-magnifying-glass" aria-hidden="true"></i><div><strong>SearchBar</strong><p>Търсете по-бързо направо от браузъра.</p></div></div>
      ${check('toolbar', 'Install SearchBar', 'Отделна програма от партньор')}
      ${check('homepage', 'Make SearchPlus my home page', 'Променя началната страница на браузъра')}`,
    installing: () => `<h4>Installing</h4><div class="sw-bar"><span class="sw-bar-fill"></span></div><ul class="sw-log"></ul>`,
    finish: () => `<h4>Completing ${APP} Setup</h4><p>Инсталацията завърши.</p>
      <label class="sw-check"><input type="checkbox" class="sw-launch" ${s.launch ? 'checked' : ''}><span>Launch VideoLite</span></label>`,
    cancelled: () => `<h4>Setup was cancelled</h4><p>Нищо не е инсталирано.</p>`
  };

  function logLines() {
    const lines = ['Extracting files...', 'Copying VideoLite to C:\\Program Files\\VideoLite'];
    if (s.parts.shortcut) lines.push('Creating desktop shortcut');
    if (s.parts.helper) lines.push('Registering VideoLite Helper to run at startup');
    if (s.parts.updater) lines.push('Creating scheduled task VideoLite Update');
    if (s.parts.toolbar) lines.push('Installing SearchBar');
    if (s.parts.homepage) lines.push('Setting browser home page: SearchPlus');
    lines.push('Writing settings to AppData\\Roaming\\VideoLite', 'Adding VideoLite to Installed apps');
    return lines;
  }

  function runInstall() {
    const lines = logLines();
    const fill = page.querySelector('.sw-bar-fill');
    const log = page.querySelector('.sw-log');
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
    next.textContent = s.step === 'finish' ? 'Finish' : s.step === 'cancelled' ? 'Start again' : s.step === 'type' && s.mode === 'typical' ? 'Install' : s.step === 'offer' ? 'Install' : 'Next >';
    next.disabled = (s.step === 'license' && !s.accepted) || s.step === 'installing';
    root.querySelector('.sw-progress-steps').innerHTML = s.step === 'cancelled' ? '' : f.map(st => `<span class="${st === s.step ? 'on' : f.indexOf(st) < f.indexOf(s.step) ? 'done' : ''}"></span>`).join('');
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
    if (hiddenExtras.length) note = `При Typical не видяхте нито една страница с компоненти, но инсталаторът прие ${hiddenExtras.length === 2 ? 'и двете предложения' : 'предложението'} на партньора. Опитайте Custom.`;
    else if (unrelated) note = 'Видяхте предложението на партньора, но го приехте. SearchBar и SearchPlus не са нужни за VideoLite.';
    else note = 'На компютъра е само това, което сте избрали. Това е смисълът на Custom: виждате и решавате.';
    result.hidden = false;
    result.innerHTML = `<p class="pc-q">Какво се записа на компютъра</p><ul class="sw-changes">${rows}</ul>
      <div class="pil-feedback ${unrelated ? 'bad' : 'ok'}">${esc(note)}</div>
      <p class="l31-muted">Със същия компютър работите в точки 4 и 5.</p>
      <div class="l31-actions"><button type="button" class="pc-btn sw-again">Инсталирай отново</button></div>`;
    s.step = 'welcome';
    s.accepted = false;
    paint();
    page.innerHTML = `<h4>${APP} е инсталирана</h4><p>Вижте отдолу какво се промени. Можете да инсталирате отново с друг избор.</p>`;
    back.hidden = true; next.hidden = true; cancel.hidden = true;
    root.querySelector('.sw-progress-steps').innerHTML = '';
  }

  page.addEventListener('change', e => {
    if (e.target.classList.contains('sw-accept')) { s.accepted = e.target.checked; next.disabled = !s.accepted; }
    if (e.target.type === 'radio') { s.mode = e.target.value; s.parts = DEFAULTS(); paint(); }
    if (e.target.dataset.part) s.parts[e.target.dataset.part] = e.target.checked;
    if (e.target.classList.contains('sw-launch')) s.launch = e.target.checked;
  });

  next.addEventListener('click', () => {
    if (s.step === 'finish') { finish(); return; }
    if (s.step === 'cancelled') { reset(); return; }
    go(1);
  });
  back.addEventListener('click', () => go(-1));
  cancel.addEventListener('click', () => { clearInterval(s.timer); s.step = 'cancelled'; paint(); });
  result.addEventListener('click', e => {
    if (e.target.closest('.sw-again')) { next.hidden = false; reset(); }
  });

  reset();
}
