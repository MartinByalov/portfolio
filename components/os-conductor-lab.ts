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
    color: '#f59e0b',
    border: '#fde68a'
  },
  {
    id: 'memory',
    label: 'Памет (RAM)',
    sublabel: 'Заделяне, освобождаване и защита на паметта',
    icon: 'fas fa-memory',
    color: '#3b82f6',
    border: '#bfdbfe'
  },
  {
    id: 'filesystem',
    label: 'Файлова система',
    sublabel: 'Записване, четене, имена и йерархия от папки',
    icon: 'fas fa-folder-tree',
    color: '#10b981',
    border: '#a7f3d0'
  },
  {
    id: 'devices',
    label: 'Драйвери и устройства',
    sublabel: 'Комуникация с периферния хардуер през драйвери',
    icon: 'fas fa-plug',
    color: '#8b5cf6',
    border: '#ddd6fe'
  },
  {
    id: 'ui',
    label: 'Потребителски интерфейс',
    sublabel: 'Графична среда (GUI), прозорци и вход от мишка/клавиатура',
    icon: 'fas fa-display',
    color: '#0284c7',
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
    <section id="${esc(id)}" class="component sbx osc-container" aria-label="${esc(title)}">
      <style>
        .osc-container .sbx-screen-body { flex-direction: column; align-items: stretch; justify-content: center; gap: 16px; padding: 24px; }
        .osc-container .osc-event-text { color: #f8fafc; font-size: 1.05rem; font-weight: 600; line-height: 1.6; }
        .osc-container .osc-event-question { padding: 14px; border-radius: 12px; border: 1px solid rgba(255, 255, 255, 0.14); background: rgba(255, 255, 255, 0.06); color: #f8fafc; font-size: 0.92rem; font-weight: 700; line-height: 1.5; }
        .osc-container .osc-counter { display: flex; align-items: center; gap: 6px; margin-left: auto; font-size: 0.75rem; font-weight: 700; }
        .osc-container .osc-counter strong { padding: 3px 10px; border-radius: 6px; background: #2563eb; color: #ffffff; }
        .osc-container .osc-targets-grid { display: grid; grid-auto-rows: 1fr; gap: 8px; }
        .osc-container .osc-target-btn { justify-content: flex-start; gap: 12px; height: auto; min-height: 56px; padding: 8px 14px; text-align: left; white-space: normal; }
        .osc-container .osc-target-btn i { width: 20px; flex-shrink: 0; font-size: 1.1rem; text-align: center; }
        .osc-container .osc-target-header { display: block; font-size: 0.88rem; font-weight: 700; }
        .osc-container .osc-target-desc { display: block; color: var(--text-muted, #64748b); font-size: 0.76rem; font-weight: 500; line-height: 1.35; }
        .osc-container .osc-target-btn.btn-correct { background: #d4edda; border-color: #28a745; color: #155724; }
        .osc-container .osc-target-btn.btn-wrong { background: #f8d7da; border-color: #dc3545; color: #721c24; animation: oscShake 0.4s ease; }
        @keyframes oscShake { 0%, 100% { transform: translateX(0); } 20%, 60% { transform: translateX(-6px); } 40%, 80% { transform: translateX(6px); } }
      </style>

      <div class="lb-viz-title lb-viz-pill sbx-title">Изберете подсистемата</div>

      <div class="sbx-cols">
        <div class="sbx-screen">
          <div class="sbx-titlebar">
            <span class="sbx-dots"><i></i><i></i><i></i></span>
            <span class="sbx-wintitle">Системна заявка</span>
            <span class="osc-counter">Заявка: <strong><span class="osc-cur-idx">1</span> от ${events.length}</strong></span>
          </div>
          <div class="sbx-screen-body">
            <div class="osc-event-text"></div>
            <div class="osc-event-question"></div>
          </div>
        </div>

        <div class="sbx-panel">
          <div class="sbx-titlebar">
            <span class="sbx-dots"><i></i><i></i><i></i></span>
            <span class="sbx-wintitle">Дялове на операционната система</span>
          </div>
          <div class="sbx-panel-body">
            <div class="osc-targets-grid">
              ${subsystems.map((sub: any) => `
                <button type="button" class="sbx-btn osc-target-btn" data-target="${esc(sub.id)}">
                  <i class="${esc(sub.icon)}" aria-hidden="true"></i>
                  <span>
                    <span class="osc-target-header">${esc(sub.label)}</span>
                    <span class="osc-target-desc">${esc(sub.sublabel)}</span>
                  </span>
                </button>
              `).join('')}
            </div>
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
  const questionEl = root.querySelector<HTMLElement>('.osc-event-question')!;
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
    eventTextEl.textContent = ev.situation;
    questionEl.textContent = ev.question;

    targetBtns.forEach(btn => {
      btn.className = 'sbx-btn osc-target-btn';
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
      questionEl.style.display = 'none';
      targetBtns.forEach(btn => {
        btn.disabled = true;
        btn.className = 'sbx-btn osc-target-btn';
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
