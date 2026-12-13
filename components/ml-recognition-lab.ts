// Grade 8 Lesson 4.2 - Interactive Component 1:
// 3-in-1 Hands-on Machine Learning Playground:
// 1) Quick, Draw! (Interactive HTML5 Drawing Canvas + Live Neural Network)
// 2) CAPTCHA (Interactive 3x3 Image Labeling Grid + Autonomous Car Vision)
// 3) Semantris (Playable Semantic Word Tower + 2D Vector Space Map)

import { esc } from './l42-logic.js';

type ActiveTab = 'quickdraw' | 'captcha' | 'semantris';
type DrawTargetId = 'cat' | 'sun' | 'house';

interface QuickDrawPreset {
  id: DrawTargetId;
  label: string;
  distractors: [string, string];
  strokeGuesses: [string, string, string, string, string];
  strokeScores: [
    [number, number, number],
    [number, number, number],
    [number, number, number],
    [number, number, number],
    [number, number, number]
  ];
}

const QUICKDRAW_PRESETS: Record<DrawTargetId, QuickDrawPreset> = {
  cat: {
    id: 'cat',
    label: 'Котка',
    distractors: ['Куче', 'Лисица'],
    strokeGuesses: [
      'Платното е празно - нарисувайте с мишката или натиснете „Добави щрих“.',
      'Щрих 1 (Кръг): „Виждам окръжност... може би топка или глава (38%)?“',
      'Щрих 2 (Остри уши): „Засичам два триъгълника отгоре - Котка (66%) или Лисица (24%)!“',
      'Щрих 3 (Очи и муцунка): „Симетрията на лицето съвпада с Котка (84%)!“',
      'Щрих 4 (Мустаци): „Знам! Това е Котка (96% увереност)!“'
    ],
    strokeScores: [
      [10, 10, 10],
      [38, 34, 28],
      [66, 24, 10],
      [84, 11, 5],
      [96, 3, 1]
    ]
  },
  sun: {
    id: 'sun',
    label: 'Слънце',
    distractors: ['Часовник', 'Цвете'],
    strokeGuesses: [
      'Платното е празно - нарисувайте с мишката или натиснете „Добави щрих“.',
      'Щрих 1 (Централен кръг): „Виждам кръг... може би Часовник (42%) или Слънце (40%)?“',
      'Щрих 2 (Горни лъчи): „Появяват се радиални линии - Слънце (71%)!“',
      'Щрих 3 (Странични лъчи): „Лъчите обграждат кръга равномерно - Слънце (88%)!“',
      'Щрих 4 (Пълен ореол): „Знам! Това е Слънце (97% увереност)!“'
    ],
    strokeScores: [
      [10, 10, 10],
      [40, 42, 18],
      [71, 16, 13],
      [88, 7, 5],
      [97, 2, 1]
    ]
  },
  house: {
    id: 'house',
    label: 'Къща',
    distractors: ['Кутия', 'Палатка'],
    strokeGuesses: [
      'Платното е празно - нарисувайте с мишката или натиснете „Добави щрих“.',
      'Щрих 1 (Квадратна основа): „Виждам правоъгълник... прилича на Кутия (48%).“',
      'Щрих 2 (Триъгълен покрив): „Триъгълник над квадрата - това е Къща (76%)!“',
      'Щрих 3 (Врата): „Вертикален правоъгълник отдолу потвърждава Къща (89%)!“',
      'Щрих 4 (Прозорец и комин): „Знам! Това е Къща (96% увереност)!“'
    ],
    strokeScores: [
      [10, 10, 10],
      [35, 48, 17],
      [76, 12, 12],
      [89, 7, 4],
      [96, 3, 1]
    ]
  }
};

interface CaptchaTile {
  index: number;
  kind: 'traffic-light' | 'crosswalk' | 'lamp' | 'tree' | 'car' | 'sign';
  label: string;
  isTrafficLight: boolean;
}

const CAPTCHA_TILES: CaptchaTile[] = [
  { index: 0, kind: 'traffic-light', label: 'Светофар (Червен)', isTrafficLight: true },
  { index: 1, kind: 'tree', label: 'Крайпътно дърво', isTrafficLight: false },
  { index: 2, kind: 'lamp', label: 'Улична лампа', isTrafficLight: false },
  { index: 3, kind: 'crosswalk', label: 'Пешеходна пътека', isTrafficLight: false },
  { index: 4, kind: 'traffic-light', label: 'Светофар (Зелен)', isTrafficLight: true },
  { index: 5, kind: 'car', label: 'Автомобил', isTrafficLight: false },
  { index: 6, kind: 'sign', label: 'Пътен знак', isTrafficLight: false },
  { index: 7, kind: 'lamp', label: 'Светеща лампа', isTrafficLight: false },
  { index: 8, kind: 'traffic-light', label: 'Светофар (Жълт)', isTrafficLight: true }
];

interface SemantrisWord {
  id: string;
  word: string;
  cluster: 'space' | 'ocean' | 'music';
  x: number;
  y: number;
}

const SEMANTRIS_TARGETS: SemantrisWord[] = [
  { id: 'space', word: 'КОСМОС', cluster: 'space', x: 95, y: 58 },
  { id: 'ocean', word: 'ОКЕАН', cluster: 'ocean', x: 310, y: 64 },
  { id: 'music', word: 'МУЗИКА', cluster: 'music', x: 205, y: 158 }
];

