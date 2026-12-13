function sanitizePath(src: string) {
  if (!src) return '';
  return src.replace(/^\[IMAGE_PLACEHOLDER:\s*/, '').replace(/\]$/, '').trim();
}

function renderImageOrPlaceholder(src: string, alt = '') {
  if (!src) return '';
  const cleanPath = sanitizePath(src);
  return `
    <img class="infographic-img" src="${src}" data-media-src="${src}" alt="${alt}" data-path="${cleanPath}" onerror="if(window.__portfolioMediaFallback && window.__portfolioMediaFallback(this)) return; this.onerror=null;" />
  `;
}

export function render(comp: ComponentData) {
  const sections = comp.sections || [];
  const colors = ["#7c3aed", "#dc2626", "#d97706", "#059669", "#2563eb", "#0891b2"];

  const sectionsHtml = sections.map((sec: any, idx: number) => {
    const color = colors[idx % colors.length];
    return `
      <div class="infographic-section${comp.colored ? ' is-colored' : ''}" style="--k: ${color}">
        <span class="infographic-pill">${sec.title}</span>
        ${sec.technology ? `<div class="infographic-tech">${sec.technology}</div>` : ''}
        ${renderImageOrPlaceholder(sec.image, sec.title)}
        ${sec.examples ? `<div class="infographic-examples"><strong>Примери:</strong> ${sec.examples}</div>` : ''}
        ${sec.description ? `<p class="infographic-desc">${sec.description}</p>` : ''}
      </div>
    `;
  }).join('');

  const hasHeader = Boolean(comp.badge || comp.title || comp.subtitle);
  const is2x2 = comp.layout === '2x2';

  return `
    <div id="${comp.id}" class="infographic-container">
      ${hasHeader ? `
        <div class="infographic-header">
          ${comp.badge ? `<span class="infographic-badge">${comp.badge}</span>` : ''}
          ${comp.title ? `<div class="lb-viz-title lb-viz-pill">${comp.title}</div>` : ''}
          ${comp.subtitle ? `<p>${comp.subtitle}</p>` : ''}
        </div>
      ` : ''}

      <div class="infographic-grid${comp.layout === 'pyramid' ? ' infographic-pyramid' : is2x2 ? ' infographic-grid-2x2' : sections.length === 6 ? ' infographic-grid-3' : ''}">
        ${sectionsHtml}
      </div>
    </div>
  `;
}
