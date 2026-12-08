// Math Map interactive SPA (zero-build ES modules + KaTeX + dynamic SVG connectors)
import { BRANCHES, LESSONS } from './content/manifest.js';
import {
  buildBreadcrumbs,
  buildTree,
  countLessons,
  findNodeByPath,
  flattenTree,
  getParentPath,
  normalizePath,
} from './core/tree.js';

const LANG_KEY = 'mathgraph-lang';
const rootNode = buildTree(BRANCHES, LESSONS);
const allNodes = flattenTree(rootNode);

let currentLang = readSavedLang();
let resizeObserver = null;

const UI = {
  bg: {
    backUp: 'Нагоре',
    searchPlaceholder: 'Търси дял или урок...',
    searchEmpty: 'Няма намерени теми.',
    branchLabel: 'Дял',
    lessonLabel: 'Урок',
    lessonsCount: (n) => (n === 1 ? '1 урок' : `${n} урока`),
    stageHint: 'Кликни извън картите за ниво нагоре',
    rootHint: 'Избери дял, за да разгледаш темите',
    history: 'История',
    prerequisites: 'Предпоставки',
    noPrereq: 'Няма - това е начално понятие.',
    axioms: 'Аксиоми и дефиниции',
    theorem: 'Теорема',
    proof: 'Доказателство',
    examples: 'Примери',
    interactive: 'Интерактивна лаборатория',
    exercises: 'Задачи',
    solution: 'Покажи решение',
    whatOpens: 'Какво отваря',
    noNext: 'Очаква следващи уроци в графа.',
    peanoAdd: '+ S(n)',
    peanoSub: '- 1',
    peanoReset: 'Нулирай (0)',
    peanoChainLabel: 'Стъпки на броене:',
    divZero: 'b = 0 (делението на нула не е дефинирано)',
    divYes: 'Дели се без остатък',
    divNo: 'Има остатък',
    divVisualNote: (q, r, b) =>
      r === 0
        ? `${q} пълни групи по ${b}`
        : `${q} пълни групи по ${b} + остатък ${r}`,
    matrixPrev: 'Назад',
    matrixNext: 'Следваща стъпка',
    matrixReset: 'Отначало',
  },
  en: {
    backUp: 'Level up',
    searchPlaceholder: 'Search branch or lesson...',
    searchEmpty: 'No matching topics.',
    branchLabel: 'Branch',
    lessonLabel: 'Lesson',
    lessonsCount: (n) => (n === 1 ? '1 lesson' : `${n} lessons`),
    stageHint: 'Click outside cards to go up one level',
    rootHint: 'Select a branch to explore topics',
    history: 'History',
    prerequisites: 'Prerequisites',
    noPrereq: 'None - this is a foundational concept.',
    axioms: 'Axioms & Definitions',
    theorem: 'Theorem',
    proof: 'Proof',
    examples: 'Examples',
    interactive: 'Interactive Lab',
    exercises: 'Exercises',
    solution: 'Show solution',
    whatOpens: 'What It Opens',
    noNext: 'Awaiting next lessons in the graph.',
    peanoAdd: '+ S(n)',
    peanoSub: '- 1',
    peanoReset: 'Reset (0)',
    peanoChainLabel: 'Successor chain:',
    divZero: 'b = 0 (division by zero is undefined)',
    divYes: 'Divides evenly',
    divNo: 'Nonzero remainder',
    divVisualNote: (q, r, b) =>
      r === 0
        ? `${q} full groups of ${b}`
        : `${q} full groups of ${b} + remainder ${r}`,
    matrixPrev: 'Back',
    matrixNext: 'Next step',
    matrixReset: 'Reset',
  },
};

