// Lesson plans (тематични разпределения) modal with links to the shared Drive files

// Drive file IDs: replacing a file by delete + upload changes its ID, so update it here
const LESSON_PLANS = [
  { grade: '8 клас', items: [
    { title: 'ИТ', id: '1LmIf9DTeCQLElTzDelS-UAgH4EJpjk-m' },
    { title: 'Въведение в професията ДП', id: '1A9PKYVq5biBDR874qVjBooIV_JgZlXnJ' },
    { title: 'Въведение в професията РПП', id: '1jDp3Qk0OkYAAgUVJNOlJt79EyFuN9Af7' },
    { title: 'Час на класа', id: '13jYfBjXc3Cu0-6g5i6veSyEZqV2efpTR' }
  ] },
  { grade: '9 клас', items: [
    { title: 'ИТ', id: '1RIfas3o__iDKsTLVmlZ9jKiQZYaMvu0Y' },
    { title: 'Дигитални компетентности РПП', id: '1PHI-Eo5AvYFy8rzEATiM0E7QGhjltqsd' },
    { title: 'УП Дигитални компетентности', id: '1keekq05tT3brJUDxH1IEJngFLYALptBV' },
    { title: 'УП Приложни програми', id: '1ytKIV64KSYKU1McM3KyNRDKCH6oyarXF' }
  ] },
  { grade: '10 клас', items: [
    { title: 'ИТ', id: '1uM7sheoaikh3CsL50WO8hpfiBYs_5erx' },
    { title: 'УП Машинопис (36 часа)', id: '1b8_qlcRECATpT0ZDDlHrBVKHprrJ_u3e' },
    { title: 'УП Машинопис (72 часа)', id: '1sFsO536JYU71nRlA4wK7KabPkODywIkq' }
  ] },
  { grade: '11 клас', items: [
    { title: 'Информатика (Модул 1) - ООП', id: '1GU-w7mhqMhzhexi2gbgVtWogSprO1bvV' },
    { title: 'Информатика (Модул 2) - Структури от данни и алгоритми', id: '1L_kuucN7PZ96G6fZ_f9fhNEBc6PanCHP' },
    { title: 'ИТ (Модул 1) - Обработка и анализ на данни', id: '1DEqKBJrKndIs1etjVlPv5IWH5TIaK6xA' },
    { title: 'ИТ (Модул 2) - Мултимедия', id: '16I7OMiZWdl-c9846nnv5Ar54pISSx-hX' },
    { title: 'Икономическа информатика', id: '1KpZmFWIbb_0glR3psKO_WZByv0qdESvu' },
    { title: 'Програмиране', id: '1n5JKyQ_6KkL3j4AOxRC6-fcXYjp9GMSi' },
    { title: 'УП Икономическа информатика', id: '14d4f9wpR664YfdcpJAwBhvjSkUQBWp3i' },
    { title: 'УП КАОС', id: '1RbVvlvQQNyq1oydnDEB_8oTuMjSBmoce' },
    { title: 'УП Компютърна обработка на информацията', id: '1dOQD7EI8KQjrgEM0KrDya_jWp2e-3RYS' }
  ] },
  { grade: '12 клас', items: [
    { title: 'Информатика (Модул 3) - Релационен модел на бази от данни', id: '1hpSIvD0jtZ-EAwyCcFyk_zNTxfEv_Y6v' },
    { title: 'Информатика (Модул 4) - Програмиране на информационни системи', id: '10-cwLO4pzzHhTWrF0r9t59KyuSnodCKq' },
    { title: 'ИТ (Модул 3) - Уеб дизайн', id: '11y8frRwT2VHgibTigAW0RkyVPev-kPBt' },
    { title: 'ИТ (Модул 4) - Решаване на проблеми с ИКТ', id: '1r4oBDvoCWKDWmf1FJLVpv8uT80np-0UQ' },
    { title: 'Икономическа информатика', id: '14V8gm7tQHys8v8D3avPTLfS54QhN9Vay' },
    { title: 'Програмиране', id: '18ydEd0F-H3-PV3cLSkj24y0Yun6dt2Hl' },
    { title: 'Производствена практика', id: '1H49Bjh8SNaRCLX__0QN4soeh0U9SA1R8' },
    { title: 'УП Икономическа информатика', id: '141sGOc5jFI7d1JSK-uEU9_JmyETv6RaS' },
    { title: 'УП ИКТ в съдебната власт', id: '1Z7TA9ZdmB-VuGfEvHw6MW7WlWJQW3dou' },
    { title: 'УП КАОС', id: '15kEWIAuxez_Ond_lX63bzrBDr4RSgePv' }
  ] }
];

