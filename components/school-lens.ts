// Interactive visual SchoolDB screen explorer for Lesson 27.
// Learners switch between 4 stakeholder perspectives (Director, Homeroom Teacher,
// Parent, Municipal Inspector) and click directly on the 4 real flaws inside the
// live app mockup to fix them and see the resulting requirements emerge.

import { escapeText, formatInline } from '../utils/course-text.js';
import * as store from '../utils/course-store.js';

interface SchoolLensData extends ComponentData {
  title?: string;
  lead?: string;
  hints?: string[];
}

type RoleKey = 'parent' | 'inspector' | 'director' | 'teacher';

interface FixState {
  parentScope: boolean;
  inspectorEgn: boolean;
  directorScope: boolean;
  teacherAvg: boolean;
}

const STORE_KEY = 'inf-12-db-27-school-lens';

function loadFixes(): FixState {
  const def: FixState = { parentScope: false, inspectorEgn: false, directorScope: false, teacherAvg: false };
  try {
    const raw = store.load(STORE_KEY, 'v1') as Partial<FixState> | null;
    return raw ? { ...def, ...raw } : def;
  } catch {
    return def;
  }
}

function saveFixes(st: FixState): void {
  try {
    store.save(STORE_KEY, 'v1', st);
  } catch {}
}

export function render(comp: SchoolLensData): string {
  const id = escapeText(comp.id);
  const hints = (comp.hints || []).length
    ? `<div class="sl-hint-wrap">
         <button type="button" class="sl-ghost-btn sl-hint-btn" aria-expanded="false">Покажи подсказка</button>
         <div class="sl-hint-box" hidden>
           <ul>${(comp.hints || []).map(h => `<li>${formatInline(h)}</li>`).join('')}</ul>
         </div>
       </div>`
    : '';

  return `
    <div class="sl-wrap" id="${id}">
      ${comp.lead ? `<p class="sl-lead">${formatInline(comp.lead)}</p>` : ''}

      <div class="sl-app">
        <div class="sl-app-top">
          <div class="sl-app-brand">
            <span class="sl-dot"></span>
            <span>${escapeText(comp.title || 'SchoolDB - работен екран по роли')}</span>
          </div>
          <div class="sl-app-meta">
            <span class="sl-progress" aria-live="polite">0 от 4 правила</span>
            <button type="button" class="sl-ghost-btn sl-reset">Отначало</button>
          </div>
        </div>

        <div class="sl-app-body">
          <nav class="sl-sidebar" aria-label="Потребителски роли">
            <div class="sl-side-label">Роли в училището</div>
            <button type="button" class="sl-role-btn is-active" data-role="parent">
              <strong>Родител</strong>
              <span>пряка външна роля</span>
            </button>
            <button type="button" class="sl-role-btn" data-role="inspector">
              <strong>Инспектор</strong>
              <span>косвена роля</span>
            </button>
            <button type="button" class="sl-role-btn" data-role="director">
              <strong>Директор</strong>
              <span>пряка вътрешна роля</span>
            </button>
            <button type="button" class="sl-role-btn" data-role="teacher">
              <strong>Класен ръководител</strong>
              <span>пряка вътрешна роля</span>
            </button>
          </nav>

          <div class="sl-viewport" aria-live="polite"></div>
        </div>

        <div class="sl-spec-strip">
          <div class="sl-spec-title">Изисквания, изведени от екрана</div>
          <ul class="sl-spec-list"></ul>
        </div>
      </div>

      ${hints}
    </div>
  `;
}

