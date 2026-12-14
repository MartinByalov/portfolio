// Lesson accordion component

import { initAccordion } from './accordion-behavior.js';
import { renderRichBlock, initRichBlock } from './lesson-media.js';
import { getCleanMediaInfo, isVideoMediaPath } from '../utils/media.js';
import * as InteractiveMatching from './interactive-matching.js';
import * as InteractiveFill from './interactive-fill.js';
import * as Emotiometer from './emotiometer.js';
import * as DragAndDrop from './drag-and-drop.js';
import * as SpotTheBug from './spot-the-bug.js';
import * as InteractiveChecklist from './interactive-checklist.js';
import * as TrueFalseSwipe from './true-false-swipe.js';
import * as WildcardVisualizer from './wildcard-visualizer.js';
import * as VennLogicDiagram from './venn-logic-diagram.js';
import * as BeforeAfterSlider from './before-after-slider.js';
import * as QueryBuilder from './query-builder.js';
import * as LiveSearchSandbox from './live-search-sandbox.js';
import * as CategorySorter from './category-sorter.js';
import * as SearchMissionLab from './search-mission-lab.js';
import * as AppleVsPravetzComparator from './apple-vs-pravetz-comparator.js';
import * as Infographic from './infographic.js';
import * as Tag from './tag.js';
import { renderComponent, initComponent } from '../renderer/registry.js';
import { formatInline } from '../utils/course-text.js';

function esc(s: unknown) {
  return String(s == null ? '' : s).replace(/[&<>"']/g, function (ch) {
    return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch as '&' | '<' | '>' | '"' | "'"];
  });
}

// Nested content blocks

function renderImageBlock(b: any) {
  const isVideo = isVideoMediaPath(b.src) || b.mediaType === 'video' || b.gifMode === true;
  if (isVideo) {
    const posterAttr = b.poster ? ' poster="' + esc(b.poster) + '"' : '';
    const onError = 'window.__portfolioMediaFallback && window.__portfolioMediaFallback(this)';
    return '<figure class="lb-image' + (b.col ? ' lb-col' : '') + '">'
      + '<video class="lesson-video-gif" src="' + esc(b.src) + '" data-media-src="' + esc(b.src) + '"' + posterAttr + ' aria-label="' + esc(b.alt || '') + '" autoplay loop muted playsinline preload="auto" disablepictureinpicture onerror="' + onError + '"></video>'
      + '</figure>';
  }
  return '<figure class="lb-image' + (b.col ? ' lb-col' : '') + '">'
    + '<img src="' + esc(b.src) + '" data-media-src="' + esc(b.src) + '" alt="' + esc(b.alt || '') + '" loading="lazy" onerror="window.__portfolioMediaFallback && window.__portfolioMediaFallback(this)">'
    + '</figure>';
}

function getCleanDescription(desc: any) {
  if (!desc) return '';
  return String(desc).replace(/(?:[\.\,\s\-\—]*)(?:\(|\[)?(?:Файл|файл|File|file):\s*([a-zA-Z0-9_\-\.\/]+)(?:\)|\])?/gi, '').trim();
}

