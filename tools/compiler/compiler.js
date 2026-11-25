const runner = document.getElementById('compiler-frame');
const runButton = document.getElementById('run-button');
const workspace = document.getElementById('compiler-workspace');
const explorerTree = document.getElementById('explorer-tree');
const focusSink = document.getElementById('oc-focus-sink');
const filesPanel = document.getElementById('panel-files');
const searchPanel = document.getElementById('panel-search');
const searchField = document.getElementById('search-field');
const replaceField = document.getElementById('replace-field');
const searchInput = document.getElementById('explorer-search-input');
const replaceInput = document.getElementById('explorer-replace-input');
const toggleReplaceBtn = document.getElementById('toggle-replace-btn');
const matchCaseBtn = document.getElementById('search-match-case');
const wholeWordBtn = document.getElementById('search-whole-word');
const useRegexBtn = document.getElementById('search-use-regex');
const replaceAllBtn = document.getElementById('search-replace-all');
const collapseAllBtn = document.getElementById('search-collapse-all');
const searchSummary = document.getElementById('search-summary');
const searchResults = document.getElementById('search-results');
const newFileButton = document.getElementById('new-file-button');
const newFolderButton = document.getElementById('new-folder-button');
const moreButton = document.getElementById('explorer-more-button');
const moreMenu = document.getElementById('explorer-more-menu');

const folders = [
  {
    name: 'Java', examples: [
      { name: 'hello_world', language: 'java', files: [{ name: 'Main.java', path: 'examples/Java/hello_world/Main.java' }] }
    ]
  },
  {
    name: 'C#', examples: [
      { name: 'hello_world', language: 'csharp', files: [{ name: 'Program.cs', path: 'examples/C%23/hello_world/Program.cs' }] }
    ]
  },
  {
    name: 'Python', examples: [
      { name: 'hello_world', language: 'python', files: [{ name: 'main.py', path: 'examples/Python/hello_world/main.py' }] }
    ]
  },
  {
    name: 'Web', examples: [
      {
        name: 'starter_page', language: 'html', files: [
          { name: 'index.html', path: 'examples/Web/starter_page/index.html' },
          { name: 'style.css', path: 'examples/Web/starter_page/style.css' },
          { name: 'script.js', path: 'examples/Web/starter_page/script.js' }
        ]
      }
    ]
  }
];

/* Размерите на OneCompiler: activity bar = 40px, Explorer = 12% от групата след него. */
const ACTIVITY_WIDTH = 40;
const PANEL_RATIO = 0.12;

/* Seti иконите, които OneCompiler ползва за файловете в Explorer. */
const SETI_ICONS = {
  js: ['\ue051', '#cbcb41'], py: ['\ue07b', '#519aba'], cs: ['\ue01c', '#519aba'],
  html: ['\ue048', '#e37933'], css: ['\ue01d', '#519aba'], json: ['\ue055', '#cbcb41'],
  md: ['\ue060', '#519aba'], txt: ['\ue098', '#d4d7d6']
};
const SETI_DEFAULT = ['\ue023', '#d4d7d6'];

const contents = new Map();
let runnerReady = false;
let activeProject = null;
let activeView = null;
let activeTarget = { folderIndex: 0, exampleIndex: 0, fileName: 'Main.java' };
let creating = null;
const openKeys = new Set(['f:0', 'e:0:0', 'e:1:0', 'e:2:0', 'e:3:0']);
let searchToken = 0;
let searchTimer = 0;

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (char) => (
    { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[char]
  ));
}

