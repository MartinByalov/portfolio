// "Хардуер в 3D": the device tabs, the parts list, the card of the selected part and the controls under the stage

import { CATEGORY_LABELS, HARDWARE_DEVICES } from './data/catalog.js';
import type { DeviceId, HardwareComponentMeta, Lang } from './data/types.js';
import { clampExplosion, filterComponents, getComponentById, getDeviceById, stepComponent } from './logic/hardware.js';
import { createCloseup, type Closeup } from './three/closeup.js';
import { createViewport } from './three/viewport.js';

const DEVICE_ICONS: Record<DeviceId, string> = {
  'usb-flash': 'fa-brands fa-usb',
  mouse: 'fa-solid fa-computer-mouse',
  keyboard: 'fa-solid fa-keyboard',
  monitor: 'fa-solid fa-desktop',
  printer: 'fa-solid fa-print',
};

const TEXT = {
  bg: {
    parts: 'Компоненти', partsCount: (n: number) => `${n} интерактивни компонента`,
    search: 'Търси компонент...', noMatch: 'Няма намерени компоненти.', close: 'Затвори',
    how: 'Как работи', specs: 'Технически параметри', previous: 'Предишен', next: 'Следващ компонент', nextShort: 'Следващ',
    enlarge: 'Увеличи в 3D', resetView: 'Нулирай изгледа',
    drag: 'Влачете за въртене. Скролирайте за приближаване.',
    assemble: 'Сглоби', explode: 'Разглоби', amount: 'Разглобяване', labels: 'Етикети', xray: 'Прозрачен корпус',
    reset: 'Нулирай', hide: 'Скрий', controls: 'Контроли', language: 'Език', devices: 'Устройства',
    noWebgl: '3D изгледът не е наличен',
    noWebglText: 'Браузърът не успя да стартира WebGL. Частите могат да се разгледат от бутона „Компоненти“.',
  },
  en: {
    parts: 'Parts', partsCount: (n: number) => `${n} interactive parts`,
    search: 'Search component...', noMatch: 'No matching components.', close: 'Close',
    how: 'How it works', specs: 'Key specifications', previous: 'Previous', next: 'Next part', nextShort: 'Next',
    enlarge: 'Enlarge in 3D', resetView: 'Reset view',
    drag: 'Drag to turn. Scroll to zoom.',
    assemble: 'Assemble', explode: 'Explode', amount: 'Explode', labels: 'Labels', xray: 'X-ray shell',
    reset: 'Reset', hide: 'Hide', controls: 'Controls', language: 'Language', devices: 'Devices',
    noWebgl: '3D view unavailable',
    noWebglText: 'The browser could not start WebGL. Every part can still be read from the "Parts" button.',
  },
};

const state = {
  deviceId: 'usb-flash' as DeviceId,
  device: getDeviceById('usb-flash'),
  lang: 'bg' as Lang,
  exploded: getDeviceById('usb-flash').defaultExploded,
  selectedId: null as string | null,
  showLabels: true,
  xrayShell: false,
  dockCollapsed: false,
  drawerOpen: false,
  enlarged: false,
  query: '',
};