function renderImagePlaceholderBlock(b: any) {
  const label = b.label || b.title || 'Място за екранна снимка';
  const imageAlt = b.alt || label;
  const desc = b.description || b.desc || '';
  const cleanDesc = getCleanDescription(desc);
  const rawPath = b.src || b.path || b.fileName || '';
  const isVideo = isVideoMediaPath(rawPath) || b.mediaType === 'video' || b.gifMode === true;
  const icon = b.icon || (isVideo ? 'fas fa-film' : 'fas fa-image');
  const stepText = b.step || b.badge || (isVideo ? 'Видео (GIF режим)' : 'Екранна снимка (Placeholder)');
  const fileIcon = isVideo ? 'fas fa-file-video' : 'fas fa-file-image';
  const posterAttr = b.poster ? ' poster="' + esc(b.poster) + '"' : '';
  const isMini = b.size === 'mini' || b.variant === 'mini' || b.size === 'compact' || b.variant === 'compact';
  const isFloat = b.float === 'right' || b.align === 'right';
  const hideMetadata = b.hideMetadata === true;

  const { fullPath, relativePath, fileName } = getCleanMediaInfo(rawPath);
  const displayTitle = label;
  const displayFile = relativePath || fileName;

  const mediaSrcAttr = ' data-media-src="' + esc(relativePath || rawPath) + '"';
  const miniOnLoadVideo = "const c = this.closest('.lesson-inline-media-card'); if(c){ c.classList.add('image-loaded'); c.classList.remove('image-failed'); } this.play().catch(function(){});";
  const miniOnErrVideo = "if(window.__portfolioMediaFallback && window.__portfolioMediaFallback(this)) return; const c = this.closest('.lesson-inline-media-card'); if(c){ c.classList.remove('image-loaded'); c.classList.add('image-failed'); }";

  const fullOnLoadVideo = "const c = this.closest('.image-placeholder-wrapper'); if(c){ c.classList.add('image-loaded'); c.classList.remove('image-failed'); } this.play().catch(function(){});";
  const fullOnErrVideo = "if(window.__portfolioMediaFallback && window.__portfolioMediaFallback(this)) return; const c = this.closest('.image-placeholder-wrapper'); if(c){ c.classList.remove('image-loaded'); c.classList.add('image-failed'); }";

  if (isMini) {
    const wrapClass = isFloat ? 'lesson-media-float' : 'lesson-inline-media-wrap';
    const wrapStyle = isFloat ? '' : 'margin: 1rem 0; max-width: 260px;';
    const miniMediaEl = rawPath
      ? (isVideo
          ? '<video src="' + esc(fullPath || rawPath) + '"' + mediaSrcAttr + posterAttr + ' aria-label="' + esc(imageAlt) + '" autoplay loop muted playsinline preload="auto" disablepictureinpicture class="lesson-placeholder-video" onloadeddata="' + miniOnLoadVideo + '" onerror="' + miniOnErrVideo + '"></video>'
          : '<img src="' + esc(fullPath || rawPath) + '"' + mediaSrcAttr + ' alt="' + esc(imageAlt) + '" loading="eager" class="lesson-placeholder-img" onload="const c = this.closest(\'.lesson-inline-media-card\'); if(c){ c.classList.add(\'image-loaded\'); c.classList.remove(\'image-failed\'); }" onerror="if(window.__portfolioMediaFallback && window.__portfolioMediaFallback(this)) return; const c = this.closest(\'.lesson-inline-media-card\'); if(c){ c.classList.remove(\'image-loaded\'); c.classList.add(\'image-failed\'); }">')
      : '';
    return '<div class="' + wrapClass + '"' + (wrapStyle ? ' style="' + wrapStyle + '"' : '') + '>'
      + '<div class="lesson-inline-media-card">'
      + miniMediaEl
      + '<div class="lesson-micro-placeholder-box">'
      + '<span class="lesson-micro-badge"><i class="' + esc(icon) + '"></i> ' + esc(stepText) + '</span>'
      + '<div class="lesson-micro-title">' + esc(displayTitle) + '</div>'
      + (displayFile ? '<div class="lesson-micro-path" title="Очакван файл: ' + esc(displayFile) + '"><i class="' + fileIcon + '" style="margin-right: 4px;"></i>' + esc(fileName || displayFile) + '</div>' : '')
      + '</div>'
      + '</div>'
      + '</div>';
  }

  const fullMediaEl = rawPath
    ? (isVideo
        ? '<video src="' + esc(fullPath || rawPath) + '"' + mediaSrcAttr + posterAttr + ' aria-label="' + esc(imageAlt) + '" autoplay loop muted playsinline preload="auto" disablepictureinpicture class="lesson-placeholder-video" onloadeddata="' + fullOnLoadVideo + '" onerror="' + fullOnErrVideo + '"></video>'
        : '<img src="' + esc(fullPath || rawPath) + '"' + mediaSrcAttr + ' alt="' + esc(imageAlt) + '" loading="eager" class="lesson-placeholder-img" onload="const c = this.closest(\'.image-placeholder-wrapper\'); if(c){ c.classList.add(\'image-loaded\'); c.classList.remove(\'image-failed\'); }" onerror="if(window.__portfolioMediaFallback && window.__portfolioMediaFallback(this)) return; const c = this.closest(\'.image-placeholder-wrapper\'); if(c){ c.classList.remove(\'image-loaded\'); c.classList.add(\'image-failed\'); }">')
    : '';

  const side = Number(b.side) || 0;
  const fill = b.fill === true ? ' lb-image-fill' : '';

  return '<figure class="lb-image image-placeholder-wrapper' + (side ? ' lesson-media-side' : '') + fill + '" style="margin: 1.5rem 0; text-align: center;' + (side ? ' --side: ' + side + 'px;' : '') + '">'
    + fullMediaEl
    + '<div class="lesson-image-placeholder">'
    + '<div class="placeholder-badge"><i class="' + (isVideo ? 'fas fa-film' : 'fas fa-camera') + '"></i> ' + esc(stepText)
    + (fileName ? ' <span class="placeholder-filename-badge" style="margin-left: 8px; font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace; font-weight: 700; text-transform: none; color: #1e40af; background: #dbeafe; padding: 2px 8px; border-radius: 4px; border: 1px solid #bfdbfe;"><i class="' + fileIcon + '" style="margin-right: 4px;"></i>' + esc(fileName) + '</span>' : '')
    + '</div>'
    + '<div class="placeholder-body">'
    + '<div class="placeholder-icon-wrap"><i class="' + esc(icon) + '"></i></div>'
    + '<div class="placeholder-text-wrap">'
    + (hideMetadata ? '' : '<h4 class="placeholder-heading">' + esc(displayTitle) + '</h4>')
    + (hideMetadata || !desc ? '' : '<p class="placeholder-desc">' + esc(desc) + '</p>')
    + (displayFile ? '<div class="placeholder-file-path" style="margin-top: 10px; display: inline-flex; align-items: center; gap: 6px; font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace; font-size: 0.84rem; font-weight: 600; color: #334155; background: #e2e8f0; padding: 4px 10px; border-radius: 6px; border: 1px solid #cbd5e1;"><i class="' + fileIcon + '" style="color: #64748b;"></i> <span>Очакван файл:</span> <code style="color: #0f172a; background: #ffffff; padding: 2px 6px; border-radius: 4px; border: 1px solid #cbd5e1;">' + esc(displayFile) + '</code></div>' : '')
    + '</div>'
    + '</div>'
    + '</div>'
    + '</figure>';
}

