// Screen trace - the learner takes the real screen of school_db and traces every part of it back to a line of the
// specification (fixed in the req-review component of the same project) and to the data the part needs.
// A part with no line is a feature nobody asked for. A line with no part is a requirement the screen does not show.
// The image is the real screenshot. If it is not uploaded yet, the parts are listed as chips instead.

import { formatInline } from '../utils/course-text.js';
import * as store from '../utils/course-store.js';

type Part = { id: string; label: string; box: [number, number, number, number]; line: string; data: string; explain: string };
type State = { done: Record<string, { line: string; data: string }>; open: string; line: string; data: string; checked: boolean };

const esc = (s: unknown) => String(s == null ? '' : s).replace(/[&<>"']/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch] as string));
const EVENT = 'spec-lab-change';
const MEDIA = 'https://it-media-assets.pages.dev/';
const fresh = (): State => ({ done: {}, open: '', line: '', data: '', checked: false });

export function render(comp: ComponentData) {
  const id = comp.id || 'screen-trace';
  const hints: string[] = comp.hints || [];
  return `<section id="${esc(id)}" class="component sl2-card nm-card st">
    ${comp.lead ? `<p class="sl2-lead">${formatInline(comp.lead)}</p>` : ''}
    <div class="sl2-goals nm-goals"></div>
    <div class="sl2-excel nm-window">
      <div class="sl2-toolbar"><span class="sl2-title">${esc(comp.title || '')}</span><span class="st-tools"><button type="button" class="sl2-tool st-check">Провери</button><button type="button" class="sl2-tool st-reset">Отначало</button></span></div>
      <div class="nm-strip st-strip"></div>
      <div class="nm-sheet st-sheet"></div>
    </div>
    ${hints.length ? `<button type="button" class="cp-help-toggle sl2-hint" aria-expanded="false" aria-controls="${esc(id)}-help">💡 Покажи подсказка</button>
    <div class="cp-help-box sl2-hint-box" id="${esc(id)}-help" hidden>${hints.map((h, i) => `${i + 1}. ${formatInline(h)}`).join('\n')}</div>` : ''}
    <div class="pil-feedback nm-feedback" aria-live="polite"></div>
  </section>`;
}

export function init(comp: ComponentData) {
  const root = document.getElementById(comp.id || 'screen-trace');
  if (!root || root.dataset.ready) return;
  root.dataset.ready = '1';
  const el: HTMLElement = root;
  const parts: Part[] = comp.parts;
  const specKey = store.storeKey('project', comp.project, 'spec-v1');
  const key = store.storeKey('project', comp.project, 'trace-v1');
  const goals = el.querySelector<HTMLElement>('.nm-goals')!;
  const strip = el.querySelector<HTMLElement>('.st-strip')!;
  const sheet = el.querySelector<HTMLElement>('.st-sheet')!;
  const feedback = el.querySelector<HTMLElement>('.nm-feedback')!;
  let state: State = { ...fresh(), ...(store.load(key, { v: 1 }) || {}) };
  let imageFailed = false;
  const save = () => store.save(key, { v: 1 }, state);
  const spec = () => ({ text: {} as Record<string, string>, ...(store.load(specKey, { v: 1 }) || {}) }) as { text: Record<string, string> };
  const lineText = (id: string) => spec().text[id] || comp.lines.find((l: any) => l.id === id)?.text || id;
  const partOf = (id: string) => parts.find(p => p.id === id)!;
  const ok = (p: Part) => state.done[p.id]?.line === p.line && state.done[p.id]?.data === p.data;

  function draw() {
    const open = state.open ? partOf(state.open) : null;
    const done = parts.filter(p => state.done[p.id]).length;
    goals.innerHTML = `<p class="sl2-goals-title">Изпълнете:</p><ol>
      <li class="${done === parts.length ? 'is-met' : ''}"><span class="sl2-tick" aria-hidden="true">1</span><span>Изберете част от екрана, после реда от заданието, който я налага, и данните, които тя показва (${done} от ${parts.length}).</span></li>
      <li><span class="sl2-tick" aria-hidden="true">2</span><span>Натиснете „Провери“. Част без ред е функция, която никой не е поискал.</span></li></ol>`;
    const imgSrc = MEDIA + comp.image;
    const spots = parts.map(p => `<button type="button" class="st-spot${state.open === p.id ? ' is-open' : ''}${state.done[p.id] ? ' is-set' : ''}${state.checked && state.done[p.id] && !ok(p) ? ' is-bad' : ''}" data-part="${esc(p.id)}" style="left:${p.box[0] / 12.8}%;top:${p.box[1] / 7.8}%;width:${p.box[2] / 12.8}%;height:${p.box[3] / 7.8}%" aria-label="${esc(p.label)}"></button>`).join('');
    sheet.innerHTML = `<div class="st-screen">${imageFailed ? '' : `<div class="st-shot"><img src="${esc(imgSrc)}" alt="${esc(comp.alt || '')}">${spots}</div>`}
      <div class="st-list">${parts.map(p => `<button type="button" class="nm-chip${state.open === p.id ? ' is-selected' : ''}${state.done[p.id] ? ' is-set' : ''}${state.checked && state.done[p.id] && !ok(p) ? ' is-wrong' : ''}" data-part="${esc(p.id)}">${esc(p.label)}${state.done[p.id] ? ' ✓' : ''}</button>`).join('')}</div></div>`;
    sheet.querySelector('img')?.addEventListener('error', () => { imageFailed = true; draw(); });
    if (!open) { strip.innerHTML = '<div class="nm-strip-head"><span class="nm-strip-title">Изберете част от екрана</span></div>'; }
    else {
      const needData: string[] = comp.dataChips;
      strip.innerHTML = `<div class="nm-strip-head"><span class="nm-strip-title">„${esc(open.label)}“ - кой ред от заданието я налага?</span></div>
        <div class="nm-tray">${[...comp.lines.map((l: any) => ({ id: l.id, t: lineText(l.id) })), { id: 'none', t: 'Никой ред не я налага' }].map((l: any, i: number) =>
          `<button type="button" class="nm-chip st-line${state.line === l.id ? ' is-selected' : ''}" data-line="${esc(l.id)}">${l.id === 'none' ? '' : `${i + 1}. `}${esc(l.t)}</button>`).join('')}</div>
        <p class="nm-strip-title">Какви данни показва или пази?</p>
        <div class="nm-tray">${needData.map(d => `<button type="button" class="nm-chip${state.data === d ? ' is-selected' : ''}" data-data="${esc(d)}">${esc(d)}</button>`).join('')}</div>
        <button type="button" class="sl2-tool st-save">Запиши за тази част</button>`;
    }
    if (!state.checked) { feedback.className = 'pil-feedback nm-feedback'; feedback.innerHTML = ''; return; }
    const wrong = parts.filter(p => !ok(p));
    feedback.className = `pil-feedback nm-feedback ${wrong.length ? 'bad' : 'ok'}`;
    feedback.innerHTML = wrong.length
      ? `<strong>Резултат ${parts.length - wrong.length} от ${parts.length}.</strong><ul class="nm-notes">${wrong.map(p => `<li><b>${esc(p.label)}:</b> ${state.done[p.id] ? formatInline(p.explain) : 'още не е проследена.'}</li>`).join('')}</ul>`
      : `<strong>Задачата е изпълнена.</strong> ${formatInline(comp.done || '')}`;
  }

  el.addEventListener('click', e => {
    const t = e.target as HTMLElement;
    const hb = t.closest('.sl2-hint');
    const hbox = el.querySelector<HTMLElement>('.sl2-hint-box');
    if (hb && hbox) { hbox.hidden = !hbox.hidden; hb.setAttribute('aria-expanded', String(!hbox.hidden)); return; }
    if (t.closest('.st-reset')) { state = fresh(); save(); draw(); return; }
    if (t.closest('.st-check')) { state.checked = true; save(); draw(); return; }
    const part = t.closest<HTMLElement>('[data-part]');
    if (part) { state.open = part.dataset.part!; state.line = state.done[state.open]?.line || ''; state.data = state.done[state.open]?.data || ''; draw(); return; }
    const line = t.closest<HTMLElement>('[data-line]');
    if (line) { state.line = line.dataset.line!; draw(); return; }
    const data = t.closest<HTMLElement>('[data-data]');
    if (data) { state.data = data.dataset.data!; draw(); return; }
    if (t.closest('.st-save') && state.open && state.line && state.data) {
      state.done[state.open] = { line: state.line, data: state.data };
      state.open = ''; state.checked = false; save(); draw();
    }
  });
  document.addEventListener('spec-lab-change', (e: Event) => { if (el.isConnected && (e as CustomEvent).detail?.project === comp.project) draw(); });
  draw();
}