function readSavedLang() {
  try {
    const v = localStorage.getItem(LANG_KEY);
    return v === 'en' ? 'en' : 'bg';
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

// Safely escape plain text while rendering $$...$$ and $...$ math with KaTeX
function renderMath(raw) {
  const text = String(raw || '');
  const parts = [];
  const regex = /\$\$([\s\S]+?)\$\$|\$([^$]+?)\$/g;
  let last = 0;
  let match;
  while ((match = regex.exec(text)) !== null) {
    if (match.index > last) {
      parts.push(escapeHtml(text.slice(last, match.index)));
    }
    if (match[1] !== undefined) {
      parts.push(renderLatexExpr(match[1], true));
    } else {
      parts.push(renderLatexExpr(match[2], false));
    }
    last = regex.lastIndex;
  }
  if (last < text.length) {
    parts.push(escapeHtml(text.slice(last)));
  }
  return parts.join('');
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
      const sep = idx > 0 ? `<span class="mm-crumb-sep" aria-hidden="true"><i class="fa-solid fa-chevron-right"></i></span>` : '';
      return `${sep}<a href="#${c.path}" class="mm-crumb ${isLast ? 'current' : ''}">${escapeHtml(c.title[currentLang])}</a>`;
    })
    .join('');

  return `
    <div class="mm-topbar">
      <div class="mm-topbar-left">
        ${
          parentPath
            ? `<a href="#${parentPath}" class="mm-up-btn"><i class="fa-solid fa-arrow-up"></i><span>${escapeHtml(ui.backUp)}</span></a>`
            : ''
        }
        <nav class="mm-breadcrumbs" aria-label="Breadcrumb">${crumbHtml}</nav>
      </div>
      <div class="mm-topbar-right">
        <div class="mm-search-wrap">
          <i class="fa-solid fa-magnifying-glass mm-search-icon" aria-hidden="true"></i>
          <input type="search" id="mm-search" class="mm-search-input" placeholder="${escapeHtml(ui.searchPlaceholder)}" autocomplete="off" />
          <div id="mm-search-results" class="mm-search-results" role="listbox"></div>
        </div>
        <div class="mm-lang-switch" role="group" aria-label="Language">
          <button type="button" class="mm-lang-btn ${currentLang === 'bg' ? 'active' : ''}" data-set-lang="bg">BG</button>
          <button type="button" class="mm-lang-btn ${currentLang === 'en' ? 'active' : ''}" data-set-lang="en">EN</button>
        </div>
      </div>
    </div>
  `;
}

function renderMindMap(node) {
  const ui = t();
  const parentPath = getParentPath(node.path);
  const totalLessons = countLessons(node);
  const desc = node.description ? node.description[currentLang] : '';

  const colsHtml = node.children
    .map((child, idx) => {
      const isLesson = child.type === 'lesson';
      const subCount = countLessons(child);
      const subHtml =
        child.children.length > 0
          ? `<div class="mm-sub-list" data-sub-parent="${idx}">
              ${child.children
                .map((sub) => {
                  const subIsLesson = sub.type === 'lesson';
                  const subLessons = countLessons(sub);
                  return `
                    <a href="#${sub.path}" class="mm-subnode ${subIsLesson ? 'is-lesson' : ''}" data-sub-node="${idx}" data-stop-stage>
                      <span class="mm-subnode-left">
                        <i class="fa-solid ${subIsLesson ? 'fa-book-open' : 'fa-folder-tree'}"></i>
                        <span>${escapeHtml(titleOf(sub))}</span>
                      </span>
                      ${!subIsLesson ? `<span class="mm-node-count">${subLessons}</span>` : ''}
                    </a>
                  `;
                })
                .join('')}
            </div>`
          : '';

      return `
        <div class="mm-branch-col">
          <a href="#${child.path}" class="mm-node ${isLesson ? 'lesson-node' : 'branch-node'}" data-child-node="${idx}" data-stop-stage>
            <i class="fa-solid ${isLesson ? 'fa-book-open' : 'fa-folder-open'} mm-node-icon"></i>
            <span>${escapeHtml(titleOf(child))}</span>
            ${!isLesson ? `<span class="mm-node-count">${escapeHtml(ui.lessonsCount(subCount))}</span>` : ''}
          </a>
          ${subHtml}
        </div>
      `;
    })
    .join('');

  return `
    <section class="mm-stage ${parentPath ? 'can-step-up' : ''}" id="mm-stage" data-parent-path="${parentPath || ''}">
      <div class="mm-stage-meta" data-stop-stage>
        <p class="mm-stage-desc">${escapeHtml(desc || ui.rootHint)}</p>
        <span class="mm-stage-hint">
          <i class="fa-solid ${parentPath ? 'fa-arrow-turn-up' : 'fa-compass'}"></i>
          ${escapeHtml(parentPath ? ui.stageHint : ui.rootHint)}
        </span>
      </div>

      <div class="mm-tree-canvas" id="mm-tree-canvas">
        <svg class="mm-svg" id="mm-svg" aria-hidden="true"></svg>

        <a href="#${parentPath || node.path}" class="mm-node root-node" id="mm-root-node" data-stop-stage>
          <i class="fa-solid fa-diagram-project mm-node-icon"></i>
          <span>${escapeHtml(titleOf(node))}</span>
          <span class="mm-node-count">${escapeHtml(ui.lessonsCount(totalLessons))}</span>
        </a>

        <div class="mm-children-row">
          ${colsHtml}
        </div>
      </div>
    </section>
  `;
}

