// Math Map interactive SPA (NotebookLM-style left-to-right symmetrical tree, historical timeline, KaTeX)
import { BRANCHES, LESSONS } from './content/manifest.js';
import {
  buildBreadcrumbs,
  buildTree,
  collectTimelineEvents,
  computeFitTransform,
  computeInitialExpandedPaths,
  computeZoomAtPoint,
  countDirectBranches,
  countLessons,
  findNodeByPath,
  flattenTree,
  getAncestorPaths,
  getDeepestVisibleAncestor,
  getNextLesson,
  getParentPath,
  getPrevLesson,
  normalizePath,
} from './core/tree.js';
import { renderProofDiagram } from './core/proof-diagrams.js';
import { hasStepProofDiagram, renderProofStepDiagram } from './core/proof-steps.js';
import { renderExampleVisual, renderExerciseSolutionVisual } from './core/solution-diagrams.js';
import { bindExtraInteractiveLab, renderExtraInteractiveMarkup } from './core/math-labs.js';
import { buildStructuredBlocks, splitIntoSentences, tokenizeMathText } from './core/format-math.js';
import { buildSearchIndex, searchMathIndex } from './core/search.js';
import { bindVisualizationStage, renderVisualizationMarkup } from './core/visual-registry.js';

const LANG_KEY = 'mathgraph-lang';
const rootNode = buildTree(BRANCHES, LESSONS);
const allNodes = flattenTree(rootNode);
const searchIndex = buildSearchIndex(allNodes, LESSONS);

let currentLang = readSavedLang();
let resizeObserver = null;
let pinnedTimelinePath = null;
let hoveredPath = null;
let activeMapNode = null;
let expandedPaths = new Set();
let mapTransform = { scale: 1, x: 0, y: 0 };
let mapCleanup = null;
let labCleanup = null;
let vizCleanup = null;
let proofCleanup = null;
let pendingSectionId = null;

const UI = {
  bg: {
    appTitle: 'Математическа карта',
    backUp: 'Назад',
    searchPlaceholder: 'Търси тема, понятие, урок...',
    searchEmpty: 'Няма намерени резултати.',
    searchKinds: {
      branch: 'Дял',
      lesson: 'Урок',
      theorem: 'Теорема',
      lemma: 'Лема',
      concept: 'Понятие',
      property: 'Свойство',
    },
    legendTitle: 'Карта',
    rootLabel: 'Начало',
    branchLabel: 'Дял',
    lessonLabel: 'Урок',
    sectionsWord: (n) => (n === 1 ? '1 раздел' : `${n} раздела`),
    lessonsWord: (n) => (n === 1 ? '1 урок' : `${n} урока`),
    expandBranch: 'Разгъни',
    collapseBranch: 'Свий',
    focusBranch: 'Отвори само този дял',
    zoomIn: 'Увеличи мащаба',
    zoomOut: 'Намали мащаба',
    fitView: 'Помести',
    expandAll: 'Разгъни всички',
    collapseAll: 'Компактен изглед',
    canvasControlsAria: 'Управление на картата',
    timelineAria: 'Хронология',
    timelinePrev: 'Предишно събитие',
    timelineNext: 'Следващо събитие',
    timelineClear: 'Изчисти избора',
    openLesson: 'Отвори урока',
    history: 'История',
    wikiSource: 'Източник: Wikipedia',
    prerequisites: 'Какво ти трябва преди това',
    noPrereq: 'Няма. Това е начално понятие.',
    notation: 'Означения в урока',
    notationLead: 'Преди да преминем към теорията, тук са всички знаци и символи, които използваме в урока.',
    axioms: 'Основни правила и дефиниции',
    theorem: 'Теорема',
    visualization: 'Визуализация',
    proof: 'Доказателство',
    keyProperties: 'Основни свойства',
    examples: 'Примери',
    practice: 'Практика',
    exercises: 'Задачи',
    solution: 'Виж решението',
    whatOpens: 'Към какво води',
    noNext: 'Очаква следващи уроци в картата.',
    tallyAdd: '+ 1',
    tallySub: '- 1',
    tallyReset: '0',
    tallyObjects: 'Камъчета ($A$)',
    tallyNotches: 'Резки върху кост ($B$)',
    tallyEmpty: 'Няма елементи',
    tallyNote: (n) => {
      if (n === 0) return 'Групата е празна. Натисни $+ 1$, за да добавиш първото камъче и неговата резка.';
      if (n === 1) return '$1$ камъче отговаря точно на $1$ резка.';
      const bundles = Math.floor(n / 5);
      const rem = n % 5;
      if (bundles === 0) return `$${n}$ камъчета отговарят на $${n}$ резки.`;
      const grpWord = bundles === 1 ? 'пълна група' : 'пълни групи';
      return rem === 0
        ? `$${n}$ камъчета образуват точно $${bundles}$ ${grpWord} по $5$ резки.`
        : `$${n}$ камъчета образуват $${bundles}$ ${grpWord} по $5$ резки и още $${rem}$.`;
    },
    pvHundreds: 'Стотици',
    pvTens: 'Десетици',
    pvOnes: 'Единици',
    pvInc: 'Увеличи',
    pvDec: 'Намали',
    pvNote: (h, tens, o) => {
      const num = h * 100 + tens * 10 + o;
      if (num === 0) return 'Всички позиции са празни, затова стойността е точно $0$.';
      if (h > 0 && tens === 0 && o > 0) {
        return `Нулата пази мястото на десетиците. Без нея бихме прочели $${h}${o}$ вместо $${num}$.`;
      }
      if (h > 0 && tens === 0 && o === 0) {
        return `Нулите пазят местата на десетиците и единиците, за да остане $${h}$ на позицията на стотиците.`;
      }
      if (o === 0 && num > 0) {
        return `Нулата при единиците показва, че няма отделни бройки, и държи предните цифри на точните им места.`;
      }
      if (h === 0) {
        return `Стотиците са $0$, затова записваме числото накратко като $${num}$.`;
      }
      return `Сборът от трите позиции е $${h * 100} + ${tens * 10} + ${o} = ${num}$.`;
    },
    peanoAdd: '+ S(n)',
    peanoSub: '- 1',
    peanoReset: '0',
    peanoNote: (n) =>
      n === 0
        ? 'Началното число е $0$. Натисни $+ S(n)$, за да направиш първата стъпка.'
        : n === 1
          ? 'Числото $1$ се получава с $1$ стъпка от $0$.'
          : `Числото $${n}$ се получава след $${n}$ последователни стъпки от $0$.`,
    divPresetsLabel: 'Примери:',
    divZero: '$b = 0$ (делението на нула не е позволено)',
    divYes: 'Дели се точно без остатък',
    divNo: 'Има остатък',
    divVisualNote: (q, r, b) =>
      r === 0
        ? `$${q}$ пълни групи по $${b}$`
        : `$${q}$ пълни групи по $${b}$ и остатък $${r}$`,
    matrixPrev: 'Назад',
    matrixNext: 'Следваща стъпка',
    matrixReset: 'Отначало',
    mediaExpand: 'Отвори в прозорец',
    mediaClose: 'Затвори',
    mediaZoomIn: 'Увеличи',
    mediaZoomOut: 'Нормален размер',
    nextLessonLabel: 'Следващ урок',
    proofStepOf: (cur, total) => `Стъпка ${cur} от ${total}`,
    proofAllSteps: 'Цялата схема',
    proofPrevStep: 'Предишна стъпка',
    proofNextStep: 'Следваща стъпка',
    proofStepBtnAria: (n) => `Покажи чертежа за стъпка ${n}`,
    lessonNumberOf: (idx, total) => `Урок ${idx} от ${total}`,
  },
  en: {
    appTitle: 'Math Map',
    backUp: 'Back',
    searchPlaceholder: 'Search topic, concept, lesson...',
    searchEmpty: 'No matching results.',
    searchKinds: {
      branch: 'Branch',
      lesson: 'Lesson',
      theorem: 'Theorem',
      lemma: 'Lemma',
      concept: 'Concept',
      property: 'Property',
    },
    legendTitle: 'Map key',
    rootLabel: 'Focus',
    branchLabel: 'Branch',
    lessonLabel: 'Lesson',
    sectionsWord: (n) => (n === 1 ? '1 section' : `${n} sections`),
    lessonsWord: (n) => (n === 1 ? '1 lesson' : `${n} lessons`),
    expandBranch: 'Expand',
    collapseBranch: 'Collapse',
    focusBranch: 'Focus this branch',
    zoomIn: 'Zoom in',
    zoomOut: 'Zoom out',
    fitView: 'Fit',
    expandAll: 'Expand all',
    collapseAll: 'Compact view',
    canvasControlsAria: 'Map view controls',
    timelineAria: 'Chronology',
    timelinePrev: 'Previous milestone',
    timelineNext: 'Next milestone',
    timelineClear: 'Clear selection',
    openLesson: 'Open lesson',
    history: 'History',
    wikiSource: 'Source: Wikipedia',
    prerequisites: 'Helpful Background',
    noPrereq: 'None. This is a starting concept.',
    notation: 'Symbols used in this lesson',
    notationLead: 'Before diving into the theory, here is how to read every mathematical symbol used in this lesson.',
    axioms: 'Core rules and definitions',
    theorem: 'Theorem',
    visualization: 'Visualization',
    proof: 'Proof',
    keyProperties: 'Key properties',
    examples: 'Examples',
    practice: 'Practice',
    exercises: 'Exercises',
    solution: 'Show solution',
    whatOpens: 'Where It Leads',
    noNext: 'More connected lessons coming soon.',
    tallyAdd: '+ 1',
    tallySub: '- 1',
    tallyReset: '0',
    tallyObjects: 'Pebbles ($A$)',
    tallyNotches: 'Bone notches ($B$)',
    tallyEmpty: 'No items yet',
    tallyNote: (n) => {
      if (n === 0) return 'The group is empty. Click $+ 1$ to add the first pebble and its matching notch.';
      if (n === 1) return '$1$ pebble matches $1$ exact notch.';
      const bundles = Math.floor(n / 5);
      const rem = n % 5;
      if (bundles === 0) return `$${n}$ pebbles match $${n}$ exact notches.`;
      const grpWord = bundles === 1 ? 'full bundle' : 'full bundles';
      return rem === 0
        ? `$${n}$ pebbles form $${bundles}$ ${grpWord} of $5$ notches.`
        : `$${n}$ pebbles form $${bundles}$ ${grpWord} of $5$ notches plus $${rem}$ more.`;
    },
    pvHundreds: 'Hundreds',
    pvTens: 'Tens',
    pvOnes: 'Ones',
    pvInc: 'Increase',
    pvDec: 'Decrease',
    pvNote: (h, tens, o) => {
      const num = h * 100 + tens * 10 + o;
      if (num === 0) return 'Every column is empty, so the value is exactly $0$.';
      if (h > 0 && tens === 0 && o > 0) {
        return `Zero holds the tens place. Without it, the digits would read $${h}${o}$ instead of $${num}$.`;
      }
      if (h > 0 && tens === 0 && o === 0) {
        return `The zeros hold the tens and ones places so $${h}$ stays in the hundreds column.`;
      }
      if (o === 0 && num > 0) {
        return `The final zero shows there are no single ones and keeps the earlier digits in place.`;
      }
      if (h === 0) {
        return `With $0$ in the hundreds place, the number simplifies to $${num}$.`;
      }
      return `Adding all three places gives $${h * 100} + ${tens * 10} + ${o} = ${num}$.`;
    },
    peanoAdd: '+ S(n)',
    peanoSub: '- 1',
    peanoReset: '0',
    peanoNote: (n) =>
      n === 0
        ? 'You start at $0$. Click $+ S(n)$ to take the first step forward.'
        : n === 1
          ? 'The number $1$ is reached in $1$ step from $0$.'
          : `The number $${n}$ is reached after $${n}$ steps forward from $0$.`,
    divPresetsLabel: 'Examples:',
    divZero: '$b = 0$ (division by zero is not allowed)',
    divYes: 'Divides evenly',
    divNo: 'Leaves a remainder',
    divVisualNote: (q, r, b) =>
      r === 0
        ? `$${q}$ full groups of $${b}$`
        : `$${q}$ full groups of $${b}$ and remainder $${r}$`,
    matrixPrev: 'Back',
    matrixNext: 'Next step',
    matrixReset: 'Reset',
    mediaExpand: 'Open in window',
    mediaClose: 'Close',
    mediaZoomIn: 'Zoom in',
    mediaZoomOut: 'Reset zoom',
    nextLessonLabel: 'Next lesson',
    proofStepOf: (cur, total) => `Step ${cur} of ${total}`,
    proofAllSteps: 'Full diagram',
    proofPrevStep: 'Previous step',
    proofNextStep: 'Next step',
    proofStepBtnAria: (n) => `Show diagram for step ${n}`,
    lessonNumberOf: (idx, total) => `Lesson ${idx} of ${total}`,
  },
};

