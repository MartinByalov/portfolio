function sanitizePath(src: string) {
  if (!src) return '';
  return src.replace(/^\[IMAGE_PLACEHOLDER:\s*/, '').replace(/\]$/, '').trim();
}

function renderImageOrPlaceholder(src: string, alt = '') {
  if (!src) return '';
  const cleanPath = sanitizePath(src);
  const displayTitle = esc(alt || 'Изображение');
  const shortName = cleanPath.split('/').pop() || cleanPath;
  return `
    <div style="height: 220px; width: 100%; display: flex; align-items: center; justify-content: center; margin: 0.75rem 0; overflow: hidden; border-radius: 10px; background: rgba(0,0,0,0.02); position: relative;">
      <img src="${esc(src)}" data-media-src="${esc(src)}" alt="${displayTitle}" data-path="${esc(cleanPath)}" style="display: none; max-width: 100%; max-height: 100%; height: 220px; width: 100%; object-fit: contain; border-radius: 10px;" onload="this.style.display='block'; var p=this.nextElementSibling; if(p) p.style.display='none';" onerror="if(window.__portfolioMediaFallback && window.__portfolioMediaFallback(this)) return; this.onerror=null;" />
      <div class="image-placeholder-box" style="background: var(--surface-alt, #f8fafc); border: 2px dashed #cbd5e1; border-radius: 10px; padding: 1.15rem 1rem; text-align: center; color: #64748b; height: 220px; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 0.45rem; width: 100%; box-sizing: border-box;">
        <i class="fas fa-diagram-project" style="font-size: 1.9rem; color: #94a3b8; display: block;"></i>
        <strong style="display: block; font-size: 0.85rem; color: #334155; font-family: monospace;">${esc(shortName)}</strong>
        <span style="font-size: 0.85rem; color: #64748b;">${displayTitle}</span>
      </div>
    </div>
  `;
}

function esc(s: unknown) {
  return String(s == null ? '' : s).replace(/[&<>"']/g, function (ch) {
    return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch as '&' | '<' | '>' | '"' | "'"];
  });
}

export function render(comp: ComponentData) {
  const id = comp.id || 'before-after-slider';
  const title = comp.title || '';
  const beforeLabel = comp.beforeLabel || 'Преди';
  const beforeDesc = comp.beforeDescription || '';
  const afterLabel = comp.afterLabel || 'След';
  const afterDesc = comp.afterDescription || '';

  const hasImages = comp.beforeImage || comp.afterImage;

  if (hasImages) {
    return `
      <div class="interactive-slider-card" id="${id}" style="margin: 3rem 0; padding: 2rem; background: var(--surface-alt, #f8fafc); border-radius: 16px; border: 1px solid var(--border-color, #e2e8f0);">
        <div style="text-align: center; max-width: 700px; margin: 0 auto 1.75rem auto;">
          ${comp.badge ? `<span style="background: #fef2f2; color: #991b1b; padding: 0.25rem 0.75rem; border-radius: 15px; font-size: 0.85rem; font-weight: 700; text-transform: uppercase;">${esc(comp.badge)}</span>` : ''}
          <h3 style="margin: 0.5rem 0 0.25rem 0; font-size: 1.6rem; color: var(--text-color);">${title}</h3>
        </div>

        <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 1.5rem; align-items: stretch;">
          <div style="background: var(--surface, #ffffff); border: 2px solid #ef4444; border-radius: 12px; padding: 1.5rem; text-align: center; display: flex; flex-direction: column; justify-content: space-between;">
            <div>
              <span style="background: #fef2f2; color: #991b1b; padding: 0.35rem 0.85rem; border-radius: 20px; font-weight: 700; font-size: 0.9rem; display: inline-block; margin-bottom: 0.5rem;">
                ${beforeLabel}
              </span>
              ${renderImageOrPlaceholder(comp.beforeImage, beforeLabel)}
            </div>
            <p style="margin: 0.5rem 0 0 0; font-size: 0.95rem; color: var(--text-color); font-weight: 500; line-height: 1.5;">${beforeDesc}</p>
          </div>

          <div style="background: var(--surface, #ffffff); border: 2px solid #10b981; border-radius: 12px; padding: 1.5rem; text-align: center; display: flex; flex-direction: column; justify-content: space-between;">
            <div>
              <span style="background: #f0fdf4; color: #166534; padding: 0.35rem 0.85rem; border-radius: 20px; font-weight: 700; font-size: 0.9rem; display: inline-block; margin-bottom: 0.5rem;">
                ${afterLabel}
              </span>
              ${renderImageOrPlaceholder(comp.afterImage, afterLabel)}
            </div>
            <p style="margin: 0.5rem 0 0 0; font-size: 0.95rem; color: var(--text-color); font-weight: 500; line-height: 1.5;">${afterDesc}</p>
          </div>
        </div>
      </div>
    `;
  }

  // Fallback to text search before-after slider
  const titleIcon = comp.showIcon !== false ? '<i class="fas fa-sliders"></i> ' : '';

  return `
    <div class="interactive-slider-card" id="${id}">
      <div class="interactive-card-header">
        <div class="interactive-card-badge">
          ${titleIcon}<span>${title}</span>
        </div>
      </div>

      <div class="slider-comparison-box">
        <div class="slider-views-container">
          <div class="slider-side slider-side-before">
            <div class="slider-side-header">
              <span class="slider-badge badge-before"><i class="fas fa-search"></i> ${beforeLabel}</span>
            </div>
            <p class="slider-desc">${beforeDesc}</p>
          </div>

          <div class="slider-side slider-side-after">
            <div class="slider-side-header">
              <span class="slider-badge badge-after"><i class="fas fa-check"></i> ${afterLabel}</span>
            </div>
            <p class="slider-desc">${afterDesc}</p>
          </div>
        </div>
      </div>
    </div>
  `;
}

export function init(comp: ComponentData) {
  // Simple slider view
}
