import {
  AI_STAGES,
  AI_SYSTEM_CASES,
  esc,
  getSpectrumCaseById,
  getStageMetaById
} from './l41-logic.js';

export function render(comp: ComponentData): string {
  const id = comp.id || 'lab-ai-spectrum';
  const title = comp.title || 'Спектър на интелигентността и 5-осев профил на възможностите';
  const lead =
    comp.lead ||
    'Изберете етап или конкретна система, за да сравните нейния 5-осев профил върху радара с нейните реални възможности и граници.';

  return `
    <section id="${esc(id)}" class="component il-card l41-card">
      <h3>${esc(title)}</h3>
      <p class="pil-desc">${esc(lead)}</p>
      <div class="l41-host"></div>
    </section>
  `;
}

export function init(comp: ComponentData): void {
  const id = comp.id || 'lab-ai-spectrum';
  const root = document.getElementById(id);
  if (!root) return;
  const host = root.querySelector<HTMLElement>('.l41-host');
  if (!host) return;

  let activeCaseId = 'chatgpt-gemini';

  function polarPoint(cx: number, cy: number, radius: number, angleDeg: number): [number, number] {
    const rad = ((angleDeg - 90) * Math.PI) / 180;
    return [
      Math.round((cx + Math.cos(rad) * radius) * 10) / 10,
      Math.round((cy + Math.sin(rad) * radius) * 10) / 10
    ];
  }

  function buildPentagonRadarSvg(): string {
    const currentCase = getSpectrumCaseById(activeCaseId);
    const activeStage = getStageMetaById(currentCase.stageId);
    const cx = 210;
    const cy = 128;
    const maxR = 82;
    const angles = [0, 72, 144, 216, 288];

    const stagePolygons = [
      { id: 'asi', ratio: 1.0, color: '#f97316' },
      { id: 'agi', ratio: 0.85, color: '#8b5cf6' },
      { id: 'ani', ratio: 0.45, color: '#2563eb' }
    ].map(z => {
      const isCurrent = z.id === activeStage.id;
      const pts = angles
        .map(a => polarPoint(cx, cy, maxR * z.ratio, a).join(','))
        .join(' ');
      return `
        <polygon
          points="${pts}"
          fill="${z.color}"
          fill-opacity="${isCurrent ? '0.10' : '0.02'}"
          stroke="${z.color}"
          stroke-width="${isCurrent ? '2' : '1.2'}"
          stroke-dasharray="${isCurrent ? 'none' : '4 3'}"
          stroke-opacity="${isCurrent ? '0.85' : '0.45'}"
        />
      `;
    }).join('');

    const axisLabels = [
      { angle: 0, text: '1. Език и код', tx: 210, ty: 26, anchor: 'middle' },
      { angle: 72, text: '2. Игри (Шах / Го)', tx: 300, ty: 98, anchor: 'start' },
      { angle: 144, text: '3. Физическа среда', tx: 270, ty: 222, anchor: 'middle' },
      { angle: 216, text: '4. Медицина и наука', tx: 150, ty: 222, anchor: 'middle' },
      { angle: 288, text: '5. Самосъзнание', tx: 120, ty: 98, anchor: 'end' }
    ];

    const axesSvg = axisLabels.map(ax => {
      const [x2, y2] = polarPoint(cx, cy, maxR, ax.angle);
      return `
        <line x1="${cx}" y1="${cy}" x2="${x2}" y2="${y2}" stroke="#cbd5e1" stroke-width="1.2" />
        <text x="${ax.tx}" y="${ax.ty}" text-anchor="${ax.anchor}" fill="#1e293b" font-size="11" font-weight="700">${esc(ax.text)}</text>
      `;
    }).join('');

    const ds = currentCase.domainScores;
    const values = [
      ds.languageAndCode,
      ds.strategyGames,
      ds.physicalWorld,
      ds.scienceAndMedicine,
      ds.selfAwareTransfer
    ];

    const dataCoords = values.map((val, idx) => {
      const r = Math.max(6, (val / 100) * maxR);
      return polarPoint(cx, cy, r, angles[idx]);
    });

    const dataPolygonPts = dataCoords.map(pt => pt.join(',')).join(' ');
    const dataDotsSvg = dataCoords.map(([px, py], idx) => `
      <circle
        cx="${px}"
        cy="${py}"
        r="${values[idx] > 0 ? 5.5 : 3.5}"
        fill="${values[idx] > 0 ? activeStage.ringColor : '#94a3b8'}"
        stroke="#ffffff"
        stroke-width="1.8"
      />
    `).join('');

    return `
      <svg class="l41-spectrum-svg" viewBox="0 0 420 242" role="img" aria-label="Петоъгълен радар на обхвата по 5 области за ANI, AGI и ASI">
        <rect x="0" y="0" width="420" height="242" rx="8" fill="#f8fafc" stroke="#e2e8f0" stroke-width="1" />
        ${stagePolygons}
        ${axesSvg}
        <polygon
          points="${dataPolygonPts}"
          fill="${activeStage.ringColor}"
          fill-opacity="0.22"
          stroke="${activeStage.ringColor}"
          stroke-width="2.5"
        />
        ${dataDotsSvg}
      </svg>
    `;
  }

  function paint(): void {
    const currentCase = getSpectrumCaseById(activeCaseId);
    const activeStage = getStageMetaById(currentCase.stageId);

    const stagesBarHtml = AI_STAGES.map(st => {
      const isCurrentStage = st.id === activeStage.id;
      const defaultCaseForStage = AI_SYSTEM_CASES.find(c => c.stageId === st.id) || AI_SYSTEM_CASES[0];
      return `
        <button
          type="button"
          class="l41-stage-pillar ${isCurrentStage ? 'is-active' : ''}"
          data-stage-jump="${esc(defaultCaseForStage.id)}"
          data-stage="${esc(st.id)}"
          aria-pressed="${isCurrentStage ? 'true' : 'false'}"
        >
          <span class="l41-stage-pillar-code">${esc(st.code)}</span>
          <span class="l41-stage-pillar-text">
            <strong>${esc(st.title)}</strong>
            <small>${esc(st.statusBadge)}</small>
          </span>
        </button>
      `;
    }).join('');

    const systemButtonsHtml = AI_SYSTEM_CASES.map(item => {
      const isSelected = item.id === currentCase.id;
      const itemStage = getStageMetaById(item.stageId);
      return `
        <button
          type="button"
          class="l41-sim-chip ${isSelected ? 'is-active' : ''}"
          data-case-id="${esc(item.id)}"
          aria-pressed="${isSelected ? 'true' : 'false'}"
        >
          <span class="l41-sim-chip-tag" data-stage="${esc(item.stageId)}">${esc(itemStage.code)}</span>
          <span class="l41-sim-chip-label">${esc(item.shortLabel)}</span>
        </button>
      `;
    }).join('');

    const ds = currentCase.domainScores;
    const domainMeters = [
      { label: '1. Езикова обработка, диалог и код', val: ds.languageAndCode },
      { label: '2. Стратегически игри (Шах / Го)', val: ds.strategyGames },
      { label: '3. Физическа среда и управление', val: ds.physicalWorld },
      { label: '4. Медицински и научен анализ', val: ds.scienceAndMedicine },
      { label: '5. Самосъзнание и пренос в нова област', val: ds.selfAwareTransfer }
    ];

    const metersHtml = domainMeters.map(m => `
      <div class="l41-telemetry-row">
        <div class="l41-telemetry-head">
          <span>${esc(m.label)}</span>
          <strong>${m.val}%</strong>
        </div>
        <div class="l41-telemetry-track">
          <div class="l41-telemetry-fill" data-stage="${esc(activeStage.id)}" style="width: ${m.val}%;"></div>
        </div>
      </div>
    `).join('');

    host!.innerHTML = `
      <div class="l41-top-control-deck">
        <div class="l41-stage-pillars-grid" role="group" aria-label="Трите етапа на развитие на ИИ">
          ${stagesBarHtml}
        </div>
        <div class="l41-system-selector-bar" role="group" aria-label="Изберете конкретна ИИ система за сравнение">
          ${systemButtonsHtml}
        </div>
      </div>

      <div class="l41-workbench-grid is-equal">
        <div class="l41-panel">
          <div class="l41-panel-head">5-осев радар по области (${esc(activeStage.code)})</div>
          <div class="l41-panel-body">
            <div class="l41-radar-card-group">
              <div class="l41-radar-stage">
                ${buildPentagonRadarSvg()}
              </div>
              <div class="l41-radar-legend-row">
                <span><i class="l41-dot-ani"></i> <strong>ANI:</strong> 1-2 оси</span>
                <span><i class="l41-dot-agi"></i> <strong>AGI:</strong> Човешко (85%)</span>
                <span><i class="l41-dot-asi"></i> <strong>ASI:</strong> Надчовешки (100%)</span>
              </div>
            </div>

            <div class="l41-symmetry-duo">
              <div class="l41-meta-kv-box">
                <span class="l41-kv-label">Обхват на етапа (${esc(activeStage.code)})</span>
                <strong>${esc(activeStage.scopeSummary)}</strong>
              </div>
              <div class="l41-meta-kv-box">
                <span class="l41-kv-label">Архитектурен профил</span>
                <strong>${esc(currentCase.architecturalNote)}</strong>
              </div>
            </div>
          </div>
        </div>

        <div class="l41-panel">
          <div class="l41-panel-head">Профил на системата: ${esc(currentCase.name)}</div>
          <div class="l41-panel-body">
            <div class="l41-telemetry-panel is-grow">
              <div class="l41-telemetry-top">
                <div class="l41-panel-caption">Компетентност по петте оси от радара</div>
                <p class="l41-system-subtitle">${esc(activeStage.title)} (${esc(activeStage.statusBadge)}) - ${esc(currentCase.subtitle)}</p>
              </div>
              <div class="l41-telemetry-bars-stack">
                ${metersHtml}
              </div>
            </div>

            <div class="l41-symmetry-duo">
              <div class="l41-duo-card is-can">
                <div class="l41-duo-title">Какво може в обхвата си</div>
                <p>${esc(currentCase.canDo)}</p>
              </div>
              <div class="l41-duo-card is-cannot">
                <div class="l41-duo-title">Къде е границата (0%)</div>
                <p>${esc(currentCase.cannotDo)}</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div class="callout-highlight-box l41-bottom-callout">
        <span>${esc(
          currentCase.misconceptionAlert ||
            `${currentCase.shortLabel} принадлежи към етап ${activeStage.code} (${activeStage.statusBadge.toLowerCase()}) и действа единствено в рамките на описаните оси.`
        )}</span>
      </div>
    `;

    host!.querySelectorAll<HTMLButtonElement>('[data-stage-jump]').forEach(btn => {
      btn.addEventListener('click', () => {
        const cid = btn.dataset.stageJump;
        if (cid && cid !== activeCaseId) {
          activeCaseId = cid;
          paint();
        }
      });
    });

    host!.querySelectorAll<HTMLButtonElement>('[data-case-id]').forEach(btn => {
      btn.addEventListener('click', () => {
        const cid = btn.dataset.caseId;
        if (cid && cid !== activeCaseId) {
          activeCaseId = cid;
          paint();
        }
      });
    });
  }

  paint();
}
