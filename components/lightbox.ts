// Universal Image Lightbox Modal Component
// Displays clean enlarged image or looping video preview in a popup modal

import { isVideoMediaPath } from '../utils/media.js';

declare global {
  interface Window {
    __initDezoomVideo?: (video: any) => void;
  }
}

let overlay: any = null;
let activeImg: any = null;
let activeVideo: any = null;

function ensureOverlay() {
  if (overlay) return overlay;
  overlay = document.createElement('div');
  overlay.className = 'lb-lightbox';
  overlay.setAttribute('role', 'dialog');
  overlay.setAttribute('aria-modal', 'true');
  overlay.setAttribute('aria-label', 'Преглед на изображението');
  overlay.innerHTML = `
    <div class="lb-lightbox-stage">
      <button type="button" class="lb-lightbox-close" aria-label="Затвори (Esc)" title="Затвори (Esc)">
        <i class="fas fa-xmark"></i>
      </button>
      <img class="lb-lightbox-img" alt="" />
      <video class="lb-lightbox-video" autoplay loop muted playsinline controls style="display:none;"></video>
    </div>
  `;
  document.body.appendChild(overlay);

  const closeBtn = overlay.querySelector('.lb-lightbox-close');
  closeBtn.addEventListener('click', closeLightbox);

  overlay.addEventListener('click', (e: Event) => {
    if (e.target === overlay || (e.target as Element).closest<HTMLElement>('.lb-lightbox-close')) {
      closeLightbox();
    }
  });

  return overlay;
}

export function openLightbox(src: string, alt: string, forceVideo = false, opts: any = {}) {
  if (!src) return;
  const box = ensureOverlay();
  const img = box.querySelector('.lb-lightbox-img');
  const video = box.querySelector('.lb-lightbox-video');
  const isVideo = forceVideo || isVideoMediaPath(src);

  if (isVideo) {
    img.style.display = 'none';
    img.src = '';
    activeImg = null;
    video.style.display = 'block';
    video.loop = opts.loop !== false;
    video.muted = opts.unmuted ? false : true;
    video.volume = opts.noAudio ? 0 : (video.volume || 1);
    video.onvolumechange = opts.noAudio ? () => { video.muted = true; video.volume = 0; } : null;
    if (opts.dezoom && Number(opts.dezoom) > 1 && window.__initDezoomVideo) {
      video.dataset.dezoom = String(opts.dezoom);
      delete video.dataset.dezoomBound;
      video.onloadedmetadata = () => window.__initDezoomVideo!(video);
    } else {
      delete video.dataset.dezoom;
      delete video.dataset.dezoomBound;
      video.style.transform = '';
      video.onloadedmetadata = null;
    }
    video.src = src;
    video.setAttribute('aria-label', alt || '');
    video.play().catch(() => {});
    activeVideo = video;
  } else {
    video.pause();
    video.removeAttribute('src');
    video.load();
    video.style.display = 'none';
    activeVideo = null;
    img.style.display = 'block';
    img.src = src;
    img.alt = alt || '';
    activeImg = img;
  }

  box.classList.add('open');
  document.body.classList.add('lb-lightbox-open');
}

export function closeLightbox() {
  if (!overlay) return;
  overlay.classList.remove('open');
  document.body.classList.remove('lb-lightbox-open');
  if (activeImg) {
    activeImg.src = '';
    activeImg = null;
  }
  if (activeVideo) {
    activeVideo.pause();
    activeVideo.removeAttribute('src');
    activeVideo.load();
    activeVideo = null;
  }
}

function isZoomableImage(img: any) {
  if (!img) return false;
  if (img.classList.contains('lb-lightbox-img')) return false;
  if (img.classList.contains('no-lightbox') || img.dataset.noLightbox === 'true') return false;
  if (img.closest('.ideas-showcase-section, .idea-window, .exp-slider')) return false;

  // Exclude tiny icons or avatars (ignore placeholder 1x1 size while loading)
  if (img.naturalWidth > 0 && img.naturalWidth < 40 && img.naturalHeight > 0 && img.naturalHeight < 40) return false;
  const rect = img.getBoundingClientRect();
  if (rect.width > 1 && rect.width < 40 && rect.height > 1 && rect.height < 40) return false;

  const src = img.currentSrc || img.src || '';
  if (!src || src.startsWith('data:image/svg') || src.includes('IMAGE_PLACEHOLDER')) return false;

  return true;
}