function readSavedLang() {
  try {
    return localStorage.getItem(LANG_KEY) === 'en' ? 'en' : 'bg';
  } catch {
    return 'bg';
  }
}

function setLang(lang) {
  currentLang = lang === 'en' ? 'en' : 'bg';
  document.documentElement.setAttribute('data-lang', currentLang);
  document.documentElement.setAttribute('lang', currentLang);
  try {
    localStorage.setItem(LANG_KEY, currentLang);
  } catch {}
  renderCurrentRoute();
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function renderLatexExpr(expr, displayMode) {
  const k = window.katex;
  if (k && typeof k.renderToString === 'function') {
    try {
      return k.renderToString(expr.trim(), { displayMode, throwOnError: false });
    } catch {
      return `<code>${escapeHtml(expr.trim())}</code>`;
    }
  }
  return `<code>${escapeHtml(expr.trim())}</code>`;
}

function renderMathTokens(raw) {
  const tokens = tokenizeMathText(raw);
  return tokens
    .map((tok) => {
      if (tok.kind === 'text') {
        return escapeHtml(tok.value);
      }
      if (tok.kind === 'display') {
        return renderLatexExpr(tok.expr, true);
      }
      const isMatrix = /\\begin\{/.test(tok.expr);
      const rendered = `<span class="mm-math-inline${isMatrix ? ' is-matrix' : ''}">${renderLatexExpr(tok.expr, false)}</span>`;
      const punct = tok.trailingPunct ? escapeHtml(tok.trailingPunct) : '';
      if (!isMatrix && tok.expr.length <= 64) {
        return `<span class="mm-math-nowrap">${rendered}${punct}</span>`;
      }
      return `${rendered}${punct}`;
    })
    .join('');
}

function findClosingOutsideMath(text, startIdx, token) {
  let j = startIdx;
  let innerMath = false;
  let innerDisplay = false;
  while (j < text.length) {
    if (text[j] === '$' && text[j - 1] !== '\\') {
      if (!innerMath) {
        if (text[j + 1] === '$') {
          innerMath = true;
          innerDisplay = true;
          j += 2;
          continue;
        }
        innerMath = true;
        innerDisplay = false;
        j += 1;
        continue;
      }
      if (innerDisplay && text[j + 1] === '$') {
        innerMath = false;
        innerDisplay = false;
        j += 2;
        continue;
      }
      if (!innerDisplay) {
        innerMath = false;
        j += 1;
        continue;
      }
    }
    if (!innerMath && text.startsWith(token, j)) {
      return j;
    }
    j += 1;
  }
  return -1;
}

function renderMath(raw) {
  const text = String(raw || '');
  if (!text.includes('**') && !text.includes('[[')) {
    return renderMathTokens(text);
  }
  // Parse **...** bold spans and [[lesson-path|label]] cross-links outside $...$ / $$...$$ math
  let out = '';
  let i = 0;
  let plainStart = 0;
  let inMath = false;
  let isDisplay = false;

  while (i < text.length) {
    const ch = text[i];
    if (ch === '$' && text[i - 1] !== '\\') {
      if (!inMath) {
        if (text[i + 1] === '$') {
          inMath = true;
          isDisplay = true;
          i += 2;
          continue;
        }
        inMath = true;
        isDisplay = false;
        i += 1;
        continue;
      }
      if (isDisplay && text[i + 1] === '$') {
        inMath = false;
        isDisplay = false;
        i += 2;
        continue;
      }
      if (!isDisplay) {
        inMath = false;
        i += 1;
        continue;
      }
    }

    if (!inMath && ch === '*' && text[i + 1] === '*') {
      const closeIdx = findClosingOutsideMath(text, i + 2, '**');
      if (closeIdx > i + 2) {
        if (i > plainStart) {
          out += renderMathTokens(text.slice(plainStart, i));
        }
        const inner = text.slice(i + 2, closeIdx);
        out += `<strong class="mm-key">${renderMath(inner)}</strong>`;
        i = closeIdx + 2;
        plainStart = i;
        continue;
      }
    }

    if (!inMath && ch === '[' && text[i + 1] === '[') {
      const closeIdx = findClosingOutsideMath(text, i + 2, ']]');
      if (closeIdx > i + 2) {
        const inner = text.slice(i + 2, closeIdx);
        const sepIdx = inner.indexOf('|');
        if (sepIdx > 0) {
          const refPath = normalizePath(inner.slice(0, sepIdx).trim());
          const refLabel = inner.slice(sepIdx + 1);
          if (i > plainStart) {
            out += renderMathTokens(text.slice(plainStart, i));
          }
          out += `<a href="#${escapeHtml(refPath)}" class="mm-inline-ref">${renderMath(refLabel)}</a>`;
          i = closeIdx + 2;
          plainStart = i;
          continue;
        }
      }
    }

    i += 1;
  }

  if (plainStart < text.length) {
    out += renderMathTokens(text.slice(plainStart));
  }
  return out;
}

function renderStructuredProse(raw) {
  const blocks = buildStructuredBlocks(raw);
  if (blocks.length === 0) return '';
  return `<div class="mm-rich-prose">${blocks
    .map((block) =>
      block.kind === 'display'
        ? `<div class="mm-eq-block">${renderLatexExpr(block.expr, true)}</div>`
        : `<p class="mm-rich-line">${renderMath(block.text)}</p>`
    )
    .join('')}</div>`;
}

function renderLabNote(raw) {
  const lines = splitIntoSentences(raw);
  if (lines.length === 0) return '';
  return lines.map((line) => `<p class="mm-note-row">${renderMath(line)}</p>`).join('');
}

function t() {
  return UI[currentLang];
}

function titleOf(node) {
  return node.title[currentLang] || node.title.bg;
}

function currentPathFromHash() {
  const clean = normalizePath(location.hash);
  return clean || 'mathematics';
}

function navigateTo(nodePath) {
  const clean = normalizePath(nodePath) || 'mathematics';
  const targetHash = `#${clean}`;
  if (location.hash === targetHash) {
    renderCurrentRoute();
  } else {
    location.hash = targetHash;
  }
}

function renderTopbar(node) {
  const ui = t();
  const crumbs = buildBreadcrumbs(rootNode, node.path);
  const parentPath = getParentPath(node.path);

  const crumbHtml = crumbs
    .map((c, idx) => {
      const isLast = idx === crumbs.length - 1;
      const sep = idx > 0 ? `<span class="mm-crumb-sep" aria-hidden="true">/</span>` : '';
      const numPrefix = Number.isFinite(c.lessonIndex)
        ? `<span class="mm-crumb-num">${c.lessonIndex}.</span> `
        : '';
      return `${sep}<a href="#${c.path}" class="mm-crumb ${isLast ? 'current' : ''}">${numPrefix}${escapeHtml(c.title[currentLang])}</a>`;
    })
    .join('');

  return `
    <header class="mm-topbar">
      <div class="mm-topbar-left">
        ${
          parentPath
            ? `<a href="#${parentPath}" class="mm-back-btn" aria-label="${escapeHtml(ui.backUp)}">
                <svg class="mm-back-icon" width="15" height="15" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                  <path d="M10.5 3.5L6 8L10.5 12.5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>
                </svg>
                <span>${escapeHtml(ui.backUp)}</span>
              </a>`
            : ''
        }
        <nav class="mm-breadcrumbs" aria-label="Breadcrumb">${crumbHtml}</nav>
      </div>
      <div class="mm-topbar-right">
        <div class="mm-search-wrap">
          <input type="search" id="mm-search" class="mm-search-input" placeholder="${escapeHtml(ui.searchPlaceholder)}" aria-label="${escapeHtml(ui.searchPlaceholder)}" autocomplete="off" />
          <div id="mm-search-results" class="mm-search-results" role="listbox"></div>
        </div>
        <div class="mm-lang-switch" role="group" aria-label="Language">
          <button type="button" class="mm-lang-btn ${currentLang === 'bg' ? 'active' : ''}" data-set-lang="bg">BG</button>
          <button type="button" class="mm-lang-btn ${currentLang === 'en' ? 'active' : ''}" data-set-lang="en">EN</button>
        </div>
      </div>
    </header>
  `;
}

function formatBranchMeta(node, ui) {
  const branches = countDirectBranches(node);
  const lessons = countLessons(node);
  if (branches > 0) {
    return `${ui.sectionsWord(branches)} · ${ui.lessonsWord(lessons)}`;
  }
  return ui.lessonsWord(lessons);
}

// Recursively render the progressive left-to-right tree below the focused node
function renderSubtree(node, depth, parentId, rootParentHref) {
  const ui = t();
  const nodeId = `mm-n-${node.path.replace(/[^a-z0-9]/gi, '_')}`;
  const isRoot = depth === 0;
  const isLesson = node.type === 'lesson';
  const hasChildren = Array.isArray(node.children) && node.children.length > 0;
  const isExpanded = isRoot || (hasChildren && expandedPaths.has(node.path));

  let cls = 'mm-node';
  if (isRoot) cls += ' root-node';
  else if (isLesson) cls += ' lesson-node';
  else if (depth === 1) cls += ' branch-node';
  else cls += ' subbranch-node';

  if (!isRoot && !isLesson) {
    cls += isExpanded ? ' is-expanded' : ' is-collapsed';
  }

  let cardHtml = '';
  if (isRoot) {
    const tag = rootParentHref ? 'a' : 'div';
    const hrefAttr = rootParentHref ? ` href="#${rootParentHref}"` : '';
    cardHtml = `
      <${tag}${hrefAttr}
        class="${cls}"
        id="${nodeId}"
        data-node-id="${nodeId}"
        data-node-path="${node.path}"
        data-node-type="${node.type}"
        data-parent-id=""
        data-depth="0"
        data-stop-stage
      >
        <span class="mm-node-body">
          <span class="mm-node-title">${escapeHtml(titleOf(node))}</span>
        </span>
      </${tag}>
    `;
  } else if (isLesson) {
    const lessonNumHtml = Number.isFinite(node.lessonIndex)
      ? `<span class="mm-node-index">${node.lessonIndex}.</span>`
      : '';
    cardHtml = `
      <a
        href="#${node.path}"
        class="${cls}"
        id="${nodeId}"
        data-node-id="${nodeId}"
        data-node-path="${node.path}"
        data-node-type="lesson"
        data-lesson-index="${node.lessonIndex ?? ''}"
        data-parent-id="${parentId || ''}"
        data-depth="${depth}"
        data-stop-stage
      >
        ${lessonNumHtml}
        <span class="mm-node-body">
          <span class="mm-node-title">${escapeHtml(titleOf(node))}</span>
        </span>
      </a>
    `;
  } else {
    const toggleActionLabel = `${isExpanded ? ui.collapseBranch : ui.expandBranch}: ${titleOf(node)}`;
    const metaText = formatBranchMeta(node, ui);
    cardHtml = `
      <button
        type="button"
        class="${cls}"
        id="${nodeId}"
        data-node-id="${nodeId}"
        data-node-path="${node.path}"
        data-node-type="branch"
        data-parent-id="${parentId || ''}"
        data-depth="${depth}"
        data-toggle-branch="${node.path}"
        aria-expanded="${isExpanded ? 'true' : 'false'}"
        aria-label="${escapeHtml(toggleActionLabel)}"
        data-stop-stage
      >
        <span class="mm-node-body">
          <span class="mm-node-title">${escapeHtml(titleOf(node))}</span>
          <span class="mm-node-meta">${escapeHtml(metaText)}</span>
        </span>
        <span class="mm-node-toggle-icon" aria-hidden="true">${isExpanded ? '&minus;' : '+'}</span>
      </button>
    `;
  }

  const childrenHtml =
    isExpanded && hasChildren
      ? `<div class="mm-subtree-children">
          ${node.children.map((ch) => renderSubtree(ch, depth + 1, nodeId, rootParentHref)).join('')}
        </div>`
      : '';

  return `
    <div class="mm-subtree" data-depth="${depth}">
      ${cardHtml}
      ${childrenHtml}
    </div>
  `;
}

function renderTimelineDock(events) {
  const ui = t();
  if (!events || events.length === 0) return '';

  const itemsHtml = events
    .map((ev, idx) => {
      const fig = ev.figure?.[currentLang] || '';
      return `
        <button
          type="button"
          class="mm-tl-item"
          data-tl-path="${ev.path}"
          data-tl-index="${idx}"
          aria-pressed="false"
        >
          <span class="mm-tl-dot" aria-hidden="true"></span>
          <span class="mm-tl-card">
            <span class="mm-tl-year">${escapeHtml(ev.yearLabel[currentLang])}</span>
            <span class="mm-tl-title">${escapeHtml(ev.title[currentLang])}</span>
            ${fig ? `<span class="mm-tl-figure">${escapeHtml(fig)}</span>` : ''}
          </span>
        </button>
      `;
    })
    .join('');

  return `
    <section class="mm-timeline-dock" aria-label="${escapeHtml(ui.timelineAria)}" data-stop-stage>
      <div class="mm-timeline-nav">
        <button type="button" class="mm-tl-arrow-btn" id="mm-tl-prev" aria-label="${escapeHtml(ui.timelinePrev)}">
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
            <path d="M10 3.5L5.5 8L10 12.5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
        </button>

        <div class="mm-timeline-rail-wrap" id="mm-timeline-rail-wrap">
          <div class="mm-timeline-rail-inner">
            <div class="mm-timeline-track" aria-hidden="true"></div>
            <div class="mm-timeline-items" id="mm-timeline-items">
              ${itemsHtml}
            </div>
          </div>
        </div>

        <button type="button" class="mm-tl-arrow-btn" id="mm-tl-next" aria-label="${escapeHtml(ui.timelineNext)}">
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
            <path d="M6 3.5L10.5 8L6 12.5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
        </button>
      </div>
    </section>
  `;
}

function renderMindMap(node) {
  const ui = t();
  activeMapNode = node;
  expandedPaths = computeInitialExpandedPaths(node);
  const parentPath = getParentPath(node.path);
  const events = collectTimelineEvents(rootNode);

  return `
    <div class="mm-workspace">
      <section class="mm-stage" id="mm-stage" data-parent-path="${parentPath || ''}">
        <div class="mm-tree-viewport" id="mm-tree-viewport">
          <div class="mm-tree-canvas" id="mm-tree-canvas">
            <svg class="mm-svg" id="mm-svg" aria-hidden="true"></svg>
            <div class="mm-tree-root-slot" id="mm-tree-root-slot">
              ${renderSubtree(node, 0, '', parentPath)}
            </div>
          </div>
        </div>

        <aside class="mm-map-legend" aria-label="${escapeHtml(ui.legendTitle)}" data-stop-stage>
          <div class="mm-legend-heading">${escapeHtml(ui.legendTitle)}</div>
          <div class="mm-legend-rows">
            <span class="mm-legend-item"><span class="mm-legend-swatch root"></span>${escapeHtml(ui.rootLabel)}</span>
            <span class="mm-legend-item"><span class="mm-legend-swatch branch"></span>${escapeHtml(ui.branchLabel)}</span>
            <span class="mm-legend-item"><span class="mm-legend-swatch lesson"></span>${escapeHtml(ui.lessonLabel)}</span>
          </div>
        </aside>
      </section>

      ${renderTimelineDock(events)}
    </div>
  `;
}

function applyCanvasTransform({ animate = false } = {}) {
  const canvas = document.getElementById('mm-tree-canvas');
  if (!canvas) return;
  canvas.classList.toggle('is-animating', animate);
  canvas.style.transform = `translate3d(${mapTransform.x}px, ${mapTransform.y}px, 0) scale(${mapTransform.scale})`;
}

function fitTreeToViewport({ animate = false } = {}) {
  const viewport = document.getElementById('mm-tree-viewport');
  const canvas = document.getElementById('mm-tree-canvas');
  if (!viewport || !canvas) return;

  const vw = viewport.clientWidth;
  const vh = viewport.clientHeight;
  const cw = canvas.offsetWidth;
  const ch = canvas.offsetHeight;
  if (vw <= 0 || vh <= 0 || cw <= 0 || ch <= 0) return;

  const padX = vw < 680 ? 20 : 48;
  const padBottom = vw < 680 ? 84 : 76;
  mapTransform = computeFitTransform(vw, vh, cw, ch, { padX, padTop: 28, padBottom });
  applyCanvasTransform({ animate });
}

// NotebookLM-style smooth horizontal cubic Bezier connectors (zoom-invariant)
function drawMindMapConnectors() {
  const canvas = document.getElementById('mm-tree-canvas');
  const svg = document.getElementById('mm-svg');
  if (!canvas || !svg) return;

  const cRect = canvas.getBoundingClientRect();
  const baseW = canvas.offsetWidth;
  const baseH = canvas.offsetHeight;
  if (cRect.width === 0 || cRect.height === 0 || baseW === 0 || baseH === 0) return;

  const scaleX = cRect.width / baseW;
  const scaleY = cRect.height / baseH;

  const nodesById = new Map();
  const allEls = canvas.querySelectorAll('[data-node-id]');
  allEls.forEach((el) => {
    nodesById.set(el.getAttribute('data-node-id'), el);
  });

  const parts = [];
  allEls.forEach((childEl) => {
    const parentId = childEl.getAttribute('data-parent-id');
    if (!parentId) return;
    const parentEl = nodesById.get(parentId);
    if (!parentEl) return;

    const pRect = parentEl.getBoundingClientRect();
    const chRect = childEl.getBoundingClientRect();
    const childPath = childEl.getAttribute('data-node-path') || '';
    const parentPath = parentEl.getAttribute('data-node-path') || '';

    const startX = (pRect.right - cRect.left) / scaleX;
    const startY = (pRect.top - cRect.top + pRect.height / 2) / scaleY;
    const endX = (chRect.left - cRect.left) / scaleX;
    const endY = (chRect.top - cRect.top + chRect.height / 2) / scaleY;

    const span = Math.max(24, endX - startX);
    const c1x = startX + span * 0.52;
    const c2x = endX - span * 0.52;

    parts.push(
      `<g class="mm-edge" data-edge-child="${escapeHtml(childPath)}" data-edge-parent="${escapeHtml(parentPath)}">` +
        `<path d="M ${startX.toFixed(1)} ${startY.toFixed(1)} C ${c1x.toFixed(1)} ${startY.toFixed(1)}, ${c2x.toFixed(1)} ${endY.toFixed(1)}, ${endX.toFixed(1)} ${endY.toFixed(1)}" />` +
        `<circle class="mm-edge-anchor" cx="${startX.toFixed(1)}" cy="${startY.toFixed(1)}" r="2.6" />` +
        `<circle class="mm-edge-anchor" cx="${endX.toFixed(1)}" cy="${endY.toFixed(1)}" r="2.6" />` +
      `</g>`
    );
  });

  svg.setAttribute('viewBox', `0 0 ${baseW} ${baseH}`);
  svg.innerHTML = parts.join('');
  applyHighlightState();
}

function applyHighlightState() {
  const activePath = hoveredPath || pinnedTimelinePath;
  const canvas = document.getElementById('mm-tree-canvas');
  const tlItems = document.querySelectorAll('.mm-tl-item');

  if (canvas) {
    const visiblePaths = new Set();
    canvas.querySelectorAll('[data-node-path]').forEach((el) => {
      const p = el.getAttribute('data-node-path');
      if (p) visiblePaths.add(p);
    });

    const visibleTarget = activePath ? getDeepestVisibleAncestor(activePath, visiblePaths) : null;
    const ancestorSet = visibleTarget ? new Set(getAncestorPaths(visibleTarget)) : null;

    canvas.classList.toggle('has-highlight', Boolean(visibleTarget));
    canvas.querySelectorAll('[data-node-path]').forEach((el) => {
      const p = el.getAttribute('data-node-path');
      const isTarget = visibleTarget === p;
      const isAncestor = Boolean(ancestorSet && ancestorSet.has(p));
      el.classList.toggle('is-highlighted', isAncestor);
      el.classList.toggle('is-target', isTarget);
    });

    canvas.querySelectorAll('.mm-edge').forEach((edge) => {
      const childP = edge.getAttribute('data-edge-child');
      const isOnPath = Boolean(ancestorSet && ancestorSet.has(childP));
      edge.classList.toggle('is-highlighted', isOnPath);
    });
  }

  tlItems.forEach((btn) => {
    const p = btn.getAttribute('data-tl-path');
    const isSelected = activePath === p;
    btn.classList.toggle('is-active', isSelected);
    btn.setAttribute('aria-pressed', pinnedTimelinePath === p ? 'true' : 'false');
  });
}

function bindMindMapAndTimeline(node) {
  const events = collectTimelineEvents(rootNode);
  const validPaths = new Set(events.map((e) => e.path));
  if (pinnedTimelinePath && !validPaths.has(pinnedTimelinePath)) {
    pinnedTimelinePath = null;
  }
  hoveredPath = null;

  const viewport = document.getElementById('mm-tree-viewport');
  const canvas = document.getElementById('mm-tree-canvas');
  const rootSlot = document.getElementById('mm-tree-root-slot');
  const parentPath = getParentPath(node.path);

  const bindTreeNodeInteractions = () => {
    if (!rootSlot) return;

    rootSlot.querySelectorAll('[data-toggle-branch]').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const branchPath = btn.getAttribute('data-toggle-branch');
        if (!branchPath) return;
        if (expandedPaths.has(branchPath)) {
          expandedPaths.delete(branchPath);
        } else {
          expandedPaths.add(branchPath);
        }
        rerenderTree({ refit: true, animate: true });
      });
    });

    rootSlot.querySelectorAll('.mm-node[data-node-type="lesson"]').forEach((el) => {
      const p = el.getAttribute('data-node-path');
      el.addEventListener('mouseenter', () => {
        hoveredPath = p;
        applyHighlightState();
      });
      el.addEventListener('mouseleave', () => {
        if (hoveredPath === p) {
          hoveredPath = null;
          applyHighlightState();
        }
      });
    });
  };

  const rerenderTree = ({ refit = false, animate = true } = {}) => {
    if (!rootSlot) return;
    rootSlot.innerHTML = renderSubtree(node, 0, '', parentPath);
    bindTreeNodeInteractions();
    requestAnimationFrame(() => {
      drawMindMapConnectors();
      if (refit) {
        fitTreeToViewport({ animate });
      }
    });
  };

  const revealPathInTree = (targetPath) => {
    const ancestors = getAncestorPaths(targetPath);
    let changed = false;
    // Expand every ancestor branch above the leaf lesson
    for (let i = 0; i < ancestors.length - 1; i++) {
      const anc = ancestors[i];
      if (!expandedPaths.has(anc)) {
        expandedPaths.add(anc);
        changed = true;
      }
    }
    if (changed) {
      rerenderTree({ refit: true, animate: true });
    } else {
      applyHighlightState();
    }
  };

  const zoomByFactorAt = (factor, pivotX, pivotY, animate = false) => {
    if (!viewport) return;
    const px = pivotX ?? viewport.clientWidth / 2;
    const py = pivotY ?? viewport.clientHeight / 2;
    mapTransform = computeZoomAtPoint(mapTransform, factor, px, py, {
      minScale: 0.3,
      maxScale: 2.6,
    });
    applyCanvasTransform({ animate });
  };

  // Drag-to-pan on the dotted stage canvas
  let isPointerDown = false;
  let didDrag = false;
  let dragStartX = 0;
  let dragStartY = 0;
  let originX = 0;
  let originY = 0;

  const onPointerDown = (e) => {
    if (e.button !== 0) return;
    if (e.target.closest('[data-stop-stage]')) return;
    isPointerDown = true;
    didDrag = false;
    dragStartX = e.clientX;
    dragStartY = e.clientY;
    originX = mapTransform.x;
    originY = mapTransform.y;
    canvas?.classList.remove('is-animating');
  };

  const onPointerMove = (e) => {
    if (!isPointerDown) return;
    const dx = e.clientX - dragStartX;
    const dy = e.clientY - dragStartY;
    if (!didDrag && Math.hypot(dx, dy) > 4) {
      didDrag = true;
      viewport?.classList.add('is-dragging');
    }
    if (didDrag) {
      mapTransform = {
        ...mapTransform,
        x: Math.round(originX + dx),
        y: Math.round(originY + dy),
      };
      applyCanvasTransform({ animate: false });
    }
  };

  const onPointerUp = () => {
    if (!isPointerDown) return;
    isPointerDown = false;
    viewport?.classList.remove('is-dragging');
    if (!didDrag && pinnedTimelinePath) {
      pinnedTimelinePath = null;
      applyHighlightState();
    }
  };

  const onWheel = (e) => {
    if (!viewport) return;
    e.preventDefault();
    let deltaPx = e.deltaY;
    if (e.deltaMode === 1) deltaPx *= 20;
    else if (e.deltaMode === 2) deltaPx *= 400;
    if (!deltaPx) return;
    const clampedDelta = Math.max(-180, Math.min(180, deltaPx));
    const intensity = e.ctrlKey || e.metaKey ? 0.0055 : 0.0018;
    const factor = Math.exp(-clampedDelta * intensity);
    const rect = viewport.getBoundingClientRect();
    zoomByFactorAt(factor, e.clientX - rect.left, e.clientY - rect.top, false);
  };

  viewport?.addEventListener('pointerdown', onPointerDown);
  window.addEventListener('pointermove', onPointerMove);
  window.addEventListener('pointerup', onPointerUp);
  viewport?.addEventListener('wheel', onWheel, { passive: false });

  // Historical timeline horizontal wheel scroll + click-drag scroll
  const timelineDock = document.querySelector('.mm-timeline-dock');
  const railWrap = document.getElementById('mm-timeline-rail-wrap');
  let tlPointerDown = false;
  let tlDidDrag = false;
  let tlStartX = 0;
  let tlStartScrollLeft = 0;

  const onTimelineWheel = (e) => {
    if (!railWrap) return;
    let dx = e.deltaX;
    let dy = e.deltaY;
    if (e.deltaMode === 1) {
      dx *= 24;
      dy *= 24;
    } else if (e.deltaMode === 2) {
      dx *= railWrap.clientWidth || 400;
      dy *= railWrap.clientWidth || 400;
    }
    const delta = Math.abs(dy) >= Math.abs(dx) ? dy * 1.15 : dx;
    if (!delta) return;
    e.preventDefault();
    railWrap.scrollLeft += delta;
  };

  const onTimelinePointerDown = (e) => {
    if (!railWrap || e.button !== 0) return;
    tlPointerDown = true;
    tlDidDrag = false;
    tlStartX = e.clientX;
    tlStartScrollLeft = railWrap.scrollLeft;
  };

  const onTimelinePointerMove = (e) => {
    if (!tlPointerDown || !railWrap) return;
    const dx = e.clientX - tlStartX;
    if (!tlDidDrag && Math.abs(dx) > 5) {
      tlDidDrag = true;
      railWrap.classList.add('is-dragging');
    }
    if (tlDidDrag) {
      railWrap.scrollLeft = tlStartScrollLeft - dx;
    }
  };

  const onTimelinePointerUp = () => {
    if (!tlPointerDown) return;
    tlPointerDown = false;
    railWrap?.classList.remove('is-dragging');
    if (tlDidDrag) {
      requestAnimationFrame(() => {
        tlDidDrag = false;
      });
    }
  };

  timelineDock?.addEventListener('wheel', onTimelineWheel, { passive: false });
  railWrap?.addEventListener('pointerdown', onTimelinePointerDown);
  window.addEventListener('pointermove', onTimelinePointerMove);
  window.addEventListener('pointerup', onTimelinePointerUp);

  mapCleanup = () => {
    window.removeEventListener('pointermove', onPointerMove);
    window.removeEventListener('pointerup', onPointerUp);
    window.removeEventListener('pointermove', onTimelinePointerMove);
    window.removeEventListener('pointerup', onTimelinePointerUp);
    viewport?.removeEventListener('wheel', onWheel);
    timelineDock?.removeEventListener('wheel', onTimelineWheel);
  };

  // Timeline milestone interactions (auto-expands collapsed branch paths on click/step)
  document.querySelectorAll('.mm-tl-item').forEach((btn) => {
    const p = btn.getAttribute('data-tl-path');
    btn.addEventListener('mouseenter', () => {
      hoveredPath = p;
      applyHighlightState();
    });
    btn.addEventListener('mouseleave', () => {
      if (hoveredPath === p) {
        hoveredPath = null;
        applyHighlightState();
      }
    });
    btn.addEventListener('click', (e) => {
      if (tlDidDrag) {
        e.preventDefault();
        return;
      }
      if (pinnedTimelinePath === p) {
        navigateTo(p);
        return;
      }
      pinnedTimelinePath = p;
      revealPathInTree(p);
    });
  });

  const prevBtn = document.getElementById('mm-tl-prev');
  const nextBtn = document.getElementById('mm-tl-next');

  const stepTimeline = (delta) => {
    if (events.length === 0) return;
    const currentIdx = events.findIndex((e) => e.path === pinnedTimelinePath);
    let nextIdx;
    if (currentIdx === -1) {
      nextIdx = delta > 0 ? 0 : events.length - 1;
    } else {
      nextIdx = (currentIdx + delta + events.length) % events.length;
    }
    pinnedTimelinePath = events[nextIdx].path;
    hoveredPath = null;
    revealPathInTree(pinnedTimelinePath);
    const activeBtn = document.querySelector(`.mm-tl-item[data-tl-index="${nextIdx}"]`);
    if (activeBtn && typeof activeBtn.scrollIntoView === 'function') {
      activeBtn.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
    }
  };

  prevBtn?.addEventListener('click', () => stepTimeline(-1));
  nextBtn?.addEventListener('click', () => stepTimeline(1));

  bindTreeNodeInteractions();

  if (canvas && typeof ResizeObserver !== 'undefined') {
    resizeObserver = new ResizeObserver(() => requestAnimationFrame(drawMindMapConnectors));
    resizeObserver.observe(canvas);
  }

  requestAnimationFrame(() => {
    drawMindMapConnectors();
    fitTreeToViewport({ animate: false });
  });
}

