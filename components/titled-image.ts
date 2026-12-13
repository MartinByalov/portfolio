import { isVideoMediaPath } from '../utils/media.js';

function sanitizePath(src: string) {
  if (!src) return '';
  return src.replace(/^\[IMAGE_PLACEHOLDER:\s*/, '').replace(/\]$/, '').trim();
}

function deriveLocalFallback(src: string) {
  if (!src) return '';
  const cleaned = sanitizePath(src);
  const cdnMatch = cleaned.match(/^https?:\/\/it-media-assets\.pages\.dev\/(.+)$/i);
  if (cdnMatch) return `/${cdnMatch[1].replace(/^\/+/, '')}`;
  if (/^https?:\/\//i.test(cleaned) || cleaned.startsWith('data:')) return '';
  return `/${cleaned.replace(/^\/+/, '')}`;
}

function renderImageOrPlaceholder(src: string, alt = '', caption = '', fullWidth = false) {
  if (!src) return '';
  const cleanPath = sanitizePath(src);
  const localFallback = deriveLocalFallback(src);
  const fallbackAttr = localFallback ? ` data-fallback-local="${localFallback}"` : '';
  const label = alt || caption || 'Изображение';
  const displayTitle = label;
  const sizeStyle = fullWidth ? 'width: 100%; max-width: 100%;' : 'max-width: 100%;';
  
  if (isVideoMediaPath(cleanPath)) {
    return `
    <div class="titled-img-wrapper" style="position: relative;">
      <video src="${src}" data-media-src="${src}" aria-label="${displayTitle}" autoplay loop muted playsinline preload="auto" disablepictureinpicture style="${sizeStyle} height: auto; display: block; border-radius: 12px; margin: 0 auto;" onloadeddata="this.play().catch(function(){});" onerror="if(window.__portfolioMediaFallback && window.__portfolioMediaFallback(this)) return; this.onerror=null;"></video>
    </div>
  `;
  }
  return `
    <div class="titled-img-wrapper" style="position: relative;">
      <img src="${src}" data-media-src="${src}"${fallbackAttr} alt="${displayTitle}" data-path="${cleanPath}" style="${sizeStyle} height: auto; display: block; border-radius: 12px; margin: 0 auto;" onerror="if(window.__portfolioMediaFallback && window.__portfolioMediaFallback(this)) return; if(this.dataset.fallbackLocal && this.getAttribute('src') !== this.dataset.fallbackLocal){ this.src = this.dataset.fallbackLocal; return; } this.onerror=null;this.outerHTML='<div class=\\'image-placeholder-box\\' style=\\'background: var(--surface-alt, #f8fafc); border: 2px dashed #cbd5e1; border-radius: 12px; padding: 2rem 1.5rem; text-align: center; color: #64748b; margin: 0.5rem auto;\\'><i class=\\'fas fa-image\\' style=\\'font-size: 2.5rem; color: #3b82f6; margin-bottom: 0.75rem; display: block;\\'></i><strong style=\\'display: block; font-size: 1rem; color: #1e293b; margin-bottom: 0.35rem; font-family: monospace;\\'>' + this.getAttribute('data-path') + '</strong><span>' + (this.getAttribute('alt') || '') + '</span></div>';" />
    </div>
  `;
}

export function render(comp: ComponentData) {
  return `
    <div id="${comp.id}" class="titled-image-container" style="margin: 2rem 0; text-align: center;">
      <div class="titled-image-frame${comp.fullWidth ? ' is-full' : ''}">
        ${renderImageOrPlaceholder(comp.src, comp.alt, comp.caption, Boolean(comp.fullWidth))}
      </div>
    </div>
  `;
}