function drawMindMapConnectors() {
  const canvas = document.getElementById('mm-tree-canvas');
  const svg = document.getElementById('mm-svg');
  const rootEl = document.getElementById('mm-root-node');
  if (!canvas || !svg || !rootEl) return;

  const cRect = canvas.getBoundingClientRect();
  if (cRect.width === 0 || cRect.height === 0) return;

  const rRect = rootEl.getBoundingClientRect();
  const rootX = rRect.left - cRect.left + rRect.width / 2;
  const rootBottom = rRect.bottom - cRect.top;

  const paths = [];
  const childEls = canvas.querySelectorAll('[data-child-node]');

  childEls.forEach((childEl) => {
    const idx = childEl.getAttribute('data-child-node');
    const rect = childEl.getBoundingClientRect();
    const endX = rect.left - cRect.left + rect.width / 2;
    const endY = rect.top - cRect.top;
    const ctrlY = rootBottom + (endY - rootBottom) * 0.52;

    // Smooth cubic bezier curve from root node to child branch/lesson
    paths.push(
      `<path d="M ${rootX.toFixed(1)} ${rootBottom.toFixed(1)} C ${rootX.toFixed(1)} ${ctrlY.toFixed(1)}, ${endX.toFixed(1)} ${ctrlY.toFixed(1)}, ${endX.toFixed(1)} ${endY.toFixed(1)}" fill="none" stroke="var(--mm-line)" stroke-width="2" stroke-linecap="round" />`
    );

    // Connect child branch to its first sub-node and cascade nicely
    const subNodes = canvas.querySelectorAll(`[data-sub-node="${idx}"]`);
    if (subNodes.length > 0) {
      const childBottom = rect.bottom - cRect.top;
      const firstSub = subNodes[0].getBoundingClientRect();
      const firstTop = firstSub.top - cRect.top;
      const subX = firstSub.left - cRect.left + firstSub.width / 2;
      paths.push(
        `<path d="M ${endX.toFixed(1)} ${childBottom.toFixed(1)} L ${subX.toFixed(1)} ${firstTop.toFixed(1)}" fill="none" stroke="var(--mm-line-sub)" stroke-width="1.75" stroke-dasharray="4 3" />`
      );
      for (let i = 0; i < subNodes.length - 1; i++) {
        const a = subNodes[i].getBoundingClientRect();
        const b = subNodes[i + 1].getBoundingClientRect();
        const ax = a.left - cRect.left + a.width / 2;
        const ay = a.bottom - cRect.top;
        const bx = b.left - cRect.left + b.width / 2;
        const by = b.top - cRect.top;
        paths.push(
          `<path d="M ${ax.toFixed(1)} ${ay.toFixed(1)} L ${bx.toFixed(1)} ${by.toFixed(1)}" fill="none" stroke="var(--mm-line-sub)" stroke-width="1.5" />`
        );
      }
    }
  });

  svg.setAttribute('viewBox', `0 0 ${cRect.width} ${cRect.height}`);
  svg.innerHTML = paths.join('');
}

function renderLinkPills(paths, emptyText) {
  if (!paths || paths.length === 0) {
    return `<p class="mm-empty-note">${escapeHtml(emptyText)}</p>`;
  }
  return `
    <div class="mm-link-list">
      ${paths
        .map((p) => {
          const target = findNodeByPath(rootNode, p);
          const label = target ? titleOf(target) : p;
          return `<a class="mm-link-pill" href="#${normalizePath(p)}"><i class="fa-solid fa-arrow-right-long"></i><span>${escapeHtml(label)}</span></a>`;
        })
        .join('')}
    </div>
  `;
}

