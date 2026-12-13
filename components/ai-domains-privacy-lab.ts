import {
  PrivacySimulatorConfig,
  UserInterestTopic,
  esc,
  simulatePersonalizationFeed
} from './l41-logic.js';

export function render(comp: ComponentData): string {
  const id = comp.id || 'lab-ai-domains-privacy';
  const title = comp.title || 'Алгоритми за персонализация и защита на личния профил';
  const lead =
    comp.lead ||
    'Променяйте разрешенията за проследяване и филтъра за разнообразие вляво, за да видите как се променя информационният поток и рискът за личните данни вдясно.';

  return `
    <section id="${esc(id)}" class="component il-card l41-card">
      <h3>${esc(title)}</h3>
      <p class="pil-desc">${esc(lead)}</p>
      <div class="l41-host"></div>
    </section>
  `;
}

export function init(comp: ComponentData): void {
  const id = comp.id || 'lab-ai-domains-privacy';
  const root = document.getElementById(id);
  if (!root) return;
  const host = root.querySelector<HTMLElement>('.l41-host');
  if (!host) return;

  let configState: PrivacySimulatorConfig = {
    topic: 'tech',
    watchHistoryTracking: true,
    commercialAdProfiling: true,
    locationAndContactsSharing: true,
    diversityBoostPercent: 20
  };

  function paint(): void {
    const result = simulatePersonalizationFeed(configState);

    const topics: { id: UserInterestTopic; label: string }[] = [
      { id: 'tech', label: 'Гейминг и технологии' },
      { id: 'sports', label: 'Спорт и фитнес' },
      { id: 'music', label: 'Музика и концерти' }
    ];

    const topicButtonsHtml = topics.map((t, idx) => {
      const active = t.id === configState.topic;
      return `
        <button
          type="button"
          class="l41-sim-chip is-centered ${active ? 'is-active' : ''}"
          data-topic-id="${t.id}"
          aria-pressed="${active ? 'true' : 'false'}"
        >
          <span class="l41-num-circle">${idx + 1}</span>
          <span class="l41-sim-chip-label">${esc(t.label)}</span>
        </button>
      `;
    }).join('');

    const feedCardsHtml = result.feedCards.map(card => `
      <div class="l41-feed-card" data-tone="${card.badgeTone}">
        <div class="l41-feed-card-top">
          <span class="l41-feed-badge" data-tone="${card.badgeTone}">
            ${esc(card.categoryBadge)}
          </span>
        </div>
        <h5>${esc(card.title)}</h5>
        <p>${esc(card.reasonNote)}</p>
      </div>
    `).join('');

    host!.innerHTML = `
      <div class="l41-top-control-deck">
        <div class="l41-panel-caption">1. Първоначален интерес на потребителя</div>
        <div class="l41-sim-chip-grid" role="group" aria-label="Избор на първоначален интерес на потребителя">
          ${topicButtonsHtml}
        </div>
      </div>

      <div class="l41-workbench-grid is-equal">
        <div class="l41-panel">
          <div class="l41-panel-head">Настройки за поверителност и профилиране</div>

          <div class="l41-panel-body">
            <div class="l41-privacy-section is-grow">
              <div class="l41-panel-caption">2. Разрешения за събиране на лични данни</div>

              <label class="l41-switch-row">
                <span class="l41-switch-text">
                  <strong>Проследяване на историята на гледане</strong>
                  <small>Записва всяко видео и време на задържане на вниманието</small>
                </span>
                <input
                  type="checkbox"
                  class="l41-checkbox-input"
                  data-toggle-field="watchHistoryTracking"
                  ${configState.watchHistoryTracking ? 'checked' : ''}
                />
              </label>

              <label class="l41-switch-row">
                <span class="l41-switch-text">
                  <strong>Таргетиран рекламен профил (Търговски интереси)</strong>
                  <small>Позволява на алгоритмите да ви насочват към покупки и оферти</small>
                </span>
                <input
                  type="checkbox"
                  class="l41-checkbox-input"
                  data-toggle-field="commercialAdProfiling"
                  ${configState.commercialAdProfiling ? 'checked' : ''}
                />
              </label>

              <label class="l41-switch-row">
                <span class="l41-switch-text">
                  <strong>Споделяне на точна геолокация и контакти</strong>
                  <small>Разкрива местоположението ви за локални търговски реклами</small>
                </span>
                <input
                  type="checkbox"
                  class="l41-checkbox-input"
                  data-toggle-field="locationAndContactsSharing"
                  ${configState.locationAndContactsSharing ? 'checked' : ''}
                />
              </label>
            </div>

            <div class="l41-scrubber-box">
              <label class="l41-scrubber-label" for="l41-diversity-slider-${esc(id)}">
                <span>3. Филтър за разнообразни източници (срещу балон):</span>
                <strong>${configState.diversityBoostPercent}%</strong>
              </label>
              <input
                id="l41-diversity-slider-${esc(id)}"
                type="range"
                class="l41-range-input"
                min="0"
                max="100"
                step="5"
                value="${configState.diversityBoostPercent}"
              />
            </div>

            <div class="l41-preset-duo">
              <button type="button" class="l41-preset-btn is-danger" data-preset="unrestricted">
                Без защита (Макс. профилиране)
              </button>
              <button type="button" class="l41-preset-btn is-safe" data-preset="safe">
                Защитен профил
              </button>
            </div>
          </div>
        </div>

        <div class="l41-panel">
          <div class="l41-panel-head">Резултат в информационния поток (Изложеност: ${result.dataExposureScore}%)</div>

          <div class="l41-panel-body">
            <div class="l41-distribution-box">
              <div class="l41-distribution-top">
                <span class="l41-panel-caption">Разпределение на потока (100%)</span>
                <span class="l41-exposure-tag">${esc(result.exposureLevelLabel)}</span>
              </div>
              <div class="l41-stacked-bar" role="img" aria-label="Разпределение на информационния поток">
                <div class="l41-bar-seg is-bubble" style="width:${result.bubbleSharePercent}%" title="Информационен балон: ${result.bubbleSharePercent}%">
                  ${result.bubbleSharePercent}%
                </div>
                <div class="l41-bar-seg is-commercial" style="width:${result.commercialSharePercent}%" title="Търговски реклами: ${result.commercialSharePercent}%">
                  ${result.commercialSharePercent}%
                </div>
                <div class="l41-bar-seg is-diverse" style="width:${result.diverseSharePercent}%" title="Разнообразни източници: ${result.diverseSharePercent}%">
                  ${result.diverseSharePercent}%
                </div>
              </div>
              <div class="l41-bar-legend">
                <span><i class="is-bubble"></i> Балон (${result.bubbleSharePercent}%)</span>
                <span><i class="is-commercial"></i> Реклами (${result.commercialSharePercent}%)</span>
                <span><i class="is-diverse"></i> Разнообразие (${result.diverseSharePercent}%)</span>
              </div>
            </div>

            <div class="l41-feed-preview-stack is-grow">
              ${feedCardsHtml}
            </div>
          </div>
        </div>
      </div>

      <div class="callout-highlight-box l41-bottom-callout">
        <span>${esc(result.monCurriculumVerdict)}</span>
      </div>
    `;

    host!.querySelectorAll<HTMLButtonElement>('[data-topic-id]').forEach(btn => {
      btn.addEventListener('click', () => {
        const topic = btn.dataset.topicId as UserInterestTopic;
        if (topic && topic !== configState.topic) {
          configState.topic = topic;
          paint();
        }
      });
    });

    host!.querySelectorAll<HTMLInputElement>('[data-toggle-field]').forEach(input => {
      input.addEventListener('change', () => {
        const field = input.dataset.toggleField as
          | 'watchHistoryTracking'
          | 'commercialAdProfiling'
          | 'locationAndContactsSharing';
        if (!field) return;
        configState[field] = input.checked;
        paint();
      });
    });

    const slider = host!.querySelector<HTMLInputElement>(`#l41-diversity-slider-${id}`);
    if (slider) {
      slider.addEventListener('input', () => {
        configState.diversityBoostPercent = Number(slider.value);
        paint();
      });
    }

    host!.querySelectorAll<HTMLButtonElement>('[data-preset]').forEach(btn => {
      btn.addEventListener('click', () => {
        const preset = btn.dataset.preset;
        if (preset === 'safe') {
          configState = {
            ...configState,
            watchHistoryTracking: false,
            commercialAdProfiling: false,
            locationAndContactsSharing: false,
            diversityBoostPercent: 80
          };
          paint();
        } else if (preset === 'unrestricted') {
          configState = {
            ...configState,
            watchHistoryTracking: true,
            commercialAdProfiling: true,
            locationAndContactsSharing: true,
            diversityBoostPercent: 15
          };
          paint();
        }
      });
    });
  }

  paint();
}