function renderInteractiveHeader(interactive) {
  const title = interactive?.title?.[currentLang] || '';
  const intro = interactive?.intro?.[currentLang] || '';
  if (!title && !intro) return '';
  return `
    <div class="mm-lab-intro">
      ${title ? `<div class="mm-lab-title">${renderMath(title)}</div>` : ''}
      ${intro ? `<p class="mm-lab-desc">${renderMath(intro)}</p>` : ''}
    </div>
  `;
}

function renderInteractiveMarkup(interactive) {
  const ui = t();
  const type = interactive?.type;
  const headerHtml = renderInteractiveHeader(interactive);

  if (type === 'tally-matcher') {
    return `
      <div class="mm-lab" data-lab="tally-matcher">
        ${headerHtml}
        <div class="mm-lab-controls">
          <div class="mm-btn-pair">
            <button type="button" class="mm-btn" id="mm-tally-sub">${escapeHtml(ui.tallySub)}</button>
            <button type="button" class="mm-btn" id="mm-tally-add">${escapeHtml(ui.tallyAdd)}</button>
          </div>
          <button type="button" class="mm-btn mm-btn-reset" id="mm-tally-reset">${escapeHtml(ui.tallyReset)}</button>
          <div class="mm-div-presets" role="group" aria-label="${escapeHtml(ui.divPresetsLabel)}">
            <span class="mm-div-presets-label">${escapeHtml(ui.divPresetsLabel)}</span>
            <button type="button" class="mm-preset-btn" data-tally-val="5">5</button>
            <button type="button" class="mm-preset-btn" data-tally-val="7">7</button>
            <button type="button" class="mm-preset-btn" data-tally-val="12">12</button>
          </div>
        </div>
        <div class="mm-lab-display">
          <div id="mm-tally-formula"></div>
          <div class="mm-peano-note" id="mm-tally-note"></div>
          <div class="mm-tally-grid">
            <div class="mm-tally-col">
              <div class="mm-tally-col-head">${renderMath(ui.tallyObjects)}</div>
              <div class="mm-tally-pebbles" id="mm-tally-pebbles"></div>
            </div>
            <div class="mm-tally-col">
              <div class="mm-tally-col-head">${renderMath(ui.tallyNotches)}</div>
              <div class="mm-tally-notches" id="mm-tally-notches"></div>
            </div>
          </div>
        </div>
      </div>
    `;
  }
  if (type === 'place-value') {
    return `
      <div class="mm-lab" data-lab="place-value">
        ${headerHtml}
        <div class="mm-lab-controls">
          <div class="mm-div-presets mm-pv-presets" role="group" aria-label="${escapeHtml(ui.divPresetsLabel)}">
            <span class="mm-div-presets-label">${escapeHtml(ui.divPresetsLabel)}</span>
            <button type="button" class="mm-preset-btn" data-pv-val="205">205</button>
            <button type="button" class="mm-preset-btn" data-pv-val="120">120</button>
            <button type="button" class="mm-preset-btn" data-pv-val="342">342</button>
            <button type="button" class="mm-preset-btn" data-pv-val="407">407</button>
          </div>
        </div>
        <div class="mm-pv-grid" id="mm-pv-grid">
          <div class="mm-pv-col" data-pv-col="hundreds">
            <div class="mm-pv-label">${escapeHtml(ui.pvHundreds)}</div>
            <div class="mm-pv-weight">&times; 100</div>
            <button type="button" class="mm-pv-step" data-pv-target="hundreds" data-pv-delta="1" aria-label="${escapeHtml(ui.pvInc)} ${escapeHtml(ui.pvHundreds)}">+</button>
            <div class="mm-pv-digit" id="mm-pv-d-hundreds">2</div>
            <button type="button" class="mm-pv-step" data-pv-target="hundreds" data-pv-delta="-1" aria-label="${escapeHtml(ui.pvDec)} ${escapeHtml(ui.pvHundreds)}">&minus;</button>
            <div class="mm-pv-part" id="mm-pv-p-hundreds">= 200</div>
          </div>
          <div class="mm-pv-col" data-pv-col="tens">
            <div class="mm-pv-label">${escapeHtml(ui.pvTens)}</div>
            <div class="mm-pv-weight">&times; 10</div>
            <button type="button" class="mm-pv-step" data-pv-target="tens" data-pv-delta="1" aria-label="${escapeHtml(ui.pvInc)} ${escapeHtml(ui.pvTens)}">+</button>
            <div class="mm-pv-digit" id="mm-pv-d-tens">0</div>
            <button type="button" class="mm-pv-step" data-pv-target="tens" data-pv-delta="-1" aria-label="${escapeHtml(ui.pvDec)} ${escapeHtml(ui.pvTens)}">&minus;</button>
            <div class="mm-pv-part" id="mm-pv-p-tens">= 0</div>
          </div>
          <div class="mm-pv-col" data-pv-col="ones">
            <div class="mm-pv-label">${escapeHtml(ui.pvOnes)}</div>
            <div class="mm-pv-weight">&times; 1</div>
            <button type="button" class="mm-pv-step" data-pv-target="ones" data-pv-delta="1" aria-label="${escapeHtml(ui.pvInc)} ${escapeHtml(ui.pvOnes)}">+</button>
            <div class="mm-pv-digit" id="mm-pv-d-ones">5</div>
            <button type="button" class="mm-pv-step" data-pv-target="ones" data-pv-delta="-1" aria-label="${escapeHtml(ui.pvDec)} ${escapeHtml(ui.pvOnes)}">&minus;</button>
            <div class="mm-pv-part" id="mm-pv-p-ones">= 5</div>
          </div>
        </div>
        <div class="mm-lab-display">
          <div id="mm-pv-formula"></div>
          <div class="mm-peano-note" id="mm-pv-note"></div>
        </div>
      </div>
    `;
  }
  if (type === 'peano-stepper') {
    return `
      <div class="mm-lab" data-lab="peano-stepper">
        ${headerHtml}
        <div class="mm-lab-controls mm-step-controls">
          <div class="mm-btn-pair">
            <button type="button" class="mm-btn" id="mm-peano-prev">${escapeHtml(ui.peanoSub)}</button>
            <button type="button" class="mm-btn" id="mm-peano-next">${escapeHtml(ui.peanoAdd)}</button>
          </div>
          <button type="button" class="mm-btn mm-btn-reset" id="mm-peano-reset">${escapeHtml(ui.peanoReset)}</button>
        </div>
        <div class="mm-lab-display">
          <div id="mm-peano-formula"></div>
          <div class="mm-peano-note" id="mm-peano-note"></div>
        </div>
        <div class="mm-peano-chain" id="mm-peano-chain"></div>
      </div>
    `;
  }
  if (type === 'divisibility-grid') {
    return `
      <div class="mm-lab" data-lab="divisibility-grid">
        ${headerHtml}
        <div class="mm-lab-controls">
          <label class="mm-field">a = <input type="number" id="mm-div-a" value="24" min="-999" max="999" /></label>
          <label class="mm-field">b = <input type="number" id="mm-div-b" value="6" min="-999" max="999" /></label>
          <div class="mm-div-presets" role="group" aria-label="${escapeHtml(ui.divPresetsLabel)}">
            <span class="mm-div-presets-label">${escapeHtml(ui.divPresetsLabel)}</span>
            <button type="button" class="mm-preset-btn" data-div-a="24" data-div-b="6">24 / 6</button>
            <button type="button" class="mm-preset-btn" data-div-a="25" data-div-b="6">25 / 6</button>
            <button type="button" class="mm-preset-btn" data-div-a="18" data-div-b="4">18 / 4</button>
          </div>
        </div>
        <div class="mm-lab-display" id="mm-div-output"></div>
      </div>
    `;
  }
  if (type === 'matrix-rank') {
    return `
      <div class="mm-lab" data-lab="matrix-rank">
        ${headerHtml}
        <div class="mm-lab-controls mm-step-controls">
          <div class="mm-btn-pair">
            <button type="button" class="mm-btn" id="mm-rank-prev">&larr; ${escapeHtml(ui.matrixPrev)}</button>
            <button type="button" class="mm-btn" id="mm-rank-next">${escapeHtml(ui.matrixNext)} &rarr;</button>
          </div>
          <button type="button" class="mm-btn mm-btn-reset" id="mm-rank-reset">${escapeHtml(ui.matrixReset)}</button>
        </div>
        <div class="mm-lab-display" id="mm-rank-output"></div>
      </div>
    `;
  }
  return renderExtraInteractiveMarkup(type, headerHtml, currentLang, ui, escapeHtml);
}

