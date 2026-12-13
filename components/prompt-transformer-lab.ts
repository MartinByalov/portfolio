import {
  esc,
  PROMPT_MISSIONS,
  analyzeStudentPrompt,
  type PromptMissionId,
  type FreePromptAnalysis
} from './l43-logic.js';

interface ChatTurn {
  prompt: string;
  analysis: FreePromptAnalysis;
}

export function createPromptTransformerLab(): HTMLElement {
  const root = document.createElement('div');
  root.className = 'l43-prompt-root';

  let activeMissionId: PromptMissionId = 'flies';
  const draftByMission: Record<PromptMissionId, string> = {
    flies: '',
    heroes: '',
    botev: ''
  };
  const turnsByMission: Record<PromptMissionId, ChatTurn[]> = {
    flies: [],
    heroes: [],
    botev: []
  };
  const solvedMissions = new Set<PromptMissionId>();

  function getActiveMission() {
    return PROMPT_MISSIONS.find((m) => m.id === activeMissionId) || PROMPT_MISSIONS[0];
  }

  function getLiveAnalysis(missionId: PromptMissionId): FreePromptAnalysis | null {
    const draft = draftByMission[missionId].trim();
    if (draft.length > 0) {
      return analyzeStudentPrompt(missionId, draft);
    }
    const turns = turnsByMission[missionId];
    if (turns.length > 0) {
      return turns[turns.length - 1].analysis;
    }
    return null;
  }

  function renderXrayContent(missionId: PromptMissionId): string {
    const mission = PROMPT_MISSIONS.find((m) => m.id === missionId) || PROMPT_MISSIONS[0];
    const analysis = getLiveAnalysis(missionId);
    const isTyping = draftByMission[missionId].trim().length > 0;

    if (!analysis) {
      return `
        <div class="l43-xray-status is-idle">
          <i class="fas fa-radar" aria-hidden="true"></i>
          <span>Започнете да пишете в чата отляво - рентгенът на Трансформъра ще анализира заявката ви в реално време.</span>
        </div>

        <ul class="l43-xray-rules">
          ${analyzeStudentPrompt(missionId, '')
            .checks.map(
              (ck) => `
            <li class="l43-rule-item is-pending">
              <span class="l43-rule-ico"><i class="far fa-circle" aria-hidden="true"></i></span>
              <div>
                <strong>${esc(ck.ruleName)}</strong>
                <small>${esc(ck.label)}</small>
              </div>
            </li>
          `
            )
            .join('')}
        </ul>

        <div class="l43-pipeline-box">
          <span class="l43-pipe-label">Вътрешни токени в Трансформъра</span>
          <div class="l43-token-chips">
            <code class="l43-code-chip is-muted">Очаква входна заявка...</code>
          </div>
        </div>
      `;
    }

    return `
      <div class="l43-xray-status ${analysis.isSolved ? 'is-ok' : 'is-warn'}">
        <i class="fas ${analysis.isSolved ? 'fa-circle-check' : 'fa-triangle-exclamation'}" aria-hidden="true"></i>
        <span>
          ${
            analysis.isSolved
              ? isTyping
                ? 'Заявката покрива всички условия - натиснете „Изпрати“, за да видите новия отговор!'
                : 'Отлична заявка! Всички правила са спазени.'
              : `Диагноза: <strong>${esc(analysis.detectedFlaw || 'Липсват уточнения')}</strong> (${analysis.passedCount}/${analysis.totalCount})`
          }
        </span>
      </div>

      <ul class="l43-xray-rules">
        ${analysis.checks
          .map(
            (ck) => `
          <li class="l43-rule-item ${ck.passed ? 'is-ok' : 'is-bad'}">
            <span class="l43-rule-ico"><i class="fas ${ck.passed ? 'fa-check' : 'fa-xmark'}" aria-hidden="true"></i></span>
            <div>
              <strong>${esc(ck.ruleName)}</strong>
              <small>${esc(ck.detail)}</small>
            </div>
          </li>
        `
          )
          .join('')}
      </ul>

      <div class="l43-pipeline-box">
        <span class="l43-pipe-label">Вътрешни токени в Трансформъра (BG &rarr; Вектори &rarr; BG)</span>
        <div class="l43-token-chips">
          ${analysis.internalTokens
            .map((t) => `<code class="l43-code-chip ${t.endsWith(':?') || t.endsWith(':default') || t.endsWith(':open') || t.endsWith(':ambiguous') || t.endsWith(':none') || t.endsWith(':neutral') ? 'is-muted' : ''}">${esc(t)}</code>`)
            .join('')}
        </div>
      </div>
    `;
  }

  function updateXrayInPlace() {
    const xrayBody = root.querySelector('#l43XrayBody');
    if (xrayBody) {
      xrayBody.innerHTML = renderXrayContent(activeMissionId);
    }
  }

  function submitCurrentDraft() {
    const ta = root.querySelector<HTMLTextAreaElement>('#l43ChatInput');
    const text = (ta ? ta.value : draftByMission[activeMissionId]).trim();
    if (!text) {
      ta?.focus();
      return;
    }
    const analysis = analyzeStudentPrompt(activeMissionId, text);
    turnsByMission[activeMissionId].push({ prompt: text, analysis });
    if (analysis.isSolved) {
      solvedMissions.add(activeMissionId);
    }
    draftByMission[activeMissionId] = '';
    renderView();
    const thread = root.querySelector<HTMLElement>('#l43ChatThread');
    if (thread) thread.scrollTop = thread.scrollHeight;
  }

  function renderView() {
    const mission = getActiveMission();
    const turns = turnsByMission[mission.id];
    const draft = draftByMission[mission.id];

    root.innerHTML = `
      <!-- Single clean 3-column mission bar (no nested double tabs) -->
      <div class="l43-seg-bar l43-cols-3" role="tablist" aria-label="Избор на задача за заявка">
        ${PROMPT_MISSIONS.map((m, idx) => {
          const isDone = solvedMissions.has(m.id);
          return `
            <button type="button" role="tab" class="l43-seg-item ${m.id === activeMissionId ? 'is-on' : ''} ${isDone ? 'is-done' : ''}" data-mission="${esc(m.id)}" aria-selected="${m.id === activeMissionId}">
              <span class="l43-step-dot">${isDone ? '<i class="fas fa-check" aria-hidden="true"></i>' : String(idx + 1)}</span>
              <span>${esc(m.shortTitle)}</span>
            </button>
          `;
        }).join('')}
      </div>

      <!-- Symmetrical 2-column AI Chat + Live Transformer X-Ray -->
      <div class="l43-chat-workspace">
        <!-- LEFT COLUMN: Interactive AI Chat Thread & Composer -->
        <div class="l43-chat-panel">
          <div class="l43-panel-head">
            <div class="l43-panel-title">
              <i class="fas fa-comments" aria-hidden="true"></i>
              <strong>Чат с езиковия модел</strong>
            </div>
            ${
              turns.length > 0
                ? '<button type="button" class="l43-link-btn" data-action="reset-chat"><i class="fas fa-rotate-left" aria-hidden="true"></i> Изчисти</button>'
                : `<span class="l43-subtle-note">${esc(mission.textbookRef)}</span>`
            }
          </div>

          <div class="l43-chat-thread" id="l43ChatThread" aria-live="polite">
            <!-- Seeded Turn 1: The weak initial prompt and the model's flawed reply -->
            <div class="l43-msg is-user is-initial">
              <span class="l43-msg-meta">Опит 1 · Начална слаба заявка</span>
              <div class="l43-bubble">${esc(mission.initialPrompt)}</div>
            </div>

            <div class="l43-msg is-ai is-weak">
              <span class="l43-msg-meta">Отговор на модела · ${esc(mission.initialProblem)}</span>
              <div class="l43-bubble">${esc(mission.initialModelReply)}</div>
            </div>

            <!-- Student's iterative turns -->
            ${turns
              .map(
                (t, idx) => `
              <div class="l43-msg is-user">
                <span class="l43-msg-meta">Опит ${idx + 2} · Вашата заявка</span>
                <div class="l43-bubble">${esc(t.prompt)}</div>
              </div>
              <div class="l43-msg is-ai ${t.analysis.isSolved ? 'is-solved' : 'is-weak'}">
                <span class="l43-msg-meta">Отговор на модела · ${t.analysis.isSolved ? 'Успешно управление на изхода' : esc(t.analysis.detectedFlaw || 'Има нужда от доуточняване')}</span>
                <div class="l43-bubble">${esc(t.analysis.simulatedReply)}</div>
              </div>
            `
              )
              .join('')}
          </div>

          <form class="l43-chat-composer" id="l43ChatForm">
            <label class="l43-sr-only" for="l43ChatInput">Напишете подобрена заявка към модела</label>
            <textarea
              id="l43ChatInput"
              class="l43-chat-input"
              rows="2"
              placeholder="${esc(mission.composerPlaceholder)}"
            >${esc(draft)}</textarea>
            <button type="submit" class="pc-btn primary l43-send-btn">
              <i class="fas fa-paper-plane" aria-hidden="true"></i> Изпрати
            </button>
          </form>
        </div>

        <!-- RIGHT COLUMN: Mission Brief & Live Transformer X-Ray -->
        <div class="l43-xray-panel">
          <div class="l43-panel-head">
            <div class="l43-panel-title">
              <i class="fas fa-sliders" aria-hidden="true"></i>
              <strong>Рентген на заявката</strong>
            </div>
            <span class="l43-progress-pill" data-testid="l43-mission-score">Решени: ${solvedMissions.size}/${PROMPT_MISSIONS.length}</span>
          </div>

          <div class="l43-mission-brief">
            <strong>Задача (${esc(mission.textbookRef)}):</strong> ${esc(mission.goal)}
          </div>

          <div class="l43-xray-body" id="l43XrayBody">
            ${renderXrayContent(mission.id)}
          </div>

          <details class="l43-hint-disclosure">
            <summary>Нужна ти е насока?</summary>
            <p>${esc(mission.hintText)}</p>
          </details>
        </div>
      </div>
    `;

    root.querySelectorAll<HTMLButtonElement>('[data-mission]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const next = btn.dataset.mission as PromptMissionId;
        if (next && next !== activeMissionId) {
          activeMissionId = next;
          renderView();
        }
      });
    });

    root.querySelector<HTMLButtonElement>('[data-action="reset-chat"]')?.addEventListener('click', () => {
      turnsByMission[activeMissionId] = [];
      draftByMission[activeMissionId] = '';
      renderView();
    });

    const ta = root.querySelector<HTMLTextAreaElement>('#l43ChatInput');
    ta?.addEventListener('input', () => {
      draftByMission[activeMissionId] = ta.value;
      updateXrayInPlace();
    });

    ta?.addEventListener('keydown', (ev) => {
      if (ev.key === 'Enter' && !ev.shiftKey) {
        ev.preventDefault();
        submitCurrentDraft();
      }
    });

    const form = root.querySelector<HTMLFormElement>('#l43ChatForm');
    form?.addEventListener('submit', (ev) => {
      ev.preventDefault();
      submitCurrentDraft();
    });
  }

  renderView();
  return root;
}

export function render(comp: ComponentData): string {
  const id = comp.id || 'l43-prompt-lab';
  const title = comp.title || 'Подобряване на заявка в диалог с Трансформър';
  const lead =
    comp.lead ||
    'Разгледайте слабия начален отговор в чата отляво, след това напишете своя прецизна заявка и проследете в реално време как Трансформърът реагира на аудиторията, критерия и шаблона.';

  return `
    <section id="${esc(id)}" class="component il-card" data-l43-prompt>
      <h3>${esc(title)}</h3>
      <p class="pil-desc">${esc(lead)}</p>
      <div class="l43-prompt-host"></div>
    </section>
  `;
}

export function init(comp: ComponentData): void {
  const id = comp.id || 'l43-prompt-lab';
  const root = document.getElementById(id);
  if (!root) return;
  const host = root.querySelector<HTMLElement>('.l43-prompt-host');
  if (!host) return;
  host.innerHTML = '';
  host.appendChild(createPromptTransformerLab());
}
