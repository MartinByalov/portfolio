import { isVideoMediaPath } from '../utils/media.js';

function sanitizePath(src: string) {
  if (!src) return '';
  return src.replace(/^\[IMAGE_PLACEHOLDER:\s*/, '').replace(/\]$/, '').trim();
}

function renderImageOrPlaceholder(src: string, alt = '') {
  if (!src) return '';
  const cleanPath = sanitizePath(src);
  const displayTitle = esc(alt || 'Изображение');
  if (isVideoMediaPath(cleanPath)) {
    return `
    <div class="ba-image-frame">
      <video src="${esc(src)}" data-media-src="${esc(src)}" aria-label="${displayTitle}" autoplay loop muted playsinline preload="auto" disablepictureinpicture onloadeddata="this.play().catch(function(){});" onerror="if(window.__portfolioMediaFallback && window.__portfolioMediaFallback(this)) return; this.onerror=null;"></video>
    </div>
  `;
  }
  return `
    <div class="ba-image-frame">
      <img src="${esc(src)}" data-media-src="${esc(src)}" alt="${displayTitle}" data-path="${esc(cleanPath)}" onerror="if(window.__portfolioMediaFallback && window.__portfolioMediaFallback(this)) return; this.onerror=null;" />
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
      <div class="interactive-slider-card ba-images" id="${id}">
        <div class="ba-head">
          ${comp.badge ? `<span class="ba-badge">${esc(comp.badge)}</span>` : ''}
          <div class="lb-viz-title lb-viz-pill">${title}</div>
        </div>
        <div class="ba-grid">
          <div class="ba-side" style="--k: #dc2626">
            <span class="ba-label">${beforeLabel}</span>
            ${renderImageOrPlaceholder(comp.beforeImage, beforeLabel)}
            <p>${beforeDesc}</p>
          </div>
          <div class="ba-side" style="--k: #059669">
            <span class="ba-label">${afterLabel}</span>
            ${renderImageOrPlaceholder(comp.afterImage, afterLabel)}
            <p>${afterDesc}</p>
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