function renderGalleryBlock(b: any) {
  const cols = Number(b.columns);
  const colAttr = Number.isInteger(cols) && cols > 0 ? ' data-columns="' + cols + '"' : '';
  const figs = (b.items || []).map((g: any) =>
    '<figure class="lb-gallery-item">'
    + '<img src="' + esc(g.src) + '" alt="' + esc(g.alt || '') + '" loading="lazy">'
    + (g.title ? '<figcaption>' + esc(g.title) + '</figcaption>' : '')
    + '</figure>'
  ).join('');
  return '<div class="lb-gallery"' + (b.id ? ' id="' + esc(b.id) + '"' : '') + '>'
    + (b.title ? '<div class="lb-gallery-title">' + esc(b.title) + '</div>' : '')
    + '<div class="lb-gallery-grid"' + colAttr + '>' + figs + '</div>'
    + '</div>';
}

function renderVizBlock(b: any) {
  const d = b.diagram || {};
  const nodes = d.nodes || b.nodes || b.steps || [];
  const flow = d.flow || b.flow || '';
  const layout = d.layout || b.layout || 'flow';
  const split = layout === 'split';

  const nodeHtml = nodes.map((n: any, i: number) => {
    const img = n.image
      ? '<div class="viz-node-img"><img src="' + esc(n.image) + '" alt="' + esc(n.label || '') + '" loading="lazy"></div>'
      : '';
    return '<div class="viz-node step-pop" style="animation-delay:' + (i * 140) + 'ms">'
      + img
      + '<div class="viz-node-label">' + esc(n.label || '') + '</div>'
      + (n.description ? '<div class="viz-node-desc">' + esc(n.description) + '</div>' : '')
      + '</div>';
  }).join(split ? '' : '<div class="viz-link">&#8594;</div>');

  return '<div class="lb-viz' + (b.col ? ' lb-col' : '') + '"' + (b.id ? ' id="' + esc(b.id) + '"' : '') + '>'
    + (b.title ? '<div class="lb-viz-title">' + esc(b.title) + '</div>' : '')
    + (flow ? '<div class="viz-flow">' + esc(flow) + '</div>' : '')
    + '<div class="viz-nodes' + (split ? ' split' : '') + '">' + nodeHtml + '</div>'
    + '</div>';
}