export function initLightbox(scope: ParentNode = document) {
  if (!scope) return;

  const images = scope.querySelectorAll<HTMLImageElement>(
    '.lesson-body img, .titled-image-container img, .image-placeholder-container img, .image-placeholder-wrapper img, .lesson-inline-media-card img, .person-card img, .timeline-component-container img, .era-panel img, .generation-hardware-sorter-container img, .apple-vs-pravetz-container img, .scale-comparison-container img, .technology-comparison-container img, .interactive-workbench-container img, .interactive-cutaway-container img, .lb-image img, .lb-gallery-item img, .viz-node-img img, .adiagram-image img'
  );

  images.forEach(img => {
    if (img.dataset.lightboxBound) return;
    img.dataset.lightboxBound = 'true';

    const applyZoom = () => {
      if (!isZoomableImage(img)) return;
      img.classList.add('lb-zoomable');
      if (!img.getAttribute('title')) {
        img.setAttribute('title', 'Кликнете за преглед в пълен размер');
      }
    };

    if (img.complete && img.naturalWidth > 0) {
      applyZoom();
    } else {
      img.addEventListener('load', applyZoom, { once: true });
      applyZoom();
    }
  });
}

// Global delegated event listener so all images and GIF-mode videos across lessons trigger the popup
if (typeof document !== 'undefined') {
  document.addEventListener('click', (e) => {
    const videoTrigger = (e.target as Element).closest<HTMLElement>('[data-lightbox-video]');
    if (videoTrigger) {
      const src = videoTrigger.dataset.lightboxVideo;
      if (src) {
        e.preventDefault();
        e.stopPropagation();
        openLightbox(src, videoTrigger.dataset.lightboxTitle || '', true, {
          unmuted: videoTrigger.dataset.lightboxUnmuted === 'true',
          loop: videoTrigger.dataset.lightboxLoop !== 'false'
        });
      }
      return;
    }

    const video = (e.target as Element).closest<HTMLVideoElement>('video.lesson-placeholder-video, video.lesson-video-gif');
    if (video && !video.classList.contains('lb-lightbox-video')) {
      const src = video.currentSrc || video.src;
      if (src) {
        e.preventDefault();
        e.stopPropagation();
        openLightbox(src, video.getAttribute('aria-label') || '', true, {
          noAudio: video.dataset.noAudio === 'true',
          dezoom: video.dataset.dezoom
        });
      }
      return;
    }

    const img = (e.target as Element).closest('img');
    if (!img) {
      const card = (e.target as Element).closest<HTMLElement>('.lesson-inline-media-card.image-loaded, .image-placeholder-container.image-loaded, .image-placeholder-wrapper.image-loaded');
      if (card) {
        const cardImg = card.querySelector('img');
        if (cardImg && isZoomableImage(cardImg)) {
          e.preventDefault();
          e.stopPropagation();
          const src = cardImg.currentSrc || cardImg.src;
          const alt = cardImg.getAttribute('alt') || '';
          openLightbox(src, alt);
          return;
        }
        const cardVideo = card.querySelector<HTMLVideoElement>('video.lesson-placeholder-video');
        if (cardVideo) {
          const src = cardVideo.currentSrc || cardVideo.src;
          if (src) {
            e.preventDefault();
            e.stopPropagation();
            openLightbox(src, cardVideo.getAttribute('aria-label') || '', true);
          }
        }
      }
      return;
    }

    if (
      img.closest<HTMLElement>('.lesson-body, #view-root, .titled-image-container, .timeline-component-container, .interactive-cards-container, .scale-comparison-container, .technology-comparison-container, .lb-gallery-item, .lb-image, .lesson-inline-media-card, .image-placeholder-container, .image-placeholder-wrapper')
    ) {
      if (!isZoomableImage(img)) return;
      e.preventDefault();
      e.stopPropagation();
      const src = img.currentSrc || img.src;
      const alt = img.getAttribute('alt') || '';
      openLightbox(src, alt);
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeLightbox();
  });
}
