// Section 2 interactive lab: Direct Visual Desktop Simulator for Virtual Drive (.iso) & Screenshots.
// Zero button piles: students click real visual OS objects (.iso file, BD-ROM (H:), setup.exe,
// Snipping Tool camera, window X button, Eject icon, and DAEMON Tools Uninstall).

import {
  VirtualDriveAction,
  VirtualDriveState,
  applyVirtualDriveAction,
  createVirtualDriveState,
  esc,
  isVirtualDriveComplete
} from './l35-logic.js';

export function render(comp: ComponentData): string {
  const title = comp.title || 'Монтиране на виртуален диск (.iso) и запис на екранни снимки';
  const lead = comp.lead || 'Действайте директно върху файловете, диска (H:) и прозорците: монтирайте .iso образа, заснемете windowsmedia.png, демонтирайте диска и деинсталирайте DAEMON Tools Lite без рестарт.';

  return `
    <div class="il-card l35-vd-card" id="${esc(comp.id)}">
      <h3 class="lb-viz-title lb-viz-pill">${esc(title)}</h3>
      <p class="pil-desc l35-lead">${esc(lead)}</p>
      <div class="l35-vd-host"></div>
    </div>
  `;
}

export function init(comp: ComponentData): void {
  const root = document.getElementById(comp.id);
  if (!root) return;
  const host = root.querySelector('.l35-vd-host') as HTMLElement | null;
  if (!host) return;

  let state: VirtualDriveState = createVirtualDriveState();

  function renderProgressRail(s: VirtualDriveState): string {
    const steps = [
      { label: '1. Монтирай .iso', done: s.mounted || s.unmounted },
      { label: '2. windowsmedia.png', done: s.windowsmediaSaved },
      { label: '3. Eject (H:)', done: s.unmounted },
      { label: '4. uninstall.png', done: s.uninstalledCleanly }
    ];
    return `
      <ol class="l35-rail" aria-label="Етапи">
        ${steps.map(st => `
          <li class="l35-rail-step${st.done ? ' is-done' : ''}">
            <span class="l35-rail-dot" aria-hidden="true">${st.done ? '<i class="fas fa-check"></i>' : ''}</span>
            <span>${esc(st.label)}</span>
          </li>
        `).join('')}
      </ol>
    `;
  }

  function renderMonitorToolbar(s: VirtualDriveState): string {
    const canSnapSetup = s.setupStarted && !s.setupClosed;
    const canSnapUninstall = s.uninstallScreenOpen;
    const hasUnsavedClip = s.clipboardHasShot && !s.windowsmediaSaved && canSnapSetup;

    let statusText = 'Клипборд: празен';
    if (hasUnsavedClip) statusText = 'Клипборд: незаписана снимка';
    else if (s.windowsmediaSaved && !canSnapUninstall) statusText = 'windowsmedia.png е на диска';
    if (s.uninstallShotSaved) statusText = 'uninstall.png е на диска';

    return `
      <div class="l35-snip-bar">
        <span class="l35-snip-title"><i class="fas fa-camera"></i> Снимка на екрана</span>
        <span class="l35-snip-state${hasUnsavedClip ? ' is-warn' : ''}">${esc(statusText)}</span>
        <div class="l35-snip-tools">
          ${canSnapUninstall
            ? `<button type="button" class="l35-tool-btn is-primary" data-vd="save-uninstall-shot" title="Заснеми и запиши uninstall.png">
                 <i class="fas fa-camera"></i> Запиши uninstall.png
               </button>`
            : `<button type="button" class="l35-tool-btn${canSnapSetup && !s.clipboardHasShot ? ' is-primary' : ''}" data-vd="copy-clipboard" title="Копирай екрана в клипборда">
                 <i class="fas fa-scissors"></i> Print Screen
               </button>
               <button type="button" class="l35-tool-btn${hasUnsavedClip ? ' is-primary' : ''}" data-vd="save-windowsmedia" title="Запиши от клипборда в работната папка">
                 <i class="fas fa-floppy-disk"></i> Запиши
               </button>`
          }
        </div>
      </div>
    `;
  }

  function renderMonitorScreen(s: VirtualDriveState): string {
    if (s.uninstallScreenOpen) {
      return `
        <div class="l35-screen-canvas l35-canvas-uninstall">
          <div class="l35-modal-mock">
            <div class="l35-modal-top">
              <span><i class="fas fa-compact-disc"></i> DAEMON Tools Lite</span>
            </div>
            <div class="l35-modal-mid">
              <span class="l35-warn-ico" aria-hidden="true"><i class="fas fa-rotate-right"></i></span>
              <div>
                <strong>Reboot your PC to finish the uninstallation.</strong>
                <p>Изберете внимателно: рестартът изтрива незаписания клипборд.</p>
              </div>
            </div>
            <div class="l35-modal-foot">
              <button type="button" class="l35-os-btn" data-vd="click-reboot-now">Reboot now</button>
              <button type="button" class="l35-os-btn is-accent" data-vd="click-close-uninstall">Close</button>
            </div>
          </div>
        </div>
      `;
    }

    if (s.setupStarted && !s.setupClosed) {
      return `
        <div class="l35-screen-canvas l35-canvas-setup">
          <div class="l35-setup-mock">
            <div class="l35-setup-top">
              <span><i class="fab fa-windows"></i> Windows 10 Setup</span>
              <button type="button" class="l35-win-close" data-vd="close-setup" aria-label="Затвори Windows 10 Setup">×</button>
            </div>
            <div class="l35-setup-mid">
              <strong>Activate Windows · Product key</strong>
              <p>Въведете продуктов ключ за Windows 10 Pro (x64):</p>
              <div class="l35-key-box" aria-hidden="true">XXXXX - XXXXX - XXXXX - XXXXX - XXXXX</div>
            </div>
            <div class="l35-setup-foot">
              <span class="l35-setup-hint">H:\\setup.exe</span>
              <button type="button" class="l35-os-btn" data-vd="setup-next-trap">Next &gt;</button>
            </div>
          </div>
        </div>
      `;
    }

    if (s.uninstalledCleanly) {
      return `
        <div class="l35-screen-canvas l35-canvas-done">
          <div class="l35-done-visual">
            <span class="l35-done-badge" aria-hidden="true"><i class="fas fa-circle-check"></i></span>
            <strong>Работната станция е готова</strong>
            <div class="l35-thumb-pair">
              <div class="l35-mini-shot">
                <div class="l35-mini-win is-blue"><span>Product key</span></div>
                <small>windowsmedia.png</small>
              </div>
              <div class="l35-mini-shot">
                <div class="l35-mini-win is-amber"><span>Close</span></div>
                <small>uninstall.png</small>
              </div>
            </div>
          </div>
        </div>
      `;
    }

    if (s.mounted) {
      return `
        <div class="l35-screen-canvas l35-canvas-disc">
          <div class="l35-disc-explorer">
            <div class="l35-disc-head">
              <i class="fas fa-compact-disc"></i> BD-ROM (H:) · JM1_CPRA_X64FRER (3,42 GB)
            </div>
            <div class="l35-disc-icons">
              <div class="l35-static-ico"><i class="fas fa-folder"></i><span>boot</span></div>
              <div class="l35-static-ico"><i class="fas fa-folder"></i><span>sources</span></div>
              <button type="button" class="l35-run-ico${!s.windowsmediaSaved ? ' is-pulse-border' : ''}" data-vd="open-setup">
                <i class="fab fa-windows"></i>
                <strong>setup.exe</strong>
                <small>Щракни за старт</small>
              </button>
            </div>
          </div>
        </div>
      `;
    }

    return `
      <div class="l35-screen-canvas l35-canvas-idle">
        <div class="l35-idle-cue">
          <span class="l35-idle-ico" aria-hidden="true"><i class="fas fa-compact-disc"></i></span>
          <strong>${s.unmounted ? 'Дискът (H:) е демонтиран' : 'Няма поставен виртуален диск'}</strong>
          <p>${s.unmounted
            ? 'Щракнете върху „DAEMON Tools Lite“ вляво, за да го деинсталирате.'
            : 'Щракнете върху файла Windows 10 Pro (x64).iso вляво, за да го монтирате в BD-ROM (H:).'
          }</p>
        </div>
      </div>
    `;
  }

  function draw(): void {
    const complete = isVirtualDriveComplete(state);
    const fbClass =
      state.lastTone === 'ok'
        ? 'ok'
        : state.lastTone === 'bad'
          ? 'bad'
          : state.lastTone === 'warn'
            ? 'warn'
            : 'info';

    host!.innerHTML = `
      <div class="l35-vd-top">
        ${renderProgressRail(state)}
        ${complete ? '<span class="l35-score">Резултат 4 от 4</span>' : ''}
      </div>

      <div class="l35-vd-grid">
        <div class="l35-desk-panel">
          <div class="l35-subblock">
            <div class="l35-sub-head">
              <span><i class="fas fa-desktop"></i> Този компютър</span>
              <span class="l35-sub-meta">Устройства и дискове</span>
            </div>
            <div class="l35-drive-list">
              <div class="l35-drive">
                <i class="fas fa-hard-drive" aria-hidden="true"></i>
                <div class="l35-drive-info">
                  <strong>Локален диск (C:)</strong>
                  <div class="l35-drive-bar"><span style="width: 58%"></span></div>
                  <small>102 GB свободни от 237 GB</small>
                </div>
              </div>

              <div class="l35-drive l35-drive-virtual${state.mounted ? ' is-mounted' : ''}">
                <button type="button" class="l35-drive-main" data-vd="open-setup" title="Отвори виртуалния диск (H:)">
                  <i class="fas fa-compact-disc" aria-hidden="true"></i>
                  <span class="l35-drive-info">
                    <strong>${state.mounted ? 'BD-ROM (H:) Windows 10' : 'BD-ROM (H:) · Празно'}</strong>
                    ${state.mounted
                      ? '<span class="l35-drive-bar is-full"><span style="width: 100%"></span></span><small>0 B свободни от 3,42 GB</small>'
                      : '<small>Няма монтиран .iso образ</small>'
                    }
                  </span>
                </button>
                ${state.mounted
                  ? `<button type="button" class="l35-eject-btn${state.windowsmediaSaved && state.setupClosed ? ' is-ready' : ''}" data-vd="eject" title="Демонтирай (Eject)">
                       <i class="fas fa-eject"></i> Eject
                     </button>`
                  : ''
                }
              </div>
            </div>
          </div>

          <div class="l35-subblock">
            <div class="l35-sub-head">
              <span><i class="fas fa-folder-open"></i> Работна папка и програми</span>
              <span class="l35-sub-meta">Щракнете върху обект</span>
            </div>
            <div class="l35-icon-grid">
              <button type="button" class="l35-file-tile${!state.mounted && !state.windowsmediaSaved ? ' is-hint' : ''}" data-vd="mount">
                <i class="fas fa-compact-disc l35-ico-iso" aria-hidden="true"></i>
                <strong>Windows 10.iso</strong>
                <small>${state.mounted ? 'Монтиран в (H:)' : '3,42 GB · Монтирай'}</small>
              </button>

              <button type="button" class="l35-file-tile${state.unmounted && state.windowsmediaSaved && !state.uninstalledCleanly ? ' is-hint' : ''}${state.uninstalledCleanly ? ' is-removed' : ''}" data-vd="start-uninstall">
                <i class="fas fa-box-archive l35-ico-app" aria-hidden="true"></i>
                <strong>DAEMON Tools</strong>
                <small>${state.uninstalledCleanly ? 'Деинсталиран' : 'Uninstall'}</small>
              </button>

              <div class="l35-shot-tile${state.windowsmediaSaved ? ' is-saved' : ''}">
                ${state.windowsmediaSaved
                  ? '<div class="l35-mini-win is-blue"><span>Product key</span></div><strong>windowsmedia.png</strong><small>412 KB</small>'
                  : '<i class="far fa-image" aria-hidden="true"></i><strong>windowsmedia.png</strong><small>Липсва файл</small>'
                }
              </div>

              <div class="l35-shot-tile${state.uninstallShotSaved ? ' is-saved' : ''}">
                ${state.uninstallShotSaved
                  ? '<div class="l35-mini-win is-amber"><span>Close</span></div><strong>uninstall.png</strong><small>195 KB</small>'
                  : '<i class="far fa-image" aria-hidden="true"></i><strong>uninstall.png</strong><small>Липсва файл</small>'
                }
              </div>
            </div>
          </div>
        </div>

        <div class="l35-monitor-panel">
          ${renderMonitorToolbar(state)}
          ${renderMonitorScreen(state)}
        </div>
      </div>

      <div class="l35-vd-footer">
        <div class="pil-feedback ${fbClass}" role="status" aria-live="polite">
          ${esc(state.lastMessage)}
        </div>
        <button type="button" class="pc-btn" data-vd="reset">Нов опит</button>
      </div>
    `;
  }

  host.addEventListener('click', ev => {
    const btn = (ev.target as HTMLElement | null)?.closest('[data-vd]') as HTMLElement | null;
    if (!btn) return;
    const act = btn.dataset.vd as VirtualDriveAction | undefined;
    if (!act) return;
    state = applyVirtualDriveAction(state, act);
    draw();
  });

  draw();
}
