// Section 1 interactive activity: Visual Thonny IDE & Package Manager Simulator (Tasks 1, 2, 3).
// Modeled after virtual-drive-lab: 4-step progress rail on top, Project Explorer & Packages on the left,
// and an interactive Thonny Editor + Package Manager modal + Python Shell on the right.

import {
  IdeImportMode,
  IdeLang,
  IdeSimState,
  applyIdeSimAction,
  createIdeSimState,
  esc,
  getIdeProgressSteps,
  isIdeSimComplete
} from './l44-logic.js';

function speakPreview(text: string, lang: IdeLang, slow: boolean): void {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
  try {
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = lang === 'bg' ? 'bg-BG' : 'en-US';
    u.rate = slow ? 0.65 : 1.0;
    window.speechSynthesis.speak(u);
  } catch {
    // Ignore speech synthesis errors in headless environments
  }
}

export function render(comp: ComponentData): string {
  const title = comp.title || 'Инсталиране на gtts в Thonny и синтез на реч в .mp3 файл';
  const lead =
    comp.lead ||
    'Инсталирайте пакета gtts през Tools -> Manage packages..., съгласувайте начина на импортиране с извикването на gTTS(), генерирайте .mp3 файла и го прослушайте.';

  return `
    <div class="il-card l44-ide-card" id="${esc(comp.id)}">
      <h3>${esc(title)}</h3>
      <p class="pil-desc">${esc(lead)}</p>
      <div class="l44-ide-host"></div>
    </div>
  `;
}