const SEMANTRIS_PROBES: {
  word: string;
  cluster: 'space' | 'ocean' | 'music';
  x: number;
  y: number;
  similarityToTarget: Record<'space' | 'ocean' | 'music', number>;
}[] = [
  {
    word: 'Орбита',
    cluster: 'space',
    x: 118,
    y: 48,
    similarityToTarget: { space: 95, ocean: 14, music: 11 }
  },
  {
    word: 'Телескоп',
    cluster: 'space',
    x: 74,
    y: 74,
    similarityToTarget: { space: 92, ocean: 18, music: 9 }
  },
  {
    word: 'Корал',
    cluster: 'ocean',
    x: 286,
    y: 52,
    similarityToTarget: { space: 12, ocean: 94, music: 15 }
  },
  {
    word: 'Прилив',
    cluster: 'ocean',
    x: 332,
    y: 80,
    similarityToTarget: { space: 28, ocean: 91, music: 14 }
  },
  {
    word: 'Акорд',
    cluster: 'music',
    x: 182,
    y: 146,
    similarityToTarget: { space: 10, ocean: 13, music: 96 }
  },
  {
    word: 'Мелодия',
    cluster: 'music',
    x: 232,
    y: 168,
    similarityToTarget: { space: 11, ocean: 16, music: 94 }
  }
];

export function render(comp: ComponentData): string {
  const id = comp.id || 'l42-ml-lab';
  const title =
    comp.title ||
    'Обучение на многослойна невронна мрежа: Quick, Draw!, CAPTCHA и Semantris';
  const lead =
    comp.lead ||
    'Изпробвайте трите начина, по които хората обучават невронните мрежи: нарисувайте обект в Quick, Draw!, маркирайте светофарите в CAPTCHA и свържете думите по смисъл в Semantris.';

  return `
    <section id="${esc(id)}" class="component il-card l41-lab-card" data-l42-ml>
      <h3>${esc(title)}</h3>
      <p class="pil-desc">${esc(lead)}</p>
      <div class="l42-ml-host"></div>
    </section>
  `;
}

