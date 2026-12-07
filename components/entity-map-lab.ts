// Interactive visual Object Map builder for Lesson 27.
// Starts with 3 anchor entities already placed on the SchoolDB map (Ученик, Учител, Предмет).
// Learners read 3 brief school workflows and add the remaining 8 business objects
// directly onto the visual card map, receiving clear feedback on common modeling traps.

import { escapeText, formatInline } from '../utils/course-text.js';
import * as store from '../utils/course-store.js';

interface EntityCardDef {
  id: string;
  name: string;
  attrs: string;
  anchor?: boolean;
  aliases: string[];
}

interface EntityMapData extends ComponentData {
  title?: string;
  lead?: string;
  workflows?: { title: string; text: string }[];
  hints?: string[];
}

const ENTITIES: EntityCardDef[] = [
  { id: 'students', name: 'Ученик', attrs: 'име, фамилия, дата на раждане', anchor: true, aliases: ['ученик', 'ученици'] },
  { id: 'teachers', name: 'Учител', attrs: 'име, фамилия, имейл, телефон', anchor: true, aliases: ['учител', 'учители', 'преподавател'] },
  { id: 'subjects', name: 'Предмет', attrs: 'наименование на предмет', anchor: true, aliases: ['предмет', 'предмети', 'дисциплина'] },
  { id: 'classes', name: 'Паралелка', attrs: 'означение (12 А), учебна година', aliases: ['паралелка', 'паралелки', 'клас', 'класове'] },
  { id: 'grades', name: 'Оценка', attrs: 'стойност (2-6), дата, вид', aliases: ['оценка', 'оценки'] },
  { id: 'absences', name: 'Отсъствие', attrs: 'дата, вид, извинено', aliases: ['отсъствие', 'отсъствия'] },
  { id: 'remarks', name: 'Отзив', attrs: 'текст, дата, вид', aliases: ['отзив', 'отзиви', 'забележка', 'забележки'] },
  { id: 'tasks', name: 'Задача', attrs: 'заглавие, описание, краен срок', aliases: ['задача', 'задачи', 'домашно', 'домашна', 'контролно'] },
  { id: 'parents', name: 'Родител', attrs: 'име, фамилия, телефон', aliases: ['родител', 'родители', 'настойник'] },
  { id: 'users', name: 'Потребителски акаунт', attrs: 'потребителско име, парола, роля', aliases: ['потребителски акаунт', 'акаунт', 'акаунти', 'потребител', 'профил'] },
  { id: 'schedule', name: 'Разписание', attrs: 'ден, учебен час, кабинет', aliases: ['разписание', 'седмично разписание', 'програма', 'график'] }
];

const TRAPS: { aliases: string[]; msg: string }[] = [
  { aliases: ['среден успех', 'средна оценка', 'успех', 'общ брой', 'неизвинени'], msg: 'Това е изчислим изход, който се пресмята от съществуващите записи, а не самостоятелен обект.' },
  { aliases: ['бутон', 'запиши', 'вход', 'печат'], msg: 'Това е действие от екрана на приложението, а не обект за съхранение на данни.' },
  { aliases: ['възпитаник', 'дете'], msg: '„Възпитаник“ е синоним на обекта „Ученик“. В базата данни един обект не се дублира под второ име.' },
  { aliases: ['ведомост', 'справка', 'отчет', 'дневник'], msg: 'Ведомостта и справката са изходни документи, които се съставят от данните в обектите.' },
  { aliases: ['училище', 'име на училището', 'дата на печат'], msg: 'В система за едно училище това е единична стойност без множество екземпляри.' }
];

const STORE_KEY = 'inf-12-db-27-entity-map';