function renderHistoryFigure(lesson) {
  const ui = t();
  const imgMeta = lesson.meta?.historyImage;
  if (!imgMeta?.wikiTitle) return '';
  const caption = imgMeta.caption?.[currentLang] || lesson.meta?.figure?.[currentLang] || '';
  const yearLabel = lesson.meta?.yearLabel?.[currentLang] || '';
  const figureName = lesson.meta?.figure?.[currentLang] || '';
  const initials = figureName
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0].toUpperCase())
    .join('');
  const wikiUrl = `https://en.wikipedia.org/wiki/${encodeURIComponent(imgMeta.wikiTitle)}`;

  return `
    <figure class="mm-history-figure" id="mm-history-figure" data-wiki-title="${escapeHtml(imgMeta.wikiTitle)}">
      <button
        type="button"
        class="mm-history-media mm-media-trigger"
        id="mm-history-media"
        aria-label="${escapeHtml(ui.mediaExpand)}: ${escapeHtml(caption)}"
        title="${escapeHtml(ui.mediaExpand)}"
      >
        <div class="mm-history-fallback" aria-hidden="true">
          <span class="mm-history-initials">${escapeHtml(initials || 'M')}</span>
          ${yearLabel ? `<span class="mm-history-year">${escapeHtml(yearLabel)}</span>` : ''}
        </div>
        <span class="mm-media-expand-badge" aria-hidden="true">
          <svg width="14" height="14" viewBox="0 0 16 16" fill="none">
            <path d="M10 2.5H13.5V6M6 13.5H2.5V10M13.5 2.5L9.2 6.8M2.5 13.5L6.8 9.2" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
        </span>
      </button>
      <figcaption class="mm-history-caption">
        <span>${escapeHtml(caption)}</span>
        <a href="${wikiUrl}" target="_blank" rel="noopener noreferrer" class="mm-wiki-link">${escapeHtml(ui.wikiSource)}</a>
      </figcaption>
    </figure>
  `;
}

