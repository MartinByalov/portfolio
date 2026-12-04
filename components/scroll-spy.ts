// Lesson scroll-spy and active section tracker

let scrollSpyController: any = null;

export function initScrollSpy() {
  scrollSpyController?.abort();
  scrollSpyController = new AbortController();
  const { signal } = scrollSpyController;

  const links = Array.from(document.querySelectorAll<HTMLElement>('.course-list-nav .course-link'));
  const targets = links.map(a => {
    const href = a.getAttribute('href') || '';
    if (!href.startsWith('#')) return null;
    const el = document.getElementById(href.slice(1));
    return el ? { link: a, el } : null;
  }).filter(Boolean);
  if (!targets.length) return;

  // Open target accordion item on link click if closed
  links.forEach(a => {
    if (a.dataset.scrollSpyBound) return;
    a.dataset.scrollSpyBound = 'true';
    a.addEventListener('click', () => {
      const href = a.getAttribute('href') || '';
      if (!href.startsWith('#')) return;
      const el = document.getElementById(href.slice(1));
      if (!el) return;
      const item = el.closest<HTMLElement>('.accordion-item');
      if (item && !item.classList.contains('active')) {
        const header = item.querySelector<HTMLElement>('.accordion-header');
        if (header) header.click();
      }
    });
  });

  const probeLimit = () => Math.round((window.innerHeight || 900) * 0.35);

  const update = () => {
    const limit = probeLimit();
    let current = null;
    for (const t of targets) {
      // A hidden section, such as the glossary shown at the right edge, is skipped
      if (!t!.el.getClientRects().length) continue;
      const r = t!.el.getBoundingClientRect();
      if (r.top <= limit) current = t; else break;
    }
    targets.forEach(t => t!.link.classList.toggle('active', t === current));
  };

  // Track scroll and resize events
  window.addEventListener('scroll', update, { passive: true, signal });
  window.addEventListener('resize', update, { passive: true, signal });
  update();
}