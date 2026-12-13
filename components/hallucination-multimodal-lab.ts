import {
  esc,
  computeArtbreederRender,
  HALLUCINATION_CLAIMS,
  type MultimodalTab,
  type ArtbreederStyleState
} from './l43-logic.js';

export function createHallucinationMultimodalLab(): HTMLElement {
  const root = document.createElement('div');
  root.className = 'l43-multimodal-root';

  let activeTab: MultimodalTab = 'studio';
  const artState: ArtbreederStyleState = {
    sceneId: 'sonnet',
    styleGene: 60,
    lightingGene: 45,
    compositionGene: 50
  };

  const baseState: ArtbreederStyleState = {
    sceneId: 'sonnet',
    styleGene: 15,
    lightingGene: 15,
    compositionGene: 50
  };

  const studentVerdicts: Record<string, 'fact' | 'hallucination'> = {};

  function buildArtCanvasSvg(state: ArtbreederStyleState): string {
    const comp = computeArtbreederRender(state);
    const isNight = state.lightingGene >= 70;
    const isSunset = state.lightingGene >= 35 && state.lightingGene < 70;
    const isGeo = state.styleGene >= 70;
    const isWatercolor = state.styleGene < 35;

    const sunMoonColor = isNight ? '#fef08a' : isSunset ? '#f97316' : '#f59e0b';
    const mountainFill1 = isGeo ? '#cbd5e1' : isWatercolor ? '#dcfce7' : '#e2e8f0';
    const mountainFill2 = isGeo ? '#94a3b8' : isWatercolor ? '#bbf7d0' : '#cbd5e1';

    const scale = comp.cameraScale;
    const tx = 210 * (1 - scale);
    const ty = 110 * (1 - scale);

    let foregroundSvg = '';
    if (state.sceneId === 'sonnet') {
      foregroundSvg = `
        <polygon points="40,210 140,95 240,210" fill="${mountainFill1}" stroke="${comp.accentColor}" stroke-width="2" stroke-dasharray="${comp.lineStrokeStyle}" />
        <polygon points="160,210 275,75 390,210" fill="${mountainFill2}" stroke="${comp.accentColor}" stroke-width="2" stroke-dasharray="${comp.lineStrokeStyle}" />
        <path d="M 155 210 Q 210 165 265 210" fill="#f0fdf4" stroke="#16a34a" stroke-width="2" />
        <rect x="175" y="156" width="70" height="36" rx="4" fill="#ffffff" stroke="${comp.accentColor}" stroke-width="2" />
        <line x1="210" y1="156" x2="210" y2="192" stroke="${comp.accentColor}" stroke-width="1.5" />
        <line x1="183" y1="168" x2="203" y2="168" stroke="#64748b" stroke-width="2" />
        <line x1="183" y1="178" x2="201" y2="178" stroke="#64748b" stroke-width="2" />
        <line x1="217" y1="168" x2="237" y2="168" stroke="#64748b" stroke-width="2" />
        <line x1="217" y1="178" x2="235" y2="178" stroke="#64748b" stroke-width="2" />
      `;
    } else if (state.sceneId === 'krali_marko') {
      foregroundSvg = `
        <polygon points="20,210 130,85 235,210" fill="${mountainFill1}" stroke="#64748b" stroke-width="2" />
        <polygon points="175,210 295,70 405,210" fill="${mountainFill2}" stroke="#475569" stroke-width="2" />
        <polygon points="170,210 210,130 250,210" fill="#e2e8f0" stroke="${comp.accentColor}" stroke-width="2" />
        <circle cx="210" cy="102" r="11" fill="#ffffff" stroke="${comp.accentColor}" stroke-width="2.5" />
        <line x1="210" y1="113" x2="210" y2="148" stroke="${comp.accentColor}" stroke-width="3" />
        <line x1="192" y1="126" x2="228" y2="120" stroke="${comp.accentColor}" stroke-width="2.5" />
        <line x1="228" y1="120" x2="246" y2="92" stroke="#f97316" stroke-width="2.5" />
        <ellipse cx="192" cy="130" rx="9" ry="13" fill="#eff6ff" stroke="#2563eb" stroke-width="2" />
      `;
    } else {
      foregroundSvg = `
        <rect x="65" y="105" width="48" height="105" rx="6" fill="#ffffff" stroke="${comp.accentColor}" stroke-width="2" />
        <rect x="145" y="72" width="58" height="138" rx="8" fill="#f8fafc" stroke="${comp.accentColor}" stroke-width="2.5" />
        <rect x="235" y="92" width="52" height="118" rx="6" fill="#ffffff" stroke="${comp.accentColor}" stroke-width="2" />
        <rect x="315" y="118" width="44" height="92" rx="6" fill="#f0fdf4" stroke="#16a34a" stroke-width="2" />
        <path d="M 113 135 Q 129 125 145 135" fill="none" stroke="#2563eb" stroke-width="2.5" />
        <path d="M 203 120 Q 219 110 235 120" fill="none" stroke="#2563eb" stroke-width="2.5" />
        <circle cx="174" cy="100" r="12" fill="#dcfce7" stroke="#16a34a" stroke-width="2" />
        <circle cx="261" cy="122" r="10" fill="#dcfce7" stroke="#16a34a" stroke-width="2" />
      `;
    }

    const starsSvg = isNight
      ? `
        <circle cx="65" cy="38" r="2.2" fill="#8b5cf6" />
        <circle cx="125" cy="28" r="2.5" fill="#2563eb" />
        <circle cx="295" cy="34" r="2.2" fill="#8b5cf6" />
        <circle cx="355" cy="52" r="2.5" fill="#2563eb" />
      `
      : '';

    const gridOverlaySvg = isGeo
      ? `
        <line x1="0" y1="70" x2="420" y2="70" stroke="#cbd5e1" stroke-width="0.8" stroke-dasharray="3,3" />
        <line x1="0" y1="140" x2="420" y2="140" stroke="#cbd5e1" stroke-width="0.8" stroke-dasharray="3,3" />
        <line x1="140" y1="0" x2="140" y2="210" stroke="#cbd5e1" stroke-width="0.8" stroke-dasharray="3,3" />
        <line x1="280" y1="0" x2="280" y2="210" stroke="#cbd5e1" stroke-width="0.8" stroke-dasharray="3,3" />
      `
      : '';

    return `
      <svg viewBox="0 0 420 210" class="l43-art-svg" role="img" aria-label="Генерирана илюстрация">
        <rect x="0" y="0" width="420" height="210" rx="8" fill="${comp.skyTopColor}" />
        <rect x="0" y="105" width="420" height="105" fill="${comp.skyBottomColor}" opacity="0.65" />
        ${gridOverlaySvg}
        ${starsSvg}
        <circle cx="335" cy="52" r="22" fill="${sunMoonColor}" opacity="0.9" />
        <g transform="translate(${tx.toFixed(1)}, ${ty.toFixed(1)}) scale(${scale})">
          ${foregroundSvg}
        </g>
      </svg>
    `;
  }

  function renderStudioPane(): string {
    baseState.sceneId = artState.sceneId;
    const comp = computeArtbreederRender(artState);

    return `
      <div class="l43-studio-bar">
        <span class="hr-q-label">Сцена за илюстриране:</span>
        <div class="cl-seg" role="group" aria-label="Избор на сцена">
          <button type="button" data-scene="sonnet" aria-pressed="${artState.sceneId === 'sonnet'}">Сонет от Copilot (Планински изгрев)</button>
          <button type="button" data-scene="krali_marko" aria-pressed="${artState.sceneId === 'krali_marko'}">Крали Марко (Стил Ботев)</button>
          <button type="button" data-scene="future_city" aria-pressed="${artState.sceneId === 'future_city'}">Екоград от 2050 г.</button>
        </div>
      </div>

      <!-- 3 Compact Sliders in a 3-column control bar (like .cl-controls in compression-lab) -->
      <div class="l43-three-controls">
        <div class="cl-ctl">
          <label class="hr-q-label" for="l43StyleRange">1. Художествен стил: <strong id="l43StyleVal">${artState.styleGene}</strong> %</label>
          <input type="range" id="l43StyleRange" min="0" max="100" step="5" value="${artState.styleGene}">
          <small class="l31-muted">Акварел &rarr; DALL-E &rarr; 3D Изометрия</small>
        </div>
        <div class="cl-ctl">
          <label class="hr-q-label" for="l43LightRange">2. Осветление: <strong id="l43LightVal">${artState.lightingGene}</strong> %</label>
          <input type="range" id="l43LightRange" min="0" max="100" step="5" value="${artState.lightingGene}">
          <small class="l31-muted">Утро &rarr; Залез &rarr; Звездна нощ</small>
        </div>
        <div class="cl-ctl">
          <label class="hr-q-label" for="l43CompRange">3. Кадър и мащаб: <strong id="l43CompVal">${artState.compositionGene}</strong> %</label>
          <input type="range" id="l43CompRange" min="0" max="100" step="5" value="${artState.compositionGene}">
          <small class="l31-muted">Близък план &rarr; Панорама</small>
        </div>
      </div>

      <!-- 3 Live Stats (like .cl-stats in compression-lab) -->
      <div class="cl-stats" aria-live="polite">
        <div class="cl-stat">
          <span>Визуален стил (DALL-E / Artbreeder)</span>
          <strong id="l43ArtStyleLabel" class="l43-stat-val">${esc(comp.styleLabel)}</strong>
          <small id="l43ArtCompLabel">${esc(comp.compositionLabel)}</small>
        </div>
        <div class="cl-stat">
          <span>Осветление и атмосфера</span>
          <strong id="l43ArtLightLabel" class="l43-stat-val">${esc(comp.lightingLabel)}</strong>
          <small>Динамично смесване на цветовете</small>
        </div>
        <div class="cl-stat">
          <span>Музикален съпровод (MuseNet)</span>
          <strong id="l43MuseNetLabel" class="l43-stat-val">${esc(comp.musenetTrackLabel)}</strong>
          <small>Синхронизиран жанр според стила</small>
        </div>
      </div>

      <!-- Side-by-side Dual Visual Canvases (like .cl-views in compression-lab) -->
      <div class="cl-views">
        <figure class="cl-fig">
          <figcaption>Базова скица (Преди смесване на гените)</figcaption>
          <div class="l43-svg-box" id="l43BaseCanvasWrap">${buildArtCanvasSvg(baseState)}</div>
        </figure>
        <figure class="cl-fig">
          <figcaption>Синтезирана илюстрация (След смесване в Artbreeder / DALL-E)</figcaption>
          <div class="l43-svg-box" id="l43ArtCanvasWrap">${buildArtCanvasSvg(artState)}</div>
        </figure>
      </div>

      <div class="l43-prompt-bar">
        <span class="cl-text-tag">Синтезирана заявка към DALL-E / Midjourney</span>
        <p id="l43ArtPromptText">„${esc(comp.promptText)}“</p>
      </div>
    `;
  }

  function renderHallucinationPane(): string {
    let answeredCount = 0;
    let correctCount = 0;
    HALLUCINATION_CLAIMS.forEach((cl) => {
      const v = studentVerdicts[cl.id];
      if (v !== undefined) {
        answeredCount++;
        const ok =
          (v === 'hallucination' && cl.isHallucination) || (v === 'fact' && !cl.isHallucination);
        if (ok) correctCount++;
      }
    });

    return `
      <!-- Visual Knowledge Cutoff Strip -->
      <div class="l43-cutoff-strip">
        <div class="l43-cutoff-cell is-known">
          <strong>1. Обучаващи данни (до 2022 г.)</strong>
          <span>Проверени исторически факти в паметта на модела</span>
        </div>
        <div class="l43-cutoff-badge">Граница на обучението (Knowledge Cutoff)</div>
        <div class="l43-cutoff-cell is-unknown">
          <strong>2. След обучението / Без интернет</strong>
          <span>Моделът не знае новите събития и уверено измисля факти!</span>
        </div>
      </div>

      <p class="hr-q-label">Офлайн езиков модел (обучен до 2022 г. без връзка с интернет) генерира следните 4 твърдения. Определете за всяко дали е <strong>Потвърден факт</strong> или <strong>Халюцинация</strong>:</p>

      <div class="cl-case-list">
        ${HALLUCINATION_CLAIMS.map((cl) => {
          const v = studentVerdicts[cl.id];
          const isAnswered = v !== undefined;
          const isRight =
            isAnswered &&
            ((v === 'hallucination' && cl.isHallucination) || (v === 'fact' && !cl.isHallucination));
          const rowClass = !isAnswered ? '' : isRight ? 'is-right' : 'is-wrong';

          return `
            <div class="cl-case ${rowClass}">
              <span class="cl-case-title"><strong>${cl.number}.</strong> ${esc(cl.sentence)}</span>
              <span class="cl-seg" role="group" aria-label="Оценка на твърдение ${cl.number}">
                <button type="button" data-claim="${esc(cl.id)}" data-v="fact" aria-pressed="${v === 'fact'}">Потвърден факт</button>
                <button type="button" data-claim="${esc(cl.id)}" data-v="hallucination" aria-pressed="${v === 'hallucination'}">Халюцинация</button>
              </span>
              ${
                isAnswered
                  ? `<span class="cl-case-fb"><strong>${isRight ? 'Правилно!' : 'Грешка!'} ${esc(cl.categoryBadge)}:</strong> ${esc(cl.explanation)}</span>`
                  : '<span class="cl-case-fb"></span>'
              }
            </div>
          `;
        }).join('')}
      </div>

      <div class="l31-actions">
        <button type="button" class="pc-btn" data-action="reset-claims">Нов опит</button>
      </div>

      ${
        answeredCount > 0
          ? `
        <div class="pil-feedback ${correctCount === HALLUCINATION_CLAIMS.length ? 'ok' : 'bad'}" aria-live="polite">
          <strong>Резултат ${correctCount} от ${HALLUCINATION_CLAIMS.length} точно разпознати твърдения.</strong>
          ${
            correctCount === HALLUCINATION_CLAIMS.length
              ? 'Отлична проверка! Разграничихте реалните исторически факти от измислените събития след границата на обучение и несъществуващите научни книги.'
              : 'Обърнете внимание на годината на събитието спрямо границата на обучение (2022 г.) и дали цитираната книга реално съществува.'
          }
        </div>
      `
          : ''
      }
    `;
  }

  function renderView() {
    root.innerHTML = `
      <div class="cl-tabs" role="tablist">
        <button type="button" role="tab" class="cl-tab ${activeTab === 'studio' ? 'on' : ''}" data-tab="studio" aria-selected="${activeTab === 'studio'}">
          Смесване на стилове (DALL-E, Artbreeder и MuseNet)
        </button>
        <button type="button" role="tab" class="cl-tab ${activeTab === 'hallucination' ? 'on' : ''}" data-tab="hallucination" aria-selected="${activeTab === 'hallucination'}">
          Проверка на факти и халюцинации (Knowledge Cutoff)
        </button>
      </div>

      ${activeTab === 'studio' ? renderStudioPane() : renderHallucinationPane()}
    `;

    root.querySelectorAll<HTMLButtonElement>('[data-tab]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const nextTab = btn.dataset.tab as MultimodalTab;
        if (nextTab && nextTab !== activeTab) {
          activeTab = nextTab;
          renderView();
        }
      });
    });

    if (activeTab === 'studio') {
      root.querySelectorAll<HTMLButtonElement>('[data-scene]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const sc = btn.dataset.scene as ArtbreederStyleState['sceneId'];
          if (sc) {
            artState.sceneId = sc;
            renderView();
          }
        });
      });

      const updateLiveArtwork = () => {
        const comp = computeArtbreederRender(artState);
        const canvasWrap = root.querySelector('#l43ArtCanvasWrap');
        if (canvasWrap) canvasWrap.innerHTML = buildArtCanvasSvg(artState);
        const styleVal = root.querySelector('#l43StyleVal');
        if (styleVal) styleVal.textContent = String(artState.styleGene);
        const lightVal = root.querySelector('#l43LightVal');
        if (lightVal) lightVal.textContent = String(artState.lightingGene);
        const compVal = root.querySelector('#l43CompVal');
        if (compVal) compVal.textContent = String(artState.compositionGene);

        const promptEl = root.querySelector('#l43ArtPromptText');
        if (promptEl) promptEl.textContent = `„${comp.promptText}“`;
        const sLbl = root.querySelector('#l43ArtStyleLabel');
        if (sLbl) sLbl.textContent = comp.styleLabel;
        const lLbl = root.querySelector('#l43ArtLightLabel');
        if (lLbl) lLbl.textContent = comp.lightingLabel;
        const cLbl = root.querySelector('#l43ArtCompLabel');
        if (cLbl) cLbl.textContent = comp.compositionLabel;
        const mLbl = root.querySelector('#l43MuseNetLabel');
        if (mLbl) mLbl.textContent = comp.musenetTrackLabel;
      };

      const styleRange = root.querySelector<HTMLInputElement>('#l43StyleRange');
      styleRange?.addEventListener('input', () => {
        artState.styleGene = Number(styleRange.value);
        updateLiveArtwork();
      });

      const lightRange = root.querySelector<HTMLInputElement>('#l43LightRange');
      lightRange?.addEventListener('input', () => {
        artState.lightingGene = Number(lightRange.value);
        updateLiveArtwork();
      });

      const compRange = root.querySelector<HTMLInputElement>('#l43CompRange');
      compRange?.addEventListener('input', () => {
        artState.compositionGene = Number(compRange.value);
        updateLiveArtwork();
      });
    } else {
      root.querySelectorAll<HTMLButtonElement>('[data-claim]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const cid = btn.dataset.claim;
          const v = btn.dataset.v as 'fact' | 'hallucination';
          if (cid && v) {
            studentVerdicts[cid] = v;
            renderView();
          }
        });
      });

      root.querySelector<HTMLButtonElement>('[data-action="reset-claims"]')?.addEventListener('click', () => {
        Object.keys(studentVerdicts).forEach((k) => delete studentVerdicts[k]);
        renderView();
      });
    }
  }

  renderView();
  return root;
}

export function render(comp: ComponentData): string {
  const id = comp.id || 'l43-multimodal-lab';
  const title =
    comp.title ||
    'Илюстриране на текст с визуални гени (DALL-E & Artbreeder) и проверка за халюцинации';
  const lead =
    comp.lead ||
    'Променяйте трите визуални гена с плъзгачите, за да сравните базовата скица със синтезираната картина, и проверете кои от твърденията на офлайн модела са халюцинации.';

  return `
    <section id="${esc(id)}" class="component il-card cl-card" data-l43-multimodal>
      <h3>${esc(title)}</h3>
      <p class="pil-desc">${esc(lead)}</p>
      <div class="l43-multimodal-host"></div>
    </section>
  `;
}

export function init(comp: ComponentData): void {
  const id = comp.id || 'l43-multimodal-lab';
  const root = document.getElementById(id);
  if (!root) return;
  const host = root.querySelector<HTMLElement>('.l43-multimodal-host');
  if (!host) return;
  host.innerHTML = '';
  host.appendChild(createHallucinationMultimodalLab());
}
