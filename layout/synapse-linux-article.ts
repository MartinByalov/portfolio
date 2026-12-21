import { snippet, section, summary, block, list, callout } from './game-article-parts.js';

// The post is about an open source project (GisRocket/Synapse-Linux) that the author took part in.
// Facts come from the README, INSTALL.md and the commit history of the repository (18-23 November 2026).
export function renderSynapseLinuxArticle() {
  return `<div class="tutorial-view-container game-article synapse-linux-article">
      <div class="tutorial-top-bar">
        <a href="#/blog" class="tutorial-back-btn"><i class="fa-solid fa-arrow-left"></i> Обратно</a>
      </div>

      <header class="tut-header tut-header-split theme-synapse-linux">
        <div class="tut-header-inner">
          <div class="tut-header-left"><div class="tut-header-logo sl-header-logo" aria-hidden="true"><i class="fa-brands fa-linux"></i></div></div>
          <div class="tut-header-right">
            <div class="tut-header-meta">LINUX // ARCHISO &amp; CALAMARES // BTRFS СНИМКИ // SECURE BOOT</div>
            <h1>Synapse Linux: как се изгражда Arch дистрибуция с инсталатор, снимки и Secure Boot</h1>
            <p>Как се събират archiso, Calamares, Btrfs, GRUB и Secure Boot в един ISO образ за три архитектури и кои проблеми излизат, когато го инсталираш на истински диск до Windows.</p>
            <div class="tut-header-nav" aria-label="Раздели на публикацията">
              <a href="#sl-what" class="tut-header-pill">1. Проектът</a>
              <a href="#sl-build" class="tut-header-pill">2. Изграждане на ISO</a>
              <a href="#sl-disk" class="tut-header-pill">3. Диск и инсталатор</a>
              <a href="#sl-snap" class="tut-header-pill">4. Снимки и възстановяване</a>
              <a href="#sl-boot" class="tut-header-pill">5. Secure Boot</a>
              <a href="#sl-fixes" class="tut-header-pill">6. Поправки и тестове</a>
            </div>
          </div>
        </div>
      </header>

      <main class="tut-main">
        ${section('sl-what', 1, 'Какво е Synapse Linux и за кого е направен?', [
          block('Arch Linux с настолна среда, която прилича на Windows', `<p>Synapse Linux е дистрибуция, базирана на <strong>Arch Linux</strong>. Описанието в хранилището я представя така: Arch с инсталатор Calamares, автоматични Btrfs снимки, дял за възстановяване, kpatch и пълна поддръжка на драйвери, направена от потребител на Windows 11 за продуктивност.</p>
              <p>Настолната среда е <strong>KDE Plasma</strong>, подредена така, че работният плот и клавишните комбинации да са познати на човек, дошъл от Windows. Пример е стартерът на <strong>Meta+R</strong> (като „Изпълни“ във Windows). Малката програма <code>synapse-run</code> е диалог на Python и Qt и превежда имена от Windows към техните Linux еквиваленти: <code>notepad</code> отваря <code>kate</code>, <code>cmd</code> отваря <code>konsole</code>, <code>calc</code> отваря <code>kcalc</code>.</p>
              <p>Проектът е с лиценз <strong>GPL-3.0</strong> и има двама участници в хранилището. Самото хранилище не съдържа готови образи, а само профилите за изграждане и изходните файлове. Готовите ISO образи се качват отделно в SourceForge.</p>`),
          block('Защо е интересен като технология', `<p>Една дистрибуция е предимно сглобка от съществуващи инструменти. Трудното е те да работят заедно на чужд хардуер: различни процесори, диск с Windows, включен Secure Boot, виртуална машина без нужните инструкции. Затова проектът е добър пример как изглеждат интеграцията и тестването на системно ниво.</p>
              ${callout(1, '<strong>Какво ще видим:</strong> изграждане на образа с <strong>archiso</strong>, инсталатор <strong>Calamares</strong>, подтомове и снимки с <strong>Btrfs</strong>, зареждане през <strong>GRUB</strong>, подписване за <strong>Secure Boot</strong> и истинските проблеми, които се появиха при тестване.')}`)
        ].join('\n          '))}

        ${section('sl-build', 2, 'Как се изгражда ISO образ за три архитектури?', [
          block('Три профила и един скрипт', `<p>Образът се изгражда от един скрипт, <code>build-iso.sh</code>, който получава профил като аргумент. Профилите са три:</p>
              ${list(2, [
                '<strong>v2:</strong> <code>x86_64-v2</code>, ядро <code>linux-zen</code>, Arch с хранилището Chaotic-AUR. Зарежда се на BIOS (Syslinux) и на UEFI (GRUB).',
                '<strong>v3:</strong> <code>x86_64-v3</code>, ядро <code>linux-cachyos</code> и хранилищата на CachyOS за v3. Изисква процесор с инструкциите <strong>AVX2</strong>.',
                '<strong>arm64:</strong> <code>aarch64</code>, Arch Linux ARM, зареждане през UEFI с GRUB. Може да се изгражда и на x86_64 машина.'
              ], 'Профили за изграждане')}
              ${snippet('sl-build-code', 'build-iso.sh', './build-iso.sh v2\n./build-iso.sh v3\n./build-iso.sh arm64\n./build-iso.sh all\n\n# полезни опции\n--jobs N               # брой паралелни задачи\n--no-compile           # без компилиране на пакети\n--clean-old-packages\n--clean-aur-cache')}
              <p>Отдолу работи <code>mkarchiso</code> от archiso. Скриптът ползва още <code>paru</code> за пакети от AUR и <code>devtools</code>, защото при профила v2 пакетът pamac се компилира в чист chroot. Готовият образ се записва в папка <code>out/</code>.</p>`),
          block('Защо скриптът проверява толкова неща', `<p>Скриптът отказва да работи като root и иска обикновен потребител с <code>sudo</code>. Проверява и дали процесорът на машината, на която се изгражда, има нужните инструкции за избрания профил. Ако хранилището е отворено от Windows (NTFS или WSL през 9p), файловата система не пази Linux права и скриптът първо прави копие във Linux файлова система и изгражда оттам.</p>
              ${callout(2, '<strong>ARM64 на обикновен компютър:</strong> кръстосаното изграждане работи с QEMU в потребителски режим и <code>binfmt</code> за aarch64. Така x86_64 машина изпълнява ARM програми вътре в chroot, а скриптът сам изтегля липсващите GRUB модули за <code>arm64-efi</code>.')}`)
        ].join('\n          '))}

        ${section('sl-disk', 3, 'Как инсталаторът подрежда диска?', [
          block('Calamares и три дяла', `<p>Инсталаторът е <strong>Calamares</strong>, настроен с модули за дялове, разпакетиране на системата (<code>unpackfs</code>), зареждач, услуги и допълнителни команди (<code>shellprocess</code>). При автоматична инсталация на цял диск се получават три дяла:</p>
              ${list(3, [
                '<strong>EFI дял</strong> от 512 MiB.',
                '<strong>SYNAPSE_RECOVERY</strong> от 6 GiB, форматиран като ext4. Там живее средата за възстановяване.',
                '<strong>Btrfs дял</strong> за системата, с остатъка от диска.'
              ], 'Дялове при автоматична инсталация')}`),
          block('Подтомове на Btrfs', `<p>Системата не е в един голям дял, а в подтомове. Така снимките на системата не включват домашната папка, логовете и кеша.</p>
              ${snippet('sl-btrfs-code', 'Btrfs подтомове', '@            # системата\n@home        # потребителските файлове\n@snapshots   # снимките\n@log         # логове\n@cache       # кеш')}
              <p>Няма дял за swap. Паметта се пази със <strong>zram</strong> (компресирана памет) и <strong>earlyoom</strong>, който затваря най-тежкия процес преди системата да замръзне.</p>`),
          block('Две системи на един компютър', `<p>Документацията описва и инсталация до Windows: нужен е EFI дял от поне 512 MiB, <code>os-prober</code> намира Windows, а ако дискът е шифрован с BitLocker, ключът за възстановяване трябва да е подръка. Затова е важно инсталаторът да не пипа чужди файлове в EFI дяла (виж раздел 6).</p>`)
        ].join('\n          '))}

        ${section('sl-snap', 4, 'Как работят снимките и средата за възстановяване?', [
          block('Снимка преди и след всяка промяна на пакети', `<p>Двата инструмента се допълват:</p>
              ${list(4, [
                '<strong>snap-pac</strong> прави Btrfs снимка „преди“ и „след“ всяка транзакция на pacman.',
                '<strong>grub-btrfs</strong> добавя тези снимки като редове в менюто на GRUB, така че лоша актуализация се връща от зареждача, без да се стартира системата.'
              ], 'Снимки на системата')}
              <p>Менюто на GRUB се обновява от услугата <code>grub-btrfsd</code>. Тя следи папката със снимки с <code>inotify</code>. Първите образи нямаха пакета <code>inotify-tools</code>, затова услугата падаше при всяко зареждане и новите снимки не се появяваха в менюто. Поправката е един пакет в списъка, но без теста на истинска инсталация проблемът не се вижда.</p>`),
          block('Дял за възстановяване', `<p>Дялът SYNAPSE_RECOVERY съдържа отделна, по-малка среда (XFCE) с входна точка в GRUB. При инсталиране тя се изгражда с <code>pacstrap</code>. Скриптът първо проверява дали огледалото на пакетите е достъпно и пише журнал в <code>/var/log/synapse-recovery.log</code>. Дялът беше увеличен от 4 на 6 GiB, защото при 4 GiB се пълнеше до 95%, а в средата бяха добавени още инструменти за поправка.</p>`)
        ].join('\n          '))}

        ${section('sl-boot', 5, 'Как се подписва дистрибуция за Secure Boot?', [
          block('Проблемът', `<p>Secure Boot допуска само подписан код. Microsoft подписва малък зареждач, наречен <strong>shim</strong>, и той може да проверява следващите стъпки с ключ на самия потребител (<strong>MOK</strong>, Machine Owner Key). Дистрибуция без свой ключ в UEFI се решава именно така.</p>`),
          block('Инструментът synapse-secureboot', `<p>Secure Boot е по избор и се управлява от един команден инструмент:</p>
              ${snippet('sl-sb-code', 'synapse-secureboot', 'synapse-secureboot enable\nsynapse-secureboot default\nsynapse-secureboot disable\nsynapse-secureboot resign\nsynapse-secureboot regrub\nsynapse-secureboot enroll\nsynapse-secureboot status')}
              ${list(1, [
                'Подписва GRUB (с вградени модули и SBAT) и ядрата с ключ, създаден на самата машина.',
                'Използва подписания от Microsoft shim и записва в UEFI отделен ред „Synapse Linux (Secure Boot)“, който не се слага първи в реда на зареждане.',
                'Частният ключ никога не напуска машината. На 32-битов UEFI инструментът отказва да работи.',
                'Pacman куки подписват наново ядрата и GRUB след всяка актуализация, иначе първата нова версия на ядрото би спряла да се зарежда.'
              ], 'Какво прави synapse-secureboot')}
              <p>Подписва се и ядрото на средата за възстановяване. Иначе при включен Secure Boot единствено спасителната среда щеше да остане недостъпна.</p>`)
        ].join('\n          '))}

        ${section('sl-fixes', 6, 'Какво се счупи на истинска инсталация и как се поправи?', [
          block('Грешки, които се виждат само при пълен тест', `<p>Приносът ми към проекта са 15 къмита между 18 и 23 ноември 2026. Основната работа не беше нова функция, а изкарване на системата от „изгражда се“ до „инсталира се и се зарежда“. Част от откритото:</p>
              ${list(2, [
                '<strong>Зареждане от Btrfs:</strong> файловете <code>/boot/vmlinuz-*</code> бяха разредени (sparse), а GRUB прочита Btrfs и излизаше с грешка за край на файл. Копирането с <code>--sparse=never</code> ги прави пълни.',
                '<strong>Права за root:</strong> правило на polkit с липсващи скоби даваше на всеки активен локален потребител root без парола (за <code>pkexec</code>, pamac и udisks).',
                '<strong>Обрязани редове:</strong> в <code>post-install.sh</code> редове бяха скъсени с един знак (<code>chmod ... synapse-control-cente</code>), и поради <code>set -e</code> цялата инсталация спираше.',
                '<strong>Windows край на ред:</strong> скриптовете с CRLF правеха Meta+R да търси <code>python3\\r</code> и да се проваля. Файловете се нормализират, а <code>.gitattributes</code> налага LF.',
                '<strong>Чужд EFI зареждач:</strong> инсталаторът записваше <code>EFI/BOOT/BOOTX64.EFI</code> и затриваше резервния зареждач на Windows. Сега този файл се добавя само ако няма <code>EFI/Microsoft</code>.',
                '<strong>Парола на кирилица:</strong> разкладката започваше на български и в Calamares „test“ се запазваше като „тест“. Разкладката започва на <code>us</code> с превключване на Alt+Shift.',
                '<strong>Мобилен интернет:</strong> добавени са <code>modemmanager</code>, <code>usb_modeswitch</code>, <code>libqmi</code> и <code>libmbim</code> за 4G/5G модеми.'
              ], 'Поправки по проекта')}
              ${callout(3, '<strong>Урокът:</strong> повечето от тези грешки са безшумни. Образът се изгражда, тестовете минават, а проблемът излиза едва когато инсталираш на диск, рестартираш и опиташ да влезеш. Затова всяка поправка беше проверявана с цялостна инсталация.')}`),
          block('Как беше тествано', `<p>Профилът <strong>v2</strong> беше изпробван във VirtualBox, а <strong>v3</strong> в QEMU/KVM. ARM64 живата сесия беше стартирана в QEMU. Последните образи минаха пълна инсталация на v2 (QEMU без AVX) и v3 (QEMU/KVM), първо зареждане, помощника за първоначална настройка (OOBE) и зареждане на средата за възстановяване.</p>
              <p>Един практичен детайл: <strong>VirtualBox върху Hyper-V не подава AVX2 към госта</strong>, затова профилът v3 там завършва с паника на ядрото. В документацията е записано, че за v3 се ползва QEMU/KVM, а за VirtualBox профилът v2.</p>`)
        ].join('\n          '))}

        ${summary('От набор от инструменти до система, която се инсталира', '<p>Synapse Linux показва какво стои между „скрипт, който прави ISO“ и „дистрибуция, която можеш да инсталираш до Windows“. Нужни са <strong>archiso</strong> за образа, <strong>Calamares</strong> за инсталацията, <strong>Btrfs</strong> със <strong>snap-pac</strong> и <strong>grub-btrfs</strong> за връщане назад, <strong>shim и MOK</strong> за Secure Boot и много тестове на истински диск и в различни виртуални машини.</p><p>Кодът е на <strong>github.com/GisRocket/Synapse-Linux</strong>. Проектът е отворен и лицензиран с GPL-3.0.</p>')}
      </main>
    </div>`;
}
