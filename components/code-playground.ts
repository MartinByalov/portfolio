// Code window in the blog style with line numbers. "live" adds an editor: HTML/CSS shows a preview,
// language "python" runs the code. "preview" shows only the result. Optional checks give practice feedback.

import { escapeText, formatInline } from '../utils/course-text.js';
import * as store from '../utils/course-store.js';
import * as python from '../utils/python-runner.js';
import { runHtmlChecks } from '../utils/html-check.js';

// Editors taller than this put the result under the code instead of beside it
const MAX_ROWS = 22;
const MIN_ROWS = 6;

const PYTHON_STATUS: Record<string, string> = {
  busy: 'Друг код още се изпълнява. Изчакайте или го спрете.',
  stopped: 'Изпълнението е спряно.',
  timeout: `Кодът работи повече от ${python.RUN_LIMIT_MS / 1000} секунди и беше спрян. Проверете дали цикълът има край.`,
  'load-timeout': 'Python не се зареди — проверете връзката.',
  'load-error': 'Нужна е интернет връзка, за да се зареди Python. Кодът може да се копира.'
};

const numbers = (code: string) => code.split('\n').map((line: any, i: number) => i + 1).join('\n');

const KW_RE = /^(?:using|namespace|public|private|protected|internal|class|struct|interface|enum|record|override|virtual|abstract|sealed|readonly|static|const|new|return|if|else|switch|case|default|while|for|foreach|in|is|not|and|or|as|try|catch|finally|throw|base|this|get|set|async|await|def|import|from|elif|pass|break|continue|with|lambda|yield|SELECT|FROM|WHERE|INSERT|INTO|VALUES|UPDATE|SET|DELETE|ORDER|BY|GROUP|HAVING|COUNT|MAX|MIN|AVG|SUM|JOIN|INNER|LEFT|RIGHT|ON|AND|OR|NOT|AS|CREATE|TABLE|PRIMARY|KEY|FOREIGN|REFERENCES|DISTINCT|LIKE|TOP|ASC|DESC)$/;
const TYPE_RE = /^(?:var|void|int|string|bool|double|decimal|float|long|char|byte|object|dynamic|OleDbConnection|OleDbCommand|OleDbDataReader|Form|Button|TextBox|ListBox|Label|ComboBox|MessageBox|MessageBoxButtons|MessageBoxIcon|SaveFileDialog|DialogResult|StreamWriter|Encoding|File|Path|Application|Convert|DBNull|DateTime|Exception|Rectangle|Size|Font|FontStyle|Color|Control|Person|Teacher|Student|ProgramForm|Console|Math|List|Dictionary|DataTable|DataGridView|STAThread|ConsoleColor)$/;
const CONST_RE = /^(?:true|false|null|NULL|True|False|None)$/;
const TOKEN_RE = /(\/\/[^\n]*|\/\*[\s\S]*?\*\/|--[^\n]*|<!--[\s\S]*?-->|\$@"(?:""|[^"])*"|\$"(?:\\.|[^"\\])*"|@"(?:""|[^"])*"|"(?:\\.|[^"\\])*"|'(?:\\.|''|[^'\\])*'|<\/?[A-Za-z][A-Za-z0-9.-]*|\b[A-Za-z_][A-Za-z0-9_]*(?=\s*\()|\b[A-Za-z_][A-Za-z0-9_]*\b|\b\d+(?:\.\d+)?\b)/g;

