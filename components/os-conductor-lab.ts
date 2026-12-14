// OS Conductor Lab component (IT 8 Lesson 2.7): route system requests to the right OS core subsystem

function esc(s: unknown) {
  return String(s == null ? '' : s).replace(/[&<>"']/g, ch => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  }[ch as '&' | '<' | '>' | '"' | "'"]));
}

const DEFAULT_SUBSYSTEMS = [
  {
    id: 'cpu',
    label: 'Процеси и CPU',
    sublabel: 'Разпределяне на процесорно време (мултитаскинг)',
    icon: 'fas fa-microchip',
    color: '#d97706',
    border: '#fde68a'
  },
  {
    id: 'memory',
    label: 'Памет (RAM)',
    sublabel: 'Заделяне, освобождаване и защита на паметта',
    icon: 'fas fa-memory',
    color: '#2563eb',
    border: '#bfdbfe'
  },
  {
    id: 'filesystem',
    label: 'Файлова система',
    sublabel: 'Записване, четене, имена и йерархия от папки',
    icon: 'fas fa-folder-tree',
    color: '#059669',
    border: '#a7f3d0'
  },
  {
    id: 'devices',
    label: 'Драйвери и устройства',
    sublabel: 'Комуникация с периферния хардуер през драйвери',
    icon: 'fas fa-plug',
    color: '#7c3aed',
    border: '#ddd6fe'
  },
  {
    id: 'ui',
    label: 'Потребителски интерфейс',
    sublabel: 'Графична среда (GUI), прозорци и вход от мишка/клавиатура',
    icon: 'fas fa-display',
    color: '#0891b2',
    border: '#bae6fd'
  }
];

const DEFAULT_EVENTS = [
  {
    id: 'ev-1',
    situation: 'Включвате нов безжичен USB адаптер за слушалки с микрофон. Системата разпознава модела и подготвя звуковия канал за разговор.',
    question: 'Кой дял на операционната система поема разпознаването и управлението на новосвързаната техника?',
    target: 'devices'
  },
  {
    id: 'ev-2',
    situation: 'Кликвате бутона „Запиши като...“ и избирате име „Referat_IT.docx“ в „Документи“ върху вътрешния SSD диск.',
    question: 'Кой дял на операционната система определя къде и под какво име ще се съхрани документът върху диска?',
    target: 'filesystem'
  },
  {
    id: 'ev-3',
    situation: 'Хващате горната лента на приложение с мишката и го плъзвате до десния ръб на екрана, за да заеме точно половината площ.',
    question: 'Кой дял на операционната система обработва това действие и подрежда изгледа на екрана?',
    target: 'ui'
  },
  {
    id: 'ev-4',
    situation: 'Слушате любима музика, докато играете онлайн игра на цял екран. И двете програми работят едновременно без прекъсване на звука.',
    question: 'Кой дял на операционната система разпределя изчислителните ресурси така, че двете програми да вървят гладко заедно?',
    target: 'cpu'
  },
  {
    id: 'ev-5',
    situation: 'Приключвате работа с голям проект за фотообработка и затваряте приложението. Заеманите досега 3 GB работно пространство стават свободни.',
    question: 'Кой дял на операционната система освобождава заетите адреси за следващите стартирани програми?',
    target: 'memory'
  },
  {
    id: 'ev-6',
    situation: 'Отваряте 15 нови тежки раздела с мултимедия. Браузърът иска от системата още 1.5 GB работно пространство за данни.',
    question: 'Кой дял на операционната система заделя защитено работно пространство за всеки нов раздел?',
    target: 'memory'
  }
];

export function render(comp: ComponentData) {
  const id = comp.id || 'os-conductor-lab';
  const title = comp.title || '';
  const events = comp.events || DEFAULT_EVENTS;
  const subsystems = comp.subsystems || DEFAULT_SUBSYSTEMS;

  return `
    <section id="${esc(id)}" class="component quiz-task osc-container" aria-label="${esc(title)}">
      <style>
        .osc-container .osc-event-card { padding: 16px 20px; margin-bottom: 16px; background: #f2f6f9; border: 1px solid #e2e8f0; border-radius: 12px; }
        .osc-container .osc-event-text { font-size: 1rem; font-weight: 500; line-height: 1.6; color: var(--text-color, #1e293b); }
        .osc-container .osc-targets-grid { display: grid; grid-template-columns: repeat(5, minmax(0, 1fr)); gap: 12px; }
        @media (max-width: 900px) { .osc-container .osc-targets-grid { grid-template-columns: 1fr; } }
        .osc-container .osc-target-btn { display: flex; flex-direction: column; align-items: center; gap: 10px; padding: 18px 10px; background: var(--card-bg, #ffffff); border: 1px solid #e2e8f0; border-radius: 12px; text-align: center; cursor: pointer; }
        .osc-container .osc-target-header { display: flex; flex-direction: column; align-items: center; gap: 12px; font-size: 0.9rem; font-weight: 700; line-height: 1.35; color: var(--text-color, #1e293b); }
        .osc-container .osc-target-header i { display: flex; align-items: center; justify-content: center; width: 56px; height: 56px; border-radius: 12px; background: var(--k); color: #ffffff; font-size: 1.5rem; }
        .osc-container .osc-target-desc { font-size: 0.76rem; line-height: 1.4; color: var(--text-muted, #64748b); }
        .osc-container .osc-target-btn.btn-correct { background: #d4edda; border-color: #28a745; }
        .osc-container .osc-target-btn.btn-wrong { background: #f8d7da; border-color: #dc3545; animation: oscShake 0.4s ease; }
        .osc-container .osc-target-btn.btn-correct :is(.osc-target-header, .osc-target-desc) { color: #155724; }
        .osc-container .osc-target-btn.btn-wrong :is(.osc-target-header, .osc-target-desc) { color: #721c24; }
        @keyframes oscShake { 0%, 100% { transform: translateX(0); } 20%, 60% { transform: translateX(-6px); } 40%, 80% { transform: translateX(6px); } }
        .osc-container .osc-progress-bar { display: flex; align-items: center; justify-content: space-between; margin-top: 20px; }
        .osc-container .osc-progress-stat { font-size: 0.84rem; font-weight: 700; color: var(--text-color, #334155); }
        .osc-container .osc-dots { display: flex; gap: 6px; }
        .osc-container .osc-dot { width: 10px; height: 10px; border-radius: 50%; background: #cbd5e1; }
        .osc-container .osc-dot.current { background: #f17a3e; }
        .osc-container .osc-dot.done { background: #059669; }
      </style>

      <header class="quiz-task-header">
        <h3>${esc(title || 'Изберете подсистемата, която обработва тази заявка')}</h3>
      </header>

      <!-- Play Screen -->
      <div class="osc-play-screen">
        <div class="osc-event-card">
          <div class="osc-event-text"></div>
        </div>
        <div class="osc-targets-grid">
          ${subsystems.map((sub: any) => `
            <button type="button" class="osc-target-btn" data-target="${esc(sub.id)}" style="--k: ${esc(sub.color)};">
              <div class="osc-target-header">
                <i class="${esc(sub.icon)}" aria-hidden="true"></i>
                <span>${esc(sub.label)}</span>
              </div>
              <div class="osc-target-desc">${esc(sub.sublabel)}</div>
            </button>
          `).join('')}
        </div>

        <!-- Bottom Progress Meter -->
        <div class="osc-progress-bar">
          <div class="osc-progress-stat">
            Системна заявка <span class="osc-cur-idx">1</span> от ${events.length}
          </div>
          <div class="osc-dots">
            ${events.map((_: any, i: number) => `<span class="osc-dot ${i === 0 ? 'current' : ''}" data-idx="${i}"></span>`).join('')}
          </div>
        </div>
      </div>
    </section>
  `;
}

export function init(comp: ComponentData) {
  const root = document.getElementById(comp.id || 'os-conductor-lab');
  if (!root) return;

  const events = comp.events || DEFAULT_EVENTS;
  let currentIndex = 0;
  let answeredState = false;
  let autoTimer: any = null;

  const curIdxEl = root.querySelector<HTMLElement>('.osc-cur-idx')!;
  const dots = [...root.querySelectorAll<HTMLElement>('.osc-dot')];
  const eventTextEl = root.querySelector<HTMLElement>('.osc-event-text')!;
  const targetBtns = [...root.querySelectorAll<HTMLButtonElement>('.osc-target-btn')];

  function renderEvent(idx: number) {
    if (autoTimer) {
      clearTimeout(autoTimer);
      autoTimer = null;
    }

    currentIndex = idx;
    answeredState = false;

    (curIdxEl as any).textContent = idx + 1;

    dots.forEach((dot, i) => {
      dot.className = 'osc-dot';
      if (i < idx) dot.classList.add('done');
      if (i === idx) dot.classList.add('current');
    });

    const ev = events[idx];
    eventTextEl.textContent = `${ev.situation} ${ev.question}`;

    targetBtns.forEach(btn => {
      btn.className = 'osc-target-btn';
      btn.disabled = false;
    });
  }

  function handleSelectTarget(chosenId: any, btn: HTMLElement) {
    if (answeredState) return;

    const ev = events[currentIndex];
    const isCorrect = chosenId === ev.target;

    if (isCorrect) {
      answeredState = true;
      targetBtns.forEach(b => { b.disabled = true; });
      btn.classList.add('btn-correct');

      // Auto advance directly after 600ms
      autoTimer = setTimeout(() => {
        advance();
      }, 600);
    } else {
      btn.classList.add('btn-wrong');
      setTimeout(() => btn.classList.remove('btn-wrong'), 500);
    }
  }

  function advance() {
    if (autoTimer) {
      clearTimeout(autoTimer);
      autoTimer = null;
    }

    if (currentIndex + 1 < events.length) {
      renderEvent(currentIndex + 1);
    } else {
      dots.forEach(d => { d.className = 'osc-dot done'; });
      curIdxEl.textContent = events.length;
      eventTextEl.textContent = 'Всички системни заявки са успешно разпределени.';
      targetBtns.forEach(btn => {
        btn.disabled = true;
        btn.className = 'osc-target-btn';
      });
    }
  }

  targetBtns.forEach(btn => {
    btn.onclick = () => {
      const targetId = btn.dataset.target;
      handleSelectTarget(targetId, btn);
    };
  });

  renderEvent(0);
}
