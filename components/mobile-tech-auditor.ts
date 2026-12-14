// Mobile Tech Auditor component (IT 8 Lesson 2.7): Fact vs Myth mobile hardware auditor

function esc(s: unknown) {
  return String(s == null ? '' : s).replace(/[&<>"']/g, ch => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  }[ch as '&' | '<' | '>' | '"' | "'"]));
}

const DEFAULT_CLAIMS = [
  {
    id: 'm2',
    topic: 'Безжичен обхват',
    icon: 'fas fa-id-card',
    color: '#db2777',
    claim: 'NFC технологията предава данни на разстояние до 10 метра, подобно на домашния Wi-Fi.',
    isFact: false
  },
  {
    id: 'm1',
    topic: 'Клетъчни мрежи',
    icon: 'fas fa-tower-cell',
    color: '#059669',
    claim: 'Буквата „G“ в 4G и 5G означава Generation (поколение), а не гигабайти.',
    isFact: true
  },
  {
    id: 'm3',
    topic: 'Мобилен процесор (SoC)',
    icon: 'fas fa-microchip',
    color: '#d97706',
    claim: 'Системата върху чип (SoC) обединява в един силициев кристал основни блокове като CPU и GPU, а при много модели и модема.',
    isFact: true
  },
  {
    id: 'm4',
    topic: 'Сигурност на платформите',
    icon: 'fas fa-shield-halved',
    color: '#2563eb',
    claim: 'Моделът за сигурност Sandbox позволява на всяко приложение свободно да чете данните на останалите програми.',
    isFact: false
  },
  {
    id: 'm5',
    topic: 'Периферна връзка',
    icon: 'fab fa-bluetooth-b',
    color: '#7c3aed',
    claim: 'Bluetooth е създаден за безжична периферия с минимална консумация на батерия, а не за пренос на гигабайти.',
    isFact: true
  }
];

export function render(comp: ComponentData) {
  const id = comp.id || 'mobile-tech-auditor';
  const title = comp.title || '';
  const claims = comp.claims || DEFAULT_CLAIMS;

  return `
    <section id="${esc(id)}" class="component mta-container" aria-label="${esc(title)}">
      <style>
        .mta-container {
          background: #ffffff;
          border: 1px solid #e2e8f0;
          border-radius: 16px;
          padding: 24px;
          margin: 20px 0;
          box-shadow: 0 4px 20px -2px rgba(0, 0, 0, 0.05);
          font-family: inherit;
        }

        .mta-grid {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 16px;
        }

        .mta-card:last-child:nth-child(odd) { grid-column: 1 / -1; }
        @media (max-width: 700px) { .mta-grid { grid-template-columns: 1fr; } }

        .mta-card {
          display: flex;
          flex-direction: column;
          background: #f8fafc;
          border: 1px solid #e2e8f0;
          border-radius: 14px;
          padding: 16px 20px;
          transition: all 0.25s ease;
          position: relative;
        }

        .mta-card.answered-correct {
          background: color-mix(in srgb, #28a745 11%, #ffffff) !important;
          border-color: color-mix(in srgb, #28a745 32%, #ffffff) !important;
        }

        .mta-card.answered-wrong {
          background: color-mix(in srgb, #dc3545 11%, #ffffff) !important;
          border-color: color-mix(in srgb, #dc3545 32%, #ffffff) !important;
        }

        .mta-card.answered-correct .mta-actions,
        .mta-card.answered-wrong .mta-actions {
          display: none;
        }

        .mta-result-badge {
          position: absolute;
          top: 14px;
          right: 16px;
          font-size: 1.45rem;
          line-height: 1;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          user-select: none;
          animation: mtaPop 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275);
        }

        @keyframes mtaPop {
          0% { transform: scale(0.4); opacity: 0; }
          100% { transform: scale(1); opacity: 1; }
        }

        .mta-card-head {
          display: flex;
          align-items: center;
          justify-content: center;
          margin-bottom: 8px;
        }

        .mta-topic-tag {
          font-size: 0.78rem;
          font-weight: 700;
          padding: 3px 10px;
          border-radius: 6px;
          display: inline-flex;
          align-items: center;
          gap: 6px;
          background: #ffffff;
          border: 1px solid #e2e8f0;
          color: #334155;
        }

        .mta-claim-text {
          font-size: 0.96rem;
          font-weight: 600;
          color: #1e293b;
          line-height: 1.45;
          margin-bottom: 14px;
        }

        .mta-actions {
          display: flex;
          margin-top: auto;
          justify-content: center;
          gap: 16px;
        }

        .mta-btn {
          padding: 8px 24px;
          border-radius: 10px;
          font-size: 1.35rem;
          line-height: 1;
          cursor: pointer;
          border: 1px solid #cbd5e1;
          background: #ffffff;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          min-width: 64px;
          transition: all 0.2s ease;
          user-select: none;
        }

        .mta-btn:hover:not(:disabled) {
          border-color: var(--btn-sel-border);
          transform: translateY(-2px) scale(1.06);
          box-shadow: 0 4px 10px rgba(0, 0, 0, 0.08);
        }

        .mta-btn.btn-fact:hover:not(:disabled) {
          border-color: #28a745;
          background: #d4edda;
        }

        .mta-btn.btn-myth:hover:not(:disabled) {
          border-color: #dc3545;
          background: #f8d7da;
        }

        .mta-btn.selected-correct {
          background: #28a745 !important;
          border-color: #28a745 !important;
          box-shadow: 0 0 10px rgba(40, 167, 69, 0.35);
          transform: scale(1.05);
        }

        .mta-btn.selected-wrong {
          background: #dc3545 !important;
          border-color: #dc3545 !important;
          box-shadow: 0 0 10px rgba(220, 53, 69, 0.35);
        }
      </style>

      <div class="lb-viz-title lb-viz-pill">${esc(title)}</div>

      <div class="mta-grid">
        ${claims.map((item: any) => `
          <div class="mta-card" data-id="${esc(item.id)}" data-fact="${item.isFact}">
            <div class="mta-card-head">
              <span class="mta-topic-tag" style="">
                <i class="${esc(item.icon)}" style="color: ${item.color};" aria-hidden="true"></i>
                ${esc(item.topic)}
              </span>
            </div>
            <div class="mta-claim-text">${esc(item.claim)}</div>
            <div class="mta-actions">
              <button type="button" class="mta-btn btn-fact" data-choice="true" title="Да" aria-label="Да">
                👍
              </button>
              <button type="button" class="mta-btn btn-myth" data-choice="false" title="Не" aria-label="Не">
                👎
              </button>
            </div>
          </div>
        `).join('')}
      </div>
    </section>
  `;
}

export function init(comp: ComponentData) {
  const root = document.getElementById(comp.id || 'mobile-tech-auditor');
  if (!root) return;

  const cards = root.querySelectorAll<HTMLElement>('.mta-card');

  cards.forEach(card => {
    const isFact = card.dataset.fact === 'true';
    const btns = card.querySelectorAll<HTMLButtonElement>('.mta-btn');

    btns.forEach(btn => {
      btn.onclick = () => {
        const userChoice = btn.dataset.choice === 'true';
        const isCorrect = userChoice === isFact;

        btns.forEach(b => { b.disabled = true; });

        const head = card.querySelector<HTMLElement>('.mta-card-head');
        const badge = document.createElement('span');

        if (isCorrect) {
          card.classList.add('answered-correct');
          badge.className = 'mta-result-badge correct';
          badge.textContent = '😎';
        } else {
          card.classList.add('answered-wrong');
          badge.className = 'mta-result-badge wrong';
          badge.textContent = '😭';
        }

        if (head) {
          head.appendChild(badge);
        }
      };
    });
  });
}
