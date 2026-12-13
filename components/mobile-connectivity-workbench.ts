// mobile-connectivity-workbench: cellular handover simulation and wireless connectivity standards

function esc(s: unknown) {
  return String(s == null ? '' : s).replace(/[&<>"']/g, function (ch) {
    return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch as '&' | '<' | '>' | '"' | "'"];
  });
}

export function render(comp: ComponentData) {
  const id = comp.id || 'comp-mobile-conn-' + Math.random().toString(36).substr(2, 9);
  const title = comp.title || '';
  const subtitle = comp.subtitle || '';

  const techComparison = [
    { id: 'nfc', name: 'NFC', icon: 'fas fa-id-card', color: '#ec4899', range: 'до 4 см', speed: '424 kbps', power: 'Минимална', use: 'Безконтактни плащания (Google/Apple Pay), бързо сдвояване, карти.' },
    { id: 'bt', name: 'Bluetooth 5.x', icon: 'fab fa-bluetooth-b', color: '#2563eb', range: '10 - 100 м', speed: '2 - 3 Mbps', power: 'Много ниска', use: 'Слушалки, смарт часовници, фитнес гривни и периферия.' },
    { id: 'wifi', name: 'Wi-Fi 6', icon: 'fas fa-wifi', color: '#8b5cf6', range: '30 - 100 м', speed: 'до 9.6 Gbps', power: 'Средна', use: 'Домашни и училищни мрежи, бърз интернет, 4K/8K видео в сгради.' },
    { id: 'cell', name: '5G Мрежа', icon: 'fas fa-tower-cell', color: '#059669', range: '1 - 10+ км', speed: 'до 10 Gbps', power: 'Динамична', use: 'Глобална мобилност навсякъде, HD видеоразговори и IoT.' }
  ];

  return `
    <div id="${esc(id)}" class="mobile-connectivity-workbench-wrapper sbx">
      ${title ? `<div class="lb-viz-title lb-viz-pill sbx-title">${esc(title)}</div>` : ''}
      ${subtitle ? `<p class="sbx-intro">${esc(subtitle)}</p>` : ''}

      <div class="sbx-screen">
        <div class="sbx-titlebar">
          <span class="sbx-dots"><i></i><i></i><i></i></span>
          <span class="sbx-wintitle sbx-mono">КЛЕТЪЧЕН HANDOVER</span>
          <span id="${esc(id)}-handover-status" class="sbx-badge">Клетка А (Активна)</span>
        </div>
        <div class="mcw-body">
          <!-- Cells Visual Map -->
          <div style="position: relative; height: 160px; background: rgba(255,255,255,0.06); border-radius: 10px; border: 1px solid rgba(255,255,255,0.14); overflow: hidden; display: flex; align-items: center; justify-content: space-around; padding: 0 20px;">
            <!-- Tower A -->
            <div id="${esc(id)}-tower-a" style="display: flex; flex-direction: column; align-items: center; z-index: 2; transition: all 0.3s ease;">
              <div style="width: 44px; height: 44px; border-radius: 50%; background: #2563eb; display: flex; align-items: center; justify-content: center; color: #ffffff; font-size: 1.2rem; box-shadow: 0 0 20px rgba(37,99,235,0.6); transition: all 0.3s ease;">
                <i class="fas fa-tower-cell"></i>
              </div>
              <span style="color: #f8fafc; font-size: 0.75rem; font-weight: 700; margin-top: 0.3rem;">Клетка А</span>
              <span id="${esc(id)}-signal-a" style="color: #ffffff; font-size: 0.7rem; font-family: monospace; font-weight: 700;">-65 dBm (95%)</span>
            </div>

            <!-- Handover Midpoint Marker -->
            <div style="position: absolute; top: 15px; bottom: 35px; left: 50%; width: 1px; border-left: 1px dashed rgba(148, 163, 184, 0.35); display: flex; flex-direction: column; align-items: center; justify-content: flex-start; z-index: 1;">
              <span style="font-size: 0.65rem; color: #b3b3b3; font-family: monospace; background: #111111; padding: 0.1rem 0.35rem; border-radius: 4px; border: 1px solid rgba(255,255,255,0.14); white-space: nowrap;">
                Handover праг (-77 dBm)
              </span>
            </div>

            <!-- Tower B -->
            <div id="${esc(id)}-tower-b" style="display: flex; flex-direction: column; align-items: center; z-index: 2; transition: all 0.3s ease;">
              <div style="width: 44px; height: 44px; border-radius: 50%; background: #3a3a3a; display: flex; align-items: center; justify-content: center; color: #b3b3b3; font-size: 1.2rem; transition: all 0.3s ease;">
                <i class="fas fa-tower-cell"></i>
              </div>
              <span style="color: #b3b3b3; font-size: 0.75rem; font-weight: 700; margin-top: 0.3rem;">Клетка Б</span>
              <span id="${esc(id)}-signal-b" style="color: #b3b3b3; font-size: 0.7rem; font-family: monospace; font-weight: 700;">-105 dBm (10%)</span>
            </div>

            <!-- Road Track & Moving Car/Phone -->
            <div style="position: absolute; bottom: 20px; left: 40px; right: 40px; height: 6px; background: rgba(255,255,255,0.14); border-radius: 3px; z-index: 1;">
              <div id="${esc(id)}-moving-car" style="position: absolute; top: -14px; left: 10%; width: 34px; height: 34px; border-radius: 50%; background: #d97706; display: flex; align-items: center; justify-content: center; color: #ffffff; font-size: 0.95rem; box-shadow: 0 0 15px #d97706; transition: left 0.1s linear; transform: translateX(-50%);">
                <i class="fas fa-car"></i>
              </div>
            </div>
          </div>

          <div class="sbx-dark-note">
            <div class="mcw-pos">
              <span>Позиция на автомобила по пътя:</span>
              <span id="${esc(id)}-pos-label" class="sbx-chip">1.0 km (Зона на Кула А)</span>
            </div>
            <input type="range" id="${esc(id)}-car-slider" class="sbx-range mcw-range" min="0" max="100" value="10">
            <button type="button" id="${esc(id)}-btn-drive" class="sbx-btn mcw-drive">Автоматично движение</button>
          </div>
        </div>
      </div>

      <div class="sbx-panel mcw-compare">
        <div class="sbx-titlebar">
          <span class="sbx-dots"><i></i><i></i><i></i></span>
          <span class="sbx-wintitle">Сравнение на безжичните технологии за свързаност</span>
        </div>
        <div class="sbx-panel-body mcw-grid">
          ${techComparison.map(t => `
            <div class="sbx-note mcw-tech" data-tech="${t.id}">
              <div class="mcw-name">${esc(t.name)}</div>
              <div class="mcw-facts"><strong>Обхват:</strong> <span class="mcw-range-value">${esc(t.range)}</span> · <strong>Скорост:</strong> <span class="mcw-speed-value">${esc(t.speed)}</span></div>
              <p>${esc(t.use)}</p>
              <div class="mcw-power">Консумация на ток: <strong>${esc(t.power)}</strong></div>
            </div>
          `).join('')}
        </div>
      </div>
    </div>
  `;
}

