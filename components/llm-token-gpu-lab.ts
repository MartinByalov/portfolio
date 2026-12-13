import {
  esc,
  PREDICTION_CHALLENGES,
  applyTemperature,
  evaluateTypedTokenPrediction,
  TRAINING_CORPUS_PRESETS,
  type PredictionPromptId,
  type TrainingCorpusPreset
} from './l43-logic.js';

type Section1Tab = 'predict' | 'race';

export function createLlmTokenGpuLab(): HTMLElement {
  const root = document.createElement('div');
  root.className = 'l43-llm-root';

  let activeTab: Section1Tab = 'predict';

  // Tab 1 state: blind keyboard next-token prediction + temperature explorer
  let activePromptId: PredictionPromptId = 'sunrise';
  const typedByPrompt: Record<PredictionPromptId, string> = {
    sunrise: '',
    python: '',
    forest: ''
  };
  const revealedByPrompt: Record<PredictionPromptId, boolean> = {
    sunrise: false,
    python: false,
    forest: false
  };
  const tempByPrompt: Record<PredictionPromptId, number> = {
    sunrise: 0.5,
    python: 0.5,
    forest: 0.5
  };
  let emptyWarning = false;

  // Tab 2 state: symmetrical side-by-side CPU vs GPU parallel batch-training race
  let activeCorpusId: TrainingCorpusPreset['id'] = 'gpt2';
  let cpuDone = 0;
  let gpuDone = 0;
  let raceTicks = 0;
  let raceRunning = false;
  let raceFinishedGpu = false;
  let raceFinishedAll = false;
  let raceTimer: number | null = null;

  function stopRaceTimer() {
    if (raceTimer !== null) {
      window.clearInterval(raceTimer);
      raceTimer = null;
    }
    raceRunning = false;
  }

  function getCorpus(): TrainingCorpusPreset {
    return TRAINING_CORPUS_PRESETS.find((c) => c.id === activeCorpusId) || TRAINING_CORPUS_PRESETS[0];
  }

  function resetRace() {
    stopRaceTimer();
    cpuDone = 0;
    gpuDone = 0;
    raceTicks = 0;
    raceFinishedGpu = false;
    raceFinishedAll = false;
  }

  function renderPredictPane(): string {
    const ch = PREDICTION_CHALLENGES.find((c) => c.id === activePromptId) || PREDICTION_CHALLENGES[0];
    const typedVal = typedByPrompt[ch.id] || '';
    const isRevealed = revealedByPrompt[ch.id];
    const temp = tempByPrompt[ch.id];
    const dist = applyTemperature(ch.items, temp);
    const evalRes = isRevealed ? evaluateTypedTokenPrediction(ch.id, typedVal, temp) : null;

    const tempDesc =
      temp <= 0.3
        ? 'Ниска (предпазлива - избира № 1)'
        : temp <= 0.75
          ? 'Балансирана (естествен избор)'
          : 'Висока (креативна - дава шанс на редки думи)';

    return `
      <!-- Symmetrical 3-column selector strip -->
      <div class="l43-seg-bar l43-cols-3" role="tablist" aria-label="Избор на незавършен контекст">
        ${PREDICTION_CHALLENGES.map((item, idx) => {
          const done = revealedByPrompt[item.id];
          return `
            <button type="button" role="tab" class="l43-seg-item ${item.id === activePromptId ? 'is-on' : ''} ${done ? 'is-done' : ''}" data-prompt="${esc(item.id)}" aria-selected="${item.id === activePromptId}">
              <span class="l43-step-dot">${done ? '<i class="fas fa-check" aria-hidden="true"></i>' : String(idx + 1)}</span>
              <span>${esc(item.tabLabel)}</span>
            </button>
          `;
        }).join('')}
      </div>

      <!-- Unified, full-width, balanced sentence completion bar -->
      <div class="l43-completion-card ${ch.isCode ? 'is-code' : ''}">
        <div class="l43-card-top">
          <span class="hr-q-label">${esc(ch.contextType)}</span>
          ${
            isRevealed
              ? '<button type="button" class="l43-link-btn" data-action="retry-predict"><i class="fas fa-rotate-left" aria-hidden="true"></i> Нов опит</button>'
              : '<span class="l43-subtle-note">Вероятностите са скрити до проверката</span>'
          }
        </div>

        <form class="l43-completion-form" id="l43PredictForm" novalidate>
          ${
            ch.isCode
              ? `
            <pre class="l43-code-prefix">${esc(ch.sentencePrefix)}</pre>
            <div class="l43-input-group">
              <label class="l43-sr-only" for="l43NextWordInput">Предполагаема стойност</label>
              <input
                type="text"
                id="l43NextWordInput"
                class="l43-word-input"
                value="${esc(typedVal)}"
                placeholder="${esc(ch.placeholderHint)}"
                autocomplete="off"
                spellcheck="false"
              />
              <button type="submit" class="pc-btn primary l43-submit-btn">Провери прогнозата</button>
            </div>
          `
              : `
            <div class="l43-inline-composer">
              <span class="l43-prefix-text">${esc(ch.sentencePrefix)}</span>
              <label class="l43-sr-only" for="l43NextWordInput">Предполагаема следваща дума</label>
              <input
                type="text"
                id="l43NextWordInput"
                class="l43-word-input"
                value="${esc(typedVal)}"
                placeholder="${esc(ch.placeholderHint)}"
                autocomplete="off"
                spellcheck="false"
              />
              <button type="submit" class="pc-btn primary l43-submit-btn">Провери</button>
            </div>
          `
          }
        </form>

        ${
          emptyWarning && !isRevealed
            ? `<div class="pil-feedback bad" role="alert">Въведете поне една дума в полето, преди да проверите прогнозата на модела.</div>`
            : ''
        }
      </div>

      ${
        !isRevealed
          ? `
        <div class="l43-locked-panel">
          <i class="fas fa-lock" aria-hidden="true"></i>
          <div>
            <strong>Разпределението на модела е заключено</strong>
            <p>Напишете вашата прогноза в полето по-горе и натиснете „Провери“, за да сравните отговора си с топ 5 вероятни думи на езиковия модел.</p>
          </div>
        </div>
      `
          : `
        <!-- Symmetrical 2-column equal-height reveal composition -->
        <div class="l43-sym-grid">
          <!-- Left: Probability Distribution -->
          <div class="l43-sym-card">
            <div class="l43-sym-card-head">
              <strong>Топ 5 вероятни думи</strong>
              <span>Сума: 100 %</span>
            </div>

            <div class="l43-prob-bars" id="l43ProbBars">
              ${dist
                .map((row, idx) => {
                  const isMatch = evalRes?.rank === idx + 1;
                  return `
                    <div class="l43-prob-row ${isMatch ? 'is-match' : ''}">
                      <div class="l43-prob-label">
                        <strong>${idx + 1}. ${esc(row.word)}</strong>
                        ${isMatch ? '<span class="l43-match-tag">Вашият избор</span>' : ''}
                      </div>
                      <div class="l43-prob-track" role="presentation">
                        <span class="l43-prob-fill" style="width: ${row.prob}%"></span>
                      </div>
                      <span class="l43-prob-pct">${row.prob} %</span>
                    </div>
                  `;
                })
                .join('')}
            </div>
          </div>

          <!-- Right: Verdict + Interactive Temperature Control -->
          <div class="l43-sym-card l43-sym-right">
            <div class="l43-verdict-box ${evalRes?.tone === 'ok' ? 'is-ok' : 'is-warn'}" aria-live="polite">
              <strong>${esc(evalRes?.verdictTitle || '')}</strong>
              <p>${esc(evalRes?.verdictDetail || '')}</p>
            </div>

            <div class="l43-temp-box">
              <div class="l43-temp-top">
                <label class="hr-q-label" for="l43TempSlider">Температура: <strong id="l43TempVal">${temp.toFixed(2)}</strong></label>
                <span class="l43-temp-desc" id="l43TempDesc">${esc(tempDesc)}</span>
              </div>
              <input type="range" id="l43TempSlider" min="0.15" max="1.4" step="0.05" value="${temp}" />
              <div class="l43-temp-scale">
                <span>0.15 · Точност</span>
                <span>0.50 · Стандарт</span>
                <span>1.40 · Креативност</span>
              </div>
            </div>
          </div>
        </div>
      `
      }
    `;
  }

  function buildTrackBlocks(done: number, total: number, kind: 'cpu' | 'gpu', speed: number): string {
    const blocks: string[] = [];
    for (let i = 0; i < total; i++) {
      let cls = 'l43-batch-cell';
      if (i < done) {
        cls += kind === 'cpu' ? ' is-done-cpu' : ' is-done-gpu';
      } else if (raceRunning && i < done + speed) {
        cls += ' is-active';
      }
      blocks.push(`<span class="${cls}"></span>`);
    }
    return blocks.join('');
  }

  function renderRacePane(): string {
    const corpus = getCorpus();
    const cpuPct = Math.round((cpuDone / corpus.totalBatches) * 100);
    const gpuPct = Math.round((gpuDone / corpus.totalBatches) * 100);
    const speedup = Math.round(corpus.gpuSpeedBatchesPerTick / corpus.cpuSpeedBatchesPerTick);

    return `
      <!-- Symmetrical 3-column full-width corpus selector -->
      <div class="l43-seg-bar l43-cols-3" role="group" aria-label="Избор на обучаващ корпус">
        ${TRAINING_CORPUS_PRESETS.map(
          (p) => `
          <button type="button" class="l43-seg-item l43-seg-stack ${p.id === activeCorpusId ? 'is-on' : ''}" data-corpus="${esc(p.id)}" aria-pressed="${p.id === activeCorpusId}">
            <strong>${esc(p.label)}</strong>
            <small>${esc(p.sublabel)}</small>
          </button>
        `
        ).join('')}
      </div>

      <!-- Balanced Action Bar -->
      <div class="l43-race-toolbar">
        <div class="l43-race-btn-group">
          <button type="button" class="pc-btn primary" data-action="start-race" ${raceRunning ? 'disabled' : ''}>
            <i class="fas fa-play" aria-hidden="true"></i> ${raceRunning ? 'Обучението тече...' : raceFinishedAll ? 'Пусни отново' : 'Стартирай обучението'}
          </button>
          <button type="button" class="pc-btn" data-action="reset-race">Нулирай</button>
        </div>
        <div class="l43-race-meta">
          <span>Данни: <strong>${esc(corpus.wordsLabel)}</strong></span>
          <span class="l43-tick-counter" id="l43TickCounter">Цикли: <strong>${raceTicks}</strong></span>
        </div>
      </div>

      <!-- Symmetrical Side-by-Side 2-Column Race Arena (CPU vs GPU) -->
      <div class="l43-sym-grid" data-testid="l43-race-tracks">
        <!-- Left Column: CPU Sequential -->
        <div class="l43-arena-card ${cpuDone >= corpus.totalBatches ? 'is-complete-cpu' : ''}">
          <div class="l43-arena-head">
            <div>
              <strong>Процесор (CPU)</strong>
              <small>Последователно · ${corpus.cpuSpeedBatchesPerTick} пакет/цикъл</small>
            </div>
            <span class="l43-track-pct" id="l43CpuPct">${cpuPct} %</span>
          </div>

          <div class="l43-batch-grid" id="l43CpuGrid" aria-label="Напредък на CPU">
            ${buildTrackBlocks(cpuDone, corpus.totalBatches, 'cpu', corpus.cpuSpeedBatchesPerTick)}
          </div>

          <div class="l43-arena-foot">
            <span>Реално време за обучение:</span>
            <strong class="l43-text-warn">${esc(corpus.realWorldCpuTime)}</strong>
          </div>
        </div>

        <!-- Right Column: GPU Parallel -->
        <div class="l43-arena-card ${gpuDone >= corpus.totalBatches ? 'is-complete-gpu' : ''}">
          <div class="l43-arena-head">
            <div>
              <strong>Видеокарта (GPU)</strong>
              <small>Паралелно · ${corpus.gpuSpeedBatchesPerTick} пакета/цикъл</small>
            </div>
            <span class="l43-track-pct" id="l43GpuPct">${gpuPct} %</span>
          </div>

          <div class="l43-batch-grid" id="l43GpuGrid" aria-label="Напредък на GPU">
            ${buildTrackBlocks(gpuDone, corpus.totalBatches, 'gpu', corpus.gpuSpeedBatchesPerTick)}
          </div>

          <div class="l43-arena-foot">
            <span>Реално време за обучение:</span>
            <strong class="l43-text-ok">${esc(corpus.realWorldGpuTime)}</strong>
          </div>
        </div>
      </div>

      ${
        raceFinishedGpu
          ? `
        <div class="pil-feedback ok l43-race-verdict" aria-live="polite">
          <strong>GPU завърши ${speedup} пъти по-бързо!</strong> Докато графичната карта обработи всички ${corpus.totalBatches} пакета наведнъж в паралелни редове, процесорът успя да премине едва през малка част от тях. Именно хилядите паралелни ядра на GPU правят възможно обучението на GPT-2, GPT-3 и Gemini.
        </div>
      `
          : ''
      }
    `;
  }

  function updateRaceDomInPlace() {
    const corpus = getCorpus();
    const cpuPct = Math.round((cpuDone / corpus.totalBatches) * 100);
    const gpuPct = Math.round((gpuDone / corpus.totalBatches) * 100);

    const tickEl = root.querySelector('#l43TickCounter');
    if (tickEl) tickEl.innerHTML = `Цикли: <strong>${raceTicks}</strong>`;

    const cpuPctEl = root.querySelector('#l43CpuPct');
    if (cpuPctEl) cpuPctEl.textContent = `${cpuPct} %`;

    const gpuPctEl = root.querySelector('#l43GpuPct');
    if (gpuPctEl) gpuPctEl.textContent = `${gpuPct} %`;

    const cpuGrid = root.querySelector('#l43CpuGrid');
    if (cpuGrid) cpuGrid.innerHTML = buildTrackBlocks(cpuDone, corpus.totalBatches, 'cpu', corpus.cpuSpeedBatchesPerTick);

    const gpuGrid = root.querySelector('#l43GpuGrid');
    if (gpuGrid) gpuGrid.innerHTML = buildTrackBlocks(gpuDone, corpus.totalBatches, 'gpu', corpus.gpuSpeedBatchesPerTick);
  }

  function startRace() {
    const corpus = getCorpus();
    if (raceFinishedAll || (cpuDone >= corpus.totalBatches && gpuDone >= corpus.totalBatches)) {
      resetRace();
    }
    stopRaceTimer();
    raceRunning = true;
    renderView();

    raceTimer = window.setInterval(() => {
      const c = getCorpus();
      raceTicks += 1;
      cpuDone = Math.min(c.totalBatches, cpuDone + c.cpuSpeedBatchesPerTick);
      gpuDone = Math.min(c.totalBatches, gpuDone + c.gpuSpeedBatchesPerTick);

      const justFinishedGpu = !raceFinishedGpu && gpuDone >= c.totalBatches;
      if (justFinishedGpu) {
        raceFinishedGpu = true;
      }

      if (cpuDone >= c.totalBatches && gpuDone >= c.totalBatches) {
        raceFinishedAll = true;
        stopRaceTimer();
        renderView();
        return;
      }

      if (justFinishedGpu) {
        renderView();
      } else {
        updateRaceDomInPlace();
      }
    }, 95);
  }

  function updateTemperatureInPlace() {
    const ch = PREDICTION_CHALLENGES.find((c) => c.id === activePromptId) || PREDICTION_CHALLENGES[0];
    const temp = tempByPrompt[ch.id];
    const dist = applyTemperature(ch.items, temp);
    const evalRes = evaluateTypedTokenPrediction(ch.id, typedByPrompt[ch.id] || '', temp);

    const tempVal = root.querySelector('#l43TempVal');
    if (tempVal) tempVal.textContent = temp.toFixed(2);

    const tempDesc = root.querySelector('#l43TempDesc');
    if (tempDesc) {
      tempDesc.textContent =
        temp <= 0.3
          ? 'Ниска (предпазлива - избира № 1)'
          : temp <= 0.75
            ? 'Балансирана (естествен избор)'
            : 'Висока (креативна - дава шанс на редки думи)';
    }

    const barsWrap = root.querySelector('#l43ProbBars');
    if (barsWrap) {
      barsWrap.innerHTML = dist
        .map((row, idx) => {
          const isMatch = evalRes.rank === idx + 1;
          return `
            <div class="l43-prob-row ${isMatch ? 'is-match' : ''}">
              <div class="l43-prob-label">
                <strong>${idx + 1}. ${esc(row.word)}</strong>
                ${isMatch ? '<span class="l43-match-tag">Вашият избор</span>' : ''}
              </div>
              <div class="l43-prob-track" role="presentation">
                <span class="l43-prob-fill" style="width: ${row.prob}%"></span>
              </div>
              <span class="l43-prob-pct">${row.prob} %</span>
            </div>
          `;
        })
        .join('');
    }
  }

  function renderView() {
    root.innerHTML = `
      <div class="cl-tabs" role="tablist">
        <button type="button" role="tab" class="cl-tab ${activeTab === 'predict' ? 'on' : ''}" data-s1-tab="predict" aria-selected="${activeTab === 'predict'}">
          1. Предсказване на следващата дума
        </button>
        <button type="button" role="tab" class="cl-tab ${activeTab === 'race' ? 'on' : ''}" data-s1-tab="race" aria-selected="${activeTab === 'race'}">
          2. Обучение: CPU срещу GPU
        </button>
      </div>

      ${activeTab === 'predict' ? renderPredictPane() : renderRacePane()}
    `;

    root.querySelectorAll<HTMLButtonElement>('[data-s1-tab]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const next = btn.dataset.s1Tab as Section1Tab;
        if (next && next !== activeTab) {
          if (activeTab === 'race') stopRaceTimer();
          activeTab = next;
          emptyWarning = false;
          renderView();
        }
      });
    });

    if (activeTab === 'predict') {
      root.querySelectorAll<HTMLButtonElement>('[data-prompt]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const next = btn.dataset.prompt as PredictionPromptId;
          if (next && next !== activePromptId) {
            activePromptId = next;
            emptyWarning = false;
            renderView();
          }
        });
      });

      const input = root.querySelector<HTMLInputElement>('#l43NextWordInput');
      input?.addEventListener('input', () => {
        typedByPrompt[activePromptId] = input.value;
        if (emptyWarning && input.value.trim()) {
          emptyWarning = false;
        }
      });

      const form = root.querySelector<HTMLFormElement>('#l43PredictForm');
      form?.addEventListener('submit', (ev) => {
        ev.preventDefault();
        const val = (input?.value ?? typedByPrompt[activePromptId] ?? '').trim();
        typedByPrompt[activePromptId] = val;
        if (!val) {
          emptyWarning = true;
          renderView();
          root.querySelector<HTMLInputElement>('#l43NextWordInput')?.focus();
          return;
        }
        emptyWarning = false;
        revealedByPrompt[activePromptId] = true;
        renderView();
      });

      root.querySelector<HTMLButtonElement>('[data-action="retry-predict"]')?.addEventListener('click', () => {
        typedByPrompt[activePromptId] = '';
        revealedByPrompt[activePromptId] = false;
        tempByPrompt[activePromptId] = 0.5;
        emptyWarning = false;
        renderView();
        root.querySelector<HTMLInputElement>('#l43NextWordInput')?.focus();
      });

      const tempSlider = root.querySelector<HTMLInputElement>('#l43TempSlider');
      tempSlider?.addEventListener('input', () => {
        tempByPrompt[activePromptId] = Number(tempSlider.value);
        updateTemperatureInPlace();
      });
    } else {
      root.querySelectorAll<HTMLButtonElement>('[data-corpus]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const next = btn.dataset.corpus as TrainingCorpusPreset['id'];
          if (next && next !== activeCorpusId) {
            activeCorpusId = next;
            resetRace();
            renderView();
          }
        });
      });

      root.querySelector<HTMLButtonElement>('[data-action="start-race"]')?.addEventListener('click', () => {
        startRace();
      });

      root.querySelector<HTMLButtonElement>('[data-action="reset-race"]')?.addEventListener('click', () => {
        resetRace();
        renderView();
      });
    }
  }

  renderView();
  return root;
}

export function render(comp: ComponentData): string {
  const id = comp.id || 'l43-llm-lab';
  const title = comp.title || 'Предсказване на следващата дума и обучение върху CPU срещу GPU';
  const lead =
    comp.lead ||
    'Напишете собствена прогноза за следващата дума преди да видите вероятностите на модела, проследете влиянието на параметъра „Температура“ и стартирайте състезанието между CPU и GPU.';

  return `
    <section id="${esc(id)}" class="component il-card" data-l43-llm>
      <h3>${esc(title)}</h3>
      <p class="pil-desc">${esc(lead)}</p>
      <div class="l43-llm-host"></div>
    </section>
  `;
}

export function init(comp: ComponentData): void {
  const id = comp.id || 'l43-llm-lab';
  const root = document.getElementById(id);
  if (!root) return;
  const host = root.querySelector<HTMLElement>('.l43-llm-host');
  if (!host) return;
  host.innerHTML = '';
  host.appendChild(createLlmTokenGpuLab());
}