let lastFocusedBeforeModal = null;

function closeMediaModal() {
  const modal = document.getElementById('mm-media-modal');
  if (!modal) return;
  modal.remove();
  document.body.classList.remove('mm-modal-open');
  if (lastFocusedBeforeModal && typeof lastFocusedBeforeModal.focus === 'function' && lastFocusedBeforeModal.isConnected) {
    lastFocusedBeforeModal.focus();
  }
  lastFocusedBeforeModal = null;
}

function openMediaModal(options) {
  closeMediaModal();
  lastFocusedBeforeModal = document.activeElement;

  const ui = t();
  const {
    kind = 'image',
    title = '',
    caption = '',
    src = '',
    fullSrc = '',
    sourceUrl = '',
    sourceLabel = '',
    cloneNode = null,
  } = options;

  const overlay = document.createElement('div');
  overlay.className = 'mm-modal-backdrop';
  overlay.id = 'mm-media-modal';
  overlay.setAttribute('role', 'dialog');
  overlay.setAttribute('aria-modal', 'true');
  overlay.setAttribute('aria-label', title || caption || ui.mediaExpand);

  const isVisualOnly = kind === 'visual';
  const footerHtml =
    !isVisualOnly && (caption || sourceUrl)
      ? `<footer class="mm-modal-foot">
          ${caption ? `<span class="mm-modal-caption">${renderMath(caption)}</span>` : '<span></span>'}
          ${
            sourceUrl
              ? `<a href="${escapeHtml(sourceUrl)}" target="_blank" rel="noopener noreferrer" class="mm-modal-source">${escapeHtml(sourceLabel || ui.wikiSource)}</a>`
              : ''
          }
        </footer>`
      : '';

  if (isVisualOnly) {
    overlay.innerHTML = `
      <div class="mm-modal-dialog mm-modal-dialog--visual" role="document">
        <button type="button" class="mm-modal-close-btn mm-modal-close-floating" id="mm-modal-close" aria-label="${escapeHtml(ui.mediaClose)}">
          <svg width="18" height="18" viewBox="0 0 16 16" fill="none" aria-hidden="true">
            <path d="M4 4L12 12M12 4L4 12" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/>
          </svg>
        </button>
        <div class="mm-modal-stage is-visual" id="mm-modal-stage"></div>
      </div>
    `;
  } else {
    overlay.innerHTML = `
      <div class="mm-modal-dialog" role="document">
        <header class="mm-modal-head">
          <span class="mm-modal-title">${escapeHtml(title || caption)}</span>
          <div class="mm-modal-actions">
            <button type="button" class="mm-modal-close-btn" id="mm-modal-close" aria-label="${escapeHtml(ui.mediaClose)}">
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                <path d="M4 4L12 12M12 4L4 12" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>
              </svg>
            </button>
          </div>
        </header>
        <div class="mm-modal-stage" id="mm-modal-stage"></div>
        ${footerHtml}
      </div>
    `;
  }

  const stageEl = overlay.querySelector('#mm-modal-stage');

  if (kind === 'image' && stageEl) {
    const img = document.createElement('img');
    img.className = 'mm-modal-img';
    img.src = src || fullSrc;
    img.alt = caption || title;
    img.referrerPolicy = 'no-referrer';
    stageEl.appendChild(img);

    if (fullSrc && fullSrc !== src) {
      const hiRes = new Image();
      hiRes.referrerPolicy = 'no-referrer';
      hiRes.addEventListener('load', () => {
        if (img.isConnected) img.src = fullSrc;
      });
      hiRes.src = fullSrc;
    }

    img.addEventListener('click', () => {
      stageEl.classList.toggle('is-zoomed');
    });
  } else if (kind === 'video' && stageEl) {
    const video = document.createElement('video');
    video.className = 'mm-modal-video';
    video.src = src;
    video.controls = true;
    video.autoplay = true;
    video.playsInline = true;
    stageEl.appendChild(video);
  } else if (kind === 'visual' && stageEl && cloneNode) {
    const card = document.createElement('div');
    card.className = 'mm-modal-visual-card';
    // If clicking a proof or solution diagram figure, extract ONLY the pure SVG diagram canvas
    const svgCanvas = cloneNode.querySelector('.mm-proof-diagram-canvas, .mm-sol-visual-canvas');
    const sourceNode = svgCanvas || cloneNode;
    const cloned = sourceNode.cloneNode(true);
    cloned.querySelectorAll('.mm-visual-expand-btn, .mm-proof-diagram-caption, figcaption, [id]').forEach((el) => {
      if (
        el.classList.contains('mm-visual-expand-btn') ||
        el.classList.contains('mm-proof-diagram-caption') ||
        el.tagName === 'FIGCAPTION'
      ) {
        el.remove();
      } else {
        el.removeAttribute('id');
      }
    });
    card.appendChild(cloned);
    stageEl.appendChild(card);
  }

  overlay.addEventListener('click', (e) => {
    if (e.target === overlay) closeMediaModal();
  });
  overlay.querySelector('#mm-modal-close')?.addEventListener('click', closeMediaModal);

  document.body.appendChild(overlay);
  document.body.classList.add('mm-modal-open');
  overlay.querySelector('#mm-modal-close')?.focus();
}

function hydrateHistoryImage(lesson) {
  const imgMeta = lesson?.meta?.historyImage;
  const mediaEl = document.getElementById('mm-history-media');
  if (!imgMeta?.wikiTitle || !mediaEl) return;

  const ui = t();
  const caption = imgMeta.caption?.[currentLang] || lesson.meta?.figure?.[currentLang] || imgMeta.wikiTitle;
  const title = lesson.meta?.figure?.[currentLang] || lesson[currentLang]?.title || caption;
  const thumbSrc = `/api/wiki-image?title=${encodeURIComponent(imgMeta.wikiTitle)}`;
  const fullSrc = `/api/wiki-image?title=${encodeURIComponent(imgMeta.wikiTitle)}&size=full`;
  const wikiUrl = `https://en.wikipedia.org/wiki/${encodeURIComponent(imgMeta.wikiTitle)}`;

  let imageReady = false;
  const img = document.createElement('img');
  img.src = thumbSrc;
  img.alt = caption;
  img.referrerPolicy = 'no-referrer';
  img.loading = 'eager';
  img.className = 'mm-history-img';
  img.addEventListener('load', () => {
    if (!mediaEl.isConnected) return;
    imageReady = true;
    const badge = mediaEl.querySelector('.mm-media-expand-badge');
    mediaEl.innerHTML = '';
    mediaEl.appendChild(img);
    if (badge) mediaEl.appendChild(badge);
    mediaEl.classList.add('is-loaded');
  });

  mediaEl.addEventListener('click', () => {
    if (!imageReady) return;
    openMediaModal({
      kind: 'image',
      title,
      caption,
      src: thumbSrc,
      fullSrc,
      sourceUrl: wikiUrl,
      sourceLabel: ui.wikiSource,
    });
  });
}

function bindLessonMediaTriggers() {
  const article = document.querySelector('.mm-lesson');
  if (!article) return;

  // Delegated support for any lesson images, videos, SVG diagrams, or charts
  article.addEventListener('click', (e) => {
    const target = e.target.closest('img[data-media-zoom], video[data-media-zoom], [data-media-visual]');
    if (!target || target.closest('#mm-history-media')) return;

    if (target.tagName === 'IMG') {
      openMediaModal({
        kind: 'image',
        title: target.getAttribute('data-media-title') || target.alt || '',
        caption: target.getAttribute('data-media-caption') || target.alt || '',
        src: target.currentSrc || target.src,
        fullSrc: target.getAttribute('data-full-src') || target.currentSrc || target.src,
        sourceUrl: target.getAttribute('data-source-url') || '',
      });
    } else if (target.tagName === 'VIDEO') {
      openMediaModal({
        kind: 'video',
        title: target.getAttribute('data-media-title') || '',
        caption: target.getAttribute('data-media-caption') || '',
        src: target.currentSrc || target.src,
      });
    } else {
      openMediaModal({
        kind: 'visual',
        title: target.getAttribute('data-media-title') || '',
        caption: target.getAttribute('data-media-caption') || '',
        cloneNode: target,
      });
    }
  });

  article.addEventListener('keydown', (e) => {
    if (e.key !== 'Enter' && e.key !== ' ') return;
    const target = e.target.closest('[data-media-visual]');
    if (!target) return;
    e.preventDefault();
    target.click();
  });
}