function buildLiveNeuralSvg(strokeStage: number, preset: QuickDrawPreset): string {
  const s1 = strokeStage >= 1;
  const s2 = strokeStage >= 2;
  const s3 = strokeStage >= 3;
  const s4 = strokeStage >= 4;
  const scores = preset.strokeScores[Math.min(4, strokeStage)];

  return `
    <svg viewBox="0 0 400 175" class="l41-spectrum-svg" role="img" aria-label="Активация на невронната мрежа при рисуване">
      <rect x="4" y="4" width="392" height="167" rx="8" fill="#ffffff" stroke="#e2e8f0" />

      <text x="52" y="22" text-anchor="middle" fill="#475569" font-size="9.5" font-weight="700">1. ПИКСЕЛИ</text>
      <text x="148" y="22" text-anchor="middle" fill="#1e3a8a" font-size="9.5" font-weight="700">2. КОНТУРИ</text>
      <text x="246" y="22" text-anchor="middle" fill="#5b21b6" font-size="9.5" font-weight="700">3. ФОРМИ</text>
      <text x="344" y="22" text-anchor="middle" fill="#14532d" font-size="9.5" font-weight="700">4. ИЗХОД</text>

      <!-- Synapses Layer 1 -> Layer 2 -->
      <line x1="66" y1="54" x2="134" y2="54" stroke="${s1 ? '#2563eb' : '#cbd5e1'}" stroke-width="${s1 ? '2.2' : '1.2'}" />
      <line x1="66" y1="92" x2="134" y2="54" stroke="${s1 ? '#2563eb' : '#cbd5e1'}" stroke-width="${s1 ? '2' : '1.2'}" />
      <line x1="66" y1="92" x2="134" y2="92" stroke="${s2 ? '#2563eb' : '#cbd5e1'}" stroke-width="${s2 ? '2.2' : '1.2'}" />
      <line x1="66" y1="130" x2="134" y2="130" stroke="${s3 ? '#2563eb' : '#cbd5e1'}" stroke-width="${s3 ? '2.2' : '1.2'}" />

      <!-- Synapses Layer 2 -> Layer 3 -->
      <line x1="162" y1="54" x2="232" y2="66" stroke="${s2 ? '#8b5cf6' : '#cbd5e1'}" stroke-width="${s2 ? '2.2' : '1.2'}" />
      <line x1="162" y1="92" x2="232" y2="66" stroke="${s2 ? '#8b5cf6' : '#cbd5e1'}" stroke-width="${s2 ? '2.2' : '1.2'}" />
      <line x1="162" y1="130" x2="232" y2="118" stroke="${s3 ? '#8b5cf6' : '#cbd5e1'}" stroke-width="${s3 ? '2.2' : '1.2'}" />

      <!-- Synapses Layer 3 -> Output -->
      <line x1="260" y1="66" x2="326" y2="66" stroke="${s2 ? '#16a34a' : '#cbd5e1'}" stroke-width="${s3 ? '2.6' : '1.4'}" />
      <line x1="260" y1="118" x2="326" y2="66" stroke="${s4 ? '#16a34a' : '#cbd5e1'}" stroke-width="${s4 ? '2.6' : '1.2'}" />
      <line x1="260" y1="118" x2="326" y2="122" stroke="${s1 && !s3 ? '#f59e0b' : '#cbd5e1'}" stroke-width="1.4" />

      <!-- Input Nodes -->
      <circle cx="52" cy="54" r="13" fill="${s1 ? '#eff6ff' : '#f8fafc'}" stroke="${s1 ? '#2563eb' : '#cbd5e1'}" stroke-width="2" />
      <text x="52" y="58" text-anchor="middle" fill="#1e3a8a" font-size="9" font-weight="700">X1</text>
      <circle cx="52" cy="92" r="13" fill="${s2 ? '#eff6ff' : '#f8fafc'}" stroke="${s2 ? '#2563eb' : '#cbd5e1'}" stroke-width="2" />
      <text x="52" y="96" text-anchor="middle" fill="#1e3a8a" font-size="9" font-weight="700">X2</text>
      <circle cx="52" cy="130" r="13" fill="${s3 ? '#eff6ff' : '#f8fafc'}" stroke="${s3 ? '#2563eb' : '#cbd5e1'}" stroke-width="2" />
      <text x="52" y="134" text-anchor="middle" fill="#1e3a8a" font-size="9" font-weight="700">X3</text>

      <!-- Hidden 1 Nodes (Edges & Angles) -->
      <circle cx="148" cy="54" r="14" fill="${s1 ? '#eff6ff' : '#f8fafc'}" stroke="${s1 ? '#2563eb' : '#cbd5e1'}" stroke-width="2" />
      <text x="148" y="58" text-anchor="middle" fill="#1e3a8a" font-size="8.5" font-weight="700">Кръг</text>
      <circle cx="148" cy="92" r="14" fill="${s2 ? '#eff6ff' : '#f8fafc'}" stroke="${s2 ? '#2563eb' : '#cbd5e1'}" stroke-width="2" />
      <text x="148" y="96" text-anchor="middle" fill="#1e3a8a" font-size="8.5" font-weight="700">Ъгли</text>
      <circle cx="148" cy="130" r="14" fill="${s3 ? '#eff6ff' : '#f8fafc'}" stroke="${s3 ? '#2563eb' : '#cbd5e1'}" stroke-width="2" />
      <text x="148" y="134" text-anchor="middle" fill="#1e3a8a" font-size="8.5" font-weight="700">Линии</text>

      <!-- Hidden 2 Nodes (Deep Composite Features) -->
      <circle cx="246" cy="66" r="15" fill="${s2 ? '#faf5ff' : '#f8fafc'}" stroke="${s2 ? '#8b5cf6' : '#cbd5e1'}" stroke-width="2" />
      <text x="246" y="70" text-anchor="middle" fill="#5b21b6" font-size="8.5" font-weight="700">Силует</text>
      <circle cx="246" cy="118" r="15" fill="${s3 ? '#faf5ff' : '#f8fafc'}" stroke="${s3 ? '#8b5cf6' : '#cbd5e1'}" stroke-width="2" />
      <text x="246" y="122" text-anchor="middle" fill="#5b21b6" font-size="8.5" font-weight="700">Детайл</text>

      <!-- Output Nodes -->
      <circle cx="344" cy="66" r="17" fill="${s3 ? '#f0fdf4' : '#eff6ff'}" stroke="${s3 ? '#16a34a' : '#2563eb'}" stroke-width="2.4" />
      <text x="344" y="70" text-anchor="middle" fill="${s3 ? '#14532d' : '#1e3a8a'}" font-size="10" font-weight="800">${scores[0]}%</text>
      <text x="344" y="94" text-anchor="middle" fill="#1e293b" font-size="9.5" font-weight="700">${esc(preset.label)}</text>

      <circle cx="344" cy="126" r="13" fill="#fffbeb" stroke="#f59e0b" stroke-width="1.8" />
      <text x="344" y="130" text-anchor="middle" fill="#92400e" font-size="9" font-weight="700">${scores[1]}%</text>
      <text x="344" y="150" text-anchor="middle" fill="#64748b" font-size="8.5">${esc(preset.distractors[0])}</text>
    </svg>
  `;
}

function buildCaptchaTileSvg(kind: CaptchaTile['kind']): string {
  if (kind === 'traffic-light') {
    return `
      <svg viewBox="0 0 80 54" aria-hidden="true">
        <rect x="2" y="2" width="76" height="50" rx="6" fill="#e0f2fe" />
        <rect x="37" y="38" width="6" height="14" fill="#475569" />
        <rect x="28" y="6" width="24" height="34" rx="4" fill="#1e293b" />
        <circle cx="40" cy="13" r="4.5" fill="#dc2626" />
        <circle cx="40" cy="23" r="4.5" fill="#f59e0b" />
        <circle cx="40" cy="33" r="4.5" fill="#16a34a" />
      </svg>
    `;
  }
  if (kind === 'lamp') {
    return `
      <svg viewBox="0 0 80 54" aria-hidden="true">
        <rect x="2" y="2" width="76" height="50" rx="6" fill="#f1f5f9" />
        <path d="M 40 48 L 40 16 L 54 16" stroke="#475569" stroke-width="3.5" fill="none" />
        <circle cx="56" cy="20" r="6" fill="#f59e0b" />
      </svg>
    `;
  }
  if (kind === 'crosswalk') {
    return `
      <svg viewBox="0 0 80 54" aria-hidden="true">
        <rect x="2" y="2" width="76" height="50" rx="6" fill="#64748b" />
        <rect x="12" y="10" width="56" height="6" fill="#ffffff" />
        <rect x="12" y="23" width="56" height="6" fill="#ffffff" />
        <rect x="12" y="36" width="56" height="6" fill="#ffffff" />
      </svg>
    `;
  }
  if (kind === 'tree') {
    return `
      <svg viewBox="0 0 80 54" aria-hidden="true">
        <rect x="2" y="2" width="76" height="50" rx="6" fill="#f0fdf4" />
        <rect x="36" y="32" width="8" height="16" fill="#92400e" />
        <circle cx="40" cy="22" r="14" fill="#16a34a" />
      </svg>
    `;
  }
  if (kind === 'car') {
    return `
      <svg viewBox="0 0 80 54" aria-hidden="true">
        <rect x="2" y="2" width="76" height="50" rx="6" fill="#eff6ff" />
        <rect x="16" y="24" width="48" height="14" rx="4" fill="#2563eb" />
        <path d="M 24 24 L 30 14 L 50 14 L 56 24 Z" fill="#93c5fd" />
        <circle cx="26" cy="40" r="5" fill="#1e293b" />
        <circle cx="54" cy="40" r="5" fill="#1e293b" />
      </svg>
    `;
  }
  return `
    <svg viewBox="0 0 80 54" aria-hidden="true">
      <rect x="2" y="2" width="76" height="50" rx="6" fill="#fff7ed" />
      <rect x="38" y="30" width="4" height="18" fill="#475569" />
      <polygon points="40,8 56,32 24,32" fill="#f97316" />
    </svg>
  `;
}

