import { blenderExamples } from './blender-examples.js';
import { section, summary, block, list, callout } from './game-article-parts.js';
import { resolveMediaUrl } from '../utils/media.js';

const escapeHtml = (value: any) => String(value).replace(/[&<>"']/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch as '&' | '<' | '>' | '"' | "'"]));
const model = (id: string) => blenderExamples.find(item => item.id === id);

// Reduced copies of the input blueprints (the originals stay in the models project).
const blueprints: [string, string, number][] = [
  ['stk-001', 'Тревен блок', 791], ['stk-002', 'Земен блок', 747], ['stk-003', 'Каменен блок', 747],
  ['stk-004', 'Блок от каменни тухли', 840], ['stk-005', 'Блок от дървени дъски', 791], ['stk-006', 'Воден блок', 791],
  ['stk-007', 'Блок от светъл камък', 791], ['stk-008', 'Сегмент от покривна плочка', 840]
];

function blueprintGallery() {
  return `<div class="blender-blueprints" role="list" aria-label="Blueprint листове от STK-001 до STK-008">
            ${blueprints.map(([id, title, height]) => `<figure role="listitem"><img src="${resolveMediaUrl(`blog/blender/blueprints/${id}.webp`)}" width="560" height="${height}" loading="lazy" alt="Blueprint ${id.toUpperCase()}: ${title}. Разгъвка, шест изгледа и сглобен вид."><figcaption><strong>${id.toUpperCase()}</strong> ${title}</figcaption></figure>`).join('\n            ')}
          </div>`;
}

function snippet(id: string, title: string, code: string) {
  return `<div class="code-wrap">
            <div class="code-bar"><div class="code-bar-left"><div class="code-dots"><div class="code-dot d-r"></div><div class="code-dot d-y"></div><div class="code-dot d-g"></div></div><span class="code-fname">${escapeHtml(title)}</span></div><button type="button" class="code-copy-btn" data-target="${id}">Копирай</button></div>
            <pre class="code-body" id="${id}">${escapeHtml(code)}</pre>
          </div>`;
}

// One viewer per model. It follows the text that presents the model and loads when it is scrolled near.
function viewer(id: string) {
  const item = model(id);
  return `<div class="blender-viewer" data-glb-viewer data-model="${item!.id}">
            <div class="blender-stage" aria-busy="true">
              <canvas tabindex="0" aria-label="Интерактивен 3D модел: ${escapeHtml(item!.title)}. Стрелки: въртене. Плюс и минус: приближаване. Home: начален изглед."></canvas>
              <div class="blender-toolbar" role="group" aria-label="Управление на модела: ${escapeHtml(item!.title)}">
                <button type="button" data-action="wire" aria-pressed="false">Мрежа</button>
                <button type="button" data-action="rotate" aria-pressed="false">Автовъртене</button>
                <button type="button" data-action="retry">Презареди</button>
                <a data-model-download href="${item!.url}" download>Изтегли GLB</a>
              </div>
              <p class="blender-status" role="status" aria-live="polite">Моделът се зарежда, когато стигнеш до него.</p>
            </div>
          </div>`;
}

// The note, the source excerpt and the explanation that go under a model.
function afterViewer(id: string, index: number) {
  const item = model(id);
  return `${callout(index, escapeHtml(item!.note))}
          ${snippet(`blender-code-${item!.id}`, item!.file, item!.code)}
          <p>${escapeHtml(item!.explanation)}</p>`;
}

export function renderBlenderArticle() {
  const knightCardSrc = resolveMediaUrl('blog/blender/blender-knight-card.webp');
  return `<div class="tutorial-view-container blender-article">
      <div class="tutorial-top-bar">
        <a href="#/blog" class="tutorial-back-btn"><i class="fa-solid fa-arrow-left"></i> Обратно</a>
      </div>

      <header class="tut-header tut-header-split theme-blender">
        <div class="tut-header-inner">
          <div class="tut-header-left"><img class="tut-header-avatar-large gp-header-image gp-header-image-contain" src="${knightCardSrc}" data-media-src="blog/blender/blender-knight-card.webp" onerror="window.__portfolioMediaFallback && window.__portfolioMediaFallback(this)" width="900" height="1200" alt="Воксел рицарят, един от моделите в публикацията."></div>
          <div class="tut-header-right">
            <div class="tut-header-meta">TUTORIAL // BLENDER &amp; PYTHON // MCP // GLB</div>
            <h1>От blueprint до 3D модел с Blender и AI</h1>
            <p>Как работят Blender и Blender MCP, как от изображение се стига до 3D модел и как проверен GLB файл се показва в браузъра.</p>
            <div class="tut-header-nav" aria-label="Раздели на публикацията">
              <a href="#blender-what" class="tut-header-pill">1. Blender</a>
              <a href="#blender-mcp" class="tut-header-pill">2. Blender MCP</a>
              <a href="#blender-blueprint" class="tut-header-pill">3. Blueprint и GLB</a>
              <a href="#blender-grass" class="tut-header-pill">4. Тревен блок</a>
              <a href="#blender-dirt" class="tut-header-pill">5. Земен блок</a>
              <a href="#blender-voxel" class="tut-header-pill">6. Воксел герои</a>
              <a href="#blender-check" class="tut-header-pill">7. Проверка</a>
              <a href="#blender-browser" class="tut-header-pill">8. Браузър</a>
            </div>
          </div>
        </div>
      </header>

      <main class="tut-main">
        ${section('blender-what', 1, 'Какво е Blender?', [
          block('Програма за сцени от обекти', `<p><strong>Blender</strong> е безплатна програма с отворен код за 3D моделиране, материали, анимация и рендериране. Всичко в нея е сцена от обекти. Всеки обект има геометрия, материали и позиция в пространството.</p>
              <div class="overview">
                <div class="ov-card"><div class="icon">🧊</div><h3>Mesh</h3><p>Геометрия от върхове, ръбове и стени. В игрите и в браузъра стените са триъгълници.</p></div>
                <div class="ov-card"><div class="icon">🎨</div><h3>Материал</h3><p>Цветът и повърхността на обекта.</p></div>
                <div class="ov-card"><div class="icon">🗺️</div><h3>UV и текстура</h3><p>UV казва как плоската картинка се опъва върху мрежата.</p></div>
                <div class="ov-card"><div class="icon">🐍</div><h3>Python</h3><p>Сцената се управлява с код чрез модула <code>bpy</code>.</p></div>
              </div>
              ${callout(1, '<strong>Всичко, което се прави с мишката, може да се опише и с код.</strong> Затова един модел може да се построи отново от същия скрипт и да се провери по един и същ начин.')}`)
        ].join('\n          '), 'blender-section')}

        ${section('blender-mcp', 2, 'Какво са MCP и Blender MCP?', [
          block('Протоколът и мостът към Blender', `<p><strong>MCP</strong> (Model Context Protocol) е протокол, чрез който AI агент използва инструменти на други програми. MCP не моделира сам. Той е канал между агента и програмата.</p>
              <p><strong>Blender MCP</strong> свързва агента с отворен Blender. Агентът изпраща Python код, Blender го изпълнява в отворената сцена и връща резултата. Така агентът може да създава обекти, да чете сцената и да проверява какво е направил.</p>
              <div class="overview">
                <div class="ov-card"><div class="icon">🧑</div><h3>Човекът</h3><p>Дава референцията, посочва несъответствията и приема визуалния резултат.</p></div>
                <div class="ov-card"><div class="icon">🤖</div><h3>AI агентът</h3><p>Анализира, пише Python, изпълнява проверки и прави целеви корекции.</p></div>
                <div class="ov-card"><div class="icon">🧊</div><h3>Blender</h3><p>Изпълнява геометрията, UV, материалите, bake и експорта.</p></div>
              </div>`),
          block('Локалният клиент в проекта', `<p>В този проект има и малък локален клиент към Blender на <code>127.0.0.1:9876</code>. Той изпраща JSON команда <code>execute_code</code>. Това е проверимият механизъм. Не всеки socket или Python скрипт е MCP сървър.</p>
              ${snippet('blender-bridge-code', 'blender_bridge.py', 'with socket.create_connection(("127.0.0.1", 9876), timeout=15) as connection:\n    connection.settimeout(180)\n    connection.sendall(json.dumps({"type": command, "params": params}).encode())')}
              <p>Откъсът показва транспорта, а не целия клиент. Получаването на отговора и обработката на грешки са в работния скрипт.</p>
              ${callout(2, '<strong>Внимание:</strong> изпълненият код има достъп до сцената и файловете. Използваме само доверени локални скриптове и не отваряме моста към публичната мрежа.')}
              ${list(2, ['<strong>Интерактивна сесия</strong> - мостът променя отворената сцена. Подходящ е за целеви корекции. Не стартираме паралелен rebuild.', '<strong>Отделен процес</strong> - Blender във фонов режим изгражда или проверява модела изолирано. Така повторният импорт на GLB не изтрива работната сцена.'], 'Два начина за работа')}`)
        ].join('\n          '), 'blender-section')}

        ${section('blender-blueprint', 3, 'Blueprint, GLB и Three.js', [
          block('Какво е blueprint и как се чете', `<p><strong>Blueprint</strong> е входното изображение на модела. То показва видимите страни и рисунъка, но не описва непременно дълбочината, скритите повърхности и радиусите на ръбовете. Затова първо отделяме наблюдаваното от избраното.</p>
              ${list(3, ['Разпознаваме панелите, ориентацията и съседните страни.', 'Извеждаме основния обем и характерния силует.', 'Отделяме рисунъка от реалния релеф и изключваме печатните линии.', 'Записваме неизвестните, вместо да измисляме точни размери.'], 'Как четем blueprint')}
              <p>Входът в този проект са blueprint листове от STK-001 до STK-008. Те са за хартиено моделиране. Всеки лист има разгъвка с линии за рязане и сгъване, шест изгледа (отгоре, отпред, отдясно, отляво, отзад и отдолу) и рисунка на сглобения модел.</p>
              ${blueprintGallery()}`),
          block('GLB файлът и Three.js', `<p><strong>GLB</strong> е двоичен glTF файл. В един файл са геометрията, материалите и текстурите. Затова е удобен за показване в браузър. <strong>Three.js</strong> е JavaScript библиотека, която зарежда GLB и го показва с WebGL.</p>
              <p>Проектът е подреден така, че входът, кодът, работните файлове и готовите модели да не се смесват.</p>
              ${snippet('blender-storage-code', 'Организация на проекта', 'blueprints/  → входни изображения и референции\nscripts/     → параметрични източници и проверки\nwork/        → редактируеми BLEND, текстури и отчети\nassets/      → готови GLB с вградени текстури')}
              ${callout(3, '<strong>GLB е файлът за показване, а не заместител на BLEND източника.</strong> Редактируемите източници остават в проекта на моделите, а в портфолиото копираме само проверените експорти.')}`)
        ].join('\n          '), 'blender-section')}

        ${section('blender-grass', 4, 'Първи пример: тревен блок', [
          block('Реален силует и процес', `<p>Тревният блок изисква реален силует. Капките и листата не могат да се заменят с рисунка върху куб, затова са реална непрозрачна геометрия. Моделът е два mesh обекта: почва и тревна обвивка с листа.</p>
              <p>Мрежата се строи от <code>block_geometry.py</code>. Той задава игровата геометрия, плътните източници за bake и UV островите. <code>asset_pipeline.py</code> изпълнява <strong>build → bake → assemble → save</strong>, а <code>refine_block.py</code> стартира целия процес. Цветът и tangent-space normal map се изпичат в атласи 2048 × 2048. Временните bake обекти не се експортират.</p>`),
          block('Моделът в 3D', `${viewer('stk-001')}
              ${afterViewer('stk-001', 4)}
              ${callout(4, 'Normal map променя възприеманото осветяване, а не външния силует. Повече сегменти се добавят за измерим ефект, а не за запълване на бюджета.')}`)
        ].join('\n          '), 'blender-section')}

        ${section('blender-dirt', 5, 'Втори пример: земен блок', [
          block('Рисунката носи детайла', `<p>Земният блок има по-проста мрежа. Цветният детайл идва от шест панела на blueprint-а, подредени в един атлас. Рисунката носи голяма част от детайла и той не се превръща в допълнителна геометрия. Различните задачи имат различна цена в геометрия.</p>
              ${viewer('stk-002')}
              ${afterViewer('stk-002', 5)}`)
        ].join('\n          '), 'blender-section')}

        ${section('blender-voxel', 6, 'Воксел герои: първо частите, после героят', [
          block('Какво е воксел модел', `<p>Вокселът е малък куб, а воксел моделът е изграден само от такива кубчета. Лесно се строят с код и мрежата им е малка. За блога направихме два воксел героя.</p>`),
          block('Аватарът: от спрайт', `<p>Аватарът е направен директно от пиксел арт спрайт. Един пиксел е един воксел, а фигурата е висока един метър. Моделът има седем части: глава, шапка, козирка, очила, тяло, лаптоп и екран. Екранът на лаптопа свети.</p>
              ${viewer('avatar')}
              ${afterViewer('avatar', 6)}`),
          block('Рицарят: от части', `<p>При рицаря опитахме същия метод с гладка рисунка. Получи се плосък релеф, на който не се разбира къде е рамото и къде е ръката. Затова го направихме на два етапа.</p>
              ${list(6, ['Първо проектираме всяка част като отделно цяло тяло: шлем с корона и рога, торс, колан, пагон, ръка, крак, ботуш, табард, наметало и брадва.', 'После ги сглобяваме на точни места. Лявата част е огледало на дясната и се описва само веднъж.', 'Автоматични тестове пазят сглобката. Те проверяват, че частите са цели, не се пресичат и се докосват, а героят стои на пода и държи оръжието.'], 'Двата етапа на рицаря')}
              <p>Рицарят е висок два метра и е от 17 обекта. Светят само зелените камъни.</p>
              ${viewer('knight')}
              ${afterViewer('knight', 6)}
              ${callout(6, '<strong>Спрайтът дава пропорции, положения и цветове, но не и дълбочина.</strong> Тя е проектантско решение и е казана при всеки модел.')}`)
        ].join('\n          '), 'blender-section')}

        ${section('blender-check', 7, 'Кога моделът е готов?', [
          block('Две части на проверката', `<p>Скриптът, който завършва без грешка, не доказва, че моделът е добър. Затова проверката има две части.</p>
              ${list(7, ['<strong>Техническа проверка</strong> - брой триъгълници и размери, затвореност, ориентация на лицата и нормали, UV, вградени текстури и normal map, повторен импорт на GLB в чиста сцена.', '<strong>Визуално приемане</strong> - силуетът спрямо референцията, горна, долна и четирите странични посоки, коси и ниски ъгли около вдлъбнатините, шевове, ръбове и материален вид в Blender.'], 'Техническа проверка и визуално приемане')}
              ${callout(7, '<strong>Затворена мрежа сама по себе си не изключва</strong> самопресичания, грешни пропорции или неподходяща текстура. Когато резултатът не съвпада, коригираме конкретната причина и повтаряме проверките. Не обявяваме визуално приемане само защото скриптът е завършил успешно.')}`)
        ].join('\n          '), 'blender-section')}

        ${section('blender-browser', 8, 'Как се показва в браузъра', [
          block('Визуализаторът с Three.js', `<p>Визуализаторите по-горе използват Three.js, GLTFLoader и OrbitControls. Моделът се центрира за преглед, без да се променя изходният файл. Бутонът за мрежата показва триъгълниците на същия експорт, но не е диагностика за всички възможни дефекти.</p>
              ${snippet('blender-web-code', 'glb-viewer.js', 'const loader = new GLTFLoader();\nconst gltf = await loader.loadAsync(model.url);\nconst box = new THREE.Box3().setFromObject(gltf.scene);\nconst center = box.getCenter(new THREE.Vector3());\ngltf.scene.position.sub(center);\nscene.add(gltf.scene);')}
              <p>Това е основата, а не целият визуализатор. Реалната реализация добавя камера, осветление, оразмеряване, състояния при грешка и освобождаване на ресурсите. Всеки модел се зарежда едва когато се доближиш до него. Спираме обновяването извън видимата област и освобождаваме геометрията и текстурите при напускане на страницата.</p>
              ${callout(8, '<strong>Четири модела в тази страница не доказват производителност на цяла игра.</strong> Instancing, LOD и измервания на целевите устройства са отделен етап и няма обещана FPS гаранция.')}`)
        ].join('\n          '), 'blender-section')}

        ${summary('От изображение към модел', '<p><strong>Blender</strong> моделира, а Python описва геометрията. <strong>Blender MCP</strong> позволява на AI агент да управлява отворения Blender. Референцията, кодът и проверките са отделни стъпки. Резултатът е GLB файл, който Three.js показва в страницата. Съвпадение с референцията се обявява едва след преглед от човек.</p>', 'blender-section')}
      </main>
    </div>`;
}

let viewers: any[] = [];
let observer: any = null;
let generation = 0;

function showFailure(root: HTMLElement, error: any) {
  const status = root.querySelector<HTMLElement>('[role="status"]')!;
  status.hidden = false;
  status.textContent = `Визуализаторът не е достъпен. Можеш да изтеглиш GLB файла и да го отвориш в Blender. Причина: ${error?.message || error}.`;
  root.querySelector('.blender-stage')!.setAttribute('aria-busy', 'false');
  console.error('GLB viewer:', error);
}

export async function initBlenderArticle() {
  const token = ++generation;
  const roots = [...document.querySelectorAll<HTMLElement>('[data-glb-viewer]')];
  if (!roots.length) return;
  let viewerModule;
  try {
    viewerModule = await import('./glb-viewer.js');
  } catch (error) {
    if (token === generation) roots.forEach(root => showFailure(root, error));
    return;
  }
  if (token !== generation) return;
  observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      const root = entry.target as HTMLElement;
      observer.unobserve(root);
      const item = model(root.dataset.model!);
      if (!item || !root.isConnected || token !== generation) continue;
      try {
        viewers.push(viewerModule.createGlbViewer(root, item));
      } catch (error) {
        showFailure(root, error);
      }
    }
  }, { rootMargin: '400px 0px' });
  roots.forEach(root => observer.observe(root));
}

export function cleanupBlenderArticle() {
  generation += 1;
  observer?.disconnect();
  observer = null;
  viewers.forEach(item => item.dispose());
  viewers = [];
}