function escapeHtml(value: string) {
  return value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

function element<T extends HTMLElement = HTMLElement>(root: ParentNode, selector: string): T {
  const found = root.querySelector<T>(selector);
  if (!found) throw new Error(`Missing element: ${selector}`);
  return found;
}

const page = element(document, '#hardware-page');
page.innerHTML = `
  <div class="hw-toolbar">
    <nav class="hw-devices"></nav>
    <div class="hw-toolbar-actions">
      <div class="hw-lang" role="group"></div>
      <button type="button" class="hw-button hw-button-dark" data-action="parts"></button>
    </div>
  </div>
  <section class="hw-stage">
    <div class="hw-view"></div>
    <div class="hw-title"></div>
    <aside class="hw-panel hw-drawer" hidden>
      <div class="sidebar-badge"></div>
      <button type="button" class="hw-icon-button hw-panel-close" data-action="close-drawer"><i class="fa-solid fa-xmark"></i></button>
      <p class="hw-drawer-count"></p>
      <input type="search" class="hw-search">
      <div class="hw-part-list"></div>
    </aside>
    <aside class="hw-panel hw-inspector" hidden></aside>
    <div class="hw-dock"></div>
    <div class="hw-fallback" hidden></div>
  </section>
  <div class="hw-modal" role="dialog" aria-modal="true" hidden></div>
`;

const devicesNav = element(page, '.hw-devices');
const langGroup = element(page, '.hw-lang');
const partsButton = element(page, '[data-action="parts"]');
const view = element(page, '.hw-view');
const title = element(page, '.hw-title');
const drawer = element(page, '.hw-drawer');
const search = element<HTMLInputElement>(page, '.hw-search');
const partList = element(page, '.hw-part-list');
const inspector = element(page, '.hw-inspector');
const dock = element(page, '.hw-dock');
const fallback = element(page, '.hw-fallback');
const modal = element(page, '.hw-modal');

const viewport = createViewport(view, () => state, {
  select: id => selectPart(id),
  contextLost: lost => { fallback.hidden = !lost; },
});
fallback.hidden = Boolean(viewport);

let closeup: Closeup | null = null;

const selectedPart = () => getComponentById(state.device, state.selectedId);
const preview = (part: HardwareComponentMeta) => viewport?.capturePreview(part.id) ?? null;

function renderToolbar() {
  const t = TEXT[state.lang];
  devicesNav.setAttribute('aria-label', t.devices);
  devicesNav.innerHTML = HARDWARE_DEVICES.map(device => `
    <button type="button" class="hw-button${device.id === state.deviceId ? ' hw-button-dark' : ''}" data-device="${device.id}" aria-current="${device.id === state.deviceId}">
      <i class="${DEVICE_ICONS[device.id]}"></i> ${escapeHtml(device.shortName[state.lang])}
    </button>`).join('');
  langGroup.setAttribute('aria-label', t.language);
  langGroup.innerHTML = (['bg', 'en'] as const).map(code =>
    `<button type="button" data-lang="${code}" aria-pressed="${state.lang === code}">${code.toUpperCase()}</button>`).join('');
  partsButton.innerHTML = `<i class="fa-solid fa-layer-group"></i> ${t.parts}`;
  partsButton.setAttribute('aria-expanded', String(state.drawerOpen));
}

function renderTitle() {
  title.hidden = state.drawerOpen;
  title.innerHTML = `
    <h2>${escapeHtml(state.device.name[state.lang])}</h2>
    <p>${escapeHtml(state.device.subtitle[state.lang])}</p>`;
}

function renderDrawer() {
  drawer.hidden = !state.drawerOpen;
  const t = TEXT[state.lang];
  element(drawer, '.sidebar-badge').textContent = t.parts;
  element(drawer, '.hw-panel-close').setAttribute('aria-label', t.close);
  element(drawer, '.hw-drawer-count').textContent = t.partsCount(state.device.components.length);
  search.placeholder = t.search;
  search.setAttribute('aria-label', t.search);
  const found = filterComponents(state.device, state.query, state.lang);
  partList.innerHTML = found.length ? found.map(part => `
    <button type="button" class="hw-part${part.id === state.selectedId ? ' active' : ''}" data-part="${part.id}">
      <span class="hw-part-number">${part.index}</span>
      <span><strong>${escapeHtml(part.name[state.lang])}</strong><small>${escapeHtml(CATEGORY_LABELS[part.category][state.lang])}</small></span>
    </button>`).join('') : `<p class="hw-empty">${t.noMatch}</p>`;
}

function stepButtons(short = false) {
  const t = TEXT[state.lang];
  return `
    <button type="button" class="hw-button" data-step="-1"><i class="fa-solid fa-chevron-left"></i> ${t.previous}</button>
    <button type="button" class="hw-button hw-button-dark" data-step="1">${short ? t.nextShort : t.next} <i class="fa-solid fa-chevron-right"></i></button>`;
}

function renderInspector() {
  const part = selectedPart();
  inspector.hidden = !part;
  if (!part) {
    inspector.innerHTML = '';
    return;
  }
  const t = TEXT[state.lang];
  const image = preview(part);
  const number = (n: number) => String(n).padStart(2, '0');
  inspector.setAttribute('aria-label', part.name[state.lang]);
  inspector.innerHTML = `
    <div class="sidebar-badge">${number(part.index)} / ${number(state.device.components.length)}</div>
    <button type="button" class="hw-icon-button hw-panel-close" data-action="close-inspector" aria-label="${t.close}"><i class="fa-solid fa-xmark"></i></button>
    <div class="hw-panel-body">
      <small class="hw-category">${escapeHtml(CATEGORY_LABELS[part.category][state.lang])}</small>
      <h3>${escapeHtml(part.name[state.lang])}</h3>
      ${image ? `<button type="button" class="hw-preview" data-action="enlarge" aria-label="${t.enlarge}">
        <img src="${image}" alt="${escapeHtml(part.name[state.lang])}">
        <span><i class="fa-solid fa-cube"></i> 3D <i class="fa-solid fa-expand"></i></span>
      </button>` : ''}
      <p>${escapeHtml(part.summary[state.lang])}</p>
      <h4>${t.how}</h4>
      <p>${escapeHtml(part.howItWorks[state.lang])}</p>
      <h4>${t.specs}</h4>
      <dl>${part.specs.map(spec => `<div><dt>${escapeHtml(spec.label[state.lang])}</dt><dd>${escapeHtml(spec.value)}</dd></div>`).join('')}</dl>
    </div>
    <div class="hw-panel-footer">${stepButtons(true)}</div>`;
}

function closeModal() {
  closeup?.dispose();
  closeup = null;
  modal.hidden = true;
  modal.innerHTML = '';
}

function renderModal() {
  const part = selectedPart();
  if (!state.enlarged || !part) {
    closeModal();
    return;
  }
  const t = TEXT[state.lang];
  if (modal.hidden) {
    modal.hidden = false;
    modal.innerHTML = `
      <div class="hw-modal-box">
        <div class="hw-modal-header"></div>
        <div class="hw-modal-view"></div>
        <div class="hw-modal-footer"></div>
      </div>`;
    closeup = createCloseup(element(modal, '.hw-modal-view'));
  }
  modal.setAttribute('aria-label', part.name[state.lang]);
  element(modal, '.hw-modal-header').innerHTML = `
    <div><small>${escapeHtml(state.device.shortName[state.lang])} · ${part.index} / ${state.device.components.length}</small>
    <h3>${escapeHtml(part.name[state.lang])}</h3></div>
    <div class="hw-modal-actions">
      <button type="button" class="hw-button" data-action="reset-closeup"><i class="fa-solid fa-rotate-left"></i> ${t.resetView}</button>
      <button type="button" class="hw-icon-button" data-action="close-modal" aria-label="${t.close}"><i class="fa-solid fa-xmark"></i></button>
    </div>`;
  element(modal, '.hw-modal-footer').innerHTML = `<p>${t.drag}</p><div class="hw-modal-actions">${stepButtons()}</div>`;
  if (closeup) {
    closeup.load(state.device, part);
  } else {
    const image = preview(part);
    element(modal, '.hw-modal-view').innerHTML = image ? `<img src="${image}" alt="${escapeHtml(part.name[state.lang])}">` : '';
  }
}

dock.innerHTML = `
  <button type="button" class="hw-dock-tab" data-action="dock"></button>
  <div class="hw-dock-bar">
    <button type="button" class="hw-button" data-action="explode"></button>
    <button type="button" class="hw-button hw-toggle" data-action="labels"></button>
    <label class="hw-slider"><span></span><input type="range" min="0" max="100" step="1"><output></output></label>
    <button type="button" class="hw-button hw-toggle" data-action="xray"></button>
    <button type="button" class="hw-button" data-action="reset"></button>
  </div>`;
const slider = element<HTMLInputElement>(dock, 'input[type="range"]');

function renderDock() {
  const t = TEXT[state.lang];
  const percent = Math.round(state.exploded * 100);
  const apart = state.exploded >= 0.45;
  dock.classList.toggle('collapsed', state.dockCollapsed);
  const tab = element(dock, '[data-action="dock"]');
  tab.setAttribute('aria-expanded', String(!state.dockCollapsed));
  tab.innerHTML = state.dockCollapsed
    ? `<i class="fa-solid fa-chevron-up"></i> ${t.controls}`
    : `<i class="fa-solid fa-chevron-down"></i> ${t.hide}`;
  const explode = element(dock, '[data-action="explode"]');
  explode.classList.toggle('hw-button-dark', apart);
  explode.innerHTML = apart
    ? `<i class="fa-solid fa-down-left-and-up-right-to-center"></i> ${t.assemble}`
    : `<i class="fa-solid fa-up-right-and-down-left-from-center"></i> ${t.explode}`;
  element(dock, '.hw-slider span').textContent = t.amount;
  slider.value = String(percent);
  element(dock, 'output').textContent = `${percent}%`;
  const labels = element(dock, '[data-action="labels"]');
  labels.setAttribute('aria-pressed', String(state.showLabels));
  labels.innerHTML = `<i class="fa-solid fa-tag"></i> ${t.labels}`;
  const xray = element(dock, '[data-action="xray"]');
  xray.setAttribute('aria-pressed', String(state.xrayShell));
  xray.innerHTML = `<i class="fa-solid fa-eye"></i> ${t.xray}`;
  element(dock, '[data-action="reset"]').innerHTML = `<i class="fa-solid fa-rotate-left"></i> ${t.reset}`;
}

function renderAll() {
  const t = TEXT[state.lang];
  fallback.innerHTML = `<div><h3>${t.noWebgl}</h3><p>${t.noWebglText}</p></div>`;
  renderToolbar();
  renderTitle();
  renderDrawer();
  renderInspector();
  renderModal();
  renderDock();
}

function selectPart(id: string | null) {
  state.selectedId = id;
  if (!id) state.enlarged = false;
  viewport?.sync();
  if (id) viewport?.focusComponent(id);
  renderTitle();
  renderDrawer();
  renderInspector();
  renderModal();
}

function selectDevice(id: DeviceId) {
  state.deviceId = id;
  state.device = getDeviceById(id);
  state.selectedId = null;
  state.enlarged = false;
  state.exploded = state.device.defaultExploded;
  state.xrayShell = false;
  viewport?.loadDevice();
  renderAll();
}

function step(direction: 1 | -1) {
  const next = stepComponent(state.device, state.selectedId, direction);
  if (next) selectPart(next.id);
}

function setExploded(value: number) {
  state.exploded = clampExplosion(value);
  viewport?.setExploded(state.exploded);
  renderDock();
}

function refreshLooks() {
  viewport?.sync();
  if (state.selectedId) viewport?.focusComponent(state.selectedId);
  renderDock();
}

function setDrawer(open: boolean) {
  state.drawerOpen = open;
  renderToolbar();
  renderTitle();
  renderDrawer();
}

const actions: Record<string, () => void> = {
  parts: () => setDrawer(!state.drawerOpen),
  'close-drawer': () => setDrawer(false),
  'close-inspector': () => selectPart(null),
  enlarge: () => { state.enlarged = true; renderModal(); },
  'close-modal': () => { state.enlarged = false; renderModal(); },
  'reset-closeup': () => closeup?.reset(),
  dock: () => { state.dockCollapsed = !state.dockCollapsed; renderDock(); },
  // Opens as far as the default view of the device, where the whole of it stays in sight
  explode: () => setExploded(state.exploded >= 0.45 ? 0 : state.device.defaultExploded),
  labels: () => { state.showLabels = !state.showLabels; refreshLooks(); },
  xray: () => { state.xrayShell = !state.xrayShell; refreshLooks(); },
  reset: () => viewport?.resetCamera(),
};

page.addEventListener('click', event => {
  const target = event.target as Element;
  // A click on the dark backdrop closes the large view
  if (target === modal) {
    actions['close-modal']?.();
    return;
  }
  const button = target.closest('button');
  if (!button) return;
  const { action, device, lang, part, step: direction } = button.dataset;
  if (action) actions[action]?.();
  else if (device) selectDevice(device as DeviceId);
  else if (lang) {
    state.lang = lang as Lang;
    renderAll();
    viewport?.sync();
  } else if (part) selectPart(part);
  else if (direction) step(direction === '1' ? 1 : -1);
});

search.addEventListener('input', () => {
  state.query = search.value;
  renderDrawer();
});
slider.addEventListener('input', () => setExploded(Number(slider.value) / 100));

// Keyboard shortcuts: arrows walk through the parts, Escape closes, H hides the controls, L the labels
window.addEventListener('keydown', event => {
  const target = event.target as Element;
  if (target.closest?.('input, textarea, select') || event.ctrlKey || event.metaKey || event.altKey) return;
  if (event.key === 'Escape') {
    if (state.enlarged) actions['close-modal']?.();
    else if (state.selectedId) selectPart(null);
    else if (state.drawerOpen) setDrawer(false);
  } else if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
    event.preventDefault();
    step(event.key === 'ArrowRight' ? 1 : -1);
  } else if (event.key === 'h' || event.key === 'H') actions.dock?.();
  else if (event.key === 'l' || event.key === 'L') actions.labels?.();
});

renderAll();
