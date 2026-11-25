// Software directory showcase page

export function renderSoftwarePage() {
  return `
    <section class="hall-of-source">

      <header class="hall-header">
        <div class="hall-eyebrow">
          Open Source · Education · IT
        </div>
        <h1 class="hall-title">
          Hall of<br>
          Source.
        </h1>
      </header>

      <div class="hall-grid" id="hallGrid"></div>

    </section>
  `;
}

const SOURCES = [
  {
    name: "Python",
    logo: "assets/software-logos/python.svg",
    mark: "Py",
    category: "Програмен език",
    desc: "Програмен език, с който учениците могат да преминат от алгоритми към реален код.",
    tags: ["Програмиране", "За начинаещи", "Автоматизация"],
    url: "https://www.python.org/"
  },
  {
    name: "PyCharm",
    logo: "assets/software-logos/pycharm.svg",
    mark: "PC",
    category: "Разработка",
    desc: "Интегрирана среда за разработка, създадена специално за Python.",
    tags: ["Python", "IDE", "Разработка"],
    url: "https://www.jetbrains.com/pycharm/"
  },
  {
    name: "Visual Studio Code",
    logo: "assets/software-logos/visual-studio-code.svg",
    mark: "VS",
    category: "Разработка",
    desc: "Лек и разширяем редактор за програмиране с огромна екосистема от разширения.",
    tags: ["Редактор", "Код", "Разширения"],
    url: "https://code.visualstudio.com/"
  },
  {
    name: "Mozilla Firefox",
    logo: "assets/software-logos/firefox.svg",
    mark: "Fx",
    category: "Уеб",
    desc: "Отворен уеб браузър за работа и експериментиране със съвременни уеб технологии.",
    tags: ["Уеб", "Браузър", "Open Source"],
    url: "https://www.mozilla.org/firefox/"
  },
  {
    name: "GIMP",
    logo: "https://cdn.jsdelivr.net/gh/MartinByalov/it-media-assets@main/assets/other/gimpLogo.svg",
    category: "Графика",
    desc: "Свободен инструмент за обработка и редактиране на изображения.",
    tags: ["Графика", "Дизайн", "Свободен софтуер"],
    url: "https://www.gimp.org/"
  },
  {
    name: "Inkscape",
    logo: "https://cdn.jsdelivr.net/gh/MartinByalov/it-media-assets@main/assets/other/inskapeLogo.png",
    category: "Графика",
    desc: "Векторен графичен редактор за създаване на илюстрации, диаграми и графични проекти.",
    tags: ["Векторна графика", "Дизайн", "SVG"],
    url: "https://inkscape.org/"
  },
  {
    name: "BCUninstaller",
    logo: "https://cdn.jsdelivr.net/gh/MartinByalov/it-media-assets@main/assets/other/bcuninstallerLogo.png",
    category: "Система",
    desc: "Инструмент за управление и премахване на инсталиран софтуер от Windows.",
    tags: ["Windows", "Система", "Управление"],
    url: "https://www.bcuninstaller.com/"
  },
  {
    name: "Microsoft Clipchamp",
    logo: "assets/software-logos/microsoft-icon.svg",
    mark: "CC",
    category: "Видео",
    desc: "Инструмент за създаване и редактиране на видео съдържание.",
    tags: ["Видео", "Монтаж", "Мултимедия"],
    url: "https://clipchamp.com/"
  },
  {
    name: "Node.js",
    logo: "assets/software-logos/nodejs-icon.svg",
    mark: "JS",
    category: "Разработка",
    desc: "JavaScript runtime среда за изграждане на приложения извън браузъра.",
    tags: ["JavaScript", "Backend", "Runtime"],
    url: "https://nodejs.org/"
  },
  {
    name: "XAMPP",
    logo: "assets/software-logos/xampp.svg",
    mark: "X",
    category: "Web Development",
    desc: "Локална среда за разработка с Apache, MariaDB, PHP и Perl.",
    tags: ["PHP", "Apache", "MariaDB"],
    url: "https://www.apachefriends.org/"
  },
  {
    name: "WinRAR",
    logo: "https://cdn.jsdelivr.net/gh/MartinByalov/it-media-assets@main/assets/other/winrarLogo.png",
    category: "Система",
    desc: "Инструмент за компресиране, архивиране и управление на файлове.",
    tags: ["Архиви", "Файлове", "Windows"],
    url: "https://www.win-rar.com/"
  }
];

export function initSoftwarePage() {
  const hallGrid = document.getElementById('hallGrid');
  if (!hallGrid) return;

  SOURCES.forEach(source => {
    const card = document.createElement('article');
    card.className = 'source-card';

    const tags = source.tags
      .map(tag => `<span class="source-tag">${tag}</span>`)
      .join('');

    card.innerHTML = `
      <div class="source-logo">
        <img src="${source.logo}" alt="" loading="lazy">
        <span class="source-logo-fallback" aria-hidden="true" hidden>${source.mark}</span>
      </div>
      <div class="source-category">${source.category}</div>
      <h2 class="source-name">${source.name}</h2>
      <p class="source-description">${source.desc}</p>
      <div class="source-tags">${tags}</div>
      <a class="source-download" href="${source.url}" target="_blank" rel="noopener noreferrer">
        <span>Изтегли</span>
        <span class="source-download-arrow">↗</span>
      </a>
    `;

    hallGrid.appendChild(card);

    const logoImage = card.querySelector('.source-logo img');
    const logoFallback = card.querySelector('.source-logo-fallback');
    logoImage.addEventListener('error', () => {
      logoImage.hidden = true;
      logoFallback.hidden = false;
    }, { once: true });
  });
}