// Text on the left, its picture on the right (stacked on narrow screens)
function renderBesideBlock(b: any): string {
  const body: string = (b.body || []).map(renderBlock).join('');
  const media: string = b.media ? renderBlock(b.media) : '';
  return '<div class="lb-beside"' + (b.id ? ' id="' + esc(b.id) + '"' : '') + (b.minShare ? ' data-min-share="' + Number(b.minShare) + '"' : '') + '>'
    + '<div class="lb-beside-main">' + body + '</div>'
    + '<div class="lb-beside-media">' + media + '</div>'
    + '</div>';
}

// Picture in the middle with equal columns of blocks on both sides
function renderFlankBlock(b: any): string {
  const side = (list: any) => '<div class="lb-flank-side">' + (list || []).map(renderBlock).join('') + '</div>';
  return '<div class="lb-flank"' + (b.id ? ' id="' + esc(b.id) + '"' : '') + '>'
    + side(b.left) + '<div class="lb-flank-media">' + (b.media ? renderBlock(b.media) : '') + '</div>' + side(b.right)
    + '</div>';
}

// Picks the picture column width at which the picture and the text are closest to the same height
function fitBeside(el: HTMLElement) {
  const main = el.querySelector<HTMLElement>(':scope > .lb-beside-main');
  const media = el.querySelector<HTMLElement>(':scope > .lb-beside-media');
  if (!main || !media) return;
  let lastWidth = 0;
  const fit = () => {
    const width = el.clientWidth;
    if (!width) return;
    lastWidth = width;
    el.style.removeProperty('--beside-media');
    let best = 0, bestDiff = Infinity;
    for (let share = Number(el.dataset.minShare) || 0.36; share <= 0.58; share += 0.01) {
      const px = Math.round(width * share);
      el.style.setProperty('--beside-media', px + 'px');
      const diff = Math.abs(main.offsetHeight - media.offsetHeight);
      if (diff < bestDiff) { best = px; bestDiff = diff; }
    }
    el.style.setProperty('--beside-media', best + 'px');
  };
  // fires also when a closed accordion item is opened
  new ResizeObserver(() => { if (el.clientWidth !== lastWidth) fit(); }).observe(el);
  media.addEventListener('load', fit, true);
  media.addEventListener('loadeddata', fit, true);
  document.fonts?.ready.then(fit);
}

function renderSubsectionBlock(b: any) {
  const inner = (b.content || []).map(renderBlock).join('');
  return '<div class="lb-subsection">'
    + (b.heading ? '<h4 class="lb-subsection-heading">' + esc(b.heading) + '</h4>' : '')
    + inner
    + '</div>';
}

