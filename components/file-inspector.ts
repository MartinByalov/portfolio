// File inspector (lesson 3.1, section 2). A Downloads list with several installers. The learner
// opens each file's Properties (General, Digital Signatures, Details), decides "Инсталирам" or
// "Не инсталирам" and, for a rejected file, pins the property rows that prove the decision.
// Contract: files [{ id, name, kind: 'exe'|'msi', from, verdict: 'install'|'reject', okWhy,
//   rows: [{ key, tab: 'general'|'signature'|'details'|'source', label, value, flag? }] }].
// A row with `flag` (the explanation) is a warning sign; rows without it are normal.

function esc(s: unknown) {
  return String(s == null ? '' : s).replace(/[&<>"']/g, ch => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  }[ch as '&' | '<' | '>' | '"' | "'"]));
}

function formatInline(s: any) {
  return esc(s).replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
}

const EMPTY = '<div class="os-window-titlebar light"><span>Properties</span></div><div class="fi-empty"><i class="fas fa-file-circle-question" aria-hidden="true"></i><span>Изберете файл от папка Downloads вляво, за да разгледате неговите свойства (<strong>Properties</strong>).</span></div>';
const TABS = [['general', 'General'], ['signature', 'Digital Signatures'], ['details', 'Details']];

export function render(comp: ComponentData) {
  const id = comp.id || 'file-inspector';
  const files = comp.files || [];
  return `
    <section id="${esc(id)}" class="component il-card it31 fi-card">
      <h3>${esc(comp.title || '')}</h3>
      ${comp.lead ? `<p class="pil-desc">${formatInline(comp.lead)}</p>` : ''}
      <div class="fi-layout">
        <div class="fi-pane">
          <div class="os-window-titlebar light"><span>Downloads</span></div>
          <div class="fi-downloads">
          ${files.map((f: any, i: number) => `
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

export function init(comp: ComponentData) {
  const root = document.getElementById(comp.id || 'file-inspector')!;
  if (!root) return;
  const files = comp.files || [];
  const win = root.querySelector<HTMLElement>('.fi-window')!;
  const fb = root.querySelector<HTMLElement>('.fi-feedback')!;
  let current: any = null;
  let tab = 'general';
  let verdict: Record<string, any> = {};            // file index -> 'install' | 'reject'
  let pins: Record<string, any> = {};               // file index -> Set of row keys
  let checked: Record<string, any> = {};            // file index -> { ok: boolean, missing?: boolean, text: string }

  const pinsOf = (i: number) => (pins[i] = pins[i] || new Set());

  function evaluateFile(f: any, i: number) {
    const v = verdict[i];
    if (!v) {
      return {
        ok: false,
        missing: true,
        text: 'Изберете решение („Инсталирам“ или „Не инсталирам“), преди да проверите файла.'
      };
    }
    const pinned = f.rows.filter((r: any) => pinsOf(i).has(r.key));
    const wrongPins = f.verdict === 'reject' && v === 'reject' ? pinned.filter((r: any) => !r.flag) : [];
    const goodPins = pinned.filter((r: any) => r.flag);
    let ok = false;
    let partial = false;
    let text;
    if (v !== f.verdict) {
      text = f.verdict === 'install'
        ? 'Този инсталатор е безопасен. Проверете отново официалния източник, цифровия подпис и размера му.'
        : 'Този файл крие риск и не бива да се стартира. Разгледайте внимателно източника, разширението и цифровия подпис в трите раздела.';
    } else if (f.verdict === 'install') {
      ok = true;
      text = f.okWhy;
    } else if (!goodPins.length) {
      partial = !wrongPins.length;
      text = 'Правилно отказахте инсталацията, но не сте маркирали ред в свойствата, който доказва защо файлът е опасен.';
    } else {
      ok = !wrongPins.length;
      text = goodPins.map((r: any) => r.flag).join(' ');
    }
    if (wrongPins.length) {
      ok = false;
      text += ' ' + wrongPins.map((r: any) => `Свойството „${r.label}: ${r.value}“ е нормално и само по себе си не е признак за опасност.`).join(' ');
    }
    return { ok, partial, missing: false, text };
  }

  function paintList() {
    root.querySelectorAll<HTMLElement>('.fi-file').forEach(b => {
      const i = Number(b.dataset.i);
      const res = checked[i];
      b.classList.toggle('is-open', i === current);
      b.classList.toggle('is-checked-ok', Boolean(res && !res.missing && res.ok));
      b.classList.toggle('is-checked-bad', Boolean(res && !res.missing && !res.ok && !res.partial));
      b.setAttribute('aria-pressed', String(i === current));
      const v = verdict[i];
      const tag = b.querySelector<HTMLElement>('.fi-file-verdict')!;
      const baseLabel = v === 'install' ? 'Инсталирам' : v === 'reject' ? 'Не инсталирам' : '';
      const mark = res && !res.missing ? (res.ok ? '<i class="fas fa-check" role="img" aria-label="вярно"></i>' : res.partial ? '' : '<i class="fas fa-xmark" role="img" aria-label="грешно"></i>') : '';
      tag.innerHTML = baseLabel + mark;
      tag.className = 'fi-file-verdict' + (v ? ' is-' + v : '');
    });
  }

  function rowHtml(r: any, i: number) {
    const on = pinsOf(i).has(r.key);
    return `<div class="fi-row${on ? ' is-pinned' : ''}" role="button" tabindex="0" aria-pressed="${on}" data-key="${esc(r.key)}">
      <span class="fi-k">${esc(r.label)}</span><span class="fi-v">${esc(r.value)}</span>
      <span class="fi-pin">${on ? 'доказателство' : ''}</span></div>`;
  }

  function paintWindow() {
    if (current === null) return;
    const f = files[current];
    const rows = f.rows.filter((r: any) => r.tab === tab);
    const source = f.rows.filter((r: any) => r.tab === 'source');
    win.innerHTML = `
      <div class="os-window-titlebar light fi-titlebar"><span>Properties: ${esc(f.name)}</span></div>
      <div class="fi-source">${source.map((r: any) => rowHtml(r, current)).join('')}</div>
      <div class="fi-tabs" role="tablist">${TABS.map(([k, l]) => `<button type="button" role="tab" class="fi-tab${k === tab ? ' on' : ''}" aria-selected="${k === tab}" data-tab="${k}">${l}</button>`).join('')}</div>
      <div class="fi-rows">${rows.map((r: any) => rowHtml(r, current)).join('') || '<p class="l31-muted">Няма данни.</p>'}</div>
      <div class="fi-foot">
        <p class="l31-muted fi-hint">При съмнителен файл щракнете върху реда в свойствата, който доказва защо файлът е опасен. Щракнете повторно, за да премахнете маркировката.</p>
        <div class="fi-verdicts">
          <button type="button" class="pc-btn fi-verdict" data-v="install" aria-pressed="${verdict[current] === 'install'}">Инсталирам</button>
          <button type="button" class="pc-btn fi-verdict" data-v="reject" aria-pressed="${verdict[current] === 'reject'}">Не инсталирам</button>
        </div>
      </div>`;
  }

  function clearFb() { fb.className = 'pil-feedback fi-feedback'; fb.innerHTML = ''; }

  function paintSummary() {
    const items: any[] = [];
    let score = 0;
    let checkedCount = 0;
    files.forEach((f: any, i: number) => {
      const res = checked[i];
      if (!res || res.missing) return;
      checkedCount++;
      if (res.ok) score++;
      items.push(`<li class="${res.ok ? 'l31-ok' : res.partial ? '' : 'l31-no'}"><strong>${esc(f.name)}</strong> - ${esc(res.text)}</li>`);
    });
    if (!checkedCount) {
      clearFb();
      return;
    }
    const remaining = files.length - checkedCount;
    const summaryLine = remaining > 0
      ? `Проверени ${checkedCount} от ${files.length} файла.`
      : `Резултат ${score} от ${files.length}.`;
    fb.className = 'pil-feedback fi-feedback ' + (score === checkedCount ? 'ok' : Object.values(checked).some((r: any) => r && !r.missing && !r.ok && !r.partial) ? 'bad' : 'is-hint');
    fb.innerHTML = `<strong>${summaryLine}</strong><ul>${items.join('')}</ul>`;
  }

  function togglePin(key: string) {
    const set = pinsOf(current);
    if (set.has(key)) set.delete(key); else set.add(key);
    delete checked[current];
    paintList();
    paintWindow();
    if (fb.innerHTML) paintSummary();
    const el = win.querySelector<HTMLElement>(`.fi-row[data-key="${key}"]`);
    if (el) el.focus();
  }

  function checkAllReady() {
    let anySelected = false;
    files.forEach((f: any, i: number) => {
      if (verdict[i]) {
        anySelected = true;
        checked[i] = evaluateFile(f, i);
      }
    });
    if (!anySelected) {
      fb.className = 'pil-feedback fi-feedback is-hint';
      fb.innerHTML = current !== null
        ? `<strong>${esc(files[current].name)}</strong> - Изберете решение („Инсталирам“ или „Не инсталирам“), преди да проверите файла.`
        : '<strong>Изберете файл от папка Downloads вляво</strong> и посочете решение („Инсталирам“ или „Не инсталирам“), за да го проверите.';
      return;
    }
    paintList();
    paintWindow();
    paintSummary();
  }

  root.addEventListener('click', e => {
    const file = (e.target as Element).closest<HTMLElement>('.fi-file');
    if (file) { current = Number(file.dataset.i); tab = 'general'; paintList(); paintWindow(); return; }
    const t = (e.target as Element).closest<HTMLElement>('.fi-tab');
    if (t) { tab = t.dataset.tab!; paintWindow(); return; }
    const row = (e.target as Element).closest<HTMLElement>('.fi-row');
    if (row) { togglePin(row.dataset.key!); return; }
    const v = (e.target as Element).closest<HTMLElement>('.fi-verdict');
    if (v) {
      verdict[current] = v.dataset.v;
      delete checked[current];
      paintList();
      paintWindow();
      if (fb.innerHTML) paintSummary();
      return;
    }
    if ((e.target as Element).closest<HTMLElement>('.fi-check')) { checkAllReady(); return; }
    if ((e.target as Element).closest<HTMLElement>('.fi-reset')) {
      verdict = {};
      pins = {};
      checked = {};
      current = null;
      win.innerHTML = EMPTY;
      clearFb();
      paintList();
    }
  });
  root.addEventListener('keydown', e => {
    const row = (e.target as Element).closest && (e.target as Element).closest<HTMLElement>('.fi-row');
    if (row && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); togglePin(row.dataset.key!); }
  });

  paintList();
}