function highlightCode(code: string) {
  let out = '';
  let last = 0;
  for (const match of String(code).matchAll(TOKEN_RE)) {
    const idx = match.index;
    if (idx > last) out += escapeText(code.slice(last, idx));
    const tok = match[0];
    if (tok.startsWith('//') || tok.startsWith('/*') || tok.startsWith('--') || tok.startsWith('<!--')) {
      out += `<span class="cm">${escapeText(tok)}</span>`;
    } else if (tok.startsWith('"') || tok.startsWith("'") || tok.startsWith('$') || tok.startsWith('@')) {
      out += `<span class="st">${escapeText(tok)}</span>`;
    } else if (tok.startsWith('<')) {
      const prefix = tok.startsWith('</') ? '</' : '<';
      out += `${escapeText(prefix)}<span class="kw">${escapeText(tok.slice(prefix.length))}</span>`;
    } else if (/^\d/.test(tok) || CONST_RE.test(tok)) {
      out += `<span class="num">${escapeText(tok)}</span>`;
    } else if (KW_RE.test(tok)) {
      out += `<span class="kw">${escapeText(tok)}</span>`;
    } else if (TYPE_RE.test(tok)) {
      out += `<span class="tp">${escapeText(tok)}</span>`;
    } else {
      const nextChar = code[idx + tok.length];
      if (nextChar === '(') {
        out += `<span class="fn">${escapeText(tok)}</span>`;
      } else {
        out += escapeText(tok);
      }
    }
    last = idx + tok.length;
  }
  if (last < code.length) out += escapeText(code.slice(last));
  return out;
}

// A saved edit belongs to the starting code it was made from
const savedFor = (comp: ComponentData) => (comp.storeKey ? store.load(comp.storeKey, [comp.code, comp.stdin]) : null);

// Fragments get a minimal document; links open in a new target, which the sandbox blocks. Relative addresses
// have no base to resolve against, so an example naming style.css or images/cpu.png never fetches anything.
// "setup" is markup the preview needs but the editor does not show; the visible code comes after it and wins.
// The wrapper's own elements carry data-preview, so a check can ask for what the learner wrote.
function buildDocument(code: string, setup = '') {
  const base = '<base data-preview href="about:blank" target="_blank">';
  if (/<!doctype|<html[\s>]/i.test(code)) {
    // right after the opening head, otherwise after html or the doctype, which must stay first
    const place = [/<head(\s[^>]*)?>/i, /<html(\s[^>]*)?>/i, /<!doctype[^>]*>/i].find(tag => tag.test(code));
    return place ? code.replace(place, (m: any) => m + base + setup) : base + setup + code;
  }
  return '<!DOCTYPE html><html data-preview lang="bg"><head data-preview><meta data-preview charset="UTF-8">' + base
    + '<style data-preview>body{font-family:Segoe UI,Arial,sans-serif;margin:14px;color:#1e2535;background:#fff}</style></head><body>'
    + setup + code + '</body></html>';
}