function renderInteractiveMarkup(type) {
  const ui = t();
  if (type === 'peano-stepper') {
    return `
      <div class="mm-lab" data-lab="peano-stepper">
        <div class="mm-lab-controls">
          <button type="button" class="mm-btn primary" id="mm-peano-next">${escapeHtml(ui.peanoAdd)}</button>
          <button type="button" class="mm-btn" id="mm-peano-prev">${escapeHtml(ui.peanoSub)}</button>
          <button type="button" class="mm-btn" id="mm-peano-reset">${escapeHtml(ui.peanoReset)}</button>
        </div>
        <div class="mm-lab-display" id="mm-peano-formula"></div>
        <div class="mm-peano-chain" id="mm-peano-chain"></div>
      </div>
    `;
  }
  if (type === 'divisibility-grid') {
    return `
      <div class="mm-lab" data-lab="divisibility-grid">
        <div class="mm-lab-controls">
          <label class="mm-field">a = <input type="number" id="mm-div-a" value="24" min="-999" max="999" /></label>
          <label class="mm-field">b = <input type="number" id="mm-div-b" value="6" min="-999" max="999" /></label>
        </div>
        <div class="mm-lab-display" id="mm-div-output"></div>
      </div>
    `;
  }
  if (type === 'matrix-rank') {
    return `
      <div class="mm-lab" data-lab="matrix-rank">
        <div class="mm-lab-controls">
          <button type="button" class="mm-btn" id="mm-rank-prev">${escapeHtml(ui.matrixPrev)}</button>
          <button type="button" class="mm-btn primary" id="mm-rank-next">${escapeHtml(ui.matrixNext)}</button>
          <button type="button" class="mm-btn" id="mm-rank-reset">${escapeHtml(ui.matrixReset)}</button>
        </div>
        <div class="mm-lab-display" id="mm-rank-output"></div>
      </div>
    `;
  }
  return '';
}

function renderLesson(node) {
  const ui = t();
  const lesson = node.lesson;
  const content = lesson[currentLang];

  const proofHtml = content.proof
    .map(
      (s, i) => `
      <div class="mm-proof-step">
        <span class="mm-step-num">${i + 1}</span>
        <div>
          <div class="mm-step-main">${renderMath(s.step)}</div>
          <div class="mm-step-reason">${renderMath(s.reason)}</div>
        </div>
      </div>
    `
    )
    .join('');

  const examplesHtml = content.examples.map((ex) => `<li>${renderMath(ex)}</li>`).join('');

  const exercisesHtml = content.exercises
    .map(
      (ex, i) => `
      <div class="mm-exercise">
        <div class="mm-exercise-q"><strong>${i + 1}.</strong> ${renderMath(ex.question)}</div>
        <details>
          <summary>${escapeHtml(ui.solution)}</summary>
          <p class="mm-exercise-sol">${renderMath(ex.solution)}</p>
        </details>
      </div>
    `
    )
    .join('');

  return `
    <article class="mm-lesson">
      <header class="mm-lesson-hero">
        <div class="mm-lesson-kicker">
          <i class="fa-solid fa-book-open"></i>
          <span>${escapeHtml(ui.lessonLabel)}</span>
        </div>
        <h1>${escapeHtml(content.title)}</h1>
        <p class="mm-lesson-history">${renderMath(content.history)}</p>
      </header>

      <section class="mm-card">
        <div class="mm-card-head">
          <span class="mm-card-icon"><i class="fa-solid fa-compass-drafting"></i></span>
          <h2>${escapeHtml(ui.axioms)}</h2>
        </div>
        <div class="mm-prose">${renderMath(content.axiomsAndDefinitions)}</div>
      </section>

      <section class="mm-card">
        <div class="mm-card-head">
          <span class="mm-card-icon purple"><i class="fa-solid fa-star"></i></span>
          <h2>${escapeHtml(ui.theorem)}</h2>
        </div>
        <div class="mm-theorem-box">${renderMath(content.theorem)}</div>
      </section>

      <section class="mm-card">
        <div class="mm-card-head">
          <span class="mm-card-icon"><i class="fa-solid fa-list-ol"></i></span>
          <h2>${escapeHtml(ui.proof)}</h2>
        </div>
        <div class="mm-proof-list">${proofHtml}</div>
      </section>

      <section class="mm-card">
        <div class="mm-card-head">
          <span class="mm-card-icon green"><i class="fa-solid fa-lightbulb"></i></span>
          <h2>${escapeHtml(ui.examples)}</h2>
        </div>
        <ul class="mm-examples">${examplesHtml}</ul>
      </section>

      <section class="mm-card">
        <div class="mm-card-head">
          <span class="mm-card-icon orange"><i class="fa-solid fa-flask"></i></span>
          <h2>${escapeHtml(ui.interactive)}</h2>
        </div>
        ${renderInteractiveMarkup(lesson.interactive?.type)}
      </section>

      <section class="mm-card">
        <div class="mm-card-head">
          <span class="mm-card-icon"><i class="fa-solid fa-pen-to-square"></i></span>
          <h2>${escapeHtml(ui.exercises)}</h2>
        </div>
        <div class="mm-exercise-list">${exercisesHtml}</div>
      </section>

      <div class="mm-links-grid">
        <section class="mm-card">
          <div class="mm-card-head">
            <span class="mm-card-icon"><i class="fa-solid fa-diagram-predecessor"></i></span>
            <h2>${escapeHtml(ui.prerequisites)}</h2>
          </div>
          ${renderLinkPills(lesson.meta.prerequisites, ui.noPrereq)}
        </section>

        <section class="mm-card">
          <div class="mm-card-head">
            <span class="mm-card-icon green"><i class="fa-solid fa-diagram-next"></i></span>
            <h2>${escapeHtml(ui.whatOpens)}</h2>
          </div>
          ${renderLinkPills(lesson.meta.next, ui.noNext)}
        </section>
      </div>
    </article>
  `;
}

