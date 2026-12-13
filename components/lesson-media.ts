// Rich-media lesson blocks component

import * as Infographic from './infographic.js';
import { isVideoMediaPath } from '../utils/media.js';

function esc(s: unknown) {
  return String(s == null ? '' : s).replace(/[&<>"']/g, function (ch) {
    return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch as '&' | '<' | '>' | '"' | "'"];
  });
}

// Pastel card background from hex color
function tint(color: any) {
  const c = esc(color);
  return /^#[0-9a-fA-F]{6}$/.test(c) ? c + '22' : c;
}

// The ten palette colours (GUIDELINES A7). Any colour in a lesson is snapped to the nearest one.
const PALETTE = ['#2563eb', '#d97706', '#7c3aed', '#059669', '#dc2626', '#0891b2', '#db2777', '#4f46e5', '#0f766e', '#475569'];

function rgb(hex: string) {
  const n = parseInt(hex.slice(1), 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

function pal(color: any) {
  const c = String(color || '');
  if (!/^#[0-9a-fA-F]{6}$/.test(c)) return PALETTE[0];
  const a = rgb(c);
  let best = PALETTE[0];
  let bestD = Infinity;
  PALETTE.forEach(function (p) {
    const b = rgb(p);
    const d = (a[0] - b[0]) ** 2 + (a[1] - b[1]) ** 2 + (a[2] - b[2]) ** 2;
    if (d < bestD) { bestD = d; best = p; }
  });
  return best;
}

// Inline style that sets the card colour; palette.css-style tint and edge come from .viz-k in components.css
// Colour is an accent, not decoration: blocks are neutral unless the block sets "colored": true
let colored = false;
function kStyle(color: any, accent?: any) {
  return colored || accent ? ' style="--k:' + pal(color) + '"' : '';
}

function ico(cls: any, fallback: string) {
  return '<i class="' + esc(cls || fallback) + '"></i>';
}

// Common card wrapper matching lesson styling
function vizWrapper(b: any, innerHtml: any) {
  const showTitle = b.title && b.type !== 'video';
  return '<div class="lb-viz"' + (b.id ? ' id="' + esc(b.id) + '"' : '') + '>'
    + (showTitle ? '<div class="lb-viz-title' + (b.titlePill ? ' lb-viz-pill' : '') + '">' + esc(b.title) + '</div>' : '')
    + (b.subtitle ? '<div class="lb-viz-sub">' + esc(b.subtitle) + '</div>' : '')
    + innerHtml
    + '</div>';
}

// Split-diagram visualization

function renderSplitDiagram(spec: any) {
  const c = spec.centerNode || {};
  const branches = (spec.branches || []).map((br: any) =>
    '<div class="sd-branch viz-k"' + kStyle(br.color) + '>'
    + '<div class="viz-ico">' + ico(br.iconClass, 'fas fa-circle') + '</div>'
    + '<div class="sd-branch-label">' + esc(br.label || '') + '</div>'
    + (br.subtext ? '<div class="sd-branch-sub">' + esc(br.subtext) + '</div>' : '')
    + '</div>'
  ).join('');
  return '<div class="split-diagram">'
    + '<div class="sd-center">' + esc(c.label || '') + '</div>'
    + '<div class="sd-connector"></div>'
    + '<div class="sd-branches" style="--n:' + (spec.branches || []).length + '">' + branches + '</div>'
    + '</div>';
}

// Tree-diagram visualization

function renderTreeDiagram(spec: any) {
  const nodes = (spec.nodes || []).slice().sort((a: any, b: any) => (a.level || 0) - (b.level || 0));
  const rows = nodes.map((n: any) =>
    '<div class="tree-node viz-k"' + kStyle(n.color) + '>'
    + '<div class="viz-ico">' + ico(n.icon, 'fas fa-circle') + '</div>'
    + '<div class="tree-node-body">'
    + '<span class="tree-node-title">' + esc(n.title || '') + '</span>'
    + (n.subtitle ? '<span class="tree-node-sub">' + esc(n.subtitle) + '</span>' : '')
    + '</div></div>'
  ).join('<div class="tree-connector"><i class="fas fa-chevron-down"></i></div>');
  return '<div class="tree-diagram">' + rows + '</div>';
}

// Mindmap visualization

function renderMindmap(spec: any) {
  const c = spec.center || {};
  const nodes = spec.nodes || [];
  const half = Math.ceil(nodes.length / 2);
  const nodeHtml = (n: any) =>
    '<div class="mm-node viz-k"' + kStyle(n.color) + '>'
    + '<div class="viz-ico">' + ico(n.icon, 'fas fa-star') + '</div>'
    + '<div class="mm-node-body">'
    + '<div class="mm-node-title">' + esc(n.title || '') + '</div>'
    + (n.desc ? '<div class="mm-node-desc">' + esc(n.desc) + '</div>' : '')
    + '</div>'
    + '</div>';
  return '<div class="mindmap">'
    + '<div class="mm-col mm-left">' + nodes.slice(0, half).map(nodeHtml).join('') + '</div>'
    + '<div class="mm-center">' + esc(c.title || '') + '</div>'
    + '<div class="mm-col mm-right">' + nodes.slice(half).map(nodeHtml).join('') + '</div>'
    + '</div>';
}

// Horizontal flowchart visualization

function renderFlowchart(spec: any) {
  const steps = (spec.steps || []).map((s: any) =>
    '<div class="flow-step viz-k"' + kStyle(s.color, s.accent) + '>'
    + '<span class="flow-step-num">' + esc(s.step || '') + '</span>'
    + '<div class="flow-step-title">' + esc(s.title || '') + '</div>'
    + (s.desc ? '<div class="flow-step-desc">' + esc(s.desc) + '</div>' : '')
    + '</div>'
  ).join('<div class="flow-arrow"><i class="fas fa-chevron-right"></i></div>');
  const warn = String(spec.footerWarning || '').replace(/^[^\p{L}\p{N}]+/u, '');
  return '<div class="flow-steps">' + steps + '</div>'
    + (warn ? '<div class="flow-warning"><i class="fas fa-triangle-exclamation"></i><span>' + esc(warn) + '</span></div>' : '');
}

// Card grid: icon, title and a short text per card (columns: 2-4)
function renderCardGrid(spec: any) {
  const cols = Math.min(4, Math.max(1, Number(spec.columns) || 3));
  const cards = (spec.cards || []).map((c: any) => {
    const tile = c.logo
      ? '<div class="viz-ico viz-logo">' + renderLoopingMedia(c.logo, c.title || '').replace('<img ', '<img class="no-lightbox" ') + '</div>'
      : c.logoIcon
        ? '<div class="viz-ico viz-logo">' + ico(c.logoIcon, 'fas fa-circle') + '</div>'
        : '<div class="viz-ico"' + (spec.iconColor ? ' style="background:' + pal(spec.iconColor) + '"' : '') + '>' + ico(c.icon, 'fas fa-circle') + '</div>';
    return '<div class="cg-card viz-k"' + kStyle(spec.tone || c.color) + '>'
      + tile
      + '<div class="cg-body">'
      + '<div class="cg-title">' + esc(c.title || '') + '</div>'
      + (c.text ? '<div class="cg-text">' + esc(c.text) + '</div>' : '')
      + '</div>'
      + '</div>';
  }).join('');
  return '<div class="card-grid cols-' + cols + '">' + cards + '</div>';
}

// Two or more columns of short points, each column with its own colour
function renderCompareLists(spec: any) {
  const cols = (spec.columns || []).map((col: any) =>
    '<div class="cl-col viz-k"' + kStyle(col.color) + '>'
    + '<div class="cl-head"><div class="viz-ico">' + ico(col.icon, 'fas fa-circle') + '</div>'
    + '<div class="cl-title">' + esc(col.title || '') + '</div></div>'
    + '<ul class="cl-list">' + (col.items || []).map((it: any) =>
      '<li><i class="' + esc(col.itemIcon || 'fas fa-check') + '"></i><span>' + esc(it) + '</span></li>'
    ).join('') + '</ul>'
    + '</div>'
  ).join('');
  return '<div class="compare-lists">' + cols + '</div>';
}

// Infographic grid component

function renderRiskGrid(spec: any) {
  const cards = (spec.cards || []).map((card: any) =>
    '<div class="cg-card viz-k"' + kStyle(spec.tone || card.color) + '>'
    + '<div class="viz-ico">' + ico(card.icon, 'fas fa-triangle-exclamation') + '</div>'
    + '<div class="cg-body">'
    + '<div class="cg-title">' + esc(card.title || '') + '</div>'
    + (card.subtext ? '<div class="cg-text">' + esc(card.subtext) + '</div>' : '')
    + '</div>'
    + '</div>'
  ).join('');
  return '<div class="card-grid cols-3">' + cards + '</div>';
}

function renderChecklist(spec: any) {
  const items = (spec.items || []).map((it: any, i: number) =>
    '<div class="checklist-item viz-k"' + kStyle(it.color) + '>'
    + '<span class="checklist-badge">' + (i + 1) + '</span>'
    + '<div class="checklist-body">'
    + '<div class="checklist-q">' + esc(it.question || '') + '</div>'
    + (it.sub ? '<div class="checklist-sub">' + esc(it.sub) + '</div>' : '')
    + '</div>'
    + '</div>'
  ).join('');
  return '<div class="checklist">' + items + '</div>';
}

// Table component

function renderTable(b: any) {
  const head = (b.headers || []).map((h: any) => '<th>' + esc(h) + '</th>').join('');
  const body = (b.rows || []).map((r: any) =>
    '<tr>' + (r || []).map((cell: any) => '<td>' + esc(cell) + '</td>').join('') + '</tr>'
  ).join('');
  return '<div class="lb-table-wrap"' + (b.id ? ' id="' + esc(b.id) + '"' : '') + '>'
    + (b.intro ? '<p class="lb-table-intro">' + esc(b.intro) + '</p>' : '')
    + '<table class="lb-table"><thead><tr>' + head + '</tr></thead><tbody>' + body + '</tbody></table>'
    + '</div>';
}

// Image blocks

function deriveLocalAssetFallback(src: string) {
  const s = String(src || '').trim();
  const cdnMatch = s.match(/^https?:\/\/it-media-assets\.pages\.dev\/(.+)$/i);
  if (cdnMatch) return '/' + cdnMatch[1].replace(/^\/+/, '');
  if (/^https?:\/\//i.test(s) || s.startsWith('data:')) return '';
  return s ? '/' + s.replace(/^\/+/, '') : '';
}

if (typeof window !== 'undefined' && !window.__initDezoomVideo) {
  window.__initDezoomVideo = function(video) {
    if (!video || video.dataset.dezoomBound) return;
    const factor = parseFloat(video.dataset.dezoom);
    if (!factor || factor <= 1) return;
    video.dataset.dezoomBound = 'true';
    const tick = () => {
      if (!video.isConnected) return;
      if (video.duration && Number.isFinite(video.duration)) {
        const p = Math.min(1, Math.max(0, video.currentTime / video.duration));
        const scale = 1 / (1 + (factor - 1) * p);
        video.style.transform = `scale(${scale.toFixed(4)})`;
      }
      requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  };
}

function renderLoopingMedia(src: string, alt: string, opts: any = {}) {
  if (isVideoMediaPath(src)) {
    const dezoom = opts.dezoom && Number(opts.dezoom) > 1 ? Number(opts.dezoom) : 0;
    const noAudio = opts.noAudio === true;
    const cls = dezoom ? 'lesson-video-gif lesson-video-dezoom' : 'lesson-video-gif';
    const dezoomAttrs = dezoom
      ? ' data-dezoom="' + dezoom + '" onloadedmetadata="window.__initDezoomVideo && window.__initDezoomVideo(this)"'
      : '';
    const audioAttrs = noAudio
      ? ' data-no-audio="true" onvolumechange="this.muted=true;this.volume=0;"'
      : '';
    const videoHtml = '<video class="' + cls + '" src="' + esc(src) + '" aria-label="' + esc(alt)
      + '" title="Кликнете за преглед в пълен размер" autoplay loop muted playsinline preload="auto" disablepictureinpicture'
      + dezoomAttrs + audioAttrs
      + ' onloadeddata="this.play().catch(function(){})"></video>';
    return dezoom
      ? '<div class="lesson-video-dezoom-wrap">' + videoHtml + '</div>'
      : videoHtml;
  }
  const localFallback = deriveLocalAssetFallback(src);
  const fallbackAttrs = localFallback
    ? ' data-media-src="' + esc(src) + '" data-fallback-local="' + esc(localFallback)
      + '" onerror="if(window.__portfolioMediaFallback && window.__portfolioMediaFallback(this)) return; if(this.dataset.fallbackLocal && this.getAttribute(\'src\') !== this.dataset.fallbackLocal){ this.src = this.dataset.fallbackLocal; return; } this.onerror=null;"'
    : '';
  return '<img src="' + esc(src) + '" alt="' + esc(alt) + '"' + fallbackAttrs + ' loading="lazy">';
}

// Titled image with lightbox
function renderTitledImage(b: any) {
  const body = b.bodyHtml
    ? '<div class="lb-text lb-rich-body">' + b.bodyHtml + '</div>'
    : '';
  return body
    + '<figure class="lb-image titled-image' + (b.fullWidth ? ' is-full' : '') + '">'
    + renderLoopingMedia(b.src || '', b.alt || '', { dezoom: b.dezoom, noAudio: b.noAudio })
    + '</figure>';
}

// Side-by-side image and media types panel
function renderMediaTypes(b: any) {
  const img = b.image || {};
  const mediaHtml = renderLoopingMedia(img.src || '', img.alt || '');
  const introHtml = b.intro
    ? '<p class="media-types-intro">' + esc(b.intro) + '</p>'
    : '';
  const cards = (b.items || []).map((t: any) =>
    '<div class="mt-item viz-k"' + kStyle(t.color) + '>'
    + '<div class="viz-ico">' + ico(t.icon, 'fas fa-circle') + '</div>'
    + '<div class="mockup-side-copy">'
    + '<div class="mockup-side-label">' + esc(t.label || '') + '</div>'
    + (t.desc ? '<div class="mockup-side-desc">' + esc(t.desc) + '</div>' : '')
    + '</div>'
    + '</div>'
  );
  // the picture stands in the middle, half of the cards on each side
  const half = Math.ceil(cards.length / 2);
  return introHtml
    + '<div class="media-types-row">'
    + '<div class="mt-list">' + cards.slice(0, half).join('') + '</div>'
    + '<figure class="lb-image">'
    + mediaHtml
    + '</figure>'
    + '<div class="mt-list">' + cards.slice(half).join('') + '</div>'
    + '</div>';
}

// Glossary term and description list
function renderGlossaryList(b: any) {
  const rows = (b.items || []).map((it: any) =>
    '<div class="glossary-row">'
    + '<dt class="glossary-row-term">' + esc(it.term || '') + '</dt>'
    + '<dd class="glossary-row-def">' + esc(it.definition || '') + '</dd>'
    + '</div>'
  ).join('');
  return '<dl class="glossary-list">' + rows + '</dl>';
}

// LMS ecosystem diagram with central course hub and modules
function renderLmsEcosystem(spec: any, b: any) {
  return '<div class="lms-ecosystem"><img class="lms-ecosystem-img" src="' + esc(spec.assetPath) + '" alt="' + esc(b.title) + '" /></div>';
}

// Comparative cards for synchronous vs asynchronous learning
function renderComparisonCardsSync(spec: any) {
  const cards = (spec.cards || []).map((card: any) => {
    const points = (card.points || []).map((p: any) =>
      '<li><i class="fas fa-check-circle" style="color:' + esc(card.color) + '"></i><span>' + esc(p) + '</span></li>'
    ).join('');

    return '<div class="sync-card" style="--k:' + esc(card.color) + '">'
      + '<div class="sync-card-header">'
      + '<div class="sync-card-icon" style="background:' + tint(card.color) + ';color:' + esc(card.color) + '">'
      + '<i class="' + esc(card.icon || 'fas fa-video') + '"></i>'
      + '</div>'
      + '<div>'
      + '<div class="sync-card-title">' + esc(card.type || '') + '</div>'
      + '<span class="sync-badge" style="background:' + tint(card.color) + ';color:' + esc(card.color) + '">' + esc(card.badge || '') + '</span>'
      + '</div>'
      + '</div>'
      + '<ul class="sync-points">' + points + '</ul>'
      + '</div>';
  }).join('');

  return '<div class="sync-async-grid">' + cards + '</div>';
}

// Cloud storage UI mockup
function renderCloudStorageMockup(spec: any, b: any) {
  const alt = b.title || 'Облачна услуга';
  const asset = spec.assetPath;
  const el = isVideoMediaPath(asset)
    ? '<video class="cloud-asset-img-el lesson-video-gif" src="' + esc(asset) + '" aria-label="' + esc(alt)
      + '" title="Кликнете за преглед в пълен размер" autoplay loop muted playsinline preload="auto" disablepictureinpicture'
      + ' onloadeddata="this.play().catch(function(){})"></video>'
    : '<img class="cloud-asset-img-el" src="' + esc(asset) + '" alt="' + esc(alt) + '" />';
  return '<div class="cloud-storage-mockup cloud-asset-img">' + el + '</div>';
}

// Permission matrix cards
function renderPermissionMatrix(spec: any) {
  const cards = (spec.permissions || []).map((p: any) =>
    '<div class="perm-card" style="--k:' + esc(p.color) + '">'
    + '<div class="perm-icon-wrapper" style="background:' + tint(p.color) + ';color:' + esc(p.color) + '">'
    + '<i class="' + esc(p.icon || 'fas fa-shield-alt') + '"></i>'
    + '</div>'
    + '<div class="perm-role" style="color:' + esc(p.color) + '">' + esc(p.role || '') + '</div>'
    + '<div class="perm-action">' + esc(p.action || '') + '</div>'
    + '<div class="perm-usecase">'
    + '<span class="perm-usecase-tag"><i class="fas fa-lightbulb"></i> Препоръка:</span> '
    + '<span>' + esc(p.useCase || '') + '</span>'
    + '</div>'
    + '</div>'
  ).join('');

  return '<div class="perm-matrix-grid">' + cards + '</div>';
}

// The three pieces of editorContent: the text Maria starts from, what Maria types, and Ivan's text
function editorTexts(spec: any) {
  const [maria = '', mariaAdds = '', ivan = ''] = (spec.editorContent || []).map((part: any) => part.text);
  return { maria, mariaAdds, ivan: ivan.trim() };
}

// Real-time collaborative document editor mockup (live interactive simulation)
function renderRealtimeDocEditor(spec: any) {
  const text = editorTexts(spec);
  const userList = [
    ...spec.activeUsers.map((u: any, idx: number) => ({
      ...u,
      key: idx === 0 ? 'maria' : (idx === 1 ? 'ivan' : `u${idx}`)
    })),
    { name: 'Ти (Ученик)', color: '#2563eb', avatar: 'Т', key: 'you' }
  ];

  const commentList = spec.sideComments.map((c: any, idx: number) => ({ ...c, target: idx === 0 ? 'maria' : 'ivan' }));

  const avatars = userList.map(u =>
    '<span class="editor-user-avatar" data-rt-avatar="' + esc(u.key) + '" style="background:' + esc(u.color) + ';--u:' + esc(u.color) + '" title="' + esc(u.name) + '">'
    + esc(u.avatar || (u.name ? u.name.charAt(0) : 'U'))
    + '</span>'
  ).join('');

  const comments = commentList.map((comm: any) =>
    '<div class="comment-bubble" data-rt-comment-target="' + esc(comm.target || 'maria') + '">'
    + '<div class="comment-head">'
    + '<strong>' + esc(comm.author || '') + '</strong>'
    + '<span class="comment-time">' + esc(comm.time || '') + '</span>'
    + '</div>'
    + '<div class="comment-body">' + esc(comm.text || '') + '</div>'
    + '</div>'
  ).join('');

  const highlight = spec.featureHighlight
    ? '<div class="callout-highlight-box editor-footer-highlight"><span>' + esc(spec.featureHighlight) + '</span></div>'
    : '';

  return '<div class="doc-editor-mockup rt-live-editor" data-rt-editor="1">'
    + '<div class="editor-header">'
    + '<div class="editor-title-row">'
    + '<i class="fas fa-file-word editor-doc-icon"></i>'
    + '<div class="editor-title-wrap">'
    + '<span class="editor-doc-title">' + esc(spec.documentTitle) + '</span>'
    + '<span class="editor-saved-status" data-rt-save-status><i class="fas fa-cloud-upload-alt"></i> Всички промени са запазени в Диск</span>'
    + '</div>'
    + '</div>'
    + '<div class="editor-users-bar">'
    + avatars
    + '<button type="button" class="editor-version-btn" data-rt-history-btn><i class="fas fa-history"></i> История на версиите</button>'
    + '</div>'
    + '</div>'
    + '<div class="editor-ribbon">'
    + '<button type="button" class="ribbon-btn" data-rt-fmt="bold" title="Удебелен текст"><i class="fas fa-bold"></i></button>'
    + '<button type="button" class="ribbon-btn" data-rt-fmt="italic" title="Наклонен текст"><i class="fas fa-italic"></i></button>'
    + '<button type="button" class="ribbon-btn" data-rt-fmt="underline" title="Подчертан текст"><i class="fas fa-underline"></i></button>'
    + '<span class="ribbon-sep"></span>'
    + '<button type="button" class="ribbon-btn active" data-rt-align="left" title="Подравняване вляво"><i class="fas fa-align-left"></i></button>'
    + '<button type="button" class="ribbon-btn" data-rt-align="center" title="Центриране"><i class="fas fa-align-center"></i></button>'
    + '<button type="button" class="ribbon-btn" data-rt-align="right" title="Подравняване вдясно"><i class="fas fa-align-right"></i></button>'
    + '<div class="rt-sim-controls">'
    + '<button type="button" class="rt-sim-btn" data-rt-toggle-sim title="Пауза / Продължи симулацията"><i class="fas fa-pause"></i> Пауза</button>'
    + '<button type="button" class="rt-sim-btn" data-rt-replay-sim title="Пусни отначало"><i class="fas fa-rotate-right"></i> Повтори</button>'
    + '</div>'
    + '</div>'
    + '<div class="editor-workspace">'
    + '<div class="editor-page">'
    + '<div class="rt-version-banner" data-rt-version-banner hidden>'
    + '<span class="rt-version-banner-text" data-rt-version-banner-text>Преглед на предишна версия</span>'
    + '<div class="rt-version-banner-actions">'
    + '<button type="button" class="rt-banner-btn primary" data-rt-restore-btn>Възстанови</button>'
    + '<button type="button" class="rt-banner-btn" data-rt-exit-preview-btn>Обратно</button>'
    + '</div>'
    + '</div>'
    + '<div class="editor-page-content" data-rt-doc>'
    + '<p class="editor-para" data-rt-para="maria">'
    + '<span data-rt-base="maria">' + esc(text.maria) + '</span>'
    + '<span class="rt-typed-chunk" data-rt-typed="maria" style="--u:' + esc(userList[0].color) + '"></span>'
    + '<span class="live-cursor" style="border-left-color:#059669"><span class="cursor-flag" style="background:#059669">Мария</span></span>'
    + '</p>'
    + '<p class="editor-para" data-rt-para="ivan">'
    + '<span data-rt-base="ivan">' + esc(text.ivan) + '</span>'
    + '<span class="rt-typed-chunk" data-rt-typed="ivan" style="--u:' + esc(userList[1].color) + '"></span>'
    + '<span class="live-cursor" style="border-left-color:#7c3aed"><span class="cursor-flag" style="background:#7c3aed">Иван</span></span>'
    + '</p>'
    + '<p class="editor-para editor-student-para" data-rt-student contenteditable="true" spellcheck="false" data-placeholder="Кликнете тук и допишете ваше изречение за проекта..."></p>'
    + '</div>'
    + '</div>'
    + '<aside class="editor-comments-side">'
    + '<div class="rt-comments-pane" data-rt-comments-pane>'
    + '<div class="comments-heading"><i class="fas fa-comments"></i> Коментари и бележки</div>'
    + '<div class="rt-comments-list" data-rt-comments-list>' + comments + '</div>'
    + '<form class="rt-comment-form" data-rt-comment-form>'
    + '<input type="text" class="rt-comment-input" data-rt-comment-input placeholder="Добави коментар..." maxlength="180">'
    + '<button type="submit" class="rt-comment-send" title="Изпрати коментар"><i class="fas fa-paper-plane"></i></button>'
    + '</form>'
    + '</div>'
    + '<div class="rt-history-pane" data-rt-history-pane hidden>'
    + '<div class="rt-history-head">'
    + '<div class="comments-heading"><i class="fas fa-history"></i> История на версиите</div>'
    + '<button type="button" class="rt-history-back" data-rt-history-back>Коментари</button>'
    + '</div>'
    + '<div class="rt-history-list" data-rt-history-list></div>'
    + '</div>'
    + '</aside>'
    + '</div>'
    + highlight
    + '</div>';
}

// Video lesson preview block
function renderVideoBlock(b: any) {
  const spec = b.mediaSpec || {};
  const topics = (spec.topicsCovered || []).map((top: any) =>
    '<div class="topic-item"><i class="fas fa-check"></i><span>' + esc(top) + '</span></div>'
  ).join('');

  const videoUrl = spec.videoUrl;
  return '<div class="video-lesson-card">'
    + '<div class="video-screen-banner">'
    + '<a class="video-overlay-play" href="' + esc(videoUrl) + '" target="_blank" rel="noopener" aria-label="Гледай видео упътването" title="Отвори в YouTube">'
    + '<div class="play-btn-circle"><i class="fas fa-play"></i></div>'
    + '</a>'
    + '<div class="video-conference-ui">'
    + '<div class="conf-top-bar">'
    + '<span class="conf-dot red"></span>'
    + '<span class="conf-title"><i class="fas fa-video"></i> Онлайн сесия · Учебно видео</span>'
    + '<span class="conf-pill-live">REC ●</span>'
    + '</div>'
    + '<div class="conf-grid-sim">'
    + '<div class="conf-tile teacher"><i class="fas fa-chalkboard-teacher"></i> Учител (Организатор)</div>'
    + '<div class="conf-tile screen"><i class="fas fa-desktop"></i> Споделен прозорец</div>'
    + '</div>'
    + '</div>'
    + '<div class="video-meta-bar">'
    + '<span class="video-duration"><i class="fas fa-clock"></i> ' + esc(spec.duration) + '</span>'
    + '<span class="video-quality">1080p Full HD</span>'
    + '</div>'
    + '</div>'
    + '<div class="video-info-pane">'
    + (b.title ? '<div class="video-info-title">' + esc(b.title) + '</div>' : '')
    + '<div class="video-topics-list">'
    + '<div class="topics-heading">Ключови акценти:</div>'
    + topics
    + '</div>'
    + '</div>'
    + '</div>';
}

// 2x2 grid infographic (also supports grid-2x3 / 5-card layouts via same card style)
function renderInfographicGrid2x2(spec: any) {
  const cards = (spec.cards || []).map((c: any) =>
    '<div class="cg-card viz-k"' + kStyle(spec.tone || c.color) + '>'
    + '<div class="viz-ico"' + (spec.iconColor ? ' style="background:' + pal(spec.iconColor) + '"' : '') + '>' + ico(c.icon, 'fas fa-info') + '</div>'
    + '<div class="cg-body">'
    + '<div class="cg-title">' + esc(c.title || '') + '</div>'
    + '<div class="cg-text">' + esc(c.text || c.subtext || '') + '</div>'
    + '</div>'
    + '</div>'
  ).join('');
  const layoutClass = spec.layout || 'grid-2x2';
  const cols = Number(spec.columns) || (layoutClass === 'grid-2x3' ? 3 : 2);
  return '<div class="card-grid cols-' + cols + (spec.align === 'mindmap' ? ' cg-mm' : '') + '">' + cards + '</div>';
}

// Block dispatcher

export function renderRichBlock(b: any) {
  const spec = b.mediaSpec || {};
  colored = Boolean(b.colored || spec.colored);
  if (b.type === 'visualization') {
    switch (b.visualType) {
      case 'split-diagram':          return vizWrapper(b, renderSplitDiagram(spec));
      case 'tree-diagram':           return vizWrapper(b, renderTreeDiagram(spec));
      case 'mindmap':                return vizWrapper(b, renderMindmap(spec));
      case 'flowchart-horizontal':   return vizWrapper(b, renderFlowchart(spec));
      case 'card-grid':              return vizWrapper(b, renderCardGrid(spec));
      case 'compare-lists':          return vizWrapper(b, renderCompareLists(spec));
      case 'lms-ecosystem-diagram':  return vizWrapper(b, renderLmsEcosystem(spec, b));
      case 'comparison-cards-sync':  return vizWrapper(b, renderComparisonCardsSync(spec));
      case 'online-session-screenshare-ill': return vizWrapper(b, renderOnlineSessionScreenshareIll());
      case 'online-session-moderation-ill':  return vizWrapper(b, renderOnlineSessionModerationIll());
      case 'online-session-recording-ill':   return vizWrapper(b, renderOnlineSessionRecordingIll());
      default: return '<!-- unknown visualType: ' + esc(b.visualType) + ' -->';
    }
  }
  if (b.type === 'ui-mockup') {
    let inner = '';
    if (spec.component === 'CloudStorageMockup') inner = renderCloudStorageMockup(spec, b);
    else if (spec.component === 'RealtimeDocumentEditor') inner = renderRealtimeDocEditor(spec);
    else return '<!-- unknown ui-mockup component: ' + esc(spec.component) + ' -->';
    return vizWrapper(b, inner);
  }
  if (b.type === 'infographic') {
    if (b.sections) return Infographic.render(b);
    if (spec.permissions)                      return vizWrapper(b, renderPermissionMatrix(spec));
    if (spec.layout === 'vertical-checklist') return vizWrapper(b, renderChecklist(spec));
    if (spec.layout === 'grid-2x2' || spec.layout === 'grid-2x3') return vizWrapper(b, renderInfographicGrid2x2(spec));
    return vizWrapper(b, renderRiskGrid(spec));
  }
  if (b.type === 'video')        return vizWrapper(b, renderVideoBlock(b));
  if (b.type === 'table')        return vizWrapper(b, renderTable(b));
  if (b.type === 'glossary-list') return renderGlossaryList(b);
  if (b.type === 'titled-image') return vizWrapper(b, renderTitledImage(b));
  if (b.type === 'media-types')  return vizWrapper(b, renderMediaTypes(b));
  return '<!-- unknown rich media block: ' + esc(b.type) + ' -->';
}

function initRealtimeDocEditor(el: HTMLElement, spec: any) {
  if (!el || el.dataset.rtBound === '1') return;
  el.dataset.rtBound = '1';

  const text = editorTexts(spec);
  const MARIA_TEXT = text.mariaAdds;
  const IVAN_TEXT = ' Национален парк Рила е най-големият в България и опазва редки видове.';

  const saveStatus = el.querySelector('[data-rt-save-status]');
  const docEl = el.querySelector<HTMLElement>('[data-rt-doc]');
  const mariaTyped = el.querySelector('[data-rt-typed="maria"]');
  const ivanTyped = el.querySelector('[data-rt-typed="ivan"]');
  const mariaBase = el.querySelector('[data-rt-base="maria"]');
  const ivanBase = el.querySelector('[data-rt-base="ivan"]');
  const studentPara = el.querySelector<HTMLElement>('[data-rt-student]');
  const avatarMaria = el.querySelector('[data-rt-avatar="maria"]');
  const avatarIvan = el.querySelector('[data-rt-avatar="ivan"]');
  const avatarYou = el.querySelector('[data-rt-avatar="you"]');
  const toggleSimBtn = el.querySelector('[data-rt-toggle-sim]');
  const replaySimBtn = el.querySelector('[data-rt-replay-sim]');
  const historyBtn = el.querySelector('[data-rt-history-btn]');
  const commentsPane = el.querySelector<HTMLElement>('[data-rt-comments-pane]');
  const historyPane = el.querySelector<HTMLElement>('[data-rt-history-pane]');
  const historyBackBtn = el.querySelector('[data-rt-history-back]');
  const historyListEl = el.querySelector('[data-rt-history-list]');
  const versionBanner = el.querySelector<HTMLElement>('[data-rt-version-banner]');
  const versionBannerText = el.querySelector('[data-rt-version-banner-text]');
  const restoreBtn = el.querySelector('[data-rt-restore-btn]');
  const exitPreviewBtn = el.querySelector('[data-rt-exit-preview-btn]');
  const commentsListEl = el.querySelector('[data-rt-comments-list]');
  const commentForm = el.querySelector('[data-rt-comment-form]');
  const commentInput = el.querySelector<HTMLInputElement>('[data-rt-comment-input]');

  let simPaused = false;
  let simTimer: any = null;
  let saveTimer: any = null;
  let studentDebounce: any = null;
  let phase = 'maria';
  let mariaIdx = 0;
  let ivanIdx = 0;
  let previewingVersionId: any = null;

  const versions = [
    {
      id: 'current',
      label: 'Текуща версия',
      time: 'Сега',
      author: 'Мария и Иван',
      mariaBase: text.maria,
      mariaExtra: MARIA_TEXT,
      ivanBase: text.ivan,
      ivanExtra: IVAN_TEXT,
      student: ''
    },
    {
      id: 'v2',
      label: 'Версия 2 - Добавена информация за Рила',
      time: '10:19',
      author: 'Иван Петров',
      mariaBase: text.maria,
      mariaExtra: MARIA_TEXT,
      ivanBase: text.ivan,
      ivanExtra: ' Национален парк Рила е най-големият в България.',
      student: ''
    },
    {
      id: 'v1',
      label: 'Версия 1 - Първоначален текст',
      time: '10:12',
      author: 'Мария Иванова',
      mariaBase: text.maria,
      mariaExtra: '',
      ivanBase: text.ivan,
      ivanExtra: '',
      student: ''
    }
  ];

  function flashSaving(authorLabel: any) {
    if (!saveStatus) return;
    clearTimeout(saveTimer);
    saveStatus.innerHTML = '<i class="fas fa-sync fa-spin"></i> ' + (authorLabel ? esc(authorLabel) + ' редактира...' : 'Запазване в Диск...');
    saveTimer = setTimeout(() => {
      if (!document.contains(el)) return;
      saveStatus.innerHTML = '<i class="fas fa-cloud-upload-alt"></i> Всички промени са запазени в Диск';
    }, 900);
  }

  function setTypingAvatar(who: any) {
    avatarMaria?.classList.toggle('is-typing', who === 'maria');
    avatarIvan?.classList.toggle('is-typing', who === 'ivan');
    avatarYou?.classList.toggle('is-typing', who === 'you');
  }

  function renderVersions() {
    if (!historyListEl) return;
    historyListEl.innerHTML = versions.map(v => {
      const isActive = previewingVersionId ? v.id === previewingVersionId : v.id === 'current';
      return '<button type="button" class="rt-version-item' + (isActive ? ' active' : '') + '" data-rt-version-id="' + esc(v.id) + '">'
        + '<div class="rt-version-title">' + esc(v.label) + '</div>'
        + '<div class="rt-version-meta">' + esc(v.time) + ' - ' + esc(v.author) + '</div>'
        + '</button>';
    }).join('');
  }

  function applyLiveText() {
    if (mariaBase) mariaBase.textContent = versions[0].mariaBase;
    if (ivanBase) ivanBase.textContent = versions[0].ivanBase;
    if (mariaTyped) mariaTyped.textContent = MARIA_TEXT.slice(0, mariaIdx);
    if (ivanTyped) ivanTyped.textContent = IVAN_TEXT.slice(0, ivanIdx);
  }

  function enterVersionPreview(versionId: any) {
    const v = versions.find(item => item.id === versionId);
    if (!v) return;
    if (v.id === 'current') {
      exitVersionPreview();
      return;
    }
    previewingVersionId = v.id;
    setTypingAvatar(null);
    if (mariaBase) mariaBase.textContent = v.mariaBase;
    if (mariaTyped) mariaTyped.textContent = v.mariaExtra;
    if (ivanBase) ivanBase.textContent = v.ivanBase;
    if (ivanTyped) ivanTyped.textContent = v.ivanExtra;
    if (versionBanner && versionBannerText) {
      versionBannerText.textContent = 'Преглед: ' + v.label + ' (' + v.time + ')';
      versionBanner.hidden = false;
    }
    renderVersions();
  }

  function exitVersionPreview() {
    previewingVersionId = null;
    if (versionBanner) versionBanner.hidden = true;
    applyLiveText();
    renderVersions();
  }

  function stepSimulation() {
    if (!document.contains(el)) return;
    if (simPaused || previewingVersionId) {
      simTimer = setTimeout(stepSimulation, 400);
      return;
    }

    if (phase === 'maria') {
      setTypingAvatar('maria');
      if (mariaIdx < MARIA_TEXT.length) {
        mariaIdx += 1;
        applyLiveText();
        if (mariaIdx === 1) flashSaving('Мария');
        simTimer = setTimeout(stepSimulation, 45);
      } else {
        phase = 'pause-mid';
        setTypingAvatar(null);
        simTimer = setTimeout(stepSimulation, 650);
      }
      return;
    }

    if (phase === 'pause-mid') {
      phase = 'ivan';
      simTimer = setTimeout(stepSimulation, 50);
      return;
    }

    if (phase === 'ivan') {
      setTypingAvatar('ivan');
      if (ivanIdx < IVAN_TEXT.length) {
        ivanIdx += 1;
        applyLiveText();
        if (ivanIdx === 1) flashSaving('Иван');
        simTimer = setTimeout(stepSimulation, 45);
      } else {
        phase = 'hold';
        setTypingAvatar(null);
        flashSaving('');
        simTimer = setTimeout(stepSimulation, 5000);
      }
      return;
    }

    // Hold finished: replay gently without touching student paragraph
    mariaIdx = 0;
    ivanIdx = 0;
    phase = 'maria';
    applyLiveText();
    simTimer = setTimeout(stepSimulation, 500);
  }

  // Formatting buttons
  el.querySelectorAll<HTMLElement>('[data-rt-fmt]').forEach((btn: any) => {
    btn.addEventListener('click', () => {
      const fmt = btn.dataset.rtFmt;
      const isNowActive = btn.classList.toggle('active');
      const sel = window.getSelection();
      if (sel && sel.rangeCount > 0 && !sel.isCollapsed && studentPara && studentPara.contains(sel.anchorNode)) {
        document.execCommand(fmt!);
      } else if (studentPara) {
        studentPara.classList.toggle('fmt-' + fmt, isNowActive);
      }
      flashSaving('Ти');
    });
  });

  // Alignment buttons
  el.querySelectorAll<HTMLElement>('[data-rt-align]').forEach((btn: any) => {
    btn.addEventListener('click', () => {
      const align = btn.dataset.rtAlign;
      el.querySelectorAll<HTMLElement>('[data-rt-align]').forEach((b: any) => b.classList.remove('active'));
      btn.classList.add('active');
      if (docEl) docEl.style.textAlign = align!;
      flashSaving('Ти');
    });
  });

  // Pause / Replay controls
  if (toggleSimBtn) {
    toggleSimBtn.addEventListener('click', () => {
      simPaused = !simPaused;
      toggleSimBtn.innerHTML = simPaused
        ? '<i class="fas fa-play"></i> Пусни'
        : '<i class="fas fa-pause"></i> Пауза';
      if (simPaused) setTypingAvatar(null);
    });
  }
  if (replaySimBtn) {
    replaySimBtn.addEventListener('click', () => {
      exitVersionPreview();
      simPaused = false;
      if (toggleSimBtn) toggleSimBtn.innerHTML = '<i class="fas fa-pause"></i> Пауза';
      mariaIdx = 0;
      ivanIdx = 0;
      phase = 'maria';
      applyLiveText();
      clearTimeout(simTimer);
      simTimer = setTimeout(stepSimulation, 150);
    });
  }

  // Editable student paragraph
  if (studentPara) {
    studentPara.addEventListener('input', () => {
      setTypingAvatar('you');
      flashSaving('Ти');
      clearTimeout(studentDebounce);
      studentDebounce = setTimeout(() => {
        if (!document.contains(el)) return;
        setTypingAvatar(null);
        const text = studentPara.textContent.trim();
        if (text) {
          versions[0].student = text;
          const now = new Date();
          const hh = String(now.getHours()).padStart(2, '0');
          const mm = String(now.getMinutes()).padStart(2, '0');
          const existing = versions.find(v => v.id === 'student-edit');
          if (existing) {
            existing.time = hh + ':' + mm;
            existing.student = text;
          } else {
            versions.splice(1, 0, {
              id: 'student-edit',
              label: 'Ваша редакция',
              time: hh + ':' + mm,
              author: 'Ти (Ученик)',
              mariaBase: versions[0].mariaBase,
              mariaExtra: MARIA_TEXT,
              ivanBase: versions[0].ivanBase,
              ivanExtra: IVAN_TEXT,
              student: text
            });
          }
          renderVersions();
        }
      }, 1200);
    });
  }

  // Clickable comments -> flash-highlight linked paragraph
  if (commentsListEl) {
    commentsListEl.addEventListener('click', (e: Event) => {
      const bubble = (e.target as Element).closest<HTMLElement>('.comment-bubble');
      if (!bubble) return;
      const targetKey = bubble.dataset.rtCommentTarget || 'maria';
      const targetPara = el.querySelector<HTMLElement>('[data-rt-para="' + targetKey + '"]') || studentPara;
      if (targetPara) {
        targetPara.classList.remove('rt-para-flash');
        void targetPara.offsetWidth;
        targetPara.classList.add('rt-para-flash');
      }
    });
  }

  // Add new comment
  if (commentForm && commentInput && commentsListEl) {
    commentForm.addEventListener('submit', (e: Event) => {
      e.preventDefault();
      const val = commentInput.value.trim();
      if (!val) return;
      const now = new Date();
      const hh = String(now.getHours()).padStart(2, '0');
      const mm = String(now.getMinutes()).padStart(2, '0');
      const bubble = document.createElement('div');
      bubble.className = 'comment-bubble rt-comment-you';
      bubble.dataset.rtCommentTarget = 'you';
      bubble.innerHTML = '<div class="comment-head"><strong>Ти</strong><span class="comment-time">' + hh + ':' + mm + '</span></div>'
        + '<div class="comment-body">' + esc(val) + '</div>';
      commentsListEl.appendChild(bubble);
      commentInput.value = '';
      bubble.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
    });
  }

  // Version History toggle & selection
  function showHistoryPane(show: any) {
    if (commentsPane) commentsPane.hidden = show;
    if (historyPane) historyPane.hidden = !show;
    historyBtn?.classList.toggle('active', show);
    if (show) renderVersions();
  }

  historyBtn?.addEventListener('click', () => {
    const currentlyHidden = historyPane ? historyPane.hidden : true;
    showHistoryPane(currentlyHidden);
  });
  historyBackBtn?.addEventListener('click', () => showHistoryPane(false));

  historyListEl?.addEventListener('click', (e: Event) => {
    const item = (e.target as Element).closest<HTMLElement>('[data-rt-version-id]');
    if (!item) return;
    enterVersionPreview(item.dataset.rtVersionId);
  });

  restoreBtn?.addEventListener('click', () => {
    const v = versions.find(item => item.id === previewingVersionId);
    if (!v) return;
    versions[0].mariaBase = v.mariaBase;
    mariaIdx = Math.min(v.mariaExtra.length, MARIA_TEXT.length);
    versions[0].ivanBase = v.ivanBase;
    ivanIdx = Math.min(v.ivanExtra.length, IVAN_TEXT.length);
    if (studentPara && typeof v.student === 'string') {
      studentPara.textContent = v.student;
    }
    const now = new Date();
    const hh = String(now.getHours()).padStart(2, '0');
    const mm = String(now.getMinutes()).padStart(2, '0');
    versions.splice(1, 0, {
      id: 'restored-' + Date.now(),
      label: 'Възстановена: ' + v.label,
      time: hh + ':' + mm,
      author: 'Ти (Ученик)',
      mariaBase: v.mariaBase,
      mariaExtra: v.mariaExtra,
      ivanBase: v.ivanBase,
      ivanExtra: v.ivanExtra,
      student: v.student || ''
    });
    simPaused = true;
    if (toggleSimBtn) toggleSimBtn.innerHTML = '<i class="fas fa-play"></i> Пусни';
    exitVersionPreview();
    flashSaving('');
  });

  exitPreviewBtn?.addEventListener('click', exitVersionPreview);

  renderVersions();
  simTimer = setTimeout(stepSimulation, 350);
}

function renderOnlineSessionScreenshareIll() {
  return '<div class="os-ill-wrap">'
    + '<svg class="os-ill-svg" viewBox="0 0 760 220" role="img" aria-label="Сравнение между безопасно споделяне на един прозорец и рисково споделяне на целия работен плот" font-family="Poppins, system-ui, sans-serif">'
    + '<rect x="0" y="0" width="760" height="220" rx="12" fill="#f8fafc"/>'
    + '<rect x="16" y="16" width="352" height="188" rx="10" fill="#e4f3ef" stroke="#afddcf" stroke-width="1.5"/>'
    + '<circle cx="40" cy="40" r="12" fill="#059669"/>'
    + '<path d="M34 40 l4 4 l8 -8" fill="none" stroke="#ffffff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>'
    + '<text x="60" y="45" font-size="13.5" font-weight="700" fill="#111111">Само необходимият прозорец</text>'
    + '<rect x="40" y="64" width="304" height="114" rx="8" fill="#ffffff" stroke="#afddcf" stroke-width="1.5"/>'
    + '<rect x="40" y="64" width="304" height="24" rx="8" fill="#cdeae1"/>'
    + '<rect x="40" y="80" width="304" height="8" fill="#cdeae1"/>'
    + '<circle cx="56" cy="76" r="3.5" fill="#059669"/>'
    + '<circle cx="68" cy="76" r="3.5" fill="#82cbb4"/>'
    + '<circle cx="80" cy="76" r="3.5" fill="#afddcf"/>'
    + '<text x="96" y="80" font-size="10.5" font-weight="600" fill="#111111">Учебна презентация.pptx</text>'
    + '<rect x="60" y="102" width="136" height="12" rx="4" fill="#2563eb" opacity="0.18"/>'
    + '<rect x="60" y="122" width="185" height="8" rx="4" fill="#cbd5e1"/>'
    + '<rect x="60" y="138" width="165" height="8" rx="4" fill="#cbd5e1"/>'
    + '<rect x="60" y="154" width="130" height="8" rx="4" fill="#cbd5e1"/>'
    + '<rect x="260" y="100" width="66" height="58" rx="6" fill="#e7eefd" stroke="#b9cdf9"/>'
    + '<circle cx="293" cy="122" r="10" fill="#2563eb" opacity="0.25"/>'
    + '<path d="M276 148 q17 -14 34 0" fill="none" stroke="#2563eb" stroke-width="2"/>'
    + '<text x="192" y="194" text-anchor="middle" font-size="11" font-weight="600" fill="#059669">Личните съобщения и пощата остават скрити</text>'
    + '<rect x="392" y="16" width="352" height="188" rx="10" fill="#fbe7e7" stroke="#f4baba" stroke-width="1.5"/>'
    + '<circle cx="416" cy="40" r="12" fill="#dc2626"/>'
    + '<path d="M411 35 l10 10 M421 35 l-10 10" fill="none" stroke="#ffffff" stroke-width="2.4" stroke-linecap="round"/>'
    + '<text x="436" y="45" font-size="13.5" font-weight="700" fill="#111111">Целият работен плот</text>'
    + '<rect x="416" y="64" width="304" height="114" rx="8" fill="#f8d4d4" stroke="#ee9393" stroke-width="1.5"/>'
    + '<rect x="428" y="76" width="150" height="68" rx="6" fill="#ffffff" stroke="#cbd5e1"/>'
    + '<rect x="428" y="76" width="150" height="18" rx="6" fill="#e2e8f0"/>'
    + '<text x="438" y="89" font-size="9.5" font-weight="700" fill="#334155">Презентация</text>'
    + '<rect x="440" y="104" width="110" height="7" rx="3" fill="#cbd5e1"/>'
    + '<rect x="440" y="118" width="90" height="7" rx="3" fill="#cbd5e1"/>'
    + '<rect x="540" y="86" width="166" height="58" rx="6" fill="#ffffff" stroke="#ee9393" stroke-width="1.5"/>'
    + '<rect x="540" y="86" width="166" height="18" rx="6" fill="#f4baba"/>'
    + '<text x="550" y="99" font-size="9.5" font-weight="700" fill="#111111">Лична поща</text>'
    + '<rect x="552" y="112" width="130" height="7" rx="3" fill="#ee9393"/>'
    + '<rect x="552" y="126" width="95" height="7" rx="3" fill="#f4baba"/>'
    + '<rect x="442" y="138" width="232" height="32" rx="6" fill="#fbf0e4" stroke="#d97706" stroke-width="1.5"/>'
    + '<text x="558" y="158" text-anchor="middle" font-size="10" font-weight="700" fill="#111111">Известие: Ново лично съобщение</text>'
    + '<text x="568" y="194" text-anchor="middle" font-size="11" font-weight="600" fill="#dc2626">Виждат се чужди прозорци и известия</text>'
    + '</svg>'
    + '</div>';
}

function renderOnlineSessionModerationIll() {
  const students = [
    { id: 'maria', initial: 'М', name: 'Мария', color: '#059669', hand: false },
    { id: 'ivan', initial: 'И', name: 'Иван', color: '#7c3aed', hand: true },
    { id: 'elena', initial: 'Е', name: 'Елена', color: '#0891b2', hand: false },
    { id: 'petar', initial: 'П', name: 'Петър', color: '#db2777', hand: false }
  ];

  const studentCards = students.map(s =>
    '<div class="mod-student-card' + (s.hand ? ' has-hand' : '') + '" data-mod-participant="' + esc(s.id) + '" title="Кликнете, за да дадете думата">'
    + '<div class="mod-student-top">'
    + '<div class="mod-avatar" style="background:' + esc(s.color) + '">' + esc(s.initial) + '</div>'
    + '<div class="mod-person-name">' + esc(s.name) + '</div>'
    + '<button type="button" class="mod-hand-btn' + (s.hand ? ' active' : '') + '" data-mod-hand="' + esc(s.id) + '" title="Вдигни / Свали ръка"><i class="fas fa-hand-paper"></i></button>'
    + '</div>'
    + '<div class="mod-person-status" data-mod-status>'
    + (s.hand ? '<span class="mod-hand-pill">Вдигната ръка</span>' : 'Заглушен')
    + '</div>'
    + '</div>'
  ).join('');

  return '<div class="mod-meeting" data-mod-meeting="1">'
    + '<div class="mod-top">'
    + '<div class="mod-top-title"><span class="rt-live-dot"></span> Модерирана онлайн среща</div>'
    + '<div class="mod-top-actions">'
    + '<button type="button" class="mod-action-btn" data-mod-mute-all><i class="fas fa-microphone-slash"></i> Заглуши всички</button>'
    + '<button type="button" class="mod-lock-pill" data-mod-lock><i class="fas fa-user-check"></i> Достъп само с покана</button>'
    + '</div>'
    + '</div>'
    + '<div class="mod-grid">'
    + '<div class="mod-host-tile is-speaking" data-mod-participant="host" title="Кликнете за микрофон на водещия">'
    + '<div class="mod-avatar mod-avatar-lg" style="background:#2563eb">У</div>'
    + '<div class="mod-host-bar">'
    + '<span class="mod-host-label" data-mod-host-label>Водещ (говори)</span>'
    + '<span class="mod-eq" data-mod-host-eq><i></i><i></i><i></i><i></i></span>'
    + '</div>'
    + '</div>'
    + '<div class="mod-students">' + studentCards + '</div>'
    + '<aside class="mod-chat">'
    + '<div class="mod-chat-head"><i class="fas fa-comments"></i> Чат за въпроси</div>'
    + '<div class="mod-chat-list" data-mod-chat-list>'
    + '<div class="mod-chat-msg"><strong style="color:#7c3aed">Иван:</strong> Може ли пример за слайд 4?</div>'
    + '<div class="mod-chat-msg"><strong style="color:#2563eb">Водещ:</strong> Да, вижте споделения екран.</div>'
    + '</div>'
    + '<form class="mod-chat-form" data-mod-chat-form>'
    + '<input type="text" class="mod-chat-input" data-mod-chat-input placeholder="Напиши въпрос..." maxlength="140">'
    + '<button type="submit" class="mod-chat-send" title="Изпрати"><i class="fas fa-paper-plane"></i></button>'
    + '</form>'
    + '</aside>'
    + '</div>'
    + '</div>';
}

function initOnlineSessionModeration(el: HTMLElement) {
  if (!el || el.dataset.modBound === '1') return;
  el.dataset.modBound = '1';

  const hostTile = el.querySelector('[data-mod-participant="host"]');
  const hostLabel = el.querySelector('[data-mod-host-label]');
  const hostEq = el.querySelector<HTMLElement>('[data-mod-host-eq]');
  const lockBtn = el.querySelector('[data-mod-lock]');
  const muteAllBtn = el.querySelector('[data-mod-mute-all]');
  const chatList = el.querySelector('[data-mod-chat-list]');
  const chatForm = el.querySelector('[data-mod-chat-form]');
  const chatInput = el.querySelector<HTMLInputElement>('[data-mod-chat-input]');

  let hostSpeaking = true;
  let locked = false;
  let allMuted = false;

  function setStudentStatus(card: any, speaking: any, handRaised: any, forcedMuted = false) {
    card.classList.toggle('is-speaking', speaking);
    card.classList.toggle('has-hand', !speaking && handRaised);
    const handBtn = card.querySelector('[data-mod-hand]');
    if (handBtn) handBtn.classList.toggle('active', !speaking && handRaised);
    const statusEl = card.querySelector('[data-mod-status]');
    if (!statusEl) return;
    if (speaking) {
      statusEl.innerHTML = '<span class="mod-speaking-tag">Говори <span class="mod-eq"><i></i><i></i><i></i></span></span>';
    } else if (handRaised) {
      statusEl.innerHTML = '<span class="mod-hand-pill">Вдигната ръка</span>';
    } else if (forcedMuted) {
      statusEl.innerHTML = '<span class="mod-blocked-tag"><i class="fas fa-microphone-slash"></i> Блокиран</span>';
    } else {
      statusEl.textContent = 'Заглушен';
    }
  }

  function updateMuteAllButton() {
    if (!muteAllBtn) return;
    muteAllBtn.classList.toggle('is-active', allMuted);
    muteAllBtn.innerHTML = allMuted
      ? '<i class="fas fa-microphone"></i> Отблокирай микрофоните'
      : '<i class="fas fa-microphone-slash"></i> Заглуши всички';
  }

  hostTile?.addEventListener('click', () => {
    hostSpeaking = !hostSpeaking;
    hostTile.classList.toggle('is-speaking', hostSpeaking);
    if (hostLabel) hostLabel.textContent = hostSpeaking ? 'Водещ (говори)' : 'Водещ (заглушен)';
    if (hostEq) hostEq.hidden = !hostSpeaking;
  });

  el.querySelectorAll('.mod-student-card').forEach((card: any) => {
    card.addEventListener('click', (e: Event) => {
      if ((e.target as Element).closest<HTMLElement>('[data-mod-hand]')) return;
      const willSpeak = !card.classList.contains('is-speaking');
      if (willSpeak && allMuted) {
        allMuted = false;
        updateMuteAllButton();
      }
      el.querySelectorAll('.mod-student-card').forEach((other: any) => {
        if (other !== card) {
          setStudentStatus(other, false, other.classList.contains('has-hand'), allMuted);
        }
      });
      setStudentStatus(card, willSpeak, false, !willSpeak && allMuted);
    });
  });

  el.querySelectorAll<HTMLElement>('[data-mod-hand]').forEach((btn: any) => {
    btn.addEventListener('click', (e: Event) => {
      e.stopPropagation();
      const card = btn.closest('.mod-student-card');
      if (!card) return;
      const nextHand = !card.classList.contains('has-hand');
      setStudentStatus(card, false, nextHand, allMuted);
    });
  });

  muteAllBtn?.addEventListener('click', () => {
    allMuted = !allMuted;
    updateMuteAllButton();
    el.querySelectorAll('.mod-student-card').forEach((card: any) => {
      setStudentStatus(card, false, card.classList.contains('has-hand'), allMuted);
    });
  });

  lockBtn?.addEventListener('click', () => {
    locked = !locked;
    lockBtn.classList.toggle('is-locked', locked);
    lockBtn.innerHTML = locked
      ? '<i class="fas fa-lock"></i> Срещата е заключена'
      : '<i class="fas fa-user-check"></i> Достъп само с покана';
  });

  if (chatForm && chatInput && chatList) {
    chatForm.addEventListener('submit', (e: Event) => {
      e.preventDefault();
      const val = chatInput.value.trim();
      if (!val) return;
      const item = document.createElement('div');
      item.className = 'mod-chat-msg';
      item.innerHTML = '<strong style="color:#059669">Ти:</strong> ' + esc(val);
      chatList.appendChild(item);
      chatInput.value = '';
      item.scrollIntoView({ block: 'nearest' });
    });
  }
}

function renderOnlineSessionRecordingIll() {
  return '<div class="os-ill-wrap">'
    + '<svg class="os-ill-svg" viewBox="0 0 760 175" role="img" aria-label="Жизнен цикъл на аудио- и видеозапис: 1. Уведомяване, 2. Запис (REC), 3. Защитен архив, 4. Изтриване" font-family="Poppins, system-ui, sans-serif">'
    + '<rect x="0" y="0" width="760" height="175" rx="12" fill="#f8fafc"/>'
    + '<rect x="16" y="20" width="160" height="135" rx="10" fill="#e7eefd" stroke="#b9cdf9" stroke-width="1.5"/>'
    + '<circle cx="96" cy="52" r="18" fill="#2563eb"/>'
    + '<path d="M89 55 a7 7 0 0 1 14 0 v4 h-14 z M96 42 v3 M93 61 h6" fill="none" stroke="#ffffff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>'
    + '<text x="96" y="92" text-anchor="middle" font-size="12" font-weight="700" fill="#111111">1. Уведомяване</text>'
    + '<text x="96" y="114" text-anchor="middle" font-size="10.5" fill="#475569">Всички знаят преди</text>'
    + '<text x="96" y="130" text-anchor="middle" font-size="10.5" fill="#475569">старта на записа</text>'
    + '<path d="M180 88 h20 m-5 -4 l5 4 l-5 4" fill="none" stroke="#94a3b8" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>'
    + '<rect x="204" y="20" width="160" height="135" rx="10" fill="#fbe7e7" stroke="#f4baba" stroke-width="1.5"/>'
    + '<circle cx="284" cy="52" r="18" fill="#dc2626"/>'
    + '<circle cx="284" cy="52" r="7" fill="#ffffff"/>'
    + '<text x="284" y="92" text-anchor="middle" font-size="12" font-weight="700" fill="#111111">2. Запис (REC)</text>'
    + '<text x="284" y="114" text-anchor="middle" font-size="10.5" fill="#475569">Звук, видео, екран</text>'
    + '<text x="284" y="130" text-anchor="middle" font-size="10.5" fill="#475569">и чат с ясна цел</text>'
    + '<path d="M368 88 h20 m-5 -4 l5 4 l-5 4" fill="none" stroke="#94a3b8" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>'
    + '<rect x="392" y="20" width="160" height="135" rx="10" fill="#e4f3ef" stroke="#afddcf" stroke-width="1.5"/>'
    + '<circle cx="472" cy="52" r="18" fill="#059669"/>'
    + '<rect x="464" y="50" width="16" height="12" rx="2" fill="none" stroke="#ffffff" stroke-width="2"/>'
    + '<path d="M468 50 v-3 a4 4 0 0 1 8 0 v3" fill="none" stroke="#ffffff" stroke-width="2"/>'
    + '<text x="472" y="92" text-anchor="middle" font-size="12" font-weight="700" fill="#111111">3. Защитен архив</text>'
    + '<text x="472" y="114" text-anchor="middle" font-size="10.5" fill="#475569">Достъп само в групата</text>'
    + '<text x="472" y="130" text-anchor="middle" font-size="10.5" fill="#475569">за определен срок</text>'
    + '<path d="M556 88 h20 m-5 -4 l5 4 l-5 4" fill="none" stroke="#94a3b8" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>'
    + '<rect x="580" y="20" width="164" height="135" rx="10" fill="#fbf0e4" stroke="#f3d4af" stroke-width="1.5"/>'
    + '<circle cx="662" cy="52" r="18" fill="#d97706"/>'
    + '<path d="M654 47 h16 m-13 0 v12 a1 1 0 0 0 1 1 h8 a1 1 0 0 0 1 -1 v-12 m-8 -3 h4" fill="none" stroke="#ffffff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>'
    + '<text x="662" y="92" text-anchor="middle" font-size="12" font-weight="700" fill="#111111">4. Изтриване</text>'
    + '<text x="662" y="114" text-anchor="middle" font-size="10.5" fill="#475569">Премахва се, когато</text>'
    + '<text x="662" y="130" text-anchor="middle" font-size="10.5" fill="#475569">вече не е нужен</text>'
    + '</svg>'
    + '</div>';
}

export function initRichBlock(b: any, root: ParentNode = document) {
  if (!b || !b.id) return;
  const spec = b.mediaSpec || {};
  if (b.type === 'ui-mockup' && spec.component === 'RealtimeDocumentEditor') {
    const scope = (root && root.querySelector<HTMLElement>('#' + b.id)) || document.getElementById(b.id);
    const editor = scope ? scope.querySelector<HTMLElement>('.rt-live-editor') : null;
    if (editor) initRealtimeDocEditor(editor, spec);
  } else if (b.type === 'visualization' && b.visualType === 'online-session-moderation-ill') {
    const scope = (root && root.querySelector<HTMLElement>('#' + b.id)) || document.getElementById(b.id);
    const mod = scope ? scope.querySelector<HTMLElement>('[data-mod-meeting]') : null;
    if (mod) initOnlineSessionModeration(mod);
  }
}