function renderLesson(node) {
  const ui = t();
  const lesson = node.lesson;
  const content = lesson[currentLang];
  const yearLabel = lesson.meta?.yearLabel?.[currentLang] || '';
  const figure = lesson.meta?.figure?.[currentLang] || '';

  const lessonNumLabel =
    Number.isFinite(node.lessonIndex) && Number.isFinite(node.lessonTotal)
      ? ui.lessonNumberOf(node.lessonIndex, node.lessonTotal)
      : '';

  const metaItems = [
    lessonNumLabel ? { text: lessonNumLabel, accent: true } : null,
    yearLabel ? { text: yearLabel, accent: false } : null,
    figure ? { text: figure, accent: false } : null,
  ].filter(Boolean);

  const metaLineHtml = metaItems
    .map((item, idx) => {
      const span = item.accent
        ? `<span class="mm-lesson-num-label">${escapeHtml(item.text)}</span>`
        : `<span>${escapeHtml(item.text)}</span>`;
      return idx === 0
        ? span
        : `<span class="mm-meta-sep" aria-hidden="true">&middot;</span>${span}`;
    })
    .join('');

  const notationHtml =
    Array.isArray(content.notation) && content.notation.length > 0
      ? `
        <section class="mm-section mm-notation-section" id="mm-sec-notation" aria-label="${escapeHtml(ui.notation)}">
          <h2>${escapeHtml(ui.notation)}</h2>
          <p class="mm-notation-lead">${escapeHtml(ui.notationLead)}</p>
          <dl class="mm-notation-grid">
            ${content.notation
              .map(
                (item) => `
                <div class="mm-notation-item">
                  <dt class="mm-notation-sym">${renderLatexExpr(`\\displaystyle ${item.symbol}`, false)}</dt>
                  <dd class="mm-notation-desc">${renderMath(item.meaning)}</dd>
                </div>
              `
              )
              .join('')}
          </dl>
        </section>
      `
      : '';

  const axiomsListHtml =
    Array.isArray(content.axiomsList) && content.axiomsList.length > 0
      ? `<ol class="mm-axioms-list">${content.axiomsList
          .map((item) => `<li>${renderMath(item)}</li>`)
          .join('')}</ol>`
      : '';

  const lessonId = lesson.meta?.id;
  const stepCount = Array.isArray(content.proof) ? content.proof.length : 0;
  const hasStepDiag = hasStepProofDiagram(lessonId);
  const fullProofDiagram = renderProofDiagram(lessonId, currentLang);
  const initialProofDiagram = hasStepDiag
    ? renderProofStepDiagram(lessonId, 0, currentLang) || fullProofDiagram
    : fullProofDiagram;

  const proofStepButtonsHtml = Array.from({ length: stepCount }, (_, i) => {
    const activeCls = i === 0 ? ' is-active' : '';
    return `<button type="button" class="mm-proof-step-btn${activeCls}" data-proof-tab="${i}" aria-pressed="${i === 0 ? 'true' : 'false'}" aria-label="${escapeHtml(ui.proofStepBtnAria(i + 1))}">${i + 1}</button>`;
  }).join('');

  const fullTabBtnHtml =
    hasStepDiag && fullProofDiagram
      ? `<button type="button" class="mm-proof-step-btn mm-proof-step-btn-full" data-proof-tab="full" aria-pressed="false">${escapeHtml(ui.proofAllSteps)}</button>`
      : '';

  const proofDiagramHtml = initialProofDiagram
    ? `
      <div
        class="mm-proof-stage"
        id="mm-proof-stage"
        data-lesson-id="${escapeHtml(lessonId || '')}"
        data-step-mode="${hasStepDiag ? 'stepped' : 'full'}"
        data-active-step="0"
        data-step-count="${stepCount}"
      >
        <div class="mm-proof-stage-bar">
          <span class="mm-proof-stage-status" id="mm-proof-stage-status">${escapeHtml(
            stepCount > 0 ? ui.proofStepOf(1, stepCount) : initialProofDiagram.title
          )}</span>
          ${
            stepCount > 1
              ? `<div class="mm-proof-step-tabs" role="group" aria-label="${escapeHtml(ui.proof)}">${proofStepButtonsHtml}${fullTabBtnHtml}</div>`
              : ''
          }
          <div class="mm-proof-stage-actions">
            ${
              stepCount > 1
                ? `<button type="button" class="mm-proof-nav-btn" id="mm-proof-prev" aria-label="${escapeHtml(ui.proofPrevStep)}" title="${escapeHtml(ui.proofPrevStep)}" disabled>&larr;</button>
                   <button type="button" class="mm-proof-nav-btn" id="mm-proof-next" aria-label="${escapeHtml(ui.proofNextStep)}" title="${escapeHtml(ui.proofNextStep)}">&rarr;</button>`
                : ''
            }
            <button
              type="button"
              class="mm-proof-expand-btn"
              id="mm-proof-expand"
              aria-label="${escapeHtml(ui.mediaExpand)}: ${escapeHtml(initialProofDiagram.title)}"
              title="${escapeHtml(ui.mediaExpand)}"
            >
              <svg width="15" height="15" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <path d="M10 2h4v4M6 14H2v-4M14 2l-5 5M2 14l5-5" />
              </svg>
            </button>
          </div>
        </div>
        <figure class="mm-proof-diagram mm-proof-stage-figure">
          <div class="mm-proof-diagram-canvas" id="mm-proof-stage-canvas">${initialProofDiagram.svg}</div>
          <figcaption class="mm-proof-diagram-caption" id="mm-proof-stage-caption">${renderMath(initialProofDiagram.caption)}</figcaption>
        </figure>
      </div>
    `
    : '';

  const proofHtml = content.proof
    .map(
      (s, i) => `
      <div class="mm-proof-step${initialProofDiagram ? ' is-interactive' : ''}${initialProofDiagram && i === 0 ? ' is-active' : ''}" data-proof-step="${i}">
        <div class="mm-step-main">${
          initialProofDiagram
            ? `<button type="button" class="mm-step-num-btn" data-proof-step-btn="${i}" aria-label="${escapeHtml(ui.proofStepBtnAria(i + 1))}">${i + 1}.</button>`
            : `<span class="mm-step-num">${i + 1}.</span>`
        } ${renderMath(s.step)}</div>
        ${s.formula ? `<div class="mm-step-formula">${renderLatexExpr(s.formula, true)}</div>` : ''}
        <div class="mm-step-reason">${renderMath(s.reason)}</div>
      </div>
    `
    )
    .join('');

  const keyPropertiesHtml =
    Array.isArray(content.keyProperties) && content.keyProperties.length > 0
      ? `
        <section class="mm-section" id="mm-sec-properties">
          <h2>${escapeHtml(ui.keyProperties)}</h2>
          <div class="mm-props-grid">
            ${content.keyProperties
              .map(
                (prop, i) => `
                <div class="mm-prop-card">
                  <div class="mm-prop-head">
                    <span class="mm-prop-index">${String(i + 1).padStart(2, '0')}</span>
                    <h3 class="mm-prop-title">${escapeHtml(prop.title)}</h3>
                  </div>
                  ${prop.formula ? `<div class="mm-prop-formula">${renderLatexExpr(prop.formula, true)}</div>` : ''}
                  <p class="mm-prop-text">${renderMath(prop.text)}</p>
                </div>
              `
              )
              .join('')}
          </div>
        </section>
      `
      : '';

  const examplesHtml = content.examples
    .map((ex, i) => {
      const exVis = renderExampleVisual(lessonId, i, currentLang);
      const exVisHtml = exVis
        ? `
          <figure
            class="mm-sol-visual"
            data-media-visual
            data-media-title="${escapeHtml(exVis.title)}"
            data-media-caption="${escapeHtml(exVis.title)}"
            tabindex="0"
            role="button"
            aria-label="${escapeHtml(ui.mediaExpand)}: ${escapeHtml(exVis.title)}"
          >
            <div class="mm-sol-visual-canvas">${exVis.svg}</div>
          </figure>
        `
        : '';
      return `
      <div class="mm-example-card${exVis ? ' has-visual' : ''}">
        <span class="mm-example-index">${String(i + 1).padStart(2, '0')}</span>
        <div class="mm-example-body">${renderStructuredProse(ex)}</div>
        ${exVisHtml}
      </div>
    `;
    })
    .join('');

  const exercisesHtml = content.exercises
    .map((ex, i) => {
      const solVis = renderExerciseSolutionVisual(lessonId, i, currentLang);
      const solVisHtml = solVis
        ? `
          <figure
            class="mm-sol-visual"
            data-media-visual
            data-media-title="${escapeHtml(solVis.title)}"
            data-media-caption="${escapeHtml(solVis.title)}"
            tabindex="0"
            role="button"
            aria-label="${escapeHtml(ui.mediaExpand)}: ${escapeHtml(solVis.title)}"
          >
            <div class="mm-sol-visual-canvas">${solVis.svg}</div>
          </figure>
        `
        : '';
      return `
      <div class="mm-exercise">
        <div class="mm-exercise-q"><strong>${i + 1}.</strong> ${renderMath(ex.question)}</div>
        <details>
          <summary>${escapeHtml(ui.solution)}</summary>
          <div class="mm-exercise-sol">
            ${renderStructuredProse(ex.solution)}
            ${solVisHtml}
          </div>
        </details>
      </div>
    `;
    })
    .join('');

  const historyFigureHtml = renderHistoryFigure(lesson);
  const prevLesson = getPrevLesson(rootNode, node.path);
  const nextLesson = getNextLesson(rootNode, node.path);
  const lessonNavHtml =
    prevLesson || nextLesson
      ? `
        <footer class="mm-lesson-nav">
          ${
            prevLesson
              ? `<a class="mm-lesson-nav-btn prev" href="#${prevLesson.path}">
                  <span class="mm-nav-btn-arrow" aria-hidden="true">&larr;</span>
                  <span>${
                    Number.isFinite(prevLesson.lessonIndex)
                      ? `<span class="mm-nav-lesson-num">${prevLesson.lessonIndex}.</span> `
                      : ''
                  }${escapeHtml(titleOf(prevLesson))}</span>
                </a>`
              : `<span aria-hidden="true"></span>`
          }
          ${
            nextLesson
              ? `<a class="mm-lesson-nav-btn next" href="#${nextLesson.path}">
                  <span>${
                    Number.isFinite(nextLesson.lessonIndex)
                      ? `<span class="mm-nav-lesson-num">${nextLesson.lessonIndex}.</span> `
                      : ''
                  }${escapeHtml(titleOf(nextLesson))}</span>
                  <span class="mm-nav-btn-arrow" aria-hidden="true">&rarr;</span>
                </a>`
              : `<span aria-hidden="true"></span>`
          }
        </footer>
      `
      : '';

  const vizMarkup = renderVisualizationMarkup(lesson.meta?.id, currentLang, escapeHtml);
  const vizSectionHtml = vizMarkup
    ? `
        <section class="mm-section mm-viz-section" id="mm-sec-visualization">
          <h2>${escapeHtml(ui.visualization)}</h2>
          ${vizMarkup}
        </section>
      `
    : '';

  return `
    <div class="mm-lesson-shell">
      <article class="mm-lesson">
        <header class="mm-lesson-head">
          <div class="mm-lesson-kicker">${metaLineHtml}</div>
          <h1>${escapeHtml(content.title)}</h1>
        </header>

        <section class="mm-section" id="mm-sec-history">
          <h2>${escapeHtml(ui.history)}</h2>
          <div class="mm-history-layout ${historyFigureHtml ? 'has-figure' : ''}">
            <p class="mm-prose">${renderMath(content.history)}</p>
            ${historyFigureHtml}
          </div>
        </section>

        ${notationHtml}

        <section class="mm-section" id="mm-sec-axioms">
          <h2>${escapeHtml(ui.axioms)}</h2>
          <div class="mm-prose">${renderMath(content.axiomsAndDefinitions)}</div>
          ${axiomsListHtml}
        </section>

        <section class="mm-section" id="mm-sec-theorem">
          <h2>${escapeHtml(ui.theorem)}</h2>
          <div class="mm-theorem-box">${renderMath(content.theorem)}</div>
        </section>

        ${vizSectionHtml}

        <section class="mm-section" id="mm-sec-proof">
          <h2>${escapeHtml(ui.proof)}</h2>
          ${proofDiagramHtml}
          <div class="mm-proof-list">${proofHtml}</div>
        </section>

        ${keyPropertiesHtml}

        <section class="mm-section" id="mm-sec-examples">
          <h2>${escapeHtml(ui.examples)}</h2>
          <div class="mm-examples-grid">${examplesHtml}</div>
        </section>

        <section class="mm-section" id="mm-sec-practice">
          <h2>${escapeHtml(ui.practice)}</h2>
          ${renderInteractiveMarkup(lesson.interactive)}
        </section>

        <section class="mm-section" id="mm-sec-exercises">
          <h2>${escapeHtml(ui.exercises)}</h2>
          <div class="mm-exercise-list">${exercisesHtml}</div>
        </section>

        ${lessonNavHtml}
      </article>
    </div>
  `;
}

function renderTallyBundleSvg(strokes) {
  const verticalCount = Math.min(4, strokes);
  const hasSlash = strokes === 5;
  const xs = [10, 20, 30, 40];
  const lines = [];
  for (let i = 0; i < verticalCount; i++) {
    lines.push(
      `<line x1="${xs[i]}" y1="6" x2="${xs[i]}" y2="34" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" />`
    );
  }
  if (hasSlash) {
    lines.push(
      `<line x1="4" y1="29" x2="46" y2="11" stroke="#e06d38" stroke-width="2.8" stroke-linecap="round" />`
    );
  }
  const width = hasSlash ? 50 : Math.max(20, verticalCount * 10 + 10);
  return `<svg class="mm-tally-svg" width="${width}" height="40" viewBox="0 0 ${width} 40" aria-hidden="true">${lines.join('')}</svg>`;
}

