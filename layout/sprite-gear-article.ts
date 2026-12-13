// Blog article: Full architecture of a no-build 2D raid game engine, procedural arena, dual hero system (Rigby2D + sprite layers),
// Python asset/VFX pipelines, and embedded web studio. Uses real exported sprites and assets from the project.
import { snippet, escapeHtml, legend, section, summary, block, list, callout } from './game-article-parts.js';
import { SpriteGearDemoController } from './sprite-gear-demos.js';
import { resolveMediaUrl } from '../utils/media.js';

const ASSET_BASE = resolveMediaUrl('blog/sprite-gear');
const demoController = new SpriteGearDemoController();

export function cleanupSpriteGearArticle() {
  demoController.cleanup();
}

export async function initSpriteGearArticle() {
  await demoController.init();
}

function localFigure(file: string, width: number, height: number, alt: string, caption: string) {
  return `<figure class="gp-figure"><img class="sg-pixel-img" src="${ASSET_BASE}/${file}" width="${width}" height="${height}" loading="lazy" alt="${escapeHtml(alt)}"><figcaption>${caption}</figcaption></figure>`;
}

function localLayerSwitch(name: string, width: number, height: number, layers: Array<{ label: string; file: string; alt: string }>, caption: string) {
  const inputs = layers.map((layer, index) => `<input type="radio" name="${name}" id="${name}-${index}" class="gp-layer-input"${index === 0 ? ' checked' : ''}><label for="${name}-${index}" class="gp-layer-button">${escapeHtml(layer.label)}</label>`).join('');
  const images = layers.map(layer => `<img class="sg-pixel-img" src="${ASSET_BASE}/${layer.file}" width="${width}" height="${height}" loading="lazy" alt="${escapeHtml(layer.alt)}">`).join('');
  return `<figure class="gp-figure"><div class="gp-switch" role="radiogroup" aria-label="Слой на картината"><div class="gp-layer-buttons">${inputs}</div><div class="gp-stack" style="aspect-ratio:${width}/${height}">${images}</div></div><figcaption>${caption}</figcaption></figure>`;
}

function gearTiles(items: Array<[string, string, string]>) {
  return `<figure class="gp-figure"><div class="gp-tiles sg-gear-tiles">${items.map(([file, alt, caption]) => `<div class="gp-tile"><img class="sg-pixel-img" src="${ASSET_BASE}/runtime/gear/${file}" loading="lazy" alt="${escapeHtml(alt)}"><span>${escapeHtml(caption)}</span></div>`).join('')}</div><figcaption>Извадка от реалния каталог <code>gear.json</code> - оръжия, щитове и шлем, нормализирани от Python пайплайна без размазване на пиксел-арта.</figcaption></figure>`;
}

const ARENA_OBJECTS: Array<[string, number]> = [
  ['Дървета по периметъра', 140],
  ['Храсти около храма', 95],
  ['Мъхови петна по камъка', 85],
  ['Руини и кристални скали', 46],
  ['Анимирани светулки', 40],
  ['Твърди препятствия (жаровници, обелиски, камъни)', 38]
];

function arenaBars() {
  const max = Math.max(...ARENA_OBJECTS.map(([, v]) => v));
  return `<ul class="wd-bars" aria-label="Процедурно генерирани елементи в арената">${ARENA_OBJECTS.map(([name, val]) => `<li><span>${name}</span><span class="wd-bar-track"><span class="wd-bar-fill sg-bar-fill" style="width:${(val / max) * 100}%"></span></span><span class="wd-bar-value">${val}</span></li>`).join('')}</ul>`;
}

function classTable() {
  const rows = [
    ['Warrior', 'Tank (Prot, 1H + Shield) / Damage (Arms, 2H Greatsword)', 'Melee (90 px)', 'Heroic Strike / Mortal Strike, Shield Slam / Pummel, Shield Wall / Die by the Sword, Revenge / Execute'],
    ['Paladin', 'Tank (Prot, Amber Blade + Shield) / Damage (Ret, 2H Greatsword)', 'Melee (90 px)', "Avenger's Shield / Crusader Strike, Hammer of Justice / Rebuke, Ardent Defender / Divine Shield, Consecration / Avenging Wrath"],
    ['Priest', 'Damage (Shadow Staff) / Healer (Holy Staff)', 'Ranged (480 px)', 'Mind Blast / Smite, Silence / Chastise, Dispersion / Flash Heal, Void Eruption / Holy Fire'],
    ['Mage', 'Damage (Frost Staff) / Damage (Ruby Fire Staff)', 'Ranged (480 px)', "Frostbolt / Fireball, Counterspell / Dragon's Breath, Ice Barrier / Blazing Barrier, Glacial Spike / Pyroblast"]
  ];
  return `<figure class="gp-figure"><table class="gp-compare"><thead><tr><th>Клас</th><th>Специализации и оръжия</th><th>Обсег</th><th>Умения (Q, W, E, R)</th></tr></thead><tbody>${rows.map(([c, s, r, a]) => `<tr><th scope="row">${c}</th><td>${s}</td><td>${r}</td><td>${a}</td></tr>`).join('')}</tbody></table><figcaption>Един и същи модул <code>web/src/classes.js</code> дефинира характеристиките, оръжията по специализация, уменията и VFX ефектите за играта и студиото.</figcaption></figure>`;
}

