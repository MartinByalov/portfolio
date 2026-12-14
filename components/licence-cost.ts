// Licence cost (lesson 3.1, section 1). The learner sets the number of computers and the period
// and compares the total cost of each licence model as bars. Prices are example values in euro.
// Option contract: { name, perPcPerYear, freeYears, note }. freeYears = years without payment.

function esc(s: unknown) {
  return String(s == null ? '' : s).replace(/[&<>"']/g, ch => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  }[ch as '&' | '<' | '>' | '"' | "'"]));
}

const YEARS = [1, 2, 3];

export function render(comp: ComponentData) {
  const id = comp.id || 'licence-cost';
  const min = comp.min || 1, max = comp.max || 60, start = comp.start || 25;
  return `
    <section id="${esc(id)}" class="component il-card it31 sbx lc-card">
      <div class="lb-viz-title lb-viz-pill sbx-title">${esc(comp.title || '')}</div>
      ${comp.lead ? `<p class="sbx-intro">${esc(comp.lead)}</p>` : ''}
      <div class="lc-controls">
        <div class="lc-ctl">
          <label class="lc-range-label" for="${esc(id)}-range">Компютри в училището: <strong class="lc-count">${start}</strong></label>
          <input type="range" id="${esc(id)}-range" class="lc-range" min="${min}" max="${max}" value="${start}">
        </div>
        <div class="lc-ctl">
          <p class="lc-range-label">Период на използване</p>
          <div class="pc-chips lc-years" role="group" aria-label="Период на използване">
            ${YEARS.map(y => `<button type="button" class="pc-chip lc-year${y === 1 ? ' on' : ''}" data-y="${y}" aria-pressed="${y === 1}">${y} ${y === 1 ? 'година' : 'години'}</button>`).join('')}
          </div>
        </div>
      </div>
      <div class="lc-rows"></div>
      <p class="l31-muted lc-example">Посочените цени са примерни и служат за сравнение между лицензионните модели.<br>В реална ситуация винаги се проверява актуалната оферта на производителя.</p>
    </section>`;
}

export function init(comp: ComponentData) {
  const root = document.getElementById(comp.id || 'licence-cost');
  if (!root) return;
  const options = comp.options || [];
  const range = root.querySelector<HTMLInputElement>('.lc-range')!;
  const count = root.querySelector<HTMLElement>('.lc-count')!;
  const rows = root.querySelector<HTMLElement>('.lc-rows')!;
  let years = 1;

  const money = (v: any) => `${v.toLocaleString('bg-BG')} €`;

  function total(o: any, n: number, y: any) {
    const paidYears = Math.max(0, y - (o.freeYears || 0));
    return (o.perPcPerYear || 0) * n * paidYears;
  }

  function paint() {
    const n = Number(range.value);
    count.textContent = n as any;
    const costs = options.map((o: any) => total(o, n, years));
    const top = Math.max(1, ...costs);
    rows.innerHTML = options.map((o: any, i: number) => {
      const cost = costs[i];
      const pct = Math.round((cost / top) * 100);
      const paid = Math.max(0, years - (o.freeYears || 0));
      const detail = !o.perPcPerYear ? 'без лицензионна такса'
        : paid === 0 ? 'в рамките на пробния период'
        : `${money(o.perPcPerYear)} × ${n} компютъра × ${paid} г.${o.freeYears ? ' (след пробния период)' : ''}`;
      return `<div class="lc-row">
        <div class="lc-name"><strong>${esc(o.name)}</strong><small class="l31-muted">${esc(o.note || '')}</small></div>
        <div class="lc-bar" aria-hidden="true"><span class="lc-bar-fill" style="width:${pct}%"></span></div>
        <div class="lc-cost"><span class="lc-value">${money(cost)}</span><small class="l31-muted">${esc(detail)}</small></div>
      </div>`;
    }).join('');
  }

  range.addEventListener('input', paint);
  root.querySelector<HTMLElement>('.lc-years')!.addEventListener('click', e => {
    const b = (e.target as Element).closest<HTMLElement>('.lc-year');
    if (!b) return;
    years = Number(b.dataset.y);
    root.querySelectorAll<HTMLElement>('.lc-year').forEach(x => {
      const on = x === b;
      x.classList.toggle('on', on);
      x.setAttribute('aria-pressed', String(on));
    });
    paint();
  });
  paint();
}
