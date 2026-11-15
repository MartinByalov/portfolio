import { snippet, section, summary, block, plain, list, callout } from './game-article-parts.js';
import { renderRoomGallery, initRoomGalleries } from './room-gallery.js';
import { globeViewerMarkup, initGlobeViewers } from './globe-viewer.js';
import { openLightbox, closeLightbox } from '../components/lightbox.js';
import { shelfMarkup, warpDemoMarkup, fusionDemoMarkup, certificateDemoMarkup, initWorldDemos, applyDiminishingDelta } from './world-demos.js';
import { SCENERY } from './world-scenery.js';

// One post, two parts. The first part is the story of a world on a globe in three views: the finished dioramas one by one, then the
// globe of hexagonal cells, then the dioramas on the globe, and after them a gallery of 3D rooms. The second part is about a secret drop
// (a schedule that clients cannot see, a push channel, a vault in Google Drive with the real artifacts, semantic fusion and a signed
// certificate) with three demos. The post describes the concepts and the technology, so the names of the projects are not used in the
// text. Numbers and excerpts come from the two projects (data files, scripts, code).

// One room is one zone, the pictures are the scenery of the zone.
const ROOMS = SCENERY.map((images, index) => ({
  title: `Зона ${index + 1}`,
  images: images.map(([file, width, height], position) => ({
    src: `materials/globe/scenery/${file}`,
    large: `materials/globe/scenery/${file.replace(/\.webp$/, '-l.webp')}`,
    width,
    height,
    alt: `Зона ${index + 1}, картина ${position + 1}: рисуван изглед към сцена от зоната.`
  }))
}));

// Cells of the globe by terrain (the source of the zones). The terrains are procedural categories, not measured land.
const TERRAINS = [['Океан', 4050], ['Гора', 728], ['Пустиня', 334], ['Тайга', 243], ['Река', 180], ['Тундра и лед', 165], ['Плитък океан', 116], ['Степ', 39], ['Тропическа зеленина', 16], ['Езеро', 11]];

const number = value => value.toLocaleString('bg-BG').replace(/ /g, ' ');

function bars(items, label, format = number) {
  const max = Math.max(...items.map(([, value]) => value));
  return `<ul class="wd-bars" aria-label="${label}">${items.map(([name, value]) => `<li><span>${name}</span><span class="wd-bar-track"><span class="wd-bar-fill" style="width:${(value / max) * 100}%"></span></span><span class="wd-bar-value">${format(value)}</span></li>`).join('')}</ul>`;
}

