import {
  SMART_ASSISTANTS,
  SMART_ROOM_MISSIONS,
  SmartRoomMission,
  esc,
  simulateSmartAgentCommand
} from './l41-logic.js';

interface MissionParamSelection {
  actionId: string;
  targetId: string;
  valueId: string;
}

export function render(comp: ComponentData): string {
  const id = comp.id || 'lab-smart-agent';
  const title = comp.title || 'Конструиране на прецизни гласови заявки към интелигентен асистент';
  const lead =
    comp.lead ||
    'Изберете мисия и сглобете трите части на командата (действие, целево устройство/контакт и стойност), за да проверите как реагира умната среда.';

  return `
    <section id="${esc(id)}" class="component il-card l41-card">
      <h3>${esc(title)}</h3>
      <p class="pil-desc">${esc(lead)}</p>
      <div class="l41-host"></div>
    </section>
  `;
}

export function init(comp: ComponentData): void {
  const id = comp.id || 'lab-smart-agent';
  const root = document.getElementById(id);
  if (!root) return;
  const host = root.querySelector<HTMLElement>('.l41-host');
  if (!host) return;

  let activeMissionId: string = SMART_ROOM_MISSIONS[0].id;
  const selections: Record<string, MissionParamSelection> = {
    'alexa-home': { actionId: 'precise-act', targetId: 'precise-tgt', valueId: 'precise-val' },
    'google-access': { actionId: 'precise-act', targetId: 'precise-tgt', valueId: 'precise-val' },
    'siri-schedule': { actionId: 'precise-act', targetId: 'precise-tgt', valueId: 'precise-val' }
  };

  function getActiveMission(): SmartRoomMission {
    return SMART_ROOM_MISSIONS.find(m => m.id === activeMissionId) || SMART_ROOM_MISSIONS[0];
  }

  function buildSmartRoomSvg(
    lampBrightness: number,
    thermostatTemp: number,
    clarityPercent: number
  ): string {
    const glowOpacity = Math.max(0.15, Math.min(0.85, lampBrightness / 100));
    const lampColor = lampBrightness <= 40 ? '#2563eb' : '#f59e0b';
    const statusColor = clarityPercent === 100 ? '#16a34a' : clarityPercent === 0 ? '#dc2626' : '#f59e0b';

    return `
      <svg class="l41-smart-room-svg" viewBox="0 0 360 176" role="img" aria-label="Симулация на умен дом и гласов асистент в реално време">
        <defs>
          <radialGradient id="l41LampGlowLight" cx="50%" cy="40%" r="55%">
            <stop offset="0%" stop-color="${lampColor}" stop-opacity="${glowOpacity}" />
            <stop offset="100%" stop-color="#ffffff" stop-opacity="0" />
          </radialGradient>
        </defs>
        <rect x="0" y="0" width="360" height="176" rx="8" fill="#f8fafc" stroke="#e2e8f0" stroke-width="1" />

        <rect x="12" y="12" width="162" height="152" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.2" />
        <circle cx="93" cy="64" r="42" fill="url(#l41LampGlowLight)" />
        <line x1="93" y1="12" x2="93" y2="38" stroke="#64748b" stroke-width="2.5" />
        <path d="M73 38 L113 38 L121 58 L65 58 Z" fill="#e2e8f0" stroke="#64748b" stroke-width="1.5" />
        <circle cx="93" cy="63" r="9.5" fill="${lampColor}" />
        <text x="93" y="122" text-anchor="middle" fill="#334155" font-size="11" font-weight="700">ОСВЕТЛЕНИЕ (ХОЛ)</text>
        <text x="93" y="146" text-anchor="middle" fill="${lampColor}" font-size="18" font-weight="800">${lampBrightness}%</text>

        <rect x="186" y="12" width="162" height="152" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.2" />
        <circle cx="267" cy="60" r="28" fill="#f8fafc" stroke="#e2e8f0" stroke-width="5" />
        <circle
          cx="267"
          cy="60"
          r="28"
          fill="none"
          stroke="${statusColor}"
          stroke-width="5"
          stroke-dasharray="${Math.round((thermostatTemp - 16) * 14)} 180"
          stroke-linecap="round"
        />
        <circle cx="267" cy="60" r="4.5" fill="${statusColor}" />
        <line x1="267" y1="60" x2="279" y2="48" stroke="${statusColor}" stroke-width="2.5" stroke-linecap="round" />
        <text x="267" y="122" text-anchor="middle" fill="#334155" font-size="11" font-weight="700">ТЕРМОСТАТ (ХОЛ)</text>
        <text x="267" y="146" text-anchor="middle" fill="${statusColor}" font-size="18" font-weight="800">${thermostatTemp} °C</text>
      </svg>
    `;
  }

  function paint(): void {
    const mission = getActiveMission();
    const sel = selections[mission.id] || {
      actionId: mission.actions[1].id,
      targetId: mission.targets[1].id,
      valueId: mission.values[1].id
    };
    const sim = simulateSmartAgentCommand(mission, sel.actionId, sel.targetId, sel.valueId);
    const activeAssistant = SMART_ASSISTANTS.find(a => a.id === mission.assistantId) || SMART_ASSISTANTS[0];

    const assistantCardsHtml = SMART_ASSISTANTS.map(a => {
      const isFocused = a.id === activeAssistant.id;
      return `
        <div class="l41-assistant-mini-card ${isFocused ? 'is-focused' : ''}">
          <div class="l41-assistant-mini-top">
            <strong>${esc(a.name)}</strong>
            <span>${esc(a.company)}</span>
          </div>
          <p>${esc(a.keyFeature)}</p>
        </div>
      `;
    }).join('');

    const missionTabsHtml = SMART_ROOM_MISSIONS.map((m, idx) => {
      const isCurrent = m.id === mission.id;
      const cleanTitle = m.title.replace(/^\d+\.\s*/, '');
      return `
        <button
          type="button"
          class="l41-sim-chip is-centered ${isCurrent ? 'is-active' : ''}"
          data-mission-id="${esc(m.id)}"
          aria-pressed="${isCurrent ? 'true' : 'false'}"
        >
          <span class="l41-num-circle">${idx + 1}</span>
          <span class="l41-sim-chip-label">${esc(cleanTitle)}</span>
        </button>
      `;
    }).join('');

    const renderParamToggle = (
      stepNum: number,
      paramType: 'actionId' | 'targetId' | 'valueId',
      title: string,
      options: { id: string; label: string; isPrecise: boolean }[],
      selectedId: string
    ) => `
      <div class="l41-param-group">
        <div class="l41-param-label">
          <span class="l41-num-circle">${stepNum}</span>
          <span>${esc(title)}</span>
        </div>
        <div class="l41-param-switch-row">
          ${options.map(opt => {
            const active = opt.id === selectedId;
            return `
              <button
                type="button"
                class="l41-param-toggle ${active ? 'is-selected' : ''} ${opt.isPrecise ? 'is-precise' : 'is-vague'}"
                data-param-type="${paramType}"
                data-param-val="${esc(opt.id)}"
                aria-pressed="${active ? 'true' : 'false'}"
              >
                <span class="l41-param-badge">${opt.isPrecise ? 'Точен параметър' : 'Двусмислено'}</span>
                <span class="l41-param-text">${esc(opt.label)}</span>
              </button>
            `;
          }).join('')}
        </div>
      </div>
    `;

    host!.innerHTML = `
      <div class="l41-assistants-strip">
        ${assistantCardsHtml}
      </div>

      <div class="l41-top-control-deck">
        <div class="l41-mission-switch-bar" role="group" aria-label="Избор на сценарий за гласов асистент">
          ${missionTabsHtml}
        </div>
        <div class="l41-mission-goal-row">
          <strong>Задача към ${esc(activeAssistant.name)}:</strong> ${esc(mission.goalText)}
        </div>
      </div>

      <div class="l41-workbench-grid is-equal">
        <div class="l41-panel">
          <div class="l41-panel-head">Сглобяване на гласова заявка (${esc(activeAssistant.name)})</div>

          <div class="l41-panel-body">
            <div class="l41-constructor-stack is-grow">
              ${renderParamToggle(1, 'actionId', 'Действие (Какво да извърши агентът?)', mission.actions, sel.actionId)}
              ${renderParamToggle(2, 'targetId', 'Обект или получател (Устройство или контакт)', mission.targets, sel.targetId)}
              ${renderParamToggle(3, 'valueId', 'Точен параметър (Стойност, час или съдържание)', mission.values, sel.valueId)}
            </div>

            <div class="l41-assembled-prompt-box" data-status="${sim.statusLevel}">
              <div class="l41-assembled-head">
                <span>Сглобена заявка към ${esc(activeAssistant.name)}</span>
                <strong>Яснота: ${sim.clarityPercent}%</strong>
              </div>
              <p class="l41-assembled-quote">${esc(sim.assembledCommand)}</p>
              <p class="l41-assembled-diag">${esc(sim.diagnosticMessage)}</p>
            </div>
          </div>
        </div>

        <div class="l41-panel">
          <div class="l41-panel-head">Реакция на средата и устройствата (Яснота: ${sim.clarityPercent}%)</div>

          <div class="l41-panel-body">
            <div class="l41-smart-room-stage">
              ${buildSmartRoomSvg(sim.roomState.lampBrightness, sim.roomState.thermostatTemp, sim.clarityPercent)}
            </div>

            <div class="l41-smart-widgets-duo">
              <div class="l41-smart-widget-box">
                <span class="l41-widget-tag">Гласово съобщение (Hands-free)</span>
                <strong>До: ${esc(sim.roomState.voiceMessageRecipient)}</strong>
                <p>${esc(sim.roomState.voiceMessageBody)}</p>
              </div>
              <div class="l41-smart-widget-box">
                <span class="l41-widget-tag">Календар и напомняне</span>
                <strong>${esc(sim.roomState.reminderTime)}</strong>
                <p>${esc(sim.roomState.reminderTitle)}</p>
              </div>
            </div>

            <div class="l41-agent-voice-output is-grow" data-status="${sim.statusLevel}">
              <span class="l41-voice-speaker">Отговор на ${esc(activeAssistant.name)}</span>
              <p>${esc(sim.agentReply)}</p>
            </div>
          </div>
        </div>
      </div>
    `;

    host!.querySelectorAll<HTMLButtonElement>('[data-mission-id]').forEach(btn => {
      btn.addEventListener('click', () => {
        const mid = btn.dataset.missionId;
        if (mid && mid !== activeMissionId) {
          activeMissionId = mid;
          paint();
        }
      });
    });

    host!.querySelectorAll<HTMLButtonElement>('[data-param-type]').forEach(btn => {
      btn.addEventListener('click', () => {
        const paramType = btn.dataset.paramType as 'actionId' | 'targetId' | 'valueId';
        const paramVal = btn.dataset.paramVal;
        if (!paramType || !paramVal) return;

        const current = selections[activeMissionId] || {
          actionId: 'precise-act',
          targetId: 'precise-tgt',
          valueId: 'precise-val'
        };
        selections[activeMissionId] = {
          ...current,
          [paramType]: paramVal
        };
        paint();
      });
    });
  }

  paint();
}
