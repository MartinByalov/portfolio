// Grade 8 Lesson 4.2 - Interactive Component 3:
// Deepfake Forensic Loupe Workstation
// Students click numbered target hotspots [1]-[4] directly on the visual media scene
// to position the magnifying loupe, compare normal vs. detected artifacts, and issue an expert verdict.

import {
  DEEPFAKE_CASES,
  DeepfakeCaseStudy,
  DetectiveCaseId,
  DetectiveVerdictChoice,
  ForensicHotspot,
  esc
} from './l42-logic.js';

const HOTSPOT_COORDS: Record<
  DetectiveCaseId,
  [{ x: number; y: number }, { x: number; y: number }, { x: number; y: number }, { x: number; y: number }]
> = {
  'celebrity-clone': [
    { x: 195, y: 132 }, // 1. Jawline contour
    { x: 175, y: 86 },  // 2. Eyes & missing wrinkles
    { x: 224, y: 105 }, // 3. Sunlight vs flat skin contrast
    { x: 320, y: 174 }  // 4. Missing watermark/label in corner
  ],
  'museum-history': [
    { x: 195, y: 128 }, // 1. Portrait head animation
    { x: 178, y: 86 },  // 2. Algorithmic blinking
    { x: 112, y: 158 }, // 3. Historical audio verification plaque
    { x: 304, y: 172 }  // 4. Clear visible AI label in corner
  ],
  'election-fake': [
    { x: 195, y: 122 }, // 1. Blurred out-of-sync lips
    { x: 212, y: 86 },  // 2. Unblinking stare
    { x: 132, y: 76 },  // 3. Heavy compression blocks
    { x: 316, y: 174 }  // 4. No official source / no AI label
  ],
  'profile-extortion': [
    { x: 195, y: 140 }, // 1. Neck splice seam
    { x: 274, y: 128 }, // 2. Six-fingered AI hand deformity
    { x: 108, y: 66 },  // 3. Stolen public profile photo badge
    { x: 314, y: 174 }  // 4. Extortion message / legal protection
  ]
};

const EXPECTED_NORMS: Record<DetectiveCaseId, [string, string, string, string]> = {
  'celebrity-clone': [
    'Постоянна ширина на челюстта и остър контур при завъртане на главата.',
    'Естествени мимически бръчки около очите при усмивка на силно слънце.',
    'Еднаква посока и контраст на слънчевата светлина по лицето и яката.',
    'Вграден етикет „Генерирано с ИИ“ върху самия видеокадър.'
  ],
  'museum-history': [
    'Плавна анимация върху архивния портрет без скрита подмяна на самоличност.',
    'Естествено мигане, добавено единствено за оживяване на експоната.',
    'Проверен от историци текст по реални архивни документи и писма.',
    'Видим и ясен етикет на екрана, че възстановката е създадена с ИИ.'
  ],
  'election-fake': [
    'Точен синхрон между движението на устните и изговаряните срички.',
    'Естествено мигане (12-15 пъти в минута) и жива интонация на гласа.',
    'Висока резолюция от официална пресконференция без умишлено размазване.',
    'Потвърждение в официалния сайт на институцията и задължителен ИИ етикет.'
  ],
  'profile-extortion': [
    'Естествен анатомичен преход между врата, раменете и ъгъла на главата.',
    'Точна анатомия на ръката с 5 пръста и правилни надписи на заден план.',
    'Личните снимки в социалните мрежи са защитени с настройка „Само за приятели“.',
    'При опит за изнудване не се плаща откуп, а се запазват доказателства и се подава сигнал.'
  ]
};

