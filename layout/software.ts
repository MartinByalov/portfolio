// Software directory showcase page
import { resolveMediaUrl } from '../utils/media.js';

export function renderSoftwarePage() {
  return `
    <section class="hall-of-source">

      <header class="page-hero">
        <div class="page-hero-eyebrow">Open Source · Education · IT</div>
        <h1 class="page-hero-title">Софтуер</h1>
      </header>

      <div class="hall-grid" id="hallGrid"></div>

    </section>
  `;
}

const SOURCES = [
  {
    name: "Python",
    logo: "software/pythonLogo.webp",
    mark: "Py",
    category: "Програмен език",
    desc: "Програмен език, с който учениците могат да преминат от алгоритми към реален код.",
    tags: ["Програмиране", "За начинаещи"],
    url: "https://www.python.org/"
  },
  {
    name: "PyCharm",
    logo: "software/pycharmLogo.webp",
    mark: "PC",
    category: "Разработка",
    desc: "Интегрирана среда за разработка, създадена специално за Python.",
    tags: ["Python", "IDE"],
    url: "https://www.jetbrains.com/pycharm/"
  },
  {
    name: "Visual Studio Code",
    logo: "software/visualStudioCodeLogo.webp",
    mark: "VS",
    category: "Разработка",
    desc: "Лек и разширяем редактор за програмиране с огромна екосистема от разширения.",
    tags: ["Редактор", "Код"],
    url: "https://code.visualstudio.com/"
  },
  {
    name: "Mozilla Firefox",
    logo: "software/mozillaFirefoxLogo.webp",
    mark: "Fx",
    category: "Уеб",
    desc: "Отворен уеб браузър за работа и експериментиране със съвременни уеб технологии.",
    tags: ["Уеб", "Браузър"],
    url: "https://www.mozilla.org/firefox/"
  },
  {
    name: "GIMP",
    logo: "software/gimpLogo.webp",
    mark: "GP",
    category: "Графика",
    desc: "Свободен инструмент за обработка и редактиране на изображения.",
    tags: ["Графика", "Дизайн"],
    url: "https://www.gimp.org/"
  },
  {
    name: "Inkscape",
    logo: "software/inkscapeLogo.webp",
    mark: "IS",
    category: "Графика",
    desc: "Векторен графичен редактор за създаване на илюстрации, диаграми и графични проекти.",
    tags: ["Векторна графика", "Дизайн"],
    url: "https://inkscape.org/"
  },
  {
    name: "BCUninstaller",
    logo: "software/bcuninstallerLogo.webp",
    mark: "BC",
    category: "Система",
    desc: "Инструмент за управление и премахване на инсталиран софтуер от Windows.",
    tags: ["Windows", "Система"],
    url: "https://www.bcuninstaller.com/"
  },
  {
    name: "Microsoft Clipchamp",
    logo: "software/microsoftClipchampLogo.webp",
    mark: "CC",
    category: "Видео",
    desc: "Инструмент за създаване и редактиране на видео съдържание.",
    tags: ["Видео", "Монтаж"],
    url: "https://clipchamp.com/"
  },
  {
    name: "Node.js",
    logo: "software/nodeJsLogo.webp",
    mark: "JS",
    category: "Разработка",
    desc: "JavaScript runtime среда за изграждане на приложения извън браузъра.",
    tags: ["JavaScript", "Backend"],
    url: "https://nodejs.org/"
  },
  {
    name: "XAMPP",
    logo: "software/xamppLogo.webp",
    mark: "X",
    category: "Web Development",
    desc: "Локална среда за разработка с Apache, MariaDB, PHP и Perl.",
    tags: ["PHP", "Apache"],
    url: "https://www.apachefriends.org/"
  },
  {
    name: "WinRAR",
    logo: "software/winrarLogo.webp",
    mark: "WR",
    category: "Система",
    desc: "Инструмент за компресиране, архивиране и управление на файлове.",
    tags: ["Архиви", "Файлове"],
    url: "https://www.win-rar.com/"
  }
];

export function initSoftwarePage() {
  const hallGrid = document.getElementById('hallGrid');
  if (!hallGrid) return;

  // category label: icon and color tone, the same labels as on the Blog cards
  const BADGES: Record<string, [string, string]> = {
    'Програмен език': ['fa-code', 'blue'],
    'Разработка': ['fa-laptop-code', 'purple'],
    'Уеб': ['fa-globe', 'cyan'],
    'Web Development': ['fa-globe', 'teal'],
    'Графика': ['fa-palette', 'pink'],
    'Система': ['fa-gear', 'amber'],
    'Видео': ['fa-video', 'red']
  };

  SOURCES.forEach(source => {
    const [icon, tone] = BADGES[source.category];
    const card = document.createElement('article');
    card.className = 'source-card';
    card.dataset.tone = tone;

    const tags = source.tags
      .map(tag => `<span class="source-tag">${tag}</span>`)
      .join('');

    card.innerHTML = `
      <div class="source-badge"><i class="fa-solid ${icon}" aria-hidden="true"></i> ${source.category}</div>
      <div class="source-logo">
        <img src="${resolveMediaUrl(source.logo)}" alt="${source.name}" loading="lazy">
        <span class="source-logo-fallback" aria-hidden="true" hidden>${source.mark || ''}</span>
      </div>
      <h2 class="source-name">${source.name}</h2>
      <p class="source-description">${source.desc}</p>
      <div class="source-tags">${tags}</div>
      <a class="source-download" href="${source.url}" target="_blank" rel="noopener noreferrer">
        <span>Изтегли</span>
      </a>
    `;

    hallGrid.appendChild(card);

    const logoImage = card.querySelector<HTMLElement>('.source-logo img')!;
    const logoFallback = card.querySelector<HTMLElement>('.source-logo-fallback')!;
    logoImage.addEventListener('error', () => {
      logoImage.hidden = true;
      logoFallback.hidden = false;
    });
  });
}
