import { snippet, figure, escapeHtml, section, summary, block, list, callout } from './game-article-parts.js';
import { resolveMediaUrl } from '../utils/media.js';

// The Monthly Squeeze event as the deploy workflow of the game sets it (UTC milliseconds).
export const SQUEEZE_EVENT = { id: 'paper-hands-2026-11', achievementId: 'paper-hands', threshold: 100, startsAt: 1793516400000, endsAt: 1796108400000 };

const MONTHS = ['януари', 'февруари', 'март', 'април', 'май', 'юни', 'юли', 'август', 'септември', 'октомври', 'ноември', 'декември'];

export function formatUtc(ms: number) {
  const date = new Date(ms);
  const pad = (value: any) => String(value).padStart(2, '0');
  return `${date.getUTCDate()} ${MONTHS[date.getUTCMonth()]} ${date.getUTCFullYear()}, ${pad(date.getUTCHours())}:${pad(date.getUTCMinutes())} UTC`;
}

const mechanics = [
  ['🦘', 'Скок и двоен скок', 'Празнини в графика се отварят без предупреждение. Подсветените зони зареждат двоен скок.'],
  ['💼', 'Куфарче', 'Хвърляш го по пазара. Шапката се връща като бумеранг.'],
  ['🍌', 'Маймуни', 'Банан води маймуните в бягането. Те хвърлят по всеки, който ти налита.'],
  ['🐋', 'Кит', 'Стъпваш върху кита и той те пренася над всичко. При добро кацане пуска банкнота.'],
  ['🚀', 'Към луната', 'Банкнотата запалва ракета. Яздиш графика и събираш всяка монета.'],
  ['🖨️', 'Печатница', 'Печатницата на гълъба извива графика във вълни.'],
  ['🗑️', 'Кофата', 'Ястребът предлага сделка. Ако я приемеш, наградата се удвоява.'],
  ['🔔', 'Камбана', 'От графика се надига бос. Избягваш, хвърляш и оцеляваш.']
];

// Pictures of the Google Play listing and of the game, reduced by scripts/make-stonktrooper-media.py.
function shots(items: any) {
  return `<div class="gp-gallery">${items.map(([file, width, height, alt, caption]: any[]) => `<div class="gp-shot"><img src="${resolveMediaUrl(`blog/stonktrooper/${file}`)}" width="${width}" height="${height}" loading="lazy" alt="${escapeHtml(alt)}"><span>${caption}</span></div>`).join('')}</div>`;
}

function tiles(items: any) {
  return `<div class="gp-tiles">${items.map(([file, width, height, alt, caption]: any[]) => `<div class="gp-tile"><img src="${resolveMediaUrl(`blog/stonktrooper/${file}`)}" width="${width}" height="${height}" loading="lazy" alt="${escapeHtml(alt)}"><span>${caption}</span></div>`).join('')}</div>`;
}

function gallery(inner: string, caption?: string) {
  return `<figure class="gp-figure">${inner}${caption ? `<figcaption>${caption}</figcaption>` : ''}</figure>`;
}

// The trailer of the game: a reduced copy of stonktrooper-preview/google-play/trailer.mp4, loaded only when played.
function trailer() {
  return `<div class="gp-video"><video controls preload="none" playsinline poster="${resolveMediaUrl('blog/stonktrooper/trailer-poster.webp')}" width="1280" height="720" aria-label="Трейлърът на играта"><source src="${resolveMediaUrl('blog/stonktrooper/trailer.mp4')}" type="video/mp4"></video></div>`;
}

function architecture() {
  return `<figure class="gp-figure"><div class="gp-arch">
            <div class="gp-arch-row"><div class="gp-box gp-box-client"><strong>Браузър</strong><span>Статичен сайт: React, Vite и Canvas</span></div><div class="gp-arch-link">⇄ <em>Google OAuth</em></div><div class="gp-box gp-box-google"><strong>Google</strong><span>Вход и Drive</span></div></div>
            <div class="gp-arch-down">↓ заявки с бисквитка на сесията</div>
            <div class="gp-arch-row"><div class="gp-box gp-box-worker"><strong>Cloudflare Worker</strong><span>поддомейн api: сесии и проверки</span></div></div>
            <div class="gp-arch-down">↓</div>
            <div class="gp-arch-row gp-arch-three"><div class="gp-box gp-box-store"><strong>D1</strong><span>Еднократни входове и права</span></div><div class="gp-box gp-box-store"><strong>KV</strong><span>Криптирани сесии</span></div><div class="gp-box gp-box-drive"><strong>Google Drive</strong><span>Личният запис на играча</span></div></div>
          </div><figcaption>Схемата на проекта. Играта няма сървър за прогреса: записът е във Drive на играча, а Worker-ът само проверява кой е той.</figcaption></figure>`;
}

