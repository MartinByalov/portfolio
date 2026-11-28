// Course pages (lesson JSON with style "article") rendered in the same visual style as the blog posts

import { escapeText, formatInline, formatParagraphs } from '../utils/course-text.js';
import { renderComponent, initComponent } from '../renderer/registry.js';
import * as store from '../utils/course-store.js';
import * as python from '../utils/python-runner.js';

// Quiz options sit in two columns when every one of them is this short
const SHORT_OPTION = 28;
// Steps go through this many colours (ca-tone-0 and up in the stylesheet), then start over
const STEP_TONES = 10;

const stripNumber = title => String(title || '').replace(/^\d+(\.\d+)*\.?\s+/, '');

function card(title, body, id) {
  return `<div class="step-block"${id ? ` id="${escapeText(id)}"` : ''}>
    <div class="step-head"><h3>${formatInline(title)}</h3></div>
    <div class="step-body">${body}</div>
  </div>`;
}

function table(block) {
  const head = block.columns.map(column => `<th scope="col">${formatInline(column)}</th>`).join('');
  const rows = block.rows.map(row => `<tr>${row.map(cell => `<td>${formatInline(cell)}</td>`).join('')}</tr>`).join('');
  return `<div class="ca-table-wrap"><table class="ca-table"><thead><tr>${head}</tr></thead><tbody>${rows}</tbody></table></div>`;
}

function list(block) {
  const items = block.items.map(item => `<li><span><strong>${formatInline(item.title)}</strong>${item.text ? `<br>${formatInline(item.text)}` : ''}</span></li>`);
  return `<ul class="ilist ca-list">${items.join('')}</ul>`;
}

function links(block) {
  return `<div class="ca-links">${block.items.map(item => `
    <a class="ca-link" href="${escapeText(item.url)}" target="_blank" rel="noopener">
      <i class="${escapeText(item.icon || 'fas fa-link')}" aria-hidden="true"></i> ${escapeText(item.label)}
    </a>`).join('')}</div>`;
}

function questions(block) {
  return card(block.title, block.items.map(item => `
    <details class="ca-question">
      <summary>${formatInline(item.question)}</summary>
      <p>${formatInline(item.answer)}</p>
    </details>`).join(''));
}

// A question to answer before running the code; the output and the reason open on demand
function predict(block) {
  return `<details class="ca-question">
    <summary>${formatInline(block.question)}</summary>
    ${block.table ? table(block.table) : ''}
    ${block.output ? `<pre class="ca-output">${escapeText(block.output)}</pre>` : ''}
    ${block.explanation ? `<p>${formatInline(block.explanation)}</p>` : ''}
  </details>`;
}

// Two windows side by side; the question about the difference comes first
const pair = (block, context) => `${predict({ question: block.question, explanation: block.explanation })}
  <div class="ca-pair">${block.windows.map(w => renderBlock(w, context)).join('')}</div>`;

// A change for the reader to make in the code above
const tryIt = block => `<p class="cp-task"><i class="fas fa-pen-to-square" aria-hidden="true"></i><span>${formatInline(block.text)}</span></p>`;

// Components remember what the reader did under a key made of course, page and component
const withStore = (block, context) => ({ ...block, storeKey: store.storeKey(context.courseId, context.id, block.id) });
const stepsKey = (context, sectionId) => store.storeKey(context.courseId, context.id, `${sectionId}-steps`);

// Practice task done inside the page: tickable steps and, where it fits, a live editor
function task(block, context) {
  const done = store.load(stepsKey(context, context.sectionId), block.steps) || [];
  const steps = block.steps.map((step, i) => `<li><label><input type="checkbox"${done[i] ? ' checked' : ''}><span>${formatInline(step)}</span></label></li>`).join('');
  return card(block.title, `
    ${block.lead ? `<p class="ca-task-lead">${formatInline(block.lead)}</p>` : ''}
    <ul class="ca-steps" data-section="${escapeText(context.sectionId)}">${steps}</ul>
    ${block.editor ? renderComponent(withStore(block.editor, context)) : ''}`);
}

// A new order on every visit, so the place of an option says nothing about it
function shuffled(count) {
  const order = Array.from({ length: count }, (_, i) => i);
  for (let i = order.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [order[i], order[j]] = [order[j], order[i]];
  }
  return order;
}

