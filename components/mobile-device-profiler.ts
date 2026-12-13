// mobile-device-profiler: hardware profiling, specification matrix, and scenario matcher

function esc(s: unknown) {
  return String(s == null ? '' : s).replace(/[&<>"']/g, function (ch) {
    return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch as '&' | '<' | '>' | '"' | "'"];
  });
}

export function render(comp: ComponentData) {
  const id = comp.id || 'comp-device-profiler-' + Math.random().toString(36).substr(2, 9);
  const title = comp.title || '';
  const subtitle = comp.subtitle || '';

  const devices = [
    {
      id: 'budget',
      name: 'Бюджетен модел',
      soc: 'MediaTek Helio G85 (12nm, 8 ядра, до 2.0 GHz)',
      ram: '4 GB LPDDR4X (базова за мултитаскинг)',
      storage: '64 GB eMMC 5.1 (~250 MB/s четене)',
      display: '6.5" IPS LCD, 90 Hz, 1600x720 (HD+)',
      camera: '50 MP основна + 2 MP сензор за дълбочина (1080p 30fps)',
      battery: '5000 mAh (18W жично зареждане)',
      connectivity: '4G LTE, Wi-Fi 5 (ac), Bluetooth 5.0, NFC, 3.5mm жак',
      port: 'USB-C (стандарт USB 2.0, до 40 MB/s)',
      priceIndex: '~130 - 180 €',
      idealFor: 'Текстови съобщения, телефонни разговори, социални мрежи, електронно банкиране и леки приложения за обучение.'
    },
    {
      id: 'creator',
      name: 'Мултимедиен флагман',
      soc: 'Snapdragon 8 Gen 3 / Apple A17 Pro (3-4nm, мощен NPU/ISP)',
      ram: '12 GB LPDDR5X (свръхбърза памет)',
      storage: '512 GB UFS 4.0 / NVMe (~4200 MB/s четене)',
      display: '6.8" LTPO AMOLED 1-120 Hz, 3120x1440 (QHD+), 2600 нита',
      camera: '50 MP 1" сензор + 50 MP 5x Перископ + 50 MP Ultrawide (8K / 4K 120fps)',
      battery: '5000 mAh (45W жично + 15W безжично зареждане)',
      connectivity: '5G Dual-SIM, Wi-Fi 7, Bluetooth 5.4, Ultra-Wideband (UWB)',
      port: 'USB-C (стандарт USB 3.2 Gen 2, до 10 Gbps + DisplayPort)',
      priceIndex: '~900 - 1300 €',
      idealFor: 'Тежък мобилен видеомонтаж, 4K/8K заснемане, мобилен изкуствен интелект на устройството (on-device AI) и професионална фотография.'
    },
    {
      id: 'tablet',
      name: 'Образователен таблет',
      soc: '8-ядрен енергоспестяващ процесор (6nm, до 2.4 GHz)',
      ram: '6 GB LPDDR4X',
      storage: '128 GB UFS 2.2 (+ слот за microSD карта до 1 TB)',
      display: '11.0" IPS LCD, 90 Hz, 2000x1200 (2K), активен стилус',
      camera: '13 MP задна + 8 MP предна широкоъгълна (центриране при уроци)',
      battery: '7500 mAh (целодневна работа в училище)',
      connectivity: 'Wi-Fi 6, Bluetooth 5.2, 4 стерео говорителя с Dolby Atmos',
      port: 'USB-C (стандарт USB 2.0 с OTG поддръжка)',
      priceIndex: '~230 - 330 €',
      idealFor: 'Четене на електронни учебници и PDF материали, водене на ръкописни бележки с писалка, онлайн уроци и мултитаскинг с два прозореца.'
    },
    {
      id: 'gaming',
      name: 'Геймърски модел',
      soc: 'Овърклокнат 4nm SoC с медна изпарителна камера (Vapor Chamber)',
      ram: '16 GB LPDDR5X',
      storage: '512 GB UFS 4.0',
      display: '6.78" AMOLED, 165 Hz опресняване, 720 Hz тъч семплиране',
      camera: '50 MP + 13 MP (оптимизирана за стрийминг с предна камера)',
      battery: '6000 mAh (двуклетъчна батерия с 120W хиперзареждане)',
      connectivity: '5G с оптимизиран антенен масив, Wi-Fi 7, ултразвукови тригери за пръсти',
      port: 'Двоен USB-C (страничен порт за зареждане по време на игра)',
      priceIndex: '~700 - 970 €',
      idealFor: 'Тежки 3D мобилни игри с постоянни 90-120 кадъра в секунда (FPS), продължително натоварване без прегряване (термален throttling).'
    }
  ];

  const scenarios = [
    {
      id: 'scen-1',
      title: 'Видеовлогър и училищен репортер',
      task: 'Ани подготвя училищни видеорепортажи. Изисква се запис на 4K видео при 60 кадъра/сек, бърз монтаж на телефона и светкавично прехвърляне на 20 GB файлове към лаптоп без интернет.',
      bestDeviceId: 'creator',
      explanation: 'Правилният избор е **Мултимедийният флагман**. Защо? Защото разполага с мощен ISP за 4K видео, бърза UFS 4.0 памет за гладък монтаж и най-важното - **USB 3.2 Gen 2 порт**, който прехвърля 20 GB за по-малко от 30 секунди! Бюджетният телефон има USB 2.0 порт и същият трансфер би отнел над 9 минути.'
    },
    {
      id: 'scen-2',
      title: 'Математика, чертане и електронни учебници',
      task: 'Борис търси дигитално устройство за училище, на което да отваря едновременно PDF учебник и електронен тетрадков лист, да чертае геометрични фигури с писалка и батерията да издържа цял учебен ден.',
      bestDeviceId: 'tablet',
      explanation: 'Правилният избор е **Образователният таблет**. 11-инчовият екран дава достатъчно площ за разделен екран (Split-screen), писалката позволява прецизни математически чертежи, а голямата батерия от 7500 mAh осигурява надеждна автономност.'
    },
    {
      id: 'scen-3',
      title: 'Ежедневна комуникация при разумен бюджет',
      task: 'Калоян иска надежден телефон за ежедневни разговори, WhatsApp, чат с приятели, навигация в града и социални мрежи, като бюджетът му е ограничен до 150 €.',
      bestDeviceId: 'budget',
      explanation: 'Правилният избор е **Бюджетният модел**. За тези задачи не е необходим скъп 4nm процесор или 8K камера. 4 GB RAM и 5000 mAh батерия с енергоспестяващ IPS екран осигуряват над 1.5 дни комфортна работа на достъпна цена.'
    }
  ];

  const spec = (label: string, value: string) => `
    <div class="sbx-note">
      <div class="sbx-note-label">${label}</div>
      <div class="sbx-note-value">${esc(value)}</div>
    </div>`;

  return `
    <div id="${esc(id)}" class="mobile-device-profiler-wrapper sbx">
      ${title ? `<div class="lb-viz-title lb-viz-pill sbx-title">${esc(title)}</div>` : ''}
      ${subtitle ? `<p class="sbx-intro">${esc(subtitle)}</p>` : ''}

      <div class="sbx-modes">
        ${devices.map((d, idx) => `
          <button type="button" class="sbx-btn device-tab-btn${idx === 0 ? ' active' : ''}" data-device="${d.id}">${esc(d.name)}</button>
        `).join('')}
      </div>

      <div class="sbx-panel mdp-panel">
        ${devices.map((d, idx) => `
          <div class="device-spec-card" data-spec="${d.id}"${idx === 0 ? '' : ' hidden'}>
            <div class="sbx-titlebar">
              <span class="sbx-dots"><i></i><i></i><i></i></span>
              <span class="sbx-wintitle">${esc(d.name)}</span>
              <span class="mdp-price">Ориентировъчна цена: <strong>${esc(d.priceIndex)}</strong></span>
            </div>
            <div class="sbx-panel-body">
              <div class="mdp-specs">
                ${spec('Процесор (SoC)', d.soc)}
                ${spec('Оперативна памет (RAM)', d.ram)}
                ${spec('Вградена памет за файлове', d.storage)}
                ${spec('Дисплей и опресняване', d.display)}
                ${spec('Батерия и зареждане', d.battery)}
                ${spec('USB-C порт и трансфер', d.port)}
              </div>
              <div class="sbx-feedback" data-level="ok"><i class="fas fa-check"></i><span><strong>Оптимално приложение:</strong> ${esc(d.idealFor)}</span></div>
            </div>
          </div>
        `).join('')}
      </div>

      <div class="interactive-matching-card mdp-task-card">
        <header class="interactive-matching-header">
          <h3>Кое устройство е най-подходящо?</h3>
        </header>
          ${scenarios.map((sc, idx) => `
            <div class="mdp-scenario">
              <div class="mdp-head"><span class="matching-num">${idx + 1}</span><strong>${esc(sc.title)}</strong></div>
              <p class="mdp-task">${esc(sc.task)}</p>
              <div class="mdp-choices">
                ${devices.map(d => `
                  <button type="button" class="sbx-btn sbx-switch scenario-choice-btn" data-scenario="${sc.id}" data-chosen="${d.id}" data-correct="${sc.bestDeviceId}">${esc(d.name)}</button>
                `).join('')}
              </div>
              <div class="sbx-feedback scenario-feedback" data-feedback="${sc.id}" role="status" hidden></div>
            </div>
          `).join('')}
      </div>
    </div>
  `;
}