export function render(comp: ComponentData) {
  const live = comp.mode === 'live';
  const preview = comp.mode === 'preview';
  const isPython = live && comp.language === 'python';
  const saved = live ? savedFor(comp) : null;
  const code = saved?.code ?? comp.code ?? '';
  const lines = code.split('\n').length;
  // "layout": "stacked" is for narrow places such as a pair of windows
  const stacked = isPython || lines > MAX_ROWS || comp.layout === 'stacked';
  // A stacked editor shows every line; beside the result it never needs more than MAX_ROWS
  const rows = Math.max(lines, MIN_ROWS);
  // beside the editor the preview is as tall as the code; "height" keeps it from being shorter than its result
  const fixed = preview || stacked ? ` style="height: ${Number(comp.height) || 260}px;"`
    : Number(comp.height) ? ` style="min-height: ${Number(comp.height)}px;"` : '';
  const checks = live && Array.isArray(comp.checks) && comp.checks.length > 0;

  // "widths": [360, 800] adds buttons that narrow the preview, so media queries can be seen at work
  const widths = Array.isArray(comp.widths) && comp.widths.length
    ? `<span class="cp-widths" role="group" aria-label="Ширина на прегледа">${[0, ...comp.widths].map(width =>
      `<button type="button" class="cp-width" data-width="${Number(width)}" aria-pressed="${width ? 'false' : 'true'}">${width ? `${Number(width)}px` : 'Цяла'}</button>`).join('')}</span>`
    : '';
  const result = `<div class="cp-preview">
      <div class="cp-preview-label">Резултат${widths}</div>
      <div class="cp-stage"${fixed}><iframe class="cp-frame" sandbox="allow-scripts allow-forms" title="Преглед на резултата"></iframe></div>
    </div>`;
  // sits in the top right corner of the code pane
  const copy = '<button type="button" class="cp-copy" title="Копирай" aria-label="Копирай"><i class="fa-regular fa-copy" aria-hidden="true"></i></button>';
  // "hint" is text the reader opens only when stuck
  const help = comp.hint
    ? `<button type="button" class="cp-help-toggle" aria-expanded="false" aria-controls="${escapeText(comp.id)}-help">💡 Покажи подсказка</button>
      <div class="cp-help-box" id="${escapeText(comp.id)}-help" hidden>${formatInline(comp.hint)}</div>`
    : '';
  let body = `<div class="cp-pane">
      <div class="cp-scroll">
        <pre class="cp-gutter" aria-hidden="true">${numbers(code)}</pre>
        <pre class="code-body cp-code">${highlightCode(code)}</pre>
      </div>
      ${copy}
    </div>`;
  if (live) {
    body = `<div class="cp-split${stacked ? ' cp-stacked' : ''}">
        <div class="cp-edit">
          <pre class="cp-gutter" aria-hidden="true">${numbers(code)}</pre>
          <textarea class="cp-editor" rows="${rows}" wrap="off" spellcheck="false" autocapitalize="off" autocomplete="off" aria-label="Редактор на код">${escapeText(code)}</textarea>
          ${copy}
        </div>
        ${isPython ? '' : result}
      </div>`;
  } else if (preview) {
    body = result;
  }
  if (isPython) {
    const stdin = Array.isArray(comp.stdin)
      ? `<label class="cp-stdin"><span class="cp-preview-label">Вход (по един на ред)</span>
          <textarea class="cp-input" rows="${Math.max(comp.stdin.length, 2)}" spellcheck="false">${escapeText(saved?.stdin ?? comp.stdin.join('\n'))}</textarea></label>`
      : '';
    const files = Object.entries(comp.files || {}).map(([name, content]) => `<div class="cp-file">
        <span class="cp-preview-label">Начален файл: <span class="cp-file-name">${escapeText(name)}</span></span><pre class="cp-file-text">${escapeText(content)}</pre></div>`).join('');
    body += `${files}${stdin}
      <div class="cp-status" role="status"></div>
      <div class="cp-output"><div class="cp-preview-label">Изход</div><pre class="cp-out" aria-live="polite"></pre><div class="cp-figures"></div></div>`;
  }

  return `
    <div class="code-playground" id="${escapeText(comp.id)}">
      ${comp.task ? `<p class="cp-task"><i class="fas fa-pen-to-square" aria-hidden="true"></i><span>${formatInline(comp.task)}</span></p>` : ''}
      ${help}
      <div class="code-wrap">
        <div class="code-bar">
          <div class="code-bar-left">
            <div class="code-dots"><div class="code-dot d-r"></div><div class="code-dot d-y"></div><div class="code-dot d-g"></div></div>
            <span class="code-fname">${escapeText(comp.title || 'Код')}</span>
          </div>
          <div class="cp-actions">
            ${live ? '<button type="button" class="code-copy-btn cp-reset"><span class="cp-label">Начален код</span></button>' : ''}
            ${isPython ? '<button type="button" class="code-copy-btn cp-stop" disabled><span class="cp-label">Спри</span></button><button type="button" class="cp-primary cp-run" title="Ctrl + Enter"><i class="fas fa-play" aria-hidden="true"></i><span class="cp-label">Изпълни</span></button>' : ''}
            ${checks ? '<button type="button" class="cp-primary cp-check"><i class="fas fa-check" aria-hidden="true"></i><span class="cp-label">Провери</span></button>' : ''}
          </div>
        </div>
        ${body}
      </div>
      ${checks ? '<div class="cp-checks" aria-live="polite"></div>' : ''}
    </div>
  `;
}

// ✓ or ✗ per check; a failed one shows its hint and, where known, what was expected and what came out
function showChecks(box: any, checks: any, results: any, problem = '', details: any[] = []) {
  if (!results) {
    box.innerHTML = `<p class="cp-check-note">${escapeText(problem || 'Проверката не отговори. Вижте дали кодът е затворен правилно и опитайте пак.')}</p>`;
    return;
  }
  const items = checks.map((check: any, i: number) => `<li class="${results[i] ? 'is-right' : 'is-wrong'}">
      <i class="fas ${results[i] ? 'fa-check' : 'fa-xmark'}" aria-hidden="true"></i>
      <span>${formatInline(check.label)}${results[i] || !check.hint ? '' : `<small>${formatInline(check.hint)}</small>`}${results[i] || !details[i] ? '' : details[i]}</span>
    </li>`);
  const done = results.filter(Boolean).length;
  box.innerHTML = `<ul>${items.join('')}</ul><p class="cp-check-note">${done} от ${checks.length} изпълнени</p>`;
}

