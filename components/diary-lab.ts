// Diary lab - the learner works on the data of the real school_db application.
// mode "screen": every part of the teacher's screen is classified (which object keeps it, or is it calculated or only shown).
//   A wrong choice shows what breaks in the data. Right choices put objects into the project catalog.
// mode "needs": the catalog is used to answer the real needs of the four roles. A need with no object behind it stays red,
//   a calculated value or a report added as an object is rejected. Both modes share one catalog (project "school_db").

import { formatInline } from '../utils/course-text.js';
import * as store from '../utils/course-store.js';

type Part = { id: string; label: string; box: [number, number, number, number]; answer: string; text: string; why?: Record<string, string>; fallback: string };
type Need = { id: string; text: string; kind: 'data' | 'none'; require?: string[]; ask?: string; why?: string };
type Cand = { id: string; label: string; object: boolean; note: string };
type State = { screen: Record<string, string>; found: string[]; cat: string[]; none: boolean };

const esc = (s: unknown) => String(s == null ? '' : s).replace(/[&<>"']/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch] as string));
const EVENT = 'diary-lab-change';
const MEDIA = 'https://it-media-assets.pages.dev/';
const fresh = (): State => ({ screen: {}, found: [], cat: [], none: false });

export function render(comp: ComponentData) {
  const id = comp.id || 'diary-lab';
  const hints: string[] = comp.hints || [];
  return `<section id="${esc(id)}" class="component sl2-card nm-card dl dl-${esc(comp.mode)}">
    ${comp.lead ? `<p class="sl2-lead">${formatInline(comp.lead)}</p>` : ''}
    <div class="sl2-goals nm-goals"></div>
    <div class="sl2-excel nm-window">
      <div class="sl2-toolbar"><span class="sl2-title">${esc(comp.title || '')}</span><span class="dl-tools"><button type="button" class="sl2-tool dl-check">Провери</button><button type="button" class="sl2-tool dl-reset">Отначало</button></span></div>
      <div class="nm-strip dl-strip"></div>
      <div class="nm-sheet dl-sheet"></div>
    </div>
    ${hints.length ? `<button type="button" class="cp-help-toggle sl2-hint" aria-expanded="false" aria-controls="${esc(id)}-help">💡 Покажи подсказка</button>
    <div class="cp-help-box sl2-hint-box" id="${esc(id)}-help" hidden>${hints.map((h, i) => `${i + 1}. ${formatInline(h)}`).join('\n')}</div>` : ''}
    <div class="pil-feedback nm-feedback" aria-live="polite"></div>
  </section>`;
}

export function init(comp: ComponentData) {
  const root = document.getElementById(comp.id || 'diary-lab');
  if (!root || root.dataset.ready) return;
  root.dataset.ready = '1';
  const el: HTMLElement = root;
  const mode: string = comp.mode;
  const key = store.storeKey('project', comp.project, 'catalog-v1');
  const goals = el.querySelector<HTMLElement>('.nm-goals')!;
  const strip = el.querySelector<HTMLElement>('.dl-strip')!;
  const sheet = el.querySelector<HTMLElement>('.dl-sheet')!;
  const feedback = el.querySelector<HTMLElement>('.nm-feedback')!;
  const parts: Part[] = comp.parts || [];
  const choices: { id: string; label: string }[] = comp.choices || [];
  const needs: Need[] = comp.needs || [];
  const cands: Cand[] = comp.candidates || [];
  const kept = () => ({ ...fresh(), ...(store.load(key, { v: 1 }) || {}) }) as State;
  let state: State = kept();
  let imageFailed = false;
  let open = '';
  let checked = false;
  const save = () => { if (mode === 'screen') state.found = parts.filter(right).map(p => p.answer).filter(a => !['calc', 'view'].includes(a)).filter((v, i, a) => a.indexOf(v) === i); store.save(key, { v: 1 }, state); document.dispatchEvent(new CustomEvent(EVENT, { detail: { project: comp.project, source: el.id } })); };
  const labelOf = (id: string) => choices.find(c => c.id === id)?.label || cands.find(c => c.id === id)?.label || id;
  const right = (p: Part) => state.screen[p.id] === p.answer;
  const found = (): string[] => state.found || [];
  const catalog = (): string[] => [...found(), ...state.cat.filter(c => !found().includes(c))];
  const needOk = (n: Need) => n.kind === 'none' ? state.none : (n.require || []).every(r => catalog().includes(r));
  const badExtra = () => catalog().filter(c => cands.find(x => x.id === c && !x.object));

  function shot(image: string, alt: string, spots: string, fallbackList: string) {
    const src = esc(/^https?:/.test(image) ? image : MEDIA + image);
    return `<div class="dl-screen">${imageFailed ? '' : `<div class="dl-shot"><img src="${src}" alt="${esc(alt)}">${spots}</div>`}${imageFailed ? fallbackList : ''}</div>`;
  }

  function drawScreen() {
    const done = parts.filter(right).length;
    goals.innerHTML = `<p class="sl2-goals-title">Изпълнете:</p><ol>
      <li class="${done === parts.length ? 'is-met' : ''}"><span class="sl2-tick" aria-hidden="true">1</span><span>Натиснете част от екрана и кажете кой обект пази данните ѝ (${done} от ${parts.length}).</span></li>
      <li><span class="sl2-tick" aria-hidden="true">2</span><span>Ако изборът е грешен, прочетете какво се чупи в данните, и го поправете.</span></li></ol>`;
    const spots = parts.map(p => `<button type="button" class="dl-spot${open === p.id ? ' is-open' : ''}${state.screen[p.id] ? (right(p) ? ' is-ok' : ' is-bad') : ''}" data-part="${esc(p.id)}" style="left:${p.box[0] / 12.8}%;top:${p.box[1] / 7.8}%;width:${p.box[2] / 12.8}%;height:${p.box[3] / 7.8}%" aria-label="${esc(p.label)}"></button>`).join('');
    const list = `<div class="dl-list">${parts.map(p => `<button type="button" class="nm-chip${open === p.id ? ' is-selected' : ''}${state.screen[p.id] ? (right(p) ? ' is-set' : ' is-wrong') : ''}" data-part="${esc(p.id)}">${esc(p.label)}${right(p) ? ' ✓' : ''}</button>`).join('')}</div>`;
    sheet.innerHTML = shot(comp.image, comp.alt || '', spots, '') + list;
    sheet.querySelector('img')?.addEventListener('error', () => { imageFailed = true; draw(); });
    const cur = parts.find(p => p.id === open);
    if (!cur) {
      strip.innerHTML = `<div class="nm-strip-head"><span class="nm-strip-title">Каталог на проекта</span></div><div class="nm-tray">${found().length ? found().map(c => `<span class="nm-chip is-set">${esc(labelOf(c))}</span>`).join('') : '<span class="nm-tray-empty">Още няма нито един обект. Започнете от екрана.</span>'}</div>`;
    } else {
      const picked = state.screen[cur.id];
      const verdict = !picked ? '' : right(cur)
        ? `<p class="dl-msg dl-good"><b>Вярно.</b> ${formatInline(cur.text)}</p>`
        : `<p class="dl-msg dl-bad"><b>Какво се чупи:</b> ${formatInline((cur.why && cur.why[picked]) || cur.fallback)}</p>`;
      strip.innerHTML = `<div class="nm-strip-head"><span class="nm-strip-title">„${esc(cur.label)}“ - къде се пазят тези данни?</span></div>
        <div class="nm-tray">${choices.map(c => `<button type="button" class="nm-chip${picked === c.id ? ' is-selected' : ''}" data-choice="${esc(c.id)}">${esc(c.label)}</button>`).join('')}</div>${verdict}`;
    }
    feedback.className = 'pil-feedback nm-feedback';
    feedback.innerHTML = '';
    if (checked) {
      const wrong = parts.filter(p => !right(p));
      feedback.className = `pil-feedback nm-feedback ${wrong.length ? 'bad' : 'ok'}`;
      feedback.innerHTML = wrong.length
        ? `<strong>Резултат ${parts.length - wrong.length} от ${parts.length}.</strong> Остава: ${wrong.map(p => `„${esc(p.label)}“`).join(', ')}.`
        : `<strong>Задачата е изпълнена.</strong> ${formatInline(comp.done || '')}`;
    }
  }

  function drawNeeds() {
    const okCount = needs.filter(needOk).length;
    const extras = badExtra();
    goals.innerHTML = `<p class="sl2-goals-title">Изпълнете:</p><ol>
      <li class="${okCount === needs.length && !extras.length ? 'is-met' : ''}"><span class="sl2-tick" aria-hidden="true">1</span><span>Включвайте в каталога само това, което трябва да се пази, докато всички нужди са покрити (${okCount} от ${needs.length}).</span></li>
      <li><span class="sl2-tick" aria-hidden="true">2</span><span>Нужда, която не се решава с данни, отбележете с „Не е за каталога“.</span></li></ol>`;
    const inFound = found();
    strip.innerHTML = `<div class="nm-strip-head"><span class="nm-strip-title">Каталог на проекта. Включете или махнете обект.</span></div>
      <div class="nm-tray">${cands.map(c => {
        const on = catalog().includes(c.id);
        const locked = inFound.includes(c.id);
        return `<button type="button" class="nm-chip${on ? ' is-selected' : ''}${checked && on && !c.object ? ' is-wrong' : ''}" data-cand="${esc(c.id)}" aria-pressed="${on}"${locked ? ' disabled title="Намерен в лабораторията с екрана"' : ''}>${esc(c.label)}${locked ? ' ✓' : ''}</button>`;
      }).join('')}</div>${extras.length ? `<p class="dl-msg dl-bad"><b>Не е обект:</b> ${extras.map(c => `<b>${esc(labelOf(c))}</b> - ${formatInline(cands.find(x => x.id === c)!.note)}`).join(' ')}</p>` : ''}`;
    sheet.innerHTML = `<div class="dl-needs">${needs.map((n, i) => {
      const ok = needOk(n);
      const missing = n.kind === 'data' ? (n.require || []).filter(r => !catalog().includes(r)) : [];
      return `<div class="dl-need${ok ? ' is-ok' : ' is-open'}"><span class="dl-mark" aria-hidden="true">${ok ? '✓' : i + 1}</span><div class="dl-need-body"><div class="dl-need-text">${formatInline(n.text)}</div>${ok ? `<div class="dl-need-ok">${formatInline(n.why || '')}</div>` : n.kind === 'data' ? `<div class="dl-need-ask">${formatInline(n.ask || '')}${checked ? ` <em>Липсват още ${missing.length} в каталога.</em>` : ''}</div>` : `<button type="button" class="sl2-tool dl-none">Не е за каталога</button>`}</div></div>`;
    }).join('')}</div>`;
    feedback.className = 'pil-feedback nm-feedback';
    feedback.innerHTML = '';
    if (checked) {
      const bad = okCount !== needs.length || extras.length;
      feedback.className = `pil-feedback nm-feedback ${bad ? 'bad' : 'ok'}`;
      feedback.innerHTML = bad
        ? `<strong>Резултат ${okCount} от ${needs.length}.</strong>${extras.length ? ' В каталога има нещо, което не е обект.' : ''}`
        : `<strong>Задачата е изпълнена.</strong> ${formatInline(comp.done || '')}`;
    }
  }

  function draw() { if (mode === 'screen') drawScreen(); else drawNeeds(); }

  el.addEventListener('click', e => {
    const t = e.target as HTMLElement;
    const hb = t.closest('.sl2-hint');
    const hbox = el.querySelector<HTMLElement>('.sl2-hint-box');
    if (hb && hbox) { hbox.hidden = !hbox.hidden; hb.setAttribute('aria-expanded', String(!hbox.hidden)); return; }
    if (t.closest('.dl-reset')) { if (mode === 'screen') { state.screen = {}; open = ''; } else { state.cat = []; state.none = false; } checked = false; save(); return; }
    if (t.closest('.dl-check')) { checked = true; draw(); return; }
    const part = t.closest<HTMLElement>('[data-part]');
    if (part) { open = part.dataset.part!; checked = false; draw(); return; }
    const choice = t.closest<HTMLElement>('[data-choice]');
    if (choice && open) { state.screen[open] = choice.dataset.choice!; checked = false; save(); return; }
    const cand = t.closest<HTMLElement>('[data-cand]');
    if (cand) {
      const id = cand.dataset.cand!;
      state.cat = state.cat.includes(id) ? state.cat.filter(c => c !== id) : [...state.cat, id];
      checked = false; save(); return;
    }
    if (t.closest('.dl-none')) { state.none = true; save(); }
  });
  document.addEventListener(EVENT, (e: Event) => {
    if (!el.isConnected || (e as CustomEvent).detail?.project !== comp.project) return;
    if ((e as CustomEvent).detail?.source !== el.id) { state = kept(); checked = false; }
    draw();
  });
  draw();
}