export function init(comp: ComponentData): void {
  const root = document.getElementById(comp.id);
  if (!root) return;
  const host = root.querySelector('.l44-ide-host') as HTMLElement | null;
  if (!host) return;

  let state: IdeSimState = createIdeSimState();

  function renderProgressRail(s: IdeSimState): string {
    const steps = getIdeProgressSteps(s);
    const doneCount = steps.filter(st => st.done).length;
    return `
      <div class="l44-vd-top">
        <ol class="l44-rail" aria-label="Етапи на задачата">
          ${steps
            .map(
              st => `
            <li class="l44-rail-step${st.done ? ' is-done' : ''}">
              <span class="l44-rail-dot" aria-hidden="true">${st.done ? '<i class="fas fa-check"></i>' : ''}</span>
              <span>${esc(st.label)}</span>
            </li>
          `
            )
            .join('')}
        </ol>
        <span class="l44-score">Резултат ${doneCount} от 4</span>
      </div>
    `;
  }

  function renderPackageModal(s: IdeSimState): string {
    return `
      <div class="l44-pkg-modal" role="dialog" aria-label="Thonny Manage Packages">
        <div class="l44-pkg-top">
          <span><i class="fas fa-box-open"></i> Manage packages for Thonny (PyPI)</span>
          <button type="button" class="l44-win-close" data-ide="close-pkg-modal" aria-label="Затвори прозореца">×</button>
        </div>
        <div class="l44-pkg-body">
          <div class="l44-pkg-search">
            <span class="l44-pkg-query"><i class="fas fa-magnifying-glass"></i> gtts</span>
            <span class="l44-pkg-source">PyPI · Google Text-to-Speech</span>
          </div>
          <div class="l44-pkg-card">
            <div class="l44-pkg-info">
              <strong>gTTS (Google Text-to-Speech) · v2.5.1</strong>
              <p>Външна библиотека за Python, която преобразува текст в аудио поток или .mp3 файл чрез Google Translate TTS API.</p>
            </div>
            <div class="l44-pkg-act">
              ${
                s.gttsInstalled
                  ? '<span class="l44-pkg-installed"><i class="fas fa-circle-check"></i> Инсталиран</span>'
                  : '<button type="button" class="l44-tool-btn is-primary" data-ide="install-gtts"><i class="fas fa-download"></i> Install gtts</button>'
              }
            </div>
          </div>
        </div>
      </div>
    `;
  }

  function renderEditorAndShell(s: IdeSimState): string {
    if (s.packageModalOpen) {
      return renderPackageModal(s);
    }

    const importLineCode =
      s.importMode === 'from_wildcard' ? 'from gtts import *' : 'import gtts';
    const callPrefix =
      s.importMode === 'import_module' ? 'gtts.gTTS' : 'gTTS';
    const extraArgs =
      s.lang === 'en' && !s.slow
        ? ''
        : `, lang='${s.lang}'${s.slow ? ', slow=True' : ''}`;

    return `
      <div class="l44-editor-stage">
        <div class="l44-code-sheet" role="region" aria-label="Редактор на код tts.py">
          <div class="l44-code-line">
            <span class="l44-ln">1</span>
            <div class="l44-lc">
              <label class="l44-inline-label" for="${esc(comp.id)}-imp">Ред 1-2 (Импортиране и извикване):</label>
              <select id="${esc(comp.id)}-imp" class="l44-code-select${s.importMode === 'mismatch' ? ' is-warn' : ' is-ok'}" data-ide-select="import">
                <option value="mismatch" ${s.importMode === 'mismatch' ? 'selected' : ''}>import gtts  +  output = gTTS(...)  [Несъответствие]</option>
                <option value="import_module" ${s.importMode === 'import_module' ? 'selected' : ''}>import gtts  +  output = gtts.gTTS(...)  [С префикс]</option>
                <option value="from_wildcard" ${s.importMode === 'from_wildcard' ? 'selected' : ''}>from gtts import *  +  output = gTTS(...)  [Директно]</option>
              </select>
            </div>
          </div>

          <div class="l44-code-line">
            <span class="l44-ln">2</span>
            <div class="l44-lc l44-code-inline">
              <span class="l44-kw">${esc(importLineCode)}</span>
            </div>
          </div>

          <div class="l44-code-line">
            <span class="l44-ln">3</span>
            <div class="l44-lc l44-code-inline">
              <span>output = <strong>${esc(callPrefix)}</strong>('</span><input
                type="text"
                class="l44-inline-input"
                data-ide-input="phrase"
                value="${esc(s.phrase)}"
                aria-label="Текст за изговаряне"
              /><span>'${esc(extraArgs)})</span>
            </div>
          </div>

          <div class="l44-code-line">
            <span class="l44-ln">4</span>
            <div class="l44-lc l44-code-inline">
              <span>output.save('<strong>${esc(s.mp3FileName)}</strong>')</span>
            </div>
          </div>
        </div>

        <div class="l44-param-strip" aria-label="Параметри на gTTS (Задача 3)">
          <span class="l44-param-title">Параметри на gTTS() (Задача 3):</span>
          <div class="l44-param-group">
            <button type="button" class="l44-chip-btn${s.lang === 'en' ? ' on' : ''}" data-ide-lang="en">lang='en'</button>
            <button type="button" class="l44-chip-btn${s.lang === 'bg' ? ' on' : ''}" data-ide-lang="bg">lang='bg' (Български)</button>
          </div>
          <div class="l44-param-group">
            <button type="button" class="l44-chip-btn${!s.slow ? ' on' : ''}" data-ide-slow="false">slow=False</button>
            <button type="button" class="l44-chip-btn${s.slow ? ' on' : ''}" data-ide-slow="true">slow=True (Бавно)</button>
          </div>
        </div>

        <div class="l44-shell-box">
          <div class="l44-shell-head">
            <span><i class="fas fa-terminal"></i> Конзола на интерпретатора (Shell)</span>
            <span>Python 3.11</span>
          </div>
          <pre class="l44-shell-pre${s.lastTone === 'bad' ? ' is-err' : s.mp3Created ? ' is-ok' : ''}">${esc(s.shellOutput)}</pre>
        </div>
      </div>
    `;
  }

  function draw(): void {
    const complete = isIdeSimComplete(state);
    const fbClass =
      state.lastTone === 'ok'
        ? 'ok'
        : state.lastTone === 'bad'
          ? 'bad'
          : state.lastTone === 'warn'
            ? 'warn'
            : 'info';

    host!.innerHTML = `
      ${renderProgressRail(state)}

      <div class="l44-ide-grid">
        <div class="l44-explorer-panel">
          <div class="l44-subblock">
            <div class="l44-sub-head">
              <span><i class="fas fa-cubes"></i> Библиотеки в Python</span>
              <span class="l44-sub-meta">Thonny / PyCharm</span>
            </div>
            <div class="l44-pkg-list">
              <div class="l44-pkg-row">
                <i class="fas fa-check-circle l44-ico-ok" aria-hidden="true"></i>
                <div class="l44-pkg-row-info">
                  <strong>turtle, random, io</strong>
                  <small>Вградени в стандартния пакет</small>
                </div>
              </div>
              <div class="l44-pkg-row${state.gttsInstalled ? ' is-installed' : ' is-missing'}">
                <i class="fas ${state.gttsInstalled ? 'fa-check-circle l44-ico-ok' : 'fa-circle-exclamation l44-ico-warn'}" aria-hidden="true"></i>
                <div class="l44-pkg-row-info">
                  <strong>gtts (Google TTS)</strong>
                  <small>${state.gttsInstalled ? 'Инсталиран (v2.5.1)' : 'Външен модул · Липсва'}</small>
                </div>
                ${
                  !state.gttsInstalled
                    ? '<button type="button" class="l44-mini-install" data-ide="open-pkg-modal">Инсталирай</button>'
                    : ''
                }
              </div>
            </div>
          </div>

          <div class="l44-subblock">
            <div class="l44-sub-head">
              <span><i class="fas fa-folder-open"></i> Папка на проекта</span>
              <span class="l44-sub-meta">Щракнете върху .mp3 файла</span>
            </div>
            <div class="l44-file-grid">
              <div class="l44-file-tile is-script">
                <i class="fab fa-python" aria-hidden="true"></i>
                <strong>tts.py</strong>
                <small>Скрипт на Python</small>
              </div>

              ${
                state.mp3Created
                  ? `<button type="button" class="l44-file-tile is-audio${!state.mp3Played ? ' is-pulse' : ' is-played'}" data-ide="play-mp3">
                       <i class="fas fa-file-audio" aria-hidden="true"></i>
                       <strong>${esc(state.mp3FileName)}</strong>
                       <small>${state.mp3Played ? 'Прослушан · Пусни пак' : '24 KB · Щракни за звук'}</small>
                     </button>`
                  : `<div class="l44-file-tile is-empty">
                       <i class="far fa-file-audio" aria-hidden="true"></i>
                       <strong>${esc(state.mp3FileName)}</strong>
                       <small>Още не е генериран</small>
                     </div>`
              }
            </div>
          </div>
        </div>

        <div class="l44-ide-panel">
          <div class="l44-ide-toolbar">
            <span class="l44-ide-brand"><i class="fas fa-code"></i> Thonny - tts.py</span>
            <div class="l44-ide-actions">
              <button type="button" class="l44-tool-btn${!state.gttsInstalled ? ' is-primary' : ''}" data-ide="open-pkg-modal">
                <i class="fas fa-box-open"></i> Tools -&gt; Manage packages...
              </button>
              <button type="button" class="l44-tool-btn${state.gttsInstalled ? ' is-primary' : ''}" data-ide="run">
                <i class="fas fa-play"></i> Run (F5)
              </button>
            </div>
          </div>
          ${renderEditorAndShell(state)}
        </div>
      </div>

      <div class="l44-vd-footer">
        <div class="pil-feedback ${fbClass}" role="status" aria-live="polite">
          ${complete ? '<strong>Задачата е завършена!</strong> ' : ''}${esc(state.lastMessage)}
        </div>
        <button type="button" class="pc-btn" data-ide="reset">Нов опит</button>
      </div>
    `;
  }

  host.addEventListener('click', ev => {
    const target = ev.target as HTMLElement | null;
    if (!target) return;

    const langBtn = target.closest('[data-ide-lang]') as HTMLElement | null;
    if (langBtn) {
      const lang = (langBtn.dataset.ideLang === 'bg' ? 'bg' : 'en') as IdeLang;
      state = applyIdeSimAction(state, { type: 'set-lang', lang });
      draw();
      return;
    }

    const slowBtn = target.closest('[data-ide-slow]') as HTMLElement | null;
    if (slowBtn) {
      const slow = slowBtn.dataset.ideSlow === 'true';
      state = applyIdeSimAction(state, { type: 'set-slow', slow });
      draw();
      return;
    }

    const actBtn = target.closest('[data-ide]') as HTMLElement | null;
    if (!actBtn) return;
    const act = actBtn.dataset.ide;

    if (act === 'open-pkg-modal') {
      state = applyIdeSimAction(state, { type: 'open-pkg-modal' });
    } else if (act === 'close-pkg-modal') {
      state = applyIdeSimAction(state, { type: 'close-pkg-modal' });
    } else if (act === 'install-gtts') {
      state = applyIdeSimAction(state, { type: 'install-gtts' });
    } else if (act === 'run') {
      state = applyIdeSimAction(state, { type: 'run' });
    } else if (act === 'play-mp3') {
      state = applyIdeSimAction(state, { type: 'play-mp3' });
      if (state.mp3Created) {
        speakPreview(state.phrase, state.lang, state.slow);
      }
    } else if (act === 'reset') {
      state = applyIdeSimAction(state, { type: 'reset' });
    }
    draw();
  });

  host.addEventListener('change', ev => {
    const target = ev.target as HTMLElement | null;
    if (!target) return;

    if (target.matches('[data-ide-select="import"]')) {
      const select = target as HTMLSelectElement;
      const mode = (select.value || 'mismatch') as IdeImportMode;
      state = applyIdeSimAction(state, { type: 'set-import', mode });
      draw();
      return;
    }

    if (target.matches('[data-ide-input="phrase"]')) {
      const input = target as HTMLInputElement;
      state = applyIdeSimAction(state, { type: 'set-phrase', phrase: input.value });
      draw();
    }
  });

  draw();
}