function systemArchitecture(): string {
  return `<figure class="gp-figure">
            <div class="sg-arch" role="img" aria-label="Триетапна архитектура: офлайн Python пайплайн, Node.js сървър без build и браузърни приложения за бойна арена и уеб студио">
              <div class="sg-arch-stage">
                <div class="sg-arch-stage-head">
                  <span class="sg-arch-step">01</span>
                  <span class="sg-arch-stage-title">Офлайн подготовка на графика и VFX</span>
                  <span class="sg-arch-stage-tag">Python · Pillow · NumPy</span>
                </div>
                <div class="sg-arch-row sg-arch-split">
                  <div class="sg-arch-node sg-arch-amber">
                    <div class="sg-arch-path">assets/library/</div>
                    <p>Сурови пакети с описани лицензи (CC0 / търговска употреба), остават недокоснати.</p>
                  </div>
                  <div class="sg-arch-hconn" aria-hidden="true"><span></span><i class="fa-solid fa-chevron-right"></i></div>
                  <div class="sg-arch-node sg-arch-amber">
                    <div class="sg-arch-path">tools/hero_art/*.py</div>
                    <p>Разделя слоеве и сокети, сглобява 2D ригове, индексира 240 меча и 231 VFX ефекта.</p>
                  </div>
                </div>
              </div>

              <div class="sg-arch-vconn" aria-hidden="true">
                <span class="sg-arch-vline"></span>
                <span class="sg-arch-vpill"><i class="fa-solid fa-arrow-down"></i> генерирани атласи и JSON каталози в <code>game/art/</code></span>
                <span class="sg-arch-vline"></span>
              </div>

              <div class="sg-arch-stage">
                <div class="sg-arch-stage-head">
                  <span class="sg-arch-step">02</span>
                  <span class="sg-arch-stage-title">Лек HTTP сървър без build стъпка</span>
                  <span class="sg-arch-stage-tag">Node.js · node:http</span>
                </div>
                <div class="sg-arch-node sg-arch-cyan sg-arch-single">
                  <div class="sg-arch-node-top">
                    <span class="sg-arch-path">tools/studio/server.js</span>
                    <div class="sg-arch-badges">
                      <span>ES модули</span>
                      <span>GET /api/vfx</span>
                      <span>POST /api/save-fit</span>
                    </div>
                  </div>
                  <p>Сервира директно JavaScript модулите и записва корекциите на позициите от студиото обратно в <code>gear_catalog.json</code>.</p>
                </div>
              </div>

              <div class="sg-arch-vconn" aria-hidden="true">
                <span class="sg-arch-vline"></span>
                <span class="sg-arch-vpill"><i class="fa-solid fa-arrow-down"></i> общи ES модули: <code>classes.js</code> · <code>hero_renderer.js</code> · <code>sprites.js</code></span>
                <span class="sg-arch-vline"></span>
              </div>

              <div class="sg-arch-stage">
                <div class="sg-arch-stage-head">
                  <span class="sg-arch-step">03</span>
                  <span class="sg-arch-stage-title">Браузърни приложения (Canvas 2D)</span>
                  <span class="sg-arch-stage-tag">HTML5 · Native ESM</span>
                </div>
                <div class="sg-arch-row sg-arch-two">
                  <div class="sg-arch-node sg-arch-emerald">
                    <div class="sg-arch-node-top">
                      <span class="sg-arch-path">Бойна арена</span>
                      <span class="sg-arch-route">/</span>
                    </div>
                    <p>Процедурна арена с Y-сортиране, бос телеграфи, 4 класа, 8 специализации и ElvUI HUD.</p>
                  </div>
                  <div class="sg-arch-node sg-arch-emerald">
                    <div class="sg-arch-node-top">
                      <span class="sg-arch-path">Уеб студио</span>
                      <span class="sg-arch-route">/studio</span>
                    </div>
                    <p>Pose grid, боен манекен, live редакция на сокети и галерии за оръжия и VFX.</p>
                  </div>
                </div>
              </div>
            </div>
            <figcaption>Цялостната архитектура на проекта: офлайн обработката на ресурсите е на Python, а играта и вграденото студио работят директно в браузъра върху един лек Node.js сървър без bundler.</figcaption>
          </figure>`;
}

