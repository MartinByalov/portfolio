import { resolveMediaUrl } from '../utils/media.js';

// Published examples only. A model is added here after its export is checked.
export const blenderExamples = [
  {
    id: "stk-001",
    title: "Тревен блок",
    url: resolveMediaUrl("blog/blender/models/stk-001.glb"),
    bytes: 1535012,
    file: "block_geometry.py",
    note: "При нисък и кос ъгъл в някои вдлъбнатини между капките остават известни визуални следи. Техническата проверка не е пълно визуално приемане.",
    code: "TRIANGLE_BUDGET = 20000  # safety ceiling, not a tessellation target\n\nCORNER = 0.12  # outline corner radius seen from above\nEDGE = 0.09  # rounded top edge radius\nLIP = 0.035  # rounded drip lip radius\nOVERHANG = 0.04  # grass wall to dirt wall",
    explanation: "Параметрите управляват отделни части от силуета. Таванът от 20 000 триъгълника е защита, а не цел. В този експорт са измерени 17 946 триъгълника. Броят трябва да се провери отново след всяка промяна."
  },
  {
    id: "stk-002",
    title: "Земен блок",
    url: resolveMediaUrl("blog/blender/models/stk-002.glb"),
    bytes: 862920,
    file: "build_dirt_block.py",
    note: "Работният размер от един метър и bevel от 65 mm са моделиращи решения, а не размери, измерени от изображението. Рисунката не гарантира непрекъснати геоложки слоеве между страните.",
    code: "# Order: front (-Y), right (+X), back (+Y), left (-X), top, bottom.\nPANELS = (\n    (296, 489, 490, 669),\n    (502, 489, 698, 669),\n    (709, 489, 903, 669),\n    (96, 489, 285, 669),\n    (298, 295, 488, 477),\n    (298, 683, 488, 863),\n)\nTILE = 512\nPADDING = 12",
    explanation: "Правоъгълниците избират чистите панели без линиите за рязане и сгъване. Те са специфични за този вход от 1086 × 1448 px. Друг blueprint изисква нов анализ и координатите не се копират на сляпо."
  },
  {
    id: "avatar",
    title: "Аватар",
    url: resolveMediaUrl("blog/blender/models/avatar.glb"),
    bytes: 25576,
    file: "avatar_voxels.py",
    note: "Спрайтът показва само предната страна, затова дълбочината е избрана. Главата е 8 воксела дълбока, а торсът 3. Фонът и графиката не са моделирани, а в картинката няма ръце.",
    code: "SPRITE = (  # 24 x 24 px, '.' = background, one pixel becomes one voxel\n    \"......KKKKKKKKKKKKKK....\",  # the brim\n    \"......LMMMMMMMMMM.......\",\n    \".....KKFFFFFFFFFFF......\",  # the glasses frame\n    ...\n)\nUNIT_M = 0.05  # one pixel = 5 cm, the figure is 1 m tall\nHEAD_DEPTH = 8  # chosen, not measured",
    explanation: "Предният изглед е равен на спрайта. Скритите стени между докосващи се воксели са махнати, а съседните еднакви стени са слети. Затова мрежата е толкова малка, само 290 триъгълника. Частите са отделни обекти и са отворени черупки, защото стените, където се допират, липсват."
  },
  {
    id: "knight",
    title: "Рицар",
    url: resolveMediaUrl("blog/blender/models/knight.glb"),
    bytes: 129596,
    file: "knight_parts.py",
    note: "Пропорциите и цветовете са от спрайт, а дълбочината е проектирана. Рогата са по-тънки от спрайта, остриетата на брадвата са къси, а ръцете са кутии. Това е тест на метода и не е пълно съвпадение със спрайта.",
    code: "def pauldron_r() -> Cells:\n    \"\"\"Three stepped plates, widest at the bottom, a skull on the middle one.\"\"\"\n    out: Cells = {}\n    plate(out, (-19, -11), (0, 9), (28, 30))\n    plate(out, (-18, -12), (0, 9), (31, 33))\n    plate(out, (-17, -13), (1, 8), (34, 35))\n    ...\n\nASSEMBLY = (\n    Instance(\"Pauldron_R\", \"Pauldron\"),\n    Instance(\"Pauldron_L\", \"Pauldron\", True),  # the mirror of the right one\n    Instance(\"Forearm_L\", \"Forearm\", True, (0, 0, -6)),\n    ...\n)",
    explanation: "Тестовете проверяват, че всяка част е едно цяло, че частите не се пресичат, че всяка докосва съседна и че лявата е огледало на дясната. Единственото пресичане е дръжката, която минава през юмруците, и то е нарочно. Затова на рамото се вижда ясно какво е пагон и какво е ръка."
  }
];