function quiz(block) {
  const items = block.questions.map((q, i) => {
    const short = q.options.every(option => option.replace(/`/g, '').length <= SHORT_OPTION);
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
    const cards = [...set.querySelectorAll('.ca-quiz')];
    set.addEventListener('click', event => {
      const button = event.target.closest('.ca-option');
      if (!button) return;
      const item = button.closest('.ca-quiz');
      const right = button.dataset.index === item.dataset.correct;
      if (!item.dataset.first) item.dataset.first = right ? 'right' : 'wrong';
      item.querySelectorAll('.ca-option').forEach(o => o.classList.remove('is-right', 'is-wrong'));
      button.classList.add(right ? 'is-right' : 'is-wrong');
      const feedback = item.querySelector('.ca-quiz-feedback');
      const explanation = item.querySelector('.ca-quiz-explanation').innerHTML;
      feedback.className = `ca-quiz-feedback ${right ? 'is-right' : 'is-wrong'}`;
      feedback.innerHTML = right
        ? `<i class="fas fa-check" aria-hidden="true"></i><span><strong>Вярно.</strong> ${explanation}</span>`
        : '<i class="fas fa-xmark" aria-hidden="true"></i><span><strong>Не е вярно.</strong> Опитайте пак.</span>';
      if (cards.every(c => c.dataset.first)) {
        const correct = cards.filter(c => c.dataset.first === 'right').length;
        set.querySelector('.ca-quiz-result').textContent = `${correct} от ${cards.length} верни от първия опит`;
      }
    });
  });
}

function renderBlock(block, context) {
  switch (block.type) {
    case 'card': return card(block.title, block.body.map(b => renderBlock(b, context)).join(''), block.id);
    case 'text': return formatParagraphs(block.text);
    case 'table': return table(block);
    case 'list': return list(block);
    case 'callout': return `<div class="callout c-${escapeText(block.tone || 'blue')}"><strong>${escapeText(block.title)}</strong> ${formatInline(block.text)}</div>`;
    case 'links': return links(block);
    case 'questions': return questions(block);
    case 'predict': return predict(block);
    case 'try': return tryIt(block);
    case 'pair': return pair(block, context);
    case 'task': return task(block, context);
    case 'quiz-cards': return quiz(block);
    case 'code-playground': return renderComponent(withStore(block, context));
    default: return renderComponent(block);
  }
}

export function render(article) {
  const sections = article.sections || [];
  let step = 0;
  const pills = [];
  const body = sections.map(s => {
    const title = formatInline(stripNumber(s.title));
    let badge = '';
    // the whole step takes one colour: its badge and everything marked inside the section
    let tone = '';
    // Only content sections are numbered steps; tasks and questions carry no badge
    if (s.kind === 'content') {
      step += 1;
      tone = ` ca-step ca-tone-${(step - 1) % STEP_TONES}`;
      badge = `<span class="sh-badge ca-badge">Стъпка ${step}</span>`;
      pills.push(`<a href="#${escapeText(s.id)}" class="tut-header-pill">${step}. ${escapeText(stripNumber(s.title))}</a>`);
    }
    return `<section class="tut-section gp-section${tone}" id="${escapeText(s.id)}">
      <div class="sh">${badge}<h2>${title}</h2><div class="line"></div></div>
      ${(s.blocks || []).map(b => renderBlock(b, { courseId: article.courseId, id: article.id, sectionId: s.id })).join('')}
    </section>`;
  }).join('');

  return `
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
        ${(article.intro || []).map(b => renderBlock(b, { courseId: article.courseId, id: article.id })).join('')}
        ${body}
        ${(article.components || []).map(renderComponent).join('')}
      </main>
    </div>
  `;
}

// Blocks that need wiring after they are on the page, found at any depth
function interactiveBlocks(blocks) {
  return blocks.flatMap(block => {
    if (block.type === 'card') return interactiveBlocks(block.body);
    if (block.type === 'pair') return block.windows;
    if (block.type === 'task') return block.editor ? [block.editor] : [];
    return ['code-playground', 'interactive-checklist'].includes(block.type) ? [block] : [];
  });
}

function keepTaskSteps(article) {
  (article.sections || []).forEach(s => {
    const block = (s.blocks || []).find(b => b.type === 'task');
    const list = block && document.querySelector(`.course-article .ca-steps[data-section="${s.id}"]`);
    list?.addEventListener('change', () => {
      store.save(stepsKey(article, s.id), block.steps, [...list.querySelectorAll('input')].map(box => box.checked));
    });
  });
}

// The shared checklist component draws itself from its boxes, so ticking them again restores it
function keepChecklist(article, block) {
  const root = document.getElementById(block.id);
  if (!root) return;
  const key = store.storeKey(article.courseId, article.id, block.id);
  const boxes = [...root.querySelectorAll('input[type="checkbox"]')];
  const done = store.load(key, block.checkItems) || [];
  boxes.forEach((box, i) => {
    if (!done[i]) return;
    box.checked = true;
    box.dispatchEvent(new Event('change', { bubbles: true }));
  });
  root.addEventListener('change', () => store.save(key, block.checkItems, boxes.map(box => box.checked)));
}

export function init(article) {
  // a program started on the previous page must not keep this page waiting
  python.stop();
  const blocks = [...(article.intro || []), ...(article.sections || []).flatMap(s => s.blocks || [])];
  interactiveBlocks(blocks).forEach(block => {
    initComponent(block.type === 'code-playground' ? withStore(block, article) : block);
    if (block.type === 'interactive-checklist') keepChecklist(article, block);
  });
  (article.components || []).forEach(initComponent);
  keepTaskSteps(article);
  initQuizzes();
}
