// Predict and measure (lesson 3.3, section 1). For each kind of file of the folder trip_files the
// learner drags a slider to where they think the size will be after archiving (Packed, as a share of
// Size). One extra row asks the same for an archive made with Store. "Покажи" reveals the real value
// (measured on the real files in archive-data.js) as a marker on the same track, with one short tag.
// The learner then checks the numbers against Packed in their own WinRAR (the exercise).

import { GROUPS, groupFiles, sum, TOTAL, fmtMB, fmtKB, esc } from './archive-data.js';

const fmt = b => (b < 1000000 ? fmtKB(b) : fmtMB(b));

const TAG = { txt: 'много повторения в текста', bmp: 'некомпресирани пиксели', docx: 'вече е ZIP контейнер', jpg: 'вече е компресиран (JPEG)', store: 'метод без компресия' };
const CLOSE = 15; // percentage points

const ROWS = GROUPS.map(g => {
  const fs = groupFiles(g);
  return { id: g.id, label: g.label, sub: `${fs.length === 1 ? fs[0].name : fs.length + ' файла'} · ${fmt(sum(fs, 'size'))}`, size: sum(fs, 'size'), packed: sum(fs, 'z6') };
}).concat([{ id: 'store', label: 'Архив с метод Store', sub: `всички 6 файла · ${fmtMB(TOTAL)}`, size: TOTAL, packed: Math.round(TOTAL * 1.002) }]);

const pctOf = r => Math.min(100, Math.round(100 * r.packed / r.size));

export function render(comp) {
  const id = comp.id || 'predict-measure';
  return `
    <section id="${esc(id)}" class="component il-card pm-card">
      <h3>${esc(comp.title || '')}</h3>
      ${comp.lead ? `<p class="pil-desc">${esc(comp.lead)}</p>` : ''}
      <div class="pm-list">${ROWS.map(r => `
        <div class="pm-item" data-g="${r.id}">
          <div class="pm-head"><strong>${esc(r.label)}</strong><small>${esc(r.sub)}</small></div>
          <div class="pm-slider">
            <input type="range" class="pm-range" min="0" max="100" step="1" value="100" aria-label="Прогноза за размера Packed на ${esc(r.label)} като процент от началния размер Size">
            <span class="pm-truth" hidden></span>
          </div>
          <div class="pm-out"><span class="pm-guess">100 %</span><span class="pm-real" hidden></span></div>
        </div>`).join('')}
      </div>
      <div class="pm-scale" aria-hidden="true"><span>0 % (максимално свиване)</span><span>100 % (без промяна в размера)</span></div>
      <div class="l31-actions">
        <button type="button" class="pc-btn primary pm-show" disabled>Провери реалните размери</button>
        <button type="button" class="pc-btn pm-reset">Нов опит</button>
      </div>
      <div class="pil-feedback pm-feedback" aria-live="polite"></div>
    </section>`;
}

export function init(comp) {
  const root = document.getElementById(comp.id || 'predict-measure');
  if (!root) return;
  const show = root.querySelector('.pm-show');
  const fb = root.querySelector('.pm-feedback');
  let touched = new Set(), shown = false;

  const items = () => [...root.querySelectorAll('.pm-item')];
  const fill = input => input.style.setProperty('--v', input.value + '%');

  function sync() {
    items().forEach(el => {
      const input = el.querySelector('.pm-range');
      fill(input);
      el.querySelector('.pm-guess').textContent = `${input.value} % от Size`;
    });
    show.disabled = shown || touched.size < ROWS.length;
  }

  function reveal() {
    shown = true;
    let hit = 0;
    items().forEach(el => {
      const r = ROWS.find(x => x.id === el.dataset.g);
      const input = el.querySelector('.pm-range');
      const real = pctOf(r), guess = Number(input.value);
      const ok = Math.abs(guess - real) <= CLOSE;
      if (ok) hit++;
      input.disabled = true;
      const mark = el.querySelector('.pm-truth');
      mark.hidden = false; mark.style.left = real + '%';
      const out = el.querySelector('.pm-real');
      out.hidden = false;
      out.innerHTML = `Packed ${fmt(r.packed)} · ${real} % · <em>${esc(TAG[r.id])}</em>`;
      el.classList.toggle('is-ok', ok); el.classList.toggle('is-bad', !ok);
    });
    show.disabled = true;
    fb.className = 'pil-feedback pm-feedback ' + (hit >= 4 ? 'ok' : 'bad');
    fb.innerHTML = `<strong>Резултат ${hit} от ${ROWS.length} точни прогнози.</strong> Сравнете стойностите с колоната Packed във вашия архиватор. Забележете ключовия извод: архивирането обединява файловете в един общ контейнер, а степента на компресиране зависи изцяло от това дали данните вече са компресирани.`;
  }

  function reset() {
    shown = false; touched = new Set();
    items().forEach(el => {
      const input = el.querySelector('.pm-range');
      input.disabled = false; input.value = '100';
      el.querySelector('.pm-truth').hidden = true;
      el.querySelector('.pm-real').hidden = true;
      el.classList.remove('is-ok', 'is-bad');
    });
    fb.className = 'pil-feedback pm-feedback'; fb.innerHTML = '';
    sync();
  }

  root.addEventListener('input', e => {
    const input = e.target.closest('.pm-range');
    if (!input || shown) return;
    touched.add(input.closest('.pm-item').dataset.g);
    sync();
  });
  // Leaving a slider at 100 % ("does not shrink") is also a prediction: a click or a key counts.
  const commit = e => {
    const input = e.target.closest('.pm-range');
    if (input && !shown) { touched.add(input.closest('.pm-item').dataset.g); sync(); }
  };
  root.addEventListener('keyup', commit);
  root.addEventListener('click', e => {
    commit(e);
    if (e.target.closest('.pm-show') && !show.disabled) { reveal(); return; }
    if (e.target.closest('.pm-reset')) reset();
  });

  sync();
}
