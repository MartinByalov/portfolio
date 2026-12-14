// Peripheral Workbench component (IT 8 Lesson 2.7): connect peripherals to ports and classify roles

function esc(s: unknown) {
  return String(s == null ? '' : s).replace(/[&<>"']/g, ch => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  }[ch as '&' | '<' | '>' | '"' | "'"]));
}

const DEFAULT_DEVICES = [
  {
    id: 'monitor',
    name: '4K Монитор',
    icon: 'fas fa-desktop',
    category: 'output',
    categoryLabel: 'Изходно',
    port: 'hdmi',
    portLabel: 'HDMI'
  },
  {
    id: 'ssd',
    name: 'Външен SSD диск',
    icon: 'fas fa-hard-drive',
    category: 'bidirectional',
    categoryLabel: 'Двупосочно',
    port: 'usb',
    portLabel: 'USB'
  },
  {
    id: 'mouse',
    name: 'Оптична мишка',
    icon: 'fas fa-mouse',
    category: 'input',
    categoryLabel: 'Входно',
    port: 'usb',
    portLabel: 'USB'
  },
  {
    id: 'speakers',
    name: 'Стерео тонколони',
    icon: 'fas fa-volume-high',
    category: 'output',
    categoryLabel: 'Изходно',
    port: 'audio',
    portLabel: 'Audio Jack (3.5 mm)'
  },
  {
    id: 'mic',
    name: 'Студиен микрофон',
    icon: 'fas fa-microphone',
    category: 'input',
    categoryLabel: 'Входно',
    port: 'usb',
    portLabel: 'USB'
  },
  {
    id: 'mfp',
    name: 'Принтер и скенер',
    icon: 'fas fa-print',
    category: 'bidirectional',
    categoryLabel: 'Двупосочно',
    port: 'usb',
    portLabel: 'USB'
  }
];

export function render(comp: ComponentData) {
  const id = comp.id || 'peripheral-workbench';
  const title = comp.title || '';
  const devices = comp.devices || DEFAULT_DEVICES;

  return `
    <section id="${esc(id)}" class="component pwb-container" aria-label="${esc(title)}">
      <style>
        .pwb-container {
          background: #ffffff;
          border: 1px solid #e2e8f0;
          border-radius: 16px;
          padding: 24px;
          margin: 20px 0;
          box-shadow: 0 4px 20px -2px rgba(0, 0, 0, 0.05);
          font-family: inherit;
        }

        .pwb-header {
          text-align: center;
          margin-bottom: 22px;
        }


        /* Devices Grid */
        .pwb-devices-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
          gap: 16px;
        }

        .pwb-device-card {
          background: #f8fafc;
          border: 1px solid #e2e8f0;
          border-radius: 12px;
          padding: 16px;
          transition: all 0.25s ease;
          display: flex;
          flex-direction: column;
          gap: 12px;
        }

        .pwb-device-card.connected {
          background: color-mix(in srgb, #28a745 11%, #ffffff);
          border-color: color-mix(in srgb, #28a745 32%, #ffffff);
        }

        .pwb-device-head {
          display: flex;
          align-items: center;
          justify-content: space-between;
        }

        .pwb-device-name {
          font-weight: 700;
          font-size: 0.95rem;
          color: #1e293b;
          display: flex;
          align-items: center;
          gap: 8px;
        }

        .pwb-device-status-badge {
          font-size: 0.72rem;
          font-weight: 700;
          padding: 3px 8px;
          border-radius: 6px;
          background: #e2e8f0;
          color: #64748b;
        }

        .pwb-device-card.connected .pwb-device-status-badge {
          background: #d4edda;
          color: #155724;
        }

        .pwb-step-label {
          font-size: 0.76rem;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 0.5px;
          color: #475569;
          margin-bottom: 6px;
        }

        .pwb-btn-row {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 4px;
        }

        .pwb-cat-btns {
          grid-template-columns: repeat(3, 1fr);
        }

        .pwb-select-btn {
          height: 40px;
          background: #ffffff;
          border: 2px solid #d3d8df;
          border-radius: 12px;
          padding: 0 2px;
          font-size: 0.70rem;
          font-weight: 600;
          color: #555555;
          cursor: pointer;
          transition: color 0.2s, border-color 0.2s;
          text-align: center;
          white-space: nowrap;
          letter-spacing: -0.2px;
        }

        .pwb-select-btn:hover:not(:disabled) { border-color: #f17a3e; color: #f17a3e; }
        .pwb-select-btn.active,
        .pwb-select-btn.active:hover:not(:disabled) { background: #111111; border-color: #111111; color: #ffffff; }

        .pwb-select-btn.correct {
          background: #d4edda !important;
          border-color: #28a745 !important;
          color: #155724 !important;
        }

        .pwb-select-btn.wrong {
          background: #f8d7da !important;
          border-color: #dc3545 !important;
          color: #721c24 !important;
          animation: pwbShake 0.3s ease;
        }

        @keyframes pwbShake {
          0%, 100% { transform: translateX(0); }
          20%, 60% { transform: translateX(-4px); }
          40%, 80% { transform: translateX(4px); }
        }

        /* Final Summary Banner */
        .pwb-summary-banner {
          margin-top: 20px;
          background: #d4edda;
          border: 2px solid #28a745;
          border-radius: 12px;
          padding: 14px 18px;
          text-align: center;
          font-size: 0.92rem;
          font-weight: 700;
          color: #155724;
          display: none;
        }
      </style>

      <div class="pwb-header">
        <div class="lb-viz-title lb-viz-pill">${esc(title)}</div>
      </div>

      <!-- Devices Grid -->
      <div class="pwb-devices-grid">
        ${devices.map((d: any) => `
          <div class="pwb-device-card" data-id="${esc(d.id)}" data-cat="${esc(d.category)}" data-port="${esc(d.port)}">
            <div class="pwb-device-head">
              <span class="pwb-device-name">
                <i class="${esc(d.icon)}" style="color: #2563eb;" aria-hidden="true"></i>
                ${esc(d.name)}
              </span>
              <span class="pwb-device-status-badge">Неактивно</span>
            </div>

            <div>
              <div class="pwb-step-label">1. Роля на устройството:</div>
              <div class="pwb-btn-row pwb-cat-btns">
                <button type="button" class="pwb-select-btn" data-val="input">Входно</button>
                <button type="button" class="pwb-select-btn" data-val="output">Изходно</button>
                <button type="button" class="pwb-select-btn" data-val="bidirectional">Двупосочно</button>
              </div>
            </div>

            <div>
              <div class="pwb-step-label">2. Порт за свързване:</div>
              <div class="pwb-btn-row pwb-port-btns">
                <button type="button" class="pwb-select-btn" data-val="usb">USB</button>
                <button type="button" class="pwb-select-btn" data-val="hdmi">HDMI</button>
                <button type="button" class="pwb-select-btn" data-val="lan">LAN (RJ-45)</button>
                <button type="button" class="pwb-select-btn" data-val="audio">Audio Jack</button>
              </div>
            </div>
          </div>
        `).join('')}
      </div>

      <div class="pwb-summary-banner">
        <i class="fas fa-circle-check" aria-hidden="true"></i>
        Отлично! Всички периферни устройства са правилно класифицирани и свързани към работната станция!
      </div>
    </section>
  `;
}

export function init(comp: ComponentData) {
  const root = document.getElementById(comp.id || 'peripheral-workbench');
  if (!root) return;

  const cards = root.querySelectorAll<HTMLElement>('.pwb-device-card');
  const summaryBanner = root.querySelector<HTMLElement>('.pwb-summary-banner');

  let connectedCount = 0;

  cards.forEach(card => {
    const trueCat = card.dataset.cat;
    const truePort = card.dataset.port;

    let selectedCat: any = null;
    let selectedPort: any = null;

    const catBtns = card.querySelectorAll<HTMLButtonElement>('.pwb-cat-btns .pwb-select-btn');
    const portBtns = card.querySelectorAll<HTMLButtonElement>('.pwb-port-btns .pwb-select-btn');
    const badge = card.querySelector<HTMLElement>('.pwb-device-status-badge')!;

    function checkCompletion() {
      if (!selectedCat || !selectedPort) return;

      const isCatCorrect = selectedCat === trueCat;
      const isPortCorrect = selectedPort === truePort;

      if (isCatCorrect && isPortCorrect) {
        card.classList.add('connected');
        badge.textContent = 'Свързано';

        catBtns.forEach(b => {
          b.disabled = true;
          if (b.dataset.val === trueCat) b.classList.add('correct');
        });

        portBtns.forEach(b => {
          b.disabled = true;
          if (b.dataset.val === truePort) b.classList.add('correct');
        });

        connectedCount++;
        if (connectedCount === cards.length && summaryBanner) {
          summaryBanner.style.display = 'block';
        }
      } else {
        if (!isCatCorrect) {
          const clickedCatBtn = card.querySelector<HTMLElement>(`.pwb-cat-btns .pwb-select-btn[data-val="${selectedCat}"]`);
          if (clickedCatBtn) {
            clickedCatBtn.classList.add('wrong');
            setTimeout(() => {
              clickedCatBtn.classList.remove('wrong', 'active');
              selectedCat = null;
            }, 600);
          }
        }
        if (!isPortCorrect) {
          const clickedPortBtn = card.querySelector<HTMLElement>(`.pwb-port-btns .pwb-select-btn[data-val="${selectedPort}"]`);
          if (clickedPortBtn) {
            clickedPortBtn.classList.add('wrong');
            setTimeout(() => {
              clickedPortBtn.classList.remove('wrong', 'active');
              selectedPort = null;
            }, 600);
          }
        }
      }
    }

    catBtns.forEach(btn => {
      btn.onclick = () => {
        catBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        selectedCat = btn.dataset.val;
        checkCompletion();
      };
    });

    portBtns.forEach(btn => {
      btn.onclick = () => {
        portBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        selectedPort = btn.dataset.val;
        checkCompletion();
      };
    });
  });
}