function norm(s: string): string {
  return String(s || '').toLowerCase().replace(/[„“"'.,!?()]/g, ' ').replace(/\s+/g, ' ').trim();
}

export function render(comp: EntityMapData): string {
  const id = escapeText(comp.id);
  const wfs = (comp.workflows || []).map(w => `
    <div class="em-wf">
      <strong>${escapeText(w.title)}:</strong> ${formatInline(w.text)}
    </div>
  `).join('');

  const hints = (comp.hints || []).length
    ? `<div class="sl-hint-wrap">
         <button type="button" class="sl-ghost-btn em-hint-btn" aria-expanded="false">Покажи подсказка</button>
         <div class="sl-hint-box em-hint-box" hidden>
           <ul>${(comp.hints || []).map(h => `<li>${formatInline(h)}</li>`).join('')}</ul>
         </div>
       </div>`
    : '';

  return `
    <div class="em-wrap" id="${id}">
      ${comp.lead ? `<p class="em-lead">${formatInline(comp.lead)}</p>` : ''}

      <div class="em-workflows">${wfs}</div>

      <div class="em-canvas-box">
        <div class="em-head">
          <span class="em-title">${escapeText(comp.title || 'Карта на обектите на SchoolDB')}</span>
          <div class="em-head-right">
            <span class="em-count" aria-live="polite">3 от 11 обекта</span>
            <button type="button" class="sl-ghost-btn em-reveal" hidden>Покажи пълната карта</button>
            <button type="button" class="sl-ghost-btn em-reset">Отначало</button>
          </div>
        </div>

        <div class="em-bar">
          <input type="text" class="em-input" id="${id}-in" placeholder="Въведете липсващ обект от процесите горе и натиснете Enter" autocomplete="off">
          <button type="button" class="em-add-btn">Добави обект</button>
        </div>
        <div class="em-msg" aria-live="polite"></div>

        <div class="em-grid"></div>
      </div>

      ${hints}
    </div>
  `;
}

export function init(comp: EntityMapData): void {
  const root = document.getElementById(comp.id);
  if (!root) return;

  const input = root.querySelector<HTMLInputElement>(`#${comp.id}-in`)!;
  const addBtn = root.querySelector<HTMLButtonElement>('.em-add-btn')!;
  const msgEl = root.querySelector<HTMLElement>('.em-msg')!;
  const gridEl = root.querySelector<HTMLElement>('.em-grid')!;
  const countEl = root.querySelector<HTMLElement>('.em-count')!;
  const revealBtn = root.querySelector<HTMLButtonElement>('.em-reveal')!;
  const resetBtn = root.querySelector<HTMLButtonElement>('.em-reset')!;
  const hintBtn = root.querySelector<HTMLButtonElement>('.em-hint-btn');
  const hintBox = root.querySelector<HTMLElement>('.em-hint-box');

  const anchorIds = ENTITIES.filter(e => e.anchor).map(e => e.id);
  let foundIds: string[] = [...anchorIds];
  let showAll = false;

  try {
    const saved = store.load(STORE_KEY, 'v1') as { foundIds?: string[] } | null;
    if (saved && Array.isArray(saved.foundIds)) {
      const merged = new Set([...anchorIds, ...saved.foundIds.filter(id => ENTITIES.some(e => e.id === id))]);
      foundIds = [...merged];
    }
  } catch {}

  const persist = () => {
    try { store.save(STORE_KEY, 'v1', { foundIds }); } catch {}
  };

  const renderGrid = () => {
    const visible = showAll ? ENTITIES : ENTITIES.filter(e => foundIds.includes(e.id));
    gridEl.innerHTML = visible.map(e => {
      const isAdded = foundIds.includes(e.id);
      const cls = e.anchor ? 'is-anchor' : (isAdded ? 'is-found' : 'is-missing');
      return `
        <div class="em-card ${cls}">
          <div class="em-card-head">
            <span>${escapeText(e.name)}</span>
            ${!isAdded ? '<small>липсващ</small>' : ''}
          </div>
          <div class="em-card-attrs">${escapeText(e.attrs)}</div>
        </div>
      `;
    }).join('');
    countEl.textContent = `${foundIds.length} от ${ENTITIES.length} обекта`;
    const addedByUser = foundIds.length - anchorIds.length;
    revealBtn.hidden = addedByUser < 4 || foundIds.length === ENTITIES.length;
  };

  const setMsg = (txt: string, kind: 'ok' | 'err' | 'info') => {
    msgEl.textContent = txt;
    msgEl.className = `em-msg is-${kind}`;
  };

  const tryAdd = () => {
    const raw = input.value.trim();
    const q = norm(raw);
    if (!q) return;

    const entity = ENTITIES.find(e => e.aliases.some(a => q === a || q === a + 'ът' || q === a + 'а' || q === a + 'та'));
    if (entity) {
      if (foundIds.includes(entity.id)) {
        setMsg(`Обектът „${entity.name}“ вече е на картата.`, 'info');
      } else {
        foundIds.push(entity.id);
        persist();
        renderGrid();
        setMsg(
          foundIds.length === ENTITIES.length
            ? 'Готово - всички 11 бизнес обекта на SchoolDB са на картата.'
            : `Добавен обект: ${entity.name}.`,
          'ok'
        );
      }
      input.value = '';
      input.focus();
      return;
    }

    const trap = TRAPS.find(t => t.aliases.some(a => q.includes(a)));
    if (trap) {
      setMsg(trap.msg, 'err');
      input.select();
      return;
    }

    setMsg(`„${raw}“ не е самостоятелен обект в описаните процеси. Проверете дали не е характеристика, действие или изчислима стойност.`, 'err');
    input.select();
  };

  addBtn.addEventListener('click', tryAdd);
  input.addEventListener('keydown', e => {
    if (e.key === 'Enter') { e.preventDefault(); tryAdd(); }
  });

  revealBtn.addEventListener('click', () => {
    showAll = !showAll;
    revealBtn.textContent = showAll ? 'Скрий липсващите' : 'Покажи пълната карта';
    renderGrid();
  });

  resetBtn.addEventListener('click', () => {
    foundIds = [...anchorIds];
    showAll = false;
    revealBtn.textContent = 'Покажи пълната карта';
    persist();
    renderGrid();
    msgEl.textContent = '';
    msgEl.className = 'em-msg';
    input.value = '';
  });

  if (hintBtn && hintBox) {
    hintBtn.addEventListener('click', () => {
      const open = hintBox.hidden;
      hintBox.hidden = !open;
      hintBtn.setAttribute('aria-expanded', String(open));
      hintBtn.textContent = open ? 'Скрий подсказката' : 'Покажи подсказка';
    });
  }

  renderGrid();
}
