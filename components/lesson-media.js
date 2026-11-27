// Rich-media lesson blocks component

import * as Infographic from './infographic.js';
import { isVideoMediaPath } from '../utils/media.js';

function esc(s) {
  return String(s == null ? '' : s).replace(/[&<>"']/g, function (ch) {
    return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch];
  });
}

// Pastel card background from hex color
function tint(color) {
  const c = esc(color);
  return /^#[0-9a-fA-F]{6}$/.test(c) ? c + '22' : c;
}

// Common card wrapper matching lesson styling
function vizWrapper(b, innerHtml) {
  const showTitle = b.title && b.type !== 'video';
  return '<div class="lb-viz"' + (b.id ? ' id="' + esc(b.id) + '"' : '') + '>'
    + (showTitle ? '<div class="lb-viz-title">' + esc(b.title) + '</div>' : '')
    + innerHtml
    + '</div>';
}

// Split-diagram visualization

function renderSplitDiagram(spec) {
  const c = spec.centerNode || {};
  const branches = (spec.branches || []).map(br =>
    '<div class="sd-branch" style="border-color:' + esc(br.color) + '">'
    + '<div class="sd-branch-ico" style="background:' + esc(br.color) + '">'
    + '<i class="' + esc(br.iconClass || 'fas fa-circle') + '"></i></div>'
    + '<div class="sd-branch-label" style="color:' + esc(br.color) + '">' + esc(br.label || '') + '</div>'
    + (br.subtext ? '<div class="sd-branch-sub">' + esc(br.subtext) + '</div>' : '')
    + '</div>'
  ).join('');
  return '<div class="split-diagram">'
    + '<div class="sd-center" style="background:' + esc(c.color || '#6D28D9')
    + ';color:' + esc(c.textColor || '#FFFFFF') + '">' + esc(c.label || '') + '</div>'
    + '<div class="sd-connector"></div>'
    + '<div class="sd-branches">' + branches + '</div>'
    + '</div>';
}

// Tree-diagram visualization

function renderTreeDiagram(spec) {
  const nodes = (spec.nodes || []).slice().sort((a, b) => (a.level || 0) - (b.level || 0));
  const rows = nodes.map(n =>
    '<div class="tree-node" style="background:' + esc(n.color) + '">'
    + '<span class="tree-node-title">' + esc(n.title || '') + '</span>'
    + (n.subtitle ? '<span class="tree-node-sub">' + esc(n.subtitle) + '</span>' : '')
    + '</div>'
  ).join('<div class="tree-connector"></div>');
  return '<div class="tree-diagram">' + rows + '</div>';
}

// Mindmap visualization

function renderMindmap(spec) {
  const c = spec.center || {};
  const nodes = spec.nodes || [];
  const half = Math.ceil(nodes.length / 2);
  const nodeHtml = n =>
    '<div class="mm-node">'
    + '<div class="mm-node-ico" style="background:' + esc(n.color) + '">'
    + '<i class="' + esc(n.icon || 'fas fa-star') + '"></i></div>'
    + '<div class="mm-node-body">'
    + '<div class="mm-node-title" style="color:' + esc(n.color) + '">' + esc(n.title || '') + '</div>'
    + (n.desc ? '<div class="mm-node-desc">' + esc(n.desc) + '</div>' : '')
    + '</div>'
    + '</div>';
  return '<div class="mindmap">'
    + '<div class="mm-col mm-left">' + nodes.slice(0, half).map(nodeHtml).join('') + '</div>'
    + '<div class="mm-center" style="background:' + esc(c.color || '#6D28D9') + '">' + esc(c.title || '') + '</div>'
    + '<div class="mm-col mm-right">' + nodes.slice(half).map(nodeHtml).join('') + '</div>'
    + '</div>';
}

// Horizontal flowchart visualization

function renderFlowchart(spec) {
  const steps = (spec.steps || []).map(s =>
    '<div class="flow-step" style="border-color:' + esc(s.color) + ';background:' + tint(s.color) + '">'
    + '<span class="flow-step-num" style="background:' + esc(s.color) + '">' + esc(s.step || '') + '</span>'
    + '<div class="flow-step-title" style="color:' + esc(s.color) + '">' + esc(s.title || '') + '</div>'
    + (s.desc ? '<div class="flow-step-desc">' + esc(s.desc) + '</div>' : '')
    + '</div>'
  ).join('<div class="flow-arrow"><i class="fas fa-chevron-right"></i></div>');
  return '<div class="flow-steps">' + steps + '</div>'
    + (spec.footerWarning ? '<div class="flow-warning">' + esc(spec.footerWarning) + '</div>' : '');
}

// Smartphone chat mockup

function renderChatMockup(spec) {
  const msgs = (spec.messages || []).map(m =>
    '<div class="chat-bubble" style="background:' + esc(m.bubbleColor || '#DBEAFE') + '">'
    + '<span class="chat-sender">' + esc(m.sender || '') + '</span>'
    + '<span class="chat-text">' + esc(m.text || '') + '</span>'
    + '</div>'
  ).join('');
  const side = (spec.sideBarMediaTypes || []).map(t =>
    '<div class="mockup-side-item">'
    + '<span class="mockup-side-dot" style="background:' + esc(t.color) + '"></span>'
    + esc(t.label || '')
    + '</div>'
  ).join('');
  return '<div class="chat-mockup">'
    + '<div class="mockup-phone">'
    + '<div class="mockup-screen-header"><i class="fas fa-users"></i> ' + esc(spec.header || '') + '</div>'
    + '<div class="mockup-messages">' + msgs + '</div>'
    + '<div class="mockup-input"><span>Напишете съобщение…</span><i class="fas fa-paper-plane"></i></div>'
    + '</div>'
    + '<div class="mockup-side">'
    + '<div class="mockup-side-title">Медийни типове</div>' + side
    + '</div>'
    + '</div>';
}

// Blog page mockup

function renderBlogMockup(spec) {
  const ph = spec.imagePlaceholder || {};
  const chips = (spec.mediaTypesUsed || []).map(t =>
    '<span class="blog-chip">' + esc(t) + '</span>'
  ).join('');
  const side = spec.authorSidebar || {};
  const cb = spec.commentsBlock || {};
  return '<div class="blog-mockup">'
    + '<div class="blog-main">'
    + '<div class="blog-header">' + esc(spec.header || '') + '</div>'
    + '<div class="blog-post-title">' + esc(spec.postTitle || '') + '</div>'
    + (spec.date ? '<div class="blog-date">' + esc(spec.date) + '</div>' : '')
    + '<div class="blog-photo"><i class="fas fa-camera-retro"></i>'
    + '<span>' + esc(ph.alt || '') + '</span></div>'
    + (chips ? '<div class="blog-chips">' + chips + '</div>' : '')
    + '</div>'
    + '<aside class="blog-side">'
    + '<div class="blog-author">'
    + '<span class="blog-avatar" style="background:' + esc(side.avatarColor || '#EC4899') + '">'
    + '<i class="fas fa-user"></i></span>'
    + esc(side.name || '')
    + '</div>'
    + '<div class="blog-comments"><p>' + esc(cb.text || '') + '</p>'
    + (cb.badge ? '<span class="blog-badge">' + esc(cb.badge) + '</span>' : '')
    + (cb.buttonText ? '<span class="blog-btn">' + esc(cb.buttonText) + '</span>' : '')
    + '</div>'
    + '</aside>'
    + '</div>';
}

// Privacy settings panel mockup

