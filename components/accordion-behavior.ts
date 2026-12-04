// Shared accordion toggle behavior

export function initAccordion(root: HTMLElement, opts?: any) {
  if (!root) return;
  const singleOpen = opts && opts.singleOpen === true;
  root.querySelectorAll(':scope > .accordion-item, .accordion > .accordion-item').forEach((item: any) => {
    const header = item.querySelector('.accordion-header');
    const content = item.querySelector('.accordion-content');
    if (!header || !content || header.dataset.accordionBound) return;
    header.dataset.accordionBound = 'true';
    header.setAttribute('role', 'button');
    header.tabIndex = 0;
    header.setAttribute('aria-expanded', String(item.classList.contains('active')));
    if (item.id) {
      content.id ||= item.id + '-content';
      header.setAttribute('aria-controls', content.id);
    }
    header.addEventListener('keydown', (event: KeyboardEvent) => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        header.click();
      }
    });

    header.addEventListener('click', () => {
      const isActive = item.classList.contains('active');
      if (singleOpen) {
        const parent = item.closest('.accordion');
        parent.querySelectorAll('.accordion-item').forEach((el: any) => {
          el.classList.remove('active');
          el.querySelector('.accordion-content')!.style.display = 'none';
          el.querySelector('.accordion-header')!.setAttribute('aria-expanded', 'false');
        });
      }
      item.classList.toggle('active', !isActive);
      content.style.display = isActive ? 'none' : 'block';
      header.setAttribute('aria-expanded', String(!isActive));
    });
  });
}
