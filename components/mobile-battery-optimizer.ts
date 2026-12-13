// mobile-battery-optimizer: interactive battery drain simulator, power tuning workbench, and storage optimizer

function esc(s: unknown) {
  return String(s == null ? '' : s).replace(/[&<>"']/g, function (ch) {
    return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch as '&' | '<' | '>' | '"' | "'"];
  });
}

export function render(comp: ComponentData) {
  const id = comp.id || 'comp-battery-opt-' + Math.random().toString(36).substr(2, 9);
  const title = comp.title || '';
  const subtitle = comp.subtitle || '';

  return `
    <div id="${esc(id)}" class="mobile-battery-opt-wrapper sbx">
      ${title ? `<div class="lb-viz-title lb-viz-pill sbx-title">${esc(title)}</div>` : ""}
      ${subtitle ? `<p class="sbx-intro">${esc(subtitle)}</p>` : ""}

      <div class="sbx-cols">
        <div class="sbx-panel sbx-black">
          <div class="sbx-titlebar sbx-titlebar-dark">
            <span class="sbx-dots"><i></i><i></i><i></i></span>
            <span class="sbx-wintitle">Настройки</span>
          </div>
          <div class="sbx-panel-body sbx-fields">
            <div class="sbx-field">
              <div class="sbx-field-row">
                <span class="sbx-field-label"><i class="fas fa-sun mbo-amber"></i>Яркост на дисплея:</span>
                <span id="opt-bright-val" class="sbx-mono sbx-value">70%</span>
              </div>
              <input type="range" id="opt-bright-slider" class="sbx-range" min="10" max="100" value="70" step="5">
              <div class="sbx-scale"><span>10% (Нощ)</span><span>50% (Стая)</span><span>100% (Слънце)</span></div>
            </div>

            <div class="sbx-field">
              <div class="sbx-field-label"><i class="fas fa-film mbo-violet"></i>Честота на опресняване:</div>
              <div class="sbx-row">
                <button type="button" class="sbx-btn opt-hz-btn" data-hz="60">60 Hz (Икономично)</button>
                <button type="button" class="sbx-btn opt-hz-btn active" data-hz="120">120 Hz (Свръхплавно)</button>
              </div>
            </div>

            <div class="sbx-field">
              <div class="sbx-field-label"><i class="fas fa-tower-cell mbo-green"></i>Мрежова връзка:</div>
              <select id="opt-net-select" class="sbx-select">
                <option value="wifi">Wi-Fi мрежа (Домашен / Училищен интернет - 30 mA)</option>
                <option value="lte" selected>4G LTE стабилен обхват (60 mA)</option>
                <option value="5g_weak">5G търсене при слаб сигнал в движение (180 mA - силен разход!)</option>
              </select>
            </div>

            <div class="sbx-field">
              <div class="sbx-field-label"><i class="fas fa-location-dot mbo-red"></i>GPS и сателитно позициониране:</div>
              <select id="opt-gps-select" class="sbx-select">
                <option value="off">Изключено (0 mA)</option>
                <option value="use" selected>Само при използване на карти (40 mA)</option>
                <option value="bg_high">Непрекъснато фоново 24/7 следене (140 mA!)</option>
              </select>
            </div>

            <div class="sbx-field sbx-checks">
              <label class="sbx-check"><span><i class="fas fa-clock mbo-slate"></i>Always-On Display (Часовник на загасен екран)</span><input type="checkbox" id="opt-aod-toggle" checked></label>
              <label class="sbx-check"><span><i class="fas fa-rotate mbo-slate"></i>Фоново опресняване на приложения (Background Refresh)</span><input type="checkbox" id="opt-bg-toggle" checked></label>
            </div>

            <div class="sbx-field mbo-saver-row">
              <label class="sbx-check sbx-check-main"><span class="mbo-saver"><i class="fas fa-leaf mbo-green"></i>Режим за пестене на батерия (Battery Saver)</span><input type="checkbox" id="opt-saver-toggle"></label>
            </div>
          </div>
        </div>

        <div class="sbx-panel">
          <div class="sbx-titlebar">
            <span class="sbx-dots"><i></i><i></i><i></i></span>
            <span class="sbx-wintitle">Прогноза</span>
            <span class="mbo-capacity">Капацитет: <strong>5000 mAh</strong></span>
          </div>
          <div class="sbx-panel-body mbo-gauge">
            <div class="sbx-readout">
              <div id="opt-hours-num" class="sbx-big sbx-mono">9.5 ч.</div>
              <div class="sbx-readout-sub">приблизително време с включен екран</div>
            </div>

            <div class="mbo-meter-block">
              <div class="sbx-gauge-row">
                <span>Моментна консумация: <strong id="opt-ma-num">525 mA</strong></span>
                <span id="opt-status-badge" class="sbx-status" data-level="normal">Умерена</span>
              </div>
              <div class="sbx-meter sbx-meter-light"><div id="opt-gauge-bar" class="sbx-meter-fill" data-level="normal"></div></div>
            </div>

            <div class="sbx-note">
              <div class="mbo-note-title"><i class="fas fa-fire mbo-red"></i>Основни консуматори в момента:</div>
              <div id="opt-breakdown-list" class="mbo-note-list"></div>
            </div>

            <div class="sbx-row">
              <button type="button" id="opt-preset-travel" class="sbx-btn mbo-travel"><span>Профил „Дълго пътуване“</span></button>
              <button type="button" id="opt-preset-reset" class="sbx-btn mbo-reset"><i class="fas fa-rotate-right"></i><span>Нулирай</span></button>
            </div>
          </div>
        </div>
      </div>
    </div>
  `;
}

