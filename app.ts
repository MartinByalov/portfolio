// Application router and entry controller

import * as Header from './layout/header.js';
import * as Sidebar from './layout/sidebar.js';
import * as Footer from './layout/footer.js';
import * as CourseShell from './layout/course-shell.js';
import * as CourseList from './layout/course-list.js';
import * as CourseArticle from './layout/course-article.js';
import * as Home from './layout/home.js';
import * as Portfolio from './layout/portfolio.js';
import * as Experience from './layout/experience.js';
import * as About from './layout/about.js';
import * as Glossary from './layout/glossary.js';
import * as Software from './layout/software.js';
import * as Other from './layout/other.js';
import { cleanupBlenderArticle } from './layout/blender-article.js';
import { cleanupWorldArticle } from './layout/world-article.js';
import { cleanupPythonGttsArticle } from './layout/python-gtts-article.js';
import { cleanupSpriteGearArticle } from './layout/sprite-gear-article.js';
import { cleanupSynapseLinuxArticle } from './layout/synapse-linux-article.js';
import { fetchLesson, buildLesson, initLesson } from './renderer/renderer.js';
import { initScrollSpy } from './components/scroll-spy.js';
import { initLightbox } from './components/lightbox.js';
import { recoverFailedMediaElements } from './utils/media.js';

interface LessonEntry {
  id: string;
  title?: string;
  lessonPath?: string;
  pending?: boolean;
}

interface Course {
  id: string;
  title?: string;
  sections: { lessons: LessonEntry[] }[];
}

let catalogCache: any = null;

// What the visitor was looking at before a refresh
interface SavedView {
  hash: string;
  open: boolean[];
  id: string;
  top: number;
  y: number;
}

const VIEW_KEY = 'platform-view';
let pendingView: SavedView | null = null;

async function getCatalog() {
  if (!catalogCache) {
    const res = await fetch('curriculum/catalog.json');
    if (!res.ok) {
      throw new Error('Неуспешно зареждане на каталога.');
    }
    const contentType = res.headers.get('content-type') || '';
    if (contentType.includes('text/html')) {
      throw new Error('Невалиден формат на каталога.');
    }
    catalogCache = await res.json();
  }
  return catalogCache;
}

async function getCourse(courseId: string): Promise<Course> {
  const res = await fetch(`curriculum/courses/${courseId}.json`);
  if (!res.ok) {
    throw new Error(`Курсът "${courseId}" не е намерен.`);
  }
  const contentType = res.headers.get('content-type') || '';
  if (contentType.includes('text/html')) {
    throw new Error(`Курсът "${courseId}" не е намерен.`);
  }
  return res.json();
}