function comparison() {
  const rows = [
    ['Вход', 'Google OAuth през Worker-а', 'Google Play Games'],
    ['Личен запис', 'Скритата папка на Google Drive', 'Play Games Saved Games'],
    ['Собствен сървър', 'Cloudflare Worker за вход и проверки', 'Няма'],
    ['Как се пакетира', 'Статичен сайт в GitHub Pages', 'Capacitor прави приложение от същия сайт']
  ];
  return `<figure class="gp-figure"><table class="gp-compare"><thead><tr><th></th><th>Браузър</th><th>Android</th></tr></thead><tbody>${rows.map(([name, web, android]) => `<tr><th scope="row">${name}</th><td>${web}</td><td>${android}</td></tr>`).join('')}</tbody></table><figcaption>Една и съща игра, два различни пътя за вход и запис.</figcaption></figure>`;
}

// Stonktrooper architecture article with character figures generated via scripts/make-stonktrooper-figures.ts
export function renderStonktrooperArticle() {
  return `<div class="tutorial-view-container game-article stonktrooper-article">
      <div class="tutorial-top-bar">
        <a href="#/blog" class="tutorial-back-btn"><i class="fa-solid fa-arrow-left"></i> Обратно</a>
      </div>

      <header class="tut-header tut-header-split theme-stonktrooper">
        <div class="tut-header-inner">
          <div class="tut-header-left"><img class="tut-header-avatar-large gp-header-image" src="${resolveMediaUrl('blog/stonktrooper/desktop-home-page.webp')}" width="960" height="960" alt="Героят на играта с куфарче в едната ръка и шапка в другата."></div>
          <div class="tut-header-right">
            <div class="tut-header-meta">TUTORIAL // GITHUB PAGES &amp; CLOUDFLARE WORKER // GOOGLE // CANVAS</div>
            <h1>Браузърна игра с вход, запис и месечно събитие</h1>
            <p>Как браузърна игра със статичен сайт получава вход с Google, личен запис и месечно събитие. GitHub Pages, Cloudflare Worker, Google Cloud Console, Google Drive и Play Console, и игровите механики, които ги движат.</p>
            <div class="tut-header-nav" aria-label="Раздели на публикацията">
              <a href="#st-effect" class="tut-header-pill">1. Ефектът</a>
              <a href="#st-mechanics" class="tut-header-pill">2. Механиките</a>
              <a href="#st-progress" class="tut-header-pill">3. Прогресията</a>
              <a href="#st-site" class="tut-header-pill">4. Сайтът</a>
              <a href="#st-worker" class="tut-header-pill">5. Worker-ът</a>
              <a href="#st-google" class="tut-header-pill">6. Google</a>
              <a href="#st-android" class="tut-header-pill">7. Android</a>
              <a href="#st-event" class="tut-header-pill">8. Събитието</a>
            </div>
          </div>
        </div>
      </header>

      <main class="tut-main">
        ${section('st-effect', 1, 'Какъв е ефектът и от какво е направен?', [
          block('Игра с профил, но без собствен сървър', `<p>Играта е аркадна и работи в браузър. Тичаш като търговец с куфарче по свещен график, а пазарът ти праща бикове, мечки и други врагове. Няма истински пари, само точки.</p>
              <p>Ефектът, който се търси, е да изглежда като цялостна онлайн игра с профил, запис между устройства и месечно събитие. Но без собствен сървър, който трябва да се поддържа. Затова играта е статичен сайт, а само няколко неща са изнесени към услуги на други компании.</p>
              ${trailer()}`),
          block('Четири части и една схема', `${architecture()}
              ${callout(1, 'Четирите части на схемата са <strong>GitHub Pages</strong> за сайта, <strong>Cloudflare Worker</strong> за проверките, <strong>Google</strong> за входа и за личния запис и <strong>Capacitor</strong> за Android. Всяка е показана по-долу със своя пример.')}`)
        ].join('\n          '))}

        ${section('st-mechanics', 2, 'Механиките: графикът е нивото', [
          block('Осем механики в един ред', `<p>Играта е описана с един ред: графикът е нивото, пазарът е врагът, а куфарчето е планът. Свещите са пода, а празнините между тях са пропастите.</p>
              <div class="overview gp-mechanics">${mechanics.map(([icon, title, text]) => `<div class="ov-card"><div class="icon">${icon}</div><h3>${title}</h3><p>${text}</p></div>`).join('')}</div>
              ${gallery(shots([
                ['store-jump.webp', 420, 747, 'Търговец с цилиндър скача над графика с куфарче, на което пише TENDIES.', 'Скок над пропастите'],
                ['store-ride.webp', 420, 728, 'Маймуни върху китове над графика, кофа с кученце и клоун, и мечка с резачка.', 'Китове, кофи и врагове'],
                ['store-bosses.webp', 420, 747, 'Кенгуру боксьор с дълго въже срещу малък герой, камбана и черен лебед над графика.', 'Босовете зад камбаната']
              ]))}`),
          block('Врагът е код, а не картинка', `${figure('blog/stonktrooper/heads.webp', 1000, 460, 'Осем глави на мечка и бик, начертани с код: горе за ден, долу за нощ, а във всяка двойка спокойна и нападаща.', 'Бик и мечка, ден и нощ, спокойни и нападащи. Тази картина е начертана от самата функция на играта.')}
              <p>Всеки от тези ефекти е само код върху един canvas, затова не иска сървър. Сървър трябва само за онова, което се помни между устройствата: кой е играчът, какъв е записът му и дали е участвал в месечното събитие.</p>`)
        ].join('\n          '))}

        ${section('st-progress', 3, 'Прогресията: какво играчът събира и пази', [
          block('Предмети и валути', `<p>Играчът не само бяга. Той събира предмети и ги подрежда. Те са в седем категории: свещи, шапки, куфарче, костюми, обувки, любимци и возила. Цената на един предмет е рецепта от една или повече валути, не само от монети.</p>
              ${gallery(tiles([
                ['vault-all-time-highness.webp', 260, 260, 'Корона от зелени и червени свещи с кръстчета отгоре.', 'All-Time Highness'],
                ['vault-diamond-hands.webp', 260, 260, 'Две ръкавици от син кристал.', 'Diamond Hands'],
                ['vault-event-horizon.webp', 260, 260, 'Тъмно куфарче с черна дупка и лилав пръстен.', 'Event Horizon'],
                ['vault-liquidation-lid.webp', 260, 260, 'Черна шапка с червена свещ като динамит.', 'Liquidation Lid']
              ]))}
              ${callout(3, 'Тези предмети са козметични и не дават предимство в играта.')}`),
          block('Постижения и седмични задачи', `${gallery(tiles([
                ['ach-all-time-high.webp', 220, 201, 'Картина на постижението All Time High.', 'All Time High'],
                ['ach-bagholder.webp', 220, 176, 'Картина на постижението Bagholder.', 'Bagholder'],
                ['ach-bear-buster.webp', 220, 220, 'Мечка с резачка върху купчина отломки: постижението Bear Buster.', 'Bear Buster'],
                ['ach-bull-breaker.webp', 220, 176, 'Картина на постижението Bull Breaker.', 'Bull Breaker'],
                ['ach-bulldozer.webp', 220, 176, 'Картина на постижението Bulldozer.', 'Bulldozer'],
                ['ach-coinqueror.webp', 220, 220, 'Търговец с корона и скиптър върху купчина монети: постижението Coinqueror.', 'Coinqueror'],
                ['ach-copiumancer.webp', 220, 165, 'Картина на постижението Copiumancer.', 'Copiumancer'],
                ['ach-hat-collector.webp', 220, 176, 'Картина на постижението Hat Collector.', 'Hat Collector']
              ]))}
              <p>Постиженията броят цели за целия живот на акаунта, например убити врагове, хвърлени куфарчета и дни на вход. Седмичните задачи се броят от началото на седмицата, а не от текущото състояние на портфейла.</p>`)
        ].join('\n          '))}

        ${section('st-site', 4, 'Сайтът: GitHub Pages и service worker', [
          block('Публикуване с GitHub Actions', `<p>Сайтът се сглобява от GitHub Actions. При всяко качване в основния клон се пускат проверката и сглобяването и резултатът се публикува в GitHub Pages.</p>
              ${list(4, ['Качване в <code>main</code>.', 'Проверка на типовете.', 'Сглобяване с Vite.', 'Публикуване в GitHub Pages.'], 'Стъпките на публикуването')}
              ${snippet('st-workflow-code', 'pages.yml', '- run: npm ci\n- run: npm run lint\n- name: Build static site\n  run: npm run build\n  env:\n    # Public settings only. Secrets stay in the Cloudflare Worker.\n    VITE_WORKER_API_URL: https://api.stonktrooper.lol')}
              ${callout(4, '<strong>Всичко в статичния сайт е публично.</strong> Затова в него има само публични настройки, например адресът на Worker-а. Тайните стоят в Worker-а.')}`),
          block('Service worker и търсачки', `<p>Служебен скрипт (service worker) пази в кеша само статичните файлове на играта, затова тя се зарежда и без мрежа. Заявките за вход, запис и профил никога не се кешират и винаги минават през мрежата.</p>
              ${snippet('st-sw-code', 'sw.js', '// Offline play: caches the game\'s static files only; accounts, saves and API calls use the network.\nconst API = /\\/(auth|save|profile|monthly-squeeze)(\\/|$)/;')}
              <p>За търсачките има <code>sitemap.xml</code> с четирите страници (началната, за играта, поверителност и условия), <code>robots.txt</code> и каноничен адрес в началната страница.</p>`)
        ].join('\n          '))}

        ${section('st-worker', 5, 'Cloudflare Worker: сесии и проверки', [
          block('Малка програма в облака', `<p><strong>Cloudflare Worker</strong> е малка програма, която работи на сървърите на Cloudflare и отговаря на заявки, без да се поддържа собствен сървър. Адресът ѝ е поддомейн на играта с име <code>api</code>. Тя прави това, което браузърът не бива да прави сам: пази тайни, проверява кой е играчът и държи сесията.</p>
              <div class="overview">
                <div class="ov-card"><div class="icon">🗄️</div><h3>D1</h3><p>SQL база на Cloudflare. Пази еднократните входове и записите за отнемане на сесии.</p></div>
                <div class="ov-card"><div class="icon">🔐</div><h3>KV</h3><p>Хранилище от ключове и стойности. Пази криптираните сесии с AES-GCM.</p></div>
                <div class="ov-card"><div class="icon">☁️</div><h3>Google Drive</h3><p>Личният запис на играча, в скритата папка за данни на приложението.</p></div>
              </div>`),
          block('Как говори браузърът с Worker-а', `<p>Браузърът говори с Worker-а на три адреса: <code>/auth/session</code>, <code>/auth/start</code> и <code>/auth/logout</code>. Заявките носят бисквитка на сесията и собствено заглавие, което казва, че идват от браузъра. Имат срок от 15 секунди, а отговорът се проверява, преди да се ползва.</p>
              ${snippet('st-worker-code', 'browserIdentity.ts', 'const response = await fetch(workerConfiguration.origin + path, {\n  ...init, credentials: \'include\', cache: \'no-store\', redirect: \'error\', signal: controller.signal,\n  headers: { ...Object.fromEntries(new Headers(init.headers)), \'X-Stonktrooper-Client\': \'browser\' },\n});\nif (response.status === 401) { generation++; publish(null); throw new Error(\'Sign in with Google again.\'); }')}
              <p>Адресът на Worker-а се приема само ако е с HTTPS, без потребител, парола и път. Ако адресът не е зададен, входът е изключен, но играта остава достъпна като гост.</p>`)
        ].join('\n          '))}

        ${section('st-google', 6, 'Google: вход, Drive и Cloud Console', [
          block('Вход с Google OAuth', `<p>Входът е директен <strong>Google OAuth</strong>. Играта не иска име, имейл или снимка, а получава само идентификатора на акаунта. Иска единствено достъп до скритата папка за данни на приложението в Google Drive (разрешението <code>drive.appdata</code>) и не може да вижда други файлове.</p>
              ${list(6, ['Играчът натиска вход и клиентът праща <code>/auth/start</code>.', 'Worker-ът връща адреса на Google със state, nonce и PKCE.', 'Google пита за разрешение и връща код на <code>/auth/callback</code>.', 'Worker-ът разменя кода за токени, проверява подписания ID token и създава сесия в KV.', 'Записът на играча е файл в папката за данни на неговия Drive.'], 'Стъпките на входа с Google')}`),
          block('Google Cloud Console и тайните', `<p>Данните за OAuth, идентификаторът на клиента и тайната, се създават в <strong>Google Cloud Console</strong>. Тайната стои само в Worker-а. В сайта я няма, защото всичко в сайта е публично.</p>
              <p>Гостът остава отделен режим. Играта не слива автоматично локалните баланси на госта с акаунта при вход.</p>
              ${callout(2, 'Така сайтът никога не държи пароли и тайни. Той знае само публичния адрес на Worker-а, а Worker-ът не държи личния запис. Той е във Drive на играча.')}`)
        ].join('\n          '))}

        ${section('st-android', 7, 'Android: Capacitor и Play Console', [
          block('Същият код като приложение', `<p>Android версията е отделен проект. <strong>Capacitor</strong> пакетира същия уеб код в приложение. Тя няма собствен сървър за прогрес. Записът е в Google Play Games Saved Games, а резултатът отива директно в една класация на Google.</p>
              ${comparison()}`),
          block('Постижения в Google Play Console', `<p>Постиженията се правят в <strong>Google Play Console</strong>. 24 постижения са експортирани от играта с изображенията им, а скриптове ги пакетират за внос в конзолата. Идентификаторите от конзолата са вградени в приложението.</p>`)
        ].join('\n          '))}

        ${section('st-event', 8, 'Месечното събитие и часът на Google', [
          block('Как се брои събитието', `<p>Месечното събитие е общо за всички играчи. Всеки играч, който направи 100 ликвидации през месеца, носи едно квалифицирано участие. Не се събират 100 ликвидации от всички, а се брои колко играчи са стигнали личния праг.</p>
              ${list(8, ['Играчът прави 100 ликвидации през месеца.', 'Сайтът записва веднъж, че акаунтът е участвал, и кога.', 'Всички виждат само общия брой участници.', 'Когато групата стигне целта, наградата е за всички, дори за тези без принос.'], 'Стъпките на събитието')}`),
          block('Настройки и фиксиран час', `${snippet('st-event-code', 'pages.yml', 'VITE_MONTHLY_SQUEEZE_EVENT: \'{"id":"paper-hands-2026-11","achievementId":"paper-hands","threshold":100,"startsAt":1793516400000,"endsAt":1796108400000}\'')}
              <p>Прагът е 100 за постижението <code>paper-hands</code>. Границите на месеца са фиксирани за всички играчи, а не по часа на играча.</p>
              ${snippet('st-month-code', 'googleCalendar.ts', '// Fixed UTC-7 reset convention like the Google leaderboard periods, not a time fetch or IANA zone.\nexport const GOOGLE_RESET_OFFSET_MS = 7 * 3600000;\n\nstartsAt: Date.UTC(year, month - 1, 1) + GOOGLE_RESET_OFFSET_MS,\nendsAt: Date.UTC(year, month, 1) + GOOGLE_RESET_OFFSET_MS')}
              ${callout(8, 'Кодът за събитието отхвърля всичко, което не е напълно описано. Условията, които още не са реализирани, не се опитват да познаят и не пускат играча (fail closed).')}`)
        ].join('\n          '))}

        ${summary('Статичен сайт с няколко внимателни услуги', '<p>Цялата игра е код върху един canvas, а сайтът е статичен и се публикува от GitHub Pages. Cloudflare Worker пази тайните и сесията, Google дава входа и личния запис във Drive, а Google Cloud Console и Play Console държат настройките на входа и на постиженията. Месечното събитие се брои по фиксирано време за всички. Така играта изглежда като онлайн услуга, без да се поддържа собствен сървър.</p>')}
      </main>
    </div>`;
}
