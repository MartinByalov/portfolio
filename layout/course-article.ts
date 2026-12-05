// Course pages (lesson JSON with style "article") rendered in the same visual style as the blog posts

import { escapeText, formatInline, formatParagraphs } from '../utils/course-text.js';
import { renderComponent, initComponent } from '../renderer/registry.js';
import * as store from '../utils/course-store.js';
import * as python from '../utils/python-runner.js';

// Quiz options sit in two columns when every one of them is this short
const SHORT_OPTION = 28;
// Steps go through this many colours (ca-tone-0 and up in the stylesheet), then start over
const STEP_TONES = 10;

const stripNumber = (title: string) => String(title || '').replace(/^\d+(\.\d+)*\.?\s+/, '');

function card(title: string, body: string, id?: string) {
  return `<div class="step-block"${id ? ` id="${escapeText(id)}"` : ''}>
    <div class="step-head"><h3>${formatInline(title)}</h3></div>
    <div class="step-body">${body}</div>
  </div>`;
}

function table(block: any) {
  const head = block.columns.map((column: any) => `<th scope="col">${formatInline(column)}</th>`).join('');
  const rows = block.rows.map((row: any) => `<tr>${row.map((cell: any) => `<td>${formatInline(cell)}</td>`).join('')}</tr>`).join('');
  return `<div class="ca-table-wrap"><table class="ca-table"><thead><tr>${head}</tr></thead><tbody>${rows}</tbody></table></div>`;
}

function list(block: any) {
  const items = block.items.map((item: any) => `<li><span><strong>${formatInline(item.title)}</strong>${item.text ? `<br>${formatInline(item.text)}` : ''}</span></li>`);
  return `<ul class="ilist ca-list">${items.join('')}</ul>`;
}

function links(block: any) {
  return `<div class="ca-links">${block.items.map((item: any) => `
    <a class="ca-link" href="${escapeText(item.url)}"${item.download ? ` download="${escapeText(typeof item.download === 'string' ? item.download : '')}"` : ' target="_blank" rel="noopener"'}>
      <i class="${escapeText(item.icon || 'fas fa-link')}" aria-hidden="true"></i> ${escapeText(item.label)}
    </a>`).join('')}</div>`;
}

function questions(block: any) {
  return card(block.title, block.items.map((item: any) => `
    <details class="ca-question">
      <summary>${formatInline(item.question)}</summary>
      <p>${formatInline(item.answer)}</p>
    </details>`).join(''));
}

// A question to answer before running the code; the output and the reason open on demand
function predict(block: any) {
  return `<details class="ca-question">
    <summary>${formatInline(block.question)}</summary>
    ${block.table ? table(block.table) : ''}
    ${block.output ? `<pre class="ca-output">${escapeText(block.output)}</pre>` : ''}
    ${block.explanation ? `<p>${formatInline(block.explanation)}</p>` : ''}
  </details>`;
}

// Two windows side by side; the question about the difference comes first
const pair = (block: any, context: any) => `${predict({ question: block.question, explanation: block.explanation })}
  <div class="ca-pair">${block.windows.map((w: any) => renderBlock(w, context)).join('')}</div>`;

// A change for the reader to make in the code above
const tryIt = (block: any) => `<p class="cp-task"><i class="fas fa-pen-to-square" aria-hidden="true"></i><span>${formatInline(block.text)}</span></p>`;

// Components remember what the reader did under a key made of course, page and component
const withStore = (block: any, context: any) => ({ ...block, storeKey: store.storeKey(context.courseId, context.id, block.id) });
const stepsKey = (context: any, sectionId: any) => store.storeKey(context.courseId, context.id, `${sectionId}-steps`);

