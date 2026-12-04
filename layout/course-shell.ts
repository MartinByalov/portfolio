// Two-column course shell layout

let sidebarObserver: any = null;
let sidebarAbort: any = null;

export function render(asideHtml: any, mainHtml: any) {
  return `
    <section class="home-section">
      <div class="home-content">
        <div class="course-layout">
          <aside class="course-sidebar">${asideHtml}</aside>
          <main class="course-main">${mainHtml}</main>
        </div>
      </div>
    </section>
  `;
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

  const sync = () => {
    const cols = getComputedStyle(layout).gridTemplateColumns.trim().split(/\s+/).length;
    if (cols < 2) {
      sidebar.style.maxHeight = '';
      return;
    }
    const mainHeight = Math.round(main.getBoundingClientRect().height);
    const viewportCap = Math.max(240, window.innerHeight - 130);
    const targetMax = Math.max(220, Math.min(mainHeight, viewportCap));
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
export function renderClassPicker(catalog: any, activeCourseId: any) {
  const links = (catalog?.grades || []).flatMap((grade: any) => grade.courses).map((course: any) => {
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
