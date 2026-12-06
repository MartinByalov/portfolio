// Schema lab: the learner works on the design of a school database and sees what the database does.
// Three modes share one small relational engine (utils/schema-engine.ts):
//   constraints - tighten types and constraints until bad records are refused and good ones accepted
//   relations   - link tables with foreign keys, choose what happens on delete, live through events
//   normalize   - watch one wide table fall apart, then split it by what each fact is about

import { formatInline } from '../utils/course-text.js';
import * as store from '../utils/course-store.js';
import { checkInsert, deleteRows, countOrphans, isNumberType } from '../utils/schema-engine.js';
import type { ColumnDef, Row, ForeignKey, Database } from '../utils/schema-engine.js';

function esc(s: unknown) {
  return String(s == null ? '' : s).replace(/[&<>"']/g, ch => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  }[ch as '&' | '<' | '>' | '"' | "'"]));
}

const keyOf = (comp: ComponentData) => store.storeKey('inf-12-db', 'project', comp.id);

export function render(comp: ComponentData) {
  const goals = (comp.goals || []).map((goal: string, i: number) =>
    `<li data-goal="${i}"><span class="sch-tick">${i + 1}</span><span>${formatInline(goal)}</span></li>`).join('');
  return `
    <div class="sch-card" id="${esc(comp.id)}" data-mode="${esc(comp.mode)}">
      ${comp.title ? `<div class="sch-title">${esc(comp.title)}</div>` : ''}
      ${comp.lead ? `<p class="sch-lead">${formatInline(comp.lead)}</p>` : ''}
      ${goals ? `<div class="sch-goals"><ol>${goals}</ol></div>` : ''}
      <div class="sch-body"></div>
      <div class="sch-done" aria-live="polite"></div>
    </div>`;
}

export function init(comp: ComponentData) {
  const root = document.getElementById(comp.id);
  if (!root) return;
  const body = root.querySelector('.sch-body') as HTMLElement;
  const done = root.querySelector('.sch-done') as HTMLElement;
  const ticks = (met: boolean[]) => {
    root.querySelectorAll('.sch-goals li').forEach((li, i) => li.classList.toggle('is-met', !!met[i]));
    done.innerHTML = met.length > 0 && met.every(Boolean) && comp.done ? `<div class="sch-success">${formatInline(comp.done)}</div>` : '';
  };
  if (comp.mode === 'constraints') constraintsMode(comp, body, ticks);
  else if (comp.mode === 'relations') relationsMode(comp, body, ticks);
  else if (comp.mode === 'normalize') normalizeMode(comp, body, ticks);
}

// ===================================================================== constraints

function constraintsMode(comp: ComponentData, body: HTMLElement, ticks: (met: boolean[]) => void) {
  // state: for each table, the column settings the learner can change
  const fresh = () => (comp.tables as any[]).map(t => ({
    name: t.name,
    columns: (t.columns as any[]).map(c => ({
      name: c.name, type: c.type, options: c.options || [c.type], notNull: !!c.notNull, unique: !!c.unique,
      min: c.min ?? null, max: c.max ?? null, locked: !!c.locked
    }))
  }));
  let state: any[] = store.load(keyOf(comp), comp.tables) || fresh();
  let active = 0;
  let results: any[] | null = null;
  let stored: Record<string, Row[]> = {};
  let showSql = false;

  const defOf = (t: any): ColumnDef[] => t.columns.map((c: any) => ({
    name: c.name, type: c.type, notNull: c.notNull, unique: c.unique,
    min: isNumberType(c.type) ? c.min : null, max: isNumberType(c.type) ? c.max : null
  }));

  function sqlOf(t: any) {
    const lines = [`  ${comp.tables.find((x: any) => x.name === t.name).keyColumn} INT PRIMARY KEY AUTO_INCREMENT`];
    t.columns.forEach((c: any) => {
      let line = `  ${c.name} ${c.type}`;
      if (c.notNull) line += ' NOT NULL';
      if (c.unique) line += ' UNIQUE';
      if (isNumberType(c.type) && (c.min !== null || c.max !== null)) {
        if (c.min !== null && c.max !== null) line += ` CHECK (${c.name} BETWEEN ${c.min} AND ${c.max})`;
        else if (c.min !== null) line += ` CHECK (${c.name} >= ${c.min})`;
        else line += ` CHECK (${c.name} <= ${c.max})`;
      }
      lines.push(line);
    });
    return `CREATE TABLE ${t.name} (\n${lines.join(',\n')}\n);`;
  }

  function run() {
    results = [];
    stored = {};
    state.forEach(t => {
      const rows: Row[] = [];
      (comp.tests as any[]).filter(test => test.table === t.name).forEach(test => {
        const outcome = checkInsert(t.name, defOf(t), rows, test.values);
        if (outcome.ok) rows.push(outcome.stored);
        const accepted = outcome.ok;
        const altered = outcome.ok && outcome.altered.length > 0;
        const pass = test.expect === 'ok' ? accepted && !altered : !accepted;
        results!.push({ test, outcome, accepted, altered, pass });
      });
      stored[t.name] = rows;
    });
    store.save(keyOf(comp), comp.tables, state);
    paint();
  }

  function outcomeText(r: any) {
    if (!r.accepted) return `<code>${esc(r.outcome.text)}</code>`;
    if (r.altered) {
      const col = r.outcome.altered[0];
      return `Записът е приет, но в колоната <code>${esc(col)}</code> е записано <code>${esc(r.outcome.stored[col])}</code>, а е въведено <code>${esc(r.test.values[col])}</code>.`;
    }
    return 'Записът е приет.';
  }

  function paint() {
    const t = state[active];
    const tabs = state.map((s, i) => `<button type="button" class="sch-tab${i === active ? ' on' : ''}" data-tab="${i}">${esc(s.name)}</button>`).join('');
    const head = `<tr><th>Колона</th><th>Тип</th><th>Задължителна</th><th>Уникална</th><th>Най-малко</th><th>Най-много</th></tr>`;
    const rows = t.columns.map((c: any, i: number) => {
      const typeCell = c.options.length > 1
        ? `<select data-field="type" data-col="${i}" aria-label="Тип на ${esc(c.name)}">${c.options.map((o: string) => `<option value="${esc(o)}"${o === c.type ? ' selected' : ''}>${esc(o.startsWith('ENUM(') ? 'ENUM (списък от стойности)' : o)}</option>`).join('')}</select>`
        : `<code>${esc(c.type.startsWith('ENUM(') ? 'ENUM (списък)' : c.type)}</code>`;
      const numeric = isNumberType(c.type) && !c.locked;
      return `<tr>
        <td><code>${esc(c.name)}</code></td>
        <td>${typeCell}</td>
        <td><input type="checkbox" data-field="notNull" data-col="${i}" ${c.notNull ? 'checked' : ''} ${c.locked ? 'disabled' : ''} aria-label="${esc(c.name)} е задължителна"></td>
        <td><input type="checkbox" data-field="unique" data-col="${i}" ${c.unique ? 'checked' : ''} ${c.locked ? 'disabled' : ''} aria-label="${esc(c.name)} е уникална"></td>
        <td>${numeric ? `<input type="number" data-field="min" data-col="${i}" value="${c.min ?? ''}" aria-label="Най-малка стойност на ${esc(c.name)}">` : '<span class="sch-dash">-</span>'}</td>
        <td>${numeric ? `<input type="number" data-field="max" data-col="${i}" value="${c.max ?? ''}" aria-label="Най-голяма стойност на ${esc(c.name)}">` : '<span class="sch-dash">-</span>'}</td>
      </tr>`;
    }).join('');

    const tableTests = results ? results.filter(r => r.test.table === t.name) : [];
    const list = tableTests.map(r => `
      <li class="sch-test ${r.pass ? 'is-pass' : 'is-fail'}">
        <div class="sch-test-head"><span class="sch-mark">${r.pass ? '&#10003;' : '&#10007;'}</span><span>${formatInline(r.test.title)}</span></div>
        <div class="sch-test-result">${outcomeText(r)}</div>
        ${r.pass ? '' : `<div class="sch-test-why">${formatInline(r.accepted ? (r.altered ? r.test.whenAltered || r.test.whenAccepted : r.test.whenAccepted) : r.test.whenRefused)}</div>`}
      </li>`).join('');

    const rowsNow = (stored[t.name] || []);
    const grid = results ? `
      <div class="sch-grid-wrap"><div class="sch-sub">Какво има в таблицата след проверките</div>
      <table class="sch-grid"><thead><tr>${t.columns.map((c: any) => `<th>${esc(c.name)}</th>`).join('')}</tr></thead>
      <tbody>${rowsNow.length ? rowsNow.map(r => `<tr>${t.columns.map((c: any) => `<td>${r[c.name] === null ? '<em>NULL</em>' : esc(r[c.name])}</td>`).join('')}</tr>`).join('') : `<tr><td colspan="${t.columns.length}"><em>празна</em></td></tr>`}</tbody></table></div>` : '';

    body.innerHTML = `
      <div class="sch-tabs" role="tablist">${tabs}</div>
      <div class="sch-scroll"><table class="sch-def"><thead>${head}</thead><tbody>${rows}</tbody></table></div>
      <div class="sch-actions">
        <button type="button" class="sch-btn primary" data-act="run">Пусни проверките</button>
        <button type="button" class="sch-btn" data-act="reset">Отначало</button>
        <button type="button" class="sch-btn" data-act="sql">${showSql ? 'Скрий командата' : 'Покажи командата'}</button>
      </div>
      ${showSql ? `<pre class="sch-sql"><code>${esc(sqlOf(t))}</code></pre>` : ''}
      ${results ? `<ul class="sch-tests">${list}</ul>${grid}` : '<p class="sch-hint">Натиснете „Пусни проверките“. Системата ще опита да запише няколко реда и ще покаже какво се е случило.</p>'}`;

    if (results) {
      const met = [
        results.filter(r => r.test.expect === 'ok').every(r => r.pass),
        results.filter(r => r.test.expect !== 'ok').every(r => r.pass)
      ];
      ticks(met);
    } else ticks([false, false]);
  }

  body.addEventListener('click', e => {
    const el = (e.target as HTMLElement).closest('[data-act],[data-tab]') as HTMLElement | null;
    if (!el) return;
    if (el.dataset.tab !== undefined) { active = Number(el.dataset.tab); paint(); return; }
    if (el.dataset.act === 'run') run();
    if (el.dataset.act === 'reset') { state = fresh(); results = null; stored = {}; store.remove(keyOf(comp)); paint(); }
    if (el.dataset.act === 'sql') { showSql = !showSql; paint(); }
  });
  body.addEventListener('change', e => {
    const el = e.target as HTMLInputElement | HTMLSelectElement;
    const field = el.dataset.field;
    if (!field) return;
    const col = state[active].columns[Number(el.dataset.col)];
    if (field === 'type') col.type = el.value;
    else if (field === 'notNull' || field === 'unique') col[field] = (el as HTMLInputElement).checked;
    else col[field] = el.value === '' ? null : Number(el.value);
    results = null;
    paint();
  });
  paint();
}

// ===================================================================== relations

function relationsMode(comp: ComponentData, body: HTMLElement, ticks: (met: boolean[]) => void) {
  const tableDefs: any[] = comp.tables;
  type Link = { table: string; column: string; refTable: string; refColumn: string; onDelete: 'RESTRICT' | 'CASCADE' };
  let links: Link[] = [];
  let junctions: string[] = [];
  const saved = store.load(keyOf(comp), comp.tables);
  if (saved) { links = saved.links || []; junctions = saved.junctions || []; }
  let outcomes: any[] | null = null;
  let message = '';

  const allTables = () => [...tableDefs.map(t => t.name), ...junctions];
  const columnsOf = (name: string): string[] => {
    const t = tableDefs.find(x => x.name === name);
    if (t) return t.columns;
    const j = (comp.junctions as any[]).find(x => x.name === name);
    return j ? [j.a.column, j.b.column] : [];
  };
  const keyOfTable = (name: string) => columnsOf(name)[0];

  function save() { store.save(keyOf(comp), comp.tables, { links, junctions }); }

  function foreignKeys(): ForeignKey[] {
    // the keys of a table are numbered in the order they were declared
    return links.map(l => ({ table: l.table, column: l.column, refTable: l.refTable, refColumn: l.refColumn, onDelete: l.onDelete }));
  }

  function freshDatabase(): Database {
    const db: Database = {};
    allTables().forEach(name => { db[name] = ((comp.rows[name] || []) as Row[]).map(r => ({ ...r })); });
    return db;
  }

  function runEvents() {
    outcomes = (comp.events as any[]).map(event => {
      const db = freshDatabase();
      const before: Record<string, number> = {};
      Object.keys(db).forEach(n => { before[n] = db[n].length; });
      const result = deleteRows(db, event.table, event.column, event.value, foreignKeys());
      const implied = (comp.implied as any[]).filter(i => db[i.table] && db[i.refTable]);
      const orphans = result.error ? {} : countOrphans(db, implied);
      const lost = (event.keep || []).filter((n: string) => db[n] && db[n].length < before[n]);
      let kind = 'ok';
      if (event.requires && !junctions.includes(event.requires)) kind = 'missing';
      else if (event.expect === 'refuse') kind = result.error ? 'ok' : 'deleted';
      else if (result.error) kind = 'refused';
      else if (Object.keys(orphans).length > 0) kind = 'orphans';
      else if (lost.length > 0) kind = 'lost';
      return { event, result, orphans, kind, before };
    });
    paint();
  }

  const linked = (need: string) => {
    const [from, to] = need.split('->');
    const [t, c] = from.split('.');
    return links.some(l => l.table === t && l.column === c && l.refTable === to);
  };

  function diagram() {
    const W = comp.width || 820;
    const boxW = 150;
    const lineH = 18;
    const positions: Record<string, { x: number; y: number; h: number }> = {};
    const names = allTables();
    names.forEach(name => {
      const spec = tableDefs.find(t => t.name === name) || (comp.junctions as any[]).find(j => j.name === name);
      const pos = spec.pos || (comp.junctions as any[]).find((j: any) => j.name === name)?.pos;
      const cols = columnsOf(name);
      positions[name] = { x: pos[0], y: pos[1], h: 28 + cols.length * lineH };
    });
    let maxY = 0;
    Object.values(positions).forEach(p => { maxY = Math.max(maxY, p.y + p.h); });
    const H = maxY + 20;
    const colY = (name: string, col: string) => positions[name].y + 28 + columnsOf(name).indexOf(col) * lineH + lineH / 2;
    const boxes = names.map(name => {
      const p = positions[name];
      const cols = columnsOf(name);
      const isJunction = junctions.includes(name);
      const rows = cols.map((c, i) => {
        const isKey = c === keyOfTable(name) && !isJunction;
        const isFk = links.some(l => l.table === name && l.column === c);
        return `<text x="${p.x + 10}" y="${p.y + 28 + i * lineH + 13}" class="sch-col${isKey ? ' key' : ''}${isFk ? ' fk' : ''}">${isKey ? 'PK ' : (isFk ? 'FK ' : '')}${esc(c)}</text>`;
      }).join('');
      return `<g><rect x="${p.x}" y="${p.y}" width="${boxW}" height="${p.h}" rx="6" class="sch-box${isJunction ? ' junction' : ''}"/>
        <rect x="${p.x}" y="${p.y}" width="${boxW}" height="24" rx="6" class="sch-box-head${isJunction ? ' junction' : ''}"/>
        <text x="${p.x + boxW / 2}" y="${p.y + 16}" text-anchor="middle" class="sch-name">${esc(name)}</text>${rows}</g>`;
    }).join('');

    const lines = links.map(l => {
      const a = positions[l.table];
      const b = positions[l.refTable];
      const ay = colY(l.table, l.column);
      const by = colY(l.refTable, l.refColumn);
      // two tables in one column are joined on their right sides
      const sameColumn = Math.abs(a.x - b.x) < 20;
      const fromRight = sameColumn || a.x + boxW / 2 < b.x + boxW / 2;
      const ax = fromRight ? a.x + boxW : a.x;
      const bx = sameColumn ? b.x + boxW : (fromRight ? b.x : b.x + boxW);
      const sign = fromRight ? 1 : -1;
      const parentSide = sameColumn ? 1 : -sign;
      const unique = tableDefs.find(t => t.name === l.table)?.unique?.includes(l.column);
      // the child end: the crow's foot for "many", a bar for "one"; the parent end: a bar for "one"
      const foot = unique
        ? `<line x1="${ax + sign * 8}" y1="${ay - 5}" x2="${ax + sign * 8}" y2="${ay + 5}" class="sch-link"/>`
        : `<path d="M ${ax + sign * 12} ${ay} L ${ax} ${ay - 6} M ${ax + sign * 12} ${ay} L ${ax} ${ay} M ${ax + sign * 12} ${ay} L ${ax} ${ay + 6}" class="sch-link"/>`;
      const bar = `<line x1="${bx + parentSide * 8}" y1="${by - 5}" x2="${bx + parentSide * 8}" y2="${by + 5}" class="sch-link"/>`;
      const mid = (ax + bx) / 2;
      const c1 = sameColumn ? ax + 60 : mid;
      const c2 = sameColumn ? bx + 60 : mid;
      return `<path d="M ${ax} ${ay} C ${c1} ${ay}, ${c2} ${by}, ${bx} ${by}" class="sch-link${l.onDelete === 'CASCADE' ? ' cascade' : ''}" fill="none"/>${foot}${bar}`;
    }).join('');
    return `<svg viewBox="0 0 ${W} ${H}" class="sch-svg" role="img" aria-label="Диаграма на таблиците и връзките между тях">${lines}${boxes}</svg>
      <div class="sch-legend"><span><i class="sch-sw"></i> плътна линия: при изтриване се изтрива и зависимото</span><span><i class="sch-sw dash"></i> прекъсната: изтриването се забранява</span></div>`;
  }

  function linkRows() {
    if (links.length === 0) return '<p class="sch-hint">Още няма връзки. Таблиците стоят една до друга, без да знаят нищо една за друга.</p>';
    return `<ul class="sch-links">${links.map((l, i) => `
      <li><code>${esc(l.table)}.${esc(l.column)}</code> &rarr; <code>${esc(l.refTable)}.${esc(l.refColumn)}</code>
        <select data-link="${i}" aria-label="Какво става при изтриване на реда в ${esc(l.refTable)}">
          <option value="RESTRICT"${l.onDelete === 'RESTRICT' ? ' selected' : ''}>при изтриване: забрани</option>
          <option value="CASCADE"${l.onDelete === 'CASCADE' ? ' selected' : ''}>при изтриване: изтрий и зависимите</option>
        </select>
        <button type="button" class="sch-btn small" data-remove="${i}">Махни</button></li>`).join('')}</ul>`;
  }

  function sqlOfLinks() {
    if (links.length === 0 && junctions.length === 0) return '';
    const parts: string[] = [];
    junctions.forEach(j => {
      const spec = (comp.junctions as any[]).find(x => x.name === j);
      parts.push(`CREATE TABLE ${j} (\n  ${spec.a.column} INT NOT NULL,\n  ${spec.b.column} INT NOT NULL,\n  PRIMARY KEY (${spec.a.column}, ${spec.b.column})\n);`);
    });
    links.forEach(l => {
      parts.push(`ALTER TABLE ${l.table}\n  ADD FOREIGN KEY (${l.column}) REFERENCES ${l.refTable} (${l.refColumn})${l.onDelete === 'CASCADE' ? '\n  ON DELETE CASCADE' : ''};`);
    });
    return parts.join('\n\n');
  }

  function paint() {
    const childOptions = allTables().map(n => `<option value="${esc(n)}">${esc(n)}</option>`).join('');
    const questions = (comp.questions as any[]).map(q => {
      const ok = q.needs.every(linked);
      return `<li class="${ok ? 'is-pass' : ''}"><span class="sch-mark">${ok ? '&#10003;' : '&#9675;'}</span><span>${formatInline(q.text)}</span></li>`;
    }).join('');
    const eventsHtml = outcomes ? `<ul class="sch-tests">${outcomes.map(o => {
      const pass = o.kind === 'ok';
      const deletedText = Object.keys(o.result.deleted).length
        ? 'Изтрити редове: ' + Object.keys(o.result.deleted).map(n => `<code>${esc(n)}</code> ${o.result.deleted[n]}`).join(', ') + '.'
        : '';
      const orphanText = Object.keys(o.orphans).length
        ? ' Останали без родител: ' + Object.keys(o.orphans).map(n => `<code>${esc(n)}</code> ${o.orphans[n]}`).join(', ') + '.'
        : '';
      const verdict = pass ? o.event.pass : (o.event['when_' + o.kind] || '');
      return `<li class="sch-test ${pass ? 'is-pass' : 'is-fail'}">
        <div class="sch-test-head"><span class="sch-mark">${pass ? '&#10003;' : '&#10007;'}</span><span>${formatInline(o.event.title)}</span></div>
        <div class="sch-test-result">${o.result.error ? `<code>${esc(o.result.error)}</code>` : `${deletedText}${orphanText}` || 'Няма какво да се изтрие.'}</div>
        <div class="sch-test-why">${formatInline(verdict)}</div></li>`;
    }).join('')}</ul>` : '<p class="sch-hint">След като свържете таблиците, пуснете събитията от живота на училището.</p>';

    const sql = sqlOfLinks();
    body.innerHTML = `
      ${diagram()}
      <div class="sch-panel">
        <div class="sch-sub">Връзки</div>
        ${linkRows()}
        <div class="sch-form">
          <select data-new="table" aria-label="Таблица, която сочи">${childOptions}</select>
          <select data-new="column" aria-label="Колона, която сочи"></select>
          <span>&rarr;</span>
          <select data-new="parent" aria-label="Таблица, към която сочи">${childOptions}</select>
          <button type="button" class="sch-btn primary" data-act="link">Свържи</button>
        </div>
        <div class="sch-form">
          <span>Връзка много към много през нова таблица между</span>
          <select data-new="ja" aria-label="Първа таблица">${tableDefs.map(t => `<option value="${esc(t.name)}">${esc(t.name)}</option>`).join('')}</select>
          <span>и</span>
          <select data-new="jb" aria-label="Втора таблица">${tableDefs.map((t, i) => `<option value="${esc(t.name)}"${i === 1 ? ' selected' : ''}>${esc(t.name)}</option>`).join('')}</select>
          <button type="button" class="sch-btn" data-act="junction">Създай свързваща таблица</button>
        </div>
        ${message ? `<p class="sch-note">${formatInline(message)}</p>` : ''}
      </div>
      <div class="sch-panel"><div class="sch-sub">Системата трябва да може да отговори</div><ul class="sch-questions">${questions}</ul></div>
      <div class="sch-actions">
        <button type="button" class="sch-btn primary" data-act="events">Пусни събитията</button>
        <button type="button" class="sch-btn" data-act="reset">Отначало</button>
      </div>
      ${eventsHtml}
      ${sql ? `<details class="sch-details"><summary>Командите за вашата схема</summary><pre class="sch-sql"><code>${esc(sql)}</code></pre></details>` : ''}`;
    fillColumns();
    const met = [
      (comp.questions as any[]).every(q => q.needs.every(linked)),
      !!outcomes && outcomes.every(o => o.kind === 'ok')
    ];
    ticks(met);
  }

  function fillColumns() {
    const tableSel = body.querySelector('[data-new="table"]') as HTMLSelectElement | null;
    const colSel = body.querySelector('[data-new="column"]') as HTMLSelectElement | null;
    if (!tableSel || !colSel) return;
    const keep = tableSel.value;
    const cols = columnsOf(keep).filter(c => c.endsWith('_id') && (c !== keyOfTable(keep) || junctions.includes(keep)));
    colSel.innerHTML = cols.map(c => `<option value="${esc(c)}">${esc(c)}</option>`).join('');
  }

  body.addEventListener('change', e => {
    const el = e.target as HTMLSelectElement;
    if (el.dataset.new === 'table') { fillColumns(); return; }
    if (el.dataset.link !== undefined) {
      links[Number(el.dataset.link)].onDelete = el.value as any;
      outcomes = null; save(); paint();
    }
  });
  body.addEventListener('click', e => {
    const el = (e.target as HTMLElement).closest('[data-act],[data-remove]') as HTMLElement | null;
    if (!el) return;
    if (el.dataset.remove !== undefined) { links.splice(Number(el.dataset.remove), 1); outcomes = null; message = ''; save(); paint(); return; }
    const pick = (name: string) => (body.querySelector(`[data-new="${name}"]`) as HTMLSelectElement).value;
    if (el.dataset.act === 'link') {
      const table = pick('table'); const column = pick('column'); const parent = pick('parent');
      if (!column) { message = 'Тази таблица няма колона, която може да сочи към друга. Изберете друга таблица.'; paint(); return; }
      if (table === parent) { message = 'Таблицата не може да сочи към самата себе си в тази задача. Изберете друга.'; paint(); return; }
      if (links.some(l => l.table === table && l.column === column)) { message = 'Тази колона вече е свързана.'; paint(); return; }
      links.push({ table, column, refTable: parent, refColumn: keyOfTable(parent), onDelete: 'RESTRICT' });
      message = ''; outcomes = null; save(); paint();
    } else if (el.dataset.act === 'junction') {
      const a = pick('ja'); const b = pick('jb');
      const spec = (comp.junctions as any[]).find(j => (j.a.table === a && j.b.table === b) || (j.a.table === b && j.b.table === a));
      if (a === b) { message = 'Изберете две различни таблици.'; paint(); return; }
      if (!spec) { message = `Между \`${a}\` и \`${b}\` не е нужна свързваща таблица за въпросите по-горе.`; paint(); return; }
      if (junctions.includes(spec.name)) { message = `Таблицата \`${spec.name}\` вече съществува.`; paint(); return; }
      junctions.push(spec.name);
      links.push({ table: spec.name, column: spec.a.column, refTable: spec.a.table, refColumn: keyOfTable(spec.a.table), onDelete: 'RESTRICT' });
      links.push({ table: spec.name, column: spec.b.column, refTable: spec.b.table, refColumn: keyOfTable(spec.b.table), onDelete: 'RESTRICT' });
      message = `Създадена е таблицата \`${spec.name}\` с две колони и две връзки. Първичният ѝ ключ е двойката от тях.`;
      outcomes = null; save(); paint();
    } else if (el.dataset.act === 'events') runEvents();
    else if (el.dataset.act === 'reset') { links = []; junctions = []; outcomes = null; message = ''; store.remove(keyOf(comp)); paint(); }
  });
  paint();
}

// ===================================================================== normalize

function normalizeMode(comp: ComponentData, body: HTMLElement, ticks: (met: boolean[]) => void) {
  const columns: any[] = comp.columns;
  const owners: any[] = comp.owners;
  const flat: Row[] = comp.rows;
  const events: any[] = comp.events;

  type Saved = { seen: Record<string, string>; guess: Record<string, string>; assign: Record<string, string>; split: boolean };
  const saved: Saved = store.load(keyOf(comp), comp.columns) || { seen: {}, guess: {}, assign: {}, split: false };
  let seen = saved.seen;          // events already tried on the wide table
  let guess = saved.guess;        // the learner's name for the anomaly of each event
  let assign = saved.assign;      // the thing each column is about
  let split = !!saved.split;

  const save = () => store.save(keyOf(comp), comp.columns, { seen, guess, assign, split });
  const matches = (row: Row, where: Record<string, string>) => Object.keys(where).every(k => String(row[k]) === where[k]);

  // what an event does to the wide table
  function onFlat(ev: any) {
    if (ev.kind === 'update') {
      const hit = flat.filter(r => matches(r, ev.where)).length;
      return `Новият ръководител трябва да се запише във всеки от ${hit} реда на паралелката. Ако един ред бъде пропуснат, една и съща паралелка ще има двама ръководители.`;
    }
    if (ev.kind === 'insert') {
      return 'Всеки ред в таблицата е оценка на ученик по предмет. Паралелка без ученици и оценки няма в кой ред да се запише.';
    }
    const after = flat.filter(r => !matches(r, ev.where));
    const lost: string[] = [];
    (ev.watch as string[]).forEach(col => {
      const was = new Set(flat.map(r => String(r[col])));
      const now = new Set(after.map(r => String(r[col])));
      was.forEach(v => { if (!now.has(v)) lost.push(v); });
    });
    return `Изтрива се 1 ред, а с него изчезват и: ${lost.map(f => `<code>${esc(f)}</code>`).join(', ')}.`;
  }

  function wrongOnes() {
    return columns.filter(c => assign[c.name] && assign[c.name] !== c.owner);
  }
  const complete = () => columns.every(c => !!assign[c.name]);

  // builds the new tables: the facts of one thing, plus the name of what it points to
  function buildSplit() {
    const tables: { name: string; columns: string[]; rows: string[][] }[] = [];
    owners.forEach(o => {
      const own = columns.filter(c => assign[c.name] === o.id).map(c => c.name);
      if (own.length === 0) return;
      const refs = (o.refs || []).map((id: string) => owners.find(x => x.id === id).key as string);
      const used = [...own, ...refs];
      const rows: string[][] = [];
      const known = new Set<string>();
      flat.forEach(r => {
        const tuple = used.map(c => String(r[c]));
        const id = tuple.join('|');
        if (!known.has(id)) { known.add(id); rows.push(tuple); }
      });
      tables.push({ name: o.table, columns: used.map((c, i) => (i >= own.length ? `${c} (връзка)` : c)), rows });
    });
    // how many rows must change when one value changes
    const places = (column: string, value: string) => {
      let n = 0;
      tables.forEach(t => {
        const i = t.columns.indexOf(column);
        if (i >= 0) n += t.rows.filter(row => row[i] === value).length;
      });
      return n;
    };
    return { tables, places };
  }

  function paintTable(cols: string[], rows: any[][]) {
    return `<div class="sch-scroll"><table class="sch-grid"><thead><tr>${cols.map(c => `<th>${esc(c)}</th>`).join('')}</tr></thead><tbody>${
      rows.map(r => `<tr>${r.map(v => `<td>${esc(v)}</td>`).join('')}</tr>`).join('')
    }</tbody></table></div>`;
  }

  function paint() {
    const flatCols = columns.map(c => c.name);
    const flatRows = flat.map(r => flatCols.map(c => r[c] as any));
    const eventHtml = events.filter(e => e.phase === 'wide').map(ev => {
      const tried = seen[ev.id] !== undefined;
      const verdict = tried && guess[ev.id] !== undefined
        ? (guess[ev.id] === ev.anomaly ? `<div class="sch-test-why ok">Да. ${formatInline(ev.explain)}</div>` : `<div class="sch-test-why">Не съвсем. ${formatInline(ev.hintWrong)}</div>`)
        : '';
      const choose = tried ? `<div class="sch-choose">Каква е тази аномалия?
          ${['insert', 'update', 'delete'].map(k => `<button type="button" class="sch-btn small${guess[ev.id] === k ? ' on' : ''}" data-guess="${esc(ev.id)}:${k}">${k === 'insert' ? 'при вмъкване' : k === 'update' ? 'при обновяване' : 'при изтриване'}</button>`).join('')}</div>` : '';
      return `<li class="sch-test"><div class="sch-test-head"><span>${formatInline(ev.title)}</span>
          <button type="button" class="sch-btn small" data-event="${esc(ev.id)}">${tried ? 'Пусни пак' : 'Покажи какво става'}</button></div>
          ${tried ? `<div class="sch-test-result">${onFlat(ev)}</div>` : ''}${choose}${verdict}</li>`;
    }).join('');

    const ownerOpts = (value: string) => `<option value="">Изберете</option>${owners.map(o => `<option value="${esc(o.id)}"${o.id === value ? ' selected' : ''}>${esc(o.name)}</option>`).join('')}`;
    const assignRows = columns.map(c => `<tr><td><code>${esc(c.name)}</code></td><td><select data-assign="${esc(c.name)}" aria-label="За какво се отнася ${esc(c.name)}">${ownerOpts(assign[c.name] || '')}</select></td></tr>`).join('');

    const wrong = wrongOnes();
    let splitHtml = '';
    if (split && complete()) {
      if (wrong.length > 0) {
        splitHtml = `<div class="sch-panel warn"><div class="sch-sub">Тук има колони, които не са на мястото си</div><ul>${wrong.map((c: any) =>
          `<li><code>${esc(c.name)}</code>: ${formatInline(c.reason)}</li>`).join('')}</ul></div>`;
      } else {
        const built = buildSplit();
        const tablesHtml = built.tables.map(t => `<div class="sch-sub"><code>${esc(t.name)}</code></div>${paintTable(t.columns, t.rows)}`).join('');
        const after = events.filter(e => e.phase === 'split').map(ev => {
          let text = '';
          if (ev.kind === 'update') {
            const before = flat.filter(r => String(r[ev.column]) === ev.value).length;
            const now = built.places(ev.column, ev.value);
            text = `Преди: ${before} реда. Сега: ${now} ${now === 1 ? 'ред' : 'реда'}.`;
          } else if (ev.kind === 'insert') {
            text = 'В таблицата с паралелките се добавя един ред. Не са нужни ученик, предмет и оценка.';
          } else {
            text = 'Изтрива се един ред от оценките. Ученикът, паралелката и нейният ръководител остават.';
          }
          return `<li class="sch-test is-pass"><div class="sch-test-head"><span class="sch-mark">&#10003;</span><span>${formatInline(ev.title)}</span></div>
            <div class="sch-test-result">${text}</div></li>`;
        }).join('');
        splitHtml = `<div class="sch-panel"><div class="sch-sub">Новите таблици</div>${tablesHtml}
          <div class="sch-note">Ако свържем таблиците по колоните за връзка, получаваме отново ${flat.length} реда, същите като в първата таблица. Нищо не е загубено.</div></div>
          <div class="sch-sub">Същите събития сега</div><ul class="sch-tests">${after}</ul>`;
      }
    }

    body.innerHTML = `
      <div class="sch-sub">Таблицата на секретаря</div>${paintTable(flatCols, flatRows)}
      <div class="sch-sub">Какво се случва в училището</div><ul class="sch-tests">${eventHtml}</ul>
      <div class="sch-sub">Разделяне на таблицата</div>
      <p class="sch-hint">${formatInline(comp.splitLead || '')}</p>
      <div class="sch-scroll"><table class="sch-def"><thead><tr><th>Колона</th><th>Този факт се отнася за</th></tr></thead><tbody>${assignRows}</tbody></table></div>
      <div class="sch-actions"><button type="button" class="sch-btn primary" data-act="split"${complete() ? '' : ' disabled'}>Раздели таблицата</button>
      <button type="button" class="sch-btn" data-act="reset">Отначало</button></div>
      ${splitHtml}`;

    const namedAll = events.filter(e => e.phase === 'wide').every(e => guess[e.id] === e.anomaly);
    ticks([namedAll, split && complete() && wrong.length === 0]);
  }

  body.addEventListener('click', e => {
    const el = (e.target as HTMLElement).closest('[data-event],[data-guess],[data-act]') as HTMLElement | null;
    if (!el) return;
    if (el.dataset.event) { seen[el.dataset.event] = '1'; save(); paint(); }
    else if (el.dataset.guess) { const [id, kind] = el.dataset.guess.split(':'); guess[id] = kind; save(); paint(); }
    else if (el.dataset.act === 'split') { split = true; save(); paint(); }
    else if (el.dataset.act === 'reset') { seen = {}; guess = {}; assign = {}; split = false; store.remove(keyOf(comp)); paint(); }
  });
  body.addEventListener('change', e => {
    const el = e.target as HTMLSelectElement;
    if (el.dataset.assign) { assign[el.dataset.assign] = el.value; split = false; save(); paint(); }
  });
  paint();
}