function renderPrivacyMockup(spec) {
  const fields = (spec.fields || []).map(f =>
    '<div class="privacy-field">'
    + '<div class="privacy-label">' + esc(f.label || '') + '</div>'
    + '<div class="privacy-options">'
    + (f.options || []).map(o =>
      '<span class="pp-option' + (o === f.selected ? ' selected' : '') + '">'
      + '<span class="pp-dot"></span>' + esc(o) + '</span>'
    ).join('')
    + '</div>'
    + '</div>'
  ).join('');
  return '<div class="privacy-mockup">'
    + '<div class="privacy-header"><i class="fas fa-shield-halved"></i> Настройки за поверителност</div>'
    + fields
    + '</div>';
}

// Infographic grid component

function renderRiskGrid(spec) {
  const cards = (spec.cards || []).map(card =>
    '<div class="risk-card" style="border-left-color:' + esc(card.color) + '">'
    + '<span class="risk-card-icon" style="color:' + esc(card.color) + '">' + esc(card.icon || '⚠') + '</span>'
    + '<div class="risk-card-title">' + esc(card.title || '') + '</div>'
    + (card.subtext ? '<div class="risk-card-sub">' + esc(card.subtext) + '</div>' : '')
    + '</div>'
  ).join('');
  return '<div class="risk-grid">' + cards + '</div>';
}

function renderChecklist(spec) {
  const items = (spec.items || []).map((it, i) =>
    '<div class="checklist-item">'
    + '<span class="checklist-badge" style="background:' + esc(it.color) + '">' + (i + 1) + '</span>'
    + '<div class="checklist-body">'
    + '<div class="checklist-q" style="color:' + esc(it.color) + '">' + esc(it.question || '') + '</div>'
    + (it.sub ? '<div class="checklist-sub">' + esc(it.sub) + '</div>' : '')
    + '</div>'
    + '</div>'
  ).join('');
  return '<div class="checklist">' + items + '</div>';
}

// Table component

function renderTable(b) {
  const head = (b.headers || []).map(h => '<th>' + esc(h) + '</th>').join('');
  const body = (b.rows || []).map(r =>
    '<tr>' + (r || []).map(cell => '<td>' + esc(cell) + '</td>').join('') + '</tr>'
  ).join('');
  return '<div class="lb-table-wrap"' + (b.id ? ' id="' + esc(b.id) + '"' : '') + '>'
    + (b.intro ? '<p class="lb-table-intro">' + esc(b.intro) + '</p>' : '')
    + '<table class="lb-table"><thead><tr>' + head + '</tr></thead><tbody>' + body + '</tbody></table>'
    + '</div>';
}

// Image blocks

function renderLoopingMedia(src, alt) {
  return isVideoMediaPath(src)
    ? '<video class="lesson-video-gif" src="' + esc(src) + '" aria-label="' + esc(alt)
      + '" title="Кликнете за преглед в пълен размер" autoplay loop muted playsinline preload="auto" disablepictureinpicture'
      + ' onloadeddata="this.play().catch(function(){})"></video>'
    : '<img src="' + esc(src) + '" alt="' + esc(alt) + '" loading="lazy">';
}

// Titled image with lightbox
function renderTitledImage(b) {
  const body = b.bodyHtml
    ? '<div class="lb-text lb-rich-body">' + b.bodyHtml + '</div>'
    : '';
  return body
    + '<figure class="lb-image titled-image">'
    + renderLoopingMedia(b.src || '', b.alt || '')
    + (b.caption ? '<figcaption>' + esc(b.caption) + '</figcaption>' : '')
    + '</figure>';
}

// Side-by-side image and media types panel
function renderMediaTypes(b) {
  const img = b.image || {};
  const mediaHtml = renderLoopingMedia(img.src || '', img.alt || '');
  const introHtml = b.intro
    ? '<p class="media-types-intro">' + esc(b.intro) + '</p>'
    : '';
  const sideTitleText = b.sideTitle || (!b.title ? 'Медийни типове' : '');
  const sideTitleHtml = sideTitleText
    ? '<div class="mockup-side-title">' + esc(sideTitleText) + '</div>'
    : '';
  const items = (b.items || []).map(t => {
    const color = esc(t.color);
    const label = esc(t.label || '');
    if (t.desc) {
      return '<div class="mockup-side-item has-desc" style="border-left-color:' + color + '">'
        + '<div class="mockup-side-copy">'
        + '<div class="mockup-side-label">' + label + '</div>'
        + '<div class="mockup-side-desc">' + esc(t.desc) + '</div>'
        + '</div>'
        + '</div>';
    }
    return '<div class="mockup-side-item">'
      + label
      + '</div>';
  }).join('');
  return introHtml
    + '<div class="media-types-row">'
    + '<figure class="lb-image">'
    + mediaHtml
    + '</figure>'
    + '<aside class="mockup-side">'
    + sideTitleHtml
    + items
    + '</aside>'
    + '</div>';
}

// Glossary term and description list
function renderGlossaryList(b) {
  const rows = (b.items || []).map(it =>
    '<div class="glossary-row">'
    + '<dt class="glossary-row-term">' + esc(it.term || '') + '</dt>'
    + '<dd class="glossary-row-def">' + esc(it.definition || '') + '</dd>'
    + '</div>'
  ).join('');
  return '<dl class="glossary-list">' + rows + '</dl>';
}

// LMS ecosystem diagram with central course hub and modules
function renderLmsEcosystem(spec, b) {
  const dev = spec.centerDevice || {};
  const assetPath = spec.assetPath;
  if (assetPath) {
    const img = '<img class="lms-ecosystem-img" src="' + esc(assetPath) + '" alt="' + esc((b && b.title) || 'LMS') + '" />';
    return '<div class="lms-ecosystem">' + img + '</div>';
  }
  const defaultModules = [
    { label: "Материали", desc: "уроци и ресурси", color: "#8B5CF6", icon: "fas fa-book" },
    { label: "Задачи", desc: "възлагане и предаване", color: "#10B981", icon: "fas fa-tasks" },
    { label: "Комуникация", desc: "съобщения и дискусии", color: "#3B82F6", icon: "fas fa-comments" },
    { label: "Календар", desc: "събития и срокове", color: "#F59E0B", icon: "fas fa-calendar-alt" },
    { label: "Оценяване", desc: "тестове и оценки", color: "#EF4444", icon: "fas fa-star" },
    { label: "Напредък", desc: "проследяване на резултатите", color: "#06B6D4", icon: "fas fa-chart-line" }
  ];
  const list = (spec.modules && spec.modules.length) ? spec.modules : defaultModules;
  const modules = list.map(m =>
    '<div class="lms-module-card" style="border-top-color:' + esc(m.color) + '">'
    + '<div class="lms-module-icon" style="background:' + tint(m.color) + ';color:' + esc(m.color) + '">'
    + '<i class="' + esc(m.icon || 'fas fa-cube') + '"></i>'
    + '</div>'
    + '<div class="lms-module-info">'
    + '<div class="lms-module-title" style="color:' + esc(m.color) + '">' + esc(m.label || '') + '</div>'
    + '<div class="lms-module-desc">' + esc(m.desc || '') + '</div>'
    + '</div>'
    + '</div>'
  ).join('');

  return '<div class="lms-ecosystem">'
    + '<div class="lms-center-laptop">'
    + '<div class="laptop-screen">'
    + '<div class="laptop-notch"><span class="laptop-cam"></span></div>'
    + '<div class="laptop-header">'
    + '<span class="laptop-dots"><i></i><i></i><i></i></span>'
    + '<span class="laptop-title"><i class="fas fa-graduation-cap"></i> ' + esc(dev.title || 'LMS Платформа') + '</span>'
    + '</div>'
    + '<div class="laptop-body">'
    + '<div class="laptop-preview-badge"><i class="fas fa-cubes"></i> Система за управление на обучението</div>'
    + '<div class="laptop-preview-sub">Google Classroom · Microsoft Teams · Moodle</div>'
    + '<div class="laptop-stats">'
    + '<div class="stat-pill"><i class="fas fa-check-circle"></i> 6 активни модула</div>'
    + '<div class="stat-pill"><i class="fas fa-user-graduate"></i> Споделена среда</div>'
    + '</div>'
    + '</div>'
    + '</div>'
    + '<div class="laptop-base"></div>'
    + '</div>'
    + '<div class="lms-modules-grid">' + modules + '</div>'
    + '</div>';
}

