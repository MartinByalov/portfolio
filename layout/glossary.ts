// Interactive glossary and flashcards component
import { resolveGlossaryImageUrl, getGlossaryFilename } from '../utils/glossaryMedia.js';
import { openLightbox } from '../components/lightbox.js';

declare global {
  interface Window {
    __closeFlash?: (() => void) | null;
  }
}

let TERMS: any[] = [];

// Load terms from all courses and lessons
async function loadTerms() {
  if (TERMS.length) return TERMS;
  const termsMap = new Map();

  // Lesson the current terms come from: id, title and course, so that the search finds them by lesson
  let currentLesson = '';

  function addTerm(term: string, definition: any, tags: any, image_prompt = '', negative_prompt = '') {
    const cleanTerm = String(term || '').trim();
    const cleanDef = String(definition || '').trim();
    if (!cleanTerm || !cleanDef) return;
    const key = cleanTerm.toLowerCase();
    if (termsMap.has(key)) {
      const existing = termsMap.get(key);
      if (!existing.lessons.includes(currentLesson)) existing.lessons = `${existing.lessons} ${currentLesson}`;
      if (tags && !existing.tags.includes(tags)) {
        existing.tags = `${existing.tags} ${tags}`.trim();
      }
      if (!existing.image_prompt && image_prompt) existing.image_prompt = image_prompt;
      return;
    }
    termsMap.set(key, {
      term: cleanTerm,
      definition: cleanDef,
      tags: String(tags || '').trim(),
      lessons: currentLesson,
      image_prompt: image_prompt || '',
      negative_prompt: negative_prompt || ''
    });
  }

  try {
    const catalogRes = await fetch('curriculum/catalog.json');
    if (!catalogRes.ok) return TERMS;
    const catContentType = catalogRes.headers.get('content-type') || '';
    if (catContentType.includes('text/html')) return TERMS;
    const catalog = await catalogRes.json();
    const catalogCourseIds = (catalog.grades || []).flatMap((g: any) => g.courses || []).map((c: any) => c.id);
    const knownCourses = Array.from(new Set([...catalogCourseIds, 'it-8', 'it-9', 'it-10', 'kaos-12']));

    for (const courseId of knownCourses) {
      try {
        const courseRes = await fetch(`curriculum/courses/${courseId}.json`);
        if (!courseRes.ok) continue;
        const courseContentType = courseRes.headers.get('content-type') || '';
        if (courseContentType.includes('text/html')) continue;
        const courseData = await courseRes.json();
        for (const section of courseData.sections || []) {
          for (const lessonMeta of section.lessons || []) {
            if (!lessonMeta.lessonPath) continue;
            try {
              const res = await fetch(lessonMeta.lessonPath);
              if (!res.ok) continue;
              const lessonContentType = res.headers.get('content-type') || '';
              if (lessonContentType.includes('text/html')) continue;
              const lesson = await res.json();
              const lessonTags = [
                lesson.grade ? `${lesson.grade} клас` : (courseData.title?.includes('8') ? '8 клас' : (courseData.title?.includes('10') ? '10 клас' : '')),
                lesson.id || lessonMeta.id || courseId
              ].filter(Boolean).join(' ');

              currentLesson = [lessonMeta.id, lesson.id, lessonMeta.title, lesson.title, courseData.title].filter(Boolean).join(' ');

              // 1. Top-level lesson.glossary (e.g. 10th grade format)
              if (Array.isArray(lesson.glossary)) {
                for (const it of lesson.glossary) {
                  if (it && it.term && (it.definition || it.text)) {
                    addTerm(it.term, it.definition || it.text, lessonTags, it.image_prompt || it.prompt, it.negative_prompt);
                  } else if (it && it.title && it.definition) {
                    addTerm(it.title, it.definition, lessonTags, it.image_prompt || it.prompt, it.negative_prompt);
                  }
                }
              }

              // 2. Component-level glossary
              for (const comp of lesson.components || []) {
                if (!comp) continue;
                if (comp.type === 'glossary-list' && Array.isArray(comp.items)) {
                  for (const it of comp.items) {
                    if (it && it.term && it.definition) {
                      addTerm(it.term, it.definition, lessonTags, it.image_prompt || it.prompt, it.negative_prompt);
                    }
                  }
                } else if (comp.type === 'accordion' && Array.isArray(comp.items)) {
                  for (const item of comp.items) {
                    for (const block of item.content || []) {
                      if (block && block.type === 'glossary-list' && Array.isArray(block.items)) {
                        for (const it of block.items) {
                          if (it && it.term && it.definition) {
                            addTerm(it.term, it.definition, lessonTags, it.image_prompt || it.prompt, it.negative_prompt);
                          }
                        }
                      }
                    }
                    if (item.title && item.title !== 'Речник' && item.definition) {
                      addTerm(item.title, item.definition, lessonTags, item.image_prompt || item.prompt, item.negative_prompt);
                    }
                  }
                }
              }
            } catch (err) {
              console.warn('[glossary] Проблем при зареждане на урок:', lessonMeta.lessonPath, err);
            }
          }
        }
      } catch (err) {
        console.warn('[glossary] Проблем при зареждане на курс:', courseId, err);
      }
    }
  } catch (err) {
    console.error('[glossary] Неуспешно зареждане на термините:', err);
  }

  TERMS = Array.from(termsMap.values()).sort((a, b) => a.term.localeCompare(b.term, 'bg'));
  return TERMS;
}