function renderFeatureListBlock(b: any) {
  const items = (b.items || []).map((it: any) =>
    '<li><i class="fas fa-check"></i><span>' + esc(it) + '</span></li>'
  ).join('');
  return '<div class="lb-feature-list"' + (b.id ? ' id="' + esc(b.id) + '"' : '') + '>'
    + (b.title ? '<div class="lb-feature-title">' + esc(b.title) + '</div>' : '')
    + '<ul class="lb-feature-items">' + items + '</ul>'
    + (b.advantage ? '<div class="lb-feature-advantage"><span>' + esc(b.advantage) + '</span></div>' : '')
    + '</div>';
}


function renderQuizBlock(b: any) {
  const questions = (b.questions || []).map((q: any, qi: any) => {
    const options = (q.options || []).map((opt: any, oi: any) =>
      '<label>'
      + '<input type="radio" name="' + esc(b.id || 'quiz') + '-q' + qi + '" value="' + oi + '">'
      + formatInline(opt)
      + '</label>'
    ).join('');

    const qText = '<span class="matching-num">' + (qi + 1) + '</span><span>' + formatInline(String(q.question).replace(/^\s*\d+[\.\)]\s*/, '')) + '</span>';
    const expl = q.explanation
      ? '<div class="quiz-explanation" style="display:none;"><i class="fas fa-lightbulb"></i> <span>' + formatInline(q.explanation) + '</span></div>'
      : '';

    return '<div class="quiz-question" data-correct="' + esc(q.correctIndex) + '">'
      + '<p class="quiz-question-text">' + qText + '</p>'
      + '<div class="quiz-options">' + options + '</div>'
      + expl
      + '</div>';
  }).join('');

  return '<form class="quiz-form quiz-task"' + (b.id ? ' id="' + esc(b.id) + '-form"' : '') + '>'
    + (b.title ? '<header class="quiz-task-header"><h3>' + esc(b.title) + '</h3></header>' : '')
    + questions
    + '<div class="quiz-actions">'
    + '<button type="button" class="btn-activity quiz-submit">Провери</button>'
    + '<button type="button" class="btn-activity quiz-reset" style="display:none;">Нов опит</button>'
    + '</div>'
    + '<div class="quiz-result" style="display:none;"></div>'
    + '</form>';
}

function initQuizBlock(root: HTMLElement, b: any) {
  // Find quiz scope matching rendered element id
  const scope = b.id
    ? (root.querySelector('#' + CSS.escape(b.id)) || root.querySelector('#' + CSS.escape(b.id + '-form')) || root)
    : root;
  if (!scope) return;
  const form = scope.tagName === 'FORM' ? scope as HTMLFormElement : scope.querySelector<HTMLFormElement>('.quiz-form');
  if (!form) return;

  const submitBtn = form.querySelector<HTMLElement>('.quiz-submit');
  const resetBtn = form.querySelector<HTMLElement>('.quiz-reset');
  const resultBox = form.querySelector<HTMLElement>('.quiz-result');
  const questions = form.querySelectorAll('.quiz-question');
  if (!submitBtn || !resetBtn || !resultBox) return;

  const showResult = (text: string, type: any) => {
    resultBox.textContent = text;
    resultBox.style.display = 'block';
    resultBox.className = 'quiz-result quiz-result-' + type;
  };

  submitBtn.addEventListener('click', () => {
    const formData = new FormData(form);
    let answered = 0;
    questions.forEach((q: any) => {
      const name = q.querySelector('input').name;
      if (formData.has(name)) answered++;
    });

    if (answered < questions.length) {
      showResult('Моля, отговорете на всички въпроси преди проверка!', 'error');
      return;
    }

    let score = 0;
    questions.forEach((q: any) => {
      const correct = q.dataset.correct;
      const name = q.querySelector('input').name;
      const userChoice = formData.get(name);

      q.querySelectorAll('label').forEach((label: any) => {
        const input = label.querySelector('input');
        label.classList.remove('correct', 'incorrect');
        if (input.value === correct) label.classList.add('correct');
        if (input.checked && input.value !== correct) label.classList.add('incorrect');
        input.disabled = true;
      });

      if (userChoice === correct) score++;
      const expl = q.querySelector('.quiz-explanation');
      if (expl) expl.style.display = 'flex';
    });

    showResult('Резултат: ' + score + ' от ' + questions.length + ' верни.', 'info');
    submitBtn.style.display = 'none';
    resetBtn.style.display = 'inline-block';
  });

  resetBtn.addEventListener('click', () => {
    form.reset();
    questions.forEach((q: any) => {
      q.querySelectorAll('label').forEach((label: any) => {
        label.classList.remove('correct', 'incorrect');
        label.querySelector('input').disabled = false;
      });
      const expl = q.querySelector('.quiz-explanation');
      if (expl) expl.style.display = 'none';
    });
    resultBox.style.display = 'none';
    submitBtn.style.display = 'inline-block';
    resetBtn.style.display = 'none';
  });
}