export function renderSpriteGearArticle(): string {
  return `<div class="tutorial-view-container game-article sprite-gear-article">
      <div class="tutorial-top-bar">
        <a href="#/blog" class="tutorial-back-btn"><i class="fa-solid fa-arrow-left"></i> Обратно</a>
      </div>

      <header class="tut-header tut-header-split theme-sprite-gear">
        <div class="tut-header-inner">
          <div class="tut-header-left">
            <div class="sg-class-showcase" aria-label="Анимирана витрина на четирите класа: Warrior, Paladin, Priest и Mage">
              <div class="sg-showcase-head">
                <span class="sg-showcase-name" id="sgHeaderClassName">Warrior</span>
                <span class="sg-showcase-role" id="sgHeaderClassRole">Melee Tank / Damage</span>
              </div>
              <canvas id="sgHeaderShowcase" width="240" height="190"></canvas>
              <div class="sg-showcase-dots" role="tablist" aria-label="Избери клас">
                <button type="button" class="sg-showcase-dot active" data-sg-hclass="0" title="Warrior" aria-label="Warrior"></button>
                <button type="button" class="sg-showcase-dot" data-sg-hclass="1" title="Paladin" aria-label="Paladin"></button>
                <button type="button" class="sg-showcase-dot" data-sg-hclass="2" title="Priest" aria-label="Priest"></button>
                <button type="button" class="sg-showcase-dot" data-sg-hclass="3" title="Mage" aria-label="Mage"></button>
              </div>
            </div>
          </div>
          <div class="tut-header-right">
            <div class="tut-header-meta">TUTORIAL // HTML5 CANVAS 2D &amp; NODE.JS // RIGBY2D // PYTHON (PILLOW &amp; NUMPY)</div>
            <h1>2D боен двигател, процедурна арена и уеб студио с Canvas 2D, Rigby2D и Python</h1>
            <p>Цялостна архитектура на браузърен 2D боен проект без build стъпка и външен game engine - процедурна арена с Y-сортиране и колизии, бос механики с телеграфи, двойна система за герои (2D скелетен риг и послойни спрайтове), Python пайплайн за асети и вградено уеб студио.</p>
            <div class="tut-header-nav sg-header-nav" aria-label="Раздели на публикацията">
              <a href="#sg-arch" class="tut-header-pill">1. Архитектура</a>
              <a href="#sg-arena" class="tut-header-pill">2. Процедурна арена</a>
              <a href="#sg-combat" class="tut-header-pill">3. Бос и бойна система</a>
              <a href="#sg-heroes" class="tut-header-pill">4. Риг и спрайт слоеве</a>
              <a href="#sg-pipeline" class="tut-header-pill">5. Python пайплайн</a>
              <a href="#sg-studio" class="tut-header-pill">6. Уеб студио</a>
            </div>
          </div>
        </div>
      </header>

      <main class="tut-main">
        <div class="overview sg-overview">
          <div class="ov-card">
            <div class="icon">⚙️</div>
            <h3>Нулев build стек</h3>
            <p>Чист <code>node:http</code> сървър и нативни ES модули обслужват едновременно играта (<code>/</code>) и студиото (<code>/studio</code>).</p>
          </div>
          <div class="ov-card">
            <div class="icon">🏛️</div>
            <h3>Процедурна арена</h3>
            <p>Детерминиран RNG разполага 38 препятствия, 281 декоративни обекта и 40 светулки с Y-сортиране.</p>
          </div>
          <div class="ov-card">
            <div class="icon">⚔️</div>
            <h3>Бос и 4 класа</h3>
            <p>Циклични телеграфи (<code>Cleave</code>, <code>Shockwave</code>), <code>Q/W/E/R</code> умения, Damage Meter и миникарта.</p>
          </div>
          <div class="ov-card">
            <div class="icon">🧪</div>
            <h3>Python и Уеб студио</h3>
            <p>Офлайн извличане на слоеве и ригове, 240 меча, 231 VFX ефекта и жива среда за тестване.</p>
          </div>
        </div>

        ${section('sg-arch', 1, 'Един Node.js сървър без build: играта и уеб студиото на общ код', [
          block('Защо браузър, Canvas 2D и нула външни зависимости?', `<p>Вместо тежък game engine или сложен bundler, целият проект е изграден върху три прости слоя: <strong>Python скриптове</strong> за офлайн подготовка на графиката, лек <strong>Node.js HTTP сървър</strong> без външни пакети и <strong>HTML5 Canvas 2D</strong> с нативни ES модули в браузъра. Промяна в JavaScript файла се вижда веднага с презареждане на страницата.</p>
              ${systemArchitecture()}
              ${callout(1, '<strong>Единствен източник на истина:</strong> модулите за класовете и уменията (<code>web/src/classes.js</code>), движението (<code>web/src/move4.js</code>), кеша на спрайтове (<code>web/src/sprites.js</code>) и скелетния рендерер (<code>web/src/hero_renderer.js</code>) се импортират директно както от играта, така и от студиото.')}`),
          block('Локален сървър с двупосочен API за инструментите', `<p>Сървърът в <code>tools/studio/server.js</code> е под 90 реда чист Node.js. Освен да сервира играта на <code>/</code> и студиото на <code>/studio</code>, той предоставя и два локални JSON маршрута: <code>GET /api/vfx</code> за индексиране на ефектите и <code>POST /api/save-fit</code>, чрез който промените по позицията и мащаба на предметите в студиото се записват директно обратно в <code>gear_catalog.json</code>.</p>
              ${snippet('sg-server-code', 'tools/studio/server.js', 'if (req.method === "POST" && urlPath === "/api/save-fit") {\n  const { category, id, fit } = JSON.parse(body);\n  const cat = JSON.parse(fs.readFileSync(CATALOG_PATH, "utf8"));\n  cat[category][id].fit = { x: Number(fit.x) || 0, y: Number(fit.y) || 0, rot: Number(fit.rot) || 0, scale: Number(fit.scale) || 1 };\n  fs.writeFileSync(CATALOG_PATH, JSON.stringify(cat, null, 2));\n}\nlet rel = urlPath === "/" ? "/web/index.html" : urlPath;\nif (rel === "/studio" || rel === "/studio/") rel = "/tools/studio/index.html";')}`)
        ].join('\n          '))}

        ${section('sg-arena', 2, 'Процедурна 2D арена с детерминиран RNG, Y-сортиране и колизии', [
          block('Сцена, съчетаваща векторно чертане и пиксел-арт спрайтове', `<p>Бойната среда е кръгла каменна платформа с радиус <strong>900 px</strong> (<code>ARENA_R = 900</code>), заобиколена от гора. В <code>web/src/arena.js</code> подът се рисува хибридно: безшевен пиксел-арт терен (<code>forest_floor.png</code>), върху който Canvas 2D изчертава терасираните варовикови стъпала, радиалните каменни плочи, руническия пръстен и светещия централен хексаграм.</p>
              ${localFigure('arena-scene.webp', 840, 460, 'Общ изглед на процедурната 2D арена с кръгла каменна платформа, рунически сигил, 8 обелиска, 4 жаровника, гора, бос с телеграфи, герой и миникарта.', 'Пълен изглед на процедурната арена: терасирана платформа, Y-сортирани спрайтове от game/art/ink_bg/, активни бос телеграфи и миникарта в горния десен ъгъл.')}
              ${arenaBars()}`),
          block('Детерминирана генерация, Y-сортиране и кръгови колизии', `<p>За да изглежда арената еднакво при всяко стартиране без да се пази тежък файл с карта, <code>arena.js</code> използва собствен <strong>LCG генератор на псевдослучайни числа</strong> (<code>makeRng(seed)</code>) с фиксирани семена за мъха, препятствията, руините и гората. Камъните в бойната зона автоматично спазват минимална дистанция от стартовите точки на боса и играча.</p>
              ${list(2, [
                '<strong>Плавно следене на камерата и zoom:</strong> камерата интерполира плавно към героя с ограничение по краищата, а колелцето на мишката мащабира сцената с <code>imageSmoothingEnabled = false</code>.',
                '<strong>Y-сортиране на всеки кадър:</strong> всички обекти на арената, босът и героят се поставят в общ списък и се сортират по координатата <code>y</code>, така че героят естествено да минава пред и зад обелиски, жаровници и боса.',
                '<strong>Кръгови колизии (<code>pushOut</code>):</strong> на всяка стъпка позицията на играча се ограничава до кръга на арената и се избутва извън 38-те препятствия и радиуса на боса (<code>boss.radius + RADIUS</code>).'
              ], 'Основни механизми на сцената в main.js и arena.js')}
              ${snippet('sg-ysort-code', 'web/src/main.js', 'arena.drawGround(ctx, cam.x, cam.y, canvas.width / zoom, canvas.height / zoom);\nboss.drawTelegraph(ctx);   // телеграфите винаги стоят под героите\n\nconst drawables = arena.props.map(p => ({ y: p.y, draw: () => arena.drawProp(ctx, p, fightTime) }));\nif (!boss.dead) drawables.push({ y: boss.y + 80, draw: () => boss.draw(ctx) });\ndrawables.push({ y: player.y + 40, draw: () => player.draw(ctx, boss, dt) });\ndrawables.sort((a, b) => a.y - b.y);\nfor (const item of drawables) item.draw();')}`)
        ].join('\n          '))}

        ${section('sg-combat', 3, 'Бойна система: бос телеграфи, класове, Classes меню и HUD', [
          block('Бос механики, телеграфи и 4 класа с общи правила', `<p>Боят следва класически raid модел: босът (<strong>8 000 HP</strong>, височина <strong>320 px</strong>) редува цикъл от атаки <code>["cleave", "cleave", "shock"]</code>. Всяка атака започва с ясен визуален <strong>telegraph</strong> върху пода, който се запълва пропорционално на изминалото време - червен кръг с радиус <code>120 px</code> за <code>1.6 s</code> под играча (<em>Cleave</em>) или лилав пръстен с радиус <code>380 px</code> за <code>2.4 s</code> около боса (<em>Shockwave</em>).</p>
              ${classTable()}
              <p>Уменията се хвърлят с клавиатурата (<code>Q</code>, <code>W</code>, <code>E</code>, <code>R</code>), класовете се избират с клавиши <code>1-4</code> или от бутона <strong>Classes</strong>, който паузира активната битка, показва модела на героя, специализациите и уменията и иска потвърждение преди смяната на героя и рестарта на боя.</p>`),
          block('Пълноценна игрова арена (както в самата игра)', `<p>Кликни в арената, за да я активираш: <strong>десен бутон</strong> по пода движи героя плавно във всички посоки (включително по диагонал), <strong>десен бутон върху боса</strong> го фокусира и спира на боен обсег (<code>90 px</code> за melee и <code>480 px</code> за Priest и Mage), клавишите <code>Q / W / E / R</code> пускат уменията с единни VFX анимации (задръж мишката върху слот за описание), а <strong>Classes</strong> паузира битката за избор на клас и специализация:</p>
              <div class="live-sandbox-block sg-game-sandbox" id="sg-arena-demo">
                <div class="sg-game-viewport">
                  <canvas id="sgArenaCanvas" width="900" height="520" tabindex="0" aria-label="Playable 2D raid arena with boss telegraphs, 4 classes, ElvUI HUD, and Classes menu"></canvas>

                  <div class="sg-hud">
                    <div class="sg-hud-topleft">
                      <span class="sg-timer" id="sgTimer">0:00</span>
                      <button type="button" class="sg-hud-btn" id="sgSpellsToggle" title="Classes">
                        <span class="sg-spell-ico sg-spell-ico-sm" style="--ico-x:4;--ico-y:6" aria-hidden="true"></span>
                        <span>Classes</span>
                      </button>
                      <button type="button" class="sg-hud-btn sg-hud-icon-btn" id="sgArenaRestart" title="Restart Fight" aria-label="Restart Fight"><i class="fa-solid fa-rotate-right"></i></button>
                      <button type="button" class="sg-hud-btn sg-hud-icon-btn" id="sgArenaFullscreen" title="Fullscreen (F)" aria-label="Fullscreen"><i class="fa-solid fa-expand"></i></button>
                    </div>

                    <div class="sg-boss-frame">
                      <div class="sg-boss-name">Sanctum Guardian</div>
                      <div class="sg-bar-bg sg-boss-bar">
                        <div class="sg-boss-hp-fill" id="sgBossHpFill"></div>
                        <div class="sg-boss-hp-text" id="sgBossHpText">8000 / 8000 (100%)</div>
                      </div>
                      <div class="sg-boss-cast-wrap hidden" id="sgBossCastWrap">
                        <div class="sg-boss-cast-fill" id="sgBossCastFill"></div>
                        <div class="sg-boss-cast-text" id="sgBossCastText">Casting...</div>
                      </div>
                    </div>

                    <div class="sg-buff-strip" id="sgBuffStrip" aria-label="Active Spell Effects"></div>

                    <div class="sg-hud-topright">
                      <canvas id="sgMinimap" width="144" height="144"></canvas>
                      <div class="sg-damage-meter">
                        <div class="sg-meter-title">Damage Meter</div>
                        <div id="sgMeterRows"><div class="sg-meter-row"><span>-</span><span>0 DPS</span></div></div>
                      </div>
                    </div>

                    <div class="sg-center-msg hidden" id="sgCenterMsg"></div>

                    <!-- Classes menu overlay (ElvUI flat style, symmetric 2-column composition) -->
                    <div class="sg-spells-modal hidden" id="sgSpellsMenu" role="dialog" aria-label="Classes">
                      <div class="sg-spells-header">
                        <strong>
                          <span class="sg-spell-ico sg-spell-ico-sm" style="--ico-x:4;--ico-y:6" aria-hidden="true"></span>
                          <span>Classes</span>
                          <span class="sg-paused-badge" id="sgPausedBadge">PAUSED</span>
                        </strong>
                        <button type="button" class="sg-spells-close" id="sgSpellsClose" aria-label="Close">×</button>
                      </div>
                      <div class="sg-spells-classes" role="tablist" aria-label="Choose Class">
                        <button type="button" class="sg-sclass-btn active" data-sg-spell-class="warrior" style="--tab-col:#c79c6e"><span class="sg-class-dot" style="background:#c79c6e"></span>1. Warrior</button>
                        <button type="button" class="sg-sclass-btn" data-sg-spell-class="paladin" style="--tab-col:#f5c740"><span class="sg-class-dot" style="background:#f5c740"></span>2. Paladin</button>
                        <button type="button" class="sg-sclass-btn" data-sg-spell-class="priest" style="--tab-col:#ebf0fa"><span class="sg-class-dot" style="background:#ebf0fa"></span>3. Priest</button>
                        <button type="button" class="sg-sclass-btn" data-sg-spell-class="mage" style="--tab-col:#69ccf0"><span class="sg-class-dot" style="background:#69ccf0"></span>4. Mage</button>
                      </div>
                      <div class="sg-classes-grid">
                        <div class="sg-class-preview-col">
                          <div class="sg-col-label">Hero &amp; Specialization</div>
                          <div class="sg-class-stage">
                            <canvas id="sgClassPreviewCanvas" width="144" height="120"></canvas>
                            <div class="sg-preview-caption" id="sgPreviewCaption">Warrior</div>
                          </div>
                          <div class="sg-spells-meta" id="sgSpellsMeta"></div>
                          <div class="sg-spec-list" id="sgSpecList"></div>
                        </div>
                        <div class="sg-spells-col">
                          <div class="sg-col-label">Abilities (Q / W / E / R)</div>
                          <div class="sg-spells-body" id="sgSpellsBody"></div>
                        </div>
                      </div>
                      <div class="sg-spells-actions" id="sgSpellsActions">
                        <span class="sg-spells-confirm-note" id="sgConfirmNote">Fight paused. Select a class or resume.</span>
                        <div class="sg-spells-action-btns">
                          <button type="button" class="sg-modal-btn sg-modal-btn-ghost hidden" id="sgClassCancel">Cancel</button>
                          <button type="button" class="sg-modal-btn sg-modal-btn-primary" id="sgClassConfirm">Resume Fight</button>
                        </div>
                      </div>
                    </div>

                    <div class="sg-bottom-hud">
                      <div class="sg-spell-tooltip hidden" id="sgSpellTooltip" role="tooltip"></div>
                      <div class="sg-class-label" id="sgClassLabel">Warrior - Tank (Prot)</div>
                      <div class="sg-bar-bg sg-player-bar">
                        <div class="sg-player-hp-fill" id="sgPlayerHpFill"></div>
                        <div class="sg-player-hp-text" id="sgPlayerHpText">1000 / 1000</div>
                      </div>
                      <div class="sg-ability-bar" id="sgAbilityBar"></div>
                    </div>
                  </div>
                </div>
              </div>`),
          block('4-посочно движение без зигзаг и проверка на телеграфите', `<p>Понеже 2D спрайтовете имат анимации за 4 кардинални посоки, героят се движи по една ос наведнъж - първо по по-дългата отсечка. Запазването на активната ос в <code>owner.axis</code> до завършване на отсечката премахва трептенето при диагонални цели:</p>
              ${snippet('sg-combat-code', 'web/src/move4.js и web/src/boss.js', '// 4-посочно движение без диагонален зигзаг (move4.js)\nexport function axisDir(owner, tx, ty, eps = 2) {\n  let ax = owner.axis;\n  const rest = ax === "x" ? Math.abs(tx) : ax === "y" ? Math.abs(ty) : 0;\n  if (!ax || rest <= eps) ax = Math.abs(tx) >= Math.abs(ty) ? "x" : "y";\n  owner.axis = ax;\n  return ax === "x" ? { dx: Math.sign(tx), dy: 0 } : { dx: 0, dy: Math.sign(ty) };\n}\n\n// Проверка на щетите при завършване на телеграф (boss.js)\nif (this.castKind === "cleave") {\n  if (Math.hypot(player.x - this.castPos.x, player.y - this.castPos.y) <= CLEAVE_RADIUS) player.takeDamage(CLEAVE_DAMAGE);\n} else if (Math.hypot(player.x - this.x, player.y - this.y) <= SHOCK_RADIUS) {\n  player.takeDamage(SHOCK_DAMAGE);\n}')}`)
        ].join('\n          '))}

        ${section('sg-heroes', 4, 'Двойна система за 2D герои: скелетен риг (Rigby2D) и послойни спрайт атласи', [
          block('Скелетна 2D анимация с Rigby2D', `<p>Проектът комбинира два подхода за рендериране на герои, за да съчетае гъвкавостта на скелетната анимация с изразителността на ръчно рисуваните спрайтове. Вградената библиотека <strong>Rigby2D</strong> (<code>web/lib/rigby2d/</code>) използва четири посочни JSON скелета (<code>hero_down</code>, <code>hero_up</code>, <code>hero_left</code>, <code>hero_right</code>).</p>
              ${list(4, [
                '<strong>Многопистови анимации:</strong> <code>AnimationState</code> пуска базовото състояние (<code>idle</code> или <code>walk</code>) на писта 0 и наслагва атаката на писта 1 с плавно преливане.',
                '<strong>Слотове за екипировка и външен вид:</strong> тялото, косата, облеклото, шлемът, оръжието и щитът са отделни слотове в скелета, които се подменят и преоцветяват динамично.',
                '<strong>Матрична трансформация в Canvas 2D:</strong> световните афинни матрици на костите (Y-нагоре) се преобразуват директно в Canvas 2D (Y-надолу) с едно извикване на <code>ctx.transform</code>.'
              ], 'Възможности на скелетния рендерер в hero_renderer.js')}
              ${snippet('sg-rig-code', 'web/src/hero_renderer.js', 'actor.state.update(sk, dt);\nactor.state.apply(sk, actor.pose);\n\nfor (const i of actor.pose.drawOrder) {\n  const m = actor.pose.attachmentWorld(sk, i, att);\n  ctx.save();\n  // Преобразуване от Rigby2D (Y-up) към Canvas 2D (Y-down)\n  ctx.transform(m.a, -m.b, -m.c, m.d, m.tx, -m.ty);\n  ctx.drawImage(img, -w / 2, -h / 2, w, h);\n  ctx.restore();\n}')}`),
          block('Автоматично разлагане на готови спрайт атласи на слоеве и сокети', `<p>За класовете, които стъпват върху истински рисувани анимационни листове (11 листа с общо <strong>104 кадъра</strong>), ръчното прерисуване на всяко ново оръжие или щит е непрактично. Затова офлайн скрипт на Python (<code>extract_gear_sockets.py</code>) сравнява пълния атлас (<code>full-sample</code>) с версията само на тялото (<code>bodyonly-sample</code>), отделя <strong>5 независими пикселни слоя</strong> (<code>hands</code>, <code>fist</code>, <code>sword</code>, <code>shield</code>, <code>fx</code>) и записва координатите и ориентацията на точките за прикачване в <code>sockets.json</code>.</p>
              ${localLayerSwitch('sg-diff-layers', 840, 320, [
                { label: '1. Оригинален атлас (full)', file: 'diff-full.webp', alt: 'Три реални кадъра от пълния спрайт атлас с вградени оръжие, щит и ефект на атаката.' },
                { label: '2. Само тяло (bodyonly)', file: 'diff-body.webp', alt: 'Същите три кадъра без екипировка, използвани като база за пикселната разлика.' },
                { label: '3. Извлечени сокети', file: 'diff-sockets.webp', alt: 'Реалните кадри с наложени сокети за глава, щит, точка на хват и ориентация на острието.' }
              ], 'Сравнение между пълния атлас, базовото тяло и автоматично извлечените сокети върху три реални кадъра (отпред, в замах и отзад).')}
              ${legend([
                ['#4ade80', 'Точка на хват (sword socket)'],
                ['#f87171', 'Измерена ориентация на оръжието'],
                ['#38bdf8', 'Зона на щита (shield box)'],
                ['#facc15', 'Зона на главата (head box)']
              ])}
              ${localFigure('layers-strip.webp', 840, 210, 'Петте реални извлечени слоя на един кадър на атака: тяло, ръце, меч, щит и дъга на удара.', 'Автоматичната декомпозиция на един кадър в пет самостоятелни PNG слоя (body, hands/fist, sword, shield, fx), които браузърът може да подменя и преоцветява поотделно.')}`)
        ].join('\n          '))}

        ${section('sg-pipeline', 5, 'Автоматизиран Python пайплайн за асети, галерии и лицензи', [
          block('Собствен визуален стил и контрол на лицензите', `<p>Ключово правило в проекта е, че нито един външен асет не се копира директно в играта. Всички сурови пакети стоят недокоснати в <code>assets/library/</code> с описан източник и лиценз (<code>CC0</code>, <code>public domain</code> или търговска употреба), а Python скриптовете в <code>tools/hero_art/</code> произвеждат адаптираните файлове в <code>game/art/</code>. Файловете с неясен произход се маркират автоматично с предупредителен етикет в галериите.</p>
              ${gearTiles([
                ['sw1h_a13.webp', 'Пиксел-арт едноръчен меч с червено острие Blood Blade.', 'Blood Blade'],
                ['sw1h_a17.webp', 'Пиксел-арт едноръчен меч с кехлибарено острие Amber Blade.', 'Amber Blade'],
                ['sw1h_f5.webp', 'Пиксел-арт огнен меч Flame Blade.', 'Flame Blade'],
                ['axe.webp', 'Бойна секира Battle Axe.', 'Battle Axe'],
                ['shield_kite_gold.webp', 'Златен рицарски щит Golden Shield.', 'Golden Shield'],
                ['shield_kite_crimson.webp', 'Червен рицарски щит Crimson Shield.', 'Crimson Shield'],
                ['shield_kite_blue.webp', 'Син рицарски щит Blue Shield.', 'Blue Shield'],
                ['helm_plate.webp', 'Стоманен рицарски шлем Plate Helm.', 'Plate Helm']
              ])}`),
          block('Три генератора: екипировка, 240 меча и 231 анимирани VFX ефекта', `${list(5, [
                '<strong>Екипировка без размазване (<code>build_gear.py</code>):</strong> изправя диагонални икони с чиста пикселна ротация (8× мащабиране и връщане към оригиналните цветове), определя точката на хват, извлича 3-цветна палитра за следата на удара (<code>fx</code>) и генерира гръб на всеки щит (<code>_back.png</code>) за кадрите в гръб.',
                '<strong>Галерия от 240 меча (<code>build_sword_gallery.py</code>):</strong> сканира 10 пакета чрез 8-свързани компоненти, изрязва всяко оръжие поотделно и му дава стабилен индекс в <code>swords.json</code>.',
                '<strong>Индекс на 231 VFX ефекта (<code>build_vfx_gallery.py</code>):</strong> обединява 10 пакета ефекти и снаряди в единен <code>vfx.json</code> с поддръжка на 4 различни формата (<code>sheet</code>, <code>rects</code> с <code>trim_bounds</code>, <code>seq</code> и <code>gif</code>), без да копира нито едно изображение.'
              ], 'Офлайн инструменти в tools/hero_art/')}
              <div class="gp-figure-row">
                ${localFigure('view-front.webp', 400, 300, 'Реалният герой отпред със златен щит и увеличен изглед на лицето на щита.', 'Изглед отпред (idle_down): композиторът рисува лицевата текстура на щита пред тялото.')}
                ${localFigure('view-back.webp', 400, 300, 'Реалният герой отзад с процедурно генерирания дървен гръб на щита и вертикален ремък.', 'Изглед отзад (idle_up): автоматично се подменя с генерирания от build_gear.py гръб (_back.png) зад тялото.')}
              </div>
              ${callout(5, '<strong>Индексиране без дублиране:</strong> <code>vfx.json</code> съхранява само пътя до оригиналния файл в библиотеката и описание как се режат кадрите (решетка, правоъгълници или поредица). Така стотици анимирани ефекти се преглеждат в студиото с почти нулев разход на дисково пространство.')}`)
        ].join('\n          '))}

        ${section('sg-studio', 6, 'Вградено уеб студио и Canvas 2D композитор в реално време', [
          block('Инструмент за разработка, вграден до самата игра', `<p>На адрес <code>/studio</code> върви специализирана работна среда (<code>tools/studio/</code>), която премахва нуждата да се стартира цялата битка при всяка визуална промяна. Студиото предлага боен манекен (500 HP) със същите <code>Q/W/E/R</code> правила като играта, забавен каданс и стъпково преглеждане кадър по кадър, режим <strong>Pose grid</strong> (показва всички оръжия или щитове в 4 посоки едновременно), плъзгачи за фино напасване с директен запис в JSON и търсачките <strong>Swords</strong> и <strong>Effects</strong>.</p>`),
          block('Жив Canvas 2D композитор с реалните спрайтове и каталози', `<p>По-долу работи реалният композитор от <code>gear_pipeline.js</code> директно върху истинските спрайт атласи, слоеве, <code>sockets.json</code> и <code>gear.json</code>. Пробвай смяна на броня (преоцветява само сивата туника в <code>ImageData</code>), оръжие с автоматична FX палитра, щит, шлем, изглед отзад (<code>*_up</code>) и режимите за инспекция на сокетите и слоевете:</p>
              <div class="live-sandbox-block sg-sandbox" id="sg-live-demo">
                <div class="sandbox-header">
                  <div class="sandbox-title">
                    <i class="fa-solid fa-sliders" style="color: #f59e0b;"></i>
                    Уеб студио: реален Canvas 2D композитор (gear_pipeline.js)
                  </div>
                  <div class="sandbox-tabs" role="group" aria-label="Режим на визуализация">
                    <button type="button" class="sandbox-tab-btn active" data-sg-view="composed" aria-pressed="true">Сглобен герой</button>
                    <button type="button" class="sandbox-tab-btn" data-sg-view="sockets" aria-pressed="false">Сокети</button>
                    <button type="button" class="sandbox-tab-btn" data-sg-view="layers" aria-pressed="false">Слоеве</button>
                  </div>
                </div>

                <div class="sg-demo-grid">
                  <div class="sg-canvas-stage">
                    <canvas id="sgDemoCanvas" width="380" height="290" aria-label="Интерактивна демонстрация на реалния 2D спрайт композитор"></canvas>
                    <div class="sg-playback-bar">
                      <div class="sg-anim-pills" role="group" aria-label="Анимация">
                        <button type="button" class="sg-pill" data-sg-anim="idle_down">Idle</button>
                        <button type="button" class="sg-pill" data-sg-anim="walk_down">Walk</button>
                        <button type="button" class="sg-pill active" data-sg-anim="attack_down">Attack</button>
                        <button type="button" class="sg-pill" data-sg-anim="idle_up">Гръб (*_up)</button>
                      </div>
                      <div class="sg-step-controls">
                        <button type="button" class="sg-icon-btn" id="sgPlayPause" title="Пауза / Пусни" aria-label="Пауза или пусни"><i class="fa-solid fa-pause"></i></button>
                        <button type="button" class="sg-icon-btn" id="sgStepFrame" title="Следващ кадър" aria-label="Следващ кадър"><i class="fa-solid fa-forward-step"></i></button>
                      </div>
                    </div>
                  </div>

                  <div class="sg-controls-panel">
                    <div class="sg-control-group">
                      <label class="sg-label">Цвят на бронята (<code>armorSheet</code>)</label>
                      <div class="sg-swatches" role="group" aria-label="Цвят на бронята">
                        <button type="button" class="sg-swatch active" data-sg-armor="#c79c6e" style="background:#c79c6e" title="Кафява броня"></button>
                        <button type="button" class="sg-swatch" data-sg-armor="#4a7bd8" style="background:#4a7bd8" title="Кралско синьо"></button>
                        <button type="button" class="sg-swatch" data-sg-armor="#2f9e6b" style="background:#2f9e6b" title="Изумрудена"></button>
                        <button type="button" class="sg-swatch" data-sg-armor="#c83e4d" style="background:#c83e4d" title="Рубинена"></button>
                        <button type="button" class="sg-swatch" data-sg-armor="" style="background:#64748b" title="Оригинална сива туника"></button>
                      </div>
                    </div>

                    <div class="sg-control-group">
                      <label class="sg-label" for="sgWeaponSelect">Оръжие от <code>gear.json</code></label>
                      <select id="sgWeaponSelect" class="sg-select">
                        <option value="baked">Базов меч (baked)</option>
                        <option value="sw1h_a13" selected>Blood Blade (FX: червено)</option>
                        <option value="sw1h_a17">Amber Blade (FX: златно)</option>
                        <option value="sw1h_f5">Flame Blade (FX: огнено)</option>
                        <option value="greatsword">2H Greatsword</option>
                        <option value="axe">Battle Axe</option>
                      </select>
                    </div>

                    <div class="sg-control-group">
                      <label class="sg-label" for="sgShieldSelect">Щит от <code>gear.json</code></label>
                      <select id="sgShieldSelect" class="sg-select">
                        <option value="baked">Базов щит (baked)</option>
                        <option value="shield_kite_gold" selected>Golden Shield</option>
                        <option value="shield_kite_crimson">Crimson Shield</option>
                        <option value="shield_kite_blue">Blue Shield</option>
                        <option value="">Без щит</option>
                      </select>
                    </div>

                    <div class="sg-control-group sg-toggle-row">
                      <label class="sg-check-label">
                        <input type="checkbox" id="sgHelmToggle">
                        <span>Plate Helm върху <code>head</code> сокета</span>
                      </label>
                    </div>

                    <div class="sg-socket-readout">
                      <div class="sg-readout-title">РЕАЛЕН ЗАПИС ОТ SOCKETS.JSON</div>
                      <pre id="sgSocketJson">Зареждане на реалните асети...</pre>
                    </div>
                  </div>
                </div>
              </div>`)
        ].join('\n          '))}

        ${summary('Една кодова база за игра, инструменти и офлайн обработка', '<p>Цялостната технология показва как съвременен 2D боен проект може да работи без външен game engine и без build стъпка. Лек <strong>Node.js</strong> сървър обслужва общи ES модули за процедурната <strong>HTML5 Canvas 2D</strong> арена, бос телеграфите, HUD панелите и вграденото <strong>уеб студио</strong>. За героите се комбинират <strong>Rigby2D</strong> скелетна анимация и послойни спрайт атласи, а <strong>Python (Pillow и NumPy)</strong> автоматизира най-трудоемката част офлайн - разлагане на слоеве, обработка на екипировка, изрязване на 240 меча и индексиране на 231 VFX ефекта с проследяване на лицензите.</p>')}
      </main>
    </div>`;
}