// What a failed Python check expected and what the program produced (first 200 characters)
function comparison(check: any, run: any) {
  const clip = (text: string) => (text.length > 200 ? `${text.slice(0, 200)}…` : text);
  const row = (label: string, text: string) => `<span class="cp-compare"><b>${label}</b><code>${escapeText(clip(text))}</code></span>`;
  // a regular expression says nothing to a learner, so such a check names the text it looks for
  const wanted = check.expected ?? check.outputIncludes?.join('\n');
  const expected = wanted ? row('Очаквано:', wanted) : '';
  let received = run.stdout || '(нищо не е отпечатано)';
  if (run.status === 'error') received = python.describeError(run.error).message;
  return expected + row('Получено:', received);
}

function initPython(root: HTMLElement, comp: ComponentData, editor: any) {
  const runBtn = root.querySelector<HTMLButtonElement>('.cp-run')!;
  const stopBtn = root.querySelector<HTMLButtonElement>('.cp-stop')!;
  const checkBtn = root.querySelector<HTMLButtonElement>('.cp-check');
  const input = root.querySelector<HTMLInputElement>('.cp-input');
  const status = root.querySelector('.cp-status')!;
  const out = root.querySelector('.cp-out')!;
  const figures = root.querySelector('.cp-figures')!;
  const loadingText = (names: any) => `Зареждане на ${names.join(', ')}… Първият път отнема повече време.`;
  const draw = (data: any) => {
    if (!/^[A-Za-z0-9+/=]+$/.test(data)) return;
    const image = document.createElement('img');
    image.className = 'cp-figure';
    image.alt = 'Диаграма, начертана от програмата';
    image.src = `data:image/png;base64,${data}`;
    figures.appendChild(image);
  };
  const stdinLines = () => (input && input.value !== '' ? input.value.replace(/\n$/, '').split('\n') : []);

  const write = (text: string, kind: string) => {
    const part = document.createElement('span');
    if (kind) part.className = kind;
    part.textContent = text;
    out.appendChild(part);
  };
  const working = (on: any) => {
    runBtn.disabled = on;
    if (checkBtn) checkBtn.disabled = on;
    stopBtn.disabled = !on;
  };

  async function execute(stdin: any) {
    out.textContent = '';
    figures.textContent = '';
    status.textContent = 'Зареждане на Python…';
    working(true);
    const result = await python.run(editor.value, stdin, message => {
      if (message.type === 'packages') status.textContent = loadingText(message.names);
      if (message.type === 'image') draw(message.data);
      if (message.type === 'running') status.textContent = 'Кодът се изпълнява…';
      if (message.type === 'output') write(message.text!, message.stream === 'stderr' ? 'cp-err' : '');
      if (message.type === 'echo') write(message.text!, 'cp-echo');
      if (message.type === 'truncated') write('\n… изходът е твърде дълъг и е съкратен\n', 'cp-err');
    }, comp.files);
    working(false);
    if (result.status === 'error') {
      const { message, line, hint } = python.describeError(result.error);
      write(`${out.textContent && !out.textContent.endsWith('\n') ? '\n' : ''}${message}${line ? ` (ред ${line})` : ''}\n`, 'cp-err');
      if (hint) write(`Подсказка: ${hint}\n`, 'cp-hint');
      status.textContent = 'Има грешка.';
    } else if (result.status === 'ok') {
      status.textContent = out.textContent || figures.childElementCount ? 'Готово.' : 'Готово. Програмата не отпечата нищо.';
    } else {
      status.textContent = PYTHON_STATUS[result.status] || 'Неуспешно изпълнение.';
    }
    return result;
  }

  runBtn.addEventListener('click', () => execute(stdinLines()));
  stopBtn.addEventListener('click', () => python.stop());
  editor.addEventListener('keydown', (e: KeyboardEvent) => {
    if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) {
      e.preventDefault();
      if (!runBtn.disabled) execute(stdinLines());
    }
  });
  checkBtn?.addEventListener('click', async () => {
    const box = root.querySelector('.cp-checks')!;
    box.textContent = '';
    const runs = new Map();
    const results = [];
    const details = [];
    // checks run silently: the output panel shows only what "Изпълни" produced
    status.textContent = 'Проверка…';
    working(true);
    let problem = '';
    for (const check of comp.checks) {
      // checks that give the same input share one run
      const stdin = check.stdin || stdinLines();
      const key = JSON.stringify(stdin);
      if (!runs.has(key)) {
        runs.set(key, await python.run(editor.value, stdin, message => {
          if (message.type === 'packages') status.textContent = loadingText(message.names);
          if (message.type === 'running') status.textContent = 'Проверка…';
        }, comp.files));
      }
      const run = runs.get(key);
      if (run.status !== 'ok' && run.status !== 'error') {
        problem = PYTHON_STATUS[run.status] || 'Неуспешно изпълнение.';
        break;
      }
      let passed = run.status === 'ok';
      if (passed && check.outputIncludes) passed = check.outputIncludes.every((text: any) => run.stdout.includes(text));
      if (passed && check.outputRegex) passed = new RegExp(check.outputRegex, 'm').test(run.stdout);
      results.push(passed);
      details.push(comparison(check, run));
    }
    working(false);
    status.textContent = '';
    showChecks(box, comp.checks, problem ? null : results, problem, details);
  });

  return () => {
    out.textContent = '';
    figures.textContent = '';
    status.textContent = '';
    if (input) input.value = comp.stdin.join('\n');
  };
}

