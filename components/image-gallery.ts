function sanitizePath(src: string) {
  if (!src) return '';
  return src.replace(/^\[IMAGE_PLACEHOLDER:\s*/, '').replace(/\]$/, '').trim();
}

function renderMedia(item: any) {
  const cleanPath = sanitizePath(item.src || '');
  const label = item.alt || item.title || 'Изображение';
  const displayTitle = label;
  return `<img src="${item.src}" data-media-src="${item.src}" alt="${displayTitle}" data-path="${cleanPath}" style="width: 100%; height: 100%; object-fit: cover;" onerror="if(window.__portfolioMediaFallback && window.__portfolioMediaFallback(this)) return; this.onerror=null;this.parentElement.innerHTML='<div class=\\'gallery-placeholder\\'><i class=\\'fas fa-image\\'></i><strong style=\\'font-family: monospace;\\'>' + this.getAttribute('data-path') + '</strong><span>' + (this.getAttribute('alt') || '') + '</span></div>';" />`;
}

export function render(comp: ComponentData) {
  const itemsHtml = comp.items.map((item: any) => `
    <div class="gallery-item" style="display: flex; flex-direction: column; background: var(--surface); border-radius: 8px; overflow: hidden; box-shadow: 0 1px 3px rgba(0,0,0,0.1);">
      <div style="height: 200px; background: #f3f4f6; display: flex; align-items: center; justify-content: center; overflow: hidden;">
        ${renderMedia(item)}
      </div>
      <div style="padding: 0.75rem; text-align: center;">
        <span style="font-weight: 500; font-size: 0.95rem; color: var(--text-color);">${item.title}</span>
      </div>
    </div>
  `).join('');

  const cols = Number(comp.columns);
  const gridCols = Number.isInteger(cols) && cols > 0
    ? `repeat(${cols}, minmax(0, 1fr))`
    : 'repeat(auto-fit, minmax(200px, 1fr))';

  return `
    <div id="${comp.id}" class="image-gallery-container" style="margin: 2rem 0;">
      ${comp.title ? `<h3 style="margin-bottom: 1rem;">${comp.title}</h3>` : ''}
      <div class="gallery-grid" style="display: grid; grid-template-columns: ${gridCols}; gap: 1rem;">
        ${itemsHtml}
      </div>
    </div>
  `;
}