function part(numberOfPart, title, text, kind) {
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
          <div class="tut-header-left"><img class="tut-header-avatar-large gp-header-image" src="materials/globe/cover-square.webp" width="480" height="480" alt="Рисувана ледена сцена с кула над водопади, мостове и остров в морето."></div>
          <div class="tut-header-right">
            <div class="tut-header-meta">TUTORIAL // THREE.JS &amp; H3 // CLOUDFLARE // WEBCRYPTO</div>
            <h1>Глобус от диорами и артефакти, които падат по тайна програма</h1>
            <p>Два експеримента в една публикация. Първият показва диорамите една по една, после глобус от шестоъгълни клетки и после диорамите върху него. Вторият пуска артефакти по таен график през Cloudflare, пази ги в трезор в Google Drive, слива ги по семантични правила и подписва развитието им.</p>
            <div class="tut-header-nav" aria-label="Раздели на публикацията">
              <a href="#wd-dioramas" class="tut-header-pill">1. Диорамите</a>
              <a href="#wd-cells" class="tut-header-pill">2. Клетките</a>
              <a href="#wd-globe" class="tut-header-pill">3. Глобусът</a>
              <a href="#wd-gallery" class="tut-header-pill">4. Галерията</a>
              <a href="#wd-warp" class="tut-header-pill">5. Графикът</a>
              <a href="#wd-vault" class="tut-header-pill">6. Трезорът</a>
              <a href="#wd-fusion" class="tut-header-pill">7. Сертификатът</a>
            </div>
          </div>
        </div>
      </header>

      <main class="tut-main">
        ${part(1, 'Глобусът: от диорами до цял свят', 'Аспектът е как рисувани сцени се събират в един цял свят и как се разглеждат.', 'world')}

        ${section('wd-dioramas', 1, 'Диорамите: сцени, които са цели', [
          plain(globeViewerMarkup('dioramas')),
          block('Десет сцени, десет файла', `<p>Десет от зоните са направени на ръка като 3D сцени (диорами) със Three.js, всяка в отделен HTML файл. Сцената е цялостна. Договорът за границата казва само как тя свършва на ръба, а не как да прилича на съседката си.</p>
              <p>Горе всяка диорама се зарежда от своя пакет и се върти около центъра си. Пакетът е готов, защото HTML файловете са само изходният материал, а не това, което се зарежда.</p>`),
          block('Компилаторът', `${list(1, ['Стартира се локален сървър и скрит браузър.', 'Страницата на сцената се зарежда и обявява, че е готова.', 'От нея се изнасят готовите буфери за геометрията, материалите и светлините.', 'Анимациите се семплират на 20 кадъра в секунда в цикъл от 8 секунди.', 'Проверява се, че пакетът се зарежда.'], 'Стъпките на компилатора')}
              ${snippet('wd-package-code', 'Пакетът на една зона', 'manifest.json    178 KB   описание на пакета\nruntime.json     1,4 MB   възли, материали, светлини\nruntime.bin      9,0 MB   буфери с геометрия\nanimation.json    74 KB   описание на анимациите\nanimation.bin    15 MB    семплираните анимации')}
              <p>Пакетът на една зона е от 1,5 до 26 MB. Всичките пет файла трябва да се доставят заедно, защото са данни за изпълнение, а не отчети.</p>
              ${callout(1, '<strong>Смяната на HTML файла сама не обновява пакета.</strong> Нужно е ново компилиране. Конвейерът е на ниво LOD0, без нива на детайлност и без BVH. Анимациите на процесора са семплирани, затова частиците не се интерполират през целия излъчвател.')}`),
          block('Как се зарежда една зона', `${list(1, ['Пакетът се сваля: пет файла, като двата с буферите са двоични.', 'Двоичните диапазони от JSON описанието се връщат към типизирани масиви над буфера.', 'Three.js изгражда обектите от описанието, а материалите и светлините на зоната се закачат към тях.', 'Всеки кадър двата най-близки от 160 семплирани кадъра се смесват за анимацията.'], 'Как се зарежда зона')}
              ${snippet('wd-loader-code', 'globe-zone-loader.js', 'const [manifest, json, buffer, animation, animationBuffer] = await Promise.all([\n  get(\'manifest.json\').then(r => r.json()), get(\'runtime.json\').then(r => r.json()), get(\'runtime.bin\').then(r => r.arrayBuffer()),\n  get(\'animation.json\').then(r => r.json()), get(\'animation.bin\').then(r => r.arrayBuffer())\n]);\nif (manifest.threeVersion !== THREE.REVISION || manifest.mode !== \'globe\') throw new Error(\'Incompatible compiled globe zone \' + id);\nhydrate(json, buffer); hydrate(animation, animationBuffer);   // { binary: { type, offset, length } } -> typed array\nconst root = await new THREE.ObjectLoader().parseAsync(json);\n\nconst frame = (t % animation.duration) * animation.hz, a = Math.floor(frame) % animation.frames, b = (a + 1) % animation.frames;')}
              ${callout(1, '<strong>Пакетът е вързан за версията на Three.js.</strong> Зоните са компилирани с r165 и затова viewer-ът зарежда точно тази версия, а не версията на сайта.')}`)
        ].join('\n          '), 'gp-section')}

        ${section('wd-cells', 2, 'Глобус от шестоъгълни клетки', [
          block('Мрежа от 5 882 клетки', `<p>Глобусът е покрит с шестоъгълна мрежа <strong>H3</strong> на ниво 2. Това е система за индексиране на повърхността на Земята с шестоъгълници, а на това ниво клетките са 5 882. Всяка клетка носи цвят и терен, а теренът е процедурна категория за вида на сцената, не измерена местност.</p>
              ${bars(TERRAINS, 'Клетки по терен')}
              <p>Океанът е над две трети от клетките, а езерата са само 11. Затова светът е предимно вода и сцените са море с острови и брегове.</p>`),
          block('От клетка до триъгълници', `<p>Всяка клетка идва от H3 само като център и граница, а повърхността на глобуса се строи от тях. Точките се нанасят върху единична сфера, после центърът и границата се превръщат във ветрило от триъгълници. Всеки триъгълник се разделя още веднъж, за да е заоблен глобусът, а цветът на клетката е на всичките му върхове. Стените се обръщат така, че да гледат навън.</p>
              ${snippet('wd-cells-code', 'map-globe-surface.js', 'const direction = (lat, lon) => new Vector3(cos(lat) * cos(lon), sin(lat), -cos(lat) * sin(lon));\n\nfor (const [address, lat, lon, r, g, b] of tiles) {\n  const center = direction(lat, lon);\n  const boundary = h3.cellToBoundary(address).map(([la, lo]) => direction(la, lo));\n  for (let i = 0; i < boundary.length; i++)\n    subdivide(center, boundary[i], boundary[(i + 1) % boundary.length], [r, g, b], 1);\n}')}
              <p>Контурът на една зона не се чертае от готови линии. Взимат се ръбовете на всичките ѝ клетки и се броят. Ръб, който се среща само веднъж, е на границата, защото вътре в зоната всеки ръб се споделя от две клетки.</p>
              ${callout(2, '<strong>Петоъгълниците не са грешка.</strong> H3 винаги има 12 клетки с пет страни. Затова кодът обхожда границата на клетката, а не брои шест върха.')}`),
          block('196 зони', `<p>Клетките се групират в <strong>196 зони</strong>. Броят не е зададен предварително, а излиза от правилата, а всяка зона е свързана група клетки.</p>
              ${list(2, ['Съседството на клетките се извежда от шестте най-близки центъра върху глобуса.', 'Сушата се дели по непрекъснатост, с наказание за преминаване между различни терени.', 'Крайбрежните океански клетки се прибавят към сушата и се получава хибридна зона от бряг и острови.', 'Останалият открит океан се дели на по-големи морски зони.', 'Единичните морски клетки се сливат със съседна хибридна зона.', 'За прототипа един район е зададен ръчно като опорна точка на дизайна.'], 'Как се делят клетките на зони')}
              <p>Така има 35 морски, 128 хибридни и 33 зони суша. Всяка зона е описана с малък запис, а имената на зоните са работни и не са окончателни.</p>
              ${snippet('wd-zone-code', 'global-zones.json', '{\n  "environment": "marine",\n  "tile_count": 46,\n  "marine_fraction": 1,\n  "dominant_terrain": "ocean",\n  "diorama_profile": "deep ocean marine diorama with surface and underwater layers",\n  "tiles": ["82056ffffffffff", "820547fffffffff", "82054ffffffffff", "..."]\n}')}`),
          plain(globeViewerMarkup('cells'))
        ].join('\n          '), 'gp-section')}

        ${section('wd-globe', 3, 'Диорамите върху глобуса', [
          block('Плоска сцена, глобус отгоре', `<p>Сцените са изградени в плоско „атласно“ пространство. Върху глобуса се проектират във върховия шейдър, за всеки връх поотделно. Шейдърът намира най-близкия център, пресмята ъгъла от него и връща посоката върху глобуса. Така е обратната азимутна проекция.</p>
              ${snippet('wd-projection-code', 'globe-projection.js', 'vec3 projectGlobe(vec3 atlas) {\n  // 1. the nearest face origin (the centre of the projection)\n  int face = nearestFace(atlas.xz);\n  vec2 uv = (atlas.xz - faceOrigins[face]) / faceScale;\n  float angle = length(uv);\n  float sinc = angle < 1e-5 ? 1.0 : sin(angle) / angle;\n  // 2. the direction on the sphere\n  vec3 direction = normalize(faceNormals[face] * cos(angle) + (faceU[face] * uv.x + faceV[face] * uv.y) * sinc);\n  // 3. the height is radial from the sea level\n  return direction * (radius + (atlas.y - seaLevel) * heightScale);\n}')}
              <p>Височината не е по допирателна равнина, а радиална от нивото на морето. Нормалите се пресмятат чрез обратната транспонирана якобиева матрица от три разлики по осите, така че осветлението остава вярно и след огъването.</p>
              ${callout(3, '<strong>Всички зони ползват една и съща проекция и едно и също радиално ниво.</strong> Не се използва допирателна равнина за всяка зона поотделно. Затова съседните зони се срещат на една повърхност и не се получават стъпала на границите.')}`),
          block('Граници и шевове', `<p>Всяка зона има файл с договор. Той казва кои са съседите, от коя посока са, колко дълбоко свършва водата на границата и дали повърхността се споделя. Един съсед може да е „дълбок подход“, друг „архипелажен канал“, трети „открито море“.</p>
              ${snippet('wd-contract-code', 'TZ-001.boundary.json', '{\n  "zoneId": "TZ-001",\n  "h3Resolution": 2,\n  "seaLevel": 0,\n  "authoredDepthRange": [-78, 0],\n  "edgeInfluenceWidth": 18,\n  "neighbors": [\n    { "zoneId": "TZ-002", "bearingDeg": 33.9, "relation": "deep_fjord_approach", "boundaryDepth": -42 },\n    { "zoneId": "TZ-003", "bearingDeg": 350.9, "relation": "archipelago_channel", "boundaryDepth": -48,\n      "continuityMode": "shared_surface_continuity", "visualContinuityWidth": 5.4 }\n  ]\n}')}
              <p>В един момент между две вече построени зони и новата се виждаше линия на срязване. Поправката работи в изпълнение върху вече компилираните пакети.</p>
              ${list(3, ['Общите граници се намират от топологията на H3 клетките, а не от посоки.', 'Премахват се само триъгълниците на стените на срязването, лежащи на общите страни.', 'С лъчи се измерва вече изграденият терен от двете страни и се строи една гладка лента между реалните повърхности.', 'Лента за водата се добавя само там, където и двете страни имат вода.', 'Лентата избледнява в материала на двете зони, така че границата на H3 не се вижда като контур.'], 'Как се прави шевът')}
              ${callout(3, '<strong>Лентата е нарочно тясна.</strong> Тя не мести сгради и предмети през границата на собствеността на зоните. Всяка зона остава завършена и със свое съдържание.')}`),
          plain(globeViewerMarkup('globe'))
        ].join('\n          '), 'gp-section')}

        ${section('wd-gallery', 4, 'Галерия: сцените в 3D стая', [
          plain(renderRoomGallery(ROOMS, 'Галерия от десет 3D стаи, една за всяка зона')),
          block('Как работи стаята', `<p>Галерията е направена по шаблон за 3D стая (3D Room Exhibition на Codrops, лиценз MIT). Стаята е кутия от четири стени в CSS 3D, а камерата е самата сцена, която се мести.</p>
              ${list(4, ['Контейнерът има <code>perspective</code>, а стаята е <code>preserve-3d</code>.', 'Задната стена е изтеглена назад с <code>translateZ</code> на цялата дълбочина.', 'Страничните стени се завъртат на 90 градуса около външния си ръб, а подът на 90 градуса около горния си ръб.', 'Картините са на 10 пиксела пред стената, за да не се слепват с нея.', 'Камерата е внесена напред с 26% от ширината, а мишката я накланя най-много с 1 градус нагоре и надолу и 3 градуса наляво и надясно.', 'Приближаването е още движение на камерата напред по оста на стаята.', 'Преминаването към друга стая са три движения: назад, встрани и напред.'], 'Как е устроена стаята')}
              ${snippet('wd-room-code', 'room.css', '.wg-stage { container-type: size; perspective: 104cqw; overflow: hidden; }\n.wg-room { transform-style: preserve-3d; --wg-depth: 208cqw; }\n.wg-side-back  { transform: translate3d(0, 0, calc(var(--wg-depth) * -1)); }\n.wg-side-left  { transform: rotate3d(0, 1, 0, 90deg);  transform-origin: 0 50%; }\n.wg-side-right { transform: rotate3d(0, 1, 0, -90deg); transform-origin: 100% 50%; }\n.wg-side-bottom { transform: rotate3d(1, 0, 0, 90deg) translate3d(0, calc(var(--wg-depth) * -1), 0); transform-origin: 50% 0; }')}
              ${callout(4, '<strong>Размерите са в единици на контейнера (<code>cqw</code>),</strong> затова цялата стая се мащабира с кутията. В шаблона са пиксели и проценти на целия прозорец. Анимациите на текста с anime.js са заменени с преходи на CSS, а картините се зареждат само когато стаята им наближи.')}`)
        ].join('\n          '), 'gp-section')}

        ${part(2, 'Артефактите: тайна програма и подписано развитие', 'Аспектът е как се раздава, пази и доказва нещо в браузърна игра без акаунти.', 'void')}

        ${section('wd-warp', 5, 'Тайният график и един център за всички', [
          block('От опашка до прозорец за вземане', `<p>Артефактите са готови предварително и чакат в опашка в трезор. Сървърът взема следващия и му определя таен час на падане, който зависи от рядкостта. Когато часът дойде, артефактът изплува за 60 секунди и после потъва обратно.</p>
              ${list(5, ['<strong>IDLE</strong> - няма активен артефакт.', '<strong>WAITING</strong> - следващият е избран и чака своя таен час.', '<strong>ACTIVE</strong> - артефактът е излязъл и прозорецът за вземане е отворен 60 секунди.', 'Прозорецът се затваря, артефактът потъва, а сървърът избира следващия от опашката.'], 'Състоянията на падането')}
              ${snippet('wd-spawn-code', 'worker.js', 'const SPAWN_INTERVALS = {\n  COMMON:    { min:  15 * 60 * 1000, max:  30 * 60 * 1000 },\n  RARE:      { min:  40 * 60 * 1000, max:  65 * 60 * 1000 },\n  MYTHIC:    { min: 120 * 60 * 1000, max: 180 * 60 * 1000 },\n  DIVINE:    { min: 360 * 60 * 1000, max: 480 * 60 * 1000 },\n  // ... UNCOMMON, EPIC, LEGENDARY\n};\n\nfunction createSpawnSchedule(artifact, baseTime) {\n  const range = SPAWN_INTERVALS[artifact.rarity] || SPAWN_INTERVALS.COMMON;\n  return { delayMs: randomInteger(range.min, range.max), nextSpawnAt: baseTime + delayMs };\n}')}
              <p>Случайното число идва от <code>crypto.getRandomValues</code>, а не от <code>Math.random</code>. По-редките артефакти чакат по-дълго: от 15 до 30 минути за най-обикновените и от 6 до 8 часа за най-редките.</p>`),
          block('Ускорен модел на цикъла', `${warpDemoMarkup()}
              ${callout(5, '<strong>Вземането не затваря прозореца.</strong> Всички, които са натиснали навреме, получават артефакта. Часът на падането е известен само на сървъра и никога не се праща на клиентите.')}`),
          block('Един център за всички клиенти', `<p>Състоянието на падането е едно за целия свят, затова има един център: <strong>Durable Object</strong> на Cloudflare с едно име за всички. Той държи будилника (alarm) и всички отворени WebSocket връзки. Клиентите не питат непрекъснато, а получават съобщение, когато нещо се промени.</p>
              ${list(5, ['Клиентът отваря WebSocket към центъра и веднага получава снимка на публичното състояние.', 'Когато времето дойде, будилникът събужда центъра и той сменя състоянието.', 'Новото публично състояние се праща на всички връзки.', 'Клиентът праща <code>ping</code> и получава <code>PONG</code>, за да знае, че връзката е жива.', 'След смяната центърът настройва будилника за следващия ход.'], 'Как работи центърът')}
              ${snippet('wd-hub-code', 'worker.js', 'async alarm() {\n  const now = Date.now();\n  let warp = await getWarpState(this.env);\n  if (warp.state === "WAITING" && now >= Number(warp.nextSpawnAt)) warp = await activateArtifact(this.env, warp, warp.nextArtifact, Number(warp.nextSpawnAt));\n  else if (warp.state === "ACTIVE" && now >= Number(warp.expiresAt)) warp = await finishCurrentWarpAndScheduleNext(this.env, warp, Number(warp.expiresAt));\n  await this.armFor(warp);\n  await this.broadcast(warp, "STATE");\n}')}
              <p>Публичното състояние се строи отделно от вътрешното. Артефактът се копира и от копието се махат часът на излизане, часът на следващото падане, часът на разкриване и вътрешният номер на файла в Drive.</p>
              ${snippet('wd-public-code', 'worker.js', 'function publicArtifact(artifact) {\n  const copy = structuredClone(artifact);\n  delete copy.spawnedAt;\n  delete copy.nextSpawnAt;\n  delete copy.revealAt;\n  delete copy.imageFileId;\n  return copy;\n}')}
              ${callout(5, '<strong>Тайната е в границата между публичното и вътрешното състояние.</strong> Дори да се отвори мрежовият панел на браузъра, часът на следващото падане го няма никъде в получените данни.')}`)
        ].join('\n          '), 'gp-section')}

        ${section('wd-vault', 6, 'Трезор в Google Drive и картини през Worker-а', [
          block('Откъде идват артефактите', `<p>Артефактът е запис и картина PNG. Чернова се прави в браузъра и не променя нищо. Едва командата за създаване взема следващия сериен номер. Тя праща записа и картината към Worker-а, а той ги пише в Google Drive, където е каноничният регистър. Номерата са последователни: VA-000001, VA-000002 и така нататък.</p>
              ${list(6, ['Само PNG се приема, а номерът на артефакта е задължителен.', 'Worker-ът праща записа и картината към моста за Google Drive.', 'Drive връща каноничния запис със серийния номер.', 'Записът влиза в опашката в KV, откъдето сървърът взема следващия.', 'Опашката може да се възстанови изцяло от регистъра в Drive.'], 'Как се създава артефакт')}
              <p>Картината се дава през Worker-а. Първо се търси в KV, а ако я няма, се взема от Drive и се записва за седем дни. Браузърът я кешира за ден като неизменна.</p>
              ${snippet('wd-image-code', 'worker.js', 'const cacheKey = `IMG_CACHE_${artifactId}`;\nconst cached = await env.VOID_KV.get(cacheKey);\nif (cached) return new Response(base64ToUint8Array(cached), { headers: { "Content-Type": "image/png",\n  "Cache-Control": "public, max-age=86400, s-maxage=604800, immutable" } });\n// otherwise ask the Drive bridge for the picture, then:\nawait env.VOID_KV.put(cacheKey, data.base64, { expirationTtl: 604800 });')}`),
          block('Артефактите от архива', `${shelfMarkup()}
              ${callout(6, '<strong>Публичният архив съдържа само артефакти, които наистина са паднали.</strong> Той е в KV и се копира в Drive като резервно копие.')}`)
        ].join('\n          '), 'gp-section')}

        ${section('wd-fusion', 7, 'Семантично сливане и подписан сертификат', [
          block('Мостове между машина и животно', `<p>Артефактите са хибриди: части от машина и части от животно. Когато играчът слива два от тях, системата търси <strong>мостове</strong> между частите. Екранът се свързва с окото, антената с чувствителния придатък, кожухът с черупката. Всяко правило има сила между 0,89 и 0,96.</p>
              ${snippet('wd-bridge-code', 'resolver.mjs', '{ matchA: ["SCREEN", "MONITOR", "CRT", "CAMERA", "LENS"],\n  matchB: ["EYE", "CEPHALOPOD", "OWL", "OCELLI", "ANURAN", "FROG"],\n  source: "SCREEN", target: "SENSORY_SURFACE", relation: "OPTICAL_TRANSPOSITION", strength: 0.95 }')}
              ${fusionDemoMarkup()}
              ${callout(7, '<strong>Правилата са таблица, а не изкуствен интелект.</strong> Осем правила за мостове и две числа за качество решават дали сливането е прието.')}
              ${list(7, ['Средната сила на мостовете и контрастът между различните аномалии дават съгласуваност и новост.', 'Съгласуваност над 0,85 е <strong>STABLE_FUSION</strong>, под 0,45 със слаби мостове е <strong>REJECTED</strong>.', 'Новост над 0,82 дава <strong>UNSTABLE_FUSION</strong>, а останалото е <strong>ANOMALOUS_INSIGHT</strong>.', 'Двата артефакта получават резонанс от +4 до +8 в чертата на другия и малко отнемане от собствената.', 'Всеки получава нова ревизия, а светът записва какво е научил.'], 'Как се оценява сливането')}`),
          block('Ревизии и отслабваща възвръщаемост', `<p>Всеки екземпляр на артефакт има регистър на развитието: ревизия, стойности на чертите, брой двубои и сливания и история на последните 30 промени. Клиентът праща ревизията, която знае. Ако тя не е най-новата, сървърът отказва със <code>STALE_REVISION</code>, така че две устройства не могат да презапишат едно друго.</p>
              <p>Чертите растат все по-бавно, колкото са по-близо до тавана 100, така че числата не могат да се надуват безкрайно.</p>
              ${bars(DIMINISHING, 'Колко расте една черта при +8', value => `+${value}`)}
              ${snippet('wd-diminishing-code', 'certificate.mjs', 'export function applyDiminishingDelta(currentVal, delta, maxCap = 100) {\n  const val = Number(currentVal) || 0;\n  if (delta <= 0) return Math.max(0, val + delta);\n  const room = Math.max(0, maxCap - val);\n  const factor = room / maxCap;                       // near the cap the factor goes to 0\n  const effectiveDelta = Math.max(1, Math.round(delta * (0.3 + 0.7 * factor)));\n  return Math.min(maxCap, val + effectiveDelta);\n}')}`),
          block('Подписът върху сертификата', `<p>След всяка промяна сървърът изгражда сертификат и го подписва с <strong>Ed25519</strong>. Подписва се текстът с подредени ключове и без самия подпис. Затова всяка промяна в сертификата, дори една цифра, го прави невалиден. Проверката в браузъра е с WebCrypto, без външна библиотека.</p>
              ${certificateDemoMarkup()}
              ${callout(7, '<strong>Контролерът няма акаунт.</strong> Браузърът създава ключ ECDSA P-256 и пази началото на публичния му ключ като идентификатор на контролера. Така екземплярът е вързан за устройството без парола и без имейл.')}`)
        ].join('\n          '), 'gp-section')}

        ${summary('Две идеи за доверие в браузъра', '<p>В първата част един свят се държи цял с една проекция, един договор за границата и тясна лента на шева, а рисуваните сцени се компилират в пакети, които viewer-ът зарежда първо една по една и после върху глобуса. Във втората част артефактите падат по график, който клиентите не виждат, стоят в трезор и се показват през Worker, а развитието им се записва в сертификати, които не могат да се променят, без да се види. И в двете части трудното е едно и също: всяка част да остане завършена, а доверието да е такова, че да може да се провери.</p>')}
      </main>
    </div>`;
}

let stops = [];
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