export function init(comp: SchoolLensData): void {
  const root = document.getElementById(comp.id);
  if (!root) return;

  const viewport = root.querySelector<HTMLElement>('.sl-viewport')!;
  const specList = root.querySelector<HTMLElement>('.sl-spec-list')!;
  const progEl = root.querySelector<HTMLElement>('.sl-progress')!;
  const resetBtn = root.querySelector<HTMLButtonElement>('.sl-reset')!;
  const roleBtns = [...root.querySelectorAll<HTMLButtonElement>('.sl-role-btn')];
  const hintBtn = root.querySelector<HTMLButtonElement>('.sl-hint-btn');
  const hintBox = root.querySelector<HTMLElement>('.sl-hint-box');

  let activeRole: RoleKey = 'parent';
  let fixes: FixState = loadFixes();

  const renderSpec = () => {
    const rows: string[] = [];
    if (fixes.parentScope) {
      rows.push('<li><strong>Сигурност и права (нефункционално):</strong> родителят вижда само данните на своето дете и няма право да променя оценки.</li>');
    }
    if (fixes.inspectorEgn) {
      rows.push('<li><strong>Защита на лични данни (косвена роля):</strong> инспекторът получава обобщена справка по класове без лични ЕГН-та.</li>');
    }
    if (fixes.directorScope) {
      rows.push('<li><strong>Граница на обхвата:</strong> разходите за автобус и гориво в € остават извън училищния дневник.</li>');
    }
    if (fixes.teacherAvg) {
      rows.push('<li><strong>Цялост на данните (функционално):</strong> средният успех се изчислява динамично от оценките, а не се записва като отделно число.</li>');
    }
    const done = rows.length;
    progEl.textContent = `${done} от 4 правила`;
    specList.innerHTML = done > 0
      ? rows.join('')
      : '<li class="sl-empty">Прегледайте четирите екрана вляво и щракнете директно върху проблемния елемент на всеки екран.</li>';

    const roleDone: Record<RoleKey, boolean> = {
      parent: fixes.parentScope,
      inspector: fixes.inspectorEgn,
      director: fixes.directorScope,
      teacher: fixes.teacherAvg
    };
    roleBtns.forEach(btn => {
      const r = btn.dataset.role as RoleKey;
      btn.classList.toggle('is-active', r === activeRole);
      btn.classList.toggle('is-done', roleDone[r]);
    });
  };

  const renderViewport = () => {
    if (activeRole === 'parent') {
      viewport.innerHTML = `
        <div class="sl-screen-head">
          <span>Профил: Мария Георгиева (родител на Елена, 12 А)</span>
          <span class="sl-status-pill ${fixes.parentScope ? 'is-ok' : 'is-issue'}">
            ${fixes.parentScope ? 'Само четене за собственото дете' : 'Открит пробив в достъпа'}
          </span>
        </div>
        <table class="sl-mini-table">
          <thead>
            <tr><th>Ученик</th><th>Предмет</th><th>Оценка</th><th>Право</th></tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Елена Георгиева</strong></td>
              <td>Информатика</td>
              <td>5</td>
              <td>${fixes.parentScope ? '<span class="sl-ok-txt">Само преглед</span>' : '<span class="sl-warn-txt">Разрешена редакция</span>'}</td>
            </tr>
            ${fixes.parentScope ? '' : `
            <tr class="sl-clickable-row" data-fix="parentScope" tabindex="0" role="button" aria-label="Ограничи достъпа само до собственото дете">
              <td><strong>Николай Димитров (чужд ученик)</strong></td>
              <td>Информатика</td>
              <td>6</td>
              <td><span class="sl-fix-cue">Щракни за ограничаване</span></td>
            </tr>`}
          </tbody>
        </table>
        <p class="sl-screen-note">
          ${fixes.parentScope
            ? 'Достъпът е ограничен: родителят вижда само оценките и отсъствията на Елена, без право на промяна.'
            : 'В тази чернова родителят вижда чужд ученик и има права за редакция. Щракнете върху реда с чуждия ученик, за да приложите ограничението.'}
        </p>
      `;
    } else if (activeRole === 'inspector') {
      viewport.innerHTML = `
        <div class="sl-screen-head">
          <span>Справка за общински инспектор (косвена роля)</span>
          <span class="sl-status-pill ${fixes.inspectorEgn ? 'is-ok' : 'is-issue'}">
            ${fixes.inspectorEgn ? 'Обобщена справка без ЕГН' : 'Изтичат лични данни'}
          </span>
        </div>
        ${fixes.inspectorEgn
          ? `<table class="sl-mini-table">
               <thead><tr><th>Паралелка</th><th>Брой ученици</th><th>Среден успех</th><th>Неизвинени</th></tr></thead>
               <tbody>
                 <tr><td><strong>12 А</strong></td><td>26</td><td>5,34</td><td>14</td></tr>
                 <tr><td><strong>12 Б</strong></td><td>25</td><td>5,18</td><td>19</td></tr>
               </tbody>
             </table>`
          : `<table class="sl-mini-table">
               <thead>
                 <tr>
                   <th>Ученик</th>
                   <th class="sl-clickable-cell" data-fix="inspectorEgn" tabindex="0" role="button" aria-label="Премахни личните ЕГН-та от справката">ЕГН (щракни за скриване)</th>
                   <th>Клас</th>
                   <th>Успех</th>
                 </tr>
               </thead>
               <tbody>
                 <tr><td>Елена Георгиева</td><td class="sl-clickable-cell" data-fix="inspectorEgn">084512****</td><td>12 А</td><td>5,50</td></tr>
                 <tr><td>Николай Димитров</td><td class="sl-clickable-cell" data-fix="inspectorEgn">084903****</td><td>12 А</td><td>5,20</td></tr>
               </tbody>
             </table>`}
        <p class="sl-screen-note">
          ${fixes.inspectorEgn
            ? 'Косвената роля получава само нужната статистика по паралелки, без лични ЕГН-та.'
            : 'Инспекторът има нужда само от обобщени данни за училището. Щракнете върху колоната „ЕГН“, за да я замените с обобщена справка.'}
        </p>
      `;
    } else if (activeRole === 'director') {
      viewport.innerHTML = `
        <div class="sl-screen-head">
          <span>Главно меню на директора - обхват на SchoolDB</span>
          <span class="sl-status-pill ${fixes.directorScope ? 'is-ok' : 'is-issue'}">
            ${fixes.directorScope ? 'Ясна граница на обхвата' : 'Чужд модул в менюто'}
          </span>
        </div>
        <div class="sl-menu-grid">
          <div class="sl-menu-tile">Паралелки и ученици</div>
          <div class="sl-menu-tile">Оценки и отсъствия</div>
          <div class="sl-menu-tile">Седмично разписание</div>
          <div class="sl-menu-tile">Задачи и отзиви</div>
          ${fixes.directorScope ? '' : `
          <div class="sl-menu-tile sl-clickable-tile" data-fix="directorScope" tabindex="0" role="button" aria-label="Извади модула за автобуси извън обхвата">
            <span>Автобуси и гориво (€)</span>
            <small>Щракни за изваждане извън обхвата</small>
          </div>`}
        </div>
        <p class="sl-screen-note">
          ${fixes.directorScope
            ? 'Границата на обхвата е ясна: в SchoolDB остават само учебните процеси, а транспортът и горивото в € са извън системата.'
            : 'Един от елементите в менюто не е част от училищния дневник и раздува базата с чужди данни. Щракнете върху него, за да го извадите извън обхвата.'}
        </p>
      `;
    } else {
      viewport.innerHTML = `
        <div class="sl-screen-head">
          <span>Дневник на 12 А - Информатика (Класен ръководител)</span>
          <span class="sl-status-pill ${fixes.teacherAvg ? 'is-ok' : 'is-issue'}">
            ${fixes.teacherAvg ? 'Средният се смята динамично' : 'Записаният среден е остарял'}
          </span>
        </div>
        <table class="sl-mini-table">
          <thead><tr><th>Ученик</th><th>Оценки</th><th>Среден успех</th></tr></thead>
          <tbody>
            <tr>
              <td><strong>Елена Георгиева</strong></td>
              <td>6, 5</td>
              ${fixes.teacherAvg
                ? '<td><span class="sl-ok-txt">5,50 (изчислен автоматично)</span></td>'
                : '<td class="sl-clickable-cell" data-fix="teacherAvg" tabindex="0" role="button" aria-label="Превключи на автоматично изчисление"><strong>4,50</strong> <span class="sl-fix-cue">← остарял, щракни</span></td>'}
            </tr>
            <tr>
              <td><strong>Николай Димитров</strong></td>
              <td>5, 6</td>
              <td>5,50</td>
            </tr>
          </tbody>
        </table>
        <p class="sl-screen-note">
          ${fixes.teacherAvg
            ? 'Когато средният успех се изчислява при заявка, всяка промяна на оценка обновява резултата без риск от разминаване.'
            : 'Оценката на Елена е поправена от 4 на 6, но записаното число в колона „Среден успех“ остана 4,50. Щракнете върху него, за да го превърнете в изчислим изход.'}
        </p>
      `;
    }

    viewport.querySelectorAll<HTMLElement>('[data-fix]').forEach(el => {
      const apply = () => {
        const key = el.dataset.fix as keyof FixState;
        fixes[key] = true;
        saveFixes(fixes);
        renderSpec();
        renderViewport();
      };
      el.addEventListener('click', apply);
      el.addEventListener('keydown', e => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          apply();
        }
      });
    });
  };

  roleBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      activeRole = btn.dataset.role as RoleKey;
      renderSpec();
      renderViewport();
    });
  });

  resetBtn.addEventListener('click', () => {
    fixes = { parentScope: false, inspectorEgn: false, directorScope: false, teacherAvg: false };
    saveFixes(fixes);
    activeRole = 'parent';
    renderSpec();
    renderViewport();
  });

  if (hintBtn && hintBox) {
    hintBtn.addEventListener('click', () => {
      const open = hintBox.hidden;
      hintBox.hidden = !open;
      hintBtn.setAttribute('aria-expanded', String(open));
      hintBtn.textContent = open ? 'Скрий подсказката' : 'Покажи подсказка';
    });
  }

  renderSpec();
  renderViewport();
}
