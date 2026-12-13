// mobile-soc-anatomy: explores System-on-a-Chip microarchitecture and workload distribution

function esc(s: unknown) {
  return String(s == null ? '' : s).replace(/[&<>"']/g, function (ch) {
    return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch as '&' | '<' | '>' | '"' | "'"];
  });
}

export function render(comp: ComponentData) {
  const id = comp.id || 'comp-mobile-soc-' + Math.random().toString(36).substr(2, 9);
  const title = comp.title || '';
  const subtitle = comp.subtitle || '';

  const blocks = [
    { id: 'cpu', name: 'CPU (Централен процесор)', short: 'CPU', desc: 'Многоядрен процесор с архитектура big.LITTLE (високопроизводителни ядра за тежки задачи и енергоефективни ядра за фонова работа).', icon: 'fas fa-microchip' },
    { id: 'gpu', name: 'GPU (Графичен ускорител)', short: 'GPU', desc: 'Рендерира 3D графики за мобилни игри, анимации на потребителския интерфейс и обработва видео съдържание с висока честота на опресняване.', icon: 'fas fa-gamepad' },
    { id: 'npu', name: 'NPU / AI Engine (Невронен процесор)', short: 'NPU / AI', desc: 'Специализиран хардуерен блок за невронни мрежи, машинно самообучение, разпознаване на лица, гласова обработка и изчислителна фотография в реално време.', icon: 'fas fa-brain' },
    { id: 'isp', name: 'ISP (Процесор за изображения)', short: 'ISP Камера', desc: 'Обработва суровия оптичен сигнал от сензорите на камерата: премахва шум, коригира цветовете (HDR), фокусира и стабилизира кадрите със светкавична скорост.', icon: 'fas fa-camera' },
    { id: 'modem', name: '5G / 4G Клетъчен модем', short: '5G Модем', desc: 'Преобразува цифровите данни в радиосигнали и обратно, поддържайки високоскоростна връзка с клетъчните кули и сателитите за навигация (GPS).', icon: 'fas fa-tower-cell' },
    { id: 'ram', name: 'LPDDR RAM & Памет контролер', short: 'LPDDR RAM', desc: 'Свръхбърза оперативна памет с ниска консумация на напрежение (Low Power DDR), разположена директно върху или до кристала за максимална пропускателна способност.', icon: 'fas fa-memory' },
    { id: 'security', name: 'Secure Enclave (Защитен чип)', short: 'Сигурност', desc: 'Изолиран криптографски модул за съхранение на биометрични данни (пръстови отпечатъци, Face ID) и ключове за криптиране, недостъпен дори за операционната система.', icon: 'fas fa-shield-halved' },
    { id: 'pmu', name: 'PMU (Контролер на захранването)', short: 'PMU Енергия', desc: 'Динамично регулира напрежението и тактовата честота на всеки блок милиони пъти в секунда за удължаване на живота на батерията. Обикновено е отделен чип до SoC.', icon: 'fas fa-bolt' }
  ];

  const modes = [
    { id: 'photo', name: 'Нощна AI снимка', icon: 'fas fa-camera-retro', activeBlocks: ['isp', 'npu', 'cpu', 'ram', 'pmu'], energy: 'Средна', load: 'ISP 95%, NPU 90%, CPU 40%' },
    { id: 'gaming', name: '3D Игра (60+ FPS)', icon: 'fas fa-gamepad', activeBlocks: ['gpu', 'cpu', 'ram', 'pmu'], energy: 'Висока', load: 'GPU 98%, CPU 85%, RAM 75%' },
    { id: 'call', name: '5G Видеоразговор', icon: 'fas fa-video', activeBlocks: ['modem', 'isp', 'gpu', 'cpu', 'ram'], energy: 'Умерена', load: 'Modem 70%, ISP 60%, CPU 50%' },
    { id: 'idle', name: 'Покой', icon: 'fas fa-moon', activeBlocks: ['cpu', 'pmu', 'security'], energy: 'Минимална', load: 'PMU 5%, Малки ядра CPU 3%' }
  ];

  return `
    <div id="${esc(id)}" class="mobile-soc-anatomy-wrapper sbx">
      ${title ? `<div class="lb-viz-title lb-viz-pill sbx-title">${esc(title)}</div>` : ""}
      ${subtitle ? `<p class="sbx-intro">${esc(subtitle)}</p>` : ""}

      <div class="sbx-label">Симулирай сценарий на натоварване:</div>
      <div class="sbx-modes">
        ${modes.map((m, idx) => `
          <button type="button" class="sbx-btn soc-mode-btn${idx === 0 ? " active" : ""}" data-mode="${m.id}">
            <i class="${m.icon}"></i>
            <span>${esc(m.name)}</span>
          </button>
        `).join("")}
      </div>

      <div class="sbx-cols">
        <div class="sbx-screen">
          <div class="sbx-titlebar">
            <span class="sbx-dots"><i></i><i></i><i></i></span>
            <span class="sbx-wintitle sbx-mono">SYSTEM ON A CHIP (SoC) · 4nm</span>
          </div>
          <div class="sbx-screen-body">
            <div class="sbx-blocks">
              ${blocks.map(b => {
                const isActive = modes[0].activeBlocks.includes(b.id);
                return `
                <div class="sbx-block soc-chip-block${isActive ? " active" : ""}" data-block="${b.id}">
                  <div class="sbx-block-head">
                    <span class="sbx-block-ico"><i class="${b.icon}"></i></span>
                    <span class="sbx-block-name">${esc(b.short)}</span>
                  </div>
                  <div class="sbx-block-state soc-pulse-indicator"><i class="fas fa-bolt"></i> Активен</div>
                </div>`;
              }).join("")}
            </div>
          </div>
        </div>

        <div class="sbx-panel">
          <div class="sbx-titlebar">
            <span class="sbx-dots"><i></i><i></i><i></i></span>
            <span class="sbx-wintitle">Инспекция на компонента</span>
          </div>
          <div class="sbx-panel-body">
            <div id="${esc(id)}-detail-title" class="sbx-detail-title">${esc(blocks[0].name)}</div>
            <p id="${esc(id)}-detail-desc" class="sbx-detail-text">${esc(blocks[0].desc)}</p>
            <div class="sbx-note">
              <div class="sbx-note-label">Енергийна консумация:</div>
              <div id="${esc(id)}-energy-badge" class="sbx-energy" data-level="${modes[0].energy}"><i class="fas fa-bolt"></i> Консумация: ${modes[0].energy}</div>
            </div>
            <div class="sbx-note">
              <div class="sbx-note-label">Текущо натоварване на системата:</div>
              <div id="${esc(id)}-load-info" class="sbx-mono sbx-note-value">${modes[0].load}</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  `;
}

