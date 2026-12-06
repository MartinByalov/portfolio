// Needs model: the learner builds the data model of an information system from its requirements.
// The requirements are the goals of the task. Each one brings its data and an example record.
// The learner creates the objects on a design sheet, puts every piece of data in an object or in the
// zone for calculated data and checks the model. A later part of the lesson can start from the model
// of an earlier one (start objects), so the model grows through the whole lesson.

import { formatInline } from '../utils/course-text.js';
import * as store from '../utils/course-store.js';

function esc(s: unknown) {
  return String(s == null ? '' : s).replace(/[&<>"']/g, ch => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  }[ch as '&' | '<' | '>' | '"' | "'"]));
}

// Data that is calculated from other data belongs to this entity
const COMPUTED = 'computed';

interface Item {
  label: string;   // text on the chip
  entity: string;  // the object the data belongs to, or COMPUTED
  hint: string;    // why it belongs there, shown when it is misplaced
}

interface DataPart {
  t: string;
  item: string;
}

type Part = string | DataPart;

interface Requirement {
  who: string;
  parts: Part[];
  sample?: string;   // an example record from the real data
}

interface StartObject {
  name: string;
  items: string[];
}

interface ModelObject {
  id: number;
  name: string;
  items: string[];
}

interface State {
  step: number;        // index of the current requirement, equals the count when all are done
  solved: boolean;     // the current requirement is checked without mistakes
  objects: ModelObject[];
  computed: string[];
  nextId: number;
}

interface Report {
  correct: number;
  total: number;
  notes: string[];
  wrong: string[];
}

export function render(comp: ComponentData) {
  const id = comp.id || 'needs-model';
  const hints: string[] = comp.hints || [];
  return `
    <section id="${esc(id)}" class="component sl2-card nm-card">
      ${comp.lead ? `<p class="sl2-lead">${formatInline(comp.lead)}</p>` : ''}
      <div class="sl2-goals nm-goals" aria-live="polite"></div>
      <div class="sl2-excel nm-window">
        <div class="sl2-toolbar">
          <span class="sl2-title">${esc(comp.title || 'Модел на данните')}</span>
          <button type="button" class="sl2-tool nm-add">+ Нов обект</button>
          <button type="button" class="sl2-tool nm-check">Провери</button>
          <button type="button" class="sl2-tool nm-reset" title="Започва модела отначало">Отначало</button>
        </div>
        <div class="nm-strip"></div>
        <div class="nm-sheet">
          <div class="nm-objects"></div>
        </div>
      </div>
      ${hints.length ? `<button type="button" class="cp-help-toggle sl2-hint" aria-expanded="false" aria-controls="${esc(id)}-help">💡 Покажи подсказка</button>
      <div class="cp-help-box sl2-hint-box" id="${esc(id)}-help" hidden>${hints.map((h, i) => `${i + 1}. ${formatInline(h)}`).join('\n')}</div>` : ''}
      <div class="pil-feedback nm-feedback" aria-live="polite"></div>
    </section>`;
}

export function init(comp: ComponentData) {
  const root = document.getElementById(comp.id || 'needs-model');
  if (!root) return;
  const goalsEl = root.querySelector<HTMLElement>('.nm-goals')!;
  const stripEl = root.querySelector<HTMLElement>('.nm-strip')!;
  const objectsEl = root.querySelector<HTMLElement>('.nm-objects')!;
  const addBtn = root.querySelector<HTMLButtonElement>('.nm-add')!;
  const checkBtn = root.querySelector<HTMLButtonElement>('.nm-check')!;
  const feedbackEl = root.querySelector<HTMLElement>('.nm-feedback')!;
  const hintBox = root.querySelector<HTMLElement>('.sl2-hint-box');

  const items: Record<string, Item> = comp.items || {};
  const reqs: Requirement[] = comp.requirements || [];
  const start: StartObject[] = comp.start || [];
  const key = store.storeKey('inf-12-db', 'project', comp.id);
  const content = { items, reqs, start };

  // Data that comes from an earlier part of the lesson is fixed
  const fixed = new Set<string>(start.flatMap(o => o.items));

  function freshState(): State {
    return {
      step: 0,
      solved: false,
      objects: start.map((o, i) => ({ id: i + 1, name: o.name, items: [...o.items] })),
      computed: [],
      nextId: start.length + 1
    };
  }

  let state: State = store.load(key, content) || freshState();
  let selected: string[] = [];
  let report: Report | null = null;

  const save = () => store.save(key, content, state);
  const finished = () => state.step >= reqs.length;

  function dataOf(req: Requirement) {
    return req.parts.filter((p): p is DataPart => typeof p !== 'string').map(p => p.item);
  }

  // The data that the model must hold now: the fixed data and the data of the requirements so far
  function openData() {
    const ids = [...fixed];
    const last = Math.min(state.step, reqs.length - 1);
    for (let i = 0; i <= last; i++) {
      for (const id of dataOf(reqs[i])) {
        if (!ids.includes(id)) ids.push(id);
      }
    }
    return ids;
  }

  function placedData() {
    const all = new Set<string>(state.computed);
    for (const o of state.objects) {
      for (const id of o.items) all.add(id);
    }
    return all;
  }

  function trayData() {
    const placed = placedData();
    return openData().filter(id => !placed.has(id));
  }

  // Every object stands for the thing most of its data belongs to
  function ownerOf(o: ModelObject) {
    const count = new Map<string, number>();
    let best = '';
    for (const id of o.items) {
      const entity = items[id].entity;
      if (entity === COMPUTED) continue;
      const n = (count.get(entity) || 0) + 1;
      count.set(entity, n);
      if (!best || n > (count.get(best) || 0)) best = entity;
    }
    return best;
  }

  function check(): Report {
    const notes: string[] = [];
    const wrong = new Set<string>();

    if (trayData().length) notes.push('Изискването има данни, които още не са в модела.');
    if (state.objects.some(o => o.items.length && !o.name.trim())) notes.push('Дайте име на всеки обект.');

    // Two objects for the same thing: the bigger one keeps it
    const owners = new Map<number, string>();
    const keeper = new Map<string, ModelObject>();
    for (const o of state.objects) {
      const entity = ownerOf(o);
      owners.set(o.id, entity);
      if (!entity) continue;
      const first = keeper.get(entity);
      if (!first) {
        keeper.set(entity, o);
        continue;
      }
      const keep = first.items.length >= o.items.length ? first : o;
      const drop = keep === first ? o : first;
      keeper.set(entity, keep);
      for (const id of drop.items) {
        if (items[id].entity === entity) wrong.add(id);
      }
      notes.push(`„${keep.name || 'Без име'}“ и „${drop.name || 'Без име'}“ описват едно и също нещо. Съберете данните им в един обект.`);
    }

    // Data in the wrong object
    for (const o of state.objects) {
      for (const id of o.items) {
        if (items[id].entity !== owners.get(o.id)) {
          wrong.add(id);
          notes.push(items[id].hint);
        }
      }
    }

    // Stored data in the zone for calculated data
    for (const id of state.computed) {
      if (items[id].entity !== COMPUTED) {
        wrong.add(id);
        notes.push(`„${items[id].label}“ не се получава от други данни. То се въвежда, затова се пази в обект.`);
      }
    }

    const open = openData();
    const placed = placedData();
    const correct = open.filter(id => placed.has(id) && !wrong.has(id)).length;
    return { correct, total: open.length, notes: [...new Set(notes)].slice(0, 3), wrong: [...wrong] };
  }

  // Any change of the model needs a new check
  function changed() {
    state.solved = false;
    report = null;
    save();
    paint();
  }

  function removeEverywhere(ids: string[]) {
    for (const o of state.objects) o.items = o.items.filter(id => !ids.includes(id));
    state.computed = state.computed.filter(id => !ids.includes(id));
  }

  function moveSelected(target: number | 'computed') {
    if (!selected.length) return;
    removeEverywhere(selected);
    if (target === 'computed') state.computed.push(...selected);
    else state.objects.find(o => o.id === target)?.items.push(...selected);
    selected = [];
    changed();
  }

  function chip(id: string, inModel: boolean) {
    const label = esc(items[id].label);
    if (fixed.has(id)) return `<span class="nm-prop is-fixed">${label}</span>`;
    const isSelected = selected.includes(id);
    const isWrong = !!report && report.wrong.includes(id);
    const cls = ['nm-chip', isSelected ? 'is-selected' : '', isWrong ? 'is-wrong' : ''].filter(Boolean).join(' ');
    const out = inModel && !finished()
      ? `<button type="button" class="nm-out" data-out="${esc(id)}" aria-label="Махни „${label}“ от модела">×</button>`
      : '';
    const mark = isWrong ? '<span class="nm-mark-wrong" aria-label="грешно място">!</span>' : '';
    return `<span class="nm-chip-wrap"><button type="button" class="${cls}" data-item="${esc(id)}" aria-pressed="${isSelected}" ${finished() ? 'disabled' : ''}>${mark}${label}</button>${out}</span>`;
  }

  function putButton(target: string) {
    if (!selected.length || finished()) return '';
    return `<button type="button" class="nm-put" data-put="${target}">Сложи тук (${selected.length})</button>`;
  }

  function requirementText(req: Requirement) {
    return req.parts.map(p => typeof p === 'string' ? formatInline(p) : `<span class="nm-data">${esc(p.t)}</span>`).join('');
  }

  function paintGoals() {
    goalsEl.innerHTML = `<p class="sl2-goals-title">Изпълнете:</p><ol>${reqs.map((r, i) => {
      const cls = i < state.step ? 'is-met' : i === state.step ? 'is-now' : '';
      return `<li class="${cls}"><span class="sl2-tick" aria-hidden="true">${i + 1}</span><span><strong>${esc(r.who)}:</strong> ${requirementText(r)}</span></li>`;
    }).join('')}</ol>`;
  }

  function paintStrip() {
    if (finished()) {
      stripEl.innerHTML = `<div class="nm-strip-done">${formatInline(comp.end || 'Моделът покрива всички изисквания.')}</div>`;
      return;
    }
    const req = reqs[state.step];
    const tray = trayData();
    stripEl.innerHTML = `
      <div class="nm-strip-head">
        <span class="nm-strip-title">Изискване ${state.step + 1}</span>
        ${req.sample ? `<span class="nm-sample">${formatInline(req.sample)}</span>` : ''}
      </div>
      <div class="nm-tray">${tray.length
        ? tray.map(id => chip(id, false)).join('')
        : '<span class="nm-tray-empty">Всички данни са в модела. Проверете го.</span>'}</div>`;
  }

  function paintSheet() {
    const cards = state.objects.map(o => `
      <div class="nm-object">
        <div class="nm-object-head">
          <span class="nm-object-label">Обект:</span>
          <input class="nm-name" data-obj="${o.id}" value="${esc(o.name)}" placeholder="име" aria-label="Име на обекта" ${finished() || o.id <= start.length ? 'disabled' : ''}>
          ${finished() || o.id <= start.length ? '' : `<button type="button" class="nm-del" data-del="${o.id}" aria-label="Изтрий обекта ${esc(o.name)}">×</button>`}
        </div>
        <div class="nm-object-body">${o.items.map(id => chip(id, true)).join('')}${putButton(String(o.id))}</div>
      </div>`).join('');
    const computed = `
      <div class="nm-object nm-computed">
        <div class="nm-object-head"><span class="nm-object-label">Изчислява се, не се пази</span></div>
        <div class="nm-object-body">${state.computed.map(id => chip(id, true)).join('')}${putButton('computed')}</div>
      </div>`;
    objectsEl.innerHTML = cards + computed;
    addBtn.disabled = finished();
    checkBtn.disabled = finished();
  }

  function paintFeedback() {
    if (finished()) {
      feedbackEl.className = 'pil-feedback nm-feedback ok';
      feedbackEl.innerHTML = `<strong>Задачата е изпълнена.</strong> ${formatInline(comp.done || '')}`;
      return;
    }
    if (!report) {
      feedbackEl.className = 'pil-feedback nm-feedback';
      feedbackEl.innerHTML = '';
      return;
    }
    const last = state.step === reqs.length - 1;
    feedbackEl.className = 'pil-feedback nm-feedback ' + (state.solved ? 'ok' : 'bad');
    feedbackEl.innerHTML = `<strong>Резултат ${report.correct} от ${report.total}.</strong>
      ${report.notes.length ? `<ul class="nm-notes">${report.notes.map(n => `<li>${formatInline(n)}</li>`).join('')}</ul>` : ''}
      ${state.solved ? `<button type="button" class="nm-next">${last ? 'Завърши' : 'Следващо изискване'}</button>` : ''}`;
  }

  function paint() {
    paintGoals();
    paintStrip();
    paintSheet();
    paintFeedback();
  }

  root.addEventListener('click', e => {
    const t = e.target as HTMLElement;

    const hintBtn = t.closest<HTMLElement>('.sl2-hint');
    if (hintBtn && hintBox) {
      hintBox.hidden = !hintBox.hidden;
      hintBtn.setAttribute('aria-expanded', String(!hintBox.hidden));
      return;
    }

    if (t.closest('.nm-reset')) {
      state = freshState();
      selected = [];
      report = null;
      store.remove(key);
      paint();
      return;
    }

    if (finished()) return;

    const chipBtn = t.closest<HTMLElement>('.nm-chip');
    if (chipBtn) {
      const id = chipBtn.dataset.item!;
      selected = selected.includes(id) ? selected.filter(s => s !== id) : [...selected, id];
      paint();
      root.querySelector<HTMLElement>(`.nm-chip[data-item="${id}"]`)?.focus();
      return;
    }

    const put = t.closest<HTMLElement>('[data-put]');
    if (put) {
      const target = put.dataset.put!;
      moveSelected(target === 'computed' ? 'computed' : Number(target));
      return;
    }

    if (t.closest('.nm-add')) {
      const o: ModelObject = { id: state.nextId++, name: '', items: [...selected] };
      removeEverywhere(selected);
      state.objects.push(o);
      selected = [];
      changed();
      root.querySelector<HTMLInputElement>(`.nm-name[data-obj="${o.id}"]`)?.focus();
      return;
    }

    const del = t.closest<HTMLElement>('[data-del]');
    if (del) {
      state.objects = state.objects.filter(o => o.id !== Number(del.dataset.del));
      changed();
      return;
    }

    const out = t.closest<HTMLElement>('[data-out]');
    if (out) {
      const id = out.dataset.out!;
      removeEverywhere([id]);
      selected = selected.filter(x => x !== id);
      changed();
      return;
    }

    if (t.closest('.nm-check')) {
      report = check();
      state.solved = report.correct === report.total && !report.notes.length;
      save();
      paint();
      (state.solved ? root.querySelector<HTMLElement>('.nm-next') : checkBtn)?.focus();
      return;
    }

    if (t.closest('.nm-next')) {
      state.step++;
      state.solved = false;
      report = null;
      save();
      paint();
      root.querySelector<HTMLElement>('.nm-tray .nm-chip')?.focus();
    }
  });

  // Names are saved while typing, without repainting, so the field keeps the focus
  root.addEventListener('input', e => {
    const input = (e.target as HTMLElement).closest<HTMLInputElement>('.nm-name');
    if (!input) return;
    const o = state.objects.find(x => x.id === Number(input.dataset.obj));
    if (o) {
      o.name = input.value;
      save();
    }
  });

  paint();
}