function buildForensicSceneSvg(
  caseItem: DeepfakeCaseStudy,
  activeIdx: number
): string {
  const coords = HOTSPOT_COORDS[caseItem.id];
  const activePt = coords[activeIdx] || coords[0];
  const activeHs = caseItem.hotspots[activeIdx] || caseItem.hotspots[0];

  const isOutdoor = caseItem.id === 'celebrity-clone';
  const isMuseum = caseItem.id === 'museum-history';
  const isElection = caseItem.id === 'election-fake';
  const isExtortion = caseItem.id === 'profile-extortion';

  const bgFill = isOutdoor
    ? '#ecfdf5'
    : isMuseum
    ? '#eff6ff'
    : isElection
    ? '#f1f5f9'
    : '#fff1f2';

  const markersHtml = coords
    .map((pt, idx) => {
      const hs = caseItem.hotspots[idx];
      const isSel = idx === activeIdx;
      const fillCol = isSel
        ? '#2563eb'
        : hs.isAnomaly
        ? '#dc2626'
        : '#16a34a';
      return `
        <g class="l42-hotspot-node" data-scene-hotspot="${idx}" role="button" tabindex="0" aria-label="${esc(
        hs.zoneLabel
      )}">
          ${
            isSel
              ? `<circle cx="${pt.x}" cy="${pt.y}" r="22" fill="none" stroke="#2563eb" stroke-width="2" stroke-dasharray="4 2" />`
              : ''
          }
          <circle cx="${pt.x}" cy="${pt.y}" r="11" fill="${fillCol}" stroke="#ffffff" stroke-width="2" />
          <text x="${pt.x}" y="${pt.y + 3.5}" text-anchor="middle" fill="#ffffff" font-size="9.5" font-weight="800">${
        idx + 1
      }</text>
        </g>
      `;
    })
    .join('');

  return `
    <svg viewBox="0 0 390 218" class="l42-forensic-svg" role="img" aria-label="Интерактивна сцена за криминалистична проверка с лупа">
      <rect x="4" y="4" width="382" height="210" rx="10" fill="${bgFill}" stroke="#cbd5e1" stroke-width="1.2" />

      <!-- Scene Background Elements by Case -->
      ${
        isOutdoor
          ? `
        <!-- Golf course sun & trees -->
        <circle cx="52" cy="44" r="16" fill="#f59e0b" />
        <circle cx="330" cy="68" r="28" fill="#bbf7d0" />
        <rect x="10" y="150" width="370" height="44" fill="#dcfce7" />
      `
          : isMuseum
          ? `
        <!-- Museum display frame -->
        <rect x="76" y="24" width="238" height="164" rx="8" fill="#ffffff" stroke="#93c5fd" stroke-width="2" />
        <rect x="64" y="150" width="96" height="22" rx="4" fill="#dbeafe" />
        <text x="112" y="164" text-anchor="middle" fill="#1e3a8a" font-size="8.2" font-weight="700">Архивен източник</text>
      `
          : isElection
          ? `
        <!-- Blurry compression blocks on background -->
        <rect x="96" y="46" width="66" height="48" fill="#cbd5e1" fill-opacity="0.55" stroke="#94a3b8" stroke-dasharray="3 2" />
        <rect x="145" y="152" width="100" height="36" rx="4" fill="#475569" />
        <circle cx="182" cy="144" r="5" fill="#1e293b" />
        <circle cx="208" cy="144" r="5" fill="#1e293b" />
      `
          : `
        <!-- Profile photo collage & 6-fingered AI hand -->
        <rect x="64" y="44" width="88" height="42" rx="6" fill="#ffe4e6" stroke="#fda4af" />
        <text x="108" y="68" text-anchor="middle" fill="#9f1239" font-size="8" font-weight="700">Публичен профил</text>
        <!-- Hand with 6 fingers at x=274, y=128 -->
        <circle cx="274" cy="134" r="14" fill="#fde68a" stroke="#dc2626" stroke-width="1.5" />
        <line x1="262" y1="124" x2="258" y2="110" stroke="#d97706" stroke-width="3" stroke-linecap="round" />
        <line x1="267" y1="122" x2="265" y2="106" stroke="#d97706" stroke-width="3" stroke-linecap="round" />
        <line x1="272" y1="121" x2="272" y2="105" stroke="#d97706" stroke-width="3" stroke-linecap="round" />
        <line x1="277" y1="122" x2="279" y2="106" stroke="#d97706" stroke-width="3" stroke-linecap="round" />
        <line x1="282" y1="124" x2="286" y2="109" stroke="#d97706" stroke-width="3" stroke-linecap="round" />
        <line x1="286" y1="128" x2="293" y2="116" stroke="#dc2626" stroke-width="3" stroke-linecap="round" />
      `
      }

      <!-- Central Subject Portrait -->
      <path d="M 135 182 Q 195 148 255 182" fill="${
        isOutdoor ? '#ffffff' : '#334155'
      }" stroke="#cbd5e1" stroke-width="1.5" />
      <ellipse cx="195" cy="98" rx="34" ry="42" fill="#fde68a" stroke="${
        caseItem.isLabeled ? '#16a34a' : '#dc2626'
      }" stroke-width="1.6" ${caseItem.isLabeled ? '' : 'stroke-dasharray="5 2"'} />
      <path d="M 161 86 Q 166 52 195 54 Q 224 52 229 86 Q 210 66 178 68 Z" fill="#334155" />

      <!-- Eyes -->
      <circle cx="180" cy="90" r="4.2" fill="#1e293b" />
      <circle cx="210" cy="90" r="4.2" fill="#1e293b" />

      <!-- Mouth (blurred if election-fake) -->
      ${
        isElection
          ? `<rect x="180" y="116" width="30" height="10" rx="3" fill="#94a3b8" stroke="#dc2626" stroke-width="1.4" />`
          : `<path d="M 181 118 Q 195 127 209 118 Z" fill="#ffffff" stroke="#b45309" stroke-width="1.2" />`
      }

      <!-- Bottom-Right Corner Watermark / Label Zone (Hotspot 4) -->
      <rect x="236" y="160" width="138" height="26" rx="5" fill="${
        caseItem.isLabeled ? '#dcfce7' : '#ffe4e6'
      }" stroke="${caseItem.isLabeled ? '#16a34a' : '#dc2626'}" stroke-width="1.5" />
      <text x="298" y="176" text-anchor="middle" fill="${
        caseItem.isLabeled ? '#14532d' : '#9f1239'
      }" font-size="8.5" font-weight="800">
        ${caseItem.isLabeled ? 'ЕТИКЕТ: ИИ ВЪЗСТАНОВКА' : 'БЕЗ ЕТИКЕТ ЗА ИИ'}
      </text>

      <!-- Active Magnifying Loupe Crosshair -->
      <line x1="${activePt.x - 28}" y1="${activePt.y}" x2="${
    activePt.x + 28
  }" y2="${activePt.y}" stroke="#2563eb" stroke-width="1.2" stroke-opacity="0.5" />
      <line x1="${activePt.x}" y1="${activePt.y - 28}" x2="${
    activePt.x
  }" y2="${activePt.y + 28}" stroke="#2563eb" stroke-width="1.2" stroke-opacity="0.5" />

      <!-- Clickable Hotspot Markers [1] - [4] -->
      ${markersHtml}

      <!-- Bottom Instruction Caption inside SVG (never overflows) -->
      <rect x="14" y="192" width="362" height="18" rx="4" fill="#ffffff" stroke="#e2e8f0" />
      <text x="195" y="204" text-anchor="middle" fill="#334155" font-size="9" font-weight="700">
        Лупа върху Зона ${activeHs.num}: ${esc(activeHs.zoneLabel)}
      </text>
    </svg>
  `;
}