const PLANS_STYLE = `
  .plans-overlay {
    position: fixed; inset: 0; z-index: 30000;
    background: rgba(0, 0, 0, 0.55);
    display: flex; align-items: center; justify-content: center;
    padding: 24px;
    opacity: 0; transition: opacity 0.18s ease;
  }
  .plans-overlay.open { opacity: 1; }
  .plans-popup {
    width: min(620px, 96vw); max-height: 92vh;
    background: #fff; color: #1d1b31; border-radius: 12px; text-align: left;
    display: flex; flex-direction: column;
    box-shadow: 0 24px 64px rgba(0, 0, 0, 0.35);
    transform: scale(0.96); transition: transform 0.18s ease;
    overflow: hidden;
  }
  .plans-overlay.open .plans-popup { transform: scale(1); }
  .plans-header {
    display: flex; align-items: center; gap: 10px;
    padding: 12px 18px; background: #1d1b31; color: #fff;
  }
  .plans-title { font-weight: 600; flex: 1; }
  .plans-close {
    width: 34px; height: 34px; border-radius: 50%;
    background: var(--accent-orange, #f17a3e); border: none; color: #fff;
    font-size: 20px; line-height: 1;
    display: inline-flex; align-items: center; justify-content: center;
    cursor: pointer; padding: 0;
    transition: background 0.2s ease, transform 0.2s ease;
  }
  .plans-close:hover { background: #d96429; transform: scale(1.08); }
  .plans-body { overflow-y: auto; padding: 6px 18px 18px; }
  .plans-grade { font-size: 0.95rem; margin: 14px 0 8px; }
  .plans-list { list-style: none; margin: 0; padding: 0; display: grid; gap: 6px; }
  .plans-list a, .plans-item {
    display: flex; align-items: center; gap: 10px;
    padding: 9px 12px; border-radius: 8px;
    border-left: 3px solid #f17a3e; background: #fafafa;
    color: inherit; text-decoration: none; font-size: 0.9rem;
    transition: background 0.2s ease;
  }
  .plans-list a:hover, .plans-list a:focus-visible { background: #ffe8da; }
  .plans-list a span, .plans-item span { flex: 1; }
  .plans-section { font-size: 0.85rem; font-weight: 600; margin: 10px 0 6px; opacity: 0.75; }

  [data-theme="dark"] .plans-popup,
  body.dark-mode .plans-popup { background: #171b2d; border: 1px solid #262e4a; color: #f1f5f9; }
  [data-theme="dark"] .plans-list a,
  body.dark-mode .plans-list a,
  [data-theme="dark"] .plans-item,
  body.dark-mode .plans-item { background: #1d2238; }
  [data-theme="dark"] .plans-list a:hover,
  body.dark-mode .plans-list a:hover { background: #262e4a; }
`;

function ensureStyle() {
  if (document.getElementById('lesson-plans-style')) return;
  const style = document.createElement('style');
  style.id = 'lesson-plans-style';
  style.textContent = PLANS_STYLE;
  document.head.appendChild(style);
}

function renderGroup(group: any) {
  const items = group.items.map((item: any) => `
    <li>
      <a href="https://drive.google.com/file/d/${item.id}/view" target="_blank" rel="noopener noreferrer">
        <i class="fas fa-file-word" aria-hidden="true"></i>
        <span>${item.title}</span>
        <i class="fas fa-up-right-from-square" aria-hidden="true"></i>
      </a>
    </li>`).join('');
  return `<h4 class="plans-grade">${group.grade}</h4><ul class="plans-list">${items}</ul>`;
}

let overlayEl: any = null;

function onKeydown(e: KeyboardEvent) {
  if (e.key === 'Escape') close();
}

export function open() {
  openListModal({
    title: 'Тематични разпределения',
    icon: 'fa-table-list',
    body: LESSON_PLANS.map(renderGroup).join('')
  });
}

// Shared list popup, also used by methodics.js
export function openListModal({ title, icon, body }: { title: string; icon: string; body: string }) {
  if (overlayEl) return;
  ensureStyle();
  overlayEl = document.createElement('div');
  overlayEl.className = 'plans-overlay';
  overlayEl.innerHTML = `
    <div class="plans-popup" role="dialog" aria-modal="true" aria-label="${title}">
      <div class="plans-header">
        <i class="fas ${icon}" aria-hidden="true"></i>
        <span class="plans-title">${title}</span>
        <button type="button" class="plans-close" title="Затвори" aria-label="Затвори">&times;</button>
      </div>
      <div class="plans-body">${body}</div>
    </div>`;
  document.body.appendChild(overlayEl);
  requestAnimationFrame(() => overlayEl?.classList.add('open'));

  overlayEl.querySelector('.plans-close').addEventListener('click', close);
  overlayEl.addEventListener('click', (e: Event) => { if (e.target === overlayEl) close(); });
  document.addEventListener('keydown', onKeydown);
}

export function close() {
  document.removeEventListener('keydown', onKeydown);
  if (overlayEl) {
    const el = overlayEl;
    overlayEl = null;
    el.classList.remove('open');
    setTimeout(() => el.remove(), 180);
  }
}
