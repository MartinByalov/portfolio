// Protected portfolio page renderer and slider (HTML decrypted only after server key release)
import { PORTFOLIO_BLOB } from './protected-blobs.js';
import { decryptProtectedHtml } from '../utils/protected-content.js';
import { clearPortfolioUnlock, getPortfolioContentKey } from './about.js';

export async function renderPortfolioPage(): Promise<string | null> {
  const key = getPortfolioContentKey();
  if (!key) return null;
  try {
    return await decryptProtectedHtml(PORTFOLIO_BLOB, key);
  } catch {
    clearPortfolioUnlock();
    return null;
  }
}

// Portfolio slider

let sliderCleanup: any = null;
let autoSlideTimeout: any = null;

const AUTO_SLIDE_DELAY = 6000;
const ANIM_TIME = 500;
const DRAG_THRESHOLD = 8;

export function initPortfolioPage() {
  const slider = document.getElementById('portfolio-slider')!;
  const pagi = document.getElementById('portfolio-pagi')!;
  if (!slider || !pagi) return;
  if (sliderCleanup) return;

  const slides = slider.querySelectorAll('.slide');
  const numOfSlides = slides.length - 1;
  let curSlide = 0;
  let animating = false;
  let diff = 0;

  const leftCtrl = document.querySelector('.slider-control.left');
  const rightCtrl = document.querySelector('.slider-control.right');

  function createBullets() {
    pagi.innerHTML = '';
    for (let i = 0; i <= numOfSlides; i++) {
      const li = document.createElement('li');
      li.className = 'slider-pagi__elem slider-pagi__elem-' + i + (i === 0 ? ' active' : '');
      li.dataset.page = String(i);
      pagi.appendChild(li);
    }
  }
  createBullets();
  const bullets = pagi.querySelectorAll('.slider-pagi__elem');

  function manageControls() {
    [leftCtrl, rightCtrl].forEach(c => c?.classList.remove('inactive'));
  }
  manageControls();

  function clearAuto() {
    if (autoSlideTimeout) { clearTimeout(autoSlideTimeout); autoSlideTimeout = null; }
  }

  function autoSlide() {
    clearAuto();
    autoSlideTimeout = setTimeout(() => {
      curSlide++;
      if (curSlide > numOfSlides) curSlide = 0;
      changeSlides();
    }, AUTO_SLIDE_DELAY);
  }

  function changeSlides(instant = false) {
    if (!instant) {
      animating = true;
      manageControls();
      slider.classList.add('animating');
      slider.offsetHeight;
      slides.forEach(s => s.classList.remove('active'));
      slides[curSlide]?.classList.add('active');
      setTimeout(() => {
        slider.classList.remove('animating');
        animating = false;
      }, ANIM_TIME);
    }

    clearAuto();
    bullets.forEach(b => b.classList.remove('active'));
    const activeBullet = pagi.querySelector('.slider-pagi__elem-' + curSlide);
    activeBullet?.classList.add('active');

    slider.style.transform = `translateX(${-curSlide * 100}%)`;
  }

  function updateSliderPosition() {
    slider.style.transform = `translateX(${-curSlide * 100}%)`;
  }

  // Auto-slide
  autoSlide();

  // Slider controls
  leftCtrl?.addEventListener('click', () => {
    if (animating) return;
    curSlide--;
    if (curSlide < 0) curSlide = numOfSlides;
    changeSlides();
    autoSlide();
  });

  rightCtrl?.addEventListener('click', () => {
    if (animating) return;
    curSlide++;
    if (curSlide > numOfSlides) curSlide = 0;
    changeSlides();
    autoSlide();
  });

  // Slider pagination
  pagi.addEventListener('click', (e) => {
    const target = (e.target as Element).closest<HTMLElement>('.slider-pagi__elem');
    if (!target || animating) return;
    const page = parseInt(target.dataset.page!, 10);
    if (page === curSlide) return;
    curSlide = page;
    changeSlides();
    autoSlide();
  });

  // Drag gesture support
  let isDragging = false;
  let startX = 0;
  let currentX = 0;

  slider.addEventListener('mousedown', (e) => {
    isDragging = true;
    startX = e.clientX;
    currentX = e.clientX;
    slider.classList.add('dragging');
    clearAuto();
  });

  document.addEventListener('mousemove', (e) => {
    if (!isDragging) return;
    currentX = e.clientX;
    diff = currentX - startX;
    updateSliderPosition();
  });

  document.addEventListener('mouseup', () => {
    if (!isDragging) return;
    isDragging = false;
    slider.classList.remove('dragging');
    if (Math.abs(diff) > DRAG_THRESHOLD) {
      if (diff < 0) {
        curSlide++;
        if (curSlide > numOfSlides) curSlide = 0;
      } else {
        curSlide--;
        if (curSlide < 0) curSlide = numOfSlides;
      }
      changeSlides();
    } else {
      updateSliderPosition();
    }
    autoSlide();
  });

  // Touch gesture support
  slider.addEventListener('touchstart', (e) => {
    isDragging = true;
    startX = e.touches[0].clientX;
    currentX = e.touches[0].clientX;
    clearAuto();
  });

  slider.addEventListener('touchmove', (e) => {
    if (!isDragging) return;
    currentX = e.touches[0].clientX;
    diff = currentX - startX;
    updateSliderPosition();
  });

  slider.addEventListener('touchend', () => {
    if (!isDragging) return;
    isDragging = false;
    if (Math.abs(diff) > DRAG_THRESHOLD) {
      if (diff < 0) {
        curSlide++;
        if (curSlide > numOfSlides) curSlide = 0;
      } else {
        curSlide--;
        if (curSlide < 0) curSlide = numOfSlides;
      }
      changeSlides();
    } else {
      updateSliderPosition();
    }
    autoSlide();
  });

  // Pause on hover
  slider.addEventListener('mouseenter', clearAuto);
  slider.addEventListener('mouseleave', autoSlide);

  sliderCleanup = () => {
    clearAuto();
    isDragging = false;
    sliderCleanup = null;
  };
}

export function cleanupPortfolio() {
  if (sliderCleanup) {
    sliderCleanup();
    sliderCleanup = null;
  }
}