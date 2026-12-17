// Section 3 interactive lab: Visual 2x3 Flow Pipeline for IT 8 Lesson 3.5.
// Click any two cards to swap or use compact arrows, then test the execution chain.

import {
  ORDER_VARIANTS,
  OrderCheckResult,
  esc,
  simulateOrder
} from './l35-logic.js';

export function render(comp: ComponentData): string {
  const title = comp.title || 'Ред на действията в практическата задача';
  const lead = comp.lead || 'Щракнете върху две стъпки, за да ги размените (или ползвайте стрелките), след което натиснете „Изпробвай реда“.';

  return `
    <div class="il-card l35-order-card" id="${esc(comp.id)}">
      <h3 class="lb-viz-title lb-viz-pill">${esc(title)}</h3>
      <p class="pil-desc l35-lead">${esc(lead)}</p>
      <div class="l35-order-host"></div>
    </div>
  `;
}

export function init(comp: ComponentData): void {
  const root = document.getElementById(comp.id);
  if (!root) return;
  const host = root.querySelector('.l35-order-host') as HTMLElement | null;
  if (!host) return;

  let activeIdx = 0;
  let selectedIdx: number | null = null;
  const orders: Record<string, string[]> = {};
  const results: Record<string, OrderCheckResult | null> = {};
  const solved = new Set<string>();

  for (const v of ORDER_VARIANTS) {
    orders[v.id] = [...v.initialOrder];
    results[v.id] = null;
  }

  function draw(): void {
    const variant = ORDER_VARIANTS[activeIdx];
    const list = orders[variant.id];
    const res = results[variant.id];

    const tabsHtml = ORDER_VARIANTS.map((v, idx) => {
      const on = idx === activeIdx;
      const done = solved.has(v.id);
      return `
        <button
          type="button"
          class="l35-tab${on ? ' on' : ''}${done ? ' is-done' : ''}"
          data-vtab="${idx}"
          aria-pressed="${on ? 'true' : 'false'}"
        >
          <span class="l35-tab-dot" aria-hidden="true">${done ? '<i class="fas fa-check"></i>' : (v.id === 'a' ? 'А' : 'Б')}</span>
          <span>${esc(v.title)}</span>
        </button>
      `;
    }).join('');

    const cardsHtml = list.map((stepId, idx) => {
      const step = variant.steps[stepId];
      let cls = 'l35-flow-card';
      let badge = String(idx + 1);

      if (selectedIdx === idx) cls += ' is-picked';
      if (res) {
        if (res.ok || idx < res.passedCount) {
          cls += ' is-pass';
          badge = '✓';
        } else if (idx === res.failedIndex) {
          cls += ' is-fail';
          badge = '!';
        }
      }

      return `
        <li class="${cls}">
          <button
            type="button"
            class="l35-flow-body"
            data-pick="${idx}"
            aria-pressed="${selectedIdx === idx ? 'true' : 'false'}"
          >
            <span class="l35-flow-top">
              <span class="l35-step-num" aria-hidden="true">${badge}</span>
              <span class="l35-flow-ico" aria-hidden="true"><i class="fas ${esc(step.icon)}"></i></span>
            </span>
            <strong>${esc(step.label)}</strong>
            <small>${esc(step.shortTag)}</small>
          </button>
          <div class="l35-flow-shift">
            <button
              type="button"
              data-move="left"
              data-idx="${idx}"
              aria-label="Премести стъпка ${idx + 1} назад"
              ${idx === 0 ? 'disabled' : ''}
            ><i class="fas fa-chevron-left"></i></button>
            <button
              type="button"
              data-move="right"
              data-idx="${idx}"
              aria-label="Премести стъпка ${idx + 1} напред"
              ${idx === list.length - 1 ? 'disabled' : ''}
            ><i class="fas fa-chevron-right"></i></button>
          </div>
        </li>
      `;
    }).join('');

    let feedbackHtml = '';
    if (res) {
      if (res.ok) {
        feedbackHtml = `<div class="pil-feedback ok" role="status" aria-live="polite"><strong>Успешно изпълнение!</strong> ${esc(res.reason)}</div>`;
      } else {
        feedbackHtml = `
          <div class="pil-feedback bad" role="status" aria-live="polite">
            <strong>Веригата спря на стъпка ${res.failedIndex + 1}:</strong> ${esc(res.reason)}
          </div>
        `;
      }
    }

    host!.innerHTML = `
      <div class="l35-head-row">
        <div class="l35-tabs" role="tablist" aria-label="Варианти на задачата">${tabsHtml}</div>
        <span class="l35-score">Резултат ${solved.size} от ${ORDER_VARIANTS.length}</span>
      </div>

      <ol class="l35-flow-grid">
        ${cardsHtml}
      </ol>

      <div class="l31-actions">
        <button type="button" class="pc-btn primary" data-oact="test">Изпробвай реда</button>
        <button type="button" class="pc-btn" data-oact="reset">Нов опит</button>
      </div>

      ${feedbackHtml}
    `;
  }

  host.addEventListener('click', ev => {
    const target = ev.target as HTMLElement | null;
    if (!target) return;

    const tabBtn = target.closest('[data-vtab]') as HTMLElement | null;
    if (tabBtn) {
      activeIdx = Number(tabBtn.dataset.vtab) || 0;
      selectedIdx = null;
      draw();
      return;
    }

    const pickBtn = target.closest('[data-pick]') as HTMLElement | null;
    if (pickBtn) {
      const idx = Number(pickBtn.dataset.pick);
      const variant = ORDER_VARIANTS[activeIdx];
      const list = orders[variant.id];
      if (selectedIdx === null) {
        selectedIdx = idx;
      } else if (selectedIdx === idx) {
        selectedIdx = null;
      } else {
        const tmp = list[selectedIdx];
        list[selectedIdx] = list[idx];
        list[idx] = tmp;
        selectedIdx = null;
        results[variant.id] = null;
      }
      draw();
      return;
    }

    const moveBtn = target.closest('[data-move]') as HTMLElement | null;
    if (moveBtn) {
      const variant = ORDER_VARIANTS[activeIdx];
      const list = orders[variant.id];
      const idx = Number(moveBtn.dataset.idx);
      const dir = moveBtn.dataset.move;
      const swapWith = dir === 'left' ? idx - 1 : idx + 1;
      if (swapWith >= 0 && swapWith < list.length) {
        const tmp = list[idx];
        list[idx] = list[swapWith];
        list[swapWith] = tmp;
        selectedIdx = null;
        results[variant.id] = null;
        draw();
      }
      return;
    }

    const actBtn = target.closest('[data-oact]') as HTMLElement | null;
    if (!actBtn) return;
    const variant = ORDER_VARIANTS[activeIdx];
    const act = actBtn.dataset.oact;

    if (act === 'test') {
      selectedIdx = null;
      const res = simulateOrder(variant, orders[variant.id]);
      results[variant.id] = res;
      if (res.ok) solved.add(variant.id);
      draw();
    } else if (act === 'reset') {
      selectedIdx = null;
      orders[variant.id] = [...variant.initialOrder];
      results[variant.id] = null;
      solved.delete(variant.id);
      draw();
    }
  });

  draw();
}
