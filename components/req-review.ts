// Requirement review - the learner audits a specification written by someone else, line by line.
// A line is kept or fixed. Fixing opens a constructor made of chips. Every choice shows its consequence:
//   role      - the real menu of the chosen role (the needed item is there or it is missing)
//   measure   - a load bar and the reaction of the tester
//   missing   - the real rows of the old database, with the column the requirement asks for and the base does not have
//   computed  - what a stored value shows after a new grade, and what a computed value shows
// The result is stored under the project key, so the screen-trace component of the same project can use the fixed lines.

import { formatInline } from '../utils/course-text.js';
import * as store from '../utils/course-store.js';

type Fix = Record<string, any>;
type Line = { id: string; text: string; defect?: 'role' | 'measure' | 'missing' | 'computed'; keep: string; ok?: string; fix?: Fix };
type State = { status: Record<string, string>; text: Record<string, string>; open: string; pick: Record<string, any> };

const esc = (s: unknown) => String(s == null ? '' : s).replace(/[&<>"']/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch] as string));
const EVENT = 'spec-lab-change';
const keyOf = (project: string) => store.storeKey('project', project, 'spec-v1');
const fresh = (): State => ({ status: {}, text: {}, open: '', pick: {} });

export function render(comp: ComponentData) {
  const id = comp.id || 'req-review';
  const hints: string[] = comp.hints || [];
  return `<section id="${esc(id)}" class="component sl2-card nm-card rr">
    ${comp.lead ? `<p class="sl2-lead">${formatInline(comp.lead)}</p>` : ''}
    <div class="sl2-goals nm-goals"></div>
    <div class="sl2-excel nm-window">
      <div class="sl2-toolbar"><span class="sl2-title">${esc(comp.title || '')}</span><button type="button" class="sl2-tool rr-reset">Отначало</button></div>
      <div class="nm-sheet rr-lines"></div>
    </div>
    ${hints.length ? `<button type="button" class="cp-help-toggle sl2-hint" aria-expanded="false" aria-controls="${esc(id)}-help">💡 Покажи подсказка</button>
    <div class="cp-help-box sl2-hint-box" id="${esc(id)}-help" hidden>${hints.map((h, i) => `${i + 1}. ${formatInline(h)}`).join('\n')}</div>` : ''}
    <div class="pil-feedback nm-feedback" aria-live="polite"></div>
  </section>`;
}

export function init(comp: ComponentData) {
  const root = document.getElementById(comp.id || 'req-review');
  if (!root || root.dataset.ready) return;
  root.dataset.ready = '1';
  const el: HTMLElement = root;
  const lines: Line[] = comp.lines;
  const key = keyOf(comp.project);
  const goals = el.querySelector<HTMLElement>('.nm-goals')!;
  const box = el.querySelector<HTMLElement>('.rr-lines')!;
  const feedback = el.querySelector<HTMLElement>('.nm-feedback')!;
  let state: State = { ...fresh(), ...(store.load(key, { v: 1 }) || {}) };
  const save = () => { store.save(key, { v: 1 }, state); document.dispatchEvent(new CustomEvent(EVENT, { detail: { project: comp.project } })); };
  const commit = () => { save(); draw(); };
  const good = (l: Line) => (l.defect ? state.status[l.id] === 'fixed' : state.status[l.id] === 'ok');

  function panel(l: Line) {
    const f = l.fix || {};
    const p = state.pick[l.id] || {};
    const chips = (name: string, values: any[], cur: any) => values.map(v => `<button type="button" class="nm-chip${cur === v ? ' is-selected' : ''}" data-pick="${esc(l.id)}" data-slot="${name}" data-val="${esc(v)}">${esc(v)}</button>`).join('');
    if (l.defect === 'role') {
      const menu: string[] = p.role ? comp.menus[p.role] : [];
      const has = menu.includes(f.need);
      return `<p class="nm-strip-title">Кой го прави?</p><div class="nm-tray">${chips('role', Object.keys(comp.menus), p.role)}</div>
        ${p.role ? `<div class="rr-out"><p class="rr-cap">Менюто на ролята „${esc(p.role)}“ в school_db:</p>
        <ul class="rr-menu">${menu.map(m => `<li class="${m === f.need ? 'is-need' : ''}">${esc(m)}</li>`).join('')}</ul>
        <p class="${p.role === f.correct ? 'rr-good' : 'rr-bad'}">${esc(has ? '' : `В менюто няма „${f.need}“. Тази роля няма откъде да го направи. `)}${esc(f.notes[p.role] || '')}</p></div>` : ''}`;
    }
    if (l.defect === 'measure') {
      const ok = p.s != null && p.u != null;
      const pass = ok && p.s <= f.maxSeconds && p.u >= f.minUsers;
      return `<p class="nm-strip-title">Колко секунди?</p><div class="nm-tray">${chips('s', f.seconds, p.s)}</div>
        <p class="nm-strip-title">При колко души едновременно?</p><div class="nm-tray">${chips('u', f.users, p.u)}</div>
        ${ok ? `<div class="rr-out"><p class="rr-cap">${esc(f.scene)} ${p.u} души, страницата се отваря за ${p.s} сек.</p>
        <div class="rr-bar"><span class="${p.s <= f.maxSeconds ? 'is-ok' : 'is-bad'}" style="width:${Math.min(100, p.s / 60 * 100)}%"></span></div>
        <p class="${pass ? 'rr-good' : 'rr-bad'}">${esc(pass ? f.tester.pass : p.s > f.maxSeconds ? f.tester.slow : f.tester.few)}</p></div>` : ''}`;
    }
    if (l.defect === 'missing') {
      const sel: string[] = p.fields || [];
      const hasField = sel.includes(f.need);
      return `<p class="nm-strip-title">Какво се записва за отсъствието?</p><div class="nm-tray">${f.fields.map((x: string) => `<button type="button" class="nm-chip${sel.includes(x) ? ' is-selected' : ''}" data-pick="${esc(l.id)}" data-slot="field" data-val="${esc(x)}">${esc(x)}</button>`).join('')}</div>
        <button type="button" class="sl2-tool" data-run="${esc(l.id)}">Пусни върху dnevnik.sql</button>
        ${p.run ? `<div class="rr-out"><p class="rr-cap">${esc(f.caption)}</p><div class="ca-table-wrap"><table class="ca-table"><thead><tr>${f.columns.map((c: string) => `<th>${esc(c)}</th>`).join('')}${hasField ? `<th class="rr-new">${esc(f.need)}</th>` : ''}</tr></thead>
        <tbody>${f.rows.map((r: string[]) => `<tr>${r.slice(0, f.columns.length).map(c => `<td>${esc(c)}</td>`).join('')}${hasField ? `<td class="rr-new">${esc(r[f.columns.length] === '1' ? 'да' : 'не')}</td>` : ''}</tr>`).join('')}</tbody></table></div>
        <p class="${hasField ? 'rr-good' : 'rr-bad'}">${esc(hasField ? f.withField : f.withoutField)}</p></div>` : ''}`;
    }
    const mode = p.mode;
    return `<p class="nm-strip-title">Колоната „Среден успех“ при ученика</p><div class="nm-tray">${chips('mode', ['пази се като число', 'изчислява се от оценките'], mode)}</div>
      ${mode ? `<div class="rr-out"><p class="rr-cap">${esc(f.scene)}</p><div class="ca-table-wrap"><table class="ca-table"><thead><tr><th>След новата оценка</th><th>Среден успех</th></tr></thead>
      <tbody><tr><td>${esc(f.grades)}</td><td class="${mode === 'пази се като число' ? 'rr-stale' : 'rr-new'}">${esc(mode === 'пази се като число' ? f.stored : f.calculated)}</td></tr></tbody></table></div>
      <p class="${mode === 'изчислява се от оценките' ? 'rr-good' : 'rr-bad'}">${esc(mode === 'изчислява се от оценките' ? f.good : f.bad)}</p></div>` : ''}`;
  }

  function accept(l: Line) {
    const f = l.fix || {};
    const p = state.pick[l.id] || {};
    if (l.defect === 'role' && p.role === f.correct) state.text[l.id] = `${p.role} ${f.verb}.`;
    else if (l.defect === 'measure' && p.s <= f.maxSeconds && p.u >= f.minUsers) state.text[l.id] = `Страницата се отваря до ${p.s} секунди при ${p.u} души едновременно.`;
    else if (l.defect === 'missing' && (p.fields || []).includes(f.need)) state.text[l.id] = `Класният ръководител отбелязва отсъствие и го извинява по бележка. Отсъствието пази: ${p.fields.join(', ')}.`;
    else if (l.defect === 'computed' && p.mode === 'изчислява се от оценките') state.text[l.id] = 'Средният успех се изчислява от оценките и не се пази.';
    else return;
    state.status[l.id] = 'fixed';
  }

  function draw() {
    const done = lines.filter(good).length;
    goals.innerHTML = `<p class="sl2-goals-title">Изпълнете:</p><ol>
      <li class="${done === lines.length ? 'is-met' : ''}"><span class="sl2-tick" aria-hidden="true">1</span><span>Прегледайте всеки ред на заданието. Годните оставете, а за другите изберете „Поправи“ и вижте какво се случва (${done} от ${lines.length}).</span></li></ol>`;
    box.innerHTML = lines.map((l, i) => {
      const st = state.status[l.id];
      const text = state.text[l.id] || l.text;
      return `<div class="rr-line${st === 'fixed' || st === 'ok' ? ' is-done' : ''}${st === 'keep' ? ' is-wrong' : ''}">
        <div class="rr-head"><span class="sl2-tick" aria-hidden="true">${i + 1}</span><span class="rr-text">${formatInline(text)}</span>
        ${good(l) ? '<span class="rr-badge">✓</span>' : `<span class="rr-actions"><button type="button" class="sl2-tool" data-keep="${esc(l.id)}">Остави</button><button type="button" class="sl2-tool" data-fix="${esc(l.id)}">Поправи</button></span>`}</div>
        ${st === 'keep' ? `<p class="rr-bad rr-msg">${formatInline(l.keep)}</p>` : ''}
        ${st === 'ok' ? `<p class="rr-good rr-msg">${formatInline(l.ok || 'Проверимо е и в менюто на ролята го има.')}</p>` : ''}
        ${state.open === l.id && l.defect ? `<div class="rr-panel">${panel(l)}</div>` : ''}
        ${state.open === l.id && !l.defect ? `<p class="rr-good rr-msg">${formatInline(l.ok || 'Този ред е проверим. Оставете го.')}</p>` : ''}</div>`;
    }).join('');
    feedback.className = `pil-feedback nm-feedback${done === lines.length ? ' ok' : ''}`;
    feedback.innerHTML = done === lines.length ? `<strong>Задачата е изпълнена.</strong> ${formatInline(comp.done || '')}` : '';
  }

  el.addEventListener('click', e => {
    const t = e.target as HTMLElement;
    const hb = t.closest('.sl2-hint');
    const hbox = el.querySelector<HTMLElement>('.sl2-hint-box');
    if (hb && hbox) { hbox.hidden = !hbox.hidden; hb.setAttribute('aria-expanded', String(!hbox.hidden)); return; }
    if (t.closest('.rr-reset')) { state = fresh(); commit(); return; }
    const keep = t.closest<HTMLElement>('[data-keep]');
    if (keep) { const l = lines.find(x => x.id === keep.dataset.keep)!; state.status[l.id] = l.defect ? 'keep' : 'ok'; state.open = ''; commit(); return; }
    const fix = t.closest<HTMLElement>('[data-fix]');
    if (fix) { state.open = fix.dataset.fix || ''; const l = lines.find(x => x.id === state.open)!; if (state.status[l.id] === 'keep') delete state.status[l.id]; commit(); return; }
    const run = t.closest<HTMLElement>('[data-run]');
    if (run) { const p = (state.pick[run.dataset.run!] ||= {}); p.run = true; accept(lines.find(x => x.id === run.dataset.run)!); commit(); return; }
    const pick = t.closest<HTMLElement>('[data-pick]');
    if (pick) {
      const l = lines.find(x => x.id === pick.dataset.pick)!;
      const p = (state.pick[l.id] ||= {});
      const slot = pick.dataset.slot!;
      const raw = pick.dataset.val!;
      if (slot === 'field') p.fields = (p.fields || []).includes(raw) ? p.fields.filter((x: string) => x !== raw) : [...(p.fields || []), raw];
      else p[slot] = slot === 's' || slot === 'u' ? Number(raw) : raw;
      if (l.defect !== 'missing') accept(l);
      commit();
    }
  });
  document.addEventListener(EVENT, (e: Event) => {
    if (!el.isConnected || (e as CustomEvent).detail?.project !== comp.project) return;
    const next = { ...fresh(), ...(store.load(key, { v: 1 }) || {}) };
    if (JSON.stringify(next) !== JSON.stringify(state)) { state = next; draw(); }
  });
  draw();
}