function escapeRegExp(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function fileIcon(name, size = 20) {
  const extension = name.split('.').pop().toLowerCase();
  if (extension === 'java') {
    return `<span class="oc-file-icon is-label" style="--s:${size}px;color:#cc3e44" aria-hidden="true">J</span>`;
  }
  const [glyph, color] = SETI_ICONS[extension] || SETI_DEFAULT;
  return `<span class="oc-file-icon" style="--s:${size}px;color:${color}" aria-hidden="true">${glyph}</span>`;
}

function indent(depth) {
  return `padding-left:${8 + 16 * depth}px`;
}

function folderRow({ label, depth, attrs }) {
  return `
    <button class="oc-row oc-folder-row" type="button" style="${indent(depth)}" ${attrs}>
      <span class="oc-chevron" aria-hidden="true"><span class="oc-icon codicon codicon-chevron-right"></span></span>
      <span class="oc-icon oc-folder-icon is-closed codicon codicon-folder" aria-hidden="true"></span>
      <span class="oc-icon oc-folder-icon is-open codicon codicon-folder-opened" aria-hidden="true"></span>
      <span class="oc-label">${escapeHtml(label)}</span>
    </button>`;
}

function inlineCreateRow(kind, depth) {
  const isFolder = kind === 'folder';
  return `
    <div class="oc-inline-create" style="${indent(depth)}">
      <span class="codicon codicon-${isFolder ? 'folder' : 'file'}" aria-hidden="true"></span>
      <input id="explorer-create-input" type="text"
             placeholder="${isFolder ? 'folder name' : 'filename.ext'}"
             autocomplete="off" spellcheck="false"
             aria-label="${isFolder ? 'Име на папка' : 'Име на файл'}">
    </div>`;
}

function renderExplorer() {
  explorerTree.innerHTML = folders.map((folder, folderIndex) => {
    const folderOpen = openKeys.has(`f:${folderIndex}`);
    const createFolderHere = creating?.kind === 'folder' && creating.folderIndex === folderIndex;
    return `
    <div class="oc-folder${folderOpen ? ' open' : ''}">
      ${folderRow({ label: folder.name, depth: 0, attrs: `data-folder-index="${folderIndex}"` })}
      <div class="oc-children">
        ${createFolderHere ? inlineCreateRow('folder', 1) : ''}
        ${folder.examples.map((example, exampleIndex) => {
          const exampleOpen = openKeys.has(`e:${folderIndex}:${exampleIndex}`);
          const createFileHere = creating?.kind === 'file' &&
            creating.folderIndex === folderIndex &&
            creating.exampleIndex === exampleIndex;
          return `
          <div class="oc-folder${exampleOpen ? ' open' : ''}">
            ${folderRow({
              label: example.name,
              depth: 1,
              attrs: `data-folder-index="${folderIndex}" data-example-index="${exampleIndex}"`
            })}
            <div class="oc-children">
              ${createFileHere ? inlineCreateRow('file', 2) : ''}
              ${example.files.map((file) => `
                <button class="oc-row oc-file" type="button" style="${indent(2)}"
                        data-folder-index="${folderIndex}" data-example-index="${exampleIndex}"
                        data-file-name="${escapeHtml(file.name)}">
                  ${fileIcon(file.name)}<span class="oc-label">${escapeHtml(file.name)}</span>
                </button>
              `).join('')}
            </div>
          </div>`;
        }).join('')}
      </div>
    </div>`;
  }).join('');

  syncSelectedFile();
  if (creating) bindCreateInput();
}

function syncSelectedFile() {
  explorerTree.querySelectorAll('.oc-file').forEach((button) => {
    const selected = button.dataset.folderIndex === String(activeTarget.folderIndex) &&
      button.dataset.exampleIndex === String(activeTarget.exampleIndex) &&
      button.dataset.fileName === activeTarget.fileName;
    button.setAttribute('aria-current', String(selected));
  });
}

function bindCreateInput() {
  const input = document.getElementById('explorer-create-input');
  if (!input) return;
  input.focus();

  let done = false;
  const finish = (commit) => {
    if (done) return;
    done = true;
    const raw = input.value.trim();
    const spec = creating;
    creating = null;

    if (commit && raw && spec) {
      const folder = folders[spec.folderIndex];
      if (spec.kind === 'folder') {
        if (!folder.examples.some((ex) => ex.name === raw)) {
          const language = folder.examples[0]?.language || activeProject?.language || 'java';
          folder.examples.push({ name: raw, language, files: [] });
          const exampleIndex = folder.examples.length - 1;
          openKeys.add(`f:${spec.folderIndex}`);
          openKeys.add(`e:${spec.folderIndex}:${exampleIndex}`);
          activeTarget = { folderIndex: spec.folderIndex, exampleIndex, fileName: null };
        }
      } else {
        const example = folder.examples[spec.exampleIndex];
        const fileName = raw.includes('.') ? raw : `${raw}.txt`;
        if (example && !example.files.some((f) => f.name === fileName)) {
          const path = `virtual://${folder.name}/${example.name}/${fileName}`;
          contents.set(path, '');
          example.files.push({ name: fileName, path });
          openKeys.add(`f:${spec.folderIndex}`);
          openKeys.add(`e:${spec.folderIndex}:${spec.exampleIndex}`);
          renderExplorer();
          loadProject(folder, example, fileName).catch((error) => console.error(error));
          return;
        }
      }
    }
    renderExplorer();
  };

  input.addEventListener('blur', () => finish(true));
  input.addEventListener('keydown', (event) => {
    if (event.key === 'Enter') finish(true);
    if (event.key === 'Escape') finish(false);
  });
}

function startCreate(kind) {
  if (activeView !== 'files') setActiveView('files');
  const folderIndex = activeTarget.folderIndex ?? 0;
  const folder = folders[folderIndex] || folders[0];
  if (kind === 'file' && folder.examples.length === 0) {
    folder.examples.push({ name: 'project', language: activeProject?.language || 'java', files: [] });
  }
  const exampleIndex = kind === 'file' ? Math.min(activeTarget.exampleIndex ?? 0, folder.examples.length - 1) : undefined;
  openKeys.add(`f:${folderIndex}`);
  if (exampleIndex !== undefined) openKeys.add(`e:${folderIndex}:${exampleIndex}`);
  creating = { kind, folderIndex, exampleIndex };
  renderExplorer();
}

newFileButton.addEventListener('click', () => startCreate('file'));
newFolderButton.addEventListener('click', () => startCreate('folder'));

explorerTree.addEventListener('click', (event) => {
  const row = event.target.closest('.oc-row');
  if (!row) return;

  const folderIndex = Number(row.dataset.folderIndex);
  const folder = folders[folderIndex];

  if (row.classList.contains('oc-file')) {
    const exampleIndex = Number(row.dataset.exampleIndex);
    const example = folder.examples[exampleIndex];
    selectFile(folder, example, row.dataset.fileName);
    return;
  }

  const isOpen = row.parentElement.classList.toggle('open');
  const key = row.dataset.exampleIndex !== undefined
    ? `e:${folderIndex}:${row.dataset.exampleIndex}`
    : `f:${folderIndex}`;
  if (isOpen) openKeys.add(key); else openKeys.delete(key);

  if (row.dataset.exampleIndex !== undefined) {
    const exampleIndex = Number(row.dataset.exampleIndex);
    const example = folder.examples[exampleIndex];
    activeTarget = { folderIndex, exampleIndex, fileName: example.files[0]?.name || null };
    if (example.files.length) {
      loadProject(folder, example, example.files[0].name).catch((error) => console.error(error));
    } else {
      syncSelectedFile();
    }
  } else {
    activeTarget = { folderIndex, exampleIndex: 0, fileName: folder.examples[0]?.files[0]?.name || null };
    if (folder.examples.some((ex) => ex.files.length)) {
      loadFolder(folder).catch((error) => console.error(error));
    }
  }
});

async function loadProject(folder, example, selectedFileName) {
  const files = await readFiles(example.files);

  const selectedIndex = files.findIndex((file) => file.name === selectedFileName);
  if (selectedIndex > 0) files.unshift(files.splice(selectedIndex, 1)[0]);
  activeProject = { language: example.language, files };
  activeTarget = {
    folderIndex: folders.indexOf(folder),
    exampleIndex: folder.examples.indexOf(example),
    fileName: selectedFileName
  };
  syncSelectedFile();
  sendProjectToEditor();
}

async function loadFolder(folder) {
  const files = await readFiles(folder.examples.flatMap((example) => example.files));
  activeProject = { language: folder.examples[0].language, files };
  sendProjectToEditor();
}

async function readFiles(projectFiles) {
  return Promise.all(projectFiles.map(async (file) => {
    if (!contents.has(file.path)) {
      const response = await fetch(file.path);
      if (!response.ok) throw new Error(`Неуспешно зареждане на ${file.path}`);
      contents.set(file.path, await response.text());
    }
    return { name: file.name, content: contents.get(file.path) };
  }));
}

function selectFile(folder, example, fileName) {
  loadProject(folder, example, fileName).catch((error) => console.error(error));
}

function sendProjectToEditor() {
  if (!activeProject) return;
  layoutEditor();
  if (!runnerReady) return;
  runner.contentWindow.postMessage({
    eventType: 'populateCode',
    language: activeProject.language,
    files: activeProject.files,
    stdin: ''
  }, 'https://onecompiler.com');
}

runButton.addEventListener('click', () => {
  if (!runnerReady || !activeProject) return;
  runner.contentWindow.postMessage({ eventType: 'triggerRun' }, 'https://onecompiler.com');
});

/* ---------- Меню с трите точки в Explorer ---------- */
function closeMoreMenu() {
  moreMenu.hidden = true;
  moreButton.setAttribute('aria-expanded', 'false');
}

moreButton.addEventListener('click', (event) => {
  event.stopPropagation();
  const nextOpen = moreMenu.hidden;
  moreMenu.hidden = !nextOpen;
  moreButton.setAttribute('aria-expanded', String(nextOpen));
});

document.addEventListener('click', (event) => {
  if (!moreMenu.hidden && !moreMenu.contains(event.target) && event.target !== moreButton) {
    closeMoreMenu();
  }
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && !moreMenu.hidden) closeMoreMenu();
});