function drawPresetStrokesOnCanvas(
  ctx: CanvasRenderingContext2D,
  targetId: DrawTargetId,
  stage: number
): void {
  ctx.save();
  ctx.strokeStyle = '#1e3a8a';
  ctx.lineWidth = 3.5;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';

  if (targetId === 'cat') {
    if (stage >= 1) {
      // Head circle
      ctx.beginPath();
      ctx.arc(190, 120, 48, 0, Math.PI * 2);
      ctx.stroke();
    }
    if (stage >= 2) {
      // Two triangular ears
      ctx.beginPath();
      ctx.moveTo(148, 92);
      ctx.lineTo(138, 46);
      ctx.lineTo(176, 74);
      ctx.moveTo(204, 74);
      ctx.lineTo(242, 46);
      ctx.lineTo(232, 92);
      ctx.stroke();
    }
    if (stage >= 3) {
      // Eyes and nose triangle
      ctx.beginPath();
      ctx.arc(172, 112, 4, 0, Math.PI * 2);
      ctx.moveTo(212, 112);
      ctx.arc(208, 112, 4, 0, Math.PI * 2);
      ctx.moveTo(184, 126);
      ctx.lineTo(196, 126);
      ctx.lineTo(190, 134);
      ctx.closePath();
      ctx.stroke();
    }
    if (stage >= 4) {
      // Whiskers
      ctx.beginPath();
      ctx.moveTo(160, 128);
      ctx.lineTo(118, 120);
      ctx.moveTo(160, 136);
      ctx.lineTo(116, 140);
      ctx.moveTo(220, 128);
      ctx.lineTo(262, 120);
      ctx.moveTo(220, 136);
      ctx.lineTo(264, 140);
      ctx.stroke();
    }
  } else if (targetId === 'sun') {
    if (stage >= 1) {
      ctx.beginPath();
      ctx.arc(190, 110, 40, 0, Math.PI * 2);
      ctx.stroke();
    }
    if (stage >= 2) {
      ctx.beginPath();
      ctx.moveTo(190, 56);
      ctx.lineTo(190, 28);
      ctx.moveTo(190, 164);
      ctx.lineTo(190, 192);
      ctx.stroke();
    }
    if (stage >= 3) {
      ctx.beginPath();
      ctx.moveTo(136, 110);
      ctx.lineTo(106, 110);
      ctx.moveTo(244, 110);
      ctx.lineTo(274, 110);
      ctx.stroke();
    }
    if (stage >= 4) {
      ctx.beginPath();
      ctx.moveTo(150, 70);
      ctx.lineTo(128, 48);
      ctx.moveTo(230, 70);
      ctx.lineTo(252, 48);
      ctx.moveTo(150, 150);
      ctx.lineTo(128, 172);
      ctx.moveTo(230, 150);
      ctx.lineTo(252, 172);
      ctx.stroke();
    }
  } else {
    // House
    if (stage >= 1) {
      ctx.strokeRect(135, 96, 110, 82);
    }
    if (stage >= 2) {
      ctx.beginPath();
      ctx.moveTo(124, 96);
      ctx.lineTo(190, 42);
      ctx.lineTo(256, 96);
      ctx.closePath();
      ctx.stroke();
    }
    if (stage >= 3) {
      ctx.strokeRect(176, 134, 28, 44);
    }
    if (stage >= 4) {
      ctx.strokeRect(148, 112, 20, 20);
      ctx.strokeRect(212, 112, 20, 20);
    }
  }

  ctx.restore();
}

