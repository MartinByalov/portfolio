// File inspector (lesson 3.1, section 2). A Downloads list with several installers. The learner
// opens each file's Properties (General, Digital Signatures, Details), decides "Инсталирам" or
// "Не инсталирам" and, for a rejected file, pins the property rows that prove the decision.
// Contract: files [{ id, name, kind: 'exe'|'msi', from, verdict: 'install'|'reject', okWhy,
//   rows: [{ key, tab: 'general'|'signature'|'details'|'source', label, value, flag? }] }].
// A row with `flag` (the explanation) is a warning sign; rows without it are normal.

function esc(s) {
  return String(s == null ? '' : s).replace(/[&<>"']/g, ch => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  }[ch]));
}

const EMPTY = '<div class="os-window-titlebar light"><span>Properties</span></div><div class="fi-empty"><i class="fas fa-file-circle-question" aria-hidden="true"></i><span>Изберете файл от папка Downloads вляво, за да разгледате неговите свойства (Properties).</span></div>';
const TABS = [['general', 'General'], ['signature', 'Digital Signatures'], ['details', 'Details']];

export function render(comp) {
  const id = comp.id || 'file-inspector';
  const files = comp.files || [];
  return `
    <section id="${esc(id)}" class="component il-card fi-card">
      <h3>${esc(comp.title || '')}</h3>
      ${comp.lead ? `<p class="pil-desc">${esc(comp.lead)}</p>` : ''}
      <div class="fi-layout">
        <div class="fi-pane">
          <div class="os-window-titlebar light"><span>Downloads</span></div>
          <div class="fi-downloads">
          ${files.map((f, i) => `
            <button type="button" class="fi-file" data-i="${i}" aria-pressed="false">
              <i class="fas ${f.kind === 'msi' ? 'fa-box' : 'fa-gear'} fi-file-ico" aria-hidden="true"></i>
              <span class="fi-file-text"><strong>${esc(f.name)}</strong><small>${esc(f.from)}</small></span>
              <span class="fi-file-verdict"></span>
            </button>`).join('')}
          </div>
        </div>
        <div class="fi-pane fi-window" aria-live="polite">
          ${EMPTY}
        </div>
      </div>
      <div class="l31-actions">
        <button type="button" class="pc-btn primary fi-check">Провери</button>
        <button type="button" class="pc-btn fi-reset">Нов опит</button>
      </div>
      <div class="pil-feedback fi-feedback" aria-live="polite"></div>
    </section>`;
}

export function init(comp) {
  const root = document.getElementById(comp.id || 'file-inspector');
  if (!root) return;
  const files = comp.files || [];
  const win = root.querySelector('.fi-window');
  const fb = root.querySelector('.fi-feedback');
  let current = null;
  let tab = 'general';
  let verdict = {};            // file index -> 'install' | 'reject'
  let pins = {};               // file index -> Set of row keys

  const pinsOf = i => (pins[i] = pins[i] || new Set());

  function paintList() {
    root.querySelectorAll('.fi-file').forEach(b => {
      const i = Number(b.dataset.i);
      b.classList.toggle('is-open', i === current);
      b.setAttribute('aria-pressed', String(i === current));
      const v = verdict[i];
      const tag = b.querySelector('.fi-file-verdict');
      tag.textContent = v === 'install' ? 'Инсталирам' : v === 'reject' ? 'Не инсталирам' : '';
      tag.className = 'fi-file-verdict' + (v ? ' is-' + v : '');
    });
  }

  function rowHtml(r, i) {
    const on = pinsOf(i).has(r.key);
    return `<div class="fi-row${on ? ' is-pinned' : ''}" role="button" tabindex="0" aria-pressed="${on}" data-key="${esc(r.key)}">
      <span class="fi-k">${esc(r.label)}</span><span class="fi-v">${esc(r.value)}</span>
      <span class="fi-pin">${on ? 'доказателство' : ''}</span></div>`;
  }

  function paintWindow() {
    if (current === null) return;
    const f = files[current];
    const rows = f.rows.filter(r => r.tab === tab);
    const source = f.rows.filter(r => r.tab === 'source');
    win.innerHTML = `
      <div class="os-window-titlebar light fi-titlebar"><span>Properties: ${esc(f.name)}</span></div>
      <div class="fi-source">${source.map(r => rowHtml(r, current)).join('')}</div>
      <div class="fi-tabs" role="tablist">${TABS.map(([k, l]) => `<button type="button" role="tab" class="fi-tab${k === tab ? ' on' : ''}" aria-selected="${k === tab}" data-tab="${k}">${l}</button>`).join('')}</div>
      <div class="fi-rows">${rows.map(r => rowHtml(r, current)).join('') || '<p class="l31-muted">Няма данни.</p>'}</div>
      <div class="fi-foot">
      <p class="l31-muted fi-hint">При съмнителен файл щракнете върху реда в свойствата, който доказва защо файлът е опасен. Щракнете повторно, за да премахнете маркировката.</p>
      <div class="fi-verdicts">
        <button type="button" class="pc-chip fi-verdict" data-v="install" aria-pressed="${verdict[current] === 'install'}">Инсталирам</button>
        <button type="button" class="pc-chip fi-verdict" data-v="reject" aria-pressed="${verdict[current] === 'reject'}">Не инсталирам</button>
      </div></div>`;
  }

  function clearFb() { fb.className = 'pil-feedback fi-feedback'; fb.innerHTML = ''; }

  function togglePin(key) {
    const set = pinsOf(current);
    if (set.has(key)) set.delete(key); else set.add(key);
    clearFb(); paintWindow();
    const el = win.querySelector(`.fi-row[data-key="${key}"]`);
    if (el) el.focus();
  }

  root.addEventListener('click', e => {
    const file = e.target.closest('.fi-file');
    if (file) { current = Number(file.dataset.i); tab = 'general'; paintList(); paintWindow(); return; }
    const t = e.target.closest('.fi-tab');
    if (t) { tab = t.dataset.tab; paintWindow(); return; }
    const row = e.target.closest('.fi-row');
    if (row) { togglePin(row.dataset.key); return; }
    const v = e.target.closest('.fi-verdict');
    if (v) { verdict[current] = v.dataset.v; clearFb(); paintList(); paintWindow(); return; }
    if (e.target.closest('.fi-check')) check();
    if (e.target.closest('.fi-reset')) { verdict = {}; pins = {}; current = null; win.innerHTML = EMPTY; clearFb(); paintList(); }
  });
  root.addEventListener('keydown', e => {
    const row = e.target.closest && e.target.closest('.fi-row');
    if (row && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); togglePin(row.dataset.key); }
  });

  function check() {
    const items = [];
    let score = 0;
    files.forEach((f, i) => {
      const v = verdict[i];
      const pinned = f.rows.filter(r => pinsOf(i).has(r.key));
      const wrongPins = f.verdict === 'reject' && v === 'reject' ? pinned.filter(r => !r.flag) : [];
      const goodPins = pinned.filter(r => r.flag);
      let ok = false, text;
      if (!v) text = 'все още не сте избрали решение („Инсталирам“ или „Не инсталирам“).';
      else if (v !== f.verdict) text = f.verdict === 'install'
        ? 'този инсталатор е безопасен. Проверете отново официалния източник, цифровия подпис и размера му.'
        : 'този файл крие риск и не бива да се стартира. Разгледайте внимателно източника, разширението и цифровия подпис в трите раздела.';
      else if (f.verdict === 'install') { ok = true; text = f.okWhy; }
      else if (!goodPins.length) text = 'правилно отказахте инсталацията, но не сте маркирали ред в свойствата, който доказва защо файлът е опасен.';
      else { ok = !wrongPins.length; text = goodPins.map(r => r.flag).join(' '); }
      if (ok && wrongPins.length) ok = false;
      if (wrongPins.length) text += ' ' + wrongPins.map(r => `Свойството „${r.label}: ${r.value}“ е нормално и само по себе си не е признак за опасност.`).join(' ');
      if (ok) score++;
      items.push(`<li class="${ok ? 'l31-ok' : 'l31-no'}"><strong>${esc(f.name)}</strong> - ${esc(text)}</li>`);
    });
    const all = score === files.length;
    fb.className = 'pil-feedback fi-feedback ' + (all ? 'ok' : 'bad');
    fb.innerHTML = `<strong>Резултат ${score} от ${files.length}.</strong><ul>${items.join('')}</ul>`;
  }

  paintList();
}