function bindInteractiveLab(type) {
  const ui = t();

  if (type === 'tally-matcher') {
    let count = 7;
    const maxCount = 15;
    const formulaEl = document.getElementById('mm-tally-formula');
    const noteEl = document.getElementById('mm-tally-note');
    const pebblesEl = document.getElementById('mm-tally-pebbles');
    const notchesEl = document.getElementById('mm-tally-notches');
    const addBtn = document.getElementById('mm-tally-add');
    const subBtn = document.getElementById('mm-tally-sub');
    const resetBtn = document.getElementById('mm-tally-reset');

    const update = () => {
      if (formulaEl) formulaEl.innerHTML = renderMath(`$$|A| = |B| = ${count}$$`);
      if (noteEl) noteEl.innerHTML = renderLabNote(ui.tallyNote(count));

      if (pebblesEl && notchesEl) {
        if (count === 0) {
          pebblesEl.innerHTML = `<span class="mm-tally-empty">${escapeHtml(ui.tallyEmpty)}</span>`;
          notchesEl.innerHTML = `<span class="mm-tally-empty">${escapeHtml(ui.tallyEmpty)}</span>`;
        } else {
          const fullBundles = Math.floor(count / 5);
          const rem = count % 5;
          const pebbleGroups = [];
          const notchGroups = [];

          for (let b = 0; b < fullBundles; b++) {
            pebbleGroups.push(
              `<div class="mm-pebble-group complete">${'<span class="mm-pebble"></span>'.repeat(5)}</div>`
            );
            notchGroups.push(`<div class="mm-notch-group complete">${renderTallyBundleSvg(5)}</div>`);
          }
          if (rem > 0) {
            pebbleGroups.push(
              `<div class="mm-pebble-group">${'<span class="mm-pebble"></span>'.repeat(rem)}</div>`
            );
            notchGroups.push(`<div class="mm-notch-group">${renderTallyBundleSvg(rem)}</div>`);
          }
          pebblesEl.innerHTML = pebbleGroups.join('');
          notchesEl.innerHTML = notchGroups.join('');
        }
      }

      if (addBtn) addBtn.disabled = count >= maxCount;
      if (subBtn) subBtn.disabled = count <= 0;
      if (resetBtn) resetBtn.disabled = count <= 0;
    };

    addBtn?.addEventListener('click', () => { count = Math.min(maxCount, count + 1); update(); });
    subBtn?.addEventListener('click', () => { count = Math.max(0, count - 1); update(); });
    resetBtn?.addEventListener('click', () => { count = 0; update(); });
    document.querySelectorAll('[data-tally-val]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const val = Number.parseInt(btn.getAttribute('data-tally-val') || '7', 10);
        if (Number.isFinite(val)) {
          count = Math.max(0, Math.min(maxCount, val));
          update();
        }
      });
    });
    update();
  }

  if (type === 'place-value') {
    const state = { hundreds: 2, tens: 0, ones: 5 };
    const formulaEl = document.getElementById('mm-pv-formula');
    const noteEl = document.getElementById('mm-pv-note');

    const update = () => {
      const { hundreds, tens, ones } = state;
      const num = hundreds * 100 + tens * 10 + ones;

      const dH = document.getElementById('mm-pv-d-hundreds');
      const dT = document.getElementById('mm-pv-d-tens');
      const dO = document.getElementById('mm-pv-d-ones');
      const pH = document.getElementById('mm-pv-p-hundreds');
      const pT = document.getElementById('mm-pv-p-tens');
      const pO = document.getElementById('mm-pv-p-ones');

      if (dH) dH.textContent = String(hundreds);
      if (dT) dT.textContent = String(tens);
      if (dO) dO.textContent = String(ones);
      if (pH) pH.textContent = `= ${hundreds * 100}`;
      if (pT) pT.textContent = `= ${tens * 10}`;
      if (pO) pO.textContent = `= ${ones}`;

      document.querySelectorAll('.mm-pv-col').forEach((col) => {
        const key = col.getAttribute('data-pv-col');
        const val = state[key];
        col.classList.toggle('is-zero', val === 0);
      });

      document.querySelectorAll('.mm-pv-step').forEach((btn) => {
        const key = btn.getAttribute('data-pv-target');
        const delta = Number.parseInt(btn.getAttribute('data-pv-delta') || '0', 10);
        btn.disabled = (delta > 0 && state[key] >= 9) || (delta < 0 && state[key] <= 0);
      });

      if (formulaEl) {
        formulaEl.innerHTML = renderMath(
          `$$${num} = ${hundreds} \\cdot 100 + ${tens} \\cdot 10 + ${ones} \\cdot 1$$`
        );
      }
      if (noteEl) {
        noteEl.innerHTML = renderLabNote(ui.pvNote(hundreds, tens, ones));
      }
    };

    document.querySelectorAll('.mm-pv-step').forEach((btn) => {
      btn.addEventListener('click', () => {
        const key = btn.getAttribute('data-pv-target');
        const delta = Number.parseInt(btn.getAttribute('data-pv-delta') || '0', 10);
        if (key && key in state) {
          state[key] = Math.max(0, Math.min(9, state[key] + delta));
          update();
        }
      });
    });

    document.querySelectorAll('[data-pv-val]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const raw = Number.parseInt(btn.getAttribute('data-pv-val') || '205', 10);
        if (Number.isFinite(raw)) {
          const clamped = Math.max(0, Math.min(999, raw));
          state.hundreds = Math.floor(clamped / 100);
          state.tens = Math.floor((clamped % 100) / 10);
          state.ones = clamped % 10;
          update();
        }
      });
    });

    update();
  }

  if (type === 'peano-stepper') {
    let n = 0;
    const maxN = 8;
    const formulaEl = document.getElementById('mm-peano-formula');
    const noteEl = document.getElementById('mm-peano-note');
    const chainEl = document.getElementById('mm-peano-chain');
    const nextBtn = document.getElementById('mm-peano-next');
    const prevBtn = document.getElementById('mm-peano-prev');
    const resetBtn = document.getElementById('mm-peano-reset');

    const update = () => {
      const expr = 'S('.repeat(n) + '0' + ')'.repeat(n);
      if (formulaEl) formulaEl.innerHTML = renderMath(`$$${n} = ${expr}$$`);
      if (noteEl) noteEl.innerHTML = renderLabNote(ui.peanoNote(n));
      if (chainEl) {
        const items = [];
        for (let i = 0; i <= n; i++) {
          if (i > 0) items.push(`<span class="mm-peano-arrow">&rarr;</span>`);
          const label = i === 0 ? '0' : `S(${i - 1}) = ${i}`;
          items.push(`<span class="mm-peano-chip ${i === n ? 'current' : ''}">${label}</span>`);
        }
        chainEl.innerHTML = items.join('');
      }
      if (nextBtn) nextBtn.disabled = n >= maxN;
      if (prevBtn) prevBtn.disabled = n <= 0;
      if (resetBtn) resetBtn.disabled = n <= 0;
    };

    nextBtn?.addEventListener('click', () => { n = Math.min(maxN, n + 1); update(); });
    prevBtn?.addEventListener('click', () => { n = Math.max(0, n - 1); update(); });
    resetBtn?.addEventListener('click', () => { n = 0; update(); });
    update();
  }

  if (type === 'divisibility-grid') {
    const aInput = document.getElementById('mm-div-a');
    const bInput = document.getElementById('mm-div-b');
    const outEl = document.getElementById('mm-div-output');

    const update = () => {
      if (!aInput || !bInput || !outEl) return;
      const a = Number.parseInt(aInput.value, 10);
      const b = Number.parseInt(bInput.value, 10);
      if (!Number.isFinite(a) || !Number.isFinite(b)) return;

      if (b === 0) {
        outEl.innerHTML = `<div class="mm-div-status no">${renderMath(ui.divZero)}</div>`;
        return;
      }

      const absB = Math.abs(b);
      const r = ((a % absB) + absB) % absB;
      const q = (a - r) / b;
      const divides = r === 0;

      const eqLatex = divides
        ? `${b} \\mid ${a} \\quad\\Longleftrightarrow\\quad ${a} = ${b} \\cdot (${q})`
        : `${b} \\nmid ${a} \\quad\\Longleftrightarrow\\quad ${a} = ${b} \\cdot (${q}) + ${r}`;

      let visualHtml = '';
      if (a > 0 && a <= 60 && absB <= 20) {
        const fullGroups = Math.floor(a / absB);
        const groups = [];
        for (let g = 0; g < fullGroups; g++) {
          groups.push(`<div class="mm-div-group">${'<span class="mm-div-dot"></span>'.repeat(absB)}</div>`);
        }
        if (r > 0) {
          groups.push(`<div class="mm-div-group remainder">${'<span class="mm-div-dot"></span>'.repeat(r)}</div>`);
        }
        visualHtml = `
          <div class="mm-div-note">${renderMath(ui.divVisualNote(fullGroups, r, absB))}</div>
          <div class="mm-div-groups">${groups.join('')}</div>
        `;
      }

      outEl.innerHTML = `
        <div class="mm-div-status ${divides ? 'yes' : 'no'}">${escapeHtml(divides ? ui.divYes : ui.divNo)}</div>
        <div>${renderMath(`$$${eqLatex}$$`)}</div>
        ${visualHtml}
      `;
    };

    aInput?.addEventListener('input', update);
    bInput?.addEventListener('input', update);
    document.querySelectorAll('.mm-preset-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (aInput) aInput.value = btn.getAttribute('data-div-a') || '24';
        if (bInput) bInput.value = btn.getAttribute('data-div-b') || '6';
        update();
      });
    });
    update();
  }

  if (type === 'matrix-rank') {
    const steps = [
      {
        matrix: [
          [1, 2, 3],
          [2, 4, 6],
          [1, 1, 1],
        ],
        pivots: [[0, 0]],
        zeroRows: [],
        tag: { bg: 'Стъпка 0 от 3: Начална матрица A', en: 'Step 0 of 3: Initial matrix A' },
        desc: {
          bg: String.raw`Започваме с $3 \times 3$ матрица $A$. Забележи, че вторият ред е точно $R_2 = 2 \cdot R_1$.`,
          en: String.raw`Start with the $3 \times 3$ matrix $A$. Notice that row 2 is exactly $R_2 = 2 \cdot R_1$.`,
        },
      },
      {
        matrix: [
          [1, 2, 3],
          [0, 0, 0],
          [1, 1, 1],
        ],
        pivots: [[0, 0]],
        zeroRows: [1],
        tag: { bg: 'Стъпка 1 от 3: Изваждаме 2·R1 от R2', en: 'Step 1 of 3: Subtract 2·R1 from R2' },
        desc: {
          bg: String.raw`Прилагаме $R_2 \leftarrow R_2 - 2 \cdot R_1$. Вторият ред се превръща изцяло в нули.`,
          en: String.raw`Apply $R_2 \leftarrow R_2 - 2 \cdot R_1$. Row 2 turns completely into zeros.`,
        },
      },
      {
        matrix: [
          [1, 2, 3],
          [0, 0, 0],
          [0, -1, -2],
        ],
        pivots: [[0, 0], [2, 1]],
        zeroRows: [1],
        tag: { bg: 'Стъпка 2 от 3: Изваждаме R1 от R3', en: 'Step 2 of 3: Subtract R1 from R3' },
        desc: {
          bg: String.raw`Прилагаме $R_3 \leftarrow R_3 - R_1$, за да получим нула и в първия стълб на третия ред.`,
          en: String.raw`Apply $R_3 \leftarrow R_3 - R_1$ to clear the first entry of row 3.`,
        },
      },
      {
        matrix: [
          [1, 2, 3],
          [0, -1, -2],
          [0, 0, 0],
        ],
        pivots: [[0, 0], [1, 1]],
        zeroRows: [2],
        tag: { bg: 'Стъпка 3 от 3: Разменяме R2 и R3', en: 'Step 3 of 3: Swap R2 and R3' },
        desc: {
          bg: String.raw`Преместваме нулевия ред най-отдолу. Остават точно $2$ ненулеви реда в стъпаловидна форма, следователно $\operatorname{rank}(A) = 2$.`,
          en: String.raw`Move the zero row to the bottom. Exactly $2$ nonzero rows remain in row echelon form, so $\operatorname{rank}(A) = 2$.`,
        },
      },
    ];

    let stepIdx = 0;
    const outEl = document.getElementById('mm-rank-output');
    const prevBtn = document.getElementById('mm-rank-prev');
    const nextBtn = document.getElementById('mm-rank-next');
    const resetBtn = document.getElementById('mm-rank-reset');

    const update = () => {
      const s = steps[stepIdx];
      const cells = s.matrix
        .flatMap((row, r) =>
          row.map((val, c) => {
            const isPivot = s.pivots.some(([pr, pc]) => pr === r && pc === c);
            const isZero = s.zeroRows.includes(r);
            return `<div class="mm-mcell ${isPivot ? 'pivot' : ''} ${isZero ? 'zero-row' : ''}">${val}</div>`;
          })
        )
        .join('');

      if (outEl) {
        outEl.innerHTML = `
          <div class="mm-matrix-wrap">
            <div class="mm-matrix-grid" role="table" aria-label="Matrix">${cells}</div>
            <div class="mm-matrix-info">
              <div class="mm-matrix-step-tag">${escapeHtml(s.tag[currentLang])}</div>
              <div class="mm-matrix-caption">${renderMath(s.desc[currentLang])}</div>
            </div>
          </div>
        `;
      }
      if (prevBtn) prevBtn.disabled = stepIdx <= 0;
      if (nextBtn) nextBtn.disabled = stepIdx >= steps.length - 1;
      if (resetBtn) resetBtn.disabled = stepIdx <= 0;
    };

    prevBtn?.addEventListener('click', () => { stepIdx = Math.max(0, stepIdx - 1); update(); });
    nextBtn?.addEventListener('click', () => { stepIdx = Math.min(steps.length - 1, stepIdx + 1); update(); });
    resetBtn?.addEventListener('click', () => { stepIdx = 0; update(); });
    update();
    return;
  }

  return bindExtraInteractiveLab(type, currentLang, renderMath, renderLabNote) || null;
}