export function init(comp: ComponentData) {
  const root = document.getElementById(comp.id);
  if (!root || root.dataset.ready) return;
  root.dataset.ready = '1';

  const editor = root.querySelector<HTMLTextAreaElement>('.cp-editor');
  const frame = root.querySelector<HTMLIFrameElement>('.cp-frame');
  const copyBtn = root.querySelector<HTMLElement>('.cp-copy')!;
  const current = () => (editor ? editor.value : comp.code || '');

  let copyTimer: any = null;
  const showCopy = (icon: any, label: string) => {
    copyBtn.querySelector('i')!.className = icon;
    copyBtn.title = label;
    copyBtn.setAttribute('aria-label', label);
  };
  copyBtn?.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(current());
      showCopy('fa-solid fa-check', 'Копирано');
    } catch (err) {
      showCopy('fa-solid fa-xmark', 'Неуспешно копиране');
    }
    clearTimeout(copyTimer);
    copyTimer = setTimeout(() => showCopy('fa-regular fa-copy', 'Копирай'), 1500);
  });

  // The copy icon sits beside the first line. Where that line is long enough to reach it, or the code
  // scrolls up and down, the code starts below the icon instead, so no code is ever covered.
  const pane = copyBtn?.parentElement;
  const scroller = root.querySelector<HTMLElement>('.cp-editor, .cp-scroll')!;
  const text = editor || root.querySelector<HTMLElement>('.cp-code')!;
  const ruler = document.createElement('canvas').getContext('2d')!;
  const codeFont = () => `${getComputedStyle(text).fontSize} ${getComputedStyle(text).fontFamily}`;
  const placeCopy = () => {
    if (!pane || !scroller.clientWidth) return;
    ruler.font = codeFont();
    // where the first line ends when nothing is scrolled sideways (a static window moves its text as it scrolls)
    const start = text.getBoundingClientRect().left + (editor ? 0 : scroller.scrollLeft) + parseFloat(getComputedStyle(text).paddingLeft);
    const reaches = start + ruler.measureText(current().split('\n')[0]).width + 4 > copyBtn.getBoundingClientRect().left;
    pane.classList.toggle('cp-clear', reaches || scroller.scrollHeight - scroller.clientHeight > 1);
  };
  if (pane) {
    new ResizeObserver(placeCopy).observe(scroller);
    // measure again once the code font has arrived
    document.fonts.load(codeFont(), current()).then(placeCopy);
  }

  const helpBtn = root.querySelector<HTMLElement>('.cp-help-toggle');
  helpBtn?.addEventListener('click', () => {
    const box = root.querySelector<HTMLElement>('.cp-help-box')!;
    box.hidden = !box.hidden;
    helpBtn.setAttribute('aria-expanded', String(!box.hidden));
    helpBtn.textContent = box.hidden ? '💡 Покажи подсказка' : '💡 Скрий подсказка';
  });

  const run = () => { if (frame) frame.srcdoc = buildDocument(current(), comp.setup); };
  // 0 means the whole width of the stage
  let chosenWidth = 0;
  const sizeFrame = (width: number) => {
    if (!frame) return;
    frame.style.width = width ? `${width}px` : '';
    frame.parentElement!.classList.toggle('is-sized', Boolean(width));
  };
  root.querySelectorAll<HTMLElement>('.cp-width').forEach(button => button.addEventListener('click', () => {
    chosenWidth = Number(button.dataset.width);
    sizeFrame(chosenWidth);
    root.querySelectorAll<HTMLElement>('.cp-width').forEach(other => other.setAttribute('aria-pressed', String(other === button)));
  }));
  run();
  if (!editor) return;

  const input = root.querySelector<HTMLTextAreaElement>('.cp-input');
  const keep = () => {
    if (comp.storeKey) store.save(comp.storeKey, [comp.code, comp.stdin], { code: editor.value, ...(input ? { stdin: input.value } : {}) });
  };
  input?.addEventListener('input', keep);

  const resetPython = comp.language === 'python' ? initPython(root, comp, editor) : null;

  const gutter = root.querySelector<HTMLElement>('.cp-edit .cp-gutter')!;
  const syncGutter = () => {
    gutter.textContent = numbers(editor.value);
    gutter.scrollTop = editor.scrollTop;
    if (editor.closest<HTMLElement>('.cp-stacked')) editor.rows = Math.max(editor.value.split('\n').length, MIN_ROWS);
    placeCopy();
  };
  editor.addEventListener('scroll', () => { gutter.scrollTop = editor.scrollTop; });

  let timer: any = null;
  editor.addEventListener('input', () => {
    syncGutter();
    keep();
    clearTimeout(timer);
    timer = setTimeout(run, 400);
  });
  // Tab inserts two spaces (four in Python); Escape leaves the editor so keyboard users are not trapped
  const indent = comp.language === 'python' ? '    ' : '  ';
  editor.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') { editor.blur(); return; }
    if (e.key !== 'Tab' || e.shiftKey) return;
    e.preventDefault();
    editor.setRangeText(indent, editor.selectionStart, editor.selectionEnd, 'end');
    editor.dispatchEvent(new Event('input'));
  });
  root.querySelector<HTMLElement>('.cp-reset')?.addEventListener('click', () => {
    clearTimeout(timer);
    if (comp.storeKey) store.remove(comp.storeKey);
    editor.value = comp.code || '';
    resetPython?.();
    const box = root.querySelector<HTMLElement>('.cp-checks');
    if (box) box.textContent = '';
    syncGutter();
    run();
  });

  if (frame && comp.checks) {
    const checkBtn = root.querySelector<HTMLButtonElement>('.cp-check');
    checkBtn?.addEventListener('click', async () => {
      const box = root.querySelector<HTMLElement>('.cp-checks')!;
      clearTimeout(timer);
      checkBtn.disabled = true;
      box.textContent = '';
      // checks that name a preview width run together, each width in a fresh document
      const documentText = buildDocument(editor.value, comp.setup);
      let results: any[] | null = [];
      for (const width of new Set<number>(comp.checks.map((check: any) => check.width || 0))) {
        const group = comp.checks.map((check: any, i: number) => i).filter((i: any) => (comp.checks[i].width || 0) === width);
        sizeFrame(width || chosenWidth);
        const part = await runHtmlChecks(frame, documentText, group.map((i: any) => comp.checks[i]));
        if (!part) { results = null; break; }
        group.forEach((index: any, n: number) => { results![index] = part[n]; });
      }
      sizeFrame(chosenWidth);
      checkBtn.disabled = false;
      showChecks(box, comp.checks, results);
    });
  }
}
