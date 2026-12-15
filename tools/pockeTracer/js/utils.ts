// Utilities
const Utils = (() => {
  const snapToGrid = (value: number, grid: number = CONFIG.GRID_SIZE): number =>
    Math.round(value / grid) * grid;

  const qs = <T extends Element = HTMLElement>(sel: string, root: ParentNode = document): T | null =>
    root.querySelector<T>(sel);

  const qsa = <T extends Element = HTMLElement>(sel: string, root: ParentNode = document): T[] =>
    Array.from(root.querySelectorAll<T>(sel));

  const on = (
    el: EventTarget,
    evt: string,
    handler: (ev: any) => void,
    opts?: boolean | AddEventListenerOptions
  ): void => el.addEventListener(evt, handler, opts);

  const createEl = <K extends keyof HTMLElementTagNameMap>(
    tag: K,
    attrs: Partial<HTMLElementTagNameMap[K]> & Record<string, any> = {},
    html: string = ''
  ): HTMLElementTagNameMap[K] => {
    const el = document.createElement(tag);
    Object.assign(el, attrs);
    if (html) el.innerHTML = html;
    return el;
  };

  const generateId = (prefix: string): string =>
    `${prefix}_${Date.now()}_${Math.floor(Math.random() * 10000)}`;

  const toggleCategory = (header: HTMLElement): void => {
    header.parentElement?.classList.toggle('collapsed');
  };

  return {
    snapToGrid, qs, qsa, on, createEl, generateId, toggleCategory
  };
})();

// Expose toggleCategory for HTML inline handlers
(window as any).toggleCategory = Utils.toggleCategory;