export function render(comp: ComponentData): string {
  const id = comp.id || 'l42-detective-lab';
  const title =
    comp.title ||
    'Експертиза на медийно съдържание: Криминалистична лупа и оценка на риска';
  const lead =
    comp.lead ||
    'Щраквайте върху номерираните точки [1] - [4] директно върху изображението, за да изследвате детайлите с лупата и да дадете експертна оценка за казуса.';

  return `
    <section id="${esc(id)}" class="component il-card l41-lab-card" data-l42-detective>
      <h3>${esc(title)}</h3>
      <p class="pil-desc">${esc(lead)}</p>
      <div class="l42-detective-host"></div>
    </section>
  `;
}

export function init(comp: ComponentData): void {
  const id = comp.id || 'l42-detective-lab';
  const root = document.getElementById(id);
  if (!root) return;

  const host = root.querySelector<HTMLElement>('.l42-detective-host');
  if (!host) return;

  let currentCaseId: DetectiveCaseId = 'celebrity-clone';
  let currentHotspotIdx = 0;
  const userVerdicts: Partial<Record<DetectiveCaseId, DetectiveVerdictChoice>> = {};

  function renderView() {
    const currentCase =
      DEEPFAKE_CASES.find((c) => c.id === currentCaseId) || DEEPFAKE_CASES[0];
    const activeHotspot: ForensicHotspot =
      currentCase.hotspots[currentHotspotIdx] || currentCase.hotspots[0];
    const expectedNorm =
      EXPECTED_NORMS[currentCase.id][currentHotspotIdx] ||
      EXPECTED_NORMS[currentCase.id][0];
    const chosenVerdict = userVerdicts[currentCase.id];
    const isVerdictRight = chosenVerdict === currentCase.correctVerdict;

    const tabsHtml = DEEPFAKE_CASES.map((c) => {
      const isActive = c.id === currentCaseId;
      const isSolved = userVerdicts[c.id] === c.correctVerdict;
      return `
        <button type="button"
                class="l42-tab-btn ${isActive ? 'is-active' : ''} ${
        isSolved ? 'is-done' : ''
      }"
                data-det-case="${esc(c.id)}"
                aria-selected="${isActive ? 'true' : 'false'}">
          <span class="l41-num-circle">${c.num}</span>
          <span>${esc(c.shortTitle.replace(/^\d+\.\s*/, ''))}</span>
        </button>
      `;
    }).join('');

    const zoneButtonsHtml = currentCase.hotspots
      .map((hs, idx) => {
        const isSel = idx === currentHotspotIdx;
        return `
          <button type="button"
                  class="l42-seg-btn ${isSel ? 'is-active' : ''}"
                  data-det-zone="${idx}">
            Зона ${hs.num}
          </button>
        `;
      })
      .join('');

    host!.innerHTML = `
      <!-- 4-Case Tab Bar -->
      <div class="l42-tabs-4" role="tablist" aria-label="Четири медийни казуса за криминалистична проверка">
        ${tabsHtml}
      </div>

      <!-- Symmetrical 2-Column Forensic Workbench -->
      <div class="l42-workbench">
        <!-- Left Column: Visual Media Frame with Clickable Hotspots [1]-[4] -->
        <div class="l42-pane">
          <div class="l42-pane-head">
            <span>Визуален скенер: Щракни точка [1] - [4] върху кадъра</span>
            <span class="l42-pane-badge ${
              currentCase.isLabeled ? 'is-green' : 'is-red'
            }">${currentCase.isLabeled ? 'Етикетирано ИИ' : 'Без етикет'}</span>
          </div>
          <div class="l42-pane-body">
            <div class="l42-forensic-scene-wrap">
              ${buildForensicSceneSvg(currentCase, currentHotspotIdx)}
            </div>

            <div class="l42-toolbar-row">
              <span class="l41-panel-caption"> ПРЕМЕСТИ ЛУПАТА В ЗОНА:</span>
              <div class="l42-seg-group" role="group" aria-label="Избор на зона за лупата">
                ${zoneButtonsHtml}
              </div>
            </div>
          </div>
        </div>

        <!-- Right Column: Magnified Loupe Comparison & Interactive Verdict -->
        <div class="l42-pane">
          <div class="l42-pane-head">
            <span>Детайл под лупата: ${esc(activeHotspot.zoneLabel)}</span>
            <span class="l42-pane-badge ${
              activeHotspot.isAnomaly ? 'is-red' : 'is-green'
            }">${
      activeHotspot.isAnomaly ? 'Открит артефакт' : 'Нормален детайл'
    }</span>
          </div>
          <div class="l42-pane-body">
            <!-- Symmetrical Side-by-Side Loupe Comparison -->
            <div class="l42-loupe-compare-grid">
              <div class="l42-loupe-card">
                <span class="l42-loupe-tag">Очаквана норма</span>
                <p>${esc(expectedNorm)}</p>
              </div>
              <div class="l42-loupe-card ${
                activeHotspot.isAnomaly ? 'is-anomaly' : 'is-clean'
              }">
                <span class="l42-loupe-tag">${
                  activeHotspot.isAnomaly
                    ? 'Засечен артефакт под лупата'
                    : 'Потвърдено под лупата'
                }</span>
                <p>${esc(activeHotspot.finding)}</p>
              </div>
            </div>

            <!-- Interactive Expert Decision -->
            <div class="l42-verdict-box">
              <span class="l41-panel-caption">ВАШАТА ЕКСПЕРТНА ОЦЕНКА ЗА КАЗУС ${
                currentCase.num
              }:</span>
              <div class="l42-verdict-btns">
                <button type="button"
                        class="l42-verdict-btn ${
                          chosenVerdict === 'benign-labeled'
                            ? isVerdictRight
                              ? 'is-correct'
                              : 'is-wrong'
                            : ''
                        }"
                        data-verdict-pick="benign-labeled">
                  Доброкачествено и ясно етикетирано ИИ съдържание
                </button>
                <button type="button"
                        class="l42-verdict-btn ${
                          chosenVerdict === 'malicious-unlabeled'
                            ? isVerdictRight
                              ? 'is-correct'
                              : 'is-wrong'
                            : ''
                        }"
                        data-verdict-pick="malicious-unlabeled">
                  Неетикетиран Deepfake / Манипулация с риск
                </button>
              </div>

              ${
                chosenVerdict
                  ? `
                <div class="l42-verdict-feedback ${
                  isVerdictRight ? 'is-ok' : 'is-bad'
                }">
                  <strong>${
                    isVerdictRight
                      ? 'Точна експертна преценка!'
                      : 'Прегледайте отново етикета в Зона 4 и артефактите!'
                  }</strong>
                  ${esc(currentCase.recommendedAction)}
                </div>
              `
                  : `
                <div class="l42-verdict-feedback is-ok" style="background: #ffffff; border-color: #e2e8f0; color: #475569;">
                  Инспектирайте четирите точки върху изображението вляво и изберете вашата присъда от двата бутона по-горе.
                </div>
              `
              }
            </div>
          </div>
        </div>
      </div>
    `;

    host!
      .querySelectorAll<HTMLButtonElement>('[data-det-case]')
      .forEach((btn) => {
        btn.addEventListener('click', () => {
          const nextId = btn.getAttribute('data-det-case') as DetectiveCaseId;
          if (nextId && nextId !== currentCaseId) {
            currentCaseId = nextId;
            currentHotspotIdx = 0;
            renderView();
          }
        });
      });

    host!
      .querySelectorAll<HTMLElement>('[data-scene-hotspot], [data-det-zone]')
      .forEach((el) => {
        el.addEventListener('click', () => {
          const raw =
            el.getAttribute('data-scene-hotspot') ??
            el.getAttribute('data-det-zone');
          const idx = Number(raw);
          if (!Number.isNaN(idx) && idx !== currentHotspotIdx) {
            currentHotspotIdx = idx;
            renderView();
          }
        });
      });

    host!
      .querySelectorAll<HTMLButtonElement>('[data-verdict-pick]')
      .forEach((btn) => {
        btn.addEventListener('click', () => {
          const pick = btn.getAttribute(
            'data-verdict-pick'
          ) as DetectiveVerdictChoice;
          if (pick) {
            userVerdicts[currentCaseId] = pick;
            renderView();
          }
        });
      });
  }

  renderView();
}