export function init(comp: ComponentData) {
  const root = document.getElementById(comp.id || 'comp-battery-opt');
  if (!root) return;

  const slider = root.querySelector<HTMLInputElement>('#opt-bright-slider')!;
  const brightVal = root.querySelector<HTMLElement>('#opt-bright-val')!;
  const hzBtns = root.querySelectorAll<HTMLElement>('.opt-hz-btn');
  const netSelect = root.querySelector<HTMLSelectElement>('#opt-net-select')!;
  const gpsSelect = root.querySelector<HTMLSelectElement>('#opt-gps-select')!;
  const aodToggle = root.querySelector<HTMLInputElement>('#opt-aod-toggle')!;
  const bgToggle = root.querySelector<HTMLInputElement>('#opt-bg-toggle')!;
  const saverToggle = root.querySelector<HTMLInputElement>('#opt-saver-toggle')!;

  const hoursNum = root.querySelector<HTMLElement>('#opt-hours-num');
  const maNum = root.querySelector<HTMLElement>('#opt-ma-num');
  const statusBadge = root.querySelector<HTMLElement>('#opt-status-badge');
  const gaugeBar = root.querySelector<HTMLElement>('#opt-gauge-bar');
  const breakdownList = root.querySelector<HTMLElement>('#opt-breakdown-list');

  let currentHz = 120;

  function calculatePower() {
    let brightness = parseInt(slider.value, 10);
    brightVal.textContent = `${brightness}%`;

    const isSaver = saverToggle.checked;

    // Base idle current of SoC + motherboard
    let baseMa = 100;

    // Screen power: 10% = 30mA, 100% = 300mA
    let screenMa = Math.round(30 + (brightness / 100) * 270);

    // Refresh rate: 120Hz adds ~80mA, 60Hz adds 0
    let hzMa = currentHz === 120 ? 80 : 0;

    // Network
    let netMa = 60;
    if (netSelect.value === 'wifi') netMa = 30;
    else if (netSelect.value === '5g_weak') netMa = 180;

    // GPS
    let gpsMa = 0;
    if (gpsSelect.value === 'use') gpsMa = 40;
    else if (gpsSelect.value === 'bg_high') gpsMa = 140;

    // AOD
    let aodMa = aodToggle.checked ? 40 : 0;

    // Background refresh
    let bgMa = bgToggle.checked ? 65 : 0;

    let totalMa = baseMa + screenMa + hzMa + netMa + gpsMa + aodMa + bgMa;

    // If battery saver is active, reduce total consumption by 35%
    if (isSaver) {
      totalMa = Math.round(totalMa * 0.65);
    }

    // Battery capacity = 5000 mAh
    const hoursValue = 5000 / Math.max(1, totalMa);
    const hours = hoursValue.toFixed(1);

    if (hoursNum) hoursNum.textContent = `${hours} ч.`;
    if (maNum) maNum.textContent = `${totalMa} mA`;

    // Gauge bar width and color (max ~25h, min ~5h)
    const ratio = Math.min(100, Math.max(15, (hoursValue / 24) * 100));
    if (gaugeBar) {
      gaugeBar.style.width = `${ratio}%`;
      const level = hoursValue >= 16 ? "ok" : hoursValue >= 10 ? "normal" : hoursValue >= 7 ? "high" : "crit";
      const label = level === "ok" ? "Отлична автономност" : level === "normal" ? "Нормален разход" : level === "high" ? "Висок разход" : "Критично бързо изтощаване!";
      gaugeBar.setAttribute("data-level", level);
      if (statusBadge) { statusBadge.textContent = label; statusBadge.setAttribute("data-level", level); }
    }

    if (breakdownList) {
      let topConsumers = [];
      topConsumers.push(`Дисплей (${brightness}% яркост, ${currentHz}Hz): ~${screenMa + hzMa} mA`);
      if (netSelect.value === '5g_weak') topConsumers.push('5G търсене на сигнал в движение: ~180 mA (Много високо!)');
      if (gpsSelect.value === 'bg_high') topConsumers.push('Постоянна сателитна GPS навигация: ~140 mA');
      if (bgToggle.checked) topConsumers.push('Фоново опресняване на приложения: ~65 mA');
      if (aodToggle.checked) topConsumers.push('Always-On Display часовник: ~40 mA');
      if (isSaver) topConsumers.push('<strong>Включен режим за пестене: -35% общ разход</strong>');

      breakdownList.innerHTML = topConsumers.map(t => '<div>' + t + '</div>').join('');
    }
  }

  // Event Listeners
  if (slider) slider.addEventListener('input', calculatePower);

  hzBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      hzBtns.forEach(b => b.classList.toggle("active", b === btn));

      currentHz = parseInt(btn.getAttribute('data-hz')!, 10);
      calculatePower();
    });
  });

  if (netSelect) netSelect.addEventListener('change', calculatePower);
  if (gpsSelect) gpsSelect.addEventListener('change', calculatePower);
  if (aodToggle) aodToggle.addEventListener('change', calculatePower);
  if (bgToggle) bgToggle.addEventListener('change', calculatePower);
  if (saverToggle) saverToggle.addEventListener('change', calculatePower);

  // Preset travel
  const travelBtn = root.querySelector<HTMLElement>('#opt-preset-travel');
  if (travelBtn) {
    travelBtn.addEventListener('click', () => {
      slider.value = 35 as any;
      currentHz = 60;
      hzBtns.forEach(b => b.classList.toggle("active", b.getAttribute("data-hz") === "60"));
      netSelect.value = 'lte';
      gpsSelect.value = 'off';
      aodToggle.checked = false;
      bgToggle.checked = false;
      saverToggle.checked = true;
      calculatePower();
    });
  }

  // Reset
  const resetBtn = root.querySelector<HTMLElement>('#opt-preset-reset');
  if (resetBtn) {
    resetBtn.addEventListener('click', () => {
      slider.value = 70 as any;
      currentHz = 120;
      hzBtns.forEach(b => b.classList.toggle("active", b.getAttribute("data-hz") === "120"));
      netSelect.value = 'lte';
      gpsSelect.value = 'use';
      aodToggle.checked = true;
      bgToggle.checked = true;
      saverToggle.checked = false;
      calculatePower();
    });
  }

  calculatePower();
}