function escapeHtmlGlossary(value: any) {
  return String(value).replace(/[&<>"']/g, ch => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  }[ch as '&' | '<' | '>' | '"' | "'"]));
}

const searchText = (term: any) => `${term.term} ${term.definition} ${term.tags} ${term.lessons}`.toLowerCase();

// Matches in the name of the term come first: the same name, then a name starting with the query, then containing it
const searchRank = (term: any, query: any) => {
  const name = term.term.toLowerCase();
  if (!query) return 0;
  if (name === query) return 0;
  if (name.startsWith(query)) return 1;
  return name.includes(query) ? 2 : 3;
};

function renderTermCard(term: any) {
  const tags = term.tags.split(' ').filter(Boolean).map((tag: any) => `<span>#${escapeHtmlGlossary(tag)}</span>`).join('');
  const search = escapeHtmlGlossary(searchText(term));
  return `
    <article class="glossary-card" data-letter="${term.term[0].toUpperCase()}" data-search="${search}">
      <h3>${escapeHtmlGlossary(term.term)}</h3>
      <p>${escapeHtmlGlossary(term.definition)}</p>
      <div class="glossary-tags">${tags}</div>
    </article>`;
}

export function renderGlossaryPage() {
  return `
    <section class="home-section">
      <div class="home-content">
        <div class="main-portfolio-content">
          <header class="page-hero">
            <div class="page-hero-eyebrow">Terms · Definitions · Flashcards</div>
            <h1 class="page-hero-title">Речник на термините</h1>
          </header>
          <p class="page-description" id="glossary-description">Всички термини, дефиниции и понятия от уроците по Информационни технологии.</p>
          <div class="glossary-tools">
            <div class="glossary-modes" id="glossary-modes" role="tablist" aria-label="Речник">
              <button type="button" class="glossary-mode active" data-mode="list"><i class="fas fa-list"></i> Списък</button>
              <button type="button" class="glossary-mode" data-mode="flash"><i class="fas fa-layer-group"></i> Флаш карти</button>
            </div>
            <div class="glossary-search"><input type="text" id="glossary-filter" class="glossary-filter" placeholder="Търси тема, понятие, урок..."></div>
            <div class="glossary-alphabet" id="glossary-alphabet">
              <button type="button" class="glossary-letter active" data-letter="">Всички</button>
            </div>
          </div>
          <div class="glossary-grid" id="glossary-grid"></div>
          <div class="flash-grid is-hidden" id="flash-grid"></div>
          <p class="glossary-loading" id="glossary-loading">Зареждане на термините от уроците…</p>
          <p class="glossary-empty is-hidden" id="glossary-empty">Няма намерени термини.</p>
        </div>
      </div>
    </section>
  `;
}

function renderFlashCard(term: any, idx: number) {
  const search = escapeHtmlGlossary(searchText(term));
  return `
    <button type="button" class="flash-card" data-idx="${idx}" data-letter="${term.term[0].toUpperCase()}" data-search="${search}">
      <span class="flash-card-term">${escapeHtmlGlossary(term.term)}</span>
      <span class="flash-card-hint"><i class="fas fa-expand"></i> Отвори</span>
    </button>`;
}

export function initGlossaryPage() {
  const input = document.getElementById('glossary-filter') as HTMLInputElement | null;
  const alphabet = document.getElementById('glossary-alphabet')!;
  const grid = document.getElementById('glossary-grid')!;
  const empty = document.getElementById('glossary-empty')!;
  const modes = document.getElementById('glossary-modes');
  const flashGrid = document.getElementById('flash-grid');
  const descEl = document.getElementById('glossary-description');
  if (!input || !alphabet || !grid) return;

  const LIST_DESCRIPTION = 'Всички термини, дефиниции и понятия от уроците по Информационни технологии.';
  const FLASH_DESCRIPTION = 'Интерактивни флаш карти с илюстрации за бързо преговаряне и самопроверка на основните понятия.';

  let activeLetter = '';
  let query = '';
  let mode = 'list';

  // Load terms from lesson glossary sections
  loadTerms().then(terms => {
    const gridNow = document.getElementById('glossary-grid');
    const alphabetNow = document.getElementById('glossary-alphabet');
    if (!gridNow || gridNow !== grid || !alphabetNow) return; // Navigation changed
    const loading = document.getElementById('glossary-loading');
    if (loading) loading.remove();
    if (!terms.length) {
      empty.classList.remove('is-hidden');
      empty.textContent = 'Още няма термини - добавете „Речник“ акордеон в края на даден урок.';
      return;
    }
    const letters = [...new Set(terms.map(t => t.term[0].toUpperCase()))].sort((a, b) => a.localeCompare(b, 'bg'));
    alphabetNow.insertAdjacentHTML('beforeend', letters.map(letter =>
      `<button type="button" class="glossary-letter" data-letter="${letter}">${letter}</button>`).join(''));
    grid.innerHTML = terms.map(renderTermCard).join('');
    apply();
    alignTools();
    document.fonts?.ready.then(alignTools); // the letters change width when the font arrives
  });

  // The two mode buttons and the search field end where the letter "Г" ends in the row below them
  function alignTools() {
    const letter = alphabet.querySelector<HTMLElement>('.glossary-letter[data-letter="Г"]');
    const tools = alphabet.parentElement;
    if (!letter?.offsetWidth || !tools) return;
    const width = letter.getBoundingClientRect().right - tools.getBoundingClientRect().left;
    tools.style.gridTemplateColumns = `${width}px 1fr`;
  }

  function visibleTerms() {
    return TERMS.map((t, i) => ({ ...t, idx: i })).filter(t => {
      const matchLetter = !activeLetter || t.term[0].toUpperCase() === activeLetter;
      return matchLetter && (!query || searchText(t).includes(query));
    }).sort((a, b) => searchRank(a, query) - searchRank(b, query));
  }

  function apply() {
    let visible = 0;
    grid.querySelectorAll<HTMLElement>('.glossary-card').forEach((card, index) => {
      // The cards stay in the page in term order; "order" moves the best matches to the front
      card.style.order = (TERMS[index] ? searchRank(TERMS[index], query) : 0) as any;
      const matchLetter = !activeLetter || card.dataset.letter === activeLetter;
      const matchQuery = !query || (card.dataset.search || '').includes(query);
      const show = matchLetter && matchQuery;
      card.classList.toggle('is-hidden', !show);
      if (show) visible++;
    });
    // Flashcard mode: cards display term only
    if (mode === 'flash' && flashGrid) {
      const list = visibleTerms();
      flashGrid.innerHTML = list.map(t => renderFlashCard(t, t.idx)).join('');
      visible = list.length;
    }
    empty?.classList.toggle('is-hidden', visible > 0);
  }

  function openFlash(idx: number) {
    const term = TERMS[idx];
    if (!term) return;
    closeFlash();

    const cdnUrl = resolveGlossaryImageUrl(term.term);
    const safeTerm = escapeHtmlGlossary(term.term);
    const safeFilename = escapeHtmlGlossary(getGlossaryFilename(term.term));

    // two curved arrows that only hint the card can be turned
    const arrow = (side: string) => `<svg class="flash-arrow flash-arrow-${side}" viewBox="0 0 48 32"><path d="M5 27C8 6 36 4 40 22"/><path d="M33.5 22.4 46.1 19.6 41.8 30Z"/></svg>`;
    // shown on the front only, the back is left to the picture
    const arrows = `<div class="flash-arrows" aria-hidden="true">${arrow('left')}${arrow('right')}</div>`;
    // own icons with 2.5px strokes: the thinner ones looked grey on the buttons
    const icon = (d: string) => `<svg class="flash-icon" viewBox="0 0 16 16" aria-hidden="true"><path d="${d}"/></svg>`;
    const close = `<button type="button" class="flash-close" aria-label="Затвори">${icon('M3.5 3.5l9 9M12.5 3.5l-9 9')}</button>`;

    const overlay = document.createElement('div');
    overlay.className = 'flash-overlay';
    overlay.id = 'flash-overlay';
    overlay.innerHTML = `
      <div class="flash-modal" role="dialog" aria-modal="true" aria-label="${safeTerm}">
        <div class="flash-inner" id="flash-inner" tabindex="0" aria-label="Завърти картата">
          <div class="flash-face flash-front">
            <div class="flash-actions">${close}</div>
            <h3 class="flash-term-title">${safeTerm}</h3>
            ${arrows}
          </div>
          <div class="flash-face flash-back" inert>
            <div class="flash-actions">
              <button type="button" class="flash-zoom" aria-label="Увеличи изображението" title="Увеличи изображението">${icon('M8 2.5v11M2.5 8h11')}</button>
              ${close}
            </div>
            <div class="flash-image-wrapper" id="flash-image-wrapper">
              <div class="flash-image-loading" id="flash-image-loading">
                <i class="fas fa-spinner fa-spin"></i>
              </div>
              <img src="${cdnUrl}"
                   data-media-src="glossary/${safeFilename}"
                   alt="${safeTerm}"
                   class="flash-term-img"
                   loading="eager"
                   onload="this.style.opacity='1'; const spin = document.getElementById('flash-image-loading'); if(spin) spin.style.display='none';"
                   onerror="if(window.__portfolioMediaFallback && window.__portfolioMediaFallback(this)) return; this.style.display='none'; const fb = document.getElementById('flash-fallback-icon'); if(fb) fb.style.display='flex'; const spin = document.getElementById('flash-image-loading'); if(spin) spin.style.display='none';"
                   style="opacity: 0; transition: opacity 0.25s ease;" />
              <div class="flash-micro-fallback" id="flash-fallback-icon" style="display: none;">
                <i class="fas fa-layer-group"></i>
                <span>${safeTerm}</span>
              </div>
            </div>
          </div>
        </div>
      </div>`;
    document.body.appendChild(overlay);
    requestAnimationFrame(() => overlay.classList.add('open'));

    // Zoom image handler
    const handleZoom = () => {
      const img = overlay.querySelector<HTMLImageElement>('.flash-term-img');
      if (!img || img.style.display === 'none' || img.style.opacity === '0') return;
      const src = img.currentSrc || img.src;
      if (src) {
        openLightbox(src, term.term);
      }
    };

    overlay.addEventListener('click', (e) => {
      if (e.target === overlay) closeFlash();
    });

    // A click anywhere on the card turns it, always in the same direction.
    // The side that faces away is inert, so its buttons cannot take the focus.
    const modal = overlay.querySelector<HTMLElement>('.flash-modal')!;
    const inner = document.getElementById('flash-inner')!;
    const front = inner.querySelector<HTMLElement>('.flash-front')!;
    const back = inner.querySelector<HTMLElement>('.flash-back')!;
    let angle = 0;
    const turn = () => {
      angle += 180;
      inner.style.transform = `rotateY(${angle}deg)`;
      const showBack = modal.classList.toggle('flipped');
      front.toggleAttribute('inert', showBack);
      back.toggleAttribute('inert', !showBack);
    };
    inner.addEventListener('click', (e) => {
      const button = (e.target as Element).closest('button');
      if (button?.classList.contains('flash-close')) return closeFlash();
      if (button?.classList.contains('flash-zoom')) return handleZoom();
      turn();
    });
    inner.addEventListener('keydown', (e) => {
      if (e.target === inner && (e.key === 'Enter' || e.key === ' ')) {
        e.preventDefault();
        turn();
      }
    });
    document.addEventListener('keydown', flashKey);
  }

  function flashKey(e: KeyboardEvent) {
    if (e.key === 'Escape') {
      if (document.body.classList.contains('lb-lightbox-open')) {
        return; // Lightbox handles its own Escape close first
      }
      closeFlash();
    }
  }

  function closeFlash() {
    document.removeEventListener('keydown', flashKey);
    document.getElementById('flash-overlay')?.remove();
  }

  window.__closeFlash = closeFlash;

  modes?.addEventListener('click', (e) => {
    const btn = (e.target as Element).closest<HTMLElement>('.glossary-mode');
    if (!btn) return;
    modes.querySelectorAll('.glossary-mode').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    mode = btn.dataset.mode || 'list';
    if (descEl) {
      descEl.textContent = mode === 'flash' ? FLASH_DESCRIPTION : LIST_DESCRIPTION;
    }
    grid.classList.toggle('is-hidden', mode === 'flash');
    flashGrid?.classList.toggle('is-hidden', mode !== 'flash');
    apply();
  });

  flashGrid?.addEventListener('click', (e) => {
    const card = (e.target as Element).closest<HTMLElement>('.flash-card');
    if (!card) return;
    openFlash(Number(card.dataset.idx));
  });

  input.addEventListener('input', () => {
    query = input.value.trim().toLowerCase();
    apply();
  });

  alphabet.addEventListener('click', (e) => {
    const btn = (e.target as Element).closest<HTMLElement>('.glossary-letter');
    if (!btn) return;
    // A second click on the selected letter clears the filter
    activeLetter = btn.dataset.letter === activeLetter ? '' : btn.dataset.letter!;
    alphabet.querySelectorAll<HTMLElement>('.glossary-letter').forEach(b => b.classList.toggle('active', b.dataset.letter === activeLetter));
    apply();
  });
}

export function cleanupGlossaryPage() {
  if (window.__closeFlash) { try { window.__closeFlash(); } catch {} window.__closeFlash = null; }
}