import { snippet, section, summary, block, plain, list, callout } from './game-article-parts.js';
import { renderRoomGallery, initRoomGalleries } from './room-gallery.js';
import { globeViewerMarkup, initGlobeViewers } from './globe-viewer.js';
import { openLightbox, closeLightbox } from '../components/lightbox.js';
import { shelfMarkup, warpDemoMarkup, fusionDemoMarkup, certificateDemoMarkup, initWorldDemos, applyDiminishingDelta } from './world-demos.js';
import { SCENERY } from './world-scenery.js';
import { resolveMediaUrl } from '../utils/media.js';

// One post, two parts. The first part is the story of a world on a globe in three views: the finished dioramas one by one, then the
// globe of hexagonal cells, then the dioramas on the globe, and after them a gallery of 3D rooms. The second part is about a secret drop
// (a schedule that clients cannot see, a push channel, a vault in Google Drive with the real artifacts, semantic fusion and a signed
// certificate) with three demos. The post describes the concepts and the technology, so the names of the projects are not used in the
// text. Numbers and excerpts come from the two projects (data files, scripts, code).

// One room is one zone, the pictures are the scenery of the zone.
const ROOMS = SCENERY.map((images, index) => ({
  title: `Зона ${index + 1}`,
  images: images.map(([file, width, height], position) => ({
    src: resolveMediaUrl(`blog/globe/scenery/${file}`),
    large: resolveMediaUrl(`blog/globe/scenery/${file.replace(/\.webp$/, '-l.webp')}`),
    width,
    height,
    alt: `Зона ${index + 1}, картина ${position + 1}: рисуван изглед към сцена от зоната.`
  }))
}));

// Cells of the globe by terrain (the source of the zones). The terrains are procedural categories, not measured land.
const TERRAINS = [['Океан', 4050], ['Гора', 728], ['Пустиня', 334], ['Тайга', 243], ['Река', 180], ['Тундра и лед', 165], ['Плитък океан', 116], ['Степ', 39], ['Тропическа зеленина', 16], ['Езеро', 11]];

const number = (value: any) => value.toLocaleString('bg-BG').replace(/ /g, ' ');

function bars(items: any, label: string, format = number) {
  const max = Math.max(...items.map(([, value]: any[]) => value));
  return `<ul class="wd-bars" aria-label="${label}">${items.map(([name, value]: any[]) => `<li><span>${name}</span><span class="wd-bar-track"><span class="wd-bar-fill" style="width:${(value / max) * 100}%"></span></span><span class="wd-bar-value">${format(value)}</span></li>`).join('')}</ul>`;
}

function part(numberOfPart: any, title: string, text: string, kind: string) {
  return `<div class="wd-part wd-part-${kind}"><span class="wd-part-number">Част ${numberOfPart}</span><div><h2>${title}</h2><p>${text}</p></div></div>`;
}

// How much a stat grows when the delta is +8, at different values (the rule of the certificates).
const DIMINISHING = [0, 25, 50, 75, 90].map(value => [`стойност ${value}`, applyDiminishingDelta(value, 8) - value]);

