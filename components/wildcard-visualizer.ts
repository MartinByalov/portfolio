// Wildcard visualizer component demonstrating * and ? pattern matching in Windows 11

function esc(s: unknown) {
  return String(s == null ? '' : s).replace(/[&<>"']/g, function (ch) {
    return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch as '&' | '<' | '>' | '"' | "'"];
  });
}

export function render(comp: ComponentData) {
  const id = comp.id || 'wildcard-visualizer';
  const title = comp.title || '';
  const symbols = comp.symbols || [];

  const cardsHtml = symbols.map((item: any, idx: number) => {
    const examples = (item.examples || []).map((ex: any) => `<li><code>${esc(ex).replace(/[^\s„“]+\.(?:docx|pptx|pdf|txt)/g, '<strong>$&</strong>')}</code></li>`).join('');
    return `
      <div class="wildcard-card" style="--k: ${esc(item.color || '#2563eb')}">
        <div class="wildcard-header">
          <span class="wildcard-symbol-badge" style="background: ${esc(item.color || '#2563eb')}">${esc(item.symbol)}</span>
        </div>
        <p class="wildcard-rule">${esc(item.rule)}</p>
        <div class="wildcard-examples-box">
          <span class="wildcard-examples-title"><i class="fas fa-terminal"></i> Примери:</span>
          <ul class="wildcard-examples-list">${examples}</ul>
        </div>
      </div>
    `;
  }).join('');

  return `
    <div class="interactive-wildcard-card" id="${esc(id)}">
      <div class="interactive-card-header">
        <div class="interactive-card-badge">
          <span>${esc(title)}</span>
        </div>
      </div>
      <div class="wildcard-grid">
        ${cardsHtml}
      </div>
    </div>
  `;
}

export function init(comp: ComponentData) {
  // Static visualizer cards
}