function formatMarkdown(text: string) {
  if (!text) return '';
  let s = String(text);
  s = s.replace(/### (.*?)(?:\n|$)/g, '<h4 class="wb-task-heading">$1</h4>\n');
  s = s.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
  s = s.replace(/\*(.*?)\*/g, '<em>$1</em>');
  const blocks = s.split(/\n\s*\n/).map(b => {
    b = b.trim();
    if (!b) return '';
    if (/^<(h[1-6]|p|div|ul|ol|table|blockquote|figure)/i.test(b)) return b;
    return '<p>' + b.replace(/\n/g, '<br>') + '</p>';
  });
  return blocks.join('');
}

function renderBlock(b: any) {
  switch (b.type) {
    case 'text':                   
      const toneCls = b.tone ? ' lb-tone-' + esc(b.tone) : '';
      return '<div class="lb-text' + toneCls + '">' + formatMarkdown(b.content || '') + '</div>';
    case 'feature-list':           return renderFeatureListBlock(b);
    case 'image':                  return renderImageBlock(b);
    case 'image-placeholder':      return renderImagePlaceholderBlock(b);
    case 'image-gallery':          return renderGalleryBlock(b);
    case 'visualization':          return b.visualType ? renderRichBlock(b) : renderVizBlock(b);
    case 'infographic':            return b.sections ? Infographic.render(b) : renderRichBlock(b);
    case 'ui-mockup':
    case 'table':
    case 'glossary-list':
    case 'titled-image':
    case 'media-types':
    case 'video':                  return renderRichBlock(b);
    case 'subsection':             return renderSubsectionBlock(b);
    case 'beside':                 return renderBesideBlock(b);
    case 'flank':                  return renderFlankBlock(b);
    case 'quiz':                   return renderQuizBlock(b);
    case 'interactive-matching':   return InteractiveMatching.render(b);
    case 'interactive-fill':       return InteractiveFill.render(b);
    case 'emotiometer':            return Emotiometer.render(b);
    case 'spot-the-bug':           return SpotTheBug.render(b);
    case 'interactive-checklist':  return InteractiveChecklist.render(b);
    case 'true-false-swipe':       return TrueFalseSwipe.render(b);
    case 'drag-and-drop':          return DragAndDrop.render(b);
    case 'wildcard-visualizer':    return WildcardVisualizer.render(b);
    case 'venn-logic-diagram':     return VennLogicDiagram.render(b);
    case 'before-after-slider':    return BeforeAfterSlider.render(b);
    case 'query-builder':          return QueryBuilder.render(b);
    case 'live-search-sandbox':    return LiveSearchSandbox.render(b);
    case 'category-sorter':        return CategorySorter.render(b);
    case 'search-mission-lab':     return SearchMissionLab.render(b);
    case 'apple-vs-pravetz-comparator':   return AppleVsPravetzComparator.render(b);
    case 'tag':                    return Tag.render(b);
    case 'accordion':              return render(b);
    default:                       return renderComponent(b);
  }
}

// Component renderer

let hasFirstAccordionRendered = false;

export function resetAccordionState() {
  hasFirstAccordionRendered = false;
}

export function render(comp: ComponentData) {
  const isFirstOnPage = !hasFirstAccordionRendered;
  hasFirstAccordionRendered = true;

  const startClosed = comp.options && comp.options.startClosed === true;
  const items = (comp.items || []).map((it: any, i: number) => {
    const toneCls = it.tone ? ' tone-' + esc(it.tone) : '';
    const variantCls = it.variant ? ' tag-' + esc(it.variant) : '';
    const toneIco = it.tone && it.icon
      ? '<span class="acc-tone-ico"><i class="' + esc(it.icon) + '"></i></span>'
      : '';
    const isActive = it.defaultOpen === true || (isFirstOnPage && !startClosed && it.defaultOpen !== false && i === 0);
    return '<div class="accordion-item' + (isActive ? ' active' : '') + toneCls + variantCls + '"'
      + (it.id ? ' id="' + esc(it.id) + '"' : '') + '>'
      + '<div class="accordion-header">'
      + toneIco
      + '<span class="card-title">' + esc(it.title || '') + '</span>'
      + '<i class="fas fa-chevron-down card-icon-mini"></i>'
      + '</div>'
      + '<div class="accordion-content">'
      + (it.content || []).map(renderBlock).join('')
      + '</div>'
      + '</div>';
  }).join('');

  const align = (comp.options && comp.options.titleAlign) || 'left';
  const stretch = comp.options && comp.options.itemsAlign === 'stretch';

  return '<section class="component accordion' + (stretch ? ' items-stretch' : '') + '"'
    + ' data-title-align="' + esc(align) + '"'
    + ' id="' + esc(comp.id || '') + '">'
    + (comp.heading ? '<h2 class="component-heading">' + esc(comp.heading) + '</h2>' : '')
    + '<div class="accordion">' + items + '</div>'
    + '</section>';
}

function initBlock(b: any, root: HTMLElement) {
  if (!b) return;
  initComponent(b);
  if (b.type === 'ui-mockup' || b.type === 'visualization') initRichBlock(b, root);
  if (b.type === 'quiz' && b.id) initQuizBlock(root, b);
  if (b.type === 'accordion') init(b);
  if (b.type === 'subsection' && Array.isArray(b.content)) {
    b.content.forEach((subB: any) => initBlock(subB, root));
  }
  if (b.type === 'flank') {
    [...(b.left || []), b.media, ...(b.right || [])].forEach((subB: any) => initBlock(subB, root));
  }
  if (b.type === 'beside') {
    (b.body || []).forEach((subB: any) => initBlock(subB, root));
    if (b.media) initBlock(b.media, root);
  }
}

export function init(comp: ComponentData) {
  const root = document.getElementById(comp.id);
  if (!root) return;
  const accordion = root.querySelector<HTMLElement>('.accordion')!;
  const singleOpen = comp.options && comp.options.singleOpen === true;
  initAccordion(accordion, { singleOpen });

  // sync inline display with the pre-rendered .active class (first item open)
  accordion.querySelectorAll<HTMLElement>('.accordion-item').forEach(item => {
    const content = item.querySelector<HTMLElement>('.accordion-content');
    if (content) content.style.display = item.classList.contains('active') ? 'block' : 'none';
  });

  // wire up embedded interactive blocks inside items' content
  (comp.items || []).forEach((it: any) => {
    (it.content || []).forEach((b: any) => initBlock(b, root));
  });
  root.querySelectorAll<HTMLElement>('.lb-beside').forEach(fitBeside);
}