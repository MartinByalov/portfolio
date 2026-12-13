// OS architecture stack component: 5-layer hardware/software stack with fault isolation

function esc(value: unknown) {
  return String(value == null ? '' : value).replace(/[&<>"']/g, ch => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  }[ch as '&' | '<' | '>' | '"' | "'"]));
}

const SCENARIOS = [
  {
    id: 'save-file',
    title: 'Запазване',
    icon: 'fas fa-floppy-disk',
    desc: 'Потребителят натиска „Запази“ в текстов редактор (Word / Writer).',
    steps: [
      { layer: 'user', text: 'Потребителят кликва върху бутона „Запази“ в приложението.' },
      { layer: 'apps', text: 'Текстовият редактор форматира данните в текстов файл и извиква системна заявка (System API Call).' },
      { layer: 'shell', text: 'Потребителският интерфейс / Shell проверява името на файла и пътя в избраната папка.' },
      { layer: 'kernel', text: 'Ядрото на ОС (Kernel) разпределя дискови блокове, проверява правата за запис и планира операцията в опашката на диска.' },
      { layer: 'drivers', text: 'Драйверът за дисковия контролер превежда заявката в команди за запис (NVMe / SATA протокол).' },
      { layer: 'hardware', text: 'SSD устройството физически записва байтовете във флаш паметта. Файлът е надеждно съхранен.' }
    ]
  },
  {
    id: 'print-doc',
    title: 'Печат',
    icon: 'fas fa-print',
    desc: 'Потребителят изпраща доклад към лазерен принтер.',
    steps: [
      { layer: 'user', text: 'Потребителят избира „Печат“ (Ctrl + P) и задава 2 копия.' },
      { layer: 'apps', text: 'Приложението подготвя векторно графично представяне на страницата.' },
      { layer: 'shell', text: 'Графичният диалогов прозорец за печат предава настройките към системната услуга за печат.' },
      { layer: 'kernel', text: 'Услугата за печат (Print Spooler) нарежда документа в опашка, а ядрото ѝ осигурява памет и достъп до принтера.' },
      { layer: 'drivers', text: 'Специализираният драйвер на принтера превежда графичните страници на команден език за съответния принтер.' },
      { layer: 'hardware', text: 'USB/Wi-Fi интерфейсът предава данните; печатащият механизъм на принтера нанася тонера върху листа.' }
    ]
  },
  {
    id: 'play-game',
    title: 'Игра',
    icon: 'fas fa-gamepad',
    desc: 'Стартиране на видеоигра с 3D графика, звук и мрежова игра.',
    steps: [
      { layer: 'user', text: 'Потребителят кликва двукратно върху иконата на играта на работния плот.' },
      { layer: 'apps', text: 'Изпълнимият файл (game.exe) изисква зареждане на 3D модели, звуци и мрежова връзка.' },
      { layer: 'shell', text: 'Shell създава графичен прозорец на играта в цял екран.' },
      { layer: 'kernel', text: 'Ядрото заделя RAM, стартира процеси с висок приоритет и координира нишките за процесора.' },
      { layer: 'drivers', text: 'Драйверите за графичната и звуковата карта изпълняват заявките, подадени чрез DirectX или Vulkan.' },
      { layer: 'hardware', text: 'GPU изчислява милиони полигони в секунда, RAM зарежда нивата, а мрежовата карта изпраща пакети към сървъра.' }
    ]
  }
];

export function render(comp: ComponentData) {
  const id = comp.id || 'os-architecture-stack';
  const title = comp.title || '';
  const subtitle = comp.subtitle || '';

  const scenarios = comp.scenarios || SCENARIOS;

  const layers = layersOf();

  return `
    <div id="${esc(id)}" class="os-architecture-stack sbx">
      ${title ? `<div class="lb-viz-title lb-viz-pill sbx-title">${esc(title)}</div>` : ''}
      ${subtitle ? `<p class="sbx-intro">${esc(subtitle)}</p>` : ''}

      <div class="sbx-label">Сценарий</div>
      <div class="sbx-modes">
        ${scenarios.map((sc: any, idx: number) => `
          <button type="button" class="sbx-btn os-scenario-btn${idx === 0 ? ' active' : ''}" data-scenario-idx="${idx}"><i class="${esc(sc.icon)}"></i> ${esc(sc.title)}</button>
        `).join('')}
        <button type="button" class="sbx-btn os-trace-play-btn"><i class="fas fa-play"></i> Стартирай</button>
      </div>

      <div class="sbx-cols">
        <div class="sbx-panel os-layers">
          <div class="sbx-titlebar"><span class="sbx-wintitle">Слоеве на системата</span></div>
          <div class="sbx-panel-body">
            <div class="sbx-blocks">
              ${layers.map((l, i) => `
                <button type="button" class="sbx-block os-layer${i === 0 ? ' active' : ''}" data-layer-id="${l.id}">
                  <span class="sbx-block-head"><span class="sbx-block-ico">${i + 1}</span><span class="sbx-block-name">${esc(l.name)}</span></span>
                </button>
              `).join('')}
            </div>
          </div>
        </div>

        <div class="sbx-panel">
          <div class="sbx-titlebar"><span class="sbx-wintitle">Инспекция на слоя</span></div>
          <div class="sbx-panel-body">
            <div class="sbx-detail-title os-detail-title">${esc(layers[0].name)}</div>
            <p class="sbx-detail-text os-detail-text">${esc(layers[0].role)}</p>
            <div class="sbx-note">
              <div class="sbx-note-label">Сценарий</div>
              <div class="sbx-note-value os-scenario-desc-text">${esc(scenarios[0].desc)}</div>
            </div>
            <div class="sbx-note">
              <div class="sbx-note-label">Действие на слоя в сценария</div>
              <div class="sbx-note-value os-step-text">${esc(scenarios[0].steps[0].text)}</div>
            </div>
          </div>
        </div>
      </div>

      <div class="os-isolation">
        <div class="sbx-label">Какво би се случило, ако липсва даден софтуерен слой?</div>
        <div class="sbx-row">
          <button type="button" class="sbx-btn os-isolation-btn" data-missing="drivers">Без драйвери</button>
          <button type="button" class="sbx-btn os-isolation-btn" data-missing="kernel">Без операционна система (ядро)</button>
          <button type="button" class="sbx-btn os-isolation-btn" data-missing="shell">Без графична обвивка (GUI)</button>
        </div>
        <div class="sbx-note os-isolation-result" aria-live="polite" hidden></div>
      </div>
    </div>
  `;
}

function layersOf() {
  return [
    { id: 'user', name: 'Потребител (User)', role: 'Човекът, който работи, учи, твори или играе' },
    { id: 'apps', name: 'Приложен софтуер (Applications)', role: 'Програми за конкретни задачи (Word, Chrome, Игри, Photoshop)' },
    { id: 'shell', name: 'Потребителски интерфейс / Обвивка (Shell)', role: 'Графична среда (GUI) или команден ред (CLI) за взаимодействие' },
    { id: 'kernel', name: 'Ядро на ОС (Kernel)', role: 'Сърцето на ОС - разпределя CPU, памет, процеси и сигурност' },
    { id: 'drivers', name: 'Системни услуги и драйвери (Drivers)', role: 'Специален софтуер, превеждащ командите на ОС към конкретния хардуер' },
    { id: 'hardware', name: 'Компютърен хардуер (Hardware)', role: 'Физическите компоненти (CPU, RAM, SSD, Видеокарта, Периферия)' }
  ];
}

export function init(comp: ComponentData) {
  const root = document.getElementById(comp.id || 'os-architecture-stack');
  if (!root) return;

  const scenarios = comp.scenarios || SCENARIOS;
  const layers = layersOf();
  let scenario = 0;
  let timer: ReturnType<typeof setInterval> | undefined;

  const all = (selector: string) => root.querySelectorAll<HTMLElement>(selector);
  const one = (selector: string) => root.querySelector<HTMLElement>(selector)!;
  const playBtn = one('.os-trace-play-btn') as HTMLButtonElement;

  function show(layerId: string) {
    const layer = layers.find(l => l.id === layerId)!;
    all('.os-layer').forEach(b => b.classList.toggle('active', b.dataset.layerId === layerId));
    one('.os-detail-title').textContent = layer.name;
    one('.os-detail-text').textContent = layer.role;
    one('.os-step-text').textContent = scenarios[scenario].steps.find((s: any) => s.layer === layerId)?.text || '';
  }

  function stop(label = '<i class="fas fa-play"></i> Стартирай') {
    clearInterval(timer);
    playBtn.innerHTML = label;
    playBtn.disabled = false;
  }

  all('.os-layer').forEach(btn => btn.addEventListener('click', () => { stop(); show(btn.dataset.layerId!); }));

  all('.os-scenario-btn').forEach(btn => btn.addEventListener('click', () => {
    stop();
    scenario = Number(btn.dataset.scenarioIdx);
    all('.os-scenario-btn').forEach(b => b.classList.toggle('active', b === btn));
    one('.os-scenario-desc-text').textContent = scenarios[scenario].desc;
    show('user');
  }));

  playBtn.addEventListener('click', () => {
    stop();
    const { steps } = scenarios[scenario];
    let i = 0;
    show(steps[i++].layer);
    playBtn.disabled = true;
    timer = setInterval(() => {
      if (i >= steps.length) return stop('<i class="fas fa-rotate-right"></i> Стартирай отново');
      show(steps[i++].layer);
    }, 1100);
  });

  const isolationData: Record<string, any> = {
    drivers: {
      content: 'Операционната система разпознава физическото устройство като „Непознато устройство“ (Unknown Device), но не знае неговия специфичен микроезик. Принтерът няма да отпечата нито един ред, звуковата карта ще остане без звук, а мощната видеокарта ще работи само с бавен базов софтуерен режим.'
    },
    kernel: {
      content: 'Всяка приложна програма би трябвало сама да знае как директно да програмира секторите на SSD диска и чиповете на RAM. Две едновременно отворени програми биха се презаписали взаимно в паметта и дискът би бил напълно разрушен от конфликти. Хардуерът без ОС е като оркестър без партитура и без диригент - настъпва пълен хаос!'
    },
    shell: {
      content: 'Компютърът и ядрото работят отлично, но потребителят не вижда прозорци, мишка, кошче или икони. Цялото управление се извършва изключително чрез въвеждане на текстови команди в черен терминал (Command Prompt / Linux Bash). Точно така работят повечето съвременни интернет сървъри и суперкомпютри!'
    }
  };

  all('.os-isolation-btn').forEach(btn => btn.addEventListener('click', () => {
    const missing = btn.dataset.missing!;
    all('.os-isolation-btn').forEach(b => b.classList.toggle('active', b === btn));
    all('.os-layer').forEach(b => b.classList.toggle('missing', b.dataset.layerId === missing));
    const result = one('.os-isolation-result');
    result.textContent = isolationData[missing].content;
    result.hidden = false;
  }));
}
