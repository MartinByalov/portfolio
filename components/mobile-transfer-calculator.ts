// mobile-transfer-calculator: transfer speed calculator and interface benchmark visualizer

function esc(s: unknown) {
  return String(s == null ? '' : s).replace(/[&<>"']/g, function (ch) {
    return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch as '&' | '<' | '>' | '"' | "'"];
  });
}

export function render(comp: ComponentData) {
  const id = comp.id || 'comp-transfer-calc-' + Math.random().toString(36).substr(2, 9);
  const title = comp.title || '';
  const subtitle = comp.subtitle || '';

  const filePresets = [
    { label: 'Снимка с висока резолюция', sizeMB: 5, desc: '5 MB' },
    { label: '4K Видеоклип (10 минути)', sizeMB: 12000, desc: '12 GB (12 000 MB)' },
    { label: 'Учебна презентация с видео', sizeMB: 45, desc: '45 MB' },
    { label: 'Пълен бекъп на смартфона', sizeMB: 60000, desc: '60 GB (60 000 MB)' }
  ];

  const channels = [
    { id: 'usb3', icon: 'fas fa-bolt', name: 'USB-C 3.2 Gen 1 (MTP кабел)', speedMBs: 400, speedLabel: '400 MB/s (3.2 Gbps)', note: 'Изисква телефон с USB 3.2 контролер (обикновено по-скъп модел) и съвместим кабел.' },
    { id: 'usb2', icon: 'fas fa-plug', name: 'USB-C 2.0 (MTP кабел)', speedMBs: 35, speedLabel: '35 MB/s (280 Mbps)', note: 'Масов стандарт при бюджетни и среден клас телефони въпреки модерния USB-C накрайник.' },
    { id: 'direct', icon: 'fas fa-share-nodes', name: 'Quick Share / AirDrop (директен Wi-Fi)', speedMBs: 50, speedLabel: '50 MB/s (400 Mbps)', note: 'Директна peer-to-peer Wi-Fi връзка между устройства в една стая без нужда от интернет.' },
    { id: 'wifi6', icon: 'fas fa-wifi', name: 'Домашен Wi-Fi 6 рутер (LAN)', speedMBs: 90, speedLabel: '90 MB/s (720 Mbps)', note: 'Локален пренос през високоскоростен домашен или училищен рутер.' },
    { id: 'c5g', icon: 'fas fa-tower-cell', name: '5G облачно качване (Cloud)', speedMBs: 20, speedLabel: '20 MB/s (160 Mbps)', note: 'Качване в Google Drive / iCloud през бърза клетъчна 5G мрежа (изразходва мобилен трафик).' },
    { id: 'c4g', icon: 'fas fa-signal', name: '4G LTE Cloud', speedMBs: 3, speedLabel: '3 MB/s (24 Mbps)', note: 'Стандартна скорост на мобилен ъплоуд при 4G покритие.' },
    { id: 'bt', icon: 'fab fa-bluetooth-b', name: 'Bluetooth 5.3', speedMBs: 0.2, speedLabel: '0.2 MB/s (1.6 Mbps)', note: 'Енергоспестяващ протокол, напълно неподходящ за видеоклипове и архиви.' }
  ];

  return `
    <div id="${esc(id)}" class="mobile-transfer-calc-wrapper sbx">
      ${title ? `<div class="lb-viz-title lb-viz-pill sbx-title">${esc(title)}</div>` : ''}
      ${subtitle ? `<p class="sbx-intro">${esc(subtitle)}</p>` : ''}

      <div class="mtc-files">
        ${filePresets.map((p, idx) => `
          <button type="button" class="sbx-btn sbx-switch calc-file-btn${idx === 1 ? ' active' : ''}" data-size="${p.sizeMB}">
            <span>${esc(p.label)}</span><span class="mtc-size">${esc(p.desc)}</span>
          </button>
        `).join('')}
      </div>

      <div class="mtc-channels">
        ${channels.map((c, idx) => `
          <button type="button" class="calc-channel-btn${idx === 0 ? ' active' : ''}" data-channel="${c.id}" data-speed="${c.speedMBs}" data-name="${esc(c.name)}">
            <span class="mtc-channel-head"><span class="mtc-channel-icon"><i class="${c.icon}"></i></span><strong>${esc(c.name)}</strong></span>
            <span class="mtc-channel-speed">Реална скорост: ${esc(c.speedLabel)}</span>
            <span class="mtc-channel-note">${esc(c.note)}</span>
          </button>
        `).join('')}
      </div>

      <div class="sbx-screen">
        <div class="sbx-titlebar">
          <span class="sbx-dots"><i></i><i></i><i></i></span>
          <span class="sbx-wintitle sbx-mono">СИМУЛАЦИЯ НА ТРАНСФЕР</span>
        </div>
        <div class="sbx-screen-body mtc-body" data-channel="${channels[0].id}">
          <div class="sbx-dark-note mtc-summary">
            <div>
              <div class="mtc-caption">Параметри на трансфера:</div>
              <div id="calc-summary-text" class="mtc-summary-text"></div>
            </div>
            <div class="mtc-time">
              <div class="mtc-caption">Необходимо време:</div>
              <div id="calc-time-result" class="sbx-mono mtc-time-value"></div>
            </div>
          </div>

          <div class="sbx-dark-note">
            <div id="calc-sim-percent" class="sbx-mono mtc-percent">0%</div>
            <div class="mtc-track">
              <div id="calc-sim-bar" class="mtc-bar"></div>
              <span id="calc-sim-animal" class="mtc-animal" aria-label="Животно, което показва скоростта на трансфера">🐌</span>
            </div>
            <button type="button" id="calc-sim-start-btn" class="sbx-btn mtc-start">Тест</button>
          </div>
        </div>
      </div>

      <div class="sbx-panel mtc-matrix">
        <div class="sbx-titlebar">
          <span class="sbx-dots"><i></i><i></i><i></i></span>
          <span class="sbx-wintitle">Колко време ще отнеме избраният файл през всички канали?</span>
        </div>
        <div class="sbx-panel-body">
          <table class="mtc-table">
            <thead>
              <tr><th>Канал</th><th>Реална скорост</th><th>Време за избрания файл</th><th>Оценка за този файл</th></tr>
            </thead>
            <tbody id="calc-matrix-tbody"></tbody>
          </table>
        </div>
      </div>
    </div>
  `;
}

