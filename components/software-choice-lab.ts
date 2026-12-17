// Section 1 interactive lab: Visual Workstation Choice Lab for IT 8 Lesson 3.5.
// Symmetrical 3x2 visual tile grid paired with a live 3-node Workstation Diagram.

import {
  CHOICE_SCENARIOS,
  ChoiceOption,
  ChoiceScenario,
  ChoiceSelection,
  esc,
  evaluateChoice
} from './l35-logic.js';

export function render(comp: ComponentData): string {
  const title = comp.title || 'Избор на програми, помощ и архив според задачата';
  const lead = comp.lead || 'Изберете по една карта в трите колони, проследете схемата на работната станция и натиснете „Провери“.';

  return `
    <div class="il-card l35-choice-card" id="${esc(comp.id)}">
      <h3 class="lb-viz-title lb-viz-pill">${esc(title)}</h3>
      <p class="pil-desc l35-lead">${esc(lead)}</p>
      <div class="l35-choice-host"></div>
    </div>
  `;
}

export function init(comp: ComponentData): void {
  const root = document.getElementById(comp.id);
  if (!root) return;
  const host = root.querySelector('.l35-choice-host') as HTMLElement | null;
  if (!host) return;

  let activeIdx = 0;
  const selections: Record<string, ChoiceSelection> = {};
  const checked: Record<string, boolean> = {};
  const solved = new Set<string>();

  for (const sc of CHOICE_SCENARIOS) {
    selections[sc.id] = { software: null, help: null, archive: null };
    checked[sc.id] = false;
  }

  function renderNode(
    stepLabel: string,
    fallbackIcon: string,
    picked: ChoiceOption | null,
    status: 'idle' | 'ok' | 'bad'
  ): string {
    const cls = status === 'ok' ? ' is-ok' : status === 'bad' ? ' is-bad' : picked ? ' is-set' : '';
    return `
      <div class="l35-ws-node${cls}">
        <span class="l35-ws-ico" aria-hidden="true">
          <i class="fas ${esc(picked ? picked.icon : fallbackIcon)}"></i>
        </span>
        <div class="l35-ws-meta">
          <span class="l35-ws-k">${esc(stepLabel)}</span>
          <strong>${esc(picked ? picked.label : 'Изберете по-долу')}</strong>
          <small>${esc(picked ? picked.tag : 'Не е избрано')}</small>
        </div>
      </div>
    `;
  }

  function renderColumn(
    sc: ChoiceScenario,
    group: keyof ChoiceSelection,
    heading: string,
    options: ChoiceOption[]
  ): string {
    const sel = selections[sc.id][group];
    return `
      <div class="l35-col">
        <p class="l35-col-head">${esc(heading)}</p>
        <div class="l35-opt-list">
          ${options.map(opt => {
            const on = sel === opt.id;
            return `
              <button
                type="button"
                class="l35-opt-card${on ? ' is-selected' : ''}"
                data-group="${esc(group)}"
                data-opt="${esc(opt.id)}"
                aria-pressed="${on ? 'true' : 'false'}"
              >
                <span class="l35-opt-ico" aria-hidden="true"><i class="fas ${esc(opt.icon)}"></i></span>
                <span class="l35-opt-body">
                  <strong>${esc(opt.label)}</strong>
                  <small>${esc(opt.tag)}</small>
                </span>
              </button>
            `;
          }).join('')}
        </div>
      </div>
    `;
  }

  function draw(): void {
    const sc = CHOICE_SCENARIOS[activeIdx];
    const sel = selections[sc.id];
    const ev = evaluateChoice(sc, sel);
    const isChecked = checked[sc.id];

    const sw = sc.software.find(o => o.id === sel.software) || null;
    const hp = sc.help.find(o => o.id === sel.help) || null;
    const ar = sc.archive.find(o => o.id === sel.archive) || null;

    const swState: 'idle' | 'ok' | 'bad' = !isChecked || !sw ? 'idle' : (sw.id === sc.best.software ? 'ok' : 'bad');
    const hpState: 'idle' | 'ok' | 'bad' = !isChecked || !hp ? 'idle' : (hp.id === sc.best.help ? 'ok' : 'bad');
    const arState: 'idle' | 'ok' | 'bad' = !isChecked || !ar ? 'idle' : (ar.id === sc.best.archive ? 'ok' : 'bad');

    const tabsHtml = CHOICE_SCENARIOS.map((item, idx) => {
      const isOn = idx === activeIdx;
      const isDone = solved.has(item.id);
      return `
        <button
          type="button"
          class="l35-tab${isOn ? ' on' : ''}${isDone ? ' is-done' : ''}"
          data-tab="${idx}"
          aria-pressed="${isOn ? 'true' : 'false'}"
        >
          <span class="l35-tab-dot" aria-hidden="true">${isDone ? '<i class="fas fa-check"></i>' : idx + 1}</span>
          <span>${esc(item.tab)}</span>
        </button>
      `;
    }).join('');

    let feedbackHtml = '';
    if (isChecked) {
      if (ev.ok) {
        feedbackHtml = `<div class="pil-feedback ok" role="status" aria-live="polite"><strong>Вярно!</strong> ${esc(sc.successNote)}</div>`;
      } else {
        feedbackHtml = `
          <div class="pil-feedback bad" role="status" aria-live="polite">
            <strong>Проверете избора си:</strong> ${esc(ev.issues.join(' '))}
          </div>
        `;
      }
    }

    host!.innerHTML = `
      <div class="l35-head-row">
        <div class="l35-tabs" role="tablist" aria-label="Сценарии">${tabsHtml}</div>
        <span class="l35-score">Резултат ${solved.size} от ${CHOICE_SCENARIOS.length}</span>
      </div>

      <div class="l35-ws-stage">
        <div class="l35-ws-bar">
          <strong>${esc(sc.title)}</strong>
          <span class="l35-ws-specs">${sc.constraints.map(esc).join(' · ')}</span>
        </div>
        <div class="l35-ws-flow">
          ${renderNode('1. Програма', 'fa-desktop', sw, swState)}
          <span class="l35-ws-arrow" aria-hidden="true"><i class="fas fa-arrow-right"></i></span>
          ${renderNode('2. Помощ', 'fa-circle-question', hp, hpState)}
          <span class="l35-ws-arrow" aria-hidden="true"><i class="fas fa-arrow-right"></i></span>
          ${renderNode('3. Архив', 'fa-file-zipper', ar, arState)}
        </div>
      </div>

      <div class="l35-choice-grid">
        ${renderColumn(sc, 'software', '1. Програма и лиценз', sc.software)}
        ${renderColumn(sc, 'help', '2. Помощна система', sc.help)}
        ${renderColumn(sc, 'archive', '3. Архив и предаване', sc.archive)}
      </div>

      <div class="l31-actions">
        <button type="button" class="pc-btn primary" data-act="check">Провери</button>
        <button type="button" class="pc-btn" data-act="reset">Нов опит</button>
      </div>

      ${feedbackHtml}
    `;
  }

  host.addEventListener('click', ev => {
    const target = ev.target as HTMLElement | null;
    if (!target) return;

    const tabBtn = target.closest('[data-tab]') as HTMLElement | null;
    if (tabBtn) {
      activeIdx = Number(tabBtn.dataset.tab) || 0;
      draw();
      return;
    }

    const optBtn = target.closest('[data-opt]') as HTMLElement | null;
    if (optBtn) {
      const sc = CHOICE_SCENARIOS[activeIdx];
      const group = optBtn.dataset.group as keyof ChoiceSelection;
      const optId = optBtn.dataset.opt || null;
      if (group && optId) {
        selections[sc.id][group] = optId;
        checked[sc.id] = false;
        draw();
      }
      return;
    }

    const actBtn = target.closest('[data-act]') as HTMLElement | null;
    if (!actBtn) return;
    const sc = CHOICE_SCENARIOS[activeIdx];
    const act = actBtn.dataset.act;

    if (act === 'check') {
      checked[sc.id] = true;
      const res = evaluateChoice(sc, selections[sc.id]);
      if (res.ok) solved.add(sc.id);
      draw();
    } else if (act === 'reset') {
      selections[sc.id] = { software: null, help: null, archive: null };
      checked[sc.id] = false;
      solved.delete(sc.id);
      draw();
    }
  });

  draw();
}
