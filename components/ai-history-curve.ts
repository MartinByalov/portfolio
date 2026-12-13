import {
  HISTORY_CURVE_POINTS,
  HistoryCurvePoint,
  esc,
  getClosestHistoryPoint
} from './l41-logic.js';

export function render(comp: ComponentData): string {
  const id = comp.id || 'lab-ai-history-curve';
  const title = comp.title || 'Крива на развитието и изпробване на машините по епохи (1950 - Днес)';
  const lead =
    comp.lead ||
    'Изберете епоха от кривата или плъзгача отгоре и сравнете историческия контекст вляво с изпробването на машината вдясно.';

  return `
    <section id="${esc(id)}" class="component il-card l41-card">
      <h3>${esc(title)}</h3>
      <p class="pil-desc">${esc(lead)}</p>
      <div class="l41-host"></div>
    </section>
  `;
}

export function init(comp: ComponentData): void {
  const id = comp.id || 'lab-ai-history-curve';
  const root = document.getElementById(id);
  if (!root) return;
  const host = root.querySelector<HTMLElement>('.l41-host');
  if (!host) return;

  let activePointId: string = HISTORY_CURVE_POINTS[0].id;
  const activeProbeByPoint: Record<string, string> = {};

  function getActivePoint(): HistoryCurvePoint {
    return HISTORY_CURVE_POINTS.find(p => p.id === activePointId) || HISTORY_CURVE_POINTS[0];
  }

  function buildCurveSvg(activePoint: HistoryCurvePoint): string {
    const width = 760;
    const height = 175;
    const padX = 52;
    const padY = 26;

    const coords = HISTORY_CURVE_POINTS.map(p => {
      const x = Math.round(padX + (p.xPercent / 100) * (width - padX * 2));
      const y = Math.round(height - padY - (p.yPercent / 100) * (height - padY * 2));
      return { point: p, x, y };
    });

    const polylinePoints = coords.map(c => `${c.x},${c.y}`).join(' ');
    const areaPoints = `${coords[0].x},${height - padY} ${polylinePoints} ${coords[coords.length - 1].x},${height - padY}`;
    const winterCoord = coords.find(c => c.point.id === 'winter-1980');

    const nodesSvg = coords.map(c => {
      const isSelected = c.point.id === activePoint.id;
      const isWinter = c.point.id === 'winter-1980';
      const stroke = isWinter ? '#2563eb' : '#f97316';
      const fill = isSelected ? stroke : '#ffffff';
      const r = isSelected ? 8.5 : 6;

      return `
        <g
          class="l41-curve-svg-node ${isSelected ? 'is-selected' : ''}"
          data-point-id="${esc(c.point.id)}"
          role="button"
          tabindex="0"
          aria-label="${esc(c.point.yearLabel)} - ${esc(c.point.shortTitle)}"
        >
          <line
            x1="${c.x}"
            y1="${c.y}"
            x2="${c.x}"
            y2="${height - padY}"
            stroke="${isSelected ? stroke : '#cbd5e1'}"
            stroke-dasharray="3 3"
            stroke-width="${isSelected ? '2' : '1.2'}"
          />
          <circle
            cx="${c.x}"
            cy="${c.y}"
            r="${r}"
            fill="${fill}"
            stroke="${stroke}"
            stroke-width="2.5"
          />
          <text
            x="${c.x}"
            y="${c.y - 12}"
            text-anchor="middle"
            font-size="11"
            font-weight="700"
            fill="${isSelected ? '#1e293b' : '#475569'}"
          >${esc(c.point.yearLabel)}</text>
        </g>
      `;
    }).join('');

    return `
      <svg class="l41-history-svg" viewBox="0 0 ${width} ${height}" role="img" aria-label="Интерактивна крива на развитието на изкуствения интелект и Зимата на ИИ">
        <defs>
          <linearGradient id="l41CurveAreaLight" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#f97316" stop-opacity="0.22" />
            <stop offset="100%" stop-color="#f97316" stop-opacity="0.02" />
          </linearGradient>
        </defs>
        <rect x="0" y="0" width="${width}" height="${height}" rx="8" fill="#ffffff" stroke="#e2e8f0" stroke-width="1" />
        <line x1="${padX}" y1="${height - padY}" x2="${width - padX}" y2="${height - padY}" stroke="#cbd5e1" stroke-width="1.5" />
        <line x1="${padX}" y1="${Math.round(height / 2)}" x2="${width - padX}" y2="${Math.round(height / 2)}" stroke="#e2e8f0" stroke-dasharray="4 4" stroke-width="1" />
        ${winterCoord ? `
          <rect
            x="${winterCoord.x - 68}"
            y="${padY - 8}"
            width="136"
            height="${height - padY * 2 + 8}"
            rx="8"
            fill="#eff6ff"
            stroke="#93c5fd"
            stroke-dasharray="4 3"
          />
          <text x="${winterCoord.x}" y="${padY + 6}" text-anchor="middle" font-size="10" font-weight="700" fill="#1e3a8a">ЗИМА НА ИИ (80-те)</text>
        ` : ''}
        <polygon points="${areaPoints}" fill="url(#l41CurveAreaLight)" />
        <polyline
          fill="none"
          stroke="#f97316"
          stroke-width="3"
          stroke-linecap="round"
          stroke-linejoin="round"
          points="${polylinePoints}"
        />
        ${nodesSvg}
      </svg>
    `;
  }

  function paint(): void {
    const point = getActivePoint();
    const selectedProbeId = activeProbeByPoint[point.id] || point.probes[0].id;
    const activeProbe = point.probes.find(pr => pr.id === selectedProbeId) || point.probes[0];

    const eraButtonsHtml = HISTORY_CURVE_POINTS.map((p, idx) => {
      const isSelected = p.id === point.id;
      return `
        <button
          type="button"
          class="l41-era-step-btn ${isSelected ? 'is-active' : ''}"
          data-point-id="${esc(p.id)}"
          aria-pressed="${isSelected ? 'true' : 'false'}"
        >
          <span class="l41-num-circle">${idx + 1}</span>
          <span>${esc(p.yearLabel)}</span>
        </button>
      `;
    }).join('');

    const probeSwitchHtml = point.probes.map((pr, idx) => {
      const isCurrent = pr.id === activeProbe.id;
      return `
        <button
          type="button"
          class="l41-probe-btn ${isCurrent ? 'is-active' : ''}"
          data-probe-id="${esc(pr.id)}"
          aria-pressed="${isCurrent ? 'true' : 'false'}"
        >
          <span class="l41-num-circle">${idx + 1}</span>
          <span>${esc(pr.label)}</span>
        </button>
      `;
    }).join('');

    host!.innerHTML = `
      <div class="l41-top-control-deck">
        <div class="l41-era-step-bar" role="group" aria-label="Избор на историческа епоха">
          ${eraButtonsHtml}
        </div>
        <div class="l41-curve-canvas">
          ${buildCurveSvg(point)}
        </div>
        <div class="l41-scrubber-box">
          <label class="l41-scrubber-label" for="l41-history-year-slider-${esc(id)}">
            <span>Плъзгач по времевата ос (1950 - 2017+ г.):</span>
            <strong>${esc(point.yearLabel)} (${point.yPercent}% обществен интерес и финансиране)</strong>
          </label>
          <input
            id="l41-history-year-slider-${esc(id)}"
            type="range"
            class="l41-range-input"
            min="1950"
            max="2017"
            step="1"
            value="${point.year}"
          />
        </div>
      </div>

      <div class="l41-workbench-grid is-equal">
        <div class="l41-panel">
          <div class="l41-panel-head">Исторически контекст: ${esc(point.shortTitle)} (${esc(point.yearLabel)})</div>
          <div class="l41-panel-body">
            <div class="l41-meta-kv-box is-grow">
              <span class="l41-kv-label">Ключови събития и открития</span>
              <p class="l41-era-summary">${esc(point.factSummary)}</p>
            </div>

            <div class="l41-meta-kv-box">
              <span class="l41-kv-label">Архитектура на епохата</span>
              <strong>${esc(point.architectureType)}</strong>
            </div>

            <div class="l41-meta-kv-box">
              <span class="l41-kv-label">Финансиране и обществен интерес</span>
              <strong>${esc(point.fundingStatus)} (${point.yPercent}%)</strong>
            </div>
          </div>
        </div>

        <div class="l41-panel">
          <div class="l41-panel-head">Изпробване на системата от епохата (${esc(point.yearLabel)})</div>
          <div class="l41-panel-body">
            <div class="l41-probe-bar" role="group" aria-label="Избор на входен тест към историческата машина">
              ${probeSwitchHtml}
            </div>

            <div class="l41-probe-steps is-grow">
              <div class="l41-probe-step is-input">
                <span class="l41-probe-step-tag">1. Вход към системата</span>
                <p>${esc(activeProbe.userPrompt)}</p>
              </div>
              <div class="l41-probe-step is-process">
                <span class="l41-probe-step-tag">2. Вътрешна обработка</span>
                <p>${esc(activeProbe.internalProcess)}</p>
              </div>
              <div class="l41-probe-step is-output">
                <span class="l41-probe-step-tag">3. Отговор на машината</span>
                <p>${esc(activeProbe.machineOutput)}</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div class="callout-highlight-box l41-bottom-callout">
        <span>${esc(activeProbe.limitationNote)}</span>
      </div>
    `;

    const slider = host!.querySelector<HTMLInputElement>(`#l41-history-year-slider-${id}`);
    if (slider) {
      slider.addEventListener('input', () => {
        const yearVal = Number(slider.value);
        const closest = getClosestHistoryPoint(yearVal);
        if (closest.id !== activePointId) {
          activePointId = closest.id;
          paint();
        }
      });
    }

    host!.querySelectorAll<HTMLElement>('[data-point-id]').forEach(el => {
      const activate = () => {
        const pid = el.dataset.pointId;
        if (pid && pid !== activePointId) {
          activePointId = pid;
          paint();
        }
      };
      el.addEventListener('click', activate);
      el.addEventListener('keydown', (e: KeyboardEvent) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          activate();
        }
      });
    });

    host!.querySelectorAll<HTMLButtonElement>('[data-probe-id]').forEach(btn => {
      btn.addEventListener('click', () => {
        const probeId = btn.dataset.probeId;
        if (!probeId) return;
        activeProbeByPoint[activePointId] = probeId;
        paint();
      });
    });
  }

  paint();
}
