// Predict and measure (lesson 3.3, section 1): estimate archive ratio sliders and reveal measured ratios from archive-data.js

import { GROUPS, groupFiles, sum, TOTAL, fmtMB, fmtKB, esc, bar, rich, score, showScore } from './archive-data.js';

const fmt = (b: any) => (b < 1000000 ? fmtKB(b) : fmtMB(b));

const TAG: Record<string, string> = { txt: 'много повторения в текста', bmp: 'некомпресирани пиксели', docx: 'вече е ZIP контейнер', jpg: 'вече е компресиран (JPEG)', store: 'метод без компресия' };
const CLOSE = 15; // percentage points

const ROWS = GROUPS.map(g => {
  const fs = groupFiles(g);
  return { id: g.id, label: g.label, sub: `<b>${fs.length === 1 ? fs[0].name : fs.length + ' файла'}</b> · ${fmt(sum(fs, 'size'))}`, size: sum(fs, 'size'), packed: sum(fs, 'z6') };
}).concat([{ id: 'store', label: 'Архив с метод Store', sub: `<b>всички 6 файла</b> · ${fmtMB(TOTAL)}`, size: TOTAL, packed: Math.round(TOTAL * 1.002) }]);

const pctOf = (r: any) => Math.min(100, Math.round(100 * r.packed / r.size));

export function render(comp: ComponentData) {
  // the word trip_files in the lead downloads the archive the measurements come from
  const lead = comp.filesHref ? rich(comp.lead).replace('<strong>trip_files</strong>', `<a href="${esc(comp.filesHref)}" target="_blank" rel="noopener"><strong>trip_files</strong></a>`) : rich(comp.lead);
  const id = comp.id || 'predict-measure';
  return `
    <section id="${esc(id)}" class="component il-card it32 sbx ar-box pm-card">
      ${comp.lead ? `<p class="sbx-intro">${lead}</p>` : ''}
      <div class="sbx-panel">${bar(esc(comp.title || ''), score('Резултат'))}<div class="sbx-panel-body">
      <div class="pm-list">${ROWS.map(r => `
        <div class="pm-item" data-g="${r.id}">
          <div class="pm-head"><strong>${esc(r.label)}</strong><small>${r.sub}</small></div>
          <div class="pm-slider">
            <input type="range" class="pm-range" min="0" max="100" step="1" value="100" aria-label="Прогноза за размера Packed на ${esc(r.label)} като процент от началния размер Size">
            <span class="pm-truth" hidden></span>
          </div>
          <div class="pm-out"><span class="pm-guess">100 %</span><span class="pm-real" hidden></span></div>
        </div>`).join('')}
      </div>
      <div class="pm-scale" aria-hidden="true"><span>0 % (максимално свиване)</span><span>100 % (без промяна в размера)</span></div>
      </div></div>
      <div class="l31-actions">
        <button type="button" class="sbx-btn sbx-act pm-show">Провери реалните размери</button>
        <button type="button" class="sbx-btn sbx-act pm-reset">Нов опит</button>
      </div>
    </section>`;
}

export function init(comp: ComponentData) {
  const root = document.getElementById(comp.id || 'predict-measure');
  if (!root) return;
  const show = root.querySelector<HTMLButtonElement>('.pm-show')!;
  let shown = false;

  const items = () => [...root.querySelectorAll<HTMLElement>('.pm-item')];
  const fill = (input: any) => input.style.setProperty('--v', input.value + '%');

  function sync() {
    items().forEach(el => {
      const input = el.querySelector<HTMLInputElement>('.pm-range')!;
      fill(input);
      el.querySelector<HTMLElement>('.pm-guess')!.textContent = `${input.value} % от Size`;
    });
    show.disabled = shown;
  }

  function reveal() {
    shown = true;
    let hit = 0;
    items().forEach(el => {
      const r = ROWS.find(x => x.id === el.dataset.g);
      const input = el.querySelector<HTMLInputElement>('.pm-range')!;
      const real = pctOf(r), guess = Number(input.value);
      const ok = Math.abs(guess - real) <= CLOSE;
      if (ok) hit++;
      input.disabled = true;
      const mark = el.querySelector<HTMLElement>('.pm-truth')!;
      mark.hidden = false; mark.style.left = `calc(${real}% + ${11 - 0.22 * real}px)`; // same centre as the slider thumb at this value
      const out = el.querySelector<HTMLElement>('.pm-real')!;
      out.hidden = false;
      out.innerHTML = `Packed ${fmt(r!.packed)} · ${real} % · <em>${esc(TAG[r!.id])}</em>`;
      el.classList.toggle('is-ok', ok); el.classList.toggle('is-bad', !ok);
    });
    show.disabled = true;
    showScore(root!, hit, ROWS.length, hit >= 4);
  }

  function reset() {
    shown = false;
    items().forEach(el => {
      const input = el.querySelector<HTMLInputElement>('.pm-range')!;
      input.disabled = false; input.value = '100';
      el.querySelector<HTMLElement>('.pm-truth')!.hidden = true;
      el.querySelector<HTMLElement>('.pm-real')!.hidden = true;
      el.classList.remove('is-ok', 'is-bad');
    });
    root!.querySelector<HTMLElement>('.ar-score')!.style.visibility = 'hidden';
    sync();
  }

  // A slider left at 100 % ("does not shrink") is a prediction too, so the check is open from the start
  root.addEventListener('input', e => {
    if ((e.target as Element).closest('.pm-range') && !shown) sync();
  });
  root.addEventListener('click', e => {
    if ((e.target as Element).closest<HTMLElement>('.pm-show') && !show.disabled) { reveal(); return; }
    if ((e.target as Element).closest<HTMLElement>('.pm-reset')) reset();
  });

  reset();
}
