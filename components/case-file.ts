// Case file (lesson 3.1, section 7): identify relevant evidence facts and order response steps; fact contract { text, relevant, why }

function esc(s: unknown) {
  return String(s == null ? '' : s).replace(/[&<>"']/g, ch => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  }[ch as '&' | '<' | '>' | '"' | "'"]));
}

export function render(comp: ComponentData) {
  const id = comp.id || 'case-file';
  const facts = comp.facts || [];
  return `
    <section id="${esc(id)}" class="component il-card it31 cf-card">
      <h3>${esc(comp.title || '')}</h3>
      ${comp.lead ? `<p class="pil-desc">${esc(comp.lead)}</p>` : ''}
      <div class="cf-facts">${facts.map((f: any, i: number) => `<label class="cf-fact"><input type="checkbox" class="cf-box" data-i="${i}"><span>${esc(f.text)}</span></label>`).join('')}</div>
      <div class="l31-actions">
        <button type="button" class="pc-btn primary cf-check">Провери</button>
        <button type="button" class="pc-btn cf-reset">Нов опит</button>
      </div>
      <div class="pil-feedback cf-feedback" aria-live="polite"></div>
    </section>`;
}

export function init(comp: ComponentData) {
  const root = document.getElementById(comp.id || 'case-file');
  if (!root) return;
  const facts = comp.facts || [];
  const fb = root.querySelector<HTMLElement>('.cf-feedback')!;
  const boxes = () => [...root.querySelectorAll<HTMLInputElement>('.cf-box')];
  const clearMarks = () => root.querySelectorAll<HTMLElement>('.cf-fact').forEach(r => r.classList.remove('is-right', 'is-wrong'));

  root.querySelector<HTMLElement>('.cf-facts')!.addEventListener('change', clearMarks);

  root.querySelector<HTMLElement>('.cf-reset')!.addEventListener('click', () => {
    boxes().forEach(b => { b.checked = false; });
    clearMarks();
    fb.className = 'pil-feedback cf-feedback';
    fb.innerHTML = '';
  });

  root.querySelector<HTMLElement>('.cf-check')!.addEventListener('click', () => {
    const lines: any[] = [];
    let wrong = 0;
    boxes().forEach(b => {
      const f = facts[Number(b.dataset.i)];
      const row = b.closest<HTMLElement>('.cf-fact')!;
      const right = !!f.relevant === b.checked;
      row.classList.toggle('is-right', right && b.checked);
      row.classList.toggle('is-wrong', !right);
      if (!right) {
        wrong++;
        lines.push(`<li class="l31-no"><strong>${esc(f.text)}</strong> - ${f.relevant ? 'Този факт е важен за диагнозата' : 'Този факт няма отношение към техническия проблем'}: ${esc(f.why)}</li>`);
      }
    });
    const total = facts.filter((f: any) => f.relevant).length;
    const found = boxes().filter(b => b.checked && facts[Number(b.dataset.i)].relevant).length;
    fb.className = 'pil-feedback cf-feedback ' + (wrong === 0 ? 'ok' : 'bad');
    fb.innerHTML = `<strong>Резултат ${found} от ${total}.</strong> ${wrong === 0
      ? esc(comp.success || '')
      : 'Открити са пропуснати важни следи или са маркирани несъществени факти.'}${lines.length ? `<ul>${lines.join('')}</ul>` : ''}`;
  });
}