export function init(comp: ComponentData) {
  const root = document.getElementById(comp.id);
  if (!root) return;

  const blocksData: Record<string, any> = {
    cpu: { name: 'CPU (Централен процесор)', desc: 'Многоядрен процесор с архитектура big.LITTLE (високопроизводителни ядра за тежки изчисления и енергоефективни ядра за фонови задачи). Осигурява плавна реакция на системата при минимален разход на енергия.' },
    gpu: { name: 'GPU (Графичен ускорител)', desc: 'Отговаря за изчисляването на милиони триъгълници и шейдъри в реално време при 3D мобилни игри, анимациите на интерфейса и видеообработката с висока резолюция.' },
    npu: { name: 'NPU / AI Engine (Невронен процесор)', desc: 'Специализиран микропроцесорен блок, оптимизиран за матрични изчисления и невронни мрежи. Обработва машинно самообучение на самото устройство (on-device AI), разпознаване на глас и лица без забавяне.' },
    isp: { name: 'ISP (Процесор за изображения)', desc: 'Специализиран сигнален чип за камерата: обработва светкавично оптичните данни, прави многокадрово обединяване (HDR), премахва цветен шум и прилага изчислителна фотография.' },
    modem: { name: '5G / 4G Клетъчен модем', desc: 'Управлява радиочестотните приемо-предаватели, агрегира честотни ленти за гигабитови скорости на сваляне и поддържа връзка с базовите станции и GPS сателитите.' },
    ram: { name: 'LPDDR RAM Контролер', desc: 'Енергоспестяваща оперативна памет (Low Power DDR), осигуряваща скоростен обмен на данни между процесора, графиката и невронния блок.' },
    security: { name: 'Secure Enclave (Защитен копроцесор)', desc: 'Хардуерно изолиран защитен сейф за криптиране на личните данни, съхранение на биометричните образци (пръстов отпечатък, Face ID). Данните на банковите карти за безконтактни плащания се пазят в отделен чип (Secure Element).' },
    pmu: { name: 'PMU (Управление на захранването)', desc: 'Интелигентен микроконтролер, който измерва температурата на кристала и подава ток само към активните модули за максимална издръжливост на батерията. Обикновено е отделен чип до SoC.' }
  };

  const modesData: Record<string, any> = {
    photo: { active: ['isp', 'npu', 'cpu', 'ram', 'pmu'], energy: 'Средна', load: 'ISP 95%, NPU 90%, CPU 40%' },
    gaming: { active: ['gpu', 'cpu', 'ram', 'pmu'], energy: 'Висока', load: 'GPU 98%, CPU 85%, RAM 75%' },
    call: { active: ['modem', 'isp', 'gpu', 'cpu', 'ram'], energy: 'Умерена', load: 'Modem 70%, ISP 60%, CPU 50%' },
    idle: { active: ['cpu', 'pmu', 'security'], energy: 'Минимална', load: 'PMU 5%, Малки ядра CPU 3%' }
  };

  const modeButtons = root.querySelectorAll<HTMLElement>('.soc-mode-btn');
  const chipBlocks = root.querySelectorAll<HTMLElement>('.soc-chip-block');
  const titleEl = root.querySelector<HTMLElement>(`[id$="-detail-title"]`);
  const descEl = root.querySelector<HTMLElement>(`[id$="-detail-desc"]`);
  const loadEl = root.querySelector<HTMLElement>(`[id$="-load-info"]`);
  const energyBadge = root.querySelector<HTMLElement>(`[id$="-energy-badge"]`);

  function setBlockDetail(blockId: any) {
    const info = blocksData[blockId];
    if (info && titleEl && descEl) {
      titleEl.textContent = info.name;
      descEl.textContent = info.desc;
    }
  }

  function setMode(modeId: any) {
    const mode = modesData[modeId];
    if (!mode) return;

    modeButtons.forEach(btn => {
      btn.classList.toggle("active", btn.getAttribute("data-mode") === modeId);
    });

    chipBlocks.forEach(blk => {
      blk.classList.toggle("active", mode.active.includes(blk.getAttribute("data-block")));
    });

    if (loadEl) loadEl.textContent = mode.load;
    if (energyBadge) {
      energyBadge.setAttribute("data-level", mode.energy);
      energyBadge.innerHTML = '<i class="fas fa-bolt"></i> Консумация: ' + mode.energy;
    }
  }

  modeButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const mId = btn.getAttribute('data-mode');
      setMode(mId);
    });
  });

  chipBlocks.forEach(blk => {
    blk.addEventListener('click', () => {
      const bId = blk.getAttribute('data-block');
      setBlockDetail(bId);
    });
  });

  setMode('photo');
}
