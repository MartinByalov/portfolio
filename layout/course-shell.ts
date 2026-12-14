// Two-column course shell layout

let sidebarObserver: any = null;
let sidebarAbort: any = null;

export function render(asideHtml: any, mainHtml: any, glossaryHtml = '') {
  return `
    <section class="home-section">
      <div class="home-content">
        <div class="course-layout${glossaryHtml ? ' has-glossary' : ''}">
          <aside class="course-sidebar">${asideHtml}</aside>
          <main class="course-main">${mainHtml}</main>
          ${glossaryHtml ? `<aside class="course-glossary" aria-label="Речник">${glossaryHtml}</aside>` : ''}
        </div>
      </div>
    </section>
  `;
}

export interface GlossaryTerm {
  term: string;
  definition: string;
}

export interface LessonGlossary {
  id: string;
  items: GlossaryTerm[];
}

// The glossary of a lesson is the accordion item titled "Речник" with a glossary list inside
export function findLessonGlossary(lesson: { components?: ComponentData[] }): LessonGlossary | null {
  for (const comp of lesson.components || []) {
    if (comp.type !== 'accordion') continue;
    for (const item of comp.items || []) {
      if (!item.id || !String(item.title || '').toLowerCase().includes('речник')) continue;
      const list = (item.content || []).find((block: ComponentData) => block.type === 'glossary-list');
      if (list && Array.isArray(list.items) && list.items.length) return { id: item.id, items: list.items };
    }
  }
  return null;
}

function plainText(html: string) {
  return html.replace(/<[^>]*>/g, '').trim();
}

// The letter of a glossary tab: the first letter or digit of the term, as a capital
function termLetter(term: string) {
  return (plainText(term).match(/[\p{L}\p{N}]/u)?.[0] || '#').toLocaleUpperCase('bg');
}

// The whole glossary, opened from the button at the right edge, in alphabetical order
export function renderLessonGlossary(glossary: LessonGlossary) {
  const rows = [...glossary.items]
    .sort((a, b) => plainText(a.term).localeCompare(plainText(b.term), 'bg'))
    .map(it => `
      <dl class="course-glossary-row">
        <dt>${it.term}</dt>
        <dd>${it.definition}</dd>
      </dl>
    `).join('');
  return `
    <button type="button" class="sidebar-badge" aria-label="Затвори речника"><i class="fas fa-book-bookmark"></i> Речник</button>
    <div class="course-glossary-list">${rows}</div>
  `;
}

// The same glossary at the end of the lesson and its link in the navigation are hidden while the right edge shows it
export function markSideGlossary(root: ParentNode, glossary: LessonGlossary) {
  root.querySelector(`#${CSS.escape(glossary.id)}`)?.classList.add('is-side-glossary');
  root.querySelector(`.course-list-nav a[href="#${CSS.escape(glossary.id)}"]`)?.classList.add('is-side-glossary');
}

function escapeAttr(value: string) {
  return value.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
}

// Tabs at the right edge, like bookmarks in a book: the button on top opens the whole glossary,
// every tab below it carries the first letter of one term and shows only that term
function initGlossaryRail(layout: Element, signal: AbortSignal) {
  const glossary = layout.querySelector<HTMLElement>('.course-glossary');
  if (!glossary) return;
  const rows = Array.from(glossary.querySelectorAll<HTMLElement>('.course-glossary-row'));
  const tabs = rows.map((row, i) => {
    const term = row.querySelector('dt')?.textContent?.trim() || '';
    return `<button type="button" class="course-rail-tab" data-term="${i}" aria-label="${escapeAttr(term)}"><span class="course-rail-mark">${escapeAttr(termLetter(term))}</span></button>`;
  }).join('');
  layout.insertAdjacentHTML('beforeend', `
    <div class="course-rail">
      <div class="course-rail-tabs" role="group" aria-label="Речник">
        <button type="button" class="course-rail-tab course-rail-toggle" aria-expanded="false" title="Речник" aria-label="Речник"><span class="course-rail-mark"><i class="fas fa-book-bookmark"></i></span></button>
        ${tabs}
      </div>
    </div>
    <div class="course-glossary-pop" role="dialog" aria-label="Термин от речника" hidden></div>
  `);
  const rail = layout.querySelector<HTMLElement>('.course-rail');
  const toggle = rail?.querySelector<HTMLElement>('.course-rail-toggle');
  const pop = layout.querySelector<HTMLElement>('.course-glossary-pop');
  if (!rail || !toggle || !pop) return;

  const closeTerm = () => {
    pop.hidden = true;
    pop.innerHTML = '';
    rail.querySelectorAll('.course-rail-tab.active').forEach(tab => tab.classList.remove('active'));
  };
  // The term opens beside its tab and stays inside the window
  const showTerm = (tab: HTMLElement) => {
    const row = rows[Number(tab.dataset.term)];
    if (!row) return;
    const wasActive = tab.classList.contains('active');
    closeTerm();
    if (wasActive) return;
    tab.classList.add('active');
    pop.innerHTML = row.outerHTML;
    pop.hidden = false;
    const box = tab.getBoundingClientRect();
    const top = Math.min(box.top + box.height / 2 - pop.offsetHeight / 2, window.innerHeight - pop.offsetHeight - 20);
    pop.style.top = `${Math.round(Math.max(80, top))}px`;
  };
  const setOpen = (open: boolean) => {
    closeTerm();
    layout.classList.toggle('glossary-open', open);
    toggle.setAttribute('aria-expanded', String(open));
  };

  toggle.addEventListener('click', () => setOpen(!layout.classList.contains('glossary-open')));
  glossary.querySelector('.sidebar-badge')?.addEventListener('click', () => setOpen(false));
  rail.querySelectorAll<HTMLElement>('[data-term]').forEach(tab => tab.addEventListener('click', () => showTerm(tab)));
  document.addEventListener('click', event => {
    const target = event.target as Node;
    if (!pop.hidden && !pop.contains(target) && !rail.contains(target)) closeTerm();
  }, { signal });
  window.addEventListener('keydown', event => {
    if (event.key !== 'Escape') return;
    if (!pop.hidden) closeTerm();
    else if (layout.classList.contains('glossary-open')) setOpen(false);
  }, { signal });
}

