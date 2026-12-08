// Visual database preliminary analysis & object modeling labs for Lesson 27 (inf-12-db-27).
// Uses the existing .sch-* design system in styles/components.css (lines 8805-8902).
// Three modes:
//   spec-audit       - inspect real SchoolDB output artifacts (.docx / Excel) and classify interview requests
//   schooldb-extract - extract objects & attributes from 3 SchoolDB processes with a live SVG object diagram
//   domain-model     - name the 4 objects and distribute invoice attributes for "Продажба на стоки" with live SVG diagram

import { formatInline } from '../utils/course-text.js';
import * as store from '../utils/course-store.js';
import {
  evaluateSpecAudit,
  evaluateExtraction,
  evaluateDomainModel,
  type SpecProposal,
  type ExtractionField,
  type DomainEntitySlot
} from '../utils/needs-model-engine.js';

function esc(s: unknown) {
  return String(s == null ? '' : s).replace(/[&<>"']/g, ch => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  }[ch as '&' | '<' | '>' | '"' | "'"]));
}

const keyOf = (comp: ComponentData) => store.storeKey('inf-12-db', 'inf-12-db-27', comp.id || 'needs-model');

export function render(comp: ComponentData) {
  const id = comp.id || 'needs-model';
  const mode = comp.mode || 'spec-audit';
  const goals = (comp.goals || []).map((goal: string, i: number) =>
    `<li data-goal="${i}"><span class="sch-tick">${i + 1}</span><span>${formatInline(goal)}</span></li>`).join('');
  return `
    <div class="sch-card" id="${esc(id)}" data-mode="${esc(mode)}">
      ${comp.title ? `<div class="sch-title">${esc(comp.title)}</div>` : ''}
      ${comp.lead ? `<p class="sch-lead">${formatInline(comp.lead)}</p>` : ''}
      ${goals ? `<div class="sch-goals"><ol>${goals}</ol></div>` : ''}
      <div class="sch-body"></div>
      <div class="sch-done" aria-live="polite"></div>
    </div>`;
}

export function init(comp: ComponentData) {
  const root = document.getElementById(comp.id || 'needs-model');
  if (!root) return;
  const body = root.querySelector('.sch-body') as HTMLElement;
  const done = root.querySelector('.sch-done') as HTMLElement;
  const ticks = (met: boolean[]) => {
    root.querySelectorAll('.sch-goals li').forEach((li, i) => li.classList.toggle('is-met', !!met[i]));
    done.innerHTML = met.length > 0 && met.every(Boolean) && comp.done
      ? `<div class="sch-success">${formatInline(comp.done)}</div>`
      : '';
  };

  const mode = comp.mode || 'spec-audit';
  if (mode === 'spec-audit') specAuditMode(comp, body, ticks);
  else if (mode === 'schooldb-extract') schooldbExtractMode(comp, body, ticks);
  else if (mode === 'domain-model') domainModelMode(comp, body, ticks);
}

// ===================================================================== 1. spec-audit

function specAuditMode(comp: ComponentData, body: HTMLElement, ticks: (met: boolean[]) => void) {
  const artifacts: Array<{ title: string; columns: string[]; rows: string[][] }> = comp.artifacts || [];
  const proposals: SpecProposal[] = comp.proposals || [];

  type Saved = { selections: Record<string, string>; checked: boolean; activeArtifact: number };
  const fresh = (): Saved => ({ selections: {}, checked: false, activeArtifact: 0 });
  let state: Saved = store.load(keyOf(comp), proposals) || fresh();

  const save = () => store.save(keyOf(comp), proposals, state);

  const kindOptions = [
    { value: '', label: 'Изберете роля в заданието...' },
    { value: 'functional', label: 'Функционално изискване (вход/справка в обхвата)' },
    { value: 'non-functional', label: 'Нефункционално изискване (сигурност/формат/архив)' },
    { value: 'out-of-scope', label: 'Извън обхвата на системата (отхвърля се)' },
    { value: 'composite', label: 'Съставно поле (трябва да се раздели на атомарни)' }
  ];

  function paint() {
    const evalRes = evaluateSpecAudit(proposals, state.selections);

    let artifactHtml = '';
    if (artifacts.length > 0) {
      const idx = Math.min(state.activeArtifact || 0, artifacts.length - 1);
      const art = artifacts[idx];
      const tabs = artifacts.map((a, i) =>
        `<button type="button" class="sch-tab${i === idx ? ' on' : ''}" data-art="${i}">${esc(a.title)}</button>`
      ).join('');
      const head = art.columns.map(c => `<th>${esc(c)}</th>`).join('');
      const rows = art.rows.map(r => `<tr>${r.map(cell => `<td>${formatInline(cell)}</td>`).join('')}</tr>`).join('');
      artifactHtml = `
        <div class="sch-sub">Реални изходни шаблони и справки в SchoolDB</div>
        <div class="sch-tabs" role="tablist">${tabs}</div>
        <div class="sch-scroll"><table class="sch-grid"><thead><tr>${head}</tr></thead><tbody>${rows}</tbody></table></div>`;
    }

    const defRows = proposals.map(p => {
      const sel = state.selections[p.id] || '';
      const opts = kindOptions.map(o =>
        `<option value="${esc(o.value)}"${o.value === sel ? ' selected' : ''}>${esc(o.label)}</option>`
      ).join('');
      return `<tr>
        <td><strong>${esc(p.source)}</strong>: ${formatInline(p.statement)}</td>
        <td><select data-prop="${esc(p.id)}" aria-label="Класификация за ${esc(p.source)}">${opts}</select></td>
      </tr>`;
    }).join('');

    let feedbackHtml = '';
    if (state.checked) {
      const testItems = proposals.map((p, i) => {
        const itemRes = evalRes.items[i];
        return `<li class="sch-test ${itemRes.pass ? 'is-pass' : 'is-fail'}">
          <div class="sch-test-head">
            <span class="sch-mark">${itemRes.pass ? '&#10003;' : '&#10007;'}</span>
            <span>${esc(p.source)}: ${formatInline(p.statement)}</span>
          </div>
          <div class="sch-test-why${itemRes.pass ? ' ok' : ''}">${formatInline(itemRes.message)}</div>
        </li>`;
      }).join('');
      feedbackHtml = `<ul class="sch-tests">${testItems}</ul>`;
    } else {
      feedbackHtml = `<p class="sch-hint">Класифицирайте всяко предложение от интервютата и натиснете „Провери заданието“.</p>`;
    }

    body.innerHTML = `
      ${artifactHtml}
      <div class="sch-sub">Предложения от предварителния анализ в училището</div>
      <div class="sch-scroll">
        <table class="sch-def">
          <thead><tr><th>Предложение от интервютата</th><th>Роля в техническото задание</th></tr></thead>
          <tbody>${defRows}</tbody>
        </table>
      </div>
      <div class="sch-actions">
        <button type="button" class="sch-btn primary" data-act="check">Провери заданието</button>
        <button type="button" class="sch-btn" data-act="reset">Отначало</button>
      </div>
      ${feedbackHtml}`;

    ticks([
      evalRes.allSelected,
      state.checked && evalRes.allCorrect
    ]);
  }

  body.addEventListener('click', e => {
    const el = (e.target as HTMLElement).closest('[data-act],[data-art]') as HTMLElement | null;
    if (!el) return;
    if (el.dataset.art !== undefined) {
      state.activeArtifact = Number(el.dataset.art);
      save();
      paint();
      return;
    }
    if (el.dataset.act === 'check') {
      state.checked = true;
      save();
      paint();
    } else if (el.dataset.act === 'reset') {
      state = fresh();
      store.remove(keyOf(comp));
      paint();
    }
  });

  body.addEventListener('change', e => {
    const el = e.target as HTMLSelectElement;
    if (!el.dataset.prop) return;
    state.selections[el.dataset.prop] = el.value;
    state.checked = false;
    save();
    paint();
  });

  paint();
}

// ===================================================================== 2. schooldb-extract

interface ProcessScenario {
  id: string;
  title: string;
  documentTitle: string;
  sampleColumns: string[];
  sampleRow: string[];
  options: Array<{ id: string; label: string }>;
  fields: ExtractionField[];
}

interface EntityBoxSpec {
  id: string;
  name: string;
  pos: [number, number];
  isComputed?: boolean;
}

function renderObjectDiagramSvg(
  boxes: EntityBoxSpec[],
  assignedByEntity: Record<string, string[]>,
  links: Array<{ from: string; to: string }> = [],
  width = 820
): string {
  const boxW = 176;
  const lineH = 18;
  const rawPositions: Record<string, { x: number; rawY: number; h: number; rows: string[] }> = {};

  boxes.forEach(b => {
    const rows = assignedByEntity[b.id] || [];
    const displayRows = rows.length > 0 ? rows : ['(още няма полета)'];
    rawPositions[b.id] = {
      x: b.pos[0],
      rawY: b.pos[1],
      h: 28 + displayRows.length * lineH,
      rows: displayRows
    };
  });

  // Dynamically space horizontal tiers so growing boxes never collide with lower tiers
  const tiers = Array.from(new Set(boxes.map(b => b.pos[1]))).sort((a, b) => a - b);
  const tierYMap: Record<number, number> = {};
  let currentY = 14;
  tiers.forEach(t => {
    tierYMap[t] = currentY;
    const maxHInTier = Math.max(
      ...boxes.filter(b => b.pos[1] === t).map(b => rawPositions[b.id].h),
      46
    );
    currentY += maxHInTier + 28;
  });

  const positions: Record<string, { x: number; y: number; h: number; rows: string[] }> = {};
  boxes.forEach(b => {
    const rp = rawPositions[b.id];
    positions[b.id] = {
      x: rp.x,
      y: tierYMap[rp.rawY],
      h: rp.h,
      rows: rp.rows
    };
  });

  const H = Math.max(170, currentY - 10);

  const linkPaths = links.map(l => {
    const a = positions[l.from];
    const b = positions[l.to];
    if (!a || !b) return '';
    if (Math.abs(a.y - b.y) < 10) {
      // Same row: connect horizontally between box headers
      const fromRight = a.x + boxW / 2 < b.x + boxW / 2;
      const ax = fromRight ? a.x + boxW : a.x;
      const bx = fromRight ? b.x : b.x + boxW;
      const y = a.y + 12;
      return `<line x1="${ax}" y1="${y}" x2="${bx}" y2="${y}" class="sch-link"/>`;
    }
    // Different rows: connect from bottom center of upper box to top center of lower box
    const upper = a.y < b.y ? a : b;
    const lower = a.y < b.y ? b : a;
    const ax = upper.x + boxW / 2;
    const ay = upper.y + upper.h;
    const bx = lower.x + boxW / 2;
    const by = lower.y;
    const midY = (ay + by) / 2;
    return `<path d="M ${ax} ${ay} C ${ax} ${midY}, ${bx} ${midY}, ${bx} ${by}" class="sch-link" fill="none"/>`;
  }).join('');

  const boxRects = boxes.map(b => {
    const p = positions[b.id];
    const isEmpty = (assignedByEntity[b.id] || []).length === 0;
    const rowsHtml = p.rows.map((r, i) => {
      const clipped = r.length > 23 ? r.slice(0, 22) + '…' : r;
      return `<text x="${p.x + 10}" y="${p.y + 28 + i * lineH + 13}" class="sch-col${i === 0 && !isEmpty && !b.isComputed ? ' key' : ''}">${esc(clipped)}</text>`;
    }).join('');
    return `<g>
      <rect x="${p.x}" y="${p.y}" width="${boxW}" height="${p.h}" rx="6" class="sch-box${b.isComputed ? ' junction' : ''}"/>
      <rect x="${p.x}" y="${p.y}" width="${boxW}" height="24" rx="6" class="sch-box-head${b.isComputed ? ' junction' : ''}"/>
      <text x="${p.x + boxW / 2}" y="${p.y + 16}" text-anchor="middle" class="sch-name">${esc(b.name)}</text>
      ${rowsHtml}
    </g>`;
  }).join('');

  return `<svg viewBox="0 0 ${width} ${H}" class="sch-svg" role="img" aria-label="Схема на информационните обекти и техните характеристики">${linkPaths}${boxRects}</svg>`;
}

function schooldbExtractMode(comp: ComponentData, body: HTMLElement, ticks: (met: boolean[]) => void) {
  const scenarios: ProcessScenario[] = comp.scenarios || [];
  const boxes: EntityBoxSpec[] = comp.boxes || [];
  const sqlPreview: string = comp.sqlPreview || '';

  type Saved = { activeTab: number; assignments: Record<string, string>; checkedTabs: Record<string, boolean> };
  const fresh = (): Saved => ({ activeTab: 0, assignments: {}, checkedTabs: {} });
  let state: Saved = store.load(keyOf(comp), scenarios) || fresh();

  const save = () => store.save(keyOf(comp), scenarios, state);

  function paint() {
    const tabIdx = Math.min(state.activeTab || 0, Math.max(0, scenarios.length - 1));
    const current = scenarios[tabIdx];

    // Collect correctly assigned or currently selected fields per box for live SVG diagram
    const assignedByEntity: Record<string, string[]> = {};
    boxes.forEach(b => { assignedByEntity[b.id] = []; });
    scenarios.forEach(sc => {
      sc.fields.forEach(f => {
        const target = state.assignments[f.id];
        if (target && assignedByEntity[target]) {
          assignedByEntity[target].push(f.label);
        }
      });
    });

    const evals = scenarios.map(sc => evaluateExtraction(sc.fields, state.assignments));
    const currentEval = evals[tabIdx];
    const currentChecked = !!state.checkedTabs[current.id];

    const tabsHtml = scenarios.map((sc, i) => {
      const ok = evals[i].allCorrect && state.checkedTabs[sc.id];
      return `<button type="button" class="sch-tab${i === tabIdx ? ' on' : ''}" data-tab="${i}">${ok ? '&#10003; ' : ''}${esc(sc.title)}</button>`;
    }).join('');

    const sampleHead = current.sampleColumns.map(c => `<th>${esc(c)}</th>`).join('');
    const sampleCells = current.sampleRow.map(v => `<td>${formatInline(v)}</td>`).join('');

    const defRows = current.fields.map(f => {
      const sel = state.assignments[f.id] || '';
      const opts = [
        `<option value="">Изберете къде отива...</option>`,
        ...current.options.map(o => `<option value="${esc(o.id)}"${o.id === sel ? ' selected' : ''}>${esc(o.label)}</option>`)
      ].join('');
      return `<tr>
        <td><strong>${esc(f.label)}</strong></td>
        <td>${formatInline(f.sample)}</td>
        <td><select data-field="${esc(f.id)}" aria-label="Разпределение на ${esc(f.label)}">${opts}</select></td>
      </tr>`;
    }).join('');

    let feedbackHtml = '';
    if (currentChecked) {
      if (!currentEval.complete) {
        feedbackHtml = `<div class="sch-panel warn"><div class="sch-sub">Незавършено разпределение</div><p class="sch-hint">Изберете обект (или изчислима величина) за всяко поле от таблицата по-горе.</p></div>`;
      } else if (currentEval.wrongFields.length > 0) {
        feedbackHtml = `<div class="sch-panel warn"><div class="sch-sub">Полета, които не са на правилното място</div><ul>${
          currentEval.wrongFields.map(w => `<li><strong>${esc(w.label)}</strong>: ${formatInline(w.reason)}</li>`).join('')
        }</ul></div>`;
      } else {
        feedbackHtml = `<div class="sch-note">Всички полета от „${esc(current.title)}“ са разпределени вярно, а изчислимите данни са отделени от таблиците.</div>`;
      }
    }

    const allTabsSolved = scenarios.length > 0 && scenarios.every((sc, i) => evals[i].allCorrect && state.checkedTabs[sc.id]);
    const sqlHtml = allTabsSolved && sqlPreview
      ? `<details class="sch-details" open><summary>Реалните SQLite таблици в SchoolDB (database.js)</summary><pre class="sch-sql"><code>${esc(sqlPreview)}</code></pre></details>`
      : '';

    body.innerHTML = `
      <div class="sch-sub">Жива схема на обектите и характеристиките в SchoolDB</div>
      ${renderObjectDiagramSvg(boxes, assignedByEntity, comp.links || [])}
      <div class="sch-tabs" role="tablist">${tabsHtml}</div>
      <div class="sch-sub">${esc(current.documentTitle)}</div>
      <div class="sch-scroll"><table class="sch-grid"><thead><tr>${sampleHead}</tr></thead><tbody><tr>${sampleCells}</tr></tbody></table></div>
      <div class="sch-scroll">
        <table class="sch-def">
          <thead><tr><th>Поле от документа</th><th>Примерен запис</th><th>Към кой обект се записва</th></tr></thead>
          <tbody>${defRows}</tbody>
        </table>
      </div>
      <div class="sch-actions">
        <button type="button" class="sch-btn primary" data-act="check">Провери процеса</button>
        <button type="button" class="sch-btn" data-act="reset">Отначало</button>
      </div>
      ${feedbackHtml}
      ${sqlHtml}`;

    const anyTabSolved = scenarios.some((sc, i) => evals[i].allCorrect && state.checkedTabs[sc.id]);
    ticks([anyTabSolved, allTabsSolved]);
  }

  body.addEventListener('click', e => {
    const el = (e.target as HTMLElement).closest('[data-tab],[data-act]') as HTMLElement | null;
    if (!el) return;
    if (el.dataset.tab !== undefined) {
      state.activeTab = Number(el.dataset.tab);
      save();
      paint();
      return;
    }
    if (el.dataset.act === 'check') {
      const current = scenarios[Math.min(state.activeTab || 0, scenarios.length - 1)];
      state.checkedTabs[current.id] = true;
      save();
      paint();
    } else if (el.dataset.act === 'reset') {
      state = fresh();
      store.remove(keyOf(comp));
      paint();
    }
  });

  body.addEventListener('change', e => {
    const el = e.target as HTMLSelectElement;
    if (!el.dataset.field) return;
    state.assignments[el.dataset.field] = el.value;
    const current = scenarios[Math.min(state.activeTab || 0, scenarios.length - 1)];
    state.checkedTabs[current.id] = false;
    save();
    paint();
  });

  paint();
}

// ===================================================================== 3. domain-model

function domainModelMode(comp: ComponentData, body: HTMLElement, ticks: (met: boolean[]) => void) {
  const slots: DomainEntitySlot[] = comp.slots || [];
  const slotSamples: Record<string, string> = comp.slotSamples || {};
  const fields: ExtractionField[] = comp.fields || [];
  const boxPositions: Record<string, [number, number]> = comp.boxPositions || {};
  const links: Array<{ from: string; to: string }> = comp.links || [];

  type Saved = { names: Record<string, string>; assignments: Record<string, string>; checked: boolean };
  const fresh = (): Saved => ({ names: {}, assignments: {}, checked: false });
  let state: Saved = store.load(keyOf(comp), { slots, fields }) || fresh();

  const save = () => store.save(keyOf(comp), { slots, fields }, state);

  function buildDiagramHtml() {
    const boxes: EntityBoxSpec[] = [
      ...slots.map((s, i) => ({
        id: s.id,
        name: (state.names[s.id] || '').trim() || `Обект ${i + 1} (?)`,
        pos: boxPositions[s.id] || [16 + (i % 4) * 200, 14]
      })),
      {
        id: 'computed',
        name: 'Изчислява се със заявка',
        pos: boxPositions['computed'] || [310, 155],
        isComputed: true
      }
    ];
    const assignedByEntity: Record<string, string[]> = {};
    boxes.forEach(b => { assignedByEntity[b.id] = []; });
    fields.forEach(f => {
      const target = state.assignments[f.id];
      if (target && assignedByEntity[target]) {
        assignedByEntity[target].push(f.label);
      }
    });
    return renderObjectDiagramSvg(boxes, assignedByEntity, links);
  }

  function paint() {
    const evalRes = evaluateDomainModel(slots, state.names, fields, state.assignments);

    const slotRows = slots.map((s, i) => {
      const val = state.names[s.id] || '';
      return `<tr>
        <td>${formatInline(s.role)}</td>
        <td>${formatInline(slotSamples[s.id] || '')}</td>
        <td><input type="text" data-slot="${esc(s.id)}" value="${esc(val)}" placeholder="Име на обект ${i + 1}..." aria-label="Име на обект за ${esc(s.role)}"></td>
      </tr>`;
    }).join('');

    const ownerOptions = [
      { id: '', label: 'Изберете обект...' },
      ...slots.map((s, i) => ({
        id: s.id,
        label: `Обект ${i + 1}: ${(state.names[s.id] || '').trim() || '(неименуван)'}`
      })),
      { id: 'computed', label: 'Изчислима величина (не се записва в таблица)' }
    ];

    const fieldRows = fields.map(f => {
      const sel = state.assignments[f.id] || '';
      const opts = ownerOptions.map(o =>
        `<option value="${esc(o.id)}"${o.id === sel ? ' selected' : ''}>${esc(o.label)}</option>`
      ).join('');
      return `<tr>
        <td><strong>${esc(f.label)}</strong></td>
        <td>${formatInline(f.sample)}</td>
        <td><select data-assign="${esc(f.id)}" aria-label="Към кой обект принадлежи ${esc(f.label)}">${opts}</select></td>
      </tr>`;
    }).join('');

    let feedbackHtml = '';
    if (state.checked) {
      if (!evalRes.namesValid || !evalRes.fieldsComplete || !evalRes.fieldsValid) {
        const errs: string[] = [
          ...evalRes.nameErrors,
          ...(!evalRes.fieldsComplete ? ['Разпределете всички характеристики от фактурата към обект или към изчислимите величини.'] : []),
          ...evalRes.fieldErrors.map(fe => `<strong>${esc(fe.label)}</strong>: ${formatInline(fe.reason)}`)
        ];
        feedbackHtml = `<div class="sch-panel warn"><div class="sch-sub">Открити неточности в модела</div><ul>${
          errs.map(e => `<li>${e}</li>`).join('')
        }</ul></div>`;
      } else {
        feedbackHtml = `<div class="sch-note">Моделът за „Продажба на стоки“ е конструиран вярно: четирите обекта са именувани точно, а изчислимите суми по фактурата са отделени от таблиците.</div>`;
      }
    }

    body.innerHTML = `
      <div class="sch-sub">Визуална схема на модела за „Продажба на стоки“</div>
      <div class="nm-svg-host">${buildDiagramHtml()}</div>
      <div class="sch-sub">1. Именувайте четирите информационни обекта</div>
      <div class="sch-scroll">
        <table class="sch-def">
          <thead><tr><th>Какво описва обектът</th><th>Примерен екземпляр</th><th>Име на информационния обект</th></tr></thead>
          <tbody>${slotRows}</tbody>
        </table>
      </div>
      <div class="sch-sub">2. Разпределете данните от фактурата</div>
      <div class="sch-scroll">
        <table class="sch-def">
          <thead><tr><th>Поле от фактурата</th><th>Примерна стойност</th><th>Къде принадлежи в модела</th></tr></thead>
          <tbody>${fieldRows}</tbody>
        </table>
      </div>
      <div class="sch-actions">
        <button type="button" class="sch-btn primary" data-act="check">Провери модела</button>
        <button type="button" class="sch-btn" data-act="reset">Отначало</button>
      </div>
      ${feedbackHtml}`;

    ticks([
      state.checked && evalRes.namesValid,
      state.checked && evalRes.allSolved
    ]);
  }

  body.addEventListener('input', e => {
    const el = e.target as HTMLInputElement;
    if (!el.dataset.slot) return;
    state.names[el.dataset.slot] = el.value;
    state.checked = false;
    save();
    // Update SVG diagram and dropdown labels in place without losing input focus
    const svgHost = body.querySelector('.nm-svg-host');
    if (svgHost) svgHost.innerHTML = buildDiagramHtml();
    slots.forEach((s, i) => {
      const labelText = `Обект ${i + 1}: ${(state.names[s.id] || '').trim() || '(неименуван)'}`;
      body.querySelectorAll<HTMLOptionElement>(`select[data-assign] option[value="${s.id}"]`).forEach(opt => {
        opt.textContent = labelText;
      });
    });
  });

  body.addEventListener('change', e => {
    const el = e.target as HTMLSelectElement;
    if (!el.dataset.assign) return;
    state.assignments[el.dataset.assign] = el.value;
    state.checked = false;
    save();
    paint();
  });

  body.addEventListener('click', e => {
    const el = (e.target as HTMLElement).closest('[data-act]') as HTMLElement | null;
    if (!el) return;
    if (el.dataset.act === 'check') {
      state.checked = true;
      save();
      paint();
    } else if (el.dataset.act === 'reset') {
      state = fresh();
      store.remove(keyOf(comp));
      paint();
    }
  });

  paint();
}