export function renderWorldArticle() {
  return `<div class="tutorial-view-container game-article world-article">
      <div class="tutorial-top-bar">
        <a href="#/blog" class="tutorial-back-btn"><i class="fa-solid fa-arrow-left"></i> Обратно</a>
      </div>

      <header class="tut-header tut-header-split theme-world">
        <div class="tut-header-inner">
          <div class="tut-header-left"><img class="tut-header-avatar-large gp-header-image" src="${resolveMediaUrl('blog/globe/cover-square.webp')}" width="480" height="480" alt="Рисувана ледена сцена с кула над водопади, мостове и остров в морето."></div>
          <div class="tut-header-right">
            <div class="tut-header-meta">TUTORIAL // THREE.JS (r165) &amp; H3 // CSS 3D // CLOUDFLARE &amp; WEBCRYPTO (ED25519)</div>
            <h1>Сферичен 3D глобус и криптографски сертификати с Three.js, H3, Cloudflare и WebCrypto</h1>
            <p>Как десет самостоятелни 3D диорами се компилират в двоични пакети и се проектират безшевно върху геодезична H3 мрежа от 5 882 клетки с Three.js, и как Cloudflare Durable Objects, Google Drive и WebCrypto (Ed25519) управляват синхронното раздаване и криптографското подписване на игрови артефакти.</p>
            <div class="tut-header-nav" aria-label="Раздели на публикацията">
              <a href="#wd-dioramas" class="tut-header-pill">1. Three.js пакети</a>
              <a href="#wd-cells" class="tut-header-pill">2. H3 геодезична мрежа</a>
              <a href="#wd-globe" class="tut-header-pill">3. Сферична проекция</a>
              <a href="#wd-gallery" class="tut-header-pill">4. CSS 3D галерия</a>
              <a href="#wd-warp" class="tut-header-pill">5. Durable Objects</a>
              <a href="#wd-vault" class="tut-header-pill">6. Drive &amp; KV кеш</a>
              <a href="#wd-fusion" class="tut-header-pill">7. Ed25519 и WebCrypto</a>
            </div>
          </div>
        </div>
      </header>

      <main class="tut-main">
        ${part(1, 'Сферичният 3D свят с Three.js, H3 геодезична мрежа и CSS 3D', 'Компилиране на процедурни Three.js сцени в двоични буфери, обратно азимутно проектиране върху сфера и топологично зашиване на границите между зоните.', 'world')}

        ${section('wd-dioramas', 1, 'Компилиране на Three.js диорами в двоични пакети за изпълнение', [
          plain(globeViewerMarkup('dioramas')),
          block('От изходен процедурен код до готов runtime пакет', `<p>Всяка от десетте реализирани зони (<code>TZ-001</code> до <code>TZ-010</code>) е разработена като самостоятелна 3D сцена с <strong>Three.js</strong> в отделен изходен HTML файл. Изпълнението на процедурния генератор директно при потребителя обаче би блокирало главната нишка на браузъра при зареждане на няколко съседни региона.</p>
              <p>Затова изходните HTML файлове служат единствено като материал за офлайн компилация. Всяка сцена спазва само външен договор за периметъра си (<code>*.boundary.json</code>), който описва дълбочината на релефа и водата по ръба, без да ограничава вътрешната геометрия или художествения стил на зоната.</p>`),
          block('Офлайн компилатор и семплиране на анимациите', `${list(1, [
            '<strong>Headless рендериране:</strong> компилаторът стартира локален сървър и безглав браузър, изчаква сцената да генерира цялата си геометрия и я подготвя за експорт.',
            '<strong>Изолиране на осветлението по зони:</strong> локалните светлинни постановки (<code>DIORAMA_LIGHT_RIGS</code> в <code>diorama-lighting.js</code>) се вграждат директно във фрагментните шейдъри на материалите, за да не осветява една диорама съседните зони върху глобуса.',
            '<strong>Семплиране на трансформации и частици:</strong> движението на обектите и емитерите на частици се записва при честота <strong>20 Hz</strong> в затворен цикъл от <strong>8 секунди</strong> (160 кадъра) в отделни двоични буфери.',
            '<strong>Автоматична валидация:</strong> преди запис пакетът се зарежда тестово, за да се потвърди целостта на всички буферни отмествания и канали за анимация.'
          ], 'Етапи на офлайн компилацията')}
              ${snippet('wd-package-code', 'Структура на компилиран пакет (TZ-001)', 'manifest.json    178 KB   метаданни, граници, версия на Three.js и списък с ръбове\nruntime.json     1,4 MB   йерархия на сцената, материали и буферни дескриптори\nruntime.bin      9,0 MB   сурови двоични буфери с върхове, нормали и индекси\nanimation.json    74 KB   описание на 425 анимационни канала (160 кадъра, 20 Hz)\nanimation.bin    15 MB    семплирани матрици на обекти и позиции на частици')}
              <p>Общият обем на една компилирана зона варира от <strong>1,6 MB</strong> (Зона 7) до <strong>25,7 MB</strong> (Зона 1). Петте файла образуват неделим пакет за изпълнение, който се доставя и кешира заедно.</p>
              ${callout(1, '<strong>Филтриране при респаун на частици:</strong> тъй като процесорните анимации са семплирани, при връщане на частица от края на траекторията обратно към излъчвателя линейната интерполация би създала видима черта през цялата сцена. Модулът <code>particle-playback.js</code> изчислява праг на максимална стъпка (<code>particleStepLimit</code> на база 75-ия персентил от преместванията) и при скок над него превключва директно към новата позиция (<code>blend = 0</code>).')}`),
          block('Хидратиране на типизирани масиви в браузъра', `${list(1, [
            'Паралелно изтегляне на петте файла с <code>Promise.all</code> (два от които като <code>ArrayBuffer</code>).',
            'Рекурсивно обхождане на JSON дървото (<code>hydrate</code>), при което всеки дескриптор <code>{ binary: { type, offset, length } }</code> се заменя на място със съответния типизиран масив (<code>Float32Array</code>, <code>Uint32Array</code> и др.) директно върху споделения буфер без копиране на памет.',
            'Реконструиране на Three.js обектите чрез <code>THREE.ObjectLoader().parseAsync(json)</code> и свързване на анимационните канали по <code>uuid</code>.',
            'Линейно смесване (lerp) между двата най-близки от 160-те семплирани кадъра при всеки цикъл на рендериране.'
          ], 'Поток на зареждане в globe-zone-loader.js')}
              ${snippet('wd-loader-code', 'globe-zone-loader.js', 'const [manifest, json, buffer, animation, animationBuffer] = await Promise.all([\n  get(\'manifest.json\').then(r => r.json()), get(\'runtime.json\').then(r => r.json()), get(\'runtime.bin\').then(r => r.arrayBuffer()),\n  get(\'animation.json\').then(r => r.json()), get(\'animation.bin\').then(r => r.arrayBuffer())\n]);\nif (manifest.threeVersion !== THREE.REVISION || manifest.mode !== \'globe\') throw new Error(\'Incompatible compiled globe zone \' + id);\nhydrate(json, buffer); hydrate(animation, animationBuffer);   // { binary: { type, offset, length } } -> typed array\nconst root = await new THREE.ObjectLoader().parseAsync(json);\n\nconst frame = (t % animation.duration) * animation.hz, a = Math.floor(frame) % animation.frames, b = (a + 1) % animation.frames;')}
              ${callout(1, '<strong>Строга обвързаност с ревизията на Three.js:</strong> вътрешният сериализиран формат на <code>ObjectLoader</code> и шейдърните плъгини зависят от точната версия на библиотеката. Тъй като пакетите са компилирани с <strong>Three.js r165</strong>, визуализаторът зарежда изолирано точно тази ревизия.')}`)
        ].join('\n          '), 'gp-section')}

        ${section('wd-cells', 2, 'Геодезична дискретизация на планетата с H3 на резолюция 2', [
          block('Индексиране на сферата с 5 882 клетки', `<p>За да се раздели сферичната повърхност на равномерни региони без изкривяванията на правоъгълната географска мрежа по полюсите, проектът използва йерархичната геопространствена система <strong>H3</strong> на резолюция 2. На това ниво планетата се покрива от точно <strong>5 882 клетки</strong>, всяка от които носи адрес, цвят и процедурна категория терен.</p>
              ${bars(TERRAINS, 'Разпределение на клетките по тип терен')}
              <p>Над две трети от клетките представляват дълбок или плитък океан (общо 4 166 клетки), което определя архипелажния характер на света - континентални брегове, фиорди и островни групи.</p>`),
          block('Триангулация на сферичната повърхност и топологични контури', `<p>Библиотеката H3 предоставя за всяка клетка само географските координати на нейния център и върховете по периметъра ѝ (<code>h3.cellToBoundary</code>). Скриптът <code>map-globe-surface.js</code> преобразува широчината и дължината в единични вектори върху сферата, изгражда ветрило от триъгълници от центъра към всяка страна и разделя всеки триъгълник рекурсивно още веднъж (<code>subdivide</code>), за да следва мрежата плавно кривината на глобуса.</p>
              ${snippet('wd-cells-code', 'map-globe-surface.js', 'const direction = (lat, lon) => new Vector3(cos(lat) * cos(lon), sin(lat), -cos(lat) * sin(lon));\n\nfor (const [address, lat, lon, r, g, b] of tiles) {\n  const center = direction(lat, lon);\n  const boundary = h3.cellToBoundary(address).map(([la, lo]) => direction(la, lo));\n  for (let i = 0; i < boundary.length; i++)\n    subdivide(center, boundary[i], boundary[(i + 1) % boundary.length], [r, g, b], 1);\n}')}
              <p>Границите между отделните зони не се съхраняват като предварително начертани полилинии, а се извличат топологично: всички ориентирани ръбове на клетките в дадена зона се хешират по координатите на двата си края. Всеки вътрешен ръб се споделя от точно две съседни клетки в зоната (<code>count === 2</code>), докато ръбовете, срещани само веднъж (<code>count === 1</code>), образуват външния контур на зоната.</p>
              ${callout(2, '<strong>12-те петоъгълника в H3:</strong> според теоремата на Ойлер за многостените сфера не може да бъде покрита изцяло само с шестоъгълници. На всяка резолюция H3 мрежата съдържа точно 12 петоъгълни клетки (разположени по върховете на базовия икосаедър), поради което генераторът итерира динамично по дължината на <code>boundary.length</code>.')}`),
          block('Процедурно клъстеризиране в 196 зони', `<p>Отделните 5 882 клетки се обединяват автоматично в <strong>196 свързани зони</strong> чрез алгоритъм за нарастване на региони с тегловни ограничения:</p>
              ${list(2, [
                '<strong>Граф на съседство:</strong> за всяка клетка се намират най-близките съседни центрове върху единичната сфера.',
                '<strong>Сухоземни клъстери:</strong> клетките от сушата се групират по непрекъснатост с наказание в цената при смяна на биома (гора, пустиня, тайга, тундра).',
                '<strong>Крайбрежни хибридни зони:</strong> граничните океански клетки се присъединяват към прилежащата суша, формирайки 128 крайбрежни и островни региона.',
                '<strong>Открит океан и нормализация:</strong> останалата водна площ се разделя на 35 морски зони, а изолираните единични клетки се сливат със съседен хибриден регион (допълнени от 33 изцяло сухоземни зони).'
              ], 'Алгоритъм за формиране на зоните')}
              ${snippet('wd-zone-code', 'global-zones.json', '{\n  "environment": "marine",\n  "tile_count": 46,\n  "marine_fraction": 1,\n  "dominant_terrain": "ocean",\n  "diorama_profile": "deep ocean marine diorama with surface and underwater layers",\n  "tiles": ["82056ffffffffff", "820547fffffffff", "82054ffffffffff", "..."]\n}')}`),
          plain(globeViewerMarkup('cells'))
        ].join('\n          '), 'gp-section')}

        ${section('wd-globe', 3, 'Обратна азимутна проекция и зашиване на шевовете върху глобуса', [
          block('Математическа проекция от плоско атласно пространство върху сфера', `<p>Всяка диорама се моделира в локална декартова („атласна“) координатна система, където равнината <code>XZ</code> е морското равнище, а оста <code>Y</code> е височината. При компилация и рендериране върху глобуса всеки връх се трансформира чрез <strong>обратна азимутна еквидистантна проекция</strong> (<code>projectGlobe</code>):</p>
              ${snippet('wd-projection-code', 'globe-projection.js', 'vec3 projectGlobe(vec3 atlas) {\n  // 1. the nearest face origin (the centre of the projection)\n  int face = nearestFace(atlas.xz);\n  vec2 uv = (atlas.xz - faceOrigins[face]) / faceScale;\n  float angle = length(uv);\n  float sinc = angle < 1e-5 ? 1.0 : sin(angle) / angle;\n  // 2. the direction on the sphere\n  vec3 direction = normalize(faceNormals[face] * cos(angle) + (faceU[face] * uv.x + faceV[face] * uv.y) * sinc);\n  // 3. the height is radial from the sea level\n  return direction * (radius + (atlas.y - seaLevel) * heightScale);\n}')}
              <p>Хоризонталното отместване <code>uv</code> от локалния център определя централния ъгъл <code>angle</code> върху сферата, а височината <code>atlas.y - seaLevel</code> се нанася радиално по нормалата <code>direction</code>. За да остане осветлението коректно след сферичното огъване, нормалите на върховете се преизчисляват чрез обратната транспонирана матрица на Якоби, получена от крайни разлики по трите оси.</p>
              ${callout(3, '<strong>Единна радиална отправна система:</strong> всички зони използват обща сферична проекция и единно радиално морско равнище (<code>RADIUS = 260</code>), вместо отделни локални допирателни равнини. Това гарантира, че водните повърхности на съседните диорами лежат на една и съща сфера без стъпаловидни разминавания.')}`),
          block('Договори за границите и топологично зашиване на шевовете', `<p>За всяка зона се генерира граничен договор (<code>*.boundary.json</code>), който описва съседните региони, азимута към тях (<code>bearingDeg</code>), целевата дълбочина на дъното по границата (<code>boundaryDepth</code>) и режима на непрекъснатост на повърхността.</p>
              ${snippet('wd-contract-code', 'TZ-001.boundary.json', '{\n  "zoneId": "TZ-001",\n  "h3Resolution": 2,\n  "seaLevel": 0,\n  "authoredDepthRange": [-78, 0],\n  "edgeInfluenceWidth": 18,\n  "neighbors": [\n    { "zoneId": "TZ-002", "bearingDeg": 33.9, "relation": "deep_fjord_approach", "boundaryDepth": -42 },\n    { "zoneId": "TZ-003", "bearingDeg": 350.9, "relation": "archipelago_channel", "boundaryDepth": -48,\n      "continuityMode": "shared_surface_continuity", "visualContinuityWidth": 5.4 }\n  ]\n}')}
              <p>Когато две независимо моделирани зони се поставят една до друга върху глобуса, по общия им H3 ръб може да остане видима вертикална стена от срязването на геометрията. Алгоритъмът за зашиване решава това директно върху компилираните пакети в пет стъпки:</p>
              ${list(3, [
                '<strong>Топологично откриване на общия ръб:</strong> споделените сегменти се намират точно от H3 индексите на клетките на двете зони.',
                '<strong>Премахване на вертикалните стени на срязване:</strong> филтрират се само страничните затварящи триъгълници, лежащи непосредствено върху общата граница.',
                '<strong>Профилиране с лъчи (Raycasting):</strong> от двете страни на шева се пускат радиални лъчи към реалната геометрия на терена и се изгражда тясна свързваща мрежа между измерените височини.',
                '<strong>Воден мост:</strong> полупрозрачна водна лента се генерира само в участъците, където и двете зони имат водна повърхност.',
                '<strong>Плавно смесване на материалите:</strong> цветовете на върховете в свързващата лента се интерполират между двете зони, така че шестоъгълният контур се разтваря визуално.'
              ], 'Процес на зашиване между съседни диорами')}
              ${callout(3, '<strong>Запазване на авторската геометрия:</strong> свързващата лента е ограничена само до тясната гранична ивица (<code>visualContinuityWidth</code>) и никога не премества сгради, скали или дървета през границата на зоната.')}`),
          plain(globeViewerMarkup('globe'))
        ].join('\n          '), 'gp-section')}

        ${section('wd-gallery', 4, '3D изложбена галерия с CSS Perspective и контейнерни единици (cqw)', [
          plain(renderRoomGallery(ROOMS, 'Галерия от десет 3D стаи, една за всяка зона')),
          block('Построяване на 3D стая само с CSS трансформации', `<p>Галерията по-горе визуализира рендерираните изгледи от десетте зони в триизмерни изложбени зали, базирани на архитектурата <em>3D Room Exhibition</em> (Codrops, MIT лиценз). Вместо с WebGL стаята е изградена от четири DOM равнини (задна стена, лява стена, дясна стена и под) в общо 3D пространство (<code>transform-style: preserve-3d</code>).</p>
              ${list(4, [
                '<strong>Мащабиране чрез контейнерни единици (<code>cqw</code> / <code>cqh</code>):</strong> сцената има <code>container-type: size</code> и перспектива <code>104cqw</code>, благодарение на което пропорциите на залата се запазват точно независимо от ширината на колоната.',
                '<strong>Сглобяване на стените:</strong> задната стена е изнесена назад на дълбочина <code>--wg-depth: 208cqw</code>, страничните стени са завъртени на <code>±90°</code> около външните си ръбове, а подът - на <code>90°</code> около горния си ръб.',
                '<strong>Избягване на Z-fighting:</strong> платната с изображенията са отместени на <code>10px</code> пред стените с <code>translate3d(0, 0, 10px)</code>.',
                '<strong>Паралакс и навигация:</strong> движението на мишката накланя камерата плавно до <code>±1°</code> по вертикала и <code>±3°</code> по хоризонтала, а преходът между две зали се изпълнява с три последователни CSS транслации (отстъпване назад, плъзгане встрани и навлизане в следващата зала).'
              ], 'Устройство на CSS 3D галерията')}
              ${snippet('wd-room-code', 'world-article.css', '.wg-stage { container-type: size; perspective: 104cqw; overflow: hidden; }\n.wg-room { transform-style: preserve-3d; --wg-depth: 208cqw; }\n.wg-side-back  { transform: translate3d(0, 0, calc(var(--wg-depth) * -1)); }\n.wg-side-left  { transform: rotate3d(0, 1, 0, 90deg);  transform-origin: 0 50%; }\n.wg-side-right { transform: rotate3d(0, 1, 0, -90deg); transform-origin: 100% 50%; }\n.wg-side-bottom { transform: rotate3d(1, 0, 0, 90deg) translate3d(0, calc(var(--wg-depth) * -1), 0); transform-origin: 50% 0; }')}
              ${callout(4, '<strong>Оптимизация на ресурсите:</strong> външната зависимост към <code>anime.js</code> от оригиналния шаблон е заменена с нативни CSS преходи, а изображенията във всяка зала се зареждат отложено (lazy loading) само за текущата и двете непосредствено съседни стаи.')}`)
        ].join('\n          '), 'gp-section')}

        ${part(2, 'Синхронни събития и криптографска верификация с Cloudflare и WebCrypto', 'Сървърно разписание за падане на артефакти чрез Durable Objects, кеширащ прокси слой над Google Drive и подписване на еволюционни сертификати с Ed25519.', 'void')}

        ${section('wd-warp', 5, 'Скрито разписание и синхронизация в реално време с Durable Objects', [
          block('Криптографски случайно разписание според рядкостта (Rarity)', `<p>Във втората система предварително създадени артефакти чакат в опашка на сървъра. Когато предходният цикъл приключи, Worker-ът изтегля следващия артефакт и изчислява таен момент на поява (<code>nextSpawnAt</code>) според неговото ниво на рядкост - от 15-30 минути за <code>COMMON</code> до 6-8 часа за <code>DIVINE</code>.</p>
              ${list(5, [
                '<strong>IDLE:</strong> няма активен артефакт на повърхността.',
                '<strong>WAITING:</strong> следващият артефакт е избран, но таймерът до появата му се пази единствено в паметта на сървъра.',
                '<strong>ACTIVE:</strong> артефактът се появява глобално за всички свързани клиенти и прозорецът за вземане (loot window) остава отворен точно 60 секунди.',
                '<strong>Цикличен преход:</strong> след изтичане на 60-те секунди прозорецът се затваря и сървърът автоматично планира следващия елемент от опашката.'
              ], 'Машина на състоянията на цикъла')}
              ${snippet('wd-spawn-code', 'worker.js', 'const SPAWN_INTERVALS = {\n  COMMON:    { min:  15 * 60 * 1000, max:  30 * 60 * 1000 },\n  RARE:      { min:  40 * 60 * 1000, max:  65 * 60 * 1000 },\n  MYTHIC:    { min: 120 * 60 * 1000, max: 180 * 60 * 1000 },\n  DIVINE:    { min: 360 * 60 * 1000, max: 480 * 60 * 1000 },\n  // ... UNCOMMON, EPIC, LEGENDARY\n};\n\nfunction createSpawnSchedule(artifact, baseTime) {\n  const range = SPAWN_INTERVALS[artifact.rarity] || SPAWN_INTERVALS.COMMON;\n  return { delayMs: randomInteger(range.min, range.max), nextSpawnAt: baseTime + delayMs };\n}')}
              <p>Интервалът на изчакване се генерира с криптографски сигурния генератор <code>crypto.getRandomValues</code> вместо с предвидимия <code>Math.random</code>, така че моментът на падане не може да бъде изчислен предварително от клиента.</p>`),
          block('Интерактивна симулация на цикъла на падане', `${warpDemoMarkup()}
              ${callout(5, '<strong>Неконкурентен прозорец за вземане:</strong> вземането на артефакт от един играч не затваря 60-секундния прозорец за останалите. Всеки участник, реагирал в рамките на активния интервал, получава свой подписан екземпляр.')}`),
          block('Единствен координационен център чрез Cloudflare Durable Object', `<p>Тъй като състоянието на събитието трябва да бъде строго идентично за всички потребители по света, архитектурата използва глобално именуван <strong>Cloudflare Durable Object</strong>. Той комбинира персистентно хранилище, хардуерен будилник (<code>alarm()</code>) и концентратор за всички активни <strong>WebSocket</strong> връзки без нужда от периодично анкетиране (polling).</p>
              ${list(5, [
                'При отваряне на WebSocket връзка клиентът веднага получава текущата публична снимка на състоянието.',
                'Когато настъпи планираният милисекунден момент, методът <code>alarm()</code> събужда Durable Object инстанцията и превключва състоянието между <code>WAITING</code> и <code>ACTIVE</code>.',
                'Новото състояние се разпръсква мигновено (<code>broadcast</code>) до всички свързани WebSocket клиенти.',
                'Двупосочни <code>ping / PONG</code> съобщения поддържат връзката жива през мрежовите проксита.',
                'В края на всяко изпълнение <code>armFor(warp)</code> регистрира следващия системен будилник.'
              ], 'Жизнен цикъл на Durable Object координатора')}
              ${snippet('wd-hub-code', 'worker.js', 'async alarm() {\n  const now = Date.now();\n  let warp = await getWarpState(this.env);\n  if (warp.state === "WAITING" && now >= Number(warp.nextSpawnAt)) warp = await activateArtifact(this.env, warp, warp.nextArtifact, Number(warp.nextSpawnAt));\n  else if (warp.state === "ACTIVE" && now >= Number(warp.expiresAt)) warp = await finishCurrentWarpAndScheduleNext(this.env, warp, Number(warp.expiresAt));\n  await this.armFor(warp);\n  await this.broadcast(warp, "STATE");\n}')}
              <p>Преди изпращане към клиентите функцията <code>publicArtifact</code> филтрира вътрешния обект и премахва чувствителните полета - часа на следващо падане, часа на разкриване и вътрешния идентификатор на изображението в Google Drive.</p>
              ${snippet('wd-public-code', 'worker.js', 'function publicArtifact(artifact) {\n  const copy = structuredClone(artifact);\n  delete copy.spawnedAt;\n  delete copy.nextSpawnAt;\n  delete copy.revealAt;\n  delete copy.imageFileId;\n  return copy;\n}')}
              ${callout(5, '<strong>Изолация на сървърното състояние:</strong> дори при инспектиране на WebSocket трафика в DevTools клиентът вижда само текущия статус (<code>WAITING</code> или <code>ACTIVE</code>), но никога не получава <code>nextSpawnAt</code>.')}`)
        ].join('\n          '), 'gp-section')}

        ${section('wd-vault', 6, 'Каноничен регистър в Google Drive и двуслоен кеш в Cloudflare KV', [
          block('Последователна номерация и проксиране на изображенията', `<p>Всеки артефакт се състои от метаданни и PNG илюстрация с висока резолюция (<code>1254 × 1254 px</code>). Създаването на чернова в браузъра е локално, а каноничният сериен номер (<code>VA-000001</code>, <code>VA-000002</code> и т.н.) се издава едва при запис през Cloudflare Worker към <strong>Google Drive</strong>, който служи за главен архивен регистър.</p>
              ${list(6, [
                'Worker-ът валидира PNG формата и изпраща метаданните и изображението към моста за Google Drive.',
                'След потвърждение от Drive артефактът получава пореден сериен номер и се добавя в опашката в <strong>Cloudflare KV</strong>.',
                'При загуба или ресет на KV хранилището цялата опашка може да се реконструира детерминирано от архива в Drive.',
                'Изображенията се сервират през Worker-а с двуслоен кеш: 7 дни в Cloudflare KV (<code>expirationTtl: 604800</code>) и 24 часа в браузърния кеш с хедър <code>Cache-Control: public, max-age=86400, s-maxage=604800, immutable</code>.'
              ], 'Пайплайн за съхранение и доставка на артефакти')}
              ${snippet('wd-image-code', 'worker.js', 'const cacheKey = `IMG_CACHE_${artifactId}`;\nconst cached = await env.VOID_KV.get(cacheKey);\nif (cached) return new Response(base64ToUint8Array(cached), { headers: { "Content-Type": "image/png",\n  "Cache-Control": "public, max-age=86400, s-maxage=604800, immutable" } });\n// otherwise ask the Drive bridge for the picture, then:\nawait env.VOID_KV.put(cacheKey, data.base64, { expirationTtl: 604800 });')}`),
          block('Архив на откритите артефакти', `${shelfMarkup()}
              ${callout(6, '<strong>Защита от предварително разкриване:</strong> публичният архив съдържа единствено артефакти, чийто прозорец за падане вече е преминал. Опашката с предстоящи артефакти не е достъпна през публичното API.')}`)
        ].join('\n          '), 'gp-section')}

        ${section('wd-fusion', 7, 'Семантичен резолвер за сливане и Ed25519 сертификати в WebCrypto', [
          block('Детерминирани семантични мостове между шаси и организъм', `<p>Артефактите са проектирани като биомеханични хибриди, съчетаващи технологично шаси (<code>hostChassis</code>) и биологичен таксон (<code>organicTaxon</code>). Когато играчът комбинира два артефакта, модулът <code>resolver.mjs</code> търси <strong>семантични мостове</strong> между техните анатомични и функционални белези - например оптична транспозиция между екран/леща и биологично око (сила <code>0,95</code>) или екзоскелетна интеграция между метален корпус и хитинова черупка (сила <code>0,96</code>).</p>
              ${snippet('wd-bridge-code', 'resolver.mjs', '{ matchA: ["SCREEN", "MONITOR", "CRT", "CAMERA", "LENS"],\n  matchB: ["EYE", "CEPHALOPOD", "OWL", "OCELLI", "ANURAN", "FROG"],\n  source: "SCREEN", target: "SENSORY_SURFACE", relation: "OPTICAL_TRANSPOSITION", strength: 0.95 }')}
              ${fusionDemoMarkup()}
              ${callout(7, '<strong>Изцяло детерминиран алгоритъм:</strong> резолверът не извиква външен езиков модел по време на игра, а оценява съвместимостта чрез матрица от 8 семантични правила и речник на концепциите.')}
              ${list(7, [
                'От средната сила на намерените мостове и контраста между белезите се изчисляват два показателя: <strong>съгласуваност (coherence)</strong> и <strong>новост (novelty)</strong>.',
                'Съгласуваност над <code>0,85</code> води до <strong>STABLE_FUSION</strong>, а под <code>0,45</code> при слаби мостове - до отхвърляне (<strong>REJECTED</strong>).',
                'Висока новост (над <code>0,82</code>) отключва <strong>UNSTABLE_FUSION</strong>, а междинните комбинации се класифицират като <strong>ANOMALOUS_INSIGHT</strong>.',
                'При успешно сливане двата екземпляра обменят резонансен бонус от <code>+4</code> до <code>+8</code> точки във водещата характеристика на партньора и записват нова ревизия.'
              ], 'Правила за оценка на сливането')}`),
          block('Оптимистично заключване по ревизия и намаляваща възвръщаемост', `<p>Всеки придобит екземпляр поддържа собствен еволюционен регистър: номер на ревизия, текущи характеристики, брой битки и сливания, както и одит лог на последните 30 транзакции. При всяка промяна клиентът изпраща последната известна ревизия. Ако междувременно друго устройство е обновило записа, сървърът отказва операцията със <code>STALE_REVISION</code> (Optimistic Concurrency Control).</p>
              <p>За да се запази игровият баланс при многократни сливания, функцията <code>applyDiminishingDelta</code> намалява ефективния ръст на характеристиките с приближаване към тавана от <code>100</code> точки:</p>
              ${bars(DIMINISHING, 'Ефективен ръст на характеристика при базов бонус +8', value => `+${value}`)}
              ${snippet('wd-diminishing-code', 'certificate.mjs', 'export function applyDiminishingDelta(currentVal, delta, maxCap = 100) {\n  const val = Number(currentVal) || 0;\n  if (delta <= 0) return Math.max(0, val + delta);\n  const room = Math.max(0, maxCap - val);\n  const factor = room / maxCap;                       // near the cap the factor goes to 0\n  const effectiveDelta = Math.max(1, Math.round(delta * (0.3 + 0.7 * factor)));\n  return Math.min(maxCap, val + effectiveDelta);\n}')}`),
          block('Криптографски подпис с Ed25519 и идентификация чрез ECDSA P-256', `<p>След всяка валидна мутация сървърът канонизира JSON състоянието (сортира ключовете от първо ниво по азбучен ред без полето <code>signature</code>) и го подписва с частния си ключ чрез алгоритъма <strong>Ed25519</strong>. Така всеки клиент може да провери автентичността на сертификата локално в браузъра чрез нативния <strong>WebCrypto API</strong> (<code>crypto.subtle.verify</code>), а промяната дори на един байт в характеристиките прави подписа невалиден.</p>
              ${certificateDemoMarkup()}
              ${callout(7, '<strong>Криптографска собственост без потребителски акаунти:</strong> при първо стартиране браузърът генерира локална двойка ключове <strong>ECDSA P-256</strong> чрез WebCrypto и използва префикса на публичния ключ като идентификатор на контролера. Така собствеността върху екземпляра се доказва криптографски от самото устройство без регистрация с имейл или парола.')}`)
        ].join('\n          '), 'gp-section')}

        ${summary('От сферична геометрия до криптографски проверимо състояние', '<p>Разгледаните две системи решават класически инженерни проблеми в браузъра чрез строги математически и криптографски инварианти. В първата част десет самостоятелни <strong>Three.js</strong> диорами се компилират офлайн в двоични буфери със семплирани анимации, проектират се чрез обратна азимутна проекция върху <strong>H3 геодезична мрежа</strong> от 5 882 клетки и се зашиват топологично по границите си. Във втората част <strong>Cloudflare Durable Objects</strong>, <strong>Google Drive</strong> и <strong>WebCrypto (Ed25519 / ECDSA P-256)</strong> осигуряват глобално синхронизиран график на събитията и криптографски подписани сертификати за развитието на всеки артефакт.</p>')}
      </main>
    </div>`;
}

let stops: any[] = [];
let generation = 0;

export async function initWorldArticle() {
  cleanupWorldArticle();
  const token = ++generation;
  const root = document.querySelector('.world-article');
  if (!root) return;
  // A picture in full size opens in the lightbox of the site, which has only a close button.
  stops = [closeLightbox, initRoomGalleries(ROOMS, openLightbox, root), initGlobeViewers(root)];
  const stopDemos = await initWorldDemos(root, openLightbox);
  if (token !== generation) stopDemos?.(); else stops.push(stopDemos);
}

export function cleanupWorldArticle() {
  generation += 1;
  stops.forEach(stop => stop?.());
  stops = [];
}
