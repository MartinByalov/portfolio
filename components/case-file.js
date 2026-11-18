// Case file (lesson 3.1, section 7). The learner marks the facts from the file that matter for the
// case. Check colours each fact and explains the wrong ones. The actions are ordered in a separate
// sequence block. Fact contract: { text, relevant, why }.

function esc(s) {
  return String(s == null ? '' : s).replace(/[&<>"']/g, ch => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  }[ch]));
}

export function render(comp) {
  const id = comp.id || 'case-file';
  const facts = comp.facts || [];
  return `
    <section id="${esc(id)}" class="component il-card cf-card">
      <h3>${esc(comp.title || '')}</h3>
      ${comp.lead ? `<p class="pil-desc">${esc(comp.lead)}</p>` : ''}
      <div class="cf-facts">${facts.map((f, i) => `<label class="cf-fact"><input type="checkbox" class="cf-box" data-i="${i}"><span>${esc(f.text)}</span></label>`).join('')}</div>
      <div class="l31-actions">
        <button type="button" class="pc-btn primary cf-check">Провери</button>
        <button type="button" class="pc-btn cf-reset">Нов опит</button>
      </div>
      <div class="pil-feedback cf-feedback" aria-live="polite"></div>
    </section>`;
}

export function init(comp) {
  const root = document.getElementById(comp.id || 'case-file');
  if (!root) return;
  const facts = comp.facts || [];
  const fb = root.querySelector('.cf-feedback');
  const boxes = () => [...root.querySelectorAll('.cf-box')];
  const clearMarks = () => root.querySelectorAll('.cf-fact').forEach(r => r.classList.remove('is-right', 'is-wrong'));

  root.querySelector('.cf-facts').addEventListener('change', clearMarks);

  root.querySelector('.cf-reset').addEventListener('click', () => {
    boxes().forEach(b => { b.checked = false; });
    clearMarks();
    fb.className = 'pil-feedback cf-feedback';
    fb.innerHTML = '';
  });

  root.querySelector('.cf-check').addEventListener('click', () => {
    const lines = [];
    let wrong = 0;
    boxes().forEach(b => {
      const f = facts[Number(b.dataset.i)];
      const row = b.closest('.cf-fact');
      const right = !!f.relevant === b.checked;
      row.classList.toggle('is-right', right && b.checked);
      row.classList.toggle('is-wrong', !right);
      if (!right) {
        wrong++;
        lines.push(`<li class="l31-no"><strong>${esc(f.text)}</strong> - ${f.relevant ? 'Този факт е важен за диагнозата' : 'Този факт няма отношение към техническия проблем'}: ${esc(f.why)}</li>`);
      }
    });
    const total = facts.filter(f => f.relevant).length;
    const found = boxes().filter(b => b.checked && facts[Number(b.dataset.i)].relevant).length;
    fb.className = 'pil-feedback cf-feedback ' + (wrong === 0 ? 'ok' : 'bad');
    fb.innerHTML = `<strong>Резултат ${found} от ${total}.</strong> ${wrong === 0
      ? esc(comp.success || 'Отлично! Отделихте всички ключови технически факти от излишната информация.')
      : 'Открити са пропуснати важни следи или са маркирани несъществени факти.'}${lines.length ? `<ul>${lines.join('')}</ul>` : ''}`;
  });
}