// Practice task done inside the page: tickable steps and, where it fits, a live editor
function task(block: any, context: any) {
  const done = store.load(stepsKey(context, context.sectionId), block.steps) || [];
  const steps = block.steps.map((step: any, i: number) => `<li><label><input type="checkbox"${done[i] ? ' checked' : ''}><span>${formatInline(step)}</span></label></li>`).join('');
  return card(block.title, `
    ${block.lead ? `<p class="ca-task-lead">${formatInline(block.lead)}</p>` : ''}
    <ul class="ca-steps" data-section="${escapeText(context.sectionId)}">${steps}</ul>
    ${block.editor ? renderComponent(withStore(block.editor, context)) : ''}`);
}

// A new order on every visit, so the place of an option says nothing about it
function shuffled(count: number) {
  const order = Array.from({ length: count }, (_, i) => i);
  for (let i = order.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [order[i], order[j]] = [order[j], order[i]];
  }
  return order;
}

function quiz(block: any) {
  const items = block.questions.map((q: any, i: number) => {
    const short = q.options.every((option: any) => option.replace(/`/g, '').length <= SHORT_OPTION);
    return `<div class="ca-quiz" data-correct="${Number(q.correctIndex)}">
      <p class="ca-quiz-question">${i + 1}. ${formatInline(q.question)}</p>
      ${q.code ? `<pre class="ca-code">${escapeText(q.code)}</pre>` : ''}
      <div class="ca-quiz-options${short ? ' ca-two' : ''}">${shuffled(q.options.length).map(n => `<button type="button" class="ca-option" data-index="${n}">${formatInline(q.options[n])}</button>`).join('')}</div>
      <p class="ca-quiz-feedback" aria-live="polite"></p>
      <template class="ca-quiz-explanation">${formatInline(q.explanation || '')}</template>
    </div>`;
  }).join('');
  return card(block.title, `<div class="ca-quiz-set">${items}<p class="ca-quiz-result" aria-live="polite"></p></div>`);
}

function initQuizzes() {
  document.querySelectorAll('.course-article .ca-quiz-set').forEach(set => {
    const cards = [...set.querySelectorAll<HTMLElement>('.ca-quiz')];
    set.addEventListener('click', event => {
      const button = (event.target as Element).closest<HTMLElement>('.ca-option');
      if (!button) return;
      const item = button.closest<HTMLElement>('.ca-quiz')!;
      const right = button.dataset.index === item.dataset.correct;
      if (!item.dataset.first) item.dataset.first = right ? 'right' : 'wrong';
      item.querySelectorAll('.ca-option').forEach(o => o.classList.remove('is-right', 'is-wrong'));
      button.classList.add(right ? 'is-right' : 'is-wrong');
      const feedback = item.querySelector('.ca-quiz-feedback')!;
      const explanation = item.querySelector('.ca-quiz-explanation')!.innerHTML;
      feedback.className = `ca-quiz-feedback ${right ? 'is-right' : 'is-wrong'}`;
      feedback.innerHTML = right
        ? `<i class="fas fa-check" aria-hidden="true"></i><span><strong>Вярно.</strong> ${explanation}</span>`
        : '<i class="fas fa-xmark" aria-hidden="true"></i><span><strong>Не е вярно.</strong> Опитайте пак.</span>';
      if (cards.every(c => c.dataset.first)) {
        const correct = cards.filter(c => c.dataset.first === 'right').length;
        set.querySelector('.ca-quiz-result')!.textContent = `${correct} от ${cards.length} верни от първия опит`;
      }
    });
  });
}

function renderBlock(block: any, context: any) {
  switch (block.type) {
    case 'card': return card(block.title, block.body.map((b: any) => renderBlock(b, context)).join(''), block.id);
    // a text with "content" is the white text box of the lessons, as in the opening of a grade 8 lesson
    case 'text': return block.content ? renderComponent(block) : formatParagraphs(block.text);
    case 'table': return table(block);
    case 'list': return list(block);
    case 'callout': return `<div class="callout c-${escapeText(block.tone || 'blue')}"><strong>${formatInline(block.title)}</strong> ${formatInline(block.text)}</div>`;
    case 'links': return links(block);
    case 'questions': return questions(block);
    case 'predict': return predict(block);
    case 'try': return tryIt(block);
    case 'pair': return pair(block, context);
    case 'beside': return beside(block, context);
    case 'task': return task(block, context);
    case 'quiz-cards': return quiz(block);
    case 'code-playground': return renderComponent(withStore(block, context));
    default: return renderComponent(block);
  }
}

// a text with its picture next to it: the picture gets a column of the given width and moves below on a narrow screen
function beside(block: any, context: any): string {
  return `<div class="ca-beside" style="--ca-media: ${Number(block.width) || 400}px">
    <div class="ca-beside-main">${block.body.map((b: any) => renderBlock(b, context)).join('')}</div>
    <div class="ca-beside-media">${renderBlock(block.media, context)}</div>
  </div>`;
}

function collectAccordionNavItems(components: any[] = []) {
  const nav: any[] = [];
  components.forEach(c => {
    if (c.type !== 'accordion') return;
    (c.items || []).forEach((it: any) => {
      if (it.skipNav || !it.id) return;
      const title = String(it.title || '').trim();
      if (it.includeInNav === true || title.toLowerCase().includes('речник')) {
        nav.push({ id: it.id, label: title });
      }
    });
  });
  return nav;
}

export function build(article: any, { withSidebar = false } = {}) {
  const sections = article.sections || [];
  let step = 0;
  const pills: any[] = [];
  const navItems = [];
  const body = sections.map((s: any) => {
    const cleanTitle = stripNumber(s.title);
    const title = formatInline(cleanTitle);
    let badge = '';
    // the whole step takes one colour: its badge and everything marked inside the section
    let tone = '';
    // Only content sections are numbered steps; tasks and questions carry no badge
    if (s.kind === 'content') {
      step += 1;
      tone = ` ca-step ca-tone-${(step - 1) % STEP_TONES}`;
      badge = `<span class="sh-badge ca-badge">Стъпка ${step}</span>`;
      pills.push(`<a href="#${escapeText(s.id)}" class="tut-header-pill">${step}. ${escapeText(cleanTitle)}</a>`);
      navItems.push({ id: s.id, label: `${step}. ${cleanTitle}` });
    } else if (s.id && cleanTitle) {
      navItems.push({ id: s.id, label: cleanTitle });
    }
    return `<section class="tut-section gp-section${tone}" id="${escapeText(s.id)}">
      <div class="sh">${badge}<h2>${title}</h2><div class="line"></div></div>
      ${(s.blocks || []).map((b: any) => renderBlock(b, { courseId: article.courseId, id: article.id, sectionId: s.id })).join('')}
    </section>`;
  }).join('');

  navItems.push(...collectAccordionNavItems(article.components));

  const introHtml = (article.intro || []).map((b: any) => renderBlock(b, { courseId: article.courseId, id: article.id })).join('');
  const componentsHtml = (article.components || []).map(renderComponent).join('');

  if (withSidebar) {
    const goalHtml = article.goal
      ? `<div class="lesson-goal-line tone-orange tag-goal" style="margin-bottom: 24px;"><span class="lesson-goal-ico"><i class="fas fa-bullseye"></i></span><span class="lesson-goal-text"><strong>Цел:</strong> ${formatInline(article.goal)}</span></div>`
      : '';
    const mainHtml = `
      <div class="course-article course-${escapeText(article.courseId)} ca-with-sidebar">
        <header class="tut-header ${escapeText(article.themeClass || 'theme-blue')}" style="margin-top: 0; margin-bottom: 26px; max-width: 100%;">
          <div class="tut-header-inner">
            <div class="tut-header-logo"><i class="${escapeText(article.icon || 'fa-solid fa-code')}" aria-hidden="true"></i></div>
            <div>
              <div class="tut-header-meta">${escapeText(article.meta || '')}</div>
              <h1>${escapeText(stripNumber(article.title))}</h1>
            </div>
          </div>
        </header>
        ${goalHtml}
        <div class="lesson-body">
          <div class="tut-main">
            ${introHtml}
            ${body}
            ${componentsHtml}
          </div>
        </div>
      </div>
    `;
    return { navItems, mainHtml };
  }

  const html = `
    <div class="tutorial-view-container game-article course-article course-${escapeText(article.courseId)}">
      <div class="tutorial-top-bar">
        <a href="#/course/${escapeText(article.courseId)}" class="tutorial-back-btn">
          <i class="fa-solid fa-arrow-left"></i> Обратно
        </a>
      </div>

      <header class="tut-header ${escapeText(article.themeClass || 'theme-blue')}">
        <div class="tut-header-inner">
          <div class="tut-header-logo"><i class="${escapeText(article.icon || 'fa-solid fa-code')}" aria-hidden="true"></i></div>
          <div>
            <div class="tut-header-meta">${escapeText(article.meta || '')}</div>
            <h1>${escapeText(stripNumber(article.title))}</h1>
            <div class="tut-header-nav" aria-label="Раздели на публикацията">${pills.join('')}</div>
          </div>
        </div>
      </header>

      <main class="tut-main">
        ${introHtml}
        ${body}
        ${componentsHtml}
      </main>
    </div>
  `;
  return { navItems, mainHtml: html };
}

export function render(article: any) {
  return build(article, { withSidebar: false }).mainHtml;
}

// The blocks this page draws itself; everything else comes from the component registry
const OWN_BLOCKS = ['text', 'table', 'list', 'callout', 'links', 'questions', 'predict', 'try', 'quiz-cards'];

// Blocks that need wiring after they are on the page, found at any depth
function interactiveBlocks(blocks: any) {
  return blocks.flatMap((block: any) => {
    if (block.type === 'card') return interactiveBlocks(block.body);
    if (block.type === 'pair') return block.windows;
    if (block.type === 'beside') return [...interactiveBlocks(block.body), ...interactiveBlocks([block.media])];
    if (block.type === 'task') return block.editor ? [block.editor] : [];
    return OWN_BLOCKS.includes(block.type) ? [] : [block];
  });
}

function keepTaskSteps(article: any) {
  (article.sections || []).forEach((s: any) => {
    const block = (s.blocks || []).find((b: any) => b.type === 'task');
    const list = block && document.querySelector(`.course-article .ca-steps[data-section="${s.id}"]`);
    list?.addEventListener('change', () => {
      store.save(stepsKey(article, s.id), block.steps, [...list.querySelectorAll('input')].map(box => box.checked));
    });
  });
}

// The shared checklist component draws itself from its boxes, so ticking them again restores it
function keepChecklist(article: any, block: any) {
  const root = document.getElementById(block.id);
  if (!root) return;
  const key = store.storeKey(article.courseId, article.id, block.id);
  const boxes = [...root.querySelectorAll<HTMLInputElement>('input[type="checkbox"]')];
  const done = store.load(key, block.checkItems) || [];
  boxes.forEach((box, i) => {
    if (!done[i]) return;
    box.checked = true;
    box.dispatchEvent(new Event('change', { bubbles: true }));
  });
  root.addEventListener('change', () => store.save(key, block.checkItems, boxes.map(box => box.checked)));
}

export function init(article: any) {
  // a program started on the previous page must not keep this page waiting
  python.stop();
  const blocks = [...(article.intro || []), ...(article.sections || []).flatMap((s: any) => s.blocks || [])];
  interactiveBlocks(blocks).forEach((block: any) => {
    initComponent(block.type === 'code-playground' ? withStore(block, article) : block);
    if (block.type === 'interactive-checklist') keepChecklist(article, block);
  });
  (article.components || []).forEach(initComponent);
  keepTaskSteps(article);
  initQuizzes();
}