// Comparative cards for synchronous vs asynchronous learning
function renderComparisonCardsSync(spec) {
  const cards = (spec.cards || []).map(card => {
    const points = (card.points || []).map(p =>
      '<li><i class="fas fa-check-circle" style="color:' + esc(card.color) + '"></i><span>' + esc(p) + '</span></li>'
    ).join('');

    return '<div class="sync-card" style="border-top-color:' + esc(card.color) + '">'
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
function renderCloudStorageMockup(spec, b) {
  const defaultSidebar = ['Моят диск (My Drive)', 'Споделени с мен', 'Скорошни', 'Кошче'];
  const defaultFolders = [
    { name: "ИТ_8клас", itemsCount: "5 файла", color: "#FBBF24" },
    { name: "Проекти_Екип", itemsCount: "12 файла", color: "#60A5FA" },
    { name: "Учебни_материали", itemsCount: "4 файла", color: "#34D399" }
  ];
  const defaultFiles = [
    { name: "query.docx", type: "word", shared: true },
    { name: "Доклад_Природа.docx", type: "word", shared: true },
    { name: "Презентация.pptx", type: "powerpoint", shared: true }
  ];
  const sidebarList = (spec.leftSidebar && spec.leftSidebar.length) ? spec.leftSidebar : defaultSidebar;
  const folderList = (spec.folders && spec.folders.length) ? spec.folders : defaultFolders;
  const fileList = (spec.files && spec.files.length) ? spec.files : defaultFiles;
  const cloudAsset = spec.assetPath;

  if (cloudAsset) {
    const alt = (b && b.title) || 'Облачна услуга';
    const assetEl = isVideoMediaPath(cloudAsset)
      ? '<video class="cloud-asset-img-el lesson-video-gif" src="' + esc(cloudAsset) + '" aria-label="' + esc(alt)
        + '" title="Кликнете за преглед в пълен размер" autoplay loop muted playsinline preload="auto" disablepictureinpicture'
        + ' onloadeddata="this.play().catch(function(){})"></video>'
      : '<img class="cloud-asset-img-el" src="' + esc(cloudAsset) + '" alt="' + esc(alt) + '" />';
    return '<div class="cloud-storage-mockup cloud-asset-img">'
      + assetEl
      + '</div>';
  }

  const navItems = sidebarList.map((item, i) => {
    const icon = i === 0 ? 'fas fa-hdd' : i === 1 ? 'fas fa-user-friends' : i === 2 ? 'fas fa-clock' : 'fas fa-trash-alt';
    return '<div class="cloud-nav-item' + (i === 0 ? ' active' : '') + '">'
      + '<i class="' + icon + '"></i><span>' + esc(item) + '</span>'
      + '</div>';
  }).join('');

  const folders = folderList.map(f =>
    '<div class="cloud-folder-card">'
    + '<i class="fas fa-folder" style="color:' + esc(f.color || '#FBBF24') + '"></i>'
    + '<div class="cloud-folder-details">'
    + '<span class="cloud-folder-name">' + esc(f.name || '') + '</span>'
    + '<span class="cloud-folder-count">' + esc(f.itemsCount || '') + '</span>'
    + '</div>'
    + '<i class="fas fa-ellipsis-v cloud-more"></i>'
    + '</div>'
  ).join('');

  const files = fileList.map(fl => {
    const isDoc = fl.type === 'word' || (fl.name && fl.name.endsWith('.docx'));
    const icon = isDoc ? 'fas fa-file-word' : 'fas fa-file-powerpoint';
    const iconColor = isDoc ? '#2563EB' : '#EA580C';
    const sharedBadge = fl.shared ? '<span class="cloud-badge-shared"><i class="fas fa-user-friends"></i> Споделен</span>' : '';

    return '<div class="cloud-file-row">'
      + '<i class="' + icon + '" style="color:' + iconColor + '"></i>'
      + '<span class="cloud-file-name">' + esc(fl.name || '') + '</span>'
      + sharedBadge
      + '<span class="cloud-file-time">Редактиран днес</span>'
      + '</div>';
  }).join('');

  return '<div class="cloud-storage-mockup">'
    + '<div class="cloud-toolbar">'
    + '<div class="cloud-logo"><i class="fas fa-cloud"></i> Google Drive & OneDrive · Облачно хранилище</div>'
    + '<div class="cloud-search"><i class="fas fa-search"></i> <span>Търсене в Диск...</span></div>'
    + '<div class="cloud-status"><i class="fas fa-check-circle"></i> Синхронизирано</div>'
    + '</div>'
    + '<div class="cloud-body">'
    + '<aside class="cloud-sidebar">'
    + '<button type="button" class="cloud-new-btn"><i class="fas fa-plus"></i> Нов файл</button>'
    + '<div class="cloud-nav-list">' + navItems + '</div>'
    + '</aside>'
    + '<main class="cloud-main">'
    + '<div class="cloud-section-heading">Папки</div>'
    + '<div class="cloud-folders-grid">' + folders + '</div>'
    + '<div class="cloud-section-heading">Файлове</div>'
    + '<div class="cloud-files-list">' + files + '</div>'
    + '</main>'
    + '</div>'
    + '</div>';
}

// Permission matrix cards
function renderPermissionMatrix(spec) {
  const cards = (spec.permissions || []).map(p =>
    '<div class="perm-card" style="border-top-color:' + esc(p.color) + '">'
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

// Multi-step flowchart for sharing resources
function renderFlowchartSteps(spec) {
  const stepsHtml = (spec.steps || []).map((s, idx, arr) =>
    '<div class="step-card">'
    + '<div class="step-num">' + esc(s.num || (idx + 1)) + '</div>'
    + '<div class="step-ico"><i class="' + esc(s.icon || 'fas fa-check') + '"></i></div>'
    + '<div class="step-text">' + esc(s.label || '') + '</div>'
    + '</div>'
    + (idx < arr.length - 1 ? '<div class="step-arrow"><i class="fas fa-chevron-right"></i></div>' : '')
  ).join('');

  const warning = spec.warningNotice
    ? '<div class="flow-warning-box"><i class="fas fa-exclamation-triangle"></i> <span>' + esc(spec.warningNotice) + '</span></div>'
    : '';

  return '<div class="flowchart-steps-container">'
    + '<div class="flowchart-steps-track">' + stepsHtml + '</div>'
    + warning
    + '</div>';
}

// Real-time collaborative document editor mockup (live interactive simulation)
function renderRealtimeDocEditor(spec) {
  const defaultUsers = [
    { name: 'Мария Иванова', color: '#10B981', avatar: 'M', key: 'maria' },
    { name: 'Иван Петров', color: '#8B5CF6', avatar: 'I', key: 'ivan' }
  ];
  const rawUsers = (spec.activeUsers && spec.activeUsers.length) ? spec.activeUsers : defaultUsers;
  const userList = [
    ...rawUsers.map((u, idx) => ({
      ...u,
      key: idx === 0 ? 'maria' : (idx === 1 ? 'ivan' : `u${idx}`)
    })),
    { name: 'Ти (Ученик)', color: '#2563EB', avatar: 'Т', key: 'you' }
  ];

  const defaultComments = [
    { author: 'Мария', time: '10:15', text: 'Може ли да добавим информация за Рила?', target: 'maria' },
    { author: 'Иван', time: '10:18', text: 'Добра идея! Добавям я веднага.', target: 'ivan' }
  ];
  const commentList = (spec.sideComments && spec.sideComments.length)
    ? spec.sideComments.map((c, idx) => ({
        ...c,
        target: idx === 0 ? 'maria' : 'ivan'
      }))
    : defaultComments;

  const avatars = userList.map(u =>
    '<span class="editor-user-avatar" data-rt-avatar="' + esc(u.key) + '" style="background:' + esc(u.color) + '" title="' + esc(u.name) + '">'
    + esc(u.avatar || (u.name ? u.name.charAt(0) : 'U'))
    + '</span>'
  ).join('');

  const comments = commentList.map(comm =>
    '<div class="comment-bubble" data-rt-comment-target="' + esc(comm.target || 'maria') + '">'
    + '<div class="comment-head">'
    + '<strong>' + esc(comm.author || '') + '</strong>'
    + '<span class="comment-time">' + esc(comm.time || '') + '</span>'
    + '</div>'
    + '<div class="comment-body">' + esc(comm.text || '') + '</div>'
    + '</div>'
  ).join('');

  const highlightText = spec.featureHighlight || 'Историята на версиите (Version History) позволява възстановяване на предишни промени.';
  const highlight = highlightText
    ? '<div class="editor-footer-highlight"><i class="fas fa-history"></i> <span>' + esc(highlightText) + '</span></div>'
    : '';

  return '<div class="doc-editor-mockup rt-live-editor" data-rt-editor="1">'
    + '<div class="editor-header">'
    + '<div class="editor-title-row">'
    + '<i class="fas fa-file-word editor-doc-icon"></i>'
    + '<div class="editor-title-wrap">'
    + '<span class="editor-doc-title">' + esc(spec.documentTitle || 'Проект - Опазване на околната среда.docx') + '</span>'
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
    + '<span data-rt-base="maria">България разполага с богати природни ресурси.</span>'
    + '<span class="rt-typed-chunk" data-rt-typed="maria"></span>'
    + '<span class="live-cursor" style="border-left-color:#10B981"><span class="cursor-flag" style="background:#10B981">Мария</span></span>'
    + '</p>'
    + '<p class="editor-para" data-rt-para="ivan">'
    + '<span data-rt-base="ivan">Нашата цел е опазване на биологичното разнообразие.</span>'
    + '<span class="rt-typed-chunk" data-rt-typed="ivan"></span>'
    + '<span class="live-cursor" style="border-left-color:#8B5CF6"><span class="cursor-flag" style="background:#8B5CF6">Иван</span></span>'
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

// Group email distribution diagram
function renderGroupEmailDiagram(spec) {
  const recipients = (spec.recipients || []).map(r =>
    '<span class="recipient-pill"><i class="fas fa-user-graduate"></i> ' + esc(r) + '</span>'
  ).join('');

  return '<div class="group-email-diagram">'
    + '<div class="email-broadcast-wrap">'
    + '<div class="email-sender-box">'
    + '<div class="email-icon"><i class="fas fa-paper-plane"></i></div>'
    + '<div class="email-sender-title">Подател</div>'
    + '<div class="email-sender-sub">Учител / Ученик</div>'
    + '</div>'
    + '<div class="email-flow-arrow"><i class="fas fa-arrow-right"></i></div>'
    + '<div class="email-hub-box">'
    + '<div class="hub-badge"><i class="fas fa-mail-bulk"></i> Групов адрес</div>'
    + '<div class="hub-address">' + esc(spec.centralAddress || '') + '</div>'
    + '<div class="hub-desc">' + esc(spec.description || '') + '</div>'
    + '</div>'
    + '<div class="email-flow-arrow"><i class="fas fa-arrow-right"></i></div>'
    + '<div class="email-recipients-box">'
    + '<div class="recipients-title"><i class="fas fa-users"></i> Получават едновременно:</div>'
    + '<div class="recipients-grid">' + recipients + '</div>'
    + '</div>'
    + '</div>'
    + '</div>';
}

// Video lesson preview block
function renderVideoBlock(b) {
  const spec = b.mediaSpec || {};
  const topics = (spec.topicsCovered || []).map(top =>
    '<div class="topic-item"><i class="fas fa-check-circle"></i><span>' + esc(top) + '</span></div>'
  ).join('');

  const videoUrl = spec.videoUrl || 'https://www.youtube.com/watch?v=dQw4w9WgXcQ&list=RDdQw4w9WgXcQ&start_radio=1';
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
    + '<span class="video-duration"><i class="fas fa-clock"></i> ' + esc(spec.duration || '04:12') + '</span>'
    + '<span class="video-quality">1080p Full HD</span>'
    + '</div>'
    + '</div>'
    + '<div class="video-info-pane">'
    + (b.title ? '<div class="video-info-title">' + esc(b.title) + '</div>' : '')
    + '<div class="video-topics-list">'
    + '<div class="topics-heading"><i class="fas fa-list-check"></i> Ключови акценти:</div>'
    + topics
    + '</div>'
    + '</div>'
    + '</div>';
}

// Google Forms UI Mockups for Lesson 1.3

function renderGoogleFormsQuizSettingsUI(spec) {
  return `
    <div class="gforms-mockup">
      <div class="gforms-topbar">
        <div class="gforms-left">
          <i class="fas fa-file-lines gforms-purple-icon"></i>
          <span class="gforms-title">Тест по Информационни технологии - 8. клас</span>
          <span class="gforms-folder"><i class="far fa-folder"></i></span>
          <span class="gforms-star"><i class="far fa-star"></i></span>
        </div>
        <div class="gforms-tabs">
          <span class="gforms-tab">Въпроси</span>
          <span class="gforms-tab">Отговори <span class="gforms-badge-zero">0</span></span>
          <span class="gforms-tab active">Настройки</span>
        </div>
        <div class="gforms-right">
          <span class="gforms-btn-preview"><i class="far fa-eye"></i></span>
          <span class="gforms-btn-send"><i class="fas fa-paper-plane"></i> Изпрати</span>
        </div>
      </div>

      <div class="gforms-settings-container">
        <div class="gforms-setting-card primary-setting">
          <div class="gforms-setting-row">
            <div class="gforms-setting-info">
              <div class="gforms-setting-name"><i class="fas fa-award text-purple-600"></i> Направете това тест (Make this a quiz)</div>
              <div class="gforms-setting-sub">Задавайте точкови стойности, избирайте верни отговори и осигурете автоматично оценяване на теста.</div>
            </div>
            <div class="gforms-switch active"><span class="gforms-switch-knob"></span></div>
          </div>
          <div class="gforms-quiz-suboptions">
            <div class="gforms-sub-header">Публикуване на оценките (Release grades):</div>
            <label class="gforms-radio-mock checked">
              <span class="gforms-radio-dot"></span>
              <span><strong>Веднага след всяко изпращане</strong> (Immediately after each submission)</span>
            </label>
            <label class="gforms-radio-mock">
              <span class="gforms-radio-dot"></span>
              <span>По-късно, след ръчна проверка (Later, after manual review)</span>
            </label>
          </div>
        </div>

        <div class="gforms-setting-card">
          <div class="gforms-setting-card-title"><i class="fas fa-shield-halved text-purple-600"></i> Събиране на отговори и сигурност</div>
          <div class="gforms-setting-row">
            <div class="gforms-setting-info">
              <div class="gforms-setting-name">Събиране на имейл адреси (Collect email addresses)</div>
              <div class="gforms-setting-sub">Задължително идентифициране на учениците от училищната общност.</div>
            </div>
            <div class="gforms-badge-on">Проверени (Verified)</div>
          </div>
          <div class="gforms-setting-row">
            <div class="gforms-setting-info">
              <div class="gforms-setting-name">Ограничаване до 1 отговор (Limit to 1 response)</div>
              <div class="gforms-setting-sub">Учениците попълват теста само веднъж чрез своя акаунт.</div>
            </div>
            <div class="gforms-switch active"><span class="gforms-switch-knob"></span></div>
          </div>
        </div>
      </div>
    </div>
  `;
}

function renderGoogleFormsQuestionTypesUI(spec) {
  return `
    <div class="gforms-mockup">
      <div class="gforms-topbar">
        <div class="gforms-left">
          <i class="fas fa-file-lines gforms-purple-icon"></i>
          <span class="gforms-title">Тест по Информационни технологии - 8. клас</span>
        </div>
        <div class="gforms-tabs">
          <span class="gforms-tab active">Въпроси</span>
          <span class="gforms-tab">Отговори</span>
          <span class="gforms-tab">Настройки</span>
        </div>
      </div>

      <div class="gforms-editor-area">
        <div class="gforms-question-card active">
          <div class="gforms-q-top">
            <div class="gforms-q-input-wrap">
              <input type="text" class="gforms-q-input" value="Кои са главните компоненти на съвременната компютърна система?" readonly>
            </div>
            <div class="gforms-q-type-dropdown-preview">
              <span class="gforms-type-current"><i class="far fa-square-check text-purple-600"></i> Квадратчета (Checkboxes) <i class="fas fa-caret-down"></i></span>
            </div>
          </div>

          <!-- Simulated dropdown showcasing types -->
          <div class="gforms-dropdown-menu-mock">
            <div class="gforms-menu-title"><i class="fas fa-list-check text-purple-600"></i> Видове въпроси в Google Forms за теста:</div>
            <div class="gforms-types-grid">
              <div class="gforms-type-item"><i class="fas fa-align-left text-slate-500"></i> Кратък отговор (Short answer) <span class="gforms-hint-pill">Име, Имейл</span></div>
              <div class="gforms-type-item"><i class="fas fa-bars-staggered text-slate-500"></i> Абзац (Paragraph) <span class="gforms-hint-pill">Разширен текст</span></div>
              <div class="gforms-type-item"><i class="far fa-circle-dot text-slate-500"></i> Множествен избор (Multiple choice) <span class="gforms-hint-pill">1 верен отговор</span></div>
              <div class="gforms-type-item selected"><i class="far fa-square-check text-purple-600"></i> <strong>Квадратчета (Checkboxes)</strong> <span class="gforms-hint-pill purple">няколко верни</span></div>
              <div class="gforms-type-item"><i class="far fa-circle-down text-slate-500"></i> Падащо меню (Dropdown) <span class="gforms-hint-pill">Избор на клас</span></div>
              <div class="gforms-type-item"><i class="fas fa-arrows-left-right text-slate-500"></i> Линейна скала (Linear scale) <span class="gforms-hint-pill">Самооценка 1-5</span></div>
              <div class="gforms-type-item"><i class="fas fa-border-all text-slate-500"></i> Мрежа от квадратчета (Grid) <span class="gforms-hint-pill">Съпоставяне</span></div>
            </div>
          </div>

          <div class="gforms-q-media-cta">
            <span class="gforms-image-btn"><i class="far fa-image text-purple-600"></i> Вмъкване на снимка ('photo_metadata.jpg')</span>
            <span class="gforms-req-toggle">Задължително (Required) <span class="gforms-switch active"><span class="gforms-switch-knob"></span></span></span>
          </div>
        </div>
      </div>
    </div>
  `;
}

function renderGoogleFormsAnswerKeyUI(spec) {
  return `
    <div class="gforms-mockup">
      <div class="gforms-topbar">
        <div class="gforms-left">
          <i class="fas fa-file-lines gforms-purple-icon"></i>
          <span class="gforms-title">Тест по Информационни технологии · Настройка на Answer Key</span>
        </div>
      </div>

      <div class="gforms-editor-area">
        <div class="gforms-question-card answer-key-mode">
          <div class="gforms-answer-key-banner">
            <div class="gforms-ak-title"><i class="fas fa-key text-emerald-600"></i> Ключ за верни отговори (Answer Key)</div>
            <div class="gforms-points-box">
              <span>Точки:</span>
              <span class="gforms-points-stepper"><strong>2</strong> т.</span>
            </div>
          </div>

          <p class="gforms-q-static">Кои са главните компоненти на съвременната компютърна система?</p>

          <div class="gforms-options-checkable">
            <div class="gforms-opt-row correct">
              <i class="fas fa-circle-check text-emerald-600"></i>
              <span class="gforms-opt-text"><strong>Хардуер (Hardware)</strong> - физическите устройства</span>
              <span class="gforms-opt-badge-correct">Верен отговор</span>
            </div>
            <div class="gforms-opt-row correct">
              <i class="fas fa-circle-check text-emerald-600"></i>
              <span class="gforms-opt-text"><strong>Софтуер (Software)</strong> - програмите и ОС</span>
              <span class="gforms-opt-badge-correct">Верен отговор</span>
            </div>
            <div class="gforms-opt-row correct">
              <i class="fas fa-circle-check text-emerald-600"></i>
              <span class="gforms-opt-text"><strong>Потребителски данни (Data)</strong> - информацията</span>
              <span class="gforms-opt-badge-correct">Верен отговор</span>
            </div>
            <div class="gforms-opt-row">
              <i class="far fa-circle text-slate-300"></i>
              <span class="gforms-opt-text">Електрически трансформатор</span>
            </div>
          </div>

          <div class="gforms-feedback-block">
            <div class="gforms-feedback-header"><i class="fas fa-comment-dots text-purple-600"></i> Обратна връзка при отговаряне:</div>
            <div class="gforms-feedback-body">„Компютърната система представлява единство от хардуер, софтуер и данни, обработвани от потребителя.“</div>
          </div>

          <div class="gforms-ak-footer">
            <button type="button" class="gforms-btn-done"><i class="fas fa-check"></i> Готово (Done)</button>
          </div>
        </div>
      </div>
    </div>
  `;
}

function renderGoogleFormsShareLinkUI(spec) {
  return `
    <div class="gforms-mockup">
      <div class="gforms-send-modal-backdrop">
        <div class="gforms-send-modal">
          <div class="gforms-modal-header">
            <h5><i class="fas fa-share-nodes text-purple-600"></i> Изпращане на формуляр (Send form)</h5>
            <span class="gforms-modal-close">&times;</span>
          </div>

          <div class="gforms-send-tabs">
            <span class="gforms-send-tab"><i class="far fa-envelope"></i> Имейл</span>
            <span class="gforms-send-tab active"><i class="fas fa-link"></i> Връзка (Link)</span>
            <span class="gforms-send-tab"><i class="fas fa-code"></i> HTML вграждане</span>
          </div>

          <div class="gforms-send-body">
            <label class="gforms-link-label">Връзка за попълване на теста от съучениците:</label>
            <div class="gforms-link-input-row">
              <input type="text" class="gforms-link-field" value="https://forms.gle/xK89Qv4Rt2m9IT8" readonly>
              <button type="button" class="gforms-btn-copy-action"><i class="fas fa-copy"></i> Копиране</button>
            </div>

            <div class="gforms-shorten-checkbox-row">
              <label class="gforms-checkbox-custom">
                <input type="checkbox" checked disabled>
                <span class="gforms-chk-box"><i class="fas fa-check"></i></span>
                <span><strong>Скъсяване на URL адреса (Shorten URL)</strong></span>
              </label>
              <span class="gforms-tip-pill"><i class="fas fa-wand-magic-sparkles"></i> Препоръчително за лесно споделяне</span>
            </div>

            <div class="gforms-security-notice">
              <i class="fas fa-shield-halved text-purple-600"></i>
              <span>Формулярът автоматично ще изисква вход с училищен Google акаунт и ще запише имейла на респондента.</span>
            </div>
          </div>

          <div class="gforms-modal-footer">
            <button type="button" class="gforms-btn-cancel">Отказ</button>
            <button type="button" class="gforms-btn-primary"><i class="fas fa-copy"></i> Копирай връзката</button>
          </div>
        </div>
      </div>
    </div>
  `;
}

// 2x2 grid infographic (also supports grid-2x3 / 5-card layouts via same card style)
function renderInfographicGrid2x2(spec) {
  const cards = (spec.cards || []).map(c =>
    '<div class="info-card" style="border-left-color:' + esc(c.color) + '">'
    + '<div class="info-card-header">'
    + '<div class="info-icon" style="background:' + tint(c.color) + ';color:' + esc(c.color) + '">'
    + '<i class="' + esc(c.icon || 'fas fa-info') + '"></i>'
    + '</div>'
    + '<div class="info-title" style="color:' + esc(c.color) + '">' + esc(c.title || '') + '</div>'
    + '</div>'
    + '<div class="info-body">' + esc(c.text || c.subtext || '') + '</div>'
    + '</div>'
    ).join('');

  const layoutClass = spec.layout || 'grid-2x2';
  return '<div class="infographic-2x2-grid ' + esc(layoutClass) + '">' + cards + '</div>';
}

// Session rules cards with optional start button
function renderSessionRules(spec) {
  const rules = (spec.rules || []).map(r =>
    '<div class="session-rule-card">'
    + '<div class="session-rule-icon">'
    + '<i class="' + esc(r.icon || 'fas fa-check-circle') + '"></i>'
    + '</div>'
    + '<div class="session-rule-body">'
    + '<div class="session-rule-title">' + esc(r.title || '') + '</div>'
    + (r.desc ? '<div class="session-rule-desc">' + esc(r.desc || '') + '</div>' : '')
    + '</div>'
    + '</div>'
  ).join('');

  const startBtn = spec.startButton
    ? '<div class="session-rules-start">'
    + '<a href="' + esc(spec.startButton.href || '') + '" class="session-start-btn">'
    + '<i class="fas fa-play"></i> ' + esc(spec.startButton.text || 'Старт')
    + '</a>'
    + '</div>'
    : '';

  return '<div class="session-rules">'
    + rules
    + startBtn
    + '</div>';
}

// Block dispatcher

export function renderRichBlock(b) {
  const spec = b.mediaSpec || {};
  if (b.type === 'visualization') {
    switch (b.visualType) {
      case 'split-diagram':          return vizWrapper(b, renderSplitDiagram(spec));
      case 'tree-diagram':           return vizWrapper(b, renderTreeDiagram(spec));
      case 'mindmap':                return vizWrapper(b, renderMindmap(spec));
      case 'flowchart-horizontal':   return vizWrapper(b, renderFlowchart(spec));
      case 'lms-ecosystem-diagram':  return vizWrapper(b, renderLmsEcosystem(spec, b));
      case 'comparison-cards-sync':  return vizWrapper(b, renderComparisonCardsSync(spec));
      case 'permission-matrix':      return vizWrapper(b, renderPermissionMatrix(spec));
      case 'flowchart-steps':        return vizWrapper(b, renderFlowchartSteps(spec));
      case 'session-rules':         return vizWrapper(b, renderSessionRules(spec));
      case 'online-session-screenshare-ill': return vizWrapper(b, renderOnlineSessionScreenshareIll());
      case 'online-session-moderation-ill':  return vizWrapper(b, renderOnlineSessionModerationIll());
      case 'online-session-recording-ill':   return vizWrapper(b, renderOnlineSessionRecordingIll());
      default: return '<!-- unknown visualType: ' + esc(b.visualType) + ' -->';
    }
  }
  if (b.type === 'ui-mockup') {
    let inner = '';
    if (spec.component === 'SmartphoneChatMockup')        inner = renderChatMockup(spec);
    else if (spec.component === 'BlogPageMockup')         inner = renderBlogMockup(spec);
    else if (spec.component === 'PrivacySettingsPanel')   inner = renderPrivacyMockup(spec);
    else if (spec.component === 'CloudStorageMockup' || spec.component === 'CloudStorageRealUI') inner = renderCloudStorageMockup(spec, b);
    else if (spec.component === 'RealtimeDocumentEditor' || spec.component === 'RealtimeDocumentEditorUI') inner = renderRealtimeDocEditor(spec);
    else if (spec.component === 'GoogleFormsQuizSettingsUI') inner = renderGoogleFormsQuizSettingsUI(spec);
    else if (spec.component === 'GoogleFormsQuestionTypesUI') inner = renderGoogleFormsQuestionTypesUI(spec);
    else if (spec.component === 'GoogleFormsAnswerKeyUI') inner = renderGoogleFormsAnswerKeyUI(spec);
    else if (spec.component === 'GoogleFormsShareLinkUI') inner = renderGoogleFormsShareLinkUI(spec);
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

function initRealtimeDocEditor(el) {
  if (!el || el.dataset.rtBound === '1') return;
  el.dataset.rtBound = '1';

  const MARIA_TEXT = ' В този проект разглеждаме националните паркове Рила, Пирин и Централен Балкан.';
  const IVAN_TEXT = ' Национален парк Рила е най-големият в България и опазва редки видове.';

  const saveStatus = el.querySelector('[data-rt-save-status]');
  const docEl = el.querySelector('[data-rt-doc]');
  const mariaTyped = el.querySelector('[data-rt-typed="maria"]');
  const ivanTyped = el.querySelector('[data-rt-typed="ivan"]');
  const mariaBase = el.querySelector('[data-rt-base="maria"]');
  const ivanBase = el.querySelector('[data-rt-base="ivan"]');
  const studentPara = el.querySelector('[data-rt-student]');
  const avatarMaria = el.querySelector('[data-rt-avatar="maria"]');
  const avatarIvan = el.querySelector('[data-rt-avatar="ivan"]');
  const avatarYou = el.querySelector('[data-rt-avatar="you"]');
  const toggleSimBtn = el.querySelector('[data-rt-toggle-sim]');
  const replaySimBtn = el.querySelector('[data-rt-replay-sim]');
  const historyBtn = el.querySelector('[data-rt-history-btn]');
  const commentsPane = el.querySelector('[data-rt-comments-pane]');
  const historyPane = el.querySelector('[data-rt-history-pane]');
  const historyBackBtn = el.querySelector('[data-rt-history-back]');
  const historyListEl = el.querySelector('[data-rt-history-list]');
  const versionBanner = el.querySelector('[data-rt-version-banner]');
  const versionBannerText = el.querySelector('[data-rt-version-banner-text]');
  const restoreBtn = el.querySelector('[data-rt-restore-btn]');
  const exitPreviewBtn = el.querySelector('[data-rt-exit-preview-btn]');
  const commentsListEl = el.querySelector('[data-rt-comments-list]');
  const commentForm = el.querySelector('[data-rt-comment-form]');
  const commentInput = el.querySelector('[data-rt-comment-input]');

  let simPaused = false;
  let simTimer = null;
  let saveTimer = null;
  let studentDebounce = null;
  let phase = 'maria';
  let mariaIdx = 0;
  let ivanIdx = 0;
  let previewingVersionId = null;

  const versions = [
    {
      id: 'current',
      label: 'Текуща версия',
      time: 'Сега',
      author: 'Мария и Иван',
      mariaBase: 'България разполага с богати природни ресурси.',
      mariaExtra: MARIA_TEXT,
      ivanBase: 'Нашата цел е опазване на биологичното разнообразие.',
      ivanExtra: IVAN_TEXT,
      student: ''
    },
    {
      id: 'v2',
      label: 'Версия 2 - Добавена информация за Рила',
      time: '10:19',
      author: 'Иван Петров',
      mariaBase: 'България разполага с богати природни ресурси.',
      mariaExtra: ' В този проект разглеждаме националните паркове.',
      ivanBase: 'Нашата цел е опазване на биологичното разнообразие.',
      ivanExtra: ' Национален парк Рила е най-големият в България.',
      student: ''
    },
    {
      id: 'v1',
      label: 'Версия 1 - Първоначален текст',
      time: '10:12',
      author: 'Мария Иванова',
      mariaBase: 'България разполага с богати природни ресурси.',
      mariaExtra: '',
      ivanBase: 'Нашата цел е опазване на биологичното разнообразие.',
      ivanExtra: '',
      student: ''
    }
  ];

  function flashSaving(authorLabel) {
    if (!saveStatus) return;
    clearTimeout(saveTimer);
    saveStatus.innerHTML = '<i class="fas fa-sync fa-spin"></i> ' + (authorLabel ? esc(authorLabel) + ' редактира...' : 'Запазване в Диск...');
    saveTimer = setTimeout(() => {
      if (!document.contains(el)) return;
      saveStatus.innerHTML = '<i class="fas fa-cloud-upload-alt"></i> Всички промени са запазени в Диск';
    }, 900);
  }

  function setTypingAvatar(who) {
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

  function enterVersionPreview(versionId) {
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
  el.querySelectorAll('[data-rt-fmt]').forEach(btn => {
    btn.addEventListener('click', () => {
      const fmt = btn.dataset.rtFmt;
      const isNowActive = btn.classList.toggle('active');
      const sel = window.getSelection();
      if (sel && sel.rangeCount > 0 && !sel.isCollapsed && studentPara && studentPara.contains(sel.anchorNode)) {
        document.execCommand(fmt);
      } else if (studentPara) {
        studentPara.classList.toggle('fmt-' + fmt, isNowActive);
      }
      flashSaving('Ти');
    });
  });

  // Alignment buttons
  el.querySelectorAll('[data-rt-align]').forEach(btn => {
    btn.addEventListener('click', () => {
      const align = btn.dataset.rtAlign;
      el.querySelectorAll('[data-rt-align]').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      if (docEl) docEl.style.textAlign = align;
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
    commentsListEl.addEventListener('click', (e) => {
      const bubble = e.target.closest('.comment-bubble');
      if (!bubble) return;
      const targetKey = bubble.dataset.rtCommentTarget || 'maria';
      const targetPara = el.querySelector('[data-rt-para="' + targetKey + '"]') || studentPara;
      if (targetPara) {
        targetPara.classList.remove('rt-para-flash');
        void targetPara.offsetWidth;
        targetPara.classList.add('rt-para-flash');
      }
    });
  }

  // Add new comment
  if (commentForm && commentInput && commentsListEl) {
    commentForm.addEventListener('submit', (e) => {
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
  function showHistoryPane(show) {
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

  historyListEl?.addEventListener('click', (e) => {
    const item = e.target.closest('[data-rt-version-id]');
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
    + '<rect x="16" y="16" width="352" height="188" rx="10" fill="#ecfdf5" stroke="#a7f3d0" stroke-width="1.5"/>'
    + '<circle cx="40" cy="40" r="12" fill="#059669"/>'
    + '<path d="M34 40 l4 4 l8 -8" fill="none" stroke="#ffffff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>'
    + '<text x="60" y="45" font-size="13.5" font-weight="700" fill="#065f46">Само необходимият прозорец</text>'
    + '<rect x="40" y="64" width="304" height="114" rx="8" fill="#ffffff" stroke="#6ee7b7" stroke-width="1.5"/>'
    + '<rect x="40" y="64" width="304" height="24" rx="8" fill="#d1fae5"/>'
    + '<rect x="40" y="80" width="304" height="8" fill="#d1fae5"/>'
    + '<circle cx="56" cy="76" r="3.5" fill="#10b981"/>'
    + '<circle cx="68" cy="76" r="3.5" fill="#34d399"/>'
    + '<circle cx="80" cy="76" r="3.5" fill="#6ee7b7"/>'
    + '<text x="96" y="80" font-size="10.5" font-weight="600" fill="#065f46">Учебна презентация.pptx</text>'
    + '<rect x="60" y="102" width="136" height="12" rx="4" fill="#2563eb" opacity="0.18"/>'
    + '<rect x="60" y="122" width="185" height="8" rx="4" fill="#cbd5e1"/>'
    + '<rect x="60" y="138" width="165" height="8" rx="4" fill="#cbd5e1"/>'
    + '<rect x="60" y="154" width="130" height="8" rx="4" fill="#cbd5e1"/>'
    + '<rect x="260" y="100" width="66" height="58" rx="6" fill="#eff6ff" stroke="#93c5fd"/>'
    + '<circle cx="293" cy="122" r="10" fill="#3b82f6" opacity="0.25"/>'
    + '<path d="M276 148 q17 -14 34 0" fill="none" stroke="#2563eb" stroke-width="2"/>'
    + '<text x="192" y="194" text-anchor="middle" font-size="11" font-weight="600" fill="#047857">Личните съобщения и пощата остават скрити</text>'
    + '<rect x="392" y="16" width="352" height="188" rx="10" fill="#fef2f2" stroke="#fecaca" stroke-width="1.5"/>'
    + '<circle cx="416" cy="40" r="12" fill="#dc2626"/>'
    + '<path d="M411 35 l10 10 M421 35 l-10 10" fill="none" stroke="#ffffff" stroke-width="2.4" stroke-linecap="round"/>'
    + '<text x="436" y="45" font-size="13.5" font-weight="700" fill="#991b1b">Целият работен плот</text>'
    + '<rect x="416" y="64" width="304" height="114" rx="8" fill="#fee2e2" stroke="#fca5a5" stroke-width="1.5"/>'
    + '<rect x="428" y="76" width="150" height="68" rx="6" fill="#ffffff" stroke="#cbd5e1"/>'
    + '<rect x="428" y="76" width="150" height="18" rx="6" fill="#e2e8f0"/>'
    + '<text x="438" y="89" font-size="9.5" font-weight="700" fill="#334155">Презентация</text>'
    + '<rect x="440" y="104" width="110" height="7" rx="3" fill="#cbd5e1"/>'
    + '<rect x="440" y="118" width="90" height="7" rx="3" fill="#cbd5e1"/>'
    + '<rect x="540" y="86" width="166" height="58" rx="6" fill="#ffffff" stroke="#f87171" stroke-width="1.5"/>'
    + '<rect x="540" y="86" width="166" height="18" rx="6" fill="#fecaca"/>'
    + '<text x="550" y="99" font-size="9.5" font-weight="700" fill="#991b1b">Лична поща</text>'
    + '<rect x="552" y="112" width="130" height="7" rx="3" fill="#fca5a5"/>'
    + '<rect x="552" y="126" width="95" height="7" rx="3" fill="#fecaca"/>'
    + '<rect x="442" y="138" width="232" height="32" rx="6" fill="#fffbeb" stroke="#fbbf24" stroke-width="1.5"/>'
    + '<text x="558" y="158" text-anchor="middle" font-size="10" font-weight="700" fill="#92400e">Известие: Ново лично съобщение</text>'
    + '<text x="568" y="194" text-anchor="middle" font-size="11" font-weight="600" fill="#b91c1c">Виждат се чужди прозорци и известия</text>'
    + '</svg>'
    + '</div>';
}

function renderOnlineSessionModerationIll() {
  const students = [
    { id: 'maria', initial: 'М', name: 'Мария', color: '#10b981', hand: false },
    { id: 'ivan', initial: 'И', name: 'Иван', color: '#8b5cf6', hand: true },
    { id: 'elena', initial: 'Е', name: 'Елена', color: '#0284c7', hand: false },
    { id: 'petar', initial: 'П', name: 'Петър', color: '#ec4899', hand: false }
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

function initOnlineSessionModeration(el) {
  if (!el || el.dataset.modBound === '1') return;
  el.dataset.modBound = '1';

  const hostTile = el.querySelector('[data-mod-participant="host"]');
  const hostLabel = el.querySelector('[data-mod-host-label]');
  const hostEq = el.querySelector('[data-mod-host-eq]');
  const lockBtn = el.querySelector('[data-mod-lock]');
  const muteAllBtn = el.querySelector('[data-mod-mute-all]');
  const chatList = el.querySelector('[data-mod-chat-list]');
  const chatForm = el.querySelector('[data-mod-chat-form]');
  const chatInput = el.querySelector('[data-mod-chat-input]');

  let hostSpeaking = true;
  let locked = false;
  let allMuted = false;

  function setStudentStatus(card, speaking, handRaised, forcedMuted = false) {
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

  el.querySelectorAll('.mod-student-card').forEach(card => {
    card.addEventListener('click', (e) => {
      if (e.target.closest('[data-mod-hand]')) return;
      const willSpeak = !card.classList.contains('is-speaking');
      if (willSpeak && allMuted) {
        allMuted = false;
        updateMuteAllButton();
      }
      el.querySelectorAll('.mod-student-card').forEach(other => {
        if (other !== card) {
          setStudentStatus(other, false, other.classList.contains('has-hand'), allMuted);
        }
      });
      setStudentStatus(card, willSpeak, false, !willSpeak && allMuted);
    });
  });

  el.querySelectorAll('[data-mod-hand]').forEach(btn => {
    btn.addEventListener('click', (e) => {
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
    el.querySelectorAll('.mod-student-card').forEach(card => {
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
    chatForm.addEventListener('submit', (e) => {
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
    + '<rect x="16" y="20" width="160" height="135" rx="10" fill="#ffffff" stroke="#bfdbfe" stroke-width="1.5"/>'
    + '<circle cx="96" cy="52" r="18" fill="#eff6ff"/>'
    + '<path d="M89 55 a7 7 0 0 1 14 0 v4 h-14 z M96 42 v3 M93 61 h6" fill="none" stroke="#2563eb" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>'
    + '<text x="96" y="92" text-anchor="middle" font-size="12" font-weight="700" fill="#1e3a8a">1. Уведомяване</text>'
    + '<text x="96" y="114" text-anchor="middle" font-size="10.5" fill="#475569">Всички знаят преди</text>'
    + '<text x="96" y="130" text-anchor="middle" font-size="10.5" fill="#475569">старта на записа</text>'
    + '<path d="M180 88 h20 m-5 -4 l5 4 l-5 4" fill="none" stroke="#94a3b8" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>'
    + '<rect x="204" y="20" width="160" height="135" rx="10" fill="#ffffff" stroke="#fecaca" stroke-width="1.5"/>'
    + '<circle cx="284" cy="52" r="18" fill="#fef2f2"/>'
    + '<circle cx="284" cy="52" r="7" fill="#dc2626"/>'
    + '<text x="284" y="92" text-anchor="middle" font-size="12" font-weight="700" fill="#991b1b">2. Запис (REC)</text>'
    + '<text x="284" y="114" text-anchor="middle" font-size="10.5" fill="#475569">Звук, видео, екран</text>'
    + '<text x="284" y="130" text-anchor="middle" font-size="10.5" fill="#475569">и чат с ясна цел</text>'
    + '<path d="M368 88 h20 m-5 -4 l5 4 l-5 4" fill="none" stroke="#94a3b8" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>'
    + '<rect x="392" y="20" width="160" height="135" rx="10" fill="#ffffff" stroke="#a7f3d0" stroke-width="1.5"/>'
    + '<circle cx="472" cy="52" r="18" fill="#ecfdf5"/>'
    + '<rect x="464" y="50" width="16" height="12" rx="2" fill="none" stroke="#059669" stroke-width="2"/>'
    + '<path d="M468 50 v-3 a4 4 0 0 1 8 0 v3" fill="none" stroke="#059669" stroke-width="2"/>'
    + '<text x="472" y="92" text-anchor="middle" font-size="12" font-weight="700" fill="#065f46">3. Защитен архив</text>'
    + '<text x="472" y="114" text-anchor="middle" font-size="10.5" fill="#475569">Достъп само в групата</text>'
    + '<text x="472" y="130" text-anchor="middle" font-size="10.5" fill="#475569">за определен срок</text>'
    + '<path d="M556 88 h20 m-5 -4 l5 4 l-5 4" fill="none" stroke="#94a3b8" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>'
    + '<rect x="580" y="20" width="164" height="135" rx="10" fill="#ffffff" stroke="#fde68a" stroke-width="1.5"/>'
    + '<circle cx="662" cy="52" r="18" fill="#fffbeb"/>'
    + '<path d="M654 47 h16 m-13 0 v12 a1 1 0 0 0 1 1 h8 a1 1 0 0 0 1 -1 v-12 m-8 -3 h4" fill="none" stroke="#d97706" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>'
    + '<text x="662" y="92" text-anchor="middle" font-size="12" font-weight="700" fill="#92400e">4. Изтриване</text>'
    + '<text x="662" y="114" text-anchor="middle" font-size="10.5" fill="#475569">Премахва се, когато</text>'
    + '<text x="662" y="130" text-anchor="middle" font-size="10.5" fill="#475569">вече не е нужен</text>'
    + '</svg>'
    + '</div>';
}

export function initRichBlock(b, root = document) {
  if (!b || !b.id) return;
  const spec = b.mediaSpec || {};
  if (b.type === 'ui-mockup' && (spec.component === 'RealtimeDocumentEditor' || spec.component === 'RealtimeDocumentEditorUI')) {
    const scope = (root && root.querySelector('#' + b.id)) || document.getElementById(b.id);
    const editor = scope ? scope.querySelector('.rt-live-editor') : null;
    if (editor) initRealtimeDocEditor(editor);
  } else if (b.type === 'visualization' && b.visualType === 'online-session-moderation-ill') {
    const scope = (root && root.querySelector('#' + b.id)) || document.getElementById(b.id);
    const mod = scope ? scope.querySelector('[data-mod-meeting]') : null;
    if (mod) initOnlineSessionModeration(mod);
  }
}