// System Triad Simulator component (IT 8 Lesson 2.7 sequential circuit simulator)

function esc(s: unknown) {
  return String(s == null ? '' : s).replace(/[&<>"']/g, ch => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  }[ch as '&' | '<' | '>' | '"' | "'"]));
}

export function render(comp: ComponentData) {
  const id = comp.id || 'system-triad-simulator';
  const title = comp.title || '';
  const scenarios = comp.scenarios || [];

  return `
    <section id="${esc(id)}" class="component sbx sts-card" aria-label="${esc(title)}">
      <style>
        .sts-card .sts-cand-group { transition: opacity 0.3s ease; }
        .sts-card .sts-cand-group.locked { opacity: 0.45; pointer-events: none; }
        .sts-card .sts-cand-group .sbx-label { display: flex; align-items: center; gap: 8px; text-align: left; font-size: 0.88rem; }
        .sts-card .sts-candidates-section { display: flex; flex: 1; flex-direction: column; justify-content: space-between; gap: 16px; }
        .sts-card .sts-cand-btns { display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px; }
        .sts-card .sts-cand-btn { height: 56px; padding: 0 8px; white-space: normal; line-height: 1.25; font-size: 0.8rem; }
        .sts-card .sts-cand-btn.btn-correct { background: #059669; border-color: #059669; color: #ffffff; }
        .sts-card .sts-cand-btn.btn-incorrect { background: #dc2626; border-color: #dc2626; color: #ffffff; animation: stsShake 0.3s ease; }
        @keyframes stsShake { 0%, 100% { transform: translateX(0); } 20%, 60% { transform: translateX(-6px); } 40%, 80% { transform: translateX(6px); } }
        .sts-card .sts-counter { display: flex; align-items: center; gap: 6px; margin-left: auto; font-size: 0.75rem; font-weight: 700; }
        .sts-card .sts-counter strong { padding: 3px 10px; background: #2563eb; color: #ffffff; border-radius: 6px; }
        .sts-card .sts-screen-body { flex-direction: column; align-items: stretch; gap: 12px; padding: 20px; }
        .sts-card .sts-socket { display: flex; flex: 1; flex-direction: column; justify-content: center; gap: 8px; min-height: 72px; padding: 12px 16px; box-sizing: border-box; border: 1px solid rgba(255, 255, 255, 0.14); border-radius: 12px; background: rgba(255, 255, 255, 0.04); color: #f8fafc; }
        .sts-card .sts-socket-filled { background: #2a2a2a; border-color: #e2e8f0; }
        .sts-card .sts-socket-type { display: flex; align-items: center; gap: 8px; color: rgba(248, 250, 252, 0.7); font-size: 0.75rem; font-weight: 700; text-transform: uppercase; }
        .sts-card .sts-socket-val { display: flex; align-items: center; gap: 8px; font-size: 0.95rem; font-weight: 700; }
        .sts-card .sts-signal-line { height: 6px; overflow: hidden; background: rgba(255, 255, 255, 0.12); border-radius: 12px; }
        .sts-card .sts-signal-pulse { width: 0%; height: 100%; background: #ffffff; transition: width 0.8s ease; }
        .sts-card .sts-sim-feedback { display: none; margin-top: 16px; padding: 16px; border-radius: 12px; font-size: 0.88rem; line-height: 1.5; }
        .sts-card .sts-sim-feedback.success { display: block; background: #d4edda; border: 1px solid #28a745; color: #155724; }
        .sts-card .sts-sim-feedback.error { display: block; background: #f8d7da; border: 1px solid #dc3545; color: #721c24; }
      </style>

      <div class="lb-viz-title lb-viz-pill sbx-title">Сглобете триадата</div>

      <div class="sbx-cols">
        <div class="sbx-screen">
          <div class="sbx-titlebar">
            <span class="sbx-dots"><i></i><i></i><i></i></span>
            <span class="sbx-wintitle">Триада</span>
            <span class="sts-counter">Казус: <strong><span class="sts-cur-sc-num">1</span> от ${scenarios.length}</strong></span>
          </div>
          <div class="sbx-screen-body sts-screen-body">
            <div class="sts-socket sts-socket-hw" data-type="hardware">
              <div class="sts-socket-type"><i class="fas fa-microchip" aria-hidden="true"></i> 1. Хардуер</div>
              <div class="sts-socket-val">Изберете...</div>
            </div>
            <div class="sts-socket sts-socket-sw" data-type="software">
              <div class="sts-socket-type"><i class="fas fa-code" aria-hidden="true"></i> 2. Софтуер</div>
              <div class="sts-socket-val">Изберете...</div>
            </div>
            <div class="sts-socket sts-socket-data" data-type="data">
              <div class="sts-socket-type"><i class="fas fa-database" aria-hidden="true"></i> 3. Данни</div>
              <div class="sts-socket-val">Изберете...</div>
            </div>
            <div class="sts-signal-line">
              <div class="sts-signal-pulse"></div>
            </div>
          </div>
        </div>

        <div class="sbx-panel">
          <div class="sbx-titlebar">
            <span class="sbx-dots"><i></i><i></i><i></i></span>
            <span class="sbx-wintitle">Избор на компоненти</span>
          </div>
          <div class="sbx-panel-body">
            <div class="sts-candidates-section"></div>
          </div>
        </div>
      </div>

      <div class="sts-sim-feedback"></div>
    </section>
  `;
}

export function init(comp: ComponentData) {
  const root = document.getElementById(comp.id || 'system-triad-simulator')!;
  if (!root) return;

  const scenarios = comp.scenarios || [];
  let activeScenarioIndex = 0;
  let currentStep = 1;
  let selections: Record<string, any> = { hardware: null, software: null, data: null };

  const curNumEl = root.querySelector<HTMLElement>('.sts-cur-sc-num')!;
  const candSection = root.querySelector<HTMLElement>('.sts-candidates-section')!;
  const feedbackEl = root.querySelector<HTMLElement>('.sts-sim-feedback')!;
  const pulseEl = root.querySelector<HTMLElement>('.sts-signal-pulse')!;

  const sockets: Record<string, HTMLElement> = {
    hardware: root.querySelector<HTMLElement>('.sts-socket-hw')!,
    software: root.querySelector<HTMLElement>('.sts-socket-sw')!,
    data: root.querySelector<HTMLElement>('.sts-socket-data')!
  };

  function updateSockets() {
    ['hardware', 'software', 'data'].forEach(cat => {
      const sock = sockets[cat];
      const val = selections[cat];
      const valEl = sock.querySelector<HTMLElement>('.sts-socket-val')!;

      if (val) {
        sock.classList.add('sts-socket-filled');
        valEl.innerHTML = `<i class="${esc(val.icon)}" aria-hidden="true"></i> ${esc(val.text)}`;
      } else {
        sock.classList.remove('sts-socket-filled');
        valEl.textContent = 'Изберете...';
      }
    });
  }

  function loadScenario(idx: number) {
    activeScenarioIndex = idx;
    currentStep = 1;
    selections = { hardware: null, software: null, data: null };

    const sc = scenarios[idx];
    if (!sc) return;

    (curNumEl as any).textContent = idx + 1;

    feedbackEl.className = 'sts-sim-feedback';
    feedbackEl.style.display = 'none';
    pulseEl.style.width = '0%';
    pulseEl.classList.remove('sts-pulse-active');

    updateSockets();

    const categories = [
      { key: 'hardware', step: 1, label: '1. Изберете Хардуерен компонент', icon: 'fas fa-microchip' },
      { key: 'software', step: 2, label: '2. Изберете Софтуерен компонент', icon: 'fas fa-code' },
      { key: 'data', step: 3, label: '3. Изберете Данни', icon: 'fas fa-database' }
    ];

    function shuffleOptions(items: any) {
      const list = [...items];
      for (let i = list.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [list[i], list[j]] = [list[j], list[i]];
      }
      return list;
    }

    let html = '';
    categories.forEach(cat => {
      const opts = shuffleOptions(sc.options?.[cat.key] || []);
      const isLocked = cat.step > currentStep;

      html += `
        <div class="sts-cand-group sts-cand-group-${cat.key} ${isLocked ? 'locked' : 'unlocked'}" data-key="${cat.key}" data-step="${cat.step}">
          <div class="sbx-label">
            <i class="${cat.icon}" aria-hidden="true"></i> ${esc(cat.label)}
          </div>
          <div class="sts-cand-btns">
            ${opts.map(opt => `
              <button type="button" class="sbx-btn sts-cand-btn" data-cat="${cat.key}" data-step="${cat.step}" data-id="${esc(opt.id)}" data-correct="${opt.correct}">
                <i class="${esc(opt.icon || 'fas fa-cube')}" aria-hidden="true"></i>
                <span>${esc(opt.text)}</span>
              </button>
            `).join('')}
          </div>
        </div>
      `;
    });

    candSection.innerHTML = html;

    candSection.querySelectorAll<HTMLElement>('.sts-cand-btn').forEach(btn => {
      btn.onclick = () => {
        const step = parseInt(btn.dataset.step!, 10);
        const cat = btn.dataset.cat;
        const isCorrect = btn.dataset.correct === 'true';

        if (step !== currentStep) return;

        if (!isCorrect) {
          btn.classList.add('btn-incorrect');
          setTimeout(() => btn.classList.remove('btn-incorrect'), 600);

          feedbackEl.className = 'sts-sim-feedback error';
          feedbackEl.innerHTML = `<i class="fas fa-triangle-exclamation" aria-hidden="true"></i> Този компонент не е подходящ за поставения казус. Опитайте друга опция.`;
          return;
        }

        btn.classList.add('btn-correct');
        const btnText = btn.querySelector('span')!.textContent;
        const btnIcon = btn.querySelector('i')!.className;

        selections[cat!] = { text: btnText, icon: btnIcon };
        updateSockets();

        feedbackEl.className = 'sts-sim-feedback';
        feedbackEl.style.display = 'none';

        if (currentStep === 1) {
          pulseEl.style.width = '33.3%';
          currentStep = 2;
          unlockStep('software');
        } else if (currentStep === 2) {
          pulseEl.style.width = '66.6%';
          currentStep = 3;
          unlockStep('data');
        } else if (currentStep === 3) {
          pulseEl.style.width = '100%';
          pulseEl.classList.add('sts-pulse-active');

          feedbackEl.className = 'sts-sim-feedback success';
          const hasNext = activeScenarioIndex + 1 < scenarios.length;

          feedbackEl.innerHTML = `
            <div style="font-weight: 700; margin-bottom: 6px; font-size: 0.95rem;">
              <i class="fas fa-circle-check" aria-hidden="true"></i> Триадната верига е успешно сглобена!
            </div>
            <div>${esc(sc.explanation)}</div>
            ${hasNext ? `
              <div style="margin-top: 10px; font-size: 0.84rem; font-weight: 600; display: flex; align-items: center; gap: 8px;">
                <i class="fas fa-spinner fa-spin" aria-hidden="true"></i> Преминаване към Казус ${activeScenarioIndex + 2}...
              </div>
            ` : `
              <div style="margin-top: 12px; font-weight: 700; font-size: 0.95rem;">
                <i class="fas fa-trophy" aria-hidden="true"></i> Отлично! Успешно сглобихте всички триадни вериги!
              </div>
            `}
          `;

          if (hasNext) {
            setTimeout(() => {
              if (root.contains(feedbackEl)) {
                loadScenario(activeScenarioIndex + 1);
              }
            }, 2000);
          }
        }
      };
    });
  }

  function unlockStep(catKey: any) {
    const groupEl = candSection.querySelector<HTMLElement>(`.sts-cand-group-${catKey}`);
    if (groupEl) {
      groupEl.classList.remove('locked');
      groupEl.classList.add('unlocked');
    }
  }

  if (scenarios.length > 0) {
    loadScenario(0);
  }
}
