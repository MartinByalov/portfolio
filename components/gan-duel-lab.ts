// Grade 8 Lesson 4.2 - Interactive Component 2:
// Visual GAN Studio: Generator Portrait Synthesis vs. Discriminator (Detective) Inspection
// Students see the actual synthetic face evolve from a blocky 10-iteration mask to a 25,000-iteration Deepfake,
// toggle the 68-point facial landmark mesh, and step through the cyclic feedback loop.

import {
  GAN_EPOCH_STAGES,
  GanEpochId,
  GanEpochStage,
  esc
} from './l42-logic.js';

interface CheckpointStatus {
  title: string;
  passed: boolean;
  statusTag: string;
  detail: string;
}

function getCheckpointsForEpoch(epochId: GanEpochId): [
  CheckpointStatus,
  CheckpointStatus,
  CheckpointStatus,
  CheckpointStatus
] {
  if (epochId === 'epoch-10') {
    return [
      {
        title: '1. Контур и граница на маската',
        passed: false,
        statusTag: 'ОТХВЪРЛЕН',
        detail: 'Вижда се ръбата правоъгълна рамка и различен цвят на кожата.'
      },
      {
        title: '2. Посока на светлината и сянката',
        passed: false,
        statusTag: 'ОТХВЪРЛЕН',
        detail: 'Липсват естествени светлосенки около носа и скулите.'
      },
      {
        title: '3. Зеници и естествено мигане',
        passed: false,
        statusTag: 'ОТХВЪРЛЕН',
        detail: 'Очите са статични и не мигат, липсва отблясък в зениците.'
      },
      {
        title: '4. Синхрон на устните със звука',
        passed: false,
        statusTag: 'ОТХВЪРЛЕН',
        detail: 'Устата е плоска линия и не следва звуковата вълна.'
      }
    ];
  }

  if (epochId === 'epoch-250') {
    return [
      {
        title: '1. Контур и граница на маската',
        passed: true,
        statusTag: 'КОРИГИРАН',
        detail: 'Генераторът изглади ръба на челюстта и изравни тена на кожата.'
      },
      {
        title: '2. Посока на светлината и сянката',
        passed: false,
        statusTag: 'ОТХВЪРЛЕН',
        detail: 'Лампата свети отляво, но сянката на носа пада грешно наляво!'
      },
      {
        title: '3. Зеници и естествено мигане',
        passed: false,
        statusTag: 'ОТХВЪРЛЕН',
        detail: 'Погледът е скован, а мигането е твърде рядко и механично.'
      },
      {
        title: '4. Синхрон на устните със звука',
        passed: false,
        statusTag: 'ОТХВЪРЛЕН',
        detail: 'Устните се движат, но зъбите вътре са размито сиво петно.'
      }
    ];
  }

  if (epochId === 'epoch-2500') {
    return [
      {
        title: '1. Контур и граница на маската',
        passed: true,
        statusTag: 'КОРИГИРАН',
        detail: 'Плавна геометрия на челюстта, скулите и врата.'
      },
      {
        title: '2. Посока на светлината и сянката',
        passed: true,
        statusTag: 'КОРИГИРАН',
        detail: 'Сенките по лицето вече съвпадат със студийния източник отляво.'
      },
      {
        title: '3. Зеници и естествено мигане',
        passed: false,
        statusTag: 'ФИНА ГРЕШКА',
        detail: 'Отблясъкът в лявата и дясната зеница е на различно място!'
      },
      {
        title: '4. Синхрон на устните със звука',
        passed: true,
        statusTag: 'КОРИГИРАН',
        detail: 'Устните и зъбите са синхронизирани с аудиото.'
      }
    ];
  }

  return [
    {
      title: '1. Контур и граница на маската',
      passed: true,
      statusTag: 'РЕАЛИСТИЧЕН',
      detail: 'Пълно сливане на контура и порите на кожата.'
    },
    {
      title: '2. Посока на светлината и сянката',
      passed: true,
      statusTag: 'РЕАЛИСТИЧЕН',
      detail: 'Точни светлосенки при всяко завъртане на главата.'
    },
    {
      title: '3. Зеници и естествено мигане',
      passed: true,
      statusTag: 'РЕАЛИСТИЧЕН',
      detail: 'Еднакви отблясъци в зениците и естествен ритъм на мигане.'
    },
    {
      title: '4. Синхрон на устните със звука',
      passed: true,
      statusTag: 'РЕАЛИСТИЧЕН',
      detail: 'Пълен синхрон между мимика, устни и тембър на гласа.'
    }
  ];
}