export function init(comp: ComponentData) {
  const root = document.getElementById(comp.id);
  if (!root || root.dataset.ready) return;
  root.dataset.ready = '1';

  const slider = root.querySelector<HTMLInputElement>(`[id$="-car-slider"]`);
  const carEl = root.querySelector<HTMLElement>(`[id$="-moving-car"]`);
  const towerA = root.querySelector<HTMLElement>(`[id$="-tower-a"]`);
  const towerB = root.querySelector<HTMLElement>(`[id$="-tower-b"]`);
  const sigA = root.querySelector<HTMLElement>(`[id$="-signal-a"]`);
  const sigB = root.querySelector<HTMLElement>(`[id$="-signal-b"]`);
  const statusEl = root.querySelector<HTMLElement>(`[id$="-handover-status"]`);
  const posLabel = root.querySelector<HTMLElement>(`[id$="-pos-label"]`);
  const btnDrive = root.querySelector<HTMLElement>(`[id$="-btn-drive"]`);

  let driveTimer: any = null;

  let lastPos = 10;

  function updatePosition(pos: any) {
    if (carEl) carEl.style.left = `${pos}%`;
    // the car faces the way it is moving
    if (carEl && pos !== lastPos) carEl.classList.toggle('mcw-back', pos < lastPos);
    lastPos = pos;

    // Calculate signals (Tower A at 15%, Tower B at 85%)
    const distA = Math.abs(pos - 15);
    const distB = Math.abs(pos - 85);

    const strengthA = Math.max(5, Math.min(99, Math.round(100 - distA * 1.3)));
    const strengthB = Math.max(5, Math.min(99, Math.round(100 - distB * 1.3)));

    if (sigA) sigA.textContent = `-${Math.round(52 + distA * 0.7)} dBm (${strengthA}%)`;
    if (sigB) sigB.textContent = `-${Math.round(52 + distB * 0.7)} dBm (${strengthB}%)`;

    const iconBoxA = towerA ? towerA.querySelector('div') : null;
    const iconBoxB = towerB ? towerB.querySelector('div') : null;

    const kmPos = (pos / 10).toFixed(1);

    if (pos < 50) {
      // Connected to A
      if (statusEl) {
        statusEl.textContent = 'Клетка А (Активна)';
        statusEl.style.background = '#2563eb';
      }
      if (posLabel) posLabel.textContent = `${kmPos} km (Обслужва: Кула А)`;
      if (iconBoxA) {
        iconBoxA.style.background = '#2563eb';
        iconBoxA.style.color = '#ffffff';
        iconBoxA.style.boxShadow = '0 0 20px rgba(37,99,235,0.6)';
      }
      if (iconBoxB) {
        iconBoxB.style.background = '#3a3a3a';
        iconBoxB.style.color = '#b3b3b3';
        iconBoxB.style.boxShadow = 'none';
      }
    } else {
      // Connected to B (Handover executed)
      if (statusEl) {
        statusEl.textContent = 'HANDOVER: Клетка Б';
        statusEl.style.background = '#059669';
      }
      if (posLabel) posLabel.textContent = `${kmPos} km (Handover: Кула Б)`;
      if (iconBoxB) {
        iconBoxB.style.background = '#059669';
        iconBoxB.style.color = '#ffffff';
        iconBoxB.style.boxShadow = '0 0 20px rgba(5,150,105,0.6)';
      }
      if (iconBoxA) {
        iconBoxA.style.background = '#3a3a3a';
        iconBoxA.style.color = '#b3b3b3';
        iconBoxA.style.boxShadow = 'none';
      }
    }
  }

  if (slider) {
    slider.addEventListener('input', (e) => {
      const pos = parseInt((e.target as HTMLInputElement).value, 10);
      updatePosition(pos);
    });
  }

  if (btnDrive) {
    btnDrive.addEventListener('click', () => {
      if (driveTimer) {
        clearInterval(driveTimer);
        driveTimer = null;
        btnDrive.textContent = 'Автоматично движение';
        return;
      }

      btnDrive.textContent = 'Спри движението';

      let currentPos = slider ? parseInt(slider.value, 10) : 10;
      let forward = true;

      driveTimer = setInterval(() => {
        if (forward) {
          currentPos += 2;
          if (currentPos >= 90) forward = false;
        } else {
          currentPos -= 2;
          if (currentPos <= 10) forward = true;
        }

        if (slider) slider.value = currentPos as any;
        updatePosition(currentPos);
      }, 70);
    });
  }

  // Initial call
  updatePosition(10);
}