moreMenu.addEventListener('click', (event) => {
  const item = event.target.closest('[data-more]');
  if (!item) return;
  const action = item.dataset.more;
  closeMoreMenu();

  if (action === 'expand') {
    folders.forEach((folder, fi) => {
      openKeys.add(`f:${fi}`);
      folder.examples.forEach((_, ei) => openKeys.add(`e:${fi}:${ei}`));
    });
    renderExplorer();
  } else if (action === 'collapse') {
    openKeys.clear();
    renderExplorer();
  } else if (action === 'download' && activeProject?.files?.length) {
    const file = activeProject.files[0];
    const blob = new Blob([file.content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = file.name;
    link.click();
    URL.revokeObjectURL(url);
  } else if (action === 'reset') {
    const folder = folders[activeTarget.folderIndex];
    const example = folder?.examples[activeTarget.exampleIndex];
    if (folder && example) {
      example.files.forEach((f) => {
        if (!f.path.startsWith('virtual://')) contents.delete(f.path);
      });
      loadProject(folder, example, activeTarget.fileName || example.files[0]?.name)
        .catch((error) => console.error(error));
    }
  }
});

/* ---------- Размери и синхронизация с реалните бутони Explorer / Search на OneCompiler ---------- */
function layoutEditor() {
  /* OneCompiler задава defaultSize: 12% от (ширина - 40px) за Explorer/Search панела + 1px разделител. */
  const groupWidth = Math.max(0, workspace.clientWidth - ACTIVITY_WIDTH);
  const panelWidth = groupWidth * PANEL_RATIO + 1;
  const contentShare = activeView ? 0.88 : 1;
  const outputShare = activeProject?.language === 'html' ? 0.5 : 0.4;
  const runRight = Math.round(groupWidth * contentShare * outputShare) + 40;
  workspace.style.setProperty('--oc-panel-width', `${panelWidth.toFixed(2)}px`);
  workspace.style.setProperty('--oc-run-right', `${runRight}px`);
}

function setActiveView(view) {
  activeView = view;
  workspace.classList.toggle('sidebar-collapsed', !view);
  filesPanel.hidden = view !== 'files';
  searchPanel.hidden = view !== 'search';
  layoutEditor();
  if (view === 'search') {
    searchInput.focus();
    searchInput.select();
  }
}

/* Следим през коя рамка мишката влиза в реалните бутони Explorer/Search на OneCompiler
   и връщаме фокуса към focusSink, за да засечем клика чрез window.blur. */
let armedZone = null;
let rearmTimer = 0;

function armZone(zone) {
  armedZone = zone;
  if (zone && focusSink) focusSink.focus({ preventScroll: true });
}

document.querySelectorAll('.oc-hit-strip').forEach((strip) => {
  const handle = (event) => {
    const kind = strip.dataset.hit;
    if (kind === 'top' || kind === 'left-f') {
      armZone('files');
    } else if (kind === 'left-s') {
      armZone('search');
    } else if (kind === 'right-f') {
      if (event.movementX > 0) armedZone = null;
      else armZone('files');
    } else if (kind === 'right-s') {
      if (event.movementX > 0) armedZone = null;
      else armZone('search');
    } else if (kind === 'mid') {
      armZone(event.movementY > 0 ? 'search' : 'files');
    } else if (kind === 'bottom') {
      if (event.movementY > 0) armedZone = null;
      else armZone('search');
    }
  };
  strip.addEventListener('mouseenter', handle);
  strip.addEventListener('mousemove', handle);
});

window.addEventListener('blur', () => {
  if (!armedZone) return;
  const zone = armedZone;
  setTimeout(() => {
    if (document.activeElement !== runner) return;
    setActiveView(activeView === zone ? null : zone);
    clearTimeout(rearmTimer);
    rearmTimer = setTimeout(() => {
      if (armedZone === zone && focusSink) focusSink.focus({ preventScroll: true });
    }, 80);
  }, 0);
});

new ResizeObserver(layoutEditor).observe(workspace);

/* ---------- Търсене и замяна във файловете (1:1 с OneCompiler Search) ---------- */
const searchState = { matchCase: false, wholeWord: false, useRegex: false, showReplace: false };
const collapsedSearchFiles = new Set();
let lastSearchGroups = [];

const SEARCH_PLACEHOLDER_HTML = `
  <div class="oc-search-placeholder">
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="11" cy="11" r="8"></circle>
      <path d="m21 21-4.34-4.34"></path>
    </svg>
    <p>Search across all files in this project</p>
  </div>`;

function allExampleFiles() {
  return folders.flatMap((folder, folderIndex) => folder.examples.flatMap((example, exampleIndex) =>
    example.files.map((file) => ({ folder, folderIndex, example, exampleIndex, file }))));
}

function buildSearchRegex(query) {
  let source = searchState.useRegex ? query : escapeRegExp(query);
  if (searchState.wholeWord) source = `\\b(?:${source})\\b`;
  return new RegExp(source, searchState.matchCase ? 'g' : 'gi');
}

function syncCollapseAllButton() {
  const hasGroups = lastSearchGroups.length > 0;
  collapseAllBtn.hidden = !hasGroups;
  if (!hasGroups) return;
  const allCollapsed = lastSearchGroups.every((g) => collapsedSearchFiles.has(g.entry.file.path));
  collapseAllBtn.title = allCollapsed ? 'Expand All' : 'Collapse All';
  collapseAllBtn.setAttribute('aria-label', collapseAllBtn.title);
}

async function runSearch() {
  const query = searchInput.value;
  const token = ++searchToken;

  searchField.classList.remove('is-error');
  searchSummary.classList.remove('is-error');

  if (!query) {
    lastSearchGroups = [];
    searchSummary.textContent = '';
    searchResults.innerHTML = SEARCH_PLACEHOLDER_HTML;
    replaceAllBtn.disabled = true;
    syncCollapseAllButton();
    return;
  }

  let regex;
  try {
    regex = buildSearchRegex(query);
  } catch (error) {
    lastSearchGroups = [];
    searchField.classList.add('is-error');
    searchSummary.classList.add('is-error');
    searchSummary.textContent = error.message;
    searchResults.innerHTML = '';
    replaceAllBtn.disabled = true;
    syncCollapseAllButton();
    return;
  }

  const entries = allExampleFiles();
  try {
    await readFiles(entries.map((entry) => entry.file));
  } catch (error) {
    console.error(error);
  }
  if (token !== searchToken) return;

  const groups = [];
  let totalCount = 0;
  const maxMatches = 2000;

  entries.forEach((entry) => {
    const text = contents.get(entry.file.path) || '';
    const fileLines = text.split(/\r?\n/);
    const matches = [];
    for (let i = 0; i < fileLines.length && totalCount < maxMatches; i += 1) {
      const line = fileLines[i];
      regex.lastIndex = 0;
      let match;
      while ((match = regex.exec(line)) !== null && totalCount < maxMatches) {
        matches.push({
          number: i + 1,
          line,
          start: match.index,
          end: match.index + match[0].length
        });
        totalCount += 1;
        if (match[0].length === 0) regex.lastIndex += 1;
      }
    }
    if (matches.length) groups.push({ entry, matches });
  });

  lastSearchGroups = groups;
  replaceAllBtn.disabled = groups.length === 0;
  syncCollapseAllButton();

  if (!groups.length) {
    searchSummary.textContent = 'No results';
    searchResults.innerHTML = '';
    return;
  }

  searchSummary.textContent =
    `${totalCount}${totalCount >= maxMatches ? '+' : ''} result${totalCount === 1 ? '' : 's'} ` +
    `in ${groups.length} file${groups.length === 1 ? '' : 's'}`;

  searchResults.innerHTML = `<div class="oc-search-list">${groups.map(({ entry, matches }) => {
    const collapsed = collapsedSearchFiles.has(entry.file.path);
    const data = `data-folder-index="${entry.folderIndex}" data-example-index="${entry.exampleIndex}" ` +
      `data-file-name="${escapeHtml(entry.file.name)}" data-file-path="${escapeHtml(entry.file.path)}"`;
    return `
      <div class="oc-result-group${collapsed ? ' collapsed' : ''}" data-file-path="${escapeHtml(entry.file.path)}">
        <div class="oc-result-group-head">
          <button class="oc-result-head" type="button" data-toggle-group="${escapeHtml(entry.file.path)}">
            <span class="oc-result-chev" aria-hidden="true"><span class="codicon codicon-chevron-right"></span></span>
            ${fileIcon(entry.file.name, 18)}
            <span class="oc-label">${escapeHtml(entry.file.name)}</span>
          </button>
          <span class="oc-result-count">${matches.length}</span>
        </div>
        <div class="oc-result-lines">
          ${matches.map((m) => {
            const before = escapeHtml(m.line.slice(0, m.start).trimStart());
            const hit = escapeHtml(m.line.slice(m.start, m.end));
            const after = escapeHtml(m.line.slice(m.end));
            return `
              <button class="oc-result-line" type="button" title="Line ${m.number}" ${data}>
                <span class="oc-line-text">${before}<mark>${hit}</mark>${after}</span>
              </button>`;
          }).join('')}
        </div>
      </div>`;
  }).join('')}</div>`;
}

function toggleSearchFlag(key, button) {
  searchState[key] = !searchState[key];
  button.setAttribute('aria-pressed', String(searchState[key]));
  runSearch();
}

toggleReplaceBtn.addEventListener('click', () => {
  searchState.showReplace = !searchState.showReplace;
  toggleReplaceBtn.setAttribute('aria-pressed', String(searchState.showReplace));
  replaceField.hidden = !searchState.showReplace;
  replaceAllBtn.hidden = !searchState.showReplace;
});

matchCaseBtn.addEventListener('click', () => toggleSearchFlag('matchCase', matchCaseBtn));
wholeWordBtn.addEventListener('click', () => toggleSearchFlag('wholeWord', wholeWordBtn));
useRegexBtn.addEventListener('click', () => toggleSearchFlag('useRegex', useRegexBtn));

collapseAllBtn.addEventListener('click', () => {
  const allCollapsed = lastSearchGroups.every((g) => collapsedSearchFiles.has(g.entry.file.path));
  collapsedSearchFiles.clear();
  if (!allCollapsed) lastSearchGroups.forEach((g) => collapsedSearchFiles.add(g.entry.file.path));
  runSearch();
});

replaceAllBtn.addEventListener('click', () => {
  const query = searchInput.value;
  if (!query || !lastSearchGroups.length) return;
  let regex;
  try { regex = buildSearchRegex(query); } catch { return; }
  const replacement = searchState.useRegex ? replaceInput.value : replaceInput.value.replace(/\$/g, '$$$$');
  lastSearchGroups.forEach(({ entry }) => {
    const current = contents.get(entry.file.path) || '';
    contents.set(entry.file.path, current.replace(regex, replacement));
  });
  const activeFolder = folders[activeTarget.folderIndex];
  const activeExample = activeFolder?.examples[activeTarget.exampleIndex];
  if (activeFolder && activeExample && activeTarget.fileName) {
    loadProject(activeFolder, activeExample, activeTarget.fileName).catch((error) => console.error(error));
  }
  runSearch();
});

searchInput.addEventListener('input', () => {
  clearTimeout(searchTimer);
  searchTimer = setTimeout(() => runSearch(), 100);
});

searchInput.addEventListener('keydown', (event) => {
  if (event.key !== 'Escape') return;
  searchInput.value = '';
  runSearch();
});

searchResults.addEventListener('click', (event) => {
  const toggleBtn = event.target.closest('[data-toggle-group]');
  if (toggleBtn) {
    const path = toggleBtn.dataset.toggleGroup;
    if (collapsedSearchFiles.has(path)) collapsedSearchFiles.delete(path);
    else collapsedSearchFiles.add(path);
    toggleBtn.closest('.oc-result-group')?.classList.toggle('collapsed');
    syncCollapseAllButton();
    return;
  }
  const button = event.target.closest('[data-file-name]');
  if (!button) return;
  const folder = folders[Number(button.dataset.folderIndex)];
  const example = folder.examples[Number(button.dataset.exampleIndex)];
  selectFile(folder, example, button.dataset.fileName);
});

/* Показваме iframe-а чак след като OneCompiler хидратира .dark темата и потвърди populateCode чрез message,
   за да няма никакво бяло пресвяткване при презареждане. */
let revealDone = false;
let syncRetryTimer = 0;
let revealFallbackTimer = 0;

function revealEditor() {
  if (revealDone) return;
  revealDone = true;
  clearInterval(syncRetryTimer);
  clearTimeout(revealFallbackTimer);
  requestAnimationFrame(() => {
    setTimeout(() => workspace.classList.add('editor-ready'), 80);
  });
}

window.addEventListener('message', (event) => {
  if (event.origin !== 'https://onecompiler.com') return;
  if (event.data && typeof event.data === 'object' && 'action' in event.data) {
    revealEditor();
  }
});

runner.addEventListener('load', () => {
  runnerReady = true;
  sendProjectToEditor();
  clearInterval(syncRetryTimer);
  syncRetryTimer = setInterval(() => {
    if (revealDone) { clearInterval(syncRetryTimer); return; }
    sendProjectToEditor();
  }, 150);
  clearTimeout(revealFallbackTimer);
  revealFallbackTimer = setTimeout(revealEditor, 2500);
});

renderExplorer();
layoutEditor();
runner.src = runner.dataset.src;
loadProject(folders[0], folders[0].examples[0], 'Main.java')
  .catch((error) => console.error(error));