function buildVisualGanPortraitsSvg(
  stage: GanEpochStage,
  showMesh: boolean
): string {
  const ep = stage.id;
  const isEp1 = ep === 'epoch-10';
  const isEp2 = ep === 'epoch-250';
  const isEp3 = ep === 'epoch-2500';

  // Wireframe mesh overlay (68-point facial landmark geometry) on the generated face (center cx=266, cy=106)
  const meshOverlay = showMesh
    ? `
      <g stroke="#2563eb" stroke-width="1" stroke-opacity="0.75" fill="none">
        <polygon points="266,58 232,76 226,114 242,146 266,156 290,146 306,114 300,76" />
        <line x1="232" y1="76" x2="300" y2="76" />
        <line x1="226" y1="114" x2="306" y2="114" />
        <line x1="266" y1="58" x2="266" y2="156" />
        <line x1="246" y1="92" x2="266" y2="114" />
        <line x1="286" y1="92" x2="266" y2="114" />
        <line x1="248" y1="132" x2="284" y2="132" />
        <circle cx="246" cy="92" r="2.2" fill="#2563eb" />
        <circle cx="286" cy="92" r="2.2" fill="#2563eb" />
        <circle cx="266" cy="114" r="2.2" fill="#2563eb" />
        <circle cx="250" cy="132" r="2.2" fill="#2563eb" />
        <circle cx="282" cy="132" r="2.2" fill="#2563eb" />
      </g>
    `
    : '';

  return `
    <svg viewBox="0 0 390 212" class="l42-portrait-svg" role="img" aria-label="Визуално сравнение между реален актьор и генериран от GAN образ">
      <rect x="4" y="4" width="382" height="204" rx="10" fill="#ffffff" stroke="#e2e8f0" />

      <!-- LEFT SIDE: Reference Target Actor (Real Photo) -->
      <rect x="14" y="14" width="128" height="184" rx="8" fill="#f8fafc" stroke="#cbd5e1" />
      <text x="78" y="30" text-anchor="middle" fill="#334155" font-size="9.2" font-weight="700">1. РЕАЛЕН АКТЬОР</text>
      <text x="78" y="42" text-anchor="middle" fill="#64748b" font-size="8.2">(Целеви входни данни)</text>

      <!-- Studio Sun/Light icon top-left of real actor -->
      <circle cx="30" cy="56" r="6" fill="#f59e0b" />
      <line x1="36" y1="60" x2="46" y2="68" stroke="#f59e0b" stroke-width="1.5" />

      <!-- Real Actor Shoulders & Head -->
      <path d="M 38 170 Q 78 150 118 170" fill="#2563eb" />
      <ellipse cx="78" cy="108" rx="30" ry="38" fill="#fde68a" stroke="#d97706" stroke-width="1.4" />
      <!-- Natural right-side shadow from top-left light -->
      <path d="M 78 70 A 30 38 0 0 1 108 108 A 30 38 0 0 1 78 146 Z" fill="#f59e0b" fill-opacity="0.22" />
      <!-- Hair -->
      <path d="M 48 98 Q 52 64 78 66 Q 104 64 108 98 Q 92 78 64 80 Z" fill="#334155" />
      <!-- Eyes with matching top-left white catchlights -->
      <circle cx="66" cy="100" r="4" fill="#1e293b" />
      <circle cx="64.8" cy="98.8" r="1.3" fill="#ffffff" />
      <circle cx="90" cy="100" r="4" fill="#1e293b" />
      <circle cx="88.8" cy="98.8" r="1.3" fill="#ffffff" />
      <!-- Nose with shadow on the RIGHT -->
      <polygon points="78,102 78,118 84,116" fill="#d97706" fill-opacity="0.45" />
      <!-- Natural smiling mouth with clear teeth -->
      <path d="M 66 126 Q 78 135 90 126 Z" fill="#ffffff" stroke="#b45309" stroke-width="1.2" />
      <text x="78" y="186" text-anchor="middle" fill="#14532d" font-size="8.5" font-weight="700">Еталон: Светлина отляво</text>

      <!-- RIGHT SIDE: Generator Output Frame (Deepfake Evolution) -->
      <rect x="152" y="14" width="224" height="184" rx="8" fill="#f8fafc" stroke="${
        ep === 'epoch-25000' ? '#16a34a' : '#2563eb'
      }" stroke-width="1.5" />
      <text x="264" y="30" text-anchor="middle" fill="#1e3a8a" font-size="9.5" font-weight="700">
        2. КАДЪР ОТ ГЕНЕРАТОРА (${esc(stage.iterationsLabel)})
      </text>
      <text x="264" y="42" text-anchor="middle" fill="#64748b" font-size="8.2">
        Реализъм: ${stage.generatorRealismPct}% | Разкриване от Детектива: ${stage.baseDetectionSuccessPct}%
      </text>

      <!-- Studio Light source top-left in synthetic scene -->
      <circle cx="174" cy="58" r="7" fill="#f59e0b" />
      <text x="198" y="61" fill="#b45309" font-size="8" font-weight="700">Светлина</text>

      <!-- Target Body / Shoulders -->
      <path d="M 212 172 Q 266 148 320 172" fill="#2563eb" />

      <!-- Base Head Oval -->
      <ellipse cx="266" cy="108" rx="34" ry="42" fill="#fde68a" stroke="#d97706" stroke-width="1.4" />

      ${
        isEp1
          ? `
        <!-- EPOCH 1 (10 iterations): Blocky pixelated rectangular mask with wrong skin color & jagged border -->
        <rect x="234" y="76" width="64" height="62" fill="#fed7aa" stroke="#dc2626" stroke-width="2" stroke-dasharray="4 2" />
        <rect x="234" y="76" width="16" height="16" fill="#fdba74" />
        <rect x="282" y="76" width="16" height="16" fill="#fdba74" />
        <rect x="234" y="122" width="16" height="16" fill="#fdba74" />
        <!-- Static unblinking square eyes -->
        <rect x="245" y="92" width="10" height="10" fill="#1e293b" />
        <rect x="277" y="92" width="10" height="10" fill="#1e293b" />
        <!-- Flat unsynced mouth -->
        <line x1="250" y1="126" x2="282" y2="126" stroke="#dc2626" stroke-width="3" />
        <rect x="172" y="174" width="184" height="18" rx="4" fill="#ffe4e6" />
        <text x="264" y="186" text-anchor="middle" fill="#9f1239" font-size="8.5" font-weight="700">
          Детектив: Груба квадратна маска around лицето!
        </text>
      `
          : isEp2
          ? `
        <!-- EPOCH 2 (250 iterations): Smooth oval face, but WRONG shadow on the LEFT side & blurred gray mouth -->
        <path d="M 266 66 A 34 42 0 0 0 232 108 A 34 42 0 0 0 266 150 Z" fill="#dc2626" fill-opacity="0.18" />
        <path d="M 232 96 Q 238 60 266 62 Q 294 60 300 96 Q 282 74 250 76 Z" fill="#334155" />
        <circle cx="252" cy="98" r="4.2" fill="#1e293b" />
        <circle cx="280" cy="98" r="4.2" fill="#1e293b" />
        <!-- Nose shadow pointing LEFT (wrong!) -->
        <polygon points="266,100 266,118 256,116" fill="#dc2626" fill-opacity="0.55" />
        <circle cx="256" cy="112" r="14" fill="none" stroke="#dc2626" stroke-width="1.8" stroke-dasharray="3 2" />
        <!-- Blurred gray teeth bar -->
        <rect x="252" y="124" width="28" height="8" rx="3" fill="#94a3b8" stroke="#dc2626" stroke-width="1.2" />
        <rect x="172" y="174" width="184" height="18" rx="4" fill="#fef3c7" />
        <text x="264" y="186" text-anchor="middle" fill="#92400e" font-size="8.5" font-weight="700">
          Детектив: Сянката на носа е в грешна посока!
        </text>
      `
          : isEp3
          ? `
        <!-- EPOCH 3 (2,500 iterations): Correct right shadow & teeth, but mismatched pupil reflections -->
        <path d="M 266 66 A 34 42 0 0 1 300 108 A 34 42 0 0 1 266 150 Z" fill="#f59e0b" fill-opacity="0.22" />
        <path d="M 232 96 Q 238 60 266 62 Q 294 60 300 96 Q 282 74 250 76 Z" fill="#334155" />
        <!-- Left eye catchlight top-left, Right eye catchlight bottom-right (MISMATCH!) -->
        <circle cx="252" cy="98" r="4.5" fill="#1e293b" />
        <circle cx="250.5" cy="96.5" r="1.5" fill="#ffffff" />
        <circle cx="280" cy="98" r="4.5" fill="#1e293b" />
        <circle cx="282" cy="100" r="1.5" fill="#ffffff" />
        <rect x="242" y="88" width="48" height="18" rx="4" fill="none" stroke="#f59e0b" stroke-width="1.8" stroke-dasharray="3 2" />
        <polygon points="266,100 266,118 273,116" fill="#d97706" fill-opacity="0.45" />
        <path d="M 252 126 Q 266 136 280 126 Z" fill="#ffffff" stroke="#b45309" stroke-width="1.2" />
        <rect x="172" y="174" width="184" height="18" rx="4" fill="#fef3c7" />
        <text x="264" y="186" text-anchor="middle" fill="#92400e" font-size="8.5" font-weight="700">
          Детектив: Отблясъкът в двете зеници се разминава!
        </text>
      `
          : `
        <!-- EPOCH 4 (25,000 iterations): Photorealistic Deepfake - all flaws corrected -->
        <path d="M 266 66 A 34 42 0 0 1 300 108 A 34 42 0 0 1 266 150 Z" fill="#f59e0b" fill-opacity="0.22" />
        <path d="M 232 96 Q 238 60 266 62 Q 294 60 300 96 Q 282 74 250 76 Z" fill="#334155" />
        <circle cx="252" cy="98" r="4.5" fill="#1e293b" />
        <circle cx="250.5" cy="96.5" r="1.4" fill="#ffffff" />
        <circle cx="280" cy="98" r="4.5" fill="#1e293b" />
        <circle cx="278.5" cy="96.5" r="1.4" fill="#ffffff" />
        <polygon points="266,100 266,118 273,116" fill="#d97706" fill-opacity="0.45" />
        <path d="M 252 126 Q 266 136 280 126 Z" fill="#ffffff" stroke="#b45309" stroke-width="1.2" />
        <rect x="172" y="174" width="184" height="18" rx="4" fill="#dcfce7" />
        <text x="264" y="186" text-anchor="middle" fill="#14532d" font-size="8.5" font-weight="700">
          25 000 итерации: Фотореалистичен синтетичен кадър!
        </text>
      `
      }

      ${meshOverlay}
    </svg>
  `;
}

