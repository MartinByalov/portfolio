// Section 3 interactive activity: Visual 3x2 Code-Card Pipeline Sequencer for say(text, language) (Tasks 4 & 5).
// Modeled after task-order-tester.ts (.l35-flow-grid): students swap scrambled code cards and test the
// BytesIO + file.seek(0) + pygame.mixer pipeline, seeing the live read-head position in RAM.

import {
  INITIAL_SAY_ORDER,
  SAY_PIPELINE_STEPS,
  SayOrderCheckResult,
  esc,
  simulateSayOrder
} from './l44-logic.js';

function speakSayPreview(): void {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
  try {
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance('Проба');
    u.lang = 'bg-BG';
    window.speechSynthesis.speak(u);
  } catch {
    // Ignore speech synthesis errors in headless environments
  }
}

export function render(comp: ComponentData): string {
  const title = comp.title || 'Подреждане на потока в паметта за функцията say(text, language)';
  const lead =
    comp.lead ||
    'Щракнете върху две команди, за да ги размените (или ползвайте стрелките), и натиснете „Изпробвай функцията say()“.';

  return `
    <div class="il-card l44-order-card" id="${esc(comp.id)}">
      <h3>${esc(title)}</h3>
      <p class="pil-desc">${esc(lead)}</p>
      <div class="l44-order-host"></div>
    </div>
  `;
}

