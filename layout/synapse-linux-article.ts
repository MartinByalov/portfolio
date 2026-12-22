import { snippet, section as stepSection, summary, block, list as stepList, callout as stepCallout, TEN_COLOURS } from './game-article-parts.js';
import { SYNAPSE_ART_URI } from './synapse-linux-art.js';
import {
  flagsDemoMarkup, cowDemoMarkup, diskDemoMarkup, snapDemoMarkup, bootDemoMarkup, repoDemoMarkup, initSynapseLinuxDemos
} from './synapse-linux-demos.js';

// The post is about an open source project (GisRocket/Synapse-Linux) that the author took part in.
// Facts and excerpts come from its repository (README, INSTALL.md, build-iso.sh, build-profiles, modules/partition.conf),
// from its package repository (GisRocket/SUR) and from the commit history of the project (18-23 November 2026).
// The demos are small models of the real rules, they do not run Linux.

// The steps take the colours of the site in their order (ten colours), not the cycle of four of the older posts.
const section = (id: string, index: number, title: string, blocks: any) => stepSection(id, index, title, blocks, 'gp-section', TEN_COLOURS);
const list = (index: number, items: any, label: string) => stepList(index, items, label, TEN_COLOURS);
const callout = (index: number, html: string) => stepCallout(index, html, TEN_COLOURS);

let stopDemos: (() => void) | null = null;

export function initSynapseLinuxArticle() {
  cleanupSynapseLinuxArticle();
  const root = document.querySelector('.synapse-linux-article');
  if (root) stopDemos = initSynapseLinuxDemos(root);
}

export function cleanupSynapseLinuxArticle() {
  stopDemos?.();
  stopDemos = null;
}

const FLOW: Array<[string, string]> = [
  ['Хранилището', 'Профили на образите, скриптове за инсталатора и настройки на плота'],
  ['build-iso.sh', 'Проверки на машината, избор на профил и копие на ext4'],
  ['archiso', 'Пакети, chroot и сглобяване на образа'],
  ['ISO образ', 'Файл в папка out/, който се качва в SourceForge'],
  ['Calamares', 'Дялове, разпакетиране на системата и зареждач'],
  ['Работеща система', 'Btrfs подтомове, GRUB, снимки и по избор Secure Boot']
];

function flow() {
  return `<figure class="gp-figure"><ol class="syl-flow" aria-label="От хранилището до работеща система">${FLOW.map(([title, text], index) => `<li><span class="syl-flow-step">${index + 1}</span><b>${title}</b><span>${text}</span></li>`).join('')}</ol><figcaption>Пътят на един образ. Първите четири стъпки се случват при разработчика, последните две на диска на потребителя.</figcaption></figure>`;
}

// Real excerpts. The first one is shortened, the lines that are kept are unchanged.
const ISA_CODE = [
  '# Detect the highest x86-64 ISA level exposed by the running kernel. This checks',
  '# what the host or VM can actually use, rather than the physical CPU model.',
  'detect_x86_64_isa_level() {',
  '    ...',
  `    flags="$(awk '/^flags[[:space:]]*:/ { sub(/^[^:]*:[[:space:]]*/, ""); print; exit }' /proc/cpuinfo 2>/dev/null || true)"`,
  '    local has_v2=1 has_v3=1 has_v4=1 flag',
  '    for flag in cx16 lahf_lm popcnt ssse3 sse4_1 sse4_2; do',
  '        [[ " ${flags} " == *" ${flag} "* ]] || has_v2=0',
  '    done',
  '    [[ " ${flags} " == *" pni "* || " ${flags} " == *" sse3 "* ]] || has_v2=0',
  '    ...',
  '}'
].join('\n');

const PROFILEDEF_CODE = [
  "bootmodes=('bios.syslinux.mbr' 'bios.syslinux.eltorito' 'uefi-x86_64.grub.esp' 'uefi-x86_64.grub.eltorito')",
  'arch="x86_64"',
  'airootfs_image_type="squashfs"',
  "airootfs_image_tool_options=('-b' '1M' '-comp' 'zstd' '-Xcompression-level' '15')"
].join('\n');

