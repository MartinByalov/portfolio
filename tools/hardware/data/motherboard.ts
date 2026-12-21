import type { ComponentSpec, HardwareComponentMeta, HardwareDeviceMeta, LocalizedText } from './types.js';

const t = (bg: string, en: string): LocalizedText => ({ bg, en });
const spec = (lb: string, le: string, value: string, ab: string, ae: string): ComponentSpec => ({
  label: t(lb, le),
  value,
  about: t(ab, ae),
});

type Draft = Omit<HardwareComponentMeta, 'index'>;

const parts: Draft[] = [
  {
    id: 'mb-shroud',
    category: 'enclosure',
    name: t('Декоративна броня на задните портове', 'Rear Port Armor Cover'),
    shortName: t('Броня', 'Armor Cover'),
    summary: t(
      'Метален капак над задните портове и ъгъла на платката със светещо лого.',
      'A metal cover over the rear ports and the corner of the board, with a lit logo.',
    ),
    howItWorks: t(
      'Капакът пази портовете и захранващите елементи от удари и прах. Светещата част е тънък светодиоден проводник, който платката може да управлява от настройките.',
      'The cover protects the ports and the power parts from knocks and dust. The glowing part is a thin LED strip that the board can control from its settings.',
    ),
    specs: [
      spec('Материал', 'Material', 'Brushed Aluminum', 'Лек метал, който се шлифова на ивици.', 'A light metal that is brushed in streaks.'),
      spec('Осветление', 'Lighting', 'Addressable RGB', 'Всяка светодиодна точка може да има свой цвят.', 'Each LED point can have its own colour.'),
    ],
    explodeOffset: { x: -1, y: 3.3, z: -0.6 },
    calloutOffset: { x: -3.4, y: 1.0, z: -0.9 },
    isShell: true,
    previewAngle: [-50, 28],
  },
  {
    id: 'mb-io',
    category: 'connector',
    name: t('Задни портове и I/O пластина', 'Rear I/O Ports and Shield'),
    shortName: t('Задни портове', 'Rear Ports'),
    summary: t(
      'Редицата гнезда на задния ръб за монитор, мрежа, USB, звук и антени.',
      'The row of sockets on the back edge for monitor, network, USB, audio and antennas.',
    ),
    howItWorks: t(
      'Всеки порт е запоен към платката и свързан с чип, който говори на неговия протокол. Стоманената рамка затваря дупката в кутията и спира радиосмущенията навън и навътре. Двата бутона отзад изчистват настройките и обновяват BIOS без процесор.',
      'Each port is soldered to the board and wired to a chip that speaks its protocol. The steel frame closes the opening in the case and blocks radio noise both ways. The two buttons at the back clear the settings and update the BIOS without a processor.',
    ),
    specs: [
      spec('USB', 'USB', '5× USB-A · 2× USB-C', 'Синият цвят на USB-A означава по-бърза версия, червеният е за по-висок ток.', 'Blue USB-A means a faster version, red means a higher current.'),
      spec('Видео', 'Video', 'HDMI 2.1 · DisplayPort 1.4', 'Изходи за монитор от вградената графика на процесора.', 'Monitor outputs for the graphics built into the processor.'),
      spec('Мрежа', 'Network', '2.5 Gb/s Ethernet', 'Скорост на кабелната мрежа: 2.5 гигабита в секунда.', 'Speed of the wired network: 2.5 gigabits per second.'),
      spec('Звук', 'Audio', '5 Jacks + Optical S/PDIF', 'Пет аналогови жака и един оптичен цифров изход.', 'Five analog jacks and one optical digital output.'),
    ],
    explodeOffset: { x: -2.6, y: 0.6, z: 0 },
    calloutOffset: { x: -3.9, y: 0.7, z: -0.9 },
    previewAngle: [-70, 20],
  },
  {
    id: 'mb-vrm-hs',
    category: 'enclosure',
    name: t('Охладители на захранващия блок (VRM)', 'VRM Heatsinks'),
    shortName: t('VRM охладители', 'VRM Heatsinks'),
    summary: t(
      'Два ребрести алуминиеви радиатора, свързани с медна тръба, над транзисторите около процесора.',
      'Two finned aluminum heatsinks joined by a copper pipe over the transistors round the processor.',
    ),
    howItWorks: t(
      'Топлинна подложка пренася топлината от чиповете към основата. Медната тръба е празна и съдържа малко течност. В горещия край течността кипва, а в студения се връща обратно, така че топлината бързо се прехвърля към другия радиатор. Ребрата я предават на въздуха.',
      'A thermal pad moves heat from the chips into the base. The copper pipe is hollow and holds a little liquid. At the hot end the liquid boils and at the cool end it condenses back, so heat quickly reaches the other heatsink. The fins hand it to the air.',
    ),
    specs: [
      spec('Материал', 'Material', 'Anodized Aluminum + Copper Pipe', 'Лек метал с добра топлопроводимост и медна тръба.', 'Light metal with good conductivity and a copper pipe.'),
      spec('Подложка', 'Thermal pad', '8 W/mK', 'Колко добре подложката провежда топлина. По-голямото число е по-добре.', 'How well the pad conducts heat. A bigger number is better.'),
    ],
    explodeOffset: { x: -0.3, y: 2.4, z: -1 },
    calloutOffset: { x: -1.5, y: 0.62, z: -1.97 },
    isShell: true,
    previewAngle: [30, 30],
  },
  {
    id: 'mb-vrm',
    category: 'power',
    name: t('Захранващи степени на процесора (VRM) и 8-пинови входове', 'CPU VRM Power Stages and 8-pin Inputs'),
    shortName: t('VRM захранване', 'VRM Power'),
    summary: t(
      'Двата 8-пинови входа за процесора и редиците от транзистори, бобини и кондензатори, които превръщат 12 волта в около 1 волт.',
      'The two 8-pin processor inputs and the rows of transistors, chokes and capacitors that turn 12 volts into about 1 volt.',
    ),
    howItWorks: t(
      'Транзисторите включват и изключват тока стотици хиляди пъти в секунда. Бобината и кондензаторът изглаждат импулсите в равно ниско напрежение. Всяка степен поема малка част от тока, затова повече степени дават по-стабилно напрежение и по-малко топлина. Контролерът решава кога коя степен да работи.',
      'The transistors switch the current on and off hundreds of thousands of times a second. The choke and capacitor smooth the pulses into a steady low voltage. Each stage carries a small share of the current, so more stages give a steadier voltage and less heat. The controller decides when each stage works.',
    ),
    specs: [
      spec('Степени', 'Phases', '20 Power Stages', 'Брой независими захранващи степени.', 'Number of independent power stages.'),
      spec('Ток на степен', 'Current per stage', '90 A', 'Най-големият ток, който една степен може да даде.', 'The largest current one stage can deliver.'),
      spec('Входове', 'Inputs', '2× 8-pin EPS 12 V', 'Два отделни кабела от захранващия блок само за процесора.', 'Two separate cables from the power supply for the processor only.'),
      spec('Напрежение', 'Voltage', '12 V → ~1.2 V', 'Входът е 12 волта от захранващия блок, изходът е близо до 1.2 волта.', 'The input is 12 volts from the power supply, the output is close to 1.2 volts.'),
    ],
    explodeOffset: { x: -0.3, y: 1, z: -0.6 },
    calloutOffset: { x: -1.6, y: 0.2, z: -2.3 },
    previewAngle: [20, 45],
  },
  {
    id: 'mb-socket',
    category: 'connector',
    name: t('Гнездо за процесор (LGA 1700)', 'CPU Socket (LGA 1700)'),
    shortName: t('CPU гнездо', 'CPU Socket'),
    summary: t(
      'Гнездо с хиляди златни контакти, върху които се притиска процесорът.',
      'A socket with thousands of gold contacts that the processor is pressed down onto.',
    ),
    howItWorks: t(
      'Контактите са пружинки, а процесорът има плоски площадки. Стоманената рамка се затваря с лост и притиска всички пружинки едновременно. Затова пипането на контактите ги огъва и повреждането им е скъпо. Празното място в средата е за кондензаторите под процесора.',
      'The contacts are tiny springs and the processor has flat pads. The steel frame closes with a lever and presses every spring at once. That is why touching the contacts bends them and a damaged socket is costly. The empty space in the middle is for the capacitors under the processor.',
    ),
    specs: [
      spec('Контакти', 'Contacts', '1700 Land Grid', 'Брой контакти в гнездото. Процесорите на AMD ползват друг тип гнездо.', 'Number of contacts in the socket. AMD processors use another socket.'),
      spec('Закрепване', 'Retention', 'Lever + Steel Load Plate', 'Лост и стоманена плоча, които държат процесора равномерно притиснат.', 'A lever and a steel plate that hold the processor evenly pressed.'),
      spec('Покритие', 'Plating', 'Gold over Nickel', 'Златото не ръждясва и пази контакта чист.', 'Gold does not corrode and keeps the contact clean.'),
    ],
    explodeOffset: { x: -0.5, y: 1, z: 0 },
    calloutOffset: { x: -1.15, y: 0.05, z: 0.0 },
    previewAngle: [25, 48],
  },
  {
    id: 'mb-cpu',
    category: 'silicon',
    name: t('Процесор (CPU, LGA 1700)', 'Processor (CPU, LGA 1700)'),
    shortName: t('Процесор', 'Processor'),
    summary: t(
      'Мозъкът на компютъра: квадратна платка с никелов капак, която лежи в гнездото.',
      'The brain of the computer: a square carrier with a nickel lid that lies in the socket.',
    ),
    howItWorks: t(
      'Под капака е силициев кристал с милиарди транзистори. Капакът разпределя топлината към охладителя. Отдолу има 1700 плоски златни площадки, които допират пружинките в гнездото. За да го извадиш, вдигаш лоста, отваряш стоманената плоча и го повдигаш за краищата. Двата прореза в ръба позволяват само една посока.',
      'Under the lid is a silicon die with billions of transistors. The lid spreads the heat to the cooler. On the underside are 1700 flat gold pads that touch the springs in the socket. To take it out you lift the lever, open the steel plate and lift it by the edges. The two notches in the edge allow only one direction.',
    ),
    specs: [
      spec('Ядра', 'Cores', '24 (8 fast + 16 efficient)', 'Осем бързи ядра за тежка работа и шестнадесет икономични за фонови задачи.', 'Eight fast cores for heavy work and sixteen efficient ones for background tasks.'),
      spec('Честота', 'Clock', 'up to 5.8 GHz', 'Колко милиарда такта в секунда прави най-бързото ядро.', 'How many billions of cycles per second the fastest core makes.'),
      spec('Мощност', 'Power', '125 W base · 253 W turbo', 'Колко енергия приема, която почти цялата се превръща в топлина.', 'How much power it takes, almost all of it turning into heat.'),
    ],
    explodeOffset: { x: -0.5, y: 2.5, z: 0 },
    calloutOffset: { x: -1.15, y: 0.13, z: -0.55 },
    previewAngle: [25, 50],
  },
  {
    id: 'mb-dimm',
    category: 'connector',
    name: t('Слотове за оперативна памет (DDR5)', 'DDR5 Memory Slots'),
    shortName: t('RAM слотове', 'RAM Slots'),
    summary: t(
      'Четири дълги слота с по два реда златни контакта за модулите на оперативната памет.',
      'Four long slots with two rows of gold contacts for the memory modules.',
    ),
    howItWorks: t(
      'Модулът се плъзга в улея и скобата от единия край щраква. Прорезът в модула е на неравно място, затова памет от друго поколение не влиза. Слотовете са на двойки и работят като два канала, което удвоява скоростта на обмен.',
      'The module slides into the groove and the latch at one end clicks shut. The notch in the module sits off centre, so memory of another generation will not fit. The slots work in pairs as two channels, which doubles the transfer rate.',
    ),
    specs: [
      spec('Тип', 'Type', 'DDR5 · 288-pin', 'Поколението памет и броят контакти на модула.', 'The memory generation and the number of contacts on the module.'),
      spec('Канали', 'Channels', 'Dual Channel · 4 Slots', 'Два канала с по два слота. Най-добре е да се слагат модули по двойки.', 'Two channels with two slots each. It is best to fit modules in pairs.'),
      spec('Обем', 'Capacity', 'up to 192 GB', 'Най-много памет, която платката поддържа.', 'The most memory the board supports.'),
    ],
    explodeOffset: { x: 1, y: 1, z: -0.4 },
    calloutOffset: { x: 1.0, y: 0.25, z: -1.0 },
    previewAngle: [60, 32],
  },
  {
    id: 'mb-ram',
    category: 'silicon',
    name: t('Модули оперативна памет (2 × 16 GB DDR5)', 'Memory Modules (2 × 16 GB DDR5)'),
    shortName: t('RAM модули', 'RAM Modules'),
    summary: t(
      'Две дълги платки с чипове, в които компютърът държи програмите, които работят в момента.',
      'Two long boards of chips where the computer keeps the programs that are running right now.',
    ),
    howItWorks: t(
      'Модулът се натиска право надолу, докато скобите в края щракнат. За да го извадиш, отваряш скобата и го дърпаш нагоре. Чиповете са скрити под алуминиеви пластини, които отвеждат топлината. Двата модула в слотове A2 и B2 работят като два канала и удвояват скоростта.',
      'The module is pressed straight down until the latch at the end clicks. To take it out you open the latch and pull it up. The chips are hidden under aluminum plates that carry the heat away. The two modules in slots A2 and B2 work as two channels and double the speed.',
    ),
    specs: [
      spec('Обем', 'Capacity', '2 × 16 GB', 'Общо 32 гигабайта.', 'Thirty-two gigabytes in total.'),
      spec('Скорост', 'Speed', 'DDR5-6400 · CL32', 'Милиони трансфера в секунда и забавяне в такта.', 'Millions of transfers per second and the delay in cycles.'),
      spec('Напрежение', 'Voltage', '1.35 V', 'Малко над стандартните 1.1 волта, заради по-високата скорост.', 'A little over the standard 1.1 volts, for the higher speed.'),
    ],
    explodeOffset: { x: 1, y: 2.5, z: -0.4 },
    calloutOffset: { x: 1.15, y: 0.95, z: -1.0 },
    previewAngle: [55, 25],
  },
  {
    id: 'mb-pcie',
    category: 'connector',
    name: t('Слотове PCI Express', 'PCI Express Slots'),
    shortName: t('PCIe слотове', 'PCIe Slots'),
    summary: t(
      'Един дълъг слот със стоманена броня за видеокартата и два къси за по-малки платки.',
      'One long slot with a steel jacket for the graphics card and two short ones for small cards.',
    ),
    howItWorks: t(
      'Данните вървят по двойки проводници, наречени линии. Дългият слот има 16 линии, късият само една. Стоманената броня държи тежката видеокарта, за да не огъне платката. Скобата в края освобождава картата.',
      'Data travels over pairs of wires called lanes. The long slot has 16 lanes and the short one just one. The steel jacket holds the heavy graphics card so it does not bend the board. The latch at the end releases the card.',
    ),
    specs: [
      spec('Дълъг слот', 'Long slot', 'PCIe 5.0 x16', 'Шестнадесет линии от пето поколение.', 'Sixteen lanes of the fifth generation.'),
      spec('Скорост', 'Speed', '~63 GB/s each way', 'Приблизителна скорост на обмен във всяка посока за слота x16.', 'Approximate transfer rate in each direction for the x16 slot.'),
      spec('Къси слотове', 'Short slots', '2× PCIe 3.0 x1', 'За звукови, мрежови и други малки платки.', 'For sound, network and other small cards.'),
    ],
    explodeOffset: { x: -0.2, y: 1, z: 1.3 },
    calloutOffset: { x: -0.55, y: 0.25, z: 1.55 },
    previewAngle: [10, 32],
  },
  {
    id: 'mb-m2-hs',
    category: 'enclosure',
    name: t('Охладители за M.2 дискове', 'M.2 Drive Heatsinks'),
    shortName: t('M.2 охладители', 'M.2 Heatsinks'),
    summary: t(
      'Две алуминиеви плочи с ребра над слотовете за бързи SSD дискове.',
      'Two finned aluminum plates over the slots for fast SSDs.',
    ),
    howItWorks: t(
      'Мека топлинна подложка допира диска и пренася топлината към плочата. Бързите дискове се нагряват и при около 70 градуса сами намаляват скоростта си, затова охладителят пази пълната скорост при дълго копиране.',
      'A soft thermal pad touches the drive and carries heat to the plate. Fast drives get hot and at about 70 degrees slow themselves down, so the heatsink keeps full speed during long copies.',
    ),
    specs: [
      spec('Материал', 'Material', 'Aluminum + Thermal Pad', 'Алуминий с мека подложка.', 'Aluminum with a soft pad.'),
      spec('Закрепване', 'Fixing', 'Screws, tool-free latch', 'Винтове за пластината.', 'Screws hold the plate.'),
    ],
    explodeOffset: { x: -0.6, y: 2.8, z: 0.6 },
    calloutOffset: { x: -0.75, y: 0.28, z: 0.85 },
    isShell: true,
    previewAngle: [20, 40],
  },
  {
    id: 'mb-m2',
    category: 'connector',
    name: t('Конектори M.2 за SSD', 'M.2 SSD Connectors'),
    shortName: t('M.2 слотове', 'M.2 Slots'),
    summary: t(
      'Два малки конектора за SSD дискове, оформени като дълга тясна платка.',
      'Two small connectors for SSDs shaped like a long narrow card.',
    ),
    howItWorks: t(
      'Дискът се вкарва под наклон в конектора и се притиска към месинговата стойка с един винт. Първият слот е по-бърз, защото е свързан направо към процесора.',
      'The drive goes into the connector at a slant and is pressed down onto the brass stand with one screw. The first slot is faster because it is wired straight to the processor.',
    ),
    specs: [
      spec('Слот 1', 'Slot 1', 'PCIe 5.0 x4 · NVMe', 'Най-бързият слот, към процесора.', 'The fastest slot, wired to the processor.'),
      spec('Слот 2', 'Slot 2', 'PCIe 4.0 x4 · NVMe', 'Втори слот, свързан през чипсета.', 'Second slot, wired through the chipset.'),
      spec('Размер', 'Size', '22 × 80 mm (2280)', 'Ширина 22 и дължина 80 милиметра.', 'Width 22 and length 80 millimetres.'),
    ],
    explodeOffset: { x: -0.6, y: 0.9, z: 0.6 },
    calloutOffset: { x: -1.7, y: 0.1, z: 0.85 },
    previewAngle: [20, 45],
  },
  {
    id: 'mb-ssd',
    category: 'silicon',
    name: t('SSD диск (M.2 NVMe, 1 TB)', 'SSD Drive (M.2 NVMe, 1 TB)'),
    shortName: t('SSD диск', 'SSD Drive'),
    summary: t(
      'Тясна платка с флаш памет, на която са операционната система, програмите и файловете.',
      'A narrow board with flash memory that holds the operating system, programs and files.',
    ),
    howItWorks: t(
      'Контролерът разпределя данните по няколко флаш чипа и ги чете паралелно, затова е много по-бърз от твърд диск. Малкият кеш чип помни къде какво е записано. За да го извадиш, махаш охладителя, развиваш винта и дискът се вдига под наклон, след което се плъзга навън.',
      'The controller spreads data over several flash chips and reads them in parallel, so it is much faster than a hard drive. The small cache chip remembers where everything is written. To take it out you remove the heatsink, undo the screw and the drive springs up at an angle, then slides out.',
    ),
    specs: [
      spec('Обем', 'Capacity', '1 TB', 'Един терабайт, около хиляда гигабайта.', 'One terabyte, about a thousand gigabytes.'),
      spec('Четене', 'Read speed', 'up to 12 GB/s', 'Най-висока скорост при последователно четене.', 'Top speed for sequential reading.'),
      spec('Размер', 'Size', 'M.2 2280', 'Ширина 22 и дължина 80 милиметра.', 'Width 22 and length 80 millimetres.'),
    ],
    explodeOffset: { x: -0.6, y: 1.85, z: 0.6 },
    calloutOffset: { x: -0.8, y: 0.15, z: 0.85 },
    previewAngle: [25, 45],
  },
  {
    id: 'mb-chipset-hs',
    category: 'enclosure',
    name: t('Радиатор на чипсета', 'Chipset Heatsink'),
    shortName: t('Радиатор чипсет', 'Chipset Heatsink'),
    summary: t(
      'Квадратен алуминиев блок с ребра и надпис върху чипсета.',
      'A square finned aluminum block with a printed plate on top of the chipset.',
    ),
    howItWorks: t(
      'Пасивен радиатор без вентилатор. Топлината минава през подложка в блока и от ребрата се отнася от въздуха в кутията. Закрепен е с четири пружинни щифта.',
      'A passive heatsink with no fan. Heat passes through a pad into the block and the fins hand it to the air inside the case. Four spring pins hold it.',
    ),
    specs: [
      spec('Тип', 'Type', 'Passive Fin Block', 'Алуминиев блок с ребра, без вентилатор.', 'Aluminum block with fins and no fan.'),
      spec('Закрепване', 'Fixing', '4 Spring Screws', 'Четири винта с пружини притискат равномерно.', 'Four spring screws press evenly.'),
    ],
    explodeOffset: { x: 0.5, y: 2, z: 0.3 },
    calloutOffset: { x: 2.35, y: 0.22, z: 1.6 },
    isShell: true,
    previewAngle: [35, 40],
  },
  {
    id: 'mb-chipset',
    category: 'silicon',
    name: t('Чипсет (PCH)', 'Chipset (PCH)'),
    shortName: t('Чипсет', 'Chipset'),
    summary: t(
      'Помощният чип, който управлява повечето портове, дискове и мрежа и ги свързва с процесора.',
      'The helper chip that runs most ports, drives and networking and links them to the processor.',
    ),
    howItWorks: t(
      'Процесорът не може да говори с всеки порт сам. Чипсетът събира USB, SATA и допълнителните PCIe линии и ги праща към процесора по една бърза връзка. Корпусът е запоен със стотици малки топчета от калай.',
      'The processor cannot talk to every port by itself. The chipset gathers USB, SATA and extra PCIe lanes and sends them to the processor over one fast link. The package is soldered with hundreds of tiny tin balls.',
    ),
    specs: [
      spec('Връзка към процесора', 'Link to CPU', 'DMI 4.0 x8 · ~16 GB/s', 'Магистралата между чипсета и процесора.', 'The highway between the chipset and the processor.'),
      spec('Мощност', 'Power', '~7 W', 'Приблизителна топлинна мощност на чипа.', 'Approximate heat output of the chip.'),
      spec('Корпус', 'Package', 'BGA', 'Топчета калай отдолу вместо крачета.', 'Tin balls underneath instead of legs.'),
    ],
    explodeOffset: { x: 0.5, y: 0.85, z: 0.3 },
    calloutOffset: { x: 2.35, y: 0.06, z: 1.6 },
    previewAngle: [30, 45],
  },
  {
    id: 'mb-sata',
    category: 'connector',
    name: t('SATA портове', 'SATA Ports'),
    shortName: t('SATA портове', 'SATA Ports'),
    summary: t(
      'Шест конектора за кабели към твърди дискове и SSD дискове от по-старата верига.',
      'Six connectors for cables to hard drives and SSDs of the older kind.',
    ),
    howItWorks: t(
      'Тънък кабел от седем проводника носи данни от диска. Формата на буквата L не позволява да се включи наопаки. Захранването идва по отделен кабел от захранващия блок.',
      'A thin seven-wire cable carries data from the drive. The L shape stops it being plugged in backwards. Power comes along a separate cable from the power supply.',
    ),
    specs: [
      spec('Версия', 'Version', 'SATA III · 6 Gb/s', 'Най-висока скорост на порта. На практика около 550 мегабайта в секунда.', 'Top port speed. In practice about 550 megabytes per second.'),
      spec('Брой', 'Count', '6 Ports', 'Колко устройства могат да се включат едновременно.', 'How many devices can be connected at once.'),
    ],
    explodeOffset: { x: 1.4, y: 1, z: 0 },
    calloutOffset: { x: 3.25, y: 0.22, z: 0.9 },
    previewAngle: [75, 30],
  },
  {
    id: 'mb-power',
    category: 'power',
    name: t('Основен захранващ конектор (24-пинов)', 'Main Power Connector (24-pin)'),
    shortName: t('24-пинов', '24-pin'),
    summary: t(
      'Големият конектор, през който захранващият блок подава ток на цялата платка.',
      'The large connector through which the power supply feeds the whole board.',
    ),
    howItWorks: t(
      'Захранващият блок дава постоянно напрежение от 3.3, 5 и 12 волта по 24 проводника. Пластмасовата скоба пази от случайно изваждане, а формата на отвора не позволява да се включи наопаки.',
      'The power supply delivers steady 3.3, 5 and 12 volts over 24 wires. The plastic latch stops it being pulled out by accident and the shape of the opening stops it being plugged in backwards.',
    ),
    specs: [
      spec('Основен', 'Main', '24-pin ATX', 'Захранва платката, паметта и устройствата в слотовете.', 'Powers the board, the memory and devices in the slots.'),
      spec('Напрежения', 'Rails', '+3.3 V · +5 V · +12 V', 'Трите напрежения, които платката получава от захранващия блок.', 'The three voltages the board gets from the power supply.'),
    ],
    explodeOffset: { x: 1.4, y: 1.3, z: -0.4 },
    calloutOffset: { x: 3.35, y: 0.5, z: -1.7 },
    previewAngle: [55, 32],
  },
  {
    id: 'mb-bios',
    category: 'silicon',
    name: t('BIOS чип (флаш памет)', 'BIOS Flash Chip'),
    shortName: t('BIOS чип', 'BIOS Chip'),
    summary: t(
      'Малък чип, който пази първата програма на компютъра дори когато е изключен.',
      'A small chip that keeps the very first program of the computer even when it is switched off.',
    ),
    howItWorks: t(
      'При включване процесорът чете първо от този чип. Програмата проверява паметта и устройствата и търси къде е операционната система. Празните площадки до него са за втори чип, на който се държи резервно копие.',
      'On power up the processor reads from this chip first. The program checks the memory and devices and looks for where the operating system lives. The empty pads beside it are for a second chip that holds a backup copy.',
    ),
    specs: [
      spec('Памет', 'Memory', 'SPI NOR 256 Mbit (32 MB)', 'Тип и обем на флаш паметта.', 'Type and size of the flash memory.'),
      spec('Корпус', 'Package', 'SOIC-8', 'Малък корпус с осем крачета, запоен на повърхността.', 'A small eight-leg package soldered on the surface.'),
    ],
    explodeOffset: { x: 0.3, y: 1, z: 1.2 },
    calloutOffset: { x: 1.9, y: 0.1, z: 2.62 },
    previewAngle: [20, 50],
  },
  {
    id: 'mb-cmos',
    category: 'power',
    name: t('CMOS батерия (CR2032)', 'CMOS Battery (CR2032)'),
    shortName: t('CMOS батерия', 'CMOS Battery'),
    summary: t(
      'Плоска литиева батерийка, която държи часовника и настройките, докато компютърът е изключен.',
      'A flat lithium coin cell that keeps the clock and settings while the computer is off.',
    ),
    howItWorks: t(
      'Тя дава съвсем малък ток на часовника и на малка памет с настройките. Когато се изтощи, часът и датата се губят и настройките се връщат към началните. Стоманената скоба я държи.',
      'It gives a tiny current to the clock and to a small memory holding the settings. When it runs flat, the time and date are lost and the settings go back to default. A steel clip holds it.',
    ),
    specs: [
      spec('Напрежение', 'Voltage', '3 V Lithium', 'Три волта, литиева химия.', 'Three volts, lithium chemistry.'),
      spec('Капацитет', 'Capacity', '~220 mAh', 'Колко заряд събира. Стига за няколко години.', 'How much charge it holds. Enough for several years.'),
    ],
    explodeOffset: { x: 0.5, y: 1.3, z: 1.2 },
    calloutOffset: { x: 2.65, y: 0.16, z: 2.55 },
    previewAngle: [20, 55],
  },
  {
    id: 'mb-headers',
    category: 'connector',
    name: t('Предни конектори (USB, USB-C, звук)', 'Front Headers (USB, USB-C, Audio)'),
    shortName: t('Предни конектори', 'Front Headers'),
    summary: t(
      'Рамки със златни щифтове по предния ръб за USB портовете и звука на предния панел на кутията.',
      'Frames with gold pins along the front edge for the USB ports and audio on the front of the case.',
    ),
    howItWorks: t(
      'Кабелите от предния панел на кутията имат малки гнезда, които се надяват върху щифтовете. Прорезът в рамката позволява само една посока, а липсващият щифт в реда е ключът.',
      'The cables from the front panel of the case have small sockets that push onto the pins. The notch in the frame allows only one direction and the missing pin in the row is the key.',
    ),
    specs: [
      spec('Стъпка', 'Pitch', '2.54 mm', 'Разстоянието между два съседни щифта.', 'The distance between two neighbouring pins.'),
      spec('Предно USB', 'Front USB', 'USB 3.2 + USB-C 20 Gb/s', 'Конектори за USB портовете на предния панел на кутията.', 'Connectors for the USB ports on the front of the case.'),
    ],
    explodeOffset: { x: 0, y: 0.8, z: 1.5 },
    calloutOffset: { x: -1.6, y: 0.16, z: 2.9 },
    previewAngle: [10, 38],
  },
  {
    id: 'mb-fans',
    category: 'connector',
    name: t('Конектори за вентилатори и помпа', 'Fan and Pump Headers'),
    shortName: t('Вентилатори', 'Fan Headers'),
    summary: t(
      'Пет четирипинови бели конектора по задния ръб за вентилаторите и помпата на водното охлаждане.',
      'Five four-pin white connectors along the back edge for the fans and the water cooling pump.',
    ),
    howItWorks: t(
      'Два от проводниците са за захранване, третият връща колко бързо се върти перката, а четвъртият е команда от платката. Платката сама променя оборотите според температурата. Издатината на рамката позволява да се включи само в една посока.',
      'Two of the wires carry power, the third reports how fast the blades spin and the fourth is a command from the board. The board changes the speed on its own according to temperature. The ridge on the frame lets it plug in only one way.',
    ),
    specs: [
      spec('Брой', 'Count', '5 headers', 'Един за процесорния охладител, един за помпа и три за кутията.', 'One for the processor cooler, one for a pump and three for the case.'),
      spec('Управление', 'Control', '4-pin PWM · 25 kHz', 'Управление на оборотите с широчинно-импулсна модулация.', 'Speed control by pulse width modulation.'),
      spec('Ток', 'Current', '1 A (pump 3 A)', 'Най-големият ток, който даден конектор може да даде.', 'The largest current a connector can give.'),
    ],
    explodeOffset: { x: 0, y: 1.0, z: -1.3 },
    calloutOffset: { x: 1.4, y: 0.14, z: -2.88 },
    previewAngle: [15, 35],
  },
  {
    id: 'mb-audio',
    category: 'silicon',
    name: t('Звукова секция', 'Audio Section'),
    shortName: t('Звук', 'Audio'),
    summary: t(
      'Кодек, усилватели и златни кондензатори, отделени със светеща линия от останалата платка.',
      'A codec, amplifiers and gold capacitors, cut off from the rest of the board by a glowing line.',
    ),
    howItWorks: t(
      'Кодекът превръща цифровия звук в аналогов сигнал. Усилвателят дава мощност за слушалки. Секцията е в ъгъл със собствени слоеве мед, за да не чува шума на процесора и видеокартата.',
      'The codec turns digital sound into an analog signal. The amplifier gives power for headphones. The section sits in a corner with its own copper layers so it does not hear the noise from the processor and graphics card.',
    ),
    specs: [
      spec('Кодек', 'Codec', 'HD Audio · 32-bit / 384 kHz', 'Колко подробно се записва и възпроизвежда звукът.', 'How finely sound is recorded and played back.'),
      spec('Сигнал към шум', 'Signal to noise', '120 dB', 'Колко по-силен е звукът от собствения шум на веригата.', 'How much louder the sound is than the circuit own noise.'),
    ],
    explodeOffset: { x: -1.2, y: 1, z: 0.8 },
    calloutOffset: { x: -3.4, y: 0.16, z: 1.9 },
    previewAngle: [-30, 45],
  },
  {
    id: 'mb-network',
    category: 'silicon',
    name: t('Мрежа: Ethernet чип и Wi-Fi карта', 'Network: Ethernet Chip and Wi-Fi Card'),
    shortName: t('Мрежа', 'Network'),
    summary: t(
      'Контролер за кабелна мрежа и малка карта за безжична мрежа с два антенни кабела.',
      'A controller for the wired network and a small card for wireless with two antenna leads.',
    ),
    howItWorks: t(
      'Ethernet чипът кодира данните в сигнал за кабела. Wi-Fi картата е малка платка в свой конектор. Тънките коаксиални кабели я свързват с антенните гнезда отзад, където се завинтват външните антени.',
      'The Ethernet chip encodes data into a signal for the cable. The Wi-Fi card is a small board in its own connector. Thin coaxial leads join it to the antenna sockets at the back, where the external antennas screw on.',
    ),
    specs: [
      spec('Кабелна', 'Wired', '2.5 Gb/s Ethernet', 'Скорост на кабелната връзка.', 'Speed of the wired link.'),
      spec('Безжична', 'Wireless', 'Wi-Fi 7 · Bluetooth 5.4', 'Най-новото поколение безжична мрежа и Bluetooth.', 'The latest generation of wireless and Bluetooth.'),
    ],
    explodeOffset: { x: -1.3, y: 1.6, z: 0.5 },
    calloutOffset: { x: -2.5, y: 0.14, z: 1.3 },
    previewAngle: [-20, 45],
  },
  {
    id: 'mb-ics',
    category: 'silicon',
    name: t('Помощни контролери (Super I/O, USB хъб, часовник, TPM)', 'Support Controllers (Super I/O, USB Hub, Clock, TPM)'),
    shortName: t('Контролери', 'Controllers'),
    summary: t(
      'Малки чипове, които следят температури, вентилатори, часовниците и сигурността.',
      'Small chips that watch temperatures and fans, make the clocks and handle security.',
    ),
    howItWorks: t(
      'Super I/O чипът чете температурите и обръщенията на вентилаторите. Часовниковият генератор прави тактовите честоти за всички части. TPM пази ключове за шифроване, които не могат да се извадят.',
      'The Super I/O chip reads temperatures and fan speeds. The clock generator makes the timing signals for all parts. The TPM keeps encryption keys that cannot be taken out.',
    ),
    specs: [
      spec('Super I/O', 'Super I/O', 'LQFP-128', 'Корпус с крачета от четирите страни.', 'A package with legs on all four sides.'),
      spec('Хъб', 'Hub', 'USB 3.2 hub', 'Чип, който умножава един USB вход в повече портове.', 'A chip that turns one USB input into more ports.'),
      spec('Сигурност', 'Security', 'TPM 2.0', 'Модул за надеждна платформа, нужен за някои програми.', 'Trusted platform module, required by some software.'),
    ],
    explodeOffset: { x: 0.2, y: 0.7, z: 0.2 },
    calloutOffset: { x: 2.3, y: 0.08, z: -2.55 },
    previewAngle: [25, 50],
  },
  {
    id: 'mb-smd',
    category: 'passive',
    name: t('Малки елементи (кондензатори и резистори)', 'Small Parts (Capacitors and Resistors)'),
    shortName: t('Малки елементи', 'Small Parts'),
    summary: t(
      'Стотици мънички запоени правоъгълници, които изглаждат тока и определят нивата на сигналите.',
      'Hundreds of tiny soldered rectangles that smooth the current and set the signal levels.',
    ),
    howItWorks: t(
      'Бежовите са керамични кондензатори. Те улавят бързите скокове на тока веднага до чипа, който ги причинява. Черните са резистори и ограничават тока или определят напрежението. Машина ги поставя със скорост над сто хиляди на час.',
      'The beige ones are ceramic capacitors. They catch quick current spikes right next to the chip that causes them. The black ones are resistors and limit current or set a voltage. A machine places them at over a hundred thousand an hour.',
    ),
    specs: [
      spec('Размер', 'Size', '0402 · 0603 · 0805', 'Размерът в стотни от инча. 0402 е само 1 на 0.5 милиметра.', 'The size in hundredths of an inch. 0402 is only 1 by 0.5 millimetre.'),
      spec('Брой', 'Count', '~2000 on a real board', 'На истинска платка са над две хиляди.', 'A real board carries over two thousand.'),
    ],
    explodeOffset: { x: 0, y: 0.35, z: 0 },
    calloutOffset: { x: 0.0, y: 0.04, z: -0.9 },
    previewAngle: [10, 65],
  },
  {
    id: 'mb-debug',
    category: 'silicon',
    name: t('Дисплей за грешки, бутони и предни контакти', 'Debug Display, Buttons and Front Panel Header'),
    shortName: t('Дебъг и бутони', 'Debug and Buttons'),
    summary: t(
      'Двуцифрен дисплей, четири светлини и бутони за включване и рестарт на долния ръб.',
      'A two digit display, four lights and power and reset buttons on the lower edge.',
    ),
    howItWorks: t(
      'При старт BIOS показва код за всяка стъпка. Ако компютърът спре, кодът и светлината за процесор, памет, диск или видеокарта показват къде е проблемът. Бутоните позволяват включване без кутия, на маса.',
      'At start the BIOS shows a code for every step. If the computer stops, the code and the light for processor, memory, drive or graphics card show where the problem is. The buttons let you switch on without a case, on a table.',
    ),
    specs: [
      spec('Дисплей', 'Display', '2-digit Q-Code', 'Шестнадесетични кодове като A0 или 55.', 'Hexadecimal codes like A0 or 55.'),
      spec('Преден панел', 'Front panel', '10-pin header', 'Към него се връзват бутонът за включване, рестартът и светлините на кутията.', 'The case power button, reset and lights connect to it.'),
      spec('Светлини', 'Lights', 'CPU · DRAM · BOOT · VGA', 'Светва тази, която съответства на спрялата стъпка.', 'The one for the step that stopped lights up.'),
    ],
    explodeOffset: { x: 0, y: 0.9, z: 1.3 },
    calloutOffset: { x: 0.85, y: 0.1, z: 2.86 },
    previewAngle: [10, 40],
  },
  {
    id: 'mb-pcb',
    category: 'pcb',
    name: t('Многослойна печатна платка (PCB)', 'Multilayer Printed Circuit Board'),
    shortName: t('Печатна платка', 'PCB'),
    summary: t(
      'Основата от стъклотекстолит със сто хиляди медни връзки, скрити под тъмно защитно покритие.',
      'The fiberglass base with copper connections hidden under a dark protective coating.',
    ),
    howItWorks: t(
      'Платката е сандвич от тънки слоеве мед и изолатор. Горните и долните слоеве носят сигналите, а вътрешните са цели медни равнини за маса и захранване, които успокояват смущенията. Малките метални отвори, наречени виа, свързват слоевете. Белият надпис върху покритието показва какво къде се запоява.',
      'The board is a sandwich of thin copper and insulator layers. The outer layers carry signals while the inner ones are whole copper planes for ground and power that calm the noise. Tiny plated holes called vias join the layers. The white print on the coating shows what is soldered where.',
    ),
    specs: [
      spec('Размери', 'Size', 'ATX · 305 × 244 mm', 'Стандартен размер, който пасва на повечето кутии.', 'A standard size that fits most cases.'),
      spec('Слоеве', 'Layers', '8 Layer FR-4', 'Осем слоя мед, разделени от стъклотекстолит.', 'Eight copper layers separated by fiberglass.'),
      spec('Мед', 'Copper', '2 oz Power Planes', 'Дебелината на медта в захранващите слоеве. Две унции на квадратен фут.', 'The copper thickness in the power layers. Two ounces per square foot.'),
    ],
    explodeOffset: { x: 0, y: 0, z: 0 },
    calloutOffset: { x: -2.0, y: 0.0, z: 2.0 },
    previewAngle: [25, 42],
  },
];

export const MOTHERBOARD_DEVICE: HardwareDeviceMeta = {
  id: 'motherboard',
  name: t('Дънна платка (ATX, Z790, DDR5)', 'ATX Motherboard (Z790, DDR5)'),
  shortName: t('Дънна платка', 'Motherboard'),
  subtitle: t(
    'Модерна дънна платка от висок клас: свързва процесор, памет, дискове и видеокарта и им подава захранване',
    'A modern high end board that connects the processor, memory, drives and graphics card and powers them',
  ),
  defaultExploded: 0.65,
  assembledZoom: 0.8,
  defaultCamera: {
    position: [9.0, 8.8, 11.2],
    target: [0.0, 0.5, 0.2],
  },
  shadowScale: [11.5, 9.5],
  shadowY: -0.55,
  components: parts.map((p, i) => ({ ...p, index: i + 1 })),
};