export function init(comp: ComponentData): void {
  const root = document.getElementById(comp.id);
  if (!root) return;
  const host = root.querySelector('.l44-order-host') as HTMLElement | null;
  if (!host) return;

  let order: string[] = [...INITIAL_SAY_ORDER];
  let selectedIdx: number | null = null;
  let result: SayOrderCheckResult | null = null;
  let isSolved = false;

  function renderRamBufferDiagram(res: SayOrderCheckResult | null): string {
    const statusLabel = res ? res.bufferStateLabel : 'Подредете 6-те команди в тялото на def say(text, language):';
    const toneCls = res ? (res.ok ? 'is-ok' : 'is-bad') : '';

    return `
      <div class="l44-ws-stage ${toneCls}">
        <div class="l44-ws-bar">
          <strong><code>def say(text, language):</code> · Поток в оперативната памет (RAM)</strong>
          <span class="l44-ws-specs">${esc(statusLabel)}</span>
        </div>
        <div class="l44-ws-flow">
          <div class="l44-ws-node ${res ? (res.passedCount >= 2 ? 'is-ok' : 'is-set') : ''}">
            <span class="l44-ws-ico" aria-hidden="true"><i class="fas fa-microphone-lines"></i></span>
            <div class="l44-ws-meta">
              <span class="l44-ws-k">1. Синтез и буфер</span>
              <strong>gTTS() + BytesIO()</strong>
              <small>Данни в оперативната памет</small>
            </div>
          </div>
          <span class="l44-ws-arrow" aria-hidden="true"><i class="fas fa-arrow-right"></i></span>
          <div class="l44-ws-node ${res ? (res.ok ? 'is-ok' : res.failedIndex >= 2 && res.failedIndex <= 4 ? 'is-bad' : '') : ''}">
            <span class="l44-ws-ico" aria-hidden="true"><i class="fas fa-backward-step"></i></span>
            <div class="l44-ws-meta">
              <span class="l44-ws-k">2. Запис и връщане в байт 0</span>
              <strong>write_to_fp() -&gt; seek(0)</strong>
              <small>Връща четящата глава в началото</small>
            </div>
          </div>
          <span class="l44-ws-arrow" aria-hidden="true"><i class="fas fa-arrow-right"></i></span>
          <div class="l44-ws-node ${res ? (res.ok ? 'is-ok' : res.failedIndex >= 4 ? 'is-bad' : '') : ''}">
            <span class="l44-ws-ico" aria-hidden="true"><i class="fas fa-volume-high"></i></span>
            <div class="l44-ws-meta">
              <span class="l44-ws-k">3. Звуков миксер</span>
              <strong>music.load() -&gt; play()</strong>
              <small>Възпроизвеждане без файл на диска</small>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  function draw(): void {
    const cardsHtml = order
      .map((stepId, idx) => {
        const step = SAY_PIPELINE_STEPS[stepId];
        let cls = 'l44-flow-card';
        let badge = String(idx + 1);

        if (selectedIdx === idx) cls += ' is-picked';
        if (result) {
          if (result.ok || idx < result.passedCount) {
            cls += ' is-pass';
            badge = '✓';
          } else if (idx === result.failedIndex) {
            cls += ' is-fail';
            badge = '!';
          }
        }

        return `
          <li class="${cls}">
            <button
              type="button"
              class="l44-flow-body"
              data-pick="${idx}"
              aria-pressed="${selectedIdx === idx ? 'true' : 'false'}"
            >
              <span class="l44-flow-top">
                <span class="l44-step-num" aria-hidden="true">${badge}</span>
                <span class="l44-flow-ico" aria-hidden="true"><i class="fas ${esc(step.icon)}"></i></span>
              </span>
              <code class="l44-flow-code">${esc(step.code)}</code>
              <small>${esc(step.shortTag)}</small>
            </button>
            <div class="l44-flow-shift">
              <button
                type="button"
                data-move="left"
                data-idx="${idx}"
                aria-label="Премести команда ${idx + 1} назад"
                ${idx === 0 ? 'disabled' : ''}
              ><i class="fas fa-chevron-left"></i></button>
              <button
                type="button"
                data-move="right"
                data-idx="${idx}"
                aria-label="Премести команда ${idx + 1} напред"
                ${idx === order.length - 1 ? 'disabled' : ''}
              ><i class="fas fa-chevron-right"></i></button>
            </div>
          </li>
        `;
      })
      .join('');

    let feedbackHtml = '';
    if (result) {
      if (result.ok) {
        feedbackHtml = `
          <div class="pil-feedback ok" role="status" aria-live="polite">
            <strong>Функцията say(text, language) работи!</strong> ${esc(result.reason)}
          </div>
        `;
      } else {
        feedbackHtml = `
          <div class="pil-feedback bad" role="status" aria-live="polite">
            <strong>Изпълнението спря на стъпка ${result.failedIndex + 1}:</strong> ${esc(result.reason)}
          </div>
        `;
      }
    }

    host!.innerHTML = `
      ${renderRamBufferDiagram(result)}

      <div class="l44-head-row">
        <span class="l44-sub-title">Тяло на функцията <code>def say(text, language):</code> (Задачи 4 и 5)</span>
        <span class="l44-score">Резултат ${isSolved ? '6 от 6' : result ? `${result.passedCount} от 6` : '0 от 6'}</span>
      </div>

      <ol class="l44-flow-grid">
        ${cardsHtml}
      </ol>

      <div class="l31-actions">
        <button type="button" class="pc-btn primary" data-sact="test">Изпробвай функцията say()</button>
        ${
          isSolved
            ? '<button type="button" class="pc-btn" data-sact="speak"><i class="fas fa-volume-high"></i> Изпълни say("Проба", "bg")</button>'
            : ''
        }
        <button type="button" class="pc-btn" data-sact="reset">Нов опит</button>
      </div>

      ${feedbackHtml}
    `;
  }

  host.addEventListener('click', ev => {
    const target = ev.target as HTMLElement | null;
    if (!target) return;

    const pickBtn = target.closest('[data-pick]') as HTMLElement | null;
    if (pickBtn) {
      const idx = Number(pickBtn.dataset.pick);
      if (selectedIdx === null) {
        selectedIdx = idx;
      } else if (selectedIdx === idx) {
        selectedIdx = null;
      } else {
        const tmp = order[selectedIdx];
        order[selectedIdx] = order[idx];
        order[idx] = tmp;
        selectedIdx = null;
        result = null;
      }
      draw();
      return;
    }

    const moveBtn = target.closest('[data-move]') as HTMLElement | null;
    if (moveBtn) {
      const idx = Number(moveBtn.dataset.idx);
      const dir = moveBtn.dataset.move;
      const swapWith = dir === 'left' ? idx - 1 : idx + 1;
      if (swapWith >= 0 && swapWith < order.length) {
        const tmp = order[idx];
        order[idx] = order[swapWith];
        order[swapWith] = tmp;
        selectedIdx = null;
        result = null;
        draw();
      }
      return;
    }

    const actBtn = target.closest('[data-sact]') as HTMLElement | null;
    if (!actBtn) return;
    const act = actBtn.dataset.sact;

    if (act === 'test') {
      selectedIdx = null;
      result = simulateSayOrder(order);
      if (result.ok) {
        isSolved = true;
        speakSayPreview();
      }
      draw();
    } else if (act === 'speak') {
      speakSayPreview();
    } else if (act === 'reset') {
      selectedIdx = null;
      order = [...INITIAL_SAY_ORDER];
      result = null;
      isSolved = false;
      draw();
    }
  });

  draw();
}