const PARTITION_CODE = [
  'partitionLayout:',
  '  - name: "SYNAPSE_RECOVERY"',
  '    filesystem: "ext4"',
  '    mountPoint: "/RECOVERY"',
  '    noEncrypt: true',
  '    size: 6G',
  '  - name: "root"',
  '    filesystem: "unknown"',
  '    mountPoint: "/"',
  '    size: 100%',
  '    minSize: 15G',
  '',
  'btrfsSubvolumes:',
  '  - mountPoint: /',
  '    subvolume: /@',
  '  - mountPoint: /home',
  '    subvolume: /@home',
  '  - mountPoint: /.snapshots',
  '    subvolume: /@snapshots',
  '  - mountPoint: /var/log',
  '    subvolume: /@log',
  '  - mountPoint: /var/cache',
  '    subvolume: /@cache',
  '',
  'btrfsSubvolumeDefaultMountOptions:',
  '  - noatime',
  '  - compress=zstd:1'
].join('\n');

const SUR_CONF = ['[sur]', 'SigLevel = Required TrustedOnly', 'Server = https://gisrocket.github.io/SUR/repo/$arch'].join('\n');

export function renderSynapseLinuxArticle() {
  return `<div class="tutorial-view-container game-article synapse-linux-article">
      <div class="tutorial-top-bar">
        <a href="#/blog" class="tutorial-back-btn"><i class="fa-solid fa-arrow-left"></i> Обратно</a>
      </div>

      <header class="tut-header tut-header-split theme-synapse-linux">
        <div class="tut-header-inner">
          <div class="tut-header-left"><img class="tut-header-avatar-large gp-header-image gp-header-image-wide" src="${SYNAPSE_ART_URI}" width="600" height="600" alt="Схема на Synapse Linux: дялове на диска, подтомове на Btrfs, снимка със споделени блокове и веригата на зареждане."></div>
          <div class="tut-header-right">
            <div class="tut-header-meta">LINUX // ARCH &amp; ARCHISO // BTRFS // SECURE BOOT // PACMAN РЕПО</div>
            <h1>Synapse Linux: Arch дистрибуция с инсталатор, снимки и подписано хранилище</h1>
            <p>Как се изгражда дистрибуция от готови части: профили на процесорите, ISO с archiso, инсталатор Calamares, Btrfs снимки, Secure Boot и собствено подписано хранилище за pacman. И кои проблеми излязоха при тестване на истински диск.</p>
            <div class="tut-header-nav" aria-label="Раздели на публикацията">
              <a href="#sl-what" class="tut-header-pill">1. Проектът</a>
              <a href="#sl-build" class="tut-header-pill">2. Образи и процесори</a>
              <a href="#sl-disk" class="tut-header-pill">3. Диск и инсталатор</a>
              <a href="#sl-snap" class="tut-header-pill">4. Снимки на Btrfs</a>
              <a href="#sl-boot" class="tut-header-pill">5. Подпис и доверие</a>
              <a href="#sl-fixes" class="tut-header-pill">6. Капани при инсталация</a>
            </div>
          </div>
        </div>
      </header>

      <main class="tut-main">
        ${section('sl-what', 1, 'Какво е Synapse Linux и от какво се състои?', [
          block('Arch Linux с настолна среда, позната на хора от Windows', `<p>Synapse Linux е настолна дистрибуция, базирана на <strong>Arch Linux</strong>. Arch е дистрибуция с плъзгащи се издания (<em>rolling release</em>): няма версия 10 или 11, а непрекъснат поток от актуализации през пакетния мениджър <code>pacman</code>. Върху тази основа проектът слага <strong>KDE Plasma</strong> с познато за потребител на Windows оформление и клавишни комбинации, инсталатор <strong>Calamares</strong>, <strong>Btrfs</strong> снимки и по избор среда за възстановяване.</p>
              <p>Описанието на хранилището го казва съвсем кратко: Arch с Calamares, автоматични Btrfs снимки, дял за възстановяване, kpatch и пълна поддръжка на драйвери, направена от потребител на Windows 11 за продуктивност. Проектът е с лиценз <strong>GPL-3.0</strong> и има два профила за x86_64 и един за ARM64.</p>`),
          block('Три хранилища, които работят заедно', `<p>Проектът не е едно хранилище, а няколко части, всяка със своя задача:</p>
              ${list(1, [
                '<strong>Synapse-Linux:</strong> профилите за изграждане, скриптовете на инсталатора, първоначалният помощник и настройките на плота. Тук няма готови образи, а само начинът да се направят.',
                '<strong>SUR (Synapse User Repository):</strong> собствено хранилище за pacman със Synapse инструментите, изградено и подписано автоматично с GitHub Actions.',
                '<strong>Сайтът на проекта:</strong> страница в GitHub Pages с ръководство и избор на образ. Готовите ISO файлове се качват в SourceForge.'
              ], 'Части на проекта')}
              ${flow()}`),
          block('Кръпки на ядрото без рестарт: kpatch', `<p>README на проекта споменава и <strong>kpatch</strong>. Това е техника, при която поправка на ядрото се зарежда в работеща система като модул, който пренасочва променените функции, без рестартиране. Сайтът е предпазлив в обещанията: профилът <code>x86_64-v3</code> е процесорен профил, а не гаранция за kpatch. Нужни са <code>CONFIG_LIVEPATCH</code> и съвместима конфигурация на самото ядро.</p>
              ${callout(1, '<strong>Какво ще видим:</strong> как профилите на процесорите определят образа, как се изгражда ISO, как инсталаторът подрежда диска, защо снимката на Btrfs е евтина, как се подписват зареждането и пакетите и какво се счупи на истинска инсталация.')}`)
        ].join('\n          '))}

        ${section('sl-build', 2, 'Как се изгражда ISO и кой процесор какъв образ иска?', [
          block('Нивата на x86-64 и трите профила', `<p>Процесорите x86_64 не са еднакви. Нивата <strong>x86-64-v2</strong> и <strong>v3</strong> са договорени набори от инструкции. Компилиран за v3, код ползва AVX2 и е по-бърз, но не тръгва на процесор без него. Затова проектът има отделни профили:</p>
              <figure class="gp-figure"><table class="gp-compare"><thead><tr><th>Профил</th><th>Процесор</th><th>Ядро и пакети</th><th>Зареждане</th></tr></thead><tbody>
                <tr><th>v2</th><td>x86-64-v2 (SSE4.2)</td><td>linux-zen, Arch Linux и Chaotic-AUR</td><td>BIOS (Syslinux) и UEFI (GRUB)</td></tr>
                <tr><th>v3</th><td>x86-64-v3 (AVX2)</td><td>linux-cachyos, хранилищата на CachyOS за v3, Arch Linux и Chaotic-AUR</td><td>BIOS (Syslinux) и UEFI (GRUB)</td></tr>
                <tr><th>arm64</th><td>aarch64</td><td>linux-aarch64, Arch Linux ARM</td><td>UEFI (GRUB), без BIOS и без Secure Boot</td></tr>
              </tbody></table><figcaption>Профилите според build-profiles/README.md в хранилището.</figcaption></figure>
              <p>Скриптът за изграждане проверява машината, на която работи, със същото правило. Важното е в коментара: гледа се какво ядрото <em>показва</em> на системата, а не какъв е физическият процесор. Затова виртуална машина може да не мине проверката на хост с добър процесор.</p>
              ${snippet('syl-isa-code', 'build-iso.sh', ISA_CODE)}
              <p>Моделът по-долу прави същото. Включвай и изключвай флагове, или избери готов пример.</p>
              ${flagsDemoMarkup()}`),
          block('Изграждане на образа', `<p>Образът се изгражда с една команда, а профилът е аргумент. Скриптът е написан така, че при грешка да се спира рано: отказва да работи като root, защото <code>makepkg</code> не го позволява, и иска обикновен потребител с <code>sudo</code>.</p>
              ${snippet('syl-build-code', 'build-iso.sh', './build-iso.sh v3\n./build-iso.sh v2\n./build-iso.sh arm64\n./build-iso.sh all\n\n# по избор\n./build-iso.sh v2 --jobs 8\n--no-compile           # ползва кеширани AUR пакети\n--clean-old-packages   # чисти кеша, пази най-новото\n./build-iso.sh --clean-aur-cache')}
              <p>Отдолу работи <code>mkarchiso</code> от archiso. Профилът му описва режимите на зареждане и как се пакетира системата. Файловата система на живия образ е squashfs със zstd на ниво 15, а скриптът ползва <code>paru</code> за пакети от AUR и <code>devtools</code> за чисти chroot среди.</p>
              ${snippet('syl-profiledef-code', 'archiso-profile/profiledef.sh', PROFILEDEF_CODE)}
              ${callout(2, '<strong>ARM64 на обикновен компютър:</strong> образът може да се изгради и на x86_64 с QEMU в потребителски режим и <code>binfmt</code> за aarch64. Така x86_64 машина изпълнява ARM програми вътре в chroot. Този профил е със squashfs с gzip, защото ядрото на Arch Linux ARM не може да монтира squashfs със zstd.')}`),
          block('Когато хранилището е на Windows', `<p>Ако хранилището лежи на NTFS или в WSL през 9p, файловата система не пази Linux права. Тогава скриптът открива <code>9p</code>, копира нужните папки с <code>rsync</code> във Linux файлова система и изгражда оттам. Така се избягват грешки, които иначе излизат едва в средата на дългото изграждане.</p>`)
        ].join('\n          '))}

        ${section('sl-disk', 3, 'Как инсталаторът подрежда диска?', [
          block('Calamares и модулът за дялове', `<p><strong>Calamares</strong> е инсталатор, съставен от модули, всеки със свой конфигурационен файл в папка <code>modules/</code>. За диска отговаря <code>partition.conf</code>. По подразбиране файловата система е Btrfs, а първоначалният избор е инсталация <em>до</em> съществуваща система. Минималните изисквания са 20 GiB място и 1,5 GiB RAM. Автоматичното разделяне поддържа и шифроване с LUKS.</p>
              ${snippet('syl-partition-code', 'modules/partition.conf', PARTITION_CODE)}
              <p>Дялът за възстановяване е извън шифроването. Така GRUB може да го зареди сам, дори главната система да е шифрована. Плъзни размера на диска и избери дял в модела.</p>
              ${diskDemoMarkup()}`),
          block('Защо подтомове и компресия', `<p>Системата не е в един голям дял, а в подтомове. Снимката на <code>@</code> не включва другите подтомове. Така връщането на системата не губи документите ти в <code>@home</code> и не изтрива логовете, които обясняват какво се е счупило. Опциите <code>noatime</code> и <code>compress=zstd:1</code> спестяват записи и място: Btrfs компресира файловете прозрачно.</p>
              <p>Няма дял за swap, защото първоначалният избор е <code>none</code>. Паметта се пази със <strong>zram</strong> (компресирана памет) и <strong>earlyoom</strong>, който затваря най-тежкия процес, преди системата да замръзне.</p>`),
          block('Двете системи на един компютър', `<p>Документацията описва и инсталация до Windows. Нужен е EFI дял от поне 512 MiB, <code>os-prober</code> намира Windows, а при шифриране с BitLocker ключът за възстановяване трябва да е подръка. Затова е важно инсталаторът да не пипа чужди файлове в EFI дяла (виж раздел 6).</p>`)
        ].join('\n          '))}

        ${section('sl-snap', 4, 'Защо снимката на Btrfs е евтина и как се връща от GRUB?', [
          block('Копиране при запис', `<p>Btrfs не презаписва блок на място. Променен блок се пише на ново място, а старият остава, докато нещо още сочи към него. Снимката е само запомнен списък от сочения към блокове. Затова тя е почти мигновена и заема място само за онова, което после се промени.</p>
              ${cowDemoMarkup()}`),
          block('Снимка преди и след всяка промяна на пакети', `<p>Два инструмента правят това автоматично. <strong>snap-pac</strong> прави Btrfs снимка „преди“ и „след“ всяка транзакция на pacman. <strong>grub-btrfs</strong> добавя тези снимки като редове в менюто на GRUB, така че лоша актуализация се връща от зареждача. Опитай: инсталирай пакети, счупи системата и върни снимка. После изключи <code>inotify-tools</code> и повтори.</p>
              ${snapDemoMarkup()}
              <p>Менюто на GRUB се обновява от услугата <code>grub-btrfsd</code>. Тя следи папката със снимки с <code>inotify</code>. Първите образи нямаха пакета <code>inotify-tools</code>, затова услугата падаше при всяко зареждане и новите снимки не се появяваха в менюто. Поправката е един пакет в списъка, но без теста на истинска инсталация проблемът не се вижда.</p>
              ${callout(4, '<strong>Снимката не е резервно копие.</strong> Тя живее на същия диск. Сайтът на проекта го казва направо: снимките връщат системни промени, а личните файлове изискват отделен backup.')}`),
          block('Дял за възстановяване', `<p>Дялът SYNAPSE_RECOVERY съдържа отделна среда с XFCE, Firefox и инструменти за поправка. При инсталиране тя се изгражда с <code>pacstrap</code>. Скриптът първо проверява дали огледалото на пакетите е достъпно и пише журнал в <code>/var/log/synapse-recovery.log</code>. Дялът беше увеличен от 4 на 6 GiB. В конфигурацията е записана причината: след инсталиране на средата (около 3,5 GiB) 4 GiB бяха пълни на 95% и не оставаше място за актуализации.</p>`)
        ].join('\n          '))}

        ${section('sl-boot', 5, 'Как системата се доверява на зареждането и на пакетите?', [
          block('Secure Boot: верига от подписи', `<p>Secure Boot допуска само подписан код. Microsoft подписва малък зареждач, наречен <strong>shim</strong>, и той може да проверява следващите стъпки с ключ на самия потребител (<strong>MOK</strong>, Machine Owner Key). Затова при Synapse Secure Boot е по избор и се включва след инсталацията с един инструмент:</p>
              ${snippet('syl-sb-code', 'synapse-secureboot', 'synapse-secureboot enable\nsynapse-secureboot default\nsynapse-secureboot disable\nsynapse-secureboot resign\nsynapse-secureboot regrub\nsynapse-secureboot enroll\nsynapse-secureboot status')}
              ${list(5, [
                'Подписва GRUB (с вградени модули и SBAT) и ядрата с ключ, създаден на самата машина.',
                'Ползва подписания от Microsoft shim и записва в UEFI отделен ред „Synapse Linux (Secure Boot)“, който не се слага първи в реда на зареждане.',
                'Частният ключ никога не напуска машината. На 32-битов UEFI инструментът отказва да работи.',
                'Pacman куки подписват наново ядрата и GRUB след всяка актуализация. Подписва се и ядрото на средата за възстановяване.'
              ], 'Какво прави synapse-secureboot')}
              <p>Махни ключа, включи нова версия на ядрото и изключи правилото на pacman, за да видиш къде спира веригата.</p>
              ${bootDemoMarkup()}
              ${callout(5, '<strong>Това е опростен модел.</strong> Не симулира UEFI, а само правилото на проекта: подписан shim, ключ на машината и нов подпис след всяка промяна на ядрото или на GRUB.')}`),
          block('SUR: собствено хранилище за pacman в GitHub', `<p>Втората верига е за пакетите. SUR е pacman хранилище, което не се държи на сървър, а се изгражда от <strong>GitHub Actions</strong> и се публикува в GitHub Pages.</p>
              ${list(5, [
                '<strong>Изграждане:</strong> при всеки push в основния клон се строят пакетите <code>-git</code>. Тагът, например <code>v1.2.3</code>, строи и стабилните пакети с тази версия. Двата вида се конфликтуват, затова се ползва само единият.',
                '<strong>Среда:</strong> пакетите се строят в контейнер <code>archlinux:base-devel</code>. Засега са само shell, Python и файлове на плота, затова <code>PKGBUILD</code> е с <code>arch=(\'any\')</code> и един и същи архив се публикува за x86_64 и aarch64.',
                '<strong>База и подпис:</strong> <code>repo-add</code> създава базата <code>sur.db</code>. Всеки пакет и базата се подписват с ключ Ed25519, който е само в тайните на GitHub Actions. Публичният ключ и отпечатъкът му се публикуват до пакетите.',
                '<strong>Доверие:</strong> потребителят добавя ключа в keyring-а на pacman, подписва го локално и сверява отпечатъка по друг канал. После pacman проверява всичко сам.'
              ], 'Как се изгражда SUR')}
              ${snippet('syl-sur-code', '/etc/pacman.conf', SUR_CONF)}
              <p><code>Required</code> значи, че подписът е задължителен. <code>TrustedOnly</code> значи, че ключът трябва да е доверен. Пробвай какво става, когато едно от двете не е изпълнено.</p>
              ${repoDemoMarkup()}`)
        ].join('\n          '))}

        ${section('sl-fixes', 6, 'Кои капани излизат при инсталация на истински диск?', [
          block('Файлове, които GRUB не може да прочете', `<p>Образът може да се изгради, да мине всички проверки и пак да не се зареди. При зареждане от Btrfs GRUB излизаше с грешка за край на файл. Ядрата в <code>/boot</code> бяха <em>разредени</em> файлове (sparse): части от тях не са записани на диска, а се водят като празни. Решението е ядрата да се презапишат плътно, с <code>cp --sparse=never</code>. Така зареждачът чете същия файл, който чете и системата.</p>`),
          block('Права, които не трябва да се дават', `<p>Polkit решава кой може да извършва привилегировани действия, например през <code>pkexec</code>, pamac или udisks. Правило с липсващи скоби в условието даваше на всеки активен локален потребител root без парола. Такава грешка не личи при нито една проверка на образа. Вижда се само когато се опита действие като обикновен потребител.</p>`),
          block('Скриптове, които се чупят тихо', `<p>Скриптовете на инсталатора работят с <code>set -e</code>: при първата грешка спират. Затова един скъсен с един знак ред в <code>post-install.sh</code> е достатъчен, за да прекъсне цялата инсталация.</p>
              ${snippet('syl-fix-code', 'post-install.sh', '# редът е скъсен с един знак, а set -e прекратява скрипта\nchmod ... synapse-control-cente\n\n# поправен\nchmod ... synapse-control-center')}
              <p>Друг тих проблем е краят на реда. Файл, запазен на Windows с CRLF, получава в първия ред <code>python3\\r</code> и системата търси интерпретатор с такова име. Така Meta+R спираше да работи. Хранилището налага LF с <code>.gitattributes</code>, а копията в образа се нормализират.</p>`),
          block('Чужди системи на същия диск', `<p>При двойно зареждане EFI дялът е общ. Инсталаторът записваше <code>EFI/BOOT/BOOTX64.EFI</code> и затриваше резервния зареждач на Windows. Сега този файл се добавя само ако няма <code>EFI/Microsoft</code>. Към същото правило спада и BitLocker: преди инсталация ключът за възстановяване трябва да е подръка.</p>`),
          block('Малките неща, които струват минути', `${list(6, [
                '<strong>Забавяне на входа:</strong> зависимостта от <code>systemd-udev-settle</code> в SDDM можеше да забави екрана за вход с минути и беше махната.',
                '<strong>Доверие към пакети:</strong> скриптът за средата за възстановяване ползваше пакети, подписани от трета страна, и спираше с „unknown trust“. Сега ползва само официалните хранилища на Arch.',
                '<strong>Версия в името:</strong> версията в имената на образите и в брандинга на Calamares се смята автоматично във вида ГГГГ.ММ.',
                '<strong>Мобилен интернет:</strong> <code>modemmanager</code>, <code>usb_modeswitch</code>, <code>libqmi</code> и <code>libmbim</code> дават 4G и 5G модеми.'
              ], 'Малки проблеми')}`),
          block('Как се тества дистрибуция', `<p>Всяка от тези грешки излиза само на истинска инсталация. Затова профилът <strong>v2</strong> се изпробва във VirtualBox, <strong>v3</strong> в QEMU/KVM, а живата сесия на ARM64 в QEMU. Последните образи минаха пълна инсталация на v2 (QEMU без AVX) и v3 (QEMU/KVM), първо зареждане, помощника за първоначална настройка (OOBE) и зареждане на средата за възстановяване.</p>
              <p>Практичен детайл: <strong>VirtualBox върху Hyper-V не подава AVX2 към госта</strong>, затова профилът v3 там завършва с паника на ядрото. Това можеш да видиш в модела за флаговете в раздел 2. В документацията е записано, че за v3 се ползва QEMU/KVM, а за VirtualBox профилът v2.</p>
              ${callout(6, '<strong>Урокът:</strong> повечето от тези грешки са безшумни. Образът се изгражда, проверките минават, а проблемът излиза едва когато инсталираш на диск, рестартираш и опиташ да влезеш. Затова всяка промяна се проверява с цялостна инсталация.')}`)
        ].join('\n          '))}

        ${summary('От набор от инструменти до система, която се инсталира', '<p>Synapse Linux показва какво стои между „скрипт, който прави ISO“ и „дистрибуция, която можеш да инсталираш до Windows“. Нужни са профили за различните процесори, <strong>archiso</strong> за образа, <strong>Calamares</strong> за инсталацията, <strong>Btrfs</strong> със <strong>snap-pac</strong> и <strong>grub-btrfs</strong> за връщане назад, <strong>shim и MOK</strong> за Secure Boot, подписано <strong>pacman</strong> хранилище и много тестове на истински диск и в различни виртуални машини.</p><p>Кодът е на <strong>github.com/GisRocket/Synapse-Linux</strong>. Проектът е отворен и лицензиран с GPL-3.0.</p>')}
      </main>
    </div>`;
}