function bindTopbarEvents() {
  document.querySelectorAll('.mm-lang-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const lang = btn.getAttribute('data-set-lang');
      if (lang) setLang(lang);
    });
  });

  const searchInput = document.getElementById('mm-search');
  const resultsEl = document.getElementById('mm-search-results');
  if (!searchInput || !resultsEl) return;

  const ui = t();
  let activeIdx = -1;
  let currentMatches = [];

  const openSearchResult = (item) => {
    if (!item) return;
    resultsEl.classList.remove('open');
    const targetSection = item.sectionId || null;
    const samePath = currentPathFromHash() === item.path;
    if (samePath) {
      if (targetSection) {
        const sec = document.getElementById(targetSection);
        sec?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
      return;
    }
    pendingSectionId = targetSection;
    navigateTo(item.path);
  };

  const syncActiveHighlight = () => {
    const items = resultsEl.querySelectorAll('.mm-search-item');
    items.forEach((el, idx) => {
      const isAct = idx === activeIdx;
      el.classList.toggle('is-active', isAct);
      el.setAttribute('aria-selected', isAct ? 'true' : 'false');
      if (isAct) el.scrollIntoView({ block: 'nearest' });
    });
  };

  const updateResults = () => {
    const q = searchInput.value.trim();
    if (!q) {
      currentMatches = [];
      activeIdx = -1;
      resultsEl.classList.remove('open');
      resultsEl.innerHTML = '';
      return;
    }

    currentMatches = searchMathIndex(searchIndex, q, currentLang, 10);
    activeIdx = currentMatches.length > 0 ? 0 : -1;

    if (currentMatches.length === 0) {
      resultsEl.innerHTML = `<div class="mm-search-empty">${escapeHtml(ui.searchEmpty)}</div>`;
    } else {
      resultsEl.innerHTML = currentMatches
        .map((item, idx) => {
          const title = item.title?.[currentLang] || item.title?.bg || '';
          const sub = item.subtitle?.[currentLang] || item.subtitle?.bg || '';
          const kindLabel = ui.searchKinds?.[item.kind] || item.kind;
          return `
            <a
              href="#${item.path}"
              class="mm-search-item${idx === 0 ? ' is-active' : ''}"
              data-search-idx="${idx}"
              role="option"
              aria-selected="${idx === 0 ? 'true' : 'false'}"
            >
              <span class="mm-search-main">
                <span class="mm-search-title">${escapeHtml(title)}</span>
                ${sub ? `<span class="mm-search-sub">${escapeHtml(sub)}</span>` : ''}
              </span>
              <span class="mm-search-kind" data-kind="${item.kind}">${escapeHtml(kindLabel)}</span>
            </a>
          `;
        })
        .join('');

      resultsEl.querySelectorAll('.mm-search-item').forEach((link) => {
        link.addEventListener('click', (e) => {
          e.preventDefault();
          const idx = Number(link.getAttribute('data-search-idx'));
          openSearchResult(currentMatches[idx]);
        });
      });
    }
    resultsEl.classList.add('open');
  };

  searchInput.addEventListener('input', updateResults);
  searchInput.addEventListener('focus', updateResults);
  searchInput.addEventListener('keydown', (e) => {
    if (!resultsEl.classList.contains('open')) return;
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (currentMatches.length > 0) {
        activeIdx = (activeIdx + 1) % currentMatches.length;
        syncActiveHighlight();
      }
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (currentMatches.length > 0) {
        activeIdx = (activeIdx - 1 + currentMatches.length) % currentMatches.length;
        syncActiveHighlight();
      }
    } else if (e.key === 'Enter' && currentMatches.length > 0) {
      e.preventDefault();
      openSearchResult(currentMatches[activeIdx >= 0 ? activeIdx : 0]);
    } else if (e.key === 'Escape') {
      resultsEl.classList.remove('open');
    }
  });
  document.addEventListener('click', (e) => {
    if (!resultsEl.contains(e.target) && e.target !== searchInput) {
      resultsEl.classList.remove('open');
    }
  });
}

function syncExerciseSymmetry() {
  const questions = Array.from(document.querySelectorAll('.mm-exercise-list .mm-exercise-q'));
  if (questions.length === 0) return;

  questions.forEach((q) => {
    q.style.minHeight = '';
  });

  if (window.innerWidth <= 820) return;

  for (let i = 0; i < questions.length; i += 2) {
    const pair = questions.slice(i, i + 2);
    if (pair.length < 2) continue;
    const maxH = Math.max(...pair.map((el) => el.getBoundingClientRect().height));
    pair.forEach((el) => {
      el.style.minHeight = `${Math.ceil(maxH)}px`;
    });
  }
}

function bindProofStepSync(lesson) {
  const stage = document.getElementById('mm-proof-stage');
  if (!stage) return null;

  const lessonId = lesson?.meta?.id;
  const ui = t();
  const hasStepDiag = hasStepProofDiagram(lessonId);
  const stepCards = Array.from(document.querySelectorAll('#mm-sec-proof .mm-proof-step[data-proof-step]'));
  const stepCount = stepCards.length;
  const tabBtns = Array.from(stage.querySelectorAll('[data-proof-tab]'));
  const statusEl = document.getElementById('mm-proof-stage-status');
  const canvasEl = document.getElementById('mm-proof-stage-canvas');
  const captionEl = document.getElementById('mm-proof-stage-caption');
  const prevBtn = document.getElementById('mm-proof-prev');
  const nextBtn = document.getElementById('mm-proof-next');
  const expandBtn = document.getElementById('mm-proof-expand');

  const fullDiagram = renderProofDiagram(lessonId, currentLang);
  let activeMode = 0; // 0..(stepCount-1) or 'full'
  let currentDiagram =
    (hasStepDiag ? renderProofStepDiagram(lessonId, 0, currentLang) : null) || fullDiagram;
  let scrollLockUntil = 0;
  let rafId = null;

  const applyStepState = (nextMode, { fromScroll = false } = {}) => {
    const normalized =
      nextMode === 'full' && hasStepDiag && fullDiagram
        ? 'full'
        : Math.max(0, Math.min(Math.max(0, stepCount - 1), Number(nextMode) || 0));

    if (normalized === activeMode && fromScroll) return;
    activeMode = normalized;
    stage.setAttribute('data-active-step', String(activeMode));

    if (statusEl) {
      statusEl.textContent =
        activeMode === 'full'
          ? ui.proofAllSteps
          : stepCount > 0
            ? ui.proofStepOf(activeMode + 1, stepCount)
            : currentDiagram?.title || '';
    }

    tabBtns.forEach((btn) => {
      const val = btn.getAttribute('data-proof-tab');
      const isAct = activeMode === 'full' ? val === 'full' : Number(val) === activeMode;
      btn.classList.toggle('is-active', isAct);
      btn.setAttribute('aria-pressed', isAct ? 'true' : 'false');
    });

    stepCards.forEach((card, idx) => {
      card.classList.toggle('is-active', activeMode !== 'full' && idx === activeMode);
    });

    if (prevBtn) {
      prevBtn.disabled = activeMode === 0;
    }
    if (nextBtn) {
      nextBtn.disabled =
        activeMode === 'full' || (typeof activeMode === 'number' && activeMode >= stepCount - 1);
    }

    if (hasStepDiag) {
      const nextDiag =
        activeMode === 'full'
          ? fullDiagram
          : renderProofStepDiagram(lessonId, activeMode, currentLang) || fullDiagram;
      if (nextDiag) {
        currentDiagram = nextDiag;
        if (canvasEl) canvasEl.innerHTML = nextDiag.svg;
        if (captionEl) captionEl.innerHTML = renderMath(nextDiag.caption);
        if (expandBtn) {
          expandBtn.setAttribute('aria-label', `${ui.mediaExpand}: ${nextDiag.title}`);
        }
      }
    }
  };

  const selectByUser = (nextMode, { scrollCard = false } = {}) => {
    scrollLockUntil = performance.now() + 850;
    applyStepState(nextMode, { fromScroll: false });
    if (scrollCard && typeof nextMode === 'number' && window.innerWidth > 860) {
      const card = stepCards[nextMode];
      if (card) {
        const stageRect = stage.getBoundingClientRect();
        const cardRect = card.getBoundingClientRect();
        const desiredTop = stageRect.bottom + 14;
        if (cardRect.top < desiredTop - 8 || cardRect.bottom > window.innerHeight - 20) {
          const delta = cardRect.top - desiredTop;
          window.scrollBy({ top: delta, behavior: 'smooth' });
        }
      }
    }
  };

  tabBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const val = btn.getAttribute('data-proof-tab');
      selectByUser(val === 'full' ? 'full' : Number(val), { scrollCard: true });
    });
  });

  if (prevBtn) {
    prevBtn.addEventListener('click', () => {
      if (activeMode === 'full') {
        selectByUser(Math.max(0, stepCount - 1), { scrollCard: true });
      } else {
        selectByUser(Math.max(0, activeMode - 1), { scrollCard: true });
      }
    });
  }

  if (nextBtn) {
    nextBtn.addEventListener('click', () => {
      if (typeof activeMode === 'number' && activeMode < stepCount - 1) {
        selectByUser(activeMode + 1, { scrollCard: true });
      }
    });
  }

  stepCards.forEach((card, idx) => {
    const numBtn = card.querySelector('[data-proof-step-btn]');
    if (numBtn) {
      numBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        selectByUser(idx);
      });
    }
    card.addEventListener('click', (e) => {
      if (e.target.closest('a, button, summary, details')) return;
      selectByUser(idx);
    });
  });

  const openCurrentInModal = () => {
    if (!currentDiagram || !canvasEl) return;
    openMediaModal({
      kind: 'visual',
      title: currentDiagram.title,
      caption: currentDiagram.caption,
      cloneNode: canvasEl,
    });
  };

  if (expandBtn) {
    expandBtn.addEventListener('click', openCurrentInModal);
  }
  if (canvasEl) {
    canvasEl.addEventListener('click', openCurrentInModal);
  }

  const syncFromScroll = () => {
    rafId = null;
    if (stepCount <= 1 || activeMode === 'full') return;
    if (window.innerWidth <= 860) return;
    if (performance.now() < scrollLockUntil) return;

    const section = document.getElementById('mm-sec-proof');
    if (!section) return;
    const secRect = section.getBoundingClientRect();
    if (secRect.bottom < 80 || secRect.top > window.innerHeight) return;

    const stageRect = stage.getBoundingClientRect();
    const anchorY = stageRect.bottom + 36;
    let bestIdx = 0;
    let bestDist = Infinity;

    for (let i = 0; i < stepCards.length; i++) {
      const rect = stepCards[i].getBoundingClientRect();
      if (rect.top <= anchorY && rect.bottom >= anchorY) {
        bestIdx = i;
        bestDist = 0;
        break;
      }
      const dist = Math.abs(rect.top - anchorY);
      if (dist < bestDist) {
        bestDist = dist;
        bestIdx = i;
      }
    }

    if (bestIdx !== activeMode) {
      applyStepState(bestIdx, { fromScroll: true });
    }
  };

  const onScroll = () => {
    if (rafId !== null) return;
    rafId = requestAnimationFrame(syncFromScroll);
  };

  window.addEventListener('scroll', onScroll, { passive: true });
  return () => {
    window.removeEventListener('scroll', onScroll);
    if (rafId !== null) cancelAnimationFrame(rafId);
  };
}

function renderCurrentRoute() {
  const app = document.getElementById('math-map-app');
  if (!app) return;

  closeMediaModal();

  if (resizeObserver) {
    resizeObserver.disconnect();
    resizeObserver = null;
  }
  if (mapCleanup) {
    mapCleanup();
    mapCleanup = null;
  }
  if (labCleanup) {
    labCleanup();
    labCleanup = null;
  }
  if (vizCleanup) {
    vizCleanup();
    vizCleanup = null;
  }
  if (proofCleanup) {
    proofCleanup();
    proofCleanup = null;
  }

  const reqPath = currentPathFromHash();
  const node = findNodeByPath(rootNode, reqPath) || rootNode;

  document.body.classList.toggle('mm-is-map', node.type !== 'lesson');
  document.title = `${titleOf(node)} | ${t().appTitle}`;

  app.innerHTML =
    renderTopbar(node) +
    (node.type === 'lesson' ? renderLesson(node) : renderMindMap(node));

  bindTopbarEvents();

  if (node.type === 'lesson') {
    activeMapNode = null;
    vizCleanup = bindVisualizationStage(node.lesson?.meta?.id, currentLang) || null;
    labCleanup = bindInteractiveLab(node.lesson?.interactive?.type) || null;
    proofCleanup = bindProofStepSync(node.lesson) || null;
    hydrateHistoryImage(node.lesson);
    bindLessonMediaTriggers();
    const targetSection = pendingSectionId;
    pendingSectionId = null;
    if (targetSection) {
      requestAnimationFrame(() => {
        const el = document.getElementById(targetSection);
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    } else {
      window.scrollTo(0, 0);
    }
    requestAnimationFrame(syncExerciseSymmetry);
    if (document.fonts && typeof document.fonts.ready?.then === 'function') {
      document.fonts.ready.then(() => requestAnimationFrame(syncExerciseSymmetry));
    }
  } else {
    pendingSectionId = null;
    bindMindMapAndTimeline(node);
  }
}

window.addEventListener('hashchange', renderCurrentRoute);
window.addEventListener('resize', () => {
  requestAnimationFrame(() => {
    drawMindMapConnectors();
    if (activeMapNode) fitTreeToViewport({ animate: false });
  });
  requestAnimationFrame(syncExerciseSymmetry);
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeMediaModal();
});

function boot() {
  document.documentElement.setAttribute('data-lang', currentLang);
  document.documentElement.setAttribute('lang', currentLang);
  renderCurrentRoute();
  if (!window.katex) {
    window.addEventListener('load', () => {
      if (window.katex) renderCurrentRoute();
    });
  }
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', boot);
} else {
  boot();
}
