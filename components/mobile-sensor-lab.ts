// mobile-sensor-lab: interactive laboratory simulating mobile hardware sensors

function esc(s: unknown) {
  return String(s == null ? '' : s).replace(/[&<>"']/g, function (ch) {
    return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch as '&' | '<' | '>' | '"' | "'"];
  });
}

export function render(comp: ComponentData) {
  const id = comp.id || 'comp-mobile-sensor-' + Math.random().toString(36).substr(2, 9);
  const title = comp.title || '';
  const subtitle = comp.subtitle || '';

  return `
    <div id="${esc(id)}" class="mobile-sensor-lab-wrapper sbx">
      ${title ? `<div class="lb-viz-title lb-viz-pill sbx-title">${esc(title)}</div>` : ''}
      ${subtitle ? `<p class="sbx-intro">${esc(subtitle)}</p>` : ''}

      <div class="sbx-label">Изберете хардуерен сензор:</div>
      <div class="sbx-modes">
          <button type="button" class="sbx-btn sensor-tab-btn active" data-sensor="accel">Акселерометър</button>
          <button type="button" class="sbx-btn sensor-tab-btn" data-sensor="proximity">Сензор за близост</button>
          <button type="button" class="sbx-btn sensor-tab-btn" data-sensor="light">Околна светлина</button>
          <button type="button" class="sbx-btn sensor-tab-btn" data-sensor="gps">GPS &amp; Компас</button>
      </div>

      <div class="sbx-cols">
        <div class="sbx-screen">
          <div class="sbx-titlebar">
            <span class="sbx-dots"><i></i><i></i><i></i></span>
            <span class="sbx-wintitle sbx-mono">VIRTUAL HARDWARE</span>
          </div>
          <div class="sbx-screen-body msl-stage">
            <!-- Virtual Phone Bezel -->
            <div id="${esc(id)}-virtual-phone" style="width: 170px; height: 260px; background: #1f1f1f; border-radius: 24px; border: 4px solid #3a3a3a; position: relative; display: flex; flex-direction: column; justify-content: space-between; padding: 10px; transition: all 0.4s cubic-bezier(0.34, 1.56, 0.64, 1); transform: rotate(0deg); box-shadow: 0 15px 30px rgba(0,0,0,0.5);">
              <!-- Speaker & Proximity dot -->
              <div style="display: flex; justify-content: center; align-items: center; gap: 6px; margin-bottom: 4px;">
                <div id="${esc(id)}-proximity-sensor-dot" style="width: 6px; height: 6px; border-radius: 50%; background: #5c5c5c; transition: all 0.3s ease;"></div>
                <div style="width: 32px; height: 4px; background: #1f1f1f; border-radius: 4px;"></div>
                <div style="width: 6px; height: 6px; border-radius: 50%; background: #2563eb;"></div>
              </div>

              <!-- Screen Area -->
              <div id="${esc(id)}-phone-screen" style="flex-grow: 1; background: #2563eb; border-radius: 14px; display: flex; flex-direction: column; justify-content: center; align-items: center; padding: 8px; color: #ffffff; text-align: center; transition: all 0.3s ease; overflow: hidden; position: relative;">
                <div id="${esc(id)}-screen-inner" style="display: flex; flex-direction: column; justify-content: center; align-items: center; width: 100%; height: 100%; transition: all 0.4s cubic-bezier(0.34, 1.56, 0.64, 1); transform: rotate(0deg);">
                  <div id="${esc(id)}-screen-icon" style="font-size: 2rem; margin-bottom: 0.4rem;">
                    <i class="fas fa-mobile-screen"></i>
                  </div>
                  <div id="${esc(id)}-screen-text" style="font-size: 0.85rem; font-weight: 700; line-height: 1.3;">
                    Портретен режим
                  </div>
                  <div id="${esc(id)}-screen-sub" style="font-size: 0.7rem; opacity: 0.85; margin-top: 0.2rem;">
                    X: 0.0 · Y: 9.8 m/s²
                  </div>
                </div>
              </div>

              <!-- Home Bar -->
              <div style="display: flex; justify-content: center; margin-top: 4px;">
                <div style="width: 40px; height: 4px; background: #5c5c5c; border-radius: 4px;"></div>
              </div>
            </div>
          </div>
        </div>

        <div class="sbx-panel">
          <div class="sbx-titlebar">
            <span class="sbx-dots"><i></i><i></i><i></i></span>
            <span class="sbx-wintitle">Контрол и показания на сензора</span>
          </div>
          <div class="sbx-panel-body msl-body">
            <div id="${esc(id)}-controls-panel"></div>
            <div class="sbx-note">
              <div class="sbx-note-value">Как работи този сензор?</div>
              <p id="${esc(id)}-explanation-text" class="msl-explain">Акселерометърът измерва силата на земното притегляне и линейното ускорение по три оси (X, Y, Z). Когато завъртите устройството, софтуерът засича промяната на гравитационния вектор и автоматично завърта съдържанието на екрана.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  `;
}