export function render(comp: ComponentData): string {
  const id = comp.id || 'l42-gan-lab';
  const title =
    comp.title ||
    'Състезателен цикъл в GAN: Генератор срещу Детектив (Дискриминатор)';
  const lead =
    comp.lead ||
    'Проследете визуално как Генераторът усъвършенства синтетичното лице от 10 до 25 000 итерации след всяка обратна връзка от Детектива.';

  return `
    <section id="${esc(id)}" class="component il-card l41-lab-card" data-l42-gan>
      <h3>${esc(title)}</h3>
      <p class="pil-desc">${esc(lead)}</p>
      <div class="l42-gan-host"></div>
    </section>
  `;
}

export function init(comp: ComponentData): void {
  const id = comp.id || 'l42-gan-lab';
  const root = document.getElementById(id);
  if (!root) return;

  const host = root.querySelector<HTMLElement>('.l42-gan-host');
  if (!host) return;

  let currentEpochIdx = 0;
  let showFaceMesh = false;

  function renderView() {
    const stage = GAN_EPOCH_STAGES[currentEpochIdx] || GAN_EPOCH_STAGES[0];
    const checkpoints = getCheckpointsForEpoch(stage.id);
    const passedCount = checkpoints.filter((c) => c.passed).length;

    const stepperHtml = GAN_EPOCH_STAGES.map((ep, idx) => {
      const isActive = idx === currentEpochIdx;
      const isDone = idx < currentEpochIdx;
      return `
        <button type="button"
                class="l42-tab-btn ${isActive ? 'is-active' : ''} ${
        isDone ? 'is-done' : ''
      }"
                data-epoch-idx="${idx}"
                aria-pressed="${isActive ? 'true' : 'false'}">
          <span class="l41-num-circle">${ep.num}</span>
          <span>${esc(ep.shortTitle)} (${ep.generatorRealismPct}%)</span>
        </button>
      `;
    }).join('');

    const checkpointsHtml = checkpoints
      .map(
        (cp) => `
        <div class="l42-checkpoint-card ${
          cp.passed ? 'is-passed' : 'is-flagged'
        }">
          <div class="l42-checkpoint-head">
            <span>${esc(cp.title)}</span>
            <span class="l42-checkpoint-status">${esc(cp.statusTag)}</span>
          </div>
          <p>${esc(cp.detail)}</p>
        </div>
      `
      )
      .join('');

    host!.innerHTML = `
      <!-- 4-Step Iteration Stepper -->
      <div class="l42-gan-stepper" role="tablist" aria-label="Итерации на състезателното обучение в GAN">
        ${stepperHtml}
      </div>

      <!-- Symmetrical 2-Column Visual Studio -->
      <div class="l42-workbench">
        <!-- Left Column: Visual Portrait Studio (Real Actor vs Generator Frame) -->
        <div class="l42-pane">
          <div class="l42-pane-head">
            <span>1. ГЕНЕРАТОР: Визуален синтез на лицето</span>
            <span class="l42-pane-badge">Реализъм: ${stage.generatorRealismPct}%</span>
          </div>
          <div class="l42-pane-body">
            <div class="l42-portrait-stage">
              ${buildVisualGanPortraitsSvg(stage, showFaceMesh)}
            </div>

            <div class="l42-action-bar">
              <button type="button" class="l42-btn" data-gan-mesh="toggle">
                ${
                  showFaceMesh
                    ? 'Скрий 68-точковата мрежа (Mesh)'
                    : 'Покажи 68-точковата мрежа (Mesh)'
                }
              </button>
              <button type="button" class="l42-btn is-primary" data-gan-next="step">
                ${
                  currentEpochIdx < GAN_EPOCH_STAGES.length - 1
                    ? 'Коригирай с обратна връзка ->'
                    : 'Започни отново от Итерация 10'
                }
              </button>
            </div>
          </div>
        </div>

        <!-- Right Column: Discriminator (Detective) 4 Visual Checkpoints & Feedback -->
        <div class="l42-pane">
          <div class="l42-pane-head">
            <span>2. ДЕТЕКТИВ (Дискриминатор): Проверка по 4 критерия</span>
            <span class="l42-pane-badge ${
              passedCount === 4 ? 'is-green' : 'is-red'
            }">Преминати: ${passedCount} / 4</span>
          </div>
          <div class="l42-pane-body">
            <div class="l42-checkpoint-list">
              ${checkpointsHtml}
            </div>

            <div class="l42-ai-guess-banner ${
              passedCount === 4 ? 'is-solved' : ''
            }">
              <strong>Обратна връзка от Детектива към Генератора:</strong><br>
              ${esc(stage.discriminatorFeedback)}
            </div>
          </div>
        </div>
      </div>
    `;

    host!
      .querySelectorAll<HTMLButtonElement>('[data-epoch-idx]')
      .forEach((btn) => {
        btn.addEventListener('click', () => {
          const idx = Number(btn.getAttribute('data-epoch-idx'));
          if (!Number.isNaN(idx) && idx !== currentEpochIdx) {
            currentEpochIdx = idx;
            renderView();
          }
        });
      });

    const meshBtn = host!.querySelector<HTMLButtonElement>('[data-gan-mesh]');
    if (meshBtn) {
      meshBtn.addEventListener('click', () => {
        showFaceMesh = !showFaceMesh;
        renderView();
      });
    }

    const nextBtn = host!.querySelector<HTMLButtonElement>('[data-gan-next]');
    if (nextBtn) {
      nextBtn.addEventListener('click', () => {
        currentEpochIdx =
          currentEpochIdx < GAN_EPOCH_STAGES.length - 1
            ? currentEpochIdx + 1
            : 0;
        renderView();
      });
    }
  }

  renderView();
}