export function init(comp: ComponentData) {
  const root = document.getElementById(comp.id || 'comp-transfer-calc')!;
  if (!root || root.dataset.ready) return;
  root.dataset.ready = '1';

  let currentSizeMB = 12000;
  let currentSpeedMBs = 400;
  let currentChannelName = 'USB-C 3.2 Gen 1 (MTP кабел)';
  let isSimulating = false;
  let simTimer: any = null;

  const channelsData = [
    { id: 'usb3', name: 'USB-C 3.2 Gen 1', speedMBs: 400 },
    { id: 'usb2', name: 'USB-C 2.0', speedMBs: 35 },
    { id: 'direct', name: 'Quick Share / AirDrop', speedMBs: 50 },
    { id: 'wifi6', name: 'Wi-Fi 6 LAN', speedMBs: 90 },
    { id: 'c5g', name: '5G Cloud Upload', speedMBs: 20 },
    { id: 'c4g', name: '4G LTE Cloud', speedMBs: 3 },
    { id: 'bt', name: 'Bluetooth 5.3', speedMBs: 0.2 }
  ];

  function formatTime(seconds: number) {
    if (seconds < 1) return 'под 1 секунда';
    const total = Math.round(seconds);
    if (total === 1) return '1 секунда';
    if (total < 60) return `${total} секунди`;
    const mins = Math.floor(total / 60);
    const remSecs = total % 60;
    if (mins < 60) {
      return remSecs > 0 ? `${mins} мин. ${remSecs} сек.` : `${mins} мин.`;
    }
    const hours = (seconds / 3600).toFixed(1);
    return `~${hours} часа (${mins} мин.)`;
  }

  function getRatingBadge(seconds: number) {
    const badge = (level: string, text: string) => `<span class="mtc-badge" data-level="${level}">${text}</span>`;
    if (seconds <= 40) return badge('ok', 'Светкавично');
    if (seconds <= 300) return badge('good', 'Бързо (под 5 мин.)');
    if (seconds <= 1800) return badge('high', 'Умерено (до 30 мин.)');
    return badge('crit', 'Критично бавно!');
  }

  function updateDashboard() {
    const timeSec = currentSizeMB / currentSpeedMBs;
    const summaryText = root.querySelector<HTMLElement>('#calc-summary-text');
    const timeResult = root.querySelector<HTMLElement>('#calc-time-result');
    const tbody = root.querySelector<HTMLElement>('#calc-matrix-tbody');

    const sizeFormatted = currentSizeMB >= 1000 ? `${(currentSizeMB / 1000).toFixed(currentSizeMB % 1000 === 0 ? 0 : 1)} GB` : `${currentSizeMB} MB`;

    if (summaryText) {
      summaryText.textContent = `Прехвърляне на ${sizeFormatted} през ${currentChannelName}`;
    }
    if (timeResult) {
      timeResult.textContent = formatTime(timeSec);
    }

    if (tbody) {
      tbody.innerHTML = channelsData.map(ch => {
        const s = currentSizeMB / ch.speedMBs;
        return `
          <tr>
            <td>${ch.name}</td>
            <td>${ch.speedMBs} MB/s</td>
            <td><strong>${formatTime(s)}</strong></td>
            <td>${getRatingBadge(s)}</td>
          </tr>
        `;
      }).join('');
    }
  }

  // File buttons
  const fileBtns = root.querySelectorAll<HTMLElement>('.calc-file-btn');
  fileBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      fileBtns.forEach(b => b.classList.toggle('active', b === btn));
      currentSizeMB = parseFloat(btn.getAttribute('data-size')!);
      updateDashboard();
    });
  });

  // Channel cards
  const channelBtns = root.querySelectorAll<HTMLElement>('.calc-channel-btn');
  channelBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      channelBtns.forEach(b => b.classList.toggle('active', b === btn));
      currentSpeedMBs = parseFloat(btn.getAttribute('data-speed')!);
      currentChannelName = btn.getAttribute('data-name')!;
      root.querySelector('.mtc-body')!.setAttribute('data-channel', btn.getAttribute('data-channel')!);
      updateDashboard();
    });
  });

  // Simulation start button
  const startBtn = root.querySelector<HTMLButtonElement>('#calc-sim-start-btn');
  const simBar = root.querySelector<HTMLElement>('#calc-sim-bar')!;
  const simPercent = root.querySelector<HTMLElement>('#calc-sim-percent')!;
  const simAnimal = root.querySelector<HTMLElement>('#calc-sim-animal');

  function getTransferAnimal(speed: any) {
    if (speed < 1) return '🐌';
    if (speed < 5) return '🐢';
    if (speed < 30) return '🚶';
    if (speed < 100) return '🐇';
    if (speed < 250) return '🦌';
    if (speed < 500) return '🐆';
    return '🦅';
  }

  if (startBtn) {
    startBtn.addEventListener('click', () => {
      if (isSimulating) return;
      isSimulating = true;
      startBtn.disabled = true;

      let progress = 0;
      simBar.style.width = '0%';
      simBar.classList.remove('done');
      if (simAnimal) {
        simAnimal.textContent = getTransferAnimal(currentSpeedMBs);
        simAnimal.style.left = '0%';
      }
      simPercent.textContent = '0%';

      // Duration: relative scaled duration (between 1.5s and 5s for UX responsiveness)
      const realSeconds = currentSizeMB / currentSpeedMBs;
      const simDurationMs = Math.min(6000, Math.max(1200, Math.log10(realSeconds + 1) * 2000));
      const intervalMs = 50;
      const step = 100 / (simDurationMs / intervalMs);

      clearInterval(simTimer);
      simTimer = setInterval(() => {
        progress += step;
        if (progress >= 100) {
          progress = 100;
          clearInterval(simTimer);
          isSimulating = false;
          startBtn.disabled = false;
          simBar.classList.add('done');
        }
        simBar.style.width = `${progress}%`;
        if (simAnimal) simAnimal.style.left = `${progress}%`;
        simPercent.textContent = `${Math.round(progress)}%`;
      }, intervalMs);
    });
  }

  // Initial render
  updateDashboard();
}