function parseHash() {
  return location.hash.replace(/^#\/?/, '').split('/').filter(Boolean);
}

async function renderCourseView(courseId: string) {
  const [catalog, course] = await Promise.all([getCatalog(), getCourse(courseId)]);
  const asideHtml = CourseShell.renderClassPicker(catalog, courseId);
  const mainHtml = CourseList.render(course);
  const viewRoot = document.getElementById('view-root')!;
  viewRoot.innerHTML = CourseShell.render(asideHtml, mainHtml);
  CourseList.init(viewRoot.querySelector('.course-main')!);
  CourseShell.init(viewRoot);
}

const LEGACY_LESSON_ID_MAP: Record<string, string> = {
  'it-8-2': 'it-8-1-1',
  'it-8-3': 'it-8-1-2',
  'it-8-4': 'it-8-1-3',
  'it-8-5': 'it-8-1-4',
  'it-8-6': 'it-8-1-5',
  'it-8-7': 'it-8-2-1',
  'it-8-8': 'it-8-2-2',
  'it-8-9': 'it-8-2-3',
  'it-8-10': 'it-8-2-4',
  'it-8-11': 'it-8-2-5'
};

const PROFILE_COURSE_PREFIX = /^(inf|it)-(11|12)-/;

async function renderLessonView(courseId: string, lessonId: string) {
  const normalizedLessonId = LEGACY_LESSON_ID_MAP[lessonId] || lessonId;
  const course = await getCourse(courseId);
  const allLessons = course.sections.flatMap(s => s.lessons);
  let lessonMeta = allLessons.find(l => l.id === normalizedLessonId || l.id === lessonId);
  if (!lessonMeta) {
    lessonMeta = allLessons.find(l =>
      l.id === normalizedLessonId ||
      l.id === lessonId ||
      l.lessonPath?.includes(normalizedLessonId) ||
      l.lessonPath?.includes(lessonId) ||
      (lessonId.includes('2-1') && (l.id === 'it-8-2-1' || l.id === 'it-8-7'))
    );
  }
  const isLocalHost = location.hostname === 'localhost' || location.hostname === '127.0.0.1';
  if (!lessonMeta || !lessonMeta.lessonPath || (lessonMeta.pending && !isLocalHost)) {
    throw new Error('Урокът все още не е добавен.');
  }
  const lessonIndex = allLessons.findIndex(l => l.id === lessonMeta.id);
  const isReview = lessonMeta.title && lessonMeta.title.toLowerCase().includes('преговор');
  const secLessonMatch = lessonMeta.id ? lessonMeta.id.match(/^it-\d+-(\d+)-(\d+)$/) : null;
  const lessonTitleNum = isReview
    ? 'Преговор'
    : (lessonMeta.title ? (lessonMeta.title.match(/^(\d+(?:\.\d+)?)\./)?.[1] || (secLessonMatch ? `${secLessonMatch[1]}.${secLessonMatch[2]}` : String(lessonIndex + 1))) : (secLessonMatch ? `${secLessonMatch[1]}.${secLessonMatch[2]}` : String(lessonIndex + 1)));

  const lesson = await fetchLesson(lessonMeta.lessonPath);
  const isProfileCourse = PROFILE_COURSE_PREFIX.test(courseId);
  document.body.classList.toggle('lesson-course-it-10', courseId === 'it-10');
  document.body.classList.toggle('lesson-course-profile', isProfileCourse);
  const lessonDisplayTitle = lesson.title || lessonMeta.title || 'Урок';
  Header.setTitle(lessonDisplayTitle, 'fa-solid fa-file-lines');
  document.title = lessonDisplayTitle;

  const glossary = CourseShell.findLessonGlossary(lesson);
  const glossaryHtml = glossary ? CourseShell.renderLessonGlossary(glossary) : '';

  if (lesson.style === 'article') {
    const { navItems, mainHtml } = CourseArticle.build(lesson);
    const asideHtml = CourseShell.renderLessonNav(courseId, navItems, lessonTitleNum);
    const viewRoot = document.getElementById('view-root')!;
    viewRoot.innerHTML = CourseShell.render(asideHtml, mainHtml, glossaryHtml);
    if (glossary) CourseShell.markSideGlossary(viewRoot, glossary);
    viewRoot.querySelector('.course-main')?.insertAdjacentHTML('beforeend', renderLessonNavTags(course, lessonMeta.id, true));
    CourseArticle.init(lesson);
    CourseShell.init(viewRoot);
    initScrollSpy();
    return;
  }

  const { headerHtml, bodyHtml, navItems } = buildLesson(lesson);
  const asideHtml = CourseShell.renderLessonNav(courseId, navItems, lessonTitleNum);
  const mainHtml = headerHtml + `<div class="lesson-body">${bodyHtml}</div>` + renderLessonNavTags(course, lessonMeta.id);

  const viewRoot = document.getElementById('view-root')!;
  viewRoot.innerHTML = CourseShell.render(asideHtml, mainHtml, glossaryHtml);
  if (glossary) CourseShell.markSideGlossary(viewRoot, glossary);
  initLesson(lesson);
  CourseShell.init(viewRoot);
  initLightbox(viewRoot);
  recoverFailedMediaElements(viewRoot);
  initScrollSpy();
}

function getLessonNumLabel(item: LessonEntry) {
  if (!item) return '';
  if (item.title && (item.title.toLowerCase().includes('преговор'))) {
    return 'Преговор';
  }
  const prefix = 'Урок';
  const match = item.title ? item.title.match(/^(\d+\.\d+)/) : null;
  if (match) return `${prefix} ${match[1]}`;
  const secLessonMatch = item.id ? item.id.match(/^it-\d+-(\d+)-(\d+)$/) : null;
  if (secLessonMatch) {
    return `${prefix} ${secLessonMatch[1]}.${secLessonMatch[2]}`;
  }
  const idMatch = item.id ? item.id.match(/^it-(\d+)-(\d+)$/) : null;
  if (idMatch) {
    const num = Math.max(0, parseInt(idMatch[2], 10) - 1);
    return `${prefix} ${idMatch[1]}.${num}`;
  }
  return `${prefix} ${item.title || ''}`;
}

function escapeHtmlAttr(text: string) {
  return text.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

function shortenLessonNavTitle(rawTitle: string) {
  if (!rawTitle) return '';
  let text = rawTitle.trim();

  const numMatch = text.match(/^(\d+(?:\.\d+)?\.?\s+)(.+)$/);
  const numPrefix = numMatch ? numMatch[1] : '';
  let body = numMatch ? numMatch[2] : text;

  body = body.replace(/^Инструктаж за безопасна работа\.\s+/i, '');

  let suffix = '';
  const suffixRules: Array<[RegExp, string]> = [
    [/\s*\(част първа\)\s*$/i, ' (част 1)'],
    [/\s*\(част втора\)\s*$/i, ' (част 2)'],
    [/\s*\(част трета\)\s*$/i, ' (част 3)'],
    [/\s*\(част четвърта\)\s*$/i, ' (част 4)'],
    [/\s*\(упражнение\)\s*$/i, ' (упр.)'],
    [/\s*-\s*упражнение\s*$/i, ' (упр.)'],
    [/\s*\(преговор\)\s*$/i, ' (преговор)'],
    [/\s*-\s*преговор(?:\s+и\s+систематизиране)?\s*$/i, ' (преговор)'],
    [/\s*\(тест\)\s*$/i, ' (тест)'],
  ];
  for (const [pattern, replacement] of suffixRules) {
    if (pattern.test(body)) {
      body = body.replace(pattern, '').trim();
      suffix = replacement;
      break;
    }
  }

  body = body.replace(/\s*\([^)]*\)/g, '').replace(/\s{2,}/g, ' ').trim();
  body = body.replace(/\s*-\s*основни функционални характеристики/i, '');

  const maxTotal = 44;
  const maxBody = maxTotal - numPrefix.length - suffix.length;
  if (body.length > maxBody && maxBody > 12) {
    const sliced = body.slice(0, maxBody - 1);
    const lastSpace = sliced.lastIndexOf(' ');
    const cut = lastSpace > Math.floor((maxBody - 1) * 0.55) ? sliced.slice(0, lastSpace) : sliced;
    body = cut.replace(/[.,;:\-\s]+$/, '') + '…';
  }

  return `${numPrefix}${body}${suffix}`;
}

// Navigation tags at the end of a lesson pointing to previous and next lessons
function renderLessonNavTags(course: Course, lessonId: string, useTitles = false) {
  const label = (item: LessonEntry) => (useTitles ? shortenLessonNavTitle(item.title || '') : getLessonNumLabel(item));
  const allLessons = (course.sections || []).flatMap(s => s.lessons || []);
  const currentIndex = allLessons.findIndex(l => l.id === lessonId);
  if (currentIndex === -1) return '';

  const prev = allLessons[currentIndex - 1];
  const next = allLessons[currentIndex + 1];

  let prevHtml = '';
  if (prev && prev.lessonPath && !prev.pending) {
    const prevLabel = label(prev);
    const prevFull = escapeHtmlAttr(prev.title || prevLabel);
    prevHtml = `
      <a class="lesson-nav-tag prev-lesson-tag" href="#/lesson/${course.id}/${prev.id}" title="${prevFull}">
        <i class="fas fa-arrow-left lesson-nav-arrow"></i>
        <span class="lesson-nav-title">${prevLabel}</span>
      </a>`;
  }

  let nextHtml = '';
  if (next && next.lessonPath && !next.pending) {
    const nextLabel = label(next);
    const nextFull = escapeHtmlAttr(next.title || nextLabel);
    nextHtml = `
      <a class="lesson-nav-tag next-lesson-tag" href="#/lesson/${course.id}/${next.id}" title="${nextFull}">
        <span class="lesson-nav-title">${nextLabel}</span>
        <i class="fas fa-arrow-right lesson-nav-arrow"></i>
      </a>`;
  }

  if (!prevHtml && !nextHtml) return '';

  return `
    <div class="lesson-nav-wrap">
      <div class="lesson-nav-prev">${prevHtml}</div>
      <div class="lesson-nav-next">${nextHtml}</div>
    </div>`;
}

async function route() {
  const parts = parseHash();
  const viewRoot = document.getElementById('view-root')!;
  const body = document.body;
  const headerRoot = document.getElementById('header-root');
  const sidebarRoot = document.getElementById('sidebar-root')!;
  const footerRoot = document.getElementById('footer-root');

  Portfolio.cleanupPortfolio();
  cleanupBlenderArticle();
  cleanupWorldArticle();
  cleanupPythonGttsArticle();
  cleanupSpriteGearArticle();
  cleanupSynapseLinuxArticle();
  About.cleanupAboutAudio();
  Home.cleanupLanding();
  Glossary.cleanupGlossaryPage?.();

  // Re-render sidebar when switching between portfolio and learning modes
  const newMode = (parts[0] === 'portfolio' || parts[0] === 'experience') ? 'portfolio' : 'learning';
  // Persist mode so standalone /tools/* pages render the same side menu
  Sidebar.setStoredMode(newMode);
  const currentMode = body.classList.contains('portfolio-mode') ? 'portfolio' : 'learning';

  body.classList.remove('about-mode', 'portfolio-mode', 'landing-mode', 'lesson-course-it-10', 'lesson-course-profile');
  if (headerRoot) headerRoot.style.display = '';
  if (sidebarRoot) sidebarRoot.style.display = '';
  if (footerRoot) footerRoot.style.display = '';

  if (newMode !== currentMode) {
    sidebarRoot.innerHTML = Sidebar.render(newMode);
    Sidebar.init();
  }

  viewRoot.innerHTML = '<p class="loading-state">Зареждане…</p>';

  try {
    if (parts.length === 0) {
      // Public landing page
      Header.setTitle('Начало', 'fa-solid fa-house');
      document.title = 'Начало';
      document.body.classList.add('landing-mode');
      const catalog = await getCatalog();
      viewRoot.innerHTML = Home.renderLandingPage(catalog);
      requestAnimationFrame(() => Home.initLandingPage());
    } else if (parts[0] === 'portfolio') {
      // Portfolio access control
      const portfolioHtml = await Portfolio.renderPortfolioPage();
      if (!portfolioHtml) {
        location.hash = '#/about';
        return;
      }
      body.classList.add('portfolio-mode');
      Header.setTitle('Учителско портфолио', 'fa-solid fa-graduation-cap');
      document.title = 'Учителско портфолио';
      viewRoot.innerHTML = portfolioHtml;
      requestAnimationFrame(() => Portfolio.initPortfolioPage());
    } else if (parts[0] === 'about') {
      body.classList.add('about-mode');
      if (headerRoot) headerRoot.style.display = 'none';
      if (sidebarRoot) sidebarRoot.style.display = 'none';
      if (footerRoot) footerRoot.style.display = 'none';
      Header.setTitle('Код за достъп', 'fa-solid fa-lock');
      document.title = 'Код за достъп';
      viewRoot.innerHTML = About.renderAboutPage();
      About.initAboutPage();
      About.initAboutAudio();
    } else if (parts[0] === 'tools') {
      // Redirect to standalone tools dashboard preserving mode
      location.replace(`tools/index.html?mode=${newMode}`);
      return;
    } else if (parts[0]?.toLowerCase() === 'pocketracer') {
      location.replace('tools/pockeTracer/index.html');
      return;
    } else if (parts[0] === 'experience') {
      const experienceHtml = await Experience.renderExperiencePage();
      if (!experienceHtml) {
        location.hash = '#/about';
        return;
      }
      body.classList.add('portfolio-mode');
      Header.setTitle('Професионален опит', 'fa-solid fa-briefcase');
      document.title = 'Професионален опит';
      viewRoot.innerHTML = experienceHtml;
    } else if (parts[0] === 'lesson' && parts[1] && parts[2]) {
      Header.setTitle('Урок', 'fa-solid fa-file-lines');
      document.title = 'Урок';
      await renderLessonView(parts[1], parts[2]);
    } else if (parts[0] === 'course' && parts[1]) {
      const course = await getCourse(parts[1]);
      let courseName = course?.title || 'Курс';
      Header.setTitle(courseName, 'fa-solid fa-book');
      document.title = courseName;
      await renderCourseView(parts[1]);
    } else if (parts[0] === 'subjects') {
      Header.setTitle('Учебни ресурси', 'fa-solid fa-book-open');
      document.title = 'Учебни ресурси';
      viewRoot.innerHTML = Home.renderSubjectsPage();
    } else if (parts[0] === 'dictionary') {
      Header.setTitle('Речник', 'fa-solid fa-book');
      document.title = 'Речник';
      Glossary.cleanupGlossaryPage?.();
      viewRoot.innerHTML = Glossary.renderGlossaryPage();
      requestAnimationFrame(() => Glossary.initGlossaryPage());
    } else if (parts[0] === 'software') {
      Header.setTitle('Софтуер', 'fa-solid fa-code');
      document.title = 'Софтуер';
      viewRoot.innerHTML = Software.renderSoftwarePage();
      requestAnimationFrame(() => Software.initSoftwarePage());
    } else if (parts[0] === 'blog' || parts[0] === 'other' || parts[0] === 'tutorials') {
      const sub = parts[1];
      if (sub === 'blender-blueprints') {
        Header.setTitle('3D модели с Blender и AI', 'fa-solid fa-cubes');
        document.title = '3D модели с Blender и AI';
      } else if (sub === 'mellowfin') {
        Header.setTitle('Пикселни карти и A* с Python и Canvas 2D', 'fa-solid fa-fish');
        document.title = 'Пикселни карти и A* с Python и Canvas 2D';
      } else if (sub === 'world-and-lots') {
        Header.setTitle('3D глобус с Three.js, H3 и WebCrypto', 'fa-solid fa-earth-europe');
        document.title = '3D глобус с Three.js, H3 и WebCrypto';
      } else if (sub === 'python-gtts') {
        Header.setTitle('Модули и ИИ - Текст в говор с gTTS', 'fa-brands fa-python');
        document.title = 'Модули и ИИ - Текст в говор с gTTS';
      } else if (sub === 'sprite-gear-pipeline') {
        Header.setTitle('2D боен двигател и уеб студио с Canvas 2D и Python', 'fa-solid fa-dungeon');
        document.title = '2D боен двигател и уеб студио с Canvas 2D и Python';
      } else if (sub === 'synapse-linux') {
        Header.setTitle('Synapse Linux - Arch дистрибуция', 'fa-brands fa-linux');
        document.title = 'Synapse Linux - Arch дистрибуция';
      } else if (sub === 'stonktrooper') {
        Header.setTitle('Игра с вход и запис', 'fa-solid fa-briefcase');
        document.title = 'Игра с вход и запис';
      } else if (sub === 'nft-generator') {
        Header.setTitle('Генератор на NFT', 'fa-solid fa-cube');
        document.title = 'Генератор на NFT';
      } else if (sub === 'charts' || sub === 'graph-js') {
        Header.setTitle('Диаграми с Chart.js', 'fa-solid fa-chart-line');
        document.title = 'Диаграми с Chart.js';
      } else if (sub === 'firestore-collections' || sub === 'firestore-classroom') {
        Header.setTitle('Firestore колекции', 'fa-solid fa-database');
        document.title = 'Firestore колекции';
      } else {
        Header.setTitle('Блог', 'fa-solid fa-shapes');
        document.title = 'Блог';
      }
      viewRoot.innerHTML = Other.renderOtherPage(sub);
      requestAnimationFrame(() => Other.initOtherPage(sub));
    } else {
      Header.setTitle('Учебни ресурси', 'fa-solid fa-book-open');
      document.title = 'Учебни ресурси';
      viewRoot.innerHTML = Home.renderSubjectsPage();
    }
  } catch (err: any) {
    const errEl = document.createElement('p');
    errEl.className = 'error-state';
    errEl.textContent = `Възникна грешка: ${err && err.message ? err.message : String(err)}`;
    viewRoot.replaceChildren(errEl);
    console.error(err);
  }

  window.scrollTo(0, 0);
  // "#/lesson/<course>/<lesson>/<element id>" opens the lesson at that element
  if (parts[0] === 'lesson' && parts[3] && !pendingView) revealLessonElement(parts[3]);
}

// Opens the accordion items that hide the element and keeps it under the header while the pictures load
function revealLessonElement(id: string) {
  // A quiz inside an accordion has the id of its component followed by "-form"
  const el = document.getElementById(id) || document.getElementById(`${id}-form`);
  if (!el) return;
  const closed: Element[] = [];
  for (let item = el.closest('.accordion-item'); item; item = item.parentElement!.closest('.accordion-item')) {
    if (!item.classList.contains('active')) closed.unshift(item);
  }
  closed.forEach(item => item.querySelector<HTMLElement>('.accordion-header')!.click());
  // A button that opens a task window is clicked, so the link shows the task itself
  el.querySelector<HTMLElement>(':scope > [data-modal-target]')?.click();

  keepScrolled(() => window.scrollTo(0, el.getBoundingClientRect().top + window.scrollY - 80));
}

// Repeats the scrolling while the page changes its height, for example when pictures arrive
function keepScrolled(scroll: () => void) {
  const observer = new ResizeObserver(scroll);
  const events = ['wheel', 'touchstart', 'pointerdown', 'keydown', 'hashchange'];
  // The first action of the visitor ends the automatic scrolling, and so does the time limit
  const stop = () => {
    observer.disconnect();
    clearTimeout(timer);
    events.forEach(name => window.removeEventListener(name, stop));
  };
  const timer = setTimeout(stop, 5000);
  events.forEach(name => window.addEventListener(name, stop, { passive: true }));
  observer.observe(document.getElementById('view-root')!);
}

function accordionItems() {
  return Array.from(document.querySelectorAll('#view-root .accordion-item'));
}

function saveView() {
  // The element under the header, in the middle of the content column
  const column = document.querySelector('#view-root .course-main') || document.getElementById('view-root')!;
  const box = column.getBoundingClientRect();
  const el = document.elementFromPoint(box.left + box.width / 2, 120)?.closest('#view-root [id]');
  const view: SavedView = {
    hash: location.hash,
    open: accordionItems().map(item => item.classList.contains('active')),
    id: el?.id || '',
    top: el?.getBoundingClientRect().top || 0,
    y: window.scrollY
  };
  try { sessionStorage.setItem(VIEW_KEY, JSON.stringify(view)); } catch (err) {}
}

// The first load of the same address in this tab returns to the saved place
function readSavedView(): SavedView | null {
  try {
    const view = JSON.parse(sessionStorage.getItem(VIEW_KEY) || 'null') as SavedView | null;
    return view && view.hash === location.hash ? view : null;
  } catch (err) {
    return null;
  }
}

function restoreView() {
  const view = pendingView;
  pendingView = null;
  if (!view) return;
  accordionItems().forEach((item, i) => {
    if (i < view.open.length && view.open[i] !== item.classList.contains('active')) {
      item.querySelector<HTMLElement>('.accordion-header')?.click();
    }
  });
  keepScrolled(() => {
    const el = view.id ? document.getElementById(view.id) : null;
    window.scrollTo({ top: el ? el.getBoundingClientRect().top + window.scrollY - view.top : view.y, behavior: 'instant' });
  });
}

// A link to a part of the page scrolls there and leaves the address of the page as it is
document.addEventListener('click', event => {
  const link = (event.target as Element).closest?.('a[href^="#"]:not([href^="#/"])');
  const id = link?.getAttribute('href')?.slice(1);
  const target = id ? document.getElementById(id) : null;
  if (!target || !target.closest('#view-root') || event.defaultPrevented) return;
  event.preventDefault();
  target.scrollIntoView();
});

// Mount chrome components and start router
document.getElementById('header-root')!.innerHTML = Header.render();
const initialMode = Sidebar.getStoredMode()
  || (location.hash.startsWith('#/portfolio') || location.hash.startsWith('#/experience') ? 'portfolio' : 'learning');
document.getElementById('sidebar-root')!.innerHTML = Sidebar.render(initialMode);
document.getElementById('footer-root')!.innerHTML = Footer.render();
Header.init();
Sidebar.init();

// Route app paths on hashchange
window.addEventListener('hashchange', () => {
  const h = location.hash;
  if (h === '' || h === '#' || h.startsWith('#/')) route();
});
Sidebar.setStoredMode(initialMode);
history.scrollRestoration = 'manual';
window.addEventListener('pagehide', saveView);
pendingView = readSavedView();
route().then(restoreView);