export function init(comp: ComponentData) {
  const root = document.getElementById(comp.id);
  if (!root || root.dataset.ready) return;
  root.dataset.ready = '1';

  const phoneEl = root.querySelector<HTMLElement>(`[id$="-virtual-phone"]`);
  const screenEl = root.querySelector<HTMLElement>(`[id$="-phone-screen"]`);
  const screenInner = root.querySelector<HTMLElement>(`[id$="-screen-inner"]`);
  const iconEl = root.querySelector<HTMLElement>(`[id$="-screen-icon"]`);
  const textEl = root.querySelector<HTMLElement>(`[id$="-screen-text"]`);
  const subEl = root.querySelector<HTMLElement>(`[id$="-screen-sub"]`);
  const proxDot = root.querySelector<HTMLElement>(`[id$="-proximity-sensor-dot"]`);
  const controlsPanel = root.querySelector<HTMLElement>(`[id$="-controls-panel"]`);
  const explanationEl = root.querySelector<HTMLElement>(`[id$="-explanation-text"]`);
  const tabButtons = root.querySelectorAll<HTMLElement>('.sensor-tab-btn');

  let stopGps: any = null;

  const sensorConfigs: Record<string, any> = {
    accel: {
      renderControls: () => `
        <div class="sbx-label">Управление на пространствената ориентация</div>
        <div class="msl-controls">
          <div class="sbx-row">
            <button type="button" id="btn-rotate-portrait" class="sbx-btn sbx-switch active">Портрет (0°)</button>
            <button type="button" id="btn-rotate-landscape" class="sbx-btn sbx-switch">Пейзаж (90°)</button>
          </div>
          <div>
            <label class="msl-slider-head">
              <span>Наклон по ос X (Тилт):</span>
              <span id="label-tilt-val">0°</span>
            </label>
            <input type="range" id="slider-tilt" class="sbx-range" min="-45" max="45" value="0">
          </div>
        </div>
      `,
      explanation: 'Акселерометърът използва микроелектромеханични структури (MEMS) с микроскопична маса на пружини. Жироскопът измерва ъгловата скорост при въртене, което позволява прецизен контрол в 3D мобилни игри и стабилизация на видеозаписа.',
      setupEvents: () => {
        const btnP = root.querySelector<HTMLElement>('#btn-rotate-portrait');
        const btnL = root.querySelector<HTMLElement>('#btn-rotate-landscape');
        const slider = root.querySelector<HTMLElement>('#slider-tilt');
        const labelVal = root.querySelector<HTMLElement>('#label-tilt-val');

        if (btnP && btnL) {
          btnP.addEventListener('click', () => {
            if (phoneEl) phoneEl.style.transform = 'rotate(0deg)';
            if (screenInner) {
              screenInner.style.transform = 'rotate(0deg)';
              screenInner.style.width = '100%';
              screenInner.style.height = '100%';
            }
            if (iconEl) iconEl.innerHTML = '<i class="fas fa-mobile-screen"></i>';
            if (textEl) textEl.textContent = 'Портретен режим';
            if (subEl) subEl.textContent = 'X: 0.0 · Y: 9.8 m/s² (Вертикално)';
            btnP.classList.add('active');
            btnL.classList.remove('active');
          });
          btnL.addEventListener('click', () => {
            if (phoneEl) phoneEl.style.transform = 'rotate(90deg)';
            if (screenInner) {
              screenInner.style.transform = 'rotate(-90deg)';
              screenInner.style.width = '180px';
              screenInner.style.height = '120px';
            }
            if (iconEl) iconEl.innerHTML = '<i class="fas fa-film"></i>';
            if (textEl) textEl.textContent = 'Пейзажен режим (Видео)';
            if (subEl) subEl.textContent = 'X: 9.8 · Y: 0.0 m/s² (Хоризонтално)';
            btnL.classList.add('active');
            btnP.classList.remove('active');
          });
        }
        if (slider && labelVal) {
          slider.addEventListener('input', (e) => {
            const val: any = (e.target as HTMLInputElement).value;
            labelVal.textContent = `${val}°`;
            if (phoneEl) phoneEl.style.transform = `rotate(${val}deg)`;
            if (subEl) subEl.textContent = `X: ${(9.8 * Math.sin(val * Math.PI / 180)).toFixed(1)} m/s² · Ускорение`;
          });
        }
      }
    },
    proximity: {
      renderControls: () => `
        <div class="sbx-label">Сензор за близост и телефонен разговор</div>
        <div class="msl-controls">
          <div class="sbx-note">
            <div class="sbx-note-value msl-note-head">Инфрачервен (IR) сензор</div>
            <button type="button" id="btn-toggle-proximity" class="sbx-btn sbx-act">Приближи телефона към ухото</button>
          </div>

          <!-- Distance Slider -->
          <div class="sbx-note">
            <div class="msl-slider-head">
              <span>Разстояние до лицето/ухото:</span>
              <span id="label-prox-dist">8 cm</span>
            </div>
            <input type="range" id="slider-prox-dist" class="sbx-range" min="0" max="10" value="8">
            <div class="sbx-scale">
              <span>0 cm (Допрян)</span>
              <span>3-5 cm (Праг)</span>
              <span>10 cm (Далеч)</span>
            </div>
          </div>
        </div>
      `,
      explanation: 'Сензорът за близост излъчва невидим за човешкото око инфрачервен (IR) лъч. Когато по време на разговор допрете телефона до ухото или бузата си (разстояние под 3-5 см), лъчът се отразява обратно в приемника. Системата моментално изключва подсветката на дисплея и сензорния слой, за да предотврати случайни докосвания с бузата и да спести електроенергия от батерията.',
      setupEvents: () => {
        let isClose = false;
        const btn = root.querySelector<HTMLElement>('#btn-toggle-proximity');
        const sliderDist = root.querySelector<HTMLInputElement>('#slider-prox-dist');
        const labelDist = root.querySelector<HTMLElement>('#label-prox-dist');

        function setProximityState(close: any, distCm: any) {
          isClose = close;
          if (sliderDist) sliderDist.value = distCm;
          if (labelDist) labelDist.textContent = `${distCm} cm`;

          if (isClose) {
            if (screenEl) {
              screenEl.style.background = '#111111';
              screenEl.style.opacity = '0.08';
              screenEl.style.filter = 'grayscale(100%) brightness(20%)';
            }
            if (proxDot) {
              proxDot.style.background = '#dc2626';
              proxDot.style.boxShadow = '0 0 10px 3px rgba(220, 38, 38, 0.9)';
            }
            if (phoneEl) {
              phoneEl.style.transform = 'perspective(500px) rotateY(-12deg) scale(0.97)';
            }
            if (textEl) textEl.innerHTML = '<span style="color: #dc2626;">ЕКРАНЪТ Е ИЗКЛЮЧЕН</span>';
            if (subEl) subEl.textContent = 'Защита от допир с бузата (IR отражение)';
            if (btn) btn.textContent = 'Отдалечи телефона от ухото';
          } else {
            if (screenEl) {
              screenEl.style.background = '#2563eb';
              screenEl.style.opacity = '1';
              screenEl.style.filter = 'none';
            }
            if (proxDot) {
              proxDot.style.background = '#5c5c5c';
              proxDot.style.boxShadow = 'none';
            }
            if (phoneEl) {
              phoneEl.style.transform = 'perspective(500px) rotateY(0deg) scale(1)';
            }
            if (iconEl) iconEl.innerHTML = '<i class="fas fa-phone-volume" style="font-size: 2rem; color: #ffffff;"></i>';
            if (textEl) textEl.textContent = 'Разговор: 00:42';
            if (subEl) subEl.textContent = 'Сензор: Няма обект наблизо (> 5 см)';
            if (btn) btn.textContent = 'Приближи телефона към ухото';
          }
        }

        if (btn) {
          btn.addEventListener('click', () => {
            setProximityState(!isClose, isClose ? 8 : 1);
          });
        }

        if (sliderDist) {
          sliderDist.addEventListener('input', (e) => {
            const val = parseInt((e.target as HTMLInputElement).value, 10);
            setProximityState(val <= 4, val);
          });
        }

        // Default initial state
        setProximityState(false, 8);
      }
    },
    light: {
      renderControls: () => `
        <div class="sbx-label">Сензор за околна осветеност</div>
        <div class="msl-controls">
          <div>
            <div class="msl-readout"><span id="label-lux-val">500 Lux (Стайна светлина)</span></div>
            <input type="range" id="slider-lux" class="sbx-range" min="5" max="2000" value="500">
          </div>
        </div>
      `,
      explanation: 'Сензорът за околна светлина (фотодиод) постоянно измерва нивото на осветеност в луксове (Lux). Операционната система динамично увеличава яркостта при пряка слънчева светлина за четимост и я намалява в тъмна стая за щадене на зрението и намаляване на разхода на батерия.',
      setupEvents: () => {
        const slider = root.querySelector<HTMLInputElement>('#slider-lux');
        const label = root.querySelector<HTMLElement>('#label-lux-val');

        function updateLight(lux: any) {
          let desc = 'Стайна светлина';
          let brightness = 0.65;
          let bgColor = '#2563eb';

          if (lux <= 30) {
            desc = 'Тъмна стая';
            brightness = 0.25;
            bgColor = '#111111';
          } else if (lux < 250) {
            desc = 'Приглушена светлина';
            brightness = 0.45;
            bgColor = '#1f1f1f';
          } else if (lux < 900) {
            desc = 'Офис / Стайна светлина';
            brightness = 0.65;
            bgColor = '#2563eb';
          } else if (lux < 1500) {
            desc = 'Дневна светлина на открито';
            brightness = 0.85;
            bgColor = '#2563eb';
          } else {
            desc = 'Ярко слънце';
            brightness = 1.0;
            bgColor = '#0891b2';
          }

          if (label) label.textContent = `${lux} Lux (${desc})`;
          if (screenEl) {
            screenEl.style.background = bgColor;
            screenEl.style.filter = `brightness(${brightness})`;
          }
          if (iconEl) iconEl.innerHTML = '<i class="fas fa-sun" style="font-size: 2rem; color: #ffffff;"></i>';
          if (textEl) textEl.textContent = `Яркост: ${Math.round(brightness * 100)}%`;
          if (subEl) subEl.textContent = `Осветеност: ${lux} lx`;
        }

        if (slider) {
          slider.addEventListener('input', (e) => {
            const lux = parseInt((e.target as HTMLInputElement).value, 10);
            updateLight(lux);
          });
          updateLight(parseInt(slider.value, 10));
        }
      }
    },
    gps: {
      renderControls: () => `
        <div class="sbx-label">Спътникова навигация и Дигитален компас</div>
        <div class="msl-controls">
          <div class="sbx-note">
            <div class="sbx-note-value msl-note-head">GPS Трилатерация</div>
            <div class="sbx-row">
              <button type="button" id="btn-gps-search-lock" class="sbx-btn sbx-act">Сканирай</button>
              <button type="button" id="btn-gps-drive" class="sbx-btn sbx-switch">Движение</button>
            </div>
          </div>

          <!-- Compass & Tilt Section -->
          <div class="sbx-note">
            <div class="msl-readout"><span id="label-heading-val">0° СЕВЕР</span></div>

            <!-- Quick Direction Buttons (2 lines text) -->
            <div class="msl-dirs">
              <button type="button" class="sbx-btn sbx-switch btn-quick-dir active" data-deg="0">Север (0°)</button>
              <button type="button" class="sbx-btn sbx-switch btn-quick-dir" data-deg="90">Изток (90°)</button>
              <button type="button" class="sbx-btn sbx-switch btn-quick-dir" data-deg="180">Юг (180°)</button>
              <button type="button" class="sbx-btn sbx-switch btn-quick-dir" data-deg="270">Запад (270°)</button>
            </div>

            <!-- Heading Slider (Without label above) -->
            <div style="margin-bottom: 0.65rem;">
              <input type="range" id="slider-heading" class="sbx-range" min="0" max="360" value="0">
            </div>

            <!-- 3D Tilt Slider -->
            <div>
              <div class="msl-slider-head">
                <span>3D Наклон на устройството (Tilt / Pitch):</span>
                <span id="label-gps-tilt">0°</span>
              </div>
              <input type="range" id="slider-gps-tilt" class="sbx-range" min="-40" max="40" value="0">
            </div>
          </div>
        </div>
      `,
      explanation: 'GPS/GNSS приемникът изисква радиосигнал от най-малко 4 спътника в околоземна орбита, за да извърши математическа трилатерация (изчислява X, Y, Z координати и точен времеви синхрон). Вграденият магнитометър засича земното магнитно поле, за да ориентира картата право на Север при завъртане или накланяне (Tilt) на телефона.',
      setupEvents: () => {
        const btnLock = root.querySelector<HTMLButtonElement>('#btn-gps-search-lock');
        const btnLockText = root.querySelector<HTMLElement>('#btn-gps-search-lock');
        const btnDrive = root.querySelector<HTMLElement>('#btn-gps-drive')!;
        const sliderHead = root.querySelector<HTMLInputElement>('#slider-heading');
        const headVal = root.querySelector<HTMLElement>('#label-heading-val');
        const sliderTilt = root.querySelector<HTMLElement>('#slider-gps-tilt');
        const tiltLabel = root.querySelector<HTMLElement>('#label-gps-tilt');
        const dirButtons = root.querySelectorAll<HTMLElement>('.btn-quick-dir');

        let isLocked = false;
        let driveInterval: any = null;
        let isDriving = false;
        let currentHeading = 0;
        let currentTilt = 0;
        let open = true;
        stopGps = () => {
          open = false;
          clearInterval(driveInterval);
          driveInterval = null;
        };
        let lat = 42.6977;
        let lon = 23.3219;

        function updateScreenCompass() {
          if (!open) return;
          if (screenInner) {
            let cardinal = 'СЕВЕР';
            if (currentHeading >= 23 && currentHeading < 68) cardinal = 'СЕВЕРОИЗТОК';
            else if (currentHeading >= 68 && currentHeading < 113) cardinal = 'ИЗТОК';
            else if (currentHeading >= 113 && currentHeading < 158) cardinal = 'ЮГОИЗТОК';
            else if (currentHeading >= 158 && currentHeading < 203) cardinal = 'ЮГ';
            else if (currentHeading >= 203 && currentHeading < 248) cardinal = 'ЮГОЗАПАД';
            else if (currentHeading >= 248 && currentHeading < 293) cardinal = 'ЗАПАД';
            else if (currentHeading >= 293 && currentHeading < 338) cardinal = 'СЕВЕРОЗАПАД';

            if (!isLocked) {
              if (screenEl) screenEl.style.background = '#111111';
              if (iconEl) {
                iconEl.innerHTML = `
                  <div style="width: 76px; height: 76px; border-radius: 50%; border: 2px dashed rgba(255,255,255,0.4); display: flex; align-items: center; justify-content: center; position: relative; margin: 0 auto; box-shadow: inset 0 0 15px rgba(0,0,0,0.5);">
                    <div style="position: absolute; top: 2px; font-size: 0.65rem; font-weight: 800; color: #dc2626;">N</div>
                    <div style="position: absolute; bottom: 2px; font-size: 0.65rem; font-weight: 700; color: #b3b3b3;">S</div>
                    <div style="position: absolute; left: 4px; font-size: 0.65rem; font-weight: 700; color: #b3b3b3;">W</div>
                    <div style="position: absolute; right: 4px; font-size: 0.65rem; font-weight: 700; color: #b3b3b3;">E</div>
                    <div style="width: 6px; height: 48px; position: relative; transform: rotate(${currentHeading}deg); transition: transform 0.25s cubic-bezier(0.2, 0.9, 0.3, 1);">
                      <div style="width: 0; height: 0; border-left: 5px solid transparent; border-right: 5px solid transparent; border-bottom: 24px solid #dc2626; position: absolute; top: 0; left: -2px;"></div>
                      <div style="width: 0; height: 0; border-left: 5px solid transparent; border-right: 5px solid transparent; border-top: 24px solid #f8fafc; position: absolute; bottom: 0; left: -2px;"></div>
                    </div>
                  </div>
                `;
              }
              if (textEl) textEl.innerHTML = `<span style="color: #ffffff; font-size: 1rem;">${currentHeading}°</span> ${cardinal}`;
              if (subEl) subEl.innerHTML = `GPS: Изключен (няма фиксация)<br><span style="font-size: 0.68rem; color: #b3b3b3;">Магнитометър: 48 µT · Наклон: ${currentTilt}°</span>`;
            } else {
              // Locked Navigation Mode
              if (screenEl) screenEl.style.background = '#059669';
              if (iconEl) {
                iconEl.innerHTML = `
                  <div style="display: flex; flex-direction: column; align-items: center; gap: 0.2rem;">
                    <div style="width: 50px; height: 50px; border-radius: 50%; background: rgba(255,255,255,0.18); border: 2px solid #ffffff; display: flex; align-items: center; justify-content: center; position: relative;">
                      <i class="fas fa-location-arrow" style="font-size: 1.4rem; color: #ffffff; transform: rotate(${currentHeading - 45}deg); transition: transform 0.2s ease;"></i>
                    </div>
                  </div>
                `;
              }
              if (textEl) textEl.innerHTML = `<span style="color: #ffffff; font-size: 0.8rem;">${lat.toFixed(4)}° N, ${lon.toFixed(4)}° E</span>`;
              if (subEl) subEl.innerHTML = `София · 8 спътника · ${isDriving ? '60 km/h' : '0 km/h'}<br><span style="font-size: 0.65rem; color: #ffffff;">Курс: ${currentHeading}° (${cardinal})</span>`;
            }
          }

          // Apply 3D Perspective and Tilt to Virtual Phone
          if (phoneEl) {
            phoneEl.style.transform = `perspective(600px) rotateX(${currentTilt}deg) rotateZ(${(currentHeading / 12).toFixed(1)}deg)`;
          }
        }

        function setHeading(deg: any) {
          currentHeading = deg;
          if (sliderHead) sliderHead.value = deg;
          if (headVal) {
            let card = 'СЕВЕР';
            if (deg >= 23 && deg < 68) card = 'СЕВЕРОИЗТОК';
            else if (deg >= 68 && deg < 113) card = 'ИЗТОК';
            else if (deg >= 113 && deg < 158) card = 'ЮГОИЗТОК';
            else if (deg >= 158 && deg < 203) card = 'ЮГ';
            else if (deg >= 203 && deg < 248) card = 'ЮГОЗАПАД';
            else if (deg >= 248 && deg < 293) card = 'ЗАПАД';
            else if (deg >= 293 && deg < 338) card = 'СЕВЕРОЗАПАД';
            headVal.textContent = `${deg}° ${card}`;
          }
          dirButtons.forEach(b => {
            const bDeg = parseInt(b.getAttribute('data-deg')!, 10);
            const isMatch = Math.abs(bDeg - deg) < 15;
            b.classList.toggle('active', isMatch);
          });
          updateScreenCompass();
        }

        if (sliderHead) {
          sliderHead.addEventListener('input', (e) => {
            setHeading(parseInt((e.target as HTMLInputElement).value, 10));
          });
        }

        if (sliderTilt && tiltLabel) {
          sliderTilt.addEventListener('input', (e) => {
            currentTilt = parseInt((e.target as HTMLInputElement).value, 10);
            tiltLabel.textContent = `${currentTilt}°`;
            updateScreenCompass();
          });
        }

        dirButtons.forEach(btn => {
          btn.addEventListener('click', () => {
            const deg = parseInt(btn.getAttribute('data-deg')!, 10);
            setHeading(deg);
          });
        });

        if (btnLock) {
          btnLock.addEventListener('click', () => {
            if (isLocked) {
              isLocked = false;
              if (driveInterval) {
                clearInterval(driveInterval);
                driveInterval = null;
              }
              isDriving = false;
              lat = 42.6977;
              lon = 23.3219;
              if (btnLockText) btnLockText.textContent = 'Сканирай';
              btnDrive.classList.remove('active');
              updateScreenCompass();
              return;
            }

            // Start simulated satellite search sequence
            btnLock.disabled = true;
            if (btnLockText) btnLockText.textContent = 'Търсене...';
            if (screenEl) screenEl.style.background = '#1f1f1f';
            if (iconEl) iconEl.innerHTML = '<i class="fas fa-satellite fa-spin" style="font-size: 2rem; color: #ffffff;"></i>';
            if (textEl) textEl.textContent = 'Търсене на GNSS орбита...';
            if (subEl) subEl.textContent = 'Приемане на алманах и ефемериди';

            setTimeout(() => {
              isLocked = true;
              btnLock.disabled = false;
              if (btnLockText) btnLockText.textContent = 'Освободи';
              updateScreenCompass();
            }, 1000);
          });
        }

        if (btnDrive) {
          btnDrive.addEventListener('click', () => {
            if (!isLocked) {
              // Auto lock GPS first if not locked
              if (btnLock) btnLock.click();
              setTimeout(() => {
                startDriving();
              }, 1100);
              return;
            }
            startDriving();
          });
        }

        function startDriving() {
          if (!open) return;
          isDriving = !isDriving;
          if (isDriving) {
            btnDrive.classList.add('active');
            driveInterval = setInterval(() => {
              lat += 0.0003;
              lon += 0.0002;
              currentHeading = (currentHeading + 2) % 360;
              setHeading(currentHeading);
            }, 300);
          } else {
            btnDrive.classList.remove('active');
            if (driveInterval) {
              clearInterval(driveInterval);
              driveInterval = null;
            }
            updateScreenCompass();
          }
        }

        // Initialize compass view
        setHeading(0);
      }
    }
  };

  function switchTab(sensorId: any) {
    if (stopGps) stopGps();
    stopGps = null;
    tabButtons.forEach(btn => {
      const isTarget = btn.getAttribute('data-sensor') === sensorId;
      btn.classList.toggle('active', isTarget);
    });

    // Reset phone visual
    if (screenEl) {
      screenEl.style.background = '#2563eb';
      screenEl.style.opacity = '1';
      screenEl.style.filter = 'none';
    }
    if (phoneEl) phoneEl.style.transform = 'rotate(0deg)';
    if (screenInner) {
      screenInner.style.transform = 'rotate(0deg)';
      screenInner.style.width = '100%';
      screenInner.style.height = '100%';
    }
    if (proxDot) proxDot.style.background = '#5c5c5c';
    if (iconEl) iconEl.innerHTML = '<i class="fas fa-mobile-screen"></i>';
    if (textEl) textEl.textContent = 'Сензорът е готов';
    if (subEl) subEl.textContent = 'Очаква входни данни...';

    const cfg = sensorConfigs[sensorId];
    if (cfg && controlsPanel && explanationEl) {
      controlsPanel.innerHTML = cfg.renderControls();
      explanationEl.textContent = cfg.explanation;
      cfg.setupEvents();
    }
  }

  tabButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const sId = btn.getAttribute('data-sensor');
      switchTab(sId);
    });
  });

  // Init default tab
  switchTab('accel');
}