export function init(comp: ComponentData): void {
  const id = comp.id || 'l42-ml-lab';
  const root = document.getElementById(id);
  if (!root) return;

  const host = root.querySelector<HTMLElement>('.l42-ml-host');
  if (!host) return;

  let activeTab: ActiveTab = 'quickdraw';

  // Tab 1 state (Quick, Draw!)
  let drawTarget: DrawTargetId = 'cat';
  let strokeStage = 2; // Start with 2 strokes visible so the canvas & neural network are immediately alive!
  let userStrokes: { x: number; y: number }[][] = [];

  // Tab 2 state (CAPTCHA)
  const selectedTiles = new Set<number>([0, 4, 8]);

  // Tab 3 state (Semantris)
  let semantrisTargetIdx = 0;
  let activeProbeIdx = 0;

  function renderView() {
    const tabBarHtml = `
      <div class="l42-tabs-3" role="tablist" aria-label="Трите симулатора за машинно обучение">
        <button type="button" role="tab" class="l42-tab-btn ${
          activeTab === 'quickdraw' ? 'is-active' : ''
        }" data-ml-tab="quickdraw" aria-selected="${
      activeTab === 'quickdraw' ? 'true' : 'false'
    }">
          <span class="l41-num-circle">1</span>
          <span>Quick, Draw! (Рисуване)</span>
        </button>
        <button type="button" role="tab" class="l42-tab-btn ${
          activeTab === 'captcha' ? 'is-active' : ''
        }" data-ml-tab="captcha" aria-selected="${
      activeTab === 'captcha' ? 'true' : 'false'
    }">
          <span class="l41-num-circle">2</span>
          <span>CAPTCHA (Етикетиране)</span>
        </button>
        <button type="button" role="tab" class="l42-tab-btn ${
          activeTab === 'semantris' ? 'is-active' : ''
        }" data-ml-tab="semantris" aria-selected="${
      activeTab === 'semantris' ? 'true' : 'false'
    }">
          <span class="l41-num-circle">3</span>
          <span>Semantris (Асоциации)</span>
        </button>
      </div>
    `;

    let workbenchHtml = '';

    if (activeTab === 'quickdraw') {
      const preset = QUICKDRAW_PRESETS[drawTarget];
      const effectiveStage = Math.min(4, strokeStage + userStrokes.length);
      const scores = preset.strokeScores[effectiveStage];
      const guessText = preset.strokeGuesses[effectiveStage];

      workbenchHtml = `
        <div class="l42-workbench">
          <!-- Left Column: Interactive Quick, Draw! Canvas -->
          <div class="l42-pane">
            <div class="l42-pane-head">
              <span>Дъска за рисуване: Нарисувай „${esc(preset.label)}“</span>
              <span class="l42-pane-badge">Щрих ${effectiveStage} / 4</span>
            </div>
            <div class="l42-pane-body">
              <div class="l42-toolbar-row">
                <span class="l41-panel-caption">ЗАДАЧА ЗА РИСУВАНЕ:</span>
                <div class="l42-seg-group" role="group" aria-label="Избор на обект за рисуване">
                  ${(['cat', 'sun', 'house'] as DrawTargetId[])
                    .map(
                      (tId) => `
                      <button type="button" class="l42-seg-btn ${
                        drawTarget === tId ? 'is-active' : ''
                      }" data-draw-target="${tId}">${esc(
                        QUICKDRAW_PRESETS[tId].label
                      )}</button>
                    `
                    )
                    .join('')}
                </div>
              </div>

              <div class="l42-canvas-frame">
                <canvas class="l42-draw-canvas" width="380" height="220" aria-label="Платно за рисуване в Quick, Draw!"></canvas>
              </div>

              <div class="l42-action-bar">
                <button type="button" class="l42-btn is-primary" data-qd-action="next-stroke">
                  + Добави следващ щрих (${effectiveStage}/4)
                </button>
                <button type="button" class="l42-btn" data-qd-action="clear-canvas">
                  Изчисти платното
                </button>
              </div>
            </div>
          </div>

          <!-- Right Column: Live Neural Network Activation & Guesses -->
          <div class="l42-pane">
            <div class="l42-pane-head">
              <span>Невронна мрежа на живо (Разпознаване по слоеве)</span>
              <span class="l42-pane-badge ${
                scores[0] >= 80 ? 'is-green' : 'is-amber'
              }">Увереност: ${scores[0]}%</span>
            </div>
            <div class="l42-pane-body">
              <div class="l41-radar-card-group is-grow">
                ${buildLiveNeuralSvg(effectiveStage, preset)}
              </div>

              <div class="l42-ai-guess-banner ${
                scores[0] >= 85 ? 'is-solved' : ''
              }">
                <strong>Предположение на ИИ в реално време:</strong><br>
                ${esc(guessText)}
              </div>

              <div class="l41-telemetry-bars-stack">
                <div class="l41-telemetry-row">
                  <div class="l41-telemetry-head">
                    <span>1. ${esc(preset.label)} (Целеви обект)</span>
                    <strong>${scores[0]}%</strong>
                  </div>
                  <div class="l41-telemetry-track">
                    <div class="l41-telemetry-fill" data-stage="ani" style="width: ${
                      scores[0]
                    }%;"></div>
                  </div>
                </div>
                <div class="l41-telemetry-row">
                  <div class="l41-telemetry-head">
                    <span>2. ${esc(preset.distractors[0])} (Сходен контур)</span>
                    <strong>${scores[1]}%</strong>
                  </div>
                  <div class="l41-telemetry-track">
                    <div class="l41-telemetry-fill" data-stage="asi" style="width: ${
                      scores[1]
                    }%;"></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      `;
    } else if (activeTab === 'captcha') {
      let truePositives = 0;
      let falsePositives = 0;
      CAPTCHA_TILES.forEach((tile) => {
        if (selectedTiles.has(tile.index)) {
          if (tile.isTrafficLight) truePositives++;
          else falsePositives++;
        }
      });
      const missedLights = 3 - truePositives;
      const isCleanTraining = truePositives === 3 && falsePositives === 0;
      const accuracyPct = Math.max(
        18,
        Math.min(98, 25 + truePositives * 25 - falsePositives * 24)
      );

      workbenchHtml = `
        <div class="l42-workbench">
          <!-- Left Column: Interactive 3x3 CAPTCHA Street Grid -->
          <div class="l42-pane">
            <div class="l42-pane-head">
              <span>Интерактивен CAPTCHA тест (3x3 решетка)</span>
              <span class="l42-pane-badge">Избрани: ${selectedTiles.size} квадратчета</span>
            </div>
            <div class="l42-pane-body">
              <div class="l42-captcha-box">
                <div class="l42-captcha-header">
                  <div>
                    <span>Маркирайте всички квадратчета със:</span>
                    <strong>СВЕТОФАРИ (3 обекта в решетката)</strong>
                  </div>
                  <button type="button" class="l42-btn" data-captcha-reset="true">Нулирай</button>
                </div>
                <div class="l42-captcha-grid" role="group" aria-label="Решетка с 9 улични обекта">
                  ${CAPTCHA_TILES.map((tile) => {
                    const isSel = selectedTiles.has(tile.index);
                    return `
                      <button type="button"
                              class="l42-captcha-tile ${isSel ? 'is-selected' : ''}"
                              data-captcha-tile="${tile.index}"
                              aria-pressed="${isSel ? 'true' : 'false'}">
                        <span class="l42-captcha-check">✓</span>
                        ${buildCaptchaTileSvg(tile.kind)}
                        <span class="l42-captcha-tile-label">${esc(tile.label)}</span>
                      </button>
                    `;
                  }).join('')}
                </div>
              </div>
            </div>
          </div>

          <!-- Right Column: Autonomous Car Computer Vision Result -->
          <div class="l42-pane">
            <div class="l42-pane-head">
              <span>Ефект от твоите етикети върху компютърното зрение</span>
              <span class="l42-pane-badge ${
                isCleanTraining ? 'is-green' : 'is-red'
              }">Точност: ${accuracyPct}%</span>
            </div>
            <div class="l42-pane-body">
              <div class="l41-radar-card-group is-grow">
                <svg viewBox="0 0 400 170" class="l41-spectrum-svg" role="img" aria-label="Камера на автономен автомобил">
                  <rect x="4" y="4" width="392" height="162" rx="8" fill="#f8fafc" stroke="#cbd5e1" />
                  <!-- Road perspective -->
                  <polygon points="150,50 250,50 360,158 40,158" fill="#64748b" />
                  <line x1="200" y1="54" x2="200" y2="154" stroke="#ffffff" stroke-width="3" stroke-dasharray="10 8" />

                  <!-- Traffic Light on left of road -->
                  <rect x="86" y="78" width="6" height="50" fill="#334155" />
                  <rect x="75" y="34" width="28" height="46" rx="4" fill="#1e293b" />
                  <circle cx="89" cy="46" r="5" fill="#dc2626" />
                  <circle cx="89" cy="57" r="5" fill="#f59e0b" />
                  <circle cx="89" cy="68" r="5" fill="#16a34a" />

                  <!-- AI Bounding Box around Traffic Light -->
                  <rect x="68" y="28" width="42" height="58" rx="4" fill="none" stroke="${
                    truePositives >= 2 ? '#16a34a' : '#dc2626'
                  }" stroke-width="2.5" stroke-dasharray="5 3" />
                  <rect x="64" y="12" width="110" height="15" rx="3" fill="${
                    truePositives >= 2 ? '#16a34a' : '#dc2626'
                  }" />
                  <text x="119" y="23" text-anchor="middle" fill="#ffffff" font-size="8.8" font-weight="700">
                    Светофар: ${truePositives}/3 разпознати
                  </text>

                  <!-- Street Lamp on right of road (False positive test!) -->
                  <path d="M 310 130 L 310 48 L 288 48" stroke="#475569" stroke-width="4" fill="none" />
                  <circle cx="286" cy="54" r="8" fill="#f59e0b" />

                  ${
                    falsePositives > 0
                      ? `
                    <rect x="270" y="36" width="52" height="42" rx="4" fill="none" stroke="#dc2626" stroke-width="2.5" />
                    <rect x="236" y="18" width="148" height="16" rx="3" fill="#dc2626" />
                    <text x="310" y="29" text-anchor="middle" fill="#ffffff" font-size="8.5" font-weight="700">
                      ГРЕШКА: Засечен като Светофар!
                    </text>
                  `
                      : `
                    <rect x="252" y="18" width="118" height="15" rx="3" fill="#e2e8f0" />
                    <text x="311" y="29" text-anchor="middle" fill="#334155" font-size="8.5" font-weight="700">
                      Фон: Улична лампа (Игнорирана)
                    </text>
                  `
                  }
                </svg>
              </div>

              <div class="l41-symmetry-duo">
                <div class="l41-duo-card is-can">
                  <div class="l41-duo-title">Положителни етикети (${truePositives}/3 светофара)</div>
                  <p>${
                    missedLights === 0
                      ? 'Маркирахте всички 3 светофара - моделът разпознава сигнала без пропуск.'
                      : `Пропуснахте ${missedLights} светофар(а) - моделът остава недообучен.`
                  }</p>
                </div>
                <div class="l41-duo-card is-cannot">
                  <div class="l41-duo-title">Грешни етикети (${falsePositives} чужди обекта)</div>
                  <p>${
                    falsePositives === 0
                      ? 'Нула фалшиви етикети - автомобилът не бърка уличните лампи със светофар.'
                      : 'Маркирахте чужд обект (лампа/пътека) като светофар - това вкарва пристрастие и грешка в ИИ!'
                  }</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      `;
    } else {
      // Tab 3: Semantris
      const targetWord = SEMANTRIS_TARGETS[semantrisTargetIdx];
      const probe = SEMANTRIS_PROBES[activeProbeIdx];
      const simScore = probe.similarityToTarget[targetWord.cluster];
      const isMatch = probe.cluster === targetWord.cluster;

      const sortedBlocks = [
        { word: targetWord.word, isTarget: true, score: simScore },
        {
          word: 'ПЛАНИНА И ГОРА',
          isTarget: false,
          score: 18
        },
        {
          word: 'КУЛИНАРНА РЕЦЕПТА',
          isTarget: false,
          score: 12
        },
        {
          word: 'СПОРТЕН СТАДИОН',
          isTarget: false,
          score: 15
        }
      ].sort((a, b) => b.score - a.score);

      workbenchHtml = `
        <div class="l42-workbench">
          <!-- Left Column: Playable Semantris Word Tower -->
          <div class="l42-pane">
            <div class="l42-pane-head">
              <span>Кула от думи (Semantris): Изчисти синия блок</span>
              <span class="l42-pane-badge">Цел: ${esc(targetWord.word)}</span>
            </div>
            <div class="l42-pane-body">
              <div class="l42-toolbar-row">
                <span class="l41-panel-caption">СМЕНИ ЦЕЛЕВИЯ БЛОК:</span>
                <div class="l42-seg-group" role="group">
                  ${SEMANTRIS_TARGETS.map(
                    (t, idx) => `
                    <button type="button" class="l42-seg-btn ${
                      idx === semantrisTargetIdx ? 'is-active' : ''
                    }" data-sem-target="${idx}">${esc(t.word)}</button>
                  `
                  ).join('')}
                </div>
              </div>

              <div class="l42-semantris-tower">
                ${sortedBlocks
                  .map(
                    (b, idx) => `
                    <div class="l42-semantris-block ${
                      b.isTarget
                        ? isMatch
                          ? 'is-matched'
                          : 'is-target'
                        : ''
                    }">
                      <span>${idx + 1}. ${esc(b.word)} ${
                      b.isTarget ? '(Целеви блок)' : ''
                    }</span>
                      <strong>Близост с „${esc(probe.word)}“: ${b.score}%</strong>
                    </div>
                  `
                  )
                  .join('')}
              </div>

              <div>
                <span class="l41-panel-caption">ИЗБЕРИ ДУМА-АСОЦИАЦИЯ ЗА ПОДАВАНЕ КЪМ МРЕЖАТА:</span>
                <div class="l42-word-chips" style="margin-top: 6px;">
                  ${SEMANTRIS_PROBES.map(
                    (p, idx) => `
                    <button type="button" class="l42-btn ${
                      idx === activeProbeIdx ? 'is-primary' : ''
                    }" data-sem-probe="${idx}">„${esc(p.word)}“</button>
                  `
                  ).join('')}
                </div>
              </div>
            </div>
          </div>

          <!-- Right Column: 2D Semantic Vector Map -->
          <div class="l42-pane">
            <div class="l42-pane-head">
              <span>Семантично векторно пространство (Близост по смисъл)</span>
              <span class="l42-pane-badge ${
                isMatch ? 'is-green' : 'is-amber'
              }">Съвпадение: ${simScore}%</span>
            </div>
            <div class="l42-pane-body">
              <div class="l41-radar-card-group is-grow">
                <svg viewBox="0 0 400 185" class="l41-spectrum-svg" role="img" aria-label="Семантична векторна карта на думите">
                  <rect x="4" y="4" width="392" height="177" rx="8" fill="#ffffff" stroke="#e2e8f0" />

                  <!-- Cluster Zones -->
                  <circle cx="95" cy="60" r="46" fill="#eff6ff" stroke="#bfdbfe" stroke-dasharray="4 3" />
                  <text x="95" y="24" text-anchor="middle" fill="#1e3a8a" font-size="9" font-weight="700">Клъстер „Космос“</text>

                  <circle cx="310" cy="66" r="46" fill="#f0fdf4" stroke="#bbf7d0" stroke-dasharray="4 3" />
                  <text x="310" y="26" text-anchor="middle" fill="#14532d" font-size="9" font-weight="700">Клъстер „Океан“</text>

                  <circle cx="205" cy="145" r="34" fill="#faf5ff" stroke="#e9d5ff" stroke-dasharray="4 3" />
                  <text x="205" y="106" text-anchor="middle" fill="#5b21b6" font-size="9" font-weight="700">Клъстер „Музика“</text>

                  <!-- Vector Distance Line between Probe and Target -->
                  <line x1="${probe.x}" y1="${probe.y}" x2="${targetWord.x}" y2="${
        targetWord.y
      }" stroke="${isMatch ? '#16a34a' : '#f59e0b'}" stroke-width="2.5" stroke-dasharray="${
        isMatch ? 'none' : '5 3'
      }" />

                  <!-- Target Word Node -->
                  <circle cx="${targetWord.x}" cy="${targetWord.y}" r="10" fill="#2563eb" />
                  <text x="${targetWord.x}" y="${
        targetWord.y + 20
      }" text-anchor="middle" fill="#1e3a8a" font-size="9.5" font-weight="800">${esc(
        targetWord.word
      )}</text>

                  <!-- Chosen Probe Node -->
                  <circle cx="${probe.x}" cy="${probe.y}" r="8" fill="${
        isMatch ? '#16a34a' : '#f97316'
      }" stroke="#ffffff" stroke-width="2" />
                  <text x="${probe.x}" y="${
        probe.y - 11
      }" text-anchor="middle" fill="#1e293b" font-size="9.5" font-weight="800">„${esc(
        probe.word
      )}“</text>
                </svg>
              </div>

              <div class="l42-ai-guess-banner ${isMatch ? 'is-solved' : ''}">
                <strong>${
                  isMatch
                    ? `Точна семантична асоциация (${simScore}%) - Блокът „${esc(
                        targetWord.word
                      )}“ се изчиства!`
                    : `Далечна асоциация (${simScore}%) - Думата „${esc(
                        probe.word
                      )}“ е в друг смислов клъстер.`
                }</strong><br>
                Невронната мрежа в Semantris не брои общите букви, а изчислява колко често двете понятия се срещат в общ контекст в милиарди изречения.
              </div>
            </div>
          </div>
        </div>
      `;
    }

    host!.innerHTML = `
      ${tabBarHtml}
      ${workbenchHtml}
    `;

    // Wire tab switching
    host!.querySelectorAll<HTMLButtonElement>('[data-ml-tab]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const nextTab = btn.getAttribute('data-ml-tab') as ActiveTab;
        if (nextTab && nextTab !== activeTab) {
          activeTab = nextTab;
          renderView();
        }
      });
    });

    // Wire Quick, Draw! canvas & buttons
    if (activeTab === 'quickdraw') {
      const canvas = host!.querySelector<HTMLCanvasElement>('.l42-draw-canvas');
      if (canvas) {
        const ctx = canvas.getContext('2d')!;
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        drawPresetStrokesOnCanvas(ctx, drawTarget, strokeStage);

        // Draw user freehand strokes
        ctx.save();
        ctx.strokeStyle = '#2563eb';
        ctx.lineWidth = 3.5;
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        for (const stroke of userStrokes) {
          if (stroke.length < 2) continue;
          ctx.beginPath();
          ctx.moveTo(stroke[0].x, stroke[0].y);
          for (let i = 1; i < stroke.length; i++) {
            ctx.lineTo(stroke[i].x, stroke[i].y);
          }
          ctx.stroke();
        }
        ctx.restore();

        let drawing = false;
        let currentPath: { x: number; y: number }[] = [];

        const getPos = (e: PointerEvent) => {
          const rect = canvas.getBoundingClientRect();
          const scaleX = canvas.width / rect.width;
          const scaleY = canvas.height / rect.height;
          return {
            x: (e.clientX - rect.left) * scaleX,
            y: (e.clientY - rect.top) * scaleY
          };
        };

        canvas.addEventListener('pointerdown', (e) => {
          drawing = true;
          currentPath = [getPos(e)];
          canvas.setPointerCapture(e.pointerId);
        });

        canvas.addEventListener('pointermove', (e) => {
          if (!drawing) return;
          const pt = getPos(e);
          currentPath.push(pt);
          ctx.save();
          ctx.strokeStyle = '#2563eb';
          ctx.lineWidth = 3.5;
          ctx.lineCap = 'round';
          const prev = currentPath[currentPath.length - 2];
          ctx.beginPath();
          ctx.moveTo(prev.x, prev.y);
          ctx.lineTo(pt.x, pt.y);
          ctx.stroke();
          ctx.restore();
        });

        const finishStroke = () => {
          if (!drawing) return;
          drawing = false;
          if (currentPath.length > 2) {
            userStrokes.push(currentPath);
            renderView();
          }
        };

        canvas.addEventListener('pointerup', finishStroke);
        canvas.addEventListener('pointercancel', finishStroke);
      }

      host!
        .querySelectorAll<HTMLButtonElement>('[data-draw-target]')
        .forEach((btn) => {
          btn.addEventListener('click', () => {
            const nextT = btn.getAttribute('data-draw-target') as DrawTargetId;
            if (nextT && nextT !== drawTarget) {
              drawTarget = nextT;
              strokeStage = 1;
              userStrokes = [];
              renderView();
            }
          });
        });

      host!
        .querySelectorAll<HTMLButtonElement>('[data-qd-action]')
        .forEach((btn) => {
          btn.addEventListener('click', () => {
            const act = btn.getAttribute('data-qd-action');
            if (act === 'next-stroke') {
              strokeStage = strokeStage < 4 ? strokeStage + 1 : 1;
              renderView();
            } else if (act === 'clear-canvas') {
              strokeStage = 0;
              userStrokes = [];
              renderView();
            }
          });
        });
    }

    // Wire CAPTCHA tiles
    if (activeTab === 'captcha') {
      host!
        .querySelectorAll<HTMLButtonElement>('[data-captcha-tile]')
        .forEach((btn) => {
          btn.addEventListener('click', () => {
            const idx = Number(btn.getAttribute('data-captcha-tile'));
            if (selectedTiles.has(idx)) selectedTiles.delete(idx);
            else selectedTiles.add(idx);
            renderView();
          });
        });

      const resetBtn = host!.querySelector<HTMLButtonElement>(
        '[data-captcha-reset]'
      );
      if (resetBtn) {
        resetBtn.addEventListener('click', () => {
          selectedTiles.clear();
          renderView();
        });
      }
    }

    // Wire Semantris controls
    if (activeTab === 'semantris') {
      host!
        .querySelectorAll<HTMLButtonElement>('[data-sem-target]')
        .forEach((btn) => {
          btn.addEventListener('click', () => {
            semantrisTargetIdx = Number(btn.getAttribute('data-sem-target'));
            renderView();
          });
        });

      host!
        .querySelectorAll<HTMLButtonElement>('[data-sem-probe]')
        .forEach((btn) => {
          btn.addEventListener('click', () => {
            activeProbeIdx = Number(btn.getAttribute('data-sem-probe'));
            renderView();
          });
        });
    }
  }

  renderView();
}