export function init(comp: ComponentData) {
  const root = document.getElementById(comp.id || 'comp-device-profiler');
  if (!root || root.dataset.ready) return;
  root.dataset.ready = '1';

  const tabBtns = root.querySelectorAll<HTMLElement>('.device-tab-btn');
  const specCards = root.querySelectorAll<HTMLElement>('.device-spec-card');

  tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const devId = btn.getAttribute('data-device');
      tabBtns.forEach(b => b.classList.toggle('active', b === btn));
      specCards.forEach(card => { card.hidden = card.getAttribute('data-spec') !== devId; });
    });
  });

  const explanations: Record<string, string> = {
    'scen-1': '<strong>Отличен избор!</strong> Мултимедийният флагман разполага с UFS 4.0 за бърз 4K монтаж и <strong>USB 3.2 Gen 2 порт (до 10 Gbps)</strong>, който прехвърля 20 GB за ~25 секунди. На бюджетен модел с USB 2.0 това би отнело 9 минути.',
    'scen-2': '<strong>Точно така!</strong> 11-инчовият екран дава нужната площ за разделяне на екрана между учебник и тетрадка, стилусът е перфектен за чертане, а батерията 7500 mAh издържа над 10 часа учене.',
    'scen-3': '<strong>Правилен избор!</strong> За чат, WhatsApp и браузване няма нужда от скъп флагмански чип - бюджетният модел с 5000 mAh батерия изпълнява тези задачи перфектно на ниска цена.'
  };

  const choiceBtns = root.querySelectorAll<HTMLElement>('.scenario-choice-btn');
  choiceBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const scenId = btn.getAttribute('data-scenario')!;
      const isCorrect = btn.getAttribute('data-chosen') === btn.getAttribute('data-correct');
      const box = root.querySelector<HTMLElement>(`[data-feedback="${scenId}"]`)!;

      root.querySelectorAll<HTMLElement>(`.scenario-choice-btn[data-scenario="${scenId}"]`)
        .forEach(b => b.removeAttribute('data-state'));
      btn.setAttribute('data-state', isCorrect ? 'ok' : 'crit');

      box.hidden = false;
      box.setAttribute('data-level', isCorrect ? 'ok' : 'crit');
      box.innerHTML = isCorrect
        ? `<i class="fas fa-check"></i><span>${explanations[scenId]}</span>`
        : '<i class="fas fa-triangle-exclamation"></i><span><strong>Не съвсем.</strong> Проверете изискванията за скорост на пренос (USB стандарт), размер на екрана или бюджета и опитайте отново.</span>';
    });
  });
}