function bindInteractiveLab(type) {
  const ui = t();

  if (type === 'peano-stepper') {
    let n = 0;
    const maxN = 8;
    const formulaEl = document.getElementById('mm-peano-formula');
    const chainEl = document.getElementById('mm-peano-chain');
    const nextBtn = document.getElementById('mm-peano-next');
    const prevBtn = document.getElementById('mm-peano-prev');
    const resetBtn = document.getElementById('mm-peano-reset');

    const update = () => {
      const expr = 'S('.repeat(n) + '0' + ')'.repeat(n);
      if (formulaEl) formulaEl.innerHTML = renderMath(`$$${n} = ${expr}$$`);
      if (chainEl) {
        const items = [];
        for (let i = 0; i <= n; i++) {
          if (i > 0) items.push(`<span class="mm-peano-arrow"><i class="fa-solid fa-arrow-right"></i></span>`);
          const label = i === 0 ? '0' : `S(${i - 1}) = ${i}`;
          items.push(`<span class="mm-peano-chip ${i === n ? 'current' : ''}">${label}</span>`);
        }
        chainEl.innerHTML = items.join('');
      }
      if (nextBtn) nextBtn.disabled = n >= maxN;
      if (prevBtn) prevBtn.disabled = n <= 0;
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
        outEl.innerHTML = `<span class="mm-div-badge no"><i class="fa-solid fa-triangle-exclamation"></i> ${escapeHtml(ui.divZero)}</span>`;
        return;
      }

      // Proper Euclidean division: a = b*q + r with 0 <= r < |b|
      const absB = Math.abs(b);
      let r = ((a % absB) + absB) % absB;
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
          <div style="margin-top: 8px; font-size: 13px; color: var(--mm-muted);">${escapeHtml(ui.divVisualNote(fullGroups, r, absB))}</div>
          <div class="mm-div-groups">${groups.join('')}</div>
        `;
      }

      outEl.innerHTML = `
        <span class="mm-div-badge ${divides ? 'yes' : 'no'}">
          <i class="fa-solid ${divides ? 'fa-check' : 'fa-xmark'}"></i>
          ${escapeHtml(divides ? ui.divYes : ui.divNo)}
        </span>
        <div>${renderMath(`$$${eqLatex}$$`)}</div>
        ${visualHtml}
      `;
    };

    aInput?.addEventListener('input', update);
    bInput?.addEventListener('input', update);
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
        tag: { bg: 'Начална матрица A (стъпка 0 / 3)', en: 'Initial matrix A (step 0 / 3)' },
        desc: {
          bg: String.raw`Започваме с $3 \times 3$ матрица $A$. Забележете, че $R_2 = 2 \cdot R_1$.`,
          en: String.raw`Start with the $3 \times 3$ matrix $A$. Notice that $R_2 = 2 \cdot R_1$.`,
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
        tag: { bg: 'Стъпка 1 / 3: R2 <- R2 - 2*R1', en: 'Step 1 / 3: R2 <- R2 - 2*R1' },
        desc: {
          bg: String.raw`Прилагаме $R_2 \leftarrow R_2 - 2 \cdot R_1$. Вторият ред се нулира изцяло.`,
          en: String.raw`Apply $R_2 \leftarrow R_2 - 2 \cdot R_1$. Row 2 becomes a zero row.`,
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
        tag: { bg: 'Стъпка 2 / 3: R3 <- R3 - R1', en: 'Step 2 / 3: R3 <- R3 - R1' },
        desc: {
          bg: String.raw`Прилагаме $R_3 \leftarrow R_3 - R_1$, за да нулираме първия стълб под водещия елемент.`,
          en: String.raw`Apply $R_3 \leftarrow R_3 - R_1$ to clear column 1 below the first pivot.`,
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
        tag: { bg: 'Стъпка 3 / 3: Размяна R2 <-> R3 (Стъпаловидна форма)', en: 'Step 3 / 3: Swap R2 <-> R3 (Row Echelon Form)' },
        desc: {
          bg: String.raw`Местим нулевия ред най-отдолу. Получаваме точно 2 ненулеви реда с водещи елементи, значи $\operatorname{rank}(A) = 2$.`,
          en: String.raw`Move the zero row to the bottom. There are exactly 2 nonzero rows with pivots, so $\operatorname{rank}(A) = 2$.`,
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
    };

    prevBtn?.addEventListener('click', () => { stepIdx = Math.max(0, stepIdx - 1); update(); });
    nextBtn?.addEventListener('click', () => { stepIdx = Math.min(steps.length - 1, stepIdx + 1); update(); });
    resetBtn?.addEventListener('click', () => { stepIdx = 0; update(); });
    update();
  }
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
  const updateResults = () => {
    const q = searchInput.value.trim().toLowerCase();
    if (!q) {
      resultsEl.classList.remove('open');
      resultsEl.innerHTML = '';
      return;
    }
    const matches = allNodes
      .filter((n) => {
        return (
          n.title.bg.toLowerCase().includes(q) ||
          n.title.en.toLowerCase().includes(q) ||
          n.path.toLowerCase().includes(q)
        );
      })
      .slice(0, 8);

    if (matches.length === 0) {
      resultsEl.innerHTML = `<div class="mm-search-empty">${escapeHtml(ui.searchEmpty)}</div>`;
    } else {
      resultsEl.innerHTML = matches
        .map(
          (n) => `
          <a href="#${n.path}" class="mm-search-item">
            <span>${escapeHtml(titleOf(n))}</span>
            <span class="mm-search-kind ${n.type}">${escapeHtml(n.type === 'lesson' ? ui.lessonLabel : ui.branchLabel)}</span>
          </a>
        `
        )
        .join('');
    }
    resultsEl.classList.add('open');
  };

  searchInput.addEventListener('input', updateResults);
  searchInput.addEventListener('focus', updateResults);
  document.addEventListener('click', (e) => {
    if (!resultsEl.contains(e.target) && e.target !== searchInput) {
      resultsEl.classList.remove('open');
    }
  });
}

function renderCurrentRoute() {
  const app = document.getElementById('math-map-app');
  if (!app) return;

  if (resizeObserver) {
    resizeObserver.disconnect();
    resizeObserver = null;
  }

  const reqPath = currentPathFromHash();
  const node = findNodeByPath(rootNode, reqPath) || rootNode;

  document.title = `${titleOf(node)} - Math Map`;

  app.innerHTML =
    renderTopbar(node) +
    (node.type === 'lesson' ? renderLesson(node) : renderMindMap(node));

  bindTopbarEvents();

  if (node.type === 'lesson') {
    bindInteractiveLab(node.lesson?.interactive?.type);
  } else {
    const stage = document.getElementById('mm-stage');
    if (stage) {
      stage.addEventListener('click', (e) => {
        if (e.target.closest('[data-stop-stage]')) return;
        const parent = stage.getAttribute('data-parent-path');
        if (parent) navigateTo(parent);
      });
    }
    const canvas = document.getElementById('mm-tree-canvas');
    if (canvas && typeof ResizeObserver !== 'undefined') {
      resizeObserver = new ResizeObserver(() => requestAnimationFrame(drawMindMapConnectors));
      resizeObserver.observe(canvas);
    }
    requestAnimationFrame(drawMindMapConnectors);
  }
}

window.addEventListener('hashchange', renderCurrentRoute);
window.addEventListener('resize', () => requestAnimationFrame(drawMindMapConnectors));

function boot() {
  document.documentElement.setAttribute('data-lang', currentLang);
  document.documentElement.setAttribute('lang', currentLang);
  renderCurrentRoute();
  // Re-render once KaTeX finishes deferred loading if it wasn't ready yet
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