// The full height of a side panel, as if the list inside it did not scroll
function naturalHeight(panel: HTMLElement, list: HTMLElement | null) {
  if (!list) return Infinity;
  return list.offsetTop + list.scrollHeight + (panel.offsetHeight - panel.clientHeight);
}

// Keep sidebar height bounded by the bottom-most visible section in .course-main and scrollable inside
export function init(root: ParentNode = document) {
  sidebarObserver?.disconnect();
  sidebarObserver = null;
  sidebarAbort?.abort();
  sidebarAbort = new AbortController();

  const layout = root.querySelector('.course-layout');
  const sidebar = layout?.querySelector<HTMLElement>('.course-sidebar');
  const main = layout?.querySelector('.course-main');
  const nav = sidebar?.querySelector<HTMLElement>('.course-list-nav');
  if (!layout || !sidebar || !main) return;

  initGlossaryRail(layout, sidebarAbort.signal);
  const glossary = layout.querySelector<HTMLElement>('.course-glossary');

  const sync = () => {
    const cols = getComputedStyle(layout).gridTemplateColumns.trim().split(/\s+/).length;
    if (cols < 2) {
      sidebar.style.maxHeight = '';
      sidebar.style.height = '';
      if (glossary) glossary.style.height = '';
      return;
    }
    const mainHeight = Math.round(main.getBoundingClientRect().height);
    const viewportCap = Math.max(240, window.innerHeight - (glossary ? 170 : 130));
    let targetMax = Math.max(220, Math.min(mainHeight, viewportCap));
    if (glossary) {
      // The navigation and the glossary share one height, the lower of the two. A closed glossary is measured unseen.
      const closed = !layout.classList.contains('glossary-open');
      if (closed) glossary.classList.add('is-measuring');
      const glossaryHeight = naturalHeight(glossary, glossary.querySelector<HTMLElement>('.course-glossary-list'));
      if (closed) glossary.classList.remove('is-measuring');
      targetMax = Math.min(targetMax, naturalHeight(sidebar, nav ?? null), glossaryHeight);
      sidebar.style.height = `${targetMax}px`;
      glossary.style.height = `${targetMax}px`;
    }
    sidebar.style.maxHeight = `${targetMax}px`;
  };

  sync();

  if (typeof ResizeObserver === 'function') {
    sidebarObserver = new ResizeObserver(sync);
    sidebarObserver.observe(main);
  }
  window.addEventListener('resize', sync, { signal: sidebarAbort.signal });

  // Center the currently active course link inside the scrollable sidebar without scrolling the page
  const active = nav?.querySelector<HTMLElement>('.course-link.active');
  if (nav && active) {
    requestAnimationFrame(() => {
      const top = active.offsetTop - nav.offsetTop;
      if (top < nav.scrollTop || top + active.offsetHeight > nav.scrollTop + nav.clientHeight) {
        nav.scrollTop = Math.max(0, top - Math.round((nav.clientHeight - active.offsetHeight) / 2));
      }
    });
  }
}

// Catalog and course sidebar navigation
// Courses that are not listed anywhere on the site for now. Remove an id to show the course again
export const HIDDEN_COURSES = new Set(['inf-11-oop', 'inf-11-sda', 'inf-12-db', 'inf-12-is']);

export function renderClassPicker(catalog: any, activeCourseId: any) {
  const links = (catalog?.grades || []).flatMap((grade: any) => grade.courses).filter((course: any) => !HIDDEN_COURSES.has(course.id)).map((course: any) => {
    const activeClass = course.id === activeCourseId ? ' active' : '';
    const isAvailable = course.available;
    if (!isAvailable) {
      return `<span class="course-link course-link-disabled" aria-disabled="true"><i class='bx bx-chevron-right'></i> ${course.title}</span>`;
    }
    return `<a href="#/course/${course.id}" class="course-link${activeClass}"><i class='bx bx-chevron-right'></i> ${course.title}</a>`;
  }).join('');

  return `
    <div class="sidebar-badge">Класове</div>
    <nav class="course-list-nav">${links}</nav>
  `;
}

// Lesson in-page anchors navigation sidebar
export function renderLessonNav(courseId: any, navItems: any, lessonNumber: any) {
  const badgeText = !lessonNumber
    ? ''
    : (String(lessonNumber).toLowerCase().includes('преговор') ? lessonNumber : `Урок ${lessonNumber}`);
  const links = navItems.map((item: any, i: number) => `
    <a href="#${item.id}" class="course-link${i === 0 ? ' active' : ''}"><i class='bx bx-chevron-right'></i> ${item.label}</a>
  `).join('');

  return `
    <div class="sidebar-badge">${badgeText}</div>
    <nav class="course-list-nav">
      <a href="#/course/${courseId}" class="course-link"><i class='bx bx-left-arrow-alt'></i> Назад</a>
      ${links}
    </nav>
  `;
}
