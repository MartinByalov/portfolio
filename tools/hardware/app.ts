// "Хардуер": the device menu and the search, the parts list, the card of the selected part and the controls
// under the stage

import { CATEGORY_LABELS, HARDWARE_DEVICES } from './data/catalog.js';
import type { DeviceId, HardwareComponentMeta, Lang } from './data/types.js';
import { findUnits } from './data/units.js';
import { clampExplosion, filterComponents, getComponentById, getDeviceById, stepComponent } from './logic/hardware.js';
import { createCloseup, type Closeup } from './three/closeup.js';
import { createViewport } from './three/viewport.js';

const DEVICE_ICONS: Record<DeviceId, string> = {
  'usb-flash': 'fa-brands fa-usb',
  mouse: 'fa-solid fa-computer-mouse',
  keyboard: 'fa-solid fa-keyboard',
  monitor: 'fa-solid fa-desktop',
  printer: 'fa-solid fa-print',
  ram: 'fa-solid fa-memory',
  motherboard: 'fa-solid fa-microchip',
};

const TEXT = {
  bg: {
    parts: 'Компоненти',
    search: 'Търси компонент...', noMatch: 'Няма намерени компоненти.', close: 'Затвори',
    how: 'Как работи', specs: 'Технически параметри', previous: 'Предишен', next: 'Следващ', about: 'Описание',
    enlarge: 'Увеличи в 3D', resetView: 'Нулирай изгледа',
    assemble: 'Сглоби', explode: 'Разглоби', amount: 'Разглобяване', labels: 'Етикети', xray: 'Прозрачен корпус',
    reset: 'Нулирай', hide: 'Скрий', controls: 'Контроли', language: 'Език', devices: 'Избор на устройство',
    noWebgl: '3D изгледът не е наличен',
    noWebglText: 'Браузърът не успя да стартира WebGL. Частите могат да се разгледат от бутона „Компоненти“.',
  },
  en: {
    parts: 'Parts',
    search: 'Search component...', noMatch: 'No matching components.', close: 'Close',
    how: 'How it works', specs: 'Key specifications', previous: 'Previous', next: 'Next', about: 'About',
    enlarge: 'Enlarge in 3D', resetView: 'Reset view',
    assemble: 'Assemble', explode: 'Explode', amount: 'Explode', labels: 'Labels', xray: 'X-ray shell',
    reset: 'Reset', hide: 'Hide', controls: 'Controls', language: 'Language', devices: 'Choose a device',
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
  menuOpen: false,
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
    <div class="hw-toolbar-picker">
      <div class="hw-device-menu">
        <button type="button" class="hw-button hw-button-dark hw-device-button" data-action="devices"></button>
        <div class="hw-device-list" hidden></div>
      </div>
      <input type="search" class="hw-search">
    </div>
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
      <div class="hw-part-list"></div>
    </aside>
    <aside class="hw-panel hw-inspector" hidden></aside>
    <div class="hw-dock"></div>
    <div class="hw-fallback" hidden></div>
  </section>
  <div class="hw-modal" role="dialog" aria-modal="true" hidden></div>
  <div class="hw-info-tip" id="hw-info-tip" role="tooltip" hidden></div>
`;

const deviceMenu = element(page, '.hw-device-menu');
const deviceButton = element(page, '.hw-device-button');
const deviceList = element(page, '.hw-device-list');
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
const infoTip = element(page, '.hw-info-tip');

const viewport = createViewport(view, () => state, {
  select: id => selectPart(id),
  contextLost: lost => { fallback.hidden = !lost; },
});
fallback.hidden = Boolean(viewport);

let closeup: Closeup | null = null;
// The slowly turning view in the card of the part. It is kept and moved into every new card.
const turningHost = document.createElement('div');
turningHost.className = 'hw-turning';
let turningView: Closeup | null | undefined;
let turningPart = '';

const selectedPart = () => getComponentById(state.device, state.selectedId);
const preview = (part: HardwareComponentMeta) => viewport?.capturePreview(part.id) ?? null;

function renderToolbar() {
  const t = TEXT[state.lang];
  deviceButton.setAttribute('aria-label', `${t.devices}: ${state.device.shortName[state.lang]}`);
  deviceButton.setAttribute('aria-expanded', String(state.menuOpen));
  deviceButton.innerHTML = `<i class="${DEVICE_ICONS[state.deviceId]}"></i> <span>${escapeHtml(state.device.shortName[state.lang])}</span>
    <i class="fa-solid fa-chevron-${state.menuOpen ? 'up' : 'down'}"></i>`;
  deviceList.hidden = !state.menuOpen;
  deviceList.innerHTML = HARDWARE_DEVICES.map(device => `
    <button type="button" data-device="${device.id}" aria-current="${device.id === state.deviceId}">
      <i class="${DEVICE_ICONS[device.id]}"></i> ${escapeHtml(device.shortName[state.lang])}
    </button>`).join('');
  search.placeholder = t.search;
  search.setAttribute('aria-label', t.search);
  langGroup.setAttribute('aria-label', t.language);
  langGroup.innerHTML = (['bg', 'en'] as const).map(code =>
    `<button type="button" data-lang="${code}" aria-pressed="${state.lang === code}">${code.toUpperCase()}</button>`).join('');
  partsButton.innerHTML = `<i class="fa-solid fa-layer-group"></i><span>${t.parts}</span>`;
  partsButton.setAttribute('aria-expanded', String(state.drawerOpen));
}

function renderTitle() {
  title.innerHTML = `
    <h2>${escapeHtml(state.device.name[state.lang])}</h2>
    <p>${escapeHtml(state.device.subtitle[state.lang])}</p>`;
}

function renderDrawer() {
  drawer.hidden = !state.drawerOpen;
  const t = TEXT[state.lang];
  element(drawer, '.sidebar-badge').textContent = t.parts;
  element(drawer, '.hw-panel-close').setAttribute('aria-label', t.close);
  const found = filterComponents(state.device, state.query, state.lang);
  partList.innerHTML = found.length ? found.map(part => `
    <button type="button" class="hw-part${part.id === state.selectedId ? ' active' : ''}" data-part="${part.id}">
      <span class="hw-part-number">${part.index}</span>
      <span><strong>${escapeHtml(part.name[state.lang])}</strong><small>${escapeHtml(CATEGORY_LABELS[part.category][state.lang])}</small></span>
    </button>`).join('') : `<p class="hw-empty">${t.noMatch}</p>`;
}

const previousButton = () =>
  `<button type="button" class="hw-button hw-button-dark hw-step" data-step="-1"><i class="fa-solid fa-chevron-left"></i><span>${TEXT[state.lang].previous}</span></button>`;
const nextButton = () =>
  `<button type="button" class="hw-button hw-button-dark hw-step" data-step="1"><span>${TEXT[state.lang].next}</span><i class="fa-solid fa-chevron-right"></i></button>`;

/** What a parameter means and which units its value uses */
function specText(spec: HardwareComponentMeta['specs'][number]) {
  const units = findUnits(spec.value).map(unit =>
    `<p><strong>${escapeHtml(unit.symbol)} - ${escapeHtml(unit.name[state.lang])}</strong>${escapeHtml(unit.about[state.lang])}</p>`);
  return `<p>${escapeHtml(spec.about[state.lang])}</p>${units.join('')}`;
}

/** A row of the specifications, with a small button that explains it */
function specRow(spec: HardwareComponentMeta['specs'][number], index: number) {
  const label = `${TEXT[state.lang].about}: ${spec.label[state.lang]}`;
  return `<div><dt>${escapeHtml(spec.label[state.lang])}</dt><dd><span>${escapeHtml(spec.value)}</span>
    <button type="button" class="hw-info" data-spec="${index}" aria-label="${escapeHtml(label)}" aria-describedby="hw-info-tip">i</button></dd></div>`;
}

function hideInfoTip() {
  infoTip.hidden = true;
}

function showInfoTip(button: HTMLElement) {
  const spec = selectedPart()?.specs[Number(button.dataset.spec)];
  if (!spec) return;
  infoTip.innerHTML = specText(spec);
  infoTip.hidden = false;
  // Above the button, or below it when there is no room, ending at its right edge
  const at = button.getBoundingClientRect();
  const size = infoTip.getBoundingClientRect();
  const above = at.top - size.height - 8;
  infoTip.style.left = `${Math.max(8, at.right - size.width)}px`;
  infoTip.style.top = `${above > 8 ? above : at.bottom + 8}px`;
}

/** Puts the turning view of the part into its card */
function showTurningView(frame: HTMLElement, part: HardwareComponentMeta) {
  frame.append(turningHost);
  turningView ??= createCloseup(turningHost, { turning: true });
  if (!turningView) {
    const image = preview(part);
    if (image) frame.innerHTML = `<img src="${image}" alt="${escapeHtml(part.name[state.lang])}">`;
    return;
  }
  if (turningPart !== part.id) {
    turningPart = part.id;
    turningView.load(state.device, part);
  }
  turningView.turn(!state.enlarged);
}

function renderInspector() {
  const part = selectedPart();
  hideInfoTip();
  inspector.hidden = !part;
  if (!part) {
    inspector.innerHTML = '';
    return;
  }
  const t = TEXT[state.lang];
  const number = (n: number) => String(n).padStart(2, '0');
  inspector.setAttribute('aria-label', part.name[state.lang]);
  inspector.innerHTML = `
    <div class="sidebar-badge">${number(part.index)} / ${number(state.device.components.length)}</div>
    <button type="button" class="hw-icon-button hw-panel-close" data-action="close-inspector" aria-label="${t.close}"><i class="fa-solid fa-xmark"></i></button>
    <div class="hw-panel-body">
      <small class="hw-category">${escapeHtml(CATEGORY_LABELS[part.category][state.lang])}</small>
      <h3>${escapeHtml(part.name[state.lang])}</h3>
      ${viewport ? `<button type="button" class="hw-preview" data-action="enlarge" aria-label="${t.enlarge}"></button>` : ''}
      <p>${escapeHtml(part.summary[state.lang])}</p>
      <h4>${t.how}</h4>
      <p>${escapeHtml(part.howItWorks[state.lang])}</p>
      <h4>${t.specs}</h4>
      <dl>${part.specs.map(specRow).join('')}</dl>
    </div>
    <div class="hw-panel-footer">${previousButton()}${nextButton()}</div>`;
  element(inspector, '.hw-panel-body').addEventListener('scroll', hideInfoTip);
  const frame = inspector.querySelector<HTMLElement>('.hw-preview');
  if (frame) showTurningView(frame, part);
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
      <button type="button" class="hw-button hw-icon-only" data-action="reset-closeup" aria-label="${t.resetView}" title="${t.resetView}"><i class="fa-solid fa-rotate-left"></i></button>
      <button type="button" class="hw-icon-button" data-action="close-modal" aria-label="${t.close}"><i class="fa-solid fa-xmark"></i></button>
    </div>`;
  element(modal, '.hw-modal-footer').innerHTML = `${previousButton()}${nextButton()}`;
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
    ? `<i class="fa-solid fa-chevron-up"></i><span>${t.controls}</span>`
    : `<i class="fa-solid fa-chevron-down"></i><span>${t.hide}</span>`;
  const explode = element(dock, '[data-action="explode"]');
  explode.classList.toggle('hw-button-dark', apart);
  explode.innerHTML = apart
    ? `<i class="fa-solid fa-down-left-and-up-right-to-center"></i><span>${t.assemble}</span>`
    : `<i class="fa-solid fa-up-right-and-down-left-from-center"></i><span>${t.explode}</span>`;
  element(dock, '.hw-slider span').textContent = t.amount;
  slider.value = String(percent);
  element(dock, 'output').textContent = `${percent}%`;
  const labels = element(dock, '[data-action="labels"]');
  labels.setAttribute('aria-pressed', String(state.showLabels));
  labels.innerHTML = `<i class="fa-solid fa-tag"></i><span>${t.labels}</span>`;
  const xray = element(dock, '[data-action="xray"]');
  xray.setAttribute('aria-pressed', String(state.xrayShell));
  xray.innerHTML = `<i class="fa-solid fa-eye"></i><span>${t.xray}</span>`;
  element(dock, '[data-action="reset"]').innerHTML = `<i class="fa-solid fa-rotate-left"></i><span>${t.reset}</span>`;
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

// The parts list and the card of a part share the right side, so opening one closes the other
function selectPart(id: string | null) {
  state.selectedId = id;
  if (id) state.drawerOpen = false;
  else state.enlarged = false;
  viewport?.sync();
  if (id) viewport?.focusComponent(id);
  renderToolbar();
  renderDrawer();
  renderInspector();
  renderModal();
}

function setEnlarged(on: boolean) {
  state.enlarged = on;
  turningView?.turn(!on);
  renderModal();
}

function selectDevice(id: DeviceId) {
  state.deviceId = id;
  state.device = getDeviceById(id);
  state.selectedId = null;
  state.enlarged = false;
  state.menuOpen = false;
  state.query = '';
  search.value = '';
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
  if (open && state.selectedId) selectPart(null);
  state.drawerOpen = open;
  renderToolbar();
  renderDrawer();
}

function setMenu(open: boolean) {
  if (state.menuOpen === open) return;
  state.menuOpen = open;
  renderToolbar();
}

const actions: Record<string, () => void> = {
  devices: () => setMenu(!state.menuOpen),
  parts: () => setDrawer(!state.drawerOpen),
  'close-drawer': () => setDrawer(false),
  'close-inspector': () => selectPart(null),
  enlarge: () => setEnlarged(true),
  'close-modal': () => setEnlarged(false),
  'reset-closeup': () => closeup?.reset(),
  dock: () => { state.dockCollapsed = !state.dockCollapsed; renderDock(); },
  // Opens as far as the default view of the device, where the whole of it stays in sight
  explode: () => setExploded(state.exploded >= 0.45 ? 0 : state.device.defaultExploded),
  // With the labels off the device works, and turning them on again lets go of everything held down
  labels: () => { state.showLabels = !state.showLabels; viewport?.releaseAll(); refreshLooks(); },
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

for (const [show, hide] of [['pointerover', 'pointerout'], ['focusin', 'focusout']] as const) {
  inspector.addEventListener(show, event => {
    const button = (event.target as Element).closest<HTMLElement>('.hw-info');
    if (button) showInfoTip(button);
  });
  inspector.addEventListener(hide, event => {
    if ((event.target as Element).closest('.hw-info')) hideInfoTip();
  });
}

// A click anywhere else closes the device menu
document.addEventListener('pointerdown', event => {
  if (!deviceMenu.contains(event.target as Node)) setMenu(false);
});

// Writing in the search field opens the parts list with what was found
search.addEventListener('input', () => {
  state.query = search.value;
  if (state.query && !state.drawerOpen) setDrawer(true);
  else renderDrawer();
});
search.addEventListener('focus', () => {
  if (state.query && !state.drawerOpen) setDrawer(true);
});
search.addEventListener('keydown', event => {
  if (event.key === 'Enter') {
    const [first] = filterComponents(state.device, state.query, state.lang);
    if (state.query && first) {
      search.blur();
      selectPart(first.id);
    }
  } else if (event.key === 'Escape') {
    event.preventDefault();
    state.query = '';
    search.value = '';
    search.blur();
    setDrawer(false);
  }
});
slider.addEventListener('input', () => setExploded(Number(slider.value) / 100));

/** Shows a key of the real keyboard on a device that has keys. This works while the labels are off. */
function typeOnDevice(event: KeyboardEvent, down: boolean): boolean {
  const used = viewport?.key(event.code, down, event.getModifierState('CapsLock'), event.getModifierState('NumLock')) ?? false;
  const writing = Boolean((event.target as Element).closest?.('input, textarea, select'));
  // The page must not scroll or press its own buttons, but the shortcuts of the browser stay
  if (used && !writing && !event.ctrlKey && !event.metaKey && !['F5', 'F11', 'F12'].includes(event.code)) event.preventDefault();
  return used && !writing;
}

window.addEventListener('keyup', event => { typeOnDevice(event, false); });
window.addEventListener('blur', () => viewport?.releaseAll());

// Keyboard shortcuts: arrows walk through the parts, Escape closes, H hides the controls, L the labels.
// While a keyboard is being typed on, only Escape stays a shortcut.
window.addEventListener('keydown', event => {
  if (typeOnDevice(event, true) && event.key !== 'Escape') return;
  const target = event.target as Element;
  if (target.closest?.('input, textarea, select') || event.ctrlKey || event.metaKey || event.altKey) return;
  if (event.key === 'Escape') {
    if (state.menuOpen) setMenu(false);
    else if (state.enlarged) actions['close-modal']?.();
    else if (state.selectedId) selectPart(null);
    else if (state.drawerOpen) setDrawer(false);
  } else if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
    event.preventDefault();
    step(event.key === 'ArrowRight' ? 1 : -1);
  } else if (event.key === 'h' || event.key === 'H') actions.dock?.();
  else if (event.key === 'l' || event.key === 'L') actions.labels?.();
});

renderAll();
